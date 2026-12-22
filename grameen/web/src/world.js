// Procedural 3D world for GRAMEEN (Three.js). Coordinates match the Unity build (metres, +z north).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { S, PLOT_SIZE, mosHasFruit, mosCanHarvest, CROPS, sunTimes, dateOf, day, hourF, pumpRunning, canalFlowing } from './sim.js';
import { makePerson } from './chars.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const W = { anchors: {}, roofs: [] };
const MC = {};
const mat = (c, o) => { if (!o) return MC[c] || (MC[c] = new THREE.MeshLambertMaterial({ color: c })); return new THREE.MeshLambertMaterial({ color: c, ...o }); };
let SH = 1; // shadow level 0 none, 1 medium, 2 high
function add(m, parent = W.scene, cast = true, recv = true) { if (SH && cast) m.castShadow = true; if (SH && recv) m.receiveShadow = true; parent.add(m); return m; }
const box = (w, h, d, c, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'number' ? mat(c) : c); m.position.set(x, y, z); return add(m, parent); };
function cyl(r0, r1, h, c, x, y, z, seg = 10, parent) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'number' ? mat(c) : c); m.position.set(x, y, z); return add(m, parent); }
function plane(w, d, c, x, z, y = 0.02, parent) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof c === 'number' ? mat(c) : c); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return add(m, parent, false, true); }
function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rnd = mulberry(1234);

/* ------------------------------------------------------------------ canvas textures */
function canvasTex(w, h, draw, rep = 1, alpha = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 4; if (alpha) t.premultiplyAlpha = false; return t;
}
function speckle(g, w, h, base, cols, n, rmax) { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(Math.random() * cols.length)]; const r = Math.random() * rmax + 0.5; g.globalAlpha = 0.25 + Math.random() * 0.5; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, r, r * (0.4 + Math.random()), Math.random() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; }
const TEX = {};
function makeTextures() {
  TEX.ground = canvasTex(512, 512, (g, w, h) => { speckle(g, w, h, '#9b8a56', ['#8a7a45', '#a89660', '#7d7a40', '#b3a070', '#6f7a3a', '#8b6d45'], 9000, 6); }, 140);
  TEX.black = canvasTex(256, 256, (g, w, h) => speckle(g, w, h, '#4a4036', ['#3a322a', '#55493c', '#5d5a3a', '#433a30'], 5000, 4), 40);
  TEX.red = canvasTex(256, 256, (g, w, h) => speckle(g, w, h, '#9a4f30', ['#8a4026', '#a85b38', '#b06a45', '#7a3c22', '#8a7a45'], 5000, 4), 30);
  TEX.road = canvasTex(256, 256, (g, w, h) => speckle(g, w, h, '#58534d', ['#4a4642', '#64605a', '#3e3a36'], 4000, 2), 1);
  TEX.murram = canvasTex(128, 128, (g, w, h) => speckle(g, w, h, '#a8764a', ['#b8875a', '#94643c', '#c49a6c'], 1500, 3), 1);
  TEX.furrow = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, y + 4, w, 2); } for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.2})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }, 1);
  TEX.grassTile = canvasTex(128, 128, (g, w, h) => { speckle(g, w, h, '#ffffff', ['#c8d8a0', '#e8e0b0', '#b0c890', '#f0ecd0'], 900, 3); }, 1);
  TEX.tyre = canvasTex(64, 128, (g, w, h) => { g.fillStyle = '#1e1e1e'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3a3a'; for (let i = 0; i < 16; i++) { g.save(); g.translate(w / 2, i * 8 + 4); g.rotate(i % 2 ? 0.5 : -0.5); g.fillRect(-26, -2, 26, 4); g.restore(); } });
  TEX.calendar = canvasTex(128, 180, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c62828'; g.fillRect(0, 0, w, 56); g.fillStyle = '#ffeb3b'; g.beginPath(); g.arc(w / 2, 28, 18, 0, 7); g.fill(); g.fillStyle = '#333';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(8 + c * 16.5, 70 + r * 21, 11, 11); g.fillStyle = '#c62828'; g.fillRect(8, 70, 11, 95); });
  TEX.floor = canvasTex(256, 256, (g, w, h) => { // Shahabad / red-oxide style floor tiles
    const n = 4, t = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (i + j) % 2; speckle(g, 0, 0, v ? '#b5563a' : '#d9c7a4', [], 0, 0); g.fillStyle = v ? '#b5563a' : '#dccbaa'; g.fillRect(i * t, j * t, t, t); for (let k = 0; k < 120; k++) { g.fillStyle = v ? 'rgba(90,30,20,.18)' : 'rgba(120,100,70,.15)'; g.fillRect(i * t + Math.random() * t, j * t + Math.random() * t, 2, 2); } }
    g.strokeStyle = '#7d6a55'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * t, 0); g.lineTo(i * t, h); g.moveTo(0, i * t); g.lineTo(w, i * t); g.stroke(); } }, 6);
  TEX.plaster = canvasTex(128, 128, (g, w, h) => speckle(g, w, h, '#ffffff', ['#f0ece4', '#e4ddd2', '#faf8f2'], 600, 5), 1);
  TEX.tiles = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#b5482c'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = '#8a3220'; g.fillRect(0, y + 13, w, 3); for (let x = (y / 16) % 2 ? 0 : 8; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y, 2, 13); g.fillStyle = 'rgba(255,190,150,.15)'; g.fillRect(x + 3, y + 2, 9, 4); } } }, 1);
  TEX.water = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#3c7aa0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(200,230,255,${0.1 + Math.random() * 0.2})`; g.beginPath(); const x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 2, x + 12, y); g.stroke(); } }, 1);
  TEX.leaf = canvasTex(128, 128, (g, w, h) => speckle(g, w, h, '#ffffff', ['#c6dcb0', '#8fb070', '#a8c890', '#dfe8c8', '#7a9a60'], 2500, 4), 2);
  TEX.trunk = canvasTex(64, 128, (g, w, h) => { g.fillStyle = '#6b5a45'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 14) for (let x = (y / 14) % 2 ? 0 : 8; x < w; x += 16) { g.fillStyle = '#4a3c2e'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 12); g.lineTo(x + 16, y); g.fill(); g.fillStyle = '#857058'; g.fillRect(x + 4, y + 2, 8, 3); } }, 1);
  TEX.frond = canvasTex(128, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#d8e4b0'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
    for (let y = 10; y < h - 6; y += 7) { for (const s of [-1, 1]) { const len = (w / 2 - 4) * (0.55 + 0.45 * Math.sin((y / h) * Math.PI)); g.strokeStyle = `hsl(${88 + Math.random() * 16},${40 + Math.random() * 15}%,${62 + Math.random() * 14}%)`; g.lineWidth = 3 + Math.random() * 1.5; g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + s * len * 0.5, y + 4, w / 2 + s * len, y + 14 + Math.random() * 6); g.stroke(); } }
  }, 1, true);
  TEX.grassBlade = canvasTex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const x = 8 + Math.random() * 48; g.strokeStyle = `hsl(${55 + Math.random() * 35},${30 + Math.random() * 20}%,${55 + Math.random() * 25}%)`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + (Math.random() - 0.5) * 10, h * 0.5, x + (Math.random() - 0.5) * 22, 4 + Math.random() * 20); g.stroke(); } }, 1, true);
  TEX.rangoli = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 4; const n = 7, s = w / (n + 1);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { g.beginPath(); g.arc(i * s, j * s, 3, 0, 7); g.fill(); }
    for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) if ((i + j) % 2) { g.beginPath(); g.ellipse((i + 0.5) * s, (j + 0.5) * s, s * 0.55, s * 0.3, Math.PI / 4 * ((i % 2) * 2 + 1), 0, 7); g.stroke(); }
    g.strokeStyle = '#e53935'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.18, 0, 7); g.stroke(); g.strokeStyle = '#fdd835'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.12, 0, 7); g.stroke(); g.strokeStyle = '#43a047'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, 7); g.stroke(); }, 1, true);
  TEX.cloud = canvasTex(128, 64, (g, w, h) => { for (let i = 0; i < 18; i++) { const x = 20 + Math.random() * 88, y = 22 + Math.random() * 22, r = 10 + Math.random() * 16; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, 1, true);
  const crop = (draw) => canvasTex(64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); draw(g, w, h); }, 1, true);
  const blades = (g, w, h, n, col, lw = 2) => { for (let i = 0; i < n; i++) { const x = 6 + Math.random() * 52; g.strokeStyle = col(); g.lineWidth = lw; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x, h * 0.4, x + (Math.random() - 0.5) * 30, Math.random() * 30); g.stroke(); } };
  TEX.paddy = crop((g, w, h) => { blades(g, w, h, 26, () => `hsl(${85 + Math.random() * 20},55%,${55 + Math.random() * 20}%)`); for (let i = 0; i < 6; i++) { g.fillStyle = '#efe2a0'; const x = 10 + Math.random() * 44; g.beginPath(); g.ellipse(x, 16 + Math.random() * 14, 3, 9, 0.4, 0, 7); g.fill(); } });
  TEX.maize = crop((g, w, h) => { for (let i = 0; i < 3; i++) { const x = 14 + i * 18; g.strokeStyle = '#b8d890'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, h); g.lineTo(x, 8); g.stroke(); for (let y = 30; y < h - 10; y += 18) for (const s of [-1, 1]) { g.strokeStyle = '#c8e0a0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * 14, y - 8, x + s * 22, y + 10); g.stroke(); } g.fillStyle = '#f0e6a0'; g.fillRect(x - 2, 2, 4, 10); } });
  TEX.groundnut = crop((g, w, h) => { for (let i = 0; i < 90; i++) { g.fillStyle = `hsl(${95 + Math.random() * 20},45%,${55 + Math.random() * 20}%)`; const x = 4 + Math.random() * 56, y = 60 + Math.random() * 66; g.beginPath(); g.ellipse(x, y, 4, 3, Math.random() * 3, 0, 7); g.fill(); } for (let i = 0; i < 6; i++) { g.fillStyle = '#ffd54f'; g.beginPath(); g.arc(8 + Math.random() * 48, 64 + Math.random() * 40, 2.5, 0, 7); g.fill(); } });
  TEX.cotton = crop((g, w, h) => { g.strokeStyle = '#8a7050'; g.lineWidth = 3; g.beginPath(); g.moveTo(32, h); g.lineTo(32, 20); g.stroke(); for (let i = 0; i < 70; i++) { g.fillStyle = `hsl(${100 + Math.random() * 20},40%,${50 + Math.random() * 18}%)`; g.beginPath(); g.ellipse(8 + Math.random() * 48, 12 + Math.random() * 100, 5, 4, Math.random() * 3, 0, 7); g.fill(); } for (let i = 0; i < 14; i++) { g.fillStyle = '#fafafa'; g.beginPath(); g.arc(8 + Math.random() * 48, 14 + Math.random() * 90, 4, 0, 7); g.fill(); } });
  TEX.tomato = crop((g, w, h) => { for (let i = 0; i < 80; i++) { g.fillStyle = `hsl(${100 + Math.random() * 25},45%,${42 + Math.random() * 18}%)`; g.beginPath(); g.ellipse(6 + Math.random() * 52, 40 + Math.random() * 86, 5, 3, Math.random() * 3, 0, 7); g.fill(); } for (let i = 0; i < 10; i++) { g.fillStyle = '#e53935'; g.beginPath(); g.arc(8 + Math.random() * 48, 60 + Math.random() * 56, 4, 0, 7); g.fill(); } });
}

/* ------------------------------------------------------------------ labels (English + Telugu) */
export function label(text, x, y, z, opts = {}) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), fs = 44, sub = opts.te;
  g.font = `bold ${fs}px sans-serif`; let w = g.measureText(text).width; if (sub) { g.font = `bold ${fs * 0.8}px "Noto Sans Telugu", sans-serif`; w = Math.max(w, g.measureText(sub).width); }
  c.width = Math.ceil(w) + 40; c.height = sub ? fs * 2 + 34 : fs + 26;
  g.fillStyle = opts.bg || 'rgba(30,22,10,0.8)'; g.beginPath(); g.roundRect(0, 0, c.width, c.height, 14); g.fill();
  g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = opts.fg || '#ffe9a8'; g.font = `bold ${fs}px sans-serif`; g.fillText(text, c.width / 2, fs / 2 + 14);
  if (sub) { g.font = `bold ${fs * 0.8}px "Noto Sans Telugu", sans-serif`; g.fillStyle = '#ffffff'; g.fillText(sub, c.width / 2, fs * 1.5 + 18); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, fog: true }));
  const sc = opts.scale || 1; s.scale.set((c.width / c.height) * (sub ? 2.6 : 1.6) * sc, (sub ? 2.6 : 1.6) * sc, 1); s.position.set(x, y, z);
  W.scene.add(s); return s;
}
/** Painted signboard on posts (a real board, not a floating label). */
function signboard(text, te, x, z, ry = 0, w = 4, col = '#1565c0') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200; const g = c.getContext('2d');
  g.fillStyle = col; g.fillRect(0, 0, 512, 200); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 184);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 58px sans-serif'; g.fillText(text, 256, te ? 70 : 100, 480);
  if (te) { g.font = 'bold 50px "Noto Sans Telugu", sans-serif'; g.fillStyle = '#ffeb3b'; g.fillText(te, 256, 145, 480); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const grp = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, w * 0.39, 0.08), [mat(0x777777), mat(0x777777), mat(0x777777), mat(0x777777), new THREE.MeshLambertMaterial({ map: t }), mat(0x555555)]);
  b.position.y = 2.2; add(b, grp); for (const sx of [-w / 2 + 0.2, w / 2 - 0.2]) cyl(0.06, 0.06, 2.2, 0x555555, sx, 1.1, -0.05, 6, grp);
  grp.position.set(x, 0, z); grp.rotation.y = ry; W.scene.add(grp); return { grp, canvas: c, tex: t, board: b };
}

