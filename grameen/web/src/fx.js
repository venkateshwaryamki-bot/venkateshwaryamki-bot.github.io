// GRAMEEN effects: one pooled particle mesh for everything that flies, trees that shake, fruit that hops into the
// basket, and small screen-space touches (hearts, stars, coins flying to the purse).
import * as THREE from 'three';
import { W } from './world.js';

const N = 260, dummy = new THREE.Object3D(), col = new THREE.Color(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), e = new THREE.Euler();
let pool = null, parts = [], cursor = 0, props = [], wobbles = [], trail = null, marker = null;
export const shake = { a: 0 };
export function addShake(a) { shake.a = Math.min(0.5, shake.a + a); }

export function initFx() {
  pool = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), N); pool.frustumCulled = false; pool.castShadow = false;
  dummy.scale.setScalar(0); dummy.updateMatrix(); for (let i = 0; i < N; i++) { parts.push({ life: 0 }); pool.setMatrixAt(i, dummy.matrix); pool.setColorAt(i, col.set(0xffffff)); }
  W.scene.add(pool);
  // footprints of light that lead to the next goal, and a bouncing marker over it
  const ag = new THREE.BufferGeometry(); ag.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.42, -0.34, 0, -0.2, 0, 0, -0.02, 0.34, 0, -0.2], 3)); ag.setIndex([0, 2, 1, 0, 3, 2]); ag.computeVertexNormals();
  trail = new THREE.InstancedMesh(ag, new THREE.MeshBasicMaterial({ color: 0xffd54a, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false }), 7); trail.frustumCulled = false; W.scene.add(trail);
  marker = new THREE.Group(); const mm = new THREE.MeshBasicMaterial({ color: 0xffc928 }); const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.7, 4), mm); cone.rotation.x = Math.PI; const ball = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), mm); ball.position.y = 0.62; marker.add(cone, ball); W.scene.add(marker); marker.visible = trail.visible = false;
}
function spawn(o) { const p = parts[cursor]; p.i = cursor; cursor = (cursor + 1) % N; Object.assign(p, { g: 9.8, drag: 0.4, spin: Math.random() * 6, flat: 1, bounce: 0.25 }, o); p.max = p.life; pool.setColorAt(p.i, col.set(p.c)); pool.instanceColor.needsUpdate = true; }
const rnd = (a, b) => a + Math.random() * (b - a), pickOf = a => a[Math.floor(Math.random() * a.length)];

