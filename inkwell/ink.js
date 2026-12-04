/* Inkwell — ink engine: geometry, rendering, shape recognition, PDF writer.
   All page geometry is in "page units": every page is 1000 units wide. */
'use strict';

const PAGE_W = 1000;
const PAGE_SIZES = { a4: 1414, letter: 1294, square: 1000, wide: 563 };
const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

const PAPERS = {
  white: { bg: '#ffffff', line: 'rgba(70,100,150,.22)', dot: 'rgba(40,50,70,.32)', margin: 'rgba(225,85,85,.38)', ink: '#1c1b19' },
  cream: { bg: '#fbf5e6', line: 'rgba(130,105,60,.24)', dot: 'rgba(110,90,50,.35)', margin: 'rgba(210,90,80,.38)', ink: '#2a241b' },
  gray:  { bg: '#eef0f3', line: 'rgba(60,80,110,.2)',  dot: 'rgba(40,50,70,.3)',   margin: 'rgba(225,85,85,.35)', ink: '#1c1b19' },
  dark:  { bg: '#1e2024', line: 'rgba(255,255,255,.11)', dot: 'rgba(255,255,255,.22)', margin: 'rgba(255,120,120,.35)', ink: '#f2f2f0' },
  green: { bg: '#18261f', line: 'rgba(255,255,255,.10)', dot: 'rgba(255,255,255,.2)', margin: 'rgba(255,200,120,.3)', ink: '#f4f1e8' },
};
const TEMPLATES = [
  ['blank', 'Blank'], ['lined', 'Ruled'], ['narrow', 'Narrow'], ['grid', 'Grid'],
  ['dot', 'Dotted'], ['cornell', 'Cornell'], ['music', 'Music'],
];

/* ---------- small math ---------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  let t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0;
  t = clamp(t, 0, 1);
  const x = ax + t * dx - px, y = ay + t * dy - py;
  return Math.sqrt(x * x + y * y);
}
function pointInPoly(x, y, poly) { // poly: flat [x,y,...]
  let inside = false;
  for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
    const xi = poly[i], yi = poly[i + 1], xj = poly[j], yj = poly[j + 1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/* ---------- stroke items ----------
   { t:'s', tool:'pen'|'hl', st:'f'|'b', c:'#hex', w:size, pts:[x,y,p, x,y,p, ...], bb:[x0,y0,x1,y1] } */
/* Pen types: f fountain · b ballpoint · m fineliner · p pencil · h brush · c calligraphy · d dashed · r rainbow · n neon */
const PEN_TYPES = [
  ['f', 'Fountain', 'Pressure-sensitive ink, tapered ends'],
  ['b', 'Ballpoint', 'Smooth, even everyday writing'],
  ['m', 'Fineliner', 'Crisp constant width, great for diagrams'],
  ['p', 'Pencil', 'Graphite grain; press harder for darker'],
  ['h', 'Brush', 'Expressive strokes, thin to bold'],
  ['c', 'Calligraphy', 'Angled nib: thick downstrokes, thin sides'],
  ['d', 'Dashed', 'Dashed lines for arrows and diagrams'],
  ['r', 'Rainbow', 'Colour-shifting ink'],
  ['n', 'Neon', 'Glowing ink for dark paper'],
];
function penWidth(it, p) {
  if (it.tool === 'hl') return it.w;
  switch (it.st) {
    case 'f': return it.w * (0.28 + 1.12 * p);
    case 'm': case 'd': return it.w;
    case 'p': return it.w * (0.7 + 0.5 * p);
    case 'h': return it.w * (0.12 + 1.9 * Math.pow(p, 1.35));
    case 'c': return it.w * (0.7 + 0.6 * p); // direction factor applied in buildPath
    default: return it.w * (0.82 + 0.36 * p);
  }
}
function computeBB(it) {
  const P = it.pts; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < P.length; i += 3) {
    const x = P[i], y = P[i + 1];
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  const pad = it.w * 0.8 + 1;
  it.bb = [x0 - pad, y0 - pad, x1 + pad, y1 + pad];
  return it;
}
function makeStroke(tool, st, c, w, pts) {
  return computeBB({ t: 's', tool, st, c, w, pts: pts.map(v => Math.round(v * 100) / 100) });
}

