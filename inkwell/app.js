/* Inkwell — app shell: storage, library, subjects, focus timer, dialogs, import/export. */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') { for (const [sk, sv] of Object.entries(v)) sk.startsWith('--') ? el.style.setProperty(sk, sv) : (el.style[sk] = sv); }
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
  return el;
}
const ICON = {
  open: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  save: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 15h6M9 18h4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1a1.6 1.6 0 0 1 1.6-1.7h2A5.6 5.6 0 0 0 22 11c0-5-4.5-9-10-9z"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', dots: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', erase: '<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 21"/><path d="M22 21H7"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/>',
  zen: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M9.9 4.2A9 9 0 0 1 12 4c6.4 0 10 8 10 8a16 16 0 0 1-2.2 3.2M6.6 6.6A16 16 0 0 0 2 12s3.6 8 10 8a9 9 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  play: '<path d="M7 4v16l13-8z"/>', pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  tape: '<rect x="2" y="8" width="20" height="8" rx="1.5" transform="rotate(-12 12 12)"/>',
  laser: '<circle cx="17" cy="7" r="3"/><path d="M14.5 9.5 4 20"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  full: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
};
const LOGO_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#15233F"/><path d="M24 39.5 15.6 23.4a6 6 0 0 1 1.3-7.2L20 13.4V9h8v4.4l3.1 2.8a6 6 0 0 1 1.3 7.2z" fill="#fff"/><path d="M24 38V24.6" stroke="#15233F" stroke-width="1.6" stroke-linecap="round"/><circle cx="24" cy="22.4" r="2.1" fill="#15233F"/><rect x="19" y="8" width="10" height="3" rx="1" fill="#fff" opacity=".55"/></svg>';
const svg = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24">${ICON[name] || ''}</svg>`;

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- settings ---------- */
const DEFAULT_SETTINGS = {
  theme: 'system', penOnly: 'auto', sideButton: 'eraser', fingerTaps: true, stab: 0, inkV: 2,
  holdToShape: true, lastBackup: 0, subjects: [], days: [], focusDay: { d: '', m: 0 }, focusTotal: 0,
  timer: null, sounds: true, celebrations: true, view: 'grid', onboarded: false, immersive: true, simple: true,
};
const settings = Object.assign({}, DEFAULT_SETTINGS, (() => { try { return JSON.parse(localStorage.getItem('inkwell.settings')) || {}; } catch { return {}; } })());
if ((settings.inkV || 1) < 2) { settings.stab = 0; settings.inkV = 2; } // v3.1: accurate ink by default
function saveSettings() { try { localStorage.setItem('inkwell.settings', JSON.stringify(settings)); } catch {} }
function applyTheme() {
  const r = document.documentElement;
  if (settings.theme === 'system') delete r.dataset.theme; else r.dataset.theme = settings.theme;
  if (!settings.accent || settings.accent === 'ink') delete r.dataset.accent; else r.dataset.accent = settings.accent;
  window.inkwellBars?.();
}
window.inkwellBars = () => {
  const dark = settings.theme === 'dark' || (settings.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  try { window.InkwellAndroid?.setBars(dark); } catch {}
};
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => window.inkwellBars());
applyTheme();

