// Dictum for desktop: hold a key, talk, let go, and your words are typed into whatever app you're in.
// Lives in the system tray. Speech recognition runs locally with Whisper; AI polish (optional) uses Claude.
const {
  app, BrowserWindow, Tray, Menu, ipcMain, screen, nativeImage, nativeTheme,
  systemPreferences, globalShortcut, shell, session, Notification, clipboard,
} = require('electron');
const fs = require('fs');
const os = require('os');
const path = require('path');

const store = require('./store');
const transcriber = require('./transcriber');
const { pasteText, undo } = require('./paste');
const { polish, describeError } = require('./polish');
const localai = require('./localai');
const core = require('./shared/core.js');

const IS_MAC = process.platform === 'darwin';
const IS_WIN = process.platform === 'win32';
const IS_LINUX = process.platform === 'linux';
const WAYLAND = IS_LINUX && /wayland/i.test(process.env.XDG_SESSION_TYPE || '');
const SHARED = path.join(__dirname, 'shared');
const PRELOAD = path.join(__dirname, 'preload.js');
const HANDSFREE_SHORTCUT = 'Control+Alt+Space';

function arg(name) {
  const hit = process.argv.find((a) => a.startsWith(name + '='));
  return hit ? hit.slice(name.length + 1) : null;
}
const SMOKE = arg('--smoke-test');

const HOTKEYS = {
  CtrlRight: IS_MAC ? 'Right Control' : 'Right Ctrl',
  AltRight: IS_MAC ? 'Right Option' : 'Right Alt',
  MetaRight: IS_MAC ? 'Right Command' : IS_WIN ? 'Right Windows key' : 'Right Super',
  F8: 'F8', F9: 'F9', F10: 'F10',
};
const LANGUAGES = [
  ['', 'Detect automatically'], ['en', 'English'], ['hi', 'Hindi'], ['te', 'Telugu'], ['ta', 'Tamil'],
  ['kn', 'Kannada'], ['ml', 'Malayalam'], ['mr', 'Marathi'], ['bn', 'Bengali'], ['gu', 'Gujarati'],
  ['pa', 'Punjabi'], ['ur', 'Urdu'], ['es', 'Spanish'], ['fr', 'French'], ['de', 'German'], ['it', 'Italian'],
  ['pt', 'Portuguese'], ['nl', 'Dutch'], ['ru', 'Russian'], ['ar', 'Arabic'], ['tr', 'Turkish'],
  ['id', 'Indonesian'], ['ja', 'Japanese'], ['ko', 'Korean'], ['zh', 'Chinese'],
];
const AI_MODELS = [
  ['claude-opus-5-5', 'Claude Opus 5.5 (best)'],
  ['claude-sonnet-5-5', 'Claude Sonnet 5.5 (balanced)'],
  ['claude-haiku-5-5', 'Claude Haiku 5.5 (fastest)'],
];

let hook = null;           // uiohook-napi: global key events + simulated paste
let keys = null;
let hookError = null;
let tray = null;
let home = null;
let pill = null;
let state = 'idle';        // idle | recording | processing
let rec = null;            // the dictation in progress
let seq = 0;
let model = { status: 'loading', progress: null, error: null };
let lastText = '';
let localAi = { status: 'idle', progress: null };   // the free on-device AI model
let pillTimer = null;
let accessibilityTimer = null;

// ---------------------------------------------------------------------------------------------
// Speech model
// ---------------------------------------------------------------------------------------------
function modelDirs() {
  return transcriber.defaultDirs(process.resourcesPath, app.getPath('userData'), !app.isPackaged);
}

// Get the free on-device AI ready in the background, so the first Shift-polish doesn't wait for a download.
async function prepareLocalAi() {
  if (localai.ready() || localAi.status === 'downloading') return true;
  localAi = { status: 'downloading', progress: 0 }; changed();
  try {
    await localai.load(modelDirs(), (p) => { localAi = { status: 'downloading', progress: p }; changed(); });
    localAi = { status: 'ready', progress: 1 };
  } catch (e) { console.error('local AI', e); localAi = { status: 'error', progress: null }; }
  changed();
  return true;
}

