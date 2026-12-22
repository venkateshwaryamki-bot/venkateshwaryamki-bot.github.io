// GRAMEEN simulation – JavaScript port of the Unity project's Grameen.Simulation library.
// Plain data in `S` (saved as JSON); systems are functions over it.

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const clamp01 = v => clamp(v, 0, 1);
export const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const moveTowards = (v, t, d) => (Math.abs(t - v) <= d ? t : v + Math.sign(t - v) * d);

/* ------------------------------------------------------------------ RNG (xorshift32) */
export function rngSeed(seed) {
  let s = (seed ^ 0x9e3779b9) >>> 0 || 1;
  const o = { s };
  for (let i = 0; i < 4; i++) next(o);
  return o.s;
}
function next(o) { let x = o.s; x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; o.s = x || 1; return o.s; }
export const R = {
  v() { return (next(S.rng) >>> 8) / 16777216; },
  range(a, b) { return a + (b - a) * R.v(); },
  int(a, b) { return a + Math.floor(R.v() * (b - a)); },
  chance(p) { return R.v() < p; },
  gauss(m, sd) { return m + (R.v() + R.v() + R.v() + R.v() - 2) * sd * 1.732; },
  exp(mean) { return -Math.log(1 - R.v() * 0.9999) * mean; },
};