const pathCache = new WeakMap();
function strokePath(it) {
  let p = pathCache.get(it);
  if (!p) { p = buildPath(it.pts, it); pathCache.set(it, p); }
  return p;
}

/* Builds a filled outline (variable width) for pen strokes, or a centre-line for highlighters. */
function buildPath(P, it) {
  const path = new Path2D();
  const n = P.length / 3;
  if (it.tool === 'hl' || it.st === 'd') {
    path.moveTo(P[0], P[1]);
    if (n === 1) { path.lineTo(P[0] + 0.1, P[1]); return path; }
    for (let i = 1; i < n - 1; i++) {
      const x = P[i * 3], y = P[i * 3 + 1];
      path.quadraticCurveTo(x, y, (x + P[i * 3 + 3]) / 2, (y + P[i * 3 + 4]) / 2);
    }
    path.lineTo(P[(n - 1) * 3], P[(n - 1) * 3 + 1]);
    return path;
  }
  if (n === 1) { path.arc(P[0], P[1], Math.max(0.4, penWidth(it, P[2]) / 2), 0, Math.PI * 2); return path; }
  // widths, lightly smoothed
  const W = new Array(n);
  for (let i = 0; i < n; i++) W[i] = penWidth(it, P[i * 3 + 2]);
  if (it.st === 'c') { // calligraphy: width depends on stroke direction vs a 45° nib
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      const th = Math.atan2(P[b * 3 + 1] - P[a * 3 + 1], P[b * 3] - P[a * 3]);
      W[i] *= 0.16 + 1.5 * Math.abs(Math.sin(th - Math.PI / 4));
    }
  }
  if (it.st === 'h' || it.st === 'f') { // taper the start and end like a real nib/brush
    const D = new Array(n); D[0] = 0;
    for (let i = 1; i < n; i++) D[i] = D[i - 1] + Math.hypot(P[i * 3] - P[i * 3 - 3], P[i * 3 + 1] - P[i * 3 - 2]);
    const total = D[n - 1], tl = Math.min(it.w * (it.st === 'h' ? 7 : 2.5), total / 3);
    if (tl > 0.5) for (let i = 0; i < n; i++) {
      const t = Math.min(1, D[i] / tl, (total - D[i]) / tl);
      W[i] *= 0.3 + 0.7 * Math.sin(Math.max(0, t) * Math.PI / 2);
    }
  }
  for (let k = 0; k < 2; k++) for (let i = 1; i < n - 1; i++) W[i] = (W[i - 1] + W[i] * 2 + W[i + 1]) / 4;
  const L = new Array(n * 2), R = new Array(n * 2), A = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let tx = P[b * 3] - P[a * 3], ty = P[b * 3 + 1] - P[a * 3 + 1];
    const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const nx = -ty, ny = tx, h = Math.max(0.35, W[i] / 2), x = P[i * 3], y = P[i * 3 + 1];
    L[i * 2] = x + nx * h; L[i * 2 + 1] = y + ny * h;
    R[i * 2] = x - nx * h; R[i * 2 + 1] = y - ny * h;
    A[i] = Math.atan2(ny, nx);
  }
  path.moveTo(L[0], L[1]);
  for (let i = 1; i < n - 1; i++) path.quadraticCurveTo(L[i * 2], L[i * 2 + 1], (L[i * 2] + L[i * 2 + 2]) / 2, (L[i * 2 + 1] + L[i * 2 + 3]) / 2);
  path.lineTo(L[(n - 1) * 2], L[(n - 1) * 2 + 1]);
  const e = n - 1;
  path.arc(P[e * 3], P[e * 3 + 1], Math.max(0.35, W[e] / 2), A[e], A[e] - Math.PI, true);
  for (let i = n - 2; i > 0; i--) path.quadraticCurveTo(R[i * 2], R[i * 2 + 1], (R[i * 2] + R[i * 2 - 2]) / 2, (R[i * 2 + 1] + R[i * 2 - 1]) / 2);
  path.lineTo(R[0], R[1]);
  path.arc(P[0], P[1], Math.max(0.35, W[0] / 2), A[0] + Math.PI, A[0], true);
  path.closePath();
  return path;
}

