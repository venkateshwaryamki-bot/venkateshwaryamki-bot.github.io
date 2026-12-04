// Procedural 3D world for GRAMEEN (Three.js). Coordinates match the Unity build (metres, +z north).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { S, PLOT_SIZE, mosHasFruit, mosCanHarvest, CROPS, sunTimes, dateOf, day, hourF, pumpRunning, canalFlowing } from './sim.js';

export const W = {};
const mat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const box = (w, h, d, c, x, y, z, parent = W.scene) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'number' ? mat(c) : c); m.position.set(x, y, z); parent.add(m); return m; };
function plane(w, d, c, x, z, y = 0.02, parent = W.scene) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === 'number' ? mat(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); parent.add(m); return m; }

export function label(text, x, y, z, opts = {}) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), fs = 44;
  g.font = `bold ${fs}px sans-serif`; const w = Math.ceil(g.measureText(text).width) + 36; c.width = w; c.height = fs + 26;
  g.font = `bold ${fs}px sans-serif`; g.fillStyle = opts.bg || 'rgba(30,22,10,0.78)'; g.beginPath(); g.roundRect(0, 0, c.width, c.height, 14); g.fill();
  g.fillStyle = opts.fg || '#ffe9a8'; g.textBaseline = 'middle'; g.fillText(text, 18, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, fog: true }));
  const sc = opts.scale || 1; s.scale.set((c.width / c.height) * 1.6 * sc, 1.6 * sc, 1); s.position.set(x, y, z);
  W.scene.add(s); return s;
}

function noiseTex(base, var_, size = 128, rep = 1, stripes = 0) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const col = new THREE.Color(base);
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const y = Math.floor(i / size); let n = (Math.random() - 0.5) * var_;
    if (stripes) n += Math.sin((y / size) * Math.PI * 2 * stripes) * var_ * 0.6;
    img.data[i * 4] = clamp255((col.r + n) * 255); img.data[i * 4 + 1] = clamp255((col.g + n) * 255); img.data[i * 4 + 2] = clamp255((col.b + n * 0.8) * 255); img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const clamp255 = v => (v < 0 ? 0 : v > 255 ? 255 : v);

export function buildWorld(canvas, quality) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: quality > 0, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio, quality > 1 ? 2 : quality > 0 ? 1.5 : 1));
  r.setSize(window.innerWidth, window.innerHeight, false);
  r.outputColorSpace = THREE.SRGBColorSpace;
  W.renderer = r;
  const scene = (W.scene = new THREE.Scene());
  scene.background = new THREE.Color(0x9cc8e8);
  scene.fog = new THREE.Fog(0xc9d8e0, 80, quality > 0 ? 520 : 320);
  W.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.3, 1400);
  W.hemi = new THREE.HemisphereLight(0xdfefff, 0x8a6a40, 1.1); scene.add(W.hemi);
  W.sun = new THREE.DirectionalLight(0xfff1d6, 1.8); scene.add(W.sun); scene.add(W.sun.target);

  // ground + soils
  plane(2200, 1800, mat(0xffffff, { map: noiseTex(0x9a8a55, 0.08, 256, 160) }), 85, -20, 0);
  plane(245, 190, mat(0xffffff, { map: noiseTex(0x4d4236, 0.07, 128, 40) }), 97, 145, 0.03);   // black soil (oil palm)
  plane(132, 100, mat(0xffffff, { map: noiseTex(0x9c4a2c, 0.08, 128, 30) }), 105, -0.5, 0.03); // red soil (mosambi)
  plane(64, 15, 0xb49a72, 2, -18.5, 0.04);  // yard
  plane(206, 140, 0x8b7d4e, -118, -136, 0.025); // leased block border
  // roads
  plane(930, 7, 0x5a5550, 135, -64, 0.06); for (let x = -320; x < 600; x += 12) plane(4, 0.25, 0xe8e0c8, x, -64, 0.07);
  plane(5, 310, 0x8a7458, -32, 90, 0.06);
  plane(3, 60, 0xa58a62, -14, -40, 0.065); plane(60, 3, 0xa58a62, 18, -14, 0.065); // paths
  plane(3, 52, 0xa58a62, 45, -38, 0.065); plane(130, 3, 0xa58a62, 110, -48, 0.065); plane(3, 46, 0xa58a62, 172, -26, 0.065);
  plane(220, 3, 0xa58a62, 90, 54, 0.065); plane(3, 46, 0xa58a62, 0, 31, 0.065);
  // canal
  plane(240, 7, mat(0x3f7fa8, { transparent: true, opacity: 0.85 }), -118, -207, 0.08); W.canalWater = W.scene.children[W.scene.children.length - 1];
  box(240, 0.8, 1.2, 0xa89a80, -118, 0.4, -203); box(240, 0.8, 1.2, 0xa89a80, -118, 0.4, -211);
  label('Canal (warabandi)', -40, 3, -207, { scale: 0.8 });

  buildFarmhouse(); buildYard(); buildPumpHouses(); buildVillage(); buildNature(quality);
  buildMosambi(); buildPalms(); buildPlots(); buildTractor(); buildPlayer(); buildRain();
  label('Oil Palm – 10 acres (black soil)', 95, 5, 50, { scale: 1.1 });
  label('Mosambi – 3 acres (red soil)', 105, 5, -50, { scale: 1.1 });
  label('Leased canal land – 6 acres', -118, 5, -64 + 3, { scale: 1.1 });
  return W;
}