/* ------------------------------------------------------------------ calendar */
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MLEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const leap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export function dateOf(day) { // day 0 = 1 Jan 2025
  let y = 2025, d = day;
  for (;;) { const n = leap(y) ? 366 : 365; if (d < n) break; d -= n; y++; }
  const doy = d;
  let m = 0;
  for (;;) { const n = MLEN[m] + (m === 1 && leap(y) ? 1 : 0); if (d < n) break; d -= n; m++; }
  return { y, m, d: d + 1, doy, dow: (day + 2) % 7 };
}
export function dayFromDate(y, m, d) { let n = 0; for (let yy = 2025; yy < y; yy++) n += leap(yy) ? 366 : 365; for (let mm = 0; mm < m; mm++) n += MLEN[mm] + (mm === 1 && leap(y) ? 1 : 0); return n + d - 1; }
export function seasonOf(m) { return m === 11 || m <= 1 ? 'Winter' : m <= 4 ? 'Summer' : m <= 8 ? 'Monsoon' : 'Post-monsoon'; }
export function sunTimes(doy) { const len = 12.05 + 0.85 * Math.cos(((doy - 172) / 365) * Math.PI * 2); return { rise: 12.3 - len / 2, set: 12.3 + len / 2 }; }
export const day = () => Math.floor(S.min / 1440);
export const hourF = () => (S.min % 1440) / 60;
export const month = () => dateOf(day()).m;
export function fmtDate(dd) { const t = dateOf(dd); return `${DOW[t.dow]} ${t.d} ${MONTHS[t.m]} ${t.y}`; }
export function fmtTime(min) { const m = Math.floor(min % 1440), h = Math.floor(m / 60), mm = m % 60; const h12 = h % 12 === 0 ? 12 : h % 12; return `${h12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }

/* ------------------------------------------------------------------ config */
export const TMAX = [30.5, 33.5, 37, 40, 42, 36.5, 31.5, 30.5, 31, 31, 29.5, 28.5];
const TMIN = [15.5, 18, 22, 25.5, 28, 26, 24, 23.5, 23, 21, 17.5, 14.5];
const RAINMM = [5, 5, 10, 16, 32, 95, 145, 155, 140, 95, 25, 5];
const RAINDAYS = [0.6, 0.6, 1.2, 1.8, 3.2, 8, 12, 12.5, 10, 6, 2, 0.6];
const HUM = [55, 45, 38, 35, 40, 63, 76, 79, 76, 68, 62, 58];
const ET0 = [4.0, 5.0, 6.3, 7.4, 8.4, 6.5, 4.6, 4.3, 4.4, 4.2, 3.8, 3.6];

export const MOS = { kc: 0.65, canopy: 16, years: 8, rootL: 260, n: 0.2, k: 0.14, p: 0.07, mi: 0.06, drought: 0.45, wlog: 0.8 };
export const PALM = { kc: 0.95, canopy: 50, years: 8, rootL: 1500, n: 0.16, k: 0.22, p: 0.05, mi: 0.04, drought: 0.3, wlog: 0.3 };

const I = (id, name, cat, unit, buy, sell, pack, desc, vol = 0.02) => ({ id, name, cat, unit, buy, sell, pack, desc, vol });
export const ITEMS = Object.fromEntries([
  I('mosambi_a', 'Mosambi Grade A', 'Produce', 'kg', 0, 30, 1, 'Large blemish-free fruit', 0.035),
  I('mosambi_b', 'Mosambi Grade B', 'Produce', 'kg', 0, 20, 1, 'Medium fruit', 0.035),
  I('mosambi_c', 'Mosambi Grade C', 'Produce', 'kg', 0, 10, 1, 'Small / juice grade', 0.035),
  I('ffb', 'Oil Palm FFB', 'Produce', 'kg', 0, 21.5, 1, 'Fresh fruit bunches', 0.004),
  I('ffb_low', 'Oil Palm FFB (over-ripe)', 'Produce', 'kg', 0, 17.2, 1, 'Over-ripe bunches', 0.004),
  I('paddy', 'Paddy (Sanna, BPT-5204)', 'Produce', 'kg', 0, 28.89, 1, 'MSP (Grade A) + ₹500/qtl Sanna bonus at the PACS centre', 0.004),
  I('maize', 'Maize', 'Produce', 'kg', 0, 24, 1, 'Grain', 0.02),
  I('groundnut', 'Groundnut pods', 'Produce', 'kg', 0, 72.63, 1, 'Dry pods, MSP crop', 0.02),
  I('cotton', 'Cotton (kapas)', 'Produce', 'kg', 0, 77.1, 1, 'CCI buys at MSP (medium staple)', 0.015),
  I('tomato', 'Tomato', 'Produce', 'kg', 0, 12, 1, 'Volatile price', 0.08),
  I('milk', 'Buffalo milk', 'Produce', 'L', 0, 48, 1, 'Sold to the dairy collection centre', 0.01),
  I('urea', 'Urea (46% N)', 'Fertilizer', 'kg', 266.5 / 45, 0, 45, '45 kg bag – nitrogen'),
  I('dap', 'DAP (18-46-0)', 'Fertilizer', 'kg', 1350 / 50, 0, 50, '50 kg bag – phosphorus'),
  I('mop', 'Potash (MOP)', 'Fertilizer', 'kg', 1700 / 50, 0, 50, '50 kg bag – potassium'),
  I('micro', 'Micronutrient mix', 'Fertilizer', 'kg', 95, 0, 5, '5 kg pack – Zn, B, Mg'),
  I('insecticide', 'Insecticide', 'Pesticide', 'L', 1100, 0, 1, 'Psylla, leaf miner, beetles'),
  I('fungicide', 'Fungicide (COC)', 'Pesticide', 'kg', 780, 0, 1, 'Canker, gummosis, bud rot'),
  I('seed_paddy', 'Paddy seed', 'Seed', 'kg', 55, 0, 25, ''),
  I('seed_maize', 'Maize hybrid seed', 'Seed', 'kg', 380, 0, 4, ''),
  I('seed_groundnut', 'Groundnut seed', 'Seed', 'kg', 110, 0, 30, ''),
  I('seed_cotton', 'Bt cotton seed', 'Seed', 'pkt', 901, 0, 1, ''),
  I('seed_tomato', 'Tomato seedlings', 'Seed', 'tray', 380, 0, 1, ''),
  I('diesel', 'Diesel', 'Fuel', 'L', 97, 0, 1, 'Tractor fuel'),
  I('groceries', 'Groceries (meals)', 'Household', 'meal', 120, 0, 1, 'Rice, dal, vegetables'),
].map(i => [i.id, i]));
export const CROPS = {
  paddy: { name: 'Paddy', seed: 'seed_paddy', seedPerAcre: 25, days: 130, yieldKg: 2500, nNeed: 1.2, months: [5, 6, 10, 11], color: 0x8fc34a },
  maize: { name: 'Maize', seed: 'seed_maize', seedPerAcre: 8, days: 110, yieldKg: 2600, nNeed: 1.3, months: [5, 6, 9, 10, 11], color: 0x6aa83a },
  groundnut: { name: 'Groundnut', seed: 'seed_groundnut', seedPerAcre: 60, days: 110, yieldKg: 900, nNeed: 0.5, months: [5, 6, 10, 11, 0], color: 0x7cb342 },
  cotton: { name: 'Cotton', seed: 'seed_cotton', seedPerAcre: 2, days: 165, yieldKg: 850, nNeed: 1.0, months: [5, 6], color: 0x9ccc65 },
  tomato: { name: 'Tomato', seed: 'seed_tomato', seedPerAcre: 60, days: 100, yieldKg: 10000, nNeed: 1.1, months: [0, 1, 5, 6, 7, 8, 9, 10, 11], color: 0x558b2f },
};
const BW = {
  palm: { name: 'Oil palm borewell', cap: 220, yieldLpm: [150, 135, 115, 95, 80, 110, 175, 200, 210, 200, 185, 165] },
  mos: { name: 'Mosambi borewell', cap: 130, yieldLpm: [95, 85, 72, 60, 50, 70, 110, 125, 125, 120, 110, 100] },
};
export const ECON = { loanRate: 0.07, leaseRentPerAcre: 15000, wage: 550, transportPerKg: 0.8, commission: 0.06, hamali: 0.25, farmGate: 0.15, tillService: 1800, pumpRepair: 6500 };
export const MACHINES = {
  trailer: { name: 'Tipping trailer (3 t)', price: 85000, rent: 0, speed: 8, fuel: 0.07, desc: 'Haul produce to the village – no transport charge.' },
  cultivator: { name: '9-tyne cultivator', price: 42000, rent: 700, speed: 3.2, fuel: 0.14, desc: 'Breaks and ploughs the soil. Fast primary tillage.' },
  rotavator: { name: 'Rotavator 6 ft', price: 112000, rent: 1400, speed: 2.5, fuel: 0.17, desc: 'Fine tilth: +5% yield on rotavated ground, kills weeds.' },
  seeddrill: { name: 'Seed drill 9-row', price: 68000, rent: 1000, speed: 3.2, fuel: 0.1, desc: 'Sows in neat rows. Fill the hopper with seed at the store.' },
  sprayer: { name: 'Boom sprayer 400 L', price: 48000, rent: 800, speed: 4, fuel: 0.08, desc: 'Sprays fields and orchard rows. Fill at the store.' },
  harvester: { name: 'Tractor-mounted harvester', price: 265000, rent: 3200, speed: 2.2, fuel: 0.2, desc: 'Cuts and threshes ripe field crops.' },
};
export const TOOLS = {
  hands: { name: 'Hands', icon: '✋' },
  hoe: { name: 'Hoe (paara)', icon: '⛏️', desc: 'Dig and plough patches, weed basins' },
  sickle: { name: 'Sickle (kodavali)', icon: '🌙', desc: 'Harvest field crops, cut weeds' },
  can: { name: 'Water can 15 L', icon: '🪣', cap: 15, desc: 'Fill at a tap, cistern or canal' },
  pole: { name: 'Palm harvesting pole', icon: '🔱', desc: 'Cut ripe oil palm bunches' },
  bag: { name: 'Fertilizer bag', icon: '👜', cap: 25, desc: 'Fill at the input store' },
  seedbag: { name: 'Seed bag', icon: '🌱', cap: 30, desc: 'Fill at the input store, broadcast by hand' },
  sprayer: { name: 'Knapsack sprayer 16 L', icon: '💨', cap: 16, price: 3200, desc: 'Fill with pesticide at the store' },
};
export const TRAILER_CAP = 3000, DRILL_CAP = 120, BOOM_CAP = 400;
export const machineReady = id => id === 'trailer' || !!S.machines[id] || S.rentals[id] === day();
export const PLOT_SIZE = 63.6;

/* ------------------------------------------------------------------ state */
export let S = null;
export const ui = { notify: () => {}, money: () => {} };
/** Hooks other modules plug into (skills.js sets bonus). */
export const mods = { bonus: () => 0 };
export function setState(s) { S = s; }

export function journal(text, level = 0) {
  S.journal.unshift({ d: day(), t: fmtTime(S.min), text, level });
  if (S.journal.length > 200) S.journal.length = 200;
  ui.notify(text, level);
}
export function ledger(amount, ent, desc) {
  S.cash += amount;
  S.ledger.unshift({ d: day(), a: Math.round(amount), e: ent, desc });
  if (S.ledger.length > 400) S.ledger.length = 400;
  const m = dateOf(day()); const k = m.y * 12 + m.m;
  const row = S.monthly[k] || (S.monthly[k] = { rev: 0, cost: 0 });
  if (amount >= 0) row.rev += amount; else row.cost -= amount;
  const e = S.byEnt[ent] || (S.byEnt[ent] = { rev: 0, cost: 0 });
  if (amount >= 0) e.rev += amount; else e.cost -= amount;
  ui.money(amount);
}
export function spend(amount, ent, desc) {
  if (S.cash < amount) return false;
  ledger(-amount, ent, desc);
  return true;
}
export const inv = id => S.inv[id] || 0;
export function invAdd(id, q) { S.inv[id] = Math.max(0, inv(id) + q); if (S.inv[id] < 1e-4) delete S.inv[id]; }
export function invTake(id, q) { if (inv(id) + 1e-6 < q) return false; invAdd(id, -q); return true; }

/* ------------------------------------------------------------------ agronomy */
const ageYears = a => a / 365;
const canopyArea = (sp, age) => Math.max(2, sp.canopy * smooth(0, sp.years, ageYears(age)));
const capacity = (sp, age, soil) => sp.rootL * (0.5 + 0.5 * smooth(0, sp.years, ageYears(age))) * (soil === 'black' ? 1.25 : 0.8);
export function etWeight(h) { if (h < 6 || h > 18) return 0.004; const x = (h + 0.5 - 12.5) / 3.4; return Math.exp(-x * x) * 0.122; }
function waterBalance(m, cap, canopy, kc, et0, h, rain, soil) {
  const et = et0 * kc * canopy * etWeight(h);
  const supply = m < 0.3 ? m / 0.3 : 1;
  m -= (et * supply) / cap;
  if (rain > 0) m += (rain * Math.max(9, canopy * 1.6)) / cap;
  if (m > 1) { m -= (m - 1) * (soil === 'red' ? 0.45 : soil === 'black' ? 0.06 : 0.15); if (m > 1.35) m = 1.35; }
  return m < 0 ? 0 : m;
}
export const nutrientFactor = (n, p, k, mi) => clamp01((0.35 * n + 0.15 * p + 0.3 * k + 0.2 * mi) / 55);
export const nutrientLabel = v => (v >= 70 ? 'High' : v >= 45 ? 'Adequate' : v >= 25 ? 'Low' : 'Deficient');
export function getDose(id, palm, age) {
  let sc = clamp(0.4 + ageYears(age) * 0.15, 0.4, 1.6); if (palm) sc *= 2.6;
  const d = { kg: 0, n: 0, p: 0, k: 0, mi: 0 };
  if (id === 'urea') { d.kg = 0.3 * sc; d.n = 28; } else if (id === 'dap') { d.kg = 0.25 * sc; d.p = 28; d.n = 7; } else if (id === 'mop') { d.kg = 0.25 * sc * (palm ? 1.4 : 1); d.k = 30; } else if (id === 'micro') { d.kg = 0.05 * sc; d.mi = 35; } else return null;
  d.label = d.kg < 1 ? `${Math.round(d.kg * 1000)} g` : `${d.kg.toFixed(1)} kg`;
  return d;
}
function applyDose(t, d) { const up = t.moisture > 0.25 ? 1 : 0.6; t.n = Math.min(100, t.n + d.n * up); t.p = Math.min(100, t.p + d.p * up); t.k = Math.min(100, t.k + d.k * up); t.mi = Math.min(100, t.mi + d.mi * up); }

/* ------------------------------------------------------------------ weather */
function genWeather(dd) {
  const { m, d: dom } = dateOf(dd);
  const drought = S.drought > 0;
  const ml = MLEN[m];
  const raining = R.chance((RAINDAYS[m] / ml) * (drought ? 0.2 : 1));
  const rain = raining ? clamp(R.exp(RAINMM[m] / RAINDAYS[m]), 0.5, 160) : 0;
  let cloud = raining ? R.range(0.6, 1) : clamp(R.range(0, 0.5) + (m >= 5 && m <= 8 ? 0.35 : 0), 0, 1);
  const anomaly = R.gauss(0, 1.4) + (drought ? 1.5 : 0);
  let tMax = TMAX[m] + anomaly - cloud * 3 - (raining ? 2 : 0);
  const tMin = TMIN[m] + anomaly * 0.6;
  const storm = m >= 3 && m <= 8 && (rain > 45 || (raining && R.chance(0.12)));
  let wind = storm ? R.range(40, 75) : R.range(4, 14);
  let heatwave = false;
  if ((m === 3 || m === 4) && !raining && R.chance(drought ? 0.35 : 0.12)) { heatwave = true; tMax = R.range(44, 46.5); cloud = 0.05; }
  const cond = storm ? 'Thunderstorm' : rain > 30 ? 'Heavy rain' : raining ? 'Rain' : heatwave ? 'Heatwave' : cloud > 0.65 ? 'Overcast' : cloud > 0.3 ? 'Partly cloudy' : 'Clear';
  void dom;
  return { day: dd, rain, cloud, tMax, tMin, wind, storm, heatwave, cond, hum: clamp(HUM[m] + (raining ? 15 : 0), 10, 100) };
}
export function et0Today() { const w = S.weather, m = month(); return Math.max(0.8, ET0[m] * (1 + (w.tMax - TMAX[m]) * 0.035) * (1 - w.cloud * 0.35) * (1 + (w.wind - 8) * 0.01)); }
export function rainThisHour(h) { const r = S.weather.rain; if (r <= 0) return 0; if (r > 40) return r / 24; return h >= 14 && h < 20 ? r / 6 : 0; }
export function forecast(n) { // deterministic preview using a copy of the rng
  const save = S.rng.s; const out = [];
  for (let i = 1; i <= n; i++) out.push(genWeather(day() + i));
  S.rng.s = save; return out;
}
export function tempNow() { const w = S.weather, h = hourF(); const f = (Math.cos(((h - 15) / 24) * Math.PI * 2) + 1) / 2; return lerp(w.tMin, w.tMax, f); }

/* ------------------------------------------------------------------ mosambi */
export const MSTAGE = ['Resting', 'Flowering', 'Fruit set', 'Developing', 'Mature', 'Post-harvest'];
const [RESTING, FLOWERING, FRUITSET, DEVELOPING, MATURE, POSTHARVEST] = [0, 1, 2, 3, 4, 5];
const FLOWERING_DAYS = 20, FRUITSET_DAYS = 30, DAYS_TO_MATURITY = 220, HARVEST_WINDOW = 40, EARLIEST_HARVEST = 200;
export const maxFruits = age => Math.floor(800 * clamp01((ageYears(age) - 2.5) / 3.5));
const potW = d => 240 / (1 + Math.exp(-(d - 110) / 30));
export function baharWindow(doy) { if (doy <= 59) return 'Ambe'; if (doy >= 151 && doy <= 212) return 'Mrig'; if (doy >= 257 && doy <= 304) return 'Hasta'; return null; }
export const mosCap = t => capacity(MOS, t.age, 'red');
const mosWS = m => (m > 1.02 ? 0.8 : m >= 0.5 ? 1 : m / 0.5);
export const mosHasFruit = t => t.fruits > 0 && t.stage >= FRUITSET && t.stage <= MATURE;
export const mosCanHarvest = t => t.fruits > 0 && (t.stage === MATURE || (t.stage === DEVELOPING && t.dsf >= EARLIEST_HARVEST));
export function mosStageLabel(t) {
  switch (t.stage) {
    case RESTING: return t.rest >= 21 ? 'Rested – ready to flower' : t.rest > 0 ? `Resting (bahar stress ${t.rest} d)` : 'Vegetative';
    case MATURE: return t.sd > HARVEST_WINDOW ? 'Over-mature – harvest now!' : 'Mature – ready to harvest';
    default: return MSTAGE[t.stage];
  }
}
export function mosExpectedKg(t) {
  if (mosHasFruit(t)) { let w = t.fw; if (t.dsf < DAYS_TO_MATURITY) w += (potW(DAYS_TO_MATURITY) - potW(t.dsf)) * 0.8; return (t.fruits * w) / 1000; }
  return maxFruits(t.age) * 0.6 * (t.health / 100) * 0.21;
}
function mosHour(h, et0, rain) { for (const t of S.mos) t.moisture = waterBalance(t.moisture, mosCap(t), canopyArea(MOS, t.age), MOS.kc, et0, h, rain, 'red'); }
export function mosAddWater(t, L) { t.moisture = Math.min(1.3, t.moisture + L / mosCap(t)); t.wToday += L; }
function mosDay() {
  const w = S.weather, dd = day(), { doy, y } = dateOf(dd), season = seasonOf(month()), win = baharWindow(doy);
  let pressure = 0; for (const t of S.mos) pressure += t.psylla; pressure /= Math.max(1, S.mos.length);
  let flowered = 0, matured = 0;
  for (const t of S.mos) {
    t.age++; t.sd++;
    if (t.stage >= FLOWERING && t.stage <= MATURE) t.dsf++;
    const ws = mosWS(t.moisture), nf = nutrientFactor(t.n, t.p, t.k, t.mi);
    const carrying = mosHasFruit(t) || t.stage === FLOWERING;
    if (t.stage === RESTING || t.stage === POSTHARVEST) {
      if (t.moisture < 0.3) t.rest++;
      else if (t.moisture > 0.55) {
        const induced = t.rest >= 21 && win != null;
        if (induced) {
          t.stage = FLOWERING; t.sd = 0; t.dsf = 0; t.bahar = `${win} ${y}`;
          t.fi = clamp((t.rest - 5) / 25, 0.35, 1) * (0.5 + 0.5 * t.health / 100) * (0.6 + 0.4 * nf);
          t.q = 1; flowered++;
        }
        t.rest = induced ? 0 : Math.max(0, t.rest - 5);
        if (t.stage === POSTHARVEST && t.rest === 0) t.stage = RESTING;
      }
    }
    switch (t.stage) {
      case FLOWERING:
        if (w.tMax > 38) t.fi *= 0.985;
        t.fi *= 0.99 + 0.01 * ws;
        if (t.sd >= FLOWERING_DAYS) {
          const set = 0.35 + 0.4 * t.health / 100 + 0.15 * clamp01(t.mi / 60) - (1 - ws) * 0.25;
          t.fruits = Math.floor(maxFruits(t.age) * t.fi * clamp(set, 0.1, 0.95)); t.fw = 2; t.stage = FRUITSET; t.sd = 0;
        }
        break;
      case FRUITSET: case DEVELOPING: {
        const eff = ws * Math.sqrt(nf) * Math.pow(t.health / 100, 0.3);
        t.fw += (potW(t.dsf) - potW(t.dsf - 1)) * (0.4 + 0.6 * eff);
        let drop = (t.stage === FRUITSET ? 0.003 : 0.0005) + 0.015 * (1 - ws) + t.gum * 0.0002;
        if (w.storm) drop += 0.03;
        const ex = t.fruits * drop; let dr = Math.floor(ex); if (R.chance(ex - dr)) dr++;
        t.fruits = Math.max(0, t.fruits - dr);
        if (t.stage === FRUITSET && t.sd >= FRUITSET_DAYS) { t.stage = DEVELOPING; t.sd = 0; }
        if (t.stage === DEVELOPING && t.dsf >= DAYS_TO_MATURITY) { t.stage = MATURE; t.sd = 0; matured++; }
        if (t.fruits === 0) { t.stage = RESTING; t.sd = 0; }
        break;
      }
      case MATURE:
        if (t.sd > HARVEST_WINDOW) { t.fruits = Math.max(0, t.fruits - Math.max(1, Math.floor(t.fruits * 0.025))); t.q = Math.max(0.2, t.q - 0.012); if (t.fruits === 0) { t.stage = RESTING; t.sd = 0; } }
        if (w.storm) t.fruits = Math.max(0, t.fruits - Math.floor(t.fruits * 0.05));
        break;
    }
    if (mosHasFruit(t)) { t.q -= t.psylla * 0.00004 + t.canker * 0.00008; if (w.heatwave) t.q -= 0.006; t.q = clamp(t.q, 0.15, 1); }
    const load = carrying ? 1.3 : 0.8, comp = 1 + t.weeds / 150;
    t.n = Math.max(0, t.n - MOS.n * load * comp); t.p = Math.max(0, t.p - MOS.p * load);
    t.k = Math.max(0, t.k - MOS.k * load * (t.stage === DEVELOPING ? 1.4 : 1)); t.mi = Math.max(0, t.mi - MOS.mi);
    const wg = season === 'Monsoon' ? 1.1 : season === 'Post-monsoon' ? 0.6 : season === 'Winter' ? 0.25 : 0.15;
    t.weeds = Math.min(100, t.weeds + wg * (t.moisture > 0.4 ? 1.2 : 0.6));
    const prot = dd < t.prot;
    if (t.psylla > 0) t.psylla = Math.min(100, t.psylla + (prot ? -3 : t.psylla * 0.05 + 0.4));
    else if (!prot) { const p = 0.0015 + (t.stage === FLOWERING ? 0.012 : 0) + (season === 'Monsoon' ? 0.004 : 0) + pressure / 4000; if (R.chance(p)) t.psylla = R.range(3, 10); }
    if (t.psylla < 0) t.psylla = 0;
    if (t.moisture > 1.02) t.wet++; else t.wet = 0;
    if (t.wet > 2) t.gum = Math.min(100, t.gum + 1.5 * MOS.wlog); else if (t.gum > 8 && !prot) t.gum = Math.min(100, t.gum + 0.25);
    if (w.rain > 2 && !prot && R.chance(season === 'Monsoon' ? 0.006 : 0.002)) t.canker = Math.max(t.canker, R.range(4, 12));
    if (t.canker > 0) t.canker = Math.min(100, t.canker + (prot ? -2 : w.rain > 0 ? 0.6 : 0.12));
    if (t.canker < 0) t.canker = 0;
    if (prot && t.gum > 0) t.gum = Math.max(0, t.gum - 1.5);
    const dormant = !carrying, wsH = dormant ? Math.max(ws, 0.75) : ws;
    const target = 100 * (0.55 + 0.45 * wsH) * (0.6 + 0.4 * nf) * (1 - t.psylla / 250) * (1 - (t.gum + t.canker) / 200) * (1 - t.weeds / 600);
    t.health = moveTowards(t.health, target, target > t.health ? 1.2 : 2);
    if (t.moisture < 0.12) { t.dry++; let dmg = (dormant ? 0.25 : 1.5) * (1 - MOS.drought) * (t.dry > 30 ? 3 : 1); if (w.heatwave) dmg *= 2; t.health -= dmg; } else t.dry = 0;
    t.health = clamp(t.health, 5, 100);
    t.wToday = 0;
  }
  if (flowered) journal(`${flowered} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`, 1);
  if (matured) journal(`${matured} mosambi trees have mature fruit. Harvest within 40 days.`, 1);
}
export function mosHarvest(t) {
  if (!mosCanHarvest(t)) return null;
  const w = t.fw * (t.stage === MATURE ? 1 : 0.93), kg = (t.fruits * w) / 1000;
  const a = Math.min(1, clamp01((w - 160) / 80) * clamp01((t.q - 0.55) / 0.4) + mods.bonus('gradeA'));
  const c = clamp((175 - w) / 70 + (1 - t.q) * 0.35, 0, 1 - a), b = 1 - a - c;
  invAdd('mosambi_a', kg * a); invAdd('mosambi_b', kg * b); invAdd('mosambi_c', kg * c);
  t.yearKg += kg; S.stats.mosKg += kg;
  const res = { fruits: t.fruits, kg, a: kg * a, b: kg * b, c: kg * c };
  t.fruits = 0; t.fw = 0; t.stage = POSTHARVEST; t.sd = 0; t.rest = 0; t.dsf = 0;
  return res;
}

/* ------------------------------------------------------------------ oil palm */
const DAYS_TO_RIPE = 150, OPTIMAL_RIPE = 7, ROT_DAYS = 20, LEAF_INTERVAL = 14;
export const palmCap = p => capacity(PALM, p.age, 'black');
// Fitted to ICAR field data from Andhra Pradesh: about 94 kg FFB per palm at year 5 and 179 kg at year 9.
export const bunchWeight = age => clamp(3 + (ageYears(age) - 2.5) * 2.6, 2.5, 24);
const palmWS = m => (m > 1.1 ? 0.9 : m >= 0.55 ? 1 : m / 0.55);
export const palmBunchKg = p => p.nbw * (0.6 + 0.4 * p.health / 100);
function palmHour(h, et0, rain) { for (const p of S.palms) p.moisture = waterBalance(p.moisture, palmCap(p), canopyArea(PALM, p.age), PALM.kc, et0, h, rain, 'black'); }
export function palmAddWater(p, L) { p.moisture = Math.min(1.3, p.moisture + L / palmCap(p)); p.wToday += L; }
function palmDay() {
  const w = S.weather, dd = day(), season = seasonOf(month()), newYear = dateOf(dd).doy === 0;
  let rotted = 0, ripened = 0;
  for (const p of S.palms) {
    p.age++;
    const ws = palmWS(p.moisture), nf = nutrientFactor(p.n, p.p, p.k, p.mi);
    p.s90 += (1 - ws - p.s90) / 90;
    if (--p.toInf <= 0) { p.toInf = LEAF_INTERVAL + R.int(-2, 3); const fem = 0.5 * (1 - 0.5 * p.s90) * (0.7 + 0.3 * p.health / 100); if (R.chance(fem)) p.bunches.push(0); }
    for (let i = p.bunches.length - 1; i >= 0; i--) {
      p.bunches[i]++;
      if (p.bunches[i] < 60 && ws < 0.4 && R.chance(0.012)) { p.bunches.splice(i, 1); p.lost++; continue; }
      if (p.bunches[i] >= DAYS_TO_RIPE) { p.bunches.splice(i, 1); p.ripe.push(0); ripened++; }
    }
    for (let i = p.ripe.length - 1; i >= 0; i--) { p.ripe[i]++; if (p.ripe[i] > ROT_DAYS) { p.ripe.splice(i, 1); p.lost++; rotted++; } }
    p.nbw = lerp(p.nbw, bunchWeight(p.age) * (0.75 + 0.25 * nf), 0.02);
    p.n = Math.max(0, p.n - PALM.n * (1 + p.weeds / 150)); p.p = Math.max(0, p.p - PALM.p); p.k = Math.max(0, p.k - PALM.k); p.mi = Math.max(0, p.mi - PALM.mi);
    const wg = season === 'Monsoon' ? 1.2 : season === 'Post-monsoon' ? 0.7 : 0.3;
    p.weeds = Math.min(100, p.weeds + wg * (p.moisture > 0.4 ? 1.2 : 0.6));
    const prot = dd < p.prot;
    if (p.beetle > 0) p.beetle = Math.min(100, p.beetle + (prot ? -3 : 0.5)); else if (!prot && R.chance(season === 'Monsoon' ? 0.002 : 0.0008)) p.beetle = R.range(4, 12);
    if (p.beetle < 0) p.beetle = 0;
    if (w.rain > 5 && !prot && R.chance(0.0012)) p.budRot = Math.max(p.budRot, R.range(5, 12));
    if (p.budRot > 0) p.budRot = Math.max(0, Math.min(100, p.budRot + (prot ? -2.5 : w.rain > 0 ? 0.7 : 0.15)));
    if (w.storm && R.chance(0.12)) p.health -= R.range(2, 6);
    const target = 100 * (0.5 + 0.5 * ws) * (0.6 + 0.4 * nf) * (1 - p.beetle / 220) * (1 - p.budRot / 140) * (1 - p.weeds / 500);
    p.health = moveTowards(p.health, target, target > p.health ? 1 : 1.8);
    if (p.moisture < 0.15) { p.dry++; p.health -= 0.8 * (1 - PALM.drought) * (p.dry > 20 ? 2.5 : 1) * (w.heatwave ? 2 : 1); } else p.dry = 0;
    p.health = clamp(p.health, 5, 100);
    p.wToday = 0;
    if (newYear) p.yearKg = 0;
  }
  if (rotted) journal(`${rotted} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`, 3);
  else if (ripened > 25) journal(`${ripened} oil palm bunches ripened today. Time for a harvest round.`, 1);
}
export function palmHarvest(p) {
  if (!p.ripe.length) return null;
  const w = palmBunchKg(p); let good = 0, low = 0;
  for (const d of p.ripe) { if (d <= OPTIMAL_RIPE) good += w; else low += w * 0.9; }
  const lf = 1 + mods.bonus('ffbKg'); good *= lf; low *= lf;
  const n = p.ripe.length; p.ripe = [];
  invAdd('ffb', good); invAdd('ffb_low', low); p.yearKg += good + low; S.stats.ffbKg += good + low;
  return { bunches: n, kg: good + low };
}
export function treeFertilize(t, palm, id) {
  const d = getDose(id, palm, t.age); if (!d) return 'Not a fertilizer.';
  if (!invTake(id, d.kg)) return `Not enough ${ITEMS[id].name} in store (need ${d.label}). Buy at the fertilizer shop.`;
  applyDose(t, d); return `Applied ${d.label} ${ITEMS[id].name}.`;
}
export function treeFertCarry(t, palm) {
  const c = S.carry.fert; if (!c.id || c.kg <= 0) return 'The fertilizer bag is empty – fill it at the input store.';
  const d = getDose(c.id, palm, t.age); if (c.kg + 1e-6 < d.kg) return `Not enough ${ITEMS[c.id].name} in the bag (need ${d.label}).`;
  c.kg -= d.kg; applyDose(t, d); return `Applied ${d.label} ${ITEMS[c.id].name} around the basin. Bag: ${c.kg.toFixed(1)} kg left.`;
}
export function treeSprayCarry(t, palm) {
  const c = S.carry.spray; if (!c.chem || c.L < 2) return 'The knapsack sprayer is empty – fill it at the input store.';
  c.L -= 2;
  if (palm) { if (c.chem === 'insecticide') t.beetle *= 0.1; else t.budRot *= 0.3; } else if (c.chem === 'insecticide') t.psylla *= 0.1; else { t.canker *= 0.3; t.gum *= 0.6; }
  t.prot = Math.max(t.prot, day() + 25); return `Sprayed ${ITEMS[c.chem].name}. Protected for 25 days. Tank ${c.L.toFixed(0)} L left.`;
}
export function treeSprayBoom(t, palm, chem) {
  if (palm) { if (chem === 'insecticide') t.beetle *= 0.1; else t.budRot *= 0.3; } else if (chem === 'insecticide') t.psylla *= 0.1; else { t.canker *= 0.3; t.gum *= 0.6; }
  t.prot = Math.max(t.prot, day() + 25);
}
export function treeSpray(t, palm, id) {
  const q = palm ? (id === 'insecticide' ? 0.02 : 0.04) : (id === 'insecticide' ? 0.015 : 0.03);
  if (!invTake(id, q)) return `No ${ITEMS[id].name} in store.`;
  if (palm) { if (id === 'insecticide') t.beetle *= 0.1; else t.budRot *= 0.3; } else if (id === 'insecticide') t.psylla *= 0.1; else { t.canker *= 0.3; t.gum *= 0.6; }
  t.prot = Math.max(t.prot, day() + 25); return `Sprayed ${ITEMS[id].name}. Protected for 25 days.`;
}

/* ------------------------------------------------------------------ fields (8×8 tiles of 8 m) */
const ROOT_MM = 120;
function plotKc(p) { if (p.stage !== 'Growing' && p.stage !== 'Ready') return 0.25; return lerp(0.45, 1.15, Math.min(1, p.growth * 1.8)) * (p.growth > 0.85 ? 0.8 : 1); }
export function plotWS(p) { const need = p.crop === 'paddy' ? 0.85 : 0.5; if (p.moisture > 1.05 && p.crop !== 'paddy') return 0.75; return p.moisture >= need ? 1 : p.moisture / need; }
const count = a => a.reduce((n, v) => n + (v ? 1 : 0), 0);
export const tilledFrac = p => count(p.soil.map(v => v > 0)) / 64;
export const sownFrac = p => count(p.sown) / 64;
export const cutFrac = p => { const n = count(p.sown); return n ? count(p.sown.map((v, i) => v && p.cut[i])) / n : 1; };
export const seedPerTile = c => (c.seedPerAcre * 1) / 64;
function plotsHour(h, et0, rain) {
  for (const p of S.plots) {
    const et = et0 * plotKc(p) * etWeight(h), sup = p.moisture < 0.3 ? p.moisture / 0.3 : 1;
    p.moisture -= (et * sup) / ROOT_MM; p.moisture += rain / ROOT_MM;
    if (p.moisture > 1) p.moisture -= (p.moisture - 1) * 0.12;
    p.moisture = clamp(p.moisture, 0, 1.3);
  }
}
export function plotAddWater(p, L) { p.moisture = Math.min(1.3, p.moisture + L / (PLOT_SIZE * PLOT_SIZE) / ROOT_MM); }
function resetTiles(p) { p.soil.fill(0); p.sown.fill(false); p.cut.fill(false); }
function plotsDay() {
  const season = seasonOf(month()), w = S.weather;
  for (const p of S.plots) {
    const wg = season === 'Monsoon' ? 1.4 : season === 'Summer' ? 0.2 : 0.7;
    p.weeds = Math.min(100, p.weeds + wg * (p.moisture > 0.35 ? 1.2 : 0.5));
    if (p.stage === 'Fallow' || p.stage === 'Harvested') continue;
    if (p.stage === 'Tilled') { if (p.weeds > 60) { p.stage = 'Fallow'; resetTiles(p); if (p.owner !== 'nbr') journal(`${p.name}: weeds took over the ploughed ground. Till again before sowing.`, 2); } continue; }
    const c = CROPS[p.crop]; if (!c) continue;
    const ws = plotWS(p), nf = clamp01(p.n / (45 * c.nNeed));
    p.n = Math.max(0, p.n - 0.35 * c.nNeed * (p.stage === 'Growing' ? 1 : 0.2));
    if (p.owner === 'nbr') { if (p.stage === 'Growing') { p.growth = Math.min(1, p.growth + 1 / c.days); if (p.growth >= 1) { p.stage = 'Ready'; p.ready = 0; } } continue; }
    if (p.pest > 0) p.pest = Math.min(100, p.pest + 0.8); else if (R.chance(season === 'Monsoon' ? 0.02 : 0.008)) p.pest = R.range(4, 10);
    if (p.stage === 'Growing') {
      p.growth = Math.min(1, p.growth + 1 / c.days);
      let pen = ((1 - ws) * 0.9 + (1 - nf) * 0.55 + (p.weeds / 100) * 0.45 + (p.pest / 100) * 0.6) / c.days;
      if (w.storm && p.growth > 0.6) pen += 0.02;
      p.yp = Math.max(0.05, p.yp - pen);
      p.health = clamp(100 * ws * (0.5 + 0.5 * nf) * (1 - p.weeds / 250) * (1 - p.pest / 200), 0, 100);
      if (p.growth >= 1) { p.stage = 'Ready'; p.ready = 0; journal(`${p.name}: ${c.name} is ready for harvest.`, 1); }
    } else if (p.stage === 'Ready') { p.ready++; if (p.ready > 20) p.yp = Math.max(0.05, p.yp - 0.012); }
  }
}
/** Tillage of one tile. level 1 = cultivated (plough/hoe), 2 = fine tilth (rotavator). */
export function tillTile(p, k, level) {
  if (p.stage === 'Growing' || p.stage === 'Ready') return 'crop';
  if (p.soil[k] >= level) return 'done';
  p.soil[k] = level; p.weeds = Math.max(0, p.weeds * 0.955 - 0.2);
  if (p.stage === 'Fallow' || p.stage === 'Harvested') { p.stage = 'Tilled'; p.crop = ''; p.sown.fill(false); p.cut.fill(false); }
  return null;
}
export function canSowHere(p, k, cropId) {
  const c = CROPS[cropId]; if (!c) return 'Choose a crop.';
  if (p.soil[k] < 1) return 'Plough this patch first.';
  if (p.sown[k]) return 'Already sown.';
  if (p.stage === 'Growing' && (p.crop !== cropId || p.growth > 0.12)) return `This plot already has ${CROPS[p.crop].name}.`;
  if (p.stage === 'Ready') return 'Crop is ready – harvest first.';
  if (!c.months.includes(month())) return `${c.name} can't be sown in ${MONTHS[month()]} (sow in ${c.months.map(m => MONTHS[m]).join(', ')}).`;
  return null;
}
/** Sow one tile; the caller has already taken the seed. */
export function sowTile(p, k, cropId) {
  if (p.stage !== 'Growing') Object.assign(p, { stage: 'Growing', crop: cropId, sown_d: day(), growth: 0, yp: 1, health: 100, pest: 0, ready: 0, weeds: Math.min(p.weeds, 15) });
  p.sown[k] = true; p.cut[k] = false;
}
/** Harvest one tile. Returns kg (0 for a neighbour's field). */
export function harvestTile(p, k) {
  if (p.stage !== 'Ready' || !p.sown[k] || p.cut[k]) return -1;
  const c = CROPS[p.crop]; p.cut[k] = true;
  const kg = (c.yieldKg * p.acres * p.yp * (p.soil[k] >= 2 ? 1.05 : 1) * (p.owner === 'nbr' ? 1 : 1 + mods.bonus('fieldYield'))) / 64;
  if (p.owner !== 'nbr') { invAdd(p.crop, kg); S.stats.cropKg += kg; }
  if (cutFrac(p) >= 1) { if (p.owner !== 'nbr') journal(`${p.name}: harvest complete.`, 1); p.stage = 'Harvested'; resetTiles(p); p.growth = 0; }
  return p.owner === 'nbr' ? 0 : kg;
}
export function weedTile(p) { p.weeds = Math.max(0, p.weeds * 0.955 - 0.15); }
export function fertTile(p, ureaKg) { p.n = Math.min(100, p.n + (ureaKg / 45) * 40); }
export function sprayTile(p) { p.pest = Math.max(0, p.pest * 0.965 - 0.05); }

