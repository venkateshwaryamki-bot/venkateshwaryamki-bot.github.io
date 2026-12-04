// GRAMEEN – game shell: input, player, tractor, camera, interactions and UI.
import * as THREE from 'three';
import * as G from './sim.js';
import { W, buildWorld, updateMosambi, updatePalms, updatePlots, updateEnvironment, OUTFITS } from './world.js';

const { S: _unused, ITEMS, CROPS, fmtMoney: rs, clamp } = G;
const $ = s => document.querySelector(s);
const st = () => G.S;
const SAVE_KEY = i => `grameen_slot${i}`;
const settings = Object.assign({ quality: 1, speed: 1, ui: 1 }, JSON.parse(localStorage.getItem('grameen_settings') || '{}'));
const saveSettings = () => localStorage.setItem('grameen_settings', JSON.stringify(settings));

let mode = 'menu';          // menu | play
let panel = null;           // open management screen id
let dialog = null;          // {title, html}
let driving = false, camMode = 0; // 0 third person, 1 first person, 2 map
const cam = { yaw: Math.PI, pitch: 0.35, dist: 9, mapX: 60, mapZ: 0, mapH: 260 };
let minuteAcc = 0, visAcc = 0, lastDay = -1, saveAcc = 0;
let target = null;          // current interaction target
let mapPick = null;
const joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 };
const look = { id: null, x: 0, y: 0 };
const pinch = { d: 0 };
const keys = {};

/* ================================================================== boot */
document.documentElement.style.setProperty('--ui', settings.ui);
G.ui.notify = (t, lvl) => { if (mode === 'play') toast(t, lvl); };
G.ui.money = a => { if (mode !== 'play') return; const el = document.createElement('div'); el.className = 'money ' + (a >= 0 ? 'up' : 'down'); el.textContent = (a >= 0 ? '+₹' : '−₹') + rs(Math.abs(a)); $('#hud').appendChild(el); setTimeout(() => el.remove(), 1800); };
showMenu();

function startGame(fresh, name, slot = 0) {
  if (fresh) G.newGame(name || 'Grameen Farm');
  else { const raw = localStorage.getItem(SAVE_KEY(slot)); if (!raw) return toast('No saved game in that slot.', 2); G.setState(JSON.parse(raw)); }
  $('#menu').classList.add('hidden');
  if (!W.renderer) { buildWorld($('#c'), settings.quality); window.addEventListener('resize', onResize); requestAnimationFrame(loop); }
  else { rebuildDynamic(); }
  mode = 'play'; panel = null; dialog = null; driving = false; camMode = 0; cam.yaw = 0;
  W.player.position.set(st().player.x, 0.3, st().player.z); W.player.rotation.y = st().player.ry;
  placeTractor(); W.shirt.color.set(OUTFITS[st().player.outfit || 0]);
  lastDay = G.day(); updateMosambi(false); updatePalms(false); updatePlots(); refreshStoreVisuals();
  $('#hud').classList.remove('hidden'); $('#controls').classList.remove('hidden');
  renderUI();
  if (fresh) openDialog('Welcome to GRAMEEN', `<p>You wake at 6:00 AM on 5 Jan 2026 in your farmhouse near Mahabubnagar.</p>
    <ul><li><b>Move:</b> left thumb joystick. <b>Look:</b> drag the right side. Pinch to zoom.</li>
    <li>Walk up to a tree, pump house, bed, shop… and tap the <b>action buttons</b> (bottom right).</li>
    <li><b>FARM</b> (top right) opens the office: trees, fields, store, market, workers, accounts, save.</li>
    <li><b>MAP</b> shows the whole farm and lets you travel quickly.</li></ul>
    <p>First goals: harvest the <b>mature mosambi</b> (east of the house) and <b>ripe oil palm bunches</b> (north), then sell them in the village (east along the road). Keep the pumps running – January is dry.</p>`);
}
function rebuildDynamic() { updateMosambi(true); updatePalms(true); updatePlots(); }
function onResize() { W.camera.aspect = innerWidth / innerHeight; W.camera.updateProjectionMatrix(); W.renderer.setSize(innerWidth, innerHeight, false); }

/* ================================================================== main menu */
function showMenu() {
  mode = 'menu'; $('#hud').classList.add('hidden'); $('#controls').classList.add('hidden');
  const slots = [0, 1, 2, 3].map(i => { const r = localStorage.getItem(SAVE_KEY(i)); if (!r) return null; try { const s = JSON.parse(r); return { i, name: s.name, date: G.fmtDate(Math.floor(s.min / 1440)), cash: s.cash }; } catch { return null; } }).filter(Boolean);
  $('#menu').classList.remove('hidden');
  $('#menu').innerHTML = `<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="tag">Build Your Land. Grow Your Legacy.</p></div>
  <div class="menucard">
    ${slots.length ? `<h3>Continue</h3>${slots.map(s => `<button class="big" data-act="load:${s.i}">${s.i === 0 ? 'Autosave' : 'Slot ' + s.i}: ${esc(s.name)}<small>${s.date} · ₹${rs(s.cash)}</small></button>`).join('')}` : ''}
    <h3>New farm</h3>
    <input id="farmname" maxlength="24" value="Grameen Farm" />
    <button class="big primary" data-act="new">Start new farm</button>
    <h3>Graphics</h3>
    <div class="row">${['Low', 'Medium', 'High'].map((q, i) => `<button class="${settings.quality === i ? 'on' : ''}" data-act="quality:${i}">${q}</button>`).join('')}</div>
    <p class="small">Web prototype of the GRAMEEN Unity M1 build. All farm rules (weather, water balance, mosambi bahar, oil palm bunches, crops, market, labour, loans) are simulated. Progress saves on the phone.</p>
  </div>`;
}

/* ================================================================== loop */
const clock = new THREE.Clock();
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, clock.getDelta());
  if (mode === 'play') {
    const paused = panel || dialog;
    if (!paused) {
      minuteAcc += dt * settings.speed;
      if (minuteAcc >= 1) { const m = Math.floor(minuteAcc); minuteAcc -= m; G.advanceMinutes(m); tractorFuel(m); }
      if (camMode === 2) updateMapCam(dt); else { if (driving) driveTractor(dt); else movePlayer(dt); }
      findTarget();
    }
    visAcc += dt; saveAcc += dt;
    if (G.day() !== lastDay) { lastDay = G.day(); updateMosambi(false); updatePalms(false); autosave(); }
    if (visAcc > 1.5) { visAcc = 0; updatePlots(); updateMosambi(false); updatePalms(false); refreshStoreVisuals(); renderHud(); if (!paused) renderActions(); }
    if (camMode !== 2) updateCamera(dt);
    updateEnvironment(dt, camMode === 2 ? { x: cam.mapX, z: cam.mapZ } : W.player.position, G.rainThisHour(Math.floor(G.hourF())) > 0);
    W.roof.visible = !(inHouse(W.player.position) && camMode !== 2);
  } else if (W.renderer) { // menu fly-over
    const t = performance.now() / 20000; W.camera.position.set(80 + Math.cos(t) * 140, 60, 40 + Math.sin(t) * 140); W.camera.lookAt(80, 0, 40);
    updateEnvironment(dt, { x: 80, z: 40 }, false);
  }
  if (W.renderer) W.renderer.render(W.scene, W.camera);
}
const inHouse = p => p.x > -12 && p.x < 12 && p.z > -8 && p.z < 8;

