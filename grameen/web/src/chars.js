// Low-poly characters (farmer, workers, villagers) with hand tools and simple animation.
import * as THREE from 'three';

const M = {};
const mat = c => M[c] || (M[c] = new THREE.MeshLambertMaterial({ color: c }));
function box(w, h, d, c, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'number' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; }
function cyl(r0, r1, h, c, parent, seg = 8) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat(c)); m.castShadow = true; parent.add(m); return m; }

export const SHIRTS = [0xf5f5f5, 0x1e88e5, 0x43a047, 0xfdd835, 0x8e24aa, 0xe53935, 0xff8f00, 0x00897b];
export const LOWERS = [['Dhoti', 0xfaf6ea], ['Lungi (check)', 0x2e6fb0], ['Trousers', 0x3e3a36], ['Lungi (green)', 0x3a8a4a]];
export const TOWELS = [['None', 0], ['White towel', 0xffffff], ['Red towel', 0xc62828], ['Green turban', 0x2e7d32], ['Saffron turban', 0xff8f00]];
export const SKINS = [0x9c6b45, 0x8a5a3a, 0xb07d56, 0x6e4a30];

/** Build a person. opts: {shirt, lower, towel, skin, sari (bool), age ('old' greys the hair), build (0.9–1.1)}.
 *  Detailed low-poly: shaped head with face, collar and half sleeves, two-part arms with hands, chappals, draped dhoti/lungi/sari. */