/* ------------------------------------------------------------------ irrigation */
export function pumpRunning(id) {
  const pm = S.pumps[id], h = Math.floor(hourF());
  if (pm.broken) return false;
  if (!S.power && !(S.upgrades.solar && h >= 9 && h < 16)) return false;
  if (pm.on) return true;
  return pm.auto && (pm.t0 <= pm.t1 ? h >= pm.t0 && h < pm.t1 : h >= pm.t0 || h < pm.t1);
}
export const pumpLpm = id => Math.min(BW[id].cap * ((S.bwMult || {})[id] || 1), BW[id].yieldLpm[month()] * ((S.bwMult || {})[id] || 1));
export const BOREWELLS = BW;
function irrigHour() {
  for (const id of ['palm', 'mos']) {
    const pm = S.pumps[id];
    if (!pumpRunning(id)) { pm.dead = 0; continue; }
    const L = pumpLpm(id) * 60 * 0.9;
    pm.today += L; pm.hours += 1;
    if (id === 'palm') {
      const open = S.palms.filter(p => pm.valves[p.zone]);
      if (!open.length) { pm.dead++; if (pm.dead === 1) journal(`${BW.palm.name} is running with every valve closed – the motor is overheating!`, 3); if (pm.dead >= 3) { pm.broken = true; pm.on = false; journal('The oil palm pump motor burnt out. Repair it at the pump house (₹6,500).', 3); } continue; }
      const share = L / open.length; for (const p of open) palmAddWater(p, share);
    } else {
      if (!pm.valves[0]) { pm.dead++; if (pm.dead === 1) journal(`${BW.mos.name} is running with the valve closed – the motor is overheating!`, 3); if (pm.dead >= 3) { pm.broken = true; pm.on = false; journal('The mosambi pump motor burnt out. Repair it at the pump house (₹6,500).', 3); } continue; }
      const share = L / S.mos.length; for (const t of S.mos) mosAddWater(t, share);
    }
    pm.dead = 0;
  }
  if (canalFlowing()) {
    const open = S.plots.filter(p => p.gate);
    if (open.length) { const share = (600 * 60) / open.length; for (const p of open) plotAddWater(p, share); }
  }
}
export function canalFlowing() { const m = month(); return (m >= 6 && m <= 10) || m <= 2 ? (day() % 2 === 0) : false; } // warabandi: alternate days
export function canalSeason() { const m = month(); return (m >= 6 && m <= 10) || m <= 2; }