async function loadModel() {
  const key = store.settings.model;
  model = { status: 'loading', progress: null, error: null };
  changed();
  try {
    await transcriber.load(key, modelDirs(), (p) => { model.progress = p; changed(); });
    if (store.settings.model !== key) return; // switched again meanwhile
    model = { status: 'ready', progress: 1, error: null };
    if (store.settings.polishEngine !== 'claude' && !SMOKE) setTimeout(prepareLocalAi, 20000);
  } catch (e) {
    console.error('model load failed', e);
    model = { status: 'error', progress: null, error: friendlyModelError(e) };
  }
  changed();
}

function friendlyModelError(e) {
  const m = String((e && e.message) || e);
  if (/fetch|network|ENOTFOUND|ECONN|getaddrinfo/i.test(m)) return 'Could not download the speech model. Check your internet connection, then pick the model again in Settings.';
  return 'The speech model could not start: ' + m;
}

// ---------------------------------------------------------------------------------------------
// Dictation flow
// ---------------------------------------------------------------------------------------------
async function start({ handsfree }) {
  if (state !== 'idle') return;
  if (model.status !== 'ready') {
    flash(model.status === 'error' ? 'Speech model unavailable. Open Dictum for details.'
      : 'Getting ready' + (model.progress ? ' · ' + Math.round(model.progress * 100) + '%' : '…'), 'wait');
    return;
  }
  if (IS_MAC && systemPreferences.getMediaAccessStatus('microphone') !== 'granted') {
    const ok = await systemPreferences.askForMediaAccess('microphone');
    if (!ok) { flash('Allow the microphone for Dictum in System Settings › Privacy', 'error'); openHome(); return; }
  }
  const id = ++seq;
  state = 'recording';
  rec = { id, handsfree, polish: store.settings.alwaysPolish, startedAt: Date.now() };
  pill.webContents.send('rec:start');
  clearTimeout(pillTimer);
  // Hold-to-talk: wait a moment so a quick tap (first half of a double-tap) doesn't flash the pill.
  setTimeout(() => { if (rec && rec.id === id && state === 'recording') showPill(); }, handsfree ? 0 : 140);
  changed();
}

function stopCapture() {
  return new Promise((resolve) => {
    const done = (samples) => { ipcMain.removeListener('rec:data', onData); clearTimeout(t); resolve(samples); };
    const onData = (_e, samples) => done(samples instanceof Float32Array ? samples : new Float32Array(samples || []));
    const t = setTimeout(() => done(new Float32Array(0)), 4000);
    ipcMain.on('rec:data', onData);
    pill.webContents.send('rec:stop');
  });
}

function cancel(message) {
  if (state !== 'recording') return;
  pill.webContents.send('rec:cancel');
  state = 'idle';
  rec = null;
  if (message) flash(message, 'info'); else hidePill();
  changed();
}

