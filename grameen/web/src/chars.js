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

/** Build a person. opts: {shirt, lower, towel, skin, sari (bool), hair} */
export function makePerson(o = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const skin = mat(o.skin ?? SKINS[0]);
  const shirtM = new THREE.MeshLambertMaterial({ color: o.shirt ?? SHIRTS[0] }), lowerM = new THREE.MeshLambertMaterial({ color: o.lower ?? LOWERS[0][1] });
  const torso = box(0.5, 0.62, 0.3, shirtM, 0, 1.25, 0, body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skin); head.position.y = 1.73; head.castShadow = true; body.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x111111)); hair.position.y = 1.75; body.add(hair);
  const mous = box(0.12, 0.025, 0.02, 0x1a1a1a, 0, 1.68, 0.155, body); mous.visible = !o.sari;
  const towelM = new THREE.MeshLambertMaterial({ color: o.towel || 0xffffff });
  const turban = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.06, 6, 14), towelM); turban.rotation.x = Math.PI / 2; turban.position.y = 1.82; body.add(turban);
  const shoulder = box(0.16, 0.05, 0.34, towelM, -0.18, 1.57, 0, body);
  const limb = (w, h, m, x, y) => { const p = new THREE.Group(); box(w, h, w, m, 0, -h / 2, 0, p); p.position.set(x, y, 0); body.add(p); return p; };
  const legs = [limb(0.17, 0.88, lowerM, -0.12, 0.92), limb(0.17, 0.88, lowerM, 0.12, 0.92)];
  const skirt = box(0.52, 0.75, 0.34, lowerM, 0, 0.6, 0, body); // dhoti / lungi / sari drape
  const armL = limb(0.12, 0.6, skin, -0.33, 1.53), armR = limb(0.12, 0.6, skin, 0.33, 1.53);
  if (o.sari) { torso.material = lowerM; shoulder.visible = true; shoulder.material = lowerM; const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), mat(0x111111)); bun.position.set(0, 1.72, -0.16); body.add(bun); }
  const hand = new THREE.Group(); hand.position.set(0, -0.58, 0.05); armR.add(hand);
  const back = new THREE.Group(); back.position.set(0, 1.25, -0.2); body.add(back);
  g.userData = { body, legs, arms: [armL, armR], hand, back, shirtM, lowerM, towelM, turban, shoulder, skirt, tool: null, phase: Math.random() * 6 };
  setLook(g, o);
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
  } else if (o.towel != null) { u.turban.visible = !!o.towel && !o.sari; if (o.towel) u.towelM.color.set(o.towel); u.shoulder.visible = !!o.sari; }
  if (o.lowerIdx != null) { u.skirt.visible = o.lowerIdx !== 2; u.skirt.scale.y = o.lowerIdx === 0 ? 1 : 0.85; u.skirt.position.y = o.lowerIdx === 0 ? 0.6 : 0.68; }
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
