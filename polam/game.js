/* Polam (పొలం) — A Telangana Farm Story
   An original cozy farming sim. Pure Canvas 2D, no dependencies. */
'use strict';
(() => {

// ====================================================================
//  Helpers
// ====================================================================
const TW = 64, TH = 32, MAP = 20;
const DAY_LEN = 240;            // real seconds per in-game day
const SEASON_DAYS = 3;
const SAVE_KEY = 'polam.save.v1';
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
//  Game data — rooted in Telangana's farms, food and festivals
// ====================================================================
const SEASONS = [
  { id: 'vanakalam', name: 'Vanakalam', te: 'వానాకాలం', sub: 'Monsoon · Kharif', rain: 0.5, dry: 0.9, grass: '#6fb23f', grass2: '#5a9a33' },
  { id: 'yasangi', name: 'Yasangi', te: 'యాసంగి', sub: 'Winter · Rabi', rain: 0.08, dry: 1, grass: '#8fb447', grass2: '#7a9f3a' },
  { id: 'endakalam', name: 'Endakalam', te: 'ఎండాకాలం', sub: 'Summer', rain: 0.03, dry: 1.7, grass: '#b9ae5a', grass2: '#a39649' },
];

const ITEMS = {
  jowar: { name: 'Jowar', te: 'జొన్నలు', price: 14, kind: 'crop' },
  maize: { name: 'Maize', te: 'మొక్కజొన్న', price: 22, kind: 'crop' },
  paddy: { name: 'Paddy', te: 'వరి', price: 30, kind: 'crop' },
  groundnut: { name: 'Groundnut', te: 'పల్లీలు', price: 34, kind: 'crop' },
  marigold: { name: 'Banti Flowers', te: 'బంతి పూలు', price: 42, kind: 'crop' },
  cotton: { name: 'Cotton', te: 'పత్తి', price: 58, kind: 'crop' },
  chilli: { name: 'Red Chilli', te: 'మిరపకాయలు', price: 72, kind: 'crop' },
  turmeric: { name: 'Turmeric', te: 'పసుపు', price: 96, kind: 'crop' },
  sugarcane: { name: 'Sugarcane', te: 'చెరకు', price: 118, kind: 'crop' },
  egg: { name: 'Country Eggs', te: 'నాటు గుడ్లు', price: 26, kind: 'animal' },
  milk: { name: 'Buffalo Milk', te: 'బర్రె పాలు', price: 62, kind: 'animal' },
  wool: { name: 'Deccani Wool', te: 'ఉన్ని', price: 50, kind: 'animal' },
  rice: { name: 'Sona Masoori Rice', te: 'బియ్యం', price: 125, kind: 'product' },
  ghee: { name: 'Ghee', te: 'నెయ్యి', price: 175, kind: 'product' },
  chillipowder: { name: 'Chilli Powder', te: 'కారం', price: 270, kind: 'product' },
  turmericpowder: { name: 'Turmeric Powder', te: 'పసుపు పొడి', price: 245, kind: 'product' },
  gongadi: { name: 'Gongadi Blanket', te: 'గొంగడి', price: 210, kind: 'product' },
  saree: { name: 'Pochampally Saree', te: 'పోచంపల్లి చీర', price: 335, kind: 'product' },
  jaggery: { name: 'Jaggery', te: 'బెల్లం', price: 305, kind: 'product' },
  sarvapindi: { name: 'Sarva Pindi', te: 'సర్వపిండి', price: 345, kind: 'product' },
};

const CROPS = {
  jowar: { lvl: 1, seed: 6, time: 40, seasons: ['yasangi', 'endakalam'] },
  maize: { lvl: 1, seed: 9, time: 60, seasons: ['vanakalam'] },
  paddy: { lvl: 1, seed: 12, time: 85, seasons: ['vanakalam', 'yasangi'], thirsty: true },
  groundnut: { lvl: 2, seed: 13, time: 75, seasons: ['yasangi', 'endakalam'] },
  marigold: { lvl: 3, seed: 16, time: 80, seasons: ['vanakalam'] },
  cotton: { lvl: 4, seed: 22, time: 130, seasons: ['vanakalam'] },
  chilli: { lvl: 5, seed: 28, time: 150, seasons: ['yasangi'] },
  turmeric: { lvl: 7, seed: 36, time: 190, seasons: ['vanakalam', 'yasangi'] },
  sugarcane: { lvl: 8, seed: 44, time: 230, seasons: ['endakalam', 'yasangi'] },
};

const ANIMALS = {
  hen: { name: 'Natu Kodi (Hen)', te: 'నాటు కోడి', lvl: 2, cost: 180, product: 'egg', feed: 'jowar', time: 50, max: 6, desc: 'Free-range country hens. Eat jowar, lay eggs.' },
  buffalo: { name: 'Murrah Buffalo', te: 'బర్రె', lvl: 3, cost: 650, product: 'milk', feed: 'maize', time: 100, max: 3, desc: 'The pride of every Telangana home. Eats maize, gives rich milk.' },
  sheep: { name: 'Deccani Sheep', te: 'గొర్రె', lvl: 4, cost: 480, product: 'wool', feed: 'jowar', time: 90, max: 4, desc: 'Hardy Deccan breed whose wool is woven into Gongadi blankets.' },
};

const BUILDINGS = {
  ricemill: { name: 'Rice Mill', te: 'రైస్ మిల్లు', lvl: 3, cost: 500, x: 4, y: 1, desc: 'Mill paddy into fragrant Sona Masoori rice.', recipes: [{ out: 'rice', inp: { paddy: 3 }, time: 60 }] },
  dairy: { name: 'Dairy', te: 'పాల కేంద్రం', lvl: 4, cost: 800, x: 7, y: 1, desc: 'Churn buffalo milk into golden ghee.', recipes: [{ out: 'ghee', inp: { milk: 2 }, time: 70 }] },
  chilliyard: { name: 'Chilli Drying Yard', te: 'మిరప కల్లం', lvl: 5, cost: 950, x: 10, y: 1, desc: 'Sun-dry red chillies like the yards of Khammam & Warangal, then pound to powder.', recipes: [{ out: 'chillipowder', inp: { chilli: 3 }, time: 80 }] },
  turmericunit: { name: 'Pasupu Boiler', te: 'పసుపు బట్టీ', lvl: 7, cost: 1300, x: 13, y: 1, desc: 'Boil, dry and grind turmeric — Nizamabad style.', recipes: [{ out: 'turmericpowder', inp: { turmeric: 2 }, time: 90 }] },
  handloom: { name: 'Handloom', te: 'మగ్గం', lvl: 5, cost: 1100, x: 17, y: 5, desc: 'Weave Pochampally ikat sarees and Gongadi blankets.', recipes: [{ out: 'saree', inp: { cotton: 4 }, time: 140 }, { out: 'gongadi', inp: { wool: 3 }, time: 100 }] },
  bellam: { name: 'Bellam Unit', te: 'బెల్లం బట్టీ', lvl: 8, cost: 1600, x: 17, y: 8, desc: 'Boil sugarcane juice into jaggery blocks.', recipes: [{ out: 'jaggery', inp: { sugarcane: 2 }, time: 110 }] },
  kitchen: { name: 'Amma\'s Kitchen', te: 'వంటిల్లు', lvl: 6, cost: 1250, x: 17, y: 11, desc: 'Cook crispy Sarva Pindi — rice flour, peanuts and chilli.', recipes: [{ out: 'sarvapindi', inp: { rice: 1, groundnut: 2, chilli: 1 }, time: 90 }] },
};
const STATIC = {
  house: { x: 16, y: 1, w: 2, h: 2, name: 'Home' },
  market: { x: 1, y: 6, w: 2, h: 2, name: 'Rythu Bazaar' },
  godown: { x: 1, y: 9, w: 2, h: 2, name: 'Godown' },
};

const UPGRADES = {
  borewell: { name: 'Borewell', te: 'బోరుబావి', lvl: 3, cost: 700, desc: 'Watering soaks a 3×3 area at once.' },
  tractor: { name: 'Tractor', te: 'ట్రాక్టర్', lvl: 5, cost: 1800, desc: 'Plough, sow and harvest 3×3 fields per tap.' },
  drip: { name: 'Drip Irrigation', te: 'బిందు సేద్యం', lvl: 6, cost: 2400, desc: 'Fields stay moist twice as long.' },
  solar: { name: 'Solar Pump', te: 'సోలార్ పంపు', lvl: 9, cost: 5000, desc: 'Automatically waters every field each morning, noon and evening.' },
};
const FARM = { x: 5, y: 6, max: 9 };
const EXPAND = { 5: { cost: 400, lvl: 2 }, 6: { cost: 1200, lvl: 4 }, 7: { cost: 3000, lvl: 6 }, 8: { cost: 6000, lvl: 8 }, 9: { cost: 11000, lvl: 10 } };

const VILLAGERS = [
  ['Lakshmi Akka', '#d9412b'], ['Ramulu Tata', '#6b4a2b'], ['Saidulu Anna', '#26337a'], ['Yadamma', '#b0367a'],
  ['Mallesh', '#2a7a6a'], ['Sathyavathi', '#c46a10'], ['Bhoomaiah', '#3f7a2a'], ['Renuka', '#8a3bb0'],
  ['Venkanna', '#1f6aa8'], ['Komuram Bheemu', '#7a2a2a'], ['Sammakka', '#a8541f'], ['Chinni', '#d1366a'],
];

const FEST = {
  bathukamma: { name: 'Bathukamma', te: 'బతుకమ్మ', desc: 'The floral festival of Telangana! Banti flowers sell for 2× today.' },
  sankranti: { name: 'Sankranti', te: 'సంక్రాంతి', desc: 'Harvest festival! Every harvest gives 2× XP and kites fill the sky.' },
  ugadi: { name: 'Ugadi', te: 'ఉగాది', desc: 'Telugu New Year! Your Ugadi gift has arrived.' },
};

const xpNeed = l => Math.round(16 * Math.pow(l, 1.55) + 12);

// ====================================================================
//  World map
// ====================================================================
const KIND = new Array(MAP * MAP).fill('g');
const idx = (x, y) => y * MAP + x;
const inMap = (x, y) => x >= 0 && y >= 0 && x < MAP && y < MAP;
function setRect(x, y, w, h, k) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (inMap(i, j)) KIND[idx(i, j)] = k; }
setRect(1, 5, 18, 1, 'p');
setRect(15, 5, 1, 15, 'p');
setRect(FARM.x, FARM.y, 9, 9, 'f');
[[1, 13], [2, 13], [1, 14], [2, 14], [3, 14], [0, 15], [1, 15], [2, 15], [3, 15], [1, 16], [2, 16], [3, 16], [2, 17], [3, 17]].forEach(([x, y]) => KIND[idx(x, y)] = 'w');
const PEN = { x: 16, y: 14, w: 3, h: 4 };
setRect(PEN.x, PEN.y, PEN.w, PEN.h, 'n');
for (const [id, b] of Object.entries(STATIC)) setRect(b.x, b.y, b.w, b.h, 'b');
for (const [id, b] of Object.entries(BUILDINGS)) setRect(b.x, b.y, 2, 2, 'b');

const DECO = [];
(function buildDeco() {
  const R = mulberry(7);
  const add = (type, x, y, s = 1) => { const tx = Math.floor(x), ty = Math.floor(y); if (!inMap(tx, ty) || KIND[idx(tx, ty)] !== 'g') return; KIND[idx(tx, ty)] = 'd'; DECO.push({ type, x, y, s, seed: R() * 100 }); };
  [[0.6, 0.7], [19.3, 3.3], [11.5, 17.6], [6.5, 17.7], [0.7, 19.1], [19.3, 19.3], [8.6, 3.5]].forEach(([x, y]) => add('boulder', x, y, 0.8 + R() * 0.5));
  [[3.5, 2.6], [0.6, 3.4], [10.4, 16.6], [13.6, 17.5], [4.3, 12.4], [19.4, 10.4], [8.5, 18.7], [0.5, 11.6], [14.5, 3.5], [12.5, 19.2], [3.5, 19.3], [19.5, 7.2], [0.5, 8.5]].forEach(([x, y]) => add('palm', x, y, 0.9 + R() * 0.3));
  [[2.6, 0.7], [19.4, 0.6], [6.0, 3.5], [11.5, 3.6], [4.6, 18.4], [9.6, 0.6]].forEach(([x, y]) => add('neem', x, y, 0.9 + R() * 0.3));
  add('mango', 18.6, 3.5, 1.1);
  add('haystack', 19.5, 15.4, 1); add('haystack', 19.5, 16.9, 0.85);
  add('well', 14.5, 16.5, 1);
  add('tulsi', 16.5, 3.5, 1);
  add('lamp', 14.5, 6.5, 1); add('lamp', 14.5, 12.5, 1); add('lamp', 3.5, 4.5, 1);
  add('bathukamma', 17.5, 3.6, 1);
  for (let i = 0; i < 70; i++) {
    const x = Math.floor(R() * MAP), y = Math.floor(R() * MAP);
    if (KIND[idx(x, y)] !== 'g') continue;
    add(R() < 0.55 ? 'bush' : 'flowers', x + 0.3 + R() * 0.4, y + 0.3 + R() * 0.4, 0.7 + R() * 0.5);
  }
})();

// ====================================================================
//  State
// ====================================================================
let S;
function newState() {
  const s = {
    v: 1, name: 'Polam Farm', coins: 250, xp: 0, level: 1, compost: 3,
    time: 0.27, day: 1, weather: 'clear', wTimer: 0, solarT: 0,
    farmSize: 4, cap: 60, godownLvl: 0,
    inv: { jowar: 4, maize: 2 },
    plots: [], animals: [], bld: {}, upg: {}, orders: [], mk: {},
    stats: { harvests: 0, orders: 0, earned: 0, made: 0 },
    tut: { plant: false, water: false, harvest: false, order: false, done: false },
    festGiven: {}, settings: { sfx: true, music: true }, selSeed: 'paddy', last: Date.now(),
  };
  for (let i = 0; i < 81; i++) s.plots.push({ t: false, c: null, g: 0, w: 0, f: false });
  // a starter patch: some tilled, a few maize almost ready
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const p = s.plots[j * 9 + i];
    if (j < 2) { p.t = true; }
    if (j === 2 && i < 3) { p.t = true; p.c = 'maize'; p.g = 0.82; p.w = 1; }
  }
  for (const id in BUILDINGS) s.bld[id] = { owned: false, q: [], done: [] };
  for (const id in ITEMS) s.mk[id] = { mul: 1, hist: [1, 1, 1, 1, 1, 1, 1] };
  return s;
}
function save() { if (!S) return; S.last = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
    const d = JSON.parse(raw); const base = newState();
    const s = Object.assign(base, d);
    for (const id in BUILDINGS) if (!s.bld[id]) s.bld[id] = { owned: false, q: [], done: [] };
    for (const id in ITEMS) if (!s.mk[id]) s.mk[id] = { mul: 1, hist: [1, 1, 1, 1, 1, 1, 1] };
    s.settings = Object.assign({ sfx: true, music: true }, s.settings);
    return s;
  } catch (e) { return null; }
}