/* ------------------------------------------------------------------ build */
export function buildWorld(canvas, quality) {
  SH = quality;
  const r = new THREE.WebGLRenderer({ canvas, antialias: quality > 0, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio, quality > 1 ? 2 : quality > 0 ? 1.5 : 1));
  r.setSize(window.innerWidth, window.innerHeight, false);
  r.outputColorSpace = THREE.SRGBColorSpace;
  // filmic tone mapping: rich highlights at noon, soft roll-off at sunset
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.18;
  if (SH) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; }
  W.renderer = r;
  W.quality = quality;
  const scene = (W.scene = new THREE.Scene());
  scene.fog = new THREE.Fog(0xc9d8e0, 70, quality > 0 ? 640 : 380);
  W.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.25, 1500);
  W.hemi = new THREE.HemisphereLight(0xdfefff, 0x8a6a40, 1.1); scene.add(W.hemi);
  W.sun = new THREE.DirectionalLight(0xfff1d6, 1.8); scene.add(W.sun); scene.add(W.sun.target);
  if (SH) { W.sun.castShadow = true; const s = W.sun.shadow; s.mapSize.set(2048, 2048); s.radius = quality > 1 ? 3 : 2; const e = quality > 1 ? 55 : 40; Object.assign(s.camera, { left: -e, right: e, top: e, bottom: -e, near: 10, far: 400 }); s.bias = -0.0008; s.normalBias = 0.04; }
  makeTextures();
  buildSky();
  buildHorizon(quality);
  if (quality > 1) buildPost();
  // ground + soils
  { const gg = new THREE.PlaneGeometry(2400, 2000, 160, 130), pos = gg.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), n = fbm(x * 0.012, y * 0.012), d = fbm(x * 0.05 + 7, y * 0.05 - 3);
      const dry = Math.min(1, Math.max(0, n * 1.6 - 0.25)); col[i * 3] = 0.86 + dry * 0.22 + d * 0.06; col[i * 3 + 1] = 0.9 + dry * 0.08 - d * 0.04; col[i * 3 + 2] = 0.8 - dry * 0.1; }
    gg.setAttribute('color', new THREE.BufferAttribute(col, 3)); const gm = new THREE.Mesh(gg, mat(0xffffff, { map: TEX.ground, vertexColors: true })); gm.rotation.x = -Math.PI / 2; gm.position.set(85, 0, -20); add(gm, W.scene, false, true); }
  plane(245, 190, mat(0xffffff, { map: TEX.black }), 97, 145, 0.03);
  plane(132, 100, mat(0xffffff, { map: TEX.red }), 105, -0.5, 0.03);
  const yard = mat(0xffffff, { map: TEX.murram }); yard.map = TEX.murram.clone(); yard.map.repeat.set(8, 2); yard.map.needsUpdate = true; plane(64, 15, yard, 2, -18.5, 0.04);
  buildRoads(); buildCanal();
  buildFarmhouse(); buildYard(); buildDetails(); buildLife(); buildPumpHouses(); buildIrrigation(); buildVillage(); buildNature(quality);
  buildMosambi(); buildPalms(); buildPlots(); buildTractor(); buildPlayer(); buildRain(); buildGrass(quality);
  label('Oil Palm – 10 acres', 95, 6, 50, { te: 'ఆయిల్ పామ్ తోట', scale: 0.9 });
  label('Mosambi – 3 acres', 105, 6, -50, { te: 'బత్తాయి తోట', scale: 0.9 });
  label('Leased land – 6 acres', -118, 6, -61, { te: 'కౌలు భూమి', scale: 0.9 });
  return W;
}

/** Smooth value noise for terrain and rock variation (0..1). */
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const h = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v; }
function fbm(x, y) { return vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.15; }

/* ------------------------------------------------------------------ Deccan horizon: granite tors and far ridges */
function buildHorizon(q) {
  // distant ridge ring, coloured each frame towards the horizon colour (aerial perspective)
  const seg = 160, R = 1050, g = new THREE.CylinderGeometry(R, R, 1, seg, 1, true), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { if (p.getY(i) > 0) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, 18 + fbm(a * 3 + 10, 1.7) * 95 + vnoise(a * 14, 3) * 18); } else p.setY(i, -5); }
  g.computeVertexNormals();
  W.ridgeMat = new THREE.MeshBasicMaterial({ color: 0x8a95a0, fog: false, side: THREE.BackSide });
  W.ridge = new THREE.Mesh(g, W.ridgeMat); W.ridge.renderOrder = -0.5; W.scene.add(W.ridge);
  const g2 = new THREE.CylinderGeometry(R * 0.82, R * 0.82, 1, seg, 1, true), p2 = g2.attributes.position;
  for (let i = 0; i < p2.count; i++) { if (p2.getY(i) > 0) { const a = Math.atan2(p2.getZ(i), p2.getX(i)); p2.setY(i, 6 + Math.max(0, fbm(a * 5 - 4, 9.3) - 0.35) * 120); } else p2.setY(i, -5); }
  W.ridge2Mat = new THREE.MeshBasicMaterial({ color: 0x6f7a72, fog: false, side: THREE.BackSide });
  W.ridge2 = new THREE.Mesh(g2, W.ridge2Mat); W.ridge2.renderOrder = -0.4; W.scene.add(W.ridge2);
  // granite tors: stacked, rounded boulders – the signature of the Telangana plateau
  const rg = new THREE.IcosahedronGeometry(1, 2), rp = rg.attributes.position;
  for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i), k = 1 + (vnoise(x * 2 + 5, z * 2 + y) - 0.5) * 0.28; rp.setXYZ(i, x * k, y * k * 0.82, z * k); }
  rg.computeVertexNormals();
  const tors = []; const r = mulberry(77);
  const far = (q > 0 ? 34 : 18);
  for (let i = 0; i < far; i++) { const a = r() * Math.PI * 2, d = 420 + r() * 230; tors.push([85 + Math.cos(a) * d, -20 + Math.sin(a) * d, 1.4 + r() * 1.6]); }
  for (const [x, z] of [[-300, 120], [-280, -280], [260, -260], [560, 60], [600, -220], [-60, 330], [300, 330]]) tors.push([x, z, 0.8 + r() * 0.6]);
  const n = tors.length * 9, inst = new THREE.InstancedMesh(rg, new THREE.MeshLambertMaterial({ color: 0xffffff }), n), m = new THREE.Matrix4(), c = new THREE.Color(), qq = new THREE.Quaternion(), e = new THREE.Euler();
  let k = 0;
  for (const [x, z, sc] of tors) {
    const cnt = 5 + Math.floor(r() * 5); let top = 0;
    for (let j = 0; j < cnt && k < n; j++) {
      const s = (j < 3 ? 6 + r() * 7 : 3 + r() * 5) * sc, ox = (r() - 0.5) * 14 * sc, oz = (r() - 0.5) * 14 * sc, y = j < 3 ? s * 0.55 : top + s * 0.6;
      if (j >= 3) top = y + s * 0.4; else top = Math.max(top, s * 1.1);
      m.compose(new THREE.Vector3(x + (j >= 3 ? ox * 0.3 : ox), y, z + (j >= 3 ? oz * 0.3 : oz)), qq.setFromEuler(e.set(r() * 0.5, r() * 6, r() * 0.5)), new THREE.Vector3(s * (0.9 + r() * 0.4), s, s * (0.9 + r() * 0.3)));
      inst.setMatrixAt(k, m); c.setHSL(0.06 + r() * 0.04, 0.1 + r() * 0.08, 0.5 + r() * 0.14); inst.setColorAt(k++, c);
    }
  }
  inst.count = k; add(inst, W.scene, true, true); inst.computeBoundingSphere();
}

/* ------------------------------------------------------------------ post-processing (High quality only) */
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, warmth: { value: 0.04 }, sat: { value: 1.1 }, contrast: { value: 1.06 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float warmth, sat, contrast; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat); col = (col - 0.18) * contrast + 0.18; col += vec3(warmth, warmth*0.4, -warmth*0.6) * l;
      gl_FragColor = vec4(max(col, 0.0), c.a); }`,
};
function buildPost() {
  const r = W.renderer, size = r.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const comp = new EffectComposer(r, rt);
  comp.addPass(new RenderPass(W.scene, W.camera));
  W.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.22, 0.6, 0.92); comp.addPass(W.bloom);
  W.grade = new ShaderPass(GradeShader); comp.addPass(W.grade);
  comp.addPass(new OutputPass());
  W.composer = comp;
}
/** Draw one frame (through the composer on High quality). */
export function renderWorld() { if (W.composer) W.composer.render(); else W.renderer.render(W.scene, W.camera); }
export function resizeWorld(w, h) { W.camera.aspect = w / h; W.camera.updateProjectionMatrix(); W.renderer.setSize(w, h, false); if (W.composer) { W.composer.setPixelRatio(W.renderer.getPixelRatio()); W.composer.setSize(w, h); } }

/* ------------------------------------------------------------------ village life: cattle egrets and butterflies */
function buildLife() {
  W.egrets = [];
  const white = mat(0xf7f5ee), beak = mat(0xe0a020), leg = mat(0x333333);
  const spots = [[-22, -22], [-18, -24], [-27, -21], [-110, -30], [-104, -36], [-160, -95], [-150, -100], [-60, -120]];
  for (const [x, z] of spots) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), white); body.scale.set(1, 0.8, 1.7); body.position.y = 0.42; add(body, g);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.26, 5), white); neck.position.set(0, 0.6, 0.18); neck.rotation.x = 0.5; add(neck, g, false);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), white); head.position.set(0, 0.72, 0.26); add(head, g, false);
    const b = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.14, 4), beak); b.rotation.x = Math.PI / 2; b.position.set(0, 0.71, 0.36); g.add(b);
    for (const sx of [-0.05, 0.05]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.32, 3), leg); l.position.set(sx, 0.16, 0); g.add(l); }
    g.position.set(x, 0, z); g.rotation.y = rnd() * 6; g.userData = { hx: x, hz: z, t: rnd() * 10, head, neck };
    W.scene.add(g); W.egrets.push(g);
  }
  W.butterflies = [];
  const wingG = new THREE.PlaneGeometry(0.12, 0.09); wingG.translate(0.06, 0, 0);
  for (let i = 0; i < 10; i++) {
    const col = [0xffb300, 0xffffff, 0x4fc3f7, 0xff7043, 0xfff176][i % 5], m = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const g = new THREE.Group(), l = new THREE.Mesh(wingG, m), r2 = new THREE.Mesh(wingG, m); r2.rotation.y = Math.PI; g.add(l, r2);
    const home = i < 5 ? [4 + rnd() * 10, 6 + rnd() * 6] : [70 + rnd() * 40, -60 + rnd() * 30];
    g.userData = { home, ph: rnd() * 10, l, r: r2 }; W.scene.add(g); W.butterflies.push(g);
  }
}
function updateLife(dt, t) {
  for (const e of W.egrets) {
    const u = e.userData; u.t += dt;
    const k = Math.floor(u.t / 3) % 3; // walk, peck, stand
    if (k === 0) { e.rotation.y += Math.sin(u.t * 0.7) * dt * 0.6; e.position.x += Math.sin(e.rotation.y) * dt * 0.35; e.position.z += Math.cos(e.rotation.y) * dt * 0.35; e.position.y = Math.abs(Math.sin(u.t * 9)) * 0.02; }
    const dx = e.position.x - u.hx, dz = e.position.z - u.hz; if (dx * dx + dz * dz > 30) e.rotation.y = Math.atan2(-dx, -dz);
    u.neck.rotation.x = k === 1 ? 1.4 + Math.sin(u.t * 6) * 0.3 : 0.5; u.head.position.set(0, k === 1 ? 0.5 : 0.72, k === 1 ? 0.34 : 0.26);
  }
  for (const b of W.butterflies) {
    const u = b.userData, a = t * 0.6 + u.ph;
    b.position.set(u.home[0] + Math.sin(a) * 3 + Math.sin(a * 2.3) * 1.2, 0.8 + Math.sin(a * 1.7) * 0.5, u.home[1] + Math.cos(a * 0.8) * 3);
    b.rotation.y = -a; const f = Math.sin(t * 22 + u.ph) * 1.1; u.l.rotation.z = f; u.r.rotation.z = -f;
  }
}

/* ------------------------------------------------------------------ sky */
function buildSky() {
  const g = new THREE.SphereGeometry(1300, 24, 12);
  W.skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x4f8fd0) }, hor: { value: new THREE.Color(0xcfe2ee) }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color(0xfff2d0) }, glow: { value: 1 } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }` });
  W.sky = new THREE.Mesh(g, W.skyMat); W.sky.renderOrder = -1; W.scene.add(W.sky);
  const n = 700, sg = new THREE.BufferGeometry(), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const th = Math.random() * Math.PI * 2, ph = Math.random() * 1.3; a[i * 3] = Math.cos(th) * Math.sin(ph) * 1200; a[i * 3 + 1] = Math.cos(ph) * 1200; a[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * 1200; }
  sg.setAttribute('position', new THREE.BufferAttribute(a, 3));
  W.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); W.scene.add(W.stars);
  W.clouds = [];
  const cm = new THREE.SpriteMaterial({ map: TEX.cloud, transparent: true, depthWrite: false, fog: false, opacity: 0.85 });
  for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(cm.clone()); const sc = 120 + rnd() * 160; s.scale.set(sc, sc * 0.45, 1); s.position.set(-600 + rnd() * 1300, 180 + rnd() * 120, -600 + rnd() * 1200); W.scene.add(s); W.clouds.push(s); }
  W.birds = new THREE.Group(); const bm = new THREE.MeshBasicMaterial({ color: 0x222222, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.6, 0.15, 0), new THREE.Vector3(0, 0, 0.2), new THREE.Vector3(0.6, 0.15, 0), new THREE.Vector3(0, 0, -0.1)]).setIndex([0, 1, 3, 1, 2, 3]), bm); b.position.set((i % 3) * 2.2 - (i > 5 ? 1 : 0), Math.floor(i / 3) * 0.6, -Math.floor(i / 3) * 1.6); W.birds.add(b); }
  W.scene.add(W.birds);
}

