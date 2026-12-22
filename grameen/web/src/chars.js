// Low-poly characters (farmers, children, villagers, the farm dog) on a jointed rig:
// hips > spine > head / shoulders > elbows > hands, and hips > knees > ankles.
// Every action is a pose function; animate() cross-fades between poses and plants the feet on the ground.
import * as THREE from 'three';

const M = {};
const mat = c => M[c] || (M[c] = new THREE.MeshLambertMaterial({ color: c }));
function box(w, h, d, c, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'number' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; }
function cyl(r0, r1, h, c, parent, seg = 8) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat(c)); m.castShadow = true; parent.add(m); return m; }

export const SHIRTS = [0xf5f5f5, 0x1e88e5, 0x43a047, 0xfdd835, 0x8e24aa, 0xe53935, 0xff8f00, 0x00897b];
export const LOWERS = [['Dhoti', 0xfaf6ea], ['Lungi (check)', 0x2e6fb0], ['Trousers', 0x3e3a36], ['Lungi (green)', 0x3a8a4a]];
export const TOWELS = [['None', 0], ['White towel', 0xffffff], ['Red towel', 0xc62828], ['Green turban', 0x2e7d32], ['Saffron turban', 0xff8f00]];
export const SKINS = [0x9c6b45, 0x8a5a3a, 0xb07d56, 0x6e4a30];

/** Build a person. opts: {shirt, lower, towel, skin, sari (bool), age ('old' greys the hair), build (0.9–1.1),
 *  kid ('boy' | 'girl') for child proportions}. */