/* ---------- IndexedDB ---------- */
const DB = {
  _p: null,
  open() {
    return this._p || (this._p = new Promise((res, rej) => {
      const r = indexedDB.open('inkwell', 3);
      r.onupgradeneeded = () => {
        const d = r.result;
        if (!d.objectStoreNames.contains('notebooks')) d.createObjectStore('notebooks', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('pages')) d.createObjectStore('pages', { keyPath: 'id' }).createIndex('nb', 'nb');
        if (!d.objectStoreNames.contains('audio')) d.createObjectStore('audio', { keyPath: 'id' }).createIndex('nb', 'nb');
        if (!d.objectStoreNames.contains('stickers')) d.createObjectStore('stickers', { keyPath: 'id' });
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
  },
  async run(store, mode, fn) {
    const d = await this.open();
    return new Promise((res, rej) => {
      const tx = d.transaction(store, mode), st = tx.objectStore(store);
      let out; const r = fn(st);
      if (r && 'onsuccess' in r) r.onsuccess = () => { out = r.result; };
      tx.oncomplete = () => res(out);
      tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
    });
  },
  get(s, k) { return this.run(s, 'readonly', st => st.get(k)); },
  all(s) { return this.run(s, 'readonly', st => st.getAll()); },
  put(s, v) { return this.run(s, 'readwrite', st => st.put(v)); },
  putMany(s, vs) { return this.run(s, 'readwrite', st => { vs.forEach(v => st.put(v)); }); },
  del(s, k) { return this.run(s, 'readwrite', st => st.delete(k)); },
  delMany(s, ks) { return this.run(s, 'readwrite', st => { ks.forEach(k => st.delete(k)); }); },
  pagesOf(nb) { return this.run('pages', 'readonly', st => st.index('nb').getAll(nb)); },
  audioOf(nb) { return this.run('audio', 'readonly', st => st.index('nb').getAll(nb)); },
};
async function persistStorage() {
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch {}
}

/* ---------- data helpers ---------- */
const COVERS = [
  'linear-gradient(140deg,#6366F1,#A855F7)', 'linear-gradient(140deg,#EC4899,#F97316)', 'linear-gradient(140deg,#06B6D4,#3B82F6)',
  'linear-gradient(140deg,#10B981,#0EA5E9)', 'linear-gradient(140deg,#F59E0B,#EF4444)', 'linear-gradient(140deg,#8B5CF6,#EC4899)',
  'linear-gradient(140deg,#334155,#64748B)', 'linear-gradient(140deg,#0F172A,#4338CA)', 'linear-gradient(140deg,#14532D,#22C55E)',
  'linear-gradient(140deg,#7C2D12,#D97706)', 'linear-gradient(140deg,#FB7185,#FDBA74)', 'linear-gradient(140deg,#67E8F9,#A78BFA)',
];
/* ---------- cover designs: solid, gradient, pattern, texture, photo ---------- */
const COVER_SOLIDS = ['#111827', '#1F2937', '#374151', '#64748B', '#0F172A', '#1E3A8A', '#1D4ED8', '#0369A1', '#0E7490', '#0F766E', '#047857', '#15803D',
  '#4D7C0F', '#A16207', '#B45309', '#C2410C', '#B91C1C', '#BE123C', '#9D174D', '#86198F', '#6D28D9', '#4338CA', '#7C2D12', '#57534E',
  '#F5F0E6', '#E7D8C3', '#FDE2E4', '#DCEFE7', '#DDE7F7', '#EDE4F7', '#FFF1C1', '#E5E7EB'];
const COVER_GRADIENTS = COVERS.concat([
  'linear-gradient(160deg,#0F2027,#203A43,#2C5364)', 'linear-gradient(140deg,#FF9A9E,#FAD0C4)', 'linear-gradient(140deg,#A1C4FD,#C2E9FB)',
  'linear-gradient(140deg,#D4FC79,#96E6A1)', 'linear-gradient(140deg,#F6D365,#FDA085)', 'linear-gradient(140deg,#434343,#000000)',
  'linear-gradient(140deg,#8E2DE2,#4A00E0)', 'linear-gradient(140deg,#11998E,#38EF7D)', 'linear-gradient(140deg,#FC5C7D,#6A82FB)',
  'linear-gradient(180deg,#232526,#414345)', 'linear-gradient(140deg,#E0C3FC,#8EC5FC)', 'linear-gradient(140deg,#F093FB,#F5576C)']);
const W8 = 'rgba(255,255,255,', B8 = 'rgba(0,0,0,';
const COVER_PATTERNS = [
  ['Dots', c => `radial-gradient(${W8}.28) 1.6px, transparent 1.8px) 0 0/14px 14px, ${c}`, '#1D4ED8'],
  ['Stripes', c => `repeating-linear-gradient(45deg, ${W8}.13) 0 9px, transparent 9px 20px), ${c}`, '#0F766E'],
  ['Grid', c => `linear-gradient(${W8}.16) 1px, transparent 1px) 0 0/16px 16px, linear-gradient(90deg, ${W8}.16) 1px, transparent 1px) 0 0/16px 16px, ${c}`, '#1F2937'],
  ['Plaid', c => `repeating-linear-gradient(0deg, ${B8}.16) 0 10px, transparent 10px 34px), repeating-linear-gradient(90deg, ${B8}.16) 0 10px, transparent 10px 34px), repeating-linear-gradient(0deg, ${W8}.12) 0 2px, transparent 2px 17px), ${c}`, '#B91C1C'],
  ['Checks', c => `conic-gradient(${W8}.16) 25%, transparent 0 50%, ${W8}.16) 0 75%, transparent 0) 0 0/26px 26px, ${c}`, '#6D28D9'],
  ['Zigzag', c => `linear-gradient(135deg, ${W8}.14) 25%, transparent 25%) -11px 0/22px 22px, linear-gradient(225deg, ${W8}.14) 25%, transparent 25%) -11px 0/22px 22px, linear-gradient(315deg, ${W8}.14) 25%, transparent 25%) 0 0/22px 22px, linear-gradient(45deg, ${W8}.14) 25%, transparent 25%) 0 0/22px 22px, ${c}`, '#C2410C'],
  ['Waves', c => `radial-gradient(circle at 50% 100%, transparent 9px, ${W8}.14) 10px, ${W8}.14) 12px, transparent 13px) 0 0/26px 14px, ${c}`, '#0369A1'],
  ['Stars', c => `radial-gradient(${W8}.75) 1px, transparent 1.4px) 0 0/40px 40px, radial-gradient(${W8}.4) 1px, transparent 1.4px) 20px 14px/40px 40px, radial-gradient(${W8}.55) .8px, transparent 1.2px) 8px 28px/40px 40px, ${c}`, '#0F172A'],
  ['Lines', c => `repeating-linear-gradient(0deg, ${W8}.14) 0 1px, transparent 1px 12px), ${c}`, '#4338CA'],
  ['Diamonds', c => `linear-gradient(45deg, ${W8}.1) 25%, transparent 25% 75%, ${W8}.1) 75%) 0 0/30px 30px, linear-gradient(45deg, ${W8}.1) 25%, transparent 25% 75%, ${W8}.1) 75%) 15px 15px/30px 30px, ${c}`, '#9D174D'],
  ['Confetti', c => `radial-gradient(#FDE047 2px, transparent 2.5px) 0 0/34px 34px, radial-gradient(#F472B6 2px, transparent 2.5px) 17px 11px/34px 34px, radial-gradient(#60A5FA 2px, transparent 2.5px) 9px 23px/34px 34px, ${c}`, '#1E293B'],
  ['Hearts', c => `radial-gradient(circle at 40% 40%, ${W8}.2) 3px, transparent 3.5px) 0 0/24px 24px, radial-gradient(circle at 60% 40%, ${W8}.2) 3px, transparent 3.5px) 0 0/24px 24px, ${c}`, '#BE123C'],
];
const COVER_TEXTURES = [
  ['Leather', `radial-gradient(120% 90% at 30% 15%, ${W8}.14), transparent 60%), radial-gradient(${B8}.18) 1px, transparent 1.2px) 0 0/4px 4px, radial-gradient(${W8}.06) 1px, transparent 1.2px) 2px 2px/4px 4px, #5B3A24`],
  ['Navy leather', `radial-gradient(120% 90% at 30% 15%, ${W8}.12), transparent 60%), radial-gradient(${B8}.22) 1px, transparent 1.2px) 0 0/4px 4px, #1E2A44`],
  ['Linen', `repeating-linear-gradient(0deg, ${B8}.05) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, ${B8}.05) 0 1px, transparent 1px 3px), #D9CBB3`],
  ['Kraft', `radial-gradient(${B8}.06) 1px, transparent 1.3px) 0 0/5px 5px, radial-gradient(${W8}.1) 1px, transparent 1.3px) 2px 3px/7px 7px, #C29A6B`],
  ['Canvas', `repeating-linear-gradient(45deg, ${W8}.05) 0 2px, transparent 2px 4px), repeating-linear-gradient(-45deg, ${B8}.05) 0 2px, transparent 2px 4px), #3F6150`],
  ['Marble', `linear-gradient(115deg, transparent 40%, ${B8}.06) 45%, transparent 52%), linear-gradient(35deg, transparent 55%, ${B8}.05) 58%, transparent 63%), linear-gradient(165deg, transparent 20%, ${B8}.04) 24%, transparent 30%), #F3F1EE`],
  ['Terrazzo', `radial-gradient(circle at 20% 30%, #E07A5F 0 4px, transparent 5px), radial-gradient(circle at 70% 20%, #81B29A 0 3px, transparent 4px), radial-gradient(circle at 45% 70%, #3D405B 0 3px, transparent 4px), radial-gradient(circle at 85% 65%, #F2CC8F 0 5px, transparent 6px), radial-gradient(circle at 15% 85%, #81B29A 0 3px, transparent 4px) 0 0/90px 90px, #F4F1DE`],
  ['Denim', `repeating-linear-gradient(135deg, ${W8}.07) 0 1px, transparent 1px 4px), repeating-linear-gradient(45deg, ${B8}.12) 0 1px, transparent 1px 3px), #2F4A73`],
  ['Velvet', `radial-gradient(130% 100% at 20% 0%, ${W8}.18), transparent 55%), radial-gradient(130% 100% at 100% 100%, ${B8}.35), transparent 60%), #6B1E3B`],
  ['Cork', `radial-gradient(${B8}.12) 1.2px, transparent 1.6px) 0 0/6px 6px, radial-gradient(#8B5E34 1px, transparent 1.6px) 3px 2px/9px 9px, #C69C6D`],
];
const COVER_LOOKS = [['label', 'Label'], ['band', 'Band'], ['minimal', 'Title'], ['peek', 'Page preview']];
const COVER_ICONS = ['', '📘', '📗', '📕', '📙', '✏️', '🧪', '🧬', '⚛️', '🧮', '📐', '💻', '🎨', '🎵', '🌍', '📜', '💼', '🧠', '⭐', '🌸', '☕', '🗓️', '💡', '❤️'];
function lightBg(css) { // is the cover's base colour light? (then cover text is dark)
  const m = String(css || '').match(/#([0-9a-f]{6})\s*$/i); if (!m) return false;
  const v = parseInt(m[1], 16), r = v >> 16 & 255, g = v >> 8 & 255, b = v & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
}
function coverEl(nb, opts = {}) {
  const look = nb.look || 'peek', s = subjectById(nb.folder), light = lightBg(nb.cover || '');
  const kids = [h('div', { class: 'spine' })];
  if (look === 'peek') {
    kids.push(h('div', { class: 'label' }, s ? `${s.emoji} ${s.name}` : '✦ Notebook'));
    if (!nb.lock) kids.push(h('div', { class: 'sheet', style: nb.thumb ? { backgroundImage: `url(${nb.thumb})` } : { background: (PAPERS[nb.paper] || PAPERS.white).bg } }));
  } else if (look === 'label') {
    kids.push(h('div', { class: 'plate' }, nb.icon ? h('div', { class: 'ic' }, nb.icon) : null, h('div', { class: 'pt' }, nb.title || 'Untitled'), s ? h('div', { class: 'ps' }, s.name) : null));
  } else if (look === 'band') {
    kids.push(h('div', { class: 'band' }, nb.icon ? h('span', { class: 'ic' }, nb.icon) : null, h('span', { class: 'pt' }, nb.title || 'Untitled')));
  } else {
    kids.push(h('div', { class: 'mini' + (light ? ' dark' : '') }, nb.icon ? h('div', { class: 'ic' }, nb.icon) : null, h('div', { class: 'pt' }, nb.title || 'Untitled')));
  }
  if (nb.lock) kids.push(h('div', { class: 'lockmark', html: '<svg class="i" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' }));
  return h(opts.tag || 'div', { class: 'cover look-' + look, style: { '--cc': nb.cover }, onclick: opts.onclick }, ...kids, ...(opts.extra || []));
}
async function photoCover() {
  return new Promise(res => {
    const inp = h('input', { type: 'file', accept: 'image/*' });
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return res(null);
      try {
        const bmp = await createImageBitmap(f), W0 = 540, H0 = 700, sc = Math.max(W0 / bmp.width, H0 / bmp.height);
        const c = h('canvas', { width: W0, height: H0 }), x = c.getContext('2d');
        x.drawImage(bmp, (W0 - bmp.width * sc) / 2, (H0 - bmp.height * sc) / 2, bmp.width * sc, bmp.height * sc); bmp.close();
        res(`url("${c.toDataURL('image/jpeg', 0.82)}") center/cover no-repeat`);
      } catch { toast('Couldn’t use that photo'); res(null); }
    };
    inp.click();
  });
}
/* the cover designer used by "New notebook" and "Change cover" */
function coverDesigner(st, onChange) {
  let tab = COVER_SOLIDS.includes(st.cover) ? 'solid' : COVER_GRADIENTS.includes(st.cover) ? 'grad' : /url\(/.test(st.cover) ? 'photo' : COVER_TEXTURES.some(t => t[1] === st.cover) ? 'tex' : COVER_PATTERNS.some(p => st.cover.includes(p[2])) ? 'pat' : 'grad';
  let patBase = '#1D4ED8';
  const wrap = h('div', { class: 'cdz' });
  const preview = h('div', { class: 'cdz-prev' });
  const opts = h('div', {});
  const set = patch => { Object.assign(st, patch); onChange && onChange(); draw(); };
  const sw = (css, on, title) => h('button', { class: 'cov' + (on ? ' on' : ''), style: { '--c': css }, title: title || '', 'aria-label': title || 'Cover', onclick: () => set({ cover: css }) });
  const draw = () => {
    preview.innerHTML = ''; preview.append(coverEl({ ...st, title: st.title || 'Untitled', look: st.look }));
    opts.innerHTML = '';
    const tabs = seg([['solid', 'Colours'], ['grad', 'Gradients'], ['pat', 'Patterns'], ['tex', 'Textures'], ['photo', 'Photo']], tab, v => { tab = v; draw(); });
    const grid = h('div', { class: 'opts cdz-grid' });
    if (tab === 'solid') COVER_SOLIDS.forEach(c => grid.append(sw(c, st.cover === c)));
    if (tab === 'grad') COVER_GRADIENTS.forEach(c => grid.append(sw(c, st.cover === c)));
    if (tab === 'tex') COVER_TEXTURES.forEach(([n, c]) => grid.append(sw(c, st.cover === c, n)));
    if (tab === 'pat') {
      COVER_PATTERNS.forEach(([n, f, d]) => { const css = f(patBase === '#1D4ED8' ? d : patBase); grid.append(sw(css, st.cover === css, n)); });
      const bases = h('div', { class: 'opts', style: { marginTop: '8px' } }, h('small', { style: { color: 'var(--muted)', alignSelf: 'center', marginRight: '4px' } }, 'Pattern colour'));
      ['#1D4ED8', '#0F766E', '#B91C1C', '#6D28D9', '#C2410C', '#0F172A', '#BE123C', '#A16207'].forEach(c => bases.append(h('button', { class: 'dotc' + (patBase === c ? ' on' : ''), style: { '--c': c }, onclick: () => { patBase = c; draw(); } })));
      opts.append(tabs, grid, bases);
    }
    if (tab === 'photo') {
      grid.append(h('button', { class: 'btn small primary', onclick: async () => { const css = await photoCover(); if (css) set({ cover: css }); } }, 'Choose a photo…'),
        h('small', { style: { color: 'var(--muted)', alignSelf: 'center' } }, 'Any picture from your gallery becomes the cover.'));
    }
    if (tab !== 'pat') opts.append(tabs, grid);
    opts.append(
      h('div', { class: 'cdz-row' }, h('span', {}, 'Layout'), seg(COVER_LOOKS, st.look, v => set({ look: v }))),
      st.look !== 'peek' ? h('div', { class: 'cdz-row' }, h('span', {}, 'Icon'), h('div', { class: 'opts cdz-icons' }, COVER_ICONS.map(ic => h('button', { class: 'emo-btn' + ((st.icon || '') === ic ? ' on' : ''), onclick: () => set({ icon: ic }) }, ic || '∅')))) : null);
  };
  wrap.append(preview, opts); draw();
  return { el: wrap, redraw: draw };
}

const SUBJECT_EMOJI = ['📘', '📗', '📕', '📙', '🧪', '🧬', '⚛️', '🧮', '📐', '💻', '🎨', '🎵', '🌍', '📜', '💼', '🧠', '✍️', '⭐', '🏛️', '🩺', '⚖️', '📊', '🗣️', '🌱'];
const SUBJECT_COLORS = ['#E0E7FF', '#FCE7F3', '#DCFCE7', '#FEF3C7', '#CFFAFE', '#EDE9FE', '#FFE4E6', '#E2E8F0'];
const subjectById = id => settings.subjects.find(s => s.id === id);
const isPdf = nb => !!(nb && nb.pdf);

function newPage(nbId, template, paper, size) {
  return { id: uid(), nb: nbId, template: template || 'lined', paper: paper || 'white', h: PAGE_SIZES[size] || PAGE_SIZES.a4, bg: null, items: [] };
}
async function createNotebook({ title, cover, template, paper, size, folder, look, icon }) {
  const id = uid(), now = Date.now();
  const p = newPage(id, template, paper, size);
  const nb = { id, title: title || 'Untitled', cover: cover || COVERS[0], template, paper, size, folder: folder || null, created: now, updated: now, pageIds: [p.id], fav: false, trashed: 0, thumb: null, text: '', recs: 0, look: look || 'label', icon: icon || '' };
  await DB.put('pages', p); await DB.put('notebooks', nb);
  return nb;
}
function fmtDate(t) {
  const d = new Date(t), now = new Date();
  if (d.toDateString() === now.toDateString()) return 'Today, ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
}
const fmtTime = s => { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; };
const blobToDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
const dataURLToBlob = async u => (await fetch(u)).blob();
const NATIVE = window.InkwellAndroid || null;
/* Full screen: in the Android app the system bars stay hidden on every screen (Settings → Full screen).
   The editor's ⛶ button additionally hides the app's own header. */
let editorWantsFull = false;
function syncImmersive() {
  const want = (NATIVE ? settings.immersive !== false : false) || editorWantsFull;
  try { NATIVE?.setImmersive(want); } catch {}
  if (!NATIVE) {
    try {
      if (want && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      if (!want && document.fullscreenElement && !webFullPinned) document.exitFullscreen?.();
    } catch {}
  }
}
let webFullPinned = false; // web: library full-screen button
function toggleWebFullscreen() {
  try {
    if (document.fullscreenElement) { webFullPinned = false; document.exitFullscreen(); }
    else { webFullPinned = true; document.documentElement.requestFullscreen?.().catch(() => toast('Full screen isn’t allowed here')); }
  } catch {}
}
// keyboard open → show the bars so the page can resize above it, then hide them again
document.addEventListener('focusin', e => { if (NATIVE && /^(INPUT|TEXTAREA)$/.test(e.target.tagName) && !/range|checkbox|color/.test(e.target.type)) try { NATIVE.setTyping(true); } catch {} });
document.addEventListener('focusout', e => { if (NATIVE && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) setTimeout(() => { if (!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) try { NATIVE.setTyping(false); } catch {} }, 120); });
function download(blob, name) {
  if (NATIVE) { // Android app: hand the file to the system "Save to…" dialog
    blobToDataURL(blob).then(u => NATIVE.saveFile(u.slice(u.indexOf(',') + 1), name, blob.type || 'application/octet-stream'));
    return;
  }
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function shareOrDownload(blob, name) {
  try {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  download(blob, name);
}
const safeName = s => (s || 'notebook').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 80) || 'notebook';
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* ---------- fun: confetti & chime ---------- */
function confetti(n = 140) {
  if (!settings.celebrations || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('#confetti'), x = c.getContext('2d'), dpr = devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#6366F1', '#A855F7', '#EC4899', '#F59E0B', '#10B981', '#06B6D4', '#FDE047'];
  const P = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 160, y: innerHeight * .35, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 5,
    r: Math.random() * Math.PI, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)],
  }));
  const t0 = performance.now();
  (function step(now) {
    x.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of P) {
      p.vy += .42; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore();
    }
    if (now - t0 < 3200) requestAnimationFrame(step); else x.clearRect(0, 0, innerWidth, innerHeight);
  })(t0);
}
function chime() {
  if (!settings.sounds) return;
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.12;
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.75);
    });
  } catch {}
}

