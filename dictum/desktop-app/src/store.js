// Settings, history and usage stats, kept as JSON in the app's user-data folder.
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const IS_MAC = process.platform === 'darwin';
const DEFAULTS = {
  hotkey: IS_MAC ? 'AltRight' : 'CtrlRight',
  language: 'en',
  model: 'base',
  commands: true,
  fillers: true,
  grammar: true,
  dictionary: '',
  trailingSpace: true,
  mode: 'clean',
  alwaysPolish: false,
  custom: '',
  launchAtLogin: true,
  welcomed: false,
  trayHint: false,
};
const HISTORY_MAX = 300;

let dir, settings, history, stats;

function file(name) { return path.join(dir, name); }
function readJson(name, fallback) {
  try { return JSON.parse(fs.readFileSync(file(name), 'utf8')); } catch { return fallback; }
}
function writeJson(name, data) {
  const tmp = file(name + '.tmp');
  fs.writeFileSync(tmp, JSON.stringify(data, null, 1));
  fs.renameSync(tmp, file(name));
}

function load() {
  dir = app.getPath('userData');
  fs.mkdirSync(dir, { recursive: true });
  const raw = readJson('settings.json', {});
  settings = { ...DEFAULTS };
  for (const k of Object.keys(DEFAULTS)) if (k in raw) settings[k] = raw[k]; // drops settings from older versions
  history = readJson('history.json', []);
  stats = { words: 0, seconds: 0, count: 0, ...readJson('stats.json', {}) };
}

function saveSettings() { writeJson('settings.json', settings); }

module.exports = {
  DEFAULTS,
  load,
  get settings() { return settings; },
  get history() { return history; },
  get stats() { return stats; },
  update(patch) {
    for (const k of Object.keys(patch)) if (k in DEFAULTS) settings[k] = patch[k];
    saveSettings();
    return settings;
  },
  addHistory(entry) {
    history.unshift(entry);
    if (history.length > HISTORY_MAX) history.length = HISTORY_MAX;
    writeJson('history.json', history);
    stats.words += (entry.text.match(/\S+/g) || []).length;
    stats.seconds += entry.seconds || 0;
    stats.count += 1;
    writeJson('stats.json', stats);
  },
  clearHistory() { history = []; writeJson('history.json', history); },
  path: () => dir,
};