const seasonIdx = () => Math.floor((S.day - 1) / SEASON_DAYS) % 3;
const season = () => SEASONS[seasonIdx()];
const dayInSeason = () => (S.day - 1) % SEASON_DAYS + 1;
function festival() {
  const s = season().id, d = dayInSeason();
  if (s === 'vanakalam' && d === SEASON_DAYS) return 'bathukamma';
  if (s === 'yasangi' && d === 1) return 'sankranti';
  if (s === 'endakalam' && d === 1) return 'ugadi';
  return null;
}
const invCount = () => Object.values(S.inv).reduce((a, b) => a + b, 0);
const has = (id, n = 1) => (S.inv[id] || 0) >= n;
function addItem(id, n) {
  const room = S.cap - invCount();
  const k = Math.min(n, room);
  if (k > 0) S.inv[id] = (S.inv[id] || 0) + k;
  if (k < n) { toast('Godown is full! Sell or upgrade storage.', 'err'); bumpStore(); }
  return k;
}
function takeItem(id, n) { S.inv[id] -= n; if (S.inv[id] <= 0) delete S.inv[id]; }
function priceOf(id) {
  let p = ITEMS[id].price * S.mk[id].mul;
  if (festival() === 'bathukamma' && id === 'marigold') p *= 2;
  return Math.max(1, Math.round(p));
}
function inSeason(cropId) { return CROPS[cropId].seasons.includes(season().id); }
const plotXY = i => ({ x: FARM.x + i % 9, y: FARM.y + Math.floor(i / 9) });
const plotAt = (x, y) => { const dx = x - FARM.x, dy = y - FARM.y; if (dx < 0 || dy < 0 || dx >= 9 || dy >= 9) return -1; return dy * 9 + dx; };
const owned = i => (i % 9) < S.farmSize && Math.floor(i / 9) < S.farmSize;

// ====================================================================
//  Canvas & camera
// ====================================================================
const cv = $('#game'), ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
const cam = { x: 0, y: 330, z: 1, tz: 1 };
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
}
function fitCamera() {
  const fit = Math.min(W / (MAP * TW * 0.98), H / (MAP * TH + 260));
  const mobile = W < 700;
  cam.z = cam.tz = clamp(mobile ? Math.max(fit, 0.62) : fit * 1.3, 0.35, 2.4);
  const c = iso(FARM.x + 3.5, FARM.y + 3);
  cam.x = mobile ? c.x : c.x * 0.5; cam.y = mobile ? c.y : lerp(MAP * TH / 2, c.y, 0.5) + 10;
}
const toWorld = (sx, sy) => ({ x: (sx - W / 2) / cam.z + cam.x, y: (sy - H / 2) / cam.z + cam.y });
function toTile(wx, wy) { const a = wx / (TW / 2), b = wy / (TH / 2); return { x: (a + b) / 2, y: (b - a) / 2 }; }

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
//  Simulation
// ====================================================================
function daylight(t = S.time) { return smooth(0.2, 0.3, t) * (1 - smooth(0.72, 0.82, t)); }
function dryRate() {
  let r = 1 / 75 * season().dry;
  if (S.weather === 'heat') r *= 1.6;
  if (S.upg.drip) r *= 0.5;
  if (daylight() < 0.3) r *= 0.55;
  return r;
}
let lastWeatherHour = -1;
function tick(dt, offline = false) {
  // time
  S.time += dt / DAY_LEN;
  if (S.time >= 1) { S.time -= 1; newDay(offline); }
  // weather, rolled every in-game hour
  const hour = Math.floor(S.time * 24);
  if (hour !== lastWeatherHour) {
    lastWeatherHour = hour;
    const se = season(), wet = S.weather === 'rain' || S.weather === 'storm';
    if (wet) { if (Math.random() < 0.18) S.weather = 'clear'; else if (se.id === 'vanakalam' && Math.random() < 0.12) S.weather = S.weather === 'rain' ? 'storm' : 'rain'; }
    else if (Math.random() < se.rain * 0.16) { S.weather = se.id === 'vanakalam' && Math.random() < 0.25 ? 'storm' : 'rain'; if (!offline) toast(S.weather === 'storm' ? 'A monsoon storm rolls in — fields are watered!' : 'Rain! The fields drink deep.', 'good'); }
    else if (S.weather === 'heat' && (hour > 16 || hour < 10)) S.weather = 'clear';
    else if (S.weather === 'clear' && se.id === 'endakalam' && hour >= 10 && hour <= 15 && Math.random() < 0.3) { S.weather = 'heat'; if (!offline) toast('Heatwave! Fields are drying faster.', 'err'); }
    if (S.weather === 'clear' && season().id === 'yasangi' && hour >= 5 && hour <= 8 && Math.random() < 0.5) S.weather = 'mist';
    else if (S.weather === 'mist' && hour > 9) S.weather = 'clear';
  }
  // solar pump
  if (S.upg.solar) { S.solarT += dt; if (S.solarT > DAY_LEN / 3) { S.solarT = 0; waterAll(); } }
  // plots
  const wet = S.weather === 'rain' || S.weather === 'storm';
  const dr = dryRate();
  for (let i = 0; i < 81; i++) {
    const p = S.plots[i]; if (!p.t) continue;
    if (wet) p.w = 1; else p.w = Math.max(0, p.w - dr * dt * (p.c && CROPS[p.c].thirsty ? 1.3 : 1));
    if (p.c && p.g < 1 && p.w > 0) {
      const cr = CROPS[p.c];
      p.g = Math.min(1, p.g + dt / cr.time * (inSeason(p.c) ? 1.35 : 0.8) * (p.f ? 1.5 : 1));
      if (p.g >= 1 && !offline) { const c = tileCenter(plotXY(i).x, plotXY(i).y); burst(c.x, c.y - 8, 6, ['#fff6b0', '#ffd23a'], { spread: 20, up: 40, grav: 20, life: 0.8, shape: 'star' }); }
    }
  }
  // animals
  for (const a of S.animals) {
    if (a.fed && !a.ready) { a.timer += dt; if (a.timer >= ANIMALS[a.type].time) { a.ready = true; a.fed = false; } }
  }
  // buildings
  for (const id in S.bld) {
    const b = S.bld[id]; if (!b.owned || !b.q.length) continue;
    const job = b.q[0]; job.t += dt;
    const r = BUILDINGS[id].recipes[job.r];
    if (job.t >= r.time) { b.q.shift(); b.done.push(r.out); }
  }
  // orders refill
  for (const o of S.orders) if (o.wait > 0) { o.wait -= dt; if (o.wait <= 0) Object.assign(o, genOrder()); }
  while (S.orders.length < orderSlots()) S.orders.push(genOrder());
}
function orderSlots() { return S.level >= 6 ? 6 : S.level >= 3 ? 5 : 4; }
function newDay(offline) {
  S.day++;
  // market random walk with mean reversion; recover from player selling
  for (const id in S.mk) {
    const m = S.mk[id];
    m.mul = clamp(m.mul + (1 - m.mul) * 0.35 + rand(-0.14, 0.14), 0.65, 1.5);
    m.hist.push(m.mul); if (m.hist.length > 7) m.hist.shift();
  }
  const fest = festival();
  if (!offline) {
    if (dayInSeason() === 1) toast(`${season().name} (${season().te}) begins — ${season().sub}`, 'good');
    if (fest) toast(`${FEST[fest].name} today! ${FEST[fest].desc}`, 'good');
  }
  if (fest === 'ugadi' && !S.festGiven['u' + S.day]) { S.festGiven['u' + S.day] = 1; const g = 120 * S.level; S.coins += g; if (!offline) toast(`Ugadi gift: +₹${fmt(g)}  ·  Ugadi Subhakankshalu!`, 'good'); }
  if ((season().id === 'vanakalam' || season().id === 'yasangi') && dayInSeason() === 1) {
    const g = 15 * S.farmSize * S.farmSize; S.coins += g; if (!offline) toast(`Rythu Sahayam: +₹${fmt(g)} season support for your ${S.farmSize * S.farmSize} fields`, 'good');
  }
  save();
}
function unlockedItems() {
  const out = [];
  for (const id in CROPS) if (CROPS[id].lvl <= S.level) out.push(id);
  for (const t in ANIMALS) if (S.animals.some(a => a.type === t)) out.push(ANIMALS[t].product);
  for (const id in BUILDINGS) if (S.bld[id].owned) for (const r of BUILDINGS[id].recipes) out.push(r.out);
  return out;
}
let orderSeq = 1;
function genOrder() {
  const pool = unlockedItems(); const n = Math.min(pool.length, irand(1, S.level >= 4 ? 3 : 2));
  const items = {}; const fest = festival();
  if (fest === 'bathukamma' && CROPS.marigold.lvl <= S.level && Math.random() < 0.6) items.marigold = irand(2, 5);
  while (Object.keys(items).length < n) {
    const id = pick(pool); if (items[id]) continue;
    const k = ITEMS[id].kind; const base = k === 'product' ? irand(1, 2) : k === 'animal' ? irand(1, 3) : irand(2, 3 + Math.floor(S.level / 2));
    items[id] = base;
  }
  let val = 0; for (const id in items) val += ITEMS[id].price * items[id];
  const v = pick(VILLAGERS);
  return { id: orderSeq++, who: v[0], col: v[1], items, coins: Math.round(val * rand(1.3, 1.65)), xp: Math.max(3, Math.round(val / 9)), wait: 0 };
}
function gainXP(n, wx, wy) {
  S.xp += n;
  if (wx !== undefined) floatText(wx, wy - 18, `+${n} XP`, null, '#bff59a');
  let leveled = false;
  while (S.xp >= xpNeed(S.level)) { S.xp -= xpNeed(S.level); S.level++; leveled = true; }
  if (leveled) setTimeout(showLevelUp, 300);
}

