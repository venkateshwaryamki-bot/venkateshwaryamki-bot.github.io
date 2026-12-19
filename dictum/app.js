// Dictum web app: dictation studio for desktop browsers, Android Chrome and the Android app's WebView.
import { polish as aiPolish, describeError } from './ai.js';

const C = window.DictumCore;
const $ = (s) => document.querySelector(s);
const native = window.DictumNative || null; // present inside the Android app

// ---------- storage (never trust it to exist) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('dictum.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('dictum.' + k, JSON.stringify(v)); } catch {} },
};

const LANGS = [
  ['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['en-IN', 'English (India)'], ['en-AU', 'English (Australia)'],
  ['hi-IN', 'हिन्दी Hindi'], ['te-IN', 'తెలుగు Telugu'], ['ta-IN', 'தமிழ் Tamil'], ['kn-IN', 'ಕನ್ನಡ Kannada'],
  ['mr-IN', 'मराठी Marathi'], ['bn-IN', 'বাংলা Bengali'], ['ml-IN', 'മലയാളം Malayalam'], ['gu-IN', 'ગુજરાતી Gujarati'],
  ['es-ES', 'Español'], ['fr-FR', 'Français'], ['de-DE', 'Deutsch'], ['it-IT', 'Italiano'], ['pt-BR', 'Português (Brasil)'],
  ['nl-NL', 'Nederlands'], ['ar-SA', 'العربية'], ['ja-JP', '日本語'], ['ko-KR', '한국어'], ['zh-CN', '中文 (普通话)'],
];

const DEFAULTS = {
  lang: guessLang(), commands: true, fillers: true, autoCopy: false, silence: 0,
  dictionary: '', apiKey: '', model: 'claude-opus-5-5', autoPolish: false, custom: '', mode: 'clean', silent: true,
};
const nativeSaved = native ? safeJSON(native.loadSettings()) : {};
let settings = Object.assign({}, DEFAULTS, nativeSaved, store.get('settings', {}));
['prompts', 'labels', 'modeOrder'].forEach((k) => delete settings[k]);
if (nativeSaved.mode) settings.mode = nativeSaved.mode; // the keyboard may have changed the style
let docs = store.get('docs', []);
let currentId = store.get('current', null);
let stats = store.get('stats', { words: 0 });

function safeJSON(s) { try { return JSON.parse(s || '{}'); } catch { return {}; } }
function guessLang() {
  const l = (navigator.language || 'en-US');
  return LANGS.some(([c]) => c === l) ? l : 'en-US';
}


// ---------- elements ----------
const editor = $('#editor'), interimEl = $('#interim'), micBtn = $('#btnMic'), polishBtn = $('#btnPolish');
const undoBtn = $('#btnUndo');
const statusEl = $('#status'), dock = $('.dock'), emptyEl = $('#emptyState');

const ICONS = {
  clean: '<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 6l3 3"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  message: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
  notes: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  formal: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  prompt: '<path d="M12 3l1.9 4.9L19 9.8l-5.1 1.9L12 17l-1.9-5.3L5 9.8l5.1-1.9z"/>',
};
const STARTERS = [
  ['email', 'Reply to an email', 'Say the gist, get a polished reply'],
  ['notes', 'Meeting notes', 'Talk it through, get bullets + actions'],
  ['message', 'Slack or WhatsApp', 'Short, friendly, ready to send'],
  ['prompt', 'Prompt for AI', 'Explain it, get a structured prompt'],
];
const svg = (path) => `<svg viewBox="0 0 24 24">${path}</svg>`;
function setStatus(state, text) { statusEl.dataset.state = state; statusEl.querySelector('span').textContent = text; }
function haptic(ms) { try { navigator.vibrate && navigator.vibrate(ms || 12); } catch {} }

// ---------- documents ----------
function currentDoc() {
  let d = docs.find((x) => x.id === currentId);
  if (!d) { d = { id: Date.now().toString(36), created: Date.now(), updated: Date.now(), text: '', mode: settings.mode }; docs.unshift(d); currentId = d.id; }
  return d;
}
let saveTimer = 0;
function saveDoc() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 300); }
function saveNow() {
  clearTimeout(saveTimer);
  const d = currentDoc();
  if (d.text !== editor.value) { d.text = editor.value; d.updated = Date.now(); }
  docs = docs.filter((x) => x.text.trim() || x.id === currentId);
  docs.sort((a, b) => b.updated - a.updated);
  store.set('docs', docs.slice(0, 500)); store.set('current', currentId);
}
addEventListener('pagehide', saveNow);
function openDoc(id) {
  stopListening(); saveNow();
  currentId = id; editor.value = currentDoc().text; segments = []; undoValue = null; undoBtn.hidden = true;
  store.set('current', currentId); updateCounts();
}
function newDoc() {
  stopListening();
  if (!editor.value.trim()) { editor.focus(); return; }
  currentId = null; editor.value = ''; currentDoc(); segments = []; undoValue = null; undoBtn.hidden = true;
  saveDoc(); updateCounts(); editor.focus(); toast('New document');
}