const THIGH = 0.45, SHIN = 0.45, HIP_Y = 0.97;
export function makePerson(o = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const kid = o.kid || null, girl = kid === 'girl', sari = !!o.sari, bw = o.build ?? 1;
  const skin = mat(o.skin ?? SKINS[0]), hairM = mat(o.age === 'old' ? 0xb0aca6 : 0x141110), dark = mat(0x1a1410);
  const shirtM = new THREE.MeshLambertMaterial({ color: o.shirt ?? SHIRTS[0] }), lowerM = new THREE.MeshLambertMaterial({ color: o.lower ?? LOWERS[0][1] });
  const towelM = new THREE.MeshLambertMaterial({ color: o.towel || 0xffffff });
  const mesh = (geo, m, x, y, z, parent) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = true; parent.add(k); return k; };
  const joint = (x, y, z, parent) => { const j = new THREE.Group(); j.position.set(x, y, z); parent.add(j); return j; };
  // spine pivots at the waist; everything above hangs from it (upper = same space as the hips)
  const spine = joint(0, HIP_Y, 0, body), upper = joint(0, -HIP_Y, 0, spine);
  const chest = mesh(new THREE.CylinderGeometry(0.25 * bw, 0.232 * bw, 0.6, 14), shirtM, 0, 1.25, 0, upper); chest.scale.z = 0.62;
  mesh(new THREE.SphereGeometry(0.21 * bw, 12, 8), lowerM, 0, 0.96, 0, body).scale.set(1, 0.5, 0.58); // hips
  mesh(new THREE.SphereGeometry(0.25 * bw, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), shirtM, 0, 1.53, 0, upper).scale.set(1, 0.32, 0.62); // shoulders
  if (!sari) {
    const col = mesh(new THREE.TorusGeometry(0.085, 0.025, 4, 10, Math.PI * 1.4), shirtM, 0, 1.58, 0.03, upper); col.rotation.set(Math.PI / 2, 0, Math.PI * 0.8);
    for (let i = 0; i < 4; i++) mesh(new THREE.SphereGeometry(0.012, 4, 3), mat(0xeeeeee), 0, 1.48 - i * 0.12, 0.165 * bw, upper);
    mesh(new THREE.BoxGeometry(0.11, 0.1, 0.012), shirtM, -0.11, 1.42, 0.158 * bw, upper); // pocket
  }
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 8), skin, 0, 1.6, 0, upper); // neck
  // head
  const head = joint(0, kid ? 1.66 : 1.7, 0, upper), hd = joint(0, kid ? 0.14 : 0.06, 0, head); if (kid) hd.scale.setScalar(1.72);
  mesh(new THREE.SphereGeometry(0.135, 16, 12), skin, 0, 0, 0, hd).scale.set(0.92, 1.1, 1);
  mesh(new THREE.SphereGeometry(kid ? 0.1 : 0.095, 10, 8), skin, 0, kid ? -0.055 : -0.07, 0.03, hd).scale.set(kid ? 1.12 : 1, 0.9, 1); // jaw / cheeks
  for (const x of [-1, 1]) mesh(new THREE.SphereGeometry(0.03, 6, 5), skin, x * 0.125, -0.005, 0, hd).scale.set(0.5, 1, 0.8); // ears
  mesh(new THREE.ConeGeometry(0.022, kid ? 0.04 : 0.06, 5), skin, 0, -0.02, 0.135, hd).rotation.x = Math.PI / 2.2; // nose
  // eyes in a group so they can blink
  const eyes = joint(0, 0.025, 0, hd), es = kid ? 1.45 : 1, brows = [];
  for (const x of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.02 * es, 8, 6), mat(0xf4f1ea), x * 0.047, 0, 0.116, eyes).scale.set(1.15, kid ? 1.05 : 0.8, 0.6);
    mesh(new THREE.SphereGeometry(0.0115 * es, 6, 5), dark, x * 0.046, 0, 0.1165 + 0.0105 * es, eyes);
    const br = mesh(new THREE.BoxGeometry(0.05, 0.011, 0.012), hairM, x * 0.047, 0.036 + 0.014 * es, 0.12, eyes); br.rotation.z = -x * 0.15; brows.push(br);
  }
  // mouth: a smile arc, opened by happy poses
  const mouth = mesh(new THREE.TorusGeometry(kid ? 0.028 : 0.026, 0.006, 4, 10, Math.PI), mat(0x6d3b2a), 0, -0.056, 0.122, hd); mouth.rotation.z = Math.PI; mouth.scale.y = 0.5;
  const hair = mesh(new THREE.SphereGeometry(0.142, 16, 10, 0, Math.PI * 2, 0, Math.PI * (sari || girl ? 0.6 : 0.5)), hairM, 0, 0.012, -0.012, hd); hair.scale.set(0.96, 1.1, 1.04); hair.rotation.x = sari || girl ? -0.62 : -0.34;
  let mous = null; const sway = [];
  if (sari) {
    const braid = joint(0, -0.03, -0.13, hd); mesh(new THREE.CylinderGeometry(0.03, 0.015, 0.55, 6), hairM, 0, -0.27, 0, braid); sway.push(braid);
    for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(i % 2 ? 0xffffff : 0xffb300), Math.sin(i) * 0.05, 0.03 - i * 0.012, -0.145, hd); // jasmine & kanakambaram
    mesh(new THREE.SphereGeometry(0.011, 6, 4), mat(0xc62828), 0, 0.068, 0.13, hd); // bindi
  } else if (girl) {
    for (const x of [-1, 1]) { // two plaits with red ribbons, as for school
      const pl = joint(x * 0.115, -0.02, -0.05, hd); sway.push(pl);
      mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.2, 6), hairM, x * 0.01, -0.1, 0, pl);
      for (const k of [-1, 1]) mesh(new THREE.SphereGeometry(0.024, 6, 4), mat(0xd81b60), x * 0.01 + k * 0.022, -0.2, 0, pl).scale.set(1.2, 0.8, 0.5);
    }
    mesh(new THREE.SphereGeometry(0.009, 6, 4), mat(0xc62828), 0, 0.07, 0.13, hd);
  } else if (kid) {
    for (let i = 0; i < 3; i++) { const tuft = mesh(new THREE.ConeGeometry(0.025, 0.07, 5), hairM, (i - 1) * 0.035, 0.155, 0.02, hd); tuft.rotation.set(0.5, 0, (1 - i) * 0.4); }
  } else {
    mous = mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), hairM, 0, -0.043, 0.128, hd);
    if (o.age === 'old') mesh(new THREE.SphereGeometry(0.06, 8, 6), hairM, 0, -0.1, 0.06, hd).scale.set(1.3, 0.8, 0.7);
  }
  const turban = mesh(new THREE.TorusGeometry(0.13, 0.055, 6, 16), towelM, 0, 0.08, 0, hd); turban.rotation.x = Math.PI / 2; turban.scale.set(1, 1.1, 1);
  const shoulder = joint(0, 0, 0, upper);
  mesh(new THREE.BoxGeometry(0.15, 0.04, 0.36), towelM, -0.15, 1.6, 0, shoulder); mesh(new THREE.BoxGeometry(0.13, 0.32, 0.03), towelM, -0.16, 1.43, 0.17, shoulder); mesh(new THREE.BoxGeometry(0.13, 0.36, 0.03), towelM, -0.16, 1.41, -0.17, shoulder);
  // legs: hip > knee > ankle
  const shins = [], feet = [], shinMeshes = [];
  const legs = [-1, 1].map(sx => {
    const hip = joint(sx * 0.1, HIP_Y, 0, body);
    mesh(new THREE.CylinderGeometry(0.088, 0.066, THIGH, 8), lowerM, 0, -THIGH / 2, 0, hip);
    const knee = joint(0, -THIGH, 0, hip); shins.push(knee);
    mesh(new THREE.SphereGeometry(0.064, 8, 6), o.lowerIdx === 2 ? lowerM : skin, 0, 0, 0, knee);
    shinMeshes.push(knee.children[0], mesh(new THREE.CylinderGeometry(0.06, 0.045, SHIN, 8), o.lowerIdx === 2 ? lowerM : skin, 0, -SHIN / 2, 0, knee));
    const foot = joint(0, -SHIN, 0, knee); feet.push(foot);
    mesh(new THREE.BoxGeometry(0.1, 0.03, 0.25), mat(0x4e342e), 0, -0.055, 0.05, foot); // chappal
    mesh(new THREE.BoxGeometry(0.08, 0.05, 0.19), skin, 0, -0.018, 0.05, foot);
    return hip;
  });
  // arms: shoulder > elbow > hand
  const elbows = [];
  const arms = [-1, 1].map(sx => {
    const sh = joint(sx * 0.3 * bw, 1.5, 0, upper);
    mesh(new THREE.SphereGeometry(0.07, 8, 6), sari ? mat(o.blouse ?? 0xffc107) : shirtM, 0, 0, 0, sh);
    mesh(new THREE.CylinderGeometry(0.07, 0.066, 0.2, 8), sari ? mat(o.blouse ?? 0xffc107) : shirtM, 0, -0.1, 0, sh); // half sleeve
    mesh(new THREE.CylinderGeometry(0.05, 0.046, 0.12, 8), skin, 0, -0.24, 0, sh);
    const el = joint(0, -0.29, 0, sh); elbows.push(el);
    mesh(new THREE.SphereGeometry(0.047, 8, 6), skin, 0, 0, 0, el);
    mesh(new THREE.CylinderGeometry(0.046, 0.037, 0.27, 8), skin, 0, -0.13, 0, el);
    mesh(new THREE.SphereGeometry(0.048, 8, 6), skin, 0, -0.29, 0.005, el).scale.set(0.75, 1.15, 0.6); // palm
    mesh(new THREE.SphereGeometry(0.018, 6, 4), skin, -sx * 0.035, -0.275, 0.02, el).scale.y = 1.7; // thumb
    if (sari) for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(0.043, 0.008, 4, 10), mat([0xc62828, 0x2e7d32, 0xffc107][i]), 0, -0.2 - i * 0.02, 0, el).rotation.x = Math.PI / 2; // bangles
    return sh;
  });
  // dhoti / lungi / sari / school skirt: pivots at the waist so it can swing and shorten when squatting
  const skirt = joint(0, 0.99, 0, body), skirtLen = sari ? 0.8 : girl ? 0.42 : 0.78;
  mesh(new THREE.CylinderGeometry(0.205, sari ? 0.3 : girl ? 0.34 : 0.26, skirtLen, 14, 1, true).translate(0, -skirtLen / 2, 0), lowerM, 0, 0, 0, skirt); lowerM.side = THREE.DoubleSide;
  if (sari) {
    chest.material = lowerM; mesh(new THREE.CylinderGeometry(0.255, 0.23, 0.2, 12), mat(o.blouse ?? 0xffc107), 0, 1.45, 0, upper).scale.z = 0.64;
    mesh(new THREE.BoxGeometry(0.2, 0.75, 0.03), lowerM, 0.02, 1.25, 0.17, upper).rotation.z = 0.55; mesh(new THREE.BoxGeometry(0.22, 0.9, 0.03), lowerM, -0.12, 1.15, -0.17, upper).rotation.z = -0.2; // pallu
    mesh(new THREE.TorusGeometry(0.3, 0.018, 4, 22), mat(0xd4a017), 0, -skirtLen, 0, skirt).rotation.x = Math.PI / 2; // zari border
  }
  const hand = joint(0, -0.29, 0.03, elbows[1]), back = joint(0, 1.25, -0.2, upper), side = joint(-0.2, 1.0, 0.16, upper);
  const scale = kid ? 0.66 : 1; g.scale.setScalar(scale);
  g.userData = { skinM: skin, body, spine, head, eyes, mouth, sway, legs, shins, feet, arms, elbows, hand, back, side, shirtM, lowerM, towelM, turban, shoulder, skirt, shinMeshes, sari, kid, girl, mous, scale, tool: null, phase: Math.random() * 6, pose: null, from: null, blend: 1, state: null, last: 0, blink: 1 + Math.random() * 3 };
  setLook(g, o.kid ? { ...o, towelIdx: 0, lowerIdx: girl ? 4 : 5 } : o);
  return g;
}
export function setLook(g, o) {
  const u = g.userData;
  if (o.shirt != null) u.shirtM.color.set(o.shirt);
  if (o.lower != null) u.lowerM.color.set(o.lower);
  const tw = u.kid ? 0 : o.towelIdx;
  if (tw != null) {
    u.turban.visible = tw >= 3; u.shoulder.visible = tw === 1 || tw === 2;
    if (TOWELS[tw][1]) u.towelM.color.set(TOWELS[tw][1]);
  } else if (o.towel != null) { u.turban.visible = !!o.towel && !o.sari; if (o.towel) u.towelM.color.set(o.towel); u.shoulder.visible = !!o.towel && !o.sari && !u.turban.visible; }
  else { u.turban.visible = false; u.shoulder.visible = false; }
  const li = u.kid ? (u.girl ? 4 : 5) : o.lowerIdx;
  if (li != null) { // 0 dhoti (long), 1/3 lungi half-folded to the knee for work, 2 trousers, 4 school skirt, 5 shorts
    u.skirt.visible = li !== 2 && li !== 5; u.skirtLen = li === 1 || li === 3 ? 0.66 : 1; u.skirt.scale.y = u.skirtLen;
    for (const m of u.shinMeshes) m.material = li === 2 ? u.lowerM : u.skinM;
  } else u.skirtLen = 1;
}
/* ------------------------------------------------------------------ tools */
function toolMesh(id) {
  const g = new THREE.Group();
  if (id === 'hoe') { const h = cyl(0.025, 0.025, 1.2, 0x8d6e4b, g); h.position.y = -0.1; const bl = box(0.24, 0.03, 0.22, 0x555b60, 0, -0.68, 0.1, g); bl.rotation.x = 0.35; }
  else if (id === 'sickle') { cyl(0.025, 0.025, 0.22, 0x6d4c33, g).position.y = -0.05; const b = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.015, 4, 12, Math.PI * 1.2), mat(0xb0b8c0)); b.position.set(0, -0.25, 0.1); b.rotation.y = Math.PI / 2; g.add(b); }
  else if (id === 'can') { const c = cyl(0.13, 0.15, 0.3, 0x2e7d9a, g, 10); c.position.set(0, -0.15, 0.05); const s = cyl(0.015, 0.02, 0.35, 0x2e7d9a, g, 6); s.position.set(0, -0.08, 0.28); s.rotation.x = Math.PI / 3; }
  else if (id === 'pole') { const p = cyl(0.022, 0.028, 3.1, 0xc9b38a, g, 6); p.position.y = -1.0; const k = box(0.03, 0.3, 0.13, 0xb0b8c0, 0, -2.6, 0.08, g); k.rotation.x = -0.5; }
  else if (id === 'bag' || id === 'seedbag') { const b = box(0.3, 0.38, 0.18, id === 'bag' ? 0xf0f0e8 : 0xc9a36a, 0, -0.2, 0.1, g); void b; }
  else if (id === 'sprayer') { const l = cyl(0.012, 0.012, 0.8, 0x333333, g, 5); l.rotation.x = 0.3; l.position.set(0, -0.38, -0.1); }
  else if (id === 'basket') { cyl(0.22, 0.15, 0.2, 0xb08850, g, 10).position.set(0, -0.2, 0.15); }
  return g;
}
export function setTool(g, id) {
  const u = g.userData; if (u.toolId === id) return; u.toolId = id;
  u.hand.clear(); u.back.clear(); u.side.clear();
  if (!id || id === 'hands') return;
  if (id === 'bag' || id === 'seedbag') { u.side.add(toolMesh(id)); return; } // slung at the waist; the hand throws
  u.hand.add(toolMesh(id));
  if (id === 'sprayer') { const t = cyl(0.17, 0.17, 0.5, 0xd32f2f, u.back, 10); t.position.y = 0.05; }
}