// ---------- player actions ----------
function areaTargets(i, big) {
  if (!big) return [i];
  const { x, y } = plotXY(i), out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const j = plotAt(x + dx, y + dy); if (j >= 0 && owned(j)) out.push(j); }
  return out;
}
let lastErr = 0;
function err(msg) { const n = performance.now(); if (n - lastErr > 900) { toast(msg, 'err'); SFX.error(); lastErr = n; } }
function doPlough(i) {
  let n = 0;
  for (const j of areaTargets(i, S.upg.tractor)) { const p = S.plots[j]; if (!p.t) { p.t = true; p.w = 0; n++; const { x, y } = plotXY(j), c = tileCenter(x, y); burst(c.x, c.y, 8, ['#8a5a3b', '#a8714a', '#6b4429'], { spread: 30, up: 50, size: 1.2 }); } }
  if (n) SFX.till(); return n;
}
function doPlant(i, crop) {
  crop = crop || S.selSeed; const cr = CROPS[crop];
  if (cr.lvl > S.level) { err(`${ITEMS[crop].name} unlocks at level ${cr.lvl}`); return 0; }
  let n = 0;
  for (const j of areaTargets(i, S.upg.tractor)) {
    const p = S.plots[j]; if (!p.t || p.c) continue;
    if (S.coins < cr.seed) { err('Not enough rupees for seeds'); break; }
    S.coins -= cr.seed; p.c = crop; p.g = 0; p.f = false; n++;
    const { x, y } = plotXY(j), c = tileCenter(x, y); burst(c.x, c.y, 5, ['#6cb33f', '#a3d36b'], { spread: 18, up: 30, size: 0.9 });
  }
  if (n) { SFX.plant(); S.tut.plant = true; floatText(tileCenter(plotXY(i).x, plotXY(i).y).x, tileCenter(plotXY(i).x, plotXY(i).y).y, `-₹${cr.seed * n}`, null, '#ffd0c0'); }
  return n;
}
function doWater(i) {
  let n = 0;
  for (const j of areaTargets(i, S.upg.borewell)) { const p = S.plots[j]; if (p.t && p.w < 0.95) { p.w = 1; n++; const { x, y } = plotXY(j), c = tileCenter(x, y); burst(c.x, c.y - 4, 7, ['#7fd0ff', '#bfe9ff', '#3fa0e0'], { spread: 26, up: 50, size: 1 }); } }
  if (n) { SFX.water(); S.tut.water = true; } return n;
}
function waterAll() { for (const p of S.plots) if (p.t) p.w = 1; }
function doCompost(i) {
  const p = S.plots[i];
  if (!p.c || p.g >= 1) { err('Compost works on growing crops'); return 0; }
  if (p.f) { err('Already composted'); return 0; }
  if (S.compost <= 0) { err('No compost — buy more in Build ▸ Supplies'); return 0; }
  S.compost--; p.f = true; const { x, y } = plotXY(i), c = tileCenter(x, y); burst(c.x, c.y, 10, ['#5a3a1a', '#7cbf45', '#3e2a12'], { spread: 20, up: 40 }); SFX.plant(); return 1;
}
function doHarvest(i) {
  let n = 0, xpTot = 0; const c0 = tileCenter(plotXY(i).x, plotXY(i).y);
  const got = {};
  for (const j of areaTargets(i, S.upg.tractor)) {
    const p = S.plots[j]; if (!p.c || p.g < 1) continue;
    let y = 2 + (p.f ? 1 : 0) + (inSeason(p.c) && Math.random() < 0.4 ? 1 : 0);
    if (S.cap - invCount() <= 0) { err('Godown is full! Sell crops at the Rythu Bazaar.'); bumpStore(); break; }
    const k = addItem(p.c, y); got[p.c] = (got[p.c] || 0) + k;
    let xp = CROPS[p.c].lvl + 1; if (festival() === 'sankranti') xp *= 2; xpTot += xp;
    const { x, y: yy } = plotXY(j), c = tileCenter(x, yy);
    burst(c.x, c.y - 6, 10, cropColors(p.c), { spread: 34, up: 70 });
    p.c = null; p.g = 0; p.f = false; n++; S.stats.harvests++;
  }
  if (n) {
    SFX.harvest(); S.tut.harvest = true;
    let off = 0; for (const id in got) { floatText(c0.x + off, c0.y - 10, `+${got[id]}`, id); off += 26; }
    gainXP(xpTot, c0.x, c0.y - 18);
  }
  return n;
}
function cropColors(id) { return { jowar: ['#c79a55', '#e3c48a'], maize: ['#f6c63a', '#7cc24a'], paddy: ['#e8c34a', '#d6a82e', '#8aa83a'], groundnut: ['#d9b47a', '#6cb33f'], marigold: ['#f39c12', '#f7c31b'], cotton: ['#ffffff', '#eeeeee'], chilli: ['#d42a1e', '#3f8f32'], turmeric: ['#f2b41e', '#d98a1c'], sugarcane: ['#7a4a6a', '#6aa33a'] }[id]; }

// smart action decided by plot state
function smartAction(i) {
  const p = S.plots[i];
  if (!p.t) return 'plough';
  if (!p.c) return 'seed';
  if (p.g >= 1) return 'harvest';
  if (p.w <= 0.05) return 'water';
  return 'inspect';
}
function applyAction(act, i) {
  switch (act) {
    case 'plough': return doPlough(i);
    case 'seed': return doPlant(i);
    case 'water': return doWater(i);
    case 'harvest': return doHarvest(i);
    case 'compost': return doCompost(i);
  }
  return 0;
}

// ====================================================================
//  Rendering — static ground cache
// ====================================================================
const GC = document.createElement('canvas'); const gctx = GC.getContext('2d');
const GS = 2; const G_OX = MAP * TW / 2 + 8, G_OY = 40, CLIFF = 130;
let groundSeason = -1;
function buildGround() {
  groundSeason = seasonIdx();
  GC.width = (MAP * TW + 16) * GS; GC.height = (MAP * TH + CLIFF + 60) * GS;
  const c = gctx; c.setTransform(GS, 0, 0, GS, G_OX * GS, G_OY * GS); c.clearRect(-G_OX, -G_OY, GC.width, GC.height);
  const se = SEASONS[groundSeason]; const R = mulberry(11);
  // cliffs (front faces)
  const depth = []; for (let i = 0; i <= MAP; i++) depth.push(CLIFF * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))) + 20);
  const strata = (x1, y1, x2, y2, d1, d2, side) => {
    const g = c.createLinearGradient(0, Math.min(y1, y2), 0, Math.max(y1, y2) + Math.max(d1, d2));
    g.addColorStop(0, side ? '#b0582e' : '#c8693a'); g.addColorStop(0.25, side ? '#8e4424' : '#a85530'); g.addColorStop(0.55, side ? '#6e3a24' : '#83432a'); g.addColorStop(0.8, side ? '#4e3a34' : '#5e4840'); g.addColorStop(1, side ? '#3a2e2c' : '#463834');
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x2, y2 + d2); c.lineTo((x1 + x2) / 2, (y1 + y2) / 2 + (d1 + d2) / 2 + 14); c.lineTo(x1, y1 + d1); c.closePath(); c.fillStyle = g; c.fill();
  };
  for (let i = 0; i < MAP; i++) { // left face along y = MAP
    const a = iso(i, MAP), b = iso(i + 1, MAP); strata(a.x, a.y, b.x, b.y, depth[i], depth[i + 1], false);
    const a2 = iso(MAP, i), b2 = iso(MAP, i + 1); strata(a2.x, a2.y, b2.x, b2.y, depth[MAP - i], depth[MAP - i - 1], true);
  }
  // strata lines + rocks
  c.globalAlpha = 0.25;
  for (let k = 1; k < 4; k++) {
    c.beginPath(); for (let i = 0; i <= MAP; i++) { const p = iso(i, MAP); c.lineTo(p.x, p.y + k * 18 + Math.sin(i * 2) * 3); } c.strokeStyle = '#3a1e10'; c.lineWidth = 1.5; c.stroke();
    c.beginPath(); for (let i = MAP; i >= 0; i--) { const p = iso(MAP, i); c.lineTo(p.x, p.y + k * 18 + Math.sin(i * 2.3) * 3); } c.stroke();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const t = R() * MAP, left = R() < 0.5; const p = left ? iso(t, MAP) : iso(MAP, t); ellipse(c, p.x, p.y + 30 + R() * 60, 4 + R() * 7, 3 + R() * 4, R() < 0.5 ? '#6e5a50' : '#8a7064'); }
  // hanging roots
  for (let i = 0; i < 26; i++) { const t = R() * MAP, left = R() < 0.5; const p = left ? iso(t, MAP) : iso(MAP, t); line(c, p.x, p.y + 4, p.x + rand(-3, 3), p.y + 14 + R() * 26, '#4a6a2a', 1.4); }
  // grass lip
  c.beginPath(); let p0 = iso(0, MAP); c.moveTo(p0.x, p0.y); let p1 = iso(MAP, MAP); c.lineTo(p1.x, p1.y); let p2 = iso(MAP, 0); c.lineTo(p2.x, p2.y);
  c.strokeStyle = shade(se.grass2, -0.15); c.lineWidth = 7; c.lineJoin = 'round'; c.stroke();

  // tiles
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) {
    const k = KIND[idx(x, y)], a = iso(x, y), r = R();
    const pts = [a.x, a.y, a.x + TW / 2, a.y + TH / 2, a.x, a.y + TH, a.x - TW / 2, a.y + TH / 2];
    if (k === 'p') {
      poly(c, pts, mix('#c27a4a', '#b06a3c', r));
      for (let i = 0; i < 6; i++) circle(c, a.x + rand(-14, 14), a.y + TH / 2 + rand(-6, 6), 0.9, 'rgba(255,220,180,.35)');
      line(c, a.x - 10, a.y + TH / 2 - 2, a.x + 6, a.y + TH / 2 + 6, 'rgba(90,40,20,.18)', 2);
    } else if (k === 'w') {
      poly(c, pts, '#3d8fb8');
    } else if (k === 'n') {
      poly(c, pts, mix('#b5935a', se.grass2, 0.35 + r * 0.3));
      for (let i = 0; i < 5; i++) circle(c, a.x + rand(-16, 16), a.y + TH / 2 + rand(-7, 7), 1.2, 'rgba(90,60,30,.3)');
    } else {
      poly(c, pts, mix(se.grass, se.grass2, r * 0.7));
      // subtle checker light
      if ((x + y) % 2) poly(c, pts, 'rgba(255,255,255,.035)');
      if (k !== 'f') for (let i = 0; i < 4; i++) {
        const gx = a.x + rand(-18, 18), gy = a.y + TH / 2 + rand(-7, 7); const gc = shade(se.grass2, -0.18);
        line(c, gx, gy, gx - 2, gy - 4, gc, 1); line(c, gx, gy, gx + 1, gy - 5, gc, 1); line(c, gx, gy, gx + 3, gy - 3, gc, 1);
      }
    }
  }
  // pond: soften with rim & lotus
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) if (KIND[idx(x, y)] === 'w') {
    const a = iso(x + 0.5, y + 0.5);
    for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) {
      const nx = x + dx, ny = y + dy; if (inMap(nx, ny) && KIND[idx(nx, ny)] === 'w') continue;
      const m = iso(x + 0.5 + dx * 0.5, y + 0.5 + dy * 0.5);
      for (let k = 0; k < 4; k++) ellipse(c, m.x + rand(-10, 10) * (dy !== 0 ? 1 : 0.4), m.y + rand(-4, 4), 4 + rand(0, 3), 2.5 + rand(0, 1.5), mix('#9a8f86', '#c9bfb5', R()));
    }
  }
  const lotus = [[1.5, 14.3], [2.6, 15.6], [1.3, 15.7], [3.2, 16.6], [2.2, 13.6]];
  for (const [x, y] of lotus) { const a = iso(x, y); ellipse(c, a.x, a.y, 7, 3.5, '#3f8f3a'); ellipse(c, a.x + 1, a.y - 0.5, 5, 2.4, '#5aaa48'); if (R() < 0.7) { for (let k = 0; k < 5; k++) leafAt(c, a.x + 2, a.y - 2, 5, -PI / 2 + (k - 2) * 0.45, 1.8, k % 2 ? '#f4a6c0' : '#ec7fa6'); circle(c, a.x + 2, a.y - 3, 1.2, '#ffd23a'); } }
  // muddy ring around pen
}

// ====================================================================
//  Rendering — plants
// ====================================================================
const JIT = []; { const R = mulberry(3); for (let i = 0; i < 81 * 9; i++) JIT.push([R() - 0.5, R() - 0.5, R()]); }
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
function drawProd(c, id, b, night, tnow) {
  const { x, y } = b, st = S.bld[id];
  if (!st.owned) { // empty lot
    const pts = [iso(x, y), iso(x + 2, y), iso(x + 2, y + 2), iso(x, y + 2)];
    c.save(); c.setLineDash([5, 4]); poly(c, pts.flatMap(p => [p.x, p.y]), 'rgba(90,60,30,.12)', 'rgba(255,255,255,.55)', 1.5); c.restore();
    const p = iso(x + 1, y + 1.4); line(c, p.x, p.y, p.x, p.y - 20, '#6b3f16', 2); rrect(c, p.x - 14, p.y - 30, 28, 14, 3); c.fillStyle = BUILDINGS[id].lvl <= S.level ? '#f2b41e' : '#cdbb9a'; c.fill();
    c.fillStyle = '#3a2313'; c.font = '800 8px "Baloo Tammudu 2",sans-serif'; c.textAlign = 'center'; c.fillText(BUILDINGS[id].lvl <= S.level ? 'BUILD' : 'Lv ' + BUILDINGS[id].lvl, p.x, p.y - 20); c.textAlign = 'left';
    return;
  }
  const cen = iso(x + 1, y + 1);
  ellipse(c, cen.x, cen.y + 6, 64, 28, 'rgba(0,0,0,.14)');
  const busy = st.q.length > 0;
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
  if (st.done.length) { bubble(c, top.x, top.y + Math.sin(tnow * 4) * 3, st.done[0], st.done.length); }
  else if (busy) { const r = BUILDINGS[id].recipes[st.q[0].r]; ring(c, top.x, top.y, st.q[0].t / r.time, r.out); }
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
      if (festival() !== 'bathukamma') break;
      const rings = ['#e05a8a', '#f2c81e', '#f39c12', '#8a3bb0', '#f2c81e', '#d9412b', '#ffffff'];
      ellipse(c, p.x, p.y + 1, 14, 5, 'rgba(0,0,0,.18)'); ellipse(c, p.x, p.y - 2, 14, 6, '#b8862e');
      for (let k = 0; k < rings.length; k++) { const r = 12 - k * 1.6, yy = p.y - 4 - k * 4; ellipse(c, p.x, yy, r, r * 0.45, shade(rings[k], -0.2)); ellipse(c, p.x, yy - 1.5, r, r * 0.45, rings[k]); }
      circle(c, p.x, p.y - 34, 3, '#f2b41e');
      if (night > 0.05) LIGHTS.push({ x: p.x, y: p.y - 30, r: 30, a: night });
      break;
    }
  }
}
function drawArch(c, tnow) { // Kakatiya-style stone gateway
  const p = iso(15.5, 19.6), sc = 1;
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
function updateAnimals(dt) {
  for (const a of S.animals) {
    if (a.tx === undefined || Math.hypot(a.tx - a.x, a.ty - a.y) < 0.05) {
      a.moving = false; a.pause = (a.pause || 0) - dt;
      if (a.pause <= 0) { a.tx = PEN.x + 0.35 + Math.random() * (PEN.w - 0.7); a.ty = PEN.y + 0.35 + Math.random() * (PEN.h - 0.7); a.pause = rand(1.5, 5); }
      continue;
    }
    const sp = a.type === 'buffalo' ? 0.25 : a.type === 'sheep' ? 0.35 : 0.55;
    const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy), st = Math.min(d, sp * dt);
    a.x += dx / d * st; a.y += dy / d * st; a.moving = true; a.dir = (dx - dy) >= 0 ? 1 : -1;
    if (d < 0.05) { a.tx = a.x; a.ty = a.y; }
  }
}