// ---------- counts & stats ----------
const countWords = (t) => (t.trim().match(/\S+/g) || []).length;
function updateCounts() {
  const n = countWords(editor.value);
  $('#wordCount').textContent = n + (n === 1 ? ' word' : ' words');
  emptyEl.hidden = editor.value.length > 0 || listening;
  const d = docs.find((x) => x.id === currentId);
  const first = editor.value.trim().split('\n')[0];
  $('#docName').textContent = first ? first.slice(0, 48) : 'New document';
  $('#docTime').textContent = d && editor.value.trim() ? relTime(d.updated) : '';
}
function relTime(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return m + ' min ago';
  if (m < 1440) return new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return new Date(t).toLocaleDateString([], { day: 'numeric', month: 'short' });
}
function renderStats() {
  const saved = stats.words / 40 - stats.words / 150; // typing ~40 wpm vs speaking ~150 wpm
  const n = docs.filter((d) => d.text.trim()).length;
  $('#statsRow').innerHTML = `<div><b>${stats.words.toLocaleString()}</b><span>words spoken</span></div>`
    + `<div><b>${stats.words ? fmtMin(saved) : '0 min'}</b><span>time saved</span></div><div><b>${n}</b><span>documents</span></div>`;
}
function fmtMin(m) { return m < 1 ? '<1 min' : m < 90 ? Math.round(m) + ' min' : (m / 60).toFixed(1) + ' h'; }

// ---------- inserting dictated text ----------
let segments = []; // [{start, text}] for "scratch that"
function insertFinal(raw) {
  raw = String(raw || '').trim();
  if (!raw) return;
  if (C.isScratch(raw)) { scratchLast(); return; }
  const cleaned = C.clean(raw, { commands: settings.commands, fillers: settings.fillers, dictionary: settings.dictionary, grammar: settings.grammar !== false });
  if (!cleaned) return;
  const s = editor.selectionStart ?? editor.value.length, e = editor.selectionEnd ?? s;
  const before = editor.value.slice(0, s);
  const piece = C.joinSegment(before, cleaned);
  editor.setRangeText(piece, s, e, 'end');
  segments.push({ start: s, text: piece });
  stats.words += countWords(cleaned); store.set('stats', stats);
  editor.scrollTop = editor.scrollHeight * (s / Math.max(1, editor.value.length));
  saveDoc(); updateCounts();
}
function scratchLast() {
  const seg = segments.pop();
  if (seg && editor.value.substr(seg.start, seg.text.length) === seg.text) {
    editor.setRangeText('', seg.start, seg.start + seg.text.length, 'end');
    saveDoc(); updateCounts(); toast('Removed: “' + seg.text.trim().slice(0, 40) + '”');
  } else toast('Nothing to scratch');
}

// ---------- speech engines ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const isAndroid = /Android/i.test(navigator.userAgent);
let listening = false, wanted = false, rec = null, silenceTimer = 0, sessionStartWords = 0;