/* ------------------------------------------------------------------ market */
export function priceOf(id) { return S.prices[id] || ITEMS[id].sell; }
function seasonalFactor(id, m) {
  if (id.startsWith('mosambi')) return [0.85, 0.9, 1.0, 1.1, 1.3, 1.5, 1.2, 0.9, 0.8, 0.8, 0.85, 0.9][m]; // cheap at the main arrivals, dear in summer
  if (id === 'tomato') return [0.7, 0.6, 0.8, 1.2, 1.6, 1.5, 1.4, 1.1, 0.9, 0.8, 0.7, 0.7][m];
  return 1;
}
/** Minimum Support Prices in ₹/kg. Kharif marketing season 2025-26 until September 2026, then the 2026-27 prices
 *  the Cabinet approved on 13 May 2026. Paddy is Grade A plus Telangana's ₹500/quintal Sanna bonus. */
const MSP = [{ from: [2025, 9], paddy: 28.89, maize: 24, groundnut: 72.63, cotton: 77.1 }, { from: [2026, 9], paddy: 29.61, maize: 24.1, groundnut: 75.17, cotton: 82.67 }];
export function mspNow(dd = day()) { const d = dateOf(dd), k = d.y * 12 + d.m; return MSP.filter(x => k >= x.from[0] * 12 + x.from[1]).pop() || MSP[0]; }
/** Bathukamma: nine days from Mahalaya Amavasya. 2026 follows the Telangana calendar (10–18 October). */
const BATHUKAMMA = { 2026: [9, 10], 2027: [8, 30], 2028: [8, 18] };
export function bathukamma(dd = day()) { const d = dateOf(dd), s = BATHUKAMMA[d.y] || [9, 10], k = dd - dayFromDate(d.y, s[0], s[1]); return k >= 0 && k < 9 ? k + 1 : 0; }
function marketDay() {
  const m = month();
  for (const id in ITEMS) {
    const it = ITEMS[id]; if (!it.sell) continue; const base = mspNow()[id] ?? it.sell;
    S.pmul[id] = clamp((S.pmul[id] || 1) * (1 + R.gauss(0, it.vol)) * 0.97 + 0.03, 0.6, 1.6);
    S.prices[id] = +(base * seasonalFactor(id, m) * S.pmul[id]).toFixed(2);
  }
  // Oil palm FFB is not auctioned: the state fixes a price each month from the CPO/PKO import price and the oil extraction ratio (OER).
  if (!S.ffbNotice || S.ffbNotice.m !== m) {
    const prev = S.ffbNotice ? S.ffbNotice.t : 21500, t = Math.round(clamp(prev + (22800 - prev) * 0.15 + prev * R.gauss(0, 0.025), 18500, 25500) / 10) * 10, oer = +(R.range(18.3, 19.1)).toFixed(1);
    S.ffbNotice = { m, t, oer };
    journal(`Oil palm price for ${MONTHS[m]} notified: ₹${fmtMoney(t)} per tonne of FFB (OER ${oer}%). Over-ripe and under-ripe bunches are paid less.`, 1);
  }
  S.prices.ffb = +(S.ffbNotice.t / 1000).toFixed(2); S.prices.ffb_low = +(S.ffbNotice.t * 0.8 / 1000).toFixed(2);
}
/** Telugu crop season: Vanakalam (kharif), Yasangi (rabi), Endakalam (summer). */
export function cropSeason(m = month()) { return m >= 5 && m <= 9 ? 'Vanakalam' : m >= 10 || m <= 2 ? 'Yasangi' : 'Endakalam'; }
/** Rain star (karte) the sun is in. Farmers time sowing by it: Rohini for nurseries, Mrigashira for the first rains. */
export const KARTE = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Arudra', 'Punarvasu', 'Pushyami', 'Ashlesha', 'Makha', 'Pubba', 'Uttara', 'Hasta', 'Chitta', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshta', 'Moola', 'Purvashada', 'Uttarashada', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purvabhadra', 'Uttarabhadra', 'Revati'];
export function karte(dd = day()) { const doy = dateOf(dd).doy; return KARTE[Math.floor((((doy - 104) % 365) + 365) % 365 / (365.25 / 27)) % 27]; }
export const cargoKg = () => Object.values(S.cargo).reduce((a, b) => a + b, 0);
export const PRODUCE = () => Object.keys(ITEMS).filter(i => ITEMS[i].sell);
export function loadCargo() {
  let room = TRAILER_CAP - cargoKg(), moved = 0;
  for (const id of PRODUCE()) { const q = Math.min(room, inv(id)); if (q <= 0) continue; invAdd(id, -q); S.cargo[id] = (S.cargo[id] || 0) + q; room -= q; moved += q; }
  return moved;
}
export function unloadCargo() { let moved = 0; for (const [id, q] of Object.entries(S.cargo)) { invAdd(id, q); moved += q; } S.cargo = {}; return moved; }
export function sellCargo(id) {
  const q = S.cargo[id] || 0; if (q <= 0) return null;
  invAdd(id, q); delete S.cargo[id]; return sell(id, q, true);
}
export function sellQuote(id, qty, atCentre) {
  const gross = priceOf(id) * qty * (1 + mods.bonus('price'));
  const fruit = id.startsWith('mosambi'), comm = fruit && atCentre ? gross * ECON.commission * (1 - mods.bonus('commCut')) : 0;
  const transport = atCentre ? 0 : qty * ECON.transportPerKg;
  const gate = atCentre ? 0 : gross * ECON.farmGate;
  // hamali: loading/unloading and weighing labour at the fruit market and market yard (about ₹25 per quintal)
  const hamali = atCentre && id !== 'milk' && !id.startsWith('ffb') ? qty * ECON.hamali : 0;
  return { gross, comm, transport, gate, hamali, net: gross - comm - transport - gate - hamali };
}
export function sell(id, qty, atCentre) {
  qty = Math.min(qty, inv(id)); if (qty <= 0) return null;
  const q = sellQuote(id, qty, atCentre);
  invAdd(id, -qty);
  const ent = id.startsWith('mosambi') ? 'Mosambi' : id.startsWith('ffb') ? 'Oil palm' : id === 'milk' ? 'Dairy' : 'Leased land';
  ledger(q.net, ent, `Sold ${qty.toFixed(0)} kg ${ITEMS[id].name}${atCentre ? '' : ' (farm-gate trader)'}`);
  S.stats.revenue += q.net;
  return q;
}
export function buy(id, packs) {
  const it = ITEMS[id], cost = it.buy * it.pack * packs;
  const ent = it.cat === 'Household' ? 'Household' : it.cat === 'Fuel' ? 'General' : 'General';
  if (!spend(cost, ent, `Bought ${packs} × ${it.pack} ${it.unit} ${it.name}`)) return `Not enough cash (need ₹${fmtMoney(cost)}).`;
  invAdd(id, it.pack * packs); return `Bought ${packs * it.pack} ${it.unit} ${it.name}.`;
}
export function fmtMoney(v) {
  const neg = v < 0; v = Math.round(Math.abs(v)); const s = String(v);
  if (s.length <= 3) return (neg ? '-' : '') + s;
  let last = s.slice(-3), rest = s.slice(0, -3); rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (neg ? '-' : '') + rest + ',' + last;
}

