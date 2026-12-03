/* Polam (పొలం) — A Telangana Village Builder
   Grow your farm into a thriving village: place and upgrade buildings, send out the tractor,
   clear the land, raise animals and trade at the Rythu Bazaar. Pure Canvas 2D; art lives in art.js.
   Top-level script on purpose: art.js reads S, season(), festival(), daylight(), ANIMALS, RECIPES… as globals. */
'use strict';

const MAP = 26, DAY_LEN = 240, SEASON_DAYS = 3, SAVE_KEY = 'polam.save.v2', OLD_KEY = 'polam.save.v1';

// ====================================================================
//  Data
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
  hen: { name: 'Natu Kodi (Hen)', te: 'నాటు కోడి', cost: 120, product: 'egg', feed: 'jowar', time: 50 },
  buffalo: { name: 'Murrah Buffalo', te: 'బర్రె', cost: 600, product: 'milk', feed: 'maize', time: 100 },
  sheep: { name: 'Deccani Sheep', te: 'గొర్రె', cost: 420, product: 'wool', feed: 'jowar', time: 90 },
};
const RECIPES = {
  ricemill: [{ out: 'rice', inp: { paddy: 3 }, time: 60 }],
  dairy: [{ out: 'ghee', inp: { milk: 2 }, time: 70 }],
  chilliyard: [{ out: 'chillipowder', inp: { chilli: 3 }, time: 80 }],
  turmericunit: [{ out: 'turmericpowder', inp: { turmeric: 2 }, time: 90 }],
  handloom: [{ out: 'saree', inp: { cotton: 4 }, time: 140 }, { out: 'gongadi', inp: { wool: 3 }, time: 100 }],
  bellam: [{ out: 'jaggery', inp: { sugarcane: 2 }, time: 110 }],
  kitchen: [{ out: 'sarvapindi', inp: { rice: 1, groundnut: 2, chilli: 1 }, time: 90 }],
};
const prodDef = (name, te, fh, base, desc) => ({ name, te, w: 2, h: 2, cat: 'production', fh, count: [1, 1, 1, 1, 1, 1], cost: [base, Math.round(base * 2.5), base * 6], time: [30, 120, 360], desc });
const DEFS = {
  farmhouse: { name: 'Farmhouse', te: 'మా ఇల్లు', w: 3, h: 3, cat: 'core', cost: [0, 1000, 3500, 9000, 20000, 45000], time: [0, 30, 90, 240, 480, 900], xpReq: [1, 3, 5, 8, 11, 14], desc: 'The heart of your village. Upgrade it to unlock new buildings and higher levels for everything else.' },
  workerhut: { name: 'Worker Hut', te: 'కూలీల గుడిసె', w: 2, h: 2, cat: 'village', fh: 1, count: [2, 2, 3, 3, 4, 5], buy: [0, 900, 3000, 8000, 15000], cost: [0], time: [15], desc: 'Each hut brings one more worker, so you can build and upgrade more things at once.' },
  field: { name: 'Field', te: 'పొలం', w: 1, h: 1, cat: 'farm', fh: 1, count: [12, 16, 22, 30, 38, 45], cost: [0], time: [0], instant: true, desc: 'A ploughed bed of red Deccan soil, ready to sow.' },
  tractorshed: { name: 'Tractor Shed', te: 'ట్రాక్టర్ షెడ్', w: 2, h: 2, cat: 'farm', fh: 1, count: [1, 1, 1, 1, 1, 1], cost: [1200, 1500, 5000, 14000], time: [30, 45, 180, 480], radius: [0, 1, 1, 2], speed: [2.4, 3, 3.8, 4.4], desc: 'Your trusty red tractor. Tap fields with the tractor tool and it drives out to sow, water and harvest them.' },
  coop: { name: 'Hen Coop', te: 'కోళ్ల గూడు', w: 3, h: 3, cat: 'farm', fh: 1, animal: 'hen', count: [1, 1, 2, 2, 2, 3], cap: [3, 4, 5, 6, 7, 8], cost: [300, 400, 1200, 3000, 6000, 12000], time: [10, 20, 60, 180, 360, 600], desc: 'Free-range country hens. They eat jowar and lay eggs.' },
  cattleshed: { name: 'Cattle Shed', te: 'పశువుల పాక', w: 3, h: 3, cat: 'farm', fh: 2, animal: 'buffalo', count: [0, 1, 1, 2, 2, 2], cap: [1, 2, 3, 4, 5, 6], cost: [1200, 1500, 3500, 7000, 12000, 20000], time: [30, 60, 180, 360, 600, 900], desc: 'Murrah buffalo eat maize and give rich milk for ghee.' },
  sheepfold: { name: 'Sheep Fold', te: 'గొర్రెల దొడ్డి', w: 3, h: 3, cat: 'farm', fh: 2, animal: 'sheep', count: [0, 1, 1, 1, 2, 2], cap: [2, 3, 4, 5, 6, 7], cost: [900, 1200, 3000, 6000, 10000, 18000], time: [30, 60, 180, 360, 600, 900], desc: 'Hardy Deccani sheep whose wool becomes Gongadi blankets.' },
  ricemill: prodDef('Rice Mill', 'రైస్ మిల్లు', 2, 500, 'Mill paddy into fragrant Sona Masoori rice.'),
  dairy: prodDef('Dairy', 'పాల కేంద్రం', 2, 800, 'Churn buffalo milk into golden ghee.'),
  chilliyard: prodDef('Chilli Drying Yard', 'మిరప కల్లం', 3, 950, 'Sun-dry red chillies like the yards of Khammam & Warangal.'),
  handloom: prodDef('Handloom', 'మగ్గం', 3, 1100, 'Weave Pochampally ikat sarees and Gongadi blankets.'),
  kitchen: prodDef("Amma's Kitchen", 'వంటిల్లు', 4, 1250, 'Cook crispy Sarva Pindi — rice flour, peanuts and chilli.'),
  turmericunit: prodDef('Pasupu Boiler', 'పసుపు బట్టీ', 4, 1300, 'Boil, dry and grind turmeric, Nizamabad style.'),
  bellam: prodDef('Bellam Unit', 'బెల్లం బట్టీ', 5, 1600, 'Boil sugarcane juice into jaggery blocks.'),
  market: { name: 'Rythu Bazaar', te: 'రైతు బజార్', w: 2, h: 2, cat: 'village', fh: 1, count: [1, 1, 1, 1, 1, 1], cost: [400], time: [20], desc: 'Sell your produce. Prices change every morning.' },
  godown: { name: 'Godown', te: 'గోదాం', w: 2, h: 2, cat: 'village', fh: 1, count: [1, 1, 1, 1, 1, 1], cap: [60, 100, 150, 220, 300, 400], cost: [400, 400, 1200, 3000, 7000, 15000], time: [20, 20, 60, 180, 360, 720], desc: 'Your storehouse. Upgrade to hold more goods.' },
  chaistall: { name: 'Chai Bandi', te: 'చాయ్ బండి', w: 2, h: 2, cat: 'village', fh: 1, count: [1, 1, 2, 2, 3, 3], rate: [0.25, 0.4, 0.6, 0.85, 1.2, 1.6], hold: [150, 300, 600, 1000, 1800, 3000], cost: [250, 600, 1500, 3500, 8000, 16000], time: [10, 30, 90, 240, 480, 900], desc: 'Villagers stop by for Irani chai. Earns rupees all day — tap to collect.' },
  borewell: { name: 'Borewell', te: 'బోరుబావి', w: 1, h: 1, cat: 'village', fh: 2, count: [0, 1, 2, 2, 3, 4], radius: [2, 2.5, 3, 3.5, 4], cost: [500, 1200, 3000, 7000, 15000], time: [20, 60, 180, 400, 800], desc: 'Automatically waters every field within its range.' },
  scarecrow: { name: 'Dishti Bomma', te: 'దిష్టి బొమ్మ', w: 1, h: 1, cat: 'village', fh: 1, count: [1, 2, 2, 3, 4, 5], radius: [3, 3.5, 4, 4.5], cost: [150, 500, 1500, 4000], time: [5, 30, 120, 300], desc: 'The painted-pot scarecrow. Crows will not dare touch crops within its range.' },
  road: { name: 'Mud Road', te: 'మట్టి దారి', w: 1, h: 1, cat: 'decor', fh: 1, count: [200], cost: [5], time: [0], instant: true, desc: 'A red earth path.' },
  d_palm: { name: 'Palmyra Palm', te: 'తాటి చెట్టు', w: 1, h: 1, cat: 'decor', art: 'palm', fh: 1, count: [40], cost: [60], time: [0], instant: true, desc: 'The tall taati chettu of the Telangana countryside.' },
  d_neem: { name: 'Neem Tree', te: 'వేప చెట్టు', w: 1, h: 1, cat: 'decor', art: 'neem', fh: 1, count: [40], cost: [90], time: [0], instant: true, desc: 'Cool shade for a hot afternoon.' },
  d_flowers: { name: 'Flower Bed', te: 'పూల మొక్కలు', w: 1, h: 1, cat: 'decor', art: 'flowers', fh: 1, count: [60], cost: [20], time: [0], instant: true, desc: 'Tangedu and banti blooms.' },
  d_lamp: { name: 'Street Lamp', te: 'దీపం', w: 1, h: 1, cat: 'decor', art: 'lamp', fh: 1, count: [30], cost: [80], time: [0], instant: true, desc: 'Lights up the village at night.' },
  d_tulsi: { name: 'Tulasi Kota', te: 'తులసి కోట', w: 1, h: 1, cat: 'decor', art: 'tulsi', fh: 1, count: [6], cost: [120], time: [0], instant: true, desc: 'A sacred basil planter with an evening lamp.' },
  d_haystack: { name: 'Gaddi Vaamu', te: 'గడ్డి వాము', w: 1, h: 1, cat: 'decor', art: 'haystack', fh: 1, count: [20], cost: [40], time: [0], instant: true, desc: 'A conical haystack.' },
  d_well: { name: 'Village Well', te: 'బావి', w: 1, h: 1, cat: 'decor', art: 'well', fh: 2, count: [4], cost: [250], time: [0], instant: true, desc: 'A stone-ringed well with a rope pulley.' },
  d_bathukamma: { name: 'Bathukamma', te: 'బతుకమ్మ', w: 1, h: 1, cat: 'decor', art: 'bathukamma', fh: 2, count: [6], cost: [300], time: [0], instant: true, desc: 'A tower of seasonal flowers, the pride of Telangana.' },
  d_arch: { name: 'Kakatiya Thoranam', te: 'కాకతీయ తోరణం', w: 1, h: 1, cat: 'decor', art: 'arch', fh: 3, count: [2], cost: [1500], time: [0], instant: true, desc: 'A grand carved stone gateway in the Kakatiya style.' },
};
const OBS = {
  o_bush: { name: 'Thorny Bush', art: 'bush', cost: 20, time: 4, xp: 2 },
  o_palm: { name: 'Wild Palmyra', art: 'palm', cost: 60, time: 12, xp: 4 },
  o_neem: { name: 'Old Neem Tree', art: 'neem', cost: 90, time: 16, xp: 5 },
  o_boulder: { name: 'Granite Boulders', art: 'boulder', cost: 150, time: 25, xp: 8 },
};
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
const defOf = e => DEFS[e.t] || OBS[e.t];
const isObs = e => !!OBS[e.t];
const maxLvl = t => DEFS[t].cost.length;
const statAt = (t, key, lvl) => { const a = DEFS[t][key]; return a ? a[clamp(lvl - 1, 0, a.length - 1)] : 0; };

// ====================================================================
//  World
// ====================================================================
const WATER = new Uint8Array(MAP * MAP);
const idx = (x, y) => y * MAP + x;
const inMap = (x, y) => x >= 0 && y >= 0 && x < MAP && y < MAP;
[[1, 19], [2, 19], [1, 20], [2, 20], [3, 20], [0, 21], [1, 21], [2, 21], [3, 21], [4, 21], [1, 22], [2, 22], [3, 22], [4, 22], [2, 23], [3, 23], [4, 23], [3, 24]].forEach(([x, y]) => WATER[idx(x, y)] = 1);
const OCC = new Int32Array(MAP * MAP);
let BYID = new Map();
function rebuildOcc() {
  OCC.fill(0); BYID = new Map();
  for (const e of S.ents) { BYID.set(e.id, e); const d = defOf(e), w = d.w || 1, h = d.h || 1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inMap(e.x + i, e.y + j)) OCC[idx(e.x + i, e.y + j)] = e.id; }
}
function canPlace(t, x, y, ignoreId = 0) {
  const d = DEFS[t] || OBS[t], w = d.w || 1, h = d.h || 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j; if (!inMap(X, Y) || WATER[idx(X, Y)]) return false;
    const o = OCC[idx(X, Y)]; if (o && o !== ignoreId) return false;
  }
  return true;
}
const entAt = (x, y) => inMap(x, y) ? BYID.get(OCC[idx(x, y)]) : null;
function findSpot(t, cx, cy) {
  for (let r = 0; r < MAP; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    const x = Math.round(cx) + dx, y = Math.round(cy) + dy; if (canPlace(t, x, y)) return { x, y };
  }
  return null;
}

// ====================================================================
//  State
// ====================================================================
let S;
function mkEnt(s, t, x, y, lvl = 1, extra = {}) {
  const e = Object.assign({ id: s.nextId++, t, x, y, lvl, b: null }, extra);
  if (t === 'field') Object.assign(e, { c: null, g: 0, w: 0, f: false, loss: 0 });
  if (RECIPES[t]) Object.assign(e, { q: [], done: [] });
  if (DEFS[t] && DEFS[t].animal) e.an = e.an || [];
  if (t === 'chaistall') e.amt = e.amt || 0;
  if (t === 'borewell') e.tw = 0;
  if (OBS[t] || (DEFS[t] && DEFS[t].art)) e.seed = e.seed ?? Math.random() * 100;
  s.ents.push(e); return e;
}
function newAnimal(type, shed) { return { type, x: shed.x + 0.6 + Math.random() * (DEFS[shed.t].w - 1.4), y: shed.y + 1 + Math.random() * (DEFS[shed.t].h - 1.6), fed: false, ready: false, timer: 0, dir: 1, seed: Math.random() * 100 }; }
function newState() {
  const s = {
    v: 2, name: 'Polam Village', coins: 400, xp: 0, level: 1, compost: 3, time: 0.27, day: 1, weather: 'clear',
    inv: { jowar: 4, maize: 2 }, ents: [], nextId: 1, orders: [], mk: {},
    stats: { harvests: 0, orders: 0, earned: 0, made: 0, cleared: 0 },
    tut: { harvest: false, plant: false, tractor: false, build: false, order: false, done: false },
    festGiven: {}, settings: { sfx: true, music: true }, selSeed: 'paddy', last: Date.now(),
  };
  mkEnt(s, 'farmhouse', 11, 9);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
    const f = mkEnt(s, 'field', 6 + i, 13 + j);
    if (j === 0 && i < 3) Object.assign(f, { c: 'maize', g: 0.86, w: 1 });
  }
  mkEnt(s, 'tractorshed', 7, 9);
  mkEnt(s, 'godown', 15, 9);
  mkEnt(s, 'market', 15, 13);
  mkEnt(s, 'workerhut', 8, 6);
  mkEnt(s, 'scarecrow', 5, 13);
  const coop = mkEnt(s, 'coop', 10, 15);
  coop.an.push(newAnimal('hen', coop), newAnimal('hen', coop));
  for (let y = 12; y < MAP - 1; y++) mkEnt(s, 'road', 14, y);
  mkEnt(s, 'd_arch', 14, MAP - 1);
  mkEnt(s, 'd_tulsi', 10, 12); mkEnt(s, 'd_lamp', 13, 12); mkEnt(s, 'd_haystack', 13, 15); mkEnt(s, 'd_bathukamma', 9, 12);
  // wild land: obstacles to clear
  S = s; rebuildOcc();
  const R = mulberry(17);
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) {
    if (WATER[idx(x, y)] || OCC[idx(x, y)]) continue;
    const central = x >= 4 && x <= 18 && y >= 4 && y <= 18;
    if (R() > (central ? 0.07 : 0.3)) continue;
    const r = R(), t = r < 0.38 ? 'o_bush' : r < 0.66 ? 'o_palm' : r < 0.86 ? 'o_neem' : 'o_boulder';
    mkEnt(s, t, x, y, 1, { seed: R() * 100 }); OCC[idx(x, y)] = -1;
  }
  for (const id in ITEMS) s.mk[id] = { mul: 1, hist: [1, 1, 1, 1, 1, 1, 1] };
  return s;
}
function save() { if (!S) return; S.last = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const d = JSON.parse(raw), s = Object.assign(newState(), d);
      for (const id in ITEMS) if (!s.mk[id]) s.mk[id] = { mul: 1, hist: [1, 1, 1, 1, 1, 1, 1] };
      s.settings = Object.assign({ sfx: true, music: true }, s.settings);
      return { s, migrated: false };
    }
    const old = localStorage.getItem(OLD_KEY);
    if (old) { // carry progress over from the first (fixed-layout) version
      const o = JSON.parse(old), s = newState();
      for (const k of ['name', 'coins', 'xp', 'level', 'compost', 'inv', 'settings', 'selSeed', 'mk']) if (o[k] !== undefined) s[k] = o[k];
      if (s.name === 'Polam Farm') s.name = 'Polam Village';
      s.coins += 500; s.tut.done = true;
      return { s, migrated: true };
    }
  } catch (e) { }
  return null;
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
const ents = t => S.ents.filter(e => e.t === t);
const fhLvl = () => { const f = S.ents.find(e => e.t === 'farmhouse'); return f ? f.lvl : 1; };
const capacity = () => { const g = S.ents.find(e => e.t === 'godown' && e.lvl > 0); return g ? statAt('godown', 'cap', g.lvl) : 40; };
const workersTotal = () => 1 + S.ents.filter(e => e.t === 'workerhut' && e.lvl > 0).length;
const workersBusy = () => S.ents.filter(e => e.b).length;
const countLimit = t => { const c = DEFS[t].count; return c ? c[Math.min(fhLvl(), c.length) - 1] : Infinity; };
const invCount = () => Object.values(S.inv).reduce((a, b) => a + b, 0);
const has = (id, n = 1) => (S.inv[id] || 0) >= n;
function addItem(id, n) {
  const k = Math.min(n, capacity() - invCount());
  if (k > 0) S.inv[id] = (S.inv[id] || 0) + k;
  if (k < n) { toast('Godown is full! Sell goods or upgrade the Godown.', 'err'); bumpStore(); }
  return Math.max(0, k);
}
function takeItem(id, n) { S.inv[id] -= n; if (S.inv[id] <= 0) delete S.inv[id]; }
function priceOf(id) { let p = ITEMS[id].price * S.mk[id].mul; if (festival() === 'bathukamma' && id === 'marigold') p *= 2; return Math.max(1, Math.round(p)); }
const inSeason = c => CROPS[c].seasons.includes(season().id);
const prodSpeed = e => [1, 1.25, 1.5][clamp(e.lvl - 1, 0, 2)];
const prodSlots = e => [2, 3, 4][clamp(e.lvl - 1, 0, 2)];
function buildCost(t) {
  const d = DEFS[t], n = ents(t).length;
  if (t === 'field') return 40 + 20 * n;
  if (d.buy) return d.buy[Math.min(n, d.buy.length - 1)];
  return d.cost[0];
}