/* ================================================================== movement */
const WALLS = [ // simple box colliders [x0,z0,x1,z1] for building walls (doors left open)
  [-12.2, 7.8, -1.2, 8.2], [1.2, 7.8, 12.2, 8.2], [-12.2, -8.2, -7.2, -7.8], [-4.8, -8.2, -1.2, -7.8], [1.2, -8.2, 12.2, -7.8],
  [-12.2, -8.2, -11.8, 8.2], [11.8, -8.2, 12.2, 0.8], [11.8, 3.2, 12.2, 8.2], [-27.2, -6.2, -16.8, -5.8], [-27.2, 5.8, -16.8, 6.2], [-27.2, -6.2, -26.8, 6.2],
];
function blocked(x, z) { for (const w of WALLS) if (x > w[0] - 0.3 && x < w[2] + 0.3 && z > w[1] - 0.3 && z < w[3] + 0.3) return true; return false; }
function movePlayer(dt) {
  let mx = joy.x, mz = joy.y;
  if (keys.KeyW || keys.ArrowUp) mz = 1; if (keys.KeyS || keys.ArrowDown) mz = -1; if (keys.KeyA || keys.ArrowLeft) mx = -1; if (keys.KeyD || keys.ArrowRight) mx = 1;
  const mag = Math.min(1, Math.hypot(mx, mz)); const p = W.player;
  if (mag > 0.08) {
    const run = mag > 0.85 || keys.ShiftLeft, tired = st().player.energy < 8;
    const speed = (run ? 7.5 : 3.6) * (tired ? 0.5 : 1) * mag;
    const sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw);
    const vx = -sy * mz + cy * mx, vz = -cy * mz - sy * mx;
    const len = Math.hypot(vx, vz) || 1, nx = p.position.x + (vx / len) * speed * dt, nz = p.position.z + (vz / len) * speed * dt;
    if (!blocked(nx, p.position.z)) p.position.x = clamp(nx, -340, 620);
    if (!blocked(p.position.x, nz)) p.position.z = clamp(nz, -330, 330);
    p.rotation.y = Math.atan2(vx, vz);
    const ph = performance.now() / (run ? 110 : 170); const a = Math.sin(ph) * 0.6 * mag;
    p.userData.legs[0].rotation.x = a; p.userData.legs[1].rotation.x = -a; p.userData.arms[0].rotation.x = -a; p.userData.arms[1].rotation.x = a;
  } else for (const l of [...p.userData.legs, ...p.userData.arms]) l.rotation.x *= 0.8;
  p.position.y = inHouse(p.position) ? 0.3 : 0;
  st().player.x = p.position.x; st().player.z = p.position.z; st().player.ry = p.rotation.y;
}
let tSpeed = 0;
function driveTractor(dt) {
  const T = st().tractor;
  let thr = joy.y, steer = joy.x;
  if (keys.KeyW || keys.ArrowUp) thr = 1; if (keys.KeyS || keys.ArrowDown) thr = -1; if (keys.KeyA || keys.ArrowLeft) steer = -1; if (keys.KeyD || keys.ArrowRight) steer = 1;
  const max = T.lowered ? 2.5 : 8;
  if (T.fuel <= 0) { thr = 0; }
  tSpeed += (thr * max - tSpeed) * Math.min(1, dt * (Math.abs(thr) > 0.05 ? 1.2 : 2.5));
  if (keys.Space) tSpeed *= 0.85;
  T.ry -= steer * dt * 0.9 * clamp(tSpeed / 3, -1, 1);
  const nx = T.x + Math.sin(T.ry) * tSpeed * dt, nz = T.z + Math.cos(T.ry) * tSpeed * dt;
  if (!blocked(nx, nz)) { T.x = clamp(nx, -340, 620); T.z = clamp(nz, -330, 330); } else tSpeed = 0;
  placeTractor();
  for (const w of W.tractor.userData.wheels) w.rotation.x += tSpeed * dt / 0.8;
  W.player.position.set(T.x, -50, T.z); st().player.x = T.x - Math.cos(T.ry) * 2; st().player.z = T.z + Math.sin(T.ry) * 2;
  if (T.lowered && Math.abs(tSpeed) > 0.4 && T.hitch === 'rotavator') tillUnder();
}
function tractorFuel(min) { if (!driving) return; const T = st().tractor; const use = (Math.abs(tSpeed) > 0.3 ? (T.lowered ? 0.12 : 0.06) : 0.015) * min; T.fuel = Math.max(0, T.fuel - use); if (T.fuel === 0 && use > 0) toast('Tractor is out of diesel! Refuel at the farm drum or the fuel station.', 3); }
function placeTractor() {
  const T = st().tractor; W.tractor.position.set(T.x, 0, T.z); W.tractor.rotation.y = T.ry;
  W.tractor.userData.rotavator.visible = T.hitch === 'rotavator'; W.tractor.userData.rotavator.position.y = T.lowered ? 0.3 : 0.75;
  W.tractor.userData.trailer.visible = T.hitch === 'trailer';
  W.parkedRot.visible = !!st().machines.rotavator && T.hitch !== 'rotavator';
}
let tillMsgDay = -1;
function tillUnder() {
  const T = st().tractor, rx = T.x - Math.sin(T.ry) * 2.4, rz = T.z - Math.cos(T.ry) * 2.4, tile = G.PLOT_SIZE / 8;
  for (const p of st().plots) {
    if (rx < p.x || rx > p.x + G.PLOT_SIZE || rz < p.z || rz > p.z + G.PLOT_SIZE) continue;
    if (p.stage === 'Growing' || p.stage === 'Ready') { if (tillMsgDay !== G.day()) { toast(`${p.name} has a standing crop – raise the rotavator!`, 2); tillMsgDay = G.day(); } return; }
    for (const ox of [-0.9, 0, 0.9]) {
      const px = rx + Math.cos(T.ry) * ox, pz = rz - Math.sin(T.ry) * ox;
      const cx = Math.floor((px - p.x) / tile), cz = Math.floor((pz - p.z) / tile);
      if (cx < 0 || cx > 7 || cz < 0 || cz > 7) continue;
      const k = cz * 8 + cx; if (!p.tilled[k]) { p.tilled[k] = true; if (p.stage === 'Fallow' || p.stage === 'Harvested') { p.stage = 'Tilled'; } p.weeds = Math.max(0, p.weeds - 1.5); updatePlots(); if (G.tilledFrac(p) >= 0.8 && !p._told) { p._told = true; toast(`${p.name}: Ploughed – ready to sow.`, 1); } }
    }
    if (G.tilledFrac(p) >= 0.8) p.weeds = Math.min(p.weeds, 5);
  }
}

/* ================================================================== camera */
function updateCamera(dt) {
  if (keys.KeyQ) cam.yaw += dt * 1.8; if (keys.KeyE && !target) cam.yaw -= dt * 1.8;
  const f = driving ? W.tractor.position : W.player.position;
  if (camMode === 1) {
    const y = driving ? 2.6 : (inHouse(f) ? 2.0 : 1.7);
    W.camera.position.set(f.x, y, f.z);
    W.camera.lookAt(f.x - Math.sin(cam.yaw) * Math.cos(cam.pitch - 0.3), y - Math.sin(cam.pitch - 0.3), f.z - Math.cos(cam.yaw) * Math.cos(cam.pitch - 0.3));
    W.player.visible = false; return;
  }
  W.player.visible = !driving;
  if (driving && look.id === null) { let dy = (st().tractor.ry + Math.PI) - cam.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); cam.yaw += dy * Math.min(1, dt * 1.5); }
  const d = (driving ? 1.6 : 1) * cam.dist * (inHouse(f) ? 0.7 : 1);
  const tx = f.x + Math.sin(cam.yaw) * Math.cos(cam.pitch) * d, tz = f.z + Math.cos(cam.yaw) * Math.cos(cam.pitch) * d, ty = 1.6 + Math.sin(cam.pitch) * d;
  W.camera.position.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 8));
  W.camera.lookAt(f.x, 1.5, f.z);
}
function updateMapCam() { W.camera.position.set(cam.mapX, cam.mapH, cam.mapZ + cam.mapH * 0.25); W.camera.lookAt(cam.mapX, 0, cam.mapZ); W.player.visible = !driving; }