/* ------------------------------------------------------------------ labour */
export const JOBS = {
  ffb: { name: 'Harvest oil palm FFB', perWorker: 70 },
  mos_harvest: { name: 'Harvest mosambi', perWorker: 8 },
  weed_mos: { name: 'Weed mosambi basins', perWorker: 35 },
  weed_palm: { name: 'Weed oil palm circles', perWorker: 30 },
  fert_mos: { name: 'Fertilize mosambi (urea+MOP)', perWorker: 60 },
  fert_palm: { name: 'Fertilize oil palm (urea+MOP)', perWorker: 50 },
  spray_mos: { name: 'Spray mosambi (insecticide)', perWorker: 60 },
};
export function hire(job, workers, days) { S.contracts.push({ job, workers, days, done: 0 }); journal(`Hired ${workers} workers for ${days} day(s): ${JOBS[job].name}. They come at 8 AM.`, 0); }
function labourDay() { // runs at 5 PM
  if (!S.contracts.length) return;
  const keep = [];
  for (const c of S.contracts) {
    const wage = c.workers * ECON.wage;
    let adv = 0;
    if (c.ramulu && S.ramAdvance > 0) { adv = Math.min(wage, S.ramAdvance); S.ramAdvance -= adv; }
    if (wage - adv > 0) ledger(-(wage - adv), c.job.includes('mos') ? 'Mosambi' : 'Oil palm', `Wages: ${c.ramulu ? 'Ramulu' : c.workers + ' ×'} ${JOBS[c.job].name}`);
    if (adv) journal(`₹${fmtMoney(adv)} of Ramulu's wage went towards his advance (₹${fmtMoney(S.ramAdvance)} left).`, 0);
    let cap = Math.round(c.workers * JOBS[c.job].perWorker * (c.ramulu && S.ramLoyal ? 1.25 : 1)), n = 0, kg = 0, ran = '';
    if (c.job === 'ffb') { for (const p of S.palms) { if (cap <= 0) break; if (p.ripe.length) { const r = palmHarvest(p); kg += r.kg; n++; cap--; } } ran = `${n} palms harvested, ${kg.toFixed(0)} kg FFB to the store`; }
    else if (c.job === 'mos_harvest') { for (const t of S.mos) { if (cap <= 0) break; if (mosCanHarvest(t)) { const r = mosHarvest(t); kg += r.kg; n++; cap--; } } ran = `${n} trees picked, ${kg.toFixed(0)} kg fruit graded`; }
    else if (c.job === 'weed_mos' || c.job === 'weed_palm') { const arr = (c.job === 'weed_mos' ? S.mos : S.palms).slice().sort((a, b) => b.weeds - a.weeds); for (const t of arr) { if (cap <= 0 || t.weeds < 5) break; t.weeds = 0; n++; cap--; } ran = `${n} basins weeded`; }
    else if (c.job === 'fert_mos' || c.job === 'fert_palm') { const palm = c.job === 'fert_palm'; const arr = (palm ? S.palms : S.mos).slice().sort((a, b) => a.n + a.k - b.n - b.k); for (const t of arr) { if (cap <= 0) break; const du = getDose('urea', palm, t.age), dm = getDose('mop', palm, t.age); if (inv('urea') < du.kg || inv('mop') < dm.kg) { ran = 'ran out of urea/MOP – '; break; } invTake('urea', du.kg); invTake('mop', dm.kg); applyDose(t, du); applyDose(t, dm); n++; cap--; } ran += `${n} trees fertilized`; }
    else if (c.job === 'spray_mos') { const arr = S.mos.slice().sort((a, b) => b.psylla - a.psylla); for (const t of arr) { if (cap <= 0) break; if (!invTake('insecticide', 0.015)) { ran = 'ran out of insecticide – '; break; } t.psylla *= 0.1; t.prot = day() + 25; n++; cap--; } ran += `${n} trees sprayed`; }
    journal(`Workers (${JOBS[c.job].name}): ${ran}. Wages ₹${fmtMoney(wage)}.`, 0);
    c.days--; c.done++;
    if (c.days > 0) keep.push(c);
  }
  S.contracts = keep;
}