async function finish() {
  if (state !== 'recording') return;
  const r = rec;
  state = 'processing';
  showPill({ state: 'transcribing' });
  changed();
  try {
    const samples = await stopCapture();
    const seconds = samples.length / 16000;
    const raw = await transcriber.transcribe(samples, store.settings.language);
    if (!raw) { flash("Didn't catch that", 'info'); return; }
    if (core.isScratch(raw)) { undo(hook, keys); flash('Undone', 'info'); return; }

    const s = store.settings;
    let text = core.clean(raw, { commands: s.commands, fillers: s.fillers, dictionary: s.dictionary, whisper: true, grammar: s.grammar });
    if (!text) { flash("Didn't catch that", 'info'); return; }
    let note = null;
    let polished = false;
    if (r.polish) {
      const label = core.MODES[s.mode] ? core.MODES[s.mode].label : 'Clean';
      const useClaude = s.polishEngine === 'claude' && s.apiKey;
      showPill({ state: 'polishing', text: label });
      try {
        if (useClaude) {
          text = await polish({ text, mode: s.mode, apiKey: s.apiKey, model: s.aiModel, custom: s.custom, dictionary: s.dictionary });
          polished = true;
        } else {
          const res = await localai.polish({ text, mode: s.mode, custom: s.custom }, modelDirs(), (p) => {
            localAi = { status: 'downloading', progress: p };
            showPill({ state: 'polishing', text: 'Downloading free AI · ' + Math.round(p * 100) + '%' });
            changed();
          });
          localAi = { status: 'ready', progress: 1 };
          text = res.text; polished = res.changed;
        }
      } catch (e) {
        console.error('polish failed', e);
        localAi = useClaude ? localAi : { status: 'error', progress: null };
        note = useClaude ? describeError(e) : 'AI polish unavailable (' + String(e.message || e).slice(0, 60) + '). Inserted as spoken.';
      }
    }
    const out = text + (s.trailingSpace && !/\s$/.test(text) ? ' ' : '');
    const pasted = await pasteText(out, hook, keys).catch(() => false);
    lastText = text;
    store.addHistory({ at: Date.now(), raw, text, mode: polished ? s.mode : null, seconds: Math.round(seconds * 10) / 10 });
    const words = (text.match(/\S+/g) || []).length;
    flash(note || (pasted ? (polished ? 'Polished · ' : '') + words + (words === 1 ? ' word' : ' words')
      : 'Copied · press ' + (IS_MAC ? '⌘V' : 'Ctrl+V') + ' to paste'), note ? 'error' : 'done', note ? 3200 : 1300);
    changed();
  } catch (e) {
    console.error(e);
    flash(String((e && e.message) || e), 'error', 3200);
  } finally {
    state = 'idle';
    rec = null;
    changed();
  }
}

function toggleHandsfree() {
  if (state === 'recording') finish();
  else if (state === 'idle') start({ handsfree: true });
}

// ---------------------------------------------------------------------------------------------
// Global keys: hold to talk, double-tap for hands-free, + Shift to polish, Esc to cancel
// ---------------------------------------------------------------------------------------------
let keyDown = false;
let keyDownAt = 0;
let lastTapAt = 0;

function onKeyDown(e) {
  const code = keys[store.settings.hotkey];
  if (e.keycode === code) {
    if (keyDown) return; // auto-repeat while held
    keyDown = true;
    keyDownAt = Date.now();
    if (state === 'recording' && rec.handsfree) { finish(); return; }
    if (state === 'idle') start({ handsfree: Date.now() - lastTapAt < 450 });
    return;
  }
  if (state !== 'recording') return;
  if (e.keycode === keys.Escape) { cancel('Cancelled'); return; }
  if (e.keycode === keys.Shift || e.keycode === keys.ShiftRight) {
    if (!rec.polish) { rec.polish = true; showPill(); }
    return;
  }
  // Another key while the dictation key is held: it is being used for a shortcut (e.g. Ctrl+C).
  if (!rec.handsfree && keyDown) cancel(null);
}

function onKeyUp(e) {
  if (e.keycode !== keys[store.settings.hotkey] || !keyDown) return;
  keyDown = false;
  if (state !== 'recording' || rec.handsfree) return;
  if (Date.now() - keyDownAt < 280) { lastTapAt = Date.now(); cancel(null); } // a tap, not a hold
  else finish();
}