// ====================================================================
//  Main render
// ====================================================================
let tnow = 0, hoverTile = null, flash = 0;
const rainDrops = []; for (let i = 0; i < 220; i++) rainDrops.push({ x: Math.random(), y: Math.random(), s: rand(0.7, 1.3) });
const stars = []; for (let i = 0; i < 140; i++) stars.push({ x: Math.random(), y: Math.random() * 0.7, r: rand(0.4, 1.4), t: rand(0, TAU) });
function initClouds() { clouds = []; for (let i = 0; i < 9; i++) clouds.push({ x: rand(-900, 900), y: rand(-60, 760), s: rand(0.7, 1.5), v: rand(6, 14), alt: rand(150, 260) }); }

function skyColors() {
  const t = S.time, L = daylight();
  const dusk = Math.max(smooth(0.18, 0.26, t) * (1 - smooth(0.26, 0.34, t)), smooth(0.68, 0.76, t) * (1 - smooth(0.76, 0.84, t)));
  let top = mix('#0a1230', '#4aa6e8', L), bot = mix('#1d2f66', '#cdebfa', L);
  top = mix(top, '#5a4a8a', dusk * 0.7); bot = mix(bot, '#ffb070', dusk * 0.85);
  const wet = S.weather === 'rain' || S.weather === 'storm';
  if (wet) { top = mix(top, '#56606e', 0.6 * L + 0.2); bot = mix(bot, '#9aa4b0', 0.6 * L + 0.1); }
  if (S.weather === 'heat') { bot = mix(bot, '#ffd9a0', 0.4); }
  return { top, bot, L, dusk };
}
function render(dt) {
  const { top, bot, L, dusk } = skyColors();
  const night = 1 - L;
  LIGHTS.length = 0;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stars & moon / sun
  if (night > 0.3) { ctx.globalAlpha = (night - 0.3) / 0.7; for (const s of stars) { circle(ctx, s.x * W, s.y * H, s.r * (0.7 + 0.3 * Math.sin(tnow * 2 + s.t)), '#fff'); } ctx.globalAlpha = 1; }
  const sunA = (S.time - 0.25) / 0.5 * PI, sx = W / 2 - Math.cos(sunA) * W * 0.42, sy = H * 0.62 - Math.sin(sunA) * H * 0.5;
  if (S.time > 0.2 && S.time < 0.8) { const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 80); sg.addColorStop(0, dusk > 0.2 ? 'rgba(255,200,120,.9)' : 'rgba(255,250,220,.95)'); sg.addColorStop(0.18, dusk > 0.2 ? 'rgba(255,170,80,.6)' : 'rgba(255,245,200,.6)'); sg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - 80, sy - 80, 160, 160); }
  else { const ma = ((S.time + 0.5) % 1 - 0.25) / 0.5 * PI, mx = W / 2 - Math.cos(ma) * W * 0.4, my = H * 0.6 - Math.sin(ma) * H * 0.48; circle(ctx, mx, my, 16, '#f5f0dc'); circle(ctx, mx + 6, my - 4, 14, mix('#0a1230', top, 0.5)); const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 70); mg.addColorStop(0, 'rgba(240,240,255,.25)'); mg.addColorStop(1, 'rgba(240,240,255,0)'); ctx.fillStyle = mg; ctx.fillRect(mx - 70, my - 70, 140, 140); }

  // world
  ctx.setTransform(DPR * cam.z, 0, 0, DPR * cam.z, DPR * (W / 2 - cam.x * cam.z), DPR * (H / 2 - cam.y * cam.z));
  const view = { x0: cam.x - W / 2 / cam.z - 80, x1: cam.x + W / 2 / cam.z + 80, y0: cam.y - H / 2 / cam.z - 120, y1: cam.y + H / 2 / cam.z + 80 };
  // clouds below island
  for (const cl of clouds) { if (cl.y > 520) drawCloud(ctx, cl.x, cl.y + 200, cl.s * 1.3, L, 0.55); }
  // island shadow glow
  ctx.drawImage(GC, -G_OX, -G_OY, GC.width / GS, GC.height / GS);

  // dynamic ground: pond shimmer
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) if (KIND[idx(x, y)] === 'w') {
    const a = iso(x + 0.5, y + 0.5);
    for (let k = 0; k < 2; k++) { const ph = tnow * 0.8 + x * 1.3 + y * 0.7 + k * 3; line(ctx, a.x - 8 + Math.sin(ph) * 6, a.y - 4 + k * 7, a.x + 2 + Math.sin(ph) * 6, a.y - 4 + k * 7, `rgba(255,255,255,${0.18 + 0.12 * Math.sin(ph * 1.7)})`, 1.2); }
  }
  // farm plots ground
  for (let i = 0; i < 81; i++) {
    const { x, y } = plotXY(i), a = iso(x, y);
    if (a.x < view.x0 || a.x > view.x1 || a.y < view.y0 || a.y > view.y1) continue;
    const p = S.plots[i], own = owned(i);
    if (!own) { // wild ground
      poly(ctx, [a.x, a.y, a.x + TW / 2, a.y + TH / 2, a.x, a.y + TH, a.x - TW / 2, a.y + TH / 2], 'rgba(60,50,20,.12)');
      const j = JIT[i * 9]; if (j[2] < 0.5) { const q = iso(x + 0.3 + j[0] * 0.3, y + 0.5 + j[1] * 0.3); line(ctx, q.x, q.y, q.x - 2, q.y - 5, '#6a7a2a', 1.2); line(ctx, q.x, q.y, q.x + 2, q.y - 6, '#5a6a2a', 1.2); }
      if (j[2] > 0.8) ellipse(ctx, iso(x + 0.6, y + 0.4).x, iso(x + 0.6, y + 0.4).y, 3, 2, '#9a958c');
      continue;
    }
    if (!p.t) { ctx.save(); ctx.setLineDash([3, 4]); poly(ctx, [a.x, a.y + 3, a.x + TW / 2 - 5, a.y + TH / 2, a.x, a.y + TH - 3, a.x - TW / 2 + 5, a.y + TH / 2], null, 'rgba(255,255,255,.4)', 1); ctx.restore(); continue; }
    const wet = p.w > 0.05, inset = 3;
    const pts = [a.x, a.y + inset * 0.5, a.x + TW / 2 - inset, a.y + TH / 2, a.x, a.y + TH - inset * 0.5, a.x - TW / 2 + inset, a.y + TH / 2];
    // soil raised bed
    poly(ctx, [pts[6], pts[7], pts[4], pts[5], pts[4], pts[5] + 3, pts[6], pts[7] + 3], wet ? '#3e2617' : '#6b4026');
    poly(ctx, [pts[4], pts[5], pts[2], pts[3], pts[2], pts[3] + 3, pts[4], pts[5] + 3], wet ? '#33200f' : '#5a361f');
    const soil = wet ? mix('#7a4a2c', '#4f301c', p.w) : '#a4693f';
    poly(ctx, pts, soil);
    // furrows (along x)
    for (let k = 1; k < 4; k++) { const t = k / 4; const s1 = iso(x + 0.1, y + t), s2 = iso(x + 0.9, y + t); line(ctx, s1.x, s1.y, s2.x, s2.y, wet ? 'rgba(20,10,5,.35)' : 'rgba(90,45,20,.4)', 1.4); line(ctx, s1.x, s1.y + 1.3, s2.x, s2.y + 1.3, wet ? 'rgba(255,255,255,.06)' : 'rgba(255,210,160,.18)', 0.8); }
    if (p.c === 'paddy' && wet) { ctx.globalAlpha = 0.35 * p.w; poly(ctx, pts, '#7fc7e8'); ctx.globalAlpha = 1; const sh = iso(x + 0.3 + Math.sin(tnow + i) * 0.05, y + 0.3); line(ctx, sh.x - 6, sh.y + 4, sh.x + 6, sh.y + 4, 'rgba(255,255,255,.3)', 1); }
    if (p.f) for (let k = 0; k < 6; k++) { const j = JIT[i * 9 + k]; const q = iso(x + 0.5 + j[0] * 0.7, y + 0.5 + j[1] * 0.7); circle(ctx, q.x, q.y, 1, '#2a1a0a'); }
  }
  // hover highlight
  if (hoverTile && !dragging) { const a = iso(hoverTile.x, hoverTile.y); poly(ctx, [a.x, a.y, a.x + TW / 2, a.y + TH / 2, a.x, a.y + TH, a.x - TW / 2, a.y + TH / 2], 'rgba(255,255,255,.12)', 'rgba(255,255,255,.85)', 1.5); }

  // cloud shadows on ground
  for (const cl of clouds) if (cl.y <= 520) { ellipse(ctx, cl.x, cl.y + 20, 90 * cl.s, 34 * cl.s, `rgba(20,30,40,${0.07 * (0.3 + L)})`); }

  // objects
  const objs = [];
  for (let i = 0; i < 81; i++) {
    const p = S.plots[i]; if (!p.c) continue;
    const { x, y } = plotXY(i), a = iso(x + 0.5, y + 0.5);
    if (a.x < view.x0 || a.x > view.x1 || a.y < view.y0 || a.y > view.y1 + 40) continue;
    objs.push({ d: x + y + 0.5, f: () => drawPlot(i, x, y) });
  }
  for (const d of DECO) objs.push({ d: d.x + d.y - 0.5, f: () => drawDeco(ctx, d, tnow, night) });
  objs.push({ d: 16 + 1 + 2.2, f: () => drawHouse(ctx, STATIC.house, night) });
  objs.push({ d: 1 + 6 + 2.2, f: () => drawMarket(ctx, STATIC.market, night) });
  objs.push({ d: 1 + 9 + 2.2, f: () => drawGodown(ctx, STATIC.godown) });
  for (const id in BUILDINGS) { const b = BUILDINGS[id]; objs.push({ d: b.x + b.y + 2.2, f: () => drawProd(ctx, id, b, night, tnow) }); }
  for (const a of S.animals) objs.push({ d: a.x + a.y, f: () => drawAnimal(ctx, a, tnow) });
  // fence
  const { x: px, y: py, w: pw, h: ph } = PEN;
  for (let k = 0; k < pw; k++) { objs.push({ d: px + k + py - 0.6, f: () => drawFenceSeg(ctx, px + k, py, px + k + 1, py) }); objs.push({ d: px + k + py + ph + 0.4, f: () => drawFenceSeg(ctx, px + k, py + ph, px + k + 1, py + ph) }); }
  for (let k = 0; k < ph; k++) { if (k !== 1) objs.push({ d: px + py + k - 0.6, f: () => drawFenceSeg(ctx, px, py + k, px, py + k + 1) }); objs.push({ d: px + pw + py + k + 0.4, f: () => drawFenceSeg(ctx, px + pw, py + k, px + pw, py + k + 1) }); }
  objs.push({ d: px + pw + py + ph + 0.5, f: () => { const a = iso(px + pw, py + ph); line(ctx, a.x, a.y + 1, a.x, a.y - 16, '#6b3f16', 2.6); } });
  objs.push({ d: 35.5, f: () => drawArch(ctx, tnow) });
  for (const ct of carts) objs.push({ d: 15.5 + lerp(5.5, 20, ct.t), f: () => drawCart(ctx, ct) });
  objs.sort((a, b) => a.d - b.d);
  for (const o of objs) o.f();

  // Sankranti kites
  if (festival() === 'sankranti') drawKites(ctx);
  // birds
  for (const b of birds) { const fl = Math.sin(tnow * 12 + b.o) * 3; ctx.beginPath(); ctx.moveTo(b.x - 5, b.y - fl); ctx.quadraticCurveTo(b.x - 2, b.y - 2, b.x, b.y); ctx.quadraticCurveTo(b.x + 2, b.y - 2, b.x + 5, b.y - fl); ctx.strokeStyle = L > 0.4 ? '#2a2a3a' : '#cfd6ff'; ctx.lineWidth = 1.3; ctx.stroke(); }
  // clouds above
  for (const cl of clouds) if (cl.y <= 520) { const tt = toTile(cl.x, cl.y - cl.alt), edge = Math.min(tt.x, tt.y, MAP - tt.x, MAP - tt.y); const a = (S.weather === 'rain' || S.weather === 'storm' ? 0.95 : 0.85) * (0.15 + 0.85 * smooth(-1, -4, edge)); drawCloud(ctx, cl.x, cl.y - cl.alt, cl.s, L, a); }

  // particles
  for (const p of parts) {
    const a = 1 - p.life / p.max; ctx.globalAlpha = a;
    if (p.shape === 'star') { const r = p.r * 1.6; poly(ctx, [p.x, p.y - r * 2, p.x + r * 0.5, p.y - r * 0.5, p.x + r * 2, p.y, p.x + r * 0.5, p.y + r * 0.5, p.x, p.y + r * 2, p.x - r * 0.5, p.y + r * 0.5, p.x - r * 2, p.y, p.x - r * 0.5, p.y - r * 0.5], p.c); }
    else if (p.shape === 'firefly') { circle(ctx, p.x, p.y, 1.3, '#fff9a0'); ctx.globalAlpha = a * 0.3; circle(ctx, p.x, p.y, 4, '#fff27a'); }
    else circle(ctx, p.x, p.y, p.r, p.c);
  }
  ctx.globalAlpha = 1;
  // floating texts
  ctx.textAlign = 'center';
  for (const f of floats) {
    const a = 1 - smooth(0.6, 1, f.life / 1.4), yy = f.y - f.life * 34;
    ctx.globalAlpha = a; ctx.font = '800 12px "Baloo Tammudu 2",sans-serif';
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(40,20,5,.8)'; ctx.strokeText(f.text, f.x - (f.icon ? 8 : 0), yy); ctx.fillStyle = f.color; ctx.fillText(f.text, f.x - (f.icon ? 8 : 0), yy);
    if (f.icon) ctx.drawImage(icon(f.icon, 64), f.x + 4, yy - 13, 18, 18);
  }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';

  // lighting overlay (screen space)
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  let tint = null;
  if (night > 0.02) tint = mix('#ffffff', '#4a5aa8', night * 0.85);
  if (dusk > 0.02) tint = mix(tint || '#ffffff', '#ffb87a', dusk * 0.5);
  if (S.weather === 'rain' || S.weather === 'storm') tint = mix(tint || '#ffffff', '#9aa4b8', 0.35);
  if (S.weather === 'heat') tint = mix(tint || '#ffffff', '#ffe0b0', 0.35);
  if (tint) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  if (S.weather === 'mist') { const mg = ctx.createLinearGradient(0, 0, 0, H); mg.addColorStop(0, 'rgba(255,255,255,0)'); mg.addColorStop(1, 'rgba(240,240,245,.35)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H); }
  // lights (additive)
  if (LIGHTS.length) {
    ctx.globalCompositeOperation = 'lighter';
    for (const l of LIGHTS) {
      const sx = (l.x - cam.x) * cam.z + W / 2, sy = (l.y - cam.y) * cam.z + H / 2, r = l.r * cam.z;
      if (sx < -r || sx > W + r || sy < -r || sy > H + r) continue;
      const lg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r); lg.addColorStop(0, `rgba(255,190,90,${0.45 * l.a})`); lg.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = lg; ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  // rain
  if (S.weather === 'rain' || S.weather === 'storm') {
    const heavy = S.weather === 'storm' ? 1 : 0.6;
    ctx.strokeStyle = 'rgba(200,220,255,.45)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i < rainDrops.length * heavy; i++) { const d = rainDrops[i]; d.y += dt * 1.6 * d.s; d.x += dt * 0.25 * d.s; if (d.y > 1) { d.y -= 1; d.x = Math.random(); } if (d.x > 1) d.x -= 1; const x = d.x * W, y = d.y * H; ctx.moveTo(x, y); ctx.lineTo(x + 4 * d.s, y + 14 * d.s); }
    ctx.stroke();
  }
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${flash})`; ctx.fillRect(0, 0, W, H); }
  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.8);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,8,20,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
function drawPlot(i, x, y) {
  const p = S.plots[i], cid = p.c;
  const sway = Math.sin(tnow * 1.6 + x * 0.6 + y * 0.4) * (S.weather === 'storm' ? 2.5 : S.weather === 'rain' ? 1.4 : 1);
  for (let k = 0; k < 9; k++) {
    const [u, v] = PLANT_UV[k], j = JIT[i * 9 + k];
    const q = iso(x + u + j[0] * 0.08, y + v + j[1] * 0.08);
    drawPlant(ctx, cid, q.x, q.y, Math.min(1, p.g * (0.92 + j[2] * 0.16)), sway * (0.8 + j[2] * 0.4), j[2]);
  }
  const c = iso(x + 0.5, y + 0.5);
  if (p.g >= 1) { // glint
    const ph = (tnow * 1.5 + i * 0.37) % 3; if (ph < 0.6) { const a = Math.sin(ph / 0.6 * PI); ctx.globalAlpha = a; const r = 4; poly(ctx, [c.x + 8, c.y - 22 - r * 2, c.x + 8 + r * 0.4, c.y - 22 - r * 0.4, c.x + 8 + r * 2, c.y - 22, c.x + 8 + r * 0.4, c.y - 22 + r * 0.4, c.x + 8, c.y - 22 + r * 2, c.x + 8 - r * 0.4, c.y - 22 + r * 0.4, c.x + 8 - r * 2, c.y - 22, c.x + 8 - r * 0.4, c.y - 22 - r * 0.4], '#fffbe0'); ctx.globalAlpha = 1; }
  } else if (p.w <= 0.05) { // thirsty drop
    const by = c.y - 26 + Math.sin(tnow * 3 + i) * 2; ctx.beginPath(); ctx.moveTo(c.x, by - 7); ctx.quadraticCurveTo(c.x + 6, by + 1, c.x, by + 3); ctx.quadraticCurveTo(c.x - 6, by + 1, c.x, by - 7); ctx.fillStyle = 'rgba(80,170,240,.9)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.stroke();
  }
}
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
function drawCart(c, ct) {
  const y = lerp(5.5, 20.5, ct.t), p = iso(15.5, y), bob = Math.sin(tnow * 8) * 0.8;
  c.save(); c.globalAlpha = ct.t > 0.9 ? (1 - ct.t) * 10 : 1;
  ellipse(c, p.x, p.y + 2, 26, 8, 'rgba(0,0,0,.18)');
  // cart behind (lower y => up-right)
  const cp = iso(15.5, y - 0.6);
  isoBox(c, 15.2, y - 0.95, 0.6, 0.6, 8, '#c98a3a', '#a86a2a', '#8c5626', 6);
  for (const [u, col] of [[0.1, '#f1e7d0'], [0.35, '#d9412b'], [0.6, '#f2b41e']]) sackWorld(c, cp.x - 6 + u * 20, cp.y - 10, col);
  const wh = iso(15.2, y - 0.6); c.beginPath(); c.arc(wh.x, wh.y - 4, 7, 0, TAU); c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.stroke(); for (let k = 0; k < 4; k++) { const a = k * PI / 4 + tnow * 4; line(c, wh.x, wh.y - 4, wh.x + Math.cos(a) * 7, wh.y - 4 + Math.sin(a) * 7, '#5a3a1a', 1); }
  // two white bullocks
  for (const dx of [-6, 6]) {
    const b = { x: p.x + dx, y: p.y + 2 };
    for (const lx of [-5, -2, 3, 6]) line(c, b.x + lx * 0.6, b.y - 1, b.x + lx * 0.6 + Math.sin(tnow * 10 + lx) * 1, b.y - 7, '#cfc8bc', 1.8);
    ellipse(c, b.x, b.y - 11 + bob, 6, 8, '#f1ece2'); circle(c, b.x - 1, b.y - 18 + bob, 3, '#ece6da'); ellipse(c, b.x, b.y - 4 + bob, 3, 3.5, '#f6f2ea');
    line(c, b.x - 3, b.y - 6 + bob, b.x - 5, b.y - 10 + bob, '#d9412b', 1.4); line(c, b.x + 3, b.y - 6 + bob, b.x + 5, b.y - 10 + bob, '#26337a', 1.4);
  }
  c.restore();
}

// ====================================================================
//  Input
// ====================================================================
let tool = 'smart', dragging = false, painting = null, pointers = new Map(), pinch = null, downAt = null, moved = 0;
cv.addEventListener('pointerdown', e => {
  audioInit(); cv.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  closeTray();
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: cam.z }; painting = null; return; }
  downAt = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, t: performance.now() }; moved = 0;
  const w = toWorld(e.clientX, e.clientY), t = toTile(w.x, w.y), tx = Math.floor(t.x), ty = Math.floor(t.y);
  const i = plotAt(tx, ty);
  painting = null;
  if (i >= 0 && owned(i) && !hitObject(e.clientX, e.clientY)) {
    let act = tool === 'smart' ? smartAction(i) : tool === 'seed' ? 'seed' : tool;
    if (act !== 'inspect') { painting = { act, done: new Set() }; paintAt(i); }
  }
});
cv.addEventListener('pointermove', e => {
  const w = toWorld(e.clientX, e.clientY), t = toTile(w.x, w.y);
  hoverTile = inMap(Math.floor(t.x), Math.floor(t.y)) && e.pointerType === 'mouse' ? { x: Math.floor(t.x), y: Math.floor(t.y) } : null;
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) { const [a, b] = [...pointers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); cam.z = cam.tz = clamp(pinch.z * d / pinch.d, 0.35, 2.6); return; }
  if (!downAt) return;
  moved = Math.max(moved, Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y));
  if (painting) { const i = plotAt(Math.floor(t.x), Math.floor(t.y)); if (i >= 0 && owned(i)) paintAt(i); return; }
  if (moved > 6) { dragging = true; cv.classList.add('dragging'); cam.x = downAt.cx - (e.clientX - downAt.x) / cam.z; cam.y = downAt.cy - (e.clientY - downAt.y) / cam.z; clampCam(); }
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (downAt && !dragging && !painting && moved < 8 && e.type === 'pointerup') handleTap(e.clientX, e.clientY);
  if (painting && painting.done.size === 0 && moved < 8 && e.type === 'pointerup') handleTap(e.clientX, e.clientY);
  if (pointers.size === 0) { downAt = null; dragging = false; painting = null; cv.classList.remove('dragging'); }
}
cv.addEventListener('pointerup', endPointer); cv.addEventListener('pointercancel', endPointer);
cv.addEventListener('pointerleave', () => { hoverTile = null; });
cv.addEventListener('wheel', e => { e.preventDefault(); const f = Math.exp(-e.deltaY * 0.0015); const before = toWorld(e.clientX, e.clientY); cam.z = cam.tz = clamp(cam.z * f, 0.35, 2.6); const after = toWorld(e.clientX, e.clientY); cam.x += before.x - after.x; cam.y += before.y - after.y; clampCam(); }, { passive: false });
function clampCam() { cam.x = clamp(cam.x, -MAP * TW / 2, MAP * TW / 2); cam.y = clamp(cam.y, -40, MAP * TH + 120); }
function paintAt(i) {
  if (!painting || painting.done.has(i)) return;
  painting.done.add(i);
  const p = S.plots[i], a = painting.act;
  // only act on matching-state plots during drag for the smart tool
  if (tool === 'smart' && smartAction(i) !== a) return;
  applyAction(a, i);
}
// screen-space hit testing for buildings and animals
function hitObject(sx, sy) {
  const w = toWorld(sx, sy);
  for (const a of S.animals) { const p = iso(a.x, a.y); const r = a.type === 'buffalo' ? 20 : 12; if (Math.hypot(w.x - p.x, w.y - (p.y - r * 0.7)) < r + 4) return { type: 'animal', a }; }
  const blds = [['house', STATIC.house, 70], ['market', STATIC.market, 55], ['godown', STATIC.godown, 50]];
  for (const id in BUILDINGS) blds.push([id, BUILDINGS[id], 60]);
  for (const [id, b, h] of blds) {
    const L = iso(b.x, b.y + 2), R = iso(b.x + 2, b.y), T = iso(b.x, b.y), Bt = iso(b.x + 2, b.y + 2);
    if (w.x > L.x - 4 && w.x < R.x + 4 && w.y > T.y - h && w.y < Bt.y + 4) {
      // refine: inside footprint diamond extruded up
      const t = toTile(w.x, w.y + 0);
      const tu = toTile(w.x, w.y + h * 0.7);
      const inFoot = (tt) => tt.x >= b.x - 0.1 && tt.x <= b.x + 2.1 && tt.y >= b.y - 0.1 && tt.y <= b.y + 2.1;
      if (inFoot(t) || inFoot(tu) || (w.y < Bt.y - 10 && w.x > L.x + 6 && w.x < R.x - 6)) return { type: 'building', id };
    }
  }
  const lc = iso(16.5 + 0.0, 3.6); // bathukamma / tulsi ignore
  return null;
}
function handleTap(sx, sy) {
  const hit = hitObject(sx, sy);
  if (hit && hit.type === 'animal') return tapAnimal(hit.a);
  if (hit && hit.type === 'building') {
    SFX.open();
    if (hit.id === 'market') return openMarket();
    if (hit.id === 'godown') return openGodown();
    if (hit.id === 'house') return openStats();
    const st = S.bld[hit.id];
    if (!st.owned) return openShop('buildings');
    if (st.done.length) return collectBuilding(hit.id);
    return openBuilding(hit.id);
  }
  const w = toWorld(sx, sy), t = toTile(w.x, w.y), tx = Math.floor(t.x), ty = Math.floor(t.y);
  const i = plotAt(tx, ty);
  if (i >= 0 && !owned(i)) return openExpand();
  if (i >= 0 && owned(i)) {
    const p = S.plots[i];
    if (p.c && p.g < 1) {
      const cr = CROPS[p.c], rate = (inSeason(p.c) ? 1.35 : 0.8) * (p.f ? 1.5 : 1);
      const left = (1 - p.g) * cr.time / rate;
      const c = tileCenter(tx, ty);
      floatText(c.x, c.y - 24, p.w > 0.05 ? `${ITEMS[p.c].name} · ${fmtTime(left)}` : `${ITEMS[p.c].name} · thirsty!`, null, p.w > 0.05 ? '#fff' : '#bfe9ff');
      SFX.tap();
    }
    return;
  }
  if (inMap(tx, ty) && KIND[idx(tx, ty)] === 'w') { const c = tileCenter(tx, ty); burst(c.x, c.y, 10, ['#bfe9ff', '#7fd0ff'], { spread: 20, up: 40 }); noise(0.2, 1500, 0.1); }
}
function tapAnimal(a) {
  const def = ANIMALS[a.type], p = iso(a.x, a.y);
  if (a.ready) {
    if (addItem(def.product, 1)) { a.ready = false; a.timer = 0; floatText(p.x, p.y - 30, '+1', def.product); gainXP(2, p.x, p.y - 30); SFX.harvest(); burst(p.x, p.y - 20, 8, ['#fff6b0', '#ffffff'], { spread: 24, up: 50, shape: 'star', life: 0.7 }); }
    return;
  }
  if (a.fed) { floatText(p.x, p.y - 34, `${fmtTime(def.time - a.timer)}`, null); return; }
  if (!has(def.feed)) { err(`Needs 1 ${ITEMS[def.feed].name} to eat`); return; }
  takeItem(def.feed, 1); a.fed = true; a.timer = 0;
  floatText(p.x, p.y - 30, '-1', def.feed, '#ffd0c0');
  ({ hen: SFX.cluck, buffalo: SFX.moo, sheep: SFX.baa })[a.type]();
}
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSheet(); closeTray(); }
  const map = { '1': 'smart', '2': 'plough', '3': 'seed', '4': 'water', '5': 'compost' };
  if (map[e.key] && $('#sheet').classList.contains('hidden')) setTool(map[e.key]);
});

// ====================================================================
//  HUD & UI
// ====================================================================
function toast(msg, kind = '') { const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; $('#toasts').appendChild(t); setTimeout(() => t.remove(), 2700); while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove(); }
function bumpStore() { const p = $('#storePill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
const WICON = { clear: () => daylight() > 0.4 ? '☀️' : '🌙', rain: () => '🌧️', storm: () => '⛈️', heat: () => '🔥', mist: () => '🌫️' };
let lastCoins = -1;
function updateHUD() {
  $('#lvl').textContent = S.level;
  const need = xpNeed(S.level); $('#xpText').textContent = `${fmt(S.xp)} / ${fmt(need)} XP`;
  $('#xpRing').style.strokeDashoffset = 119.4 * (1 - S.xp / need);
  $('#farmName').textContent = S.name;
  const se = season(); $('#seasonName').textContent = se.name; $('#seasonTe').textContent = se.te;
  const h = Math.floor(S.time * 24), m = Math.floor((S.time * 24 - h) * 60 / 10) * 10;
  $('#clockTime').textContent = `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  $('#dayText').textContent = `Day ${dayInSeason()}/${SEASON_DAYS}`;
  $('#wIcon').textContent = WICON[S.weather]();
  if (lastCoins !== S.coins) { $('#coins').textContent = fmt(S.coins); if (lastCoins >= 0 && S.coins > lastCoins) { const p = $('.pill.coin'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } lastCoins = S.coins; }
  const n = invCount(); $('#storeText').textContent = `${n}/${S.cap}`; $('#storePill').classList.toggle('full', n >= S.cap);
  $('#compostCount').textContent = S.compost;
  const ready = S.orders.filter(o => !o.wait && canFill(o)).length; const b = $('#ordersBadge'); b.textContent = ready; b.classList.toggle('hidden', !ready);
  const fest = festival(); const fb = $('#festBanner');
  if (fest) { fb.classList.remove('hidden'); fb.textContent = `✿ ${FEST[fest].name} · ${FEST[fest].te} ✿`; } else fb.classList.add('hidden');
  updateCoach();
}
function updateCoach() {
  const T = S.tut, el = $('#coach');
  if (T.done) { el.classList.add('hidden'); return; }
  let n = 0, msg = '';
  if (!T.harvest) { n = 1; msg = 'Your maize is almost ripe! Tap or swipe across the golden fields to harvest with the sickle.'; }
  else if (!T.plant) { n = 2; msg = 'Pick a seed from the dock (try Paddy · వరి) and tap the brown, ploughed fields to sow.'; }
  else if (!T.water) { n = 3; msg = 'Thirsty crops show a blue drop 💧 — tap them (or use the watering can) to water.'; }
  else if (!T.order) { n = 4; msg = 'Villagers need produce! Open Orders and deliver one for bonus rupees & XP.'; }
  else { T.done = true; toast('You\'re a real raithu now! Expand land, raise animals and build a Rice Mill.', 'good'); el.classList.add('hidden'); return; }
  if (el.dataset.n !== String(n)) { el.dataset.n = n; el.innerHTML = `<span class="n">${n}</span><span>${msg}</span>`; }
  el.classList.remove('hidden');
}
const TOOL_HINT = { smart: 'Smart sickle: plough · sow · water · harvest', plough: 'Swipe over grass to plough fields', seed: 'Swipe over ploughed fields to sow', water: 'Swipe over fields to water them', compost: 'Tap a growing crop: +50% growth & +1 harvest' };
let hintTimer;
function setTool(t) {
  tool = t; $$('.tool').forEach(b => b.classList.toggle('active', b.dataset.tool === t));
  const h = $('#toolHint'); h.textContent = TOOL_HINT[t]; h.classList.add('show'); clearTimeout(hintTimer); hintTimer = setTimeout(() => h.classList.remove('show'), 1800);
  SFX.tap();
}
$$('.tool').forEach(b => b.addEventListener('click', () => {
  audioInit();
  if (b.dataset.tool === 'seed') { if (tool === 'seed' && !$('#seedTray').classList.contains('hidden')) { closeTray(); return; } setTool('seed'); $('#toolHint').classList.remove('show'); openTray(); return; }
  closeTray(); setTool(b.dataset.tool);
}));
function openTray() {
  const tray = $('#seedTray');
  tray.innerHTML = Object.keys(CROPS).map(id => {
    const cr = CROPS[id], lock = cr.lvl > S.level;
    return `<button class="seed ${S.selSeed === id ? 'sel' : ''} ${lock ? 'locked' : ''}" data-seed="${id}" data-lock="Lv ${cr.lvl}">
      ${iconTag(id, '')}<b>${ITEMS[id].name}</b><span class="te">${ITEMS[id].te}</span>
      <span class="meta"><span class="coin-ic sm"></span>${cr.seed} · ${fmtTime(cr.time / (inSeason(id) ? 1.35 : 0.8))}</span>
      <span class="inseason ${inSeason(id) ? '' : 'off'}">${inSeason(id) ? 'IN SEASON' : 'off season'}</span></button>`;
  }).join('');
  hydrateIcons(tray); tray.classList.remove('hidden');
  tray.querySelectorAll('.seed').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.seed; if (CROPS[id].lvl > S.level) { err(`Unlocks at level ${CROPS[id].lvl}`); return; }
    S.selSeed = id; refreshSeedTool(); SFX.tap(); closeTray();
  }));
}
function closeTray() { $('#seedTray').classList.add('hidden'); }
function refreshSeedTool() { paintInto($('#seedToolIcon'), S.selSeed); $('#seedToolName').textContent = ITEMS[S.selSeed].name.split(' ')[0]; }