/* ---------- streaks ---------- */
function streak() {
  const set = new Set(settings.days); let n = 0; const d = new Date();
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function markActiveDay() {
  const k = dayKey();
  if (settings.days.includes(k)) return;
  settings.days.push(k); settings.days = settings.days.slice(-400); saveSettings();
  const s = streak();
  if ([3, 7, 14, 21, 30, 50, 100, 200, 365].includes(s)) { setTimeout(() => { confetti(); chime(); toast(`🔥 ${s}-day writing streak! Keep it going`, 3500); }, 300); }
}

/* ---------- focus timer (Pomodoro) ---------- */
const Focus = {
  iv: null,
  start(min) {
    settings.timer = { end: Date.now() + min * 60000, total: min }; saveSettings();
    toast(`Focus for ${min} minutes — you've got this ✨`); this.run();
  },
  stop(done) {
    const t = settings.timer; settings.timer = null;
    clearInterval(this.iv); this.iv = null; $('#focus-pill').hidden = true;
    if (done && t) {
      const k = dayKey();
      if (settings.focusDay.d !== k) settings.focusDay = { d: k, m: 0 };
      settings.focusDay.m += t.total; settings.focusTotal += t.total;
      confetti(180); chime(); navigator.vibrate?.([30, 60, 30]);
      toast(`🎉 Focus session done! ${settings.focusDay.m} min today. Take a 5-minute break.`, 4500);
    }
    saveSettings();
    if (done) Library.renderHero();
  },
  run() {
    const pill = $('#focus-pill'); clearInterval(this.iv);
    const tick = () => {
      const t = settings.timer; if (!t) return this.stop(false);
      const left = (t.end - Date.now()) / 1000;
      if (left <= 0) return this.stop(true);
      pill.hidden = false;
      pill.innerHTML = `<span class="ring" style="--p:${1 - left / (t.total * 60)}"></span>Focus · ${fmtTime(left)}`;
    };
    tick(); this.iv = setInterval(tick, 1000);
  },
  dialog(anchor) {
    const grid = h('div', { class: 'timer-grid' });
    [[15, 'Quick'], [25, 'Pomodoro'], [45, 'Deep'], [60, 'Marathon']].forEach(([m, l]) =>
      grid.append(h('button', { onclick: () => { P.close(); this.start(m); } }, String(m), h('small', {}, l))));
    const P = popover(anchor, h('div', {}, h('h4', {}, '⏱ Focus timer'), grid,
      h('p', { style: { margin: '12px 0 0', fontSize: '12.5px', color: 'var(--muted)' } }, 'Write without distractions. You get a little celebration when the session ends.')), { pad: true });
  },
};
function focusTodayMin() { return settings.focusDay.d === dayKey() ? settings.focusDay.m : 0; }

/* ---------- overlays: modal, popover, menu ---------- */
const layer = $('#layer');
function closeOverlays() { layer.innerHTML = ''; }
function modal(title, body, actions, sub) {
  const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, h('h2', {}, title), sub ? h('p', { class: 'sub' }, sub) : null, body);
  box.append(h('button', { class: 'icon-btn modal-x', title: 'Close', html: svg('x'), onclick: () => close() }));
  const scrim = h('div', { class: 'scrim', onpointerdown: e => { if (e.target === scrim) close(); } }, box);
  function close() { scrim.remove(); }
  if (actions) box.append(h('div', { class: 'actions' }, actions.map(a => h('button', { class: 'btn ' + (a.cls || ''), onclick: async () => { if ((await a.on?.()) !== false) close(); } }, a.label))));
  layer.append(scrim);
  return { close, box };
}
function popover(anchor, content, opts = {}) {
  const scrim = h('div', { class: 'scrim clear', onpointerdown: e => { if (e.target === scrim) close(); } });
  const pop = h('div', { class: 'pop' + (opts.pad ? ' pad' : '') }, content);
  scrim.append(pop); layer.append(scrim);
  const place = () => {
    const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x = r.left + r.width / 2 - pw / 2, y = r.bottom + 8;
    if (y + ph > innerHeight - 8) y = Math.max(8, r.top - ph - 8);
    x = clamp(x, 8, innerWidth - pw - 8);
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
  };
  place();
  function close() { scrim.remove(); opts.onClose?.(); }
  return { close, pop, place };
}
function menu(anchor, items) {
  let P;
  const list = items.filter(Boolean).map(it => it === '-' ? h('div', { class: 'menu-sep' }) :
    h('button', { class: 'menu-item' + (it.danger ? ' danger' : ''), html: (it.emoji ? `<span class="emo">${it.emoji}</span>` : svg(it.icon)) + '<span></span>', onclick: () => { P.close(); it.on(); } }));
  items.filter(Boolean).forEach((it, i) => { if (it !== '-') list[i].lastChild.textContent = it.label; });
  P = popover(anchor, list);
  return P;
}
function confirmDialog(title, text, okLabel = 'Delete', danger = true) {
  return new Promise(res => {
    modal(title, h('p', { style: { margin: 0, color: 'var(--muted)' } }, text), [
      { label: 'Cancel', on: () => res(false) },
      { label: okLabel, cls: danger ? 'danger' : 'primary', on: () => res(true) },
    ]);
  });
}
function promptDialog(title, value, okLabel = 'Save') {
  return new Promise(res => {
    const inp = h('input', { class: 'input', value: value || '' });
    const m = modal(title, inp, [{ label: 'Cancel', on: () => res(null) }, { label: okLabel, cls: 'primary', on: () => res(inp.value.trim()) }]);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { res(inp.value.trim()); m.close(); } });
    setTimeout(() => { inp.focus(); inp.select(); }, 30);
  });
}
function seg(options, value, onChange) {
  const wrap = h('div', { class: 'seg' });
  options.forEach(([v, label]) => wrap.append(h('button', { class: v === value ? 'on' : '', onclick: () => { [...wrap.children].forEach(b => b.classList.remove('on')); wrap.children[options.findIndex(o => o[0] === v)].classList.add('on'); onChange(v); } }, label)));
  return wrap;
}
function toggle(on, onChange) {
  const t = h('button', { class: 'toggle' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(!!on) });
  t.onclick = () => { on = !on; t.classList.toggle('on', on); t.setAttribute('aria-checked', String(on)); onChange(on); };
  return t;
}
function tplPreview(tpl, paper) {
  const c = h('canvas', { width: 124, height: 160 });
  const x = c.getContext('2d'); x.scale(124 / PAGE_W, 124 / PAGE_W);
  const ph = 160 * PAGE_W / 124;
  x.fillStyle = (PAPERS[paper] || PAPERS.white).bg; x.fillRect(0, 0, PAGE_W, ph);
  drawTemplate(x, tpl, paper, ph, 4.5);
  return c;
}
function pickerRow(list, current, render, onPick) {
  const wrap = h('div', { class: 'opts' });
  const draw = () => { wrap.innerHTML = ''; list.forEach(v => { const b = render(v, v === current); b.onclick = () => { current = v; onPick(v); draw(); }; wrap.append(b); }); };
  draw(); return wrap;
}

