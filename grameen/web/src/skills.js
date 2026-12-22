// GRAMEEN farmer skills. Ravi learns by doing: every task gives experience (XP) in one craft,
// and each level makes that work faster, less tiring and more rewarding. Levels 1–10.
import * as G from './sim.js';

export const SKILLS = {
  thota: { name: 'Orchard care', te: 'తోట పని', icon: '🍊', desc: 'Picking, basin weeding, watering and feeding trees.', perk: l => `Tree work ${pc(speed(l))} faster · +${pc(0.025 * (l - 1))} Grade A mosambi` },
  gela: { name: 'Palm harvesting', te: 'గెల కోత', icon: '🌴', desc: 'Cutting oil palm bunches cleanly with the pole and collecting loose fruit.', perk: l => `Cutting ${pc(speed(l))} faster · +${pc(0.015 * (l - 1))} FFB weight (loose fruit)` },
  polam: { name: 'Field craft', te: 'పొలం పని', icon: '🌾', desc: 'Digging, sowing, top-dressing and sickle harvest.', perk: l => `Field work ${pc(speed(l))} faster · +${pc(0.02 * (l - 1))} crop yield` },
  tractor: { name: 'Tractor driving', te: 'ట్రాక్టర్', icon: '🚜', desc: 'Ploughing, drilling and spraying with implements.', perk: l => `${pc(0.04 * (l - 1))} less diesel per hour` },
  pashu: { name: 'Animal care', te: 'పశు పోషణ', icon: '🐃', desc: 'Milking and feeding the buffalo.', perk: l => `+${Math.floor((l - 1) / 2)} L milk a day · milking ${pc(speed(l))} faster` },
  vyaparam: { name: 'Trade & bargaining', te: 'వ్యాపారం', icon: '⚖️', desc: 'Selling at the centres and dealing with traders.', perk: l => `+${pc(0.006 * (l - 1))} better price · commission cut ${pc(0.05 * (l - 1))}` },
};
const pc = v => `${Math.round(v * 100)}%`;
const speed = l => 0.035 * (l - 1);

/** Which skill each reported action trains, and how much XP per unit. */
const XP = {
  pick_mos: ['thota', 14], water_tree: ['thota', 6], weed: ['thota', 6], fert_tree: ['thota', 8],
  cut_ffb: ['gela', 5],
  dig: ['polam', 8], sow: ['polam', 3], reap: ['polam', 4],
  plough: ['tractor', 1.2],
  milk: ['pashu', 20], feed: ['pashu', 8],
  sell_any: ['vyaparam', 18], chai: ['vyaparam', 4],
};
const LEVEL_XP = l => 40 * (l - 1) * (l - 1) + 60 * (l - 1); // XP needed to reach level l
export const MAX = 10;

let ui = { toast: () => {} };
export function initSkills(cb) { ui = cb; G.mods.bonus = bonus; }
function state() { const S = G.S; if (!S.skills) S.skills = Object.fromEntries(Object.keys(SKILLS).map(k => [k, 0])); return S.skills; }
export const xp = id => state()[id] || 0;
export function level(id) { const x = xp(id); let l = 1; while (l < MAX && x >= LEVEL_XP(l + 1)) l++; return l; }
export function progress(id) { const l = level(id); if (l >= MAX) return { l, frac: 1, need: 0 }; const a = LEVEL_XP(l), b = LEVEL_XP(l + 1); return { l, frac: (xp(id) - a) / (b - a), need: Math.ceil(b - xp(id)) }; }

export function gain(evName, n = 1) {
  const r = XP[evName]; if (!r) return;
  const [id, per] = r, before = level(id);
  state()[id] = xp(id) + per * n;
  const after = level(id);
  if (after > before) ui.toast(`⭐ ${SKILLS[id].name} reached level ${after}! ${SKILLS[id].perk(after)}`, 1);
}

/** Multipliers used by the simulation and the work timer. */
export function bonus(kind) {
  const L = id => level(id) - 1;
  switch (kind) {
    case 'gradeA': return 0.025 * L('thota');
    case 'ffbKg': return 0.015 * L('gela');
    case 'fieldYield': return 0.02 * L('polam');
    case 'fuel': return 0.04 * L('tractor');
    case 'milkL': return Math.floor(L('pashu') / 2);
    case 'price': return 0.006 * L('vyaparam');
    case 'commCut': return 0.05 * L('vyaparam');
    default: return 0;
  }
}
/** Skill that a timed task trains, from its tool animation and label. */
export function skillFor(anim, label = '') {
  if (/buffalo|fodder/i.test(label)) return 'pashu';
  if (anim === 'pole') return 'gela';
  if (anim === 'pick' || anim === 'can' || (/tree|basin/i.test(label) && anim !== 'hands')) return 'thota';
  if (['hoe', 'sickle', 'seedbag', 'bag', 'sprayer'].includes(anim)) return 'polam';
  return null;
}
/** Work-time and energy factors for a task (1 = untrained). */
export function workFactor(skill) { if (!skill) return { t: 1, e: 1 }; const l = level(skill) - 1; return { t: 1 - 0.035 * l, e: 1 - 0.04 * l }; }
/** Overall farmer rank from the total of all levels. */
export function rank() {
  const tot = Object.keys(SKILLS).reduce((a, k) => a + level(k), 0);
  const R = [[9, 'Kotha Rythu', 'New farmer'], [15, 'Rythu', 'Farmer'], [24, 'Anubhava Rythu', 'Experienced farmer'], [40, 'Pedda Rythu', 'Master farmer'], [61, 'Rythu Ratna', 'Jewel of farmers']];
  const r = R.find(x => tot < x[0]) || R[R.length - 1]; return { total: tot, te: r[1], en: r[2] };
}