/* ------------------------------------------------------------------ buildings */
function walls(x0, z0, x1, z1, h, c, doors = {}) { // doors: {s:[x], n:[x], w:[z], e:[z]} centre positions of 2.4 m gaps
  const t = 0.3, m = mat(c);
  const run = (a0, a1, fixed, horiz, gaps = []) => {
    let pts = [a0]; for (const g of gaps.sort((a, b) => a - b)) { pts.push(g - 1.2, g + 1.2); } pts.push(a1);
    for (let i = 0; i < pts.length; i += 2) { const a = pts[i], b = pts[i + 1], len = b - a; if (len <= 0.05) continue; const mid = (a + b) / 2; if (horiz) box(len, h, t, m, mid, h / 2, fixed); else box(t, h, len, m, fixed, h / 2, mid); }
    for (const g of gaps) { if (horiz) box(2.4, 0.6, t, m, g, h - 0.3, fixed); else box(t, 0.6, 2.4, m, fixed, h - 0.3, g); }
  };
  run(x0, x1, z0, true, doors.s); run(x0, x1, z1, true, doors.n); run(z0, z1, x0, false, doors.w); run(z0, z1, x1, false, doors.e);
}
function buildFarmhouse() {
  plane(24, 16, 0xc9b79a, 0, 0, 0.3).position.y = 0.3;
  box(24.6, 0.3, 16.6, 0xb8a890, 0, 0.15, 0);
  walls(-12, -8, 12, 8, 3.2, 0xf1e6cf, { s: [0, -6], n: [0], w: [], e: [2] });
  box(0.25, 3.2, 8, 0xf1e6cf, -3, 1.6, 4); box(0.25, 3.2, 6, 0xf1e6cf, 5, 1.6, -5); // inner partitions
  W.roof = new THREE.Group(); W.scene.add(W.roof);
  box(25, 0.35, 17, 0xd9d0bd, 0, 3.35, 0, W.roof); box(25.4, 0.9, 0.2, 0xd9d0bd, 0, 3.9, 8.6, W.roof); box(25.4, 0.9, 0.2, 0xd9d0bd, 0, 3.9, -8.6, W.roof);
  box(26, 0.15, 3, 0xa0522d, 0, 3.0, -9.6); for (const x of [-12, -4, 4, 12]) box(0.25, 3, 0.25, 0xe9dcc0, x, 1.5, -10.9); // veranda
  // interior anchors
  W.anchors = {};
  const bed = new THREE.Group(); box(2.2, 0.5, 3, 0x7b4a2a, 0, 0.55, 0, bed); box(2.1, 0.2, 2.9, 0xe7e2f2, 0, 0.9, 0, bed); box(2.1, 0.25, 0.6, 0xffffff, 0, 1.05, 1.1, bed); bed.position.set(-9.5, 0.3, 5.5); W.scene.add(bed);
  const stove = new THREE.Group(); box(3, 0.9, 0.8, 0x8c8c8c, 0, 0.45, 0, stove); box(0.6, 0.12, 0.5, 0x222222, -0.6, 0.96, 0, stove); box(0.6, 0.12, 0.5, 0x222222, 0.6, 0.96, 0, stove); stove.position.set(9.5, 0.3, 7.2); W.scene.add(stove);
  box(1.4, 2.2, 0.6, 0x6b3f22, -9.5, 1.4, 1.2); // wardrobe
  box(1.6, 0.8, 0.8, 0x7a5332, 9.5, 0.7, -2); box(0.9, 0.6, 0.06, 0x111418, 9.5, 1.45, -2.2); // computer desk
  box(3, 0.5, 1, 0x8b2f2f, 0, 0.55, -2); box(1.6, 0.9, 0.06, 0x111111, 0, 1.6, 2.6); // sofa + tv
  W.anchors.bed = { x: -9.5, z: 5.5, name: 'Bed' }; W.anchors.stove = { x: 9.5, z: 6.5, name: 'Kitchen stove' };
  W.anchors.wardrobe = { x: -9.5, z: 1.2, name: 'Wardrobe' }; W.anchors.computer = { x: 9.5, z: -2.6, name: 'Farm office computer' };
  // tulsi kota in courtyard
  box(1.2, 1, 1.2, 0xd9a066, 0, 0.5, -14); const t = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6), mat(0x2f7d32)); t.position.set(0, 1.4, -14); W.scene.add(t);
  label('Farmhouse', 0, 5.2, -8.8, { scale: 0.8 });
}
function buildYard() {
  // garage shed 16..28 x -12..2
  for (const x of [16, 28]) for (const z of [-12, 2]) box(0.3, 4.2, 0.3, 0x777777, x, 2.1, z);
  box(13, 0.2, 15, 0x8d99a3, 22, 4.3, -5); box(12, 0.08, 14, 0x777066, 22, 0.08, -5);
  label('Garage – tractor', 22, 5.4, -12, { scale: 0.7 });
  box(4, 1.6, 0.4, 0x5d4037, 26.5, 0.8, 1.2); W.anchors.rack = { x: 26.5, z: -0.2, name: 'Implement rack' };
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1, 12), mat(0x1565c0)); drum.position.set(17.2, 0.5, 1); W.scene.add(drum);
  W.anchors.diesel = { x: 17.6, z: 0, name: 'Diesel drum' };
  // stores -27..-17
  walls(-27, -6, -17, 6, 3, 0xe0d3b8, { e: [-3, 3] }); box(10.5, 0.25, 12.5, 0x9e8f75, -22, 3.1, 0);
  label('Input store | Produce store', -22, 4.5, 0, { scale: 0.7 });
  W.anchors.store = { x: -16, z: 0, name: 'Stores' };
  W.ffbHeap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.4, 10), mat(0xb5401e)); W.ffbHeap.position.set(-22, 0.7, 3); W.scene.add(W.ffbHeap);
  W.fruitCrates = box(2, 0.6, 1.2, 0xd4a017, -22, 0.3, -3);
  // water tank + cattle shed
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.4, 16), mat(0x222222)); tank.position.set(-6, 7, -12); W.scene.add(tank);
  for (const [x, z] of [[-7, -13], [-5, -13], [-7, -11], [-5, -11]]) box(0.25, 5.8, 0.25, 0x999999, x, 2.9, z);
  box(10, 0.2, 6, 0x6d5a3f, -24, 3, -20); for (const x of [-29, -19]) for (const z of [-23, -17]) box(0.25, 3, 0.25, 0x6d5a3f, x, 1.5, z);
  for (const x of [-26, -22]) { const cow = new THREE.Group(); box(1.8, 1, 0.7, 0xf2efe8, 0, 1.1, 0, cow); box(0.5, 0.5, 0.5, 0xf2efe8, 1.1, 1.5, 0, cow); for (const dx of [-0.7, 0.7]) for (const dz of [-0.25, 0.25]) box(0.15, 0.6, 0.15, 0xe0dcd2, dx, 0.3, dz, cow); cow.position.set(x, 0, -20); W.scene.add(cow); }
  label('Cattle shed', -24, 4.2, -20, { scale: 0.6 });
}
function buildPumpHouses() {
  W.pumpLamps = {}; W.cisterns = {};
  const ph = (id, x, z, name) => {
    walls(x - 2.5, z - 2, x + 2.5, z + 2, 2.8, 0xd8ccb0, { s: [x] }); box(5.6, 0.2, 4.6, 0x7d8a92, x, 2.9, z);
    box(1, 1.2, 0.2, 0x37474f, x - 1.4, 1.3, z - 2.2);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0x333333 })); lamp.position.set(x - 1.4, 2.05, z - 2.3); W.scene.add(lamp); W.pumpLamps[id] = lamp;
    const cis = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 16, 1, true), mat(0x9e9e9e, { side: THREE.DoubleSide })); cis.position.set(x + 4.5, 0.5, z); W.scene.add(cis);
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.35, 16), mat(0x4f8fc0)); water.rotation.x = -Math.PI / 2; water.position.set(x + 4.5, 0.1, z); W.scene.add(water); W.cisterns[id] = water;
    label(name, x, 4.3, z, { scale: 0.7 });
    W.anchors[`pump_${id}`] = { x: x - 1.4, z: z - 3.2, name };
  };
  ph('palm', 190, 60, 'Oil palm pump house'); ph('mos', 172, -6, 'Mosambi pump house');
  // transformer + poles
  box(1.2, 1.6, 1, 0x607d8b, 160, 3.2, -60); box(0.3, 4, 0.3, 0x8d8d8d, 159.4, 2, -60); box(0.3, 4, 0.3, 0x8d8d8d, 160.6, 2, -60);
  for (let i = 0; i < 9; i++) box(0.2, 7, 0.2, 0x8d8d8d, -30 + i * 40, 3.5, -67);
}
function shop(name, x, z, w, d, c, anchorId, side) {
  const zz = side > 0 ? z : z; walls(x - w / 2, zz - d / 2, x + w / 2, zz + d / 2, 4, c, side > 0 ? { s: [x] } : { n: [x] });
  box(w + 0.6, 0.3, d + 0.6, 0x8b6f4e, x, 4.1, zz); label(name, x, 5.6, zz + (side > 0 ? -d / 2 : d / 2), { scale: 0.8 });
  W.anchors[anchorId] = { x, z: zz + (side > 0 ? -d / 2 - 1.5 : d / 2 + 1.5), name };
}
function buildVillage() {
  // north side of the road (z > -64) entrances face south; south side entrances face north
  shop('Fruit Centre (Mosambi)', 345, -50, 12, 10, 0xf4d58d, 'fruit', 1);
  shop('Oil Palm Collection Centre', 368, -50, 12, 10, 0xc8e6c9, 'opc', 1);
  shop('Market Yard (grain)', 392, -50, 14, 10, 0xffe0b2, 'yard', 1);
  shop('Fertilizer & Seeds', 414, -50, 10, 9, 0xb3e5fc, 'fert', 1);
  shop('Tractor Dealership', 345, -79, 14, 10, 0xffcdd2, 'dealer', -1);
  shop('Grameen Bank', 368, -79, 11, 9, 0xd1c4e9, 'bank', -1);
  shop('Labour Adda', 390, -79, 10, 8, 0xd7ccc8, 'labour', -1);
  shop('Fuel Station', 412, -79, 10, 8, 0xfff59d, 'fuel', -1);
  shop('Kirana Store', 432, -79, 9, 8, 0xc5e1a5, 'kirana', -1);
  // temple
  box(6, 3, 6, 0xf5f0e6, 455, 1.5, -48); const sh = new THREE.Mesh(new THREE.ConeGeometry(2.6, 6, 4), mat(0xe8a33d)); sh.position.set(455, 6, -48); sh.rotation.y = Math.PI / 4; W.scene.add(sh);
  label('Temple', 455, 10, -48, { scale: 0.7 });
  // houses
  const cols = [0xf8bbd0, 0xb2dfdb, 0xfff9c4, 0xe1bee7, 0xffccbc, 0xdcedc8];
  for (let i = 0; i < 18; i++) { const x = 440 + (i % 6) * 12, z = i < 6 ? -30 : i < 12 ? -100 : -118; box(8, 3.2, 7, cols[i % 6], x, 1.6, z); box(8.4, 0.3, 7.4, 0x9e9e9e, x, 3.3, z); }
  // banyan
  const by = new THREE.Mesh(new THREE.SphereGeometry(7, 12, 8), mat(0x356b2a)); by.scale.y = 0.6; by.position.set(470, 8, -66 + 12); W.scene.add(by);
  box(1.4, 6, 1.4, 0x5d4037, 470, 3, -54); label('Village – Ramapuram', 330, 7, -64, { scale: 1.2 });
}
function buildNature(q) {
  const g = new THREE.IcosahedronGeometry(1, 1), tg = new THREE.CylinderGeometry(0.3, 0.45, 1, 6);
  const spots = []; const rnd = mulberry(7);
  for (let i = 0; i < (q > 0 ? 160 : 90); i++) {
    const x = -330 + rnd() * 900, z = -330 + rnd() * 620;
    const inside = (x > -40 && x < 225 && z > -60 && z < 250) || (x > -240 && x < 5 && z < -60 && z > -215) || (x > 320 && x < 520 && z > -130 && z < -20) || (x > -32 && x < 35 && z > -30 && z < 15);
    if (inside || Math.abs(z + 64) < 8 || Math.abs(z + 207) < 6) continue; spots.push([x, z, 3 + rnd() * 4]);
  }
  const crowns = new THREE.InstancedMesh(g, mat(0x4a7a33), spots.length), trunks = new THREE.InstancedMesh(tg, mat(0x5d4532), spots.length);
  const m = new THREE.Matrix4(), c = new THREE.Color();
  spots.forEach(([x, z, s], i) => { m.compose(new THREE.Vector3(x, s * 1.3, z), new THREE.Quaternion(), new THREE.Vector3(s, s * 0.8, s)); crowns.setMatrixAt(i, m); c.setHSL(0.27 + rnd() * 0.06, 0.4, 0.28 + rnd() * 0.1); crowns.setColorAt(i, c); m.compose(new THREE.Vector3(x, s * 0.5, z), new THREE.Quaternion(), new THREE.Vector3(s * 0.5, s, s * 0.5)); trunks.setMatrixAt(i, m); });
  W.scene.add(crowns, trunks);
  // granite tors
  const rg = new THREE.DodecahedronGeometry(1, 0);
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(rg, mat(0x9e968c)); const s = 2 + rnd() * 6; r.scale.set(s, s * 0.7, s); r.position.set(-300 + rnd() * 250, s * 0.4, 260 + rnd() * 80); W.scene.add(r); }
  // hills on horizon
  for (let i = 0; i < 10; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(60 + rnd() * 60, 30 + rnd() * 40, 7), mat(0x7a7d5a)); h.position.set(-500 + i * 130, 10, 480 + rnd() * 80); W.scene.add(h); }
}
function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ------------------------------------------------------------------ trees */
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3(), tmpC = new THREE.Color();
const FRUIT_PER_TREE = 10;
function buildMosambi() {
  const n = S.mos.length;
  W.mosCanopy = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat(0xffffff), n);
  W.mosTrunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 1, 6), mat(0x6d4c33), n);
  W.mosBasin = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12), mat(0xffffff), n);
  W.mosFruit = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.11, 0), mat(0xffffff), n * FRUIT_PER_TREE);
  W.mosFlower = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.07, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), n * 8);
  W.scene.add(W.mosCanopy, W.mosTrunk, W.mosBasin, W.mosFruit, W.mosFlower);
  updateMosambi(true);
}
export function updateMosambi(full) {
  const rnd = mulberry(11); let fi = 0, fl = 0;
  S.mos.forEach((t, i) => {
    const s = 0.9 + Math.min(1.6, t.age / 365 / 4) * 0.9, h = 1.0;
    if (full) {
      tmpM.compose(tmpV.set(t.x, h * 0.5, t.z), tmpQ.identity(), tmpS.set(1, h, 1)); W.mosTrunk.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(t.x, h + s * 0.7, t.z), tmpQ.identity(), tmpS.set(s, s * 0.85, s)); W.mosCanopy.setMatrixAt(i, tmpM);
      tmpQ.setFromAxisAngle(tmpV.set(1, 0, 0), -Math.PI / 2); tmpM.compose(tmpV.set(t.x, 0.05, t.z), tmpQ, tmpS.set(1.3, 1.3, 1)); W.mosBasin.setMatrixAt(i, tmpM);
    }
    const hh = t.health / 100, dry = t.moisture < 0.25;
    tmpC.setRGB(0.16 + (1 - hh) * 0.45 + (dry ? 0.08 : 0), 0.36 + hh * 0.2 - (dry ? 0.06 : 0), 0.12 + (1 - hh) * 0.05); W.mosCanopy.setColorAt(i, tmpC);
    tmpC.setRGB(t.moisture > 0.55 ? 0.33 : 0.55, t.moisture > 0.55 ? 0.22 : 0.33, t.moisture > 0.55 ? 0.14 : 0.2).lerp(new THREE.Color(0.35, 0.5, 0.2), Math.min(1, t.weeds / 80)); W.mosBasin.setColorAt(i, tmpC);
    if (mosHasFruit(t)) {
      const k = Math.min(FRUIT_PER_TREE, Math.ceil(t.fruits / 60)); const ripe = mosCanHarvest(t);
      for (let j = 0; j < k; j++) {
        const a = rnd() * Math.PI * 2, e = rnd() * 1.2 - 0.3, sc = 0.6 + Math.min(1, t.fw / 220) * 1.0;
        tmpM.compose(tmpV.set(t.x + Math.cos(a) * s * Math.cos(e) * 0.98, h + s * 0.7 + Math.sin(e) * s * 0.8, t.z + Math.sin(a) * s * Math.cos(e) * 0.98), tmpQ.identity(), tmpS.set(sc, sc, sc));
        W.mosFruit.setMatrixAt(fi, tmpM); W.mosFruit.setColorAt(fi, tmpC.set(ripe ? 0xd8c33a : 0x6f9a2a)); fi++;
      }
    } else if (t.stage === 1) {
      for (let j = 0; j < 8; j++) { const a = rnd() * 6.28, e = rnd(); tmpM.compose(tmpV.set(t.x + Math.cos(a) * s, h + s * 0.7 + e * s * 0.6, t.z + Math.sin(a) * s), tmpQ.identity(), tmpS.set(1, 1, 1)); W.mosFlower.setMatrixAt(fl++, tmpM); }
    }
  });
  W.mosFruit.count = fi; W.mosFlower.count = fl;
  for (const m of [W.mosCanopy, W.mosBasin, W.mosFruit]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  W.mosTrunk.instanceMatrix.needsUpdate = true; W.mosFlower.instanceMatrix.needsUpdate = true;
}
function frondGeometry() {
  const parts = [];
  for (let i = 0; i < 12; i++) {
    const g = new THREE.PlaneGeometry(0.7, 3.6, 1, 4); g.translate(0, 1.8, 0);
    const pos = g.attributes.position; for (let v = 0; v < pos.count; v++) { const y = pos.getY(v); pos.setZ(v, -0.12 * y * y); }
    g.rotateX(-Math.PI / 2 + (i % 2 ? 0.55 : 0.25)); g.rotateY((i / 12) * Math.PI * 2);
    parts.push(g);
  }
  return mergeGeometries(parts);
}
function buildPalms() {
  const n = S.palms.length;
  W.palmTrunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.45, 1, 7), mat(0x5b4a3a), n);
  W.palmCrown = new THREE.InstancedMesh(frondGeometry(), mat(0xffffff, { side: THREE.DoubleSide }), n);
  W.palmBunch = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.35, 0), mat(0xffffff), n * 3);
  W.palmBasin = new THREE.InstancedMesh(new THREE.CircleGeometry(1.8, 12), mat(0xffffff), n);
  W.scene.add(W.palmTrunk, W.palmCrown, W.palmBunch, W.palmBasin);
  updatePalms(true);
}
export function updatePalms(full) {
  let bi = 0;
  S.palms.forEach((p, i) => {
    const age = p.age / 365, th = 0.6 + Math.max(0, age - 2) * 0.55, sc = 0.8 + Math.min(1.4, age / 5);
    const rot = ((i * 2654435761) % 360) * Math.PI / 180;
    if (full) {
      tmpM.compose(tmpV.set(p.x, th / 2, p.z), tmpQ.identity(), tmpS.set(1, th, 1)); W.palmTrunk.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(p.x, th, p.z), tmpQ.setFromAxisAngle(tmpS.set(0, 1, 0), rot), tmpS.set(sc, sc, sc)); W.palmCrown.setMatrixAt(i, tmpM);
      tmpQ.setFromAxisAngle(tmpV.set(1, 0, 0), -Math.PI / 2); tmpM.compose(tmpV.set(p.x, 0.05, p.z), tmpQ, tmpS.set(1, 1, 1)); W.palmBasin.setMatrixAt(i, tmpM);
    }
    const hh = p.health / 100; tmpC.setRGB(0.18 + (1 - hh) * 0.45, 0.4 + hh * 0.15, 0.12); W.palmCrown.setColorAt(i, tmpC);
    tmpC.setRGB(p.moisture > 0.55 ? 0.2 : 0.36, p.moisture > 0.55 ? 0.17 : 0.3, 0.14).lerp(new THREE.Color(0.35, 0.5, 0.2), Math.min(1, p.weeds / 80)); W.palmBasin.setColorAt(i, tmpC);
    const show = [...p.ripe.map(() => 1), ...p.bunches.filter(b => b > 90).map(() => 0)].slice(0, 3);
    show.forEach((ripe, j) => { const a = rot + j * 2.1; tmpM.compose(tmpV.set(p.x + Math.cos(a) * 0.55, th - 0.1, p.z + Math.sin(a) * 0.55), tmpQ.identity(), tmpS.set(1, 1.2, 1)); W.palmBunch.setMatrixAt(bi, tmpM); W.palmBunch.setColorAt(bi, tmpC.set(ripe ? 0xd2451e : 0x2b2b22)); bi++; });
  });
  W.palmBunch.count = bi;
  for (const m of [W.palmCrown, W.palmBasin, W.palmBunch]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  W.palmTrunk.instanceMatrix.needsUpdate = true;
}