/* ---------- subjects (folders) ---------- */
function subjectDialog(subj) {
  const st = subj ? { ...subj } : { id: uid(), name: '', emoji: SUBJECT_EMOJI[Math.floor(Math.random() * 12)], color: SUBJECT_COLORS[Math.floor(Math.random() * SUBJECT_COLORS.length)] };
  const name = h('input', { class: 'input', placeholder: 'e.g. Physics, History, Work…', value: st.name });
  const body = h('div', {},
    h('label', { class: 'field' }, h('span', {}, 'Name'), name),
    h('div', { class: 'field' }, h('span', {}, 'Icon'), pickerRow(SUBJECT_EMOJI, st.emoji, (e, on) => h('button', { class: 'emo-btn' + (on ? ' on' : '') }, e), e => { st.emoji = e; })),
    h('div', { class: 'field' }, h('span', {}, 'Colour'), pickerRow(SUBJECT_COLORS, st.color, (c, on) => h('button', { class: 'dotc' + (on ? ' on' : ''), style: { '--c': c } }), c => { st.color = c; })),
  );
  const save = () => {
    st.name = name.value.trim(); if (!st.name) { toast('Give the subject a name'); return false; }
    const i = settings.subjects.findIndex(s => s.id === st.id);
    if (i >= 0) settings.subjects[i] = st; else settings.subjects.push(st);
    saveSettings(); if (!subj) Library.filter = 's:' + st.id; Library.render();
  };
  const m = modal(subj ? 'Edit subject' : 'New subject', body, [{ label: 'Cancel' }, { label: subj ? 'Save' : 'Create', cls: 'primary', on: save }]);
  name.addEventListener('keydown', e => { if (e.key === 'Enter' && save() !== false) m.close(); });
  setTimeout(() => name.focus(), 50);
}
async function deleteSubject(s) {
  if (!(await confirmDialog(`Delete “${s.name}”?`, 'Notebooks inside are kept and moved to All notebooks.', 'Delete subject'))) return;
  settings.subjects = settings.subjects.filter(x => x.id !== s.id); saveSettings();
  for (const nb of Library.list.filter(n => n.folder === s.id)) { nb.folder = null; await DB.put('notebooks', nb); }
  if (Library.filter === 's:' + s.id) Library.filter = 'all';
  Library.render();
}

/* ---------- new notebook dialog ---------- */
function newNotebookDialog(defaults = {}) {
  const cur = Library.filter.startsWith('s:') ? Library.filter.slice(2) : null;
  const st = { title: '', cover: COVERS[Math.floor(Math.random() * COVERS.length)], look: 'label', icon: '', template: 'lined', paper: 'white', size: 'a4', folder: cur, ...defaults };
  const title = h('input', { class: 'input', placeholder: 'Untitled notebook', value: st.title });
  const designer = coverDesigner(st);
  title.addEventListener('input', () => { st.title = title.value; designer.redraw(); });
  const tpls = h('div', { class: 'opts' });
  const drawTpls = () => {
    tpls.innerHTML = '';
    TEMPLATES.forEach(([k, label]) => tpls.append(h('button', { class: 'tpl' + (k === st.template ? ' on' : ''), onclick: () => { st.template = k; drawTpls(); } }, tplPreview(k, st.paper), label)));
  };
  drawTpls();
  const subj = h('select', { class: 'input' }, h('option', { value: '' }, 'No subject'), settings.subjects.map(s => h('option', { value: s.id, selected: s.id === st.folder }, `${s.emoji}  ${s.name}`)));
  const body = h('div', {},
    h('label', { class: 'field' }, h('span', {}, 'Title'), title),
    settings.subjects.length ? h('label', { class: 'field' }, h('span', {}, 'Subject'), subj) : null,
    h('div', { class: 'field' }, h('span', {}, 'Cover'), designer.el),
    h('div', { class: 'field' }, h('span', {}, 'Paper template'), tpls),
    h('div', { class: 'field' }, h('span', {}, 'Paper colour'), seg([['white', 'White'], ['cream', 'Cream'], ['gray', 'Grey'], ['dark', 'Dark'], ['green', 'Board']], st.paper, v => { st.paper = v; drawTpls(); })),
    h('div', { class: 'field' }, h('span', {}, 'Page size'), seg([['a4', 'A4'], ['letter', 'Letter'], ['square', 'Square'], ['wide', '16:9']], st.size, v => { st.size = v; })),
  );
  const create = async () => {
    st.title = title.value.trim() || 'Untitled';
    st.folder = subj.value || null;
    const first = !(await DB.all('notebooks')).length;
    const nb = await createNotebook(st);
    if (first) setTimeout(() => { confetti(); toast('Your first notebook 🎉 Happy writing!'); }, 400);
    openNotebook(nb.id);
  };
  const m = modal('New notebook', body, [{ label: 'Cancel' }, { label: 'Create', cls: 'primary', on: create }]);
  title.addEventListener('keydown', e => { if (e.key === 'Enter') { m.close(); create(); } });
  setTimeout(() => title.focus(), 50);
}