function setListening(on) {
  const was = listening;
  listening = on;
  micBtn.classList.toggle('on', on);
  dock.classList.toggle('live', on);
  micBtn.setAttribute('aria-label', on ? 'Stop dictation' : 'Start dictation');
  if (!polishing) setStatus(on ? 'listening' : 'idle', on ? 'Listening' : 'Ready');
  if (on && !was) startWave();
  if (!on) { interimEl.textContent = ''; micBtn.style.removeProperty('--lvl'); }
  updateCounts();
}

// ---------- waveform ----------
const wave = $('#wave'), wctx = wave.getContext('2d');
let level = 0, target = 0, hasRealLevel = false, waveRaf = 0, analyser = null, micStream = null;
const BARS = 48, bars = new Float32Array(BARS);
function pushLevel(v) { hasRealLevel = true; target = Math.max(target, Math.min(1, v)); }
function startWave() {
  cancelAnimationFrame(waveRaf);
  const dpr = devicePixelRatio || 1;
  const draw = () => {
    const w = wave.clientWidth, h = wave.clientHeight;
    if (wave.width !== w * dpr) { wave.width = w * dpr; wave.height = h * dpr; }
    if (analyser) {
      const buf = new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(buf);
      let sum = 0; for (const x of buf) sum += (x - 128) * (x - 128);
      pushLevel(Math.min(1, Math.sqrt(sum / buf.length) / 28));
    } else if (!hasRealLevel) target = Math.max(target, 0.08 + Math.random() * (interimEl.textContent ? 0.5 : 0.12));
    level += (target - level) * 0.35; target *= 0.86;
    for (let i = BARS - 1; i > 0; i--) bars[i] = bars[i - 1];
    bars[0] = level;
    micBtn.style.setProperty('--lvl', (1 + level * 0.45).toFixed(3));
    wctx.setTransform(dpr, 0, 0, dpr, 0, 0); wctx.clearRect(0, 0, w, h);
    const mid = w / 2, wr = wave.getBoundingClientRect(), cr = $('#btnCopy').getBoundingClientRect();
    const start = Math.max(56, cr.right - wr.left - mid + 12); // bars begin just outside the Polish/Copy buttons
    const gap = Math.max(3, Math.min(6, (mid - start) / (BARS / 2))), bw = Math.max(2, gap * 0.55);
    const col = getComputedStyle(document.documentElement).getPropertyValue('--rec').trim() || '#ff5a6e';
    for (let i = 0; i < BARS / 2; i++) {
      const v = bars[i], bh = Math.max(3, v * h * 0.9), a = 0.85 - i / (BARS / 2) * 0.75;
      wctx.fillStyle = col; wctx.globalAlpha = Math.max(0.08, a);
      const off = start + i * gap;
      if (mid + off > w) break;
      roundRect(mid + off, (h - bh) / 2, bw, bh); roundRect(mid - off - bw, (h - bh) / 2, bw, bh);
    }
    wctx.globalAlpha = 1;
    if (listening || level > 0.01) waveRaf = requestAnimationFrame(draw);
    else wctx.clearRect(0, 0, w, h);
  };
  waveRaf = requestAnimationFrame(draw);
}
function roundRect(x, y, w, h) { const r = Math.min(w / 2, h / 2); wctx.beginPath(); wctx.roundRect ? wctx.roundRect(x, y, w, h, r) : wctx.rect(x, y, w, h); wctx.fill(); }
// Desktop browsers: show the real microphone level (phones keep the mic free for speech recognition).
async function startAnalyser() {
  if (native || isAndroid || matchMedia('(pointer: coarse)').matches || !navigator.mediaDevices) return;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ac.createAnalyser(); analyser.fftSize = 1024;
    ac.createMediaStreamSource(micStream).connect(analyser);
    analyser._ac = ac;
  } catch { analyser = null; }
}
function stopAnalyser() {
  if (micStream) micStream.getTracks().forEach((t) => t.stop());
  if (analyser && analyser._ac) analyser._ac.close().catch(() => {});
  micStream = null; analyser = null; hasRealLevel = false;
}
function bumpSilence() {
  clearTimeout(silenceTimer);
  if (+settings.silence > 0 && wanted) silenceTimer = setTimeout(() => { stopListening(); toast('Stopped after silence'); }, settings.silence * 1000);
}