/* ================================================================== input */
const cv = () => $('#c');
window.addEventListener('keydown', e => { keys[e.code] = true; if (mode !== 'play') return; if (e.code === 'Escape') back(); if (panel || dialog) return; if (e.code === 'KeyE' && target) { const a = actionsFor(target)[0]; if (a) runAction(a.id); } if (e.code === 'KeyF') toggleDrive(); if (e.code === 'KeyR' && driving) toggleLower(); if (e.code === 'KeyC') cycleCam(); if (e.code === 'KeyM') toggleMap(); if (e.code === 'Tab') { e.preventDefault(); openPanel('overview'); } });
window.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('wheel', e => { if (mode !== 'play') return; if (camMode === 2) cam.mapH = clamp(cam.mapH * (1 + e.deltaY * 0.001), 40, 600); else cam.dist = clamp(cam.dist * (1 + e.deltaY * 0.001), 3, 40); }, { passive: true });
const touchLayer = () => $('#touch');
function pdown(e) {
  if (mode !== 'play' || panel || dialog) return;
  const x = e.clientX, y = e.clientY;
  if (camMode !== 2 && x < innerWidth * 0.4 && joy.id === null) { joy.id = e.pointerId; joy.ox = x; joy.oy = y; joy.x = joy.y = 0; showJoy(x, y, 0, 0); }
  else if (look.id === null) { look.id = e.pointerId; look.x = x; look.y = y; look.sx = x; look.sy = y; look.t = performance.now(); }
  else { pinch.d = Math.hypot(x - look.x, y - look.y); pinch.id = e.pointerId; }
  touchLayer().setPointerCapture(e.pointerId);
}
function pmove(e) {
  if (e.pointerId === joy.id) { const r = 60 * settings.ui; let dx = (e.clientX - joy.ox) / r, dy = (e.clientY - joy.oy) / r; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = -dy; showJoy(joy.ox, joy.oy, dx * r, dy * r); }
  else if (e.pointerId === look.id) {
    const dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY;
    if (camMode === 2) { const k = cam.mapH / innerHeight * 1.2; cam.mapX -= dx * k; cam.mapZ -= dy * k; }
    else { cam.yaw -= dx * 0.006; cam.pitch = clamp(cam.pitch + dy * 0.004, -0.2, 1.35); }
  } else if (e.pointerId === pinch.id) {
    const d = Math.hypot(e.clientX - look.x, e.clientY - look.y); const k = pinch.d / Math.max(20, d); pinch.d = d;
    if (camMode === 2) cam.mapH = clamp(cam.mapH * k, 40, 600); else cam.dist = clamp(cam.dist * k, 3, 40);
  }
}
function pup(e) {
  if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; hideJoy(); }
  if (e.pointerId === look.id) { look.id = null; if (camMode === 2 && Math.hypot(e.clientX - look.sx, e.clientY - look.sy) < 8 && performance.now() - look.t < 400) mapTap(e.clientX, e.clientY); }
  if (e.pointerId === pinch.id) pinch.id = null;
}
function showJoy(x, y, kx, ky) { const j = $('#joy'); j.style.display = 'block'; j.style.left = x + 'px'; j.style.top = y + 'px'; $('#knob').style.transform = `translate(${kx}px,${ky}px)`; }
function hideJoy() { $('#joy').style.display = 'none'; }
touchLayer().addEventListener('pointerdown', pdown); touchLayer().addEventListener('pointermove', pmove);
touchLayer().addEventListener('pointerup', pup); touchLayer().addEventListener('pointercancel', pup);
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; e.preventDefault(); runAction(b.dataset.act, b); });
window.grameenBack = back;
function back() { if (dialog) { closeDialog(); return true; } if (panel) { closePanel(); return true; } if (camMode === 2) { toggleMap(); return true; } return false; }

/* ================================================================== map */
function toggleMap() {
  if (camMode === 2) { camMode = 0; mapPick = null; W.ring.visible = false; }
  else { camMode = 2; const f = driving ? W.tractor.position : W.player.position; cam.mapX = f.x; cam.mapZ = f.z; cam.mapH = 230; }
  renderUI();
}
function cycleCam() { if (camMode === 2) return toggleMap(); camMode = camMode === 0 ? 1 : 0; renderHud(); }
const ray = new THREE.Raycaster(), groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function mapTap(x, y) {
  ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1), W.camera);
  const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(groundPlane, p)) return;
  const t = nearestTree(p.x, p.z, 4.5); mapPick = t;
  if (t) { W.ring.visible = true; W.ring.position.set(t.obj.x, 0.15, t.obj.z); } else W.ring.visible = false;
  renderActions();
}
const PLACES = [['Farmhouse', 2, -11], ['Garage / tractor', 22, -14], ['Mosambi orchard', 50, -10], ['Mosambi pump', 172, -10], ['Oil palm', 0, 52], ['Oil palm pump', 190, 54], ['Leased land', -30, -100], ['Village', 345, -58]];
function travel(i) {
  const [name, x, z] = PLACES[i]; const from = driving ? W.tractor.position : W.player.position;
  const dist = Math.hypot(x - from.x, z - from.z), mins = Math.round(dist / (driving ? 6 : 1.3) / 60) + 1;
  G.advanceMinutes(mins);
  if (driving) { const T = st().tractor; T.x = x; T.z = z - 4; placeTractor(); tractorFuel(mins); } else W.player.position.set(x, 0, z);
  st().player.x = x; st().player.z = z;
  cam.yaw = Math.PI; toggleMap(); toast(`Travelled to ${name} (${mins} min).`, 0);
}

/* ================================================================== targets */
function nearestTree(x, z, r) {
  let best = null, bd = r * r;
  const c = Math.round((x - 48) / 6), w = Math.round((z + 42) / 6);
  if (c >= -1 && c <= 20 && w >= -1 && w <= 15) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = w + dr; if (cc < 0 || cc > 19 || rr < 0 || rr > 14) continue; const t = st().mos[rr * 20 + cc], d = (t.x - x) ** 2 + (t.z - z) ** 2; if (d < bd) { bd = d; best = { kind: 'mos', obj: t }; } }
  const row = Math.round((z - 60) / 7.8);
  if (row >= -1 && row <= 23) for (let dr = -1; dr <= 1; dr++) { const rr = row + dr; if (rr < 0 || rr > 22) continue; for (const p of st().palms) { if (Math.abs(p.z - (60 + rr * 7.8)) > 0.1) continue; const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = { kind: 'palm', obj: p }; } } }
  return best;
}
function findTarget() {
  if (camMode === 2) { target = mapPick; return; }
  const p = driving ? W.tractor.position : W.player.position; let best = null, bd = 1e9;
  if (driving) {
    for (const [id, a] of Object.entries(W.anchors)) { const d = Math.hypot(a.x - p.x, a.z - p.z); if (d < 10 && d < bd && ['fruit', 'opc', 'yard', 'fuel', 'rack', 'diesel', 'fert', 'dealer'].includes(id)) { bd = d; best = { kind: 'anchor', id, obj: a }; } }
    target = best || { kind: 'tractor' }; W.ring.visible = false; return;
  }
  for (const [id, a] of Object.entries(W.anchors)) { const d = Math.hypot(a.x - p.x, a.z - p.z); if (d < 2.6 && d < bd) { bd = d; best = { kind: 'anchor', id, obj: a }; } }
  const td = Math.hypot(W.tractor.position.x - p.x, W.tractor.position.z - p.z); if (td < 3.5 && td < bd) { bd = td; best = { kind: 'tractor' }; }
  if (!best) { const t = nearestTree(p.x, p.z, 3.2); if (t) best = t; }
  if (!best) for (const pl of st().plots) if (p.x > pl.x && p.x < pl.x + G.PLOT_SIZE && p.z > pl.z && p.z < pl.z + G.PLOT_SIZE) best = { kind: 'plot', obj: pl };
  const changed = (best && best.obj) !== (target && target.obj) || (best && best.kind) !== (target && target.kind);
  target = best;
  if (target && (target.kind === 'mos' || target.kind === 'palm')) { W.ring.visible = true; W.ring.position.set(target.obj.x, 0.12, target.obj.z); } else W.ring.visible = false;
  if (changed) renderActions();
}

