/* Folio — private, offline-first notes. No account, no tracking, no network needed. */
'use strict';
(() => {
  const NATIVE = window.FolioAndroid || null;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const now = () => Date.now();
  const DAY = 864e5;
  const buzz = (ms = 8) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
  const URL_RE = /\bhttps?:\/\/[^\s<>"'`]+[^\s<>"'`.,;:!?)\]}]/gi;
  const tpl = html => { const t = document.createElement('template'); t.innerHTML = html || ''; return t; };

  /* ------------------------------------------------------------------ icons */
  const P = {
    menu: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    more: '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    folderPlus: '<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    folderIn: '<path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/><path d="M2 13h10"/><path d="m9 16 3-3-3-3"/>',
    notes: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8M8 17h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checks: '<rect x="3" y="5" width="6" height="6" rx="1.5"/><path d="m3.5 17 2 2 4-4"/><path d="M13 6h8M13 12h8M13 18h8"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    paste: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 14h6M9 18h4M9 10h6"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect x="3" y="11" width="18" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    archive: '<rect x="2" y="3" width="20" height="5" rx="1.5"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>',
    restore: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/><circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.6-.75 1.6-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.96 6.01 17.46 2 12 2z"/>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    rows: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/>',
    sort: '<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    bold: '<path d="M6 12h9a4 4 0 0 1 0 8H6V4h8a4 4 0 0 1 0 8"/>',
    italic: '<path d="M19 4h-9M14 20H5M15 4 9 20"/>',
    underline: '<path d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16"/>',
    strike: '<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>',
    highlight: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    ul: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    ol: '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    minus: '<path d="M5 12h14"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    dup: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16V5a2 2 0 0 1 2-2h11"/><path d="M14.5 12v6M11.5 15h6"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    sparkle: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    feather: '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22M17.5 15H9"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    eraser: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7M5 11l9 9"/>',
    text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

  /* ------------------------------------------------------------------ storage */
  const DB = {
    db: null, fallback: false, mem: { notes: new Map(), folders: new Map(), meta: new Map() },
    async open() {
      try {
        this.db = await new Promise((res, rej) => {
          const r = indexedDB.open('folio', 1);
          r.onupgradeneeded = () => { for (const n of ['notes', 'folders', 'meta']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: 'id' }); };
          r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('blocked'));
        });
      } catch (e) {
        this.db = null; this.fallback = true;
        try { const raw = JSON.parse(localStorage.getItem('folio-fallback') || '{}'); for (const k of Object.keys(this.mem)) (raw[k] || []).forEach(o => this.mem[k].set(o.id, o)); } catch (e2) { }
      }
    },
    tx(store, mode, fn) {
      return new Promise((res, rej) => {
        const t = this.db.transaction(store, mode); const r = fn(t.objectStore(store));
        t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      });
    },
    persistFallback() { clearTimeout(this._t); this._t = setTimeout(() => { try { const o = {}; for (const k of Object.keys(this.mem)) o[k] = [...this.mem[k].values()]; localStorage.setItem('folio-fallback', JSON.stringify(o)); } catch (e) { toast('Storage is full — export a backup'); } }, 200); },
    all(s) { return this.db ? this.tx(s, 'readonly', st => st.getAll()) : Promise.resolve([...this.mem[s].values()]); },
    put(s, o) {
      if (!this.db) { this.mem[s].set(o.id, o); this.persistFallback(); return Promise.resolve(); }
      return this.tx(s, 'readwrite', st => st.put(o)).catch(err => { toast('Couldn’t save — device storage may be full'); throw err; });
    },
    del(s, id) { if (!this.db) { this.mem[s].delete(id); this.persistFallback(); return Promise.resolve(); } return this.tx(s, 'readwrite', st => st.delete(id)); },
  };

  /* ------------------------------------------------------------------ state */
  const DEFAULTS = { id: 'settings', theme: 'auto', accent: 'amber', layout: 'grid', sort: 'updated', font: 'sans', size: 'm', appLock: false, lastBackup: 0, nudgeAt: 0, collapsed: {}, seenWelcome: false };
  const S = {
    notes: [], folders: [], settings: { ...DEFAULTS }, pin: null,
    view: { kind: 'all' }, query: '', filter: 'all', searching: false,
    sel: new Set(), key: null, hiddenAt: 0,
    ed: null, // { id, openHtml, openTitle, plain }
  };
  const COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'gray'];
  const ACCENTS = { amber: '#D9962F', indigo: '#7471E8', sage: '#4FA77A', rose: '#DE6488', sky: '#4A90D6' };
  const byId = id => S.notes.find(n => n.id === id);
  const folderById = id => S.folders.find(f => f.id === id);
  const saveSettings = () => { DB.put('meta', S.settings); try { localStorage.setItem('folio-ui', JSON.stringify({ theme: S.settings.theme, accent: S.settings.accent })); } catch (e) { } };

  /* ------------------------------------------------------------------ derived note data */
  const BLOCK = /^(DIV|P|H[1-6]|LI|BLOCKQUOTE|PRE|UL|OL|HR|A)$/;
  function walkText(root, skipChk) {
    let out = '';
    const walk = n => {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) { out += c.nodeValue; continue; }
        if (c.nodeType !== 1) continue;
        const tg = c.tagName;
        if (tg === 'BR') { out += '\n'; continue; }
        if (tg === 'IMG') continue;
        if (skipChk && c.classList.contains('chk')) continue;
        const block = BLOCK.test(tg) && (tg !== 'A' || c.classList.contains('lc'));
        if (block && out && !out.endsWith('\n')) out += '\n';
        if (c.classList.contains('lc')) out += c.getAttribute('href') || ''; else walk(c);
        if (block && !out.endsWith('\n')) out += '\n';
      }
    };
    walk(root);
    return out.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function derive(n) {
    n.tags = []; n.links = []; n.items = []; n.tasks = null; n.hasImg = false; n.text = ''; n.snip = '';
    if (n.locked) return n;
    const t = tpl(n.html);
    n.text = walkText(t.content, false);
    n.snip = walkText(t.content, true).slice(0, 400);
    n.hasImg = !!t.content.querySelector('img');
    const links = new Set();
    $$('a[href]', t.content).forEach(a => { const h = a.getAttribute('href'); if (/^https?:/i.test(h)) links.add(h); });
    (n.text.match(URL_RE) || []).forEach(u => links.add(u));
    n.links = [...links].slice(0, 50);
    const chks = $$('.chk', t.content);
    if (chks.length) {
      n.tasks = { total: chks.length, done: chks.filter(c => c.classList.contains('done')).length };
      n.items = chks.slice(0, 8).map(c => ({ t: c.textContent.slice(0, 120), d: c.classList.contains('done') }));
    }
    const tags = new Set();
    for (const m of (n.title + ' ' + n.text).matchAll(/(?:^|\s)#([\p{L}\p{N}_-]{1,40})/gu)) if (!/^\d+$/.test(m[1])) tags.add(m[1].toLowerCase());
    n.tags = [...tags];
    return n;
  }
  const firstImg = html => { const m = /<img[^>]*?\ssrc="([^"]+)"/i.exec(html || ''); return m ? m[1] : null; };
  const domainOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };
  const isEmptyNote = n => !n.locked && !n.title.trim() && !n.text.trim() && !n.hasImg;

  /* ------------------------------------------------------------------ sanitising pasted / imported HTML */
  const ALLOWED = new Set('B STRONG I EM U S STRIKE DEL MARK CODE PRE A BR DIV P H1 H2 H3 UL OL LI BLOCKQUOTE HR IMG SPAN SUB SUP'.split(' '));
  const DROP = new Set('SCRIPT STYLE IFRAME OBJECT EMBED META LINK SVG MATH TEMPLATE NOSCRIPT HEAD TITLE FORM INPUT BUTTON SELECT TEXTAREA VIDEO AUDIO CANVAS'.split(' '));
  const BLOCKISH = new Set('TR SECTION ARTICLE HEADER FOOTER FIGURE FIGCAPTION ASIDE MAIN NAV DL DT DD TABLE TBODY THEAD ADDRESS DETAILS SUMMARY'.split(' '));
  const OWN_CLASSES = new Set(['chk', 'done', 'lc', 'lc-ic', 'lc-tx']);
  function sanitize(html, own = false) {
    const t = tpl(html);
    const clean = node => {
      for (const c of [...node.childNodes]) {
        if (c.nodeType === 8) { c.remove(); continue; }
        if (c.nodeType !== 1) continue;
        let el = c; const tg = el.tagName;
        if (DROP.has(tg)) { el.remove(); continue; }
        clean(el);
        if (/^H[4-6]$/.test(tg)) el = retag(el, 'h3');
        else if (tg === 'TD' || tg === 'TH') { el.append(' '); unwrap(el); continue; }
        else if (BLOCKISH.has(tg)) el = retag(el, 'div');
        else if (!ALLOWED.has(el.tagName)) { unwrap(el); continue; }
        for (const a of [...el.attributes]) {
          const nm = a.name, v = a.value.trim();
          const ok = (nm === 'href' && el.tagName === 'A' && /^(https?:|mailto:|tel:)/i.test(v)) ||
            (nm === 'src' && el.tagName === 'IMG' && /^(data:image\/(png|jpe?g|gif|webp);|https:)/i.test(v)) ||
            (own && nm === 'class') || (own && nm === 'contenteditable' && el.classList.contains('lc'));
          if (!ok) el.removeAttribute(nm);
        }
        if (own && el.hasAttribute('class')) { const k = [...el.classList].filter(x => OWN_CLASSES.has(x)); k.length ? el.setAttribute('class', k.join(' ')) : el.removeAttribute('class'); }
        if (el.tagName === 'SPAN' && !el.attributes.length) unwrap(el);
        else if (el.tagName === 'A' && !el.hasAttribute('href')) unwrap(el);
        else if (el.tagName === 'IMG' && !el.hasAttribute('src')) el.remove();
        else if (el.tagName === 'A') { el.setAttribute('rel', 'noopener'); }
      }
    };
    const unwrap = el => el.replaceWith(...el.childNodes);
    const retag = (el, nt) => { const n = document.createElement(nt); n.append(...el.childNodes); for (const a of el.attributes) n.setAttribute(a.name, a.value); el.replaceWith(n); return n; };
    clean(t.content);
    return t.innerHTML;
  }
  const linkCard = u => `<a class="lc" href="${esc(u)}" contenteditable="false"><span class="lc-ic">${esc(domainOf(u).charAt(0))}</span><span class="lc-tx"><b>${esc(domainOf(u))}</b><small>${esc(u)}</small></span></a>`;
  const linkify = s => esc(s).replace(/\bhttps?:\/\/[^\s<>"'`]+[^\s<>"'`.,;:!?)\]}]/gi, m => { const raw = m.replace(/&amp;/g, '&'); return `<a href="${esc(raw)}">${m}</a>`; });
  const textToHtml = s => String(s).replace(/\r\n?/g, '\n').split('\n').map(l => `<div>${l ? linkify(l) : '<br>'}</div>`).join('');
  const isSingleUrl = s => { const t = String(s || '').trim(); return /^https?:\/\/\S+$/i.test(t) ? t : null; };

  /* ------------------------------------------------------------------ html → markdown (export / share) */
  function htmlToMd(html, title) {
    const t = tpl(html); const out = [];
    const inl = n => {
      let s = '';
      for (const c of n.childNodes) {
        if (c.nodeType === 3) { s += c.nodeValue; continue; }
        if (c.nodeType !== 1) continue;
        const tg = c.tagName, x = inl(c);
        if (tg === 'B' || tg === 'STRONG') s += x.trim() ? `**${x}**` : x;
        else if (tg === 'I' || tg === 'EM') s += x.trim() ? `*${x}*` : x;
        else if (tg === 'S' || tg === 'DEL' || tg === 'STRIKE') s += `~~${x}~~`;
        else if (tg === 'CODE') s += '`' + x + '`';
        else if (tg === 'MARK') s += `==${x}==`;
        else if (tg === 'BR') s += '\n';
        else if (tg === 'IMG') s += '[image]';
        else if (tg === 'A') { const h = c.getAttribute('href'); s += c.classList.contains('lc') ? h : (x && x !== h ? `[${x}](${h})` : h); }
        else s += x;
      }
      return s;
    };
    const block = (n, depth = 0) => {
      let pendingInline = '';
      const flush = () => { if (pendingInline.trim()) out.push(pendingInline.trim()); pendingInline = ''; };
      for (const c of n.childNodes) {
        if (c.nodeType === 3 || (c.nodeType === 1 && !BLOCK.test(c.tagName) && c.tagName !== 'BR') || (c.tagName === 'A' && !c.classList.contains('lc'))) { pendingInline += c.nodeType === 3 ? c.nodeValue : inl({ childNodes: [c] }); continue; }
        if (c.nodeType !== 1) continue;
        flush();
        const tg = c.tagName;
        if (tg === 'BR') continue;
        if (c.classList.contains('chk')) out.push(`- [${c.classList.contains('done') ? 'x' : ' '}] ${inl(c).trim()}`);
        else if (tg === 'H1') out.push(`# ${inl(c).trim()}`);
        else if (tg === 'H2') out.push(`## ${inl(c).trim()}`);
        else if (tg === 'H3') out.push(`### ${inl(c).trim()}`);
        else if (tg === 'UL' || tg === 'OL') { let i = 1; for (const li of c.children) out.push(`${'  '.repeat(depth)}${tg === 'OL' ? (i++) + '.' : '-'} ${inl(li).trim()}`); }
        else if (tg === 'BLOCKQUOTE') inl(c).trim().split('\n').forEach(l => out.push('> ' + l));
        else if (tg === 'PRE') out.push('```\n' + c.textContent.replace(/\n$/, '') + '\n```');
        else if (tg === 'HR') out.push('---');
        else if (tg === 'A') out.push(c.getAttribute('href'));
        else if ([...c.children].some(k => BLOCK.test(k.tagName))) block(c, depth);
        else out.push(inl(c).replace(/\s+$/, '') || '');
      }
      flush();
    };
    block(t.content);
    const body = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    return (title ? `# ${title}\n\n` : '') + body + '\n';
  }

  /* ------------------------------------------------------------------ crypto for locked notes (AES-GCM, PBKDF2) */
  const te = new TextEncoder(), td = new TextDecoder();
  const b64 = buf => { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function deriveKey(pin, saltB64, iter) {
    const base = await crypto.subtle.importKey('raw', te.encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: unb64(saltB64), iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function encrypt(key, str) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(str)); return { iv: b64(iv), ct: b64(ct) }; }
  async function decrypt(key, o) { return td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(o.iv) }, key, unb64(o.ct))); }
  const hasCrypto = () => !!(window.crypto && crypto.subtle);

  async function tryPin(pin) {
    try { const k = await deriveKey(pin, S.pin.salt, S.pin.iter); if (await decrypt(k, S.pin.verifier) === 'folio') return k; } catch (e) { }
    return null;
  }
  async function setNewPin(pin) {
    const salt = b64(crypto.getRandomValues(new Uint8Array(16))); const iter = 210000;
    const key = await deriveKey(pin, salt, iter);
    return { key, rec: { id: 'pin', salt, iter, len: pin.length, verifier: await encrypt(key, 'folio') } };
  }
  /** Returns the session key, asking for the passcode if needed. */
  async function unlock(reason = 'Enter your passcode') {
    if (!S.pin) { toast('Set a passcode first'); return null; }
    if (S.key) return S.key;
    const key = await pinSheet({ title: reason, sub: 'Locked notes stay encrypted on this device', check: tryPin, len: S.pin.len });
    if (key) S.key = key;
    return key;
  }

  /* ------------------------------------------------------------------ layers (back button / history) */
  // Everything that "Back" should close (sheets, editor, drawer, search, selection, sub-views) is a layer.
  // On the web a single guard history entry is kept while any layer is open, so the Android back
  // gesture closes the top layer instead of leaving the app. In the APK, the activity calls folioBack().
  const Layers = {
    stack: [], armed: false, ignore: 0,
    push(name, close) { this.stack.push({ name, close }); this.arm(); },
    replace(name, close) { const top = this.stack[this.stack.length - 1]; if (top) { top.close(true); top.name = name; top.close = close; } else this.push(name, close); },
    top() { return this.stack[this.stack.length - 1]; },
    has(name) { return this.stack.some(l => l.name === name); },
    closeTop() { const l = this.stack.pop(); if (l) l.close(); },
    pop(n = 1) { for (let i = 0; i < n && this.stack.length; i++) this.closeTop(); this.settle(); },
    remove(name) {
      const i = this.stack.map(l => l.name).lastIndexOf(name); if (i < 0) return;
      if (i === this.stack.length - 1) return this.pop();
      const [l] = this.stack.splice(i, 1); l.close(); this.settle();
    },
    drop(name) { this.stack = this.stack.filter(l => l.name !== name); this.settle(); },
    arm() { if (NATIVE || this.armed || !this.stack.length) return; history.pushState({ folio: 1 }, ''); this.armed = true; },
    settle() { setTimeout(() => { if (NATIVE || this.stack.length || !this.armed) return; this.armed = false; this.ignore++; history.back(); }, 0); },
  };
  window.addEventListener('popstate', () => {
    if (Layers.ignore) { Layers.ignore--; return; }
    Layers.armed = false;
    if (Layers.stack.length) Layers.closeTop();
    Layers.arm();
  });
  window.folioBack = () => {
    if (Layers.stack.length) { Layers.closeTop(); return true; }
    return false;
  };

  /* ------------------------------------------------------------------ toast */
  let toastT;
  function toast(msg, action) {
    const el = $('#toast');
    el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action.label)}</button>` : ''}`;
    el.classList.add('show');
    if (action) el.querySelector('button').onclick = () => { el.classList.remove('show'); action.fn(); };
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), action ? 5000 : 2400);
  }

  /* ------------------------------------------------------------------ sheets */
  function openSheet(html, { onAct, onClose, init } = {}) {
    const root = $('#sheet-root');
    const wrap = document.createElement('div');
    wrap.innerHTML = `<div class="scrim"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
    const scrim = wrap.firstChild, sheet = wrap.lastChild;
    const close = instant => {
      if (instant) wrap.remove();
      else { scrim.classList.remove('open'); sheet.classList.remove('open'); setTimeout(() => wrap.remove(), 260); }
      onClose && onClose();
    };
    const replacing = Layers.top() && Layers.top().name === 'sheet';
    root.append(wrap);
    if (replacing) Layers.replace('sheet', close); else Layers.push('sheet', close);
    if (replacing) { scrim.classList.add('open'); sheet.classList.add('open'); } else requestAnimationFrame(() => { scrim.classList.add('open'); sheet.classList.add('open'); });
    scrim.addEventListener('click', () => Layers.pop());
    sheet.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a && onAct) onAct(a.dataset.a, a, e); });
    init && init(sheet);
    return sheet;
  }
  const closeSheet = () => { if (Layers.top() && Layers.top().name === 'sheet') Layers.pop(); };
  const row = (a, icon, label, extra = '', cls = '') => `<button class="row ${cls}" data-a="${a}">${icon ? ic(icon) : ''}<span class="lab">${label}</span>${extra}</button>`;

  function confirmSheet(title, body, okLabel = 'Delete', danger = true) {
    return new Promise(res => {
      let done = false;
      openSheet(`<div class="sh-h"><h2>${esc(title)}</h2>${body ? `<p>${esc(body)}</p>` : ''}</div><div class="btns"><button class="btn" data-a="no">Cancel</button><button class="btn ${danger ? 'dng' : 'pri'}" data-a="ok">${esc(okLabel)}</button></div>`, {
        onAct: a => { done = true; res(a === 'ok'); closeSheet(); }, onClose: () => { if (!done) res(false); },
      });
    });
  }
  function promptSheet(title, { value = '', placeholder = '', ok = 'Save', type = 'text', extra = '', onInit } = {}) {
    return new Promise(res => {
      let done = false;
      openSheet(`<div class="sh-h"><h2>${esc(title)}</h2></div><div class="field"><input id="pr-in" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off" enterkeyhint="done" /></div>${extra}<div class="btns"><button class="btn" data-a="no">Cancel</button><button class="btn pri" data-a="ok">${esc(ok)}</button></div>`, {
        init: sh => {
          const inp = $('#pr-in', sh); setTimeout(() => { inp.focus(); inp.select(); }, 280);
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sh.querySelector('[data-a="ok"]').click(); } });
          onInit && onInit(sh);
        },
        onAct: (a, el, e) => {
          if (a !== 'ok' && a !== 'no') return;
          const sh = el.closest('.sheet'); done = true;
          res(a === 'ok' ? { value: $('#pr-in', sh).value.trim(), sheet: sh } : null); closeSheet();
        },
        onClose: () => { if (!done) res(null); },
      });
    });
  }

  /** Numeric passcode pad. check(pin) → truthy result resolves; len = auto-submit length (else needs ✓). */
  function pinSheet({ title, sub = '', check, len = 0, min = 4, max = 8, asScreen = false }) {
    return new Promise(res => {
      let pin = '', done = false, busy = false;
      const html = `<div class="pinpad"><h2>${esc(title)}</h2><p class="msg">${esc(sub)}</p><div class="dots"></div><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button data-a="d" data-d="${d}">${d}</button>`).join('')}<button class="ghost" data-a="del" aria-label="Delete">${ic('back')}</button><button data-a="d" data-d="0">0</button>${len ? `<button class="ghost" data-a="cancel" aria-label="Cancel">${asScreen ? '' : ic('x')}</button>` : `<button class="ok" data-a="ok" aria-label="Done">${ic('check')}</button>`}</div></div>`;
      let root;
      const paint = () => { const d = $('.dots', root); const n = len || Math.max(min, pin.length); d.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < pin.length ? 'f' : ''}"></i>`).join(''); };
      const fail = msg => { const d = $('.dots', root); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); buzz(40); pin = ''; paint(); const m = $('.msg', root); m.textContent = msg; m.classList.add('err'); };
      const submit = async () => {
        if (busy) return;
        if (pin.length < min) return fail(`Use at least ${min} digits`);
        busy = true; const r = await check(pin); busy = false;
        if (r) { done = true; res(r); asScreen ? finishScreen() : closeSheet(); } else fail(len ? 'Wrong passcode' : 'Try again');
      };
      const onAct = (a, el) => {
        if (a === 'd' && pin.length < max) { pin += el.dataset.d; buzz(5); paint(); if (len && pin.length === len) submit(); }
        else if (a === 'del') { pin = pin.slice(0, -1); paint(); }
        else if (a === 'ok') submit();
        else if (a === 'cancel' && !asScreen) closeSheet();
      };
      const finishScreen = () => root.remove();
      if (asScreen) {
        root = document.createElement('div'); root.id = 'lockscreen';
        root.innerHTML = `<div class="brand"><span class="logo">${ic('feather')}</span><b>Folio</b></div>${html}`;
        document.body.append(root);
        root.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a) onAct(a.dataset.a, a); });
      } else root = openSheet(html, { onAct, onClose: () => { if (!done) res(null); } });
      paint();
    });
  }

  /* ------------------------------------------------------------------ theme */
  const mq = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const st = S.settings, r = document.documentElement;
    const dark = st.theme === 'dark' || (st.theme === 'auto' && mq.matches);
    r.dataset.theme = dark ? 'dark' : 'light'; r.dataset.accent = st.accent; r.dataset.font = st.font; r.dataset.size = st.size;
    const bg = getComputedStyle(r).getPropertyValue('--bg').trim();
    $('meta[name="theme-color"]').setAttribute('content', bg);
    if (NATIVE && NATIVE.setBars) try { NATIVE.setBars(bg, !dark); } catch (e) { }
  }
  mq.addEventListener && mq.addEventListener('change', applyTheme);

  /* ------------------------------------------------------------------ folders */
  const childrenOf = pid => S.folders.filter(f => (f.parentId || null) === (pid || null)).sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true }));
  const descendants = id => { const out = []; const go = p => childrenOf(p).forEach(f => { out.push(f.id); go(f.id); }); go(id); return out; };
  const pathOf = id => { const out = []; let f = folderById(id); let guard = 0; while (f && guard++ < 50) { out.unshift(f); f = folderById(f.parentId); } return out; };
  const liveNotes = () => S.notes.filter(n => !n.trashedAt && !n.archived);
  function folderCount(id) { const ids = new Set([id, ...descendants(id)]); return liveNotes().filter(n => ids.has(n.folderId)).length; }

  async function editFolder(f, parentId = null) {
    const isNew = !f;
    let color = f ? f.color : COLORS[Math.floor(Math.random() * 6)];
    const sw = `<div class="lbl">Colour</div><div class="swatches" id="fsw">${COLORS.map(c => `<button class="sw ${c === color ? 'on' : ''}" data-color="${c}" data-c="${c}" aria-label="${c}"></button>`).join('')}</div>`;
    const r = await promptSheet(isNew ? (parentId ? `New folder in “${folderById(parentId).name}”` : 'New folder') : 'Edit folder', {
      value: f ? f.name : '', placeholder: 'Folder name', ok: isNew ? 'Create' : 'Save', extra: sw,
      onInit: sh => $('#fsw', sh).addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; color = b.dataset.c; $$('.sw', sh).forEach(x => x.classList.toggle('on', x === b)); }),
    });
    if (!r || !r.value) return null;
    if (isNew) { f = { id: uid(), name: r.value, color, parentId: parentId || null, createdAt: now() }; S.folders.push(f); }
    else { f.name = r.value; f.color = color; }
    await DB.put('folders', f);
    render(); if (isNew) toast(`Folder “${f.name}” created`);
    return f;
  }
  async function deleteFolder(f) {
    const ids = [f.id, ...descendants(f.id)];
    const n = S.notes.filter(x => ids.includes(x.folderId)).length;
    const parent = f.parentId ? folderById(f.parentId) : null;
    const ok = await confirmSheet(`Delete “${f.name}”?`, `${ids.length > 1 ? `Its ${ids.length - 1} subfolder(s) are removed too. ` : ''}${n ? `${n} note(s) inside will move to ${parent ? `“${parent.name}”` : 'Unfiled'} — no notes are deleted.` : 'It is empty.'}`, 'Delete folder');
    if (!ok) return;
    for (const x of S.notes) if (ids.includes(x.folderId)) { x.folderId = parent ? parent.id : null; DB.put('notes', x); }
    S.folders = S.folders.filter(x => !ids.includes(x.id)); ids.forEach(id => DB.del('folders', id));
    if (S.view.kind === 'folder' && ids.includes(S.view.id)) setView(parent ? { kind: 'folder', id: parent.id } : { kind: 'all' }, true);
    render(); toast('Folder deleted');
  }
  /** Folder picker. Resolves folderId ('' = unfiled) or undefined if cancelled. */
  function pickFolder(title = 'Move to', current) {
    return new Promise(res => {
      let done = false;
      const tree = (pid, d) => childrenOf(pid).map(f => `<button class="row ${f.id === current ? 'on' : ''}" data-a="f" data-id="${f.id}" style="padding-left:${14 + d * 22}px" data-color="${f.color || ''}"><svg class="i" viewBox="0 0 24 24" style="color:var(--nc,currentColor)">${P.folder}</svg><span class="lab">${esc(f.name)}</span>${f.id === current ? ic('check') : ''}</button>` + tree(f.id, d + 1)).join('');
      const html = `<div class="sh-h"><h2>${esc(title)}</h2></div><div class="tree">${row('f', 'inbox', 'Unfiled', !current ? ic('check') : '', !current ? 'on' : '')}${tree(null, 0)}</div><div class="hr"></div>${row('new', 'folderPlus', 'New folder…')}`;
      openSheet(html, {
        onAct: async (a, el) => {
          if (a === 'f') { done = true; res(el.dataset.id || ''); closeSheet(); }
          else if (a === 'new') { done = true; const f = await editFolder(null); res(f ? f.id : undefined); }
        }, onClose: () => { if (!done) res(undefined); },
      });
    });
  }

  /* ------------------------------------------------------------------ views */
  const SMART = {
    all: { t: 'All notes', i: 'notes' }, pinned: { t: 'Pinned', i: 'pin' }, tasks: { t: 'Checklists', i: 'checks' },
    links: { t: 'Links', i: 'link' }, images: { t: 'Images', i: 'image' }, locked: { t: 'Locked', i: 'lock' },
    archive: { t: 'Archive', i: 'archive' }, trash: { t: 'Trash', i: 'trash' },
  };
  function notesFor(v) {
    const live = S.notes.filter(n => !n.trashedAt), act = live.filter(n => !n.archived);
    switch (v.kind) {
      case 'all': return act;
      case 'pinned': return act.filter(n => n.pinned);
      case 'tasks': return act.filter(n => n.tasks);
      case 'links': return act.filter(n => n.links.length);
      case 'images': return act.filter(n => n.hasImg);
      case 'locked': return live.filter(n => n.locked);
      case 'archive': return live.filter(n => n.archived);
      case 'trash': return S.notes.filter(n => n.trashedAt);
      case 'folder': return act.filter(n => n.folderId === v.id);
      case 'tag': return act.filter(n => n.tags.includes(v.id));
    }
    return act;
  }
  function sortNotes(arr) {
    const s = S.settings.sort;
    const f = s === 'title' ? (a, b) => (a.title || a.text).localeCompare(b.title || b.text, undefined, { sensitivity: 'base', numeric: true })
      : s === 'created' ? (a, b) => b.createdAt - a.createdAt : (a, b) => b.updatedAt - a.updatedAt;
    return arr.slice().sort(f);
  }
  /** Navigate to a view. replace=true (from the drawer) starts a fresh trail back to All notes. */
  function setView(v, replace) {
    clearSel();
    if (replace) Layers.drop('view');
    const back = replace ? { kind: 'all' } : S.view;
    S.view = v;
    if (v.kind !== 'all') Layers.push('view', () => { S.view = back.kind === 'folder' && !folderById(back.id) ? { kind: 'all' } : back; render(); scrollTo(0, 0); });
    render(); scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ search */
  function openSearch() {
    if (S.searching) return;
    S.searching = true; $('#searchwrap').hidden = false; const q = $('#q'); q.value = S.query; render(); q.focus();
    Layers.push('search', () => { S.searching = false; S.query = ''; S.filter = 'all'; $('#searchwrap').hidden = true; render(); });
  }
  const closeSearch = () => Layers.remove('search');
  function searchNotes(q, filter) {
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    let arr = S.notes.filter(n => !n.trashedAt);
    if (filter === 'tasks') arr = arr.filter(n => n.tasks); else if (filter === 'links') arr = arr.filter(n => n.links.length); else if (filter === 'images') arr = arr.filter(n => n.hasImg); else if (filter === 'locked') arr = arr.filter(n => n.locked);
    if (!toks.length) return filter === 'all' ? [] : arr;
    const scored = [];
    for (const n of arr) {
      const fold = n.folderId ? pathOf(n.folderId).map(f => f.name).join(' ') : '';
      const hay = (n.title + '\n' + n.text + '\n' + n.tags.map(t => '#' + t).join(' ') + '\n' + fold).toLowerCase();
      if (toks.every(t => hay.includes(t))) {
        const inTitle = toks.filter(t => n.title.toLowerCase().includes(t)).length;
        scored.push([inTitle * 10 + (n.pinned ? 2 : 0), n]);
      }
    }
    return scored.sort((a, b) => b[0] - a[0] || b[1].updatedAt - a[1].updatedAt).map(x => x[1]);
  }
  function hl(text, q) {
    let s = esc(text); const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!toks.length) return s;
    const re = new RegExp('(' + toks.map(t => esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return s.replace(re, '<mark class="hl">$1</mark>');
  }
  function snippetFor(n, q) {
    const text = n.snip || '';
    if (!q) return text.slice(0, 280);
    const low = text.toLowerCase(); const t = q.toLowerCase().split(/\s+/).filter(Boolean)[0] || '';
    const i = low.indexOf(t);
    if (i < 60) return text.slice(0, 280);
    return '…' + text.slice(i - 40, i + 240);
  }

  /* ------------------------------------------------------------------ rendering */
  const fmt = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
  const fmtY = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  const fmtT = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
  const fmtFull = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  function rel(ts) {
    const d = now() - ts;
    if (d < 6e4) return 'Just now';
    if (d < 36e5) return Math.floor(d / 6e4) + 'm ago';
    const a = new Date(ts), b = new Date();
    if (a.toDateString() === b.toDateString()) return fmtT.format(a);
    const y = new Date(b); y.setDate(b.getDate() - 1);
    if (a.toDateString() === y.toDateString()) return 'Yesterday';
    return a.getFullYear() === b.getFullYear() ? fmt.format(a) : fmtY.format(a);
  }

  function cardHTML(n, q = '') {
    const title = (n.title || '').trim();
    let b = '';
    const img = !n.locked && n.hasImg ? firstImg(n.html) : null;
    if (title) b += `<h3>${hl(title, q)}</h3>`;
    if (n.locked) b += `<div class="lockedrow">${ic('lock')} Locked note</div>`;
    else {
      const sn = snippetFor(n, q);
      if (sn) b += `<div class="sn">${hl(sn, q)}</div>`;
      if (n.items.length) {
        const showN = 6;
        b += `<div class="items">${n.items.slice(0, showN).map((it, i) => `<div class="it ${it.d ? 'd' : ''}" data-i="${i}"><span class="bx"></span><span>${hl(it.t, q) || '&nbsp;'}</span></div>`).join('')}</div>`;
        const rest = n.tasks.total - Math.min(showN, n.items.length);
        if (rest > 0) b += `<div class="more">+ ${rest} more · ${n.tasks.done}/${n.tasks.total} done</div>`;
      }
      if (!title && !sn && !n.items.length && !img) b += `<div class="sn" style="color:var(--text-3)">Empty note</div>`;
      const lks = n.links.slice(0, 2);
      if (lks.length) b += `<div class="lks">${lks.map(u => `<span class="lk" data-url="${esc(u)}">${ic('link')}<span>${esc(domainOf(u))}</span></span>`).join('')}${n.links.length > 2 ? `<span class="lk"><span>+${n.links.length - 2}</span></span>` : ''}</div>`;
      if (n.tags.length) b += `<div class="tags">${n.tags.slice(0, 4).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>`;
    }
    const f = n.folderId && !(S.view.kind === 'folder' && S.view.id === n.folderId) ? folderById(n.folderId) : null;
    const when = S.view.kind === 'trash' && n.trashedAt ? `Deletes in ${Math.max(1, 30 - Math.floor((now() - n.trashedAt) / DAY))}d` : rel(S.settings.sort === 'created' ? n.createdAt : n.updatedAt);
    b += `<div class="meta">${f ? `<span data-color="${f.color || ''}" style="display:inline-flex;align-items:center;gap:4px;color:var(--nc,inherit)">${ic('folder')}<span style="color:var(--text-3)">${esc(f.name)}</span></span><span class="dot"></span>` : ''}${n.archived && S.view.kind !== 'archive' ? `${ic('archive')}<span class="dot"></span>` : ''}<span>${when}</span>${n.locked ? '' : n.tasks && !n.items.length ? '' : ''}</div>`;
    return `<button class="card ${S.sel.has(n.id) ? 'sel' : ''} ${n.pinned ? 'has-pin' : ''}" data-id="${n.id}" ${n.color ? `data-color="${n.color}"` : ''}>${img ? `<img class="cimg" src="${img}" alt="" loading="lazy" decoding="async">` : ''}<div class="cb">${b}</div>${n.pinned ? `<span class="pin">${ic('pin')}</span>` : ''}</button>`;
  }

  function renderTop() {
    const top = $('#top');
    if (S.sel.size) {
      const inTrash = S.view.kind === 'trash';
      const allPinned = [...S.sel].every(id => byId(id) && byId(id).pinned);
      top.className = 'top selecting';
      top.innerHTML = `<button class="iconbtn" data-a="sel-clear" aria-label="Cancel selection">${ic('x')}</button><div class="ttl"><h1>${S.sel.size} selected</h1></div>` + (inTrash
        ? `<button class="iconbtn" data-a="sel-restore" aria-label="Restore">${ic('restore')}</button><button class="iconbtn" data-a="sel-purge" aria-label="Delete forever">${ic('trash')}</button>`
        : `<button class="iconbtn ${allPinned ? 'on' : ''}" data-a="sel-pin" aria-label="Pin">${ic('pin')}</button><button class="iconbtn" data-a="sel-move" aria-label="Move to folder">${ic('folderIn')}</button><button class="iconbtn" data-a="sel-color" aria-label="Colour">${ic('palette')}</button><button class="iconbtn" data-a="sel-archive" aria-label="Archive">${ic('archive')}</button><button class="iconbtn" data-a="sel-trash" aria-label="Delete">${ic('trash')}</button>`);
      return;
    }
    top.className = 'top';
    const v = S.view;
    let title = 'Folio', sub = '';
    if (S.searching) { title = 'Search'; }
    else if (v.kind === 'folder') { const p = pathOf(v.id); title = p.length ? p[p.length - 1].name : 'Folder'; sub = p.length > 1 ? p.slice(0, -1).map(f => f.name).join(' › ') : 'Folder'; }
    else if (v.kind === 'tag') { title = '#' + v.id; sub = 'Tag'; }
    else if (v.kind !== 'all') title = SMART[v.kind].t;
    else { const c = notesFor(v).length; sub = `${c} note${c === 1 ? '' : 's'}`; }
    const lead = (v.kind === 'all' && !S.searching) ? `<button class="iconbtn" data-a="drawer" aria-label="Open folders">${ic('menu')}</button>` : `<button class="iconbtn" data-a="back" aria-label="Back">${ic('back')}</button>`;
    top.innerHTML = `${lead}<div class="ttl"><h1>${esc(title)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}</div>` +
      (S.searching ? '' : `<button class="iconbtn" data-a="search" aria-label="Search">${ic('search')}</button>`) +
      `<button class="iconbtn" data-a="layout" aria-label="Toggle layout">${ic(S.settings.layout === 'grid' ? 'rows' : 'grid')}</button><button class="iconbtn" data-a="viewmenu" aria-label="More">${ic('more')}</button>`;
  }

  function folderStrip(pid) {
    const fs = childrenOf(pid);
    if (!fs.length && pid == null && !S.folders.length) return `<div class="folders"><button class="fcard add" data-a="newfolder" style="width:auto;flex-direction:row;padding:12px 16px">${ic('folderPlus')}<span style="font-size:13.5px;font-weight:600">Create your first folder</span></button></div>`;
    return `<div class="folders">${fs.map(f => `<button class="fcard" data-a="openfolder" data-id="${f.id}" data-color="${f.color || ''}"><span class="fi">${ic('folder')}</span><span><b>${esc(f.name)}</b><small>${folderCount(f.id)} notes${childrenOf(f.id).length ? ` · ${childrenOf(f.id).length} sub` : ''}</small></span></button>`).join('')}<button class="fcard add" data-a="newfolder" data-parent="${pid || ''}" aria-label="New folder">${ic('folderPlus')}</button></div>`;
  }

  function emptyState(v) {
    const m = {
      all: ['feather', 'A blank page', 'Tap “Take a note” below — or paste a link, an image or a list straight in.'],
      pinned: ['pin', 'Nothing pinned', 'Pin the notes you reach for most and they’ll stay on top.'],
      tasks: ['checks', 'No checklists', 'Start a checklist from the bar below, or type “[] ” in any note.'],
      links: ['link', 'No saved links', 'Paste or share a link into Folio and it lands here, organised.'],
      images: ['image', 'No images', 'Paste or attach images to any note.'],
      locked: ['lock', 'No locked notes', 'Lock sensitive notes from the note menu. They’re encrypted with your passcode.'],
      archive: ['archive', 'Archive is empty', 'Archive notes you’re done with but want to keep, out of the way.'],
      trash: ['trash', 'Trash is empty', 'Deleted notes stay here for 30 days before they’re removed.'],
      folder: ['folder', 'This folder is empty', 'New notes you create here are filed automatically.'],
      tag: ['hash', 'No notes with this tag', ''],
      search: ['search', 'No matches', 'Try another word, a #tag, or a folder name.'],
    }[v] || ['notes', 'Nothing here', ''];
    return `<div class="empty"><div class="ill">${ic(m[0])}</div><h2>${m[1]}</h2><p>${m[2]}</p></div>`;
  }

  function gridHTML(arr, q) {
    const cls = S.settings.layout === 'grid' ? 'grid g' : 'grid list';
    return `<div class="${cls}">${arr.map(n => cardHTML(n, q)).join('')}</div>`;
  }

  function renderMain() {
    const main = $('#main'); const v = S.view;
    let h = '';
    if (S.searching) {
      const fl = ['all', 'tasks', 'links', 'images', 'locked'];
      h += `<div class="chips">${fl.map(f => `<button class="chip ${S.filter === f ? 'on' : ''}" data-a="filter" data-f="${f}">${f === 'all' ? 'Everything' : SMART[f].t}</button>`).join('')}</div>`;
      const res = searchNotes(S.query, S.filter);
      if (!S.query && S.filter === 'all') {
        const tags = allTags();
        h += tags.length ? `<div class="sec">Tags</div><div class="chips" style="flex-wrap:wrap">${tags.map(([t, c]) => `<button class="chip" data-a="tag" data-t="${esc(t)}">#${esc(t)} <span style="opacity:.6">${c}</span></button>`).join('')}</div>` : `<div class="empty" style="padding-top:40px"><p>Search titles, text, #tags, links and folder names.</p></div>`;
      } else h += res.length ? `<div class="sec"><span>${res.length} result${res.length === 1 ? '' : 's'}</span></div>` + gridHTML(res, S.query) : emptyState('search');
      main.innerHTML = h; return;
    }
    if (v.kind === 'all') {
      if (shouldNudge()) h += `<div class="banner">${ic('shield')}<p>Your notes live only on this device. Export a backup now and then.</p><button data-a="backup-now">Back up</button><button data-a="nudge-x" aria-label="Dismiss" style="color:var(--text-3)">${ic('x', 'sm')}</button></div>`;
      h += `<div class="sec"><span>Folders</span></div>` + folderStrip(null);
    }
    if (v.kind === 'folder') h += childrenOf(v.id).length ? folderStrip(v.id) : '';
    if (v.kind === 'links') { main.innerHTML = linksHTML(); return; }
    const arr = sortNotes(notesFor(v));
    if (v.kind === 'trash' && arr.length) h += `<div class="banner">${ic('info')}<p>Notes are deleted forever after 30 days.</p><button data-a="empty-trash">Empty</button></div>`;
    if (!arr.length) { main.innerHTML = h + emptyState(v.kind); return; }
    const pinned = v.kind === 'trash' || v.kind === 'archive' || v.kind === 'pinned' ? [] : arr.filter(n => n.pinned);
    const rest = pinned.length ? arr.filter(n => !n.pinned) : arr;
    if (pinned.length) h += `<div class="sec">Pinned</div>` + gridHTML(pinned);
    if (rest.length) h += (pinned.length || v.kind === 'all' || v.kind === 'folder' ? `<div class="sec">${pinned.length ? 'Others' : 'Notes'}</div>` : '<div style="height:6px"></div>') + gridHTML(rest);
    main.innerHTML = h;
  }

  function linksHTML() {
    const rows = [];
    for (const n of sortNotes(notesFor({ kind: 'links' }))) for (const u of n.links) rows.push({ u, n });
    if (!rows.length) return emptyState('links');
    return `<div class="sec"><span>${rows.length} link${rows.length === 1 ? '' : 's'}</span></div><div class="links">${rows.map(({ u, n }) => `<div class="lrow"><span class="mono">${esc(domainOf(u).charAt(0))}</span><button class="tx" data-a="openurl" data-url="${esc(u)}" style="text-align:left"><b>${esc(domainOf(u))}</b><small>${esc(u)}</small></button><button class="iconbtn go" data-a="opennote" data-id="${n.id}" aria-label="Open note “${esc(n.title || 'Untitled')}”">${ic('notes')}</button></div>`).join('')}</div>`;
  }

  function allTags() {
    const m = new Map();
    for (const n of S.notes) if (!n.trashedAt) for (const t of n.tags) m.set(t, (m.get(t) || 0) + 1);
    return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  function renderCapture() {
    const c = $('#capture');
    if (S.view.kind === 'trash' || S.view.kind === 'archive') { c.hidden = true; return; }
    c.hidden = false;
    c.innerHTML = `<button class="take" data-a="new"><span class="plus">${ic('plus')}</span>Take a note…</button><button class="iconbtn" data-a="new-list" aria-label="New checklist">${ic('checks')}</button><button class="iconbtn" data-a="new-img" aria-label="New note with image">${ic('image')}</button><button class="iconbtn" data-a="new-paste" aria-label="New note from clipboard">${ic('paste')}</button>`;
  }

  function render() { renderTop(); renderMain(); renderCapture(); if ($('#drawer').classList.contains('open')) renderDrawer(); }

  /* ------------------------------------------------------------------ drawer */
  function renderDrawer() {
    const counts = {}; for (const k of Object.keys(SMART)) counts[k] = k === 'links' ? notesFor({ kind: 'links' }).reduce((a, n) => a + n.links.length, 0) : notesFor({ kind: k }).length;
    const v = S.view; const col = S.settings.collapsed || {};
    const nav = k => `<button class="nav ${v.kind === k ? 'on' : ''}" data-a="smart" data-k="${k}">${ic(SMART[k].i)}<span class="lab">${SMART[k].t}</span><span class="n">${counts[k] || ''}</span></button>`;
    const tree = (pid, d) => childrenOf(pid).map(f => {
      const kids = childrenOf(f.id).length; const closed = col[f.id];
      return `<button class="nav ${v.kind === 'folder' && v.id === f.id ? 'on' : ''}" data-a="dfolder" data-id="${f.id}" style="padding-left:${12 + d * 18}px" data-color="${f.color || ''}">${kids ? `<span class="tw ${closed ? 'closed' : ''}" data-tw="${f.id}">${ic('chevD')}</span>` : ''}<span class="fdot">${ic('folder')}</span><span class="lab">${esc(f.name)}</span><span class="n">${folderCount(f.id) || ''}</span></button>` + (kids && !closed ? tree(f.id, d + 1) : '');
    }).join('');
    const tags = allTags().slice(0, 30);
    $('#drawer').innerHTML = `<div class="brand"><span class="logo">${ic('feather')}</span><b>Folio</b></div>
      ${['all', 'pinned', 'tasks', 'links', 'images'].map(nav).join('')}
      <div class="dhead"><span>Folders</span><button data-a="newfolder" aria-label="New folder">${ic('plus')}</button></div>
      ${tree(null, 0) || `<button class="nav" data-a="newfolder">${ic('folderPlus')}<span class="lab">New folder</span></button>`}
      ${tags.length ? `<div class="dhead"><span>Tags</span></div>${tags.map(([t, c]) => `<button class="nav ${v.kind === 'tag' && v.id === t ? 'on' : ''}" data-a="tag" data-t="${esc(t)}">${ic('hash')}<span class="lab">${esc(t)}</span><span class="n">${c}</span></button>`).join('')}` : ''}
      <div class="hr"></div>${['locked', 'archive', 'trash'].map(nav).join('')}
      <div class="hr"></div><button class="nav" data-a="settings">${ic('settings')}<span class="lab">Settings</span></button>`;
  }
  function openDrawer() {
    renderDrawer(); const d = $('#drawer'), s = $('#dscrim');
    s.hidden = false; requestAnimationFrame(() => { s.classList.add('open'); d.classList.add('open'); });
    Layers.push('drawer', () => { s.classList.remove('open'); d.classList.remove('open'); setTimeout(() => { if (!d.classList.contains('open')) s.hidden = true; }, 260); });
  }
  const closeDrawerThen = fn => { if (Layers.top() && Layers.top().name === 'drawer') Layers.pop(); fn(); };

  /* ------------------------------------------------------------------ notes CRUD */
  function newNote(extra = {}) {
    const v = S.view;
    const n = { id: uid(), title: '', html: '', folderId: v.kind === 'folder' ? v.id : null, color: null, pinned: v.kind === 'pinned', archived: false, trashedAt: null, locked: false, createdAt: now(), updatedAt: now(), history: [], ...extra };
    if (v.kind === 'tag' && !extra.html) n.html = `<div>#${esc(v.id)}&nbsp;</div>`;
    derive(n); S.notes.push(n);
    return n;
  }
  async function saveNote(n, touch = true) { if (touch) n.updatedAt = now(); derive(n); await DB.put('notes', n); }
  function snapshot(id) { const n = byId(id); return n ? JSON.parse(JSON.stringify(n)) : null; }
  async function restoreSnapshots(snaps) { for (const s of snaps) { const i = S.notes.findIndex(n => n.id === s.id); if (i >= 0) S.notes[i] = s; else S.notes.push(s); await DB.put('notes', s); } render(); }

  async function trashNotes(ids) {
    const snaps = ids.map(snapshot).filter(Boolean);
    for (const id of ids) { const n = byId(id); if (n) { n.trashedAt = now(); n.pinned = false; await saveNote(n, false); } }
    render(); toast(ids.length > 1 ? `${ids.length} notes moved to Trash` : 'Moved to Trash', { label: 'Undo', fn: () => restoreSnapshots(snaps) });
  }
  async function archiveNotes(ids, on = true) {
    const snaps = ids.map(snapshot).filter(Boolean);
    for (const id of ids) { const n = byId(id); if (n) { n.archived = on; if (on) n.pinned = false; await saveNote(n, false); } }
    render(); toast(on ? (ids.length > 1 ? `${ids.length} notes archived` : 'Archived') : 'Unarchived', { label: 'Undo', fn: () => restoreSnapshots(snaps) });
  }
  async function purge(ids) { for (const id of ids) { S.notes = S.notes.filter(n => n.id !== id); await DB.del('notes', id); } render(); }
  async function moveNotes(ids) {
    const cur = ids.length === 1 && byId(ids[0]) ? byId(ids[0]).folderId : undefined;
    const fid = await pickFolder(ids.length > 1 ? `Move ${ids.length} notes to` : 'Move to', cur);
    if (fid === undefined) return false;
    for (const id of ids) { const n = byId(id); if (n) { n.folderId = fid || null; await saveNote(n, false); } }
    const f = folderById(fid); toast(`Moved to ${f ? f.name : 'Unfiled'}`); render(); return true;
  }
  function colorSheet(current, apply) {
    openSheet(`<div class="sh-h"><h2>Colour</h2></div><div class="swatches"><button class="sw none ${!current ? 'on' : ''}" data-a="c" data-c="" aria-label="No colour"></button>${COLORS.map(c => `<button class="sw ${c === current ? 'on' : ''}" data-color="${c}" data-a="c" data-c="${c}" aria-label="${c}"></button>`).join('')}</div>`, {
      onAct: (a, el) => { apply(el.dataset.c || null); closeSheet(); },
    });
  }

  /* ------------------------------------------------------------------ selection */
  function toggleSel(id) {
    if (!S.sel.size) Layers.push('sel', () => { S.sel = new Set(); render(); });
    S.sel.has(id) ? S.sel.delete(id) : S.sel.add(id); buzz();
    if (!S.sel.size) clearSel(); else render();
  }
  function clearSel() { if (Layers.has('sel')) Layers.remove('sel'); else if (S.sel.size) { S.sel = new Set(); render(); } }

  /* ------------------------------------------------------------------ editor */
  const ed = { root: $('#editor'), title: $('#ed-title'), body: $('#ed-body'), meta: $('#ed-meta'), top: $('#ed-top'), tb: $('#tb'), foot: $('#ed-foot'), scroll: $('#ed-scroll') };
  try { document.execCommand('defaultParagraphSeparator', false, 'div'); } catch (e) { }

  async function openNote(id, { focus = false, focusTitle = false } = {}) {
    const n = byId(id); if (!n) return;
    if (S.ed) Layers.remove('editor');
    let html = n.html;
    if (n.locked) {
      const key = await unlock('Unlock note');
      if (!key) return;
      try { html = await decrypt(key, n.enc); } catch (e) { toast('Couldn’t decrypt this note'); return; }
    }
    S.ed = { id, openHtml: html, openTitle: n.title, plain: html, readonly: !!n.trashedAt };
    ed.title.value = n.title;
    ed.body.innerHTML = html || '<div><br></div>';
    ed.body.contentEditable = n.trashedAt ? 'false' : 'true';
    ed.title.readOnly = !!n.trashedAt;
    ed.root.classList.toggle('readonly', !!n.trashedAt);
    paintEditor();
    ed.root.hidden = false; document.body.classList.add('editing');
    requestAnimationFrame(() => { ed.root.classList.add('open'); autoGrow(); });
    ed.scroll.scrollTop = 0;
    Layers.push('editor', () => closeEditor());
    if (focus) setTimeout(() => { ed.body.focus(); placeCaretEnd(ed.body); }, 60);
    if (focusTitle) setTimeout(() => ed.title.focus(), 60);
  }
  function paintEditor() {
    const n = byId(S.ed.id); if (!n) return;
    if (n.color) ed.root.dataset.color = n.color; else delete ed.root.dataset.color;
    const f = n.folderId ? folderById(n.folderId) : null;
    const words = (ed.body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    ed.meta.innerHTML = `<button class="fchip" data-a="move" ${f ? `data-color="${f.color || ''}"` : ''}>${ic(f ? 'folder' : 'inbox')}<span>${f ? esc(pathOf(f.id).map(x => x.name).join(' › ')) : 'Unfiled'}</span></button>${n.locked ? `<span class="fchip">${ic('lock')}<span>Encrypted</span></span>` : ''}<span>${rel(n.updatedAt)}</span><span>·</span><span>${words} word${words === 1 ? '' : 's'}</span>`;
    ed.foot.textContent = n.trashedAt ? 'This note is in Trash. Restore it to edit.' : `Created ${fmtFull.format(n.createdAt)}`;
    ed.top.innerHTML = `<button class="iconbtn" data-a="ed-back" aria-label="Back">${ic('back')}</button><span class="sp"></span>` + (n.trashedAt
      ? `<button class="iconbtn" data-a="ed-restore" aria-label="Restore">${ic('restore')}</button><button class="iconbtn" data-a="ed-purge" aria-label="Delete forever">${ic('trash')}</button>`
      : `<button class="iconbtn" data-a="ed-undo" aria-label="Undo">${ic('undo')}</button><button class="iconbtn" data-a="ed-redo" aria-label="Redo">${ic('redo')}</button><button class="iconbtn ${n.pinned ? 'on' : ''}" data-a="ed-pin" aria-label="${n.pinned ? 'Unpin' : 'Pin'}">${ic('pin')}</button><button class="iconbtn" data-a="ed-more" aria-label="Note options">${ic('more')}</button>`);
  }
  const TB = [
    ['chk', 'checks', 'Checklist'], ['h', 'text', 'Heading'], ['bold', 'bold', 'Bold'], ['italic', 'italic', 'Italic'], ['underline', 'underline', 'Underline'], ['strike', 'strike', 'Strikethrough'], ['mark', 'highlight', 'Highlight'], 'sep',
    ['ul', 'ul', 'Bulleted list'], ['ol', 'ol', 'Numbered list'], ['quote', 'quote', 'Quote'], ['code', 'code', 'Code block'], ['hr', 'minus', 'Divider'], 'sep',
    ['link', 'link', 'Add link'], ['img', 'image', 'Insert image'], ['clear', 'eraser', 'Clear formatting'],
  ];
  ed.tb.innerHTML = TB.map(t => t === 'sep' ? '<span class="sep"></span>' : `<button class="iconbtn" data-tb="${t[0]}" aria-label="${t[2]}" title="${t[2]}">${ic(t[1])}</button>`).join('');
  ed.tb.addEventListener('mousedown', e => e.preventDefault());
  ed.tb.addEventListener('pointerdown', e => { if (e.target.closest('[data-tb]')) e.preventDefault(); });

  function placeCaretEnd(el) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  function topBlock(node) { if (!node) return null; while (node && node.parentNode !== ed.body) { node = node.parentNode; if (!node || node === document.body) return null; } return node; }
  function ensureBlock(node) {
    if (node && node.nodeType === 3) { const d = document.createElement('div'); node.replaceWith(d); d.append(node); const r = document.createRange(); r.setStart(node, node.length); r.collapse(true); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return d; }
    return node;
  }
  function blocksInSel() {
    const s = getSelection(); if (!s.rangeCount) return [];
    const r = s.getRangeAt(0);
    let a = topBlock(r.startContainer === ed.body ? ed.body.childNodes[r.startOffset] || ed.body.lastChild : r.startContainer);
    let b = topBlock(r.endContainer === ed.body ? ed.body.childNodes[Math.max(0, r.endOffset - 1)] || ed.body.lastChild : r.endContainer);
    if (!a) return []; if (!b) b = a;
    const out = []; let n = a;
    while (n) { out.push(n); if (n === b) break; n = n.nextSibling; }
    return out;
  }
  const inEditor = () => { const s = getSelection(); return s.rangeCount && ed.body.contains(s.anchorNode); };
  function curBlockTag() { const s = getSelection(); if (!s.rangeCount) return ''; const b = topBlock(s.anchorNode); return b && b.nodeType === 1 ? b.tagName : ''; }

  const unChk = b => { b.classList.remove('chk', 'done'); if (!b.classList.length) b.removeAttribute('class'); };
  let enterFromChk = false;
  /** Chrome sometimes wraps lists/blocks in a plain <div>; lift them back to the top level, keeping the caret. */
  function hoistBlocks() {
    const s = getSelection(); const keep = s.rangeCount ? [s.anchorNode, s.anchorOffset, s.focusNode, s.focusOffset] : null;
    let moved = false;
    for (const d of [...ed.body.children]) {
      if ((d.tagName !== 'DIV' && d.tagName !== 'P') || d.attributes.length || !d.firstElementChild) continue;
      const kids = [...d.childNodes].filter(k => !(k.nodeType === 3 && !k.nodeValue.trim()));
      if (kids.length && kids.every(k => k.nodeType === 1 && /^(UL|OL|DIV|P|H[1-6]|BLOCKQUOTE|PRE|HR)$/.test(k.tagName))) { d.replaceWith(...d.childNodes); moved = true; }
    }
    if (moved && keep && keep[0] && ed.body.contains(keep[0])) { try { s.setBaseAndExtent(keep[0], keep[1], keep[2], keep[3]); } catch (e) { } }
  }
  function toggleChecklist() {
    if (!inEditor()) { ed.body.focus(); placeCaretEnd(ed.body); }
    let blocks = blocksInSel().map(ensureBlock).filter(b => b && b.nodeType === 1);
    if (!blocks.length) { document.execCommand('insertHTML', false, '<div class="chk"><br></div>'); return changed(); }
    const all = blocks.every(b => b.classList.contains('chk'));
    for (let b of blocks) {
      if (b.tagName === 'UL' || b.tagName === 'OL') { const frag = [...b.children].map(li => { const d = document.createElement('div'); d.className = 'chk'; d.append(...li.childNodes); return d; }); b.replaceWith(...frag); continue; }
      if (b.tagName !== 'DIV' && b.tagName !== 'P') { const d = document.createElement('div'); d.append(...b.childNodes); b.replaceWith(d); b = d; }
      if (all) unChk(b); else b.classList.add('chk');
      if (!b.childNodes.length) b.append(document.createElement('br'));
    }
    changed();
  }
  function toggleBlock(tag) {
    const cur = curBlockTag();
    document.execCommand('formatBlock', false, cur === tag.toUpperCase() ? 'div' : tag);
    const s = getSelection(); const b = s.rangeCount && topBlock(s.anchorNode);
    if (b && b.nodeType === 1) unChk(b);
    changed();
  }
  function toggleMark() {
    const s = getSelection(); if (!s.rangeCount) return;
    const m = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement).closest('mark');
    if (m && ed.body.contains(m)) { m.replaceWith(...m.childNodes); return changed(); }
    if (s.isCollapsed) return toast('Select some text to highlight');
    const r = s.getRangeAt(0);
    try { const mk = document.createElement('mark'); r.surroundContents(mk); }
    catch (e) { const t = esc(s.toString()).replace(/\n/g, '<br>'); document.execCommand('insertHTML', false, `<mark>${t}</mark>`); }
    changed();
  }
  async function addLink() {
    const s = getSelection(); const r = s.rangeCount && inEditor() ? s.getRangeAt(0).cloneRange() : null;
    const text = r ? r.toString() : '';
    let clip = ''; try { clip = NATIVE && NATIVE.readClipboard ? NATIVE.readClipboard() : ''; } catch (e) { }
    const res = await promptSheet('Add link', { value: isSingleUrl(text) || isSingleUrl(clip) || 'https://', placeholder: 'https://example.com', ok: 'Add', type: 'url' });
    if (!res || !res.value) return;
    let u = res.value; if (!/^[a-z]+:/i.test(u)) u = 'https://' + u;
    if (!/^https?:\/\//i.test(u)) return toast('Only web links are supported');
    ed.body.focus();
    if (r) { s.removeAllRanges(); s.addRange(r); } else placeCaretEnd(ed.body);
    if (r && !r.collapsed) document.execCommand('createLink', false, u);
    else document.execCommand('insertHTML', false, linkCard(u) + '<div><br></div>');
    changed();
  }

  /** Compress an image file to a JPEG data URL (≤1600px). */
  function compressImage(file) {
    return new Promise((res) => {
      const url = URL.createObjectURL(file); const img = new Image();
      img.onload = () => {
        const max = 1600; let { width: w, height: h } = img; const k = Math.min(1, max / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
        const isPng = file.type === 'image/png' && file.size < 400000;
        if (!isPng) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }
        g.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
        res(c.toDataURL(isPng ? 'image/png' : 'image/jpeg', .84));
      };
      img.onerror = () => { URL.revokeObjectURL(url); res(null); };
      img.src = url;
    });
  }
  async function insertImages(files) {
    const srcs = [];
    for (const f of files) { if (!f.type.startsWith('image/')) continue; const s = await compressImage(f); if (s) srcs.push(s); }
    if (!srcs.length) return;
    ed.body.focus(); if (!inEditor()) placeCaretEnd(ed.body);
    document.execCommand('insertHTML', false, srcs.map(s => `<img src="${s}" alt="">`).join('') + '<div><br></div>');
    changed();
  }

  function tbAction(a) {
    if (S.ed && S.ed.readonly) return;
    if (a !== 'img' && a !== 'link' && !inEditor()) { ed.body.focus(); placeCaretEnd(ed.body); }
    switch (a) {
      case 'chk': toggleChecklist(); break;
      case 'h': { const c = curBlockTag(); document.execCommand('formatBlock', false, c === 'H2' ? 'h3' : c === 'H3' ? 'div' : 'h2'); const s = getSelection(); const b = s.rangeCount && topBlock(s.anchorNode); if (b && b.nodeType === 1) unChk(b); changed(); break; }
      case 'bold': case 'italic': case 'underline': document.execCommand(a); changed(); break;
      case 'strike': document.execCommand('strikeThrough'); changed(); break;
      case 'mark': toggleMark(); break;
      case 'ul': document.execCommand('insertUnorderedList'); hoistBlocks(); changed(); break;
      case 'ol': document.execCommand('insertOrderedList'); hoistBlocks(); changed(); break;
      case 'quote': toggleBlock('blockquote'); break;
      case 'code': toggleBlock('pre'); break;
      case 'hr': document.execCommand('insertHTML', false, '<hr><div><br></div>'); changed(); break;
      case 'link': addLink(); break;
      case 'img': pickImages(files => insertImages(files)); break;
      case 'clear': document.execCommand('removeFormat'); { const s = getSelection(); if (s.rangeCount) { const m = s.anchorNode.parentElement && s.anchorNode.parentElement.closest('mark'); if (m) m.replaceWith(...m.childNodes); } } changed(); break;
    }
    updateTbState();
  }
  function updateTbState() {
    if (!S.ed) return;
    const on = {};
    try { on.bold = document.queryCommandState('bold'); on.italic = document.queryCommandState('italic'); on.underline = document.queryCommandState('underline'); on.strike = document.queryCommandState('strikeThrough'); on.ul = document.queryCommandState('insertUnorderedList'); on.ol = document.queryCommandState('insertOrderedList'); } catch (e) { }
    const s = getSelection(); const b = s.rangeCount && inEditor() ? topBlock(s.anchorNode) : null;
    if (b && b.nodeType === 1) { on.chk = b.classList.contains('chk'); on.h = /^H\d$/.test(b.tagName); on.quote = b.tagName === 'BLOCKQUOTE'; on.code = b.tagName === 'PRE'; }
    const an = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
    on.mark = !!(an && an.closest && an.closest('mark') && ed.body.contains(an));
    $$('[data-tb]', ed.tb).forEach(x => x.classList.toggle('on', !!on[x.dataset.tb]));
  }
  document.addEventListener('selectionchange', () => { if (S.ed) updateTbState(); });

  let saveT;
  function changed() { clearTimeout(saveT); saveT = setTimeout(flushSave, 450); }
  async function flushSave() {
    clearTimeout(saveT);
    if (!S.ed) return;
    const n = byId(S.ed.id); if (!n || n.trashedAt) return;
    const html = ed.body.innerHTML === '<div><br></div>' || ed.body.innerHTML === '<br>' ? '' : ed.body.innerHTML;
    const title = ed.title.value.replace(/\n/g, ' ');
    if (html === S.ed.plain && title === n.title) return;
    S.ed.plain = html; n.title = title;
    if (n.locked) {
      if (!S.key) return;
      n.enc = await encrypt(S.key, html); n.html = '';
      n.updatedAt = now(); await DB.put('notes', n);
    } else { n.html = html; await saveNote(n); }
    paintMetaOnly();
  }
  function paintMetaOnly() { if (S.ed) paintEditor(); }

  async function closeEditor() {
    const cur = S.ed; if (!cur) return;
    const saving = flushSave(); // reads the editor DOM synchronously
    S.ed = null;
    ed.root.classList.remove('open'); document.body.classList.remove('editing');
    ed.body.blur(); ed.title.blur();
    setTimeout(() => { if (!S.ed) { ed.root.hidden = true; ed.body.innerHTML = ''; } }, 230);
    await saving;
    const n = byId(cur.id);
    if (n) {
      if (!n.locked && !n.trashedAt && cur.openHtml && (n.html !== cur.openHtml || n.title !== cur.openTitle)) {
        n.history = [{ t: n.updatedAt, title: cur.openTitle, html: cur.openHtml }, ...(n.history || [])].slice(0, 15);
        let total = 0; n.history = n.history.filter(h => (total += h.html.length) < 3e6); // cap history size (images)
        await DB.put('notes', n);
      }
      if (isEmptyNote(n) && !n.trashedAt && !(n.history || []).length) {
        S.notes = S.notes.filter(x => x !== n); DB.del('notes', n.id);
        if (!cur.openTitle && !walkText(tpl(cur.openHtml).content).trim()) toast('Empty note discarded');
      }
    }
    render();
  }
  function autoGrow() { ed.title.style.height = 'auto'; ed.title.style.height = ed.title.scrollHeight + 'px'; }

  ed.title.addEventListener('input', () => { autoGrow(); changed(); });
  ed.title.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ed.body.focus(); const r = document.createRange(); r.setStart(ed.body, 0); r.collapse(true); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } });

  // Markdown-style shortcuts and checklist behaviour
  ed.body.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      const s = getSelection(); const b = s.rangeCount && topBlock(s.anchorNode);
      enterFromChk = !!(b && b.nodeType === 1 && b.classList.contains('chk'));
      if (b && b.nodeType === 1 && b.classList.contains('chk') && !b.textContent.trim() && !b.querySelector('img')) { e.preventDefault(); unChk(b); changed(); updateTbState(); }
    }
    if (e.key === 'Backspace') {
      const s = getSelection(); const b = s.rangeCount && s.isCollapsed && topBlock(s.anchorNode);
      if (b && b.nodeType === 1 && b.classList.contains('chk')) {
        const r = s.getRangeAt(0); const pre = document.createRange(); pre.selectNodeContents(b); pre.setEnd(r.startContainer, r.startOffset);
        if (!pre.toString().length) { e.preventDefault(); unChk(b); changed(); updateTbState(); }
      }
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      const k = e.key.toLowerCase();
      if (k === 'k') { e.preventDefault(); addLink(); } else if (k === 'l' && e.shiftKey) { e.preventDefault(); toggleChecklist(); } else if (k === 'h' && e.shiftKey) { e.preventDefault(); toggleMark(); }
    }
  });
  ed.body.addEventListener('input', e => {
    if (e.inputType === 'insertParagraph') {
      const s = getSelection(); const b = s.rangeCount && topBlock(s.anchorNode);
      if (b && b.nodeType === 1 && enterFromChk) {
        if (!b.classList.contains('chk') && (b.tagName === 'DIV' || b.tagName === 'P')) b.classList.add('chk');
        b.classList.remove('done');
      }
      enterFromChk = false;
    }
    if (e.inputType === 'insertText' && e.data === ' ') mdShortcut();
    hoistBlocks();
    changed();
  });
  function mdShortcut() {
    const s = getSelection(); if (!s.rangeCount || !s.isCollapsed) return;
    const node = s.anchorNode; if (!node || node.nodeType !== 3) return;
    let b = topBlock(node); if (!b) return;
    if (b.nodeType === 3) b = ensureBlock(b);
    if (b.tagName !== 'DIV' && b.tagName !== 'P') return;
    const first = (() => { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); return w.nextNode(); })();
    if (first !== node) return;
    const pre = node.nodeValue.slice(0, s.anchorOffset).replace(/ /g, ' ');
    const map = { '- ': 'ul', '* ': 'ul', '1. ': 'ol', '[] ': 'chk', '[ ] ': 'chk', '[x] ': 'chkx', '# ': 'h2', '## ': 'h3', '> ': 'blockquote', '``` ': 'pre', '--- ': 'hr' };
    const act = map[pre]; if (!act) return;
    const r = document.createRange(); r.setStart(node, 0); r.setEnd(node, s.anchorOffset); r.deleteContents();
    if (!b.textContent && !b.querySelector('br,img')) b.append(document.createElement('br'));
    const c = document.createRange(); c.setStart(b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild : b, 0); c.collapse(true); s.removeAllRanges(); s.addRange(c);
    if (act === 'ul') document.execCommand('insertUnorderedList');
    else if (act === 'ol') document.execCommand('insertOrderedList');
    else if (act === 'chk' || act === 'chkx') { b.classList.add('chk'); if (act === 'chkx') b.classList.add('done'); }
    else if (act === 'hr') { b.innerHTML = '<br>'; b.insertAdjacentHTML('beforebegin', '<hr>'); }
    else document.execCommand('formatBlock', false, act);
    hoistBlocks(); updateTbState();
  }

  // Tap the checkbox area of a checklist row → toggle without popping the keyboard
  let chkHit = null;
  const hitChk = e => { const b = e.target.closest && e.target.closest('.chk'); if (!b || b.parentNode !== ed.body || (S.ed && S.ed.readonly)) return null; const x = e.clientX - b.getBoundingClientRect().left; return x >= -4 && x < 30 ? b : null; };
  const toggleDone = b => { b.classList.toggle('done'); buzz(); changed(); };
  ed.body.addEventListener('pointerdown', e => { chkHit = hitChk(e); if (chkHit && e.pointerType === 'mouse') e.preventDefault(); });
  ed.body.addEventListener('pointercancel', () => { chkHit = null; });
  ed.body.addEventListener('touchend', e => { if (chkHit) { e.preventDefault(); toggleDone(chkHit); chkHit = null; } }, { passive: false });
  ed.body.addEventListener('click', e => {
    if (chkHit) { e.preventDefault(); toggleDone(chkHit); chkHit = null; return; }
    const a = e.target.closest('a[href]');
    if (a && ed.body.contains(a)) {
      e.preventDefault();
      const u = a.getAttribute('href');
      if (a.classList.contains('lc') || S.ed.readonly) return openUrl(u);
      openSheet(`<div class="sh-h"><h2>${esc(domainOf(u))}</h2><p style="word-break:break-all">${esc(u)}</p></div>${row('open', 'ext', 'Open link')}${row('copy', 'copy', 'Copy link')}${row('unlink', 'x', 'Remove link')}`, {
        onAct: x => { closeSheet(); if (x === 'open') openUrl(u); else if (x === 'copy') copyText(u, 'Link copied'); else if (x === 'unlink') { a.replaceWith(...a.childNodes); changed(); } },
      });
    }
  });

  // Paste anything: images, a lone link (→ link card), rich text (sanitised), or plain text
  ed.body.addEventListener('paste', async e => {
    const cd = e.clipboardData; if (!cd) return;
    const files = [...cd.items].filter(i => i.kind === 'file' && i.type.startsWith('image/')).map(i => i.getAsFile()).filter(Boolean);
    const text = cd.getData('text/plain'); const html = cd.getData('text/html');
    e.preventDefault();
    if (files.length && !text) return insertImages(files);
    const u = isSingleUrl(text);
    if (u && !html.includes('<img')) { document.execCommand('insertHTML', false, linkCard(u) + '<div><br></div>'); return changed(); }
    if (html) { const clean = sanitize(html); if (clean.replace(/<[^>]+>/g, '').trim() || clean.includes('<img')) { document.execCommand('insertHTML', false, clean); return changed(); } }
    if (text) { document.execCommand('insertHTML', false, textToHtml(text)); changed(); }
    else if (files.length) insertImages(files);
  });
  ed.body.addEventListener('drop', e => { const f = [...(e.dataTransfer && e.dataTransfer.files || [])].filter(x => x.type.startsWith('image/')); if (f.length) { e.preventDefault(); insertImages(f); } });

  ed.tb.addEventListener('click', e => { const b = e.target.closest('[data-tb]'); if (b) tbAction(b.dataset.tb); });
  ed.root.addEventListener('click', async e => {
    const b = e.target.closest('[data-a]'); if (!b || !S.ed) return;
    const n = byId(S.ed.id); if (!n) return;
    switch (b.dataset.a) {
      case 'ed-back': Layers.pop(); break;
      case 'ed-undo': ed.body.focus(); document.execCommand('undo'); changed(); break;
      case 'ed-redo': ed.body.focus(); document.execCommand('redo'); changed(); break;
      case 'ed-pin': n.pinned = !n.pinned; await saveNote(n, false); paintEditor(); toast(n.pinned ? 'Pinned' : 'Unpinned'); buzz(); break;
      case 'ed-more': noteMenu(n); break;
      case 'move': if (!n.trashedAt) { await flushSave(); if (await moveNotes([n.id])) paintEditor(); } break;
      case 'ed-restore': n.trashedAt = null; await saveNote(n, false); toast('Restored'); Layers.pop(); break;
      case 'ed-purge': if (await confirmSheet('Delete forever?', 'This can’t be undone.')) { const id = n.id; Layers.pop(); setTimeout(() => purge([id]), 50); } break;
    }
  });

  async function noteMenu(n) {
    await flushSave();
    const words = (ed.body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    const chars = (ed.body.innerText || '').length;
    const t = n.tasks;
    const html = `<div class="sh-h"><h2>${esc(n.title || 'Untitled note')}</h2><p>${words} words · ${chars} characters${t ? ` · ${t.done}/${t.total} done` : ''}<br>Edited ${fmtFull.format(n.updatedAt)}</p></div>
      <div class="swatches"><button class="sw none ${!n.color ? 'on' : ''}" data-a="color" data-c="" aria-label="No colour"></button>${COLORS.map(c => `<button class="sw ${c === n.color ? 'on' : ''}" data-color="${c}" data-a="color" data-c="${c}" aria-label="${c}"></button>`).join('')}</div>
      ${row('move', 'folderIn', 'Move to folder')}
      ${t ? row('uncheck', 'restore', 'Uncheck all items') + row('clean', 'eraser', 'Delete checked items') : ''}
      ${row('lock', n.locked ? 'unlock' : 'lock', n.locked ? 'Remove lock' : 'Lock note', '<small class="end">Encrypted</small>')}
      ${n.locked ? '' : row('history', 'clock', 'Version history', `<small class="end">${(n.history || []).length || ''}</small>`)}
      ${row('share', 'share', 'Share')}
      ${row('copy', 'copy', 'Copy as text')}
      ${row('md', 'download', 'Export as Markdown')}
      ${row('dup', 'dup', 'Make a copy')}
      ${row('archive', 'archive', n.archived ? 'Unarchive' : 'Archive')}
      ${row('trash', 'trash', 'Move to Trash', '', 'danger')}`;
    openSheet(html, {
      onAct: async (a, el) => {
        const md = () => htmlToMd(ed.body.innerHTML, n.title);
        switch (a) {
          case 'color': n.color = el.dataset.c || null; await saveNote(n, false); paintEditor(); $$('.sw', el.parentNode).forEach(x => x.classList.toggle('on', x === el)); break;
          case 'move': closeSheet(); (async () => { if (await moveNotes([n.id])) paintEditor(); })(); break;
          case 'uncheck': closeSheet(); $$('.chk.done', ed.body).forEach(c => c.classList.remove('done')); changed(); break;
          case 'clean': closeSheet(); $$('.chk.done', ed.body).forEach(c => c.remove()); if (!ed.body.innerHTML) ed.body.innerHTML = '<div><br></div>'; changed(); toast('Checked items removed'); break;
          case 'lock': toggleLock(n); break;
          case 'history': historySheet(n); break;
          case 'share': closeSheet(); shareText(n.title, md()); break;
          case 'copy': closeSheet(); copyText((n.title ? n.title + '\n\n' : '') + walkText(ed.body, false), 'Copied to clipboard'); break;
          case 'md': closeSheet(); saveFile(safeName(n.title || 'note') + '.md', 'text/markdown', md()); break;
          case 'dup': {
            closeSheet();
            const c = newNote({ title: n.title ? n.title + ' (copy)' : '', html: n.locked ? '' : ed.body.innerHTML, folderId: n.folderId, color: n.color });
            if (n.locked) { c.locked = true; c.enc = await encrypt(S.key, ed.body.innerHTML); }
            await saveNote(c); openNote(c.id); toast('Copy created'); break;
          }
          case 'archive': { const id = n.id, on = !n.archived; Layers.pop(2); setTimeout(() => archiveNotes([id], on), 80); break; }
          case 'trash': { const id = n.id; Layers.pop(2); setTimeout(() => trashNotes([id]), 80); break; }
        }
      },
    });
  }

  async function toggleLock(n) {
    if (!hasCrypto()) return toast('Encryption isn’t available here');
    if (n.locked) {
      const key = await unlock('Confirm to remove lock'); if (!key) return;
      n.locked = false; n.html = ed.body.innerHTML; delete n.enc; await saveNote(n); S.ed.plain = n.html;
      paintEditor(); toast('Lock removed');
      return;
    }
    if (!S.pin) { const ok = await setupPin(); if (!ok) return; }
    const key = await unlock('Confirm passcode'); if (!key) return;
    await flushSave();
    n.locked = true; n.enc = await encrypt(key, ed.body.innerHTML); n.html = ''; n.history = []; derive(n); n.updatedAt = now();
    await DB.put('notes', n); S.ed.openHtml = ed.body.innerHTML; S.ed.plain = ed.body.innerHTML;
    paintEditor(); toast('Note locked & encrypted');
  }

  function historySheet(n) {
    const h = n.history || [];
    if (!h.length) { openSheet(`<div class="sh-h"><h2>Version history</h2><p>Each time you finish editing, the previous version is saved here (last 15).</p></div><div class="empty" style="padding:24px">${ic('clock')}<p>No earlier versions yet.</p></div>`); return; }
    openSheet(`<div class="sh-h"><h2>Version history</h2><p>Tap a version to preview and restore it.</p></div>${h.map((v, i) => `<button class="row" data-a="v" data-i="${i}">${ic('clock')}<span class="lab">${fmtFull.format(v.t)}<small>${esc((v.title ? v.title + ' — ' : '') + walkText(tpl(v.html).content).slice(0, 80))}</small></span>${ic('chevR', 'chev')}</button>`).join('')}`, {
      onAct: (a, el) => {
        const v = h[+el.dataset.i];
        openSheet(`<div class="sh-h"><h2>${fmtFull.format(v.t)}</h2></div><div class="preview">${esc((v.title ? v.title + '\n\n' : '') + walkText(tpl(v.html).content))}</div><div class="btns"><button class="btn" data-a="no">Back</button><button class="btn pri" data-a="restore">Restore this</button></div>`, {
          onAct: async x => {
            if (x === 'no') return historySheet(n);
            if (x !== 'restore') return;
            n.history = [{ t: now(), title: n.title, html: ed.body.innerHTML }, ...h.filter(y => y !== v)].slice(0, 15);
            ed.body.innerHTML = v.html || '<div><br></div>'; ed.title.value = v.title || ''; autoGrow();
            S.ed.plain = null; await flushSave(); closeSheet(); toast('Version restored');
          },
        });
      },
    });
  }

  /* ------------------------------------------------------------------ passcode / settings */
  async function setupPin() {
    if (!hasCrypto()) { toast('Encryption isn’t available here'); return false; }
    const first = await pinSheet({ title: 'Create a passcode', sub: '4–8 digits. It can’t be recovered if forgotten.', check: p => p });
    if (!first) return false;
    const again = await pinSheet({ title: 'Confirm passcode', sub: 'Enter it once more', check: p => p === first ? p : null });
    if (!again) return false;
    const { key, rec } = await setNewPin(first);
    S.pin = rec; S.key = key; await DB.put('meta', rec);
    toast('Passcode set'); return true;
  }
  async function changePin() {
    const old = await pinSheet({ title: 'Current passcode', check: tryPin, len: S.pin.len }); if (!old) return;
    const first = await pinSheet({ title: 'New passcode', sub: '4–8 digits', check: p => p }); if (!first) return;
    const again = await pinSheet({ title: 'Confirm new passcode', check: p => p === first ? p : null }); if (!again) return;
    const { key, rec } = await setNewPin(first);
    for (const n of S.notes.filter(x => x.locked && x.enc)) { const pt = await decrypt(old, n.enc); n.enc = await encrypt(key, pt); await DB.put('notes', n); }
    S.pin = rec; S.key = key; await DB.put('meta', rec); toast('Passcode changed');
  }
  async function removePin() {
    if (S.notes.some(n => n.locked)) return toast('Unlock all locked notes first');
    const k = await pinSheet({ title: 'Enter passcode', check: tryPin, len: S.pin.len }); if (!k) return;
    await DB.del('meta', 'pin'); S.pin = null; S.key = null; S.settings.appLock = false; saveSettings(); toast('Passcode removed');
  }

  async function settingsSheet() {
    let est = '';
    try { const e = await navigator.storage.estimate(); est = `${(e.usage / 1048576).toFixed(1)} MB used`; } catch (e) { }
    const st = S.settings;
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${st[key] === v ? 'on' : ''}" data-a="set" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
    const html = `<div class="sh-h"><h2>Settings</h2></div>
      <div class="lbl">Appearance</div>${seg('theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}
      <div class="swatches">${Object.entries(ACCENTS).map(([k, c]) => `<button class="sw acc ${st.accent === k ? 'on' : ''}" style="--sw:${c}" data-a="set" data-k="accent" data-v="${k}" aria-label="${k} accent"></button>`).join('')}</div>
      <div class="lbl">Note font</div>${seg('font', [['sans', 'Sans'], ['serif', 'Serif'], ['mono', 'Mono']])}
      <div class="lbl">Text size</div>${seg('size', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']])}
      <div class="lbl">Privacy</div>
      ${S.pin ? row('chpin', 'lock', 'Change passcode') + `<button class="row" data-a="applock">${ic('shield')}<span class="lab">Lock app on open<small>Ask for passcode when Folio starts</small></span><span class="toggle ${st.appLock ? 'on' : ''}"></span></button>` + row('rmpin', 'unlock', 'Remove passcode') : row('setpin', 'lock', 'Set a passcode<small>For locked notes and app lock</small>')}
      <div class="lbl">Backup</div>
      ${row('export', 'download', 'Export backup', `<small class="end">${st.lastBackup ? rel(st.lastBackup) : 'Never'}</small>`)}
      ${row('import', 'upload', 'Restore from backup')}
      ${row('exportmd', 'notes', 'Export all as Markdown')}
      ${NATIVE ? '' : row('apk', 'download', 'Get the Android app<small>Adds “Save to Folio” to your share menu</small>')}
      <div class="lbl">About</div>
      <div class="row" style="cursor:default">${ic('feather')}<span class="lab">Folio 1.0<small>Offline · no account · no tracking${est ? ' · ' + est : ''}${DB.fallback ? ' · limited storage mode' : ''}</small></span></div>`;
    openSheet(html, {
      onAct: async (a, el) => {
        if (a === 'set') { st[el.dataset.k] = el.dataset.v; saveSettings(); applyTheme(); $$(`[data-k="${el.dataset.k}"]`, el.closest('.sheet')).forEach(x => x.classList.toggle('on', x === el)); render(); return; }
        if (a === 'applock') { st.appLock = !st.appLock; saveSettings(); el.querySelector('.toggle').classList.toggle('on', st.appLock); return; }
        if (a === 'setpin') { closeSheet(); (setupPin)(); }
        if (a === 'chpin') { closeSheet(); (changePin)(); }
        if (a === 'rmpin') { closeSheet(); (removePin)(); }
        if (a === 'export') { closeSheet(); exportBackup(); }
        if (a === 'import') { closeSheet(); importBackup(); }
        if (a === 'exportmd') { closeSheet(); exportAllMd(); }
        if (a === 'apk') { closeSheet(); location.href = 'Folio.apk'; }
      },
    });
  }

  /* ------------------------------------------------------------------ import / export */
  const safeName = s => String(s).replace(/[\\/:*?"<>|#\n\r]+/g, ' ').trim().slice(0, 60) || 'note';
  function saveFile(name, mime, content) {
    if (NATIVE && NATIVE.saveFile) { NATIVE.saveFile(name, mime, content); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: mime })); a.download = name;
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  window.folioSaved = ok => toast(ok ? 'Saved' : 'Not saved');
  async function exportBackup() {
    const data = { app: 'folio', version: 1, exportedAt: now(), folders: S.folders, notes: S.notes.map(n => { const o = { ...n }; delete o.text; delete o.snip; delete o.items; delete o.links; delete o.tags; delete o.tasks; delete o.hasImg; return o; }), pin: S.pin };
    const d = new Date(); const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    saveFile(`folio-backup-${stamp}.json`, 'application/json', JSON.stringify(data));
    S.settings.lastBackup = now(); saveSettings(); render();
  }
  function exportAllMd() {
    const parts = sortNotes(S.notes.filter(n => !n.trashedAt && !n.locked)).map(n => {
      const f = n.folderId ? pathOf(n.folderId).map(x => x.name).join(' / ') : '';
      return htmlToMd(n.html, n.title || 'Untitled') + `\n_${f ? 'Folder: ' + f + ' · ' : ''}Edited ${fmtFull.format(n.updatedAt)}_\n`;
    });
    saveFile('folio-notes.md', 'text/markdown', parts.join('\n\n---\n\n'));
  }
  function importBackup() {
    const inp = $('#f-json'); inp.value = '';
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      let data; try { data = JSON.parse(await f.text()); } catch (e) { return toast('That file isn’t a Folio backup'); }
      if (!data || data.app !== 'folio' || !Array.isArray(data.notes)) return toast('That file isn’t a Folio backup');
      if (data.pin && S.pin && data.pin.salt !== S.pin.salt && data.notes.some(n => n.locked)) {
        if (!await confirmSheet('Different passcode', 'Locked notes in this backup use another passcode. They’ll import but only open with that old passcode after you restore it. Continue?', 'Import', false)) return;
      }
      let added = 0, updated = 0;
      for (const fo of data.folders || []) { if (!fo || !fo.id || !fo.name) continue; const ex = folderById(fo.id); const clean = { id: String(fo.id), name: String(fo.name).slice(0, 100), color: COLORS.includes(fo.color) ? fo.color : null, parentId: fo.parentId || null, createdAt: +fo.createdAt || now() }; if (ex) Object.assign(ex, clean); else S.folders.push(clean); await DB.put('folders', clean); }
      for (const raw of data.notes) {
        if (!raw || !raw.id) continue;
        const n = { id: String(raw.id), title: String(raw.title || '').slice(0, 300), html: sanitize(raw.html || '', true), folderId: raw.folderId || null, color: COLORS.includes(raw.color) ? raw.color : null, pinned: !!raw.pinned, archived: !!raw.archived, trashedAt: raw.trashedAt || null, locked: !!raw.locked, enc: raw.enc, createdAt: +raw.createdAt || now(), updatedAt: +raw.updatedAt || now(), history: (raw.history || []).map(h => ({ t: +h.t, title: String(h.title || ''), html: sanitize(h.html || '', true) })) };
        const ex = byId(n.id);
        if (ex && ex.updatedAt >= n.updatedAt) continue;
        derive(n);
        if (ex) { S.notes[S.notes.indexOf(ex)] = n; updated++; } else { S.notes.push(n); added++; }
        await DB.put('notes', n);
      }
      if (data.pin && !S.pin) { S.pin = data.pin; await DB.put('meta', data.pin); }
      render(); toast(`Restored: ${added} new, ${updated} updated`);
    };
    inp.click();
  }

  /* ------------------------------------------------------------------ platform helpers */
  function openUrl(u) { if (NATIVE && NATIVE.openUrl) NATIVE.openUrl(u); else window.open(u, '_blank', 'noopener'); }
  async function copyText(t, msg) {
    try { if (NATIVE && NATIVE.copy) NATIVE.copy(t); else await navigator.clipboard.writeText(t); toast(msg || 'Copied'); } catch (e) { toast('Couldn’t copy'); }
  }
  async function shareText(title, text) {
    if (NATIVE && NATIVE.share) return NATIVE.share(title || '', text);
    if (navigator.share) { try { await navigator.share({ title: title || 'Note', text }); } catch (e) { } return; }
    copyText(text, 'Copied — paste it anywhere');
  }
  async function readClipboard() {
    try { if (NATIVE && NATIVE.readClipboard) return NATIVE.readClipboard() || ''; return await navigator.clipboard.readText(); } catch (e) { return null; }
  }
  function pickImages(cb) { const inp = $('#f-img'); inp.value = ''; inp.onchange = () => { const f = [...inp.files]; if (f.length) cb(f); }; inp.click(); }

  /** Content shared into Folio from another app (Android share sheet / PWA share target). */
  async function receive({ title = '', text = '', url = '', images = [] } = {}) {
    if (Layers.top() && Layers.top().name === 'sheet') Layers.pop();
    let html = ''; const t = String(text || '').trim(); const u = url || isSingleUrl(t);
    if (u) html += linkCard(u);
    if (t && t !== u) { const rest = u ? t.replace(u, '').trim() : t; if (rest) html += textToHtml(rest); }
    for (const src of images || []) if (/^data:image\//.test(src)) html += `<img src="${src}" alt="">`;
    if (!html && !title) return;
    const n = newNote({ title: String(title || '').slice(0, 300), html: html + '<div><br></div>', folderId: S.view.kind === 'folder' ? S.view.id : null });
    await saveNote(n); render();
    await openNote(n.id);
    toast('Saved to Folio', { label: 'Move', fn: async () => { if (await moveNotes([n.id])) paintEditor(); } });
  }
  window.folioReceive = d => { const go = () => receive(typeof d === 'string' ? JSON.parse(d) : d); ready ? go() : queue.push(go); };
  const queue = []; let ready = false;

  function shouldNudge() {
    const st = S.settings; const count = S.notes.filter(n => !n.trashedAt).length;
    return count >= 10 && now() - (st.lastBackup || 0) > 21 * DAY && now() - (st.nudgeAt || 0) > 14 * DAY;
  }

  /* ------------------------------------------------------------------ home interactions */
  let lp = null;
  $('#main').addEventListener('pointerdown', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const x = e.clientX, y = e.clientY;
    lp = { id: c.dataset.id, x, y, fired: false, t: setTimeout(() => { if (!lp) return; lp.fired = true; toggleSel(lp.id); }, 430) };
  });
  const cancelLp = () => { if (lp) clearTimeout(lp.t); };
  $('#main').addEventListener('pointermove', e => { if (lp && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 10) { cancelLp(); lp = null; } });
  $('#main').addEventListener('pointercancel', () => { cancelLp(); lp = null; });
  $('#main').addEventListener('contextmenu', e => { if (e.target.closest('.card')) e.preventDefault(); });
  $('#main').addEventListener('click', async e => {
    const card = e.target.closest('.card');
    if (card) {
      const fired = lp && lp.fired; cancelLp(); lp = null;
      if (fired) return;
      const id = card.dataset.id;
      if (S.sel.size) return toggleSel(id);
      const lk = e.target.closest('.lk[data-url]'); if (lk) return openUrl(lk.dataset.url);
      const it = e.target.closest('.it[data-i]');
      if (it && !e.target.closest('.it span:not(.bx)')) return toggleCardItem(id, +it.dataset.i);
      return openNote(id);
    }
    const b = e.target.closest('[data-a]'); if (!b) return;
    homeAction(b.dataset.a, b);
  });
  async function toggleCardItem(id, i) {
    const n = byId(id); if (!n || n.locked || n.trashedAt) return;
    const t = tpl(n.html); const c = $$('.chk', t.content)[i]; if (!c) return;
    c.classList.toggle('done'); n.html = t.innerHTML; buzz(); await saveNote(n); render();
  }

  async function homeAction(a, b) {
    switch (a) {
      case 'drawer': openDrawer(); break;
      case 'back': if (S.searching) closeSearch(); else Layers.pop(); break;
      case 'search': openSearch(); break;
      case 'layout': S.settings.layout = S.settings.layout === 'grid' ? 'list' : 'grid'; saveSettings(); render(); break;
      case 'viewmenu': viewMenu(); break;
      case 'filter': S.filter = b.dataset.f; render(); break;
      case 'tag': closeDrawerThen(() => { if (S.searching) closeSearch(); setView({ kind: 'tag', id: b.dataset.t }, true); }); break;
      case 'openfolder': setView({ kind: 'folder', id: b.dataset.id }); break;
      case 'newfolder': closeDrawerThen(() => editFolder(null, b.dataset.parent || (S.view.kind === 'folder' && !Layers.has('drawer') && b.closest('#main') ? S.view.id : null))); break;
      case 'openurl': openUrl(b.dataset.url); break;
      case 'opennote': openNote(b.dataset.id); break;
      case 'backup-now': exportBackup(); break;
      case 'nudge-x': S.settings.nudgeAt = now(); saveSettings(); render(); break;
      case 'empty-trash': { const ids = notesFor({ kind: 'trash' }).map(n => n.id); if (ids.length && await confirmSheet(`Delete ${ids.length} note${ids.length === 1 ? '' : 's'} forever?`, 'This can’t be undone.', 'Empty Trash')) { await purge(ids); toast('Trash emptied'); } break; }
      // capture bar
      case 'new': { const n = newNote(); await saveNote(n); openNote(n.id, { focus: true }); break; }
      case 'new-list': { const n = newNote({ html: '<div class="chk"><br></div>' }); await saveNote(n); openNote(n.id, { focus: true }); break; }
      case 'new-img': pickImages(async files => { const n = newNote(); await saveNote(n); await openNote(n.id); insertImages(files); }); break;
      case 'new-paste': {
        const t = await readClipboard();
        if (t === null) { toast('Clipboard blocked — long-press in a note and paste'); const n = newNote(); await saveNote(n); openNote(n.id, { focus: true }); break; }
        if (!t.trim()) { toast('Clipboard is empty'); break; }
        const u = isSingleUrl(t);
        const n = newNote({ html: (u ? linkCard(u) : textToHtml(t)) + '<div><br></div>' }); await saveNote(n); openNote(n.id);
        break;
      }
      // selection
      case 'sel-clear': clearSel(); break;
      case 'sel-pin': { const ids = [...S.sel]; const on = !ids.every(id => byId(id).pinned); for (const id of ids) { const n = byId(id); n.pinned = on; await saveNote(n, false); } clearSel(); render(); toast(on ? 'Pinned' : 'Unpinned'); break; }
      case 'sel-move': { const ids = [...S.sel]; if (await moveNotes(ids)) clearSel(); break; }
      case 'sel-color': { const ids = [...S.sel]; colorSheet(null, async c => { for (const id of ids) { const n = byId(id); n.color = c; await saveNote(n, false); } clearSel(); render(); }); break; }
      case 'sel-archive': { const ids = [...S.sel]; clearSel(); archiveNotes(ids, S.view.kind !== 'archive'); break; }
      case 'sel-trash': { const ids = [...S.sel]; clearSel(); trashNotes(ids); break; }
      case 'sel-restore': { const ids = [...S.sel]; clearSel(); for (const id of ids) { const n = byId(id); n.trashedAt = null; await saveNote(n, false); } render(); toast('Restored'); break; }
      case 'sel-purge': { const ids = [...S.sel]; if (await confirmSheet(`Delete ${ids.length} forever?`, 'This can’t be undone.')) { clearSel(); await purge(ids); } break; }
    }
  }
  $('#top').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) homeAction(b.dataset.a, b); });
  $('#capture').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) homeAction(b.dataset.a, b); });
  $('#q').addEventListener('input', e => { S.query = e.target.value; renderMain(); });
  $('#dscrim').addEventListener('click', () => Layers.pop());
  $('#drawer').addEventListener('click', e => {
    const tw = e.target.closest('[data-tw]');
    if (tw) { e.stopPropagation(); const c = S.settings.collapsed || (S.settings.collapsed = {}); c[tw.dataset.tw] = !c[tw.dataset.tw]; saveSettings(); renderDrawer(); return; }
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'smart') closeDrawerThen(() => setView({ kind: b.dataset.k }, true));
    else if (a === 'dfolder') closeDrawerThen(() => setView({ kind: 'folder', id: b.dataset.id }, true));
    else if (a === 'settings') closeDrawerThen(settingsSheet);
    else homeAction(a, b);
  });

  function viewMenu() {
    const v = S.view; const st = S.settings;
    const sortRow = (k, l) => row('sort', st.sort === k ? 'check' : '', l, '', st.sort === k ? 'on' : '').replace('data-a="sort"', `data-a="sort" data-s="${k}"`);
    let extra = '';
    if (v.kind === 'folder') { const f = folderById(v.id); extra = `<div class="lbl">Folder</div>${row('fedit', 'palette', 'Rename / colour')}${row('fsub', 'folderPlus', 'New subfolder')}${row('fmove', 'folderIn', 'Move folder')}${row('fdel', 'trash', 'Delete folder', '', 'danger')}`; if (!f) extra = ''; }
    else if (v.kind === 'trash') extra = row('empty', 'trash', 'Empty Trash', '', 'danger');
    else extra = row('nf', 'folderPlus', 'New folder');
    openSheet(`<div class="lbl">Sort by</div>${sortRow('updated', 'Last edited')}${sortRow('created', 'Date created')}${sortRow('title', 'Title')}<div class="hr"></div>${extra}${row('settings', 'settings', 'Settings')}`, {
      onAct: async (a, el) => {
        const f = v.kind === 'folder' ? folderById(v.id) : null;
        const later = fn => { closeSheet(); fn(); };
        if (a === 'sort') { st.sort = el.dataset.s; saveSettings(); closeSheet(); render(); }
        else if (a === 'fedit') later(() => editFolder(f));
        else if (a === 'fsub') later(() => editFolder(null, f.id));
        else if (a === 'fdel') later(() => deleteFolder(f));
        else if (a === 'fmove') later(async () => {
          const bad = new Set([f.id, ...descendants(f.id)]);
          const to = await pickFolder(`Move “${f.name}” into`, f.parentId);
          if (to === undefined) return; if (bad.has(to)) return toast('Can’t move a folder into itself');
          f.parentId = to || null; await DB.put('folders', f); render(); toast('Folder moved');
        });
        else if (a === 'empty') later(() => homeAction('empty-trash'));
        else if (a === 'nf') later(() => editFolder(null));
        else if (a === 'settings') later(settingsSheet);
      },
    });
  }

  /* ------------------------------------------------------------------ lifecycle */
  let lockShowing = false;
  async function appLockGate() {
    if (!S.settings.appLock || !S.pin || lockShowing) return;
    lockShowing = true;
    const k = await pinSheet({ title: 'Welcome back', sub: 'Enter your passcode', check: tryPin, len: S.pin.len, asScreen: true });
    S.key = k; lockShowing = false;
  }
  function onHide() { S.hiddenAt = now(); flushSave(); }
  async function onShow() {
    if (!S.hiddenAt) return;
    const away = now() - S.hiddenAt; S.hiddenAt = 0;
    if (away > 60000) {
      if (S.ed && byId(S.ed.id) && byId(S.ed.id).locked) { while (Layers.has('editor')) Layers.closeTop(); Layers.settle(); }
      S.key = null;
      appLockGate();
    }
    render();
  }
  document.addEventListener('visibilitychange', () => document.hidden ? onHide() : onShow());
  window.folioPause = onHide; window.folioResume = onShow;
  window.addEventListener('pagehide', () => flushSave());

  async function welcome() {
    const f1 = { id: uid(), name: 'Personal', color: 'teal', parentId: null, createdAt: now() };
    const f2 = { id: uid(), name: 'Work', color: 'blue', parentId: null, createdAt: now() };
    const f3 = { id: uid(), name: 'Ideas', color: 'yellow', parentId: f2.id, createdAt: now() };
    for (const f of [f1, f2, f3]) { S.folders.push(f); await DB.put('folders', f); }
    const n1 = newNote({
      title: 'Welcome to Folio ✦', pinned: true, color: 'yellow', folderId: null,
      html: '<div>A calm place for everything you want to remember. A few things to try:</div><div><br></div>' +
        '<div class="chk done">Open this note</div><div class="chk">Tap <b>Take a note…</b> below to capture something</div><div class="chk">Paste a link — it turns into a neat card</div><div class="chk">Paste or attach an image</div><div class="chk">Long-press a note to select, move or colour it</div><div class="chk">Open the menu ☰ to browse folders and tags</div>' +
        '<div><br></div><h2>Writing shortcuts</h2><div>Start a line with <code>[] </code> for a checklist, <code>- </code> for bullets, <code>1. </code> for numbers, <code># </code> for a heading, or <code>&gt; </code> for a quote. Type a hashtag like <mark>#ideas</mark> anywhere to tag a note.</div>' +
        '<div><br></div><h2>Private by design</h2><div>Your notes never leave this device. Lock sensitive notes with a passcode — they are encrypted. Back up from Settings.</div><div><br></div><div>#welcome</div>',
    });
    const n2 = newNote({ title: 'Reading list', folderId: f1.id, html: linkCard('https://en.wikipedia.org/wiki/Zettelkasten') + '<div class="chk">Finish “Deep Work”</div><div class="chk">Try a weekly review on Sundays</div><div><br></div><div>#reading</div>' });
    for (const n of [n1, n2]) await saveNote(n);
    S.settings.seenWelcome = true; saveSettings();
  }

  async function init() {
    await DB.open();
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { }
    const [notes, folders, meta] = await Promise.all([DB.all('notes'), DB.all('folders'), DB.all('meta')]);
    S.notes = notes.map(derive); S.folders = folders;
    const st = meta.find(m => m.id === 'settings'); if (st) S.settings = { ...DEFAULTS, ...st };
    S.pin = meta.find(m => m.id === 'pin') || null;
    applyTheme();
    // purge trash older than 30 days
    for (const n of S.notes.filter(n => n.trashedAt && now() - n.trashedAt > 30 * DAY)) { DB.del('notes', n.id); }
    S.notes = S.notes.filter(n => !(n.trashedAt && now() - n.trashedAt > 30 * DAY));
    if (!S.settings.seenWelcome && !S.notes.length) await welcome();
    render();
    if (DB.fallback) toast('Limited storage mode — export backups often');
    await appLockGate();
    ready = true;
    // PWA share target (?title=&text=&url=)
    const p = new URLSearchParams(location.search);
    if (p.has('share') || p.has('text') || p.has('url')) {
      const d = { title: p.get('title') || '', text: p.get('text') || '', url: p.get('url') || '' };
      history.replaceState(null, '', location.pathname);
      if (d.title || d.text || d.url) receive(d);
    } else if (p.get('new') === '1') { history.replaceState(null, '', location.pathname); homeAction('new'); }
    queue.splice(0).forEach(fn => fn());
    if ('serviceWorker' in navigator && !NATIVE && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  init();
})();
