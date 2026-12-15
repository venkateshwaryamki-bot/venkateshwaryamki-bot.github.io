/* Inkwell — the notebook editor: canvas, stylus input, tools, pages. */
'use strict';

window.Editor = (() => {
  const GAP = 10, TOP_PAD = 0, BOTTOM_PAD = 120, SIDE_PAD = 0;
  const PRESET_COLORS = ['#1c1b19', '#4b5563', '#9ca3af', '#ffffff', '#1d4ed8', '#2563eb', '#0ea5e9', '#06b6d4',
    '#047857', '#16a34a', '#84cc16', '#facc15', '#f59e0b', '#ea580c', '#dc2626', '#e11d48',
    '#db2777', '#c026d3', '#7c3aed', '#4f46e5', '#7c2d12', '#a16207', '#fde047', '#86efac'];
  const HL_COLORS = ['#fde047', '#86efac', '#7dd3fc', '#f9a8d4', '#fdba74', '#c4b5fd'];

  // ---- tool prefs (persisted) ----
  const prefs = Object.assign({
    pen: { c: '#1c1b19', w: 3, sizes: [1.6, 3, 5.5], st: 'f' },
    hl: { c: '#fde047', w: 22, sizes: [14, 22, 34] },
    eraser: { w: 14, sizes: [6, 14, 30], mode: 'stroke' },
    text: { c: '#1c1b19', fs: 26, sizes: [18, 26, 40] },
    penColors: ['#1c1b19', '#1d4ed8', '#dc2626', '#047857', '#7c3aed'],
    hlColors: ['#fde047', '#86efac', '#7dd3fc', '#f9a8d4', '#fdba74'],
  }, (() => { try { return JSON.parse(localStorage.getItem('inkwell.tools')) || {}; } catch { return {}; } })());
  prefs.tape = prefs.tape || { c: '#f9a8d4' };
  if (prefs.hl.straight === undefined) prefs.hl.straight = true;
  if (prefs.eraser.v !== 2) prefs.eraser = { w: 28, sizes: [16, 28, 48], mode: prefs.eraser.mode || 'stroke', hlOnly: false, v: 2 }; // sizes are now screen pixels
  if (prefs.pen.press === undefined) prefs.pen.press = true;
  prefs.favs = prefs.favs || [
    { tool: 'pen', st: 'f', c: '#1c1b19', w: 3 }, { tool: 'pen', st: 'b', c: '#1d4ed8', w: 2.6 },
    { tool: 'pen', st: 'p', c: '#4b5563', w: 3.4 }, { tool: 'pen', st: 'h', c: '#dc2626', w: 5 }, { tool: 'hl', c: '#fde047', w: 22 },
  ];
  /* draws a little sample stroke of a pen spec into a canvas (2x for crispness) */
  function sampleStroke(canvas, spec, wScale = 1) {
    const x = canvas.getContext('2d'), cw = canvas.width, ch = canvas.height;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cw, ch);
    const pts = [], m = ch * 0.28;
    for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(m + t * (cw - 2 * m), ch / 2 + Math.sin(t * Math.PI * 2) * (ch / 2 - m) * 0.8, 0.2 + 0.7 * Math.sin(t * Math.PI)); }
    const w = spec.tool === 'hl' ? ch * 0.35 : Math.max(1.4, Math.min(ch * 0.2, spec.w * 1.6 * wScale));
    const it = { tool: spec.tool, st: spec.tool === 'hl' ? 'b' : spec.st, c: spec.c, w, pts };
    drawStroke(x, it, 'white', buildPath(pts, it));
  }
  prefs.tapeColors = prefs.tapeColors || ['#f9a8d4', '#fcd34d', '#93c5fd', '#86efac', '#c4b5fd', '#475569'];
  const STICKERS = {
    Study: ['⭐', '✅', '❌', '❗', '❓', '💡', '📌', '📎', '📝', '📚', '🎯', '🔑', '⚠️', '🧠', '🔬', '🧪', '🧮', '📐', '📈', '🗓️', '⏰', '🏆', '🎓', '✏️', '🖍️', '📖', '🔖', '💯'],
    Faces: ['😀', '😄', '😊', '😎', '🥳', '🤓', '🤔', '🤯', '😴', '🥹', '😍', '😅', '😭', '😤', '🙃', '😇', '🤩', '😬', '🫡', '🤗', '😌'],
    Hands: ['👍', '👎', '👏', '🙌', '👌', '✌️', '🤞', '💪', '👉', '👈', '👆', '👇', '✍️', '🙏', '🤝', '👋'],
    Nature: ['🌸', '🌻', '🌷', '🍀', '🌿', '🌵', '🌈', '☀️', '🌙', '⭐', '⛅', '❄️', '🔥', '💧', '🌊', '🍂'],
    Animals: ['🐱', '🐶', '🦊', '🐼', '🐨', '🐸', '🦄', '🐝', '🦋', '🐢', '🐧', '🦉', '🐰', '🐻', '🐙', '🐳'],
    Food: ['☕', '🍵', '🧋', '🍕', '🍔', '🍟', '🍩', '🍪', '🧁', '🍰', '🍓', '🍎', '🍉', '🍫', '🍿', '🥑'],
    Hearts: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💖', '💕', '💯', '✨', '🎉', '🎈', '🎀', '🎁'],
    Arrows: ['➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '↔️', '↕️', '🔄', '🔁', '▶️', '⏩', '✔️', '✖️', '➕', '➖', '❗', '⁉️'],
    Numbers: ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🅰️', '🅱️', '🆗', '🆕', '🆒'],
  };
  const LABELS = [['IMPORTANT', '#DC2626'], ['EXAM', '#7C3AED'], ['TO DO', '#2563EB'], ['DONE ✓', '#059669'], ['REVIEW', '#EA580C'], ['REMEMBER', '#DB2777'],
    ['FORMULA', '#0891B2'], ['IDEA', '#CA8A04'], ['QUESTION', '#4F46E5'], ['DEADLINE', '#B91C1C'], ['NOTE', '#475569'], ['KEY POINT', '#0F766E']];
  const WASHI = [['#F9A8D4', '#FCE7F3'], ['#93C5FD', '#DBEAFE'], ['#86EFAC', '#DCFCE7'], ['#FCD34D', '#FEF3C7'], ['#C4B5FD', '#EDE9FE'], ['#FDBA74', '#FFEDD5']];
  const savePrefs = () => { try { localStorage.setItem('inkwell.tools', JSON.stringify(prefs)); } catch {} };

  // ---- state ----
  let nb = null, pages = [], layout = [], totalH = 0, open = false;
  let stage, base, live, bctx, lctx, W = 0, H = 0, dpr = 1;
  const cam = { x: 0, y: 0, s: 1 }; let fitS = 1;
  let tool = 'pen';
  let undoStack = [], redoStack = [];
  const dirty = new Set(); let saveTimer = null, metaDirty = false;
  let sel = null;           // { page, set:Set, bb:[...], dx, dy, k }
  let act = null;           // active pointer action
  let gest = null;          // finger navigation gesture
  const touches = new Map();
  let penSeen = false, penDown = false, lastPenUp = 0, spaceDown = false;
  let renderQueued = false, inertia = null, snapTimer = null;
  const bgBitmaps = new Map(); // page.id -> ImageBitmap | 'loading'
  let textEd = null;        // { page, item|null, x, y }
  let rec = null;           // active audio recording
  let player = null;        // { id, audio, dur, raf }
  let recordings = [];
  const trails = [];        // laser pointer trails
  let laserRaf = null;
  let reading = false, paged = false, camAnim = null, wheelSnap = null;
  const find = { q: '', hits: [], i: -1 };

  const penOnly = () => settings.penOnly === 'on' || (settings.penOnly === 'auto' && penSeen);
  onImageReady = () => requestRender();

  /* ================= setup ================= */
  function init() {
    stage = $('#stage'); base = $('#c-base'); live = $('#c-live');
    bctx = base.getContext('2d');
    lctx = live.getContext('2d', { desynchronized: true }) || live.getContext('2d');
    new ResizeObserver(() => { if (open) resize(); }).observe(stage);
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onCancel);
    stage.addEventListener('lostpointercapture', e => { if (act && act.id === e.pointerId) onUp(e); });
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('pointerleave', () => { if (!act) clearLive(); });
    stage.addEventListener('contextmenu', e => e.preventDefault());
    ['gesturestart', 'gesturechange', 'touchstart'].forEach(ev => stage.addEventListener(ev, e => { if (e.target === base) e.preventDefault(); }, { passive: false }));
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', e => { if (e.code === 'Space') spaceDown = false; });
    document.addEventListener('visibilitychange', () => { if (document.hidden && open) flush(true); });
    window.addEventListener('pagehide', () => { if (open) flush(true); });

    document.querySelectorAll('.tool[data-tool]').forEach(b => b.addEventListener('click', () => {
      if (tool === b.dataset.tool && ['pen', 'hl', 'eraser', 'text', 'tape'].includes(tool)) toolOptions(b); else setTool(b.dataset.tool);
    }));
    $('.tool[data-action="sticker"]').onclick = e => stickerPicker(e.currentTarget);
    $('#ed-rec').onclick = toggleRecord;
    $('#ed-bookmark').onclick = toggleBookmark;
    $('#rec-list').onclick = e => recordingsMenu(e.currentTarget);
    $('#pl-play').onclick = () => { if (!player) return; player.audio.paused ? player.audio.play() : player.audio.pause(); };
    $('#pl-close').onclick = closePlayer;
    $('#pl-seek').oninput = e => { if (player) player.audio.currentTime = e.target.value / 1000 * player.dur; };
    $('#pl-speed').onclick = e => { if (!player) return; const r = { 1: 1.5, 1.5: 2, 2: 0.75, 0.75: 1 }[player.audio.playbackRate] || 1; player.audio.playbackRate = r; e.currentTarget.textContent = r + '×'; };
    initUI();
    initScrub();
    // focusing a text box near the bottom makes browsers scroll the (overflow-hidden) editor frame,
    // pushing the header and toolbar off screen; the frame must never scroll
    for (const el of [$('#editor'), stage]) el.addEventListener('scroll', () => { if (el.scrollTop || el.scrollLeft) { el.scrollTop = 0; el.scrollLeft = 0; } });
    $('.tool[data-action="image"]').onclick = () => $('#f-image').click();
    $('#f-image').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) insertImage(f); };
    $('#ed-back').onclick = () => { location.hash = '#/'; };
    $('#ed-undo').onclick = undo; $('#ed-redo').onclick = redo;
    const fingerBtn = $('#ed-finger'); if (fingerBtn) fingerBtn.onclick = toggleFinger;
    const addBtn = $('#ed-addpage'); if (addBtn) addBtn.onclick = e => addPageMenu(e.currentTarget);
    $('#ed-pages').onclick = togglePages;
    $('#pp-close').onclick = togglePages;
    $('#pp-add').onclick = () => { addPage(pages.length); renderPagesPanel(); };
    $('#ed-export').onclick = e => exportMenu(e.currentTarget);
    $('#ed-more').onclick = e => moreMenu(e.currentTarget);
    $('#zoomind').onclick = () => { zoomTo(fitS, W / 2, H / 2); };
    $('#pageind').onclick = e => gotoMenu(e.currentTarget);
    $('#ed-view').onclick = e => viewMenu(e.currentTarget);
    $('#ed-search').onclick = () => ($('#findbar').hidden ? openFind() : closeFind());
    $('#read-pill').onclick = () => setReading(false);
    $('#find-close').onclick = closeFind;
    $('#find-next').onclick = () => showHit(find.i + 1);
    $('#find-prev').onclick = () => showHit(find.i - 1);
    let findT = null;
    $('#find-q').addEventListener('input', e => { clearTimeout(findT); findT = setTimeout(() => runFind(e.target.value), 180); });
    $('#find-q').addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') { if (find.q !== e.target.value.trim().toLowerCase()) runFind(e.target.value); else showHit(find.i + (e.shiftKey ? -1 : 1)); }
      if (e.key === 'Escape') closeFind();
    });
    const title = $('#ed-title');
    title.addEventListener('change', () => { nb.title = title.value.trim() || 'Untitled'; title.value = nb.title; metaDirty = true; scheduleSave(); });
    title.addEventListener('keydown', e => { if (e.key === 'Enter') title.blur(); });
    const ta = $('#textedit');
    ta.addEventListener('input', autosizeText);
    ta.addEventListener('blur', () => commitText());
    ta.addEventListener('keydown', e => { if (e.key === 'Escape') ta.blur(); e.stopPropagation(); });
  }

  /* ================= open / close ================= */
  async function openNb(id) {
    if (!stage) init();
    if (open && nb && nb.id === id) return true;
    if (open) await close();
    const n = await DB.get('notebooks', id);
    if (!n) { toast('Notebook not found'); return false; }
    const all = await DB.pagesOf(id), byId = new Map(all.map(p => [p.id, p]));
    nb = n; pages = nb.pageIds.map(pid => byId.get(pid)).filter(Boolean);
    if (!pages.length) { const p = newPage(nb.id, nb.template, nb.paper, nb.size); pages = [p]; nb.pageIds = [p.id]; dirty.add(p); metaDirty = true; }
    nb.pageIds = pages.map(p => p.id);
    undoStack = []; redoStack = []; sel = null; act = null; gest = null; touches.clear();
    open = true;
    $('#ed-title').value = nb.title;
    $('#editor').style.setProperty('--cc', nb.cover);
    recordings = (await DB.audioOf(nb.id)).sort((a, b) => a.created - b.created); updateRecList();
    $('#save-state').textContent = '';
    const paperInk = (PAPERS[pages[0].paper] || PAPERS.white).ink;
    // On dark paper, swap a black default pen to white so ink is visible.
    const darkPaper = pages[0].paper === 'dark' || pages[0].paper === 'green';
    const [from, to] = darkPaper ? ['#1c1b19', '#f2f2f0'] : ['#f2f2f0', '#1c1b19'];
    void paperInk;
    if (prefs.pen.c === from) prefs.pen.c = to;
    if (prefs.text.c === from) prefs.text.c = to;
    prefs.penColors = prefs.penColors.map(c => c === from ? to : c);
    relayout();
    $('#editor').hidden = false;
    resize(true);
    // restore last scroll position
    const pos = (() => { try { return JSON.parse(localStorage.getItem('inkwell.pos.' + nb.id)); } catch { return null; } })();
    if (pos && pos.s) { cam.x = pos.x; cam.y = pos.y; cam.s = clamp(pos.s, fitS * 0.4, fitS * 8); clampCam(); }
    if (!nb.pdf && pages[0].bg) { nb.pdf = true; metaDirty = true; }
    const vw = (() => { try { return JSON.parse(localStorage.getItem('inkwell.view.' + nb.id)) || {}; } catch { return {}; } })();
    setReading(!!vw.reading, true); paged = !!vw.paged; applyNight();
    applyUI(); applySimple(); editorWantsFull = !!ui.full; syncImmersive();
    closeFind();
    const cp = currentPageIndex();
    if (cp > 0) setTimeout(() => toast(`Resumed on page ${cp + 1} of ${pages.length}`), 300);
    setTool(tool === 'lasso' || tool === 'text' ? 'pen' : tool);
    refreshFinger(); updateUndo(); requestRender();
    return true;
  }
  async function close() {
    if (!open) return;
    commitText();
    if (rec) await stopRecord();
    closePlayer();
    editorWantsFull = false; syncImmersive();
    $('#editor').classList.remove('fs');
    try { localStorage.setItem('inkwell.pos.' + nb.id, JSON.stringify(cam)); localStorage.setItem('inkwell.view.' + nb.id, JSON.stringify({ reading, paged })); } catch {}
    closeFind();
    await flush(true);
    open = false; nb = null; pages = []; bgBitmaps.forEach(b => b && b.close && b.close()); bgBitmaps.clear();
    $('#pages-panel').hidden = true; $('#selmenu').hidden = true;
  }

  /* ================= persistence ================= */
  function markDirty(page) { dirty.add(page); scheduleSave(); }
  function scheduleSave() {
    $('#save-state').textContent = 'Saving…'; $('#save-state').classList.add('busy');
    clearTimeout(saveTimer); saveTimer = setTimeout(() => flush(false), 600);
  }
  async function flush(withThumb) {
    clearTimeout(saveTimer);
    if (!nb) return;
    const n = nb, list = [...dirty]; dirty.clear();
    try {
      if (list.length) await DB.putMany('pages', list.map(p => ({ ...p })));
      if (list.length || metaDirty || withThumb) {
        n.updated = list.length ? Date.now() : n.updated;
        n.pageIds = pages.map(p => p.id);
        n.text = pages.flatMap(p => p.items.filter(i => i.t === 'x').map(i => i.text).concat((p.tx || []).map(t => t[0]))).join(' ').slice(0, 80000);
        if (withThumb && (list.length || !n.thumb || metaDirty)) n.thumb = await thumbnail(pages[0], 360);
        metaDirty = false;
        await DB.put('notebooks', n);
      }
      if (nb === n) { $('#save-state').textContent = 'Saved'; $('#save-state').classList.remove('busy', 'err'); }
      if (list.length) persistStorage();
    } catch (e) {
      list.forEach(p => dirty.add(p));
      $('#save-state').textContent = 'Not saved!'; $('#save-state').classList.add('err');
      toast('Saving failed — storage may be full. Export a backup.', 5000);
    }
  }

  /* ================= layout & camera ================= */
  function relayout() {
    layout = []; let y = 0;
    for (const p of pages) { layout.push({ y, h: p.h }); y += p.h + GAP; }
    totalH = Math.max(0, y - GAP);
  }
  function resize(first) {
    // layout size (ignores CSS transforms/animations) so canvas pixels map 1:1 to the screen
    const oldW = W;
    W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 3);
    for (const c of [base, live]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const newFit = W / PAGE_W; // page fills the full width
    if (first || !oldW) { fitS = newFit; cam.s = fitS; cam.x = 0; cam.y = -TOP_PAD / cam.s; }
    else { const ratio = cam.s / fitS; fitS = newFit; cam.s = fitS * ratio; }
    clampCam(); requestRender();
    if (open) placeFloating();
  }
  function clampCam() {
    const vw = W / cam.s, vh = H / cam.s, side = SIDE_PAD / cam.s;
    if (PAGE_W + side * 2 <= vw) cam.x = (PAGE_W - vw) / 2;
    else cam.x = clamp(cam.x, -side, PAGE_W + side - vw);
    let top = -TOP_PAD / cam.s, bottom = totalH + BOTTOM_PAD / cam.s - vh;
    const f = layout[0], l = layout[layout.length - 1];
    if (f && f.h < vh) top = Math.min(top, -(vh - f.h) / 2);
    if (l && l.h < vh) bottom = Math.max(bottom, l.y - (vh - l.h) / 2);
    cam.y = bottom < top ? top : clamp(cam.y, top, bottom);
  }
  function zoomTo(s, sx, sy) {
    const wx = cam.x + sx / cam.s, wy = cam.y + sy / cam.s;
    cam.s = clamp(s, fitS * 0.4, fitS * 8);
    cam.x = wx - sx / cam.s; cam.y = wy - sy / cam.s;
    clampCam(); requestRender();
  }
  function screenToWorld(cx, cy) {
    const r = stage.getBoundingClientRect();
    return { x: cam.x + (cx - r.left) / cam.s, y: cam.y + (cy - r.top) / cam.s, sx: cx - r.left, sy: cy - r.top };
  }
  function pageAt(wy, nearest) {
    for (let i = 0; i < layout.length; i++) if (wy >= layout[i].y && wy <= layout[i].y + layout[i].h) return i;
    if (!nearest) return -1;
    let best = 0, bd = Infinity;
    layout.forEach((L, i) => { const d = Math.min(Math.abs(wy - L.y), Math.abs(wy - L.y - L.h)); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function currentPageIndex() { return pageAt(cam.y + H / cam.s / 2, true); }
  function scrollToPage(i) {
    if (!layout[i]) return;
    cam.y = layout[i].y - TOP_PAD / cam.s; clampCam(); requestRender();
  }

  /* ================= rendering ================= */
  function requestRender() {
    if (renderQueued) return; renderQueued = true;
    requestAnimationFrame(() => { renderQueued = false; render(); });
  }
  function getBg(page) {
    if (!page.bg) return null;
    const b = bgBitmaps.get(page.id);
    if (b && b !== 'loading') return b;
    if (!b) {
      bgBitmaps.set(page.id, 'loading');
      createImageBitmap(page.bg).then(bm => {
        if (!open) { bm.close(); return; }
        bgBitmaps.set(page.id, bm);
        // keep memory bounded
        if (bgBitmaps.size > 14) {
          const cur = currentPageIndex();
          for (const [id, v] of bgBitmaps) {
            const i = pages.findIndex(p => p.id === id);
            if (Math.abs(i - cur) > 5 && v !== 'loading') { v.close && v.close(); bgBitmaps.delete(id); }
          }
        }
        requestRender();
      }).catch(() => {});
    }
    return null;
  }
  function render() {
    if (!open) return;
    const ctx = bctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, base.width, base.height);
    const k = dpr * cam.s;
    const vx0 = cam.x, vy0 = cam.y, vx1 = cam.x + W / cam.s, vy1 = cam.y + H / cam.s;
    for (let i = 0; i < pages.length; i++) {
      const L = layout[i];
      if (L.y + L.h < vy0 || L.y > vy1) continue;
      const p = pages[i];
      ctx.setTransform(k, 0, 0, k, -cam.x * k, (L.y - cam.y) * k);
      ctx.save();
      ctx.fillStyle = (PAPERS[p.paper] || PAPERS.white).bg; ctx.fillRect(0, 0, PAGE_W, p.h);
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, PAGE_W, p.h); ctx.clip();
      const view = [vx0, vy0 - L.y, vx1, vy1 - L.y];
      const skip = sel && sel.page === p && (sel.dx || sel.dy || sel.k !== 1) ? sel.set : null;
      drawPageContent(ctx, p, getBg(p), view, skip, player ? replayFade : null);
      if (skip) { // selection being moved / resized
        ctx.translate(sel.bb[0] + sel.dx, sel.bb[1] + sel.dy); ctx.scale(sel.k, sel.k); ctx.translate(-sel.bb[0], -sel.bb[1]);
        for (const it of p.items) if (sel.set.has(it)) drawItem(ctx, it, p.paper);
      }
      ctx.restore();
    }
    drawSelection(ctx);
    drawFindHits(ctx, vy0, vy1);
    drawTrails();
    updateHud();
    updateChrome();
    positionText();
  }
  function drawSelection(ctx) {
    const menuEl = $('#selmenu');
    if (!sel) { menuEl.hidden = true; return; }
    const i = pages.indexOf(sel.page); if (i < 0) { sel = null; menuEl.hidden = true; return; }
    const L = layout[i], k = dpr * cam.s;
    const b = selBox();
    ctx.setTransform(k, 0, 0, k, -cam.x * k, (L.y - cam.y) * k);
    ctx.save();
    ctx.lineWidth = 1.5 / cam.s; ctx.setLineDash([6 / cam.s, 5 / cam.s]);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#4F46E5';
    ctx.fillStyle = 'rgba(99,102,241,.06)';
    ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
    ctx.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
    ctx.setLineDash([]);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b[2], b[3], 9 / cam.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    // floating menu
    const sx = ((b[0] + b[2]) / 2 - cam.x) * cam.s, sy = (b[1] + L.y - cam.y) * cam.s - 12;
    menuEl.hidden = !!(act && (act.type === 'move' || act.type === 'resize'));
    menuEl.style.left = clamp(sx, 150, W - 150) + 'px';
    menuEl.style.top = clamp(sy, 54, H - 10) + 'px';
  }
  function selBox() {
    const b = sel.bb;
    return [b[0] + sel.dx, b[1] + sel.dy, b[0] + sel.dx + (b[2] - b[0]) * sel.k, b[1] + sel.dy + (b[3] - b[1]) * sel.k];
  }
  /* ---- page scrubber + add-page affordance ---- */
  let scrubHide = null, lastCamY = null;
  function updateChrome() {
    const sc = $('#scrub'), th = $('#scrub-thumb');
    const vh = H / cam.s, top = -TOP_PAD / cam.s, span = totalH + BOTTOM_PAD / cam.s - vh - top;
    const trackH = sc.clientHeight || 1;
    if (span <= 1) { sc.hidden = true; }
    else {
      sc.hidden = false;
      const thH = Math.max(36, trackH * Math.min(1, vh / (totalH + vh * 0.2)));
      th.style.height = thH + 'px';
      th.style.top = (clamp((cam.y - top) / span, 0, 1) * (trackH - thH)) + 'px';
      $('#scrub-label').textContent = `Page ${currentPageIndex() + 1} of ${pages.length}`;
      if (lastCamY !== null && Math.abs(lastCamY - cam.y) > 0.5) {
        if (ui.full || settings.simple !== false) flashHud();
        sc.classList.add('show'); clearTimeout(scrubHide); scrubHide = setTimeout(() => sc.classList.remove('show'), 900);
      }
    }
    lastCamY = cam.y;
    const b = $('#addpage-end'), L = layout[layout.length - 1];
    if (L) {
      const y = (L.y + L.h - cam.y) * cam.s + 22;
      b.hidden = y > H - 40 || y < 0;
      b.style.top = y + 'px'; b.style.left = ((PAGE_W / 2 - cam.x) * cam.s) + 'px';
    }
  }
  function initScrub() {
    const sc = $('#scrub');
    let drag = null;
    sc.addEventListener('pointerdown', e => {
      e.stopPropagation(); sc.setPointerCapture(e.pointerId); sc.classList.add('drag'); stopInertia();
      drag = true; move(e);
    });
    const move = e => {
      if (!drag) return;
      const r = sc.getBoundingClientRect(), f = clamp((e.clientY - r.top) / r.height, 0, 1);
      const vh = H / cam.s, top = -TOP_PAD / cam.s, span = totalH + BOTTOM_PAD / cam.s - vh - top;
      cam.y = top + f * span; clampCam(); requestRender();
    };
    sc.addEventListener('pointermove', move);
    const end = () => { drag = null; sc.classList.remove('drag'); };
    sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
    $('#addpage-end').onclick = () => addPage(pages.length);
  }
  function updateHud() {
    const ci = currentPageIndex();
    $('#pageind').textContent = `${pages[ci] && pages[ci].bm ? '🔖 ' : ''}${ci + 1} / ${pages.length}`;
    $('#ed-bookmark').classList.toggle('on', !!(pages[ci] && pages[ci].bm));
    $('#zoomind').textContent = Math.round(cam.s / fitS * 100) + '%';
  }

  /* ---- live layer (in-progress stroke, lasso, eraser cursor) ---- */
  function clearLive() { lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, live.width, live.height); }
  function liveTransform(pi) {
    const k = dpr * cam.s, L = layout[pi];
    lctx.setTransform(k, 0, 0, k, -cam.x * k, (L.y - cam.y) * k);
  }
  function drawLiveStroke(a, predicted) {
    clearLive(); liveTransform(a.pi);
    lctx.save(); lctx.beginPath(); lctx.rect(0, 0, PAGE_W, pages[a.pi].h); lctx.clip();
    const pts = predicted && predicted.length ? a.pts.concat(predicted) : a.pts;
    const it = { tool: a.tool, st: a.st, c: a.c, w: a.w, pts };
    drawStroke(lctx, it, pages[a.pi].paper, buildPath(pts, it));
    lctx.restore();
  }

  /* ================= input ================= */
  function isPalm(e) { return e.pointerType === 'touch' && (e.width > 50 || e.height > 50); }
  function onDown(e) {
    if (!open) return;
    if (e.target !== base && e.target !== stage) return; // toolbar, menus, text box
    if (textEd) { commitText(); if (e.pointerType !== 'pen') return; }
    stopInertia();
    const isPen = e.pointerType === 'pen', isTouch = e.pointerType === 'touch';
    if (isPen) {
      if (!penSeen) { penSeen = true; refreshFinger(); }
      penDown = true;
      if (gest) endGesture(true);
      // a finger stroke that a pen interrupted is discarded
      if (act && act.finger) { cancelAction(); }
    }
    if (isTouch) {
      if (penDown || performance.now() - lastPenUp < 350 || isPalm(e)) return; // palm rejection
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (act && act.finger) {
        // second finger arrived quickly: it's a pinch, not a stroke
        if (performance.now() - act.t0 < 300) cancelAction(); else return;
      }
      if (penOnly() || reading || touches.size > 1 || gest) { startGesture(e); return; }
    }
    if (reading || (e.pointerType === 'mouse' && (e.button === 1 || spaceDown))) { startMousePan(e); return; }
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (player && trySeek(e)) return;
    try { stage.setPointerCapture(e.pointerId); } catch {}
    let t = tool;
    if (isPen && ((e.buttons & 32) || e.button === 5)) t = 'eraser';
    else if (isPen && ((e.buttons & 2) || e.button === 2) && settings.sideButton !== 'none') t = settings.sideButton;
    startAction(t, e);
    if (act) act.finger = isTouch;
  }
  function onMove(e) {
    if (!open) return;
    if (gest && touches.has(e.pointerId)) { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); moveGesture(); return; }
    if (act && act.id === e.pointerId) moveAction(e);
    else if (e.pointerType === 'pen' && !act && tool === 'eraser') hoverEraser(e);
  }
  function onUp(e) {
    if (!open) return;
    if (e.pointerType === 'pen') { penDown = false; lastPenUp = performance.now(); }
    if (touches.has(e.pointerId)) {
      touches.delete(e.pointerId);
      if (gest) { if (touches.size === 0) endGesture(false); else anchorGesture(); return; }
    }
    if (act && act.id === e.pointerId) endAction(e);
  }
  function onCancel(e) {
    if (e.pointerType === 'pen') { penDown = false; lastPenUp = performance.now(); }
    if (touches.has(e.pointerId)) { touches.delete(e.pointerId); if (gest && !touches.size) endGesture(true); }
    // keep the ink if the OS cancels a stroke (common when a palm lands)
    if (act && act.id === e.pointerId) { if (act.type === 'draw' && !act.finger) endAction(e); else cancelAction(); }
  }

  /* ---- finger gestures: pan, pinch, multi-finger taps ---- */
  function startGesture(e) {
    try { stage.setPointerCapture(e.pointerId); } catch {}
    stopCamAnim();
    if (!gest) gest = { p0: currentPageIndex(), t0: performance.now(), max: 0, moved: false, vx: 0, vy: 0, lt: performance.now(), tap: { clientX: e.clientX, clientY: e.clientY } };
    gest.max = Math.max(gest.max, touches.size);
    anchorGesture();
  }
  function anchorGesture() {
    const pts = [...touches.values()];
    if (!pts.length) return;
    if (pts.length === 1) gest.a = { x: pts[0].x, y: pts[0].y, cx: cam.x, cy: cam.y, n: 1 };
    else {
      const [p, q] = pts, mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
      const w = screenToWorld(mx, my);
      gest.a = { n: 2, d: Math.hypot(p.x - q.x, p.y - q.y) || 1, s: cam.s, wx: w.x, wy: w.y, mx, my };
    }
  }
  function moveGesture() {
    const pts = [...touches.values()], a = gest.a; if (!a) return;
    gest.max = Math.max(gest.max, touches.size);
    const r = stage.getBoundingClientRect(), now = performance.now();
    if (pts.length === 1 && a.n === 1) {
      const dx = pts[0].x - a.x, dy = pts[0].y - a.y;
      if (Math.hypot(dx, dy) > 8) gest.moved = true;
      const px = cam.x, py = cam.y;
      cam.x = a.cx - dx / cam.s; cam.y = a.cy - dy / cam.s; clampCam();
      const dt = Math.max(1, now - gest.lt);
      gest.vx = 0.7 * gest.vx + 0.3 * ((cam.x - px) * cam.s / dt); gest.vy = 0.7 * gest.vy + 0.3 * ((cam.y - py) * cam.s / dt); gest.lt = now;
    } else if (pts.length >= 2 && a.n === 2) {
      const [p, q] = pts, d = Math.hypot(p.x - q.x, p.y - q.y), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
      if (Math.abs(d - a.d) > 10 || Math.hypot(mx - a.mx, my - a.my) > 10) gest.moved = true;
      let s = clamp(a.s * d / a.d, fitS * 0.4, fitS * 8);
      if (Math.abs(s / fitS - 1) < 0.04) s = fitS; // gentle snap to fit width
      cam.s = s; cam.x = a.wx - (mx - r.left) / s; cam.y = a.wy - (my - r.top) / s; clampCam();
      gest.vx = gest.vy = 0;
    } else anchorGesture();
    commitTextIfAny();
    requestRender();
  }
  function endGesture(cancelled) {
    const g = gest; gest = null; touches.clear();
    if (cancelled || !g) return;
    const quick = performance.now() - g.t0 < 320;
    if (!g.moved && quick && settings.fingerTaps) {
      if (g.max === 2) { undo(); return; }
      if (g.max === 3) { redo(); return; }
    }
    if (!g.moved && g.max === 1) {
      if (player && trySeek(g.tap)) return;
      if (followLinkAt(g.tap)) return;
      if (reading) { readTap(g.tap); return; }
      if (settings.fingerTaps && toggleTapeAt(g.tap)) return;
      if (tool === 'text') { tapText(g.tap); return; }
      if (sel) { sel = null; requestRender(); }
    }
    if (g.moved && paged && g.max === 1) { snapPage(Math.abs(g.vy) > 0.25 ? Math.sign(g.vy) : 0, g.p0); return; }
    if (g.moved && (Math.abs(g.vx) > 0.15 || Math.abs(g.vy) > 0.15)) startInertia(g.vx, g.vy);
  }
  function startInertia(vx, vy) {
    let last = performance.now();
    const step = now => {
      if (!inertia) return;
      const dt = Math.min(40, now - last); last = now;
      cam.x += vx * dt / cam.s; cam.y += vy * dt / cam.s;
      const f = Math.pow(0.94, dt / 16); vx *= f; vy *= f;
      const bx = cam.x, by = cam.y; clampCam();
      if (bx !== cam.x) vx = 0; if (by !== cam.y) vy = 0;
      render();
      if (Math.abs(vx) + Math.abs(vy) > 0.02) inertia = requestAnimationFrame(step); else inertia = null;
    };
    inertia = requestAnimationFrame(step);
  }
  function stopInertia() { if (inertia) { cancelAnimationFrame(inertia); inertia = null; } }
  function startMousePan(e) {
    try { stage.setPointerCapture(e.pointerId); } catch {}
    stopCamAnim();
    act = { type: 'pan', id: e.pointerId, x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, t0: performance.now(), p0: currentPageIndex() };
    stage.style.cursor = 'grabbing';
  }
  function onWheel(e) {
    if (!open) return; e.preventDefault(); stopInertia(); commitTextIfAny();
    const r = stage.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomTo(cam.s * Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
    else {
      const m = e.deltaMode === 1 ? 32 : 1;
      cam.x += (e.shiftKey ? e.deltaY : e.deltaX) * m / cam.s; cam.y += (e.shiftKey ? 0 : e.deltaY) * m / cam.s;
      clampCam(); requestRender();
      if (paged) { clearTimeout(wheelSnap); wheelSnap = setTimeout(() => snapPage(0), 180); }
    }
  }

  /* ---- tool actions ---- */
  function pagePoint(e, pi) {
    const w = screenToWorld(e.clientX, e.clientY);
    return { x: w.x, y: w.y - layout[pi].y, sx: w.sx, sy: w.sy };
  }
  function startAction(t, e) {
    const w = screenToWorld(e.clientX, e.clientY);
    const now = performance.now();
    if (t === 'pen' || t === 'hl') {
      const pi = pageAt(w.y); if (pi < 0) { act = { type: 'none', id: e.pointerId, t0: now }; return; }
      if (sel) { sel = null; requestRender(); }
      const P = prefs[t];
      act = { type: 'draw', id: e.pointerId, t0: now, pi, tool: t, st: t === 'pen' ? P.st : 'b', c: P.c, w: P.w, pts: [], pen: e.pointerType === 'pen', press: t !== 'pen' || prefs.pen.press !== false, snapped: null, lastStill: { x: w.x, y: w.y } };
      addPoints(e); drawLiveStroke(act);
      armSnap();
    } else if (t === 'eraser') {
      const pi = pageAt(w.y, true);
      act = { type: 'erase', id: e.pointerId, t0: now, pi, before: pages[pi].items, last: null };
      eraseMove(e);
    } else if (t === 'lasso') {
      const pi = pageAt(w.y, true);
      if (sel && pages.indexOf(sel.page) === pi) {
        const p = pagePoint(e, pi), b = selBox(), hr = 22 / cam.s;
        if (Math.hypot(p.x - b[2], p.y - b[3]) < hr) { act = { type: 'resize', id: e.pointerId, t0: now, pi, ox: p.x, oy: p.y }; return; }
        if (p.x >= b[0] && p.x <= b[2] && p.y >= b[1] && p.y <= b[3]) { act = { type: 'move', id: e.pointerId, t0: now, pi, ox: p.x - sel.dx, oy: p.y - sel.dy }; requestRender(); return; }
      }
      sel = null; requestRender();
      const p = pagePoint(e, pi);
      act = { type: 'lasso', id: e.pointerId, t0: now, pi, poly: [p.x, p.y] };
    } else if (t === 'tape') {
      const pi = pageAt(w.y, true), p = pagePoint(e, pi);
      act = { type: 'tape', id: e.pointerId, t0: now, pi, x0: p.x, y0: p.y, x: p.x, y: p.y, cx: e.clientX, cy: e.clientY };
    } else if (t === 'laser') {
      const pi = pageAt(w.y, true), p = pagePoint(e, pi);
      const tr = { pi, pts: [{ x: p.x, y: p.y, t: now }] }; trails.push(tr);
      act = { type: 'laser', id: e.pointerId, t0: now, pi, tr }; runLaser();
    } else if (t === 'text') {
      const pi = pageAt(w.y);
      act = { type: 'text', id: e.pointerId, t0: now, pi, x: e.clientX, y: e.clientY };
    } else act = { type: 'none', id: e.pointerId, t0: now };
  }
  function addPoints(e, a = act) {
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    const evs = list.length ? list : [e];
    const st = clamp(settings.stab || 0, 0, 0.6);
    for (const ev of evs) {
      const p = pagePoint(ev, a.pi);
      let pr = a.pen && a.press ? ev.pressure : 0.5;
      if (a.pen && !pr) pr = a.pts.length ? a.pts[a.pts.length - 1] : 0.35;
      const n = a.pts.length;
      let x = p.x, y = p.y;
      if (n) {
        const lx = a.pts[n - 3], ly = a.pts[n - 2];
        x = lx + (x - lx) * (1 - st); y = ly + (y - ly) * (1 - st);
        if (Math.hypot(x - lx, y - ly) < 0.5 / cam.s) { a.pts[n - 1] = Math.max(a.pts[n - 1], pr); continue; }
        pr = a.pts[n - 1] * 0.4 + pr * 0.6;
      }
      a.pts.push(x, y, pr);
    }
  }
  function armSnap() {
    clearTimeout(snapTimer);
    if (!settings.holdToShape || !act || act.type !== 'draw' || act.snapped) return;
    const a = act;
    snapTimer = setTimeout(() => {
      if (act !== a || a.snapped) return;
      const shape = recognizeShape(a.pts, 110 / cam.s);
      if (!shape) return;
      a.raw = a.pts; a.pts = shape.pts; a.snapped = shape.kind;
      if (shape.kind === 'line') a.lineStart = [shape.pts[0], shape.pts[1]];
      drawLiveStroke(a);
      navigator.vibrate?.(8);
    }, 650);
  }
  function moveAction(e) {
    const a = act;
    if (a.type === 'pan') { cam.x = a.cx - (e.clientX - a.x) / cam.s; cam.y = a.cy - (e.clientY - a.y) / cam.s; clampCam(); requestRender(); return; }
    if (a.type === 'draw') {
      if (a.snapped) {
        if (a.snapped === 'line') { const p = pagePoint(e, a.pi); a.pts = densify([a.lineStart, [p.x, p.y]], 6); drawLiveStroke(a); }
        return;
      }
      addPoints(e);
      const n = a.pts.length, lx = a.pts[n - 3], ly = a.pts[n - 2];
      if (Math.hypot(lx - a.lastStill.x, ly - a.lastStill.y) > 3 / cam.s) { a.lastStill = { x: lx, y: ly }; armSnap(); }
      // predicted points reduce perceived latency
      let pred = null;
      if (e.getPredictedEvents) {
        const pe = e.getPredictedEvents();
        if (pe.length) {
          // one short predicted segment only, so ink never overshoots the pen tip
          const p = pagePoint(pe[0], a.pi), lx = a.pts[n - 3], ly = a.pts[n - 2], d = Math.hypot(p.x - lx, p.y - ly), max = 6 / cam.s;
          const k = d > max ? max / d : 1;
          pred = [lx + (p.x - lx) * k, ly + (p.y - ly) * k, a.pts[n - 1]];
        }
      }
      drawLiveStroke(a, pred);
    } else if (a.type === 'erase') eraseMove(e);
    else if (a.type === 'lasso') {
      const p = pagePoint(e, a.pi); a.poly.push(p.x, p.y);
      clearLive(); liveTransform(a.pi);
      lctx.save();
      lctx.lineWidth = 1.6 / cam.s; lctx.setLineDash([7 / cam.s, 6 / cam.s]); lctx.strokeStyle = '#6366f1'; lctx.fillStyle = 'rgba(99,102,241,.08)';
      lctx.beginPath(); lctx.moveTo(a.poly[0], a.poly[1]);
      for (let i = 2; i < a.poly.length; i += 2) lctx.lineTo(a.poly[i], a.poly[i + 1]);
      lctx.closePath(); lctx.fill(); lctx.stroke(); lctx.restore();
    } else if (a.type === 'move') {
      const p = pagePoint(e, a.pi); sel.dx = p.x - a.ox; sel.dy = p.y - a.oy; requestRender();
    } else if (a.type === 'tape') {
      const p = pagePoint(e, a.pi); a.x = p.x; a.y = p.y;
      clearLive(); liveTransform(a.pi);
      const r = tapeRect(a);
      drawTape(lctx, { x: r[0], y: r[1], w: r[2], h: r[3], c: prefs.tape.c, hid: true });
    } else if (a.type === 'laser') {
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      for (const ev of (list.length ? list : [e])) { const p = pagePoint(ev, a.pi); a.tr.pts.push({ x: p.x, y: p.y, t: performance.now() }); }
      runLaser();
    } else if (a.type === 'resize') {
      const p = pagePoint(e, a.pi), b = sel.bb, w0 = Math.max(10, b[2] - b[0]), h0 = Math.max(10, b[3] - b[1]);
      const nx = p.x - (b[0] + sel.dx), ny = p.y - (b[1] + sel.dy);
      sel.k = clamp(Math.max(nx / w0, ny / h0), 0.1, 10); requestRender();
    }
  }
  function endAction(e) {
    const a = act; act = null; clearTimeout(snapTimer);
    if (a.type === 'pan') {
      stage.style.cursor = '';
      const moved = e ? Math.hypot(e.clientX - a.x, e.clientY - a.y) : 99;
      if (moved < 8 && performance.now() - a.t0 < 400) { readTap(e); return; }
      if (paged) snapPage(e ? Math.sign(a.y - e.clientY) * (Math.abs(a.y - e.clientY) > H * 0.12 ? 1 : 0) : 0, a.p0);
      return;
    }
    if (a.type === 'draw') {
      if (!a.snapped && e && e.type === 'pointerup') addPoints(e, a);
      let pts = a.pts;
      if (a.tool === 'hl' && prefs.hl.straight && !a.snapped && pts.length >= 6) pts = straighten(pts);
      if (pts.length >= 3) {
        const page = pages[a.pi];
        const it = makeStroke(a.tool, a.st, a.c, a.w, pts);
        if (rec) { it.rec = rec.id; it.rt = Math.round(performance.now() - rec.t0); }
        commit(page, page.items.concat([it]));
        markActiveDay();
      }
      render(); clearLive(); return;
    }
    if (a.type === 'erase') {
      clearLive();
      const page = pages[a.pi];
      if (page.items !== a.before) pushHistory(page, a.before, page.items);
      if (tool === 'eraser' && e && e.pointerType === 'pen') hoverEraser(e);
      return;
    }
    if (a.type === 'lasso') { clearLive(); finishLasso(a); return; }
    if (a.type === 'move' || a.type === 'resize') { applySelTransform(); return; }
    if (a.type === 'text') {
      if (e && Math.hypot(e.clientX - a.x, e.clientY - a.y) < 12 && a.pi >= 0) tapText(e);
    }
    if (a.type === 'tape') {
      clearLive();
      const page = pages[a.pi], r = tapeRect(a);
      if (e && Math.hypot(e.clientX - a.cx, e.clientY - a.cy) < 10) { if (!toggleTapeAt(e)) toast('Drag across text to cover it with tape'); return; }
      commit(page, page.items.concat([{ t: 'tape', x: r[0], y: r[1], w: r[2], h: Math.max(r[3], 22), c: prefs.tape.c, hid: true }]));
      render();
    }
  }
  function tapeRect(a) { return [Math.min(a.x0, a.x), Math.min(a.y0, a.y), Math.abs(a.x - a.x0), Math.abs(a.y - a.y0)]; }
  /* ---- study tape ---- */
  function toggleTapeAt(ev) {
    const w = screenToWorld(ev.clientX, ev.clientY), pi = pageAt(w.y); if (pi < 0) return false;
    const page = pages[pi], x = w.x, y = w.y - layout[pi].y;
    const tp = [...page.items].reverse().find(it => it.t === 'tape' && x >= it.x && x <= it.x + it.w && y >= it.y && y <= it.y + it.h);
    if (!tp) return false;
    page.items = page.items.map(it => it === tp ? { ...it, hid: !it.hid } : it);
    markDirty(page); render(); navigator.vibrate?.(6);
    return true;
  }
  function setAllTape(hid) {
    let n = 0;
    for (const p of pages) if (p.items.some(i => i.t === 'tape' && i.hid !== hid)) { p.items = p.items.map(i => i.t === 'tape' ? (n++, { ...i, hid }) : i); markDirty(p); }
    render(); toast(n ? (hid ? 'All tape covered — quiz yourself! 🧠' : 'All tape revealed 👀') : 'No study tape in this notebook yet');
  }
  /* ---- laser pointer ---- */
  function runLaser() {
    if (laserRaf) return;
    const step = () => {
      laserRaf = null;
      const now = performance.now();
      for (const tr of trails) tr.pts = tr.pts.filter(p => now - p.t < 650 || (act && act.tr === tr && p === tr.pts[tr.pts.length - 1]));
      for (let i = trails.length - 1; i >= 0; i--) if (!trails[i].pts.length) trails.splice(i, 1);
      render();
      if (trails.length) laserRaf = requestAnimationFrame(step);
    };
    laserRaf = requestAnimationFrame(step);
  }
  function drawTrails() {
    if (!trails.length) return;
    const now = performance.now(), k = dpr * cam.s, ctx = bctx;
    for (const tr of trails) {
      const L = layout[tr.pi]; if (!L) continue;
      ctx.setTransform(k, 0, 0, k, -cam.x * k, (L.y - cam.y) * k);
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = 1; i < tr.pts.length; i++) {
        const a = tr.pts[i - 1], b = tr.pts[i], life = 1 - (now - b.t) / 650;
        ctx.globalAlpha = Math.max(0, life);
        ctx.shadowColor = '#ff2d55'; ctx.shadowBlur = 14 * dpr;
        ctx.strokeStyle = '#ff3b5c'; ctx.lineWidth = 7 / cam.s * (0.5 + life * 0.5);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const last = tr.pts[tr.pts.length - 1];
      if (last) { ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.shadowBlur = 18 * dpr; ctx.beginPath(); ctx.arc(last.x, last.y, 4 / cam.s, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  }
  /* ---- stickers ---- */
  /* ---- sticker collection (Samsung Notes-style): recent, my stickers, labels, washi tape, emoji ---- */
  function labelSticker(text, color) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), fs = 44;
    x.font = `800 ${fs}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const w = Math.ceil(x.measureText(text).width) + 64, hh = 84; c.width = w; c.height = hh;
    x.fillStyle = color; x.beginPath(); x.roundRect ? x.roundRect(4, 4, w - 8, hh - 8, 18) : x.rect(4, 4, w - 8, hh - 8); x.fill();
    x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(4, 4, w - 8, (hh - 8) / 2);
    x.fillStyle = '#fff'; x.font = `800 ${fs}px "Plus Jakarta Sans", system-ui, sans-serif`; x.textBaseline = 'middle'; x.fillText(text, 32, hh / 2 + 2);
    return { src: c.toDataURL('image/png'), w: w, h: hh };
  }
  function washiSticker(a, b) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), w = 520, hh = 90; c.width = w; c.height = hh;
    x.globalAlpha = 0.85; x.fillStyle = a; x.beginPath();
    x.moveTo(0, 6); for (let i = 0; i <= 10; i++) x.lineTo(i % 2 ? 6 : 0, 6 + i * 7.8); // torn left edge
    x.lineTo(w, hh - 6); for (let i = 10; i >= 0; i--) x.lineTo(w - (i % 2 ? 6 : 0), 6 + i * 7.8);
    x.closePath(); x.fill();
    x.globalAlpha = 0.5; x.strokeStyle = b; x.lineWidth = 12;
    for (let i = -hh; i < w; i += 34) { x.beginPath(); x.moveTo(i, hh); x.lineTo(i + hh, 0); x.stroke(); }
    return { src: c.toDataURL('image/png'), w, h: hh };
  }
  async function myStickers() { try { return (await DB.all('stickers')).sort((a, b) => b.created - a.created); } catch { return []; } }
  function pushRecent(r) {
    prefs.recentStickers = [r].concat((prefs.recentStickers || []).filter(x => JSON.stringify(x) !== JSON.stringify(r))).slice(0, 24);
    savePrefs();
  }
  async function stickerPicker(anchor) {
    let tab = (prefs.recentStickers || []).length ? 'recent' : 'emoji', cat = 'Study', editing = false;
    const body = h('div', { class: 'stk-body' });
    const tabs = h('div', { class: 'stk-tabs' });
    const mine = await myStickers();
    const byId = new Map(mine.map(s => [s.id, s]));
    const tile = (content, onPick, extra) => { const b = h('button', { class: 'stk', onclick: onPick }, content); if (extra) b.append(extra); return b; };
    const img = src => h('img', { src, alt: '', draggable: 'false' });
    const draw = async () => {
      tabs.innerHTML = '';
      [['recent', 'Recent'], ['mine', 'My stickers'], ['labels', 'Labels'], ['washi', 'Washi tape'], ['emoji', 'Emoji']].forEach(([k, l]) =>
        tabs.append(h('button', { class: tab === k ? 'on' : '', onclick: () => { tab = k; editing = false; draw(); } }, l)));
      body.innerHTML = '';
      if (tab === 'emoji') {
        const cats = h('div', { class: 'stk-cats' });
        Object.keys(STICKERS).forEach(c => cats.append(h('button', { class: c === cat ? 'on' : '', onclick: () => { cat = c; draw(); } }, STICKERS[c][0] + ' ' + c)));
        const g = h('div', { class: 'stk-grid emoji' });
        STICKERS[cat].forEach(em => g.append(tile(em, () => { P.close(); pushRecent({ k: 'e', v: em }); insertSticker(em); })));
        body.append(cats, g);
      } else if (tab === 'labels') {
        const g = h('div', { class: 'stk-grid wide' });
        LABELS.forEach(([t, c], i) => g.append(tile(h('span', { class: 'lbl-prev', style: { background: c } }, t), () => { P.close(); pushRecent({ k: 'l', i }); insertImageSticker(labelSticker(t, c), 220); })));
        body.append(g);
      } else if (tab === 'washi') {
        const g = h('div', { class: 'stk-grid wide' });
        WASHI.forEach(([a, b], i) => { const s = washiSticker(a, b); g.append(tile(img(s.src), () => { P.close(); pushRecent({ k: 'w', i }); insertImageSticker(washiSticker(a, b), 320); })); });
        body.append(g);
      } else if (tab === 'mine') {
        const g = h('div', { class: 'stk-grid' });
        g.append(tile(h('span', { class: 'stk-add', html: svg('plus') + '<small>From gallery</small>' }), () => { P.close(); pickStickerImage(); }));
        mine.forEach(s => g.append(tile(img(s.src), () => {
          if (editing) return;
          P.close(); pushRecent({ k: 'm', id: s.id }); insertImageSticker(s, Math.min(260, s.w));
        }, editing ? h('span', { class: 'stk-del', title: 'Delete', html: svg('x'), onclick: async ev => { ev.stopPropagation(); await DB.del('stickers', s.id); mine.splice(mine.indexOf(s), 1); byId.delete(s.id); draw(); } }) : null)));
        body.append(g, h('div', { class: 'stk-foot' },
          h('span', {}, mine.length ? 'Tip: lasso anything you drew → “Save as sticker”.' : 'Make your own: lasso a drawing → “Save as sticker”, or add a photo.'),
          mine.length ? h('button', { class: 'btn small', onclick: () => { editing = !editing; draw(); } }, editing ? 'Done' : 'Edit') : null));
      } else { // recent
        const g = h('div', { class: 'stk-grid' });
        const rec = (prefs.recentStickers || []).filter(r => r.k !== 'm' || byId.has(r.id));
        if (!rec.length) body.append(h('div', { class: 'pp-empty' }, 'Stickers you use will appear here.'));
        rec.forEach(r => {
          if (r.k === 'e') g.append(tile(h('span', { class: 'emo-big' }, r.v), () => { P.close(); pushRecent(r); insertSticker(r.v); }));
          else if (r.k === 'l' && LABELS[r.i]) g.append(tile(h('span', { class: 'lbl-prev small', style: { background: LABELS[r.i][1] } }, LABELS[r.i][0]), () => { P.close(); pushRecent(r); insertImageSticker(labelSticker(...LABELS[r.i]), 220); }));
          else if (r.k === 'w' && WASHI[r.i]) g.append(tile(img(washiSticker(...WASHI[r.i]).src), () => { P.close(); pushRecent(r); insertImageSticker(washiSticker(...WASHI[r.i]), 320); }));
          else if (r.k === 'm') { const s = byId.get(r.id); g.append(tile(img(s.src), () => { P.close(); pushRecent(r); insertImageSticker(s, Math.min(260, s.w)); })); }
        });
        body.append(g);
      }
      P.place();
    };
    const P = popover(anchor, h('div', {}, tabs, body), { pad: true });
    P.pop.classList.add('stk-pop');
    draw();
  }
  function insertSticker(em) {
    const pi = currentPageIndex(), page = pages[pi], L = layout[pi], w = 90;
    const it = { t: 'k', e: em, w, x: clamp(cam.x + W / cam.s / 2 - w / 2 + (Math.random() - .5) * 60, 0, PAGE_W - w), y: clamp(cam.y + H / cam.s / 2 - L.y - w / 2 + (Math.random() - .5) * 60, 0, page.h - w) };
    commit(page, page.items.concat([it]));
    setTool('lasso'); makeSelection(page, new Set([it]));
  }
  function insertImageSticker(s, width) {
    const pi = currentPageIndex(), page = pages[pi], L = layout[pi];
    const w = Math.min(width, PAGE_W * 0.8), hh = w * s.h / s.w;
    const it = { t: 'i', stk: 1, src: s.src, w, h: hh,
      x: clamp(cam.x + W / cam.s / 2 - w / 2 + (Math.random() - .5) * 40, 0, PAGE_W - w), y: clamp(cam.y + H / cam.s / 2 - L.y - hh / 2 + (Math.random() - .5) * 40, 0, page.h - hh) };
    commit(page, page.items.concat([it]));
    setTool('lasso'); makeSelection(page, new Set([it]));
  }
  function pickStickerImage() {
    const inp = h('input', { type: 'file', accept: 'image/*' });
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      try {
        const bmp = await createImageBitmap(f), sc = Math.min(1, 640 / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas'); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
        const s = { id: uid(), src: c.toDataURL('image/png'), w: c.width, h: c.height, created: Date.now() };
        await DB.put('stickers', s); pushRecent({ k: 'm', id: s.id });
        insertImageSticker(s, Math.min(260, s.w)); toast('Added to My stickers ⭐');
      } catch { toast('Couldn’t use that image'); }
    };
    inp.click();
  }
  async function saveSelectionAsSticker() {
    if (!sel) return;
    const items = sel.page.items.filter(i => sel.set.has(i)), b = sel.bb;
    const bw = b[2] - b[0], bh = b[3] - b[1], k = Math.min(3, 700 / Math.max(bw, bh));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(bw * k)); c.height = Math.max(1, Math.round(bh * k));
    const x = c.getContext('2d'); x.scale(k, k); x.translate(-b[0], -b[1]);
    for (let pass = 0; pass < 2; pass++) for (const it of items) if ((it.tool === 'hl') === (pass === 0)) drawItem(x, it, 'white');
    const s = { id: uid(), src: c.toDataURL('image/png'), w: c.width, h: c.height, created: Date.now() };
    await DB.put('stickers', s); pushRecent({ k: 'm', id: s.id });
    toast('⭐ Saved to My stickers');
  }
  /* ---- bookmarks ---- */
  function toggleBookmark() {
    const p = pages[currentPageIndex()]; p.bm = !p.bm; if (!p.bm) delete p.bmTitle;
    markDirty(p); updateHud(); renderPagesPanel();
    toast(p.bm ? `🔖 Page ${currentPageIndex() + 1} bookmarked` : 'Bookmark removed');
  }
  /* ---- zen mode ---- */
  function setZen(on) { setFull(on); }

  /* ---- full screen + collapsible toolbars (full toolbar → mini toolbar → bubble) ---- */
  const ui = Object.assign({ full: false, min: false, bubble: false, pos: null, bpos: null, vert: false },
    (() => { try { return JSON.parse(localStorage.getItem('inkwell.ui')) || {}; } catch { return {}; } })());
  const saveUI = () => { try { localStorage.setItem('inkwell.ui', JSON.stringify(ui)); } catch {} };
  const MINI_TOOLS = ['pen', 'hl', 'eraser', 'lasso', 'text'];
  function initUI() {
    const dock = $('#dock');
    const minBtn = h('button', { class: 'tool dock-min', title: 'Minimise toolbar (M)', html: '<svg class="i" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>' });
    minBtn.onclick = () => setMin(true);
    dock.append(h('span', { class: 'dsep' }), minBtn);
    // simple mode: one "+" holds stickers, images, study tape and the laser pointer
    const ins = h('button', { class: 'tool insert-btn', title: 'Insert: sticker, image, tape, laser', html: '<svg viewBox="0 0 24 24" class="i"><path d="M12 5v14M5 12h14"/></svg>' });
    ins.onclick = () => menu(ins, [
      { icon: 'smile', label: 'Sticker', on: () => stickerPicker(ins) },
      { icon: 'image', label: 'Image', on: () => $('#f-image').click() },
      { icon: 'tape', label: 'Study tape', on: () => setTool('tape') },
      { icon: 'laser', label: 'Laser pointer', on: () => setTool('laser') },
    ]);
    $('.tool[data-tool="text"]').after(ins);
    $('#ed-full').onclick = () => setFull(!ui.full);
    bindTap($('#mb-undo'), undo); bindTap($('#mb-redo'), redo);
    bindTap($('#mb-expand'), () => setMin(false));
    bindTap($('#mb-full'), () => setFull(!ui.full));
    bindTap($('#mb-hide'), () => setBubble(true));
    draggable($('#minibar'), '.mb-grip', null, (x, y) => { ui.pos = { x, y }; ui.vert = x < 70 || x + $('#minibar').offsetWidth > W - 70; applyUI(); saveUI(); });
    draggable($('#mbubble'), null, () => setBubble(false), (x, y) => { ui.bpos = { x, y }; saveUI(); });
  }
  /* Floating controls activate on finger lift. Browsers can swallow the first
     "click" after a drag gesture, which made the mini toolbar feel unresponsive. */
  let lastFloatTap = 0; // shared: a re-rendered button must not fire again from the late click
  function bindTap(el, fn) {
    let d = null;
    el.addEventListener('pointerdown', e => { d = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
    el.addEventListener('pointerup', e => {
      if (!d || d.id !== e.pointerId) return;
      const ok = Math.hypot(e.clientX - d.x, e.clientY - d.y) < 12; d = null;
      if (ok && !el.disabled) { lastFloatTap = performance.now(); fn(e); }
    });
    el.addEventListener('pointercancel', () => { d = null; });
    el.addEventListener('click', e => { if (performance.now() - lastFloatTap < 700) return; if (!el.disabled) fn(e); });
  }
  function draggable(el, handle, onTap, onDrop) {
    let st = null;
    el.addEventListener('pointerdown', e => {
      if (handle && !e.target.closest(handle)) return;
      e.stopPropagation();
      try { el.setPointerCapture(e.pointerId); } catch {}
      st = { x: e.clientX, y: e.clientY, l: el.offsetLeft, t: el.offsetTop, moved: false };
    });
    el.addEventListener('pointermove', e => {
      if (!st) return;
      const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (Math.hypot(dx, dy) > 6) st.moved = true;
      if (!st.moved) return;
      el.style.left = clamp(st.l + dx, 4, W - el.offsetWidth - 4) + 'px';
      el.style.top = clamp(st.t + dy, 4, H - el.offsetHeight - 4) + 'px';
    });
    const end = () => {
      if (!st) return;
      const s0 = st; st = null;
      if (!s0.moved) { onTap && onTap(); return; }
      onDrop && onDrop(el.offsetLeft, el.offsetTop);
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  function setFull(on) {
    if (on && !ui.full) { ui.prevMin = ui.min; ui.min = true; } // full screen starts with the compact toolbar
    if (!on && ui.full) ui.min = !!ui.prevMin;                 // …and leaving it restores what you had
    ui.full = on;
    saveUI(); applyUI();
    editorWantsFull = on; syncImmersive();
    toast(on ? 'Full screen — tap ⤢ on the mini toolbar to exit' : 'Exited full screen', 1800);
  }
  function setMin(on) { ui.min = on; if (!on) ui.bubble = false; saveUI(); applyUI(); }
  function setBubble(on) { ui.bubble = on; saveUI(); applyUI(); }
  function applyUI() {
    if (!open) return;
    const ed = $('#editor');
    ed.classList.toggle('fs', !!ui.full);
    ed.classList.toggle('dock-min', !!ui.min);
    const showTools = !reading;
    $('#minibar').hidden = !(showTools && ui.min && !ui.bubble);
    $('#mbubble').hidden = !(showTools && ui.min && ui.bubble);
    $('#ed-full').classList.toggle('on', !!ui.full);
    const fullIcon = ui.full
      ? '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>'
      : '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>';
    $('#mb-full').innerHTML = `<svg class="i" viewBox="0 0 24 24">${fullIcon}</svg>`;
    $('#mb-full').title = ui.full ? 'Exit full screen' : 'Full screen';
    $('#minibar').classList.toggle('vertical', !!ui.vert);
    renderMini();
    requestAnimationFrame(placeFloating);
    if (ui.full) flashHud();
  }
  function placeFloating() {
    const mb = $('#minibar'), bb = $('#mbubble');
    if (!mb.hidden) {
      const p = ui.pos || { x: (W - mb.offsetWidth) / 2, y: 10 };
      mb.style.left = clamp(p.x, 4, Math.max(4, W - mb.offsetWidth - 4)) + 'px';
      mb.style.top = clamp(p.y, 4, Math.max(4, H - mb.offsetHeight - 4)) + 'px';
    }
    if (!bb.hidden) {
      const p = ui.bpos || { x: W - 70, y: H * 0.35 };
      bb.style.left = clamp(p.x, 4, W - 56) + 'px'; bb.style.top = clamp(p.y, 4, H - 56) + 'px';
    }
  }
  function toolIcon(t) { const b = $(`.tool[data-tool="${t}"] svg`); return b ? b.outerHTML : ''; }
  function toolColor(t) { return t === 'pen' ? (prefs.pen.st === 'r' ? '#a855f7' : prefs.pen.c) : t === 'hl' ? prefs.hl.c : t === 'text' ? prefs.text.c : t === 'tape' ? prefs.tape.c : t === 'laser' ? '#ff3b5c' : 'var(--accent)'; }
  function renderMini() {
    const box = $('#mb-tools'); if (!box) return;
    box.innerHTML = '';
    MINI_TOOLS.forEach(t => {
      const b = h('button', { class: 'mb-btn' + (tool === t ? ' on' : ''), title: $(`.tool[data-tool="${t}"]`)?.title || t, html: toolIcon(t) });
      b.style.setProperty('--tc', toolColor(t));
      bindTap(b, () => { if (tool === t && ['pen', 'hl', 'eraser', 'text'].includes(t)) toolOptions(b); else setTool(t); });
      box.append(b);
    });
    if (['pen', 'hl', 'text', 'tape'].includes(tool)) {
      const c = h('button', { class: 'mb-btn', title: 'Colour', html: '<span class="cdot"></span>' });
      c.firstChild.style.setProperty('--c', toolColor(tool));
      bindTap(c, () => colorPicker(c, -1));
      box.append(c);
    }
    const bb = $('#mbubble');
    bb.innerHTML = toolIcon(tool) || toolIcon('pen');
    bb.style.setProperty('--tc', toolColor(tool));
    $('#mb-undo').disabled = !undoStack.length; $('#mb-redo').disabled = !redoStack.length;
  }
  let hudT = null;
  function flashHud() {
    const hud = document.querySelector('#stage .hud'); if (!hud) return;
    hud.classList.add('show'); clearTimeout(hudT); hudT = setTimeout(() => hud.classList.remove('show'), 1800);
  }
  /* ---- audio recording synced with ink ---- */
  async function toggleRecord() {
    if (rec) return stopRecord();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Audio recording isn’t supported in this browser');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { return toast('Microphone permission was denied'); }
    closePlayer();
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported?.(m));
    const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const r = { id: uid(), mr, stream, chunks: [], t0: performance.now(), nb: nb.id };
    mr.ondataavailable = ev => { if (ev.data.size) r.chunks.push(ev.data); };
    r.done = new Promise(res => { mr.onstop = res; });
    mr.start(1000); rec = r;
    $('#ed-rec').classList.add('recording');
    r.iv = setInterval(() => { $('#rec-time').textContent = fmtTime((performance.now() - r.t0) / 1000); }, 500);
    $('#rec-time').textContent = '0:00';
    toast('🎙 Recording — your ink is linked to the audio');
  }
  async function stopRecord() {
    const r = rec; if (!r) return; rec = null;
    clearInterval(r.iv); $('#ed-rec').classList.remove('recording'); $('#rec-time').textContent = '';
    const dur = (performance.now() - r.t0) / 1000;
    r.mr.stop(); await r.done; r.stream.getTracks().forEach(t => t.stop());
    const blob = new Blob(r.chunks, { type: r.mr.mimeType || 'audio/webm' });
    const entry = { id: r.id, nb: r.nb, blob, dur, created: Date.now(), name: `Recording ${recordings.length + 1}` };
    await DB.put('audio', entry);
    if (nb && nb.id === r.nb) {
      recordings.push(entry); nb.recs = recordings.length; metaDirty = true; scheduleSave(); updateRecList();
      toast(`Saved ${entry.name} (${fmtTime(dur)}) — tap 🎧 to replay`);
    }
  }
  function updateRecList() {
    const b = $('#rec-list');
    b.hidden = !recordings.length;
    b.innerHTML = `🎧 ${recordings.length} recording${recordings.length === 1 ? '' : 's'}`;
  }
  function recordingsMenu(anchor) {
    const list = h('div', {});
    const draw = () => {
      list.innerHTML = '';
      recordings.slice().reverse().forEach(r => list.append(h('div', { class: 'rec-row' },
        h('button', { class: 'rb', title: 'Play', html: svg('play'), onclick: () => { P.close(); openPlayer(r); } }),
        h('div', { class: 'rt' }, h('b', {}, r.name), h('small', {}, `${fmtTime(r.dur)} · ${fmtDate(r.created)}`)),
        h('button', { class: 'icon-btn', title: 'Rename', html: svg('edit'), onclick: async () => { const t = await promptDialog('Rename recording', r.name); if (t) { r.name = t; await DB.put('audio', r); draw(); } } }),
        h('button', { class: 'icon-btn', title: 'Save audio file', html: svg('save'), onclick: () => download(r.blob, `${safeName(nb.title)} - ${safeName(r.name)}.${/mp4/.test(r.blob.type) ? 'm4a' : 'webm'}`) }),
        h('button', { class: 'icon-btn', title: 'Delete', html: svg('trash'), onclick: async () => {
          if (!(await confirmDialog('Delete recording?', `“${r.name}” will be deleted. Your ink stays.`))) return;
          await DB.del('audio', r.id); recordings = recordings.filter(x => x !== r); nb.recs = recordings.length; metaDirty = true; scheduleSave();
          if (player && player.id === r.id) closePlayer(); updateRecList(); draw(); if (!recordings.length) P.close();
        } }))));
    };
    draw();
    const P = popover(anchor, h('div', {}, h('h4', {}, 'Recordings'), list,
      h('p', { style: { margin: '10px 4px 0', fontSize: '12.5px', color: 'var(--muted)' } }, 'While playing, ink written later is faded. Tap any ink to jump to that moment.')), { pad: true });
    P.pop.style.width = '360px'; P.place();
  }
  function openPlayer(r) {
    closePlayer();
    const audio = new Audio(URL.createObjectURL(r.blob));
    player = { id: r.id, audio, dur: r.dur || 1 };
    const pb = $('#pl-play');
    const setIcon = () => { pb.innerHTML = audio.paused ? svg('play') : svg('pause'); };
    audio.onplay = audio.onpause = setIcon; audio.onended = () => { setIcon(); requestRender(); };
    const loop = () => {
      if (!player || player.audio !== audio) return;
      $('#pl-cur').textContent = fmtTime(audio.currentTime);
      $('#pl-seek').value = Math.round(audio.currentTime / player.dur * 1000);
      render();
      player.raf = requestAnimationFrame(loop);
    };
    $('#pl-dur').textContent = fmtTime(player.dur); $('#pl-speed').textContent = '1×';
    $('#player').hidden = false; setIcon();
    audio.play().catch(() => {}); loop();
    // jump to the first page that has ink from this recording
    const pi = pages.findIndex(p => p.items.some(i => i.rec === r.id)); if (pi >= 0 && Math.abs(pi - currentPageIndex()) > 0) scrollToPage(pi);
  }
  function closePlayer() {
    if (!player) return;
    cancelAnimationFrame(player.raf); player.audio.pause(); URL.revokeObjectURL(player.audio.src);
    player = null; $('#player').hidden = true; requestRender();
  }
  function replayFade(it) { return it.rec === player.id && it.rt > player.audio.currentTime * 1000 + 150; }
  function trySeek(ev) {
    const w = screenToWorld(ev.clientX, ev.clientY), pi = pageAt(w.y); if (pi < 0) return false;
    const x = w.x, y = w.y - layout[pi].y, r = 14 / cam.s;
    const hit = [...pages[pi].items].reverse().find(it => it.rec === player.id && it.t === 's' && bbHit(it.bb, x, y, r) && strokeHit(it, x, y, r + it.w));
    if (!hit) return false;
    player.audio.currentTime = Math.max(0, hit.rt / 1000 - 1.5); player.audio.play().catch(() => {});
    toast(`⏩ Jumped to ${fmtTime(hit.rt / 1000)}`, 1200);
    return true;
  }
  /* highlighter "straight line" mode: a roughly straight swipe becomes a clean line */
  function straighten(P) {
    const n = P.length / 3; let len = 0;
    for (let i = 1; i < n; i++) len += Math.hypot(P[i * 3] - P[i * 3 - 3], P[i * 3 + 1] - P[i * 3 - 2]);
    const sx = P[0], sy = P[1], ex = P[(n - 1) * 3], ey = P[(n - 1) * 3 + 1], chord = Math.hypot(ex - sx, ey - sy);
    if (chord < 12 || chord / len < 0.8) return P;
    let ay = ey;
    if (Math.abs(ey - sy) < chord * 0.14) { let t = 0; for (let i = 0; i < n; i++) t += P[i * 3 + 1]; ay = t / n; return densify([[sx, ay], [ex, ay]], 6); }
    return densify([[sx, sy], [ex, ey]], 6);
  }
  function cancelAction() { act = null; clearTimeout(snapTimer); clearLive(); }

  /* ---- eraser ---- */
  function eraseMove(e) {
    const a = act, page = pages[a.pi], r = eraserRadius();
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of (list.length ? list : [e])) {
      const p = pagePoint(ev, a.pi);
      const from = a.last || p, d = Math.hypot(p.x - from.x, p.y - from.y), steps = Math.max(1, Math.ceil(d / (r / 2)));
      for (let s = 1; s <= steps; s++) {
        const x = from.x + (p.x - from.x) * s / steps, y = from.y + (p.y - from.y) * s / steps;
        const out = eraseItems(page.items, x, y, r, prefs.eraser.mode, prefs.eraser.hlOnly);
        if (out) { page.items = out; markDirty(page); requestRender(); }
      }
      a.last = p;
    }
    drawEraserCursor(a.pi, a.last, r);
  }
  function eraserRadius() { return (prefs.eraser.w / 2) / cam.s; } // constant size on screen at any zoom
  function drawEraserCursor(pi, p, r) {
    clearLive(); if (pi < 0 || !p) return;
    liveTransform(pi);
    lctx.beginPath(); lctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    lctx.lineWidth = 1.5 / cam.s; lctx.strokeStyle = 'rgba(99,102,241,.9)'; lctx.fillStyle = 'rgba(99,102,241,.1)';
    lctx.fill(); lctx.stroke();
  }
  function hoverEraser(e) {
    const w = screenToWorld(e.clientX, e.clientY), pi = pageAt(w.y);
    if (pi < 0) { clearLive(); return; }
    drawEraserCursor(pi, { x: w.x, y: w.y - layout[pi].y }, eraserRadius());
  }

  /* ---- lasso & selection ---- */
  function finishLasso(a) {
    if (a.poly.length < 8) { sel = null; requestRender(); return; }
    const page = pages[a.pi], set = new Set(), poly = a.poly;
    for (const it of page.items) {
      if (it.t === 's') {
        const P = it.pts, n = P.length / 3, step = Math.max(1, Math.floor(n / 24)); let inside = 0, tot = 0;
        for (let i = 0; i < n; i += step) { tot++; if (pointInPoly(P[i * 3], P[i * 3 + 1], poly)) inside++; }
        if (inside / tot >= 0.5) set.add(it);
      } else {
        const b = itemBB(it);
        if (pointInPoly((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, poly)) set.add(it);
      }
    }
    if (!set.size) { sel = null; requestRender(); return; }
    makeSelection(page, set);
  }
  function makeSelection(page, set) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const it of set) { const b = itemBB(it); x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); }
    sel = { page, set, bb: [x0 - 6, y0 - 6, x1 + 6, y1 + 6], dx: 0, dy: 0, k: 1 };
    buildSelMenu(); requestRender();
  }
  function applySelTransform() {
    if (!sel || (!sel.dx && !sel.dy && sel.k === 1)) { requestRender(); return; }
    const { bb, dx, dy, k } = sel, page = sel.page;
    const fn = (x, y) => [bb[0] + dx + (x - bb[0]) * k, bb[1] + dy + (y - bb[1]) * k];
    const newSet = new Set();
    const items = page.items.map(it => { if (!sel.set.has(it)) return it; const n = transformItem(it, fn, k); newSet.add(n); return n; });
    commit(page, items);
    makeSelection(page, newSet);
  }
  function buildSelMenu() {
    const m = $('#selmenu'); m.innerHTML = '';
    const color = tool === 'hl' ? prefs.hl.c : prefs.pen.c;
    const hasInk = [...sel.set].some(i => i.t !== 'i' && i.t !== 'k');
    m.append(
      hasInk ? h('button', { onclick: () => recolorSel(prefs.pen.c) }, h('span', { class: 'cdot', style: { '--c': prefs.pen.c } }), 'Colour') : null,
      h('button', { onclick: duplicateSel }, 'Duplicate'),
      h('button', { onclick: copySel }, 'Copy'),
      h('button', { onclick: saveSelectionAsSticker }, '⭐ Save as sticker'),
      h('button', { onclick: deleteSel }, 'Delete'),
    );
    void color;
  }
  function recolorSel(c) {
    const page = sel.page, ns = new Set();
    const items = page.items.map(it => { if (!sel.set.has(it) || it.t === 'i' || it.t === 'k') return it; const n = { ...it, c }; ns.add(n); return n; });
    for (const it of sel.set) if (it.t === 'i' || it.t === 'k') ns.add(it);
    commit(page, items); makeSelection(page, ns);
  }
  function deleteSel() {
    if (!sel) return;
    const page = sel.page; commit(page, page.items.filter(i => !sel.set.has(i))); sel = null; render();
  }
  function duplicateSel() {
    const page = sel.page, fn = (x, y) => [x + 24, y + 24], ns = new Set();
    const copies = page.items.filter(i => sel.set.has(i)).map(i => { const n = transformItem(i, fn, 1); ns.add(n); return n; });
    commit(page, page.items.concat(copies)); makeSelection(page, ns);
  }
  let clipboard = null;
  function copySel() {
    if (!sel) return;
    clipboard = { items: sel.page.items.filter(i => sel.set.has(i)), bb: sel.bb };
    toast('Copied — use ⋯ → Paste on any page');
  }
  function paste() {
    if (!clipboard) return toast('Nothing copied yet');
    const pi = currentPageIndex(), page = pages[pi], L = layout[pi];
    const cx = cam.x + W / cam.s / 2, cy = cam.y + H / cam.s / 2 - L.y;
    const bb = clipboard.bb, dx = cx - (bb[0] + bb[2]) / 2, dy = clamp(cy, 0, page.h) - (bb[1] + bb[3]) / 2;
    const ns = new Set(), copies = clipboard.items.map(i => { const n = transformItem(i, (x, y) => [x + dx, y + dy], 1); ns.add(n); return n; });
    commit(page, page.items.concat(copies)); setTool('lasso'); makeSelection(page, ns);
  }

  /* ---- text boxes ---- */
  function tapText(e) {
    const w = screenToWorld(e.clientX, e.clientY), pi = pageAt(w.y); if (pi < 0) return;
    const page = pages[pi], x = w.x, y = w.y - layout[pi].y;
    const hit = [...page.items].reverse().find(it => it.t === 'x' && (b => x >= b[0] - 6 && x <= b[2] + 6 && y >= b[1] - 6 && y <= b[3] + 6)(itemBB(it)));
    openTextEditor(page, hit || null, hit ? hit.x : x, hit ? hit.y : y - prefs.text.fs * 0.6);
  }
  function openTextEditor(page, item, x, y) {
    const ta = $('#textedit');
    const fs = item ? item.fs : prefs.text.fs, c = item ? item.c : prefs.text.c;
    const w = item ? item.w : Math.max(160, Math.min(560, PAGE_W - x - 30));
    textEd = { page, item, x, y, w, fs, c };
    if (item) { page.items = page.items.filter(i => i !== item); render(); }
    ta.value = item ? item.text : '';
    ta.style.color = c; ta.hidden = false;
    positionText(); autosizeText();
    ta.focus({ preventScroll: true });
  }
  function positionText() {
    if (!textEd) return;
    const ta = $('#textedit'), pi = pages.indexOf(textEd.page), L = layout[pi];
    ta.style.left = (textEd.x - cam.x) * cam.s + 'px';
    ta.style.top = (textEd.y + L.y - cam.y) * cam.s + 'px';
    ta.style.width = textEd.w * cam.s + 'px';
    ta.style.fontSize = textEd.fs * cam.s + 'px';
  }
  function autosizeText() { const ta = $('#textedit'); ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }
  function commitTextIfAny() { if (textEd) commitText(); }
  function commitText() {
    if (!textEd) return;
    const ta = $('#textedit'), t = textEd; textEd = null;
    ta.hidden = true;
    const text = ta.value.replace(/\s+$/, '');
    const before = t.item ? t.page.items.concat([t.item]) : t.page.items;
    // original order isn't critical for text; append at end
    const after = text ? t.page.items.concat([{ t: 'x', x: t.x, y: t.y, w: t.w, fs: t.fs, c: t.c, text }]) : t.page.items;
    if (t.item || text) { t.page.items = before; commit(t.page, after); }
    render();
  }

  /* ---- images ---- */
  async function insertImage(file) {
    try {
      const bmp = await createImageBitmap(file);
      const max = 1600, sc = Math.min(1, max / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas'); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
      const png = /png|gif|webp|svg/.test(file.type);
      const src = c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.9);
      const pi = currentPageIndex(), page = pages[pi], L = layout[pi];
      const w = Math.min(560, c.width), hgt = w * c.height / c.width;
      const cx = clamp(cam.x + W / cam.s / 2, w / 2, PAGE_W - w / 2), cy = clamp(cam.y + H / cam.s / 2 - L.y, hgt / 2, page.h - hgt / 2);
      const it = { t: 'i', x: cx - w / 2, y: cy - hgt / 2, w, h: hgt, src };
      commit(page, page.items.concat([it]));
      setTool('lasso'); makeSelection(page, new Set([it]));
      toast('Drag to move, pull the corner to resize');
    } catch { toast('Could not insert that image'); }
  }

  /* ================= PDF reader ================= */
  function pageTargetY(i) {
    const L = layout[i], vh = H / cam.s;
    return L.h <= vh ? L.y - (vh - L.h) / 2 : L.y;
  }
  function stopCamAnim() { if (camAnim) { cancelAnimationFrame(camAnim); camAnim = null; } }
  function animateCam(ty, tx) {
    stopCamAnim(); stopInertia();
    const y0 = cam.y, x0 = cam.x, t0 = performance.now(), d = 240;
    const step = now => {
      const t = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - t, 3);
      cam.y = y0 + (ty - y0) * e; if (tx != null) cam.x = x0 + (tx - x0) * e;
      clampCam(); render();
      camAnim = t < 1 ? requestAnimationFrame(step) : null;
    };
    camAnim = requestAnimationFrame(step);
  }
  function goPage(i, anim = true) {
    i = clamp(i, 0, pages.length - 1);
    if (anim) animateCam(pageTargetY(i)); else { cam.y = pageTargetY(i); clampCam(); requestRender(); }
  }
  function snapPage(dir, from) {
    const cur = currentPageIndex(), L = layout[cur];
    if (L && L.h * cam.s > H * 1.05 && !dir) return; // zoomed into a tall page: free scrolling
    const base = from != null && dir ? from : cur;
    goPage(dir ? base + dir : cur);
  }
  function fitPage() {
    const i = currentPageIndex(), L = layout[i];
    cam.s = Math.min(W / PAGE_W, H / L.h) * 0.98; clampCam(); goPage(i, false);
  }
  function fitWidth() { const i = currentPageIndex(); cam.s = fitS; clampCam(); goPage(i, false); }
  function setReading(on, quiet) {
    reading = on;
    $('#editor').classList.toggle('reading', on);
    $('#read-pill').hidden = !on;
    applyUI();
    if (on) { commitTextIfAny(); sel = null; clearLive(); }
    if (!quiet) toast(on ? '📖 Read mode — swipe or tap the page edges to turn pages' : '✍️ Write mode');
    requestRender();
  }
  function applyNight() { $('#editor').classList.toggle('night', !!settings.night); }
  function readTap(ev) {
    if (!ev || followLinkAt(ev)) return;
    const x = ev.clientX - stage.getBoundingClientRect().left, cur = currentPageIndex();
    if (x < W * 0.2) goPage(cur - 1); else if (x > W * 0.8) goPage(cur + 1);
  }
  function followLinkAt(ev) {
    if (!ev) return false;
    const w = screenToWorld(ev.clientX, ev.clientY), pi = pageAt(w.y); if (pi < 0) return false;
    const x = w.x, y = w.y - layout[pi].y;
    const L = (pages[pi].links || []).find(l => x >= l.x - 3 && x <= l.x + l.w + 3 && y >= l.y - 3 && y <= l.y + l.h + 3);
    if (!L) return false;
    if (L.url) { toast('Opening link…', 1200); window.open(L.url, '_blank', 'noopener'); }
    else if (L.page != null && pages[L.page]) { goPage(L.page); toast(`→ Page ${L.page + 1}`, 1200); }
    return true;
  }
  function viewMenu(anchor) {
    const blk = (t, ...c) => h('div', { class: 'blk' }, h('h4', {}, t), ...c);
    const P = popover(anchor, h('div', {},
      blk('Mode', seg([['write', '✍️ Write'], ['read', '📖 Read']], reading ? 'read' : 'write', v => { setReading(v === 'read'); })),
      blk('Scrolling', seg([['cont', 'Continuous'], ['paged', 'Page by page']], paged ? 'paged' : 'cont', v => { paged = v === 'paged'; if (paged) snapPage(0); })),
      blk('Zoom', h('div', { class: 'opts' }, h('button', { class: 'btn small', onclick: () => { fitWidth(); } }, '↔ Fit width'), h('button', { class: 'btn small', onclick: () => { fitPage(); } }, '⤢ Fit page'))),
      blk('Night mode', h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--muted)' } }, toggle(!!settings.night, v => { settings.night = v; saveSettings(); applyNight(); }), 'Dark pages for reading at night')),
      nb.outline && nb.outline.length ? h('button', { class: 'btn small', style: { width: '100%' }, onclick: () => { P.close(); ppFilter = 'toc'; openPagesPanel(); } }, '☰ Table of contents') : null,
    ), { pad: true });
  }
  function gotoMenu(anchor) {
    const inp = h('input', { class: 'input', type: 'number', min: 1, max: pages.length, value: currentPageIndex() + 1, inputmode: 'numeric' });
    const range = h('input', { type: 'range', class: 'range', min: 1, max: pages.length, value: currentPageIndex() + 1 });
    const go = () => { const n = parseInt(inp.value, 10); if (n >= 1 && n <= pages.length) { goPage(n - 1); P.close(); } else toast(`Enter 1 – ${pages.length}`); };
    range.oninput = () => { inp.value = range.value; goPage(+range.value - 1, false); };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); e.stopPropagation(); });
    const P = popover(anchor, h('div', {}, h('h4', {}, `Go to page (1–${pages.length})`),
      h('div', { class: 'goto' }, inp, h('button', { class: 'btn small primary', onclick: go }, 'Go'), h('div', { class: 'spacer' }),
        h('button', { class: 'btn small', onclick: () => { P.close(); openPagesPanel(); } }, 'All pages')), range), { pad: true });
    setTimeout(() => { inp.focus(); inp.select(); }, 30);
  }
  function openPagesPanel() { const pp = $('#pages-panel'); pp.hidden = false; renderPagesPanel(); }
  /* ---- find in notebook / PDF ---- */
  function openFind() {
    commitTextIfAny();
    const fb = $('#findbar'); fb.hidden = false; $('#read-pill').hidden = true;
    const q = $('#find-q'); q.focus(); q.select();
    if (nb.pdf && !pages.some(p => p.tx && p.tx.length)) $('#find-n').textContent = 'Re-import this PDF to search its text';
  }
  function closeFind() {
    const fb = $('#findbar'); if (!fb) return;
    fb.hidden = true; find.q = ''; find.hits = []; find.i = -1; $('#find-q').value = ''; $('#find-n').textContent = '';
    $('#read-pill').hidden = !reading; requestRender();
  }
  function runFind(q) {
    find.q = q = q.trim().toLowerCase(); find.hits = []; find.i = -1;
    if (q.length >= 1) pages.forEach((p, pi) => {
      for (const t of p.tx || []) {
        const s = t[0].toLowerCase(); let k = s.indexOf(q);
        if (k >= 0) measureCtx.font = `${Math.max(8, t[4] / 1.15)}px Helvetica, Arial, sans-serif`;
        const full = measureCtx.measureText(t[0]).width || 1;
        while (k >= 0) {
          // place the highlight by measured glyph widths, scaled to the PDF's own text width
          const x0 = measureCtx.measureText(t[0].slice(0, k)).width / full, x1 = measureCtx.measureText(t[0].slice(0, k + q.length)).width / full;
          find.hits.push({ pi, x: t[1] + t[3] * x0, y: t[2], w: Math.max(4, t[3] * (x1 - x0)), h: t[4] });
          k = s.indexOf(q, k + q.length);
        }
      }
      for (const it of p.items) if (it.t === 'x' && it.text.toLowerCase().includes(q)) { const b = itemBB(it); find.hits.push({ pi, x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1] }); }
    });
    $('#find-n').textContent = !q ? '' : find.hits.length ? `${find.hits.length} found` : 'No results';
    if (find.hits.length) {
      // start at the first hit on or after the current page
      const cur = currentPageIndex(); let i = find.hits.findIndex(hh => hh.pi >= cur); if (i < 0) i = 0;
      showHit(i);
    } else requestRender();
  }
  function showHit(i) {
    if (!find.hits.length) return;
    find.i = (i + find.hits.length) % find.hits.length;
    const hh = find.hits[find.i], L = layout[hh.pi], vh = H / cam.s, vw = W / cam.s;
    $('#find-n').textContent = `${find.i + 1} / ${find.hits.length}`;
    animateCam(L.y + hh.y + hh.h / 2 - vh * 0.4, hh.x + hh.w / 2 - vw / 2);
  }
  function drawFindHits(ctx, vy0, vy1) {
    if (!find.hits.length) return;
    const k = dpr * cam.s;
    find.hits.forEach((hh, i) => {
      const L = layout[hh.pi]; if (!L || L.y + hh.y > vy1 || L.y + hh.y + hh.h < vy0) return;
      ctx.setTransform(k, 0, 0, k, -cam.x * k, (L.y - cam.y) * k);
      ctx.fillStyle = i === find.i ? 'rgba(249,115,22,.45)' : 'rgba(250,204,21,.42)';
      ctx.fillRect(hh.x - 1, hh.y - 1, hh.w + 2, hh.h + 2);
      if (i === find.i) { ctx.strokeStyle = '#ea580c'; ctx.lineWidth = 2 / cam.s; ctx.strokeRect(hh.x - 1, hh.y - 1, hh.w + 2, hh.h + 2); }
    });
  }

  /* ================= history ================= */
  function commit(page, items) { pushHistory(page, page.items, items); page.items = items; markDirty(page); }
  function pushHistory(page, before, after) {
    undoStack.push({ page, before, after }); if (undoStack.length > 200) undoStack.shift();
    redoStack = []; updateUndo();
  }
  function undo() {
    commitTextIfAny();
    const e = undoStack.pop(); if (!e) return;
    e.page.items = e.before; redoStack.push(e); markDirty(e.page); sel = null; updateUndo(); requestRender();
  }
  function redo() {
    const e = redoStack.pop(); if (!e) return;
    e.page.items = e.after; undoStack.push(e); markDirty(e.page); sel = null; updateUndo(); requestRender();
  }
  function updateUndo() { $('#ed-undo').disabled = !undoStack.length; $('#ed-redo').disabled = !redoStack.length; const u = $('#mb-undo'); if (u) { u.disabled = !undoStack.length; $('#mb-redo').disabled = !redoStack.length; } }

  /* ================= toolbar ================= */
  function setTool(t) {
    commitTextIfAny();
    tool = t;
    if (t !== 'lasso' && sel) { sel = null; requestRender(); }
    document.querySelectorAll('.tool[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
    $('.insert-btn')?.classList.toggle('on', t === 'tape' || t === 'laser');
    const on = $(`.tool[data-tool="${t}"]`);
    if (on) on.style.setProperty('--tc', t === 'pen' ? (prefs.pen.st === 'r' ? 'linear-gradient(90deg,#ef4444,#eab308,#22c55e,#6366f1)' : prefs.pen.c) : t === 'hl' ? prefs.hl.c : t === 'text' ? prefs.text.c : t === 'tape' ? prefs.tape.c : t === 'laser' ? '#ff3b5c' : '#fff');
    stage.style.cursor = t === 'text' ? 'text' : t === 'lasso' || t === 'tape' ? 'crosshair' : 'default';
    clearLive();
    renderDock();
  }
  function favActive(f) {
    const P = prefs[f.tool];
    return tool === f.tool && P.c === f.c && Math.abs(P.w - f.w) < 0.05 && (f.tool === 'hl' || P.st === f.st);
  }
  function applyFav(f) {
    const P = prefs[f.tool];
    P.c = f.c; P.w = f.w; if (f.tool === 'pen') P.st = f.st;
    if (!P.sizes.some(v => Math.abs(v - f.w) < 0.05)) { let bi = 0; P.sizes.forEach((v, i) => { if (Math.abs(v - f.w) < Math.abs(P.sizes[bi] - f.w)) bi = i; }); P.sizes[bi] = f.w; P.sizes.sort((a, b) => a - b); }
    savePrefs(); setTool(f.tool);
  }
  function renderFavs() {
    let wrap = $('#favs');
    if (!wrap) {
      wrap = h('div', { class: 'favs', id: 'favs' });
      const sep = h('span', { class: 'dsep', id: 'favs-sep' });
      $('#swatches').previousElementSibling.before(sep, wrap);
    }
    const show = (tool === 'pen' || tool === 'hl') && prefs.favs.length;
    wrap.hidden = $('#favs-sep').hidden = !show;
    wrap.innerHTML = '';
    if (!show) return;
    prefs.favs.forEach(f => {
      const c = h('canvas', { width: 76, height: 48 });
      const b = h('button', { class: 'fav' + (favActive(f) ? ' on' : ''), title: f.tool === 'hl' ? 'Highlighter' : (PEN_TYPES.find(p => p[0] === f.st) || [, 'Pen'])[1] }, c);
      b.onclick = () => applyFav(f);
      sampleStroke(c, f);
      wrap.append(b);
    });
  }
  function renderDock() {
    renderFavs(); renderMini();
    const sw = $('#swatches'), sz = $('#sizes');
    sw.innerHTML = ''; sz.innerHTML = '';
    const colorTool = tool === 'pen' || tool === 'hl' || tool === 'text' || tool === 'tape';
    sw.hidden = !colorTool; sw.previousElementSibling.hidden = !colorTool;
    if (colorTool && settings.simple !== false) {
      const cur = (tool === 'text' ? prefs.text : prefs[tool]).c;
      const b = h('button', { class: 'sw on', style: { '--c': cur }, title: 'Colour', html: '<i></i>' });
      b.onclick = () => colorPicker(b, -1);
      sw.append(b);
    } else if (colorTool) {
      const list = tool === 'hl' ? prefs.hlColors : tool === 'tape' ? prefs.tapeColors : prefs.penColors, cur = (tool === 'text' ? prefs.text : prefs[tool]).c;
      list.forEach((c, idx) => {
        const b = h('button', { class: 'sw' + (c === cur ? ' on' : ''), style: { '--c': c }, title: c, html: '<i></i>' });
        b.onclick = () => {
          if (c === cur) { colorPicker(b, idx); return; }
          setColor(c);
        };
        sw.append(b);
      });
      const add = h('button', { class: 'sw add', title: 'More colours', html: '<i></i>' });
      add.onclick = () => colorPicker(add, -1);
      sw.append(add);
    }
    const P = tool === 'pen' ? prefs.pen : tool === 'hl' ? prefs.hl : tool === 'eraser' ? prefs.eraser : tool === 'text' ? prefs.text : null;
    sz.hidden = !P; sz.previousElementSibling.hidden = !P;
    if (P) {
      const key = tool === 'text' ? 'fs' : 'w';
      const max = Math.max(...P.sizes);
      P.sizes.forEach((v, i) => {
        const d = 4 + 14 * (i / 2);
        const b = h('button', { class: 'sz' + (Math.abs(P[key] - v) < 0.01 ? ' on' : ''), title: tool === 'text' ? `${Math.round(v)} pt` : `Size ${i + 1}`, html: `<i style="width:${d}px;height:${d}px"></i>` });
        b.onclick = () => { if (Math.abs(P[key] - v) < 0.01) { toolOptions($(`.tool[data-tool="${tool}"]`)); return; } P[key] = v; savePrefs(); renderDock(); };
        sz.append(b);
      });
      void max;
    }
    if (sel) buildSelMenu();
  }
  function setColor(c) {
    if (tool === 'hl') prefs.hl.c = c; else if (tool === 'text') prefs.text.c = c; else if (tool === 'tape') prefs.tape.c = c; else prefs.pen.c = c;
    savePrefs(); setTool(tool);
  }
  function colorPicker(anchor, idx) {
    const list = tool === 'hl' ? prefs.hlColors : tool === 'tape' ? prefs.tapeColors : prefs.penColors;
    const cur = tool === 'hl' ? prefs.hl.c : tool === 'text' ? prefs.text.c : tool === 'tape' ? prefs.tape.c : prefs.pen.c;
    const pal = h('div', { class: 'palette' });
    const choose = c => {
      if (idx >= 0) list[idx] = c; else if (!list.includes(c)) { list.push(c); if (list.length > 6) list.shift(); }
      setColor(c); P.close();
    };
    (tool === 'hl' ? HL_COLORS.concat(PRESET_COLORS.slice(4, 22)) : PRESET_COLORS).forEach(c => pal.append(h('button', { class: c === cur ? 'on' : '', style: { '--c': c }, 'aria-label': c, onclick: () => choose(c) })));
    const custom = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(cur) ? cur : '#000000' });
    custom.addEventListener('change', () => choose(custom.value));
    const P = popover(anchor, h('div', {}, h('h4', {}, idx >= 0 ? 'Replace this colour' : 'Add a colour'), pal, h('label', { class: 'custom-color' }, custom, 'Custom colour…')), { pad: true });
  }
  function toolOptions(anchor) {
    const blk = (title, ...c) => h('div', { class: 'blk' }, h('h4', {}, title), ...c);
    let content;
    if (tool === 'pen' || tool === 'hl') {
      const P = prefs[tool];
      const prev = h('canvas', { class: 'preview', width: 560, height: 112 });
      const drawPrev = () => {
        const x = prev.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 560, 112);
        x.setTransform(2, 0, 0, 2, 0, 0);
        const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push(24 + t * 232, 28 + Math.sin(t * Math.PI * 2) * 12, 0.25 + 0.6 * Math.sin(t * Math.PI)); }
        const it = { tool, st: P.st || 'b', c: P.c, w: P.w, pts };
        drawStroke(x, it, 'white', buildPath(pts, it));
      };
      const range = h('input', { type: 'range', class: 'range', min: tool === 'hl' ? 6 : 0.6, max: tool === 'hl' ? 60 : 16, step: 0.1, value: P.w });
      range.oninput = () => {
        P.w = +range.value;
        // replace the closest preset so the dock reflects the chosen size
        let bi = 0; P.sizes.forEach((v, i) => { if (Math.abs(v - P.w) < Math.abs(P.sizes[bi] - P.w)) bi = i; });
        P.sizes[bi] = P.w; P.sizes.sort((a, b) => a - b);
        savePrefs(); drawPrev(); renderDock();
      };
      content = h('div', {}, prev,
        blk('Thickness', range),
        tool === 'pen' ? blk('Pen type', (() => {
          const g = h('div', { class: 'pen-grid' }), desc = h('div', { class: 'pen-desc' });
          const drawT = () => {
            g.innerHTML = '';
            PEN_TYPES.forEach(([k, l, d]) => {
              const c = h('canvas', { width: 168, height: 52 });
              g.append(h('button', { class: P.st === k ? 'on' : '', title: d, onclick: () => { P.st = k; savePrefs(); drawPrev(); drawT(); setTool('pen'); } }, c, l));
              sampleStroke(c, { tool: 'pen', st: k, c: k === 'n' ? P.c : P.c, w: 3 });
              if (P.st === k) desc.textContent = d;
            });
          };
          drawT(); return h('div', {}, g, desc);
        })()) : null,
        blk('Favourites', (() => {
          const box = h('div', {});
          const draw = () => {
            box.innerHTML = '';
            const list = h('div', { class: 'fav-list' });
            prefs.favs.forEach((f, i) => {
              const c = h('canvas', { width: 68, height: 36 }); sampleStroke(c, f);
              list.append(h('span', { class: 'fav-chip' }, c, h('button', { title: 'Remove', html: svg('x'), onclick: () => { prefs.favs.splice(i, 1); savePrefs(); draw(); renderDock(); } })));
            });
            box.append(list, h('button', { class: 'btn small', style: { marginTop: '8px' }, onclick: () => {
              const f = { tool, c: P.c, w: P.w }; if (tool === 'pen') f.st = P.st;
              if (prefs.favs.some(x => x.tool === f.tool && x.c === f.c && x.st === f.st && Math.abs(x.w - f.w) < 0.05)) return toast('Already a favourite');
              prefs.favs.push(f); if (prefs.favs.length > 8) prefs.favs.shift(); savePrefs(); draw(); renderDock(); toast('⭐ Added to your toolbar');
            } }, '★ Save current as favourite'));
          };
          draw(); return box;
        })()),
        tool === 'pen' ? blk('Pressure sensitivity', h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--muted)' } }, toggle(P.press !== false, v => { P.press = v; savePrefs(); }), 'Off = same thickness however hard you press')) : null,
        tool === 'hl' ? blk('Straight highlighter', h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--muted)' } }, toggle(P.straight !== false, v => { P.straight = v; savePrefs(); }), 'Swipes along a line snap perfectly straight. Highlights always sit behind your ink.')) : null,
        tool === 'pen' ? blk('Hold to draw shapes', toggle(settings.holdToShape, v => { settings.holdToShape = v; saveSettings(); })) : null);
      requestAnimationFrame(drawPrev);
    } else if (tool === 'eraser') {
      const P = prefs.eraser;
      const range = h('input', { type: 'range', class: 'range', min: 8, max: 100, step: 1, value: P.w });
      range.oninput = () => { P.w = +range.value; let bi = 0; P.sizes.forEach((v, i) => { if (Math.abs(v - P.w) < Math.abs(P.sizes[bi] - P.w)) bi = i; }); P.sizes[bi] = P.w; P.sizes.sort((a, b) => a - b); savePrefs(); renderDock(); };
      content = h('div', {},
        blk('Erase', seg([['stroke', 'By line'], ['partial', 'By area']], P.mode, v => { P.mode = v; savePrefs(); }),
          h('p', { style: { margin: '8px 0 0', fontSize: '12.5px', color: 'var(--muted)' } }, 'By line removes whole strokes, stickers, text boxes and images you touch. By area erases only where the eraser passes.')),
        blk('Size', range),
        blk('Highlighter only', h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--muted)' } }, toggle(!!P.hlOnly, v => { P.hlOnly = v; savePrefs(); }), 'Remove highlights without touching your writing')),
        h('button', { class: 'btn small danger', onclick: () => { Pp.close(); clearPage(currentPageIndex()); } }, 'Erase everything on this page'));
    } else if (tool === 'tape') {
      content = h('div', {}, h('h4', {}, '📼 Study tape'),
        h('p', { style: { margin: '0 0 12px', fontSize: '13px', color: 'var(--muted)' } }, 'Drag over answers, definitions or formulas to hide them. Tap the tape (pen or finger) to peek. Great for active recall.'),
        h('div', { class: 'opts' }, h('button', { class: 'btn small primary', onclick: () => { Pp.close(); setAllTape(true); } }, 'Cover all'), h('button', { class: 'btn small', onclick: () => { Pp.close(); setAllTape(false); } }, 'Reveal all')));
    } else if (tool === 'text') {
      const P = prefs.text;
      const range = h('input', { type: 'range', class: 'range', min: 12, max: 80, step: 1, value: P.fs });
      range.oninput = () => { P.fs = +range.value; let bi = 0; P.sizes.forEach((v, i) => { if (Math.abs(v - P.fs) < Math.abs(P.sizes[bi] - P.fs)) bi = i; }); P.sizes[bi] = P.fs; P.sizes.sort((a, b) => a - b); savePrefs(); renderDock(); };
      content = h('div', {}, blk('Text size', range), h('small', { style: { color: 'var(--muted)' } }, 'Tap the page to type. Tap a text box again to edit it. Typed text is searchable from the library.'));
    } else return;
    const Pp = popover(anchor, content, { pad: true });
  }
  function refreshFinger() {
    const b = $('#ed-finger'); if (!b) return;
    const fingerDraw = !penOnly();
    b.classList.toggle('on', fingerDraw);
    b.title = fingerDraw ? 'Finger drawing is ON (tap for pen only)' : 'Pen only — fingers scroll & zoom (tap to draw with finger)';
  }

  /* ================= pages ================= */
  function addPage(index, template, paper) {
    const ref = pages[Math.min(index, pages.length) - 1] || pages[0];
    const p = newPage(nb.id, template || (ref && !ref.bg ? ref.template : nb.template || 'lined'), paper || (ref ? ref.paper : 'white'), nb.size);
    if (ref && !ref.bg) p.h = ref.h;
    if (ref && ref.bgCustom && !template) { p.bg = ref.bg; p.bgCustom = 1; p.template = 'blank'; p.h = ref.h; }
    pages.splice(index, 0, p); relayout(); markDirty(p); metaDirty = true;
    scrollToPage(index); toast(`Page ${index + 1} added`);
    return p;
  }
  function addPageMenu(anchor) {
    const cur = currentPageIndex();
    const tpls = h('div', { class: 'opts', style: { marginBottom: '14px' } });
    let chosen = pages[cur].bg ? (nb.template || 'lined') : pages[cur].template;
    const drawT = () => { tpls.innerHTML = ''; TEMPLATES.forEach(([k, l]) => tpls.append(h('button', { class: 'tpl' + (k === chosen ? ' on' : ''), onclick: () => { chosen = k; drawT(); } }, tplPreview(k, pages[cur].paper), l))); };
    drawT();
    const P = popover(anchor, h('div', {}, h('h4', {}, 'Template'), tpls,
      h('div', { class: 'opts' },
        h('button', { class: 'btn small primary', onclick: () => { P.close(); addPage(cur + 1, chosen); } }, 'After this page'),
        h('button', { class: 'btn small', onclick: () => { P.close(); addPage(pages.length, chosen); } }, 'At the end'))), { pad: true });
    P.pop.style.width = '340px';
  }
  async function clearPage(i) {
    const page = pages[i]; if (!page.items.length) return;
    if (!(await confirmDialog('Clear this page?', 'Everything on the page will be removed. You can undo this.', 'Clear'))) return;
    commit(page, []); render();
  }
  async function deletePage(i) {
    if (pages.length === 1) return toast('A notebook needs at least one page');
    if (pages[i].items.length && !(await confirmDialog(`Delete page ${i + 1}?`, 'This page and its content will be deleted.'))) return;
    const [p] = pages.splice(i, 1);
    undoStack = undoStack.filter(e => e.page !== p); redoStack = redoStack.filter(e => e.page !== p); updateUndo();
    if (sel && sel.page === p) sel = null;
    dirty.delete(p); await DB.del('pages', p.id);
    relayout(); clampCam(); metaDirty = true; scheduleSave(); requestRender(); renderPagesPanel();
  }
  function movePage(i, d) {
    const j = i + d; if (j < 0 || j >= pages.length) return;
    [pages[i], pages[j]] = [pages[j], pages[i]]; relayout(); metaDirty = true; scheduleSave(); requestRender(); renderPagesPanel();
  }
  function duplicatePage(i) {
    const src = pages[i], p = { ...src, id: uid(), items: src.items.slice() };
    pages.splice(i + 1, 0, p); relayout(); markDirty(p); metaDirty = true; requestRender(); renderPagesPanel(); toast('Page duplicated');
  }
  function changeTemplate(i, anchor) {
    const page = pages[i], tpls = h('div', { class: 'opts', style: { marginBottom: '12px' } });
    const draw = () => { tpls.innerHTML = ''; TEMPLATES.forEach(([k, l]) => tpls.append(h('button', { class: 'tpl' + (k === page.template ? ' on' : ''), onclick: () => { page.template = k; markDirty(page); draw(); requestRender(); renderPagesPanel(); } }, tplPreview(k, page.paper), l))); };
    draw();
    const P = popover(anchor, h('div', {}, h('h4', {}, 'Template'), tpls, h('h4', {}, 'Paper'),
      seg([['white', 'White'], ['cream', 'Cream'], ['gray', 'Grey'], ['dark', 'Dark'], ['green', 'Board']], page.paper, v => { page.paper = v; markDirty(page); draw(); requestRender(); renderPagesPanel(); }),
      h('div', { style: { marginTop: '12px' } }, h('button', { class: 'btn small', onclick: () => { pages.forEach(p => { if (!p.bg) { p.template = page.template; p.paper = page.paper; markDirty(p); } }); nb.template = page.template; nb.paper = page.paper; metaDirty = true; requestRender(); renderPagesPanel(); P.close(); toast('Applied to all pages'); } }, 'Apply to all pages'),
        h('button', { class: 'btn small', style: { marginLeft: '6px' }, onclick: () => { P.close(); photoPaper(i); } }, '🖼 Photo as paper'),
        page.bgCustom ? h('button', { class: 'btn small ghost', onclick: () => { page.bg = null; delete page.bgCustom; bgBitmaps.delete(page.id); markDirty(page); P.close(); requestRender(); renderPagesPanel(); } }, 'Remove photo') : null)), { pad: true });
    P.pop.style.width = '340px';
  }
  /* custom paper: any picture (planner page, letterhead, music sheet…) cropped to the page */
  function photoPaper(i) {
    const inp = h('input', { type: 'file', accept: 'image/*' });
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      try {
        const bmp = await createImageBitmap(f), page = pages[i];
        const cw = 1400, ch = Math.round(cw * page.h / PAGE_W), sc = Math.max(cw / bmp.width, ch / bmp.height);
        const c = document.createElement('canvas'); c.width = cw; c.height = ch;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cw, ch);
        x.drawImage(bmp, (cw - bmp.width * sc) / 2, (ch - bmp.height * sc) / 2, bmp.width * sc, bmp.height * sc); bmp.close();
        const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.88));
        const apply = p => { p.bg = blob; p.bgCustom = 1; p.template = 'blank'; bgBitmaps.delete(p.id); markDirty(p); };
        const others = pages.filter((p, k) => k !== i && (!p.bg || p.bgCustom));
        apply(page);
        if (others.length && await confirmDialog('Use on every page?', `Apply this paper to the other ${others.length} page${others.length === 1 ? '' : 's'} too?`, 'Apply to all', false)) others.forEach(apply);
        requestRender(); renderPagesPanel(); toast('🖼 Custom paper applied');
      } catch { toast('Couldn’t use that picture'); }
    };
    inp.click();
  }
  let thumbObserver = null, ppFilter = 'all';
  function togglePages() {
    const pp = $('#pages-panel');
    pp.hidden = !pp.hidden;
    if (!pp.hidden) renderPagesPanel();
  }
  function renderPagesPanel() {
    const pp = $('#pages-panel'); if (pp.hidden) return;
    const list = $('#pp-list'); list.innerHTML = '';
    thumbObserver && thumbObserver.disconnect();
    thumbObserver = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      const c = en.target; thumbObserver.unobserve(c);
      const p = pages[+c.dataset.i]; if (p) drawThumb(c, p);
    }), { root: list, rootMargin: '200px' });
    const cur = currentPageIndex();
    const tabs = $('#pp-tabs'); tabs.innerHTML = '';
    const bmCount = pages.filter(p => p.bm).length;
    const tocN = (nb.outline || []).length;
    if (ppFilter === 'toc' && !tocN) ppFilter = 'all';
    tabs.append(seg([['all', `Pages · ${pages.length}`], ['bm', `🔖 ${bmCount}`]].concat(tocN ? [['toc', '☰ Contents']] : []), ppFilter, v => { ppFilter = v; renderPagesPanel(); }));
    if (ppFilter === 'toc') {
      const toc = h('div', { class: 'toc' });
      let curIdx = -1; nb.outline.forEach((o, k) => { if (o.p != null && o.p <= cur) curIdx = k; });
      nb.outline.forEach((o, k) => toc.append(h('button', { class: `l${Math.min(o.l, 4)}` + (k === curIdx ? ' cur' : ''), onclick: () => { if (o.p != null) { goPage(o.p); if (innerWidth < 700) togglePages(); else setTimeout(renderPagesPanel, 300); } } },
        h('span', { class: 'tt' }, o.t || 'Untitled'), h('span', { class: 'pg' }, o.p != null ? String(o.p + 1) : ''))));
      list.append(toc);
      return;
    }
    if (ppFilter === 'bm' && !bmCount) list.append(h('div', { class: 'pp-empty' }, 'No bookmarks yet. Tap the 🔖 button in the top bar to bookmark the page you’re on.'));
    pages.forEach((p, i) => {
      if (ppFilter === 'bm' && !p.bm) return;
      const c = h('canvas', { class: 'pp-thumb', width: 240, height: Math.round(240 * p.h / PAGE_W), 'data-i': i });
      c.onclick = () => { scrollToPage(i); if (innerWidth < 700) togglePages(); else renderPagesPanel(); };
      const more = h('button', { class: 'icon-btn', title: 'Page options', html: svg('dots') });
      more.onclick = () => menu(more, [
        { icon: 'up', label: 'Move up', on: () => movePage(i, -1) },
        { icon: 'down', label: 'Move down', on: () => movePage(i, 1) },
        { icon: 'copy', label: 'Duplicate', on: () => duplicatePage(i) },
        { icon: 'bookmark', label: p.bm ? 'Remove bookmark' : 'Bookmark', on: () => { p.bm = !p.bm; markDirty(p); updateHud(); renderPagesPanel(); } },
        { icon: 'layout', label: 'Template & paper', on: () => changeTemplate(i, more) },
        { icon: 'plus', label: 'Insert page after', on: () => { addPage(i + 1); renderPagesPanel(); } },
        { icon: 'erase', label: 'Clear page', on: () => clearPage(i) },
        '-',
        { icon: 'trash', label: 'Delete page', danger: true, on: () => deletePage(i) },
      ]);
      list.append(h('div', { class: 'pp-item' + (i === cur ? ' cur' : '') }, c, p.bm ? h('span', { class: 'ribbon' }) : null,
        h('div', { class: 'pp-row' }, h('span', { style: { maxWidth: '96px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, p.bmTitle ? `${i + 1} · ${p.bmTitle}` : String(i + 1)), more)));
      thumbObserver.observe(c);
    });
  }
  async function pageBitmap(p) {
    if (!p.bg) return null;
    const b = bgBitmaps.get(p.id);
    if (b && b !== 'loading') return b;
    return createImageBitmap(p.bg);
  }
  async function drawThumb(c, p) {
    const x = c.getContext('2d'), sc = c.width / PAGE_W;
    const bg = await pageBitmap(p);
    x.setTransform(sc, 0, 0, sc, 0, 0);
    drawPageContent(x, p, bg, null, null);
  }
  async function renderPageCanvas(p, widthPx) {
    const c = document.createElement('canvas'); c.width = widthPx; c.height = Math.round(widthPx * p.h / PAGE_W);
    const x = c.getContext('2d'), sc = widthPx / PAGE_W;
    x.setTransform(sc, 0, 0, sc, 0, 0);
    const bg = await pageBitmap(p);
    drawPageContent(x, p, bg, null, null);
    // images may still be decoding — wait once and redraw
    const imgs = p.items.filter(i => i.t === 'i').map(i => getImg(i.src));
    if (imgs.some(i => !i)) { await new Promise(r => setTimeout(r, 300)); drawPageContent(x, p, bg, null, null); }
    return c;
  }
  async function thumbnail(p, w) {
    try { return (await renderPageCanvas(p, w)).toDataURL('image/jpeg', 0.8); } catch { return null; }
  }

  /* ================= export ================= */
  function exportMenu(anchor) {
    menu(anchor, [
      { icon: 'pdf', label: 'Export notebook as PDF', on: exportPDF },
      { icon: 'image', label: 'Export this page as image', on: exportPNG },
      { icon: 'save', label: 'Back up notebook (.inkwell)', on: async () => { await flush(true); backupNotebooks([nb], safeName(nb.title) + '.inkwell'); } },
    ]);
  }
  async function exportPDF() {
    await flush(false);
    const list = pages.slice(), title = nb.title, out = [];
    for (let i = 0; i < list.length; i++) {
      toast(`Rendering page ${i + 1} of ${list.length}…`, 20000);
      const c = await renderPageCanvas(list[i], 1654);
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9));
      out.push({ jpeg: new Uint8Array(await blob.arrayBuffer()), pw: c.width, ph: c.height, ptW: 595.28, ptH: 595.28 * list[i].h / PAGE_W });
    }
    const pdf = buildPDF(out);
    toast('PDF ready');
    shareOrDownload(pdf, safeName(title) + '.pdf');
  }
  async function exportPNG() {
    const i = currentPageIndex(), title = nb.title, c = await renderPageCanvas(pages[i], 2000);
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    shareOrDownload(blob, `${safeName(title)} - page ${i + 1}.png`);
  }
  function applySimple() {
    const on = settings.simple !== false;
    $('#editor').classList.toggle('simple', on);
    if (open) { renderDock(); requestAnimationFrame(() => { resize(); flashHud(); }); }
  }
  function toggleFinger() {
    settings.penOnly = penOnly() ? 'off' : 'on'; saveSettings(); refreshFinger();
    toast(penOnly() ? 'Pen only — fingers scroll & zoom' : 'Finger drawing on');
  }
  function moreMenu(anchor) {
    const cur = currentPageIndex();
    const simple = settings.simple !== false, curPage = pages[cur];
    menu(anchor, [
      ...(simple ? [
        { icon: 'open', label: 'Pages & contents', on: togglePages },
        { icon: 'bookmark', label: curPage && curPage.bm ? 'Remove bookmark' : 'Bookmark this page', on: toggleBookmark },
        { icon: 'mic', label: rec ? 'Stop recording' : 'Record audio', on: toggleRecord },
        recordings.length ? { icon: 'play', label: `Recordings (${recordings.length})`, on: () => recordingsMenu(anchor) } : null,
        { icon: 'search', label: 'Search', on: openFind },
        { icon: 'book', label: 'Reading & view', on: () => viewMenu(anchor) },
        { icon: 'save', label: 'Export & share', on: () => exportMenu(anchor) },
        { icon: 'full', label: 'Full screen', on: () => setFull(true) },
        '-'] : []),
      { icon: 'plus', label: 'Add page', on: () => addPageMenu(anchor) },
      !simple && innerWidth <= 520 ? { icon: 'save', label: 'Export & share', on: () => exportMenu(anchor) } : null,
      { icon: 'hand', label: penOnly() ? 'Draw with finger: off' : 'Draw with finger: on', on: toggleFinger },
      { icon: 'full', label: ui.min ? 'Show full toolbar' : 'Minimise toolbar', on: () => setMin(!ui.min) },
      '-',
      { icon: 'timer', label: settings.timer ? 'Focus timer (running)' : 'Focus timer', on: () => Focus.dialog(anchor) },
      { icon: 'eyeoff', label: 'Cover all study tape', on: () => setAllTape(true) },
      { icon: 'eye', label: 'Reveal all study tape', on: () => setAllTape(false) },
      '-',
      { icon: 'layout', label: 'Page template & paper', on: () => changeTemplate(cur, anchor) },
      { icon: 'copy', label: 'Paste', on: paste },
      { icon: 'erase', label: 'Clear this page', on: () => clearPage(cur) },
      { icon: 'trash', label: 'Delete this page', danger: true, on: () => deletePage(cur) },
      '-',
      { icon: 'settings', label: 'Pen & palm settings', on: settingsDialog },
    ]);
  }

  /* ================= keyboard ================= */
  function onKey(e) {
    if (!open || $('#editor').hidden) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (layer.children.length) { if (e.key === 'Escape') closeOverlays(); return; }
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
    if (mod && e.key.toLowerCase() === 'f') { e.preventDefault(); openFind(); return; }
    if (mod && e.key.toLowerCase() === 'c' && sel) { e.preventDefault(); copySel(); return; }
    if (mod && e.key.toLowerCase() === 'v') { e.preventDefault(); paste(); return; }
    if (mod && (e.key === '=' || e.key === '+')) { e.preventDefault(); zoomTo(cam.s * 1.2, W / 2, H / 2); return; }
    if (mod && e.key === '-') { e.preventDefault(); zoomTo(cam.s / 1.2, W / 2, H / 2); return; }
    if (mod && e.key === '0') { e.preventDefault(); zoomTo(fitS, W / 2, H / 2); return; }
    if (mod) return;
    if (e.code === 'Space') { spaceDown = true; e.preventDefault(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && sel) { deleteSel(); return; }
    if (e.key === 'Escape') { if (ui.full) setFull(false); sel = null; requestRender(); return; }
    if (e.key.toLowerCase() === 'f') { setFull(!ui.full); return; }
    if (e.key.toLowerCase() === 'm') { setMin(!ui.min); return; }
    const map = { p: 'pen', h: 'hl', e: 'eraser', l: 'lasso', t: 'text', y: 'tape', k: 'laser' };
    if (map[e.key.toLowerCase()]) setTool(map[e.key.toLowerCase()]);
    if (e.key === 'PageDown' || ((reading || paged) && e.key === 'ArrowRight')) goPage(currentPageIndex() + 1);
    if ((reading || paged) && e.key === 'ArrowLeft') goPage(currentPageIndex() - 1);
    if (e.key === 'PageUp') goPage(currentPageIndex() - 1);
  }

  return { open: openNb, close, isOpen: () => open, refreshFinger, applySimple, _debug: () => ({ cam: { ...cam }, W, H, fitS, dpr, rect: stage.getBoundingClientRect().toJSON() }) };
})();