/* ---------- settings dialog ---------- */
function settingsDialog() {
  const sec = (title, ...r) => h('div', { class: 'set-sec' }, h('h3', {}, title), ...r);
  const all = [
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Palm rejection'), h('small', {}, 'Auto = once your stylus is detected, fingers only scroll & zoom.')),
      seg([['auto', 'Auto'], ['on', 'Pen only'], ['off', 'Off']], settings.penOnly, v => { settings.penOnly = v; saveSettings(); window.Editor?.refreshFinger?.(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Stylus side button'), h('small', {}, 'Hold the S Pen button while writing to…')),
      seg([['eraser', 'Erase'], ['lasso', 'Lasso'], ['none', 'Nothing']], settings.sideButton, v => { settings.sideButton = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Simple writing screen'), h('small', {}, 'A calm page with just the essential tools. Everything else is in ⋯ and ＋. Turn off to show every tool.')),
      toggle(settings.simple !== false, v => { settings.simple = v; saveSettings(); window.Editor?.applySimple?.(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Hold to draw shapes'), h('small', {}, 'Pause at the end of a stroke to snap it to a line, circle, rectangle…')),
      toggle(settings.holdToShape, v => { settings.holdToShape = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Finger tap gestures'), h('small', {}, 'Two-finger tap = undo, three-finger tap = redo, one-finger tap on study tape = reveal.')),
      toggle(settings.fingerTaps, v => { settings.fingerTaps = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Ink smoothing'), h('small', {}, 'Off (left) = ink exactly follows your pen. Move right to smooth shaky lines.')),
      h('input', { type: 'range', class: 'range', min: 0, max: 0.6, step: 0.05, value: settings.stab, style: { maxWidth: '160px' }, oninput: e => { settings.stab = +e.target.value; saveSettings(); } })),
    NATIVE ? h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Full screen'), h('small', {}, 'Hide Android’s status and navigation bars on every screen. Swipe from the edge to see them briefly.')),
      toggle(settings.immersive !== false, v => { settings.immersive = v; saveSettings(); syncImmersive(); })) : null,
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Accent colour'), h('small', {}, 'Used for buttons, selection and highlights across the app.')),
      h('div', { class: 'opts' }, [['ink', '#2F5BD3', 'Ink blue'], ['graphite', '#3F3F46', 'Graphite'], ['forest', '#1F7A55', 'Forest'], ['burgundy', '#9E2F4E', 'Burgundy'], ['teal', '#0E7C86', 'Teal'], ['amber', '#B25A07', 'Amber']].map(([k, c, n]) => {
        const b = h('button', { class: 'dotc acc' + ((settings.accent || 'ink') === k ? ' on' : ''), style: { '--c': c }, title: n, 'aria-label': n });
        b.onclick = () => { settings.accent = k; saveSettings(); applyTheme(); b.parentElement.querySelectorAll('.acc').forEach(x => x.classList.toggle('on', x === b)); };
        return b;
      }))),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Theme'), h('small', {}, 'Follow your tablet, or force light or dark.')),
      seg([['system', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], settings.theme, v => { settings.theme = v; saveSettings(); applyTheme(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Celebrations & sounds'), h('small', {}, 'Confetti and a chime for streaks and finished focus sessions.')),
      toggle(settings.celebrations, v => { settings.celebrations = settings.sounds = v; saveSettings(); if (v) confetti(60); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Backup'), h('small', { id: 'st-usage' }, 'Your notes live on this device. Back up regularly.')),
      h('div', { class: 'opts' }, h('button', { class: 'btn small primary', onclick: () => backupAll() }, 'Back up all'), h('button', { class: 'btn small', onclick: () => $('#f-backup').click() }, 'Restore'))),
  ];
  if (!NATIVE) all.push(h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Android app'), h('small', {}, 'Install Inkwell as a native app (APK) on your tablet.')), h('a', { class: 'btn small', href: 'Inkwell.apk', download: 'Inkwell.apk' }, 'Download APK')));
  all.push(h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Privacy'), h('small', {}, 'No accounts, no ads, no tracking. Your notes never leave this device.')), h('a', { class: 'btn small', href: 'https://venkateshwaryamki-bot.github.io/inkwell/privacy.html', target: '_blank', rel: 'noopener' }, 'Privacy policy')));
  all.push(h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Welcome tour'), h('small', {}, 'See the quick introduction again.')), h('button', { class: 'btn small', onclick: () => { closeOverlays(); onboarding(); } }, 'Show tour')));
  const rows = h('div', {},
    sec('Writing', all[2], all[0], all[1], all[3], all[5]),
    sec('Gestures', all[4]),
    sec('Appearance', all[6], all[7], all[8], all[9]),
    sec('Data & help', ...all.slice(10)));
  modal('Settings', rows, [{ label: 'Done', cls: 'primary' }], 'Tune Inkwell for your stylus and the way you write.');
  navigator.storage?.estimate?.().then(e => {
    const el = $('#st-usage'); if (el) el.textContent = `Using ${(e.usage / 1048576).toFixed(1)} MB on this device. Back up regularly.`;
  }).catch(() => {});
}

/* ---------- backup / restore ---------- */
async function serializeNotebook(nb) {
  const pages = await DB.pagesOf(nb.id), byId = new Map(pages.map(p => [p.id, p]));
  const out = [];
  for (const pid of nb.pageIds) { const p = byId.get(pid); if (p) out.push({ ...p, bg: p.bg ? await blobToDataURL(p.bg) : null }); }
  const audio = [];
  for (const a of await DB.audioOf(nb.id)) audio.push({ ...a, blob: await blobToDataURL(a.blob) });
  return { ...nb, pages: out, audio };
}
async function backupNotebooks(nbs, name) {
  toast('Preparing backup…', 6000);
  const data = { app: 'inkwell', v: 2, exported: Date.now(), subjects: settings.subjects, notebooks: [] };
  for (const nb of nbs) data.notebooks.push(await serializeNotebook(nb));
  await shareOrDownload(new Blob([JSON.stringify(data)], { type: 'application/json' }), name);
  toast('Backup saved ✅');
}
async function backupAll() {
  const nbs = (await DB.all('notebooks')).filter(n => !n.trashed);
  if (!nbs.length) return toast('Nothing to back up yet');
  await backupNotebooks(nbs, `Inkwell-backup-${dayKey()}.inkwell`);
  settings.lastBackup = Date.now(); saveSettings(); Library.render();
}
async function restoreBackup(file) {
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'inkwell' || !Array.isArray(data.notebooks)) throw new Error('Not an Inkwell backup');
    for (const s of data.subjects || []) if (!subjectById(s.id)) settings.subjects.push(s);
    saveSettings();
    let n = 0;
    for (const nb of data.notebooks) {
      const pages = nb.pages || [], audio = nb.audio || []; delete nb.pages; delete nb.audio;
      const fixed = [];
      for (const p of pages) fixed.push({ ...p, nb: nb.id, bg: p.bg ? await dataURLToBlob(p.bg) : null });
      nb.pageIds = fixed.map(p => p.id);
      await DB.putMany('pages', fixed);
      for (const a of audio) await DB.put('audio', { ...a, nb: nb.id, blob: await dataURLToBlob(a.blob) });
      await DB.put('notebooks', nb); n++;
    }
    toast(`Restored ${n} notebook${n === 1 ? '' : 's'} ✅`);
    Library.load();
  } catch (e) { toast('Could not restore: ' + e.message, 3500); }
}

/* ---------- PDF import (pdf.js, loaded on demand) ---------- */
const PDFJS = NATIVE ? 'vendor/pdfjs/' : 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let pdfjsReady;
function loadPdfJs() {
  return pdfjsReady || (pdfjsReady = new Promise((res, rej) => {
    const s = h('script', { src: PDFJS + 'pdf.min.js' });
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); };
    s.onerror = () => { pdfjsReady = null; rej(new Error('PDF reader needs internet the first time')); };
    document.head.append(s);
  }));
}
async function resolveDest(doc, dest) {
  try {
    if (typeof dest === 'string') dest = await doc.getDestination(dest);
    if (!dest || !dest[0]) return null;
    return typeof dest[0] === 'number' ? dest[0] : await doc.getPageIndex(dest[0]);
  } catch { return null; }
}
async function importPDF(file) {
  try {
    toast('Opening PDF…', 20000);
    const lib = await loadPdfJs();
    const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    const id = uid(), now = Date.now(), pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      toast(`Importing page ${i} of ${doc.numPages}…`, 20000);
      const pg = await doc.getPage(i);
      const vp0 = pg.getViewport({ scale: 1 });
      const vp = pg.getViewport({ scale: 1700 / vp0.width });
      const c = h('canvas', { width: Math.round(vp.width), height: Math.round(vp.height) });
      const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: cx, viewport: vp }).promise;
      const bg = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.88));
      const k = PAGE_W / vp.width, r1 = v => Math.round(v * 10) / 10;
      // searchable text: [string, x, y, w, h] in page units
      const tx = [];
      try {
        const tc = await pg.getTextContent();
        for (const it of tc.items) {
          if (!it.str || !it.str.trim()) continue;
          const m = lib.Util.transform(vp.transform, it.transform), fh = Math.hypot(m[2], m[3]);
          tx.push([it.str, r1(m[4] * k), r1((m[5] - fh) * k), r1(it.width * vp.scale * k), r1(fh * 1.15 * k)]);
        }
      } catch {}
      // tappable links (internal page links and web links)
      const links = [];
      try {
        for (const a of await pg.getAnnotations()) {
          if (a.subtype !== 'Link' || !a.rect) continue;
          const [x1, y1, x2, y2] = vp.convertToViewportRectangle(a.rect);
          const L = { x: r1(Math.min(x1, x2) * k), y: r1(Math.min(y1, y2) * k), w: r1(Math.abs(x2 - x1) * k), h: r1(Math.abs(y2 - y1) * k) };
          if (a.url) L.url = a.url;
          else if (a.dest) { const d = await resolveDest(doc, a.dest); if (d != null) L.page = d; else continue; }
          else continue;
          links.push(L);
        }
      } catch {}
      pages.push({ id: uid(), nb: id, template: 'blank', paper: 'white', h: Math.round(PAGE_W * vp.height / vp.width), bg, items: [], tx, links });
      pg.cleanup();
    }
    // the PDF's table of contents (all levels); top-level chapters also become bookmarks
    const outline = [];
    try {
      const walk = async (list, level) => {
        for (const o of list || []) {
          const idx = await resolveDest(doc, o.dest);
          outline.push({ t: o.title, p: idx, l: level });
          if (idx != null && level === 0 && pages[idx]) { pages[idx].bm = true; pages[idx].bmTitle = o.title; }
          if (o.items && o.items.length && level < 4) await walk(o.items, level + 1);
        }
      };
      await walk(await doc.getOutline(), 0);
    } catch {}
    const folder = Library.filter.startsWith('s:') ? Library.filter.slice(2) : null;
    const text = pages.map(p => p.tx.map(t => t[0]).join(' ')).join(' ').slice(0, 80000);
    const nb = { id, title: file.name.replace(/\.pdf$/i, ''), cover: COVERS[1], template: 'blank', paper: 'white', size: 'a4', folder, created: now, updated: now, pageIds: pages.map(p => p.id), fav: false, trashed: 0, thumb: null, text, recs: 0, pdf: true, outline };
    await DB.putMany('pages', pages); await DB.put('notebooks', nb);
    toast(`Imported ${pages.length} pages — write on them! ✍️`);
    openNotebook(id);
  } catch (e) { toast('PDF import failed: ' + e.message, 4000); }
}

/* ---------- library ---------- */
const GREETS = [[5, 'Up late', '🌙'], [12, 'Good morning', '☀️'], [17, 'Good afternoon', '🌤️'], [22, 'Good evening', '🌆'], [24, 'Up late', '🌙']];
const LINES = ['Small notes, big ideas.', 'Your best ideas deserve good paper.', 'Write it down — future you will thank you.', 'One page at a time.', 'Ready when your pen is.', 'Think on paper, beautifully.'];
const TIPS = [
  'Pause at the end of a stroke to snap a perfect circle or line.',
  'Hold the S Pen button to erase without switching tools.',
  'Two-finger tap = undo. Three-finger tap = redo.',
  'Use study tape to hide answers, then tap to reveal while revising.',
  'Hit the mic while you write — tap any ink later to hear that moment.',
  'Rainbow and neon pens live in the pen options. Tap the pen twice!',
  'Zen mode hides everything except your page.',
  'Lasso a drawing, then pull the corner to resize it.',
];
const pick = a => a[Math.floor(Math.random() * a.length)];
const QUICK = [
  { name: 'Lecture notes', desc: 'Cornell layout', template: 'cornell', paper: 'white', cover: 0 },
  { name: 'Journal', desc: 'Dotted · cream', template: 'dot', paper: 'cream', cover: 10 },
  { name: 'Maths & science', desc: 'Grid paper', template: 'grid', paper: 'white', cover: 2 },
  { name: 'Ruled notebook', desc: 'Classic lines', template: 'lined', paper: 'white', cover: 7 },
  { name: 'Sketchbook', desc: 'Blank pages', template: 'blank', paper: 'white', cover: 4 },
  { name: 'Chalkboard', desc: 'Dark board', template: 'blank', paper: 'green', cover: 8 },
  { name: 'Annotate PDF', desc: 'Slides, papers…', pdf: true },
];
async function quickCreate(q) {
  const n = await DB.all('notebooks');
  const nb = await createNotebook({ title: q.name === 'Ruled notebook' ? 'Untitled notebook' : q.name, cover: COVERS[q.cover], template: q.template, paper: q.paper, size: 'a4', folder: Library.filter.startsWith('s:') ? Library.filter.slice(2) : null });
  if (!n.length) setTimeout(() => { confetti(); toast('Your first notebook 🎉 Happy writing!'); }, 400);
  openNotebook(nb.id);
}
const heroLine = pick(LINES), heroTip = pick(TIPS);

const Library = {
  list: [], filter: 'all', q: '',
  async load() { this.list = await DB.all('notebooks'); await this.purgeTrash(); this.render(); },
  async purgeTrash() { // auto-empty trash after 30 days
    const old = this.list.filter(n => n.trashed && Date.now() - n.trashed > 30 * 864e5);
    for (const n of old) await deleteForever(n, true);
    if (old.length) this.list = await DB.all('notebooks');
  },
  active() { return this.list.filter(n => !n.trashed); },
  renderHero() {
    const hero = $('#hero'); if (!hero) return;
    const hr = new Date().getHours(), g = GREETS.find(x => hr < x[0]);
    const act = this.active(), pagesN = act.reduce((s, n) => s + n.pageIds.length, 0), st = streak();
    const recent = act.slice().sort((a, b) => b.updated - a.updated).slice(0, 4);
    hero.innerHTML = '';
    hero.append(
      h('div', { class: 'hero-text' },
        h('div', { class: 'eyebrow' }, new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })),
        h('h1', {}, g[1]),
        h('p', {}, act.length ? `${act.length} notebook${act.length === 1 ? '' : 's'} · ${pagesN} page${pagesN === 1 ? '' : 's'}${st ? ` · ${st}-day streak` : ''}${focusTodayMin() ? ` · ${focusTodayMin()} min focused today` : ''}` : 'Create your first notebook, or open a PDF to annotate.')),
      h('div', { class: 'hero-btns' },
        h('button', { class: 'btn hide-sm', onclick: () => $('#f-pdf').click(), html: svg('pdf') + 'Open PDF' }),
        h('button', { class: 'btn', onclick: e => Focus.dialog(e.currentTarget), html: svg('timer') + 'Focus' }),
        h('button', { class: 'btn primary', onclick: () => newNotebookDialog(), html: svg('plus') + 'New notebook' })));
    const stats = $('#stats'); stats.innerHTML = '';
    stats.hidden = !recent.length;
    if (recent.length) {
      const row = h('div', { class: 'recent-row' });
      recent.forEach(nb => row.append(h('button', { class: 'recent', onclick: () => openNotebook(nb.id) },
        h('span', { class: 'rc-cover', style: { '--cc': nb.cover } }, nb.icon ? h('span', {}, nb.icon) : null),
        h('span', { class: 'rc-meta' }, h('b', {}, nb.title), h('small', {}, `${fmtDate(nb.updated)} · ${nb.pageIds.length} p.`)))));
      stats.append(h('h3', { class: 'sec-title' }, 'Jump back in'), row);
    }
    const quick = $('#quick'); quick.innerHTML = '';
    const row = h('div', { class: 'quick-row' });
    QUICK.forEach(q => {
      const card = h('button', { class: 'qcard', onclick: () => q.pdf ? $('#f-pdf').click() : quickCreate(q) },
        q.pdf ? h('span', { class: 'qi', html: svg('pdf') }) : tplPreview(q.template, q.paper),
        h('div', {}, h('b', {}, q.name), h('small', {}, q.desc)));
      row.append(card);
    });
    quick.append(h('h3', { class: 'sec-title' }, 'Quick start'), row);
  },
  renderNav() {
    const act = this.active(), nav = $('#side-nav'), chips = $('#chips');
    nav.innerHTML = ''; chips.innerHTML = '';
    const link = (key, label, iconHtml, count, extra, chipLabel) => {
      const b = h('button', { class: 'side-link' + (this.filter === key ? ' on' : ''), onclick: () => { this.filter = key; this.render(); $('#lib-scroll').scrollTop = 0; } });
      b.innerHTML = iconHtml; b.append(h('span', {}, label));
      if (count != null) b.append(h('span', { class: 'n' }, String(count)));
      if (extra) b.append(extra);
      nav.append(b);
      chips.append(h('button', { class: 'chip' + (this.filter === key ? ' on' : ''), onclick: () => { this.filter = key; this.render(); } }, chipLabel || label));
    };
    link('all', 'All notebooks', svg('book'), act.length);
    link('fav', 'Favourites', svg('star'), act.filter(n => n.fav).length);
    const pdfN = act.filter(isPdf).length;
    if (pdfN) link('pdf', 'PDFs', svg('pdf'), pdfN);
    nav.append(h('div', { class: 'side-label' }, 'Subjects', h('button', { title: 'New subject', html: svg('plus'), onclick: () => subjectDialog() })));
    for (const s of settings.subjects) {
      const x = h('span', { class: 'x', title: 'Subject options', html: svg('dots') });
      x.onclick = e => { e.stopPropagation(); menu(x, [{ icon: 'edit', label: 'Edit subject', on: () => subjectDialog(s) }, { icon: 'trash', label: 'Delete subject', danger: true, on: () => deleteSubject(s) }]); };
      const emo = h('span', { class: 'emo', style: { '--sc': s.color } }, s.emoji);
      link('s:' + s.id, s.name, emo.outerHTML, act.filter(n => n.folder === s.id).length, x, `${s.emoji} ${s.name}`);
    }
    if (!settings.subjects.length) nav.append(h('button', { class: 'side-link', style: { color: 'var(--muted)' }, onclick: () => subjectDialog(), html: svg('folder') + '<span>Add a subject…</span>' }));
    nav.append(h('div', { class: 'side-label' }, 'More'));
    link('trash', 'Trash', svg('trash'), this.list.filter(n => n.trashed).length || null);
    chips.append(h('button', { class: 'chip', onclick: () => subjectDialog() }, '+ Subject'));
  },
  render() {
    if (this.filter.startsWith('s:') && !subjectById(this.filter.slice(2))) this.filter = 'all';
    this.renderHero(); this.renderNav();
    const grid = $('#grid'); grid.innerHTML = '';
    const q = this.q.toLowerCase(), sort = $('#sort').value, f = this.filter;
    const subj = f.startsWith('s:') ? subjectById(f.slice(2)) : null;
    $('#lib-heading').textContent = q ? `Results for “${this.q}”` : f === 'fav' ? '⭐ Favourites' : f === 'pdf' ? '📄 PDFs' : f === 'trash' ? '🗑️ Trash' : subj ? `${subj.emoji} ${subj.name}` : 'All notebooks';
    let items = this.list.filter(n => f === 'trash' ? n.trashed : !n.trashed && (f !== 'fav' || n.fav) && (f !== 'pdf' || isPdf(n)) && (!subj || n.folder === subj.id));
    if (q) items = this.list.filter(n => !n.trashed && ((n.title || '').toLowerCase().includes(q) || (!n.lock && (n.text || '').toLowerCase().includes(q)) || (subjectById(n.folder)?.name || '').toLowerCase().includes(q)));
    items.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : (b[sort] || 0) - (a[sort] || 0));
    $('#lib-count').textContent = items.length; $('#lib-count').hidden = !items.length;
    $('#hero').hidden = $('#stats').hidden = $('#quick').hidden = !!q || f === 'trash';
    const listView = settings.view === 'list';
    grid.classList.toggle('list', listView);
    $('#view-grid').classList.toggle('on', !listView); $('#view-list').classList.toggle('on', listView);
    if (listView) {
      if (items.length) grid.append(h('div', { class: 'lrow lhead' }, h('span', {}), h('span', {}, 'Name'), h('span', { class: 'lsub' }, 'Subject'), h('span', { class: 'lpages' }, 'Pages'), h('span', { class: 'ldate' }, 'Edited'), h('span', {})));
      items.forEach((nb, i) => { const r = this.row(nb); r.style.animationDelay = Math.min(i, 14) * 18 + 'ms'; grid.append(r); });
    }
    if ((f === 'all' || subj) && !q && !listView) {
      grid.append(h('button', { class: 'card new-card', onclick: () => newNotebookDialog() },
        h('div', { class: 'cover', html: `<div class="plus">${svg('plus')}</div>` }),
        h('div', { class: 'card-meta' }, h('div', { class: 'tt' }, h('div', { class: 'card-title' }, 'New notebook'), h('div', { class: 'card-date' }, subj ? `in ${subj.name}` : 'Ruled, grid, dotted…')))));
    }
    if (f === 'trash' && items.length) {
      grid.append(h('div', { class: 'empty', style: { padding: '0 0 4px', textAlign: 'left' } }, 'Notebooks in Trash are deleted after 30 days. ',
        h('button', { class: 'btn small', style: { marginLeft: '8px' }, onclick: async () => { if (await confirmDialog('Empty Trash?', 'This permanently deletes every notebook in Trash.')) { for (const n of items) await deleteForever(n, true); this.load(); } } }, 'Empty Trash')));
    }
    if (!listView) items.forEach((nb, i) => { const c = this.card(nb); c.style.animationDelay = Math.min(i, 12) * 25 + 'ms'; grid.append(c); });
    if (!items.length && (f !== 'all' || q || listView)) {
      const [emo, title, text] = q ? ['🔎', 'No matches', 'Search looks in titles, subjects and typed text boxes.'] : f === 'fav' ? ['⭐', 'No favourites yet', 'Open the ⋯ menu on a notebook and choose Favourite.'] : f === 'trash' ? ['🧹', 'Trash is empty', 'Deleted notebooks wait here for 30 days.'] : ['📚', 'Nothing here yet', 'Use a quick-start template above, or move a notebook here with ⋯ → Move to subject.'];
      grid.append(h('div', { class: 'empty' }, h('div', { class: 'art' }, emo), h('b', {}, title), text));
    }
    updateStorage();
    // backup reminder — notes only live on this device
    const banner = $('#banner'), active = this.active();
    const stale = active.length && Date.now() - (settings.lastBackup || 0) > 7 * 864e5 && active.some(n => n.updated > (settings.lastBackup || 0));
    banner.hidden = !stale;
    if (stale) {
      banner.innerHTML = '';
      banner.append(h('span', { class: 'bi', html: svg('save') }), h('span', { style: { flex: '1 1 200px' } }, settings.lastBackup ? 'It’s been a week since your last backup.' : 'Your notes are stored on this tablet only. Keep a backup file somewhere safe.'),
        h('button', { class: 'btn small primary', onclick: backupAll }, 'Back up now'),
        h('button', { class: 'btn small ghost', onclick: () => { settings.lastBackup = Date.now() - 4 * 864e5; saveSettings(); banner.hidden = true; } }, 'Later'));
    }
  },
  card(nb) {
    const more = h('button', { class: 'more', 'aria-label': 'Notebook options', html: svg('dots') });
    const s = subjectById(nb.folder);
    void s;
    const cover = coverEl(nb, { tag: 'button', onclick: () => nb.trashed ? toast('Restore it from Trash to open') : openNotebook(nb.id), extra: [
      nb.fav ? h('div', { class: 'fav', html: svg('star') }) : null,
      h('div', { class: 'badges' }, nb.recs ? h('span', { class: 'badge rec' }, `🎙 ${nb.recs}`) : null, isPdf(nb) ? h('span', { class: 'badge' }, 'PDF') : null, h('span', { class: 'badge' }, `${nb.pageIds.length} page${nb.pageIds.length === 1 ? '' : 's'}`))].filter(Boolean) });
    const card = h('div', { class: 'card' }, cover,
      h('div', { class: 'card-meta' }, h('div', { class: 'tt' }, h('div', { class: 'card-title' }, nb.title), h('div', { class: 'card-date' }, fmtDate(nb.updated))), more));
    more.onclick = () => this.menuFor(nb, more);
    return card;
  },
  row(nb) {
    const more = h('button', { class: 'icon-btn', 'aria-label': 'Notebook options', html: svg('dots') });
    more.onclick = e => { e.stopPropagation(); this.menuFor(nb, more); };
    const s = subjectById(nb.folder);
    return h('div', { class: 'lrow', role: 'button', tabindex: 0, style: { cursor: 'pointer' }, onclick: () => nb.trashed ? toast('Restore it from Trash to open') : openNotebook(nb.id) },
      h('span', { class: 'lcover', style: { '--cc': nb.cover } }),
      h('span', { class: 'ltitle' }, nb.title, nb.fav ? h('span', { class: 'star' }, '★') : null, nb.recs ? h('span', { style: { fontSize: '12px' } }, '🎙') : null),
      h('span', { class: 'lsub' }, s ? h('span', { class: 'pillsub' }, `${s.emoji} ${s.name}`) : '—'),
      h('span', { class: 'lpages' }, String(nb.pageIds.length)),
      h('span', { class: 'ldate' }, fmtDate(nb.updated)), more);
  },
  menuFor(nb, more) {
    {
      if (nb.trashed) return menu(more, [
        { icon: 'restore', label: 'Restore', on: async () => { nb.trashed = 0; await DB.put('notebooks', nb); this.render(); toast('Restored'); } },
        { icon: 'trash', label: 'Delete forever', danger: true, on: async () => { if (await confirmDialog('Delete forever?', `“${nb.title}” will be permanently deleted.`)) await deleteForever(nb); } },
      ]);
      menu(more, [
        { icon: 'open', label: 'Open', on: () => openNotebook(nb.id) },
        { icon: 'edit', label: 'Rename', on: async () => { const t = await promptDialog('Rename notebook', nb.title); if (t) { nb.title = t; await DB.put('notebooks', nb); this.render(); } } },
        { icon: 'star', label: nb.fav ? 'Remove from favourites' : 'Favourite', on: async () => { nb.fav = !nb.fav; await DB.put('notebooks', nb); this.render(); } },
        { icon: 'folder', label: 'Move to subject', on: () => moveDialog(nb, more) },
        { icon: 'palette', label: 'Design cover', on: () => coverDialog(nb) },
        { icon: 'lock', label: nb.lock ? 'Remove lock' : 'Lock with PIN', on: () => lockDialog(nb) },
        { icon: 'copy', label: 'Duplicate', on: () => duplicateNotebook(nb) },
        { icon: 'save', label: 'Back up this notebook', on: () => backupNotebooks([nb], safeName(nb.title) + '.inkwell') },
        '-',
        { icon: 'trash', label: 'Move to Trash', danger: true, on: async () => { nb.trashed = Date.now(); await DB.put('notebooks', nb); this.render(); toast('Moved to Trash — restore anytime within 30 days'); } },
      ]);
    }
  },
};
async function updateStorage() {
  const el = $('#storage'); if (!el || !navigator.storage?.estimate) return;
  try {
    const e = await navigator.storage.estimate(), mb = e.usage / 1048576, pct = Math.max(2, Math.min(100, e.usage / Math.min(e.quota, 2 * 1024 ** 3) * 100));
    el.innerHTML = `<div>${mb < 1 ? mb.toFixed(2) : mb.toFixed(1)} MB used on this device</div><div class="bar"><i style="width:${pct}%"></i></div>`;
  } catch {}
}
function moveDialog(nb, anchor) {
  const set = async id => { nb.folder = id; await DB.put('notebooks', nb); Library.render(); toast(id ? `Moved to ${subjectById(id).name}` : 'Removed from subject'); };
  menu(anchor, [
    ...settings.subjects.map(s => ({ emoji: s.emoji, label: s.name + (nb.folder === s.id ? '  ✓' : ''), on: () => set(s.id) })),
    settings.subjects.length ? '-' : null,
    { icon: 'plus', label: 'New subject…', on: () => subjectDialog() },
    nb.folder ? { icon: 'x', label: 'No subject', on: () => set(null) } : null,
  ]);
}
function coverDialog(nb) {
  const st = { cover: nb.cover, look: nb.look || 'peek', icon: nb.icon || '', title: nb.title, folder: nb.folder, paper: nb.paper, thumb: nb.thumb };
  const d = coverDesigner(st);
  modal('Design cover', d.el, [{ label: 'Cancel' }, { label: 'Save cover', cls: 'primary', on: async () => { Object.assign(nb, { cover: st.cover, look: st.look, icon: st.icon }); await DB.put('notebooks', nb); Library.render(); toast('Cover updated'); } }],
    'Pick a colour, gradient, pattern, texture or your own photo, then a layout.');
}
async function deleteForever(nb, quiet) {
  await DB.delMany('pages', nb.pageIds);
  try { await DB.delMany('audio', (await DB.audioOf(nb.id)).map(a => a.id)); } catch {}
  await DB.del('notebooks', nb.id);
  if (!quiet) { Library.list = Library.list.filter(n => n.id !== nb.id); Library.render(); toast('Deleted'); }
}
async function duplicateNotebook(nb) {
  const pages = await DB.pagesOf(nb.id), byId = new Map(pages.map(p => [p.id, p]));
  const id = uid(), now = Date.now(), copies = [];
  for (const pid of nb.pageIds) { const p = byId.get(pid); if (p) copies.push({ ...p, id: uid(), nb: id }); }
  const copy = { ...nb, id, title: nb.title + ' (copy)', created: now, updated: now, pageIds: copies.map(p => p.id), fav: false, recs: 0 };
  await DB.putMany('pages', copies); await DB.put('notebooks', copy);
  Library.load(); toast('Duplicated');
}

/* ---------- onboarding ---------- */
const ONB = [
  { art: '✍️', title: 'Welcome to Inkwell', text: 'A calm, fast notebook built for your stylus. Free, offline and private — your notes never leave this device unless you export them.',
    list: [['🖋️', 'Pressure-sensitive pens, highlighter & shapes'], ['📚', 'Organise notebooks into subjects'], ['📄', 'Import PDFs and write on them']] },
  { art: '🖐️', title: 'Rest your hand, it’s fine', text: 'Once Inkwell sees your stylus, fingers only scroll and zoom — so your palm never leaves marks.',
    list: [['✌️', 'Two-finger tap to undo, three to redo'], ['🔘', 'Hold the S Pen button to erase'], ['⭕', 'Pause at the end of a stroke to snap a perfect shape']] },
  { art: '🎧', title: 'Study smarter', text: 'Tools built for lectures and revision.',
    list: [['🎙️', 'Record audio while writing, tap ink to replay that moment'], ['📼', 'Hide answers under study tape, tap to reveal'], ['⏱️', 'Focus timer & daily streaks keep you going']] },
];
function onboarding() {
  let i = 0;
  const box = h('div', { class: 'modal onb', role: 'dialog', 'aria-modal': 'true' });
  const scrim = h('div', { class: 'scrim' }, box);
  const done = () => { settings.onboarded = true; saveSettings(); scrim.remove(); };
  const draw = () => {
    const st = ONB[i];
    box.innerHTML = '';
    box.append(h('div', { class: 'onb-art' }, i === 0 ? h('div', { class: 'big logo-big', html: LOGO_SVG }) : h('div', { class: 'big' }, st.art)),
      h('div', { class: 'onb-body' }, h('h2', {}, st.title), h('p', {}, st.text), h('ul', {}, st.list.map(([e, t]) => h('li', {}, h('i', {}, e), t)))),
      h('div', { class: 'onb-foot' }, h('div', { class: 'dots' }, ONB.map((_, k) => h('i', { class: k === i ? 'on' : '' }))), h('div', { class: 'spacer' }),
        i < ONB.length - 1 ? h('button', { class: 'btn ghost', onclick: done }, 'Skip') : null,
        h('button', { class: 'btn primary', onclick: () => { if (i < ONB.length - 1) { i++; draw(); } else { done(); confetti(80); } } }, i < ONB.length - 1 ? 'Next' : 'Start writing')));
  };
  draw(); layer.append(scrim);
}

/* ---------- Android back button ---------- */
window.inkwellBack = () => {
  if (layer.children.length) { layer.lastElementChild.remove(); return true; }
  const pp = $('#pages-panel'); if (pp && !pp.hidden) { pp.hidden = true; return true; }
  if (!$('#editor').hidden) { location.hash = '#/'; return true; }
  if (Library.q) { $('#q').value = ''; Library.q = ''; Library.render(); return true; }
  if (Library.filter !== 'all') { Library.filter = 'all'; Library.render(); return true; }
  return false;
};
window.inkwellToast = msg => toast(msg, 2600);

/* ---------- notebook lock (PIN) ---------- */
async function pinHash(pin, salt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('inkwell:' + salt + ':' + pin));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const unlocked = new Set();
function pinDialog(title, sub) {
  return new Promise(res => {
    const inp = h('input', { class: 'input pin', type: 'password', inputmode: 'numeric', maxlength: 8, placeholder: '• • • •', autocomplete: 'off' });
    let done = false;
    const finish = v => { if (done) return; done = true; res(v); };
    const m = modal(title, h('div', {}, inp), [{ label: 'Cancel', on: () => finish(null) }, { label: 'OK', cls: 'primary', on: () => finish(inp.value.trim()) }], sub);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { finish(inp.value.trim()); m.close(); } });
    setTimeout(() => inp.focus(), 40);
  });
}
async function lockDialog(nb) {
  if (nb.lock) {
    const pin = await pinDialog('Remove lock', 'Enter the PIN for this notebook.');
    if (pin == null) return;
    if (await pinHash(pin, nb.id) !== nb.lock) return toast('Wrong PIN');
    delete nb.lock; await DB.put('notebooks', nb); Library.render(); toast('Lock removed');
    return;
  }
  const a = await pinDialog('Lock with PIN', 'Choose a 4–8 digit PIN. Locked notebooks hide their pages and need the PIN to open.');
  if (a == null) return;
  if (!/^\d{4,8}$/.test(a)) return toast('Use 4 to 8 digits');
  const b = await pinDialog('Confirm PIN', 'Enter the same PIN again.');
  if (b !== a) return toast('PINs didn’t match');
  nb.lock = await pinHash(a, nb.id); if ((nb.look || 'peek') === 'peek') nb.look = 'label';
  await DB.put('notebooks', nb); Library.render(); toast('🔒 Notebook locked. Don’t forget your PIN!');
}
async function ensureUnlocked(id) {
  const nb = await DB.get('notebooks', id);
  if (!nb || !nb.lock || unlocked.has(id)) return true;
  for (let tries = 0; tries < 3; tries++) {
    const pin = await pinDialog(`🔒 ${nb.title}`, tries ? 'Wrong PIN, try again.' : 'This notebook is locked. Enter its PIN.');
    if (pin == null) return false;
    if (await pinHash(pin, id) === nb.lock) { unlocked.add(id); return true; }
  }
  toast('Wrong PIN'); return false;
}

/* ---------- routing ---------- */
function openNotebook(id) { location.hash = '#/nb/' + id; }
async function route() {
  closeOverlays();
  const m = location.hash.match(/^#\/nb\/(.+)$/);
  if (m) {
    if (!(await ensureUnlocked(m[1]))) { location.replace('#/'); return; }
    const ok = await window.Editor.open(m[1]);
    if (ok) { $('#library').hidden = true; $('#editor').hidden = false; try { NATIVE?.keepScreenOn(true); } catch {} return; }
    location.replace('#/');
    return;
  }
  if (window.Editor?.isOpen()) await window.Editor.close();
  $('#editor').hidden = true; $('#library').hidden = false;
  try { NATIVE?.keepScreenOn(false); } catch {}
  Library.load();
}

/* ---------- wiring ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#q').addEventListener('input', e => { Library.q = e.target.value.trim(); Library.render(); });
  $('#sort').addEventListener('change', () => Library.render());
  $('#view-grid').onclick = () => { settings.view = 'grid'; saveSettings(); Library.render(); };
  $('#view-list').onclick = () => { settings.view = 'list'; saveSettings(); Library.render(); };
  $('.side-foot').prepend(h('div', { class: 'storage', id: 'storage' }));
  $('#btn-settings').onclick = settingsDialog;
  $('#btn-settings2').onclick = settingsDialog;
  $('#btn-full').onclick = () => NATIVE ? (settings.immersive = settings.immersive === false, saveSettings(), syncImmersive(), toast(settings.immersive ? 'Full screen on' : 'Full screen off')) : toggleWebFullscreen();
  $('#btn-import').onclick = e => menu(e.currentTarget, [
    { icon: 'pdf', label: 'PDF to annotate', on: () => $('#f-pdf').click() },
    { icon: 'restore', label: 'Restore a backup (.inkwell)', on: () => $('#f-backup').click() },
    '-',
    { icon: 'save', label: 'Back up all notebooks', on: backupAll },
  ]);
  $('#f-pdf').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) importPDF(f); };
  $('#f-backup').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) restoreBackup(f); };
  $('#focus-pill').onclick = e => menu(e.currentTarget, [
    { emoji: '➕', label: 'Add 5 minutes', on: () => { settings.timer.end += 5 * 60000; saveSettings(); } },
    { emoji: '✅', label: 'Finish now', on: () => Focus.stop(true) },
    { emoji: '✖️', label: 'Cancel session', on: () => Focus.stop(false) },
  ]);
  if (settings.timer) Focus.run();
  window.addEventListener('hashchange', route);
  route();
  syncImmersive();
  persistStorage();
  if (!settings.onboarded && !location.hash.startsWith('#/nb/')) setTimeout(onboarding, 350);
  if (NATIVE) document.documentElement.classList.add('native');
  if (!NATIVE && 'serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
});