/* ------------------------------------------------------------------ roads, canal */
function buildRoads() {
  const road = mat(0xffffff, { map: TEX.road.clone() }); road.map.repeat.set(120, 1); road.map.needsUpdate = true;
  plane(930, 7, road, 135, -64, 0.06); for (let x = -320; x < 600; x += 12) plane(4, 0.25, 0xe8e0c8, x, -64, 0.07);
  plane(930, 1.2, 0x7d6a50, 135, -68.1, 0.055); plane(930, 1.2, 0x7d6a50, 135, -59.9, 0.055); // shoulders
  const mur = (w, d, x, z) => { const m = mat(0xffffff, { map: TEX.murram.clone() }); m.map.repeat.set(Math.max(1, w / 6), Math.max(1, d / 6)); m.map.needsUpdate = true; plane(w, d, m, x, z, 0.065); };
  mur(5, 310, -32, 90); mur(3, 60, -14, -40); mur(60, 3, 18, -14); mur(3, 52, 45, -38); mur(130, 3, 110, -48); mur(3, 46, 172, -26); mur(220, 3, 90, 54); mur(3, 46, 0, 31);
  mur(4, 80, -118, -100); mur(200, 3, -118, -66);
  for (let i = 0; i < 26; i++) { box(0.25, 9, 0.25, 0x9e9e9e, -320 + i * 36, 4.5, -69); box(1.6, 0.15, 0.15, 0x777777, -320 + i * 36, 8.6, -69); }
  const wires = []; for (let i = 0; i < 25; i++) for (const dx of [-0.7, 0.7]) wires.push(new THREE.Vector3(-320 + i * 36 + dx, 8.7, -69), new THREE.Vector3(-320 + (i + 1) * 36 + dx, 8.7, -69));
  W.scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires), new THREE.LineBasicMaterial({ color: 0x222222 })));
}
function buildCanal() {
  W.canalTex = TEX.water.clone(); W.canalTex.repeat.set(40, 1); W.canalTex.needsUpdate = true;
  W.canalWater = plane(240, 5, mat(0xffffff, { map: W.canalTex, transparent: true, opacity: 0.9 }), -118, -207, 0.1);
  const lining = mat(0xb5aa96); for (const s of [-1, 1]) { const m = box(240, 0.15, 2.2, lining, -118, 0.25, -207 + s * 3.2); m.rotation.x = s * 0.35; }
  box(240, 0.6, 1.4, 0x9a8a70, -118, 0.3, -202.2); box(240, 0.6, 1.4, 0x9a8a70, -118, 0.3, -211.8);
  label('Canal (warabandi)', -40, 3.5, -207, { te: 'కాలువ', scale: 0.7 });
  // palmyra (taati) palms along the canal and bunds
  const pts = []; for (let x = -236; x < 0; x += 14 + rnd() * 10) pts.push([x, -214 - rnd() * 4]); for (let z = -60; z < 30; z += 18) pts.push([-236 + rnd() * 3, z]);
  for (let i = 0; i < 12; i++) pts.push([-300 + rnd() * 60, -200 + rnd() * 180]);
  buildPalmyras(pts);
}
function buildPalmyras(pts) {
  const tg = new THREE.CylinderGeometry(0.22, 0.32, 1, 7); tg.translate(0, 0.5, 0);
  const leaves = []; for (let i = 0; i < 16; i++) { const f = new THREE.CircleGeometry(1.3, 9, 0, Math.PI * 0.9); f.rotateX(-0.9 + (i % 3) * 0.4); f.translate(0, 0, 0.9); f.rotateY((i / 16) * Math.PI * 2); leaves.push(f); }
  const cg = mergeGeometries(leaves);
  const trunks = new THREE.InstancedMesh(tg, mat(0x4e4136), pts.length), crowns = new THREE.InstancedMesh(cg, mat(0x5a7a3a, { side: THREE.DoubleSide }), pts.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  pts.forEach(([x, z], i) => { const h = 11 + rnd() * 6; m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, h, 1)); trunks.setMatrixAt(i, m); m.compose(new THREE.Vector3(x, h, z), q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)), new THREE.Vector3(1.2, 1.2, 1.2)); crowns.setMatrixAt(i, m); });
  add(trunks); add(crowns, W.scene, true, false); trunks.computeBoundingSphere(); crowns.computeBoundingSphere();
}