// ====================================================================
//  Canvas & camera
// ====================================================================
const cv = $('#game'), ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
const cam = { x: 0, y: 400, z: 1 };
function resize() { DPR = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
function fitCamera() {
  const mobile = W < 700;
  cam.z = mobile ? 0.72 : clamp(Math.min(W / (MAP * TW * 0.55), H / (MAP * TH * 0.7)), 0.5, 1.6);
  const f = S.ents.find(e => e.t === 'farmhouse') || { x: 12, y: 10 }; const c = iso(f.x + 1.5, f.y + 3);
  cam.x = c.x - (mobile ? 0 : 40); cam.y = c.y;
}
const toWorld = (sx, sy) => ({ x: (sx - W / 2) / cam.z + cam.x, y: (sy - H / 2) / cam.z + cam.y });
const toScreen = (wx, wy) => ({ x: (wx - cam.x) * cam.z + W / 2, y: (wy - cam.y) * cam.z + H / 2 });
function toTile(wx, wy) { const a = wx / (TW / 2), b = wy / (TH / 2); return { x: (a + b) / 2, y: (b - a) / 2 }; }
function clampCam() { cam.x = clamp(cam.x, -MAP * TW / 2, MAP * TW / 2); cam.y = clamp(cam.y, -60, MAP * TH + 160); }

// extra icons for this version
Object.assign(ICONS, {
  t_tractor(c, s) { c.save(); c.scale(s / 64, s / 64); rrect(c, 14, 22, 26, 16, 3); c.fillStyle = '#d9412b'; c.fill(); rrect(c, 34, 14, 14, 18, 2); c.fillStyle = '#b8301e'; c.fill(); rrect(c, 37, 17, 8, 8, 1); c.fillStyle = '#bfe4ff'; c.fill(); line(c, 20, 22, 20, 10, '#555', 3); circle(c, 40, 44, 12, '#2a2a2a'); circle(c, 40, 44, 5, '#f2b41e'); circle(c, 15, 47, 8, '#2a2a2a'); circle(c, 15, 47, 3, '#f2b41e'); c.restore(); },
  i_worker(c, s) { c.save(); c.scale(s / 64, s / 64); circle(c, 32, 20, 9, '#8a5a3a'); c.beginPath(); c.arc(32, 16, 11, PI, 0); c.fillStyle = '#f2b41e'; c.fill(); rrect(c, 20, 30, 24, 26, 8); c.fillStyle = '#26337a'; c.fill(); line(c, 44, 34, 54, 24, '#8a5a3a', 4); rrect(c, 50, 16, 10, 7, 2); c.fillStyle = '#9aa5b0'; c.fill(); c.restore(); },
});

// ====================================================================
//  Simulation
// ====================================================================
function daylight(t = S.time) { return smooth(0.2, 0.3, t) * (1 - smooth(0.72, 0.82, t)); }
let lastWeatherHour = -1;
function tick(dt, offline = false) {
  S.time += dt / DAY_LEN;
  if (S.time >= 1) { S.time -= 1; newDay(offline); }
  const hour = Math.floor(S.time * 24);
  if (hour !== lastWeatherHour) {
    lastWeatherHour = hour;
    const se = season(), wet = S.weather === 'rain' || S.weather === 'storm';
    if (wet) { if (Math.random() < 0.18) S.weather = 'clear'; else if (se.id === 'vanakalam' && Math.random() < 0.12) S.weather = S.weather === 'rain' ? 'storm' : 'rain'; }
    else if (Math.random() < se.rain * 0.16) { S.weather = se.id === 'vanakalam' && Math.random() < 0.25 ? 'storm' : 'rain'; if (!offline) toast(S.weather === 'storm' ? 'A monsoon storm rolls in — fields are watered!' : 'Rain! The fields drink deep.', 'good'); }
    else if (S.weather === 'heat' && (hour > 16 || hour < 10)) S.weather = 'clear';
    else if (S.weather === 'clear' && se.id === 'endakalam' && hour >= 10 && hour <= 15 && Math.random() < 0.3) { S.weather = 'heat'; if (!offline) toast('Heatwave! Fields are drying faster.', 'err'); }
    if (S.weather === 'clear' && se.id === 'yasangi' && hour >= 5 && hour <= 8 && Math.random() < 0.5) S.weather = 'mist';
    else if (S.weather === 'mist' && hour > 9) S.weather = 'clear';
  }
  const wet = S.weather === 'rain' || S.weather === 'storm';
  let dr = 1 / 75 * season().dry; if (S.weather === 'heat') dr *= 1.6; if (daylight() < 0.3) dr *= 0.55;
  const fin = [];
  for (const e of S.ents) {
    if (e.b) { e.b.t += dt; if (e.b.t >= e.b.d) { fin.push(e); continue; } }
    switch (e.t) {
      case 'field':
        if (wet) e.w = 1; else e.w = Math.max(0, e.w - dr * dt * (e.c && CROPS[e.c].thirsty ? 1.3 : 1));
        if (e.c && e.g < 1 && e.w > 0) {
          e.g = Math.min(1, e.g + dt / CROPS[e.c].time * (inSeason(e.c) ? 1.35 : 0.8) * (e.f ? 1.5 : 1));
          if (e.g >= 1 && !offline) { const c = iso(e.x + 0.5, e.y + 0.5); burst(c.x, c.y - 8, 6, ['#fff6b0', '#ffd23a'], { spread: 20, up: 40, grav: 20, life: 0.8, shape: 'star' }); }
        }
        break;
      case 'borewell':
        if (e.lvl > 0 && !e.b) { e.tw = (e.tw || 0) + dt; if (e.tw > 10) { e.tw = 0; const r = statAt('borewell', 'radius', e.lvl); let n = 0; for (const f of fieldsInRadius(e.x + 0.5, e.y + 0.5, r)) if (f.w < 0.6) { f.w = 1; n++; } if (n && !offline) { const c = iso(e.x + 0.5, e.y + 0.5); burst(c.x, c.y - 20, 10, ['#7fd0ff', '#bfe9ff'], { spread: 30, up: 80, size: 1 }); } } }
        break;
      case 'chaistall':
        if (e.lvl > 0 && !e.b) e.amt = Math.min(statAt('chaistall', 'hold', e.lvl), (e.amt || 0) + statAt('chaistall', 'rate', e.lvl) * dt);
        break;
    }
    if (e.an) for (const a of e.an) if (a.fed && !a.ready) { a.timer += dt; if (a.timer >= ANIMALS[a.type].time) { a.ready = true; a.fed = false; } }
    if (e.q && e.q.length && e.lvl > 0 && !e.b) {
      const job = e.q[0]; job.t += dt; const r = RECIPES[e.t][job.r];
      if (job.t >= r.time / prodSpeed(e)) { e.q.shift(); e.done.push(r.out); }
    }
  }
  for (const e of fin) finishBuild(e, offline);
  if (fin.length) rebuildOcc();
  for (const o of S.orders) if (o.wait > 0) { o.wait -= dt; if (o.wait <= 0) Object.assign(o, genOrder()); }
  while (S.orders.length < orderSlots()) S.orders.push(genOrder());
}
function finishBuild(e, offline) {
  const d = defOf(e), c = iso(e.x + (d.w || 1) / 2, e.y + (d.h || 1) / 2);
  if (isObs(e)) {
    S.ents.splice(S.ents.indexOf(e), 1); S.stats.cleared = (S.stats.cleared || 0) + 1;
    if (selected === e) deselect();
    const coins = irand(5, 25) * d.xp, gotCompost = Math.random() < 0.25;
    S.coins += coins; if (gotCompost) S.compost++;
    if (!offline) { floatText(c.x, c.y - 20, `+₹${coins}${gotCompost ? ' +1 compost' : ''}`, null, '#ffe08a'); burst(c.x, c.y - 10, 18, ['#8a5a3b', '#6cb33f', '#a8a29c'], { spread: 50, up: 80 }); SFX.coin(); }
    gainXP(d.xp, offline ? undefined : c.x, c.y - 30);
    return;
  }
  e.lvl = e.b.to; e.b = null;
  if (e.t === 'tractorshed') syncTractor(true);
  if (!offline) { SFX.build(); burst(c.x, c.y - 30, 26, ['#f2b41e', '#d9412b', '#ffffff', '#3f9a35'], { spread: 70, up: 120, shape: 'star' }); toast(`${d.name} ${e.lvl === 1 ? 'is ready!' : 'upgraded to level ' + e.lvl + '!'}`, 'good'); }
  gainXP(5 + e.lvl * 5, offline ? undefined : c.x, c.y - 50);
  if (e.t === 'farmhouse' && !offline) setTimeout(() => showFarmhouseUnlocks(e.lvl), 600);
  if (selected === e) refreshSelbar();
}
function fieldsInRadius(cx, cy, r) { return S.ents.filter(f => f.t === 'field' && Math.hypot(f.x + 0.5 - cx, f.y + 0.5 - cy) <= r + 0.01); }
function orderSlots() { return S.level >= 6 ? 6 : S.level >= 3 ? 5 : 4; }
function newDay(offline) {
  S.day++;
  for (const id in S.mk) { const m = S.mk[id]; m.mul = clamp(m.mul + (1 - m.mul) * 0.35 + rand(-0.14, 0.14), 0.65, 1.5); m.hist.push(m.mul); if (m.hist.length > 7) m.hist.shift(); }
  const fest = festival();
  if (!offline) { if (dayInSeason() === 1) toast(`${season().name} (${season().te}) begins — ${season().sub}`, 'good'); if (fest) toast(`${FEST[fest].name} today! ${FEST[fest].desc}`, 'good'); }
  if (fest === 'ugadi' && !S.festGiven['u' + S.day]) { S.festGiven['u' + S.day] = 1; const g = 120 * S.level; S.coins += g; if (!offline) toast(`Ugadi gift: +₹${fmt(g)} · Ugadi Subhakankshalu!`, 'good'); }
  if ((season().id === 'vanakalam' || season().id === 'yasangi') && dayInSeason() === 1) { const g = 12 * ents('field').length; S.coins += g; if (!offline) toast(`Rythu Sahayam: +₹${fmt(g)} season support for your fields`, 'good'); }
  save();
}
function unlockedItems() {
  const out = [];
  for (const id in CROPS) if (CROPS[id].lvl <= S.level) out.push(id);
  for (const e of S.ents) { if (e.an && e.an.length) out.push(ANIMALS[DEFS[e.t].animal].product); if (RECIPES[e.t] && e.lvl > 0) for (const r of RECIPES[e.t]) out.push(r.out); }
  return [...new Set(out)];
}
let orderSeq = 1;
function genOrder() {
  const pool = unlockedItems(), n = Math.min(pool.length, irand(1, S.level >= 4 ? 3 : 2)), items = {};
  if (festival() === 'bathukamma' && CROPS.marigold.lvl <= S.level && Math.random() < 0.6) items.marigold = irand(2, 5);
  while (Object.keys(items).length < n) { const id = pick(pool); if (items[id]) continue; const k = ITEMS[id].kind; items[id] = k === 'product' ? irand(1, 2) : k === 'animal' ? irand(1, 3) : irand(2, 3 + Math.floor(S.level / 2)); }
  let val = 0; for (const id in items) val += ITEMS[id].price * items[id];
  const v = pick(VILLAGERS);
  return { id: orderSeq++, who: v[0], col: v[1], items, coins: Math.round(val * rand(1.3, 1.65)), xp: Math.max(3, Math.round(val / 9)), wait: 0 };
}
function gainXP(n, wx, wy) {
  S.xp += n; if (wx !== undefined) floatText(wx, wy - 18, `+${n} XP`, null, '#bff59a');
  let up = false; while (S.xp >= xpNeed(S.level)) { S.xp -= xpNeed(S.level); S.level++; up = true; }
  if (up) setTimeout(showLevelUp, 300);
}

// ---------- farming actions on field entities ----------
let lastErr = 0;
function err(msg) { const n = performance.now(); if (n - lastErr > 900) { toast(msg, 'err'); SFX.error(); lastErr = n; } }
function plant(f, crop = S.selSeed, quiet) {
  if (f.c) return 0; const cr = CROPS[crop];
  if (cr.lvl > S.level) { if (!quiet) err(`${ITEMS[crop].name} unlocks at level ${cr.lvl}`); return 0; }
  if (S.coins < cr.seed) { if (!quiet) err('Not enough rupees for seeds'); return 0; }
  S.coins -= cr.seed; Object.assign(f, { c: crop, g: 0, f: false, loss: 0 }); S.tut.plant = true;
  const c = iso(f.x + 0.5, f.y + 0.5); burst(c.x, c.y, 5, ['#6cb33f', '#a3d36b'], { spread: 18, up: 30, size: 0.9 }); return 1;
}
function water(f) { if (f.w >= 0.95) return 0; f.w = 1; const c = iso(f.x + 0.5, f.y + 0.5); burst(c.x, c.y - 4, 7, ['#7fd0ff', '#bfe9ff', '#3fa0e0'], { spread: 26, up: 50, size: 1 }); return 1; }
function compost(f) {
  if (!f.c || f.g >= 1) { err('Compost works on growing crops'); return 0; }
  if (f.f) { err('Already composted'); return 0; }
  if (S.compost <= 0) { err('No compost left — buy more under Build › Supplies'); return 0; }
  S.compost--; f.f = true; const c = iso(f.x + 0.5, f.y + 0.5); burst(c.x, c.y, 10, ['#5a3a1a', '#7cbf45'], { spread: 20, up: 40 }); SFX.plant(); return 1;
}
function harvest(f, got) {
  if (!f.c || f.g < 1) return 0;
  if (capacity() - invCount() <= 0) { err('Godown is full! Sell at the Rythu Bazaar.'); bumpStore(); return 0; }
  const y = Math.max(1, 2 + (f.f ? 1 : 0) + (inSeason(f.c) && Math.random() < 0.4 ? 1 : 0) - (f.loss || 0));
  const k = addItem(f.c, y); got[f.c] = (got[f.c] || 0) + k;
  const c = iso(f.x + 0.5, f.y + 0.5); burst(c.x, c.y - 6, 10, cropColors(f.c), { spread: 34, up: 70 });
  let xp = CROPS[f.c].lvl + 1; if (festival() === 'sankranti') xp *= 2;
  Object.assign(f, { c: null, g: 0, f: false, loss: 0 }); S.stats.harvests++; S.tut.harvest = true;
  return xp;
}
function reportHarvest(got, xp, at) {
  if (!xp) return; SFX.harvest();
  let off = 0; for (const id in got) { floatText(at.x + off, at.y - 10, `+${got[id]}`, id); off += 26; }
  gainXP(xp, at.x, at.y - 18);
}
function smartAction(f) { if (f.b) return 'none'; if (!f.c) return 'seed'; if (f.g >= 1) return 'harvest'; if (f.w <= 0.05) return 'water'; return 'inspect'; }
function applyAction(act, f) {
  if (act === 'seed') { const n = plant(f); if (n) SFX.plant(); return n; }
  if (act === 'water') { const n = water(f); if (n) SFX.water(); return n; }
  if (act === 'compost') return compost(f);
  if (act === 'harvest') { const got = {}, xp = harvest(f, got); reportHarvest(got, xp, iso(f.x + 0.5, f.y + 0.5)); return xp ? 1 : 0; }
  return 0;
}
function cropColors(id) { return { jowar: ['#c79a55', '#e3c48a'], maize: ['#f6c63a', '#7cc24a'], paddy: ['#e8c34a', '#d6a82e', '#8aa83a'], groundnut: ['#d9b47a', '#6cb33f'], marigold: ['#f39c12', '#f7c31b'], cotton: ['#ffffff', '#eeeeee'], chilli: ['#d42a1e', '#3f8f32'], turmeric: ['#f2b41e', '#d98a1c'], sugarcane: ['#7a4a6a', '#6aa33a'] }[id]; }

// ---------- construction ----------
function startBuild(e, toLvl, time) { e.b = { t: 0, d: Math.max(1, time), to: toLvl }; }
function finishNowCost(e) { return Math.max(5, Math.ceil((e.b.d - e.b.t) * 1.5)); }
function upgradeBlock(e) {
  const t = e.t, d = DEFS[t]; if (!d || isObs(e)) return 'n/a';
  if (e.lvl >= maxLvl(t)) return 'max';
  if (e.b) return 'building';
  if (t === 'farmhouse') { if (S.level < d.xpReq[e.lvl]) return `Needs player level ${d.xpReq[e.lvl]}`; }
  else if (e.lvl + 1 > fhLvl()) return `Needs Farmhouse level ${e.lvl + 1}`;
  return null;
}
function doUpgrade(e) {
  const blk = upgradeBlock(e); if (blk) return err(blk === 'max' ? 'Already at max level' : blk);
  const cost = DEFS[e.t].cost[e.lvl]; if (S.coins < cost) return err('Not enough rupees');
  if (workersBusy() >= workersTotal()) return err('All workers are busy — build a Worker Hut or finish a job');
  S.coins -= cost; startBuild(e, e.lvl + 1, DEFS[e.t].time[e.lvl]); SFX.build(); refreshSelbar(); updateHUD();
}
function doClear(e) {
  const d = OBS[e.t]; if (e.b) return;
  if (S.coins < d.cost) return err('Not enough rupees');
  if (workersBusy() >= workersTotal()) return err('All workers are busy');
  S.coins -= d.cost; startBuild(e, 1, d.time); SFX.till(); deselect(); updateHUD();
}
function doFinishNow(e) { if (!e.b) return; const c = finishNowCost(e); if (S.coins < c) return err('Not enough rupees'); S.coins -= c; e.b.t = e.b.d; tick(0.001); updateHUD(); if (selected) refreshSelbar(); }

// ---------- tractor ----------
const TR = { x: 0, y: 0, jobs: [], state: 'idle', t: 0, dir: 1, has: false, puff: 0 };
function tractorShed() { return S.ents.find(e => e.t === 'tractorshed' && e.lvl > 0); }
function tractorHome() { const s = tractorShed(); return s ? { x: s.x + 1, y: s.y + 2.3 } : null; }
function syncTractor(force) {
  const h = tractorHome(); TR.has = !!h; if (!h) return;
  if (force || TR.state === 'idle') { TR.x = h.x; TR.y = h.y; TR.state = 'idle'; TR.dir = 1; }
}
function queueTractor(f) {
  if (!TR.has) return err('Build a Tractor Shed first');
  if (TR.jobs.includes(f.id)) return;
  if (TR.jobs.length >= 6) return err('The tractor already has 6 jobs queued');
  TR.jobs.push(f.id); S.tut.tractor = true;
  if (TR.state === 'idle' || TR.state === 'back') TR.state = 'go';
  SFX.tap();
}
function updateTractor(dt) {
  if (!TR.has) return;
  const shed = tractorShed(); if (!shed) { TR.has = false; return; }
  const lvl = shed.lvl, sp = statAt('tractorshed', 'speed', lvl);
  TR.puff -= dt;
  const moveTo = (tx, ty) => {
    const dx = tx - TR.x, dy = ty - TR.y, d = Math.hypot(dx, dy); if (d < 0.05) return true;
    const s = Math.min(d, sp * dt); TR.x += dx / d * s; TR.y += dy / d * s; TR.dir = (dx - dy) >= 0 ? 1 : -1;
    if (TR.puff <= 0) { TR.puff = 0.12; const p = iso(TR.x, TR.y); parts.push({ x: p.x + TR.dir * 6, y: p.y - 38, vx: rand(-6, 6), vy: -20, g: -10, life: 0, max: 0.8, c: 'rgba(90,90,90,.45)', r: 2.5, shape: 'dot' }); }
    return false;
  };
  if (TR.state === 'go') {
    while (TR.jobs.length && !BYID.get(TR.jobs[0])) TR.jobs.shift();
    if (!TR.jobs.length) { TR.state = 'back'; return; }
    const f = BYID.get(TR.jobs[0]);
    if (moveTo(f.x + 0.5, f.y + 0.5)) { TR.state = 'work'; TR.t = 1.1; }
  } else if (TR.state === 'work') {
    TR.t -= dt; const p = iso(TR.x, TR.y);
    if (Math.random() < 0.6) burst(p.x + rand(-16, 16), p.y, 1, ['#8a5a3b', '#a8714a'], { spread: 20, up: 30, size: 1.2 });
    if (TR.t <= 0) {
      const f = BYID.get(TR.jobs.shift()); TR.state = TR.jobs.length ? 'go' : 'back';
      if (!f) return;
      const r = statAt('tractorshed', 'radius', lvl), targets = S.ents.filter(o => o.t === 'field' && Math.abs(o.x - f.x) <= r && Math.abs(o.y - f.y) <= r);
      const act = smartAction(f) === 'inspect' ? 'water' : smartAction(f);
      const got = {}; let xp = 0, n = 0;
      for (const o of targets) {
        if (act === 'harvest') xp += harvest(o, got);
        else if (act === 'seed') n += plant(o, S.selSeed, n > 0);
        else n += water(o);
      }
      const at = iso(f.x + 0.5, f.y + 0.5);
      reportHarvest(got, xp, at);
      if (n) (act === 'seed' ? SFX.plant : SFX.water)();
      if (!xp && !n) floatText(at.x, at.y - 20, 'Nothing to do', null, '#ffd0c0');
    }
  } else if (TR.state === 'back') {
    const h = tractorHome(); if (moveTo(h.x, h.y)) { TR.state = 'idle'; TR.dir = 1; }
  }
}
function drawTractor(c) {
  const p = iso(TR.x, TR.y), f = TR.dir, moving = TR.state !== 'idle', bob = moving ? Math.sin(tnow * 22) * 0.6 : 0, spin = moving ? tnow * 8 : 0;
  c.save(); c.translate(p.x, p.y);
  ellipse(c, 0, 0, 24, 8, 'rgba(0,0,0,.25)');
  c.scale(f, 1);
  const wheel = (x, y, r) => { ellipse(c, x, y, r * 0.55, r, '#1e1e20'); ellipse(c, x + 1, y, r * 0.38, r * 0.72, '#f2b41e'); ellipse(c, x + 1, y, r * 0.15, r * 0.3, '#8a6a10'); for (let k = 0; k < 6; k++) { const a = spin + k * PI / 3; line(c, x + 1, y, x + 1 + Math.cos(a) * r * 0.32, y + Math.sin(a) * r * 0.65, '#c98a10', 0.8); } };
  wheel(-12, -12, 10); wheel(12, -8, 6);
  c.translate(0, bob);
  rrect(c, -14, -26, 22, 13, 3); c.fillStyle = '#b8301e'; c.fill();
  rrect(c, 2, -24, 18, 10, 3); c.fillStyle = '#d9412b'; c.fill();
  for (let k = 0; k < 3; k++) line(c, 9 + k * 3.5, -22, 9 + k * 3.5, -16, 'rgba(0,0,0,.3)', 1);
  rrect(c, 18, -21, 3, 6, 1); c.fillStyle = '#ffe8a0'; c.fill();
  line(c, 6, -24, 6, -36, '#3a3a3a', 2.4); ellipse(c, 6, -37, 2, 1, '#3a3a3a');
  rrect(c, -12, -32, 9, 6, 2); c.fillStyle = '#3a2a1a'; c.fill();
  rrect(c, -10, -44, 8, 13, 3); c.fillStyle = '#f5f0e2'; c.fill();
  circle(c, -6, -48, 4, '#8a5a3a'); c.beginPath(); c.arc(-6, -50, 4.4, PI, 0); c.fillStyle = '#d9412b'; c.fill();
  line(c, -3, -40, 3, -34, '#8a5a3a', 2);
  const lvl = (tractorShed() || {}).lvl || 1;
  if (lvl >= 3) { line(c, -13, -32, -13, -56, '#555', 1.5); line(c, 0, -30, 0, -56, '#555', 1.5); poly(c, [-17, -56, 4, -56, 2, -60, -15, -60], '#f2b41e'); }
  c.translate(0, -bob);
  wheel(-6, -6, 12); wheel(16, -4, 6);
  c.restore();
}
function drawTractorFlags(c) {
  for (const id of TR.jobs) { const fe = BYID.get(id); if (!fe) continue; const q = iso(fe.x + 0.5, fe.y + 0.5); line(c, q.x, q.y, q.x, q.y - 18, '#6b3f16', 1.4); poly(c, [q.x, q.y - 18, q.x + 9, q.y - 15, q.x, q.y - 12], '#d9412b'); }
}

// ---------- crows & scarecrows ----------
const crows = [];
let crowT = 45;
function protectedField(f) { return S.ents.some(s => s.t === 'scarecrow' && s.lvl > 0 && Math.hypot(s.x - f.x, s.y - f.y) <= statAt('scarecrow', 'radius', s.lvl)); }
function updateCrows(dt) {
  crowT -= dt;
  if (crowT <= 0) {
    crowT = rand(40, 80);
    const targets = S.ents.filter(f => f.t === 'field' && f.c && f.g > 0.6 && !protectedField(f));
    if (targets.length && daylight() > 0.4) { const f = pick(targets); crows.push({ x: f.x + 0.5 - 8, y: f.y + 0.5 - 8, f: f.id, state: 'fly', t: 0, seed: Math.random() * 10 }); }
  }
  for (let i = crows.length - 1; i >= 0; i--) {
    const k = crows[i], f = BYID.get(k.f);
    if ((!f || !f.c) && k.state !== 'leave') k.state = 'leave';
    if (k.state === 'fly') { const tx = f.x + 0.5, ty = f.y + 0.5, dx = tx - k.x, dy = ty - k.y, d = Math.hypot(dx, dy); if (d < 0.1) { k.state = 'peck'; k.t = 18; toast('Crows are pecking your crop! Tap to shoo them.', 'err'); } else { k.x += dx / d * Math.min(d, 3 * dt); k.y += dy / d * Math.min(d, 3 * dt); } }
    else if (k.state === 'peck') { k.t -= dt; if (k.t <= 0) { f.loss = Math.min(2, (f.loss || 0) + 1); k.state = 'leave'; toast('The crows ate part of a crop. A Dishti Bomma keeps them away.', 'err'); } }
    else { k.x += 3 * dt; k.y -= 3 * dt; if (k.y < -6) crows.splice(i, 1); }
  }
}
function drawCrow(c, k) {
  const p = iso(k.x, k.y), alt = k.state === 'peck' ? 0 : 50, fl = k.state === 'peck' ? 0 : Math.sin(tnow * 18 + k.seed) * 5;
  if (alt) ellipse(c, p.x, p.y, 6, 2, 'rgba(0,0,0,.15)');
  const y = p.y - alt - (k.state === 'peck' ? 4 + Math.abs(Math.sin(tnow * 8 + k.seed)) * 2 : 0);
  ellipse(c, p.x, y, 6, 4, '#1c1c22'); circle(c, p.x + 5, y - 3, 3, '#2a2a30'); poly(c, [p.x + 7, y - 3, p.x + 11, y - 2, p.x + 7, y - 1], '#555');
  poly(c, [p.x - 2, y - 2, p.x - 10, y - 8 - fl, p.x + 2, y - 3], '#2a2a30'); circle(c, p.x + 6, y - 4, 0.7, '#fff');
}

// ====================================================================
//  Ground cache
// ====================================================================
const GC = document.createElement('canvas'), gctx = GC.getContext('2d');
const GS = 1.5, G_OX = MAP * TW / 2 + 8, G_OY = 40, CLIFF = 150;
let groundSeason = -1;
function buildGround() {
  groundSeason = seasonIdx();
  GC.width = (MAP * TW + 16) * GS; GC.height = (MAP * TH + CLIFF + 70) * GS;
  const c = gctx; c.setTransform(GS, 0, 0, GS, G_OX * GS, G_OY * GS); c.clearRect(-G_OX, -G_OY, GC.width, GC.height);
  const se = SEASONS[groundSeason], R = mulberry(11);
  const depth = []; for (let i = 0; i <= MAP; i++) depth.push(CLIFF * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))) + 20);
  const strata = (x1, y1, x2, y2, d1, d2, side) => {
    const g = c.createLinearGradient(0, Math.min(y1, y2), 0, Math.max(y1, y2) + Math.max(d1, d2));
    g.addColorStop(0, side ? '#b0582e' : '#c8693a'); g.addColorStop(0.25, side ? '#8e4424' : '#a85530'); g.addColorStop(0.55, side ? '#6e3a24' : '#83432a'); g.addColorStop(0.8, side ? '#4e3a34' : '#5e4840'); g.addColorStop(1, side ? '#3a2e2c' : '#463834');
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x2, y2 + d2); c.lineTo((x1 + x2) / 2, (y1 + y2) / 2 + (d1 + d2) / 2 + 14); c.lineTo(x1, y1 + d1); c.closePath(); c.fillStyle = g; c.fill();
  };
  for (let i = 0; i < MAP; i++) { const a = iso(i, MAP), b = iso(i + 1, MAP); strata(a.x, a.y, b.x, b.y, depth[i], depth[i + 1], false); const a2 = iso(MAP, i), b2 = iso(MAP, i + 1); strata(a2.x, a2.y, b2.x, b2.y, depth[MAP - i], depth[MAP - i - 1], true); }
  c.globalAlpha = 0.25;
  for (let k = 1; k < 4; k++) { c.beginPath(); for (let i = 0; i <= MAP; i++) { const p = iso(i, MAP); c.lineTo(p.x, p.y + k * 18 + Math.sin(i * 2) * 3); } c.strokeStyle = '#3a1e10'; c.lineWidth = 1.5; c.stroke(); c.beginPath(); for (let i = MAP; i >= 0; i--) { const p = iso(MAP, i); c.lineTo(p.x, p.y + k * 18 + Math.sin(i * 2.3) * 3); } c.stroke(); }
  c.globalAlpha = 1;
  for (let i = 0; i < 50; i++) { const t = R() * MAP, left = R() < 0.5, p = left ? iso(t, MAP) : iso(MAP, t); ellipse(c, p.x, p.y + 30 + R() * 70, 4 + R() * 7, 3 + R() * 4, R() < 0.5 ? '#6e5a50' : '#8a7064'); }
  for (let i = 0; i < 34; i++) { const t = R() * MAP, left = R() < 0.5, p = left ? iso(t, MAP) : iso(MAP, t); line(c, p.x, p.y + 4, p.x + R() * 6 - 3, p.y + 14 + R() * 26, '#4a6a2a', 1.4); }
  c.beginPath(); const p0 = iso(0, MAP); c.moveTo(p0.x, p0.y); const p1 = iso(MAP, MAP); c.lineTo(p1.x, p1.y); const p2 = iso(MAP, 0); c.lineTo(p2.x, p2.y); c.strokeStyle = shade(se.grass2, -0.15); c.lineWidth = 7; c.lineJoin = 'round'; c.stroke();
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) {
    const a = iso(x, y), r = R(), pts = [a.x, a.y, a.x + TW / 2, a.y + TH / 2, a.x, a.y + TH, a.x - TW / 2, a.y + TH / 2];
    if (WATER[idx(x, y)]) { poly(c, pts, '#3d8fb8'); continue; }
    poly(c, pts, mix(se.grass, se.grass2, r * 0.7)); if ((x + y) % 2) poly(c, pts, 'rgba(255,255,255,.035)');
    for (let i = 0; i < 3; i++) { const gx = a.x + (R() - 0.5) * 36, gy = a.y + TH / 2 + (R() - 0.5) * 14, gc = shade(se.grass2, -0.18); line(c, gx, gy, gx - 2, gy - 4, gc, 1); line(c, gx, gy, gx + 1, gy - 5, gc, 1); line(c, gx, gy, gx + 3, gy - 3, gc, 1); }
  }
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) if (WATER[idx(x, y)]) {
    for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) { const nx = x + dx, ny = y + dy; if (inMap(nx, ny) && WATER[idx(nx, ny)]) continue; const m = iso(x + 0.5 + dx * 0.5, y + 0.5 + dy * 0.5); for (let k = 0; k < 4; k++) ellipse(c, m.x + (R() - 0.5) * 20 * (dy !== 0 ? 1 : 0.4), m.y + (R() - 0.5) * 8, 4 + R() * 3, 2.5 + R() * 1.5, mix('#9a8f86', '#c9bfb5', R())); }
  }
  for (const [x, y] of [[1.5, 20.3], [2.6, 21.6], [1.3, 21.7], [3.4, 22.6], [2.2, 19.6], [4.2, 22.2]]) { const a = iso(x, y); ellipse(c, a.x, a.y, 7, 3.5, '#3f8f3a'); ellipse(c, a.x + 1, a.y - 0.5, 5, 2.4, '#5aaa48'); if (R() < 0.7) { for (let k = 0; k < 5; k++) leafAt(c, a.x + 2, a.y - 2, 5, -PI / 2 + (k - 2) * 0.45, 1.8, k % 2 ? '#f4a6c0' : '#ec7fa6'); circle(c, a.x + 2, a.y - 3, 1.2, '#ffd23a'); } }
}