function startHook() {
  if (hook) return true;
  if (IS_MAC && !systemPreferences.isTrustedAccessibilityClient(false)) {
    if (!accessibilityTimer) {
      accessibilityTimer = setInterval(() => {
        if (systemPreferences.isTrustedAccessibilityClient(false)) {
          clearInterval(accessibilityTimer); accessibilityTimer = null;
          startHook(); changed();
        }
      }, 1500);
    }
    return false;
  }
  try {
    const { uIOhook, UiohookKey } = require('uiohook-napi');
    uIOhook.on('keydown', onKeyDown);
    uIOhook.on('keyup', onKeyUp);
    uIOhook.start();
    hook = uIOhook;
    keys = UiohookKey;
    hookError = null;
    return true;
  } catch (e) {
    hookError = String((e && e.message) || e);
    console.error('keyboard hook failed', e);
    return false;
  }
}

// ---------------------------------------------------------------------------------------------
// Floating pill (also captures the microphone)
// ---------------------------------------------------------------------------------------------
function createPill() {
  pill = new BrowserWindow({
    width: 340, height: 76, show: false, frame: false, transparent: true, resizable: false, movable: false,
    minimizable: false, maximizable: false, fullscreenable: false, focusable: false, skipTaskbar: true,
    alwaysOnTop: true, hasShadow: false, ...(IS_MAC ? { type: 'panel' } : {}),
    webPreferences: { preload: PRELOAD, backgroundThrottling: false, sandbox: true },
  });
  pill.setAlwaysOnTop(true, 'screen-saver');
  pill.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  pill.loadFile(path.join(__dirname, 'pill.html'));
}

function placePill() {
  const d = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
  const [w, h] = pill.getSize();
  const wa = d.workArea;
  pill.setPosition(Math.round(wa.x + (wa.width - w) / 2), Math.round(wa.y + wa.height - h - 28));
}

function pillPayload(extra) {
  const s = store.settings;
  return {
    state: 'listening',
    handsfree: !!(rec && rec.handsfree),
    polish: !!(rec && rec.polish),
    mode: core.MODES[s.mode] ? core.MODES[s.mode].label : 'Clean',
    key: HOTKEYS[s.hotkey],
    ...extra,
  };
}

function showPill(extra) {
  clearTimeout(pillTimer);
  pill.webContents.send('pill:show', pillPayload(extra));
  if (!pill.isVisible()) { placePill(); pill.showInactive(); }
}

function hidePill() {
  clearTimeout(pillTimer);
  pill.webContents.send('pill:hide');
  pillTimer = setTimeout(() => pill && pill.hide(), 220);
}

function flash(text, kind, ms) {
  showPill({ state: kind || 'info', text });
  pillTimer = setTimeout(hidePill, ms || 1800);
}

// ---------------------------------------------------------------------------------------------
// Main window, tray, login item
// ---------------------------------------------------------------------------------------------
function openHome(page) {
  if (home) {
    if (home.isMinimized()) home.restore();
    home.show(); home.focus();
    if (page) home.webContents.send('home:page', page);
    return;
  }
  if (IS_MAC && app.dock) app.dock.show();
  home = new BrowserWindow({
    width: 1000, height: 700, minWidth: 780, minHeight: 560, show: false, title: 'Dictum',
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0a0c11' : '#f5f6fa',
    icon: path.join(SHARED, 'icon.png'), autoHideMenuBar: true,
    ...(IS_MAC ? { titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 18, y: 18 } } : {}),
    webPreferences: { preload: PRELOAD, sandbox: true },
  });
  home.loadFile(path.join(__dirname, 'home.html'), page ? { query: { page } } : undefined);
  home.once('ready-to-show', () => home.show());
  home.webContents.setWindowOpenHandler(({ url }) => { openLink(url); return { action: 'deny' }; });
  home.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); openLink(url); } });
  home.on('closed', () => {
    home = null;
    if (IS_MAC && app.dock) app.dock.hide();
    if (!store.settings.welcomed) return;
    if (!store.settings.trayHint && Notification.isSupported()) {
      new Notification({ title: 'Dictum is still running', body: `Hold ${HOTKEYS[store.settings.hotkey]} in any app to dictate. Find Dictum in the ${IS_MAC ? 'menu bar' : 'system tray'}.` }).show();
      store.update({ trayHint: true });
    }
  });
}