// ---------- sheets ----------
function openSheet(title, sub, html, mount) {
  $('#sheetTitle').textContent = title; $('#sheetSub').textContent = sub || '';
  const body = $('#sheetBody'); body.innerHTML = html; hydrateIcons(body);
  $('#sheet').classList.remove('hidden'); closeTray();
  if (mount) mount(body);
}
function closeSheet() { $('#sheet').classList.add('hidden'); sheetRefresh = null; }
let sheetRefresh = null;
$('#sheetClose').addEventListener('click', closeSheet);
$('#sheet').addEventListener('pointerdown', e => { if (e.target.id === 'sheet') closeSheet(); });
$$('.rbtn').forEach(b => b.addEventListener('click', () => { audioInit(); SFX.open(); ({ orders: openOrders, market: openMarket, shop: () => openShop('animals'), godown: openGodown, settings: openSettings })[b.dataset.open](); }));
$('#storePill').addEventListener('click', () => openGodown());
$('#profileBtn').addEventListener('click', () => openStats());

function canFill(o) { for (const id in o.items) if (!has(id, o.items[id])) return false; return true; }
function openOrders() {
  const render = () => {
    const html = `<div class="grid">${S.orders.map((o, k) => o.wait > 0 ? `<div class="order wait">New villager arriving…<br>${fmtTime(o.wait)}</div>` : `
      <div class="order">
        <div class="who"><span class="avatar" style="background:${o.col}">${o.who[0]}</span><div><b>${o.who}</b><div class="te" style="font-size:12px;color:var(--ink2)">wants</div></div></div>
        <div class="need">${Object.entries(o.items).map(([id, n]) => `<span class="n ${has(id, n) ? 'ok' : 'no'}">${iconTag(id, '')}${S.inv[id] || 0}/${n}</span>`).join('')}</div>
        <div class="rw"><span class="price"><span class="coin-ic sm"></span>${fmt(o.coins)} <span class="chip up">+${o.xp} XP</span></span>
        <span style="display:flex;gap:6px"><button class="btn" data-skip="${k}" title="Skip order">✕</button><button class="btn green" data-fill="${k}" ${canFill(o) ? '' : 'disabled'}>Deliver</button></span></div>
      </div>`).join('')}</div>`;
    return html;
  };
  openSheet('Village Orders', 'Deliver by bullock cart for bonus rupees & XP', render(), mountOrders);
  function mountOrders(body) {
    body.querySelectorAll('[data-fill]').forEach(b => b.addEventListener('click', () => {
      const o = S.orders[+b.dataset.fill]; if (!canFill(o)) return;
      for (const id in o.items) takeItem(id, o.items[id]);
      S.coins += o.coins; S.stats.orders++; S.stats.earned += o.coins; S.tut.order = true;
      toast(`${o.who}: "Dhanyavadalu!" +₹${fmt(o.coins)}`, 'good'); SFX.coin();
      const c = iso(15.5, 6); gainXP(o.xp, c.x, c.y);
      carts.push({ t: 0 });
      o.wait = 25; o.items = {}; updateHUD(); refresh();
    }));
    body.querySelectorAll('[data-skip]').forEach(b => b.addEventListener('click', () => { const o = S.orders[+b.dataset.skip]; o.wait = 12; SFX.tap(); refresh(); }));
  }
  function refresh() { const body = $('#sheetBody'); body.innerHTML = render(); hydrateIcons(body); mountOrders(body); }
  sheetRefresh = { f: refresh, every: 1 };
}
function sparkSVG(hist) {
  const w = 70, h = 26, mn = 0.6, mx = 1.55;
  const pts = hist.map((v, i) => `${(i / (hist.length - 1)) * w},${h - (v - mn) / (mx - mn) * h}`).join(' ');
  const up = hist[hist.length - 1] >= hist[hist.length - 2];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="${up ? '#3f9a35' : '#d9412b'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
function openMarket() {
  const render = () => {
    const ids = Object.keys(ITEMS).filter(id => (S.inv[id] || 0) > 0);
    const rows = Object.keys(ITEMS).map(id => {
      const n = S.inv[id] || 0, pr = priceOf(id), m = S.mk[id], d = m.hist.length > 1 ? (m.mul / m.hist[m.hist.length - 2] - 1) : 0;
      if (!n && !unlockedItems().includes(id)) return '';
      return `<div class="item ${n ? '' : 'locked'}">${iconTag(id)}${n ? `<span class="qty">×${n}</span>` : ''}
        <div class="info"><div class="nm">${ITEMS[id].name}</div><div class="te">${ITEMS[id].te}</div>
        <div class="row"><span class="price"><span class="coin-ic sm"></span>${fmt(pr)}</span><span class="chip ${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(Math.round(d * 100))}%</span>${festival() === 'bathukamma' && id === 'marigold' ? '<span class="chip gold">2× Bathukamma</span>' : ''}</div></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">${sparkSVG(m.hist)}<span style="display:flex;gap:4px"><button class="btn" data-sell="${id}" data-n="1" ${n ? '' : 'disabled'}>1</button><button class="btn primary" data-sell="${id}" data-n="all" ${n ? '' : 'disabled'}>All</button></span></div></div>`;
    }).join('');
    return `<div class="section" style="margin-top:0">Today's mandi prices · selling lowers the price a little</div><div class="grid">${rows}</div>${ids.length ? '' : '<div class="empty">Your godown is empty — harvest some crops to sell!</div>'}`;
  };
  openSheet('Rythu Bazaar', 'రైతు బజార్ · prices change every morning', render(), mount);
  function mount(body) {
    body.querySelectorAll('[data-sell]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.sell, n = b.dataset.n === 'all' ? (S.inv[id] || 0) : 1; let tot = 0;
      for (let k = 0; k < n; k++) { tot += priceOf(id); S.mk[id].mul = Math.max(0.55, S.mk[id].mul - 0.012); }
      takeItem(id, n); S.coins += tot; S.stats.earned += tot; SFX.coin(); toast(`Sold ${n} ${ITEMS[id].name} for ₹${fmt(tot)}`, 'good'); updateHUD();
      const body2 = $('#sheetBody'); body2.innerHTML = render(); hydrateIcons(body2); mount(body2);
    }));
  }
}
function openGodown() {
  const ids = Object.keys(S.inv);
  const html = `<div class="bar" style="margin-bottom:6px"><i style="width:${invCount() / S.cap * 100}%"></i></div>
    <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:12px"><span>${invCount()} / ${S.cap} items stored</span><button class="btn primary" id="upGodown">Expand +40 · ₹${fmt(godownCost())}</button></div>
    ${ids.length ? `<div class="grid">${ids.map(id => `<div class="item">${iconTag(id)}<span class="qty">×${S.inv[id]}</span><div class="info"><div class="nm">${ITEMS[id].name}</div><div class="te">${ITEMS[id].te}</div><div class="row"><span class="chip">${ITEMS[id].kind}</span><span class="price"><span class="coin-ic sm"></span>${fmt(priceOf(id))} ea</span></div></div></div>`).join('')}</div>` : '<div class="empty">Nothing stored yet.</div>'}
    <div class="section">Supplies</div><div class="item">${iconTag('t_compost')}<div class="info"><div class="nm">Vermicompost</div><div class="desc">You have ${S.compost}. Speeds growth 50% and adds +1 to harvest.</div></div></div>`;
  openSheet('Godown', 'గోదాం · your storehouse', html, body => {
    body.querySelector('#upGodown').addEventListener('click', () => { const c = godownCost(); if (S.coins < c) return err('Not enough rupees'); S.coins -= c; S.cap += 40; S.godownLvl++; SFX.build(); toast(`Godown expanded to ${S.cap}!`, 'good'); updateHUD(); openGodown(); });
  });
}
const godownCost = () => Math.round(300 * Math.pow(S.godownLvl + 1, 1.5) / 10) * 10;
function openShop(tab = 'animals') {
  const tabs = [['animals', 'Animals'], ['buildings', 'Buildings'], ['upgrades', 'Upgrades'], ['supplies', 'Supplies']];
  let html = `<div class="tabs">${tabs.map(([k, n]) => `<button class="tab ${k === tab ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div><div class="grid">`;
  const btn = (attr, cost, lvl, extraDisabled, label = 'Buy') => {
    if (lvl > S.level) return `<span class="chip">🔒 Level ${lvl}</span>`;
    return `<button class="btn ${S.coins >= cost && !extraDisabled ? 'green' : ''}" ${attr} ${S.coins >= cost && !extraDisabled ? '' : 'disabled'}><span class="coin-ic sm"></span>${fmt(cost)}${label ? ' · ' + label : ''}</button>`;
  };
  if (tab === 'animals') for (const [id, a] of Object.entries(ANIMALS)) {
    const n = S.animals.filter(x => x.type === id).length;
    html += `<div class="item ${a.lvl > S.level ? 'locked' : ''}">${iconTag(a.product)}<div class="info"><div class="nm">${a.name}</div><div class="te">${a.te} · ${n}/${a.max} owned</div><div class="desc">${a.desc}</div><div class="row">${n >= a.max ? '<span class="chip gold">Pen full</span>' : btn(`data-animal="${id}"`, a.cost, a.lvl, false)}</div></div></div>`;
  }
  if (tab === 'buildings') for (const [id, b] of Object.entries(BUILDINGS)) {
    const own = S.bld[id].owned, r = b.recipes.map(r => `${Object.entries(r.inp).map(([k, v]) => `${v} ${ITEMS[k].name}`).join(' + ')} → ${ITEMS[r.out].name}`).join('<br>');
    html += `<div class="item ${b.lvl > S.level ? 'locked' : ''}">${iconTag(b.recipes[0].out)}<div class="info"><div class="nm">${b.name}</div><div class="te">${b.te}</div><div class="desc">${b.desc}<br><b style="color:var(--ink)">${r}</b></div><div class="row">${own ? '<span class="chip up">✓ Built</span>' : btn(`data-build="${id}"`, b.cost, b.lvl, false, 'Build')}</div></div></div>`;
  }
  if (tab === 'upgrades') {
    const nextSize = S.farmSize + 1, ex = EXPAND[nextSize];
    html += `<div class="item">${iconTag('t_plough')}<div class="info"><div class="nm">Expand Land</div><div class="te">భూమి విస్తరణ · ${S.farmSize}×${S.farmSize} fields</div><div class="desc">${ex ? `Grow your farm to ${nextSize}×${nextSize}.` : 'Your farm is at full size!'}</div><div class="row">${ex ? btn('data-expand="1"', ex.cost, ex.lvl, false, 'Expand') : '<span class="chip up">Max</span>'}</div></div></div>`;
    for (const [id, u] of Object.entries(UPGRADES)) html += `<div class="item ${u.lvl > S.level ? 'locked' : ''}">${iconTag(id === 'tractor' ? 't_plough' : id === 'solar' ? 't_water' : 't_water')}<div class="info"><div class="nm">${u.name}</div><div class="te">${u.te}</div><div class="desc">${u.desc}</div><div class="row">${S.upg[id] ? '<span class="chip up">✓ Installed</span>' : btn(`data-upg="${id}"`, u.cost, u.lvl, false, 'Install')}</div></div></div>`;
  }
  if (tab === 'supplies') {
    html += `<div class="item">${iconTag('t_compost')}<div class="info"><div class="nm">Vermicompost ×5</div><div class="te">వర్మీ కంపోస్ట్ · you have ${S.compost}</div><div class="desc">Organic boost: +50% growth speed and +1 harvest on a field.</div><div class="row">${btn('data-compost="5"', 60, 1, false)}</div></div></div>`;
    html += `<div class="item">${iconTag('t_compost')}<div class="info"><div class="nm">Vermicompost ×20</div><div class="te">bulk saver</div><div class="desc">Best value for big farms.</div><div class="row">${btn('data-compost="20"', 200, 1, false)}</div></div></div>`;
  }
  html += '</div>';
  openSheet('Build & Buy', `Level ${S.level} · ₹${fmt(S.coins)}`, html, body => {
    body.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => openShop(b.dataset.tab)));
    body.querySelectorAll('[data-animal]').forEach(b => b.addEventListener('click', () => buyAnimal(b.dataset.animal)));
    body.querySelectorAll('[data-build]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.build, d = BUILDINGS[id]; if (S.coins < d.cost) return; S.coins -= d.cost; S.bld[id].owned = true; SFX.build(); const c = iso(d.x + 1, d.y + 1); burst(c.x, c.y - 20, 30, ['#f2b41e', '#d9412b', '#ffffff', '#3f9a35'], { spread: 60, up: 110, shape: 'star' }); toast(`${d.name} built!`, 'good'); gainXP(10, c.x, c.y - 40); closeSheet(); updateHUD(); focusOn(d.x + 1, d.y + 1); }));
    body.querySelectorAll('[data-upg]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.upg, u = UPGRADES[id]; if (S.coins < u.cost) return; S.coins -= u.cost; S.upg[id] = true; SFX.build(); toast(`${u.name} installed! ${u.desc}`, 'good'); updateHUD(); openShop('upgrades'); }));
    body.querySelectorAll('[data-expand]').forEach(b => b.addEventListener('click', () => doExpand()));
    body.querySelectorAll('[data-compost]').forEach(b => b.addEventListener('click', () => { const n = +b.dataset.compost, cost = n === 5 ? 60 : 200; if (S.coins < cost) return; S.coins -= cost; S.compost += n; SFX.coin(); updateHUD(); openShop('supplies'); }));
  });
}
function buyAnimal(type) {
  const a = ANIMALS[type]; if (S.coins < a.cost || S.animals.filter(x => x.type === type).length >= a.max) return;
  S.coins -= a.cost;
  S.animals.push({ type, x: PEN.x + 0.5 + Math.random() * 2, y: PEN.y + 0.5 + Math.random() * 3, fed: false, ready: false, timer: 0, dir: 1, seed: Math.random() * 100 });
  ({ hen: SFX.cluck, buffalo: SFX.moo, sheep: SFX.baa })[type]();
  toast(`A ${a.name} joined your farm! Tap it to feed ${ITEMS[a.feed].name}.`, 'good'); updateHUD(); openShop('animals');
}
function doExpand() {
  const ex = EXPAND[S.farmSize + 1]; if (!ex) return;
  if (S.level < ex.lvl) return err(`Reach level ${ex.lvl} to expand`);
  if (S.coins < ex.cost) return err('Not enough rupees');
  S.coins -= ex.cost; S.farmSize++; SFX.build();
  const c = iso(FARM.x + S.farmSize / 2, FARM.y + S.farmSize / 2); burst(c.x, c.y, 40, ['#f2b41e', '#3f9a35', '#ffffff'], { spread: 120, up: 120, shape: 'star' });
  toast(`Land expanded to ${S.farmSize}×${S.farmSize}!`, 'good'); gainXP(15, c.x, c.y); closeSheet(); updateHUD();
}
function openExpand() {
  const ex = EXPAND[S.farmSize + 1]; if (!ex) return;
  openSheet('Expand your land', 'భూమి కొనండి', `<div class="item">${iconTag('t_plough')}<div class="info"><div class="nm">Buy the next ring of fields</div><div class="desc">Grow from ${S.farmSize}×${S.farmSize} to ${S.farmSize + 1}×${S.farmSize + 1} — that's ${2 * S.farmSize + 1} new fields.</div><div class="row">${S.level < ex.lvl ? `<span class="chip">🔒 Level ${ex.lvl}</span>` : `<button class="btn green" id="doEx" ${S.coins >= ex.cost ? '' : 'disabled'}><span class="coin-ic sm"></span>${fmt(ex.cost)} · Expand</button>`}</div></div></div>`, body => { const b = body.querySelector('#doEx'); if (b) b.addEventListener('click', doExpand); });
}
function openBuilding(id) {
  const d = BUILDINGS[id], st = S.bld[id];
  const render = () => {
    let h = `<div class="section" style="margin-top:0">Production queue (${st.q.length}/3)</div><div class="queue">`;
    for (let k = 0; k < 3; k++) {
      const j = st.q[k];
      if (j) { const r = d.recipes[j.r]; h += `<div class="slot">${iconTag(r.out, '')}${k === 0 ? `<i class="prog" style="width:${j.t / r.time * 100}%"></i><small>${fmtTime(r.time - j.t)}</small>` : '<small>queued</small>'}</div>`; }
      else h += '<div class="slot"></div>';
    }
    h += `</div>${st.done.length ? `<button class="btn green" id="collect" style="margin-bottom:12px">Collect ${st.done.length} item${st.done.length > 1 ? 's' : ''}</button>` : ''}<div class="section">Recipes</div><div class="grid">`;
    d.recipes.forEach((r, k) => {
      const ok = Object.entries(r.inp).every(([i, n]) => has(i, n));
      h += `<div class="item">${iconTag(r.out)}<div class="info"><div class="nm">${ITEMS[r.out].name}</div><div class="te">${ITEMS[r.out].te} · ${fmtTime(r.time)} · sells ~₹${fmt(priceOf(r.out))}</div>
        <div class="need" style="display:flex;gap:6px;margin-top:4px;flex-wrap:wrap">${Object.entries(r.inp).map(([i, n]) => `<span class="n ${has(i, n) ? 'ok' : 'no'}" style="display:flex;align-items:center;gap:2px;font-weight:800;font-size:13px">${iconTag(i, '')}${S.inv[i] || 0}/${n}</span>`).join('')}</div>
        <div class="row"><button class="btn ${ok && st.q.length < 3 ? 'green' : ''}" data-make="${k}" ${ok && st.q.length < 3 ? '' : 'disabled'}>Make</button></div></div></div>`;
    });
    return h + '</div>';
  };
  openSheet(d.name, `${d.te} · ${d.desc}`, render(), mount);
  function mount(body) {
    body.querySelectorAll('.need canvas').forEach(c => { c.style.width = '26px'; c.style.height = '26px'; });
    body.querySelectorAll('[data-make]').forEach(b => b.addEventListener('click', () => {
      const r = d.recipes[+b.dataset.make]; if (st.q.length >= 3) return;
      for (const [i, n] of Object.entries(r.inp)) { if (!has(i, n)) return err('Missing ingredients'); }
      for (const [i, n] of Object.entries(r.inp)) takeItem(i, n);
      st.q.push({ r: +b.dataset.make, t: 0 }); SFX.plant(); refresh(); updateHUD();
    }));
    const c = body.querySelector('#collect'); if (c) c.addEventListener('click', () => { collectBuilding(id, true); refresh(); });
  }
  function refresh() { const body = $('#sheetBody'); body.innerHTML = render(); hydrateIcons(body); mount(body); }
  sheetRefresh = { f: refresh, every: 1 };
}
function collectBuilding(id, quiet) {
  const st = S.bld[id], d = BUILDINGS[id], c = iso(d.x + 1, d.y + 1); let n = 0;
  while (st.done.length) {
    const out = st.done[0]; if (!addItem(out, 1)) break;
    st.done.shift(); n++; floatText(c.x + n * 6, c.y - 60 - n * 4, '+1', out); S.stats.made++;
  }
  if (n) { SFX.harvest(); gainXP(n * 4, c.x, c.y - 50); burst(c.x, c.y - 50, 14, ['#fff6b0', '#ffd23a'], { shape: 'star', spread: 40, up: 60 }); }
  updateHUD();
}
function openStats() {
  const html = `<div class="stats">
    <div class="stat"><b>${S.level}</b><span>Level</span></div><div class="stat"><b>₹${fmt(S.coins)}</b><span>Rupees</span></div>
    <div class="stat"><b>${S.stats.harvests}</b><span>Fields harvested</span></div><div class="stat"><b>${S.stats.orders}</b><span>Orders delivered</span></div>
    <div class="stat"><b>₹${fmt(S.stats.earned)}</b><span>Total earned</span></div><div class="stat"><b>${S.stats.made}</b><span>Goods produced</span></div>
    <div class="stat"><b>${S.animals.length}</b><span>Animals</span></div><div class="stat"><b>${S.farmSize}×${S.farmSize}</b><span>Fields</span></div></div>
    <div class="section">Season guide</div>
    ${SEASONS.map(s => `<div class="item"><div class="info"><div class="nm">${s.name} · <span class="te">${s.te}</span></div><div class="desc">${s.sub}. Best crops: ${Object.keys(CROPS).filter(c => CROPS[c].seasons.includes(s.id)).map(c => ITEMS[c].name).join(', ')}.</div></div></div>`).join('')}
    <div class="section">Festivals</div>
    ${Object.values(FEST).map(f => `<div class="item"><div class="info"><div class="nm">${f.name} · <span class="te">${f.te}</span></div><div class="desc">${f.desc}</div></div></div>`).join('')}`;
  openSheet(S.name, `Year ${Math.floor((S.day - 1) / (SEASON_DAYS * 3)) + 1} · ${season().name}, day ${dayInSeason()}`, html);
}
function openSettings() {
  const html = `<div class="setrow"><span><b>Farm name</b></span><input class="name" id="nm" maxlength="22" value="${S.name.replace(/"/g, '&quot;')}"></div>
    <div class="setrow"><span><b>Sound effects</b><br><small>Harvest, animals, birds & rain</small></span><button class="toggle ${S.settings.sfx ? 'on' : ''}" id="tSfx"></button></div>
    <div class="setrow"><span><b>Music</b><br><small>Tanpura drone & flute in Mohanam raga</small></span><button class="toggle ${S.settings.music ? 'on' : ''}" id="tMus"></button></div>
    <div class="section">How to play</div>
    <div class="help"><p><b>Sickle (Farm)</b> is a smart tool: tap or swipe across fields to plough, sow your chosen seed, water thirsty crops and harvest ripe ones.</p>
    <p><b>Seasons</b> rotate every ${SEASON_DAYS} days: Vanakalam (monsoon), Yasangi (winter) and Endakalam (summer). In-season crops grow 35% faster and may yield extra.</p>
    <p><b>Rain</b> waters every field for you. Summer heatwaves dry soil quickly — drip irrigation helps.</p>
    <p><b>Animals</b> need feed (jowar or maize). Tap to feed, then tap again to collect eggs, milk or wool.</p>
    <p><b>Buildings</b> turn crops into high-value goods: rice, ghee, chilli powder, Pochampally sarees, jaggery and Sarva Pindi.</p>
    <p>Drag to move the camera, pinch or scroll to zoom. Keys 1–5 switch tools. Your farm keeps growing while you're away.</p></div>
    <div class="section">Danger zone</div><button class="btn red" id="reset">Start a new farm</button>`;
  openSheet('Menu', 'Settings & help', html, body => {
    body.querySelector('#nm').addEventListener('input', e => { S.name = e.target.value.trim() || 'Polam Farm'; updateHUD(); });
    body.querySelector('#nm').addEventListener('keydown', e => e.stopPropagation());
    body.querySelector('#tSfx').addEventListener('click', e => { S.settings.sfx = !S.settings.sfx; e.target.classList.toggle('on', S.settings.sfx); save(); });
    body.querySelector('#tMus').addEventListener('click', e => { audioInit(); S.settings.music = !S.settings.music; e.target.classList.toggle('on', S.settings.music); save(); });
    body.querySelector('#reset').addEventListener('click', () => { if (confirm('Erase this farm and start over?')) { localStorage.removeItem(SAVE_KEY); S = newState(); afterLoad(); closeSheet(); toast('A fresh start. Subhakankshalu!', 'good'); } });
  });
}
let shownLevel = 0;
function showLevelUp() {
  if (S.level <= shownLevel) return; shownLevel = S.level;
  const L = S.level, un = [];
  for (const id in CROPS) if (CROPS[id].lvl === L) un.push([id, ITEMS[id].name]);
  for (const id in ANIMALS) if (ANIMALS[id].lvl === L) un.push([ANIMALS[id].product, ANIMALS[id].name]);
  for (const id in BUILDINGS) if (BUILDINGS[id].lvl === L) un.push([BUILDINGS[id].recipes[0].out, BUILDINGS[id].name]);
  for (const id in UPGRADES) if (UPGRADES[id].lvl === L) un.push(['t_water', UPGRADES[id].name]);
  for (const s in EXPAND) if (EXPAND[s].lvl === L) un.push(['t_plough', `Land ${s}×${s}`]);
  const bonus = 50 * L; S.coins += bonus; S.compost += 2;
  SFX.level();
  const c = { x: cam.x, y: cam.y }; burst(c.x, c.y - 60, 70, ['#f2b41e', '#d9412b', '#3f9a35', '#26337a', '#ffffff', '#e05a8a'], { spread: 200, up: 200, grav: 160, life: 1.8, shape: 'star' });
  openSheet('Level up!', 'Shabash, raithu!', `<div class="levelup"><div class="lvnum">${L}</div><p style="font-weight:700">Reward: ₹${fmt(bonus)} + 2 compost</p>
    ${un.length ? `<div class="section">New unlocks</div><div class="unlocks">${un.map(([ic, n]) => `<div class="u">${iconTag(ic, '')}<div>${n}</div></div>`).join('')}</div>` : ''}
    <button class="btn primary big" id="lvok">Continue</button></div>`, body => body.querySelector('#lvok').addEventListener('click', closeSheet));
  updateHUD();
}
function focusOn(x, y) { const p = iso(x, y); camTarget = { x: p.x, y: p.y }; }
let camTarget = null;