export function makePerson(o = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const skin = mat(o.skin ?? SKINS[0]), hairM = mat(o.age === 'old' ? 0xb0aca6 : 0x141110), dark = mat(0x1a1410);
  const shirtM = new THREE.MeshLambertMaterial({ color: o.shirt ?? SHIRTS[0] }), lowerM = new THREE.MeshLambertMaterial({ color: o.lower ?? LOWERS[0][1] });
  const towelM = new THREE.MeshLambertMaterial({ color: o.towel || 0xffffff });
  const sari = !!o.sari, bw = o.build ?? 1;
  const mesh = (geo, m, x, y, z, parent = body) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = true; parent.add(k); return k; };
  // torso: tapered chest + belly, collar, button strip, pocket
  const chest = mesh(new THREE.CylinderGeometry(0.25 * bw, 0.21 * bw, 0.56, 10), shirtM, 0, 1.27, 0); chest.scale.z = 0.62;
  mesh(new THREE.SphereGeometry(0.25 * bw, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), shirtM, 0, 1.53, 0).scale.set(1, 0.32, 0.62); // shoulders
  if (!sari) {
    const col = mesh(new THREE.TorusGeometry(0.085, 0.025, 4, 10, Math.PI * 1.4), shirtM, 0, 1.58, 0.03); col.rotation.set(Math.PI / 2, 0, Math.PI * 0.8);
    for (let i = 0; i < 4; i++) mesh(new THREE.SphereGeometry(0.012, 4, 3), mat(0xeeeeee), 0, 1.48 - i * 0.12, 0.165 * bw);
    mesh(new THREE.BoxGeometry(0.11, 0.1, 0.012), shirtM, -0.11, 1.42, 0.158 * bw); // pocket
  }
  const neck = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 8), skin, 0, 1.6, 0);
  // head: slightly long skull, ears, nose, eyes, brows, mouth
  const head = new THREE.Group(); head.position.set(0, 1.76, 0); body.add(head);
  const skull = mesh(new THREE.SphereGeometry(0.135, 14, 12), skin, 0, 0, 0, head); skull.scale.set(0.92, 1.1, 1);
  mesh(new THREE.SphereGeometry(0.095, 10, 8), skin, 0, -0.07, 0.03, head).scale.set(1, 0.9, 1); // jaw
  for (const x of [-1, 1]) { mesh(new THREE.SphereGeometry(0.03, 6, 5), skin, x * 0.125, -0.005, 0, head).scale.set(0.5, 1, 0.8); }
  mesh(new THREE.ConeGeometry(0.022, 0.06, 5), skin, 0, -0.02, 0.135, head).rotation.x = Math.PI / 2.2;
  for (const x of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.02, 6, 5), mat(0xf4f1ea), x * 0.045, 0.025, 0.118, head).scale.set(1.2, 0.8, 0.6);
    mesh(new THREE.SphereGeometry(0.011, 5, 4), dark, x * 0.045, 0.025, 0.128, head);
    const br = mesh(new THREE.BoxGeometry(0.05, 0.011, 0.012), hairM, x * 0.047, 0.058, 0.122, head); br.rotation.z = -x * 0.15;
  }
  mesh(new THREE.BoxGeometry(0.055, 0.01, 0.01), mat(0x6d3b2a), 0, -0.07, 0.122, head); // lips
  // hair
  const hair = mesh(new THREE.SphereGeometry(0.142, 14, 10, 0, Math.PI * 2, 0, Math.PI * (sari ? 0.62 : 0.5)), hairM, 0, 0.012, -0.008, head); hair.scale.set(0.95, 1.1, 1.04);
  let mous = null;
  if (sari) {
    const braid = mesh(new THREE.CylinderGeometry(0.03, 0.015, 0.55, 6), hairM, 0, -0.3, -0.13, head); braid.rotation.x = 0.12;
    for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(i % 2 ? 0xffffff : 0xffb300), Math.sin(i) * 0.05, 0.03 - i * 0.012, -0.135, head); // jasmine & kanakambaram
    mesh(new THREE.SphereGeometry(0.011, 6, 4), mat(0xc62828), 0, 0.068, 0.128, head); // bindi
  } else {
    mous = mesh(new THREE.BoxGeometry(0.08, 0.022, 0.02), hairM, 0, -0.045, 0.128, head);
    if (o.age === 'old') mesh(new THREE.SphereGeometry(0.06, 8, 6), hairM, 0, -0.1, 0.07, head).scale.set(1.3, 0.8, 0.7);
  }
  // headgear (towel turban) and shoulder towel
  const turban = mesh(new THREE.TorusGeometry(0.13, 0.055, 6, 16), towelM, 0, 0.08, 0, head); turban.rotation.x = Math.PI / 2; turban.scale.set(1, 1.1, 1);
  const shoulder = new THREE.Group(); body.add(shoulder);
  mesh(new THREE.BoxGeometry(0.15, 0.04, 0.36), towelM, -0.15, 1.565, 0, shoulder); mesh(new THREE.BoxGeometry(0.13, 0.32, 0.03), towelM, -0.16, 1.39, 0.16, shoulder); mesh(new THREE.BoxGeometry(0.13, 0.36, 0.03), towelM, -0.16, 1.37, -0.16, shoulder);
  // limbs: pivot at hip / shoulder
  const pivot = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); body.add(p); return p; };
  const legs = [-1, 1].map(sx => {
    const p = pivot(sx * 0.1, 0.97);
    mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.48, 8), lowerM, 0, -0.24, 0, p);
    mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.44, 8), o.lowerIdx === 2 ? lowerM : skin, 0, -0.68, 0, p).userData.shin = true;
    mesh(new THREE.BoxGeometry(0.1, 0.035, 0.24), mat(0x4e342e), 0, -0.92, 0.05, p); // chappal
    mesh(new THREE.BoxGeometry(0.08, 0.04, 0.18), skin, 0, -0.885, 0.05, p);
    return p;
  });
  const arms = [-1, 1].map(sx => {
    const p = pivot(sx * 0.3 * bw, 1.5);
    mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.26, 8), sari ? skin : shirtM, 0, -0.12, 0, p); // sleeve / upper arm
    mesh(new THREE.CylinderGeometry(0.048, 0.04, 0.3, 8), skin, 0, -0.4, 0, p);
    mesh(new THREE.SphereGeometry(0.048, 8, 6), skin, 0, -0.58, 0.01, p).scale.set(0.8, 1.1, 0.6); // hand
    if (sari) for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(0.045, 0.008, 4, 10), mat([0xc62828, 0x2e7d32, 0xffc107][i]), 0, -0.5 + i * 0.02, 0, p).rotation.x = Math.PI / 2; // bangles
    return p;
  });
  // dhoti / lungi / sari skirt (tapered), sari pallu over the left shoulder
  const skirt = mesh(new THREE.CylinderGeometry(0.22, sari ? 0.3 : 0.26, 0.78, 12, 1, true), lowerM, 0, 0.6, 0); skirt.material.side = THREE.DoubleSide;
  if (sari) {
    chest.material = lowerM; const blouse = mesh(new THREE.CylinderGeometry(0.235, 0.215, 0.2, 10), mat(o.blouse ?? 0xffc107), 0, 1.45, 0); blouse.scale.z = 0.64;
    const pallu = mesh(new THREE.BoxGeometry(0.2, 0.75, 0.03), lowerM, 0.02, 1.25, 0.16); pallu.rotation.z = 0.55; const back2 = mesh(new THREE.BoxGeometry(0.22, 0.9, 0.03), lowerM, -0.12, 1.15, -0.16); back2.rotation.z = -0.2;
    mesh(new THREE.TorusGeometry(0.235, 0.02, 4, 20), mat(0xd4a017), 0, 0.22, 0).rotation.x = Math.PI / 2; // zari border
  }
  const hand = new THREE.Group(); hand.position.set(0, -0.58, 0.05); arms[1].add(hand);
  const back = new THREE.Group(); back.position.set(0, 1.25, -0.2); body.add(back);
  g.userData = { skinM: skin, body, head, legs, arms, hand, back, shirtM, lowerM, towelM, turban, shoulder, skirt, sari, mous, tool: null, phase: Math.random() * 6 };
  void neck; setLook(g, o);
  return g;
}
export function setLook(g, o) {
  const u = g.userData;
  if (o.shirt != null) u.shirtM.color.set(o.shirt);
  if (o.lower != null) u.lowerM.color.set(o.lower);
  const tw = o.towelIdx;
  if (tw != null) {
    u.turban.visible = tw >= 3; u.shoulder.visible = tw === 1 || tw === 2;
    if (TOWELS[tw][1]) u.towelM.color.set(TOWELS[tw][1]);
  } else if (o.towel != null) { u.turban.visible = !!o.towel && !o.sari; if (o.towel) u.towelM.color.set(o.towel); u.shoulder.visible = !!o.towel && !o.sari && !u.turban.visible; }
  if (o.lowerIdx != null) {
    u.skirt.visible = o.lowerIdx !== 2; u.skirt.scale.y = o.lowerIdx === 0 ? 1 : 0.85; u.skirt.position.y = o.lowerIdx === 0 ? 0.6 : 0.66;
    for (const l of u.legs) l.traverse(m => { if (m.userData.shin) m.material = o.lowerIdx === 2 ? u.lowerM : u.skinM; });
  }
}
/* ------------------------------------------------------------------ tools */
function toolMesh(id) {
  const g = new THREE.Group();
  if (id === 'hoe') { const h = cyl(0.025, 0.025, 1.2, 0x8d6e4b, g); h.position.y = -0.1; box(0.24, 0.03, 0.2, 0x555b60, 0, -0.68, 0.08, g); }
  else if (id === 'sickle') { cyl(0.025, 0.025, 0.22, 0x6d4c33, g).position.y = -0.05; const b = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.015, 4, 12, Math.PI * 1.2), mat(0xb0b8c0)); b.position.set(0, -0.25, 0.1); b.rotation.y = Math.PI / 2; g.add(b); }
  else if (id === 'can') { const c = cyl(0.13, 0.15, 0.3, 0x2e7d9a, g, 10); c.position.set(0, -0.15, 0.05); const s = cyl(0.015, 0.02, 0.35, 0x2e7d9a, g, 6); s.position.set(0, -0.08, 0.28); s.rotation.x = Math.PI / 3; }
  else if (id === 'pole') { const p = cyl(0.025, 0.03, 4.2, 0xc9b38a, g, 6); p.position.y = 1.6; const k = box(0.03, 0.28, 0.14, 0xb0b8c0, 0, 3.72, 0.06, g); k.rotation.x = 0.6; }
  else if (id === 'bag' || id === 'seedbag') { const b = box(0.3, 0.38, 0.18, id === 'bag' ? 0xf0f0e8 : 0xc9a36a, 0, -0.2, 0.1, g); void b; }
  else if (id === 'sprayer') { const l = cyl(0.012, 0.012, 0.8, 0x333333, g, 5); l.rotation.x = Math.PI / 2.4; l.position.set(0, -0.1, 0.35); }
  else if (id === 'basket') { cyl(0.22, 0.15, 0.2, 0xb08850, g, 10).position.set(0, -0.2, 0.15); }
  return g;
}
export function setTool(g, id) {
  const u = g.userData; if (u.toolId === id) return; u.toolId = id;
  u.hand.clear(); u.back.clear();
  if (!id || id === 'hands') return;
  u.hand.add(toolMesh(id));
  if (id === 'sprayer') { const t = cyl(0.17, 0.17, 0.5, 0xd32f2f, u.back, 10); t.position.y = 0.05; }
}