function startListening() {
  if (wanted) return;
  if (!native && !SR) { toast('This browser has no speech recognition. Use Chrome, Edge or Safari, or the Dictum apps.'); return; }
  wanted = true; sessionStartWords = stats.words; haptic(15);
  if (!matchMedia('(pointer: coarse)').matches) editor.focus({ preventScroll: true });
  if (document.activeElement === editor && editor.selectionStart === 0 && editor.value) editor.setSelectionRange(editor.value.length, editor.value.length);
  if (native) { native.startListening(settings.lang); setListening(true); }
  else { startWeb(); startAnalyser(); }
  bumpSilence();
}
function stopListening() {
  if (!wanted) return;
  wanted = false; clearTimeout(silenceTimer); haptic(8); stopAnalyser();
  if (native) native.stopListening();
  else if (rec) { try { rec.stop(); } catch {} }
  setListening(false);
  onSessionEnd();
}
function onSessionEnd() {
  const dictated = stats.words - sessionStartWords;
  if (dictated <= 0) return;
  if (settings.autoPolish && settings.apiKey) runPolish();
  else if (settings.autoCopy) copyAll(true);
}

function startWeb() {
  rec = new SR();
  rec.lang = settings.lang;
  rec.interimResults = true;
  rec.continuous = !isAndroid; // Android Chrome repeats results in continuous mode; restart per phrase instead
  rec.maxAlternatives = 1;
  rec.onstart = () => setListening(true);
  rec.onresult = (ev) => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const r = ev.results[i];
      if (r.isFinal) insertFinal(r[0].transcript); else interim += r[0].transcript;
    }
    interimEl.textContent = interim;
    bumpSilence();
  };
  rec.onerror = (ev) => {
    if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { wanted = false; toast('Microphone access is blocked. Allow it in the address bar and try again.'); }
    else if (ev.error === 'network') { wanted = false; toast('Speech recognition needs an internet connection in this browser.'); }
    else if (ev.error === 'language-not-supported') { wanted = false; toast('That language is not supported here. Pick another in Settings.'); }
  };
  rec.onend = () => {
    if (wanted) { setTimeout(() => { if (wanted) { try { rec.start(); } catch { startWeb(); } } }, 120); }
    else setListening(false);
  };
  try { rec.start(); } catch (e) { wanted = false; toast('Could not start the microphone: ' + e.message); }
}

// Callbacks from the Android app
window.DictumBridge = {
  partial(t) { interimEl.textContent = t; bumpSilence(); },
  final(t) { interimEl.textContent = ''; insertFinal(t); bumpSilence(); },
  level(v) { pushLevel(Math.max(0, v)); },
  state(on) { if (!on && wanted) { wanted = false; setListening(false); onSessionEnd(); } else setListening(on); },
  error(msg) { toast(msg); },
  resumed() { refreshSetup(); if (bubbleOn() && bubbleTried) { bubbleTried = false; toast('✓ Floating mic is on. Open any app and tap a text box'); } },
  polished(id, text, err) { const cb = pendingNative[id]; delete pendingNative[id]; if (cb) cb(text, err); },
};
const pendingNative = {};