/* ================================================================== actions */
function doWork(mins, energy, fn) {
  const P = st().player;
  if (P.energy < energy) { toast('You are too tired. Eat a meal or sleep.', 2); return false; }
  P.energy = Math.max(0, P.energy - energy); G.advanceMinutes(mins);
  const msg = fn(); if (msg) toast(msg, 0);
  updateMosambi(false); updatePalms(false); updatePlots(); renderUI(); return true;
}
function actionsFor(t) {
  if (!t) return [];
  const A = (id, label, cls = '') => ({ id, label, cls });
  const P = st();
  if (t.kind === 'mos') {
    const o = t.obj, a = [];
    if (camMode === 2) return [A('inspect', 'Details')];
    if (G.mosCanHarvest(o)) a.push(A('mharvest', `Harvest (${o.fruits} fruit)`, 'primary'));
    a.push(A('water:60', 'Water 60 L'), A('weed', 'Weed basin'), A('fertmenu', 'Fertilize…'), A('spraymenu', 'Spray…'), A('inspect', 'Details'));
    return a;
  }
  if (t.kind === 'palm') {
    const o = t.obj, a = [];
    if (camMode === 2) return [A('inspect', 'Details')];
    if (o.ripe.length) a.push(A('pharvest', `Harvest FFB (${o.ripe.length})`, 'primary'));
    a.push(A('water:150', 'Water 150 L'), A('weed', 'Weed circle'), A('fertmenu', 'Fertilize…'), A('spraymenu', 'Spray…'), A('inspect', 'Details'));
    return a;
  }
  if (t.kind === 'plot') {
    const p = t.obj, a = [];
    if (p.stage === 'Ready') a.push(A('plotharvest', 'Harvest (hire 6 workers)', 'primary'));
    if ((p.stage === 'Fallow' || p.stage === 'Harvested' || p.stage === 'Tilled') && G.tilledFrac(p) < 0.8) a.push(A('hiretill', `Hire tilling ₹${rs(G.ECON.tillService)}`));
    if (p.stage === 'Tilled' && G.tilledFrac(p) >= 0.8) a.push(A('sowmenu', 'Sow…', 'primary'));
    if (p.stage === 'Growing') a.push(A('plotfert', 'Urea top-dress'), A('plotweed', 'Weed (hire 4)'), A('plotspray', 'Spray pests'));
    a.push(A('plotinfo', 'Details'));
    return a;
  }
  if (t.kind === 'tractor') {
    if (driving) { const a = [A('exit', 'Get out')]; if (P.tractor.hitch === 'rotavator') a.unshift(A('lower', P.tractor.lowered ? 'Raise rotavator' : 'Lower rotavator', 'primary')); return a; }
    return [A('drive', 'Drive tractor', 'primary'), A('tinfo', 'Tractor info')];
  }
  const id = t.id;
  if (id === 'bed') return [A('sleep', 'Sleep till 6 AM (save)', 'primary'), A('nap', 'Nap 2 hours')];
  if (id === 'stove') return [A('cook', 'Cook a meal (1 groceries)', 'primary')];
  if (id === 'wardrobe') return [A('outfit', 'Change outfit')];
  if (id === 'computer') return [A('panel:overview', 'Open farm office', 'primary')];
  if (id === 'store') return [A('panel:store', 'Check stores')];
  if (id === 'diesel') return [A('refuel', 'Fill tractor from store diesel', 'primary')];
  if (id === 'rack') { const a = []; const near = Math.hypot(W.tractor.position.x - 26.5, W.tractor.position.z + 1) < 12; if (!near) return [A('noop', 'Bring the tractor here to hitch')]; if (P.tractor.hitch) a.push(A('unhitch', `Unhitch ${P.tractor.hitch}`)); if (P.tractor.hitch !== 'trailer') a.push(A('hitch:trailer', 'Hitch trailer', 'primary')); if (P.machines.rotavator && P.tractor.hitch !== 'rotavator') a.push(A('hitch:rotavator', 'Hitch rotavator', 'primary')); return a; }
  if (id.startsWith('pump_')) { const k = id.slice(5), pm = P.pumps[k]; const a = []; if (pm.broken) a.push(A(`repair:${k}`, `Repair motor ₹${rs(G.ECON.pumpRepair)}`, 'primary')); else a.push(A(`pump:${k}`, pm.on ? 'Switch pump OFF' : 'Switch pump ON', 'primary')); a.push(A(`pumppanel:${k}`, 'Timer & valves…')); return a; }
  if (id.startsWith('gate_')) { const p = P.plots[+id.slice(5)]; return [A(`gate:${id.slice(5)}`, p.gate ? 'Close canal gate' : 'Open canal gate', 'primary')]; }
  if (id === 'fruit') return [A('sellat:fruit', 'Sell mosambi…', 'primary')];
  if (id === 'opc') return [A('sellat:opc', 'Sell oil palm FFB…', 'primary')];
  if (id === 'yard') return [A('sellat:yard', 'Sell grain & crops…', 'primary')];
  if (id === 'fert') return [A('shop:fert', 'Buy fertilizer, seed, pesticide…', 'primary')];
  if (id === 'kirana') return [A('shop:kirana', 'Buy groceries…', 'primary')];
  if (id === 'fuel') return [A('fuelup', 'Fill tractor tank', 'primary'), A('shop:fuel', 'Buy diesel for store…')];
  if (id === 'dealer') return [A('dealer', 'Machinery dealership…', 'primary')];
  if (id === 'bank') return [A('panel:finance', 'Bank: loans & accounts', 'primary')];
  if (id === 'labour') return [A('panel:labour', 'Hire workers…', 'primary')];
  return [];
}
function runAction(act, el) {
  const [cmd, arg] = act.split(':'); const P = st(); const t = target;
  switch (cmd) {
    case 'new': { const name = ($('#farmname').value || 'Grameen Farm').trim(); startGame(true, name); return; }
    case 'load': startGame(false, '', +arg); return;
    case 'quality': settings.quality = +arg; saveSettings(); if (W.renderer) toast('Graphics quality applies after restarting the app.', 0); if (mode === 'menu') showMenu(); else renderPanel(); return;
    case 'noop': return;
    case 'farm': openPanel('overview'); return;
    case 'map': toggleMap(); return;
    case 'cam': cycleCam(); return;
    case 'speed': settings.speed = +arg; saveSettings(); renderHud(); return;
    case 'panel': openPanel(arg); return;
    case 'tab': panel = arg; renderPanel(); return;
    case 'close': closePanel(); return;
    case 'closedlg': closeDialog(); return;
    case 'travel': travel(+arg); return;
    case 'drive': toggleDrive(); return;
    case 'exit': toggleDrive(); return;
    case 'lower': toggleLower(); return;
    case 'tinfo': openDialog('Tractor – 45 HP', `<p>Diesel: <b>${P.tractor.fuel.toFixed(1)} L</b> / 60 L<br>Implement: <b>${P.tractor.hitch || 'none'}</b><br>Rotavator owned: ${P.machines.rotavator ? 'yes' : 'no – buy at the dealership'}</p><p>Hitch implements at the rack in the garage. Lower the rotavator and drive over a leased plot to plough it. A trailer lets you haul produce to the village yourself (no transport charge).</p>`); return;
    case 'inspect': openDialog(t.kind === 'mos' ? `Mosambi ${t.obj.id}` : `Oil palm ${t.obj.id}`, treeHtml(t)); return;
    case 'water': { const L = +arg; doWork(L > 100 ? 15 : 10, 3, () => { if (t.kind === 'mos') G.mosAddWater(t.obj, L); else G.palmAddWater(t.obj, L); return `Watered ${t.obj.id} with ${L} L (soil water ${pct(t.obj.moisture)}).`; }); return; }
    case 'weed': doWork(20, 5, () => { const w = t.obj.weeds; t.obj.weeds = 0; return `Weeded the basin (weeds ${w.toFixed(0)}% → 0%).`; }); return;
    case 'fertmenu': openDialog('Fertilize ' + t.obj.id, ['urea', 'dap', 'mop', 'micro'].map(id => { const d = G.getDose(id, t.kind === 'palm', t.obj.age); return `<button class="wide" data-act="fert:${id}">${ITEMS[id].name} – ${d.label}<small>In store: ${G.inv(id).toFixed(1)} kg</small></button>`; }).join('') + nutrientTable(t.obj)); return;
    case 'fert': closeDialog(); doWork(5, 2, () => G.treeFertilize(t.obj, t.kind === 'palm', arg)); return;
    case 'spraymenu': openDialog('Spray ' + t.obj.id, ['insecticide', 'fungicide'].map(id => `<button class="wide" data-act="spray:${id}">${ITEMS[id].name}<small>${ITEMS[id].desc} · In store: ${G.inv(id).toFixed(2)} ${ITEMS[id].unit}</small></button>`).join('')); return;
    case 'spray': closeDialog(); doWork(10, 3, () => G.treeSpray(t.obj, t.kind === 'palm', arg)); return;
    case 'mharvest': doWork(45, 10, () => { const r = G.mosHarvest(t.obj); return r ? `Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} · B ${r.b.toFixed(0)} · C ${r.c.toFixed(0)} kg) → produce store.` : 'Nothing to harvest.'; }); return;
    case 'pharvest': doWork(15, 6, () => { const r = G.palmHarvest(t.obj); return r ? `Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB → produce store.` : 'No ripe bunches.'; }); return;
    case 'plotinfo': openDialog(t.obj.name, plotHtml(t.obj)); return;
    case 'hiretill': { const p = t.obj; if (!G.spend(G.ECON.tillService * p.acres, 'Leased land', `Tilling service ${p.id}`)) return toast('Not enough cash.', 2); G.advanceMinutes(60); p.tilled.fill(true); p.stage = 'Tilled'; p.weeds = 5; p._told = true; updatePlots(); toast(`${p.name} ploughed by a hired tractor. Ready to sow.`, 1); renderActions(); return; }
    case 'sowmenu': openDialog('Sow ' + t.obj.name, Object.entries(CROPS).map(([id, c]) => `<button class="wide ${c.months.includes(G.month()) ? '' : 'dim'}" data-act="sow:${id}">${c.name} – ${c.days} days<small>Seed: ${c.seedPerAcre} ${ITEMS[c.seed].unit} (in store ${G.inv(c.seed).toFixed(0)}) · sow in ${c.months.map(m => G.MONTHS[m]).join(', ')} · ~${rs(c.yieldKg)} kg/acre</small></button>`).join('')); return;
    case 'sow': { closeDialog(); doWork(90, 12, () => G.plotSow(t.obj, arg)); return; }
    case 'plotfert': doWork(40, 8, () => G.plotFertilize(t.obj)); return;
    case 'plotweed': { if (!G.spend(4 * G.ECON.wage, 'Leased land', `Weeding ${t.obj.id}`)) return toast('Not enough cash.', 2); doWork(30, 2, () => { t.obj.weeds = 0; return `4 workers weeded ${t.obj.name}. ₹${rs(4 * G.ECON.wage)} wages.`; }); return; }
    case 'plotspray': doWork(40, 6, () => { if (!G.invTake('insecticide', 1)) return 'Need 1 L insecticide.'; t.obj.pest *= 0.1; return 'Sprayed the crop. Pest pressure down.'; }); return;
    case 'plotharvest': { const cost = 6 * G.ECON.wage; if (!G.spend(cost, 'Leased land', `Harvest labour ${t.obj.id}`)) return toast('Not enough cash for harvest wages.', 2); doWork(120, 6, () => { const r = G.plotHarvest(t.obj); return `Harvested ${r.kg.toFixed(0)} kg ${r.crop} → produce store. Sell at the Market Yard.`; }); return; }
    case 'sleep': { const h = G.hourF(); const mins = Math.round(((h >= 6 ? 30 - h : 6 - h)) * 60); G.advanceMinutes(mins); P.player.energy = Math.min(100, 40 + (mins / 60) * 9); updateMosambi(false); updatePalms(false); updatePlots(); autosave(); toast(`Slept ${Math.round(mins / 60)} hours. Game saved. ${G.fmtDate(G.day())}.`, 1); renderUI(); return; }
    case 'nap': G.advanceMinutes(120); P.player.energy = Math.min(100, P.player.energy + 20); renderUI(); toast('Napped for 2 hours.', 0); return;
    case 'cook': if (!G.invTake('groceries', 1)) return toast('No groceries. Buy some at the kirana store in the village.', 2); G.advanceMinutes(40); P.player.food = Math.min(100, P.player.food + 55); P.player.energy = Math.min(100, P.player.energy + 10); renderUI(); toast('Cooked and ate a meal. Food +55.', 1); return;
    case 'outfit': P.player.outfit = ((P.player.outfit || 0) + 1) % OUTFITS.length; W.shirt.color.set(OUTFITS[P.player.outfit]); return;
    case 'refuel': { const need = 60 - P.tractor.fuel, q = Math.min(need, G.inv('diesel')); if (q <= 0) return toast(need <= 0 ? 'Tank is full.' : 'No diesel in store.', 2); if (Math.hypot(W.tractor.position.x - 17.6, W.tractor.position.z) > 12) return toast('Park the tractor next to the drum first.', 2); G.invTake('diesel', q); P.tractor.fuel += q; toast(`Filled ${q.toFixed(1)} L. Tank ${P.tractor.fuel.toFixed(0)} L.`, 1); return; }
    case 'fuelup': { const need = 60 - P.tractor.fuel; if (Math.hypot(W.tractor.position.x - W.anchors.fuel.x, W.tractor.position.z - W.anchors.fuel.z) > 14) return toast('Bring the tractor to the pump.', 2); if (need <= 0) return toast('Tank is full.', 0); if (!G.spend(need * ITEMS.diesel.buy, 'General', `Diesel ${need.toFixed(0)} L (tractor)`)) return toast('Not enough cash.', 2); P.tractor.fuel = 60; toast(`Filled ${need.toFixed(1)} L diesel.`, 1); return; }
    case 'hitch': P.tractor.hitch = arg; P.tractor.lowered = false; placeTractor(); toast(`Hitched the ${arg}.`, 1); renderActions(); return;
    case 'unhitch': P.tractor.hitch = null; P.tractor.lowered = false; placeTractor(); renderActions(); return;
    case 'pump': { const pm = P.pumps[arg]; pm.on = !pm.on; if (pm.on && !P.power) toast('Power cut – the pump will start when power returns.', 2); else toast(pm.on ? 'Pump switched ON.' : (pm.auto ? `Pump OFF (timer still runs ${pm.t0}:00–${pm.t1}:00).` : 'Pump switched OFF.'), 0); renderActions(); return; }
    case 'repair': if (!G.spend(G.ECON.pumpRepair, arg === 'mos' ? 'Mosambi' : 'Oil palm', 'Pump motor rewinding')) return toast('Not enough cash.', 2); G.advanceMinutes(180); P.pumps[arg].broken = false; toast('Mechanic rewound the motor. Pump works again.', 1); renderActions(); return;
    case 'pumppanel': openDialog(arg === 'mos' ? 'Mosambi pump panel' : 'Oil palm pump panel', pumpHtml(arg)); return;
    case 'pset': { const [k, f, v] = arg.split('|'); const pm = P.pumps[k]; if (f === 'auto') pm.auto = !pm.auto; else if (f === 'valve') pm.valves[+v] = !pm.valves[+v]; else pm[f] = (pm[f] + +v + 24) % 24; setDialogBody(pumpHtml(k)); return; }
    case 'gate': { const p = P.plots[+arg]; p.gate = !p.gate; toast(p.gate ? (G.canalSeason() ? `${p.id} gate open. Water flows on your warabandi days.` : 'Gate open, but the canal is closed this month.') : `${p.id} gate closed.`, 0); updatePlots(); renderActions(); return; }
    case 'sellat': openDialog(arg === 'fruit' ? 'Fruit Centre' : arg === 'opc' ? 'Oil Palm Collection Centre' : 'Market Yard', sellHtml(arg, true)); return;
    case 'sell': { const [id, how, place] = arg.split('|'); const own = how === 'centre' && haveTrailer(); const q = G.inv(id); const res = G.sell(id, q, how === 'centre'); let tr = 0; if (res && how === 'centre' && !own) { tr = q * G.ECON.transportPerKg; G.ledger(-tr, 'General', 'Auto-rickshaw transport'); } if (res) { refreshStoreVisuals(); toast(`Sold ${q.toFixed(0)} kg ${ITEMS[id].name} for ₹${rs(res.net - tr)}${tr ? ` (after ₹${rs(tr)} transport)` : ''}.`, 1); } setDialogBody(sellHtml(place, how === 'centre')); if (panel) renderPanel(); return; }
    case 'shop': openDialog(arg === 'kirana' ? 'Kirana Store' : arg === 'fuel' ? 'Fuel Station' : 'Fertilizer & Seeds', shopHtml(arg)); return;
    case 'buy': { const [id, n, shopId] = arg.split('|'); toast(G.buy(id, +n), 0); setDialogBody(shopHtml(shopId)); renderHud(); return; }
    case 'dealer': openDialog('Tractor Dealership', dealerHtml()); return;
    case 'buymach': { const m = G.MACHINES[arg]; if (P.machines[arg]) return; if (!G.spend(m.price, 'General', `Bought ${m.name}`)) return toast(`Need ₹${rs(m.price)}. Take a loan at the bank.`, 2); P.machines[arg] = true; placeTractor(); toast(`${m.name} delivered to your implement rack.`, 1); setDialogBody(dealerHtml()); return; }
    case 'loan': G.takeLoan(+arg); renderPanel(); return;
    case 'repay': G.repayLoan(+arg); renderPanel(); return;
    case 'hire': { const job = $('#hjob').value, n = +$('#hn').value, d = +$('#hd').value; G.hire(job, n, d); renderPanel(); return; }
    case 'save': saveTo(+arg); renderPanel(); return;
    case 'loadslot': startGame(false, '', +arg); return;
    case 'quit': autosave(); closePanel(); showMenu(); return;
    case 'uisize': settings.ui = clamp(+(settings.ui + +arg).toFixed(2), 0.7, 1.5); saveSettings(); document.documentElement.style.setProperty('--ui', settings.ui); renderPanel(); return;
    case 'help': openDialog('How to play', helpHtml()); return;
  }
  void el;
}
function haveTrailer() { const T = st().tractor; return T.hitch === 'trailer' && Math.hypot(T.x - W.player.position.x, T.z - W.player.position.z) < 30 || (driving && T.hitch === 'trailer'); }
function toggleDrive() {
  const T = st().tractor;
  if (driving) { driving = false; tSpeed = 0; T.lowered = false; placeTractor(); W.player.position.set(T.x - Math.cos(T.ry) * 2, 0, T.z + Math.sin(T.ry) * 2); }
  else { if (Math.hypot(W.tractor.position.x - W.player.position.x, W.tractor.position.z - W.player.position.z) > 4) return toast('Walk up to the tractor first.', 0); driving = true; cam.yaw = T.ry + Math.PI; }
  renderUI();
}
function toggleLower() { const T = st().tractor; if (T.hitch !== 'rotavator') return toast('No rotavator hitched.', 0); T.lowered = !T.lowered; placeTractor(); toast(T.lowered ? 'Rotavator lowered – drive slowly over the plot.' : 'Rotavator raised.', 0); renderActions(); }