/* ------------------------------------------------------------------ plots */
function buildPlots() {
  W.plotTiles = []; W.plotCrops = []; W.plotBoards = []; W.plotFlood = [];
  const tile = PLOT_SIZE / 8;
  S.plots.forEach((p, i) => {
    const tiles = new THREE.InstancedMesh(new THREE.PlaneGeometry(tile * 0.98, tile * 0.98).rotateX(-Math.PI / 2), mat(0xffffff, { map: noiseTex(0xffffff, 0.12, 64, 1, 6) }), 64);
    const crops = new THREE.InstancedMesh(new THREE.BoxGeometry(tile * 0.85, 1, tile * 0.85), mat(0xffffff, { map: noiseTex(0xffffff, 0.25, 64, 1, 10) }), 64);
    for (let k = 0; k < 64; k++) { const cx = k % 8, cz = Math.floor(k / 8); tmpM.makeTranslation(p.x + (cx + 0.5) * tile, 0.05, p.z + (cz + 0.5) * tile); tiles.setMatrixAt(k, tmpM); }
    W.scene.add(tiles, crops); W.plotTiles.push(tiles); W.plotCrops.push(crops);
    const fl = plane(PLOT_SIZE, PLOT_SIZE, mat(0x5b8fb5, { transparent: true, opacity: 0.45 }), p.x + PLOT_SIZE / 2, p.z + PLOT_SIZE / 2, 0.12); fl.visible = false; W.plotFlood.push(fl);
    // bunds
    box(PLOT_SIZE + 2, 0.4, 1, 0x8d7a55, p.x + PLOT_SIZE / 2, 0.2, p.z - 1); box(1, 0.4, PLOT_SIZE + 2, 0x8d7a55, p.x - 1, 0.2, p.z + PLOT_SIZE / 2);
    W.plotBoards.push(label(p.id, p.x + 4, 2.6, p.z + 2, { scale: 0.7 }));
    box(0.2, 2, 0.2, 0x5d4037, p.x + 4, 1, p.z + 2);
    const gx = p.x + PLOT_SIZE / 2, gz = p.z + 1.5; box(1.4, 1, 0.3, 0x546e7a, gx, 0.5, gz - 2.8);
    W.anchors[`gate_${i}`] = { x: gx, z: gz, name: `Canal gate ${p.id}` };
  });
  updatePlots();
}
export function updatePlots() {
  const tile = PLOT_SIZE / 8;
  S.plots.forEach((p, i) => {
    const tiles = W.plotTiles[i], crops = W.plotCrops[i]; let cn = 0;
    const wet = Math.min(1, p.moisture);
    for (let k = 0; k < 64; k++) {
      const til = p.tilled[k] || p.stage === 'Growing' || p.stage === 'Ready';
      if (til) tmpC.setRGB(0.36 - wet * 0.16, 0.26 - wet * 0.11, 0.17 - wet * 0.06); else tmpC.setRGB(0.55 - wet * 0.1, 0.5 - wet * 0.08, 0.3).lerp(new THREE.Color(0.38, 0.5, 0.22), Math.min(1, p.weeds / 90));
      tiles.setColorAt(k, tmpC);
      if (p.stage === 'Growing' || p.stage === 'Ready') {
        const cx = k % 8, cz = Math.floor(k / 8), hgt = 0.1 + p.growth * (p.crop === 'maize' ? 2.2 : p.crop === 'cotton' ? 1.3 : 0.9);
        tmpM.compose(tmpV.set(p.x + (cx + 0.5) * tile, hgt / 2 + 0.05, p.z + (cz + 0.5) * tile), tmpQ.identity(), tmpS.set(1, hgt, 1)); crops.setMatrixAt(cn, tmpM);
        const c = new THREE.Color(CROPS[p.crop].color); if (p.stage === 'Ready') c.lerp(new THREE.Color(0xd4b04a), 0.7); c.lerp(new THREE.Color(0x9c8a4a), (1 - p.health / 100) * 0.6);
        crops.setColorAt(cn++, c);
      }
    }
    crops.count = cn; tiles.instanceColor.needsUpdate = true; crops.instanceMatrix.needsUpdate = true; if (crops.instanceColor) crops.instanceColor.needsUpdate = true;
    W.plotFlood[i].visible = p.moisture > 1.0 || (p.gate && canalFlowing());
  });
}