/* ------------------------------------------------------------------ events & economy */
function eventsDay() {
  const m = month(), d0 = dateOf(day());
  if (S.drought > 0) S.drought--;
  if ((m === 2 || m === 3) && R.chance(0.004)) { S.drought = 30; journal('Weather office: a dry spell is expected for the next month. Borewell yields will fall.', 2); }
  if (R.chance(0.02)) { S.powerCut = R.int(3, 9); journal(`Transformer trip – no power for about ${S.powerCut} hours. Pumps cannot run.`, 2); }
  if (!S.pumps.palm.broken && R.chance(0.002)) { S.pumps.palm.broken = true; journal('The oil palm borewell pump has failed. Repair it at the pump house (₹6,500).', 3); }
  if (d0.y === 2026 && d0.m === 9 && d0.d === 1) journal('New MSP season: paddy (Grade A) ₹2,461, maize ₹2,410, groundnut ₹7,517, cotton ₹8,267 a quintal.', 1);
  if (R.chance(0.003)) { const id = R.chance(0.5) ? 'mosambi_a' : 'tomato'; S.pmul[id] = (S.pmul[id] || 1) * 1.3; journal(`Market news: ${ITEMS[id].name} prices jump after short arrivals.`, 1); }
  const d = dateOf(day());
  if ((d.d === 5 && d.m === 6) || (d.d === 25 && d.m === 2)) { const amt = 6000 * 13; ledger(amt, 'General', `Rythu Bharosa ${d.m === 6 ? 'Vanakalam' : 'Yasangi'} support (13 acres)`); journal(`Rythu Bharosa: ₹${fmtMoney(amt)} investment support credited by the Telangana government.`, 1); }
  if (d.d === 2 && (d.m === 3 || d.m === 7 || d.m === 11)) { ledger(2000, 'General', 'PM-KISAN instalment'); journal('PM-KISAN: ₹2,000 instalment credited to your bank account.', 1); }
  if (d.d === 1 && ADVISORY[d.m]) journal(`Rythu Vedika advisory: ${ADVISORY[d.m]}`, 0);
  spoilage(); jobsDay();
  if (d.d === 1) {
    // Prompt Repayment Incentive: repay at least the year's interest and the Centre refunds 3 of the 7 points.
    // Settled before the 1 April entry, so what the bank asked for in March is exactly what counts.
    if (d.m === 3) { const yi = S.yrInt || 0, paid = S.yrPaid || 0; if (yi > 0 && paid >= yi) { const pri = yi * 3 / 7; S.loan = Math.max(0, S.loan - pri); journal(`KCC Prompt Repayment Incentive: ₹${fmtMoney(pri)} interest waived – your effective rate was 4%.`, 1); } else if (yi > 0) journal('KCC: you repaid less than the year\'s interest, so you lost the 3% prompt repayment incentive. Repay on time next year.', 2); S.yrInt = 0; S.yrPaid = 0; }
    const interest = (S.loan * ECON.loanRate) / 12;
    if (S.loan > 0) { S.loan += interest; S.yrInt = (S.yrInt || 0) + interest; journal(`Bank: ₹${fmtMoney(interest)} interest added to your KCC loan (7% a year).`, 0); }
    if (d.m === 0 || d.m === 6) { const rent = ECON.leaseRentPerAcre * 6 / 2; ledger(-rent, 'Leased land', 'Half-yearly lease rent (6 acres)'); journal(`Paid ₹${fmtMoney(rent)} half-yearly rent for the leased land.`, 1); }
  }
}
function spoilage() {
  const rates = { milk: 0.5, mosambi_a: 0.992, mosambi_b: 0.992, mosambi_c: 0.99, tomato: 0.96, ffb_low: 0.97 };
  let ffbWarn = 0;
  for (const box of [S.inv, S.cargo]) {
    for (const [id, r] of Object.entries(rates)) if (box[id]) box[id] *= r;
    if (box.ffb > 1) { const turn = box.ffb * 0.35; box.ffb -= turn; box.ffb_low = (box.ffb_low || 0) + turn; ffbWarn += turn; }
  }
  if (ffbWarn > 20) journal(`${ffbWarn.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`, 2);
}
const ADVISORY = {
  0: 'Mosambi Ambe bahar: keep a light water stress till end of January, then irrigate to bring on flowering.',
  1: 'Citrus psylla attack on the new flush. Spray imidacloprid or neem oil when tender leaves curl.',
  2: 'Oil palm: summer is here. Do not let basins dry – bunch failure shows up 2 years later. Mulch with cut fronds.',
  3: 'Heat above 40°C. Irrigate at night or dawn, whitewash young trunks, give cattle water three times a day.',
  4: 'Deep summer ploughing kills pupae of pests. Get soil tested at the Rythu Vedika before Vanakalam.',
  5: 'Mrigashira karte: first rains. Sow cotton and maize after 60 mm of rain. Apply DAP at sowing.',
  6: 'Citrus canker spreads with rain splash. Spray copper oxychloride on mosambi; drain standing water.',
  7: 'Oil palm: check crowns for rhinoceros beetle holes. Top-dress urea on paddy at tillering.',
  8: 'Hasta bahar for mosambi. Watch for fruit drop after heavy rain; apply potash.',
  9: 'Paddy harvest season. PACS and IKP centres open for MSP procurement – keep moisture below 17%.',
  10: 'Yasangi sowing: groundnut and maize. Give mosambi its post-monsoon NPK dose.',
  11: 'Winter: Ganoderma butt rot in old palms shows as unopened spears. Report to the oil palm field officer.',
};
/* ---------- panchayat job board (neighbour fields) */
export const NBR = ['N1', 'N2'];
function jobsDay() {
  S.jobs = S.jobs.filter(j => { if (day() > j.due) { journal(`Job expired: ${j.title}. ${j.taken ? 'The farmer is disappointed.' : ''}`, j.taken ? 2 : 0); return false; } return true; });
  if (S.jobs.length < 2 && R.chance(0.25)) {
    const free = S.plots.filter(p => p.owner === 'nbr' && !S.jobs.some(j => j.plot === p.id));
    if (!free.length) return;
    const p = free[R.int(0, free.length)], harvest = R.chance(0.45), who = ['Ramulu', 'Yadaiah', 'Lakshmi', 'Venkatesh', 'Saroja', 'Mallesh'][R.int(0, 6)];
    resetTiles(p);
    if (harvest) { Object.assign(p, { stage: 'Ready', crop: 'paddy', growth: 1, yp: 1, ready: 0, weeds: 15 }); p.soil.fill(1); p.sown.fill(true); }
    else Object.assign(p, { stage: 'Fallow', crop: '', growth: 0, weeds: 55 });
    const reward = Math.round((harvest ? 3800 : 2600) * R.range(0.9, 1.25) / 50) * 50;
    S.jobs.push({ id: `J${S.stats.days}`, plot: p.id, type: harvest ? 'harvest' : 'plough', who, reward, due: day() + R.int(3, 7), taken: false, title: `${harvest ? 'Harvest paddy' : 'Plough'} ${who}'s field ${p.id}` });
    journal(`Panchayat board: new job – ${S.jobs[S.jobs.length - 1].title} for ₹${fmtMoney(reward)}.`, 0);
  }
}
export function checkJobs() {
  for (const j of S.jobs.slice()) {
    if (!j.taken) continue; const p = S.plots.find(q => q.id === j.plot);
    const done = j.type === 'plough' ? tilledFrac(p) >= 0.9 : p.stage === 'Harvested';
    if (done) {
      ledger(j.reward, 'General', `Contract job: ${j.title}`); journal(`${j.who} paid you ₹${fmtMoney(j.reward)} for "${j.title}". Thank you!`, 1);
      S.jobs = S.jobs.filter(x => x !== j); S.stats.jobs = (S.stats.jobs || 0) + 1;
      if (j.type === 'plough') { Object.assign(p, { stage: 'Growing', crop: 'maize', growth: 0.02, yp: 1 }); p.sown.fill(true); }
      return j;
    }
  }
  return null;
}
export function takeLoan(a) { S.loan += a; ledger(a, 'General', 'KCC loan drawn'); }
export function repayLoan(a) { a = Math.min(a, S.loan, S.cash); if (a <= 0) return 0; S.loan -= a; S.cash -= a; S.yrPaid = (S.yrPaid || 0) + a; S.ledger.unshift({ d: day(), a: -Math.round(a), e: 'General', desc: 'Loan repayment' }); ui.money(-a); return a; }