/* ------------------------------------------------------------------ animation
 * A pose is a flat list of joint angles. Arms: s = shoulder, e = elbow (negative = bend forward).
 * Legs: h = hip (negative = forward), k = knee (positive = bend). "l" is the character's x- side.
 * Joints: bx/by/bz spine, hx/hy/hz head, y extra body height (hops), tl hand tilt, sm smile 0..1. */
const KEYS = ['bx', 'by', 'bz', 'hx', 'hy', 'hz', 'lsx', 'lsz', 'le', 'rsx', 'rsz', 're', 'lh', 'lk', 'rh', 'rk', 'lz', 'rz', 'y', 'tl', 'sm', 'sit', 'yaw'];
const REST = Object.fromEntries(KEYS.map(k => [k, 0]));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const outBack = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
/** A tool stroke with anticipation, a fast strike and follow-through. p 0..1 -> -1 (wound up) .. 1 (hit). */
export function stroke(p) {
  if (p < 0.42) return mix(0.15, -1, ease(p / 0.42));          // wind up
  if (p < 0.5) return -1 - Math.sin(((p - 0.42) / 0.08) * Math.PI) * 0.08; // tiny overshoot at the top
  if (p < 0.62) return mix(-1, 1, ((p - 0.5) / 0.12) ** 2);     // strike
  if (p < 0.72) return 1 - Math.sin(((p - 0.62) / 0.1) * Math.PI) * 0.12;  // recoil
  return mix(1, 0.15, ease((p - 0.72) / 0.28));
}
export const HIT = 0.62; // phase at which a stroke lands
const PERIOD = { hoe: 1.15, sickle: 0.95, pole: 1.25, bag: 1.1, seedbag: 1.1, pick: 1.0, sprayer: 1.6, can: 2.4, hands: 0.9, milk: 0.8, turn: 1.1, feed: 1.2 };