function drawStroke(ctx, it, paper, path) {
  path = path || strokePath(it);
  if (it.tool === 'hl') {
    ctx.save();
    const dark = paper === 'dark' || paper === 'green';
    ctx.globalCompositeOperation = dark ? 'screen' : 'multiply';
    ctx.globalAlpha = dark ? 0.45 : 0.55;
    ctx.strokeStyle = it.c; ctx.lineWidth = it.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(path);
    ctx.restore();
  } else if (it.st === 'd') { // dashed line
    ctx.save();
    ctx.strokeStyle = it.c; ctx.lineWidth = it.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.setLineDash([it.w * 2.6, it.w * 2.4]); ctx.stroke(path);
    ctx.restore();
  } else if (it.st === 'p') { // pencil: graphite grain, darker with pressure
    ctx.save();
    ctx.globalAlpha = 0.45 + 0.5 * avgPressure(it);
    ctx.fillStyle = pencilPattern(ctx, it.c); ctx.fill(path);
    ctx.restore();
  } else if (it.st === 'r') { // rainbow ink
    const b = it.bb || computeBB({ pts: it.pts, w: it.w }).bb;
    const g = ctx.createLinearGradient(b[0], b[1], b[2], b[3]);
    RAINBOW.forEach((c, i) => g.addColorStop(i / (RAINBOW.length - 1), c));
    ctx.fillStyle = g; ctx.fill(path);
  } else if (it.st === 'n') { // neon glow
    ctx.save();
    ctx.shadowColor = it.c; ctx.shadowBlur = it.w * 2.6 * Math.abs(ctx.getTransform().a);
    ctx.fillStyle = it.c; ctx.fill(path); ctx.fill(path);
    ctx.shadowBlur = 0; ctx.globalAlpha = 0.55; ctx.fillStyle = '#fff'; ctx.fill(path);
    ctx.restore();
  } else {
    ctx.fillStyle = it.c; ctx.fill(path);
  }
}
const RAINBOW = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#06b6d4', '#6366f1', '#d946ef'];
const pressCache = new WeakMap();
function avgPressure(it) {
  let v = it.pts ? pressCache.get(it) : undefined;
  if (v === undefined) {
    let s = 0, n = 0; const P = it.pts || [];
    for (let i = 2; i < P.length; i += 3) { s += P[i]; n++; }
    v = n ? s / n : 0.5; if (it.bb) pressCache.set(it, v);
  }
  return v;
}
const grainCanvases = new Map(), grainPatterns = new WeakMap();
function pencilPattern(ctx, color) {
  let byColor = grainPatterns.get(ctx);
  if (!byColor) { byColor = new Map(); grainPatterns.set(ctx, byColor); }
  let pat = byColor.get(color);
  if (pat) return pat;
  let c = grainCanvases.get(color);
  if (!c) {
    c = document.createElement('canvas'); c.width = c.height = 48;
    const g = c.getContext('2d'), img = g.createImageData(48, 48);
    const hex = color.replace('#', ''), r = parseInt(hex.slice(0, 2), 16) || 0, gr = parseInt(hex.slice(2, 4), 16) || 0, b = parseInt(hex.slice(4, 6), 16) || 0;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 48 * 48; i++) {
      const v = rnd();
      img.data[i * 4] = r; img.data[i * 4 + 1] = gr; img.data[i * 4 + 2] = b;
      img.data[i * 4 + 3] = v < 0.18 ? 40 : v < 0.5 ? 150 : 235;
    }
    g.putImageData(img, 0, 0);
    grainCanvases.set(color, c);
  }
  pat = ctx.createPattern(c, 'repeat');
  pat.setTransform && pat.setTransform(new DOMMatrix().scale(0.5)); // fine grain in page units
  byColor.set(color, pat);
  return pat;
}