/* ------------------------------------------------------------------ time */
export function advanceMinutes(mins) {
  while (mins > 0) {
    const toHour = 60 - (S.min % 60), step = Math.min(mins, toHour);
    S.min += step; mins -= step;
    if (S.min % 60 === 0) onHour();
  }
}
function onHour() {
  const h = Math.floor((S.min % 1440) / 60);
  if (h === 0) onDay();
  if (S.powerCut > 0) { S.powerCut--; S.power = S.powerCut === 0; if (S.power) journal('Power is back.', 0); } else S.power = true;
  const et0 = et0Today(), rain = rainThisHour(h);
  irrigHour();
  mosHour(h, et0, rain); palmHour(h, et0, rain); plotsHour(h, et0, rain);
  if (h === 17) labourDay();
  S.player.food = Math.max(0, S.player.food - 2.2);
  if (S.player.food < 1) S.player.energy = Math.max(0, S.player.energy - 3);
}
function onDay() {
  for (const id of ['palm', 'mos']) S.pumps[id].today = 0;
  S.weather = genWeather(day());
  if (S.weather.storm) journal('Thunderstorm with strong winds today. Expect fruit drop and frond damage.', 2);
  else if (S.weather.heatwave) journal(`Heatwave: ${S.weather.tMax.toFixed(0)}°C. Irrigate trees well.`, 2);
  else if (S.weather.rain > 30) journal(`Heavy rain expected (${S.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`, 1);
  mosDay(); palmDay(); plotsDay(); marketDay(); eventsDay();
  S.stats.days++;
}