/* ------------------------------------------------------------------ farmhouse (Telangana style) */
const WALL_COLS = [0xf3ead6, 0xfff3c4, 0xd9ecf2, 0xf6d8d0, 0xe3f0d6];
function walls(x0, z0, x1, z1, h, m, doors = {}, band) {
  W.roofs.push({ x0, z0, x1, z1, y: h });
  const t = 0.3;
  const run = (a0, a1, fixed, horiz, gaps = []) => {
    const pts = [a0]; for (const g of gaps.slice().sort((a, b) => a - b)) pts.push(g - 1.2, g + 1.2); pts.push(a1);
    for (let i = 0; i < pts.length; i += 2) { const a = pts[i], b = pts[i + 1], len = b - a; if (len <= 0.05) continue; const mid = (a + b) / 2; if (horiz) box(len, h, t, m, mid, h / 2, fixed); else box(t, h, len, m, fixed, h / 2, mid); if (band) { if (horiz) box(len + 0.02, 0.6, t + 0.04, band, mid, 0.3, fixed); else box(t + 0.04, 0.6, len + 0.02, band, fixed, 0.3, mid); } }
    for (const g of gaps) { if (horiz) box(2.4, 0.6, t, m, g, h - 0.3, fixed); else box(t, 0.6, 2.4, m, fixed, h - 0.3, g); if (horiz) { box(0.15, h - 0.6, t + 0.08, 0x2e7d32, g - 1.2, (h - 0.6) / 2, fixed); box(0.15, h - 0.6, t + 0.08, 0x2e7d32, g + 1.2, (h - 0.6) / 2, fixed); } }
  };
  run(x0, x1, z0, true, doors.s); run(x0, x1, z1, true, doors.n); run(z0, z1, x0, false, doors.w); run(z0, z1, x1, false, doors.e);
}
function tiledRoof(w, d, h, x, y, z, ry = 0) { // gable roof with Mangalore tiles
  const g = new THREE.Group(), tm = new THREE.MeshLambertMaterial({ map: TEX.tiles.clone() }); tm.map.repeat.set(w / 2, d / 2); tm.map.needsUpdate = true;
  const slope = Math.hypot(d / 2, h);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, slope + 0.3), tm); p.position.set(0, h / 2, (s * d) / 4); p.rotation.x = s * Math.atan2(h, d / 2); add(p, g); }
  const tri = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ShapeGeometry(tri), mat(0xd9cbb0, { side: THREE.DoubleSide })); e.rotation.y = Math.PI / 2; e.position.x = (s * w) / 2; g.add(e); }
  g.position.set(x, y, z); g.rotation.y = ry; W.scene.add(g); return g;
}
function buildFarmhouse() {
  W.wallMat = new THREE.MeshLambertMaterial({ color: WALL_COLS[0], map: TEX.plaster });
  const band = mat(0xa04a2a), floor = mat(0xc9b79a);
  plane(24, 16, mat(0xffffff, { map: TEX.floor }), 0, 0, 0.31); void floor;
  box(24.8, 0.3, 16.8, 0xb8a890, 0, 0.15, 0);
  walls(-12, -8, 12, 8, 3.2, W.wallMat, { s: [0, -6], n: [0], w: [], e: [2] }, band);
  box(0.25, 3.2, 8, W.wallMat, -3, 1.6, 4); box(0.25, 3.2, 6, W.wallMat, 5, 1.6, -5);
  // windows with green grills
  for (const x of [-9, 6, 9]) { box(1.4, 1.1, 0.34, 0x1b3a2a, x, 1.8, -8); for (let i = -2; i <= 2; i++) box(0.04, 1.1, 0.36, 0x2e7d32, x + i * 0.28, 1.8, -8); }
  W.roof = new THREE.Group(); W.scene.add(W.roof);
  box(25, 0.35, 17, 0xd9d0bd, 0, 3.35, 0, W.roof); box(25.4, 0.9, 0.2, 0xd9d0bd, 0, 3.9, 8.6, W.roof); box(25.4, 0.9, 0.2, 0xd9d0bd, 0, 3.9, -8.6, W.roof); box(0.2, 0.9, 17, 0xd9d0bd, 12.6, 3.9, 0, W.roof); box(0.2, 0.9, 17, 0xd9d0bd, -12.6, 3.9, 0, W.roof);
  cyl(0.8, 0.8, 1.4, 0x222222, 8, 4.3, 5, 12, W.roof); // syntex tank on roof
  // tiled veranda (vasara) on carved posts
  tiledRoof(26, 4, 1.1, 0, 2.9, -10, 0); for (const x of [-12, -6, 0, 6, 12]) { cyl(0.13, 0.15, 2.9, 0x6d4c33, x, 1.45, -11.8, 8); box(0.4, 0.2, 0.4, 0x6d4c33, x, 2.85, -11.8); }
  box(26, 0.3, 4, 0xa89c88, 0, 0.15, -10);
  // charpai (woven cot) and clay pots on the veranda
  const cot = new THREE.Group(); box(1.9, 0.08, 0.9, 0xd9c08a, 0, 0.5, 0, cot); for (const [x, z] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) box(0.08, 0.5, 0.08, 0x6d4c33, x, 0.25, z, cot); cot.position.set(-8, 0.3, -10.5); W.scene.add(cot);
  for (const [x, s] of [[9, 0.45], [9.8, 0.35], [10.5, 0.4]]) { const p = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 8), mat(0xa0522d)); p.scale.y = 0.85; p.position.set(x, 0.3 + s * 0.8, -11); add(p); }
  // muggulu (rangoli) in front of the door
  const rg = plane(5, 5, new THREE.MeshBasicMaterial({ map: TEX.rangoli, transparent: true, depthWrite: false }), 0, -15.8, 0.07); rg.receiveShadow = false;
  buildInterior();
  Object.assign(W.anchors, { bed: { x: -9.5, z: 5.5, name: 'Bed', te: 'మంచం' }, stove: { x: 9.5, z: 6.5, name: 'Kitchen', te: 'వంటగది' }, wardrobe: { x: -9.5, z: 1.9, name: 'Wardrobe – clothes', te: 'బీరువా' }, computer: { x: 9.5, z: -2.8, name: 'Farm office computer' }, tap_house: { x: -10.5, z: -13, name: 'Water tap (house)' } });
  box(0.3, 1, 0.3, 0x9e9e9e, -10.5, 0.5, -13.5); box(0.6, 0.1, 0.6, 0x777777, -10.5, 0.05, -13);
  // tulsi kota
  box(1.2, 1, 1.2, 0xd9a066, 0, 0.5, -19); const t = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6), mat(0x2f7d32)); t.position.set(0, 1.4, -19); add(t);
  // farm name board at the road junction
  W.farmSign = signboard(S.custom?.sign || S.name, 'వ్యవసాయ క్షేత్రం', -26, -58, 0, 5, '#2e7d32');
}
/** Farmhouse interior: hall with pooja corner, swing and TV; bedroom; kitchen with dining; office. */
function buildInterior() {
  const g = new THREE.Group(); W.scene.add(g); W.interior = g;
  const B = (w, h, d, c, x, y, z) => box(w, h, d, c, x, y, z, g), C = (r0, r1, h, c, x, y, z, seg = 10) => cyl(r0, r1, h, c, x, y, z, seg, g);
  const glow = c => new THREE.MeshBasicMaterial({ color: c });
  const Y = 0.31; // floor level
  // partition between bedroom and hall, with a doorway and a printed curtain
  B(5.5, 2.9, 0.2, W.wallMat, -9.25, Y + 1.45, 0); B(1.5, 2.9, 0.2, W.wallMat, -3.75, Y + 1.45, 0); B(1, 0.5, 0.2, W.wallMat, -5, Y + 2.65, 0);
  const cur = B(1, 2.3, 0.04, mat(0xffffff, { map: TEX.rangoli, color: 0x8e24aa }), -5, Y + 1.25, 0.05); cur.scale.x = 0.9;
  // skirting band (dado) on inner walls
  for (const [w, d, x, z] of [[23.6, 0.05, 0, -7.82], [23.6, 0.05, 0, 7.82], [0.05, 15.6, -11.82, 0], [0.05, 15.6, 11.82, 0]]) B(w, 0.9, d, 0x9fb7a5, x, Y + 0.45, z);
  // tube lights (glow at night)
  W.tubes = []; for (const [x, z, ry] of [[1, 7.75, 0], [-8, 7.75, 0], [9, 7.75, 0], [8.5, -7.75, 0], [-11.75, -4, 1]]) { const t = B(1.2, 0.07, 0.07, glow(0xfffbe6), x, Y + 2.5, z); if (ry) t.rotation.y = Math.PI / 2; W.tubes.push(t); }
  W.houseLight = new THREE.PointLight(0xffe2b0, 0, 18, 1.2); W.houseLight.position.set(1, 2.7, 1); W.scene.add(W.houseLight);
  // ceiling fans
  W.fans = []; for (const [x, z] of [[1, -3.5], [1.5, 4], [-7.5, 4], [8.5, 4.5], [8.5, -5]]) { const f = new THREE.Group(); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), mat(0x795548)); rod.position.y = 0.18; f.add(rod); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.1, 10), mat(0x8d6e63)); f.add(hub); for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.015, 0.11), mat(0xa1887f)); bl.position.x = 0.38; const pv = new THREE.Group(); pv.rotation.y = (i * Math.PI * 2) / 3; pv.add(bl); f.add(pv); } f.position.set(x, Y + 2.55, z); g.add(f); W.fans.push(f); }
  // ---------------- hall
  plane(3.2, 2.2, mat(0xffffff, { map: TEX.rangoli, color: 0xc62828 }), 1.2, -4.8, Y + 0.01, g); // rug
  const sofa = new THREE.Group(); box(0.9, 0.45, 2.6, 0x6d3b2a, 0, 0.32, 0, sofa); box(0.25, 0.6, 2.6, 0x6d3b2a, -0.35, 0.75, 0, sofa); for (const z of [-1.3, 1.3]) box(0.9, 0.35, 0.2, 0x5a2f20, 0, 0.62, z, sofa); for (const z of [-0.85, 0, 0.85]) box(0.7, 0.14, 0.8, 0xd4a373, 0.05, 0.6, z, sofa); sofa.position.set(-1.6, Y, -4.8); g.add(sofa);
  B(0.9, 0.42, 1.4, 0x7b4a2a, 1.1, Y + 0.21, -4.8); C(0.1, 0.07, 0.12, 0xb0b8c0, 1.1, Y + 0.48, -4.6); C(0.05, 0.05, 0.14, 0xe65100, 1.2, Y + 0.49, -5.1, 6); // teapot, cup
  for (const [x, z] of [[2.2, -6.6], [2.2, -3]]) { const ch = new THREE.Group(); box(0.5, 0.05, 0.5, 0x1e88e5, 0, 0.45, 0, ch); box(0.05, 0.5, 0.5, 0x1e88e5, -0.24, 0.72, 0, ch); for (const [a, b] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) box(0.04, 0.45, 0.04, 0x1565c0, a, 0.22, b, ch); ch.position.set(x, Y, z); ch.rotation.y = Math.PI; g.add(ch); }
  // TV unit on the office wall
  B(0.5, 0.6, 2.2, 0x5d4037, 4.6, Y + 0.3, -4.8); B(0.08, 0.75, 1.3, 0x111111, 4.75, Y + 1.15, -4.8); W.tvScreen = B(0.02, 0.66, 1.2, glow(0x1a2a3a), 4.7, Y + 1.15, -4.8); B(0.2, 0.15, 0.2, 0x222222, 4.6, Y + 0.68, -4.1); // set-top box
  // pooja corner (devudi mandiram) against the bedroom wall
  const pj = new THREE.Group(); box(0.6, 0.9, 1.4, 0x6d4c33, 0, 0.45, 0, pj); box(0.5, 1.1, 1.2, 0x8d6e4b, -0.05, 1.45, 0, pj); box(0.1, 1.0, 1.0, 0xffe082, -0.05, 1.45, 0, pj);
  const gop = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.6, 4), mat(0xd4a017)); gop.position.set(-0.05, 2.3, 0); gop.rotation.y = Math.PI / 4; pj.add(gop);
  for (const [z, c] of [[-0.3, 0xff7043], [0, 0x1e88e5], [0.3, 0xab47bc]]) box(0.04, 0.4, 0.25, c, 0.25, 1.5, z, pj); // deity pictures
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.25, 8), mat(0xd4a017)); lamp.position.set(0.15, 1.04, -0.45); pj.add(lamp);
  W.deepam = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), glow(0xffb300)); W.deepam.scale.y = 1.8; W.deepam.position.set(0.15, 1.22, -0.45); W.deepam.visible = false; pj.add(W.deepam);
  for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), mat(i % 2 ? 0xffa000 : 0xffeb3b)); f.position.set(0.28, 2.0 - Math.abs(i - 4) * 0.06, -0.48 + i * 0.12); pj.add(f); } // marigold garland
  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 8), mat(0xd4a017)); bell.position.set(0.2, 1.0, 0.45); pj.add(bell);
  pj.position.set(-2.6, Y, 6.5); g.add(pj);
  // uyyala (wooden swing) hanging from the ceiling
  W.swing = new THREE.Group(); const seat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.8), mat(0x8d5a2b)); seat.position.y = -2.0; W.swing.add(seat);
  for (const x of [-0.8, 0.8]) for (const z of [-0.3, 0.3]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.0, 4), mat(0x9e9e9e)); ch.position.set(x, -1.0, z); W.swing.add(ch); }
  W.swing.position.set(2.2, Y + 2.85, 4.2); g.add(W.swing);
  // wall decor: calendar, family photo, clock
  B(0.6, 0.85, 0.03, mat(0xffffff, { map: TEX.calendar }), 3.5, Y + 1.8, 7.8);
  for (const [x, c] of [[-0.8, 0x6d4c33], [0.8, 0x6d4c33]]) { B(0.7, 0.55, 0.04, c, x, Y + 2.0, -7.8); B(0.6, 0.45, 0.05, 0xc8b89a, x, Y + 2.0, -7.79); }
  C(0.22, 0.22, 0.04, 0xffffff, -1.5, Y + 2.3, 7.8, 16).rotation.x = Math.PI / 2;
  // ---------------- bedroom
  const nb = new THREE.Group(); for (const [x, z] of [[-1.1, -1.5], [1.1, -1.5], [-1.1, 1.5], [1.1, 1.5]]) box(0.06, 2.1, 0.06, 0x6d4c33, x, 1.05, z, nb);
  const net = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 3), new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide })); net.position.y = 1.55; nb.add(net);
  const bed = new THREE.Group(); box(2.2, 0.5, 3, 0x7b4a2a, 0, 0.3, 0, bed); box(2.1, 0.2, 2.9, 0xe7e2f2, 0, 0.65, 0, bed); box(2.1, 0.25, 0.6, 0xffffff, 0, 0.8, 1.1, bed); box(2.15, 0.06, 1.8, 0xc2185b, 0, 0.77, -0.5, bed); box(2.2, 1.0, 0.12, 0x5d3a1e, 0, 0.75, 1.5, bed); bed.add(nb); bed.position.set(-9.5, Y, 5.5); g.add(bed);
  B(0.5, 0.55, 0.45, 0x6d4c33, -7.9, Y + 0.28, 6.7); C(0.08, 0.12, 0.3, 0xfff3e0, -7.9, Y + 0.7, 6.7); // side table + lamp
  B(1.3, 2.0, 0.6, 0x8a9499, -9.5, Y + 1.0, 0.45); B(0.03, 1.8, 0.02, 0x555f63, -9.5, Y + 1.0, 0.76); C(0.02, 0.02, 0.15, 0xd0d0d0, -9.38, Y + 1.0, 0.8, 6); // Godrej steel almirah
  B(0.9, 0.5, 0.5, 0x1565c0, -11.4, Y + 0.25, 3); B(0.92, 0.05, 0.52, 0xd4a017, -11.4, Y + 0.5, 3); // tin trunk
  B(0.5, 1.6, 0.4, 0x8d6e4b, -4, Y + 0.8, 7.5); B(0.45, 0.6, 0.03, 0xcfe8f5, -4, Y + 1.25, 7.29); // dressing mirror
  const rope = B(5, 0.02, 0.02, 0xdddddd, -7.5, Y + 2.2, 2.6); void rope; for (const [x, c] of [[-9, 0xe53935], [-8, 0x43a047], [-6.6, 0xfdd835]]) B(0.7, 0.9, 0.02, c, x, Y + 1.75, 2.6); // clothes on the line
  // ---------------- kitchen & dining
  B(5.8, 0.9, 0.7, 0x5c5c5c, 9.1, Y + 0.45, 7.45); B(5.8, 0.05, 0.75, 0x2d2d2d, 9.1, Y + 0.92, 7.45); // granite counter
  const stove = new THREE.Group(); box(0.9, 0.12, 0.5, 0x222222, 0, 0, 0, stove); for (const x of [-0.25, 0.25]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 4, 12), mat(0x888888)); ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.07, 0); stove.add(ring); } stove.position.set(9.5, Y + 1.01, 7.35); g.add(stove);
  C(0.25, 0.25, 0.9, 0xc62828, 11.5, Y + 0.45, 6.6); // LPG cylinder
  C(0.2, 0.17, 0.2, 0x9e9e9e, 9.25, Y + 1.17, 7.35); C(0.17, 0.17, 0.14, 0x37474f, 9.75, Y + 1.14, 7.35); // pot & kadai
  B(0.6, 0.15, 0.45, 0xb0bec5, 7.2, Y + 0.9, 7.4); // steel sink
  B(3, 0.06, 0.4, 0x6d4c33, 9, Y + 1.7, 7.65); for (let i = 0; i < 6; i++) C(0.13, 0.12, 0.3, [0xb0b8c0, 0xd4a017, 0xb0b8c0, 0xa0522d, 0xb0b8c0, 0xffd54f][i], 7.8 + i * 0.45, Y + 1.88, 7.65); // dabbas
  for (let i = 0; i < 7; i++) { const pl = C(0.17, 0.17, 0.02, 0xcfd8dc, 7.6 + i * 0.4, Y + 2.25, 7.75, 14); pl.rotation.x = Math.PI / 2; } // steel plates rack
  B(0.75, 1.75, 0.7, 0xeceff1, 5.6, Y + 0.88, 7.3); B(0.04, 0.5, 0.04, 0x9e9e9e, 5.9, Y + 1.2, 6.93); // fridge
  for (const [x, z] of [[11.3, 4.4], [11.3, 5.2]]) { const pot = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), mat(0xa0522d)); pot.scale.y = 1.1; pot.position.set(x, Y + 0.65, z); g.add(pot); C(0.32, 0.25, 0.3, 0x6d4c33, x, Y + 0.15, z); } // matkas on stands
  C(0.32, 0.36, 0.25, 0x616161, 6.2, Y + 0.13, 4.6, 14); C(0.1, 0.1, 0.35, 0x757575, 6.2, Y + 0.4, 4.6, 8); // rolu (grinding stone)
  for (let i = 0; i < 3; i++) B(0.55, 0.32, 0.8, 0xe8e0d0, 11.3, Y + 0.16 + i * 0.33, 1.2 - i * 0.05); // rice bags
  B(1.6, 0.06, 1, 0x8d5a2b, 8.4, Y + 0.76, 3.4); for (const [x, z] of [[-0.65, -0.4], [0.65, -0.4], [-0.65, 0.4], [0.65, 0.4]]) B(0.06, 0.74, 0.06, 0x6d4c33, 8.4 + x, Y + 0.37, 3.4 + z); // dining table
  for (const [x, z, r] of [[7.2, 3.4, Math.PI / 2], [9.6, 3.4, -Math.PI / 2], [8.4, 2.4, 0], [8.4, 4.4, Math.PI]]) { const ch = new THREE.Group(); box(0.45, 0.05, 0.45, 0x8d5a2b, 0, 0.45, 0, ch); box(0.45, 0.5, 0.05, 0x8d5a2b, 0, 0.72, -0.2, ch); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) box(0.04, 0.45, 0.04, 0x6d4c33, a, 0.22, b, ch); ch.position.set(x, Y, z); ch.rotation.y = r; g.add(ch); }
  for (const x of [8, 8.8]) C(0.16, 0.14, 0.03, 0xcfd8dc, x, Y + 0.81, 3.4, 14); // steel plates on the table
  // ---------------- office (farm accounts)
  B(1.6, 0.06, 0.8, 0x7a5332, 9.5, Y + 0.78, -2.3); for (const x of [-0.75, 0.75]) B(0.06, 0.78, 0.75, 0x6d4c33, 9.5 + x, Y + 0.39, -2.3); // desk
  B(0.75, 0.5, 0.05, 0x111418, 9.5, Y + 1.15, -2.0); W.pcScreen = B(0.68, 0.42, 0.02, glow(0x2e7d32), 9.5, Y + 1.15, -2.03); B(0.5, 0.03, 0.18, 0x333333, 9.5, Y + 0.82, -2.45); // monitor + keyboard
  const oc = new THREE.Group(); box(0.5, 0.06, 0.5, 0x263238, 0, 0.48, 0, oc); box(0.5, 0.6, 0.06, 0x263238, 0, 0.8, -0.23, oc); cyl(0.03, 0.03, 0.45, 0x555555, 0, 0.23, 0, 6, oc); oc.position.set(9.5, Y, -3.2); oc.rotation.y = Math.PI; g.add(oc);
  B(0.45, 1.9, 1.6, 0x6d4c33, 11.5, Y + 0.95, -5.5); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) B(0.3, 0.32, 0.08, [0xc62828, 0x1565c0, 0x2e7d32, 0xf9a825][(r + i) % 4], 11.4, Y + 0.3 + r * 0.45, -6.1 + i * 0.22); // ledgers & files
  B(0.5, 0.45, 0.45, 0x37474f, 6, Y + 0.23, -7.4); // iron cash box
  B(1.2, 0.8, 0.03, mat(0xffffff, { map: TEX.calendar }), 8.5, Y + 1.9, -7.8); // crop calendar chart
  // anchors for the new things you can use
  Object.assign(W.anchors, { tv: { x: 2.6, z: -4.8, name: 'TV – news, weather & prices', te: 'టీవీ' }, pooja: { x: -1.7, z: 6.5, name: 'Pooja room – light the deepam', te: 'దేవుడి గది' }, swing: { x: 2.2, z: 3.2, name: 'Uyyala (swing) – rest a while', te: 'ఉయ్యాల' }, fridge: { x: 5.6, z: 6.4, name: 'Fridge – buttermilk', te: 'ఫ్రిజ్' } });
}
/** Small things that make the farm feel lived in: hens, a dog, a motorbike, washing line, coconut and banana, flower pots, dung cakes, scarecrows. */
function buildDetails() {
  // motorbike parked in the yard
  const bike = new THREE.Group(), bm = mat(0x1a1a1a);
  for (const z of [-0.65, 0.65]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 6, 16), bm); w.rotation.y = Math.PI / 2; w.position.set(0, 0.37, z); bike.add(w); }
  box(0.22, 0.25, 0.9, 0xb71c1c, 0, 0.7, -0.05, bike); box(0.25, 0.1, 0.6, 0x222222, 0, 0.86, -0.35, bike); box(0.3, 0.22, 0.32, 0xb71c1c, 0, 0.82, 0.25, bike);
  box(0.7, 0.04, 0.04, 0x9e9e9e, 0, 1.08, 0.55, bike); box(0.05, 0.45, 0.05, 0x9e9e9e, 0, 0.82, 0.6, bike); box(0.18, 0.14, 0.1, 0xfff59d, 0, 0.92, 0.7, bike); bike.position.set(7, 0, -15); bike.rotation.set(0, 0.4, 0.12); W.scene.add(bike);
  // washing line with saris and towels
  for (const x of [12, 19]) cyl(0.05, 0.05, 2.2, 0x6d4c33, x, 1.1, -20, 6);
  box(7, 0.02, 0.02, 0xeeeeee, 15.5, 2.05, -20);
  for (const [x, w, c] of [[13, 1.4, 0xd81b60], [14.8, 1.6, 0x00897b], [16.6, 0.8, 0xffffff], [18, 1, 0xfbc02d]]) { const cl = box(w, 1.2, 0.02, mat(c, { side: THREE.DoubleSide }), x, 1.43, -20); cl.rotation.y = 0.05; }
  // coconut palms and banana clumps around the house
  const fm = new THREE.MeshLambertMaterial({ map: TEX.frond, alphaTest: 0.35, side: THREE.DoubleSide, color: 0x9ccc65 });
  for (const [x, z, h] of [[-15, -24, 9], [15, -26, 10], [32, -21, 8.5], [-37, -7, 9.5]]) {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, h, 8), mat(0x8d7b68)); tr.position.set(x + 0.4, h / 2, z); tr.rotation.z = -0.08; add(tr);
    const parts = []; for (let i = 0; i < 14; i++) { const g = frondGeo(3.6, 0.5 - (i % 3) * 0.25, 1.4, 0.9); g.rotateY(i * 2.39996); parts.push(g); }
    const cr = new THREE.Mesh(mergeGeometries(parts), fm); cr.position.set(x + 0.4 - h * 0.08, h, z); add(cr, W.scene, true, false);
    for (let i = 0; i < 5; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), mat(0x7cb342)); n.position.set(cr.position.x + Math.cos(i * 1.3) * 0.35, h - 0.3, z + Math.sin(i * 1.3) * 0.35); add(n); }
  }
  const leaf = new THREE.MeshLambertMaterial({ color: 0x66bb6a, side: THREE.DoubleSide });
  for (const [x, z] of [[-15, 11], [-13.5, 12.5], [13, 11.5], [-16, 9.5]]) {
    const b = new THREE.Group(); cyl(0.14, 0.18, 1.8, 0x8bc34a, 0, 0.9, 0, 8, b);
    for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 1.8), leaf); l.geometry.translate(0, 0.9, 0); l.position.y = 1.7; l.rotation.set(0.9 + (i % 2) * 0.3, i * 0.9, 0, 'YXZ'); b.add(l); }
    b.position.set(x, 0, z); b.rotation.y = x; W.scene.add(b);
  }
  // marigold and tulsi pots along the veranda
  for (const x of [-10, -8.4, -3.5, -2, 2, 3.5, 8.4, 10]) { cyl(0.2, 0.14, 0.32, 0xa0522d, x, 0.46, -11.95, 10); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), mat(i % 2 ? 0xff8f00 : 0xffca28)); f.position.set(x + Math.cos(i * 1.6) * 0.1, 0.72, -11.95 + Math.sin(i * 1.6) * 0.1); W.scene.add(f); } const st = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17), mat(0x388e3c)); st.position.set(x, 0.66, -11.95); W.scene.add(st); }
  // pidakalu – cow-dung cakes drying on the store wall
  for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 10), mat(0x5d4a36)); d.rotation.x = Math.PI / 2; d.position.set(-26 + (i % 9) * 0.95, 0.7 + Math.floor(i / 9) * 0.6, -6.18); W.scene.add(d); }
  // green fodder heap by the shed
  const fod = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x7cb342)); fod.scale.y = 0.5; fod.position.set(-30, 0, -18); add(fod);
  // scarecrows (dishti bomma) in your fields
  for (const p of S.plots.filter(q => q.owner !== 'nbr').slice(0, 3)) {
    const sc = new THREE.Group(); cyl(0.05, 0.05, 2.4, 0x6d4c33, 0, 1.2, 0, 6, sc); box(1.5, 0.05, 0.05, 0x6d4c33, 0, 1.75, 0, sc); box(0.6, 0.7, 0.25, 0x1e88e5, 0, 1.55, 0, sc);
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xf5f5f5)); pot.position.y = 2.15; sc.add(pot); const hat = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.25, 10), mat(0xd9b56a)); hat.position.y = 2.42; sc.add(hat);
    for (const x of [-0.08, 0.08]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(0x111111)); e.position.set(x, 2.2, 0.2); sc.add(e); }
    sc.position.set(p.x + PLOT_SIZE - 2.5, 0, p.z + PLOT_SIZE - 2.5); W.scene.add(sc);
  }
  // hens and a dog
  W.hens = []; for (let i = 0; i < 6; i++) {
    const h = new THREE.Group(), c = [0xf5f5f5, 0x8d4a24, 0x3e2723][i % 3];
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mat(c)); body.scale.set(0.8, 0.9, 1.2); body.position.y = 0.22; h.add(body);
    const head = new THREE.Group(); head.position.set(0, 0.36, 0.15); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), mat(c)); head.add(hd); const comb = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.08), mat(0xd32f2f)); comb.position.y = 0.07; head.add(comb); const beak = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.06, 4), mat(0xffb300)); beak.rotation.x = Math.PI / 2; beak.position.z = 0.08; head.add(beak); h.add(head);
    h.position.set(-6 + rnd() * 12, 0, -16 - rnd() * 6); h.userData = { head, goal: null, wait: rnd() * 3 }; W.scene.add(h); W.hens.push(h);
  }
  const dog = new THREE.Group(), dm = mat(0xc49a6c); const db = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.8), dm); db.position.y = 0.2; dog.add(db);
  const dh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 0.3), dm); dh.position.set(0, 0.32, 0.5); dog.add(dh); for (const x of [-0.1, 0.1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), mat(0x8d6e4b)); ear.position.set(x, 0.5, 0.48); dog.add(ear); }
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.35, 5), dm); tail.position.set(0, 0.35, -0.45); tail.rotation.x = -0.8; dog.add(tail); dog.userData.tail = tail;
  dog.position.set(-3.2, 0.3, -10.8); dog.rotation.y = 0.6; W.scene.add(dog); W.dog = dog;
}
function updateDetails(dt, t) {
  if (W.egrets) updateLife(dt, t);
  if (!W.hens) return;
  for (const h of W.hens) {
    const u = h.userData;
    if (u.wait > 0) { u.wait -= dt; u.head.rotation.x = Math.max(0, Math.sin(t * 9 + h.id)) * 1.1; continue; }
    if (!u.goal) u.goal = [-7 + Math.random() * 14, -14 - Math.random() * 9];
    const dx = u.goal[0] - h.position.x, dz = u.goal[1] - h.position.z, d = Math.hypot(dx, dz);
    if (d < 0.2) { u.goal = null; u.wait = 1 + Math.random() * 4; continue; }
    h.position.x += (dx / d) * dt * 0.9; h.position.z += (dz / d) * dt * 0.9; h.rotation.y = Math.atan2(dx, dz); u.head.rotation.x = 0; h.position.y = Math.abs(Math.sin(t * 14)) * 0.03;
  }
  W.dog.userData.tail.rotation.z = Math.sin(t * 6) * 0.5;
}
function updateInterior(dt, t, dayF) {
  if (!W.fans) return;
  const night = dayF < 0.35, lit = night || W.inside;
  for (const f of W.fans) f.rotation.y += dt * (W.inside ? 9 : 4);
  for (const tb of W.tubes) tb.material.color.setHex(lit ? 0xfffbe6 : 0x9a9a90);
  W.houseLight.intensity = W.inside ? (night ? 2.2 : 1.3) : night ? 1.2 : 0;
  W.deepam.visible = S.poojaDay === day() && hourF() < 21; if (W.deepam.visible) W.deepam.scale.set(1 + Math.sin(t * 13) * 0.15, 1.8 + Math.sin(t * 17) * 0.3, 1);
  W.tvScreen.material.color.setHSL(W.tvOn ? 0.55 + Math.sin(t * 2.3) * 0.08 : 0.6, W.tvOn ? 0.5 : 0.2, W.tvOn ? 0.35 + Math.sin(t * 7) * 0.08 : 0.08);
  const sw = W.swing.userData; sw.a = (sw.a || 0) * Math.exp(-dt * 0.15); if (sw.push) { sw.a = 0.35; sw.push = false; } W.swing.rotation.x = Math.sin(t * 2.2) * (sw.a || 0) + 0.0;
}
export function setFarmSign(text) {
  const { canvas: c, tex } = W.farmSign, g = c.getContext('2d');
  g.fillStyle = '#2e7d32'; g.fillRect(0, 0, 512, 200); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 184);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 58px sans-serif'; g.fillText(text, 256, 70, 480);
  g.font = 'bold 50px "Noto Sans Telugu", sans-serif'; g.fillStyle = '#ffeb3b'; g.fillText('వ్యవసాయ క్షేత్రం', 256, 145, 480); tex.needsUpdate = true;
}
export function setWallColor(i) { W.wallMat.color.set(WALL_COLS[i % WALL_COLS.length]); }
export const WALL_COLORS = WALL_COLS;
function buildYard() {
  // garage shed 16..28 x -12..2
  for (const x of [16, 28]) for (const z of [-12, 2]) box(0.3, 4.2, 0.3, 0x777777, x, 2.1, z);
  const tin = mat(0x8d99a3); box(13, 0.15, 15, tin, 22, 4.3, -5); W.roofs.push({ x0: 15.5, z0: -12.5, x1: 28.5, z1: 2.5, y: 4.2 }); box(12, 0.08, 14, 0x777066, 22, 0.08, -5);
  box(4, 1.6, 0.4, 0x5d4037, 26.5, 0.8, 1.2); W.anchors.rack = { x: 26.5, z: -0.6, name: 'Implement rack', te: 'పనిముట్లు' };
  cyl(0.4, 0.4, 1, 0x1565c0, 17.2, 0.5, 1, 14); cyl(0.4, 0.4, 1, 0x1565c0, 18.1, 0.5, 1.1, 14);
  W.anchors.diesel = { x: 17.6, z: -0.2, name: 'Diesel drums' };
  label('Garage', 22, 5.6, -12, { scale: 0.6 });
  // stores -27..-17 with tiled roof
  const sm = new THREE.MeshLambertMaterial({ color: 0xe8dcc0, map: TEX.plaster }); walls(-27, -6, -17, 6, 3, sm, { e: [-3, 3] }, mat(0xa04a2a)); tiledRoof(12.5, 11, 1.6, -22, 3, 0, Math.PI / 2);
  label('Input store · Produce store', -22, 6, 0, { te: 'గోదాము', scale: 0.6 });
  W.anchors.store = { x: -15.6, z: 0, name: 'Stores (fill bags, load trailer)', te: 'గోదాము' };
  for (let i = 0; i < 6; i++) box(0.9, 0.35, 0.6, 0xf0f0e8, -25.5 + (i % 3) * 1, 0.18 + Math.floor(i / 3) * 0.36, -4.5); // fertilizer bags
  W.ffbHeap = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 1), mat(0xb5401e)); W.ffbHeap.scale.y = 0.6; W.ffbHeap.position.set(-22, 0.5, 3); add(W.ffbHeap);
  W.fruitCrates = new THREE.Group(); for (let i = 0; i < 8; i++) { const c = box(0.8, 0.45, 0.55, 0x2e7d32, (i % 4) * 0.85, 0.23 + Math.floor(i / 4) * 0.46, 0, W.fruitCrates); const f = box(0.7, 0.1, 0.45, 0xd8c33a, 0, 0.25, 0); c.add(f); } W.fruitCrates.position.set(-25, 0, -1.8); W.scene.add(W.fruitCrates);
  W.grainBags = new THREE.Group(); for (let i = 0; i < 10; i++) box(0.8, 0.35, 0.5, 0xd7ccc8, (i % 5) * 0.85, 0.18 + Math.floor(i / 5) * 0.36, 0, W.grainBags); W.grainBags.position.set(-25.5, 0, 1); W.scene.add(W.grainBags);
  // water tank, cattle shed, straw heap, bullock cart
  cyl(1.6, 1.6, 2.4, 0x222222, -6, 7, -12, 16);
  for (const [x, z] of [[-7, -13], [-5, -13], [-7, -11], [-5, -11]]) box(0.25, 5.8, 0.25, 0x999999, x, 2.9, z);
  tiledRoof(10, 6, 1.2, -24, 3, -20, 0); for (const x of [-29, -19]) for (const z of [-23, -17]) cyl(0.12, 0.12, 3, 0x6d4c33, x, 1.5, z, 6);
  W.cattle = [];
  for (const [x, c] of [[-26.5, 0xf2efe8], [-24, 0x2b2b2b], [-21.5, 0xc9b49a]]) { const cow = new THREE.Group(); box(1.8, 0.95, 0.7, c, 0, 1.1, 0, cow); box(0.45, 0.45, 0.42, c, 1.1, 1.45, 0, cow); for (const s of [-1, 1]) { const h = cyl(0.03, 0.05, 0.35, 0xd7ccc8, 1.15, 1.8, s * 0.18, 5, cow); h.rotation.z = s * 0.4; } for (const dx of [-0.7, 0.7]) for (const dz of [-0.25, 0.25]) box(0.14, 0.65, 0.14, c, dx, 0.32, dz, cow); cow.position.set(x, 0, -20); cow.rotation.y = Math.PI / 2; W.scene.add(cow); W.cattle.push(cow); }
  W.anchors.cattle = { x: -24, z: -16.6, name: 'Cattle shed', te: 'పశువుల పాక' };
  const straw = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4, 12), mat(0xd9b56a)); straw.position.set(-32, 2, -21); add(straw);
  const cart = new THREE.Group(); box(1.4, 0.15, 3, 0x8d6e4b, 0, 1.0, 0, cart); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.07, 6, 16), mat(0x5d4037)); w.position.set(s * 0.8, 0.75, 0.2); w.rotation.y = Math.PI / 2; add(w, cart); box(0.08, 0.08, 2.4, 0x6d4c33, s * 0.6, 0.95, -2.3, cart); }
  cart.position.set(-31, 0, -14); cart.rotation.y = 0.5; W.scene.add(cart);
  // granite boulders typical of the Deccan around the yard
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), mat(0x9e968c)); const s = 1 + rnd() * 2.4; r.scale.set(s, s * 0.7, s * 1.1); r.position.set(-40 + rnd() * 10, s * 0.35, -30 + rnd() * 20); r.rotation.y = rnd() * 3; add(r); }
}
function buildPumpHouses() {
  W.pumpLamps = {}; W.cisterns = {}; W.streams = {};
  const ph = (id, x, z, name) => {
    const m = new THREE.MeshLambertMaterial({ color: 0xc87f5a, map: TEX.plaster }); walls(x - 2.5, z - 2, x + 2.5, z + 2, 2.8, m, { s: [x] }); box(5.6, 0.2, 4.6, 0x7d8a92, x, 2.9, z);
    box(1, 1.2, 0.25, 0x37474f, x - 1.4, 1.3, z - 2.25); box(0.3, 0.1, 0.1, 0xeeeeee, x - 1.4, 1.1, z - 2.42);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0x333333 })); lamp.position.set(x - 1.6, 1.7, z - 2.42); W.scene.add(lamp); W.pumpLamps[id] = lamp;
    box(0.5, 0.4, 0.35, 0x455a64, x + 1.2, 1.5, z - 2.25); // capacitor box
    cyl(0.15, 0.15, 1.2, 0x5f6b72, x + 3, 0.6, z - 1.2, 10); box(1.6, 0.12, 0.12, 0x5f6b72, x + 3.6, 1.2, z - 1.2); // borewell casing + delivery pipe
    const cis = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 16, 1, true), mat(0x9e9e9e, { side: THREE.DoubleSide })); cis.position.set(x + 4.5, 0.5, z); add(cis);
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.35, 16), mat(0x4f8fc0)); water.rotation.x = -Math.PI / 2; water.position.set(x + 4.5, 0.1, z); W.scene.add(water); W.cisterns[id] = water;
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.1, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.7 })); st.position.set(x + 4.4, 0.65, z - 1.1); st.visible = false; W.scene.add(st); W.streams[id] = st;
    box(0.6, 1.1, 0.6, 0x1565c0, x + 6.5, 0.55, z); // screen filter
    label(name, x, 4.6, z, { te: 'మోటార్ రూమ్', scale: 0.6 });
    W.anchors[`pump_${id}`] = { x: x - 1.4, z: z - 3.2, name: name + ' – starter' };
    W.anchors[`cistern_${id}`] = { x: x + 4.5, z: z - 2.2, name: 'Cistern (fill water can)' };
  };
  ph('palm', 190, 60, 'Oil palm pump house'); ph('mos', 172, -6, 'Mosambi pump house');
  box(1.2, 1.6, 1, 0x607d8b, 160, 3.2, -60); box(0.3, 4, 0.3, 0x8d8d8d, 159.4, 2, -60); box(0.3, 4, 0.3, 0x8d8d8d, 160.6, 2, -60);
}
function buildIrrigation() {
  // drip laterals along every tree row, sub-main pipes and the field valves
  const rows = [];
  for (let r = 0; r < 15; r++) rows.push([105, -42 + r * 6 + 0.6, 118]);
  for (let r = 0; r < 23; r++) rows.push([r === 0 ? 75 : 100, 60 + r * 7.8 + 0.9, r === 0 ? 180 : 226]);
  const lat = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4).rotateZ(Math.PI / 2), mat(0x1a1a1a), rows.length);
  rows.forEach(([cx, z, len], i) => lat.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(cx, 0.06, z), new THREE.Quaternion(), new THREE.Vector3(len, 1, 1))));
  W.scene.add(lat); lat.computeBoundingSphere();
  box(0.12, 0.12, 92, 0x37474f, 45, 0.08, 3); box(0.12, 0.12, 180, 0x37474f, -13, 0.08, 148); box(0.12, 0.12, 180, 0x37474f, 97, 0.08, 148);
  box(130, 0.12, 0.12, 0x37474f, 110, 0.08, -48); box(0.12, 0.12, 108, 0x37474f, 172, 0.08, -2) ; box(0.12, 0.12, 4, 0x37474f, 190, 0.08, 56);
  box(204, 0.12, 0.12, 0x37474f, 88, 0.08, 56);
  const valve = (id, x, z, name) => { cyl(0.08, 0.08, 0.6, 0x37474f, x, 0.3, z, 8); const w = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 14), new THREE.MeshLambertMaterial({ color: 0xd32f2f })); w.position.set(x, 0.65, z); w.rotation.x = Math.PI / 2; add(w); W.valveWheels = W.valveWheels || {}; W.valveWheels[id] = w; W.anchors[id] = { x, z: z - 0.9, name }; };
  valve('valve_palm0', -13, 56, 'Valve – oil palm west zone'); valve('valve_palm1', 97, 56, 'Valve – oil palm east zone'); valve('valve_mos', 45, -46, 'Valve – mosambi drip main');
}
function shop(name, te, x, z, w, d, c, anchorId, side, roof = 'flat') {
  const m = new THREE.MeshLambertMaterial({ color: c, map: TEX.plaster });
  walls(x - w / 2, z - d / 2, x + w / 2, z + d / 2, 4, m, side > 0 ? { s: [x] } : { n: [x] }, mat(0x8d3a24));
  if (roof === 'tile') tiledRoof(w + 0.8, d + 0.8, 1.8, x, 4, z, 0); else { box(w + 0.6, 0.3, d + 0.6, 0xbdb4a4, x, 4.1, z); box(w + 0.6, 0.6, 0.15, 0xbdb4a4, x, 4.5, z + (side > 0 ? -d / 2 - 0.25 : d / 2 + 0.25)); }
  const awn = box(w * 0.7, 0.08, 1.6, side > 0 ? 0x1e88e5 : 0xe53935, x, 3.2, z + (side > 0 ? -d / 2 - 0.8 : d / 2 + 0.8)); awn.rotation.x = side > 0 ? 0.2 : -0.2;
  signboard(name, te, x, z + (side > 0 ? -d / 2 - 2.4 : d / 2 + 2.4), side > 0 ? 0 : Math.PI, Math.min(w, 6.5), ['#1565c0', '#2e7d32', '#6a1b9a', '#c62828', '#ef6c00'][Math.floor(Math.abs(x)) % 5]);
  W.anchors[anchorId] = { x, z: z + (side > 0 ? -d / 2 - 1.3 : d / 2 + 1.3), name, te };
}
function buildVillage() {
  shop('Fruit Centre', 'పండ్ల మార్కెట్', 345, -50, 12, 10, 0xf4d58d, 'fruit', 1);
  shop('Oil Palm Centre', 'ఆయిల్ పామ్ కేంద్రం', 368, -50, 12, 10, 0xc8e6c9, 'opc', 1);
  shop('Market Yard', 'మార్కెట్ యార్డ్', 392, -50, 14, 10, 0xffe0b2, 'yard', 1, 'tile');
  shop('Fertilizer & Seeds', 'ఎరువుల దుకాణం', 414, -50, 10, 9, 0xb3e5fc, 'fert', 1);
  shop('Rythu Vedika', 'రైతు వేదిక', 436, -50, 12, 9, 0xfff59d, 'vedika', 1, 'tile');
  shop('Tractor Showroom', 'ట్రాక్టర్ షోరూమ్', 345, -79, 14, 10, 0xffcdd2, 'dealer', -1);
  shop('Grameen Bank', 'గ్రామీణ బ్యాంకు', 368, -79, 11, 9, 0xd1c4e9, 'bank', -1);
  shop('Labour Adda', 'కూలీ అడ్డా', 390, -79, 10, 8, 0xd7ccc8, 'labour', -1, 'tile');
  shop('Petrol Bunk', 'పెట్రోల్ బంక్', 412, -79, 10, 8, 0xfff59d, 'fuel', -1);
  shop('Kirana Store', 'కిరాణా', 432, -79, 9, 8, 0xc5e1a5, 'kirana', -1, 'tile');
  // Kakatiya Kala Thoranam style gateway over the road at the village entrance
  const stone = mat(0xb9ad98), dark = mat(0x8f8471);
  for (const s of [-1, 1]) { box(1.3, 8, 1.3, stone, 324, 4, -64 + s * 5.2); box(1.7, 0.5, 1.7, dark, 324, 0.25, -64 + s * 5.2); box(1.6, 0.4, 1.6, dark, 324, 7.2, -64 + s * 5.2); }
  box(1.4, 0.8, 12.6, stone, 324, 8.4, -64); box(1.6, 0.35, 13.2, dark, 324, 8.95, -64);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), stone); sw.scale.set(1, 0.7, 1.4); sw.position.set(324, 9.6, -64 + s * 4); add(sw); const nk = cyl(0.12, 0.15, 0.8, stone, 324, 10.1, -64 + s * 4.6, 6); nk.rotation.x = s * 0.4; }
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.6, 4), stone); top.position.set(324, 10, -64); add(top);
  label('Welcome – Ramapuram', 324, 12, -64, { te: 'రామాపురం – స్వాగతం', scale: 0.8 });
  // temple with gopuram, saffron flag and Bathukamma flower stacks
  box(7, 3.4, 7, 0xf5efe2, 462, 1.7, -46); box(7.4, 0.4, 7.4, 0xd84315, 462, 3.6, -46);
  for (let i = 0; i < 5; i++) box(5 - i * 0.9, 0.9, 5 - i * 0.9, i % 2 ? 0xf0a640 : 0xf6c26a, 462, 4.2 + i * 0.9, -46);
  const kal = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), mat(0xffc107)); kal.position.set(462, 8.9, -46); add(kal);
  cyl(0.06, 0.06, 9, 0xbdbdbd, 457.5, 4.5, -50.5, 6); const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), mat(0xff6f00, { side: THREE.DoubleSide })); flag.position.set(458.3, 8.4, -50.5); W.scene.add(flag); W.flag = flag;
  for (const [x, z] of [[458, -52], [466, -52]]) { const b = new THREE.Group(); [0xe91e63, 0xffeb3b, 0x9c27b0, 0xff9800, 0x4caf50].forEach((c, i) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.6 - i * 0.11, 0.7 - i * 0.11, 0.25, 14), mat(c)); r.position.y = 0.15 + i * 0.25; add(r, b); }); b.position.set(x, 0, z); W.scene.add(b); }
  label('Temple', 462, 11, -46, { te: 'దేవాలయం', scale: 0.6 });
  // tea stall, banyan with racchabanda platform, overhead water tank
  box(4, 2.6, 3, 0xffccbc, 450, 1.3, -78); box(4.6, 0.15, 4, 0xe53935, 450, 2.8, -77.6); for (const s of [-1, 1]) box(2, 0.45, 0.5, 0x6d4c33, 450 + s * 1.4, 0.25, -75.5);
  signboard('Chai', 'టీ కొట్టు', 450, -76, Math.PI, 2.4, '#e65100'); W.anchors.chai = { x: 450, z: -75, name: 'Tea stall', te: 'టీ కొట్టు' };
  const by = new THREE.Mesh(new THREE.IcosahedronGeometry(7, 1), mat(0x3e6b2c, { map: TEX.leaf })); by.scale.y = 0.6; by.position.set(478, 8, -54); add(by); cyl(0.8, 1.2, 6, 0x5d4037, 478, 3, -54, 10); cyl(4, 4, 0.6, 0xbdb4a4, 478, 0.3, -54, 16);
  cyl(5, 5, 4, 0xe0e0e0, 500, 18, -95, 16); box(10.2, 0.6, 10.2, 0x1e88e5, 500, 16, -95); for (const [dx, dz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) box(0.5, 16, 0.5, 0xbdbdbd, 500 + dx, 8, -95 + dz);
  label('Mission Bhagiratha', 500, 22, -95, { te: 'మిషన్ భగీరథ', scale: 0.7 });
  // houses with tiled or flat roofs
  const cols = [0xf8bbd0, 0xb2dfdb, 0xfff9c4, 0xe1bee7, 0xffccbc, 0xdcedc8];
  for (let i = 0; i < 18; i++) {
    const x = 444 + (i % 6) * 12, z = i < 6 ? -28 : i < 12 ? -100 : -118, m = new THREE.MeshLambertMaterial({ color: cols[i % 6], map: TEX.plaster });
    box(8, 3.2, 7, m, x, 1.6, z); box(8.1, 0.6, 7.1, 0x8d3a24, x, 0.3, z); box(1.2, 2.2, 0.2, 0x2e7d32, x, 1.1, z + (i < 6 ? -3.55 : 3.55));
    if (i % 2) tiledRoof(8.6, 7.6, 1.6, x, 3.2, z, 0); else box(8.4, 0.3, 7.4, 0x9e9e9e, x, 3.3, z);
    const rg = plane(3, 3, new THREE.MeshBasicMaterial({ map: TEX.rangoli, transparent: true, depthWrite: false }), x, z + (i < 6 ? -5.5 : 5.5), 0.07); rg.receiveShadow = false;
  }
}
function buildNature(q) {
  const g = new THREE.IcosahedronGeometry(1, 1), tg = new THREE.CylinderGeometry(0.3, 0.45, 1, 6);
  const spots = [];
  for (let i = 0; i < (q > 0 ? 220 : 110); i++) {
    const x = -330 + rnd() * 900, z = -330 + rnd() * 620;
    const inside = (x > -40 && x < 225 && z > -60 && z < 250) || (x > -240 && x < 5 && z < -50 && z > -215) || (x > -220 && x < -80 && z > -52 && z < 20) || (x > 315 && x < 520 && z > -130 && z < -20) || (x > -40 && x < 35 && z > -35 && z < 15);
    if (inside || Math.abs(z + 64) < 9 || Math.abs(z + 207) < 7) continue; spots.push([x, z, 3 + rnd() * 4]);
  }
  const lm = mat(0xffffff, { map: TEX.leaf });
  const crowns = new THREE.InstancedMesh(g, lm, spots.length * 2), trunks = new THREE.InstancedMesh(tg, mat(0x5d4532), spots.length);
  const m = new THREE.Matrix4(), c = new THREE.Color(), q0 = new THREE.Quaternion();
  spots.forEach(([x, z, s], i) => {
    m.compose(new THREE.Vector3(x, s * 1.3, z), q0, new THREE.Vector3(s, s * 0.75, s)); crowns.setMatrixAt(i * 2, m);
    m.compose(new THREE.Vector3(x + s * 0.5, s * 1.55, z - s * 0.3), q0, new THREE.Vector3(s * 0.7, s * 0.55, s * 0.7)); crowns.setMatrixAt(i * 2 + 1, m);
    c.setHSL(0.25 + rnd() * 0.07, 0.42, 0.3 + rnd() * 0.08); crowns.setColorAt(i * 2, c); crowns.setColorAt(i * 2 + 1, c);
    m.compose(new THREE.Vector3(x, s * 0.5, z), q0, new THREE.Vector3(s * 0.45, s, s * 0.45)); trunks.setMatrixAt(i, m);
  });
  add(crowns); add(trunks); crowns.computeBoundingSphere(); trunks.computeBoundingSphere();
  const rg = new THREE.DodecahedronGeometry(1, 1);
  for (let i = 0; i < 22; i++) { const r = new THREE.Mesh(rg, mat(0x9e968c)); const s = 2 + rnd() * 6; r.scale.set(s, s * 0.7, s); r.position.set(-300 + rnd() * 250, s * 0.4, 260 + rnd() * 80); r.rotation.y = rnd() * 3; add(r); }
  for (let i = 0; i < 12; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(60 + rnd() * 60, 30 + rnd() * 40, 7), mat(0x7a7d5a)); h.position.set(-500 + i * 130, 10, 480 + rnd() * 80); W.scene.add(h); }
}
function buildGrass(q) {
  if (q === 0) return;
  const n = q > 1 ? 9000 : 5000;
  const g1 = new THREE.PlaneGeometry(0.9, 0.6); g1.translate(0, 0.3, 0); const g2 = g1.clone().rotateY(Math.PI / 2);
  const geo = mergeGeometries([g1, g2]);
  const gm = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ map: TEX.grassBlade, alphaTest: 0.45, side: THREE.DoubleSide }), n);
  const m = new THREE.Matrix4(), c = new THREE.Color(), q0 = new THREE.Quaternion(); let k = 0;
  const bad = (x, z) => (x > -14 && x < 14 && z > -12 && z < 10) || Math.abs(z + 64) < 5 || Math.abs(x + 32) < 3 && z > -64 || (x > -30 && x < 34 && z > -26 && z < -11) || (x > -216 && x < -20 && z > -201 && z < -70) || (x > -216 && x < -84 && z > -49 && z < 16);
  for (let i = 0; i < n * 3 && k < n; i++) {
    const x = -260 + rnd() * 520, z = -230 + rnd() * 470; if (bad(x, z)) continue;
    const s = 0.6 + rnd() * 1.1; m.compose(new THREE.Vector3(x, 0, z), q0.setFromEuler(new THREE.Euler(0, rnd() * 3, 0)), new THREE.Vector3(s, s * (0.7 + rnd() * 0.7), s));
    gm.setMatrixAt(k, m); c.setHSL(0.14 + rnd() * 0.1, 0.35 + rnd() * 0.2, 0.45 + rnd() * 0.15); gm.setColorAt(k++, c);
  }
  gm.count = k; W.scene.add(gm); gm.computeBoundingSphere();
}

