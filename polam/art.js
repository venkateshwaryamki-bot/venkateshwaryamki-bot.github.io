/* Polam (పొలం) — art, icons, audio and drawing helpers (shared by game.js). */
'use strict';

// ====================================================================
//  Helpers
// ====================================================================
const TW = 64, TH = 32;
const PI = Math.PI, TAU = PI * 2;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const irand = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hexA = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = a => '#' + a.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hexA(a), B = hexA(b); return toHex([lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)]); };
const shade = (h, f) => { const A = hexA(h); return toHex(A.map(v => f > 0 ? v + (255 - v) * f : v * (1 + f))); };
const fmt = n => Math.round(n).toLocaleString('en-IN');
const fmtTime = s => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s` : `${s}s`; };
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const iso = (x, y) => ({ x: (x - y) * TW / 2, y: (x + y) * TH / 2 });

// ====================================================================
//  Item & UI icon painters (all procedural)
// ====================================================================
function ellipse(c, x, y, rx, ry, fill, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); c.fillStyle = fill; c.fill(); }
function circle(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fillStyle = fill; c.fill(); }
function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function poly(c, pts, fill, stroke, lw) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); } }
function line(c, x1, y1, x2, y2, col, w) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); }
function leafAt(c, x, y, len, ang, wid, col) {
  const ca = Math.cos(ang), sa = Math.sin(ang), tx = x + ca * len, ty = y + sa * len, mx = x + ca * len * 0.5, my = y + sa * len * 0.5, nx = -sa * wid, ny = ca * wid;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx + nx, my + ny, tx, ty); c.quadraticCurveTo(mx - nx, my - ny, x, y); c.fillStyle = col; c.fill();
}
function sack(c, s, col, mouthCol) {
  ellipse(c, s * .5, s * .86, s * .3, s * .06, 'rgba(0,0,0,.18)');
  c.beginPath(); c.moveTo(s * .3, s * .3); c.quadraticCurveTo(s * .14, s * .6, s * .22, s * .82); c.quadraticCurveTo(s * .5, s * .92, s * .78, s * .82); c.quadraticCurveTo(s * .86, s * .6, s * .7, s * .3); c.closePath();
  const g = c.createLinearGradient(0, s * .3, 0, s * .9); g.addColorStop(0, shade(col, .15)); g.addColorStop(1, shade(col, -.25)); c.fillStyle = g; c.fill();
  ellipse(c, s * .5, s * .3, s * .21, s * .07, mouthCol || shade(col, -.3));
  line(c, s * .32, s * .36, s * .68, s * .36, '#8a5a2a', s * .03);
}
function bowlHeap(c, s, col) {
  ellipse(c, s * .5, s * .84, s * .34, s * .07, 'rgba(0,0,0,.2)');
  c.beginPath(); c.moveTo(s * .22, s * .52); c.quadraticCurveTo(s * .5, s * .98, s * .78, s * .52); c.closePath();
  const g = c.createLinearGradient(0, s * .5, 0, s * .85); g.addColorStop(0, '#d9a066'); g.addColorStop(1, '#8c5626'); c.fillStyle = g; c.fill();
  c.beginPath(); c.moveTo(s * .2, s * .54); c.quadraticCurveTo(s * .5, s * .1, s * .8, s * .54); c.closePath();
  const g2 = c.createRadialGradient(s * .45, s * .35, 1, s * .5, s * .5, s * .32); g2.addColorStop(0, shade(col, .35)); g2.addColorStop(1, shade(col, -.15)); c.fillStyle = g2; c.fill();
  ellipse(c, s * .5, s * .53, s * .3, s * .06, shade(col, -.2));
}
const ICONS = {
  jowar(c, s) { line(c, s * .5, s * .95, s * .5, s * .35, '#6aa33a', s * .06); leafAt(c, s * .5, s * .7, s * .3, -0.5, s * .05, '#7cbf45'); leafAt(c, s * .5, s * .6, s * .3, PI + 0.5, s * .05, '#7cbf45'); for (let i = 0; i < 14; i++) circle(c, s * (.5 + Math.sin(i * 2.3) * .1), s * (.12 + i * .017 + Math.cos(i * 1.7) * .02), s * .07, i % 2 ? '#e3c48a' : '#c79a55'); },
  maize(c, s) { ellipse(c, s * .5, s * .5, s * .15, s * .32, '#f6c63a', 0.35); for (let i = 0; i < 6; i++) line(c, s * (.36 + i * .05), s * (.25 + i * .02), s * (.42 + i * .05), s * (.78 + i * .0), 'rgba(180,120,10,.35)', s * .015); leafAt(c, s * .55, s * .9, s * .55, -1.85, s * .1, '#5ea83a'); leafAt(c, s * .45, s * .92, s * .5, -1.2, s * .09, '#7cc24a'); },
  paddy(c, s) { for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(s * .5, s * .95); c.quadraticCurveTo(s * (.5 + i * .05), s * .4, s * (.5 + i * .16), s * .2); c.strokeStyle = '#8aa83a'; c.lineWidth = s * .035; c.stroke(); for (let k = 0; k < 6; k++) ellipse(c, s * (.5 + i * .16 + (k * .012) * i), s * (.22 + k * .065), s * .035, s * .05, k % 2 ? '#e8c34a' : '#d6a82e'); } },
  groundnut(c, s) { for (const [x, y, r] of [[.38, .55, 0], [.62, .45, .6]]) { c.save(); c.translate(s * x, s * y); c.rotate(r); ellipse(c, 0, -s * .1, s * .12, s * .14, '#d9b47a'); ellipse(c, 0, s * .1, s * .12, s * .14, '#d0a868'); ellipse(c, 0, 0, s * .09, s * .05, '#d0a868'); for (let k = -2; k <= 2; k++) line(c, -s * .08, k * s * .05, s * .08, k * s * .05, 'rgba(140,90,40,.35)', 1); c.restore(); } },
  marigold(c, s) { leafAt(c, s * .5, s * .7, s * .3, 0.4, s * .08, '#4f9a32'); leafAt(c, s * .5, s * .7, s * .3, PI - 0.4, s * .08, '#4f9a32'); for (let r = 4; r >= 1; r--) for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + r; circle(c, s * .5 + Math.cos(a) * r * s * .07, s * .42 + Math.sin(a) * r * s * .06, s * .08, r % 2 ? '#f39c12' : '#f7c31b'); } circle(c, s * .5, s * .42, s * .06, '#c76a0a'); },
  cotton(c, s) { poly(c, [s * .3, s * .7, s * .5, s * .58, s * .7, s * .7, s * .5, s * .9], '#6a4526'); for (const [x, y, r] of [[.38, .45, .16], [.62, .45, .16], [.5, .32, .17], [.5, .55, .15]]) circle(c, s * x, s * y, s * r, '#fbfbf6'); circle(c, s * .45, s * .38, s * .07, '#ffffff'); ellipse(c, s * .5, s * .62, s * .2, s * .05, 'rgba(0,0,0,.07)'); },
  chilli(c, s) { for (const [dx, rot, col] of [[-.12, .3, '#c8231a'], [.1, -.2, '#e0331f']]) { c.save(); c.translate(s * (.5 + dx), s * .2); c.rotate(rot); c.beginPath(); c.moveTo(-s * .06, 0); c.quadraticCurveTo(-s * .1, s * .45, s * .1, s * .7); c.quadraticCurveTo(s * .02, s * .4, s * .07, 0); c.closePath(); c.fillStyle = col; c.fill(); line(c, -s * .02, s * .1, -s * .03, s * .4, 'rgba(255,255,255,.35)', s * .025); ellipse(c, 0, 0, s * .08, s * .04, '#3e8e3a'); line(c, 0, 0, s * .04, -s * .1, '#3e8e3a', s * .035); c.restore(); } },
  turmeric(c, s) { const col = '#d98a1c'; for (const [x, y, rx, ry, r] of [[.5, .55, .26, .1, .2], [.32, .42, .12, .07, -.8], [.66, .4, .13, .07, .9], [.45, .7, .1, .06, 1.2]]) ellipse(c, s * x, s * y, s * rx, s * ry, col, r); for (let i = 0; i < 6; i++) line(c, s * (.3 + i * .08), s * .5, s * (.31 + i * .08), s * .6, 'rgba(120,60,10,.4)', 1); circle(c, s * .55, s * .55, s * .05, '#f2b41e'); },
  sugarcane(c, s) { for (const [x, col] of [[.38, '#7a4a6a'], [.52, '#8c5a3a'], [.64, '#6a3a5a']]) { line(c, s * x, s * .95, s * (x + .04), s * .2, col, s * .09); for (let k = 0; k < 5; k++) line(c, s * (x - .04), s * (.3 + k * .14), s * (x + .07), s * (.3 + k * .14), 'rgba(255,255,255,.4)', s * .02); } leafAt(c, s * .55, s * .22, s * .35, -0.6, s * .05, '#6aa33a'); leafAt(c, s * .45, s * .22, s * .35, PI + 0.6, s * .05, '#7cbf45'); },
  egg(c, s) { for (const [x, y] of [[.36, .58], [.64, .58], [.5, .42]]) { ellipse(c, s * x, s * (y + .02), s * .15, s * .19, 'rgba(0,0,0,.12)'); ellipse(c, s * x, s * y, s * .14, s * .18, '#f1dcc0'); ellipse(c, s * (x - .04), s * (y - .06), s * .04, s * .06, '#fff7ea'); } },
  milk(c, s) { const g = c.createLinearGradient(s * .2, 0, s * .8, 0); g.addColorStop(0, '#9aa3ad'); g.addColorStop(.4, '#eef2f5'); g.addColorStop(1, '#7d8792'); c.fillStyle = g; c.beginPath(); c.moveTo(s * .32, s * .3); c.quadraticCurveTo(s * .14, s * .62, s * .3, s * .86); c.lineTo(s * .7, s * .86); c.quadraticCurveTo(s * .86, s * .62, s * .68, s * .3); c.closePath(); c.fill(); ellipse(c, s * .5, s * .28, s * .2, s * .07, '#c4ccd4'); ellipse(c, s * .5, s * .28, s * .15, s * .045, '#fffdf8'); },
  wool(c, s) { for (const [x, y, r] of [[.32, .55, .16], [.5, .45, .2], [.68, .55, .16], [.42, .66, .14], [.6, .66, .14]]) { circle(c, s * x, s * y, s * r, '#e8dfcf'); circle(c, s * (x - .04), s * (y - .04), s * r * .5, '#f7f1e6'); } },
  rice(c, s) { sack(c, s, '#f1e7d0', '#fffaf0'); for (let i = 0; i < 9; i++) ellipse(c, s * (.36 + (i % 3) * .1 + (i > 5 ? .03 : 0)), s * (.27 + Math.floor(i / 3) * .02), s * .02, s * .012, '#fff'); poly(c, [s * .4, s * .55, s * .6, s * .55, s * .6, s * .68, s * .4, s * .68], '#3e8e3a'); },
  ghee(c, s) { const g = c.createRadialGradient(s * .4, s * .45, 2, s * .5, s * .6, s * .35); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#b8780e'); c.fillStyle = g; c.beginPath(); c.arc(s * .5, s * .6, s * .3, 0, TAU); c.fill(); rrect(c, s * .36, s * .2, s * .28, s * .14, s * .04); c.fillStyle = '#c98f1c'; c.fill(); ellipse(c, s * .5, s * .2, s * .16, s * .05, '#ffd35a'); ellipse(c, s * .4, s * .5, s * .06, s * .1, 'rgba(255,255,255,.45)'); },
  chillipowder(c, s) { bowlHeap(c, s, '#c8231a'); },
  turmericpowder(c, s) { bowlHeap(c, s, '#f2b41e'); },
  gongadi(c, s) { rrect(c, s * .15, s * .3, s * .7, s * .45, s * .1); c.fillStyle = '#3b3632'; c.fill(); for (const y of [.42, .62]) line(c, s * .17, s * y, s * .83, s * y, '#efe6d6', s * .04); ellipse(c, s * .82, s * .52, s * .08, s * .22, '#2a2622'); ellipse(c, s * .82, s * .52, s * .04, s * .1, '#5a524a'); },
  saree(c, s) { rrect(c, s * .14, s * .28, s * .72, s * .5, s * .1); c.fillStyle = '#b0204a'; c.fill(); c.save(); c.clip(); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) poly(c, [s * (.18 + i * .13), s * (.36 + j * .12), s * (.22 + i * .13), s * (.31 + j * .12), s * (.26 + i * .13), s * (.36 + j * .12), s * (.22 + i * .13), s * (.41 + j * .12)], j % 2 ? '#f2b41e' : '#26337a'); c.restore(); line(c, s * .14, s * .72, s * .86, s * .72, '#f2b41e', s * .06); },
  jaggery(c, s) { poly(c, [s * .2, s * .45, s * .5, s * .3, s * .8, s * .45, s * .5, s * .6], '#c98a3a'); poly(c, [s * .2, s * .45, s * .5, s * .6, s * .5, s * .85, s * .2, s * .7], '#8a5420'); poly(c, [s * .8, s * .45, s * .5, s * .6, s * .5, s * .85, s * .8, s * .7], '#a8662a'); circle(c, s * .45, s * .43, s * .03, '#e0a85a'); circle(c, s * .58, s * .47, s * .025, '#e0a85a'); },
  sarvapindi(c, s) { ellipse(c, s * .5, s * .62, s * .38, s * .14, 'rgba(0,0,0,.15)'); ellipse(c, s * .5, s * .55, s * .38, s * .3, '#c98a3a'); ellipse(c, s * .5, s * .53, s * .32, s * .24, '#dda25a'); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4; circle(c, s * (.5 + Math.cos(a) * .17), s * (.53 + Math.sin(a) * .12), s * .04, '#a8662a'); } for (let i = 0; i < 9; i++) circle(c, s * (.3 + Math.random() * .4), s * (.4 + Math.random() * .25), s * .015, '#3e8e3a'); },
  // tools
  t_sickle(c, s) { c.beginPath(); c.arc(s * .52, s * .44, s * .3, PI * 1.05, PI * 2.15); c.arc(s * .58, s * .4, s * .2, PI * 2.1, PI * 1.12, true); c.closePath(); const g = c.createLinearGradient(0, s * .1, 0, s * .6); g.addColorStop(0, '#f1f4f6'); g.addColorStop(1, '#8a96a2'); c.fillStyle = g; c.fill(); line(c, s * .26, s * .56, s * .18, s * .9, '#8a5420', s * .1); line(c, s * .24, s * .6, s * .2, s * .7, '#c98a3a', s * .04); },
  t_plough(c, s) { line(c, s * .2, s * .2, s * .62, s * .66, '#8a5420', s * .08); line(c, s * .62, s * .66, s * .86, s * .7, '#6b3f16', s * .08); poly(c, [s * .55, s * .62, s * .75, s * .62, s * .9, s * .8, s * .58, s * .76], '#9aa5b0'); line(c, s * .12, s * .26, s * .3, s * .14, '#c98a3a', s * .07); },
  t_water(c, s) { const g = c.createLinearGradient(0, s * .3, 0, s * .85); g.addColorStop(0, '#6fc3ff'); g.addColorStop(1, '#1f6aa8'); c.fillStyle = g; rrect(c, s * .22, s * .38, s * .46, s * .44, s * .08); c.fill(); line(c, s * .66, s * .5, s * .9, s * .28, '#1f6aa8', s * .08); ellipse(c, s * .9, s * .27, s * .06, s * .04, '#1f6aa8'); c.beginPath(); c.arc(s * .45, s * .38, s * .16, PI, 0); c.strokeStyle = '#174f7e'; c.lineWidth = s * .06; c.stroke(); ellipse(c, s * .33, s * .52, s * .04, s * .1, 'rgba(255,255,255,.45)'); for (const [x, y] of [[.92, .42], [.86, .52]]) ellipse(c, s * x, s * y, s * .025, s * .04, '#6fc3ff'); },
  t_compost(c, s) { sack(c, s, '#7a5a3a', '#3a2615'); leafAt(c, s * .5, s * .62, s * .2, -2.2, s * .06, '#7cbf45'); leafAt(c, s * .5, s * .62, s * .2, -0.9, s * .06, '#5ea83a'); },
  // rail
  r_orders(c, s) { rrect(c, s * .2, s * .14, s * .6, s * .76, s * .08); c.fillStyle = '#c98a3a'; c.fill(); rrect(c, s * .26, s * .22, s * .48, s * .62, s * .04); c.fillStyle = '#fffaf0'; c.fill(); rrect(c, s * .38, s * .08, s * .24, s * .12, s * .04); c.fillStyle = '#8c5626'; c.fill(); for (let i = 0; i < 4; i++) { circle(c, s * .34, s * (.34 + i * .13), s * .03, i < 2 ? '#3f9a35' : '#d9c29a'); line(c, s * .42, s * (.34 + i * .13), s * .66, s * (.34 + i * .13), '#a88a66', s * .04); } },
  r_market(c, s) { rrect(c, s * .16, s * .46, s * .68, s * .42, s * .04); c.fillStyle = '#c98a3a'; c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(s * (.1 + i * .2), s * .22); c.lineTo(s * (.3 + i * .2), s * .22); c.lineTo(s * (.3 + i * .2), s * .44); c.arc(s * (.2 + i * .2), s * .44, s * .1, 0, PI); c.closePath(); c.fillStyle = i % 2 ? '#fff3d6' : '#d9412b'; c.fill(); } circle(c, s * .36, s * .68, s * .09, '#f2b41e'); circle(c, s * .58, s * .7, s * .08, '#3f9a35'); circle(c, s * .7, s * .66, s * .06, '#d9412b'); },
  r_shop(c, s) { poly(c, [s * .5, s * .12, s * .9, s * .44, s * .1, s * .44], '#d9412b'); rrect(c, s * .2, s * .42, s * .6, s * .46, s * .03); c.fillStyle = '#f5ecd9'; c.fill(); rrect(c, s * .42, s * .6, s * .16, s * .28, s * .02); c.fillStyle = '#26337a'; c.fill(); circle(c, s * .78, s * .74, s * .17, '#3f9a35'); line(c, s * .78, s * .66, s * .78, s * .82, '#fff', s * .06); line(c, s * .7, s * .74, s * .86, s * .74, '#fff', s * .06); },
  r_godown(c, s) { poly(c, [s * .1, s * .42, s * .5, s * .14, s * .9, s * .42], '#7d8792'); rrect(c, s * .16, s * .4, s * .68, s * .5, s * .02); c.fillStyle = '#e0b46a'; c.fill(); rrect(c, s * .3, s * .52, s * .4, s * .38, s * .02); c.fillStyle = '#8c5626'; c.fill(); line(c, s * .3, s * .52, s * .7, s * .9, '#c98a3a', s * .04); line(c, s * .7, s * .52, s * .3, s * .9, '#c98a3a', s * .04); },
  r_gear(c, s) { c.save(); c.translate(s / 2, s / 2); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); rrect(c, -s * .08, -s * .42, s * .16, s * .2, s * .03); c.fillStyle = '#7a5a40'; c.fill(); } circle(c, 0, 0, s * .3, '#7a5a40'); circle(c, 0, 0, s * .12, '#f6e6c4'); c.restore(); },
};
const ICON_CACHE = {};
function icon(id, size = 64) {
  const key = id + size; if (ICON_CACHE[key]) return ICON_CACHE[key];
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); if (ICONS[id]) ICONS[id](g, size);
  ICON_CACHE[key] = c; return c;
}
const iconURL = id => icon(id, 96).toDataURL();
function paintInto(canvas, id) { const r = 96; canvas.width = canvas.height = r; const g = canvas.getContext('2d'); g.clearRect(0, 0, r, r); g.drawImage(icon(id, r), 0, 0); }
const iconTag = (id, cls = 'ic') => `<canvas class="${cls}" data-icon="${id}"></canvas>`;
function hydrateIcons(root) { root.querySelectorAll('canvas[data-icon]').forEach(c => paintInto(c, c.dataset.icon)); }

// ====================================================================
//  Audio — small synth, ambient drone in Mohanam raga
// ====================================================================
const AU = { ctx: null };
function audioInit() {
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume(); return; }
  try {
    const A = AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    AU.master = A.createGain(); AU.master.gain.value = 0.7; AU.master.connect(A.destination);
    const buf = A.createBuffer(1, A.sampleRate * 2, A.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    AU.noise = buf;
    const src = A.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    AU.rain = A.createGain(); AU.rain.gain.value = 0;
    src.connect(f).connect(AU.rain).connect(AU.master); src.start();
    AU.music = A.createGain(); AU.music.gain.value = 0; AU.music.connect(AU.master);
    // tanpura-like drone: Sa, Pa, Sa'
    [146.83, 220, 293.66].forEach((fr, i) => {
      const o = A.createOscillator(), g = A.createGain(), lfo = A.createOscillator(), lg = A.createGain();
      o.type = 'triangle'; o.frequency.value = fr; g.gain.value = [0.05, 0.03, 0.025][i];
      lfo.frequency.value = 0.08 + i * 0.05; lg.gain.value = g.gain.value * 0.6; lfo.connect(lg).connect(g.gain);
      o.connect(g).connect(AU.music); o.start(); lfo.start();
    });
  } catch (e) { AU.ctx = null; }
}
function tone(f, dur, type = 'sine', vol = 0.15, slide = 0, delay = 0, dest) {
  if (!AU.ctx || (!dest && !S.settings.sfx)) return;
  const A = AU.ctx, t = A.currentTime + delay, o = A.createOscillator(), g = A.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest || AU.master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, freq, vol, type = 'bandpass') {
  if (!AU.ctx || !S.settings.sfx) return;
  const A = AU.ctx, t = A.currentTime, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain();
  s.buffer = AU.noise; f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(AU.master); s.start(t, Math.random()); s.stop(t + dur);
}
const SFX = {
  tap: () => tone(700, 0.05, 'triangle', 0.08),
  till: () => { noise(0.14, 300, 0.4); tone(110, 0.1, 'sine', 0.12, 0.6); },
  plant: () => tone(500, 0.09, 'sine', 0.12, 1.6),
  water: () => noise(0.3, 2200, 0.15),
  harvest: () => { tone(784, 0.08, 'triangle', 0.13); tone(1175, 0.12, 'triangle', 0.11, 1, 0.06); },
  coin: () => { tone(1568, 0.06, 'square', 0.04); tone(2093, 0.14, 'square', 0.035, 1, 0.06); },
  error: () => tone(170, 0.18, 'sawtooth', 0.06, 0.7),
  open: () => { tone(520, 0.06, 'sine', 0.08, 1.5); },
  level: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, 1, i * 0.09)),
  cluck: () => { tone(900, 0.05, 'square', 0.04, 1.4); tone(800, 0.06, 'square', 0.04, 1.3, 0.08); },
  moo: () => tone(140, 0.6, 'sawtooth', 0.05, 0.8),
  baa: () => { tone(420, 0.35, 'sawtooth', 0.035, 0.9); },
  build: () => { [0, 0.12, 0.24].forEach(d => { setTimeout(() => noise(0.08, 800, 0.3), d * 1000); }); tone(392, 0.3, 'triangle', 0.1, 1.5, 0.3); },
  thunder: () => noise(1.6, 120, 0.6, 'lowpass'),
};
const MOHANAM = [293.66, 330.63, 367.08, 440.0, 489.43, 587.33, 660.0, 734.16];
let melodyIdx = 3, melodyT = 0;
function musicTick(dt) {
  if (!AU.ctx) return;
  const want = S.settings.music ? 1 : 0;
  AU.music.gain.value = lerp(AU.music.gain.value, want * 0.55, Math.min(1, dt * 2));
  const rainTarget = (S.weather === 'rain' || S.weather === 'storm') && S.settings.sfx ? (S.weather === 'storm' ? 0.22 : 0.13) : 0;
  AU.rain.gain.value = lerp(AU.rain.gain.value, rainTarget, Math.min(1, dt * 1.5));
  if (!S.settings.music) return;
  melodyT -= dt;
  if (melodyT <= 0) {
    melodyT = pick([0.45, 0.45, 0.9, 0.9, 1.35, 2.2]);
    if (Math.random() < 0.82) {
      melodyIdx = clamp(melodyIdx + pick([-2, -1, -1, 1, 1, 2, 0]), 0, MOHANAM.length - 1);
      const f = MOHANAM[melodyIdx], A = AU.ctx, t = A.currentTime, o = A.createOscillator(), g = A.createGain(), v = A.createOscillator(), vg = A.createGain();
      o.type = 'sine'; o.frequency.value = f; v.frequency.value = 5.2; vg.gain.value = f * 0.006; v.connect(vg).connect(o.frequency);
      const d = melodyT * 1.3 + 0.3;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(AU.music); o.start(t); v.start(t); o.stop(t + d + 0.1); v.stop(t + d + 0.1);
    }
  }
  // birds by day, crickets by night
  if (S.settings.sfx && Math.random() < dt * 0.25) {
    const L = daylight();
    if (L > 0.6 && S.weather !== 'rain' && S.weather !== 'storm') { const b = rand(2200, 3400); for (let i = 0; i < irand(2, 4); i++) tone(b * rand(0.9, 1.1), 0.07, 'sine', 0.025, rand(1.2, 1.5), i * 0.11); }
    else if (L < 0.3) for (let i = 0; i < 3; i++) tone(4200, 0.03, 'square', 0.006, 1, i * 0.06);
  }
}

// ====================================================================
//  Effects: particles, floating text, world events
// ====================================================================
const parts = [], floats = [], carts = [], birds = [];
let clouds = [];
function burst(wx, wy, n, colors, opt = {}) {
  for (let i = 0; i < n; i++) parts.push({ x: wx, y: wy, vx: rand(-1, 1) * (opt.spread || 40), vy: rand(-1.2, -0.3) * (opt.up || 60), g: opt.grav ?? 140, life: 0, max: rand(0.5, 1) * (opt.life || 1), c: pick(colors), r: rand(1.2, 2.6) * (opt.size || 1), shape: opt.shape || 'dot' });
}
function floatText(wx, wy, text, iconId, color = '#fff') { floats.push({ x: wx, y: wy, text, icon: iconId, color, life: 0 }); }
function tileCenter(x, y) { const p = iso(x + 0.5, y + 0.5); return p; }

// ====================================================================
//  Rendering — plants
// ====================================================================
const JIT = []; { const R = mulberry(3); for (let i = 0; i < 64 * 9; i++) JIT.push([R() - 0.5, R() - 0.5, R()]); }
const PLANT_UV = []; for (let v = 0; v < 3; v++) for (let u = 0; u < 3; u++) PLANT_UV.push([0.2 + u * 0.3, 0.2 + v * 0.3]);
function drawPlant(c, id, x, y, g, sway, j) {
  if (g < 0.12) { // sprout
    const h = 2 + g * 20; line(c, x, y, x, y - h, '#5fae3c', 1); leafAt(c, x, y - h, 2.6, -0.4 + sway * 0.2, 1, '#7cc24a'); leafAt(c, x, y - h, 2.6, PI + 0.4 + sway * 0.2, 1, '#7cc24a'); return;
  }
  const ready = g >= 1;
  switch (id) {
    case 'paddy': {
      const h = 5 + 13 * g, col = mix('#4f9f35', '#d4b23a', smooth(0.7, 1, g));
      for (let k = -2; k <= 2; k++) { const a = -PI / 2 + k * 0.26 + sway * 0.18; line(c, x, y, x + Math.cos(a) * h, y + Math.sin(a) * h, col, 1.2); }
      if (g > 0.75) for (const k of [-1, 1]) { const a = -PI / 2 + k * 0.3 + sway * 0.2, tx = x + Math.cos(a) * h, ty = y + Math.sin(a) * h; for (let n = 0; n < 4; n++) circle(c, tx + k * n * 0.9, ty + n * 1.4, 1, ready ? '#f0cc4a' : '#c9c06a'); }
      break;
    }
    case 'maize': case 'jowar': {
      const h = 6 + (id === 'maize' ? 20 : 22) * g, lean = sway * 3, tx = x + lean, ty = y - h;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - h * 0.6, tx, ty); c.strokeStyle = id === 'maize' ? '#4f9a32' : '#6a9a35'; c.lineWidth = 1.8; c.stroke();
      const lc = id === 'maize' ? '#62b03d' : '#7aac40';
      for (let k = 1; k <= 3; k++) { const f = k / 4; leafAt(c, lerp(x, tx, f), lerp(y, ty, f), 4 + 6 * g, (k % 2 ? -0.35 : PI + 0.35) + sway * 0.2 + (k % 2 ? 0.5 : -0.5) * (1 - g), 1.3, lc); }
      if (id === 'maize') { if (g > 0.55) { ellipse(c, lerp(x, tx, 0.55) + 2, lerp(y, ty, 0.55), 1.8, 3.6, ready ? '#f6c63a' : '#9fcf6a', 0.4); } if (g > 0.7) for (let k = -1; k <= 1; k++) line(c, tx, ty, tx + k * 2.5, ty - 3, '#c9a44a', 0.8); }
      else if (g > 0.6) { for (let n = 0; n < 5; n++) circle(c, tx + Math.sin(n * 2.1) * 1.3, ty - 1 - n * 0.9, 1.6, ready ? (n % 2 ? '#b5793a' : '#c98d4a') : '#a9b96a'); }
      break;
    }
    case 'groundnut': {
      const r = 1.5 + 0.6 * g, h = 2 + 4 * g;
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; circle(c, x + Math.cos(a) * 3.2 * g + sway, y - h + Math.sin(a) * 1.8 * g, r, k % 2 ? '#6cb33f' : '#58a034'); }
      if (g > 0.5 && g < 1) circle(c, x + 1, y - h - 1, 0.9, '#f7d33a');
      if (ready) { ellipse(c, x - 3, y + 1, 1.6, 1, '#d9b47a'); ellipse(c, x + 3, y + 1.4, 1.6, 1, '#d0a868'); }
      break;
    }
    case 'cotton': case 'chilli': case 'marigold': {
      const big = id === 'cotton' ? 1 : id === 'chilli' ? 0.8 : 0.7, h = (3 + 9 * g) * big;
      line(c, x, y, x + sway, y - h * 0.6, '#5a6a2a', 1);
      const lc = id === 'cotton' ? '#3f7f2e' : id === 'chilli' ? '#3f8f32' : '#4f9a32';
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + j * 3; ellipse(c, x + sway + Math.cos(a) * 3.4 * g * big, y - h * 0.65 + Math.sin(a) * 2.2 * g, 2.3 * big + g, 1.6 * big + g * 0.5, k % 2 ? lc : shade(lc, 0.15)); }
      circle(c, x + sway, y - h * 0.8, 2.2 * big + g, shade(lc, 0.1));
      if (id === 'cotton' && g > 0.65) for (let k = 0; k < (ready ? 4 : 2); k++) { const a = k * 1.7 + j; circle(c, x + sway + Math.cos(a) * 3.5, y - h * 0.7 + Math.sin(a) * 2, ready ? 2.2 : 1.4, ready ? '#ffffff' : '#9fbf6a'); }
      if (id === 'chilli' && g > 0.6) for (let k = 0; k < 4; k++) { const a = k * 1.6 + j, cx = x + sway + Math.cos(a) * 3.6, cy = y - h * 0.6 + Math.sin(a) * 1.6; line(c, cx, cy, cx + 0.6, cy + 3.4, ready ? '#d42a1e' : (g > 0.85 ? '#e0701e' : '#3a9a2a'), 1.4); }
      if (id === 'marigold' && g > 0.5) for (let k = 0; k < (ready ? 5 : 3); k++) { const a = k * 1.3 + j, cx = x + sway + Math.cos(a) * 3.2, cy = y - h * 0.75 + Math.sin(a) * 1.8; circle(c, cx, cy, ready ? 2.2 : 1.2, k % 2 ? '#f39c12' : '#f7c31b'); if (ready) circle(c, cx, cy, 0.8, '#c76a0a'); }
      break;
    }
    case 'turmeric': {
      const l = 4 + 11 * g, col = ready ? '#a9b64a' : '#4caf50';
      for (let k = -1; k <= 1; k++) leafAt(c, x, y, l, -PI / 2 + k * 0.42 + sway * 0.15, 2 + g, k ? col : shade(col, 0.12));
      if (ready) { ellipse(c, x - 2, y + 0.5, 2, 1, '#e08a1c'); ellipse(c, x + 2, y + 1, 1.6, 0.9, '#d98a1c'); }
      break;
    }
    case 'sugarcane': {
      const h = 8 + 28 * g, col = ready ? '#8a4a6a' : mix('#7aa83a', '#8a5a5a', smooth(0.6, 1, g));
      for (const dx of [-1.6, 1.6]) {
        const tx = x + dx + sway * 4, ty = y - h * (dx > 0 ? 1 : 0.9);
        line(c, x + dx, y, tx, ty, col, 1.9);
        if (g > 0.3) for (let n = 1; n < 4; n++) { const f = n / 4; line(c, lerp(x + dx, tx, f) - 1.2, lerp(y, ty, f), lerp(x + dx, tx, f) + 1.2, lerp(y, ty, f), 'rgba(255,255,255,.35)', 0.8); }
        leafAt(c, tx, ty, 6 + 4 * g, -0.4 + sway * 0.3, 1.2, '#6aa33a'); leafAt(c, tx, ty, 6 + 4 * g, PI + 0.4 + sway * 0.3, 1.2, '#7cbf45'); leafAt(c, tx, ty, 5, -PI / 2 + sway * 0.3, 1, '#7cbf45');
      }
      break;
    }
  }
}

// ====================================================================
//  Rendering — buildings & props
// ====================================================================
function quad(c, a, b, d, e, fill) { poly(c, [a.x, a.y, b.x, b.y, d.x, d.y, e.x, e.y], fill); }
const up = (p, h) => ({ x: p.x, y: p.y - h });
function isoBox(c, x, y, w, d, h, top, left, right, z = 0) {
  const A = up(iso(x, y), z), B = up(iso(x + w, y), z), C = up(iso(x + w, y + d), z), D = up(iso(x, y + d), z);
  quad(c, D, C, up(C, h), up(D, h), left);
  quad(c, C, B, up(B, h), up(C, h), right);
  if (top) quad(c, up(A, h), up(B, h), up(C, h), up(D, h), top);
  return { A, B, C, D };
}
function gableRoof(c, x, y, w, d, h, rh, o, col, endCol) {
  const R1 = up(iso(x - o, y + d / 2), h + rh), R2 = up(iso(x + w + o, y + d / 2), h + rh);
  const b1 = up(iso(x - o, y - o), h), b2 = up(iso(x + w + o, y - o), h), f1 = up(iso(x - o, y + d + o), h), f2 = up(iso(x + w + o, y + d + o), h);
  quad(c, b1, b2, R2, R1, shade(col, -0.25));
  poly(c, [b2.x, b2.y, f2.x, f2.y, R2.x, R2.y], endCol || shade(col, -0.1));
  quad(c, f1, f2, R2, R1, col);
  // tile rows
  c.save(); c.globalAlpha = 0.25;
  for (let k = 1; k < 7; k++) { const t = k / 7; line(c, lerp(f1.x, R1.x, t), lerp(f1.y, R1.y, t), lerp(f2.x, R2.x, t), lerp(f2.y, R2.y, t), '#3a1408', 1); }
  for (let k = 1; k < 10; k++) { const t = k / 10; line(c, lerp(f1.x, f2.x, t), lerp(f1.y, f2.y, t), lerp(R1.x, R2.x, t), lerp(R1.y, R2.y, t), '#3a1408', 0.6); }
  c.restore();
  line(c, R1.x, R1.y, R2.x, R2.y, shade(col, -0.4), 2.2);
  line(c, f1.x, f1.y, f2.x, f2.y, shade(col, -0.35), 1.5);
}
// a point on the left (+y) face: u along x [0..w], v height
const onLeft = (x, y, d, u, v) => up(iso(x + u, y + d), v);
const onRight = (x, y, w, u, v) => up(iso(x + w, y + u), v);
function faceRect(c, p, wdx, h, fill, side) { // parallelogram on a face starting at p width wdx tiles
  const dir = side === 'L' ? { x: TW / 2, y: TH / 2 } : { x: TW / 2, y: -TH / 2 };
  const q = { x: p.x + dir.x * wdx, y: p.y + dir.y * wdx };
  quad(c, p, q, up(q, h), up(p, h), fill);
}
function windowGlow(c, p, wdx, h, side, lit) {
  faceRect(c, p, wdx, h, '#2a1a10', side);
  if (lit > 0.02) { c.save(); c.globalAlpha = lit; faceRect(c, p, wdx, h, '#ffcf6a', side); c.restore(); }
}
const LIGHTS = [];
function drawHouse(c, b, night) {
  const { x, y } = b;
  ellipse(c, iso(x + 1, y + 1).x, iso(x + 1, y + 1).y + 6, 70, 30, 'rgba(0,0,0,.15)');
  // plinth
  isoBox(c, x - 0.1, y - 0.1, 2.2, 2.2, 5, '#cbb8a0', '#a8927a', '#958068');
  isoBox(c, x, y, 2, 2, 34, null, '#f6efe2', '#e4d8c4', 5);
  // ochre band at base
  isoBox(c, x, y, 2, 2, 7, null, '#d0753a', '#b8622e', 5);
  // door on left face, windows
  const dp = onLeft(x, y, 2, 0.8, 12); faceRect(c, dp, 0.4, 22, '#26337a', 'L'); faceRect(c, onLeft(x, y, 2, 0.84, 12), 0.32, 18, '#3a4a9a', 'L');
  windowGlow(c, onLeft(x, y, 2, 0.2, 20), 0.35, 10, 'L', night);
  windowGlow(c, onLeft(x, y, 2, 1.45, 20), 0.35, 10, 'L', night);
  windowGlow(c, onRight(x, y, 2, 0.6, 20), 0.4, 10, 'R', night);
  if (festival() === 'ugadi') { const a = onLeft(x, y, 2, 0.7, 36), q = onLeft(x, y, 2, 1.3, 36); for (let k = 0; k <= 8; k++) { const t = k / 8; leafAt(c, lerp(a.x, q.x, t), lerp(a.y, q.y, t), 6, PI / 2 + 0.1, 1.6, k % 2 ? '#3f8f3a' : '#6cb33f'); } }
  gableRoof(c, x, y, 2, 2, 39, 22, 0.18, '#c4543a', '#b04a32');
  if (night > 0.02) LIGHTS.push({ x: dp.x + 6, y: dp.y - 18, r: 50, a: night * 0.8 });
}
function drawMarket(c, b, night) {
  const { x, y } = b;
  ellipse(c, iso(x + 1, y + 1).x, iso(x + 1, y + 1).y + 4, 60, 26, 'rgba(0,0,0,.14)');
  isoBox(c, x + 0.1, y + 0.1, 1.8, 1.8, 3, '#b58a5a', '#946a42', '#7e5a36');
  // crates with produce
  const cr = [[0.35, 1.2, '#d42a1e'], [0.9, 1.25, '#f2b41e'], [1.4, 1.15, '#3f9a35'], [1.35, 0.5, '#f6c63a'], [0.4, 0.5, '#ffffff']];
  for (const [u, v, col] of cr) { isoBox(c, x + u, y + v, 0.4, 0.35, 7, '#c98a3a', '#a86a2a', '#8c5626', 3); const p = up(iso(x + u + 0.2, y + v + 0.18), 12); for (let k = 0; k < 6; k++) circle(c, p.x + rand(-5, 5) * 0, p.y, 0, col); ellipse(c, p.x, p.y, 7, 3.4, col); circle(c, p.x - 2, p.y - 1.5, 2, shade(col, 0.3)); }
  // posts
  for (const [u, v] of [[0.1, 0.1], [1.9, 0.1], [1.9, 1.9], [0.1, 1.9]]) { const p = iso(x + u, y + v); line(c, p.x, p.y + 3, p.x, p.y - 34, '#6b3f16', 2.4); }
  // striped awning
  const A = up(iso(x - 0.1, y - 0.1), 36), B = up(iso(x + 2.1, y - 0.1), 36), C = up(iso(x + 2.1, y + 2.1), 36), D = up(iso(x - 0.1, y + 2.1), 36), T = up(iso(x + 1, y + 1), 52);
  const tris = [[A, B], [B, C], [C, D], [D, A]];
  for (const [p, q] of tris) for (let k = 0; k < 6; k++) { const t0 = k / 6, t1 = (k + 1) / 6; poly(c, [lerp(p.x, q.x, t0), lerp(p.y, q.y, t0), lerp(p.x, q.x, t1), lerp(p.y, q.y, t1), T.x, T.y], k % 2 ? '#fff3d6' : '#d9412b'); }
  for (const [p, q] of [[C, D], [B, C]]) for (let k = 0; k < 6; k++) { const t = (k + 0.5) / 6; c.beginPath(); c.arc(lerp(p.x, q.x, t), lerp(p.y, q.y, t), 4.2, 0, PI); c.fillStyle = k % 2 ? '#fff3d6' : '#d9412b'; c.fill(); }
  // sign
  const s = up(iso(x + 2.15, y + 1.0), 24); rrect(c, s.x - 4, s.y - 12, 34, 14, 3); c.fillStyle = '#26337a'; c.fill(); c.fillStyle = '#ffe08a'; c.font = '700 8px "Baloo Tammudu 2",sans-serif'; c.fillText('రైతు బజార్', s.x - 1, s.y - 2);
  if (night > 0.02) { const l = up(iso(x + 1, y + 1), 30); circle(c, l.x, l.y, 3, '#ffd36a'); LIGHTS.push({ x: l.x, y: l.y, r: 60, a: night }); }
}
function drawGodown(c, b) {
  const { x, y } = b;
  ellipse(c, iso(x + 1, y + 1).x, iso(x + 1, y + 1).y + 6, 66, 28, 'rgba(0,0,0,.15)');
  isoBox(c, x, y, 2, 2, 30, null, '#e0b46a', '#c99a52');
  for (let k = 1; k < 8; k++) { const p = onLeft(x, y, 2, k / 4, 0); line(c, p.x, p.y, p.x, p.y - 30, 'rgba(120,70,20,.18)', 1); }
  const dp = onLeft(x, y, 2, 0.55, 0); faceRect(c, dp, 0.9, 22, '#8c5626', 'L');
  const d1 = dp, d2 = { x: dp.x + TW / 2 * 0.9, y: dp.y + TH / 2 * 0.9 };
  line(c, d1.x, d1.y, d2.x, d2.y - 22, '#c98a3a', 1.6); line(c, d1.x, d1.y - 22, d2.x, d2.y, '#c98a3a', 1.6);
  // curved tin roof
  const h = 30, o = 0.15;
  const f1 = up(iso(x - o, y + 2 + o), h), f2 = up(iso(x + 2 + o, y + 2 + o), h), b1 = up(iso(x - o, y - o), h), b2 = up(iso(x + 2 + o, y - o), h);
  const r1 = up(iso(x - o, y + 1), h + 18), r2 = up(iso(x + 2 + o, y + 1), h + 18);
  quad(c, b1, b2, r2, r1, '#6f7b88');
  c.beginPath(); c.moveTo(b2.x, b2.y); c.quadraticCurveTo(r2.x + 6, r2.y, f2.x, f2.y); c.lineTo(b2.x, b2.y); c.fillStyle = '#7d8792'; c.fill();
  quad(c, f1, f2, r2, r1, '#9aa5b0');
  for (let k = 1; k < 12; k++) { const t = k / 12; line(c, lerp(f1.x, f2.x, t), lerp(f1.y, f2.y, t), lerp(r1.x, r2.x, t), lerp(r1.y, r2.y, t), 'rgba(60,70,80,.35)', 1); }
  const s = onLeft(x, y, 2, 0.5, 26); rrect(c, s.x, s.y - 2, 40, 11, 3); c.fillStyle = '#3e8e3a'; c.fill(); c.fillStyle = '#fff'; c.font = '700 8px "Baloo Tammudu 2",sans-serif'; c.fillText('GODOWN', s.x + 4, s.y + 7);
}
function drawProd(c, e, night, tnow) {
  const id = e.t, b = e, { x, y } = e, st = e;
  const cen = iso(x + 1, y + 1);
  ellipse(c, cen.x, cen.y + 6, 64, 28, 'rgba(0,0,0,.14)');
  const busy = st.q && st.q.length > 0;
  switch (id) {
    case 'ricemill': {
      isoBox(c, x + 0.1, y + 0.1, 1.8, 1.6, 30, null, '#dfe6ea', '#c3ced6');
      windowGlow(c, onLeft(x + 0.1, y + 0.1, 1.6, 0.3, 14), 0.4, 9, 'L', night);
      faceRect(c, onLeft(x + 0.1, y + 0.1, 1.6, 1.0, 0), 0.5, 18, '#5a6a7a', 'L');
      gableRoof(c, x + 0.1, y + 0.1, 1.8, 1.6, 30, 14, 0.1, '#8a96a2', '#7a8692');
      const ch = up(iso(x + 1.5, y + 0.4), 30); isoBox(c, x + 1.4, y + 0.3, 0.22, 0.22, 34, '#8a4a3a', '#a85a44', '#8a4a3a', 30);
      if (busy) for (let k = 0; k < 3; k++) { const t = (tnow * 0.5 + k / 3) % 1; circle(c, ch.x + 6 + Math.sin(t * 6 + k) * 4, ch.y - 36 - t * 30, 4 + t * 6, `rgba(230,230,230,${0.5 * (1 - t)})`); }
      for (const [u, v] of [[1.2, 1.85], [1.55, 1.85]]) { const p = iso(x + u, y + v); sackWorld(c, p.x, p.y, '#f1e7d0'); }
      break;
    }
    case 'dairy': {
      isoBox(c, x + 0.15, y + 0.15, 1.7, 1.5, 28, null, '#f7f7f2', '#e0e4e8');
      isoBox(c, x + 0.15, y + 0.15, 1.7, 1.5, 8, null, '#3f7ab8', '#336aa0', 0);
      windowGlow(c, onLeft(x + 0.15, y + 0.15, 1.5, 0.25, 14), 0.35, 9, 'L', night);
      faceRect(c, onLeft(x + 0.15, y + 0.15, 1.5, 0.95, 0), 0.4, 18, '#26337a', 'L');
      gableRoof(c, x + 0.15, y + 0.15, 1.7, 1.5, 28, 12, 0.12, '#c4543a');
      for (const u of [0.3, 0.6]) { const p = iso(x + 1.95, y + 1.2 + u); can(c, p.x, p.y); }
      break;
    }
    case 'chilliyard': {
      const A = iso(x + 0.05, y + 0.05), B = iso(x + 1.95, y + 0.05), C = iso(x + 1.95, y + 1.95), D = iso(x + 0.05, y + 1.95);
      quad(c, A, B, C, D, '#c9b69a');
      const R = mulberry(5); quad(c, iso(x + 0.25, y + 0.6), iso(x + 1.75, y + 0.6), iso(x + 1.75, y + 1.8), iso(x + 0.25, y + 1.8), '#b8231a');
      for (let k = 0; k < 120; k++) { const p = iso(x + 0.3 + R() * 1.4, y + 0.65 + R() * 1.1); ellipse(c, p.x, p.y, 1.8, 0.8, R() < 0.5 ? '#d9331f' : '#8e1a10', R() * 3); }
      // little thatched hut at back
      isoBox(c, x + 0.2, y + 0.05, 0.8, 0.5, 16, null, '#d8c2a0', '#c4ab86');
      gableRoof(c, x + 0.2, y + 0.05, 0.8, 0.5, 16, 8, 0.08, '#c9a15b');
      const p = iso(x + 1.5, y + 0.3); sackWorld(c, p.x, p.y, '#d9412b');
      break;
    }
    case 'turmericunit': {
      isoBox(c, x + 0.1, y + 0.1, 1.0, 1.0, 18, null, '#d8c2a0', '#c4ab86');
      gableRoof(c, x + 0.1, y + 0.1, 1.0, 1.0, 18, 10, 0.1, '#c9a15b');
      // cauldron
      const p = iso(x + 1.4, y + 1.3); ellipse(c, p.x, p.y + 2, 18, 8, 'rgba(0,0,0,.2)'); c.beginPath(); c.ellipse(p.x, p.y - 6, 16, 7, 0, 0, PI); c.lineTo(p.x - 16, p.y - 6); c.fillStyle = '#3a3a3a'; c.fill();
      c.beginPath(); c.moveTo(p.x - 16, p.y - 6); c.quadraticCurveTo(p.x, p.y + 14, p.x + 16, p.y - 6); c.fillStyle = '#2a2a2a'; c.fill();
      ellipse(c, p.x, p.y - 7, 15, 6, '#e0a020'); ellipse(c, p.x - 3, p.y - 8, 6, 2, '#f6c63a');
      if (busy) for (let k = 0; k < 3; k++) { const t = (tnow * 0.6 + k / 3) % 1; circle(c, p.x + Math.sin(t * 5 + k * 2) * 5, p.y - 12 - t * 26, 3 + t * 5, `rgba(255,255,255,${0.45 * (1 - t)})`); }
      for (const [u, v] of [[0.3, 1.6], [0.7, 1.75]]) { const q = iso(x + u, y + v); ellipse(c, q.x, q.y - 2, 9, 5, '#f2b41e'); ellipse(c, q.x - 2, q.y - 4, 4, 2, '#ffd35a'); }
      break;
    }
    case 'handloom': {
      isoBox(c, x + 0.15, y + 0.15, 1.7, 1.6, 22, null, '#e8d6b8', '#d2bd9a');
      faceRect(c, onLeft(x + 0.15, y + 0.15, 1.6, 0.6, 0), 0.5, 16, '#5a3a1a', 'L');
      windowGlow(c, onRight(x + 0.15, y + 0.15, 1.7, 0.5, 10), 0.4, 8, 'R', night);
      gableRoof(c, x + 0.15, y + 0.15, 1.7, 1.6, 22, 16, 0.15, '#c9a15b', '#b58f4a');
      // ikat cloth drying on a line
      const a = up(iso(x + 0.1, y + 1.95), 16), q = up(iso(x + 1.9, y + 1.95), 16);
      line(c, a.x, a.y, a.x, a.y + 16, '#6b3f16', 1.5); line(c, q.x, q.y, q.x, q.y + 16, '#6b3f16', 1.5); line(c, a.x, a.y, q.x, q.y, '#6b3f16', 0.8);
      const cols = ['#b0204a', '#26337a', '#f2b41e', '#3f8f3a'];
      for (let k = 0; k < 4; k++) { const t = 0.12 + k * 0.22, px = lerp(a.x, q.x, t), py = lerp(a.y, q.y, t); const sw = Math.sin(tnow * 2 + k) * 1.5; poly(c, [px, py, px + 9, py + 4.5, px + 9 + sw, py + 16.5, px + sw, py + 12], cols[k]); for (let m = 0; m < 2; m++) poly(c, [px + 4.5 + sw * 0.5, py + 4 + m * 6, px + 6.5 + sw * 0.5, py + 6 + m * 6, px + 4.5 + sw * 0.5, py + 8 + m * 6, px + 2.5 + sw * 0.5, py + 6 + m * 6], cols[(k + 2) % 4]); }
      break;
    }
    case 'bellam': {
      isoBox(c, x + 0.1, y + 0.1, 1.1, 0.9, 16, null, '#d8c2a0', '#c4ab86');
      gableRoof(c, x + 0.1, y + 0.1, 1.1, 0.9, 16, 9, 0.1, '#c9a15b');
      const p = iso(x + 1.3, y + 1.35);
      isoBox(c, x + 0.9, y + 0.95, 0.85, 0.8, 8, '#7a4a2a', '#8a5a3a', '#6a3a1a');
      ellipse(c, p.x, p.y - 9, 16, 7, '#2a2a2a'); ellipse(c, p.x, p.y - 9, 13, 5.5, '#a8662a'); ellipse(c, p.x - 3, p.y - 10, 5, 2, '#d0903a');
      if (busy) { for (let k = 0; k < 3; k++) { const t = (tnow * 0.5 + k / 3) % 1; circle(c, p.x + Math.sin(t * 5 + k) * 6, p.y - 14 - t * 30, 4 + t * 6, `rgba(255,255,255,${0.4 * (1 - t)})`); } const f = up(iso(x + 1.3, y + 1.75), 3); circle(c, f.x, f.y, 3 + Math.sin(tnow * 20) * 0.8, '#ff9a2a'); }
      for (let k = 0; k < 5; k++) { const q = iso(x + 0.2 + k * 0.08, y + 1.5); line(c, q.x, q.y, q.x + 20, q.y + 6, k % 2 ? '#7a4a6a' : '#6aa33a', 2); }
      break;
    }
    case 'kitchen': {
      isoBox(c, x + 0.2, y + 0.2, 1.6, 1.5, 22, null, '#f0dcc0', '#dcc4a2');
      isoBox(c, x + 0.2, y + 0.2, 1.6, 1.5, 5, null, '#c46a3a', '#a85a2e', 0);
      faceRect(c, onLeft(x + 0.2, y + 0.2, 1.5, 0.6, 0), 0.4, 15, '#8a3a1a', 'L');
      windowGlow(c, onLeft(x + 0.2, y + 0.2, 1.5, 1.15, 10), 0.3, 7, 'L', night);
      gableRoof(c, x + 0.2, y + 0.2, 1.6, 1.5, 22, 12, 0.12, '#c4543a');
      const ch = up(iso(x + 1.4, y + 0.6), 30);
      if (busy) for (let k = 0; k < 3; k++) { const t = (tnow * 0.5 + k / 3) % 1; circle(c, ch.x + Math.sin(t * 4 + k) * 5, ch.y - 6 - t * 26, 3 + t * 6, `rgba(220,220,220,${0.5 * (1 - t)})`); }
      for (const u of [0.5, 0.9]) { const q = iso(x + 1.95, y + 1.1 + u * 0.6); ellipse(c, q.x, q.y - 4, 5, 5.5, '#b8622e'); ellipse(c, q.x, q.y - 8.5, 3, 1.2, '#7a3a1a'); }
      break;
    }
  }
  // status bubble
  const top = up(cen, 70);
  if (st.done && st.done.length) { bubble(c, top.x, top.y + Math.sin(tnow * 4) * 3, st.done[0], st.done.length); }
  else if (busy && !e.b) { const r = RECIPES[id][st.q[0].r]; ring(c, top.x, top.y, st.q[0].t / (r.time / prodSpeed(e)), r.out); }
}
function sackWorld(c, x, y, col) { ellipse(c, x, y, 7, 3, 'rgba(0,0,0,.18)'); c.beginPath(); c.moveTo(x - 5, y - 12); c.quadraticCurveTo(x - 8, y - 4, x - 6, y); c.lineTo(x + 6, y); c.quadraticCurveTo(x + 8, y - 4, x + 5, y - 12); c.closePath(); c.fillStyle = col; c.fill(); ellipse(c, x, y - 12, 5, 1.6, shade(col, -0.25)); }
function can(c, x, y) { ellipse(c, x, y, 5, 2, 'rgba(0,0,0,.2)'); rrect(c, x - 4, y - 12, 8, 12, 2); const g = c.createLinearGradient(x - 4, 0, x + 4, 0); g.addColorStop(0, '#9aa3ad'); g.addColorStop(0.5, '#f0f3f6'); g.addColorStop(1, '#7d8792'); c.fillStyle = g; c.fill(); ellipse(c, x, y - 12, 3, 1.2, '#c4ccd4'); }
function bubble(c, x, y, iconId, n) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 6; c.shadowOffsetY = 2;
  c.beginPath(); c.arc(x, y, 15, 0, TAU); c.moveTo(x - 5, y + 13); c.lineTo(x, y + 21); c.lineTo(x + 5, y + 13); c.fillStyle = '#fffaf0'; c.fill(); c.restore();
  c.drawImage(icon(iconId, 64), x - 12, y - 12, 24, 24);
  if (n > 1) { circle(c, x + 12, y - 11, 7, '#3f9a35'); c.fillStyle = '#fff'; c.font = '800 9px sans-serif'; c.textAlign = 'center'; c.fillText(n, x + 12, y - 8); c.textAlign = 'left'; }
}
function ring(c, x, y, t, iconId) {
  circle(c, x, y, 13, 'rgba(255,250,240,.92)');
  c.beginPath(); c.arc(x, y, 11, -PI / 2, -PI / 2 + TAU * clamp(t, 0, 1)); c.strokeStyle = '#3f9a35'; c.lineWidth = 3; c.stroke();
  c.globalAlpha = 0.85; c.drawImage(icon(iconId, 64), x - 8, y - 8, 16, 16); c.globalAlpha = 1;
}

// ---------- nature & props ----------
function drawDeco(c, d, tnow, night) {
  const p = iso(d.x, d.y), s = d.s, sw = Math.sin(tnow * 1.2 + d.seed) * (S.weather === 'storm' ? 3 : 1);
  switch (d.type) {
    case 'palm': { // Palmyra (taati chettu)
      ellipse(c, p.x + 10, p.y + 2, 18 * s, 6 * s, 'rgba(0,0,0,.14)');
      const h = 80 * s, tx = p.x + 6 * s + sw * 2, ty = p.y - h;
      c.beginPath(); c.moveTo(p.x - 3 * s, p.y); c.quadraticCurveTo(p.x - 2, p.y - h * 0.5, tx - 2, ty); c.lineTo(tx + 2, ty); c.quadraticCurveTo(p.x + 3, p.y - h * 0.5, p.x + 3 * s, p.y); c.closePath(); c.fillStyle = '#5a4434'; c.fill();
      for (let k = 1; k < 12; k++) { const t = k / 12; line(c, lerp(p.x, tx, t * t) - 2.5, p.y - h * t, lerp(p.x, tx, t * t) + 2.5, p.y - h * t + 1, 'rgba(30,20,10,.35)', 1); }
      for (let k = 0; k < 14; k++) {
        const a = -PI / 2 + (k / 13 - 0.5) * PI * 1.5 + sw * 0.03, len = (16 + (k % 3) * 3) * s;
        const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.75;
        c.beginPath(); c.moveTo(tx, ty); for (let m = -3; m <= 3; m++) { const aa = a + m * 0.09; c.lineTo(tx + Math.cos(aa) * len, ty + Math.sin(aa) * len * 0.75); } c.closePath();
        c.fillStyle = k % 2 ? '#3e7a2e' : '#4f9036'; c.fill();
      }
      for (let k = 0; k < 4; k++) circle(c, tx - 4 + k * 3, ty + 3, 2.6 * s, '#2a1e18');
      break;
    }
    case 'neem': {
      ellipse(c, p.x + 6, p.y + 2, 26 * s, 9 * s, 'rgba(0,0,0,.16)');
      line(c, p.x, p.y, p.x + 1, p.y - 26 * s, '#5a3e2a', 5 * s); line(c, p.x + 1, p.y - 18 * s, p.x + 9 * s, p.y - 28 * s, '#5a3e2a', 3 * s);
      const blobs = [[0, -42, 20], [-14, -34, 14], [14, -34, 15], [-6, -54, 14], [9, -52, 13], [0, -30, 12]];
      for (const [bx, by, r] of blobs) circle(c, p.x + bx * s + sw, p.y + by * s, r * s, '#2f6a2a');
      for (const [bx, by, r] of blobs) circle(c, p.x + bx * s - 3 + sw, p.y + by * s - 3, r * s * 0.72, '#3f8a34');
      for (const [bx, by, r] of blobs) circle(c, p.x + bx * s - 6 + sw, p.y + by * s - 6, r * s * 0.35, 'rgba(160,220,110,.35)');
      break;
    }
    case 'mango': {
      ellipse(c, p.x + 6, p.y + 2, 30 * s, 10 * s, 'rgba(0,0,0,.16)');
      line(c, p.x, p.y, p.x, p.y - 22 * s, '#4a3424', 6 * s);
      ellipse(c, p.x + sw, p.y - 44 * s, 30 * s, 24 * s, '#1f5a2a'); ellipse(c, p.x - 4 + sw, p.y - 48 * s, 24 * s, 18 * s, '#2a7034'); ellipse(c, p.x - 9 + sw, p.y - 53 * s, 11 * s, 8 * s, 'rgba(140,200,110,.3)');
      if (season().id === 'endakalam') for (let k = 0; k < 7; k++) ellipse(c, p.x + Math.sin(k * 2.4) * 20 * s + sw, p.y - 36 * s + Math.cos(k * 1.7) * 12 * s, 2.6, 3.4, '#f2b41e');
      break;
    }
    case 'boulder': { // Deccan granite balancing rocks
      ellipse(c, p.x + 4, p.y + 3, 26 * s, 8 * s, 'rgba(0,0,0,.18)');
      const rocks = [[-10, -8, 16, 12], [10, -7, 14, 11], [0, -22, 15, 11], [2, -36, 10, 8]];
      for (const [rx, ry, a, b] of rocks) { ellipse(c, p.x + rx * s, p.y + ry * s, a * s, b * s, '#8a8580'); ellipse(c, p.x + rx * s - 2, p.y + ry * s - 3, a * s * 0.8, b * s * 0.7, '#a8a29c'); ellipse(c, p.x + rx * s - 5, p.y + ry * s - 5, a * s * 0.35, b * s * 0.3, 'rgba(255,255,255,.18)'); }
      break;
    }
    case 'bush': { ellipse(c, p.x, p.y + 1, 9 * s, 3 * s, 'rgba(0,0,0,.12)'); circle(c, p.x - 4 * s, p.y - 4 * s, 5 * s, '#3f7f2e'); circle(c, p.x + 4 * s, p.y - 4 * s, 5 * s, '#3a782a'); circle(c, p.x, p.y - 7 * s, 6 * s, '#4f9036'); circle(c, p.x - 2, p.y - 9 * s, 2.5 * s, 'rgba(180,230,120,.3)'); break; }
    case 'flowers': { const cols = season().id === 'vanakalam' ? ['#f2c81e', '#f2c81e', '#e05a8a'] : season().id === 'yasangi' ? ['#f39c12', '#ffffff', '#c0388a'] : ['#f2c81e', '#e8e2c0', '#d9412b']; for (let k = 0; k < 5; k++) { const fx = p.x + Math.cos(k * 1.3 + d.seed) * 7 * s, fy = p.y + Math.sin(k * 1.9 + d.seed) * 3 * s; line(c, fx, fy, fx + sw * 0.5, fy - 5, '#4f9036', 1); circle(c, fx + sw * 0.5, fy - 5, 1.8, cols[k % 3]); } break; }
    case 'haystack': { ellipse(c, p.x + 4, p.y + 2, 22 * s, 8 * s, 'rgba(0,0,0,.16)'); c.beginPath(); c.moveTo(p.x - 18 * s, p.y); c.quadraticCurveTo(p.x - 18 * s, p.y - 30 * s, p.x, p.y - 44 * s); c.quadraticCurveTo(p.x + 18 * s, p.y - 30 * s, p.x + 18 * s, p.y); c.closePath(); const g = c.createLinearGradient(p.x - 18, 0, p.x + 18, 0); g.addColorStop(0, '#e8c46a'); g.addColorStop(1, '#b8902e'); c.fillStyle = g; c.fill(); for (let k = 0; k < 8; k++) line(c, p.x - 14 * s + k * 4 * s, p.y - 4, p.x - 4 * s + k * 1.4 * s, p.y - 36 * s, 'rgba(140,100,30,.35)', 0.8); line(c, p.x - 1, p.y - 44 * s, p.x + 1, p.y - 52 * s, '#6b3f16', 2); break; }
    case 'well': { ellipse(c, p.x, p.y + 2, 18, 7, 'rgba(0,0,0,.15)'); c.beginPath(); c.ellipse(p.x, p.y - 8, 14, 7, 0, 0, PI); c.lineTo(p.x - 14, p.y - 8); c.lineTo(p.x - 14, p.y); c.ellipse(p.x, p.y, 14, 7, 0, PI, 0, true); c.closePath(); c.fillStyle = '#9a8f86'; c.fill(); ellipse(c, p.x, p.y - 8, 14, 7, '#b5aaa0'); ellipse(c, p.x, p.y - 8, 10, 5, '#1f3a4a'); line(c, p.x - 12, p.y - 8, p.x - 12, p.y - 30, '#6b3f16', 2); line(c, p.x + 12, p.y - 8, p.x + 12, p.y - 30, '#6b3f16', 2); line(c, p.x - 14, p.y - 30, p.x + 14, p.y - 30, '#6b3f16', 2.4); line(c, p.x, p.y - 30, p.x, p.y - 14, '#c9a46a', 0.8); rrect(c, p.x - 3, p.y - 15, 6, 5, 1); c.fillStyle = '#b8781a'; c.fill(); break; }
    case 'tulsi': { isoBox(c, d.x - 0.2, d.y - 0.2, 0.4, 0.4, 14, '#e0d0b8', '#f0e4d0', '#d8c6aa'); const t = up(p, 14); ellipse(c, t.x, t.y, 6, 3, '#d0753a'); for (let k = 0; k < 6; k++) circle(c, t.x + Math.cos(k) * 4, t.y - 5 - Math.sin(k * 2) * 2, 3, k % 2 ? '#3f8f3a' : '#5aaa48'); circle(c, t.x, t.y - 9, 2.5, '#4f9a32'); if (night > 0.05) { circle(c, t.x + 6, t.y + 5, 1.8, '#ffd36a'); LIGHTS.push({ x: t.x + 6, y: t.y + 4, r: 24, a: night }); } break; }
    case 'lamp': { ellipse(c, p.x, p.y + 1, 5, 2, 'rgba(0,0,0,.2)'); line(c, p.x, p.y, p.x, p.y - 34, '#3a3a40', 2); line(c, p.x, p.y - 34, p.x + 6, p.y - 36, '#3a3a40', 1.6); circle(c, p.x + 7, p.y - 34, 2.6, night > 0.05 ? '#fff2b0' : '#d8d8d8'); if (night > 0.05) LIGHTS.push({ x: p.x + 7, y: p.y - 33, r: 46, a: night }); break; }
    case 'bathukamma': {
      const rings = ['#e05a8a', '#f2c81e', '#f39c12', '#8a3bb0', '#f2c81e', '#d9412b', '#ffffff'];
      ellipse(c, p.x, p.y + 1, 14, 5, 'rgba(0,0,0,.18)'); ellipse(c, p.x, p.y - 2, 14, 6, '#b8862e');
      for (let k = 0; k < rings.length; k++) { const r = 12 - k * 1.6, yy = p.y - 4 - k * 4; ellipse(c, p.x, yy, r, r * 0.45, shade(rings[k], -0.2)); ellipse(c, p.x, yy - 1.5, r, r * 0.45, rings[k]); }
      circle(c, p.x, p.y - 34, 3, '#f2b41e');
      if (night > 0.05) LIGHTS.push({ x: p.x, y: p.y - 30, r: 30, a: night });
      break;
    }
  }
}
function drawArch(c, ax, ay) { // Kakatiya-style stone gateway
  const p = iso(ax, ay), sc = 1;
  const stone = '#c9b08a', dark = '#9a8262', light = '#e0caa6';
  ellipse(c, p.x, p.y + 4, 46, 12, 'rgba(0,0,0,.16)');
  const pillar = (x) => {
    rrect(c, x - 5, p.y - 70, 10, 72, 2); c.fillStyle = stone; c.fill(); rrect(c, x - 5, p.y - 70, 4, 72, 2); c.fillStyle = light; c.fill();
    for (let k = 0; k < 4; k++) { rrect(c, x - 7, p.y - 66 + k * 18, 14, 4, 1.5); c.fillStyle = dark; c.fill(); }
    rrect(c, x - 8, p.y - 4, 16, 6, 2); c.fillStyle = dark; c.fill();
  };
  pillar(p.x - 30); pillar(p.x + 30);
  rrect(c, p.x - 40, p.y - 80, 80, 10, 3); c.fillStyle = stone; c.fill(); rrect(c, p.x - 40, p.y - 80, 80, 3, 2); c.fillStyle = light; c.fill();
  rrect(c, p.x - 34, p.y - 92, 68, 12, 3); c.fillStyle = dark; c.fill();
  for (let k = 0; k < 7; k++) { circle(c, p.x - 27 + k * 9, p.y - 86, 2.4, light); }
  // swan brackets (hamsa) on top corners
  for (const sgn of [-1, 1]) {
    c.beginPath(); c.moveTo(p.x + sgn * 34, p.y - 92); c.quadraticCurveTo(p.x + sgn * 46, p.y - 100, p.x + sgn * 42, p.y - 112); c.quadraticCurveTo(p.x + sgn * 38, p.y - 118, p.x + sgn * 34, p.y - 112); c.quadraticCurveTo(p.x + sgn * 38, p.y - 104, p.x + sgn * 26, p.y - 92); c.closePath(); c.fillStyle = stone; c.fill();
    circle(c, p.x + sgn * 37, p.y - 113, 1.2, '#3a2313');
  }
  // central kalasha
  rrect(c, p.x - 6, p.y - 104, 12, 12, 3); c.fillStyle = stone; c.fill(); circle(c, p.x, p.y - 108, 5, light); poly(c, [p.x - 3, p.y - 112, p.x, p.y - 122, p.x + 3, p.y - 112], dark);
  // marigold garland
  for (let k = 0; k <= 12; k++) { const t = k / 12, gx = lerp(p.x - 28, p.x + 28, t), gy = p.y - 68 + Math.sin(t * PI) * 10; circle(c, gx, gy, 2.4, k % 2 ? '#f39c12' : '#f7c31b'); }
}

function drawFenceSeg(c, x1, y1, x2, y2) {
  const a = iso(x1, y1), b = iso(x2, y2);
  for (const h of [7, 13]) line(c, a.x, a.y - h, b.x, b.y - h, '#8a5a2a', 1.6);
  line(c, a.x, a.y + 1, a.x, a.y - 16, '#6b3f16', 2.6);
}

// ---------- animals ----------
function drawAnimal(c, a, tnow) {
  const p = iso(a.x, a.y), f = a.dir < 0 ? -1 : 1, bob = a.moving ? Math.abs(Math.sin(tnow * 10 + a.seed)) * 1.2 : 0;
  c.save(); c.translate(p.x, p.y);
  ellipse(c, 0, 1, a.type === 'buffalo' ? 15 : a.type === 'sheep' ? 10 : 6, a.type === 'buffalo' ? 5 : 3, 'rgba(0,0,0,.2)');
  c.scale(f, 1);
  if (a.type === 'hen') {
    const peck = !a.moving && Math.sin(tnow * 3 + a.seed) > 0.7 ? 3 : 0;
    line(c, -1, 0, -1, -3, '#e0a020', 1); line(c, 2, 0, 2, -3, '#e0a020', 1);
    poly(c, [-6, -7, -10, -13, -8, -6], '#3a2a1a');
    ellipse(c, 0, -6 - bob, 6, 4.5, a.seed > 50 ? '#b5562a' : '#f1ead8');
    ellipse(c, -1, -6 - bob, 3.5, 2.6, a.seed > 50 ? '#8a3a1a' : '#d8cdb8');
    circle(c, 5, -10 - bob + peck, 2.8, a.seed > 50 ? '#b5562a' : '#f1ead8');
    circle(c, 5, -13.2 - bob + peck, 1.5, '#d9231a'); poly(c, [7.4, -10 + peck - bob, 9.5, -9.5 + peck - bob, 7.4, -9 + peck - bob], '#f2b41e'); circle(c, 6, -10.5 - bob + peck, 0.6, '#000');
  } else if (a.type === 'buffalo') {
    for (const lx of [-9, -5, 6, 10]) line(c, lx, -2, lx, -10, '#1e1d22', 2.6);
    rrect(c, -14, -21 - bob, 26, 13, 6); c.fillStyle = '#2b2a30'; c.fill();
    ellipse(c, -2, -19 - bob, 10, 3, 'rgba(255,255,255,.08)');
    line(c, -14, -16, -17, -6, '#2b2a30', 1.4);
    ellipse(c, 15, -16 - bob, 6, 5, '#2b2a30'); ellipse(c, 19, -13 - bob, 3.4, 2.8, '#4a4850');
    c.beginPath(); c.arc(13, -22 - bob, 4, PI * 0.9, PI * 2.3); c.strokeStyle = '#5a5248'; c.lineWidth = 2; c.stroke();
    circle(c, 16, -17 - bob, 0.8, '#fff');
  } else {
    for (const lx of [-6, -3, 4, 7]) line(c, lx, -1, lx, -7, '#2a2420', 1.8);
    for (const [bx, by, r] of [[-5, -12, 5], [0, -14, 6], [5, -12, 5], [-2, -9, 5], [3, -9, 5]]) circle(c, bx, by - bob, r, '#5a524c');
    for (const [bx, by, r] of [[-3, -15, 3], [2, -16, 3]]) circle(c, bx, by - bob, r, '#6e6660');
    ellipse(c, 10, -13 - bob, 3.6, 4.2, '#2a2420'); ellipse(c, 8, -16 - bob, 2.6, 1.2, '#2a2420', -0.5); circle(c, 11, -14 - bob, 0.6, '#fff');
  }
  c.restore();
  if (a.ready) bubble(c, p.x, p.y - (a.type === 'buffalo' ? 44 : 32) + Math.sin(tnow * 4 + a.seed) * 2, ANIMALS[a.type].product, 1);
  else if (!a.fed) { c.globalAlpha = 0.75; bubbleSmall(c, p.x, p.y - (a.type === 'buffalo' ? 38 : 26), ANIMALS[a.type].feed); c.globalAlpha = 1; }
  else if (a.fed) { const t = a.timer / ANIMALS[a.type].time; c.beginPath(); c.arc(p.x, p.y - (a.type === 'buffalo' ? 36 : 24), 5, -PI / 2, -PI / 2 + TAU * t); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.2; c.stroke(); }
}
function bubbleSmall(c, x, y, iconId) { circle(c, x, y, 9, 'rgba(255,250,240,.9)'); c.drawImage(icon(iconId, 64), x - 7, y - 7, 14, 14); }

function drawCloud(c, x, y, s, L, a) {
  const col = mix('#3a4670', '#ffffff', L), sh = mix('#20284a', '#d8e2ee', L);
  c.globalAlpha = a;
  for (const [dx, dy, r] of [[-40, 6, 26], [-12, -8, 34], [22, -2, 30], [48, 8, 22], [6, 10, 28]]) circle(c, x + dx * s, y + dy * s + 4, r * s, sh);
  for (const [dx, dy, r] of [[-40, 2, 24], [-12, -12, 32], [22, -6, 28], [48, 4, 20], [6, 6, 26]]) circle(c, x + dx * s, y + dy * s, r * s, col);
  c.globalAlpha = 1;
}
function drawKites(c) {
  const h = iso(16.5, 1.5), cols = ['#d9412b', '#f2b41e', '#26337a', '#3f9a35', '#b0204a'];
  for (let k = 0; k < 5; k++) {
    const kx = h.x - 220 + k * 120 + Math.sin(tnow * 0.7 + k) * 20, ky = h.y - 220 - (k % 2) * 70 + Math.cos(tnow * 0.9 + k * 2) * 14;
    c.beginPath(); c.moveTo(kx, ky + 10); c.quadraticCurveTo(lerp(kx, h.x, 0.5), lerp(ky, h.y, 0.5) + 60, h.x - 30 + k * 12, h.y - 30); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 0.6; c.stroke();
    const r = Math.sin(tnow * 1.3 + k) * 0.15; c.save(); c.translate(kx, ky); c.rotate(r);
    poly(c, [0, -12, 10, 0, 0, 12, -10, 0], cols[k]); poly(c, [0, -12, 10, 0, 0, 0], shade(cols[k], 0.25)); line(c, 0, -12, 0, 12, 'rgba(0,0,0,.3)', 0.8); line(c, -10, 0, 10, 0, 'rgba(0,0,0,.3)', 0.8);
    c.beginPath(); c.moveTo(0, 12); for (let m = 1; m < 5; m++) c.lineTo(Math.sin(tnow * 4 + m) * 3, 12 + m * 5); c.strokeStyle = cols[(k + 2) % 5]; c.lineWidth = 1.2; c.stroke();
    c.restore();
  }
}
