// GRAMEEN sticker album: small rewards for trying things. Works for grown-ups and children alike.
import * as G from './sim.js';
export const STICKERS = [
  { id: 'fruit', icon: '🍊', name: 'Fruit friend', how: 'Pick fruit from 3 mosambi trees', ev: 'pick_mos', n: 3 },
  { id: 'orchard', icon: '🧺', name: 'Full baskets', how: 'Pick 25 mosambi trees', ev: 'pick_mos', n: 25 },
  { id: 'palm', icon: '🌴', name: 'Palm team', how: 'Cut 10 palm bunches', ev: 'cut_ffb', n: 10 },
  { id: 'rain', icon: '💧', name: 'Little rain cloud', how: 'Water 10 trees by hand', ev: 'water_tree', n: 10 },
  { id: 'weed', icon: '🌿', name: 'Tidy garden', how: 'Weed 8 tree basins', ev: 'weed', n: 8 },
  { id: 'seed', icon: '🌱', name: 'Seed sleeper', how: 'Sow 20 field patches', ev: 'sow', n: 20 },
  { id: 'grain', icon: '🌾', name: 'Golden harvest', how: 'Harvest 20 field patches', ev: 'reap', n: 20 },
  { id: 'milk', icon: '🥛', name: 'Milk moustache', how: 'Milk the buffalo 3 times', ev: 'milk', n: 3 },
  { id: 'dog', icon: '🐶', name: 'Best friend', how: 'Pet Raju the dog', ev: 'pet_dog', n: 1 },
  { id: 'cow', icon: '🐃', name: 'Gentle hands', how: 'Pet the cattle 3 times', ev: 'pet_cow', n: 3 },
  { id: 'lamp', icon: '🪔', name: 'Morning light', how: 'Light the lamp on 5 days', ev: 'pooja', n: 5 },
  { id: 'shop', icon: '🪙', name: 'Market day', how: 'Sell something in the village', ev: 'sell_any', n: 1 },
  { id: 'help', icon: '🤝', name: 'Good neighbour', how: 'Finish a job for a neighbour', ev: 'job_done', n: 1 },
  { id: 'star', icon: '⭐', name: 'Star worker', how: 'Get 3 stars 10 times', ev: 'stars3', n: 10 },
  { id: 'hop', icon: '🐸', name: 'Frog legs', how: 'Jump 30 times', ev: 'hop', n: 30 },
  { id: 'day', icon: '☀️', name: 'Whole day done', how: 'Finish all of today\'s jobs', ev: 'chores', n: 1 },
];
const box = () => G.S.stick || (G.S.stick = { c: {}, got: {} });
/** Count an event; returns stickers earned just now. */
export function note(ev, n = 1) { const b = box(); b.c[ev] = (b.c[ev] || 0) + n; const won = STICKERS.filter(s => s.ev === ev && !b.got[s.id] && b.c[ev] >= s.n); for (const s of won) b.got[s.id] = G.day() + 1; return won; }
export const got = id => !!box().got[id];
export const progress = s => Math.min(s.n, box().c[s.ev] || 0);
export const count = () => Object.keys(box().got).length;