function openLink(url) {
  if (/^(https:|mailto:|x-apple\.systempreferences:|ms-settings:)/.test(url)) shell.openExternal(url);
}

function trayImage(recording) {
  const name = IS_MAC ? (recording ? 'trayRecTemplate' : 'trayTemplate') : (recording ? 'trayRec' : 'tray');
  const img = nativeImage.createFromPath(path.join(SHARED, name + '.png'));
  img.addRepresentation({ scaleFactor: 2, buffer: fs.readFileSync(path.join(SHARED, name + '@2x.png')) });
  if (IS_MAC) img.setTemplateImage(true);
  return img;
}

function statusLine() {
  if (state === 'recording') return 'Listening…';
  if (state === 'processing') return 'Transcribing…';
  if (model.status === 'loading') return 'Getting ready' + (model.progress ? ' · ' + Math.round(model.progress * 100) + '%' : '…');
  if (model.status === 'error') return 'Speech model unavailable';
  if (!hook) return IS_MAC ? 'Needs Accessibility permission' : 'Keyboard shortcut unavailable';
  return 'Ready · hold ' + HOTKEYS[store.settings.hotkey] + ' to talk';
}

function updateTray() {
  if (!tray) return;
  const s = store.settings;
  tray.setImage(trayImage(state === 'recording'));
  tray.setToolTip('Dictum · ' + statusLine());
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: statusLine(), enabled: false },
    { type: 'separator' },
    { label: 'Open Dictum', click: () => openHome() },
    { label: state === 'recording' ? 'Stop and insert' : 'Start hands-free dictation', accelerator: HANDSFREE_SHORTCUT, click: toggleHandsfree, enabled: state !== 'processing' },
    { label: 'Paste last dictation', enabled: !!lastText, click: () => pasteText(lastText, hook, keys) },
    { label: 'Copy last dictation', enabled: !!lastText, click: () => clipboard.writeText(lastText) },
    { label: 'AI polish style (hold Shift)', submenu: Object.entries(core.MODES).map(([k, m]) => ({
      label: m.label, type: 'radio', checked: s.mode === k, click: () => { store.update({ mode: k }); changed(); },
    })) },
    { type: 'separator' },
    { label: 'History', click: () => openHome('history') },
    { label: 'Settings', click: () => openHome('settings') },
    { label: 'Launch at login', type: 'checkbox', checked: s.launchAtLogin, click: (i) => { store.update({ launchAtLogin: i.checked }); applyLoginItem(); changed(); } },
    { type: 'separator' },
    { label: 'Quit Dictum', click: () => app.quit() },
  ]));
}

function applyLoginItem() {
  if (!app.isPackaged) return;
  const on = !!store.settings.launchAtLogin;
  if (IS_LINUX) {
    const dir = path.join(os.homedir(), '.config', 'autostart');
    const file = path.join(dir, 'dictum.desktop');
    try {
      if (on) {
        fs.mkdirSync(dir, { recursive: true });
        const exe = process.env.APPIMAGE || process.execPath;
        fs.writeFileSync(file, `[Desktop Entry]\nType=Application\nName=Dictum\nExec="${exe}" --hidden\nX-GNOME-Autostart-enabled=true\n`);
      } else if (fs.existsSync(file)) fs.unlinkSync(file);
    } catch (e) { console.error('autostart', e); }
    return;
  }
  app.setLoginItemSettings({ openAtLogin: on, openAsHidden: true, args: ['--hidden'] });
}

// ---------------------------------------------------------------------------------------------
// State shared with the main window
// ---------------------------------------------------------------------------------------------
function permissions() {
  return {
    accessibility: IS_MAC ? systemPreferences.isTrustedAccessibilityClient(false) : true,
    mic: IS_MAC ? systemPreferences.getMediaAccessStatus('microphone') : 'granted',
    hook: !!hook,
    hookError,
    wayland: WAYLAND,
  };
}