/* ================================================================== save */
function saveTo(slot) { try { localStorage.setItem(SAVE_KEY(slot), JSON.stringify(st())); toast(slot === 0 ? 'Autosaved.' : `Saved to slot ${slot}.`, slot === 0 ? -1 : 1); } catch (e) { toast('Save failed: ' + e.message, 3); } }
function autosave() { if (mode === 'play') saveTo(0); }
document.addEventListener('visibilitychange', () => { if (document.hidden) autosave(); });

/* ================================================================== UI */
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const pct = v => `${Math.round(v * 100)}%`;
function bar(v, max = 100, cls = '') { return `<span class="bar ${cls}"><i style="width:${clamp((v / max) * 100, 0, 100)}%"></i></span>`; }
function toast(text, lvl = 0) {
  if (lvl < 0) return;
  const el = document.createElement('div'); el.className = 'toast l' + lvl; el.textContent = text; $('#toasts').prepend(el);
  while ($('#toasts').children.length > 4) $('#toasts').lastChild.remove();
  setTimeout(() => el.classList.add('fade'), 4200); setTimeout(() => el.remove(), 5000);
}
function renderUI() { renderHud(); renderActions(); }
function renderHud() {
  if (mode !== 'play') return; const P = st(), w = P.weather;
  $('#hud-left').innerHTML = `<div class="clock">${G.fmtTime(P.min)}</div><div class="date">${G.fmtDate(G.day())} · ${G.seasonOf(G.month())}</div>
   <div class="wx">${w.cond} · ${G.tempNow().toFixed(0)}°C ${!P.power ? '· <b class="warn">Power cut</b>' : ''}</div>`;
  $('#hud-mid').innerHTML = `<div class="cash">₹${rs(P.cash)}</div><div class="stats">Energy ${bar(P.player.energy, 100, P.player.energy < 25 ? 'low' : '')} Food ${bar(P.player.food, 100, P.player.food < 25 ? 'low' : '')}</div>`;
  $('#hud-right').innerHTML = `<div class="speed">${[1, 5, 20].map(s => `<button class="${settings.speed === s ? 'on' : ''}" data-act="speed:${s}">${s}×</button>`).join('')}</div>
   <button data-act="cam">${camMode === 1 ? '1st' : '3rd'}</button><button data-act="map" class="${camMode === 2 ? 'on' : ''}">MAP</button><button class="farm" data-act="farm">FARM</button>`;
  if (driving) $('#hud-left').innerHTML += `<div class="wx">Tractor ${Math.abs(tSpeed * 3.6).toFixed(0)} km/h · Diesel ${P.tractor.fuel.toFixed(1)} L ${P.tractor.lowered ? '· <b>Rotavator DOWN</b>' : ''}</div>`;
}
function renderActions() {
  if (mode !== 'play') return;
  const t = target; let card = '';
  if (camMode === 2) {
    card = `<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${PLACES.map((p, i) => `<button data-act="travel:${i}">${p[0]}</button>`).join('')}</div></div>`;
    if (t) card += cardFor(t);
  } else if (t) card = cardFor(t);
  $('#card').innerHTML = card;
  $('#actions').innerHTML = actionsFor(t).map(a => `<button class="act ${a.cls}" data-act="${a.id}">${a.label}</button>`).join('');
}
function cardFor(t) {
  if (t.kind === 'mos') { const o = t.obj; return `<div class="card"><b>Mosambi ${o.id}</b> · ${(o.age / 365).toFixed(1)} yrs<br>${G.mosStageLabel(o)}${G.mosHasFruit(o) ? ` · ${o.fruits} fruit @ ${o.fw.toFixed(0)} g` : ''}<br>Health ${bar(o.health)} Water ${bar(o.moisture, 1, o.moisture < 0.3 ? 'low' : 'blue')}${o.psylla > 10 ? '<br><b class="warn">Psylla attack</b>' : ''}${o.canker > 10 ? '<br><b class="warn">Citrus canker</b>' : ''}</div>`; }
  if (t.kind === 'palm') { const o = t.obj; return `<div class="card"><b>Oil palm ${o.id}</b> · ${(o.age / 365).toFixed(1)} yrs<br>Ripe bunches: <b>${o.ripe.length}</b> · developing ${o.bunches.length}<br>Health ${bar(o.health)} Water ${bar(o.moisture, 1, o.moisture < 0.3 ? 'low' : 'blue')}${o.beetle > 10 ? '<br><b class="warn">Rhinoceros beetle</b>' : ''}</div>`; }
  if (t.kind === 'plot') return `<div class="card">${plotSummary(t.obj)}</div>`;
  if (t.kind === 'tractor') return `<div class="card"><b>Tractor</b> · Diesel ${st().tractor.fuel.toFixed(1)} L · ${st().tractor.hitch || 'no implement'}</div>`;
  if (t.kind === 'anchor') { const id = t.id; if (id.startsWith('pump_')) { const k = id.slice(5), pm = st().pumps[k]; return `<div class="card"><b>${t.obj.name}</b><br>${pm.broken ? '<b class="warn">Motor burnt out</b>' : G.pumpRunning(k) ? '<b class="ok">RUNNING</b>' : 'Stopped'} · Borewell ${G.pumpLpm(k).toFixed(0)} L/min<br>Timer ${pm.auto ? `${pm.t0}:00–${pm.t1}:00` : 'off'} · today ${(pm.today / 1000).toFixed(1)} kL</div>`; } if (id.startsWith('gate_')) { const p = st().plots[+id.slice(5)]; return `<div class="card"><b>${t.obj.name}</b><br>Gate ${p.gate ? 'OPEN' : 'closed'} · Canal ${G.canalSeason() ? (G.canalFlowing() ? 'flowing today' : 'not your turn today') : 'closed this month'}</div>`; } return `<div class="card"><b>${t.obj.name}</b></div>`; }
  return '';
}
function plotSummary(p) { const c = CROPS[p.crop]; return `<b>${p.name}</b> · ${p.stage === 'Tilled' ? (G.tilledFrac(p) >= 0.8 ? 'Ploughed – ready to sow' : `Ploughing ${pct(G.tilledFrac(p))}`) : p.stage}${c && (p.stage === 'Growing' || p.stage === 'Ready') ? ` · ${c.name} ${pct(p.growth)}` : ''}<br>Soil water ${bar(p.moisture, 1, p.moisture < 0.3 ? 'low' : 'blue')} Weeds ${bar(p.weeds, 100, 'low')}${c ? `<br>Health ${bar(p.health)} Yield outlook ${pct(p.yp)}` : ''}`; }
function plotHtml(p) { const c = CROPS[p.crop]; return `<p>${plotSummary(p)}</p><table><tr><td>Nitrogen</td><td>${p.n.toFixed(0)} (${G.nutrientLabel(p.n)})</td></tr><tr><td>Pests</td><td>${p.pest.toFixed(0)}%</td></tr><tr><td>Canal gate</td><td>${p.gate ? 'open' : 'closed'}</td></tr>${c ? `<tr><td>Sown</td><td>${G.fmtDate(p.sown)}</td></tr><tr><td>Expected</td><td>${rs(c.yieldKg * p.yp)} kg</td></tr>` : ''}</table><p class="small">Plough with a rotavator (or hire tilling), sow in season, open the canal gate on the south bund for water, top-dress urea, weed and spray. Paddy needs standing water.</p>`; }
function nutrientTable(o) { return `<table class="small"><tr><td>N</td><td>${o.n.toFixed(0)} ${G.nutrientLabel(o.n)}</td><td>P</td><td>${o.p.toFixed(0)} ${G.nutrientLabel(o.p)}</td></tr><tr><td>K</td><td>${o.k.toFixed(0)} ${G.nutrientLabel(o.k)}</td><td>Micro</td><td>${o.mi.toFixed(0)} ${G.nutrientLabel(o.mi)}</td></tr></table>`; }
function treeHtml(t) {
  const o = t.obj;
  if (t.kind === 'mos') return `<p><b>${G.mosStageLabel(o)}</b>${o.bahar ? ` · bahar ${o.bahar}` : ''}<br>Age ${(o.age / 365).toFixed(1)} years · health ${o.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${pct(o.moisture)} ${bar(o.moisture, 1, 'blue')}</td></tr><tr><td>Fruit</td><td>${o.fruits} @ ${o.fw.toFixed(0)} g · quality ${pct(o.q)}</td></tr><tr><td>Expected yield</td><td>${G.mosExpectedKg(o).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${o.psylla.toFixed(0)} / ${o.canker.toFixed(0)} / ${o.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${o.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${o.yearKg.toFixed(0)} kg</td></tr></table>${nutrientTable(o)}
    <p class="small"><b>Bahar:</b> stop irrigation until soil water is below 30% for 21 days (the card shows "Rested"), then irrigate heavily inside a window – Ambe (Jan–Feb), Mrig (Jun–Jul) or Hasta (Sep–Oct). Fruit matures ~220 days after flowering.</p>`;
  return `<p>Age ${(o.age / 365).toFixed(1)} years · health ${o.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${pct(o.moisture)} ${bar(o.moisture, 1, 'blue')}</td></tr><tr><td>Ripe bunches</td><td>${o.ripe.length} (${G.palmBunchKg(o).toFixed(1)} kg each)${o.ripe.some(d => d > 7) ? ' – <b class="warn">over-ripe</b>' : ''}</td></tr><tr><td>Developing bunches</td><td>${o.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${o.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${o.beetle.toFixed(0)} / ${o.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${o.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${o.yearKg.toFixed(0)} kg</td></tr></table>${nutrientTable(o)}<p class="small">Bunches ripen ~150 days after flowering and rot 20 days after ripening. Harvest every 7–10 days. Oil palm needs lots of water and potash.</p>`;
}
function pumpHtml(k) {
  const pm = st().pumps[k], bw = G.BOREWELLS[k];
  const valves = k === 'palm' ? ['Zone West (cols 1–12)', 'Zone East (cols 13–25)'] : ['Mosambi drip main'];
  return `<p>${bw.name}: borewell yield this month <b>${G.pumpLpm(k).toFixed(0)} L/min</b> (pump ${bw.cap} L/min). ${pm.broken ? '<b class="warn">Motor burnt out.</b>' : G.pumpRunning(k) ? '<b class="ok">Running</b>' : 'Stopped'}${!st().power ? ' · <b class="warn">Power cut</b>' : ''}</p>
   <table><tr><td>Manual switch</td><td><button data-act="pump:${k}">${pm.on ? 'ON – switch off' : 'OFF – switch on'}</button></td></tr>
   <tr><td>Daily timer</td><td><button data-act="pset:${k}|auto">${pm.auto ? 'Enabled' : 'Disabled'}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${k}|t0|-1">−</button> ${pm.t0}:00 <button data-act="pset:${k}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${k}|t1|-1">−</button> ${pm.t1}:00 <button data-act="pset:${k}|t1|1">+</button></td></tr>
   ${valves.map((v, i) => `<tr><td>${v}</td><td><button data-act="pset:${k}|valve|${i}">${pm.valves[i] ? 'OPEN' : 'closed'}</button></td></tr>`).join('')}
   <tr><td>Pumped today</td><td>${(pm.today / 1000).toFixed(1)} kL</td></tr></table>
   <p class="small">Water per tree per hour ≈ ${k === 'palm' ? (G.pumpLpm(k) * 54 / Math.max(1, st().palms.filter(p => pm.valves[p.zone]).length)).toFixed(0) : (G.pumpLpm(k) * 54 / 300).toFixed(0)} L. Never run the pump with every valve closed – the motor overheats and burns out.</p>`;
}
function sellHtml(place, atCentre) {
  const ids = place === 'fruit' ? ['mosambi_a', 'mosambi_b', 'mosambi_c'] : place === 'opc' ? ['ffb', 'ffb_low'] : place === 'trader' ? Object.keys(ITEMS).filter(i => ITEMS[i].sell) : ['paddy', 'maize', 'groundnut', 'cotton', 'tomato'];
  const own = haveTrailer();
  return `${atCentre ? `<p class="small">${own ? 'Your tractor-trailer carries the produce: <b>no transport charge</b>.' : `No trailer with you – an auto-rickshaw carries it for ₹${G.ECON.transportPerKg}/kg.`} ${place === 'fruit' ? 'Commission agent takes 6%.' : ''}</p>` : '<p class="small">A trader collects from the farm gate: 15% below market and ₹0.8/kg transport. Better prices in the village.</p>'}
  <table class="sell"><tr><th>Produce</th><th>In store</th><th>Price/kg</th><th>You get</th><th></th></tr>${ids.map(id => { const q = G.inv(id), qt = G.sellQuote(id, q, atCentre); const net = qt.net - (atCentre && !own ? q * G.ECON.transportPerKg : 0); return `<tr><td>${ITEMS[id].name}</td><td>${q.toFixed(0)} kg</td><td>₹${G.priceOf(id).toFixed(1)}</td><td>₹${rs(net)}</td><td>${q >= 1 ? `<button data-act="sell:${id}|${atCentre ? 'centre' : 'gate'}|${place}">Sell all</button>` : ''}</td></tr>`; }).join('')}</table>`;
}
function shopHtml(shopId) {
  const ids = shopId === 'kirana' ? ['groceries'] : shopId === 'fuel' ? ['diesel'] : Object.keys(ITEMS).filter(i => ['Fertilizer', 'Pesticide', 'Seed'].includes(ITEMS[i].cat));
  return `<p>Cash: <b>₹${rs(st().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${ids.map(id => { const it = ITEMS[id], pk = it.pack * it.buy; const n2 = id === 'groceries' ? 7 : id === 'diesel' ? 20 : 5; return `<tr><td>${it.name}<br><small>${it.desc}</small></td><td>${it.pack} ${it.unit}</td><td>₹${rs(pk)}</td><td>${G.inv(id).toFixed(id === 'insecticide' || id === 'fungicide' ? 2 : 0)}</td><td><button data-act="buy:${id}|1|${shopId}">Buy 1</button><button data-act="buy:${id}|${n2}|${shopId}">×${n2}</button></td></tr>`; }).join('')}</table>`;
}
function dealerHtml() { return `<p>Cash: <b>₹${rs(st().cash)}</b></p>${Object.entries(G.MACHINES).map(([id, m]) => `<button class="wide" data-act="buymach:${id}" ${st().machines[id] ? 'disabled' : ''}>${m.name} – ₹${rs(m.price)}<small>${st().machines[id] ? 'Owned – at your implement rack' : id === 'rotavator' ? 'Plough the leased land yourself (saves ₹1,800/acre per tillage)' : 'Faster orchard spraying (future use)'}</small></button>`).join('')}<p class="small">Need money? The Grameen Bank next door gives KCC loans at 7%.</p>`; }
function helpHtml() { return `<ul><li><b>Water:</b> Trees lose water every hour (more in summer heat). Keep the pump timers running and valves open; check "Water" on each tree. Rain refills the soil.</li><li><b>Mosambi:</b> harvest mature fruit; induce the next bahar by withholding water 21+ days then irrigating within a window.</li><li><b>Oil palm:</b> walk the rows and cut ripe (orange) bunches every week or hire workers.</li><li><b>Leased land:</b> buy a rotavator or hire tilling, sow in season, open the canal gate.</li><li><b>Money:</b> sell in the village, pay wages and rent, repay the loan.</li><li><b>You:</b> eat at the stove and sleep in the bed – tired farmers move slowly.</li><li>Speed buttons 1×/5×/20× make time pass faster (1× = 1 game minute per second).</li></ul>`; }