// ---------- polish ----------
let undoValue = null, polishing = false;
async function runPolish() {
  if (polishing) return;
  const hasSel = editor.selectionEnd > editor.selectionStart;
  const s = hasSel ? editor.selectionStart : 0, e = hasSel ? editor.selectionEnd : editor.value.length;
  const text = editor.value.slice(s, e).trim();
  if (!text) { toast('Dictate something first'); return; }
  if (!settings.apiKey) { toast('Add your Claude API key in Settings to use Polish'); openPanel('#dlgSettings'); return; }
  polishing = true; polishBtn.disabled = true; polishBtn.classList.add('busy'); setStatus('polishing', 'Polishing');
  polishBtn.querySelector('span').textContent = 'Polishing…';
  try {
    const out = native ? await nativePolish(text) : await aiPolish({ text, mode: settings.mode, apiKey: settings.apiKey, model: settings.model, custom: settings.custom, dictionary: settings.dictionary });
    undoValue = editor.value;
    editor.setRangeText(out, s, e, 'select');
    undoBtn.hidden = false;
    saveDoc(); updateCounts();
    haptic(10);
    if (settings.autoCopy) copyAll(true); else toast('✨ ' + C.MODES[settings.mode].label + ' version ready');
  } catch (err) {
    toast(describeError(err));
  } finally {
    polishing = false; polishBtn.disabled = false; polishBtn.classList.remove('busy'); setStatus(listening ? 'listening' : 'idle', listening ? 'Listening' : 'Ready');
    polishBtn.querySelector('span').textContent = 'Polish';
  }
}
function nativePolish(text) {
  return new Promise((resolve, reject) => {
    const id = Math.random().toString(36).slice(2);
    pendingNative[id] = (out, err) => (err ? reject(new Error(err)) : resolve(out));
    native.polish(id, text, settings.mode);
  });
}

// ---------- clipboard / share ----------
async function copyAll(auto) {
  const t = editor.value.trim();
  if (!t) { if (!auto) toast('Nothing to copy'); return; }
  try {
    if (native) native.copy(t); else await navigator.clipboard.writeText(t);
    toast(auto ? 'Copied: paste it anywhere' : 'Copied to clipboard');
  } catch { editor.select(); document.execCommand('copy'); toast('Copied'); }
}
async function share() {
  const t = editor.value.trim();
  if (!t) { toast('Nothing to share'); return; }
  if (native) { native.share(t); return; }
  if (navigator.share) { try { await navigator.share({ text: t }); } catch {} } else copyAll();
}

// ---------- UI: modes, panels, settings ----------
function renderModes() {
  const nav = $('#modes'); nav.innerHTML = '';
  Object.entries(C.MODES).forEach(([key, m]) => {
    const b = document.createElement('button');
    b.className = 'chip'; b.innerHTML = svg(ICONS[key] || ICONS.clean) + '<span></span>'; b.lastChild.textContent = m.label; b.title = m.hint;
    b.setAttribute('aria-pressed', String(settings.mode === key));
    b.onclick = () => { settings.mode = key; persistSettings(); renderModes(); haptic(6); toast(m.label + ' · ' + m.hint); };
    nav.appendChild(b);
  });
  $('#styleList').innerHTML = Object.values(C.MODES).map((m) => `<li><b>${m.label}</b>: ${m.hint}</li>`).join('');
}
function renderStarters() {
  const box = $('#starters'); box.innerHTML = '';
  STARTERS.forEach(([mode, title, sub]) => {
    const b = document.createElement('button'); b.className = 'starter';
    b.innerHTML = `<span class="ic">${svg(ICONS[mode])}</span><span><b></b><small></small></span>`;
    b.querySelector('b').textContent = title; b.querySelector('small').textContent = sub;
    b.onclick = () => { settings.mode = mode; persistSettings(); renderModes(); startListening(); };
    box.appendChild(b);
  });
  const h = new Date().getHours();
  $('#hello').textContent = h < 5 ? 'Working late?' : h < 12 ? 'Good morning.' : h < 17 ? 'Good afternoon.' : 'Good evening.';
}
function openPanel(sel) {
  const d = $(sel);
  if (sel === '#dlgHistory') { renderDocs(); renderStats(); }
  if (sel === '#dlgSettings') fillSettings();
  d.showModal();
}
document.querySelectorAll('dialog').forEach((d) => {
  const c = d.querySelector('.close'); if (c) c.onclick = () => d.close();
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
});