/* ------------------------------------------------------------------ trees */
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3(), tmpC = new THREE.Color(), tmpE = new THREE.Euler();
const FRUIT_PER_TREE = 14;
function mosambiCanopyGeo() {
  const parts = []; const r = mulberry(5);
  for (const [x, y, z, s] of [[0, 0, 0, 1], [0.55, -0.15, 0.3, 0.72], [-0.5, -0.1, -0.35, 0.75], [0.1, 0.45, -0.2, 0.68], [-0.3, -0.2, 0.55, 0.62]]) {
    const g = new THREE.IcosahedronGeometry(s, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.85 + r() * 0.3; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
    g.translate(x, y, z); parts.push(g);
  }
  const m = mergeGeometries(parts); m.computeVertexNormals(); return m;
}
function buildMosambi() {
  const n = S.mos.length;
  W.mosCanopy = new THREE.InstancedMesh(mosambiCanopyGeo(), seeThrough(new THREE.MeshLambertMaterial({ map: TEX.leaf, side: THREE.DoubleSide })), n);
  const tg = mergeGeometries([new THREE.CylinderGeometry(0.08, 0.13, 1, 6).translate(0, 0.5, 0), new THREE.CylinderGeometry(0.04, 0.07, 0.8, 5).rotateZ(0.6).translate(0.22, 1.1, 0), new THREE.CylinderGeometry(0.04, 0.07, 0.8, 5).rotateZ(-0.6).translate(-0.22, 1.1, 0)]);
  W.mosTrunk = new THREE.InstancedMesh(tg, mat(0x6d4c33), n);
  W.mosBasin = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), mat(0xffffff), n);
  W.mosFruit = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.11, 1), seeThrough(new THREE.MeshLambertMaterial({ color: 0xffffff })), n * FRUIT_PER_TREE);
  W.mosFlower = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.07, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), n * 10);
  add(W.mosCanopy, W.scene, SH > 0); add(W.mosTrunk, W.scene, SH > 1); W.scene.add(W.mosBasin, W.mosFruit, W.mosFlower); W.mosBasin.receiveShadow = !!SH;
  updateMosambi(true);
}
export function updateMosambi(full) {
  const r = mulberry(11); let fi = 0, fl = 0;
  S.mos.forEach((t, i) => {
    const s = 0.8 + Math.min(1.6, t.age / 365 / 4) * 0.75, h = 1.0;
    if (full) {
      tmpM.compose(tmpV.set(t.x, 0, t.z), tmpQ.setFromEuler(tmpE.set(0, i * 1.7, 0)), tmpS.set(1, h, 1)); W.mosTrunk.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(t.x, h + s * 0.75, t.z), tmpQ.setFromEuler(tmpE.set(0, i * 2.3, 0)), tmpS.set(s, s * 0.9, s)); W.mosCanopy.setMatrixAt(i, tmpM);
      tmpQ.setFromAxisAngle(tmpV.set(1, 0, 0), -Math.PI / 2); tmpM.compose(tmpV.set(t.x, 0.05, t.z), tmpQ, tmpS.set(1.4, 1.4, 1)); W.mosBasin.setMatrixAt(i, tmpM);
    }
    const hh = t.health / 100, dry = t.moisture < 0.25;
    tmpC.setRGB(0.2 + (1 - hh) * 0.5 + (dry ? 0.1 : 0), 0.42 + hh * 0.18 - (dry ? 0.06 : 0), 0.14 + (1 - hh) * 0.05); W.mosCanopy.setColorAt(i, tmpC);
    tmpC.setRGB(t.moisture > 0.55 ? 0.33 : 0.55, t.moisture > 0.55 ? 0.22 : 0.33, t.moisture > 0.55 ? 0.14 : 0.2).lerp(new THREE.Color(0.35, 0.5, 0.2), Math.min(1, t.weeds / 80)); W.mosBasin.setColorAt(i, tmpC);
    if (mosHasFruit(t)) {
      const k = Math.min(FRUIT_PER_TREE, Math.ceil(t.fruits / 45)); const ripe = mosCanHarvest(t);
      for (let j = 0; j < k; j++) {
        const a = r() * Math.PI * 2, e = r() * 1.1 - 0.45, sc = 0.6 + Math.min(1, t.fw / 220) * 1.0;
        tmpM.compose(tmpV.set(t.x + Math.cos(a) * s * Math.cos(e) * 1.05, h + s * 0.75 + Math.sin(e) * s * 0.85, t.z + Math.sin(a) * s * Math.cos(e) * 1.05), tmpQ.identity(), tmpS.set(sc, sc, sc));
        W.mosFruit.setMatrixAt(fi, tmpM); W.mosFruit.setColorAt(fi, tmpC.set(ripe ? 0xd9c536 : 0x76a02e)); fi++;
      }
    } else if (t.stage === 1) {
      for (let j = 0; j < 10; j++) { const a = r() * 6.28, e = r(); tmpM.compose(tmpV.set(t.x + Math.cos(a) * s * 1.02, h + s * 0.6 + e * s * 0.7, t.z + Math.sin(a) * s * 1.02), tmpQ.identity(), tmpS.set(1, 1, 1)); W.mosFlower.setMatrixAt(fl++, tmpM); }
    }
  });
  W.mosFruit.count = fi; W.mosFlower.count = fl;
  for (const m of [W.mosCanopy, W.mosBasin, W.mosFruit]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  W.mosTrunk.instanceMatrix.needsUpdate = true; W.mosFlower.instanceMatrix.needsUpdate = true;
  if (full) for (const m of [W.mosCanopy, W.mosTrunk, W.mosBasin]) m.computeBoundingSphere();
  W.mosFruit.computeBoundingSphere(); W.mosFlower.computeBoundingSphere();
}
/** One arching pinnate frond: rachis curve with a V-folded leaflet strip (alpha-tested texture). */
function frondGeo(len, elev, droop, width) {
  const seg = 10, pos = [], uv = [], idx = []; let x = 0, y = 0;
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, a = elev - droop * u * u, w = width * (0.25 + 0.75 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.95));
    if (i) { x += Math.cos(a) * len / seg; y += Math.sin(a) * len / seg; }
    const fold = w * 0.28;
    pos.push(-w / 2, y + fold, x, 0, y, x, w / 2, y + fold, x); uv.push(0, u, 0.5, u, 1, u);
    if (i) { const b = (i - 1) * 3, c = i * 3; idx.push(b, c, b + 1, c, c + 1, b + 1, b + 1, c + 1, b + 2, c + 1, c + 2, b + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function palmCrownGeo() {
  const parts = []; const r = mulberry(9), N = 22;
  for (let i = 0; i < N; i++) {
    const tier = i / N, elev = 1.25 - tier * 1.35, len = 3.4 + (1 - Math.abs(tier - 0.45)) * 1.6;
    const g = frondGeo(len, elev, 0.9 + tier * 0.6, 1.5);
    g.rotateY(i * 2.39996 + r() * 0.2); g.translate(0, 0.1 + (1 - tier) * 0.5, 0); parts.push(g);
  }
  // short spear leaves in the centre
  for (let i = 0; i < 3; i++) { const g = frondGeo(1.6, 1.45, 0.1, 0.4); g.rotateY(i * 2.1); g.translate(0, 0.5, 0); parts.push(g); }
  return mergeGeometries(parts);
}
/** Dither away foliage that sits between the camera and the player (or right next to the camera) so the view never gets buried in fronds. */
W.focus = { value: new THREE.Vector3() };
function seeThrough(m) {
  m.onBeforeCompile = sh => {
    sh.uniforms.uFocus = W.focus;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>', `#include <project_vertex>
      #ifdef USE_INSTANCING
      vWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
      vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nuniform vec3 uFocus;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      {
        vec3 a = cameraPosition, b = uFocus + vec3(0.0, 1.0, 0.0), ab = b - a;
        float t = clamp(dot(vWP - a, ab) / max(dot(ab, ab), 1e-3), 0.0, 1.0);
        float d = distance(vWP, a + ab * t);
        float lim = t < 0.97 ? 2.2 : 0.0;
        float n = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453);
        if (d < lim && n > (d - 1.0) / 1.2) discard;
        if (distance(vWP, a) < 2.5) discard;
      }`);
  };
  return m;
}
function buildPalms() {
  const n = S.palms.length;
  const tg = new THREE.CylinderGeometry(0.42, 0.55, 1, 9); tg.translate(0, 0.5, 0);
  const tm = mat(0xffffff, { map: TEX.trunk.clone() }); tm.map.repeat.set(2, 1); tm.map.needsUpdate = true;
  W.palmTrunk = new THREE.InstancedMesh(tg, tm, n);
  W.palmCrown = new THREE.InstancedMesh(palmCrownGeo(), seeThrough(new THREE.MeshLambertMaterial({ map: TEX.frond, alphaTest: 0.35, side: THREE.DoubleSide })), n);
  const bg = new THREE.DodecahedronGeometry(0.38, 1); const bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) bp.setY(i, bp.getY(i) * 1.25);
  W.palmBunch = new THREE.InstancedMesh(bg, mat(0xffffff), n * 4);
  W.palmBasin = new THREE.InstancedMesh(new THREE.CircleGeometry(2, 14), mat(0xffffff), n);
  W.palmStack = new THREE.InstancedMesh(new THREE.BoxGeometry(6, 0.25, 1.2), mat(0x7a6a3a), n);
  add(W.palmTrunk, W.scene, SH > 0); add(W.palmCrown, W.scene, SH > 1, false); add(W.palmBunch, W.scene, false); W.scene.add(W.palmBasin, W.palmStack); W.palmBasin.receiveShadow = !!SH;
  updatePalms(true);
}
export function updatePalms(full) {
  let bi = 0;
  S.palms.forEach((p, i) => {
    const age = p.age / 365, th = 0.5 + Math.max(0, age - 2) * 0.45, sc = 0.75 + Math.min(1.3, age / 5.5);
    const rot = ((i * 2654435761) % 360) * Math.PI / 180;
    if (full) {
      tmpM.compose(tmpV.set(p.x, 0, p.z), tmpQ.setFromEuler(tmpE.set(0, rot, 0)), tmpS.set(1, th, 1)); W.palmTrunk.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(p.x, th, p.z), tmpQ.setFromEuler(tmpE.set((i % 7 - 3) * 0.015, rot, (i % 5 - 2) * 0.015)), tmpS.set(sc, sc, sc)); W.palmCrown.setMatrixAt(i, tmpM);
      tmpQ.setFromAxisAngle(tmpV.set(1, 0, 0), -Math.PI / 2); tmpM.compose(tmpV.set(p.x, 0.05, p.z), tmpQ, tmpS.set(1, 1, 1)); W.palmBasin.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(p.x + 4.5, 0.12, p.z + 3.9), tmpQ.identity(), tmpS.set(0.8, 1, 1)); W.palmStack.setMatrixAt(i, tmpM); // pruned-frond stacks in the inter-row
    }
    const hh = p.health / 100; tmpC.setRGB(0.32 + (1 - hh) * 0.5, 0.52 + hh * 0.2, 0.24); W.palmCrown.setColorAt(i, tmpC);
    tmpC.setRGB(p.moisture > 0.55 ? 0.22 : 0.38, p.moisture > 0.55 ? 0.18 : 0.31, 0.14).lerp(new THREE.Color(0.35, 0.5, 0.2), Math.min(1, p.weeds / 80)); W.palmBasin.setColorAt(i, tmpC);
    const show = [...p.ripe.map(d => (d > 7 ? 2 : 1)), ...p.bunches.filter(b => b > 70).map(() => 0)].slice(0, 4);
    show.forEach((ripe, j) => { const a = rot + j * 1.6; tmpM.compose(tmpV.set(p.x + Math.cos(a) * 0.6, th + 0.15, p.z + Math.sin(a) * 0.6), tmpQ.identity(), tmpS.set(1, 1, 1)); W.palmBunch.setMatrixAt(bi, tmpM); W.palmBunch.setColorAt(bi, tmpC.set(ripe === 1 ? 0xe0491a : ripe === 2 ? 0x8a2a10 : 0x2b1d22)); bi++; });
  });
  W.palmBunch.count = bi;
  for (const m of [W.palmCrown, W.palmBasin, W.palmBunch]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  W.palmTrunk.instanceMatrix.needsUpdate = true; W.palmStack.instanceMatrix.needsUpdate = true;
  if (full) for (const m of [W.palmCrown, W.palmTrunk, W.palmBasin, W.palmStack]) m.computeBoundingSphere();
  W.palmBunch.computeBoundingSphere();
}

/* ------------------------------------------------------------------ plots (tiles + plants) */
const PER_TILE = 9;
function buildPlots() {
  W.plotTiles = []; W.plotCrops = []; W.plotFlood = []; W.plotCropKey = [];
  const tile = PLOT_SIZE / 8;
  const crossed = (() => { const a = new THREE.PlaneGeometry(1.6, 1); a.translate(0, 0.5, 0); const b = a.clone().rotateY(Math.PI / 2); const c = a.clone().rotateY(Math.PI / 4); return mergeGeometries([a, b, c]); })();
  S.plots.forEach((p, i) => {
    const tiles = new THREE.InstancedMesh(new THREE.PlaneGeometry(tile * 0.99, tile * 0.99).rotateX(-Math.PI / 2), mat(0xffffff, { map: TEX.furrow }), 64);
    tiles.receiveShadow = !!SH;
    for (let k = 0; k < 64; k++) { const cx = k % 8, cz = Math.floor(k / 8); tmpM.makeTranslation(p.x + (cx + 0.5) * tile, 0.05, p.z + (cz + 0.5) * tile); tiles.setMatrixAt(k, tmpM); }
    const crops = new THREE.InstancedMesh(crossed, new THREE.MeshLambertMaterial({ map: TEX.paddy, alphaTest: 0.4, side: THREE.DoubleSide }), 64 * PER_TILE);
    W.scene.add(tiles, crops); tiles.computeBoundingSphere(); W.plotTiles.push(tiles); W.plotCrops.push(crops); W.plotCropKey.push('');
    const fl = plane(PLOT_SIZE, PLOT_SIZE, mat(0x5b8fb5, { transparent: true, opacity: 0.45 }), p.x + PLOT_SIZE / 2, p.z + PLOT_SIZE / 2, 0.14); fl.visible = false; fl.receiveShadow = false; W.plotFlood.push(fl);
    box(PLOT_SIZE + 2, 0.4, 1, 0x8d7a55, p.x + PLOT_SIZE / 2, 0.2, p.z - 1); box(1, 0.4, PLOT_SIZE + 2, 0x8d7a55, p.x - 1, 0.2, p.z + PLOT_SIZE / 2);
    signboard(p.id, p.owner === 'nbr' ? 'పొరుగు పొలం' : 'కౌలు పొలం', p.x + 4, p.z - 2.5, 0, 2.6, p.owner === 'nbr' ? '#6d4c41' : '#2e7d32');
    if (p.owner !== 'nbr') { const gx = p.x + PLOT_SIZE / 2, gz = p.z + 1.5; box(1.4, 1, 0.3, 0x546e7a, gx, 0.5, gz - 2.8); W.anchors[`gate_${i}`] = { x: gx, z: gz, name: `Canal gate ${p.id}` }; }
  });
  W.tileHL = new THREE.Mesh(new THREE.RingGeometry(tile * 0.62, tile * 0.7, 4, 1).rotateX(-Math.PI / 2).rotateY(Math.PI / 4), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.8, depthWrite: false })); W.tileHL.visible = false; W.scene.add(W.tileHL);
  updatePlots();
}
export function updatePlots() {
  const tile = PLOT_SIZE / 8, r = mulberry(3);
  S.plots.forEach((p, i) => {
    const tiles = W.plotTiles[i], crops = W.plotCrops[i]; let cn = 0;
    const wet = Math.min(1, p.moisture), crop = CROPS[p.crop], key = p.crop || '';
    if (W.plotCropKey[i] !== key && crop) { crops.material.map = TEX[p.crop] || TEX.paddy; crops.material.needsUpdate = true; W.plotCropKey[i] = key; }
    for (let k = 0; k < 64; k++) {
      const soil = p.soil[k], sown = p.sown[k], cut = p.cut[k];
      if (cut) tmpC.setRGB(0.72, 0.62, 0.38);
      else if (soil >= 2) tmpC.setRGB(0.5 - wet * 0.16, 0.37 - wet * 0.11, 0.26 - wet * 0.06);
      else if (soil === 1) tmpC.setRGB(0.58 - wet * 0.16, 0.45 - wet * 0.11, 0.32 - wet * 0.06);
      else tmpC.setRGB(0.64 - wet * 0.12, 0.54 - wet * 0.1, 0.38 - wet * 0.05).lerp(new THREE.Color(0.5, 0.58, 0.3), Math.min(1, p.weeds / 110)).multiplyScalar(0.94 + ((k * 7919) % 13) / 100);
      if (sown && !cut) tmpC.multiplyScalar(0.85);
      tmpC.convertSRGBToLinear(); // soil colours above are picked in sRGB
      tiles.setColorAt(k, tmpC);
      if (sown && !cut && crop && (p.stage === 'Growing' || p.stage === 'Ready')) {
        const cx = k % 8, cz = Math.floor(k / 8), base = p.crop === 'maize' ? 2.4 : p.crop === 'cotton' ? 1.4 : p.crop === 'paddy' ? 1.0 : 0.6, hgt = 0.08 + p.growth * base;
        const col = new THREE.Color(1, 1, 1); if (p.stage === 'Ready' && (p.crop === 'paddy' || p.crop === 'maize')) col.setRGB(1.25, 1.05, 0.55); else if (p.growth > 0.8 && p.crop === 'paddy') col.setRGB(1.15, 1.08, 0.7); col.lerp(new THREE.Color(0.9, 0.8, 0.5), (1 - p.health / 100) * 0.6);
        for (let s = 0; s < PER_TILE; s++) {
          const ox = ((s % 3) + 0.5) / 3, oz = (Math.floor(s / 3) + 0.5) / 3, j = (r() - 0.5) * 0.25;
          tmpM.compose(tmpV.set(p.x + (cx + ox + j * 0.3) * tile, 0.05, p.z + (cz + oz) * tile), tmpQ.setFromEuler(tmpE.set(0, r() * 3, 0)), tmpS.set(tile / 3 * 1.05, hgt, tile / 3 * 1.05));
          crops.setMatrixAt(cn, tmpM); crops.setColorAt(cn++, col);
        }
      }
    }
    crops.count = cn; tiles.instanceColor.needsUpdate = true; crops.instanceMatrix.needsUpdate = true; if (crops.instanceColor) crops.instanceColor.needsUpdate = true; crops.computeBoundingSphere();
    W.plotFlood[i].visible = p.moisture > 1.0 || (p.gate && canalFlowing() && p.owner !== 'nbr');
  });
}
export function highlightTile(p, k) {
  if (!p) { W.tileHL.visible = false; return; }
  const tile = PLOT_SIZE / 8; W.tileHL.visible = true; W.tileHL.position.set(p.x + ((k % 8) + 0.5) * tile, 0.2, p.z + (Math.floor(k / 8) + 0.5) * tile);
}

/* ------------------------------------------------------------------ tractor, implements, player */
export const TRACTOR_COLS = [0xc62828, 0x1565c0, 0x2e7d32, 0xef6c00, 0x424242];
function implementModel(id) {
  const g = new THREE.Group(), steel = mat(0x455a64), orange = mat(0xef6c00), blue = mat(0x1565c0);
  if (id === 'cultivator') { box(2.2, 0.15, 0.4, steel, 0, 0.6, 0, g); for (let i = 0; i < 9; i++) { const t = box(0.06, 0.6, 0.12, 0x263238, -1 + i * 0.25, 0.3, i % 2 ? 0.2 : -0.1, g); t.rotation.x = -0.4; } }
  else if (id === 'rotavator') { box(2.2, 0.6, 0.8, orange, 0, 0.5, 0, g); box(0.4, 0.5, 0.4, steel, 0, 0.95, 0.2, g); }
  else if (id === 'seeddrill') { box(2.4, 0.7, 0.7, blue, 0, 1.0, 0, g); for (let i = 0; i < 9; i++) box(0.05, 0.7, 0.05, 0x263238, -1.1 + i * 0.27, 0.35, 0.1, g); cyl(0.3, 0.3, 2.4, 0x37474f, 0, 0.3, -0.35, 10, g).rotation.z = Math.PI / 2; }
  else if (id === 'sprayer') { cyl(0.6, 0.6, 1.2, 0xfdd835, 0, 1.1, 0, 14, g); box(6, 0.08, 0.08, steel, 0, 1.0, -0.6, g); for (let i = 0; i < 12; i++) box(0.04, 0.2, 0.04, 0x263238, -2.8 + i * 0.5, 0.88, -0.6, g); }
  else if (id === 'harvester') { box(2.8, 0.8, 1.2, 0x2e7d32, 0, 0.6, 0, g); const reel = cyl(0.35, 0.35, 2.6, 0xfdd835, 0, 1.0, -0.4, 8, g); reel.rotation.z = Math.PI / 2; g.userData.reel = reel; box(0.4, 1.6, 0.4, 0x2e7d32, 0.9, 1.6, 0.4, g); }
  else if (id === 'trailer') { box(2, 0.8, 3.2, blue, 0, 1.0, 0, g); box(0.1, 0.1, 1.5, 0x222222, 0, 0.65, 2.1, g); const tw = cyl(0.45, 0.45, 2.3, 0x222222, 0, 0.45, 0.2, 12, g); tw.rotation.z = Math.PI / 2; const cargo = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 0), mat(0xb5401e)); cargo.scale.set(1, 0.5, 1.4); cargo.position.y = 1.45; cargo.visible = false; g.add(cargo); g.userData.cargo = cargo; }
  return g;
}
function buildTractor() {
  const t = new THREE.Group(); W.tractorMat = new THREE.MeshLambertMaterial({ color: TRACTOR_COLS[0] }); const red = W.tractorMat, blk = mat(0x222222);
  box(1.3, 0.95, 2.4, red, 0, 1.15, 0.5, t); box(1.36, 0.25, 0.3, 0x9e9e9e, 0, 1.0, 1.72, t); box(1.5, 0.25, 1.2, red, 0, 1.6, -0.9, t);
  for (const s of [-1, 1]) { const f = box(0.55, 0.1, 1.4, red, s * 0.95, 1.65, -0.95, t); f.rotation.z = s * 0.2; }
  box(0.9, 0.9, 0.12, mat(0x99c2e0, { transparent: true, opacity: 0.45 }), 0, 2.25, -0.3, t);
  box(1.6, 0.1, 1.6, red, 0, 2.8, -0.9, t); for (const x of [-0.7, 0.7]) for (const z of [-0.2, -1.6]) box(0.07, 1.2, 0.07, blk, x, 2.2, z, t);
  box(0.6, 0.55, 0.6, mat(0x3e2723), 0, 1.95, -1.15, t); cyl(0.04, 0.05, 1.3, 0x333333, 0.45, 2.1, 1.2, 6, t); // seat, exhaust
  t.userData.steer = [];
  const wh = (r, w, x, z) => {
    const front = z > 0, par = front ? new THREE.Group() : t; if (front) { par.position.set(x, r, z); t.add(par); t.userData.steer.push(par); }
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 16), mat(0xffffff, { map: TEX.tyre })); m.rotation.z = Math.PI / 2; if (!front) m.position.set(x, r, z); add(m, par);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, w + 0.02, 10), mat(0xfdd835)); hub.rotation.z = Math.PI / 2; hub.position.copy(m.position); add(hub, par); return m;
  };
  t.userData.wheels = [wh(0.85, 0.5, -0.95, -1.0), wh(0.85, 0.5, 0.95, -1.0), wh(0.45, 0.3, -0.72, 1.4), wh(0.45, 0.3, 0.72, 1.4)];
  const driver = makePerson({ shirt: 0xf5f5f5 }); driver.position.set(0, 1.1, -1.1); driver.visible = false; t.add(driver); t.userData.driver = driver;
  t.userData.impl = {}; for (const id of ['cultivator', 'rotavator', 'seeddrill', 'sprayer', 'trailer']) { const m = implementModel(id); m.position.set(0, 0, id === 'trailer' ? -4.2 : -2.5); m.visible = false; t.add(m); t.userData.impl[id] = m; }
  const hv = implementModel('harvester'); hv.position.set(0, 0, 2.6); hv.visible = false; t.add(hv); t.userData.impl.harvester = hv;
  W.tractor = t; W.scene.add(t);
  W.parked = {}; let px = 30; for (const id of ['cultivator', 'rotavator', 'seeddrill', 'sprayer', 'harvester']) { const m = implementModel(id); m.position.set(px, 0, -1); m.rotation.y = Math.PI / 2; m.visible = false; W.scene.add(m); W.parked[id] = m; px += 3.2; }
  const tr = implementModel('trailer'); tr.position.set(24, 0, 6); tr.rotation.y = Math.PI / 2; W.scene.add(tr); W.parked.trailer = tr;
  // dust behind implements
  const n = 60, dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  W.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xa68a64, size: 0.5, transparent: true, opacity: 0.55, depthWrite: false })); W.dust.userData = { life: new Float32Array(n), i: 0 }; W.scene.add(W.dust);
}
export function emitDust(x, z) { const d = W.dust, a = d.geometry.attributes.position.array, u = d.userData; const i = u.i++ % u.life.length; a[i * 3] = x + (Math.random() - 0.5) * 2; a[i * 3 + 1] = 0.3; a[i * 3 + 2] = z + (Math.random() - 0.5) * 2; u.life[i] = 1; }
function updateDust(dt) { const d = W.dust, a = d.geometry.attributes.position.array, u = d.userData; for (let i = 0; i < u.life.length; i++) { if (u.life[i] <= 0) { a[i * 3 + 1] = -50; continue; } u.life[i] -= dt * 0.7; a[i * 3 + 1] += dt * 1.2; } d.geometry.attributes.position.needsUpdate = true; }
function buildPlayer() {
  W.player = makePerson({}); W.scene.add(W.player);
  W.ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.35, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.85 })); W.ring.visible = false; W.scene.add(W.ring);
}
function buildRain() {
  const n = 2500, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - 0.5) * 80; a[i * 3 + 1] = Math.random() * 40; a[i * 3 + 2] = (Math.random() - 0.5) * 80; }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  W.rain = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xaac4dd, size: 0.12, transparent: true, opacity: 0.7 })); W.rain.visible = false; W.scene.add(W.rain);
}

/* ------------------------------------------------------------------ per-frame environment */
const C = (h) => new THREE.Color(h);
const SKY = { dayTop: C(0x3f83cc), dayHor: C(0xcfe0ea), duskTop: C(0x384a7a), duskHor: C(0xf2a066), nightTop: C(0x060b18), nightHor: C(0x1a2640), rainTop: C(0x5d6a76), rainHor: C(0x9aa4ac), ridge: C(0x4f5a45) };
export function updateEnvironment(dt, focus, raining, camPos) {
  const { doy } = dateOf(day()), st = sunTimes(doy), h = hourF();
  const dayF = Math.min(1, Math.max(0, (h - st.rise + 0.5) / 1.2)) * Math.min(1, Math.max(0, (st.set + 0.5 - h) / 1.2));
  const ang = ((h - st.rise) / (st.set - st.rise)) * Math.PI;
  const sx = Math.cos(ang), sy = Math.sin(ang);
  W.sun.position.set(focus.x + sx * 120, Math.max(10, sy * 160), focus.z - 50);
  W.sun.target.position.set(focus.x, 0, focus.z);
  const cloud = S.weather.cloud, dusk = Math.max(0, 1 - Math.abs(h - st.set) / 1.0, 1 - Math.abs(h - st.rise) / 1.0);
  W.sun.intensity = (0.3 + 1.9 * dayF) * (1 - cloud * 0.5);
  W.sun.color.setRGB(1, 0.92 - dusk * 0.25, 0.82 - dusk * 0.4);
  W.hemi.intensity = 0.5 + 0.8 * dayF;
  const top = SKY.nightTop.clone().lerp(SKY.dayTop, dayF).lerp(SKY.duskTop, dusk * 0.6 * dayF).lerp(SKY.rainTop, cloud * 0.7 * dayF);
  const hor = SKY.nightHor.clone().lerp(SKY.dayHor, dayF).lerp(SKY.duskHor, dusk * 0.8 * Math.max(dayF, 0.3)).lerp(SKY.rainHor, cloud * 0.6 * dayF);
  W.skyMat.uniforms.top.value.copy(top); W.skyMat.uniforms.hor.value.copy(hor); W.skyMat.uniforms.sunDir.value.set(sx, sy, -0.3); W.skyMat.uniforms.glow.value = 1 - cloud * 0.7;
  W.scene.fog.color.copy(hor);
  if (W.ridge) { W.ridgeMat.color.copy(hor).lerp(top, 0.25).multiplyScalar(0.82 + 0.1 * dayF); W.ridge2Mat.color.copy(hor).lerp(SKY.ridge, 0.35 * (0.3 + 0.7 * dayF)).multiplyScalar(0.78 + 0.12 * dayF); W.ridge.position.set((camPos || focus).x, 0, (camPos || focus).z); W.ridge2.position.copy(W.ridge.position); }
  const cp = camPos || focus; W.sky.position.set(cp.x, 0, cp.z); W.stars.position.copy(W.sky.position);
  W.stars.material.opacity = Math.max(0, 1 - dayF * 3) * (1 - cloud);
  const t = performance.now() / 1000;
  for (const c of W.clouds) { c.position.x += dt * (3 + S.weather.wind * 0.3); if (c.position.x > 750) c.position.x = -650; c.material.opacity = (0.35 + cloud * 0.6) * (0.25 + dayF * 0.75); c.material.color.setScalar(0.5 + dayF * 0.5 - cloud * 0.2); }
  W.birds.visible = dayF > 0.5 && !raining; if (W.birds.visible) { W.birds.position.set(focus.x + Math.cos(t * 0.05) * 120, 35 + Math.sin(t * 0.3) * 4, focus.z + Math.sin(t * 0.05) * 120); W.birds.rotation.y = -t * 0.05; W.birds.children.forEach((b, i) => (b.scale.y = 0.6 + Math.sin(t * 8 + i) * 0.5)); }
  W.rain.visible = raining;
  if (raining) { W.rain.position.set(focus.x, 0, focus.z); const a = W.rain.geometry.attributes.position.array; for (let i = 1; i < a.length; i += 3) { a[i] -= dt * 28; if (a[i] < 0) a[i] += 40; } W.rain.geometry.attributes.position.needsUpdate = true; }
  for (const id of ['palm', 'mos']) {
    const run = pumpRunning(id), pm = S.pumps[id];
    W.pumpLamps[id].material.color.set(pm.broken ? 0xff3030 : run ? 0x30ff60 : 0x553333);
    const w = W.cisterns[id]; w.position.y = run ? 0.75 + Math.sin(t * 3) * 0.03 : Math.max(0.1, w.position.y - dt * 0.05);
    W.streams[id].visible = run; if (run) W.streams[id].scale.x = 1 + Math.sin(t * 20) * 0.1;
  }
  if (W.valveWheels) { W.valveWheels.valve_palm0.material.color.set(S.pumps.palm.valves[0] ? 0x2e7d32 : 0xd32f2f); W.valveWheels.valve_palm1.material.color.set(S.pumps.palm.valves[1] ? 0x2e7d32 : 0xd32f2f); W.valveWheels.valve_mos.material.color.set(S.pumps.mos.valves[0] ? 0x2e7d32 : 0xd32f2f); }
  W.canalWater.material.opacity = canalFlowing() ? 0.92 : 0.3; if (canalFlowing()) W.canalTex.offset.x -= dt * 0.15;
  if (W.flag) W.flag.rotation.y = Math.sin(t * 2) * 0.3;
  updateDust(dt);
  updateInterior(dt, t, dayF);
  updateDetails(dt, t);
  if (W.tractor.userData.impl.harvester.visible) W.tractor.userData.impl.harvester.userData.reel.rotation.x += dt * 4;
  if (W.sun.castShadow) W.sun.shadow.camera.updateProjectionMatrix();
  return dayF;
}