/* ---------- text items: { t:'x', x, y, w, fs, c, text } ---------- */
const textCache = new WeakMap();
const measureCtx = document.createElement('canvas').getContext('2d');
function textLayout(it) {
  let L = textCache.get(it);
  if (L) return L;
  measureCtx.font = `${it.fs}px ${FONT}`;
  const lines = [];
  for (const para of String(it.text).split('\n')) {
    const words = para.split(/(\s+)/);
    let line = '';
    for (const w of words) {
      const test = line + w;
      if (line && measureCtx.measureText(test).width > it.w) {
        lines.push(line.trimEnd());
        line = w.trimStart();
        // hard-break very long words
        while (measureCtx.measureText(line).width > it.w && line.length > 1) {
          let k = line.length;
          while (k > 1 && measureCtx.measureText(line.slice(0, k)).width > it.w) k--;
          lines.push(line.slice(0, k)); line = line.slice(k);
        }
      } else line = test;
    }
    lines.push(line);
  }
  L = { lines, lh: it.fs * 1.35 };
  L.h = Math.max(L.lh, lines.length * L.lh);
  textCache.set(it, L);
  return L;
}
function itemBB(it) {
  if (it.t === 's') return it.bb;
  if (it.t === 'x') return [it.x, it.y, it.x + it.w, it.y + textLayout(it).h];
  if (it.t === 'k') return [it.x, it.y, it.x + it.w, it.y + it.w];
  return [it.x, it.y, it.x + it.w, it.y + it.h];
}
function drawText(ctx, it) {
  const L = textLayout(it);
  ctx.fillStyle = it.c; ctx.font = `${it.fs}px ${FONT}`; ctx.textBaseline = 'top';
  L.lines.forEach((ln, i) => ctx.fillText(ln, it.x, it.y + i * L.lh + it.fs * 0.12));
}

/* ---------- images: { t:'i', x, y, w, h, src } ---------- */
const imgCache = new Map();
let onImageReady = () => {};
function getImg(src) {
  let im = imgCache.get(src);
  if (!im) {
    im = new Image(); im.decoding = 'async';
    im.onload = () => onImageReady();
    im.src = src; imgCache.set(src, im);
  }
  return im.complete && im.naturalWidth ? im : null;
}

const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function drawTape(ctx, it) {
  ctx.save();
  if (it.hid) {
    roundRect(ctx, it.x, it.y, it.w, it.h, 4);
    ctx.fillStyle = it.c; ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 6 * Math.abs(ctx.getTransform().a); ctx.shadowOffsetY = 1;
    ctx.fill(); ctx.shadowBlur = 0; ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 7;
    ctx.beginPath();
    for (let x = it.x - it.h; x < it.x + it.w + it.h; x += 22) { ctx.moveTo(x, it.y + it.h); ctx.lineTo(x + it.h, it.y); }
    ctx.stroke();
    // torn edges
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (let y = it.y; y < it.y + it.h; y += 8) { ctx.fillRect(it.x, y, 2, 4); ctx.fillRect(it.x + it.w - 2, y + 4, 2, 4); }
  } else {
    roundRect(ctx, it.x, it.y, it.w, it.h, 4);
    ctx.globalAlpha = 0.12; ctx.fillStyle = it.c; ctx.fill();
    ctx.globalAlpha = 0.7; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.5; ctx.strokeStyle = it.c; ctx.stroke();
  }
  ctx.restore();
}
function drawItem(ctx, it, paper) {
  if (it.t === 's') drawStroke(ctx, it, paper);
  else if (it.t === 'x') drawText(ctx, it);
  else if (it.t === 'tape') drawTape(ctx, it);
  else if (it.t === 'k') { ctx.font = `${it.w * 0.86}px ${EMOJI_FONT}`; ctx.textBaseline = 'top'; ctx.fillStyle = '#000'; ctx.fillText(it.e, it.x, it.y + it.w * 0.04); }
  else if (it.t === 'i') {
    const im = getImg(it.src);
    if (im) ctx.drawImage(im, it.x, it.y, it.w, it.h);
    else { ctx.fillStyle = 'rgba(127,127,127,.15)'; ctx.fillRect(it.x, it.y, it.w, it.h); }
  }
}