function fillSettings() {
  const f = $('#settingsForm');
  refreshSetup();
  $('#langSelect').innerHTML = LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
  for (const el of f.elements) {
    if (!el.name) continue;
    if (el.type === 'checkbox') el.checked = !!settings[el.name]; else el.value = settings[el.name] ?? '';
  }
}
$('#settingsForm').addEventListener('input', (e) => {
  const el = e.target; if (!el.name) return;
  settings[el.name] = el.type === 'checkbox' ? el.checked : el.value;
  persistSettings();
  if (el.name === 'lang' && wanted) { stopListening(); startListening(); }
});
function persistSettings() {
  store.set('settings', settings);
  if (native) native.saveSettings(nativeSettings());
}
// The Android keyboard reuses the same prompts and labels, so they're generated here (one source of truth).
function nativeSettings() {
  const prompts = {}, labels = {};
  Object.keys(C.MODES).forEach((k) => { prompts[k] = C.systemPrompt(k, settings.custom, settings.dictionary); labels[k] = C.MODES[k].label; });
  return JSON.stringify(Object.assign({}, settings, { prompts, labels, modeOrder: Object.keys(C.MODES) }));
}

function renderDocs() {
  const q = $('#historySearch').value.trim().toLowerCase();
  const list = $('#docList'); list.innerHTML = '';
  const shown = docs.filter((d) => d.text.trim() && (!q || d.text.toLowerCase().includes(q)));
  $('#docEmpty').hidden = shown.length > 0;
  shown.forEach((d) => {
    const li = document.createElement('li');
    if (d.id === currentId) li.className = 'current';
    const body = document.createElement('div'); body.className = 'doc-body';
    const title = document.createElement('div'); title.className = 'doc-title'; title.textContent = d.text.trim().split('\n')[0].slice(0, 90);
    const sub = document.createElement('div'); sub.className = 'doc-sub';
    sub.textContent = new Date(d.updated).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) + ' · ' + countWords(d.text) + ' words';
    body.append(title, sub);
    const copy = iconButton('Copy', '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', async (e) => {
      e.stopPropagation(); try { native ? native.copy(d.text) : await navigator.clipboard.writeText(d.text); toast('Copied'); } catch { toast('Copy failed'); }
    });
    const del = iconButton('Delete', '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', (e) => {
      e.stopPropagation();
      docs = docs.filter((x) => x.id !== d.id); store.set('docs', docs);
      if (d.id === currentId) { currentId = null; editor.value = ''; updateCounts(); }
      renderDocs(); renderStats();
    });
    li.append(body, copy, del);
    li.onclick = () => { openDoc(d.id); $('#dlgHistory').close(); };
    list.appendChild(li);
  });
}
function iconButton(label, path, onclick) {
  const b = document.createElement('button'); b.className = 'icon-btn'; b.title = label; b.setAttribute('aria-label', label);
  b.innerHTML = `<svg viewBox="0 0 24 24">${path}</svg>`; b.onclick = onclick; return b;
}
$('#historySearch').addEventListener('input', renderDocs);
$('#btnKbdEnable').onclick = () => native && native.openKeyboardSettings();
$('#btnStepMic').onclick = () => native && native.requestMic && native.requestMic();
$('#btnStepBubble').onclick = () => { if (!native) return; native.openAccessibilitySettings(); bubbleTried = true; };
$('#btnAppInfo').onclick = () => native && native.openAppInfo();
$('#setupBanner').onclick = () => openPanel('#dlgSettings');
let bubbleTried = false;
function bubbleOn() { return !!(native && native.bubbleEnabled && native.bubbleEnabled()); }
function refreshSetup() {
  if (!native || !native.bubbleEnabled) return;
  $('#anyApp').hidden = false; $('#silentRow').hidden = false;
  const mic = native.micGranted(), bub = native.bubbleEnabled();
  $('#stepMic').classList.toggle('done', mic);
  $('#stepBubble').classList.toggle('done', bub);
  $('#restrictedNote').hidden = bub || !(native.sdk() >= 33 && (bubbleTried || mic));
  $('#kbdState').textContent = native.keyboardEnabled() ? '✓ Dictum keyboard is on' : '';
  $('#setupBanner').hidden = bub;
}
$('#btnKbdPick').onclick = () => native && native.pickKeyboard();