function snapshot() {
  return {
    version: app.getVersion(),
    platform: process.platform,
    settings: store.settings,
    history: store.history,
    stats: store.stats,
    model,
    localAi,
    state,
    permissions: permissions(),
    hotkeys: HOTKEYS,
    languages: LANGUAGES,
    models: Object.fromEntries(Object.entries(transcriber.MODELS).map(([k, m]) => [k, m.label])),
    aiModels: AI_MODELS,
    modes: Object.fromEntries(Object.entries(core.MODES).map(([k, m]) => [k, { label: m.label, hint: m.hint }])),
    handsfreeShortcut: HANDSFREE_SHORTCUT.replace('Control', IS_MAC ? '⌃' : 'Ctrl').replace('Alt', IS_MAC ? '⌥' : 'Alt'),
    dataDir: store.path(),
  };
}

let changeTimer = null;
function changed() {
  updateTray();
  clearTimeout(changeTimer);
  changeTimer = setTimeout(() => { if (home) home.webContents.send('home:state', snapshot()); }, 30);
}

function registerIpc() {
  ipcMain.handle('home:state', () => snapshot());
  ipcMain.handle('home:update', (_e, patch) => {
    const before = { ...store.settings };
    store.update(patch || {});
    if (patch.model && patch.model !== before.model) loadModel();
    if ('launchAtLogin' in patch) applyLoginItem();
    changed();
    return snapshot();
  });
  ipcMain.handle('home:welcomed', () => { store.update({ welcomed: true }); return snapshot(); });
  ipcMain.handle('home:clearHistory', () => { store.clearHistory(); changed(); return snapshot(); });
  ipcMain.handle('home:copy', (_e, text) => { clipboard.writeText(String(text || '')); return true; });
  ipcMain.handle('home:open', (_e, url) => { openLink(String(url)); return true; });
  ipcMain.handle('home:openData', () => shell.openPath(store.path()));
  ipcMain.handle('home:retryModel', () => { loadModel(); return true; });
  ipcMain.handle('home:downloadAi', () => prepareLocalAi());
  ipcMain.handle('home:askAccessibility', () => {
    systemPreferences.isTrustedAccessibilityClient(true);
    shell.openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility');
    startHook();
    return true;
  });
  ipcMain.handle('home:askMic', async () => {
    if (IS_MAC) {
      const ok = await systemPreferences.askForMediaAccess('microphone');
      if (!ok) shell.openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone');
    } else if (IS_WIN) shell.openExternal('ms-settings:privacy-microphone');
    changed();
    return true;
  });
  ipcMain.on('rec:error', (_e, msg) => {
    if (state !== 'recording') return;
    state = 'idle'; rec = null; updateTray();
    flash(/denied|NotAllowed|Permission/i.test(msg) ? 'Microphone blocked. Allow it for Dictum in your system settings.'
      : /NotFound|device/i.test(msg) ? 'No microphone found' : 'Microphone error: ' + msg, 'error', 3500);
  });
  ipcMain.on('pill:action', (_e, action) => {
    if (action === 'finish') finish();
    else if (action === 'cancel') cancel('Cancelled');
  });
}