// ====================================================================
//  Entity drawing
// ====================================================================
function footprintPts(x, y, w, h, inset = 0) { const a = iso(x + inset, y + inset), b = iso(x + w - inset, y + inset), c = iso(x + w - inset, y + h - inset), d = iso(x + inset, y + h - inset); return [a.x, a.y, b.x, b.y, c.x, c.y, d.x, d.y]; }
function drawLevelFlag(c, e, h) { if (e.lvl < 2) return; const d = DEFS[e.t], p = up(iso(e.x + d.w * 0.5, e.y + 0.2), h); line(c, p.x, p.y, p.x, p.y - 16, '#6b3f16', 1.4); const wv = Math.sin(tnow * 4 + e.id) * 1.5; poly(c, [p.x, p.y - 16, p.x + 11, p.y - 13 + wv, p.x, p.y - 9], e.lvl >= 5 ? '#f2b41e' : e.lvl >= 3 ? '#26337a' : '#d9412b'); }
function drawFarmhouse(c, e, night) {
  const { x, y } = e, lvl = Math.max(1, e.lvl), cen = iso(x + 1.5, y + 1.5);
  ellipse(c, cen.x, cen.y + 6, 100, 42, 'rgba(0,0,0,.15)');
  poly(c, footprintPts(x, y, 3, 3, 0.05), lvl >= 2 ? '#d9c6a4' : '#b99a6a');
  if (lvl >= 2) for (let k = 0; k < 14; k++) { const q = iso(x + 0.4 + (k % 7) * 0.33, y + 2.55 + Math.floor(k / 7) * 0.2); circle(c, q.x, q.y, 1, '#fffaf0'); } // muggulu dots
  const bx = x + 0.35, by = y + 0.25, bw = 2.3, bh = 2.0, wallH = 26 + Math.min(lvl, 3) * 4;
  isoBox(c, bx - 0.08, by - 0.08, bw + 0.16, bh + 0.16, 5, '#cbb8a0', '#a8927a', '#958068');
  if (lvl === 1) { // mud hut with thatch
    isoBox(c, bx, by, bw, bh, 24, null, '#c79a6a', '#b0865a', 5);
    faceRect(c, onLeft(bx, by, bh, 1.0, 5), 0.38, 16, '#4a2a12', 'L');
    windowGlow(c, onRight(bx, by, bw, 0.7, 13), 0.35, 7, 'R', night);
    gableRoof(c, bx, by, bw, bh, 29, 22, 0.22, '#c9a15b', '#b58f4a');
  } else {
    isoBox(c, bx, by, bw, bh, wallH, null, '#f6efe2', '#e4d8c4', 5);
    isoBox(c, bx, by, bw, bh, 7, null, '#d0753a', '#b8622e', 5);
    const dp = onLeft(bx, by, bh, 0.95, 5); faceRect(c, dp, 0.42, 22, '#26337a', 'L'); faceRect(c, onLeft(bx, by, bh, 0.99, 5), 0.34, 18, '#3a4a9a', 'L');
    windowGlow(c, onLeft(bx, by, bh, 0.3, 14), 0.35, 10, 'L', night); windowGlow(c, onLeft(bx, by, bh, 1.65, 14), 0.35, 10, 'L', night); windowGlow(c, onRight(bx, by, bw, 0.6, 14), 0.4, 10, 'R', night);
    if (festival() === 'ugadi') { const a = onLeft(bx, by, bh, 0.85, wallH + 3), q = onLeft(bx, by, bh, 1.45, wallH + 3); for (let k = 0; k <= 8; k++) { const t = k / 8; leafAt(c, lerp(a.x, q.x, t), lerp(a.y, q.y, t), 6, PI / 2 + 0.1, 1.6, k % 2 ? '#3f8f3a' : '#6cb33f'); } }
    const top = wallH + 5;
    if (lvl >= 4) { isoBox(c, bx + 0.3, by + 0.2, bw - 0.7, bh - 0.6, 22, '#efe6d6', '#f2ead9', '#ddd0b9', top); windowGlow(c, onLeft(bx + 0.3, by + 0.2, bh - 0.6, 0.5, top + 8), 0.35, 9, 'L', night); windowGlow(c, onRight(bx + 0.3, by + 0.2, bw - 0.7, 0.4, top + 8), 0.35, 9, 'R', night); gableRoof(c, bx + 0.3, by + 0.2, bw - 0.7, bh - 0.6, top + 22, 18, 0.15, '#c4543a', '#b04a32'); }
    else gableRoof(c, bx, by, bw, bh, top, 24, 0.2, '#c4543a', '#b04a32');
    if (lvl >= 5) for (const u of [0.15, 0.75, 1.35]) { const q = onLeft(bx, by, bh + 0.45, u, 0); line(c, q.x, q.y, q.x, q.y - wallH, '#e8dcc6', 3); }
    if (night > 0.02) LIGHTS.push({ x: dp.x + 6, y: dp.y - 18, r: 60, a: night * 0.85 });
  }
  if (lvl >= 3) { // compound wall
    const wall = (x1, y1, x2, y2) => { const a = iso(x1, y1), b = iso(x2, y2); quad(c, a, b, up(b, 7), up(a, 7), '#e8dcc6'); line(c, a.x, a.y - 7, b.x, b.y - 7, '#c4543a', 2); };
    wall(x + 0.05, y + 2.95, x + 1.1, y + 2.95); wall(x + 1.9, y + 2.95, x + 2.95, y + 2.95); wall(x + 2.95, y + 0.05, x + 2.95, y + 2.95);
    for (const [u, v] of [[1.1, 2.95], [1.9, 2.95]]) { const q = iso(x + u, y + v); rrect(c, q.x - 2.5, q.y - 13, 5, 14, 1); c.fillStyle = '#d8ccb6'; c.fill(); circle(c, q.x, q.y - 14, 2.5, '#c4543a'); }
  }
  if (lvl >= 6) { const q = iso(x + 2.5, y + 0.5); line(c, q.x, q.y, q.x, q.y - 80, '#8a8a8a', 1.6); const wv = Math.sin(tnow * 3) * 2; poly(c, [q.x, q.y - 80, q.x + 20, q.y - 76 + wv, q.x + 20, q.y - 68 + wv, q.x, q.y - 72], '#f2b41e'); circle(c, q.x + 10, q.y - 74 + wv / 2, 2, '#d9412b'); }
  drawLevelFlag(c, e, lvl >= 4 ? 90 : 60);
}
function drawWorkerHut(c, e, night) {
  const { x, y } = e, m = iso(x + 1, y + 1); ellipse(c, m.x, m.y + 4, 50, 22, 'rgba(0,0,0,.14)');
  poly(c, footprintPts(x, y, 2, 2, 0.1), '#b99a6a');
  isoBox(c, x + 0.35, y + 0.3, 1.3, 1.2, 18, null, '#d0a878', '#b88f62');
  faceRect(c, onLeft(x + 0.35, y + 0.3, 1.2, 0.45, 0), 0.35, 13, '#4a2a12', 'L');
  gableRoof(c, x + 0.35, y + 0.3, 1.3, 1.2, 18, 16, 0.18, '#c9a15b', '#b58f4a');
  const q = iso(x + 1.75, y + 1.7); line(c, q.x, q.y, q.x - 4, q.y - 16, '#8a5a2a', 2); poly(c, [q.x - 7, q.y - 18, q.x - 1, q.y - 18, q.x - 2, q.y - 14, q.x - 6, q.y - 14], '#9aa5b0');
  windowGlow(c, onRight(x + 0.35, y + 0.3, 1.3, 0.4, 8), 0.3, 6, 'R', night);
}
function drawShed(c, e, night) {
  const d = DEFS[e.t], { x, y } = e, w = d.w, h = d.h;
  poly(c, footprintPts(x, y, w, h, 0.05), e.t === 'coop' ? 'rgba(181,147,90,.55)' : 'rgba(150,120,70,.5)');
  const sx = x + 0.15, sy = y + 0.12, sw = e.t === 'coop' ? 1.1 : 1.6, sd = e.t === 'coop' ? 0.9 : 1.0, sh = e.t === 'coop' ? 12 : 18;
  isoBox(c, sx, sy, sw, sd, sh, null, '#b8864a', '#9a6e3a');
  if (e.t === 'coop') { faceRect(c, onLeft(sx, sy, sd, 0.4, 2), 0.25, 6, '#3a2010', 'L'); const r0 = iso(sx + 0.5, sy + sd), r1 = iso(sx + 0.5, sy + sd + 0.4); line(c, r0.x, r0.y - 2, r1.x, r1.y, '#8a5a2a', 2); }
  gableRoof(c, sx, sy, sw, sd, sh, 10, 0.12, e.t === 'cattleshed' ? '#9aa5b0' : '#c9a15b', e.t === 'cattleshed' ? '#7d8792' : '#b58f4a');
  if (e.t !== 'coop') isoBox(c, x + w - 0.9, y + 0.3, 0.6, 0.35, 5, '#6a8aa8', '#8a6a4a', '#7a5a3a'); // water trough
  drawLevelFlag(c, e, 30);
}
function drawShedFront(c, e) {
  const d = DEFS[e.t], { x, y } = e, w = d.w, h = d.h;
  for (let k = 0; k < w; k++) drawFenceSeg(c, x + k, y + h, x + k + 1, y + h);
  for (let k = 0; k < h; k++) drawFenceSeg(c, x + w, y + k, x + w, y + k + 1);
}
function drawShedBack(c, e) {
  const d = DEFS[e.t], { x, y } = e;
  for (let k = 0; k < d.w; k++) drawFenceSeg(c, x + k, y, x + k + 1, y);
  for (let k = 0; k < d.h; k++) drawFenceSeg(c, x, y + k, x, y + k + 1);
}
function drawTractorShed(c, e) {
  const { x, y } = e, m = iso(x + 1, y + 1); ellipse(c, m.x, m.y + 4, 60, 26, 'rgba(0,0,0,.14)');
  poly(c, footprintPts(x, y, 2, 2, 0.05), '#a8a090');
  isoBox(c, x + 0.1, y + 0.1, 1.8, 0.25, 30, null, '#c9b49a', '#b09a80');
  isoBox(c, x + 0.1, y + 0.1, 0.25, 1.8, 30, null, '#c9b49a', '#b09a80');
  for (let k = 0; k < 3; k++) { const q = iso(x + 0.6 + k * 0.4, y + 0.55); isoBox(c, x + 0.45 + k * 0.4, y + 0.45, 0.25, 0.25, 8, '#c9a15b', '#b58f4a', '#a07a3a'); }
  for (const [u, v] of [[1.9, 1.9], [1.9, 0.35], [0.35, 1.9]]) { const p = iso(x + u, y + v); line(c, p.x, p.y, p.x, p.y - 30, '#6b6b70', 2.4); }
  const h = 30, o = 0.12, f1 = up(iso(x - o, y + 2 + o), h), f2 = up(iso(x + 2 + o, y + 2 + o), h), b1 = up(iso(x - o, y - o), h + 10), b2 = up(iso(x + 2 + o, y - o), h + 10);
  quad(c, f1, f2, b2, b1, '#9aa5b0'); for (let k = 1; k < 10; k++) { const t = k / 10; line(c, lerp(f1.x, f2.x, t), lerp(f1.y, f2.y, t), lerp(b1.x, b2.x, t), lerp(b1.y, b2.y, t), 'rgba(60,70,80,.3)', 1); }
  line(c, f1.x, f1.y, f2.x, f2.y, '#6f7b88', 2);
  const s = up(iso(x + 2.05, y + 1), 22); rrect(c, s.x - 4, s.y - 8, 26, 11, 3); c.fillStyle = '#26337a'; c.fill(); c.fillStyle = '#fff'; c.font = '800 7px "Baloo Tammudu 2",sans-serif'; c.fillText('TRACTOR', s.x - 1, s.y);
  drawLevelFlag(c, e, 42);
}
function drawChai(c, e, night) {
  const { x, y } = e, m = iso(x + 1, y + 1); ellipse(c, m.x, m.y + 4, 54, 24, 'rgba(0,0,0,.14)');
  isoBox(c, x + 0.3, y + 0.3, 1.1, 0.8, 16, '#8a5420', '#c98a3a', '#a86a2a');
  const k = up(iso(x + 0.75, y + 0.7), 16); ellipse(c, k.x, k.y - 5, 6, 6, '#9aa5b0'); ellipse(c, k.x, k.y - 11, 3, 1.4, '#7d8792'); line(c, k.x + 5, k.y - 6, k.x + 10, k.y - 10, '#7d8792', 1.6);
  for (let s = 0; s < 3; s++) { const t = (tnow * 0.5 + s / 3) % 1; circle(c, k.x + Math.sin(t * 6 + s) * 3, k.y - 14 - t * 18, 2 + t * 3, `rgba(255,255,255,${0.5 * (1 - t)})`); }
  for (const [u, v] of [[0.25, 0.25], [1.45, 0.25], [1.45, 1.15], [0.25, 1.15]]) { const p = iso(x + u, y + v); line(c, p.x, p.y, p.x, p.y - 30, '#6b3f16', 1.8); }
  const A = up(iso(x + 0.15, y + 0.15), 30), B = up(iso(x + 1.6, y + 0.15), 30), C = up(iso(x + 1.6, y + 1.3), 30), D = up(iso(x + 0.15, y + 1.3), 30);
  quad(c, A, B, C, D, '#26337a'); for (let s = 0; s < 6; s++) { const t0 = s / 6, t1 = (s + 0.5) / 6; quad(c, { x: lerp(D.x, C.x, t0), y: lerp(D.y, C.y, t0) }, { x: lerp(D.x, C.x, t1), y: lerp(D.y, C.y, t1) }, { x: lerp(A.x, B.x, t1), y: lerp(A.y, B.y, t1) }, { x: lerp(A.x, B.x, t0), y: lerp(A.y, B.y, t0) }, '#f2b41e'); }
  isoBox(c, x + 0.3, y + 1.45, 1.2, 0.25, 6, '#8a5420', '#a86a2a', '#8c5626');
  const s = up(iso(x + 1.7, y + 0.7), 22); rrect(c, s.x - 2, s.y - 10, 24, 12, 3); c.fillStyle = '#d9412b'; c.fill(); c.fillStyle = '#fff'; c.font = '800 8px "Baloo Tammudu 2",sans-serif'; c.fillText('చాయ్', s.x + 2, s.y - 1);
  if (night > 0.02) LIGHTS.push({ x: k.x, y: k.y - 10, r: 40, a: night });
  const top = up(iso(x + 1, y + 1), 60);
  if (!e.b && e.lvl > 0 && e.amt >= 1) { const full = e.amt >= statAt('chaistall', 'hold', e.lvl) * 0.999; coinBubble(c, top.x, top.y + Math.sin(tnow * 4 + e.id) * 2, full); }
  drawLevelFlag(c, e, 30);
}
function coinBubble(c, x, y, full) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 6; c.shadowOffsetY = 2; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.moveTo(x - 5, y + 12); c.lineTo(x, y + 20); c.lineTo(x + 5, y + 12); c.fillStyle = full ? '#fff2b0' : '#fffaf0'; c.fill(); c.restore();
  const g = c.createRadialGradient(x - 3, y - 3, 1, x, y, 9); g.addColorStop(0, '#fff6b0'); g.addColorStop(0.5, '#ffd23a'); g.addColorStop(1, '#c47e0a'); circle(c, x, y, 9, g); c.fillStyle = '#8a5a08'; c.font = '800 10px sans-serif'; c.textAlign = 'center'; c.fillText('₹', x, y + 3.5); c.textAlign = 'left';
}
function drawBorewell(c, e) {
  const { x, y } = e, p = iso(x + 0.5, y + 0.5);
  ellipse(c, p.x, p.y + 2, 18, 7, 'rgba(0,0,0,.15)');
  isoBox(c, x + 0.2, y + 0.2, 0.6, 0.6, 4, '#b5aaa0', '#9a8f86', '#8a8076');
  line(c, p.x - 4, p.y - 4, p.x - 4, p.y - 26, '#3f6aa8', 4); line(c, p.x - 4, p.y - 26, p.x + 8, p.y - 26, '#3f6aa8', 4); line(c, p.x + 8, p.y - 26, p.x + 8, p.y - 20, '#3f6aa8', 3);
  rrect(c, p.x - 10, p.y - 14, 10, 9, 2); c.fillStyle = '#26337a'; c.fill();
  if (!e.b && e.lvl > 0 && (e.tw || 0) < 1.5) for (let k = 0; k < 4; k++) circle(c, p.x + 8 + rand(-2, 2), p.y - 18 + k * 4, 1.6, '#7fd0ff');
  drawLevelFlag(c, e, 34);
}
function drawScarecrow(c, e) {
  const p = iso(e.x + 0.5, e.y + 0.5), sw = Math.sin(tnow * 1.5 + e.id) * 1.5;
  ellipse(c, p.x, p.y + 2, 10, 4, 'rgba(0,0,0,.15)');
  line(c, p.x, p.y, p.x + sw * 0.3, p.y - 40, '#6b3f16', 2.4);
  line(c, p.x - 14, p.y - 28 + sw * 0.4, p.x + 14, p.y - 28 - sw * 0.4, '#6b3f16', 2);
  poly(c, [p.x - 9, p.y - 30, p.x + 9, p.y - 30, p.x + 11 + sw, p.y - 12, p.x - 11 + sw, p.y - 12], '#d9412b');
  poly(c, [p.x - 14, p.y - 30, p.x - 9, p.y - 30, p.x - 13 + sw, p.y - 20], '#26337a'); poly(c, [p.x + 14, p.y - 30, p.x + 9, p.y - 30, p.x + 13 + sw, p.y - 20], '#26337a');
  const hx = p.x + sw * 0.3;
  ellipse(c, hx, p.y - 40, 8, 8, '#f8f4ea'); line(c, hx - 6, p.y - 46, hx + 6, p.y - 46, '#2a1a0a', 0.8);
  circle(c, hx - 3, p.y - 41, 1.8, '#000'); circle(c, hx + 3, p.y - 41, 1.8, '#000'); circle(c, hx - 3, p.y - 41.5, 0.6, '#fff'); circle(c, hx + 3, p.y - 41.5, 0.6, '#fff');
  c.beginPath(); c.arc(hx, p.y - 37, 3, 0.1, PI - 0.1); c.strokeStyle = '#d9412b'; c.lineWidth = 1.2; c.stroke();
  line(c, hx - 2, p.y - 44.5, hx + 2, p.y - 44.5, '#d9412b', 1.6);
  drawLevelFlag(c, e, 50);
}
function drawRoad(c, e) {
  const a = iso(e.x, e.y), pts = [a.x, a.y, a.x + TW / 2, a.y + TH / 2, a.x, a.y + TH, a.x - TW / 2, a.y + TH / 2];
  poly(c, pts, (e.x + e.y) % 2 ? '#c27a4a' : '#bb7344');
  for (let i = 0; i < 4; i++) { const j = JIT[(e.id * 5 + i * 3) % JIT.length]; circle(c, a.x + j[0] * 28, a.y + TH / 2 + j[1] * 12, 0.9, 'rgba(255,220,180,.35)'); }
}
function drawFieldSoil(c, e) {
  const { x, y } = e, a = iso(x, y), wet = e.w > 0.05, inset = 3;
  const pts = [a.x, a.y + inset * 0.5, a.x + TW / 2 - inset, a.y + TH / 2, a.x, a.y + TH - inset * 0.5, a.x - TW / 2 + inset, a.y + TH / 2];
  poly(c, [pts[6], pts[7], pts[4], pts[5], pts[4], pts[5] + 3, pts[6], pts[7] + 3], wet ? '#3e2617' : '#6b4026');
  poly(c, [pts[4], pts[5], pts[2], pts[3], pts[2], pts[3] + 3, pts[4], pts[5] + 3], wet ? '#33200f' : '#5a361f');
  poly(c, pts, wet ? mix('#7a4a2c', '#4f301c', e.w) : '#a4693f');
  for (let k = 1; k < 4; k++) { const t = k / 4, s1 = iso(x + 0.1, y + t), s2 = iso(x + 0.9, y + t); line(c, s1.x, s1.y, s2.x, s2.y, wet ? 'rgba(20,10,5,.35)' : 'rgba(90,45,20,.4)', 1.4); line(c, s1.x, s1.y + 1.3, s2.x, s2.y + 1.3, wet ? 'rgba(255,255,255,.06)' : 'rgba(255,210,160,.18)', 0.8); }
  if (e.c === 'paddy' && wet) { c.globalAlpha = 0.35 * e.w; poly(c, pts, '#7fc7e8'); c.globalAlpha = 1; }
  if (e.f) for (let k = 0; k < 6; k++) { const j = JIT[(e.id * 9 + k) % JIT.length], q = iso(x + 0.5 + j[0] * 0.7, y + 0.5 + j[1] * 0.7); circle(c, q.x, q.y, 1, '#2a1a0a'); }
}
function drawFieldCrop(c, e) {
  const { x, y } = e, sway = Math.sin(tnow * 1.6 + x * 0.6 + y * 0.4) * (S.weather === 'storm' ? 2.5 : S.weather === 'rain' ? 1.4 : 1);
  for (let k = 0; k < 9; k++) { const [u, v] = PLANT_UV[k], j = JIT[(e.id * 9 + k) % JIT.length], q = iso(x + u + j[0] * 0.08, y + v + j[1] * 0.08); drawPlant(c, e.c, q.x, q.y, Math.min(1, e.g * (0.92 + j[2] * 0.16)), sway * (0.8 + j[2] * 0.4), j[2]); }
  const cc = iso(x + 0.5, y + 0.5);
  if (e.g >= 1) { const ph = (tnow * 1.5 + e.id * 0.37) % 3; if (ph < 0.6) { c.globalAlpha = Math.sin(ph / 0.6 * PI); const r = 4, X = cc.x + 8, Y = cc.y - 22; poly(c, [X, Y - r * 2, X + r * 0.4, Y - r * 0.4, X + r * 2, Y, X + r * 0.4, Y + r * 0.4, X, Y + r * 2, X - r * 0.4, Y + r * 0.4, X - r * 2, Y, X - r * 0.4, Y - r * 0.4], '#fffbe0'); c.globalAlpha = 1; } }
  else if (e.w <= 0.05) { const by = cc.y - 26 + Math.sin(tnow * 3 + e.id) * 2; c.beginPath(); c.moveTo(cc.x, by - 7); c.quadraticCurveTo(cc.x + 6, by + 1, cc.x, by + 3); c.quadraticCurveTo(cc.x - 6, by + 1, cc.x, by - 7); c.fillStyle = 'rgba(80,170,240,.9)'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.stroke(); }
}
function drawEntity(c, e, night) {
  const t = e.t;
  if (OBS[t]) return drawDeco(c, { type: OBS[t].art, x: e.x + 0.5, y: e.y + 0.6, s: t === 'o_boulder' ? 0.9 : 1, seed: e.seed }, tnow, night);
  const d = DEFS[t];
  if (d.art === 'arch') return drawArch(c, e.x + 0.5, e.y + 0.6);
  if (d.art) return drawDeco(c, { type: d.art, x: e.x + 0.5, y: e.y + 0.55, s: 1, seed: e.seed || e.id }, tnow, night);
  switch (t) {
    case 'farmhouse': return drawFarmhouse(c, e, night);
    case 'workerhut': return drawWorkerHut(c, e, night);
    case 'market': drawMarket(c, e, night); drawLevelFlag(c, e, 50); return;
    case 'godown': drawGodown(c, e); drawLevelFlag(c, e, 50); return;
    case 'tractorshed': return drawTractorShed(c, e);
    case 'coop': case 'cattleshed': case 'sheepfold': return drawShed(c, e, night);
    case 'chaistall': return drawChai(c, e, night);
    case 'borewell': return drawBorewell(c, e);
    case 'scarecrow': return drawScarecrow(c, e);
    case 'road': return drawRoad(c, e);
    case 'field': drawFieldSoil(c, e); if (e.c) drawFieldCrop(c, e); return;
  }
  if (RECIPES[t]) { drawProd(c, e, night, tnow); drawLevelFlag(c, e, 40); }
}
const HEIGHT = { farmhouse: 110, workerhut: 45, market: 55, godown: 55, tractorshed: 45, coop: 30, cattleshed: 35, sheepfold: 35, chaistall: 40, borewell: 34, scarecrow: 50, field: 20, road: 2, d_palm: 90, d_neem: 70, d_arch: 120 };
const heightOf = e => HEIGHT[e.t] ?? (OBS[e.t] ? (e.t === 'o_palm' ? 85 : e.t === 'o_neem' ? 70 : 40) : RECIPES[e.t] ? 55 : 40);
function drawConstruction(c, e) {
  const d = defOf(e), w = d.w || 1, h = d.h || 1, x = e.x, y = e.y, fresh = e.lvl === 0;
  const hgt = Math.min(70, heightOf(e) * 0.7) + 10;
  if (fresh) { poly(c, footprintPts(x, y, w, h, 0.08), '#a08458'); for (let k = 0; k < 6; k++) { const j = JIT[(e.id + k * 5) % JIT.length]; const q = iso(x + w / 2 + j[0] * w * 0.7, y + h / 2 + j[1] * h * 0.7); ellipse(c, q.x, q.y, 4, 2, '#8a6a40'); } const prog = e.b.t / e.b.d; isoBox(c, x + 0.15, y + 0.15, w - 0.3, h - 0.3, Math.max(2, hgt * 0.5 * prog), null, '#c9b49a', '#b09a80'); }
  const corners = [[0.1, 0.1], [w - 0.1, 0.1], [w - 0.1, h - 0.1], [0.1, h - 0.1]];
  if (!isObs(e)) {
    for (const [u, v] of corners) { const p = iso(x + u, y + v); line(c, p.x, p.y, p.x, p.y - hgt, '#b8925a', 2); }
    for (const lv of [0.35, 0.7]) { const pts = corners.map(([u, v]) => up(iso(x + u, y + v), hgt * lv)); for (let k = 1; k < 4; k++) line(c, pts[k - 1].x, pts[k - 1].y, pts[k].x, pts[k].y, '#a8824a', 1.5); }
  }
  const wp = iso(x + w - 0.05, y + h + 0.15), hit = Math.sin(tnow * 10 + e.id) > 0;
  ellipse(c, wp.x, wp.y + 1, 5, 2, 'rgba(0,0,0,.2)'); line(c, wp.x - 2, wp.y, wp.x - 2, wp.y - 7, '#3a2a1a', 1.6); line(c, wp.x + 2, wp.y, wp.x + 2, wp.y - 7, '#3a2a1a', 1.6);
  rrect(c, wp.x - 4, wp.y - 16, 8, 10, 3); c.fillStyle = '#26337a'; c.fill(); circle(c, wp.x, wp.y - 19, 3.4, '#8a5a3a'); c.beginPath(); c.arc(wp.x, wp.y - 20, 3.8, PI, 0); c.fillStyle = '#f2b41e'; c.fill();
  const ha = hit ? -0.4 : -1.4; line(c, wp.x - 3, wp.y - 13, wp.x - 3 - Math.cos(ha) * 9, wp.y - 13 + Math.sin(ha) * 9, '#8a5a3a', 1.6); rrect(c, wp.x - 7 - Math.cos(ha) * 9, wp.y - 15 + Math.sin(ha) * 9, 5, 4, 1); c.fillStyle = '#9aa5b0'; c.fill();
  if (hit && Math.random() < 0.1) { const q = iso(x + w / 2, y + h / 2); burst(q.x, q.y - 10, 2, ['#c9b49a', '#8a6a40'], { spread: 20, up: 30 }); }
  const top = up(iso(x + w / 2, y + h / 2), hgt + 24), prog = clamp(e.b.t / e.b.d, 0, 1);
  rrect(c, top.x - 26, top.y - 5, 52, 10, 5); c.fillStyle = 'rgba(40,22,10,.85)'; c.fill();
  rrect(c, top.x - 24, top.y - 3, 48 * prog + 0.1, 6, 3); c.fillStyle = '#7fd065'; c.fill();
  c.font = '800 9px "Baloo Tammudu 2",sans-serif'; c.textAlign = 'center'; c.lineWidth = 2.5; c.strokeStyle = 'rgba(40,22,10,.9)'; const tx = fmtTime(e.b.d - e.b.t); c.strokeText(tx, top.x, top.y - 8); c.fillStyle = '#fff'; c.fillText(tx, top.x, top.y - 8); c.textAlign = 'left';
}
function drawRange(c, e, r, col) {
  const d = defOf(e), p = iso(e.x + (d.w || 1) / 2, e.y + (d.h || 1) / 2);
  c.save(); c.beginPath(); c.ellipse(p.x, p.y, r * TW / Math.SQRT2, r * TH / Math.SQRT2, 0, 0, TAU); c.fillStyle = col + '22'; c.fill(); c.setLineDash([6, 5]); c.lineDashOffset = -tnow * 12; c.strokeStyle = col; c.lineWidth = 2; c.stroke(); c.restore();
}
function rangeOf(e) { if (e.t === 'borewell') return [statAt('borewell', 'radius', Math.max(1, e.lvl)), '#3fa0e0']; if (e.t === 'scarecrow') return [statAt('scarecrow', 'radius', Math.max(1, e.lvl)), '#f2b41e']; return null; }