/* ------------------------------------------------------------------ tractor, player */
function buildTractor() {
  const t = new THREE.Group(), red = mat(0xc62828), blk = mat(0x222222);
  box(1.4, 1, 2.6, red, 0, 1.15, 0.4, t); box(1.5, 0.25, 1.2, red, 0, 1.6, -0.9, t); box(0.9, 0.9, 0.12, mat(0x99c2e0, { transparent: true, opacity: 0.5 }), 0, 2.2, -0.35, t);
  box(1.6, 0.12, 1.5, red, 0, 2.75, -0.9, t); for (const x of [-0.7, 0.7]) box(0.08, 1.2, 0.08, blk, x, 2.15, -0.25, t);
  box(0.7, 0.7, 0.7, mat(0x3e2723), 0, 1.8, -1.2, t); // seat
  const wh = (r, w, x, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 14), blk); m.rotation.z = Math.PI / 2; m.position.set(x, r, z); t.add(m); return m; };
  t.userData.wheels = [wh(0.85, 0.5, -0.95, -1.0), wh(0.85, 0.5, 0.95, -1.0), wh(0.45, 0.3, -0.75, 1.4), wh(0.45, 0.3, 0.75, 1.4)];
  const rot = new THREE.Group(); box(2.2, 0.6, 0.7, mat(0xef6c00), 0, 0, 0, rot); rot.position.set(0, 0.6, -2.4); rot.visible = false; t.add(rot); t.userData.rotavator = rot;
  const trl = new THREE.Group(); box(2, 0.8, 3, mat(0x1e5e8a), 0, 0.9, 0, trl); box(0.1, 0.1, 1.5, blk, 0, 0.6, 2, trl); const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.3, 12), blk); tw.rotation.z = Math.PI / 2; tw.position.y = 0.45; trl.add(tw);
  trl.position.set(0, 0, -4); trl.visible = false; t.add(trl); t.userData.trailer = trl;
  const cargo = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.6, 8), mat(0xb5401e)); cargo.position.set(0, 1.5, 0); cargo.visible = false; trl.add(cargo); t.userData.cargo = cargo;
  W.tractor = t; W.scene.add(t);
  // parked rotavator at rack (visible when owned and not hitched)
  W.parkedRot = box(2.2, 0.6, 0.7, mat(0xef6c00), 25.2, 0.35, -2.2); W.parkedRot.visible = false;
}
function buildPlayer() {
  const p = new THREE.Group();
  W.shirt = mat(0xf5f5f5); const skin = mat(0x9c6b45), dhoti = mat(0xfaf6ea);
  box(0.55, 0.65, 0.32, W.shirt, 0, 1.25, 0, p); const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), skin); head.position.y = 1.75; p.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x111111)); hair.position.y = 1.77; p.add(hair);
  const limb = (w, h, c, x, y) => { const g = new THREE.Group(); box(w, h, w, c, 0, -h / 2, 0, g); g.position.set(x, y, 0); p.add(g); return g; };
  p.userData.legs = [limb(0.18, 0.88, dhoti, -0.13, 0.9), limb(0.18, 0.88, dhoti, 0.13, 0.9)];
  p.userData.arms = [limb(0.13, 0.62, skin, -0.36, 1.55), limb(0.13, 0.62, skin, 0.36, 1.55)];
  W.player = p; W.scene.add(p);
  W.ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.35, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.85 })); W.ring.visible = false; W.scene.add(W.ring);
}
export const OUTFITS = [0xf5f5f5, 0x1e88e5, 0x43a047, 0xfdd835, 0x8e24aa];
function buildRain() {
  const n = 2500, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - 0.5) * 80; a[i * 3 + 1] = Math.random() * 40; a[i * 3 + 2] = (Math.random() - 0.5) * 80; }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  W.rain = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xaac4dd, size: 0.12, transparent: true, opacity: 0.7 })); W.rain.visible = false; W.scene.add(W.rain);
}