/** Particle bursts by name at a world position. */
export function burst(kind, x, y, z, n = 14, dir = 0) {
  if (!pool) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, r = Math.random();
    if (kind === 'dirt') spawn({ x, y, z, vx: Math.cos(a) * rnd(0.4, 1.8), vy: rnd(1.6, 3.6), vz: Math.sin(a) * rnd(0.4, 1.8), life: rnd(0.45, 0.8), s: rnd(0.025, 0.075), c: pickOf([0x6b4a2b, 0x8a6238, 0x54381f]) });
    else if (kind === 'leaf') spawn({ x: x + Math.cos(a) * r * 1.2, y: y + rnd(-0.3, 0.6), z: z + Math.sin(a) * r * 1.2, vx: rnd(-0.7, 0.7), vy: rnd(-0.2, 1.1), vz: rnd(-0.7, 0.7), g: 1.5, drag: 1.6, life: rnd(1, 1.9), s: rnd(0.05, 0.09), flat: 0.18, sway: 1, bounce: 0, c: pickOf([0x5d9b35, 0x7cb342, 0x3f7d2a]) });
    else if (kind === 'water') spawn({ x, y, z, vx: Math.sin(dir) * rnd(0.6, 1.5) + rnd(-0.25, 0.25), vy: rnd(0.1, 0.9), vz: Math.cos(dir) * rnd(0.6, 1.5) + rnd(-0.25, 0.25), life: rnd(0.4, 0.7), s: rnd(0.02, 0.045), bounce: 0.35, c: pickOf([0x7fd0ff, 0xb8e6ff, 0x4fb3e8]) });
    else if (kind === 'mist') spawn({ x, y, z, vx: Math.sin(dir) * rnd(1.2, 2.6) + rnd(-0.5, 0.5), vy: rnd(-0.1, 0.8), vz: Math.cos(dir) * rnd(1.2, 2.6) + rnd(-0.5, 0.5), g: 0.6, drag: 2.2, life: rnd(0.5, 0.9), s: rnd(0.02, 0.05), bounce: 0, c: 0xe8f6ff });
    else if (kind === 'seed') spawn({ x, y, z, vx: Math.sin(dir) * rnd(1.2, 3.2) + rnd(-0.6, 0.6), vy: rnd(0.8, 1.9), vz: Math.cos(dir) * rnd(1.2, 3.2) + rnd(-0.6, 0.6), life: rnd(0.6, 0.9), s: rnd(0.018, 0.03), c: pickOf([0xf3ddaa, 0xffffff, 0xd9b872]) });
    else if (kind === 'straw') spawn({ x, y, z, vx: rnd(-1.4, 1.4), vy: rnd(1, 2.6), vz: rnd(-1.4, 1.4), g: 5, drag: 1, life: rnd(0.6, 1), s: rnd(0.04, 0.1), flat: 0.15, c: pickOf([0xe3c565, 0xc9a640, 0x9bb84a]) });
    else if (kind === 'confetti') spawn({ x, y, z, vx: Math.cos(a) * rnd(0.8, 3.4), vy: rnd(3.5, 6.8), vz: Math.sin(a) * rnd(0.8, 3.4), g: 5.5, drag: 1.1, life: rnd(1.4, 2.4), s: rnd(0.04, 0.075), flat: 0.2, sway: 1.4, bounce: 0, c: pickOf([0xff5252, 0xffd740, 0x69f0ae, 0x40c4ff, 0xe040fb, 0xff9100]) });
    else if (kind === 'dust') spawn({ x, y, z, vx: Math.cos(a) * rnd(0.2, 0.7), vy: rnd(0.2, 0.7), vz: Math.sin(a) * rnd(0.2, 0.7), g: -0.1, drag: 2.5, life: rnd(0.3, 0.55), s: rnd(0.03, 0.08), c: 0xc9ae86 });
  }
}
/** A thing that arcs from a to b (fruit into the basket) or falls and bounces (palm bunch). */
const GEO = { fruit: [new THREE.IcosahedronGeometry(0.1, 1), 0xe6c832], bunch: [new THREE.IcosahedronGeometry(0.3, 1), 0xd9521c], loose: [new THREE.IcosahedronGeometry(0.05, 0), 0xe0641e] };
const MAT = {};
export function toss(kind, from, to, secs = 0.55, height = 0.9, done) {
  const [g, c] = GEO[kind], mesh = new THREE.Mesh(g, MAT[kind] || (MAT[kind] = new THREE.MeshLambertMaterial({ color: c }))); mesh.castShadow = true; mesh.position.copy(from); W.scene.add(mesh);
  props.push({ mesh, from: from.clone(), to: to.clone(), t: 0, secs, height, done, mode: 'arc' });
}
export function drop(kind, from, done) {
  const [g, c] = GEO[kind], mesh = new THREE.Mesh(g, MAT[kind] || (MAT[kind] = new THREE.MeshLambertMaterial({ color: c }))); mesh.castShadow = true; mesh.position.copy(from); W.scene.add(mesh);
  props.push({ mesh, vy: 0, vx: rnd(-0.6, 0.6), vz: rnd(-0.6, 0.6), t: 0, secs: 2.2, mode: 'fall', r: kind === 'bunch' ? 0.26 : 0.05, done, hits: 0 });
}
/** Shake one tree: rotates its canopy matrix around the trunk with a decaying spring. */
export function shakeTree(kind, idx, amt = 0.12) {
  const mesh = kind === 'mos' ? W.mosCanopy : W.palmCrown; if (!mesh || idx < 0) return;
  let w = wobbles.find(x => x.mesh === mesh && x.idx === idx);
  if (!w) { w = { mesh, idx, base: new THREE.Matrix4() }; mesh.getMatrixAt(idx, w.base); wobbles.push(w); }
  w.t = 0; w.amt = amt * (kind === 'mos' ? 1 : 0.45); w.a = Math.random() * 6.283;
}
export function updateFx(dt, t) {
  if (!pool) return; let live = false;
  for (const p of parts) {
    if (p.life <= 0) continue; live = true; p.life -= dt;
    const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; if (p.sway) { p.vy = Math.max(p.vy - p.g * dt, -1.1); p.x += Math.sin(t * 6 + p.spin) * p.sway * dt * 0.5; } else p.vy -= p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.05 && p.vy < 0) { p.y = 0.05; p.vy *= -p.bounce; p.vx *= 0.5; p.vz *= 0.5; }
    const s = p.life <= 0 ? 0 : p.s * Math.min(1, (p.life / p.max) * 2.5);
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.spin + t * 4, p.spin * 2 + t * 3, p.spin); dummy.scale.set(s, s * p.flat, s); dummy.updateMatrix(); pool.setMatrixAt(p.i, dummy.matrix);
  }
  if (live) pool.instanceMatrix.needsUpdate = true;
  props = props.filter(p => {
    p.t += dt; const m = p.mesh; m.rotation.x += dt * 5; m.rotation.z += dt * 3;
    if (p.mode === 'arc') { const k = Math.min(1, p.t / p.secs); m.position.lerpVectors(p.from, p.to, k); m.position.y += Math.sin(k * Math.PI) * p.height; if (k > 0.8) m.scale.setScalar(1 - (k - 0.8) * 3); if (k >= 1) { W.scene.remove(m); if (p.done) p.done(); return false; } return true; }
    p.vy -= 12 * dt; m.position.x += p.vx * dt; m.position.z += p.vz * dt; m.position.y += p.vy * dt;
    if (m.position.y < p.r && p.vy < 0) { m.position.y = p.r; if (!p.hits++) { burst('dirt', m.position.x, 0.1, m.position.z, p.r > 0.1 ? 12 : 3); if (p.done) p.done(m.position); } p.vy *= -0.38; p.vx *= 0.6; p.vz *= 0.6; }
    const left = p.secs - p.t; if (left < 0.25) m.scale.setScalar(Math.max(0, left * 4)); if (left <= 0) { W.scene.remove(m); return false; } return true;
  });
  wobbles = wobbles.filter(w => {
    w.t += dt; const k = Math.exp(-w.t * 3.2), a = Math.sin(w.t * 17) * w.amt * k, end = w.t > 1.6;
    w.base.decompose(v, q, sc); if (!end) { e.set(Math.cos(w.a) * a, 0, Math.sin(w.a) * a); q.premultiply(new THREE.Quaternion().setFromEuler(e)); sc.y *= 1 + Math.sin(w.t * 21) * 0.35 * w.amt * k; }
    m4.compose(v, q, sc); w.mesh.setMatrixAt(w.idx, end ? w.base : m4); w.mesh.instanceMatrix.needsUpdate = true; return !end;
  });
  shake.a *= Math.exp(-dt * 7);
}
/** Arrow trail and marker toward a goal {x, z, y}. Pass null to hide. */
export function guideTo(from, to, t) {
  if (!trail) return; const show = !!to; trail.visible = marker.visible = show; if (!show) return;
  const dx = to.x - from.x, dz = to.z - from.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz);
  marker.position.set(to.x, (to.y || 2.6) + Math.sin(t * 3.4) * 0.22, to.z); marker.rotation.y = t * 1.8; const far = Math.max(1, Math.min(9, d / 28)); marker.scale.setScalar(far);
  for (let i = 0; i < 7; i++) { const s = 1.3 + ((i + (t * 1.4) % 1) * 0.95), k = s > d - 1.2 ? 0 : Math.sin(Math.min(1, (s - 1.3) / 6.6) * Math.PI); dummy.position.set(from.x + (dx / (d || 1)) * s, (to.base || 0) + 0.14, from.z + (dz / (d || 1)) * s); dummy.rotation.set(0, a, 0); dummy.scale.setScalar(Math.max(0.001, k * 0.95)); dummy.updateMatrix(); trail.setMatrixAt(i, dummy.matrix); }
  trail.instanceMatrix.needsUpdate = true;
}
/* ------------------------------------------------------------------ screen-space */
export function toScreen(x, y, z) { v.set(x, y, z).project(W.camera); return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight, ok: v.z < 1 }; }
/** Fling an emoji from a screen point to a HUD element, which bumps when it lands. */
export function fly(icon, from, sel, delay = 0) {
  const to = document.querySelector(sel); if (!to || !from) return; const r = to.getBoundingClientRect(), el = document.createElement('div'); el.className = 'fly'; el.textContent = icon; document.body.appendChild(el);
  const x1 = r.left + r.width / 2, y1 = r.top + r.height / 2, mx = (from.x + x1) / 2 + rnd(-60, 60), my = Math.min(from.y, y1) - rnd(20, 90);
  const an = el.animate([{ transform: `translate(${from.x}px,${from.y}px) scale(.4)`, opacity: 0 }, { transform: `translate(${from.x}px,${from.y - 24}px) scale(1.35)`, opacity: 1, offset: 0.2 }, { transform: `translate(${mx}px,${my}px) scale(1.1)`, opacity: 1, offset: 0.6 }, { transform: `translate(${x1}px,${y1}px) scale(.5)`, opacity: 0.8 }], { duration: 850, delay, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'backwards' });
  an.onfinish = () => { el.remove(); bump(to); };
}
export function bump(el) { if (el) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 320 }); }
export function hearts(p, n = 5, icon = '❤️') { for (let i = 0; i < n; i++) { const el = document.createElement('div'); el.className = 'fly'; el.textContent = icon; document.body.appendChild(el); const x = p.x + rnd(-34, 34); el.animate([{ transform: `translate(${x}px,${p.y}px) scale(.3)`, opacity: 0 }, { transform: `translate(${x + rnd(-14, 14)}px,${p.y - 40}px) scale(1.2)`, opacity: 1, offset: 0.3 }, { transform: `translate(${x + rnd(-26, 26)}px,${p.y - 120}px) scale(.9)`, opacity: 0 }], { duration: 1300, delay: i * 130, fill: 'backwards' }).onfinish = () => el.remove(); } }
/** Roll a number up or down inside an element. */
export function countTo(el, from, to, fmt, ms = 700) { const t0 = performance.now(); const step = n => { if (!el.isConnected) return; const k = Math.min(1, (n - t0) / ms), q2 = 1 - (1 - k) ** 3; el.textContent = fmt(from + (to - from) * q2); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