$('#btnExport').onclick = () => {
  const text = docs.filter((d) => d.text.trim()).map((d) => `# ${new Date(d.updated).toLocaleString()}\n\n${d.text.trim()}\n`).join('\n---\n\n');
  if (!text) { toast('No documents yet'); return; }
  if (native) { native.share(text); return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
  a.download = 'dictum-documents.md'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#btnWipe').onclick = () => {
  if (!confirm('Delete all saved documents on this device? This cannot be undone.')) return;
  docs = []; currentId = null; editor.value = ''; store.set('docs', docs); updateCounts(); toast('All documents deleted');
};

// ---------- toast ----------
let toastTimer = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ---------- wiring ----------
micBtn.addEventListener('click', () => (wanted ? stopListening() : startListening()));
polishBtn.addEventListener('click', runPolish);
$('#btnCopy').addEventListener('click', () => copyAll(false));
$('#btnShare').addEventListener('click', share);
$('#btnClear').addEventListener('click', () => { if (!editor.value) return; haptic(8); undoValue = editor.value; editor.value = ''; undoBtn.hidden = false; undoBtn.textContent = 'Undo clear'; segments = []; saveDoc(); updateCounts(); });
undoBtn.addEventListener('click', () => { if (undoValue == null) return; editor.value = undoValue; undoValue = null; undoBtn.hidden = true; undoBtn.textContent = 'Undo polish'; saveDoc(); updateCounts(); });
polishBtn.addEventListener('click', () => { undoBtn.textContent = 'Undo polish'; });
$('#btnNew').onclick = newDoc;
$('#btnHistory').onclick = () => openPanel('#dlgHistory');
$('#btnHelp').onclick = () => openPanel('#dlgHelp');
$('#btnSettings').onclick = () => openPanel('#dlgSettings');
editor.addEventListener('input', () => { segments = []; saveDoc(); updateCounts(); });

// Keyboard: Ctrl/⌘+Shift+Space toggles, hold Space outside the editor = push-to-talk, Ctrl+Enter polishes.
let spaceHeld = false;
document.addEventListener('keydown', (e) => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.shiftKey && e.code === 'Space') { e.preventDefault(); wanted ? stopListening() : startListening(); }
  else if (mod && e.key === 'Enter') { e.preventDefault(); runPolish(); }
  else if (mod && e.shiftKey && e.key.toLowerCase() === 'c') { e.preventDefault(); copyAll(false); }
  else if (e.code === 'Space' && !e.repeat && !mod && document.activeElement !== editor && !e.target.closest('input,textarea,select,button,dialog')) {
    e.preventDefault(); spaceHeld = true; startListening();
  }
});
document.addEventListener('keyup', (e) => { if (e.code === 'Space' && spaceHeld) { spaceHeld = false; stopListening(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { saveNow(); if (!native) stopListening(); } });

// ---------- boot ----------
$('#btnWelcomeGo').onclick = () => { store.set('welcomed', true); $('#dlgWelcome').close(); };
$('#btnWelcomeKbd').onclick = () => { store.set('welcomed', true); $('#dlgWelcome').close(); openPanel('#dlgSettings'); };
$('#dlgWelcome').addEventListener('close', () => store.set('welcomed', true));
setInterval(() => { if (!document.hidden) updateCounts(); }, 60000);

(function boot() {
  editor.value = currentDoc().text;
  renderModes(); renderStarters(); updateCounts(); refreshSetup();
  if (!store.get('welcomed', false)) {
    if (native && native.bubbleEnabled && !native.bubbleEnabled()) $('#btnWelcomeKbd').hidden = false;
    setTimeout(() => $('#dlgWelcome').showModal(), 250);
  }
  if (native) $('#engineNote').textContent = 'Phone speech engine';
  else if (!SR) $('#engineNote').textContent = 'Voice needs Chrome, Edge or Safari';
  else $('#engineNote').textContent = matchMedia('(pointer: coarse)').matches ? 'Tap the mic to talk' : 'Ctrl+Shift+Space to talk';
  if (native) native.saveSettings(nativeSettings());
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  const params = new URLSearchParams(location.search);
  if (params.get('listen') === '1') setTimeout(startListening, 300);
})();