/* ---------- templates ---------- */
const tplCache = new Map();
function templatePaths(tpl, h) {
  const key = tpl + ':' + h;
  let c = tplCache.get(key);
  if (c) return c;
  const lines = new Path2D(), dots = new Path2D(), margin = new Path2D();
  if (tpl === 'lined' || tpl === 'narrow' || tpl === 'cornell') {
    const gap = tpl === 'narrow' ? 28 : 36, top = tpl === 'cornell' ? 130 : 120;
    const bottom = tpl === 'cornell' ? h - 250 : h - 50;
    const left = tpl === 'cornell' ? 0 : 0;
    for (let y = top; y <= bottom; y += gap) { lines.moveTo(left, y); lines.lineTo(PAGE_W, y); }
    if (tpl === 'cornell') {
      margin.moveTo(280, 60); margin.lineTo(280, h - 250);
      margin.moveTo(0, h - 250); margin.lineTo(PAGE_W, h - 250);
      margin.moveTo(0, 90); margin.lineTo(PAGE_W, 90);
    } else { margin.moveTo(110, 0); margin.lineTo(110, h); }
  } else if (tpl === 'grid') {
    const g = 31.25;
    for (let x = g; x < PAGE_W; x += g) { lines.moveTo(x, 0); lines.lineTo(x, h); }
    for (let y = g; y < h; y += g) { lines.moveTo(0, y); lines.lineTo(PAGE_W, y); }
  } else if (tpl === 'dot') {
    const g = 31.25;
    for (let x = g; x < PAGE_W; x += g) for (let y = g; y < h; y += g) { dots.moveTo(x + 1.5, y); dots.arc(x, y, 1.5, 0, Math.PI * 2); }
  } else if (tpl === 'music') {
    const sp = 11, block = 5 * sp + 64;
    for (let y0 = 100; y0 + 4 * sp < h - 50; y0 += block)
      for (let k = 0; k < 5; k++) { lines.moveTo(70, y0 + k * sp); lines.lineTo(PAGE_W - 70, y0 + k * sp); }
  }
  c = { lines, dots, margin };
  tplCache.set(key, c);
  return c;
}
function drawTemplate(ctx, tpl, paperKey, h, lw = 1) {
  if (!tpl || tpl === 'blank') return;
  const paper = PAPERS[paperKey] || PAPERS.white, T = templatePaths(tpl, h);
  ctx.save();
  ctx.lineWidth = (tpl === 'grid' ? 0.9 : 1.2) * lw;
  ctx.strokeStyle = paper.line; ctx.stroke(T.lines);
  ctx.fillStyle = paper.dot; if (lw > 1) { ctx.save(); ctx.lineWidth = 2 * lw; ctx.strokeStyle = paper.dot; ctx.stroke(T.dots); ctx.restore(); } ctx.fill(T.dots);
  ctx.strokeStyle = paper.margin; ctx.lineWidth = 1.4 * lw; ctx.stroke(T.margin);
  ctx.restore();
}

/* Renders a whole page (background + items) into a ctx already scaled to page units. */
function drawPageContent(ctx, page, bgImage, view, skip, fade) {
  const paper = PAPERS[page.paper] || PAPERS.white;
  ctx.fillStyle = paper.bg; ctx.fillRect(0, 0, PAGE_W, page.h);
  if (bgImage) ctx.drawImage(bgImage, 0, 0, PAGE_W, page.h);
  drawTemplate(ctx, page.template, page.paper, page.h);
  // two passes: highlighter sits underneath ink, like a real highlighter on paper
  for (let pass = 0; pass < 2; pass++) for (const it of page.items) {
    if ((it.tool === 'hl') !== (pass === 0)) continue;
    if (skip && skip.has(it)) continue;
    if (view) {
      const b = itemBB(it);
      if (b[2] < view[0] || b[0] > view[2] || b[3] < view[1] || b[1] > view[3]) continue;
    }
    if (fade && fade(it)) { ctx.save(); ctx.globalAlpha = 0.16; drawItem(ctx, it, page.paper); ctx.restore(); }
    else drawItem(ctx, it, page.paper);
  }
}