function openDialog(title, html) { dialog = { title }; $('#dialog').innerHTML = `<div class="dlg"><div class="dh"><b>${esc(title)}</b><button data-act="closedlg">✕</button></div><div class="db">${html}</div></div>`; $('#dialog').classList.remove('hidden'); }
function setDialogBody(html) { const b = $('#dialog .db'); if (b) b.innerHTML = html; renderHud(); }
function closeDialog() { dialog = null; $('#dialog').classList.add('hidden'); renderUI(); }
function openPanel(id) { panel = id; renderPanel(); $('#panel').classList.remove('hidden'); }
function closePanel() { panel = null; $('#panel').classList.add('hidden'); renderUI(); }

const TABS = [['overview', 'Overview'], ['trees', 'Trees'], ['fields', 'Fields'], ['water', 'Water'], ['store', 'Store'], ['market', 'Market'], ['labour', 'Labour'], ['finance', 'Finance'], ['diary', 'Diary'], ['system', 'Save / Settings']];
function renderPanel() {
  if (!panel) return; const P = st(); let body = '';
  if (panel === 'overview') {
    const fc = G.forecast(5); const ripeP = P.palms.reduce((a, p) => a + p.ripe.length, 0), harvM = P.mos.filter(G.mosCanHarvest).length;
    const dryM = P.mos.filter(t => t.moisture < 0.3).length, dryP = P.palms.filter(p => p.moisture < 0.3).length;
    body = `<h3>${esc(P.name)} · ${G.fmtDate(G.day())}</h3>
    <div class="grid"><div><b>Today</b><br>${P.weather.cond}, ${P.weather.tMin.toFixed(0)}–${P.weather.tMax.toFixed(0)}°C, rain ${P.weather.rain.toFixed(0)} mm, ET₀ ${G.et0Today().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${fc.map(w => `${G.fmtDate(w.day).slice(0, 3)}: ${w.cond} ${w.tMax.toFixed(0)}°`).join('<br>')}</div>
    <div><b>To do</b><br>${harvM ? `${harvM} mosambi trees ready to pick<br>` : ''}${ripeP ? `${ripeP} ripe palm bunches<br>` : ''}${dryM ? `<span class="warn">${dryM} mosambi trees dry</span><br>` : ''}${dryP ? `<span class="warn">${dryP} palms dry</span><br>` : ''}${P.plots.filter(p => p.stage === 'Ready').length ? 'Field crop ready to harvest<br>' : ''}${P.player.food < 30 ? 'You are hungry – cook a meal<br>' : ''}</div>
    <div><b>Money</b><br>Cash ₹${rs(P.cash)}<br>KCC loan ₹${rs(P.loan)}<br>Net worth ₹${rs(P.cash - P.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${rs(P.stats.mosKg)} kg · FFB ${rs(P.stats.ffbKg)} kg · field crops ${rs(P.stats.cropKg)} kg · sales ₹${rs(P.stats.revenue)}</p>
    <button data-act="help">How to play</button>`;
  } else if (panel === 'trees') {
    const avg = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length;
    const stages = G.MSTAGE.map((n, i) => `${n}: ${P.mos.filter(t => t.stage === i).length}`).join(' · ');
    const worstM = P.mos.slice().sort((a, b) => a.health - b.health).slice(0, 6), worstP = P.palms.slice().sort((a, b) => a.health - b.health).slice(0, 6);
    body = `<h3>Mosambi – 300 trees</h3><p>Health ${avg(P.mos, t => t.health).toFixed(0)}% · soil water ${pct(avg(P.mos, t => t.moisture))} · ${stages}<br>Fruit on trees: ${rs(P.mos.reduce((a, t) => a + (G.mosHasFruit(t) ? t.fruits : 0), 0))} · expected ${rs(P.mos.reduce((a, t) => a + (G.mosHasFruit(t) ? G.mosExpectedKg(t) : 0), 0))} kg<br>Psylla in ${P.mos.filter(t => t.psylla > 5).length} trees · canker ${P.mos.filter(t => t.canker > 5).length} · weedy basins ${P.mos.filter(t => t.weeds > 50).length}</p>
    <p class="small">Weakest: ${worstM.map(t => `${t.id} ${t.health.toFixed(0)}%`).join(', ')}</p>
    <h3>Oil palm – ${P.palms.length} palms</h3><p>Health ${avg(P.palms, p => p.health).toFixed(0)}% · soil water ${pct(avg(P.palms, p => p.moisture))}<br>Ripe bunches ${P.palms.reduce((a, p) => a + p.ripe.length, 0)} · developing ${P.palms.reduce((a, p) => a + p.bunches.length, 0)} · lost ${P.palms.reduce((a, p) => a + p.lost, 0)}<br>Beetle in ${P.palms.filter(p => p.beetle > 5).length} palms · weedy circles ${P.palms.filter(p => p.weeds > 50).length}</p>
    <p class="small">Weakest: ${worstP.map(t => `${t.id} ${t.health.toFixed(0)}%`).join(', ')}</p>`;
  } else if (panel === 'fields') {
    body = `<p>Canal: ${G.canalSeason() ? (G.canalFlowing() ? '<b class="ok">flowing today</b> (your warabandi turn)' : 'flowing on alternate days – not today') : 'closed this month (Dec, Apr–Jun)'} · Lease rent ₹${rs(G.ECON.leaseRentPerAcre * 6)}/year, paid Jan & Jul.</p>${P.plots.map(p => `<div class="row card">${plotSummary(p)}</div>`).join('')}`;
  } else if (panel === 'water') {
    body = ['palm', 'mos'].map(k => `<h3>${G.BOREWELLS[k].name}</h3>${pumpHtml(k)}`).join('') + '<p class="small">You can change timers and valves here as well as at the pump house panel.</p>';
  } else if (panel === 'store') {
    const cats = {}; for (const [id, q] of Object.entries(P.inv)) { const it = ITEMS[id]; (cats[it.cat] = cats[it.cat] || []).push(`${it.name}: <b>${q.toFixed(q < 10 ? 2 : 0)} ${it.unit}</b>`); }
    body = Object.entries(cats).map(([c, l]) => `<h3>${c}</h3><p>${l.join('<br>')}</p>`).join('') || '<p>Stores are empty.</p>';
  } else if (panel === 'market') {
    body = `<p>Today's village prices (per kg). Prices move daily; mosambi is dearest in Apr–May.</p>${sellHtml('trader', false)}`;
  } else if (panel === 'labour') {
    body = `<p>Daily wage ₹${G.ECON.wage}. Workers arrive at 8 AM and finish at 5 PM; wages are paid then and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(G.JOBS).map(([id, j]) => `<option value="${id}">${j.name} (${j.perWorker}/worker/day)</option>`).join('')}</select>
    <select id="hn">${[2, 4, 6, 8, 10].map(n => `<option>${n}</option>`).join('')}</select> workers <select id="hd">${[1, 2, 3, 5, 7].map(n => `<option>${n}</option>`).join('')}</select> days <button class="primary" data-act="hire">Hire</button></div>
    <h3>Active contracts</h3>${P.contracts.length ? P.contracts.map(c => `<p>${G.JOBS[c.job].name}: ${c.workers} workers, ${c.days} day(s) left</p>`).join('') : '<p>None.</p>'}`;
  } else if (panel === 'finance') {
    const months = Object.entries(P.monthly).sort((a, b) => a[0] - b[0]).slice(-12); const mx = Math.max(1, ...months.map(([, r]) => Math.max(r.rev, r.cost)));
    body = `<div class="grid"><div><b>Cash</b><br>₹${rs(P.cash)}</div><div><b>KCC loan (7%)</b><br>₹${rs(P.loan)}</div>
     <div><b>Bank</b><br><button data-act="loan:50000">Borrow ₹50,000</button><button data-act="loan:200000">Borrow ₹2,00,000</button><br><button data-act="repay:50000">Repay ₹50,000</button><button data-act="repay:${Math.ceil(P.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(P.byEnt).map(([e, v]) => `<tr><td>${e}</td><td>₹${rs(v.rev)}</td><td>₹${rs(v.cost)}</td><td>₹${rs(v.rev - v.cost)}</td></tr>`).join('')}</table>
     <h3>Cash flow by month</h3><div class="chart">${months.map(([k, r]) => `<div class="col"><i class="rev" style="height:${(r.rev / mx) * 100}%"></i><i class="cost" style="height:${(r.cost / mx) * 100}%"></i><span>${G.MONTHS[k % 12]}</span></div>`).join('')}</div>
     <h3>Ledger</h3><table class="small">${P.ledger.slice(0, 40).map(l => `<tr><td>${G.fmtDate(l.d).slice(4)}</td><td>${esc(l.desc)}</td><td class="${l.a < 0 ? 'neg' : 'pos'}">₹${rs(l.a)}</td></tr>`).join('')}</table>`;
  } else if (panel === 'diary') {
    body = P.journal.slice(0, 80).map(j => `<p class="j l${j.level}"><small>${G.fmtDate(j.d).slice(4)} ${j.t}</small><br>${esc(j.text)}</p>`).join('');
  } else if (panel === 'system') {
    const slot = i => { const r = localStorage.getItem(SAVE_KEY(i)); if (!r) return 'empty'; try { const s = JSON.parse(r); return `${esc(s.name)} – ${G.fmtDate(Math.floor(s.min / 1440))}`; } catch { return '?'; } };
    body = `<h3>Save / Load</h3>${[1, 2, 3].map(i => `<div class="row">Slot ${i}: ${slot(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(SAVE_KEY(i)) ? `<button data-act="loadslot:${i}">Load</button>` : ''}</div>`).join('')}<div class="row">Autosave: ${slot(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Settings</h3><div class="row">Interface size <button data-act="uisize:-0.1">−</button> ${Math.round(settings.ui * 100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${['Low', 'Medium', 'High'].map((q, i) => `<button class="${settings.quality === i ? 'on' : ''}" data-act="quality:${i}">${q}</button>`).join('')}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`;
  }
  $('#panel').innerHTML = `<div class="ph"><div class="tabs">${TABS.map(([id, n]) => `<button class="${panel === id ? 'on' : ''}" data-act="tab:${id}">${n}</button>`).join('')}</div><button data-act="close">✕</button></div><div class="pb">${body}</div>`;
}
function refreshStoreVisuals() { if (!W.ffbHeap) return; const f = G.inv('ffb') + G.inv('ffb_low'); W.ffbHeap.visible = f > 1; W.ffbHeap.scale.setScalar(Math.min(2.5, 0.5 + f / 800)); const m = G.inv('mosambi_a') + G.inv('mosambi_b') + G.inv('mosambi_c'); W.fruitCrates.visible = m > 1; W.fruitCrates.scale.y = Math.min(4, 0.5 + m / 400); W.tractor.userData.cargo.visible = f + m > 1 && st().tractor.hitch === 'trailer'; }