/* ------------------------------------------------------------------ new game */
function newPlot(id, name, x, z, owner) {
  return { id, name, owner, x, z, acres: 1, stage: 'Fallow', soil: new Array(64).fill(0), sown: new Array(64).fill(false), cut: new Array(64).fill(false),
    crop: '', sown_d: -1, growth: 0, health: 100, moisture: 0.35, n: 45, weeds: 40, pest: 0, yp: 1, ready: 0, gate: false };
}
/** Upgrades saves from version 1 (tile booleans, no tools/cargo). */
export function migrate(s) {
  if (s.v >= 2) return s;
  for (const p of s.plots) { const old = p.sown; if (!p.soil) { p.soil = (p.tilled || new Array(64).fill(false)).map(t => (t ? 2 : 0)); p.sown = new Array(64).fill(p.stage === 'Growing' || p.stage === 'Ready'); p.cut = new Array(64).fill(false); if (p.sown[0]) p.soil.fill(Math.max(1, p.soil[0])); delete p.tilled; } p.owner = p.owner || 'me'; p.sown_d = typeof old === 'number' ? old : p.sown_d; }
  if (!s.plots.some(p => p.id === 'N1')) s.plots.push(newPlot('N1', 'Neighbour field N1', -215, -48, 'nbr'), newPlot('N2', 'Neighbour field N2', -149.4, -48, 'nbr'));
  Object.assign(s, { cargo: s.cargo || {}, jobs: s.jobs || [], rentals: s.rentals || {}, upgrades: s.upgrades || {} });
  s.tools = s.tools || { hands: 1, hoe: 1, sickle: 1, can: 1, pole: 1, bag: 1, seedbag: 1 };
  s.carry = s.carry || { water: 0, fert: { id: null, kg: 0 }, seed: { crop: null, kg: 0 }, spray: { chem: null, L: 0 } };
  s.custom = s.custom || { shirt: s.player.outfit || 0, lower: 0, towel: 1, tractor: 0, walls: 0, sign: s.name };
  s.tractor.hopper = s.tractor.hopper || { crop: null, kg: 0 }; s.tractor.boom = s.tractor.boom || { chem: null, L: 0 };
  s.v = 2; return s;
}
export function newGame(name, seed = (Date.now() & 0x7fffffff)) {
  S = {
    v: 2, name, min: dayFromDate(2026, 0, 5) * 1440 + 6 * 60, rng: { s: rngSeed(seed) },
    cash: 250000, loan: 300000, inv: { urea: 90, dap: 50, mop: 50, micro: 5, insecticide: 2, fungicide: 1, diesel: 40, groceries: 14 },
    prices: {}, pmul: {}, journal: [], ledger: [], monthly: {}, byEnt: {}, contracts: [], machines: {}, drought: 0, power: true, powerCut: 0,
    pumps: { palm: { on: false, auto: true, t0: 6, t1: 12, valves: [true, true], today: 0, hours: 0, dead: 0, broken: false }, mos: { on: false, auto: true, t0: 6, t1: 8, valves: [true], today: 0, hours: 0, dead: 0, broken: false } },
    player: { x: 6, z: 4, ry: Math.PI, energy: 100, food: 80, outfit: 0 },
    cargo: {}, jobs: [], rentals: {}, upgrades: {}, tools: { hands: 1, hoe: 1, sickle: 1, can: 1, pole: 1, bag: 1, seedbag: 1 },
    carry: { water: 0, fert: { id: null, kg: 0 }, seed: { crop: null, kg: 0 }, spray: { chem: null, L: 0 } },
    custom: { shirt: 0, lower: 0, towel: 1, tractor: 0, walls: 0, sign: name },
    tractor: { x: 21, z: -5, ry: 0, fuel: 30, hitch: null, lowered: false, hopper: { crop: null, kg: 0 }, boom: { chem: null, L: 0 } },
    stats: { mosKg: 0, ffbKg: 0, cropKg: 0, revenue: 0, days: 0 }, mos: [], palms: [], plots: [],
  };
  S.weather = genWeather(day());
  const age0 = 4 * 365;
  for (let row = 0; row < 15; row++) for (let col = 0; col < 20; col++) {
    const age = age0 + R.int(-40, 40), health = clamp(R.gauss(82, 7), 55, 98);
    const t = { id: `MOS-${String.fromCharCode(65 + row)}${String(col + 1).padStart(2, '0')}`, x: 48 + col * 6 + R.range(-0.25, 0.25), z: -42 + row * 6 + R.range(-0.25, 0.25),
      age, health, moisture: R.range(0.45, 0.7), n: R.range(40, 60), p: R.range(40, 60), k: R.range(40, 60), mi: R.range(35, 55), weeds: R.range(10, 35),
      stage: DEVELOPING, sd: 0, dsf: R.int(185, 222), rest: 0, fi: R.range(0.6, 0.95), q: R.range(0.75, 0.95), fruits: 0, fw: 0, bahar: 'Mrig 2025',
      psylla: R.chance(0.08) ? R.range(3, 12) : 0, canker: 0, gum: 0, wet: 0, dry: 0, prot: 0, wToday: 0, yearKg: 0 };
    t.fruits = Math.floor(maxFruits(age) * t.fi * R.range(0.55, 0.8) * health / 100);
    t.fw = potW(t.dsf) * R.range(0.85, 1);
    if (t.dsf >= DAYS_TO_MATURITY) { t.stage = MATURE; t.sd = t.dsf - DAYS_TO_MATURITY; } else t.sd = t.dsf - FLOWERING_DAYS - FRUITSET_DAYS;
    S.mos.push(t);
  }
  for (let row = 0; row < 23; row++) for (let col = 0; col < 25; col++) {
    if (row === 0 && col >= 20) continue;
    const p = { id: `OP-${String(row + 1).padStart(2, '0')}-${String(col + 1).padStart(2, '0')}`, x: -10 + col * 9 + (row % 2 ? 4.5 : 0), z: 60 + row * 7.8, zone: col < 12 ? 0 : 1,
      age: 3 * 365 + R.int(-30, 30), health: clamp(R.gauss(84, 6), 60, 98), moisture: R.range(0.5, 0.8), n: R.range(40, 60), p: R.range(40, 60), k: R.range(40, 60), mi: R.range(35, 55),
      weeds: R.range(10, 40), bunches: [], ripe: [], toInf: R.int(1, 14), s90: 0, nbw: 0, beetle: 0, budRot: 0, dry: 0, prot: 0, lost: 0, wToday: 0, yearKg: 0 };
    p.nbw = bunchWeight(p.age);
    const nb = R.int(3, 7); for (let i = 0; i < nb; i++) p.bunches.push(R.int(5, 148));
    if (R.chance(0.25)) p.ripe.push(R.int(0, 5));
    S.palms.push(p);
  }
  for (let i = 0; i < 6; i++) {
    const cx = i % 3, cz = Math.floor(i / 3);
    S.plots.push(newPlot(`L${i + 1}`, `Leased plot L${i + 1}`, -215 + cx * (PLOT_SIZE + 2), -200 + cz * (PLOT_SIZE + 2), 'me'));
  }
  S.plots.push(newPlot('N1', "Neighbour field N1", -215, -48, 'nbr'), newPlot('N2', "Neighbour field N2", -149.4, -48, 'nbr'));
  S.plots[6].stage = 'Growing'; S.plots[6].crop = 'maize'; S.plots[6].growth = 0.3; S.plots[6].soil.fill(1); S.plots[6].sown.fill(true);
  marketDay();
  journal(`Welcome to ${name}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan ₹3,00,000.`, 1);
  journal('Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.', 0);
  return S;
}