const POSES = {
  idle(P, t, u) {
    const b = Math.sin(t * 1.6 + u.phase), look = Math.sin(t * 0.37 + u.phase) + Math.sin(t * 0.83 + u.phase * 2) * 0.5, shift = Math.sin(t * 0.55 + u.phase);
    P.bx = 0.02 + b * 0.012; P.bz = shift * 0.025; P.hy = look * 0.3; P.hx = -0.02 + b * 0.015; P.hz = shift * -0.03;
    P.lsz = -0.1 - b * 0.012; P.rsz = 0.1 + b * 0.012; P.le = P.re = -0.22; P.lsx = 0.05 + b * 0.02; P.rsx = u.holds ? -0.12 : 0.05 - b * 0.02; if (u.holds) P.re = -0.5;
    P.lh = -0.03; P.lk = 0.06; P.rh = 0.03; P.rk = 0.05; P.lz = -0.04; P.rz = 0.04; P.sm = 0.3;
    if (u.kid) { P.y = Math.max(0, Math.sin(t * 2.3 + u.phase)) * 0.018; P.bz *= 2; P.lsz -= 0.1; P.rsz += 0.1; P.sm = 0.6; } // children cannot stand still
  },
  walk(P, t, u, sp) { gait(P, t * 7.2 * sp / (u.kid ? 0.8 : 1), u, 0.5, 0.75, 0.42, 0.04); },
  run(P, t, u, sp) { gait(P, t * 10.6 * sp / (u.kid ? 0.85 : 1), u, 0.85, 1.35, 0.8, 0.2); P.le = P.re = -1.35; if (u.holds) P.rsx = Math.max(-0.7, Math.min(0.2, P.rsx)); P.y += 0.03; },
  hoe(P, p) { const s = stroke(p), w = (1 - s) / 2; P.bx = mix(0.72, 0.02, w); P.by = mix(-0.08, 0.18, w); P.rsx = mix(-0.75, -2.55, w); P.lsx = mix(-0.95, -2.35, w); P.re = mix(-0.15, -0.95, w); P.le = mix(-0.25, -0.9, w); P.rsz = -0.22; P.lsz = 0.34; P.lh = -0.45; P.lk = mix(0.62, 0.3, w); P.rh = 0.28; P.rk = mix(0.4, 0.12, w); P.hx = mix(-0.25, -0.05, w); P.tl = mix(0.1, -0.35, w); },
  sickle(P, p) { const s = stroke(p); P.bx = 1.0; P.by = s * -0.28; P.lh = -0.95; P.lk = 1.25; P.rh = -0.45; P.rk = 1.0; P.lz = -0.12; P.rz = 0.12; P.lsx = -1.45; P.le = -0.35; P.lsz = 0.1; P.rsx = -1.25; P.rsz = mix(0.75, -0.35, (s + 1) / 2); P.re = -0.45; P.hx = -0.45; P.tl = 0.5; },
  can(P, p, t) { const k = ease(Math.min(1, p * 5)) * ease(Math.min(1, (1 - p) * 6)); P.bx = 0.3 * k + 0.05; P.by = Math.sin(t * 1.1) * 0.28 * k; P.rsx = -0.95 * k - 0.1; P.re = -0.55; P.lsx = -0.75 * k; P.le = -0.9 * k - 0.2; P.lsz = 0.35 * k; P.rsz = -0.12; P.tl = 1.35 * k + 0.3; P.lh = -0.2; P.lk = 0.3; P.rh = 0.12; P.rk = 0.15; P.hx = 0.25 * k; },
  pole(P, p) { const s = stroke(p), w = (1 - s) / 2; P.bx = mix(0.12, -0.16, w); P.rsx = mix(-2.35, -2.95, w); P.lsx = mix(-1.9, -2.6, w); P.re = mix(-0.75, -0.1, w); P.le = mix(-1.0, -0.35, w); P.rsz = -0.12; P.lsz = 0.3; P.hx = -0.5; P.lh = -0.35; P.lk = mix(0.55, 0.12, w); P.rh = 0.25; P.rk = mix(0.35, 0.08, w); P.y = w > 0.95 ? 0.015 : 0; P.tl = mix(0.1, 0.32, w); },
  bag(P, p, t) { const s = stroke(p); P.by = s * 0.42; P.bx = 0.12; P.rsx = mix(-0.35, -1.35, (s + 1) / 2); P.rsz = mix(-0.55, 0.65, (s + 1) / 2); P.re = mix(-1.25, -0.15, (s + 1) / 2); P.lsx = -0.45; P.le = -1.15; P.lsz = 0.2; P.lh = -0.25 + s * 0.08; P.lk = 0.25; P.rh = 0.2; P.rk = 0.15; P.hy = s * 0.25; P.hx = 0.12; },
  sprayer(P, p, t) { P.bx = 0.08; P.by = Math.sin(p * 6.283) * 0.4; P.rsx = -0.95; P.re = -0.55; P.rsz = -0.05; P.lsx = -0.15; P.le = -1.25 + Math.sin(t * 7) * 0.3; P.lsz = -0.15; P.lh = -0.15; P.lk = 0.2; P.rh = 0.12; P.rk = 0.12; P.tl = -0.2; },
  pick(P, p) { const a = p < 0.5, q = a ? p * 2 : p * 2 - 1, r = Math.sin(Math.min(1, q * 1.25) * Math.PI); const up = r, dn = 1 - r; const R1 = [-2.7 * up - 0.7 * dn, -0.3 * up - 1.3 * dn], R0 = [-1.0, -1.25]; [P.rsx, P.re] = a ? R1 : R0; [P.lsx, P.le] = a ? R0 : R1; P.bx = -0.1 * up + 0.12 * dn; P.by = (a ? -1 : 1) * 0.22 * up; P.hx = -0.42 * up + 0.1; P.hy = (a ? 0.2 : -0.2) * up; P.y = up * 0.02; P.lh = -0.1; P.lk = 0.15 * dn + 0.03; P.rh = 0.1; P.rk = 0.15 * dn + 0.03; P.sm = 0.5; },
  hands(P, p, t) { const s = Math.sin(p * 6.283); P.bx = 0.38; P.rsx = -0.85 + s * 0.2; P.lsx = -0.85 - s * 0.2; P.re = -0.85 - s * 0.25; P.le = -0.85 + s * 0.25; P.rsz = -0.2; P.lsz = 0.2; P.lh = -0.12; P.lk = 0.2; P.rh = 0.08; P.rk = 0.12; P.hx = 0.12; },
  milk(P, p) { const s = Math.sin(p * 6.283); P.bx = 0.45; P.lh = P.rh = -1.75; P.lk = P.rk = 2.25; P.lz = -0.35; P.rz = 0.35; P.rsx = -0.95; P.lsx = -0.95; P.re = -0.5 - Math.max(0, s) * 0.35; P.le = -0.5 - Math.max(0, -s) * 0.35; P.rsz = -0.12; P.lsz = 0.12; P.hx = -0.1; P.hz = 0.12; P.sit = 1; },
  turn(P, p) { const s = Math.sin(p * 6.283), c = Math.cos(p * 6.283); P.bx = 0.55 + c * 0.05; P.rsx = -1.1 + s * 0.3; P.lsx = -1.1 - s * 0.3; P.rsz = -0.1 + c * 0.25; P.lsz = 0.1 + c * 0.25; P.re = P.le = -0.4; P.lh = -0.6; P.lk = 0.75; P.rh = -0.1; P.rk = 0.4; P.by = s * 0.12; P.hx = -0.1; },
  feed(P, p) { const s = stroke(p), w = (1 - s) / 2; P.bx = mix(0.35, 0.95, w); P.rsx = mix(-1.5, -0.95, w); P.lsx = mix(-1.5, -0.95, w); P.re = P.le = mix(-0.15, -0.5, w); P.rsz = -0.25; P.lsz = 0.25; P.lh = -0.35; P.lk = 0.6 * w + 0.15; P.rh = 0.1; P.rk = 0.45 * w + 0.1; P.hx = -0.25; },
  drive(P, t, u, steer = 0) { P.lh = P.rh = -1.35; P.lk = P.rk = 1.15; P.lz = -0.14; P.rz = 0.14; P.lsx = -1.15 - steer * 0.35; P.rsx = -1.15 + steer * 0.35; P.le = P.re = -0.55; P.lsz = 0.08; P.rsz = -0.08; P.by = -steer * 0.18; P.hy = -steer * 0.5; P.bx = 0.05 + Math.sin(t * 19) * 0.006; P.y = Math.sin(t * 23) * 0.004; P.sit = 2; },
  sit(P, t, u) { P.lh = P.rh = -1.5; P.lk = 1.45 + Math.sin(t * 2.2) * 0.25; P.rk = 1.45 - Math.sin(t * 2.2) * 0.25; P.lsx = P.rsx = 0.1; P.lsz = -0.3; P.rsz = 0.3; P.le = P.re = -0.3; P.hy = Math.sin(t * 0.5) * 0.3; P.sm = 0.8; P.sit = 2; },
  cheer(P, t, u, sp, q) { // crouch, spring, arms wide, soft landing
    const c = (q * 0.75) % 1, k = c < 0.22 ? ease(c / 0.22) : c < 0.32 ? 1 - ease((c - 0.22) / 0.1) : 0, air = c > 0.3 && c < 0.78 ? Math.sin(((c - 0.3) / 0.48) * Math.PI) : 0, land = c >= 0.78 ? Math.sin(((c - 0.78) / 0.22) * Math.PI) * 0.6 : 0, cr = k + land;
    P.y = air * 0.42; P.lh = P.rh = -0.6 * cr - 0.25 * air; P.lk = P.rk = 1.15 * cr + 0.6 * air; P.bx = 0.35 * cr - 0.12 * air;
    P.lsx = P.rsx = mix(-2.6, 0.7, cr); P.lsz = mix(-0.45, -0.2, cr); P.rsz = -P.lsz; P.le = P.re = -0.15 - 0.4 * cr; P.hx = -0.2 * air; P.sm = 1;
  },
  wave(P, t, u, sp, q) { POSES.idle(P, t, u); P.rsx = -0.3; P.rsz = 2.5; P.re = 0; P.tl = 0; P.rsz += Math.sin(q * 11) * 0.22; P.bz = -0.07; P.hz = 0.12; P.hy = 0; P.sm = 1; },
  clap(P, t, u, sp, q) { const s = Math.abs(Math.sin(q * 9)); P.rsx = P.lsx = -1.15; P.re = P.le = -0.75; P.rsz = -0.28 + s * 0.35; P.lsz = 0.28 - s * 0.35; P.lk = P.rk = 0.12 + s * 0.12; P.lh = P.rh = -0.07 - s * 0.05; P.hz = Math.sin(q * 4.5) * 0.12; P.sm = 1; P.bx = 0.05; },
  pet(P, t, u, sp, q) { const s = Math.sin(q * 6); P.bx = 0.55; P.lh = -0.75; P.lk = 1.15; P.rh = -0.25; P.rk = 0.95; P.rsx = -1.25 + s * 0.12; P.rsz = s * 0.25; P.re = -0.35; P.lsx = -0.45; P.le = -0.8; P.hx = -0.15; P.sm = 1; },
  point(P, t, u) { POSES.idle(P, t, u); P.rsx = -1.55; P.re = 0; P.rsz = 0; P.hy = 0; P.sm = 0.8; },
  talk(P, t, u) { POSES.idle(P, t, u); const s = Math.sin(t * 3.1 + u.phase), c = Math.sin(t * 2.3); P.rsx = -0.45 + s * 0.2; P.re = -1.25 + c * 0.3; P.lsx = -0.25 - c * 0.15; P.le = -0.9 - s * 0.25; P.hy = 0; P.hx = Math.sin(t * 2.7) * 0.07; P.hz = c * 0.05; },
};
POSES.seedbag = POSES.bag;
function gait(P, f, u, stride, lift, swing, lean) {
  const s = Math.sin(f + u.phase), c = Math.cos(f + u.phase);
  P.lh = s * stride - 0.06; P.rh = -s * stride - 0.06; P.lk = 0.1 + Math.max(0, -c) * lift; P.rk = 0.1 + Math.max(0, c) * lift; // knee folds while that leg swings forward
  P.lsx = -s * swing; P.rsx = u.holds ? -0.25 + s * swing * 0.25 : s * swing; P.le = -0.3 - Math.max(0, s) * 0.3; P.re = u.holds ? -0.7 : -0.3 - Math.max(0, -s) * 0.3; P.lsz = -0.08; P.rsz = 0.08;
  P.bx = lean; P.by = s * 0.1; P.bz = c * 0.025; P.hy = -s * 0.07; P.hx = -lean * 0.6; P.sm = u.kid ? 0.7 : 0.2;
  if (u.kid) { P.y = Math.abs(c) * 0.05; P.hz = s * 0.06; }
}
/** Play a one-off gesture (cheer, wave, clap, pet, point) for `secs`; it wins over idle but not over walking. */
export function emote(g, name, secs = 1.6) { g.userData.emote = { name, t0: performance.now() / 1000, until: performance.now() / 1000 + secs }; }

