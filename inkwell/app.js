/* Inkwell — app shell: storage, library, dialogs, import/export. */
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
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1a1.6 1.6 0 0 1 1.6-1.7h2A5.6 5.6 0 0 0 22 11c0-5-4.5-9-10-9z"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', dots: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', erase: '<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 21"/><path d="M22 21H7"/>',
};
const svg = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24">${ICON[name] || ''}</svg>`;

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- settings ---------- */
const DEFAULT_SETTINGS = {
  theme: 'system', penOnly: 'auto', sideButton: 'eraser', fingerTaps: true, stab: 0.25,
  holdToShape: true, lastBackup: 0,
};
const settings = Object.assign({}, DEFAULT_SETTINGS, (() => { try { return JSON.parse(localStorage.getItem('inkwell.settings')) || {}; } catch { return {}; } })());
function saveSettings() { try { localStorage.setItem('inkwell.settings', JSON.stringify(settings)); } catch {} }
function applyTheme() {
  const r = document.documentElement;
  if (settings.theme === 'system') delete r.dataset.theme; else r.dataset.theme = settings.theme;
}
applyTheme();

/* ---------- IndexedDB ---------- */
const DB = {
  _p: null,
  open() {
    return this._p || (this._p = new Promise((res, rej) => {
      const r = indexedDB.open('inkwell', 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        d.createObjectStore('notebooks', { keyPath: 'id' });
        d.createObjectStore('pages', { keyPath: 'id' }).createIndex('nb', 'nb');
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
};
async function persistStorage() {
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch {}
}

/* ---------- data helpers ---------- */
const COVERS = ['#2E3A59', '#4F46E5', '#0E7C66', '#C2410C', '#B4235A', '#A16207', '#475569', '#7C3AED', '#0369A1', '#1F2937', '#BE123C', '#15803D'];
function newPage(nbId, template, paper, size) {
  return { id: uid(), nb: nbId, template: template || 'lined', paper: paper || 'white', h: PAGE_SIZES[size] || PAGE_SIZES.a4, bg: null, items: [] };
}
async function createNotebook({ title, cover, template, paper, size }) {
  const id = uid(), now = Date.now();
  const p = newPage(id, template, paper, size);
  const nb = { id, title: title || 'Untitled', cover: cover || COVERS[1], template, paper, size, created: now, updated: now, pageIds: [p.id], fav: false, trashed: 0, thumb: null, text: '' };
  await DB.put('pages', p); await DB.put('notebooks', nb);
  return nb;
}
function fmtDate(t) {
  const d = new Date(t), now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return 'Today, ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
}
const blobToDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
const dataURLToBlob = async u => (await fetch(u)).blob();
function download(blob, name) {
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

/* ---------- overlays: modal, popover, menu ---------- */
const layer = $('#layer');
function closeOverlays() { layer.innerHTML = ''; }
function modal(title, body, actions) {
  const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, h('h2', {}, title), body);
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
  const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let x = r.left + r.width / 2 - pw / 2, y = r.bottom + 8;
  if (y + ph > innerHeight - 8) y = Math.max(8, r.top - ph - 8);
  x = clamp(x, 8, innerWidth - pw - 8);
  pop.style.left = x + 'px'; pop.style.top = y + 'px';
  function close() { scrim.remove(); opts.onClose?.(); }
  return { close, pop };
}
function menu(anchor, items) {
  let P;
  const list = items.map(it => it === '-' ? h('div', { class: 'menu-sep' }) :
    h('button', { class: 'menu-item' + (it.danger ? ' danger' : ''), html: svg(it.icon) + `<span>${it.label}</span>`, onclick: () => { P.close(); it.on(); } }));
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

/* ---------- new notebook dialog ---------- */
function newNotebookDialog(defaults = {}) {
  const st = { title: '', cover: COVERS[Math.floor(Math.random() * COVERS.length)], template: 'lined', paper: 'white', size: 'a4', ...defaults };
  const title = h('input', { class: 'input', placeholder: 'Untitled notebook', value: st.title });
  const covers = h('div', { class: 'opts' });
  COVERS.forEach(c => covers.append(h('button', { class: 'cov' + (c === st.cover ? ' on' : ''), style: { '--c': c }, 'aria-label': 'Cover colour', onclick: e => { st.cover = c; [...covers.children].forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); } })));
  const tpls = h('div', { class: 'opts' });
  const drawTpls = () => {
    tpls.innerHTML = '';
    TEMPLATES.forEach(([k, label]) => tpls.append(h('button', { class: 'tpl' + (k === st.template ? ' on' : ''), onclick: () => { st.template = k; drawTpls(); } }, tplPreview(k, st.paper), label)));
  };
  drawTpls();
  const body = h('div', {},
    h('label', { class: 'field' }, h('span', {}, 'Title'), title),
    h('div', { class: 'field' }, h('span', {}, 'Cover'), covers),
    h('div', { class: 'field' }, h('span', {}, 'Paper template'), tpls),
    h('div', { class: 'field' }, h('span', {}, 'Paper colour'), seg([['white', 'White'], ['cream', 'Cream'], ['gray', 'Grey'], ['dark', 'Dark'], ['green', 'Board']], st.paper, v => { st.paper = v; drawTpls(); })),
    h('div', { class: 'field' }, h('span', {}, 'Page size'), seg([['a4', 'A4'], ['letter', 'Letter'], ['square', 'Square'], ['wide', '16:9']], st.size, v => { st.size = v; })),
  );
  const create = async () => {
    st.title = title.value.trim() || 'Untitled';
    const nb = await createNotebook(st);
    openNotebook(nb.id);
  };
  const m = modal('New notebook', body, [{ label: 'Cancel' }, { label: 'Create', cls: 'primary', on: create }]);
  title.addEventListener('keydown', e => { if (e.key === 'Enter') { m.close(); create(); } });
  setTimeout(() => title.focus(), 50);
}

/* ---------- settings dialog ---------- */
function settingsDialog() {
  const rows = h('div', {},
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Palm rejection'), h('small', {}, 'Auto = once your stylus is detected, fingers only scroll & zoom.')),
      seg([['auto', 'Auto'], ['on', 'Pen only'], ['off', 'Off']], settings.penOnly, v => { settings.penOnly = v; saveSettings(); window.Editor?.refreshFinger?.(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Stylus side button'), h('small', {}, 'Hold the S Pen button while writing to…')),
      seg([['eraser', 'Erase'], ['lasso', 'Lasso'], ['none', 'Nothing']], settings.sideButton, v => { settings.sideButton = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Hold to draw shapes'), h('small', {}, 'Pause at the end of a stroke to snap it to a line, circle, rectangle…')),
      toggle(settings.holdToShape, v => { settings.holdToShape = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Finger tap gestures'), h('small', {}, 'Two-finger tap = undo, three-finger tap = redo.')),
      toggle(settings.fingerTaps, v => { settings.fingerTaps = v; saveSettings(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Ink smoothing'), h('small', {}, 'Higher = smoother lines, lower = more direct.')),
      h('input', { type: 'range', class: 'range', min: 0, max: 0.6, step: 0.05, value: settings.stab, style: { maxWidth: '160px' }, oninput: e => { settings.stab = +e.target.value; saveSettings(); } })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Appearance')),
      seg([['system', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], settings.theme, v => { settings.theme = v; saveSettings(); applyTheme(); })),
    h('div', { class: 'row' }, h('div', { class: 'lbl' }, h('b', {}, 'Backup'), h('small', { id: 'st-usage' }, 'Your notes live on this device. Back up regularly.')),
      h('div', { class: 'opts' }, h('button', { class: 'btn small', onclick: () => backupAll() }, 'Back up all'), h('button', { class: 'btn small', onclick: () => $('#f-backup').click() }, 'Restore'))),
  );
  modal('Settings', rows, [{ label: 'Done', cls: 'primary' }]);
  navigator.storage?.estimate?.().then(e => {
    const el = $('#st-usage'); if (el) el.textContent = `Using ${(e.usage / 1048576).toFixed(1)} MB on this device. Back up regularly.`;
  }).catch(() => {});
}

/* ---------- backup / restore ---------- */
async function serializeNotebook(nb) {
  const pages = await DB.pagesOf(nb.id);
  const byId = new Map(pages.map(p => [p.id, p]));
  const out = [];
  for (const pid of nb.pageIds) {
    const p = byId.get(pid); if (!p) continue;
    out.push({ ...p, bg: p.bg ? await blobToDataURL(p.bg) : null });
  }
  return { ...nb, pages: out };
}
async function backupNotebooks(nbs, name) {
  toast('Preparing backup…', 6000);
  const data = { app: 'inkwell', v: 1, exported: Date.now(), notebooks: [] };
  for (const nb of nbs) data.notebooks.push(await serializeNotebook(nb));
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  await shareOrDownload(blob, name);
  toast('Backup saved');
}
async function backupAll() {
  const nbs = (await DB.all('notebooks')).filter(n => !n.trashed);
  if (!nbs.length) return toast('Nothing to back up yet');
  await backupNotebooks(nbs, `Inkwell-backup-${new Date().toISOString().slice(0, 10)}.inkwell`);
  settings.lastBackup = Date.now(); saveSettings(); Library.render();
}
async function restoreBackup(file) {
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'inkwell' || !Array.isArray(data.notebooks)) throw new Error('Not an Inkwell backup');
    let n = 0;
    for (const nb of data.notebooks) {
      const pages = nb.pages || []; delete nb.pages;
      const fixed = [];
      for (const p of pages) fixed.push({ ...p, nb: nb.id, bg: p.bg ? await dataURLToBlob(p.bg) : null });
      nb.pageIds = fixed.map(p => p.id);
      await DB.putMany('pages', fixed); await DB.put('notebooks', nb); n++;
    }
    toast(`Restored ${n} notebook${n === 1 ? '' : 's'}`);
    Library.load();
  } catch (e) { toast('Could not restore: ' + e.message, 3500); }
}

/* ---------- PDF import (pdf.js, loaded on demand) ---------- */
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let pdfjsReady;
function loadPdfJs() {
  return pdfjsReady || (pdfjsReady = new Promise((res, rej) => {
    const s = h('script', { src: PDFJS + 'pdf.min.js' });
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); };
    s.onerror = () => { pdfjsReady = null; rej(new Error('PDF reader needs internet the first time')); };
    document.head.append(s);
  }));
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
      pages.push({ id: uid(), nb: id, template: 'blank', paper: 'white', h: Math.round(PAGE_W * vp.height / vp.width), bg, items: [] });
      pg.cleanup();
    }
    const nb = { id, title: file.name.replace(/\.pdf$/i, ''), cover: '#B4235A', template: 'blank', paper: 'white', size: 'a4', created: now, updated: now, pageIds: pages.map(p => p.id), fav: false, trashed: 0, thumb: null, text: '' };
    await DB.putMany('pages', pages); await DB.put('notebooks', nb);
    toast(`Imported ${pages.length} pages — write on them!`);
    openNotebook(id);
  } catch (e) { toast('PDF import failed: ' + e.message, 4000); }
}

/* ---------- library ---------- */
const Library = {
  list: [], filter: 'all', q: '',
  async load() { this.list = await DB.all('notebooks'); await this.purgeTrash(); this.render(); },
  async purgeTrash() { // auto-empty trash after 30 days
    const old = this.list.filter(n => n.trashed && Date.now() - n.trashed > 30 * 864e5);
    for (const n of old) await deleteForever(n, true);
    if (old.length) this.list = await DB.all('notebooks');
  },
  render() {
    const grid = $('#grid'); grid.innerHTML = '';
    const q = this.q.toLowerCase(), sort = $('#sort').value;
    let items = this.list.filter(n => this.filter === 'trash' ? n.trashed : !n.trashed && (this.filter !== 'fav' || n.fav));
    if (q) items = items.filter(n => (n.title || '').toLowerCase().includes(q) || (n.text || '').toLowerCase().includes(q));
    items.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : (b[sort] || 0) - (a[sort] || 0));
    if (this.filter === 'all' && !q) {
      grid.append(h('button', { class: 'card new-card', onclick: () => newNotebookDialog() },
        h('div', { class: 'cover', html: `<div class="plus">${svg('plus')}</div>` }),
        h('div', { class: 'card-meta' }, h('div', { class: 'tt' }, h('div', { class: 'card-title' }, 'New notebook'), h('div', { class: 'card-date' }, 'Blank, ruled, grid…')))));
    }
    if (this.filter === 'trash' && items.length) {
      grid.append(h('div', { class: 'empty', style: { padding: '0 0 4px', textAlign: 'left' } }, 'Notebooks in Trash are deleted after 30 days. ',
        h('button', { class: 'btn small', style: { marginLeft: '8px' }, onclick: async () => { if (await confirmDialog('Empty Trash?', 'This permanently deletes every notebook in Trash.')) { for (const n of items) await deleteForever(n, true); this.load(); } } }, 'Empty Trash')));
    }
    for (const nb of items) grid.append(this.card(nb));
    if (!items.length && (this.filter !== 'all' || q)) {
      grid.append(h('div', { class: 'empty' }, h('b', {}, q ? 'No matches' : this.filter === 'fav' ? 'No favourites yet' : 'Trash is empty'),
        q ? 'Search looks in titles and typed text boxes.' : this.filter === 'fav' ? 'Tap ⋯ on a notebook and choose Favourite.' : 'Deleted notebooks wait here for 30 days.'));
    }
    // backup reminder — notes only live on this device
    const banner = $('#banner'), active = this.list.filter(n => !n.trashed);
    const stale = active.length && Date.now() - (settings.lastBackup || 0) > 7 * 864e5 && active.some(n => n.updated > (settings.lastBackup || 0));
    banner.hidden = !stale;
    if (stale) {
      banner.innerHTML = '';
      banner.append(h('span', { html: svg('save') }), h('span', {}, settings.lastBackup ? 'It’s been a week since your last backup.' : 'Your notes are stored on this tablet only. Keep a backup file safe.'),
        h('span', { class: 'spacer' }), h('button', { class: 'btn small primary', onclick: backupAll }, 'Back up now'),
        h('button', { class: 'btn small ghost', onclick: () => { settings.lastBackup = Date.now() - 4 * 864e5; saveSettings(); banner.hidden = true; } }, 'Later'));
    }
  },
  card(nb) {
    const more = h('button', { class: 'more', 'aria-label': 'Notebook options', html: svg('dots') });
    const cover = h('div', { class: 'cover', style: { '--cc': nb.cover } },
      h('div', { class: 'thumb', style: nb.thumb ? { backgroundImage: `url(${nb.thumb})` } : { background: (PAPERS[nb.paper] || PAPERS.white).bg } }),
      h('div', { class: 'spine' }), h('div', { class: 'band' }),
      nb.fav ? h('div', { class: 'fav', html: svg('star') }) : null,
      h('div', { class: 'pcount' }, `${nb.pageIds.length} page${nb.pageIds.length === 1 ? '' : 's'}`));
    const card = h('div', { class: 'card' },
      h('button', { style: { display: 'block', textAlign: 'left' }, onclick: () => nb.trashed ? toast('Restore it from Trash to open') : openNotebook(nb.id) }, cover),
      h('div', { class: 'card-meta' }, h('div', { class: 'tt' }, h('div', { class: 'card-title' }, nb.title), h('div', { class: 'card-date' }, fmtDate(nb.updated))), more));
    more.onclick = () => {
      if (nb.trashed) return menu(more, [
        { icon: 'restore', label: 'Restore', on: async () => { nb.trashed = 0; await DB.put('notebooks', nb); this.render(); toast('Restored'); } },
        { icon: 'trash', label: 'Delete forever', danger: true, on: async () => { if (await confirmDialog('Delete forever?', `“${nb.title}” will be permanently deleted.`)) { await deleteForever(nb); } } },
      ]);
      menu(more, [
        { icon: 'open', label: 'Open', on: () => openNotebook(nb.id) },
        { icon: 'edit', label: 'Rename', on: async () => { const t = await promptDialog('Rename notebook', nb.title); if (t) { nb.title = t; await DB.put('notebooks', nb); this.render(); } } },
        { icon: 'star', label: nb.fav ? 'Remove from favourites' : 'Favourite', on: async () => { nb.fav = !nb.fav; await DB.put('notebooks', nb); this.render(); } },
        { icon: 'palette', label: 'Cover colour', on: () => coverDialog(nb) },
        { icon: 'copy', label: 'Duplicate', on: () => duplicateNotebook(nb) },
        { icon: 'save', label: 'Back up this notebook', on: () => backupNotebooks([nb], safeName(nb.title) + '.inkwell') },
        '-',
        { icon: 'trash', label: 'Move to Trash', danger: true, on: async () => { nb.trashed = Date.now(); await DB.put('notebooks', nb); this.render(); toast('Moved to Trash — restore anytime within 30 days'); } },
      ]);
    };
    return card;
  },
};
function coverDialog(nb) {
  const opts = h('div', { class: 'opts' });
  COVERS.forEach(c => opts.append(h('button', { class: 'cov' + (c === nb.cover ? ' on' : ''), style: { '--c': c }, onclick: async () => { nb.cover = c; await DB.put('notebooks', nb); m.close(); Library.render(); } })));
  const m = modal('Cover colour', opts, [{ label: 'Close' }]);
}
async function deleteForever(nb, quiet) {
  await DB.delMany('pages', nb.pageIds); await DB.del('notebooks', nb.id);
  if (!quiet) { Library.list = Library.list.filter(n => n.id !== nb.id); Library.render(); toast('Deleted'); }
}
async function duplicateNotebook(nb) {
  const pages = await DB.pagesOf(nb.id), byId = new Map(pages.map(p => [p.id, p]));
  const id = uid(), now = Date.now(), copies = [];
  for (const pid of nb.pageIds) { const p = byId.get(pid); if (p) copies.push({ ...p, id: uid(), nb: id }); }
  const copy = { ...nb, id, title: nb.title + ' (copy)', created: now, updated: now, pageIds: copies.map(p => p.id), fav: false };
  await DB.putMany('pages', copies); await DB.put('notebooks', copy);
  Library.load(); toast('Duplicated');
}

/* ---------- routing ---------- */
function openNotebook(id) { location.hash = '#/nb/' + id; }
async function route() {
  closeOverlays();
  const m = location.hash.match(/^#\/nb\/(.+)$/);
  if (m) {
    const ok = await window.Editor.open(m[1]);
    if (ok) { $('#library').hidden = true; $('#editor').hidden = false; return; }
    location.replace('#/');
    return;
  }
  if (window.Editor?.isOpen()) await window.Editor.close();
  $('#editor').hidden = true; $('#library').hidden = false;
  Library.load();
}

/* ---------- wiring ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#q').addEventListener('input', e => { Library.q = e.target.value.trim(); Library.render(); });
  $('#sort').addEventListener('change', () => Library.render());
  document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('on')); c.classList.add('on');
    Library.filter = c.dataset.filter; Library.render();
  }));
  $('#btn-settings').onclick = settingsDialog;
  $('#btn-import').onclick = e => menu(e.currentTarget, [
    { icon: 'pdf', label: 'PDF to annotate', on: () => $('#f-pdf').click() },
    { icon: 'restore', label: 'Restore a backup (.inkwell)', on: () => $('#f-backup').click() },
    '-',
    { icon: 'save', label: 'Back up all notebooks', on: backupAll },
  ]);
  $('#f-pdf').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) importPDF(f); };
  $('#f-backup').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) restoreBackup(f); };
  window.addEventListener('hashchange', route);
  route();
  persistStorage();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
});