// rail icons
function railIcons() {
  const m = { 'ri-orders': 'r_orders', 'ri-market': 'r_market', 'ri-shop': 'r_shop', 'ri-godown': 'r_godown', 'ri-gear': 'r_gear' };
  for (const [cls, id] of Object.entries(m)) $$('.' + cls).forEach(e => e.style.backgroundImage = `url(${iconURL(id)})`);
  $$('.dock canvas[data-icon]').forEach(c => paintInto(c, c.dataset.icon));
}

// ====================================================================
//  Loop
// ====================================================================
let last = performance.now(), hudT = 0, saveT = 0, birdT = 5, started = false;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; tnow += dt;
  if (started) tick(dt); else { S.time += dt / 300; if (S.time > 0.7 || S.time < 0.25) S.time = 0.3; } // title: slow pleasant day
  updateAnimals(dt);
  // camera ease
  if (camTarget) { cam.x = lerp(cam.x, camTarget.x, Math.min(1, dt * 4)); cam.y = lerp(cam.y, camTarget.y, Math.min(1, dt * 4)); if (Math.hypot(cam.x - camTarget.x, cam.y - camTarget.y) < 1) camTarget = null; }
  if (!started) cam.x = Math.sin(tnow * 0.08) * 40;
  // world fx
  for (const cl of clouds) { cl.x += cl.v * dt; if (cl.x > 1000) { cl.x = -1000; cl.y = rand(-60, 760); } }
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life += dt; if (p.life >= p.max) { parts.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.shape === 'firefly') { p.vx += rand(-20, 20) * dt; p.vy = Math.sin(tnow * 2 + p.r) * 6; } }
  for (let i = floats.length - 1; i >= 0; i--) { floats[i].life += dt; if (floats[i].life > 1.4) floats.splice(i, 1); }
  for (let i = carts.length - 1; i >= 0; i--) { carts[i].t += dt / 9; if (carts[i].t >= 1) carts.splice(i, 1); }
  birdT -= dt; if (birdT < 0 && daylight() > 0.5) { birdT = rand(12, 30); const y0 = rand(-80, 300); for (let k = 0; k < irand(3, 6); k++) birds.push({ x: -700 - k * 18, y: y0 + (k % 2) * 10 + k * 4, v: rand(50, 70), o: k }); }
  for (let i = birds.length - 1; i >= 0; i--) { const b = birds[i]; b.x += b.v * dt; b.y -= b.v * dt * 0.15; if (b.x > 800) birds.splice(i, 1); }
  if (daylight() < 0.3 && Math.random() < dt * 3 && parts.length < 300) { const x = FARM.x + Math.random() * 9, y = FARM.y + Math.random() * 9, p = iso(x, y); parts.push({ x: p.x, y: p.y - 10, vx: rand(-8, 8), vy: 0, g: 0, life: 0, max: rand(3, 6), c: '#fff', r: rand(0, 10), shape: 'firefly' }); }
  if (S.weather === 'storm' && Math.random() < dt * 0.08) { flash = 0.7; setTimeout(() => SFX.thunder(), 300); }
  flash = Math.max(0, flash - dt * 2.5);
  if (seasonIdx() !== groundSeason) buildGround();
  render(dt);
  if (started) {
    musicTick(dt);
    hudT -= dt; if (hudT <= 0) { hudT = 0.25; updateHUD(); }
    if (sheetRefresh) { sheetRefresh.t = (sheetRefresh.t || 0) + dt; if (sheetRefresh.t > sheetRefresh.every) { sheetRefresh.t = 0; const st = $('#sheetBody').scrollTop; sheetRefresh.f(); $('#sheetBody').scrollTop = st; } }
    saveT += dt; if (saveT > 8) { saveT = 0; save(); }
  }
  requestAnimationFrame(frame);
}