/** state: 'idle' | 'walk' | 'run' | 'drive' | a work id. t in seconds. For work, opt.p (0..1) sets the stroke phase by hand.
 *  Returns true on the frame a stroke lands, so the caller can add dirt, sound and shake. */
export function animate(g, state, t, speed = 1, opt = {}) {
  const u = g.userData, now = performance.now() / 1000, dt = Math.min(0.1, now - u.last || 0.016); u.last = now;
  u.holds = !!(u.toolId && !['hands', 'bag', 'seedbag'].includes(u.toolId));
  if (u.emote) { if (now > u.emote.until || state === 'walk' || state === 'run') u.emote = null; else if (state === 'idle') state = u.emote.name; }
  const P = Object.assign(u.next || (u.next = {}), REST); let hit = false;
  if (state === 'drive') POSES.drive(P, t, u, opt.steer || 0);
  else if (PERIOD[state]) {
    let p = opt.p; if (p == null) p = (t / PERIOD[state] + u.phase) % 1;
    POSES[state](P, p, t, u); const lp = u.lp ?? p; hit = p >= HIT && lp < HIT; u.lp = p;
  } else (POSES[state] || POSES.idle)(P, t, u, speed, u.emote ? now - u.emote.t0 : t);
  // cross-fade from whatever the body was doing when the state changed
  if (u.state !== state) { u.state = state; if (u.pose) { u.from = Object.assign(u.from || {}, u.pose); u.blend = 0; } }
  if (!u.pose) u.pose = {};
  if (u.blend < 1) { u.blend = Math.min(1, u.blend + dt / 0.24); const k = ease(u.blend); for (const q of KEYS) u.pose[q] = mix(u.from[q], P[q], k); } else Object.assign(u.pose, P);
  applyPose(u, u.pose, dt, t); return hit;
}
function applyPose(u, P, dt, t) {
  u.spine.rotation.set(P.bx, P.by, P.bz); u.head.rotation.set(P.hx, P.hy, P.hz);
  u.arms[0].rotation.set(P.lsx, 0, P.lsz); u.arms[1].rotation.set(P.rsx, 0, P.rsz); u.elbows[0].rotation.x = P.le; u.elbows[1].rotation.x = P.re; u.hand.rotation.x = P.tl;
  u.legs[0].rotation.set(P.lh, 0, P.lz); u.legs[1].rotation.set(P.rh, 0, P.rz); u.shins[0].rotation.x = P.lk; u.shins[1].rotation.x = P.rk;
  // keep the soles flat, and lower the hips until the longer leg touches the ground
  u.feet[0].rotation.x = -(P.lh + P.lk) * 0.85; u.feet[1].rotation.x = -(P.rh + P.rk) * 0.85;
  const drop = Math.max(THIGH * Math.cos(P.lh) + SHIN * Math.cos(P.lh + P.lk), THIGH * Math.cos(P.rh) + SHIN * Math.cos(P.rh + P.rk));
  const grounded = drop - (THIGH + SHIN), seat = P.sit > 1 ? Math.min(1, P.sit - 1) : 0; // seated poses hang from the seat instead
  u.body.position.y = grounded * (1 - seat) + P.y;
  // cloth swings a little after the legs; it rides up when squatting or sitting
  const fold = Math.max(0, -(P.lh + P.rh) / 2); u.skirt.scale.y = u.skirtLen * Math.max(0.32, 1 - fold * 0.5); u.skirt.scale.z = 0.74 + Math.min(0.8, Math.abs(P.lh - P.rh) * 0.45 + fold * 0.3);
  u.swx = mix(u.swx || 0, (P.lh + P.rh) * 0.22, Math.min(1, dt * 8)); u.skirt.rotation.x = u.swx;
  for (const w of u.sway) { w.rotation.x = 0.1 - P.bx * 0.7 + Math.sin(t * 7) * Math.min(0.2, Math.abs(P.lh) * 0.25); w.rotation.z = P.by * 0.8; }
  // blink every few seconds; happy eyes narrow a little
  u.blink -= dt; if (u.blink < 0) u.blink = 2 + Math.random() * 3.5; u.eyes.scale.y = u.blink < 0.13 ? 0.12 : 1 - P.sm * 0.12;
  u.mouth.scale.set(1 + P.sm * 0.45, 0.35 + P.sm * 1.1, 1);
}