/* ---------- item transforms ---------- */
function transformItem(it, fn, k) {
  if (it.t === 's') {
    const P = it.pts.slice();
    for (let i = 0; i < P.length; i += 3) { const q = fn(P[i], P[i + 1]); P[i] = Math.round(q[0] * 100) / 100; P[i + 1] = Math.round(q[1] * 100) / 100; }
    return computeBB({ ...it, pts: P, w: it.w * k });
  }
  const q = fn(it.x, it.y);
  if (it.t === 'x') return { ...it, x: q[0], y: q[1], w: it.w * k, fs: it.fs * k };
  if (it.t === 'k') return { ...it, x: q[0], y: q[1], w: it.w * k };
  return { ...it, x: q[0], y: q[1], w: it.w * k, h: it.h * k };
}

/* ---------- erasing ---------- */
function bbHit(bb, x, y, r) { return x + r >= bb[0] && x - r <= bb[2] && y + r >= bb[1] && y - r <= bb[3]; }
function strokeHit(it, x, y, r) {
  const P = it.pts, n = P.length / 3;
  if (n === 1) return Math.hypot(P[0] - x, P[1] - y) <= r;
  for (let i = 0; i < n - 1; i++) if (distSeg(x, y, P[i * 3], P[i * 3 + 1], P[i * 3 + 3], P[i * 3 + 4]) <= r) return true;
  return false;
}
/* Returns a new items array (or null if nothing changed). */
function eraseItems(items, x, y, r, mode, hlOnly) {
  let changed = false; const out = [];
  for (const it of items) {
    if (it.t !== 's') {
      // "Erase by line" also removes stickers, text boxes, images and tape it touches (like Samsung Notes)
      if (mode === 'stroke' && !hlOnly) {
        const b = itemBB(it);
        if (x + r >= b[0] && x - r <= b[2] && y + r >= b[1] && y - r <= b[3]) { changed = true; continue; }
      }
      out.push(it); continue;
    }
    if (hlOnly && it.tool !== 'hl') { out.push(it); continue; }
    if (!bbHit(it.bb, x, y, r + it.w)) { out.push(it); continue; }
    const rr = r + (it.tool === 'hl' ? it.w / 2 : it.w * 0.35);
    if (!strokeHit(it, x, y, rr)) { out.push(it); continue; }
    changed = true;
    if (mode === 'stroke') continue;
    // area eraser: add points along long segments so fast strokes are cut exactly, then split
    const P = it.pts, n = P.length / 3, D = [], step = Math.max(0.8, rr / 3);
    for (let i = 0; i < n; i++) {
      if (i) {
        const ax = P[i * 3 - 3], ay = P[i * 3 - 2], ap = P[i * 3 - 1], bx = P[i * 3], by = P[i * 3 + 1], bp = P[i * 3 + 2];
        const k = Math.floor(Math.hypot(bx - ax, by - ay) / step);
        for (let j = 1; j < k; j++) { const t = j / k; D.push(ax + (bx - ax) * t, ay + (by - ay) * t, ap + (bp - ap) * t); }
      }
      D.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
    }
    let run = [];
    const flush = () => { if (run.length >= 6) { const s2 = makeStroke(it.tool, it.st, it.c, it.w, run); if (it.rec) { s2.rec = it.rec; s2.rt = it.rt; } out.push(s2); } run = []; };
    for (let i = 0; i < D.length; i += 3) {
      if (Math.hypot(D[i] - x, D[i + 1] - y) <= rr) flush();
      else run.push(D[i], D[i + 1], D[i + 2]);
    }
    flush();
  }
  return changed ? out : null;
}