/* ------------------------------------------------------------------ per-frame environment */
const skyDay = new THREE.Color(0x9cc8e8), skyNight = new THREE.Color(0x1a2840), skyDusk = new THREE.Color(0xf0a060), skyRain = new THREE.Color(0x7d8a96);
export function updateEnvironment(dt, focus, raining) {
  const { doy } = dateOf(day()), st = sunTimes(doy), h = hourF();
  const dayF = clampN((h - st.rise + 0.6) / 1.2, 0, 1) * clampN((st.set + 0.6 - h) / 1.2, 0, 1);
  const ang = ((h - st.rise) / (st.set - st.rise)) * Math.PI;
  W.sun.position.set(focus.x + Math.cos(ang) * 120, Math.max(8, Math.sin(ang) * 160), focus.z - 50);
  W.sun.target.position.set(focus.x, 0, focus.z);
  const cloud = S.weather.cloud;
  W.sun.intensity = (0.35 + 1.7 * dayF) * (1 - cloud * 0.5);
  W.hemi.intensity = 0.55 + 0.75 * dayF;
  const dusk = Math.max(0, 1 - Math.abs(h - st.set) / 0.9, 1 - Math.abs(h - st.rise) / 0.9) * 0.6;
  const c = skyNight.clone().lerp(skyDay, dayF).lerp(skyDusk, dusk * dayF).lerp(skyRain, cloud * 0.6 * dayF);
  W.scene.background.copy(c); W.scene.fog.color.copy(c);
  W.rain.visible = raining;
  if (raining) { W.rain.position.set(focus.x, 0, focus.z); const a = W.rain.geometry.attributes.position.array; for (let i = 1; i < a.length; i += 3) { a[i] -= dt * 28; if (a[i] < 0) a[i] += 40; } W.rain.geometry.attributes.position.needsUpdate = true; }
  for (const id of ['palm', 'mos']) {
    const run = pumpRunning(id), pm = S.pumps[id];
    W.pumpLamps[id].material.color.set(pm.broken ? 0xff3030 : run ? 0x30ff60 : 0x333333);
    const w = W.cisterns[id]; w.position.y = run ? 0.75 + Math.sin(performance.now() / 300) * 0.03 : Math.max(0.1, w.position.y - dt * 0.05);
  }
  W.canalWater.material.opacity = canalFlowing() ? 0.9 : 0.25;
  return dayF;
}
const clampN = (v, a, b) => (v < a ? a : v > b ? b : v);