/* ------------------------------------------------------------------ the farm dog */
export function makeDog() {
  const g = new THREE.Group(), tan = 0xc58b52, m = (geo, c, x, y, z, p = g) => { const k = new THREE.Mesh(geo, mat(c)); k.position.set(x, y, z); k.castShadow = true; p.add(k); return k; };
  const body = new THREE.Group(); g.add(body);
  const b = m(new THREE.CapsuleGeometry(0.12, 0.34, 4, 10), tan, 0, 0.42, 0, body); b.rotation.x = Math.PI / 2; m(new THREE.SphereGeometry(0.115, 8, 6), 0xf3e6d2, 0, 0.38, 0.17, body);
  const head = new THREE.Group(); head.position.set(0, 0.58, 0.3); body.add(head);
  m(new THREE.SphereGeometry(0.11, 12, 8), tan, 0, 0, 0, head); m(new THREE.BoxGeometry(0.08, 0.065, 0.13), 0xf3e6d2, 0, -0.03, 0.12, head); m(new THREE.SphereGeometry(0.02, 6, 5), 0x1a1410, 0, -0.005, 0.19, head);
  for (const x of [-1, 1]) { m(new THREE.SphereGeometry(0.017, 6, 5), 0x1a1410, x * 0.045, 0.03, 0.095, head); const e = m(new THREE.ConeGeometry(0.045, 0.11, 5), 0x8a5a30, x * 0.075, 0.1, -0.01, head); e.rotation.z = -x * 0.35; }
  const tongue = m(new THREE.BoxGeometry(0.03, 0.05, 0.012), 0xe57388, 0, -0.08, 0.17, head);
  const tail = new THREE.Group(); tail.position.set(0, 0.5, -0.26); body.add(tail); const tm = m(new THREE.CylinderGeometry(0.014, 0.026, 0.24, 6), tan, 0, 0.1, -0.05, tail); tm.rotation.x = -0.5;
  const legs = [[-0.075, 0.18], [0.075, 0.18], [-0.075, -0.18], [0.075, -0.18]].map(([x, z]) => { const l = new THREE.Group(); l.position.set(x, 0.36, z); body.add(l); m(new THREE.CylinderGeometry(0.028, 0.022, 0.34, 6), tan, 0, -0.17, 0, l); return l; });
  g.userData = { body, head, tail, legs, tongue }; return g;
}
export function animateDog(g, state, t) {
  const u = g.userData, go = state === 'run' || state === 'walk', f = t * (state === 'run' ? 15 : 10), happy = state === 'happy';
  u.legs.forEach((l, i) => { l.rotation.x = go ? Math.sin(f + (i === 0 || i === 3 ? 0 : Math.PI)) * (state === 'run' ? 0.85 : 0.55) : state === 'sit' && i > 1 ? -1.1 : 0; });
  u.body.rotation.x = state === 'sit' ? -0.42 : 0; u.body.position.y = state === 'sit' ? -0.07 : go ? Math.abs(Math.sin(f)) * 0.035 : happy ? Math.abs(Math.sin(t * 9)) * 0.09 : 0;
  u.tail.rotation.z = Math.sin(t * (happy ? 22 : 11)) * (happy ? 0.9 : 0.5); u.head.rotation.set(state === 'sit' ? 0.3 : 0, Math.sin(t * 0.7) * 0.35, happy ? Math.sin(t * 5) * 0.25 : 0); u.tongue.scale.y = 1 + Math.sin(t * 12) * 0.25;
}
