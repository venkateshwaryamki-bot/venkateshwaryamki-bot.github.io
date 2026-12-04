// Types text into whatever app has focus: put it on the clipboard, press Ctrl/Cmd+V, then put back
// what was on the clipboard before. Works in every app that accepts paste, without per-app setup.
const { clipboard, ClipboardItem } = require('electron');
const { execFile, execFileSync } = require('child_process');

const IS_MAC = process.platform === 'darwin';
const IS_LINUX = process.platform === 'linux';
const WAYLAND = IS_LINUX && /wayland/i.test(process.env.XDG_SESSION_TYPE || '');

// On Linux the keyboard library can only send synthetic key events, which many apps ignore.
// xdotool (X11) and wtype (Wayland) send real ones, so use them when installed.
let linuxTool;
function findLinuxTool() {
  if (linuxTool !== undefined) return linuxTool;
  linuxTool = null;
  const tries = WAYLAND ? [['wtype', ['-M', 'ctrl', 'v', '-m', 'ctrl']], ['xdotool', ['key', '--clearmodifiers', 'ctrl+v']]]
    : [['xdotool', ['key', '--clearmodifiers', 'ctrl+v']]];
  for (const [cmd, args] of tries) {
    try { execFileSync('which', [cmd], { stdio: 'ignore' }); linuxTool = { cmd, args }; break; } catch {}
  }
  return linuxTool;
}

function pressPaste(hook, keys) {
  if (IS_LINUX && findLinuxTool()) {
    const t = linuxTool;
    return new Promise((res) => execFile(t.cmd, t.args, { timeout: 3000 }, (err) => res(!err)));
  }
  if (!hook) return Promise.resolve(false);
  hook.keyTap(keys.V, [IS_MAC ? keys.Meta : keys.Ctrl]);
  return Promise.resolve(true);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Electron's clipboard API is asynchronous (W3C style): read every item and type, write them back later.
async function snapshot() {
  try {
    const items = await clipboard.read();
    const out = [];
    for (const item of items) {
      const data = {};
      for (const type of item.types) {
        try { data[type] = await item.getType(type); } catch {}
      }
      if (Object.keys(data).length) out.push(data);
    }
    return out;
  } catch { return []; }
}

async function restore(saved) {
  try {
    if (!saved.length) { clipboard.clear(); return; }
    await clipboard.write(saved.map((d) => new ClipboardItem(d)));
  } catch {}
}

/** hook: the uiohook-napi instance (null if it failed to start). Returns false if the text was only copied. */
async function pasteText(text, hook, keys) {
  const saved = await snapshot();
  await clipboard.writeText(text);
  await sleep(40);
  if (!(await pressPaste(hook, keys))) return false; // left on the clipboard for the user to paste
  await sleep(700); // apps read the clipboard asynchronously after the keystroke
  if ((await clipboard.readText()) === text) await restore(saved); // unless the user copied something meanwhile
  return true;
}

function undo(hook, keys) {
  if (IS_LINUX && findLinuxTool()) {
    const t = linuxTool;
    execFile(t.cmd, t.cmd === 'wtype' ? ['-M', 'ctrl', 'z', '-m', 'ctrl'] : ['key', '--clearmodifiers', 'ctrl+z'], () => {});
  } else if (hook) hook.keyTap(keys.Z, [IS_MAC ? keys.Meta : keys.Ctrl]);
}

module.exports = { pasteText, undo };