// ---------------------------------------------------------------------------------------------
// Self-test used by the build pipeline: transcribe a WAV file with the bundled model and exit.
// ---------------------------------------------------------------------------------------------
function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error('not a WAV file');
  let off = 12; let fmt = null; let data = null;
  while (off + 8 <= b.length) {
    const id = b.toString('ascii', off, off + 4); const size = b.readUInt32LE(off + 4);
    if (id === 'fmt ') fmt = { format: b.readUInt16LE(off + 8), channels: b.readUInt16LE(off + 10), rate: b.readUInt32LE(off + 12), bits: b.readUInt16LE(off + 22) };
    if (id === 'data') data = b.subarray(off + 8, off + 8 + Math.min(size, b.length - off - 8));
    off += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('WAV without fmt/data');
  const bytes = fmt.bits / 8; const frames = Math.floor(data.length / (bytes * fmt.channels));
  const mono = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    let s = 0;
    for (let c = 0; c < fmt.channels; c++) {
      const p = (i * fmt.channels + c) * bytes;
      s += fmt.format === 3 ? data.readFloatLE(p) : fmt.bits === 16 ? data.readInt16LE(p) / 32768 : fmt.bits === 8 ? (data[p] - 128) / 128 : data.readInt32LE(p) / 2147483648;
    }
    mono[i] = s / fmt.channels;
  }
  if (fmt.rate === 16000) return mono;
  const out = new Float32Array(Math.floor(frames * 16000 / fmt.rate));
  for (let i = 0; i < out.length; i++) {
    const x = i * fmt.rate / 16000; const j = Math.floor(x); const f = x - j;
    out[i] = mono[j] * (1 - f) + (mono[Math.min(j + 1, frames - 1)] || 0) * f;
  }
  return out;
}

async function smokeTest() {
  const outFile = arg('--smoke-out') || path.join(process.cwd(), 'smoke.json');
  const result = { ok: false };
  try {
    result.keyboardHook = typeof require('uiohook-napi').uIOhook.keyTap === 'function';
    result.speechEngine = typeof require('onnxruntime-node').InferenceSession.create === 'function';
    const t0 = Date.now();
    await transcriber.load('base', { ...modelDirs(), allowDownload: false });
    result.loadMs = Date.now() - t0;
    const t1 = Date.now();
    result.raw = await transcriber.transcribe(readWav(SMOKE), 'en');
    result.transcribeMs = Date.now() - t1;
    result.text = core.clean(result.raw, { whisper: true, grammar: true });
    if (process.argv.includes('--smoke-ai')) {
      try {
        const t2 = Date.now();
        const res = await localai.polish({ text: 'um hi priya so the report is ready i will send it by friday no wait monday thanks', mode: 'email' }, modelDirs());
        result.ai = res.text; result.aiChanged = res.changed; result.aiMs = Date.now() - t2;
      } catch (e) { result.aiError = String((e && e.stack) || e).slice(0, 600); }
    }
    result.ok = !!result.text;
  } catch (e) {
    result.error = String((e && e.stack) || e);
  }
  fs.writeFileSync(outFile, JSON.stringify(result, null, 2));
  app.exit(result.ok ? 0 : 1);
}

// ---------------------------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------------------------
if (SMOKE) {
  app.whenReady().then(smokeTest);
} else if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => openHome());
  app.on('window-all-closed', () => { /* keep running in the tray */ });
  app.on('activate', () => openHome());
  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
    try { if (hook) hook.stop(); } catch {}
  });

  app.whenReady().then(() => {
    if (IS_WIN) app.setAppUserModelId('io.github.venkateshwaryamkibot.dictum');
    store.load();
    const ses = session.defaultSession;
    ses.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === 'media' || perm === 'clipboard-sanitized-write'));
    ses.setPermissionCheckHandler((_wc, perm) => perm === 'media' || perm === 'clipboard-sanitized-write');

    registerIpc();
    createPill();
    tray = new Tray(trayImage(false));
    if (!IS_MAC) tray.on('click', () => openHome());
    startHook();
    try { globalShortcut.register(HANDSFREE_SHORTCUT, toggleHandsfree); } catch {}
    applyLoginItem();
    updateTray();

    const hidden = process.argv.includes('--hidden') || app.getLoginItemSettings().wasOpenedAtLogin;
    if (!hidden || !store.settings.welcomed) openHome();
    else if (IS_MAC && app.dock) app.dock.hide();
    loadModel();
  });
}