// ====================================================================
//  Main render
// ====================================================================
let tnow = 0, flash = 0;
const rainDrops = []; for (let i = 0; i < 220; i++) rainDrops.push({ x: Math.random(), y: Math.random(), s: rand(0.7, 1.3) });
const stars = []; for (let i = 0; i < 140; i++) stars.push({ x: Math.random(), y: Math.random() * 0.7, r: rand(0.4, 1.4), t: rand(0, TAU) });
function initClouds() { clouds.length = 0; for (let i = 0; i < 11; i++) clouds.push({ x: rand(-1100, 1100), y: rand(-80, 980), s: rand(0.7, 1.5), v: rand(6, 14), alt: rand(170, 280) }); }
function skyColors() {
  const t = S.time, L = daylight();
  const dusk = Math.max(smooth(0.18, 0.26, t) * (1 - smooth(0.26, 0.34, t)), smooth(0.68, 0.76, t) * (1 - smooth(0.76, 0.84, t)));
  let top = mix('#0a1230', '#4aa6e8', L), bot = mix('#1d2f66', '#cdebfa', L);
  top = mix(top, '#5a4a8a', dusk * 0.7); bot = mix(bot, '#ffb070', dusk * 0.85);
  if (S.weather === 'rain' || S.weather === 'storm') { top = mix(top, '#56606e', 0.6 * L + 0.2); bot = mix(bot, '#9aa4b0', 0.6 * L + 0.1); }
  if (S.weather === 'heat') bot = mix(bot, '#ffd9a0', 0.4);
  return { top, bot, L, dusk };
}
function drawCart(c, ct) {
  const x = lerp(ct.x0, ct.x1, ct.t), y = lerp(ct.y0, ct.y1, ct.t), p = iso(x, y), bob = Math.sin(tnow * 8) * 0.8;
  c.save(); c.globalAlpha = ct.t > 0.9 ? (1 - ct.t) * 10 : 1;
  ellipse(c, p.x, p.y + 2, 26, 8, 'rgba(0,0,0,.18)');
  const cp = iso(x, y - 0.6);
  isoBox(c, x - 0.3, y - 0.95, 0.6, 0.6, 8, '#c98a3a', '#a86a2a', '#8c5626', 6);
  for (const [u, col] of [[0.1, '#f1e7d0'], [0.35, '#d9412b'], [0.6, '#f2b41e']]) sackWorld(c, cp.x - 6 + u * 20, cp.y - 10, col);
  const wh = iso(x - 0.3, y - 0.6); c.beginPath(); c.arc(wh.x, wh.y - 4, 7, 0, TAU); c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.stroke(); for (let k = 0; k < 4; k++) { const a = k * PI / 4 + tnow * 4; line(c, wh.x, wh.y - 4, wh.x + Math.cos(a) * 7, wh.y - 4 + Math.sin(a) * 7, '#5a3a1a', 1); }
  for (const dx of [-6, 6]) { const b = { x: p.x + dx, y: p.y + 2 }; for (const lx of [-5, -2, 3, 6]) line(c, b.x + lx * 0.6, b.y - 1, b.x + lx * 0.6 + Math.sin(tnow * 10 + lx), b.y - 7, '#cfc8bc', 1.8); ellipse(c, b.x, b.y - 11 + bob, 6, 8, '#f1ece2'); circle(c, b.x - 1, b.y - 18 + bob, 3, '#ece6da'); line(c, b.x - 3, b.y - 6 + bob, b.x - 5, b.y - 10 + bob, '#d9412b', 1.4); line(c, b.x + 3, b.y - 6 + bob, b.x + 5, b.y - 10 + bob, '#26337a', 1.4); }
  c.restore();
}
function render(dt) {
  const { top, bot, L, dusk } = skyColors(), night = 1 - L;
  LIGHTS.length = 0;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (night > 0.3) { ctx.globalAlpha = (night - 0.3) / 0.7; for (const s of stars) circle(ctx, s.x * W, s.y * H, s.r * (0.7 + 0.3 * Math.sin(tnow * 2 + s.t)), '#fff'); ctx.globalAlpha = 1; }
  const sunA = (S.time - 0.25) / 0.5 * PI, sx = W / 2 - Math.cos(sunA) * W * 0.42, sy = H * 0.62 - Math.sin(sunA) * H * 0.5;
  if (S.time > 0.2 && S.time < 0.8) { const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 80); sg.addColorStop(0, dusk > 0.2 ? 'rgba(255,200,120,.9)' : 'rgba(255,250,220,.95)'); sg.addColorStop(0.18, dusk > 0.2 ? 'rgba(255,170,80,.6)' : 'rgba(255,245,200,.6)'); sg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - 80, sy - 80, 160, 160); }
  else { const ma = ((S.time + 0.5) % 1 - 0.25) / 0.5 * PI, mx = W / 2 - Math.cos(ma) * W * 0.4, my = H * 0.6 - Math.sin(ma) * H * 0.48; circle(ctx, mx, my, 16, '#f5f0dc'); circle(ctx, mx + 6, my - 4, 14, mix('#0a1230', top, 0.5)); }

  ctx.setTransform(DPR * cam.z, 0, 0, DPR * cam.z, DPR * (W / 2 - cam.x * cam.z), DPR * (H / 2 - cam.y * cam.z));
  const vx0 = cam.x - W / 2 / cam.z - 120, vx1 = cam.x + W / 2 / cam.z + 120, vy0 = cam.y - H / 2 / cam.z - 160, vy1 = cam.y + H / 2 / cam.z + 120;
  for (const cl of clouds) if (cl.y > 700) drawCloud(ctx, cl.x, cl.y + 260, cl.s * 1.3, L, 0.55);
  ctx.drawImage(GC, -G_OX, -G_OY, GC.width / GS, GC.height / GS);
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) if (WATER[idx(x, y)]) { const a = iso(x + 0.5, y + 0.5); for (let k = 0; k < 2; k++) { const ph = tnow * 0.8 + x * 1.3 + y * 0.7 + k * 3; line(ctx, a.x - 8 + Math.sin(ph) * 6, a.y - 4 + k * 7, a.x + 2 + Math.sin(ph) * 6, a.y - 4 + k * 7, `rgba(255,255,255,${0.18 + 0.12 * Math.sin(ph * 1.7)})`, 1.2); } }

  const moving = placing && placing.ent;
  const vis = e => { const d = defOf(e), p = iso(e.x + (d.w || 1) / 2, e.y + (d.h || 1) / 2); return p.x > vx0 && p.x < vx1 && p.y > vy0 && p.y < vy1 + 60; };
  // flat layer: roads + field soil
  for (const e of S.ents) { if (!vis(e) || moving === e) continue; if (e.t === 'road') drawRoad(ctx, e); else if (e.t === 'field') drawFieldSoil(ctx, e); }
  if (selected && !placing) { const d = defOf(selected); const pulse = 0.6 + 0.4 * Math.sin(tnow * 5); poly(ctx, footprintPts(selected.x, selected.y, d.w || 1, d.h || 1), `rgba(255,255,255,${0.12 * pulse})`, `rgba(255,240,150,${pulse})`, 2.5); const rg = rangeOf(selected); if (rg) drawRange(ctx, selected, rg[0], rg[1]); }
  if (tool === 'tractor' && TR.has && !placing && hoverField) { const r = statAt('tractorshed', 'radius', tractorShed().lvl); poly(ctx, footprintPts(hoverField.x - r, hoverField.y - r, 2 * r + 1, 2 * r + 1), 'rgba(217,65,43,.12)', 'rgba(217,65,43,.8)', 1.5); }
  for (const cl of clouds) if (cl.y <= 700) ellipse(ctx, cl.x, cl.y + 20, 90 * cl.s, 34 * cl.s, `rgba(20,30,40,${0.07 * (0.3 + L)})`);

  // depth-sorted objects
  const objs = [];
  for (const e of S.ents) {
    if (e.t === 'road' || moving === e || !vis(e)) continue;
    if (e.t === 'field' && !e.c) continue;
    const d = defOf(e), w = d.w || 1, h = d.h || 1;
    if (e.an) {
      if (e.b && e.lvl === 0) { objs.push({ d: e.x + w + e.y + h - 1, f: () => drawConstruction(ctx, e) }); continue; }
      objs.push({ d: e.x + e.y + 0.1, f: () => { drawShedBack(ctx, e); drawShed(ctx, e, night); } });
      for (const a of e.an) objs.push({ d: a.x + a.y, f: () => drawAnimal(ctx, a, tnow) });
      objs.push({ d: e.x + w + e.y + h - 0.5, f: () => drawShedFront(ctx, e) });
      if (e.b) objs.push({ d: e.x + w + e.y + h, f: () => drawConstruction(ctx, e) });
      continue;
    }
    if (e.t === 'field') { objs.push({ d: e.x + e.y + 1, f: () => drawFieldCrop(ctx, e) }); continue; }
    objs.push({ d: e.x + w - 1 + e.y + h - 1 + 0.6, f: () => { if (e.b && e.lvl === 0) drawConstruction(ctx, e); else { drawEntity(ctx, e, night); if (e.b) drawConstruction(ctx, e); } } });
  }
  if (TR.has) objs.push({ d: TR.x + TR.y - 0.2, f: () => drawTractor(ctx) });
  for (const ct of carts) objs.push({ d: lerp(ct.x0, ct.x1, ct.t) + lerp(ct.y0, ct.y1, ct.t), f: () => drawCart(ctx, ct) });
  for (const k of crows) objs.push({ d: k.x + k.y + (k.state === 'peck' ? 1.2 : 60), f: () => drawCrow(ctx, k) });
  objs.sort((a, b) => a.d - b.d);
  for (const o of objs) o.f();
  drawTractorFlags(ctx);
  if (selected && !placing) { // on-top highlight + bobbing marker
    const d = defOf(selected), pulse = 0.5 + 0.5 * Math.sin(tnow * 5), m = up(iso(selected.x + (d.w || 1) / 2, selected.y + (d.h || 1) / 2), heightOf(selected) + 14 + Math.abs(Math.sin(tnow * 4)) * 6);
    ctx.save(); ctx.setLineDash([7, 6]); ctx.lineDashOffset = -tnow * 20; poly(ctx, footprintPts(selected.x, selected.y, d.w || 1, d.h || 1), null, `rgba(255,236,140,${0.55 + 0.35 * pulse})`, 2.5); ctx.restore();
    poly(ctx, [m.x - 8, m.y - 12, m.x + 8, m.y - 12, m.x, m.y], '#ffd23a', '#7a4c00', 1.5);
  }

  // placement ghost
  if (placing) {
    const d = DEFS[placing.t], ok = canPlace(placing.t, placing.x, placing.y, placing.ent ? placing.ent.id : 0);
    poly(ctx, footprintPts(placing.x, placing.y, d.w, d.h), ok ? 'rgba(80,220,90,.35)' : 'rgba(230,60,40,.4)', ok ? '#7fff8a' : '#ff6a50', 2);
    const fake = placing.ent ? Object.assign({}, placing.ent, { x: placing.x, y: placing.y, b: null, lvl: Math.max(1, placing.ent.lvl) }) : ghostEnt(placing.t, placing.x, placing.y);
    ctx.globalAlpha = 0.85;
    if (fake.an) { drawShedBack(ctx, fake); drawShed(ctx, fake, night); for (const a of fake.an) drawAnimal(ctx, Object.assign({}, a, { x: a.x - placing.ent.x + placing.x, y: a.y - placing.ent.y + placing.y }), tnow); drawShedFront(ctx, fake); }
    else drawEntity(ctx, fake, night);
    ctx.globalAlpha = 1;
    const rg = rangeOf(fake); if (rg) drawRange(ctx, fake, rg[0], rg[1]);
    const cpt = iso(placing.x + d.w / 2, placing.y + d.h / 2);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = iso(placing.x + d.w / 2 + dx * (d.w / 2 + 0.45), placing.y + d.h / 2 + dy * (d.h / 2 + 0.45)); const ang = Math.atan2(q.y - cpt.y, q.x - cpt.x); ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(ang); poly(ctx, [6, 0, -4, -5, -4, 5], 'rgba(255,255,255,.9)'); ctx.restore(); }
  }

  if (festival() === 'sankranti') drawKitesAt(ctx);
  for (const b of birds) { const fl = Math.sin(tnow * 12 + b.o) * 3; ctx.beginPath(); ctx.moveTo(b.x - 5, b.y - fl); ctx.quadraticCurveTo(b.x - 2, b.y - 2, b.x, b.y); ctx.quadraticCurveTo(b.x + 2, b.y - 2, b.x + 5, b.y - fl); ctx.strokeStyle = L > 0.4 ? '#2a2a3a' : '#cfd6ff'; ctx.lineWidth = 1.3; ctx.stroke(); }
  for (const cl of clouds) if (cl.y <= 700) { const tt = toTile(cl.x, cl.y - cl.alt), edge = Math.min(tt.x, tt.y, MAP - tt.x, MAP - tt.y); drawCloud(ctx, cl.x, cl.y - cl.alt, cl.s, L, (S.weather === 'rain' || S.weather === 'storm' ? 0.95 : 0.85) * (0.12 + 0.88 * smooth(-1, -4, edge))); }
  for (const p of parts) { const a = 1 - p.life / p.max; ctx.globalAlpha = a; if (p.shape === 'star') { const r = p.r * 1.6; poly(ctx, [p.x, p.y - r * 2, p.x + r * 0.5, p.y - r * 0.5, p.x + r * 2, p.y, p.x + r * 0.5, p.y + r * 0.5, p.x, p.y + r * 2, p.x - r * 0.5, p.y + r * 0.5, p.x - r * 2, p.y, p.x - r * 0.5, p.y - r * 0.5], p.c); } else if (p.shape === 'firefly') { circle(ctx, p.x, p.y, 1.3, '#fff9a0'); ctx.globalAlpha = a * 0.3; circle(ctx, p.x, p.y, 4, '#fff27a'); } else circle(ctx, p.x, p.y, p.r, p.c); }
  ctx.globalAlpha = 1; ctx.textAlign = 'center';
  for (const f of floats) { const a = 1 - smooth(0.6, 1, f.life / 1.4), yy = f.y - f.life * 34; ctx.globalAlpha = a; ctx.font = '800 12px "Baloo Tammudu 2",sans-serif'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(40,20,5,.8)'; ctx.strokeText(f.text, f.x - (f.icon ? 8 : 0), yy); ctx.fillStyle = f.color; ctx.fillText(f.text, f.x - (f.icon ? 8 : 0), yy); if (f.icon) ctx.drawImage(icon(f.icon, 64), f.x + 4, yy - 13, 18, 18); }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';

  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  let tint = null;
  if (night > 0.02) tint = mix('#ffffff', '#4a5aa8', night * 0.85);
  if (dusk > 0.02) tint = mix(tint || '#ffffff', '#ffb87a', dusk * 0.5);
  if (S.weather === 'rain' || S.weather === 'storm') tint = mix(tint || '#ffffff', '#9aa4b8', 0.35);
  if (S.weather === 'heat') tint = mix(tint || '#ffffff', '#ffe0b0', 0.35);
  if (tint) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  if (S.weather === 'mist') { const mg = ctx.createLinearGradient(0, 0, 0, H); mg.addColorStop(0, 'rgba(255,255,255,0)'); mg.addColorStop(1, 'rgba(240,240,245,.35)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H); }
  if (LIGHTS.length) { ctx.globalCompositeOperation = 'lighter'; for (const l of LIGHTS) { const s = toScreen(l.x, l.y), r = l.r * cam.z; if (s.x < -r || s.x > W + r || s.y < -r || s.y > H + r) continue; const lg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r); lg.addColorStop(0, `rgba(255,190,90,${0.45 * l.a})`); lg.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = lg; ctx.fillRect(s.x - r, s.y - r, r * 2, r * 2); } ctx.globalCompositeOperation = 'source-over'; }
  if (S.weather === 'rain' || S.weather === 'storm') { const heavy = S.weather === 'storm' ? 1 : 0.6; ctx.strokeStyle = 'rgba(200,220,255,.45)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < rainDrops.length * heavy; i++) { const d = rainDrops[i]; d.y += dt * 1.6 * d.s; d.x += dt * 0.25 * d.s; if (d.y > 1) { d.y -= 1; d.x = Math.random(); } if (d.x > 1) d.x -= 1; const x = d.x * W, y = d.y * H; ctx.moveTo(x, y); ctx.lineTo(x + 4 * d.s, y + 14 * d.s); } ctx.stroke(); }
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${flash})`; ctx.fillRect(0, 0, W, H); }
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,8,20,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  positionPlaceBar();
}
function drawKitesAt(c) { const f = S.ents.find(e => e.t === 'farmhouse'); if (!f) return; const h = iso(f.x + 1.5, f.y + 1.5), cols = ['#d9412b', '#f2b41e', '#26337a', '#3f9a35', '#b0204a']; for (let k = 0; k < 5; k++) { const kx = h.x - 260 + k * 130 + Math.sin(tnow * 0.7 + k) * 20, ky = h.y - 260 - (k % 2) * 70 + Math.cos(tnow * 0.9 + k * 2) * 14; c.beginPath(); c.moveTo(kx, ky + 10); c.quadraticCurveTo(lerp(kx, h.x, 0.5), lerp(ky, h.y, 0.5) + 60, h.x - 30 + k * 12, h.y - 40); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 0.6; c.stroke(); c.save(); c.translate(kx, ky); c.rotate(Math.sin(tnow * 1.3 + k) * 0.15); poly(c, [0, -12, 10, 0, 0, 12, -10, 0], cols[k]); poly(c, [0, -12, 10, 0, 0, 0], shade(cols[k], 0.25)); c.beginPath(); c.moveTo(0, 12); for (let m = 1; m < 5; m++) c.lineTo(Math.sin(tnow * 4 + m) * 3, 12 + m * 5); c.strokeStyle = cols[(k + 2) % 5]; c.lineWidth = 1.2; c.stroke(); c.restore(); } }
function ghostEnt(t, x, y) { const s = { ents: [], nextId: 900000 }; const e = mkEnt(s, t, x, y, 1); e.seed = 42; return e; }

// ====================================================================
//  Animals
// ====================================================================
function updateAnimals(dt) {
  for (const e of S.ents) if (e.an) {
    const d = DEFS[e.t];
    for (const a of e.an) {
      if (a.x < e.x || a.x > e.x + d.w || a.y < e.y || a.y > e.y + d.h) { a.x = e.x + d.w / 2; a.y = e.y + d.h / 2 + 0.4; a.tx = undefined; }
      if (a.tx === undefined || Math.hypot(a.tx - a.x, a.ty - a.y) < 0.05) {
        a.moving = false; a.pause = (a.pause || 0) - dt;
        if (a.pause <= 0) { a.tx = e.x + 0.4 + Math.random() * (d.w - 0.8); a.ty = e.y + 1.2 + Math.random() * (d.h - 1.6); a.pause = rand(1.5, 5); }
        continue;
      }
      const sp = a.type === 'buffalo' ? 0.25 : a.type === 'sheep' ? 0.35 : 0.55, dx = a.tx - a.x, dy = a.ty - a.y, dd = Math.hypot(dx, dy), st = Math.min(dd, sp * dt);
      a.x += dx / dd * st; a.y += dy / dd * st; a.moving = true; a.dir = (dx - dy) >= 0 ? 1 : -1;
    }
  }
}
const animalSound = t => ({ hen: SFX.cluck, buffalo: SFX.moo, sheep: SFX.baa })[t]();
function tapAnimal(a) {
  const def = ANIMALS[a.type], p = iso(a.x, a.y);
  if (a.ready) { if (addItem(def.product, 1)) { a.ready = false; a.timer = 0; floatText(p.x, p.y - 30, '+1', def.product); gainXP(2, p.x, p.y - 30); SFX.harvest(); burst(p.x, p.y - 20, 8, ['#fff6b0', '#ffffff'], { spread: 24, up: 50, shape: 'star', life: 0.7 }); } return true; }
  if (a.fed) { floatText(p.x, p.y - 34, fmtTime(def.time - a.timer), null); return true; }
  if (!has(def.feed)) { err(`Needs 1 ${ITEMS[def.feed].name} to eat`); return true; }
  takeItem(def.feed, 1); a.fed = true; a.timer = 0; floatText(p.x, p.y - 30, '-1', def.feed, '#ffd0c0');
  animalSound(a.type); return true;
}

// ====================================================================
//  Input
// ====================================================================
let tool = 'smart', selected = null, placing = null, hoverField = null;
let pointers = new Map(), pinch = null, down = null, painting = null, longT = null;
function hitTest(sx, sy) {
  const w = toWorld(sx, sy);
  for (const k of crows) { const p = iso(k.x, k.y), y = p.y - (k.state === 'peck' ? 6 : 50); if (Math.hypot(w.x - p.x, w.y - y) < 16) return { type: 'crow', k }; }
  for (const e of S.ents) if (e.an && e.lvl > 0) for (const a of e.an) { const p = iso(a.x, a.y), r = a.type === 'buffalo' ? 18 : 11; if (Math.hypot(w.x - p.x, w.y - (p.y - r * 0.7)) < r + 3) return { type: 'animal', a, e }; }
  let best = null, bestD = -Infinity;
  for (const e of S.ents) {
    const d = defOf(e), fw = d.w || 1, fh = d.h || 1, h = heightOf(e) * 0.85;
    let hit = false;
    for (let k = 0; k <= h; k += 6) { const t = toTile(w.x, w.y + k); if (t.x >= e.x && t.x < e.x + fw && t.y >= e.y && t.y < e.y + fh) { hit = true; break; } }
    if (hit) { const dep = e.x + fw + e.y + fh - (e.t === 'road' ? 100 : 0); if (dep > bestD) { bestD = dep; best = e; } }
  }
  return best ? { type: 'ent', e: best } : null;
}
cv.addEventListener('pointerdown', e => {
  audioInit(); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); closeTray();
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: cam.z }; painting = null; down = null; clearTimeout(longT); return; }
  down = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: 0 }; painting = null; camTarget = null;
  const w = toWorld(e.clientX, e.clientY), t = toTile(w.x, w.y);
  if (placing) {
    const d = DEFS[placing.t];
    if (t.x >= placing.x - 0.4 && t.x < placing.x + d.w + 0.4 && t.y >= placing.y - 0.4 && t.y < placing.y + d.h + 0.4) down.ghost = { ox: t.x - placing.x, oy: t.y - placing.y };
    return;
  }
  if (!started) return;
  const hit = hitTest(e.clientX, e.clientY);
  if (hit && hit.type === 'ent' && !isObs(hit.e) && hit.e.t !== 'road') { const target = hit.e; longT = setTimeout(() => { if (down && down.moved < 8 && !(painting && painting.acted)) { startMove(target); down = null; } }, 520); }
  if (hit && hit.type === 'ent' && hit.e.t === 'field' && !selected) {
    const f = hit.e;
    if (tool === 'tractor') { painting = { act: 'tractor', done: new Set() }; paintAt(f); }
    else { const act = tool === 'smart' ? smartAction(f) : tool; if (act !== 'inspect' && act !== 'none') { painting = { act, done: new Set() }; paintAt(f); } }
  }
});
cv.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && S) { const w = toWorld(e.clientX, e.clientY), t = toTile(w.x, w.y), f = entAt(Math.floor(t.x), Math.floor(t.y)); hoverField = f && f.t === 'field' ? f : null; }
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) { const [a, b] = [...pointers.values()]; cam.z = clamp(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, 0.35, 2.6); return; }
  if (!down) return;
  down.moved = Math.max(down.moved, Math.hypot(e.clientX - down.x, e.clientY - down.y));
  if (down.moved > 8) clearTimeout(longT);
  const w = toWorld(e.clientX, e.clientY), t = toTile(w.x, w.y);
  if (placing && down.ghost) { const d = DEFS[placing.t]; placing.x = clamp(Math.round(t.x - down.ghost.ox), 0, MAP - d.w); placing.y = clamp(Math.round(t.y - down.ghost.oy), 0, MAP - d.h); return; }
  if (painting) { const f = entAt(Math.floor(t.x), Math.floor(t.y)); if (f && f.t === 'field') paintAt(f); return; }
  if (down.moved > 6) { cv.classList.add('dragging'); cam.x = down.cx - (e.clientX - down.x) / cam.z; cam.y = down.cy - (e.clientY - down.y) / cam.z; clampCam(); }
});
function endPointer(e) {
  clearTimeout(longT);
  pointers.delete(e.pointerId); if (pointers.size < 2) pinch = null;
  if (down && e.type === 'pointerup' && down.moved < 8 && !(painting && painting.acted)) handleTap(e.clientX, e.clientY);
  if (pointers.size === 0) { down = null; painting = null; cv.classList.remove('dragging'); }
}
cv.addEventListener('pointerup', endPointer); cv.addEventListener('pointercancel', endPointer);
cv.addEventListener('wheel', e => { e.preventDefault(); const before = toWorld(e.clientX, e.clientY); cam.z = clamp(cam.z * Math.exp(-e.deltaY * 0.0015), 0.35, 2.6); const after = toWorld(e.clientX, e.clientY); cam.x += before.x - after.x; cam.y += before.y - after.y; clampCam(); }, { passive: false });
function paintAt(f) {
  if (!painting || painting.done.has(f.id)) return;
  painting.done.add(f.id);
  if (painting.act === 'tractor') { queueTractor(f); painting.acted = true; return; }
  if (tool === 'smart' && smartAction(f) !== painting.act) return;
  if (applyAction(painting.act, f)) painting.acted = true;
}
function handleTap(sx, sy) {
  if (placing || !started) return;
  const hit = hitTest(sx, sy);
  if (!hit) { deselect(); return; }
  if (hit.type === 'crow') { const k = hit.k, p = iso(k.x, k.y); k.state = 'leave'; burst(p.x, p.y - 10, 8, ['#1c1c22', '#444'], { spread: 30, up: 60 }); gainXP(2, p.x, p.y - 20); tone(900, 0.08, 'square', 0.05, 0.6); return; }
  if (hit.type === 'animal') { tapAnimal(hit.a); return; }
  const e = hit.e;
  if (e.t === 'field' && !selected) {
    if (tool === 'tractor') return;
    if (e.c && e.g < 1) { const left = (1 - e.g) * CROPS[e.c].time / ((inSeason(e.c) ? 1.35 : 0.8) * (e.f ? 1.5 : 1)), c = iso(e.x + 0.5, e.y + 0.5); floatText(c.x, c.y - 24, e.w > 0.05 ? `${ITEMS[e.c].name} · ${fmtTime(left)}` : `${ITEMS[e.c].name} · thirsty!`, null, e.w > 0.05 ? '#fff' : '#bfe9ff'); SFX.tap(); }
    return;
  }
  if (!e.b && e.t === 'chaistall' && e.lvl > 0 && e.amt >= 1) { collectChai(e); select(e); return; }
  if (!e.b && e.done && e.done.length) { collectBuilding(e); select(e); return; }
  if (selected === e) { if (RECIPES[e.t] || e.an) openEntity(e); else if (e.t === 'market') openMarket(); else if (e.t === 'godown') openGodown(); else if (!isObs(e)) openInfo(e); return; }
  select(e); SFX.tap();
}
function collectChai(e) { const n = Math.floor(e.amt); if (n <= 0) return; e.amt -= n; S.coins += n; S.stats.earned += n; const c = iso(e.x + 1, e.y + 1); floatText(c.x, c.y - 60, `+₹${n}`, null, '#ffe08a'); burst(c.x, c.y - 50, 12, ['#ffd23a', '#fff6b0'], { shape: 'star', spread: 30, up: 60 }); SFX.coin(); updateHUD(); }
function collectBuilding(e) {
  const c = iso(e.x + 1, e.y + 1); let n = 0;
  while (e.done.length) { const out = e.done[0]; if (!addItem(out, 1)) break; e.done.shift(); n++; floatText(c.x + n * 6, c.y - 60 - n * 4, '+1', out); S.stats.made++; }
  if (n) { SFX.harvest(); gainXP(n * 4, c.x, c.y - 50); burst(c.x, c.y - 50, 14, ['#fff6b0', '#ffd23a'], { shape: 'star', spread: 40, up: 60 }); }
  updateHUD();
}
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') { back(); return; }
  if (e.key === 'Enter' && placing) { confirmPlace(); return; }
  const map = { '1': 'smart', '2': 'seed', '3': 'water', '4': 'compost', '5': 'tractor' };
  if (map[e.key] && started && $('#sheet').classList.contains('hidden') && !placing) setTool(map[e.key]);
});

// ---------- selection & placement ----------
const SVGI = {
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-5M12 8h.01"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  move: '<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>',
  open: '<svg viewBox="0 0 24 24"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>',
  axe: '<svg viewBox="0 0 24 24"><path d="M14 4l6 6-4 1-3-3z"/><path d="M14 9L4 19"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  coins: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></svg>',
};
function select(e) { selected = e; refreshSelbar(); $('#dock').classList.add('hidden'); $('#toolHint').classList.remove('show'); closeTray(); }
function deselect() { selected = null; $('#selbar').classList.add('hidden'); if (!placing && started) $('#dock').classList.remove('hidden'); }
function refreshSelbar() {
  const e = selected; if (!e) return;
  if (!S.ents.includes(e)) return deselect();
  const d = defOf(e), bar = $('#selbar'), shownLvl = e.lvl || 1;
  $('#selTitle').textContent = isObs(e) ? d.name : `${d.name}${maxLvl(e.t) > 1 ? ' · Lv ' + shownLvl : ''}`;
  $('#selSub').textContent = isObs(e) ? (e.b ? 'Workers are clearing it…' : 'Clear it to free up land') : e.b ? (e.lvl === 0 ? 'Under construction' : `Upgrading to level ${e.b.to}`) : (d.te || '');
  const btns = [];
  const B = (id, ic, label, cls = '', dis = false) => btns.push(`<button class="sb ${cls}" data-a="${id}" ${dis ? 'disabled' : ''}>${SVGI[ic]}<span>${label}</span></button>`);
  if (isObs(e)) { if (e.b) B('finish', 'clock', `Finish ₹${finishNowCost(e)}`, 'gold'); else B('clear', 'axe', `Clear ₹${d.cost}`, 'green', S.coins < d.cost); }
  else {
    B('info', 'info', 'Info');
    if (e.b) B('finish', 'clock', `Finish ₹${finishNowCost(e)}`, 'gold');
    else if (maxLvl(e.t) > 1) { const blk = upgradeBlock(e); if (blk === 'max') B('up', 'up', 'Max level', '', true); else B('up', 'up', blk ? 'Upgrade 🔒' : `Upgrade ₹${fmt(d.cost[e.lvl])}`, blk ? '' : 'green'); }
    if (e.t !== 'road') B('move', 'move', 'Move');
    if (!e.b && e.lvl > 0) {
      if (RECIPES[e.t]) B('open', 'open', 'Produce', 'gold');
      if (e.an) B('open', 'open', 'Animals', 'gold');
      if (e.t === 'market') B('market', 'coins', 'Sell', 'gold');
      if (e.t === 'godown') B('godown', 'open', 'Storage', 'gold');
      if (e.t === 'chaistall') B('chai', 'coins', `Collect ₹${Math.floor(e.amt)}`, 'gold', e.amt < 1);
    }
    if (d.cat === 'decor' || (e.t === 'field' && !e.c)) B('remove', 'trash', 'Remove', 'red');
  }
  $('#selBtns').innerHTML = btns.join('');
  bar.classList.remove('hidden');
  bar.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); selAction(b.dataset.a); }));
}
function selAction(a) {
  const e = selected; if (!e) return; SFX.tap();
  switch (a) {
    case 'info': return openInfo(e);
    case 'up': { const blk = upgradeBlock(e); return blk && blk !== 'building' ? openInfo(e) : openInfo(e); }
    case 'move': return startMove(e);
    case 'open': return openEntity(e);
    case 'market': return openMarket();
    case 'godown': return openGodown();
    case 'chai': collectChai(e); return refreshSelbar();
    case 'clear': return doClear(e);
    case 'finish': return doFinishNow(e);
    case 'remove': S.ents.splice(S.ents.indexOf(e), 1); rebuildOcc(); deselect(); toast(`${DEFS[e.t].name} removed`); return;
  }
}
function startMove(e) {
  if (isObs(e) || e.t === 'road') return;
  if (e.t === 'tractorshed' && TR.state !== 'idle') return err('Wait for the tractor to come home');
  selected = null; $('#selbar').classList.add('hidden'); painting = null;
  placing = { t: e.t, x: e.x, y: e.y, ent: e };
  $('#dock').classList.add('hidden'); $('#placebar').classList.remove('hidden'); closeTray(); SFX.open();
  if (navigator.vibrate) try { navigator.vibrate(15); } catch (_) { }
}
function startPlace(t) {
  closeSheet();
  if (ents(t).length >= countLimit(t)) return err('Upgrade the Farmhouse to build more');
  const c = toTile(cam.x, cam.y), spot = findSpot(t, c.x - DEFS[t].w / 2, c.y - DEFS[t].h / 2);
  if (!spot) return err('No free land — clear some trees and boulders');
  selected = null; $('#selbar').classList.add('hidden');
  placing = { t, x: spot.x, y: spot.y, ent: null };
  $('#dock').classList.add('hidden'); $('#placebar').classList.remove('hidden'); closeTray();
}
function confirmPlace() {
  if (!placing) return;
  const p = placing, d = DEFS[p.t];
  if (!canPlace(p.t, p.x, p.y, p.ent ? p.ent.id : 0)) return err('Can\'t place it here');
  if (p.ent) {
    const dx = p.x - p.ent.x, dy = p.y - p.ent.y; p.ent.x = p.x; p.ent.y = p.y;
    if (p.ent.an) for (const a of p.ent.an) { a.x += dx; a.y += dy; a.tx = undefined; }
    rebuildOcc(); if (p.ent.t === 'tractorshed') syncTractor(true);
    SFX.plant(); endPlace(); return;
  }
  if (ents(p.t).length >= countLimit(p.t)) { endPlace(); return err('Upgrade the Farmhouse to build more'); }
  const cost = buildCost(p.t);
  if (S.coins < cost) return err('Not enough rupees');
  if (!d.instant && workersBusy() >= workersTotal()) return err('All workers are busy — wait or finish a job');
  S.coins -= cost; if (p.t !== 'field' && p.t !== 'road') S.tut.build = true;
  const e = mkEnt(S, p.t, p.x, p.y, d.instant ? 1 : 0);
  if (!d.instant) startBuild(e, 1, d.time[0]);
  rebuildOcc(); SFX.build(); updateHUD();
  const c = iso(p.x + d.w / 2, p.y + d.h / 2); burst(c.x, c.y, 14, ['#c9b49a', '#8a6a40', '#ffffff'], { spread: 40, up: 50 });
  // keep placing fields / roads / small decor in a row, like painting
  if (d.instant && ents(p.t).length < countLimit(p.t) && S.coins >= buildCost(p.t)) {
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) if (canPlace(p.t, p.x + dx, p.y + dy)) { p.x += dx; p.y += dy; return; }
    const s = findSpot(p.t, p.x, p.y); if (s) { p.x = s.x; p.y = s.y; return; }
  }
  endPlace();
}
function endPlace() { placing = null; $('#placebar').classList.add('hidden'); if (!selected) $('#dock').classList.remove('hidden'); updateHUD(); }
function positionPlaceBar() {
  if (!placing) return; const d = DEFS[placing.t], wp = iso(placing.x + d.w / 2, placing.y + d.h / 2), p = toScreen(wp.x, wp.y);
  const bar = $('#placebar'); bar.style.left = clamp(p.x, 110, W - 110) + 'px'; bar.style.top = clamp(p.y + (d.h + d.w) * TH / 4 * cam.z + 18, 90, H - 80) + 'px';
  const ok = canPlace(placing.t, placing.x, placing.y, placing.ent ? placing.ent.id : 0); $('#placeOk').disabled = !ok;
  const lbl = placing.ent ? `Move ${d.name}` : `${d.name} · ₹${fmt(buildCost(placing.t))}`; if ($('#placeLabel').textContent !== lbl) $('#placeLabel').textContent = lbl;
}
$('#placeOk').addEventListener('click', () => confirmPlace());
$('#placeNo').addEventListener('click', () => { endPlace(); SFX.tap(); });

// ====================================================================
//  HUD & UI
// ====================================================================
function toast(msg, kind = '') { const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; $('#toasts').appendChild(t); setTimeout(() => t.remove(), 2700); while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove(); }
function bumpStore() { const p = $('#storePill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
const WICON = { clear: () => daylight() > 0.4 ? '☀️' : '🌙', rain: () => '🌧️', storm: () => '⛈️', heat: () => '🔥', mist: () => '🌫️' };
let lastCoins = -1;
function updateHUD() {
  $('#lvl').textContent = S.level; const need = xpNeed(S.level);
  $('#xpText').textContent = `${fmt(S.xp)} / ${fmt(need)} XP`; $('#xpRing').style.strokeDashoffset = 119.4 * (1 - S.xp / need);
  $('#farmName').textContent = S.name;
  const se = season(); $('#seasonName').textContent = se.name; $('#seasonTe').textContent = se.te;
  const h = Math.floor(S.time * 24), m = Math.floor((S.time * 24 - h) * 6) * 10;
  $('#clockTime').textContent = `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  $('#dayText').textContent = `Day ${dayInSeason()}/${SEASON_DAYS}`; $('#wIcon').textContent = WICON[S.weather]();
  if (lastCoins !== S.coins) { $('#coins').textContent = fmt(S.coins); if (lastCoins >= 0 && S.coins > lastCoins) { const p = $('.pill.coin'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } lastCoins = S.coins; }
  const n = invCount(), cap = capacity(); $('#storeText').textContent = `${n}/${cap}`; $('#storePill').classList.toggle('full', n >= cap);
  const free = workersTotal() - workersBusy(); $('#workerText').textContent = `${free}/${workersTotal()}`; $('#workerPill').classList.toggle('full', free <= 0);
  $('#compostCount').textContent = S.compost;
  $('#tractorTool').classList.toggle('hidden', !TR.has);
  const ready = S.orders.filter(o => !o.wait && canFill(o)).length, b = $('#ordersBadge'); b.textContent = ready; b.classList.toggle('hidden', !ready);
  const fest = festival(), fb = $('#festBanner'); if (fest) { fb.classList.remove('hidden'); fb.textContent = `✿ ${FEST[fest].name} · ${FEST[fest].te} ✿`; } else fb.classList.add('hidden');
  if (selected) { if (selected.b) { const t = $('#selBtns [data-a="finish"] span'); if (t) t.textContent = `Finish ₹${finishNowCost(selected)}`; } else if ($('#selBtns [data-a="finish"]')) refreshSelbar(); if (selected.t === 'chaistall') { const t = $('#selBtns [data-a="chai"]'); if (t) { t.querySelector('span').textContent = `Collect ₹${Math.floor(selected.amt)}`; t.disabled = selected.amt < 1; } } }
  updateCoach();
}
function updateCoach() {
  const T = S.tut, el = $('#coach');
  if (T.done || placing || selected) { el.classList.add('hidden'); return; }
  let n = 0, msg = '';
  if (!T.harvest) { n = 1; msg = 'Your maize is ripe! Swipe across the golden fields to harvest.'; }
  else if (!T.plant) { n = 2; msg = 'Pick a seed in the dock (try Paddy · వరి) and swipe over empty fields to sow.'; }
  else if (!T.tractor) { n = 3; msg = 'Choose the Tractor tool and tap a field — your tractor drives out to do the work!'; }
  else if (!T.build) { n = 4; msg = 'Open Build › Village and place a Chai Bandi — it earns rupees all day. Drag it into position and tap ✓.'; }
  else if (!T.order) { n = 5; msg = 'Deliver a villager order from the Orders board for bonus rupees & XP.'; }
  else { T.done = true; toast('Your village is growing! Upgrade the Farmhouse to unlock more.', 'good'); el.classList.add('hidden'); return; }
  if (el.dataset.n !== String(n)) { el.dataset.n = n; el.innerHTML = `<span class="n">${n}</span><span>${msg}</span>`; }
  el.classList.remove('hidden');
}
const TOOL_HINT = { smart: 'Sickle: sow · water · harvest — swipe across fields', seed: 'Swipe over empty fields to sow', water: 'Swipe over fields to water them', compost: 'Tap a growing crop: +50% growth & +1 harvest', tractor: 'Tap fields — the tractor drives out and works them' };
let hintTimer;
function setTool(t) {
  if (t === 'tractor' && !TR.has) return err('Build a Tractor Shed first');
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
  tray.innerHTML = Object.keys(CROPS).map(id => { const cr = CROPS[id], lock = cr.lvl > S.level; return `<button class="seed ${S.selSeed === id ? 'sel' : ''} ${lock ? 'locked' : ''}" data-seed="${id}" data-lock="Lv ${cr.lvl}">${iconTag(id, '')}<b>${ITEMS[id].name}</b><span class="te">${ITEMS[id].te}</span><span class="meta"><span class="coin-ic sm"></span>${cr.seed} · ${fmtTime(cr.time / (inSeason(id) ? 1.35 : 0.8))}</span><span class="inseason ${inSeason(id) ? '' : 'off'}">${inSeason(id) ? 'IN SEASON' : 'off season'}</span></button>`; }).join('');
  hydrateIcons(tray); tray.classList.remove('hidden');
  tray.querySelectorAll('.seed').forEach(b => b.addEventListener('click', () => { const id = b.dataset.seed; if (CROPS[id].lvl > S.level) return err(`Unlocks at level ${CROPS[id].lvl}`); S.selSeed = id; refreshSeedTool(); SFX.tap(); closeTray(); }));
}
function closeTray() { $('#seedTray').classList.add('hidden'); }
function refreshSeedTool() { paintInto($('#seedToolIcon'), S.selSeed); $('#seedToolName').textContent = ITEMS[S.selSeed].name.split(' ')[0]; }

// ---------- sheets ----------
let sheetRefresh = null;
function openSheet(title, sub, html, mount) { $('#sheetTitle').textContent = title; $('#sheetSub').textContent = sub || ''; const body = $('#sheetBody'); body.innerHTML = html; hydrateIcons(body); $('#sheet').classList.remove('hidden'); closeTray(); sheetRefresh = null; if (mount) mount(body); }
function closeSheet() { $('#sheet').classList.add('hidden'); sheetRefresh = null; }
$('#sheetClose').addEventListener('click', closeSheet);
$('#sheet').addEventListener('pointerdown', e => { if (e.target.id === 'sheet') closeSheet(); });
$$('.rbtn').forEach(b => b.addEventListener('click', () => { audioInit(); SFX.open(); ({ orders: openOrders, market: openMarket, shop: () => openShop(), godown: openGodown, settings: openSettings })[b.dataset.open](); }));
$('#storePill').addEventListener('click', () => openGodown());
$('#workerPill').addEventListener('click', () => openWorkers());
$('#profileBtn').addEventListener('click', () => openStats());

const THUMBS = {};
function thumb(t) {
  if (THUMBS[t]) return THUMBS[t];
  const d = DEFS[t], c = document.createElement('canvas'), K = 2; c.width = 120 * K; c.height = 110 * K;
  const g = c.getContext('2d'), e = ghostEnt(t, 0, 0); if (t === 'field') Object.assign(e, { c: 'paddy', g: 0.8, w: 1 });
  if (e.an) { const a = newAnimal(d.animal, e); a.x = d.w * 0.6; a.y = d.h * 0.7; e.an.push(a); }
  const fw = (d.w + d.h) * TW / 2, sc = Math.min(1.1, 100 / fw) * K, cen = iso(d.w / 2, d.h / 2);
  g.setTransform(sc, 0, 0, sc, 60 * K - cen.x * sc, 78 * K - cen.y * sc);
  const keep = LIGHTS.length;
  if (e.an) { drawShedBack(g, e); drawShed(g, e, 0); for (const a of e.an) drawAnimal(g, a, 0); drawShedFront(g, e); } else drawEntity(g, e, 0);
  LIGHTS.length = keep;
  return THUMBS[t] = c.toDataURL();
}
const CATS = [['farm', 'Farming'], ['production', 'Production'], ['village', 'Village'], ['decor', 'Decor'], ['supplies', 'Supplies']];
function openShop(tab = 'farm') {
  let html = `<div class="tabs">${CATS.map(([k, n]) => `<button class="tab ${k === tab ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div><div class="grid">`;
  if (tab === 'supplies') {
    for (const [n, cost] of [[5, 60], [20, 200]]) html += `<div class="item">${iconTag('t_compost')}<div class="info"><div class="nm">Vermicompost ×${n}</div><div class="te">వర్మీ కంపోస్ట్ · you have ${S.compost}</div><div class="desc">+50% growth speed and +1 harvest on a field.</div><div class="row"><button class="btn ${S.coins >= cost ? 'green' : ''}" data-compost="${n}" data-cost="${cost}" ${S.coins >= cost ? '' : 'disabled'}><span class="coin-ic sm"></span>${cost}</button></div></div></div>`;
  } else for (const [t, d] of Object.entries(DEFS)) {
    if (d.cat !== tab) continue;
    const n = ents(t).length, lim = countLimit(t), cost = buildCost(t), locked = (d.fh || 1) > fhLvl() || lim === 0;
    const full = n >= lim && !locked;
    let btn;
    if (locked) btn = `<span class="chip">🔒 Farmhouse Lv ${Math.max(d.fh || 1, (d.count || []).findIndex(v => v > 0) + 1)}</span>`;
    else if (full) btn = `<span class="chip gold">${n}/${lim} built · upgrade Farmhouse for more</span>`;
    else btn = `<button class="btn ${S.coins >= cost ? 'green' : ''}" data-build="${t}" ${S.coins >= cost ? '' : 'disabled'}><span class="coin-ic sm"></span>${fmt(cost)}${d.instant ? '' : ' · ⏱ ' + fmtTime(d.time[0])}</button>`;
    html += `<div class="item shopitem ${locked ? 'locked' : ''}"><img class="thumb" src="${thumb(t)}" alt=""><div class="info"><div class="nm">${d.name}</div><div class="te">${d.te}${lim < 100 && !locked ? ` · ${n}/${lim}` : ''}</div><div class="desc">${d.desc}</div><div class="row">${btn}</div></div></div>`;
  }
  html += '</div>';
  openSheet('Build', `Farmhouse Lv ${fhLvl()} · ${workersTotal() - workersBusy()} of ${workersTotal()} workers free`, html, body => {
    body.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { SFX.tap(); openShop(b.dataset.tab); }));
    body.querySelectorAll('[data-build]').forEach(b => b.addEventListener('click', () => startPlace(b.dataset.build)));
    body.querySelectorAll('[data-compost]').forEach(b => b.addEventListener('click', () => { const cost = +b.dataset.cost; if (S.coins < cost) return; S.coins -= cost; S.compost += +b.dataset.compost; SFX.coin(); updateHUD(); openShop('supplies'); }));
  });
}
function statLines(t, lvl) {
  const d = DEFS[t], L = [];
  if (t === 'farmhouse') { const un = Object.entries(DEFS).filter(([k, v]) => v.fh === lvl && v.cat !== 'decor').map(([k, v]) => v.name); L.push(`All buildings up to level ${lvl}`, `${countLimit2('field', lvl)} fields · ${countLimit2('workerhut', lvl)} worker huts`); if (un.length && lvl > 1) L.push('Unlocks: ' + un.join(', ')); }
  if (d.animal) L.push(`Holds ${statAt(t, 'cap', lvl)} animals`);
  if (t === 'godown') L.push(`Stores ${statAt(t, 'cap', lvl)} goods`);
  if (t === 'tractorshed') { const r = statAt(t, 'radius', lvl); L.push(`Works ${2 * r + 1}×${2 * r + 1} fields per trip`, `Speed ${statAt(t, 'speed', lvl)} tiles/s`); }
  if (RECIPES[t]) L.push(`Queue ${[2, 3, 4][lvl - 1]} · speed ×${[1, 1.25, 1.5][lvl - 1]}`);
  if (t === 'chaistall') L.push(`₹${Math.round(statAt(t, 'rate', lvl) * 60)}/min · holds ₹${fmt(statAt(t, 'hold', lvl))}`);
  if (t === 'borewell') L.push(`Waters fields within ${statAt(t, 'radius', lvl)} tiles`);
  if (t === 'scarecrow') L.push(`Guards crops within ${statAt(t, 'radius', lvl)} tiles`);
  return L;
}
const countLimit2 = (t, fl) => DEFS[t].count[Math.min(fl, DEFS[t].count.length) - 1];
function openInfo(e) {
  const d = DEFS[e.t], lvl = Math.max(1, e.lvl), mx = maxLvl(e.t), blk = upgradeBlock(e);
  const cur = statLines(e.t, lvl), nxt = lvl < mx ? statLines(e.t, lvl + 1) : [];
  let html = `<div class="infohead"><img class="thumb big" src="${thumb(e.t)}" alt=""><div><div class="te">${d.te}</div><p class="desc">${d.desc}</p>${mx > 1 ? `<div class="lvbar">${Array.from({ length: mx }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div></div>`;
  if (cur.length) html += `<div class="section">Level ${lvl}</div><div class="stats">${cur.map(s => `<div class="stat"><span>${s}</span></div>`).join('')}</div>`;
  if (nxt.length && !e.b) html += `<div class="section">Next: level ${lvl + 1}</div><div class="stats">${nxt.map(s => `<div class="stat up"><span>${s}</span></div>`).join('')}</div>`;
  if (e.b) html += `<div class="uprow"><button class="btn gold big2" id="doFin">Finish now · ₹${finishNowCost(e)}</button></div>`;
  else if (lvl < mx) {
    const cost = d.cost[e.lvl], time = d.time[e.lvl];
    html += `<div class="uprow">${blk ? `<span class="chip">🔒 ${blk}</span>` : `<button class="btn green big2" id="doUp" ${S.coins >= cost ? '' : 'disabled'}><span class="coin-ic sm"></span>${fmt(cost)} · ⏱ ${fmtTime(time)} · Upgrade</button>`}</div>`;
  }
  openSheet(d.name, mx > 1 ? `Level ${lvl} of ${mx}` : '', html, body => {
    const b = body.querySelector('#doUp'); if (b) b.addEventListener('click', () => { doUpgrade(e); closeSheet(); });
    const f = body.querySelector('#doFin'); if (f) f.addEventListener('click', () => { doFinishNow(e); closeSheet(); });
  });
}
function openWorkers() {
  const jobs = S.ents.filter(e => e.b);
  const html = `<p class="desc" style="margin-top:0">Workers build, upgrade and clear land. You have <b>${workersTotal()}</b> — build more Worker Huts as your Farmhouse grows.</p>
    ${jobs.length ? `<div class="grid">${jobs.map(e => `<div class="item"><canvas class="ic" data-icon="i_worker"></canvas><div class="info"><div class="nm">${defOf(e).name}</div><div class="te">${isObs(e) ? 'Clearing' : e.lvl === 0 ? 'Building' : 'Upgrading to Lv ' + e.b.to} · ${fmtTime(e.b.d - e.b.t)} left</div><div class="bar" style="margin-top:6px"><i style="width:${e.b.t / e.b.d * 100}%"></i></div><div class="row"><button class="btn gold" data-fin="${e.id}">Finish ₹${finishNowCost(e)}</button><button class="btn" data-go="${e.id}">Show</button></div></div></div>`).join('')}</div>` : '<div class="empty">All workers are free. Tap a building to upgrade it, or tap a tree or boulder to clear land.</div>'}`;
  openSheet('Workers', `${workersTotal() - workersBusy()} of ${workersTotal()} free`, html, body => {
    body.querySelectorAll('[data-fin]').forEach(b => b.addEventListener('click', () => { const e = BYID.get(+b.dataset.fin); if (e) doFinishNow(e); openWorkers(); }));
    body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const e = BYID.get(+b.dataset.go); if (e) { closeSheet(); const d = defOf(e); focusOn(e.x + (d.w || 1) / 2, e.y + (d.h || 1) / 2); select(e); } }));
  });
  sheetRefresh = { f: () => openWorkers(), every: 1 };
}
function openEntity(e) {
  if (RECIPES[e.t]) return openBuilding(e);
  if (e.an) return openShedPanel(e);
}
function openShedPanel(e) {
  const d = DEFS[e.t], A = ANIMALS[d.animal];
  const render = () => {
    const cap = statAt(e.t, 'cap', e.lvl), canBuy = S.coins >= A.cost && e.an.length < cap;
    return `<div class="item">${iconTag(A.product)}<div class="info"><div class="nm">${A.name}</div><div class="te">${A.te} · ${e.an.length}/${cap} · eats ${ITEMS[A.feed].name}, gives ${ITEMS[A.product].name}</div>
      <div class="row"><button class="btn ${canBuy ? 'green' : ''}" id="buyA" ${canBuy ? '' : 'disabled'}><span class="coin-ic sm"></span>${A.cost} · Buy</button>
      <button class="btn gold" id="feedAll">Feed all</button><button class="btn primary" id="collectAll">Collect all</button></div></div></div>
      <div class="section">Your animals</div><div class="queue">${e.an.map(a => `<div class="slot ${a.ready ? 'done' : ''}">${iconTag(a.ready || a.fed ? A.product : A.feed, '')}<small>${a.ready ? 'Ready' : a.fed ? fmtTime(A.time - a.timer) : 'Hungry'}</small>${a.fed ? `<i class="prog" style="width:${a.timer / A.time * 100}%"></i>` : ''}</div>`).join('') || '<div class="empty">No animals yet.</div>'}</div>`;
  };
  const mount = body => {
    body.querySelector('#buyA').addEventListener('click', () => { const cap = statAt(e.t, 'cap', e.lvl); if (S.coins < A.cost || e.an.length >= cap) return; S.coins -= A.cost; e.an.push(newAnimal(d.animal, e)); animalSound(d.animal); updateHUD(); refresh(); });
    body.querySelector('#feedAll').addEventListener('click', () => { let n = 0; for (const a of e.an) if (!a.fed && !a.ready) { if (!has(A.feed)) { err(`Out of ${ITEMS[A.feed].name}`); break; } takeItem(A.feed, 1); a.fed = true; a.timer = 0; n++; } if (n) animalSound(d.animal); refresh(); });
    body.querySelector('#collectAll').addEventListener('click', () => { for (const a of e.an) if (a.ready) tapAnimal(a); refresh(); });
  };
  const refresh = () => { const body = $('#sheetBody'); body.innerHTML = render(); hydrateIcons(body); mount(body); };
  openSheet(d.name, `${d.te} · Level ${e.lvl}`, render(), mount);
  sheetRefresh = { f: refresh, every: 1 };
}
function openBuilding(e) {
  const d = DEFS[e.t], recs = RECIPES[e.t];
  const render = () => {
    const slots = prodSlots(e), sp = prodSpeed(e);
    let h = `<div class="section" style="margin-top:0">Production queue (${e.q.length}/${slots})</div><div class="queue">`;
    for (let k = 0; k < slots; k++) { const j = e.q[k]; if (j) { const r = recs[j.r], tt = r.time / sp; h += `<div class="slot">${iconTag(r.out, '')}${k === 0 ? `<i class="prog" style="width:${j.t / tt * 100}%"></i><small>${fmtTime(tt - j.t)}</small>` : '<small>queued</small>'}</div>`; } else h += '<div class="slot"></div>'; }
    h += `</div>${e.done.length ? `<button class="btn green" id="collect" style="margin-bottom:12px">Collect ${e.done.length}</button>` : ''}<div class="section">Recipes</div><div class="grid">`;
    recs.forEach((r, k) => { const ok = Object.entries(r.inp).every(([i, n]) => has(i, n)); h += `<div class="item">${iconTag(r.out)}<div class="info"><div class="nm">${ITEMS[r.out].name}</div><div class="te">${ITEMS[r.out].te} · ${fmtTime(r.time / sp)} · sells ~₹${fmt(priceOf(r.out))}</div><div class="need" style="display:flex;gap:6px;margin-top:4px;flex-wrap:wrap">${Object.entries(r.inp).map(([i, n]) => `<span class="n ${has(i, n) ? 'ok' : 'no'}">${iconTag(i, '')}${S.inv[i] || 0}/${n}</span>`).join('')}</div><div class="row"><button class="btn ${ok && e.q.length < slots ? 'green' : ''}" data-make="${k}" ${ok && e.q.length < slots ? '' : 'disabled'}>Make</button></div></div></div>`; });
    return h + '</div>';
  };
  const mount = body => {
    body.querySelectorAll('[data-make]').forEach(b => b.addEventListener('click', () => { const r = recs[+b.dataset.make]; if (e.q.length >= prodSlots(e)) return; for (const [i, n] of Object.entries(r.inp)) if (!has(i, n)) return err('Missing ingredients'); for (const [i, n] of Object.entries(r.inp)) takeItem(i, n); e.q.push({ r: +b.dataset.make, t: 0 }); SFX.plant(); refresh(); updateHUD(); }));
    const c = body.querySelector('#collect'); if (c) c.addEventListener('click', () => { collectBuilding(e); refresh(); });
  };
  const refresh = () => { const body = $('#sheetBody'); body.innerHTML = render(); hydrateIcons(body); mount(body); };
  openSheet(d.name, `${d.te} · Level ${e.lvl}`, render(), mount);
  sheetRefresh = { f: refresh, every: 1 };
}
function canFill(o) { for (const id in o.items) if (!has(id, o.items[id])) return false; return Object.keys(o.items).length > 0; }
function openOrders() {
  const render = () => `<div class="grid">${S.orders.map((o, k) => o.wait > 0 ? `<div class="order wait">New villager arriving…<br>${fmtTime(o.wait)}</div>` : `<div class="order"><div class="who"><span class="avatar" style="background:${o.col}">${o.who[0]}</span><div><b>${o.who}</b><div style="font-size:12px;color:var(--ink2)">wants</div></div></div><div class="need">${Object.entries(o.items).map(([id, n]) => `<span class="n ${has(id, n) ? 'ok' : 'no'}">${iconTag(id, '')}${S.inv[id] || 0}/${n}</span>`).join('')}</div><div class="rw"><span class="price"><span class="coin-ic sm"></span>${fmt(o.coins)} <span class="chip up">+${o.xp} XP</span></span><span style="display:flex;gap:6px"><button class="btn" data-skip="${k}">✕</button><button class="btn green" data-fill="${k}" ${canFill(o) ? '' : 'disabled'}>Deliver</button></span></div></div>`).join('')}</div>`;
  const mount = body => {
    body.querySelectorAll('[data-fill]').forEach(b => b.addEventListener('click', () => {
      const o = S.orders[+b.dataset.fill]; if (!canFill(o)) return;
      for (const id in o.items) takeItem(id, o.items[id]);
      S.coins += o.coins; S.stats.orders++; S.stats.earned += o.coins; S.tut.order = true; toast(`${o.who}: "Dhanyavadalu!" +₹${fmt(o.coins)}`, 'good'); SFX.coin();
      const m = S.ents.find(e => e.t === 'market') || S.ents.find(e => e.t === 'farmhouse'); const c = iso(m.x + 1, m.y + 2); gainXP(o.xp, c.x, c.y);
      carts.push({ x0: m.x + 1, y0: m.y + 2.6, x1: m.x + 1, y1: MAP + 1.5, t: 0 });
      o.wait = 25; o.items = {}; updateHUD(); refresh();
    }));
    body.querySelectorAll('[data-skip]').forEach(b => b.addEventListener('click', () => { S.orders[+b.dataset.skip].wait = 12; S.orders[+b.dataset.skip].items = {}; SFX.tap(); refresh(); }));
  };
  const refresh = () => { const body = $('#sheetBody'); body.innerHTML = render(); hydrateIcons(body); mount(body); };
  openSheet('Village Orders', 'Deliver by bullock cart for bonus rupees & XP', render(), mount);
  sheetRefresh = { f: refresh, every: 1 };
}
function sparkSVG(hist) { const w = 70, h = 26, mn = 0.6, mx = 1.55, pts = hist.map((v, i) => `${(i / (hist.length - 1)) * w},${h - (v - mn) / (mx - mn) * h}`).join(' '); const upp = hist[hist.length - 1] >= hist[hist.length - 2]; return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="${upp ? '#3f9a35' : '#d9412b'}" stroke-width="2" stroke-linejoin="round"/></svg>`; }
function openMarket() {
  if (!S.ents.some(e => e.t === 'market' && e.lvl > 0)) return err('Build the Rythu Bazaar first');
  const render = () => {
    const unl = unlockedItems();
    const rows = Object.keys(ITEMS).map(id => { const n = S.inv[id] || 0, pr = priceOf(id), m = S.mk[id], d = m.hist.length > 1 ? (m.mul / m.hist[m.hist.length - 2] - 1) : 0; if (!n && !unl.includes(id)) return ''; return `<div class="item ${n ? '' : 'locked'}">${iconTag(id)}${n ? `<span class="qty">×${n}</span>` : ''}<div class="info"><div class="nm">${ITEMS[id].name}</div><div class="te">${ITEMS[id].te}</div><div class="row"><span class="price"><span class="coin-ic sm"></span>${fmt(pr)}</span><span class="chip ${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(Math.round(d * 100))}%</span>${festival() === 'bathukamma' && id === 'marigold' ? '<span class="chip gold">2× Bathukamma</span>' : ''}</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">${sparkSVG(m.hist)}<span style="display:flex;gap:4px"><button class="btn" data-sell="${id}" data-n="1" ${n ? '' : 'disabled'}>1</button><button class="btn primary" data-sell="${id}" data-n="all" ${n ? '' : 'disabled'}>All</button></span></div></div>`; }).join('');
    return `<div class="section" style="margin-top:0">Today's mandi prices · selling lowers the price a little</div><div class="grid">${rows}</div>${invCount() ? '' : '<div class="empty">Your godown is empty — harvest some crops to sell!</div>'}`;
  };
  const mount = body => body.querySelectorAll('[data-sell]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.sell, n = b.dataset.n === 'all' ? (S.inv[id] || 0) : 1; if (!n) return; let tot = 0; for (let k = 0; k < n; k++) { tot += priceOf(id); S.mk[id].mul = Math.max(0.55, S.mk[id].mul - 0.012); } takeItem(id, n); S.coins += tot; S.stats.earned += tot; SFX.coin(); toast(`Sold ${n} ${ITEMS[id].name} for ₹${fmt(tot)}`, 'good'); updateHUD(); const body2 = $('#sheetBody'); body2.innerHTML = render(); hydrateIcons(body2); mount(body2); }));
  openSheet('Rythu Bazaar', 'రైతు బజార్ · prices change every morning', render(), mount);
}
function openGodown() {
  const ids = Object.keys(S.inv), g = S.ents.find(e => e.t === 'godown');
  const html = `<div class="bar" style="margin-bottom:6px"><i style="width:${invCount() / capacity() * 100}%"></i></div><div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:12px;gap:8px;flex-wrap:wrap"><span>${invCount()} / ${capacity()} stored</span>${g ? '<button class="btn primary" id="upG">Upgrade Godown</button>' : ''}</div>
    ${ids.length ? `<div class="grid">${ids.map(id => `<div class="item">${iconTag(id)}<span class="qty">×${S.inv[id]}</span><div class="info"><div class="nm">${ITEMS[id].name}</div><div class="te">${ITEMS[id].te}</div><div class="row"><span class="chip">${ITEMS[id].kind}</span><span class="price"><span class="coin-ic sm"></span>${fmt(priceOf(id))} ea</span></div></div></div>`).join('')}</div>` : '<div class="empty">Nothing stored yet.</div>'}
    <div class="section">Supplies</div><div class="item">${iconTag('t_compost')}<div class="info"><div class="nm">Vermicompost</div><div class="desc">You have ${S.compost}.</div></div></div>`;
  openSheet('Godown', 'గోదాం · your storehouse', html, body => { const b = body.querySelector('#upG'); if (b) b.addEventListener('click', () => { closeSheet(); openInfo(g); }); });
}
function openStats() {
  const html = `<div class="stats"><div class="stat"><b>${S.level}</b><span>Player level</span></div><div class="stat"><b>${fhLvl()}</b><span>Farmhouse level</span></div><div class="stat"><b>₹${fmt(S.coins)}</b><span>Rupees</span></div><div class="stat"><b>${S.ents.filter(e => !isObs(e) && e.t !== 'road').length}</b><span>Buildings & fields</span></div><div class="stat"><b>${S.stats.harvests}</b><span>Harvests</span></div><div class="stat"><b>${S.stats.orders}</b><span>Orders delivered</span></div><div class="stat"><b>${S.stats.cleared || 0}</b><span>Land cleared</span></div><div class="stat"><b>₹${fmt(S.stats.earned)}</b><span>Total earned</span></div></div>
    <div class="section">Season guide</div>${SEASONS.map(s => `<div class="item"><div class="info"><div class="nm">${s.name} · <span class="te">${s.te}</span></div><div class="desc">${s.sub}. Best crops: ${Object.keys(CROPS).filter(c => CROPS[c].seasons.includes(s.id)).map(c => ITEMS[c].name).join(', ')}.</div></div></div>`).join('')}
    <div class="section">Festivals</div>${Object.values(FEST).map(f => `<div class="item"><div class="info"><div class="nm">${f.name} · <span class="te">${f.te}</span></div><div class="desc">${f.desc}</div></div></div>`).join('')}`;
  openSheet(S.name, `Year ${Math.floor((S.day - 1) / (SEASON_DAYS * 3)) + 1} · ${season().name}, day ${dayInSeason()}`, html);
}
function openSettings() {
  const html = `<div class="setrow"><span><b>Village name</b></span><input class="name" id="nm" maxlength="22" value="${S.name.replace(/"/g, '&quot;')}"></div>
    <div class="setrow"><span><b>Sound effects</b><br><small>Harvest, animals, birds & rain</small></span><button class="toggle ${S.settings.sfx ? 'on' : ''}" id="tSfx"></button></div>
    <div class="setrow"><span><b>Music</b><br><small>Tanpura drone & flute in Mohanam raga</small></span><button class="toggle ${S.settings.music ? 'on' : ''}" id="tMus"></button></div>
    <div class="section">How to play</div><div class="help">
    <p><b>Build your village.</b> Open Build to place fields, sheds, mills and decorations anywhere. Drag the ghost into position and tap ✓. Long-press any building to move it.</p>
    <p><b>Workers & upgrades.</b> Tap a building, then Upgrade. Each job needs a free worker; more Worker Huts mean more jobs at once. The Farmhouse level caps everything else.</p>
    <p><b>Clear the land.</b> Tap wild palms, neem trees, bushes and boulders to clear them for space, rupees and XP.</p>
    <p><b>Farm.</b> The sickle sows, waters and harvests as you swipe across fields. The tractor tool sends your tractor out to work whole patches.</p>
    <p><b>Borewells</b> water fields in range; a <b>Dishti Bomma</b> scares crows off crops in its range. Tap crows to shoo them.</p>
    <p><b>Seasons & festivals.</b> In-season crops grow 35% faster. Celebrate Bathukamma, Sankranti and Ugadi for bonuses.</p></div>
    <div class="section">Danger zone</div><button class="btn red" id="reset">Start a new village</button>`;
  openSheet('Menu', 'Settings & help', html, body => {
    body.querySelector('#nm').addEventListener('input', e => { S.name = e.target.value.trim() || 'Polam Village'; updateHUD(); });
    body.querySelector('#tSfx').addEventListener('click', e => { S.settings.sfx = !S.settings.sfx; e.target.classList.toggle('on', S.settings.sfx); save(); });
    body.querySelector('#tMus').addEventListener('click', e => { audioInit(); S.settings.music = !S.settings.music; e.target.classList.toggle('on', S.settings.music); save(); });
    body.querySelector('#reset').addEventListener('click', () => { if (confirm('Erase this village and start over?')) { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(OLD_KEY); S = newState(); afterLoad(); closeSheet(); toast('A fresh start. Subhakankshalu!', 'good'); } });
  });
}
let shownLevel = 0;
function showLevelUp() {
  if (S.level <= shownLevel) return; shownLevel = S.level;
  const L = S.level, un = [];
  for (const id in CROPS) if (CROPS[id].lvl === L) un.push(`${iconTag(id, '')}<div>${ITEMS[id].name}</div>`);
  const fi = DEFS.farmhouse.xpReq.indexOf(L); if (fi > 0) un.push(`<img src="${thumb('farmhouse')}" alt=""><div>Farmhouse Lv ${fi + 1}</div>`);
  const bonus = 50 * L; S.coins += bonus; S.compost += 2; SFX.level();
  burst(cam.x, cam.y - 60, 70, ['#f2b41e', '#d9412b', '#3f9a35', '#26337a', '#ffffff', '#e05a8a'], { spread: 200, up: 200, grav: 160, life: 1.8, shape: 'star' });
  openSheet('Level up!', 'Shabash, raithu!', `<div class="levelup"><div class="lvnum">${L}</div><p style="font-weight:700">Reward: ₹${fmt(bonus)} + 2 compost</p>${un.length ? `<div class="section">Now available</div><div class="unlocks">${un.map(h => `<div class="u">${h}</div>`).join('')}</div>` : ''}<button class="btn primary big" id="lvok">Continue</button></div>`, body => body.querySelector('#lvok').addEventListener('click', closeSheet));
  updateHUD();
}
function showFarmhouseUnlocks(l) {
  const un = Object.entries(DEFS).filter(([k, v]) => v.fh === l);
  openSheet(`Farmhouse level ${l}!`, 'Your village grows', `<div class="levelup"><img class="thumb big" src="${thumb('farmhouse')}" alt="" style="margin:0 auto"><p style="font-weight:700">All buildings can now reach level ${l}. More fields, huts and sheds allowed.</p>${un.length ? `<div class="section">New buildings</div><div class="unlocks">${un.map(([k, v]) => `<div class="u"><img src="${thumb(k)}" alt=""><div>${v.name}</div></div>`).join('')}</div>` : ''}<button class="btn primary big" id="fhok">Build now</button></div>`, body => body.querySelector('#fhok').addEventListener('click', () => openShop(un.length ? un[0][1].cat : 'farm')));
}
let camTarget = null;
function focusOn(x, y) { const p = iso(x, y); camTarget = { x: p.x, y: p.y }; }
function railIcons() {
  const m = { 'ri-orders': 'r_orders', 'ri-market': 'r_market', 'ri-shop': 'r_shop', 'ri-godown': 'r_godown', 'ri-gear': 'r_gear' };
  for (const [cls, id] of Object.entries(m)) $$('.' + cls).forEach(e => e.style.backgroundImage = `url(${iconURL(id)})`);
  $$('.dock canvas[data-icon]').forEach(c => paintInto(c, c.dataset.icon));
  paintInto($('#workerIcon'), 'i_worker');
}

// ====================================================================
//  Loop
// ====================================================================
let last = performance.now(), hudT = 0, saveT = 0, birdT = 5, started = false;
const titleCam = { x: 0 };
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; tnow += dt;
  if (started) { tick(dt); updateTractor(dt); updateCrows(dt); }
  else { S.time += dt / 300; if (S.time > 0.7 || S.time < 0.25) S.time = 0.3; cam.x = Math.sin(tnow * 0.08) * 60 + titleCam.x; }
  updateAnimals(dt);
  if (camTarget) { cam.x = lerp(cam.x, camTarget.x, Math.min(1, dt * 4)); cam.y = lerp(cam.y, camTarget.y, Math.min(1, dt * 4)); if (Math.hypot(cam.x - camTarget.x, cam.y - camTarget.y) < 1) camTarget = null; }
  for (const cl of clouds) { cl.x += cl.v * dt; if (cl.x > 1200) { cl.x = -1200; cl.y = rand(-80, 980); } }
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life += dt; if (p.life >= p.max) { parts.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.shape === 'firefly') { p.vx += rand(-20, 20) * dt; p.vy = Math.sin(tnow * 2 + p.r) * 6; } }
  for (let i = floats.length - 1; i >= 0; i--) { floats[i].life += dt; if (floats[i].life > 1.4) floats.splice(i, 1); }
  for (let i = carts.length - 1; i >= 0; i--) { carts[i].t += dt / 10; if (carts[i].t >= 1) carts.splice(i, 1); }
  birdT -= dt; if (birdT < 0 && daylight() > 0.5) { birdT = rand(12, 30); const y0 = rand(-80, 400); for (let k = 0; k < irand(3, 6); k++) birds.push({ x: -900 - k * 18, y: y0 + (k % 2) * 10 + k * 4, v: rand(50, 70), o: k }); }
  for (let i = birds.length - 1; i >= 0; i--) { const b = birds[i]; b.x += b.v * dt; b.y -= b.v * dt * 0.15; if (b.x > 1000) birds.splice(i, 1); }
  if (daylight() < 0.3 && Math.random() < dt * 3 && parts.length < 300) { const f = pick(S.ents); const p = iso(f.x + Math.random(), f.y + Math.random()); parts.push({ x: p.x, y: p.y - 10, vx: rand(-8, 8), vy: 0, g: 0, life: 0, max: rand(3, 6), c: '#fff', r: rand(0, 10), shape: 'firefly' }); }
  if (S.weather === 'storm' && Math.random() < dt * 0.08) { flash = 0.7; setTimeout(() => SFX.thunder(), 300); }
  flash = Math.max(0, flash - dt * 2.5);
  if (seasonIdx() !== groundSeason) buildGround();
  render(dt);
  if (started) {
    musicTick(dt);
    hudT -= dt; if (hudT <= 0) { hudT = 0.25; updateHUD(); }
    if (sheetRefresh) { sheetRefresh.t = (sheetRefresh.t || 0) + dt; if (sheetRefresh.t > sheetRefresh.every) { const sr = sheetRefresh; const st = $('#sheetBody').scrollTop; sr.f(); if (sheetRefresh) sheetRefresh.t = 0; $('#sheetBody').scrollTop = st; } }
    saveT += dt; if (saveT > 8) { saveT = 0; save(); }
  }
  requestAnimationFrame(frame);
}
function afterLoad() {
  shownLevel = S.level; lastCoins = -1; S.nextId = Math.max(S.nextId, ...S.ents.map(e => e.id + 1));
  rebuildOcc(); syncTractor(true); TR.jobs = []; crows.length = 0; buildGround(); refreshSeedTool(); fitCamera(); deselect(); updateHUD();
  while (S.orders.length < orderSlots()) S.orders.push(genOrder());
}
let migrated = false;
function start() {
  audioInit(); started = true; if (S._t0 !== undefined) { S.time = S._t0; delete S._t0; }
  $('#title').classList.add('out'); setTimeout(() => $('#title').classList.add('hidden'), 700);
  $('#hud').classList.remove('hidden');
  const away = Math.min(3600, (Date.now() - (S.last || Date.now())) / 1000);
  if (away > 20) { rebuildOcc(); for (let t = 0; t < away; t += 2) tick(2, true); toast(`Welcome back! ${fmtTime(away)} passed — your village kept working.`, 'good'); }
  afterLoad(); save();
  if (migrated) setTimeout(() => openSheet('Your farm became a village!', 'Polam 2.0', `<div class="help"><p>Polam is now a <b>village builder</b>. Your rupees, level and goods came with you, plus a <b>₹500</b> welcome gift.</p><p>Open <b>Build</b> to place fields and buildings anywhere, tap buildings to <b>upgrade</b> them with your workers, and send the <b>tractor</b> out to work your fields.</p></div><button class="btn primary big" id="okm">Let's build</button>`, b => b.querySelector('#okm').addEventListener('click', closeSheet)), 600);
}

// ---- boot ----
if (location.protocol === 'file:') { const a = $('#apkLink'); if (a) a.remove(); }
resize(); initClouds(); railIcons();
const loaded = load();
S = loaded ? loaded.s : newState(); migrated = !!(loaded && loaded.migrated);
S._t0 = loaded && !migrated ? S.time : 0.27; S.time = 0.32;
rebuildOcc(); syncTractor(true); buildGround(); fitCamera(); titleCam.x = cam.x;
if (loaded && !migrated) $('#playBtn').textContent = 'Continue'; else $('#newBtn').classList.add('hidden');
$('#playBtn').addEventListener('click', start);
$('#newBtn').addEventListener('click', () => { if (confirm('Start a brand new village? Your current progress will be erased.')) { localStorage.removeItem(SAVE_KEY); S = newState(); start(); } });
window.addEventListener('resize', resize);
function pauseGame() { save(); if (AU.ctx && AU.ctx.state === 'running') AU.ctx.suspend(); }
function resumeGame() { if (AU.ctx && started) AU.ctx.resume(); last = performance.now(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); else resumeGame(); });
window.addEventListener('pagehide', save);
function back() {
  if (!$('#sheet').classList.contains('hidden')) { closeSheet(); return true; }
  if (placing) { endPlace(); return true; }
  if (selected) { deselect(); return true; }
  if (!$('#seedTray').classList.contains('hidden')) { closeTray(); return true; }
  return false;
}
requestAnimationFrame(frame);
window.Polam = { get S() { return S; }, cam, iso, tick, save, pause: pauseGame, resume: resumeGame, back, TR, startPlace, confirmPlace, select, toScreen, get placing() { return placing; }, get selected() { return selected; } };