function afterLoad() {
  shownLevel = S.level; lastCoins = -1;
  buildGround(); refreshSeedTool(); fitCamera(); updateHUD();
  while (S.orders.length < orderSlots()) S.orders.push(genOrder());
}
function start() {
  audioInit(); started = true; if (S._t0 !== undefined) { S.time = S._t0; delete S._t0; }
  $('#title').classList.add('out'); setTimeout(() => $('#title').classList.add('hidden'), 700);
  $('#hud').classList.remove('hidden');
  // offline growth
  const away = Math.min(3600, (Date.now() - (S.last || Date.now())) / 1000);
  if (away > 20) { const step = 2; for (let t = 0; t < away; t += step) tick(step, true); toast(`Welcome back! ${fmtTime(away)} passed — your farm kept growing.`, 'good'); }
  afterLoad(); save();
}

// boot
if (location.protocol === 'file:') $('#apkLink').remove(); // running inside the Android app
resize(); initClouds(); railIcons();
const saved = load();
S = saved || newState();
S._t0 = S.time; if (!saved) S._t0 = 0.27; S.time = 0.32;
buildGround(); fitCamera();
if (saved) { $('#playBtn').textContent = 'Continue'; } else $('#newBtn').classList.add('hidden');
$('#playBtn').addEventListener('click', start);
$('#newBtn').addEventListener('click', () => { if (confirm('Start a brand new farm? Your current progress will be erased.')) { localStorage.removeItem(SAVE_KEY); S = newState(); start(); } });
window.addEventListener('resize', () => { resize(); });
function pauseGame() { save(); if (AU.ctx && AU.ctx.state === 'running') AU.ctx.suspend(); }
function resumeGame() { if (AU.ctx && started) AU.ctx.resume(); last = performance.now(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); else resumeGame(); });
window.addEventListener('pagehide', save);
requestAnimationFrame(frame);
// Android back button: close the top-most panel, else let the app exit
function back() { if (!$('#sheet').classList.contains('hidden')) { closeSheet(); return true; } if (!$('#seedTray').classList.contains('hidden')) { closeTray(); return true; } return false; }
window.Polam = { get S() { return S; }, cam, iso, plotXY, tick, save, pause: pauseGame, resume: resumeGame, back };
})();