/* ---------- shape recognition (hold the pen still at the end of a stroke) ---------- */
function rdp(pts, eps) { // pts: [[x,y],...]
  if (pts.length < 3) return pts.slice();
  let dmax = 0, idx = 0; const a = pts[0], b = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = distSeg(pts[i][0], pts[i][1], a[0], a[1], b[0], b[1]);
    if (d > dmax) { dmax = d; idx = i; }
  }
  if (dmax <= eps) return [a, b];
  const l = rdp(pts.slice(0, idx + 1), eps), r = rdp(pts.slice(idx), eps);
  return l.slice(0, -1).concat(r);
}
function densify(corners, step) {
  const out = [];
  for (let i = 0; i < corners.length - 1; i++) {
    const [ax, ay] = corners[i], [bx, by] = corners[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) out.push(ax + (bx - ax) * k / n, ay + (by - ay) * k / n, 0.5);
  }
  const last = corners[corners.length - 1]; out.push(last[0], last[1], 0.5);
  return out;
}
function recognizeShape(P, minSize = 0) {
  const n = P.length / 3; if (n < 6) return null;
  const pts = []; let len = 0;
  for (let i = 0; i < n; i++) {
    pts.push([P[i * 3], P[i * 3 + 1]]);
    if (i) len += Math.hypot(P[i * 3] - P[i * 3 - 3], P[i * 3 + 1] - P[i * 3 - 2]);
  }
  if (len < 25) return null;
  const s = pts[0], e = pts[n - 1], chord = Math.hypot(e[0] - s[0], e[1] - s[1]);
  // straight line
  if (chord / len > 0.94) return chord >= minSize ? { kind: 'line', pts: densify([s, e], 6) } : null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const bw = x1 - x0, bh = y1 - y0, diag = Math.hypot(bw, bh);
  if (diag < minSize) return null; // handwriting-sized strokes are never turned into shapes
  if (chord > diag * 0.3) {
    // open polyline: arrow-ish or angle — snap to straight segments if clearly piecewise
    const c = rdp(pts, diag * 0.06);
    if (c.length >= 3 && c.length <= 4) return { kind: 'poly', pts: densify(c, 6) };
    return null;
  }
  // closed shapes
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = Math.max(bw / 2, 1), ry = Math.max(bh / 2, 1);
  let ell = 0;
  for (const [x, y] of pts) ell += Math.abs(Math.hypot((x - cx) / rx, (y - cy) / ry) - 1);
  ell /= n;
  const closed = pts.concat([s]);
  let corners = rdp(closed, diag * 0.075);
  // merge first/last if near
  if (corners.length > 2 && Math.hypot(corners[0][0] - corners[corners.length - 1][0], corners[0][1] - corners[corners.length - 1][1]) < diag * 0.15) corners[corners.length - 1] = corners[0];
  const k = corners.length - 1;
  if ((k === 3 || k === 4 || k === 5) && ell > 0.07) {
    if (k === 4) {
      // near axis-aligned rectangle? snap to bbox
      let aligned = true;
      for (let i = 0; i < 4; i++) {
        const [ax, ay] = corners[i], [bx, by] = corners[i + 1];
        const ang = Math.abs(Math.atan2(by - ay, bx - ax)) % (Math.PI / 2);
        if (Math.min(ang, Math.PI / 2 - ang) > 0.22) aligned = false;
      }
      if (aligned) return { kind: 'rect', pts: densify([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], 6) };
    }
    return { kind: 'poly', pts: densify(corners, 6) };
  }
  if (ell < 0.16) {
    const out = [], N = 72;
    // start the ellipse at the user's start angle for a natural feel
    const a0 = Math.atan2((s[1] - cy) / ry, (s[0] - cx) / rx);
    for (let i = 0; i <= N; i++) { const a = a0 + i / N * Math.PI * 2; out.push(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 0.5); }
    return { kind: 'ellipse', pts: out };
  }
  return null;
}

/* ---------- minimal PDF writer (one JPEG per page) ---------- */
function buildPDF(pages /* [{jpeg:Uint8Array, pw, ph, ptW, ptH}] */) {
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  push('%PDF-1.4\n%âãÏÓ\n');
  const N = pages.length, total = 2 + N * 3;
  const obj = (id, body) => { offs[id] = len; push(`${id} 0 obj\n`); body(); push('\nendobj\n'); };
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push(`<< /Type /Pages /Count ${N} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`));
  pages.forEach((p, i) => {
    const pid = 3 + i * 3, cid = pid + 1, iid = pid + 2;
    const W = p.ptW.toFixed(2), H = p.ptH.toFixed(2);
    obj(pid, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
    const content = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    obj(cid, () => { push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`); });
    obj(iid, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${p.pw} /Height ${p.ph} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      push(p.jpeg); push('\nendstream');
    });
  });
  const xref = len;
  let x = `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= total; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  push(x + `trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}