/** state: 'idle' | 'walk' | 'run' | work tool id. t in seconds. */
export function animate(g, state, t, speed = 1) {
  const u = g.userData, [lL, lR] = u.legs, [aL, aR] = u.arms;
  u.body.rotation.set(0, 0, 0); u.body.position.y = 0;
  if (u.head) u.head.rotation.y = state === 'idle' ? Math.sin(t * 0.4 + u.phase) * 0.35 : 0;
  if (state === 'walk' || state === 'run') {
    const f = (state === 'run' ? 11 : 7) * speed, a = Math.sin(t * f + u.phase) * (state === 'run' ? 0.8 : 0.55);
    lL.rotation.x = a; lR.rotation.x = -a; aL.rotation.x = -a * 0.8; aR.rotation.x = u.toolId && u.toolId !== 'hands' ? -0.3 : a * 0.8;
    u.body.position.y = Math.abs(Math.sin(t * f + u.phase)) * 0.05; return;
  }
  for (const l of [lL, lR, aL, aR]) { l.rotation.x *= 0.8; l.rotation.z *= 0.8; }
  if (state === 'idle') { aR.rotation.x = u.toolId && u.toolId !== 'hands' ? -0.3 : 0; return; }
  const s = Math.sin(t * 6 + u.phase), c = Math.cos(t * 6 + u.phase);
  switch (state) {
    case 'hoe': u.body.rotation.x = 0.35 + s * 0.12; aR.rotation.x = aL.rotation.x = -1.6 + s * 1.2; lL.rotation.x = 0.3; lR.rotation.x = -0.2; break;
    case 'sickle': u.body.rotation.x = 0.85; lL.rotation.x = 0.9; lR.rotation.x = 0.9; u.body.position.y = -0.3; aR.rotation.x = -1.2; aR.rotation.z = s * 0.8; aL.rotation.x = -1.1; break;
    case 'can': aR.rotation.x = -0.9; aR.rotation.z = -0.3 + s * 0.1; u.body.rotation.x = 0.2; break;
    case 'pole': aR.rotation.x = -2.8 + s * 0.15; aL.rotation.x = -2.6 + s * 0.15; u.body.rotation.x = -0.15 + c * 0.05; break;
    case 'bag': case 'seedbag': aR.rotation.x = -0.6 + s * 0.6; aR.rotation.z = -0.4 + c * 0.5; aL.rotation.x = -0.4; break;
    case 'sprayer': aR.rotation.x = -0.9; aR.rotation.z = s * 0.6; aL.rotation.x = -0.5 + s * 0.3; break;
    case 'pick': aR.rotation.x = -2.2 + s * 0.4; aL.rotation.x = -2.0 + c * 0.4; break;
    case 'hands': default: aR.rotation.x = -1.2 + s * 0.4; aL.rotation.x = -1.2 - s * 0.4; u.body.rotation.x = 0.4; break;
  }
}
