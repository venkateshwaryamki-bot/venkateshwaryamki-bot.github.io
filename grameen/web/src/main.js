// GRAMEEN – game shell: input, player and tools, tractor and implements, camera, people, UI.
import * as THREE from 'three';
import * as G from './sim.js';
import { W, buildWorld, renderWorld, resizeWorld, updateMosambi, updatePalms, updatePlots, updateEnvironment, highlightTile, emitDust, setFarmSign, setWallColor, WALL_COLORS, TRACTOR_COLS } from './world.js';
import { makePerson, setLook, setTool, animate, emote, makeDog, animateDog, SHIRTS, LOWERS, TOWELS } from './chars.js';
import * as FX from './fx.js';
import * as MG from './minigame.js';
import * as SB from './stickers.js';
import { setupHtml, setupAct, setupInput, setup, openSetup, closePreview } from './setup.js';
import * as ST from './story.js';
import * as SK from './skills.js';
import { initAudio, resumeAudio, applyVolumes, audioSettings, setMood, sfx, updateLoops } from './audio.js';

const { ITEMS, CROPS, TOOLS, MACHINES, fmtMoney: rs, clamp } = G;
const $ = s => document.querySelector(s);
const st = () => G.S;
const SAVE_KEY = i => `grameen_slot${i}`;
const settings = Object.assign({ quality: 1, speed: 1, ui: 1, musicVol: 0.55, sfxVol: 0.8, music: true, sfx: true, sens: 1, tctl: 'wheel', mini: true, guide: true }, JSON.parse(localStorage.getItem('grameen_settings') || '{}'));
const saveSettings = () => localStorage.setItem('grameen_settings', JSON.stringify(settings));

let storyAfter = null;
let mode = 'menu', panel = null, dialog = null, driving = false, camMode = 0;
const cam = { yaw: 0, pitch: 0.35, dist: 8, mapX: 60, mapZ: 0, mapH: 260 };
let minuteAcc = 0, visAcc = 0, lastDay = -1, target = null, mapPick = null, tool = 'hands', work = null, walkT = 0, lastStep = 0;
const joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 }, look = { id: null, x: 0, y: 0 }, pinch = { d: 0 }, keys = {};
const people = { villagers: [], workers: [], family: null, ramulu: null, nanna: null, dog: null };
const kid = () => ST.isKid();
const hop = { v: 0, y: 0 }, helper = { until: 0 };

/* ================================================================== boot */
document.documentElement.style.setProperty('--ui', settings.ui);
const audioCfg = () => ({ musicVol: settings.musicVol, sfxVol: settings.sfx ? settings.sfxVol : 0, music: settings.music, on: settings.music });
function syncAudio() { Object.assign(audioSettings, audioCfg()); applyVolumes(); saveSettings(); }
Object.assign(audioSettings, audioCfg());
G.ui.notify = (t, lvl) => { if (mode === 'play') toast(t, lvl); };
G.ui.money = a => { if (mode !== 'play') return; if (a > 0) for (let i = 0; i < Math.min(6, 2 + Math.log10(a)); i++) FX.fly('🪙', { x: innerWidth / 2 + (Math.random() - 0.5) * 160, y: innerHeight * 0.55 }, '#hud-mid .cash', i * 70); const el = document.createElement('div'); el.className = 'money ' + (a >= 0 ? 'up' : 'down'); el.textContent = (a >= 0 ? '+₹' : '−₹') + rs(Math.abs(a)); $('#hud').appendChild(el); setTimeout(() => el.remove(), 1800); if (a > 0) sfx.coin(); };
const firstGesture = () => { initAudio(audioCfg()); resumeAudio(); };
window.addEventListener('pointerdown', firstGesture, { capture: true });
window.addEventListener('keydown', firstGesture, { capture: true });
SK.initSkills({ toast: (t, l) => { toast(t, l); sfx.coin(); } });
ST.initStory({ say: (lines, title, te, outro, choices) => storyScene(lines, title, te, outro, choices), toast: (t, l) => toast(t, l), changed: () => renderHud(), event: onEvent });
showMenu();
/** Everything the player does passes through here: stickers, praise, little celebrations. */
function onEvent(name, n, byPlayer) {
  if (!byPlayer) return;
  for (const s of SB.note(name, n)) setTimeout(() => sticker(s), 60);
  if (name === 'goal' && W.player && !driving) { emote(W.player, 'cheer', 1.35); FX.burst('confetti', W.player.position.x, 1.6, W.player.position.z, 40); sfx.win(); if (people.dog) people.dog.userData.happy = 2.5; }
}
function sticker(s) {
  if (document.querySelector('.receipt:not(.out),.sticker-pop')) { setTimeout(() => sticker(s), 700); return; }
  sfx.win(); const el = document.createElement('div'); el.className = 'sticker-pop'; el.innerHTML = `<span>${s.icon}</span><div><small>New sticker!</small><b>${s.name}</b></div>`; document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100);
}

function startGame(fresh, name, slot = 0, profile = null) {
  if (fresh) { G.newGame(name || 'Grameen Farm'); if (profile) { const S = st(); S.who = profile.who; S.kidName = profile.kidName; S.custom.shirt = profile.shirt; S.custom.tractor = profile.tractor; } }
  else { const raw = localStorage.getItem(SAVE_KEY(slot)); if (!raw) return toast('No saved game in that slot.', 2); G.setState(G.migrate(JSON.parse(raw))); }
  $('#menu').classList.add('hidden'); closePreview(); palmIdx = null;
  if (!W.renderer) { buildWorld($('#c'), settings.quality); FX.initFx(); spawnPeople(); window.addEventListener('resize', onResize); requestAnimationFrame(loop); }
  else { updateMosambi(true); updatePalms(true); updatePlots(); }
  mode = 'play'; panel = null; dialog = null; driving = false; camMode = 0; cam.yaw = 0; work = null; tool = 'hands';
  $('#panel').classList.add('hidden'); $('#dialog').classList.add('hidden'); $('#work').classList.add('hidden');
  dressPlayer(); W.player.position.set(st().player.x, 0.3, st().player.z); if (people.dog) people.dog.position.set(st().player.x + 1.5, 0, st().player.z + 1.5); W.player.rotation.y = st().player.ry; setTool(W.player, null);
  applyCustom(); placeTractor();
  hudCash = null; lastDay = G.day(); updateMosambi(false); updatePalms(false); updatePlots(); refreshStoreVisuals(); updateValves();
  $('#hud').classList.remove('hidden'); $('#controls').classList.remove('hidden');
  renderUI();
  ST.storyState(); ST.daily();
  if (fresh) storyAfter = () => tour();
  setTimeout(() => ST.check(), 400);
}
/** Picture tour in five cards instead of a page of text. */
const TOUR = [
  ['👍', 'Left thumb walks', 'Right thumb looks around. Pinch to come closer.', 'move'],
  ['🟡', 'Follow the yellow arrows', 'They lead to your next job.', 'guide'],
  ['🟢', 'Press the green button', 'It shows what you can do right here.', 'act'],
  ['🎯', 'Do the work yourself', 'Tap, hold and swing. Good timing earns three stars!', 'play'],
  ['🐶', 'Raju comes along', 'Pet him, jump about, collect stickers. Have fun!', 'dog'],
];
function tour(i = 0) {
  const [ic, h, p, cls] = TOUR[i], last = i === TOUR.length - 1; dialog = { title: 'tour' };
  $('#dialog').innerHTML = `<div class="tour"><div class="tour-pic ${cls}"><span>${ic}</span><i></i></div><h2>${h}</h2><p>${p}</p><div class="dots">${TOUR.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><button class="primary jumbo" data-act="${last ? 'closedlg' : 'tour:' + (i + 1)}">${last ? 'Let\'s play! ▶' : 'Next ▶'}</button></div>`;
  $('#dialog').classList.remove('hidden');
}
/** Swap the player's body between Ravi and the child. */
function dressPlayer() {
  const who = st().who || 'ravi'; document.body.classList.toggle('kid', kid());
  if (W.player.userData.who === who) return;
  W.scene.remove(W.player); W.player = makePerson(who === 'ravi' ? {} : { kid: who, shirt: 0xffffff, lower: 0x1f4e9e, skin: 0x9c6b45 }); W.player.userData.who = who; W.scene.add(W.player);
}
function applyCustom() {
  const c = st().custom, look = { shirt: SHIRTS[c.shirt % SHIRTS.length], lower: LOWERS[c.lower % LOWERS.length][1], lowerIdx: c.lower % LOWERS.length, towelIdx: c.towel % TOWELS.length };
  if (kid()) { setLook(W.player, { shirt: look.shirt }); setLook(W.tractor.userData.driver, { ...look, shirt: 0x1e88e5 }); setLook(people.nanna, { ...look, shirt: 0x1e88e5 }); } else { setLook(W.player, look); setLook(W.tractor.userData.driver, look); }
  W.tractorMat.color.set(TRACTOR_COLS[c.tractor % TRACTOR_COLS.length]); setWallColor(c.walls); setFarmSign(c.sign || st().name);
}
function onResize() { resizeWorld(innerWidth, innerHeight); }

/* ================================================================== main menu */
function showMenu() {
  closePreview(); MG.stop(); if (W.renderer) FX.guideTo(null, null, 0); document.body.classList.remove('kid');
  mode = 'menu'; $('#drivepad').classList.add('hidden'); document.body.classList.remove('wheelpad'); $('#hud').classList.add('hidden'); $('#controls').classList.add('hidden'); $('#toolbar').classList.add('hidden'); $('#work').classList.add('hidden');
  const slots = [0, 1, 2, 3].map(i => { const r = localStorage.getItem(SAVE_KEY(i)); if (!r) return null; try { const s = JSON.parse(r); return { i, name: s.name, date: G.fmtDate(Math.floor(s.min / 1440)), cash: s.cash }; } catch { return null; } }).filter(Boolean);
  $('#menu').classList.remove('hidden');
  $('#menu').innerHTML = `<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">గ్రామీణ్ – వ్యవసాయ జీవితం</p><p class="tag">Build Your Land. Grow Your Legacy.</p><p class="blurb"><b>Matti Bidda – Son of the Soil.</b> Ravi left his IT job in Hyderabad and came home. Appa\'s 13 acres, a leased canal field, a ₹3 lakh loan, old Ramulu by the shed and Amma\'s blessings. Can you make the land pay again?</p></div>
  <div class="menucard">
    ${slots.length ? `<h3>Continue</h3>${slots.map(s => `<button class="big" data-act="load:${s.i}">${s.i === 0 ? 'Autosave' : 'Slot ' + s.i}: ${esc(s.name)}<small>${s.date} · ₹${rs(s.cash)}</small></button>`).join('')}` : ''}
    <button class="big primary jumbo" data-act="setup">🌱 New farm</button>
    <h3>Graphics</h3>
    <div class="row">${['Low', 'Medium', 'High'].map((q, i) => `<button class="${settings.quality === i ? 'on' : ''}" data-act="quality:${i}">${q}</button>`).join('')}</div>
    <h3>Music & sound</h3>
    <div class="row"><button class="${settings.music ? 'on' : ''}" data-act="audio:music">🎵 Music ${settings.music ? 'ON' : 'OFF'}</button><button class="${settings.sfx ? 'on' : ''}" data-act="audio:sfx">🔊 Sounds ${settings.sfx ? 'ON' : 'OFF'}</button></div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`;
}

/* ================================================================== loop */
const clock = new THREE.Clock();
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, clock.getDelta()), t = performance.now() / 1000;
  if (mode === 'play') {
    const paused = panel || dialog;
    if (!paused) {
      minuteAcc += dt * settings.speed;
      if (minuteAcc >= 1) { const m = Math.floor(minuteAcc); minuteAcc -= m; G.advanceMinutes(m); tractorFuel(m); }
      if (camMode === 2) updateMapCam(); else if (driving) driveTractor(dt); else movePlayer(dt, t);
      if (work) updateWork(dt, t);
      findTarget();
      if (kid()) { st().player.energy = Math.max(35, st().player.energy); st().player.food = Math.max(35, st().player.food); }
    }
    updateDog(dt, t); updateHelper(dt, t); FX.updateFx(dt, t); updateGuide(t);
    updatePeople(dt, t);
    visAcc += dt;
    if (G.day() !== lastDay) { lastDay = G.day(); updateMosambi(false); updatePalms(false); autosave(); }
    if (visAcc > 1.5 && !dialog && !panel && !work) ST.check();
    if (visAcc > 1.5) { visAcc = 0; updatePlots(); updateMosambi(false); updatePalms(false); refreshStoreVisuals(); updateValves(); renderHud(); renderToolbar(); if (!paused && !work) renderActions(); }
    if (camMode !== 2) updateCamera(dt);
    const focus = camMode === 2 ? { x: cam.mapX, z: cam.mapZ } : (driving ? W.tractor.position : W.player.position);
    if (W.focus) { if (camMode === 0) W.focus.value.set(focus.x, driving ? 1.2 : 0.4, focus.z); else W.focus.value.copy(W.camera.position); }
    const raining = G.rainThisHour(Math.floor(G.hourF())) > 0;
    const dayF = updateEnvironment(dt, focus, raining, W.camera.position);
    W.inside = inHouse(W.player.position) && !driving; W.roof.visible = !(W.inside && camMode !== 2); if (!dialog) W.tvOn = false;
    audioTick(dayF, raining);
  } else if (W.renderer) {
    FX.updateFx(dt, t); const a = t / 25; W.camera.position.set(60 + Math.cos(a) * 150, 55, 40 + Math.sin(a) * 150); W.camera.lookAt(60, 0, 40);
    updateEnvironment(dt, { x: 60, z: 40 }, false, W.camera.position);
  }
  if (W.renderer) renderWorld();
}
const inHouse = p => p.x > -12 && p.x < 12 && p.z > -8 && p.z < 8;
function audioTick(dayF, raining) {
  const h = G.hourF();
  setMood(h >= 5 && h < 17 ? (G.bathukamma() ? 'festival' : 'day') : h >= 17 && h < 20.5 ? 'evening' : 'night');
  const p = driving ? W.tractor.position : W.player.position;
  let pump = 0; for (const id of ['palm', 'mos']) if (G.pumpRunning(id)) { const a = W.anchors[`pump_${id}`], d = Math.hypot(a.x - p.x, a.z - p.z); pump = Math.max(pump, clamp(1 - d / 40, 0, 1)); }
  updateLoops({ engine: driving, speed: Math.abs(tSpeed), load: st().tractor.lowered, pump, rain: raining, wind: clamp(st().weather.wind / 60, 0, 1), day: dayF > 0.5, outdoors: !inHouse(p), nearCattle: Math.hypot(p.x + 24, p.z + 20) < 15 });
}
function updateValves() {
  if (!W.valveWheels) return;
  for (const [id, w] of Object.entries(W.valveWheels)) w.material.color.set(valveState(id) ? 0x2e9d3a : 0xd32f2f);
}

/* ================================================================== movement */
const WALLS = [
  [-12.2, 7.8, -1.2, 8.2], [1.2, 7.8, 12.2, 8.2], [-12.2, -8.2, -7.2, -7.8], [-4.8, -8.2, -1.2, -7.8], [1.2, -8.2, 12.2, -7.8],
  [-12.2, -8.2, -11.8, 8.2], [11.8, -8.2, 12.2, 0.8], [11.8, 3.2, 12.2, 8.2], [-27.2, -6.2, -16.8, -5.8], [-27.2, 5.8, -16.8, 6.2], [-27.2, -6.2, -26.8, 6.2],
  [-12, -0.1, -6.5, 0.1], [-4.5, -0.1, -2.9, 0.1], [-3.12, 0, -2.88, 8], [4.88, -8, 5.12, -2], // inner walls
  [-10.6, 4, -8.4, 7], [-10.2, 0.1, -8.8, 0.8], [-2.1, -6.1, -1.1, -3.5], [4.3, -5.9, 5, -3.7], [-2.9, 5.8, -2.3, 7.2], // bed, almirah, sofa, TV, pooja
  [5.2, 6.9, 12, 8], [7.6, 2.9, 9.2, 3.9], [10.9, 0.7, 11.7, 1.6], [8.7, -2.65, 10.3, -1.9], [11.2, -6.4, 11.8, -4.6], // kitchen, dining, rice bags, desk, shelf
];
function blocked(x, z) { for (const w of WALLS) if (x > w[0] - 0.3 && x < w[2] + 0.3 && z > w[1] - 0.3 && z < w[3] + 0.3) return true; return false; }
function joyInput() {
  let mx = joy.x, mz = joy.y;
  if (keys.KeyW || keys.ArrowUp) mz = 1; if (keys.KeyS || keys.ArrowDown) mz = -1; if (keys.KeyA || keys.ArrowLeft) mx = -1; if (keys.KeyD || keys.ArrowRight) mx = 1;
  return [mx, mz];
}
function movePlayer(dt, t) {
  const [mx, mz] = joyInput();
  const mag = Math.min(1, Math.hypot(mx, mz)), p = W.player;
  if (work && mag > 0.3) { MG.stop(); work = null; $('#work').classList.add('hidden'); setTool(p, tool); toast('Stopped working.', 0); renderActions(); }
  if (hop.v || hop.y > 0) { hop.v -= 17 * dt; hop.y += hop.v * dt; if (hop.y <= 0) { hop.y = 0; hop.v = 0; FX.burst('dust', p.position.x, 0.1, p.position.z, 8); sfx.step(false); } }
  if (work) return;
  if (mag > 0.08) {
    const run = mag > 0.85 || keys.ShiftLeft, tired = !kid() && st().player.energy < 8;
    const speed = (run ? 6.5 : 3.2) * (tired ? 0.5 : 1) * mag;
    const sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw), vx = -sy * mz + cy * mx, vz = -cy * mz - sy * mx, len = Math.hypot(vx, vz) || 1;
    const nx = p.position.x + (vx / len) * speed * dt, nz = p.position.z + (vz / len) * speed * dt;
    if (!blocked(nx, p.position.z)) p.position.x = clamp(nx, -340, 620);
    if (!blocked(p.position.x, nz)) p.position.z = clamp(nz, -330, 330);
    const want = Math.atan2(vx, vz); let d = want - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * Math.min(1, dt * 12);
    walkT += dt; cam.run = run; animate(p, run ? 'run' : 'walk', walkT, 0.75 + mag * 0.25);
    if (t - lastStep > (run ? 0.28 : 0.42)) { lastStep = t; sfx.step(inHouse(p.position)); if (run && !inHouse(p.position)) FX.burst('dust', p.position.x, 0.06, p.position.z, 3); }
  } else { cam.run = false; animate(p, 'idle', t); }
  p.position.y = (inHouse(p.position) ? 0.3 : 0) + hop.y;
  st().player.x = p.position.x; st().player.z = p.position.z; st().player.ry = p.rotation.y;
}

function doHop() { if (mode !== 'play' || panel || dialog || driving || work || hop.y > 0 || camMode === 2) return; hop.v = 5.4; hop.y = 0.01; sfx.hop(); ST.ev('hop'); }

/* ------------------------------------------------------------------ Raju the dog */
function updateDog(dt, t) {
  const d = people.dog; if (!d) return; const u = d.userData, me = driving ? { x: st().tractor.x - 3, z: st().tractor.z - 4 } : W.player.position;
  const dx = me.x - d.position.x, dz = me.z - d.position.z, dist = Math.hypot(dx, dz);
  if (dist > 45) { d.position.set(me.x - 5, 0, me.z - 5); return; }
  if (u.happy > 0) { u.happy -= dt; animateDog(d, 'happy', t); return; }
  u.chase = u.chase ? dist > 2 : dist > 3.4;
  if (u.chase) { const sp = Math.min(8.8, 1.2 + dist * 1.15); d.position.x += (dx / dist) * sp * dt; d.position.z += (dz / dist) * sp * dt; const w = Math.atan2(dx, dz) - d.rotation.y; d.rotation.y += Math.atan2(Math.sin(w), Math.cos(w)) * Math.min(1, dt * 9); u.still = 0; animateDog(d, sp > 3.5 ? 'run' : 'walk', t); }
  else { u.still = (u.still || 0) + dt; animateDog(d, u.still > 3 ? 'sit' : 'idle', t); }
  d.position.y = inHouse(d.position) ? 0.3 : 0;
}
/* ------------------------------------------------------------------ Nanna does the jobs that are not safe for a child */
const ADULT_JOB = { pole: 'Nanna cuts with the sharp pole. You tell him when!', sickle: 'Nanna holds the sharp sickle. You tell him when!', sprayer: 'Nanna sprays the medicine. Stay back and never touch it!' };
function callHelper(anim) {
  const n = people.nanna, p = W.player; n.visible = true; helper.until = Infinity; setTool(n, anim);
  const a = p.rotation.y; n.position.set(p.position.x + Math.sin(a) * 0.2, 0, p.position.z + Math.cos(a) * 0.2);
  p.position.x -= Math.sin(a) * 1.7 - Math.cos(a) * 1.0; p.position.z -= Math.cos(a) * 1.7 + Math.sin(a) * 1.0;
}
function updateHelper(dt, t) {
  const n = people.nanna; if (!n || !n.visible) return; const now = performance.now() / 1000;
  if (work && work.adult) return; if (helper.until === Infinity) { helper.until = now + 1.6; setTool(n, null); emote(n, 'wave', 1.5); }
  if (now > helper.until) { n.visible = false; return; } animate(n, 'idle', t);
}
/* ------------------------------------------------------------------ the yellow arrows */
const nearestOf = (list, p) => { let b = null, bd = 1e9; for (const o of list) { const d = (o.x - p.x) ** 2 + (o.z - p.z) ** 2; if (d < bd) { bd = d; b = o; } } return b; };
let guideAt = null, guideT = 0;
function guideSpot() {
  const P = st(), p = driving ? W.tractor.position : W.player.position, an = W.anchors, A2 = (id, y) => an[id] && { x: an[id].x, z: an[id].z, y: y || 2.7 }, ch = ST.chapter();
  const goal = (ch && ch.goals.find(g => !ST.goalProgress(g).done && g.ev)) || ST.daily().list.find(d => d.n < d.need); if (!goal) return null;
  const tree = (l, y) => { const o = nearestOf(l, p); return o && { x: o.x, z: o.z, y }; }, water = () => (P.carry.water >= 15 ? tree(ch && ch.id === 'water' ? P.mos : P.mos.filter(m => m.moisture < 0.6), 3.4) || tree(P.mos, 3.4) : tree([an.tap_house, an.cistern_mos, an.cistern_palm].filter(Boolean), 2.4));
  const field = f => { const pl = P.plots.filter(f); const o = nearestOf(pl.map(q => ({ x: q.x + G.PLOT_SIZE / 2, z: q.z + G.PLOT_SIZE / 2 })), p); return o && { ...o, y: 3 }; };
  const haul = id => (G.cargoKg() > 1 || G.inv('ffb') + G.inv('mosambi_a') < 1 ? A2(id, 4) : P.tractor.hitch === 'trailer' ? A2('store') : driving ? A2('rack') : { x: W.tractor.position.x, z: W.tractor.position.z, y: 3.6 });
  switch (goal.ev) {
    case 'pooja': return { ...A2('pooja', 2.5), base: 0.3 }; case 'eat': return { ...A2('stove', 2.5), base: 0.3 };
    case 'talk_ramulu': case 'assign_ramulu': { const r = people.ramulu.position; return { x: r.x, z: r.z, y: 2.6 }; }
    case 'pick_mos': return tree(P.mos.filter(G.mosCanHarvest), 3.4); case 'cut_ffb': return tree(P.palms.filter(o => o.ripe.length), 3.6);
    case 'load_trailer': return P.tractor.hitch === 'trailer' ? A2('store') : driving ? A2('rack') : { x: W.tractor.position.x, z: W.tractor.position.z, y: 3.6 };
    case 'sell_ffb': return haul('opc'); case 'sell_mos': case 'sell_any': return haul('fruit'); case 'sell_crop': return haul('yard');
    case 'chai': return A2('chai', 3.5); case 'pump_on': return tree([an.pump_mos, an.pump_palm], 3); case 'valve': return tree(Object.keys(an).filter(k => k.startsWith('valve_')).map(k => an[k]), 2.2);
    case 'water_tree': return water(); case 'weed': return tree(P.mos.filter(m => m.weeds > 5), 3.4); case 'fert_tree': return P.carry.fert.kg > 0 ? tree(P.mos, 3.4) : A2('store');
    case 'advice': case 'take_job': return A2('vedika', 4); case 'buy_input': return A2('fert', 4); case 'rent_mach': return A2('dealer', 4); case 'milk': return A2('cattle');
    case 'dig': case 'plough': return field(q => q.owner !== 'nbr' && G.tilledFrac(q) < 0.95 && q.stage !== 'Growing' && q.stage !== 'Ready'); case 'sow': return field(q => q.owner !== 'nbr' && G.tilledFrac(q) > 0 && G.sownFrac(q) < 1 && q.stage !== 'Ready');
    case 'reap': return field(q => q.owner !== 'nbr' && q.stage === 'Ready'); case 'job_done': { const j = P.jobs.find(x => x.taken); return j ? field(q => q.id === j.plot) : A2('vedika', 4); }
    default: return null;
  }
}
function updateGuide(t) {
  if (t - guideT > 0.4) { guideT = t; guideAt = settings.guide && camMode !== 2 ? guideSpot() : null; }
  const p = driving ? W.tractor.position : W.player.position, near = guideAt && Math.hypot(guideAt.x - p.x, guideAt.z - p.z) < 2.2;
  FX.guideTo({ x: p.x, z: p.z }, guideAt && !near && !work && !dialog ? guideAt : null, t);
}

/* ================================================================== tractor & implements */
let tSpeed = 0;
const drv = { steer: 0, gas: false, brake: false, cruise: false, cruiseV: 0, wheelId: null, a0: 0, s0: 0 };
function renderDrivePad() {
  const on = mode === 'play' && driving && camMode !== 2 && settings.tctl === 'wheel';
  document.body.classList.toggle('wheelpad', on);
  $('#drivepad').classList.toggle('hidden', !on); if (!on) return;
  const T = st().tractor, impl = T.hitch && T.hitch !== 'trailer';
  $('#lowerbtn').classList.toggle('hidden', !impl); $('#lowerbtn').classList.toggle('on', !!T.lowered);
  $('#lowerbtn').innerHTML = impl ? (T.lowered ? `⬆ Raise<small>${MACHINES[T.hitch].name.split(' ')[0]}</small>` : `⬇ Lower<small>${MACHINES[T.hitch].name.split(' ')[0]}</small>`) : '';
  $('#cruisebtn').classList.toggle('on', drv.cruise);
}
function wheelAngle(e) { const r = $('#wheel').getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); }
function setupDrivePad() {
  const wh = $('#wheel');
  wh.addEventListener('pointerdown', e => { e.stopPropagation(); drv.wheelId = e.pointerId; drv.a0 = wheelAngle(e); drv.s0 = drv.steer; try { wh.setPointerCapture(e.pointerId); } catch { /* */ } });
  wh.addEventListener('pointermove', e => { if (e.pointerId !== drv.wheelId) return; let d = wheelAngle(e) - drv.a0; d = Math.atan2(Math.sin(d), Math.cos(d)); drv.steer = clamp(drv.s0 + d / (Math.PI * 0.75), -1, 1); if (Math.abs(d) > 1.2) { drv.a0 = wheelAngle(e); drv.s0 = drv.steer; } });
  const up = e => { if (e.pointerId === drv.wheelId) drv.wheelId = null; };
  wh.addEventListener('pointerup', up); wh.addEventListener('pointercancel', up);
  for (const el of document.querySelectorAll('[data-pedal]')) {
    const k = el.dataset.pedal, set = v => { drv[k] = v; el.classList.toggle('on', v); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); set(true); try { el.setPointerCapture(e.pointerId); } catch { /* */ } });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, () => set(false));
  }
}
setupDrivePad();
if (location.hash === '#debug') window.__g = { G, W, drv, keys, runAction: a => runAction(a), people, ST, cam, MG, SB, settings };
function driveTractor(dt) {
  const T = st().tractor;
  let [steer, thr] = joyInput();
  const max = T.lowered && T.hitch ? MACHINES[T.hitch].speed : T.hitch === 'trailer' ? 7 : 8.5;
  const kb = keys.KeyW || keys.KeyS || keys.KeyA || keys.KeyD || keys.ArrowUp || keys.ArrowDown || keys.ArrowLeft || keys.ArrowRight;
  if (settings.tctl === 'wheel' && !kb) {
    // steering wheel self-centres when you let go
    if (drv.wheelId === null) drv.steer *= Math.exp(-dt * 2.5);
    steer = drv.steer;
    if (T.fuel <= 0) { drv.gas = false; drv.cruise = false; }
    if (drv.brake) { drv.cruise = false; if (tSpeed > 0.3) tSpeed = Math.max(0, tSpeed - dt * 7); else tSpeed += (-0.45 * max - tSpeed) * Math.min(1, dt * 1.2); }
    else if (drv.gas) { tSpeed += (max - tSpeed) * Math.min(1, dt * 0.9); if (drv.cruise) drv.cruiseV = tSpeed; }
    else if (drv.cruise) tSpeed += (Math.min(drv.cruiseV, max) - tSpeed) * Math.min(1, dt * 1.5);
    else tSpeed *= Math.exp(-dt * 0.9);
  } else {
    if (T.fuel <= 0) thr = 0;
    tSpeed += (thr * max - tSpeed) * Math.min(1, dt * (Math.abs(thr) > 0.05 ? 1.2 : 2.5));
    if (keys.Space) tSpeed *= 0.85;
  }
  // bicycle model: tighter turns at full lock, no turning when standing still
  T.ry -= (tSpeed * Math.tan(steer * 0.62)) / 2.4 * dt;
  for (const p of W.tractor.userData.steer) p.rotation.y = -steer * 0.55;
  if (settings.tctl === 'wheel') { const wEl = $('#wheel'); if (wEl) wEl.style.transform = `rotate(${steer * 135}deg)`; }
  const nx = T.x + Math.sin(T.ry) * tSpeed * dt, nz = T.z + Math.cos(T.ry) * tSpeed * dt;
  if (!blocked(nx, nz)) { T.x = clamp(nx, -340, 620); T.z = clamp(nz, -330, 330); } else tSpeed = 0;
  placeTractor();
  for (const w of W.tractor.userData.wheels) w.rotation.x += (tSpeed * dt) / 0.8;
  const dr = W.tractor.userData.driver; animate(dr, 'drive', performance.now() / 1000, 1, { steer });
  if (Math.abs(tSpeed) > 2 && Math.random() < 0.25 && !blocked(T.x, T.z)) FX.burst('dust', T.x - Math.sin(T.ry) * 1.4 + (Math.random() < 0.5 ? 0.9 : -0.9), 0.1, T.z - Math.cos(T.ry) * 1.4, 2);
  if (T.lowered && T.hitch) FX.shake.a = Math.max(FX.shake.a, Math.min(0.05, Math.abs(tSpeed) * 0.012));
  W.player.position.set(T.x, -50, T.z); st().player.x = T.x - Math.cos(T.ry) * 2; st().player.z = T.z + Math.sin(T.ry) * 2;
  if (T.lowered && T.hitch && Math.abs(tSpeed) > 0.4) implementWork();
}
function tractorFuel(min) {
  if (!driving) return; const T = st().tractor;
  const use = (Math.abs(tSpeed) > 0.3 ? (T.lowered && T.hitch ? MACHINES[T.hitch].fuel : 0.06) : 0.015) * min * (1 - G.mods.bonus('fuel'));
  const before = T.fuel; T.fuel = Math.max(0, T.fuel - use); if (T.fuel === 0 && before > 0) toast('Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.', 3);
}
function placeTractor() {
  const T = st().tractor; W.tractor.position.set(T.x, 0, T.z); W.tractor.rotation.y = T.ry;
  for (const [id, m] of Object.entries(W.tractor.userData.impl)) { m.visible = T.hitch === id; if (id !== 'trailer' && id !== 'harvester') m.position.y = T.lowered ? -0.2 : 0.3; }
  W.tractor.userData.driver.visible = driving;
  for (const [id, m] of Object.entries(W.parked)) m.visible = T.hitch !== id && G.machineReady(id);
}
function implPos() { const T = st().tractor, back = T.hitch === 'harvester' ? -2.8 : 2.6; return { x: T.x - Math.sin(T.ry) * back, z: T.z - Math.cos(T.ry) * back }; }
function tileAt(x, z) {
  for (const p of st().plots) {
    if (x < p.x || x > p.x + G.PLOT_SIZE || z < p.z || z > p.z + G.PLOT_SIZE) continue;
    const tile = G.PLOT_SIZE / 8, cx = Math.floor((x - p.x) / tile), cz = Math.floor((z - p.z) / tile);
    if (cx < 0 || cx > 7 || cz < 0 || cz > 7) return null; return { p, k: cz * 8 + cx };
  }
  return null;
}
let implMsg = 0;
function implementWork() {
  const T = st().tractor, h = T.hitch, ip = implPos(), now = performance.now();
  const say = (m, l = 2) => { if (now - implMsg > 4000) { implMsg = now; toast(m, l); } };
  if (!G.machineReady(h)) { T.lowered = false; placeTractor(); return say(`The ${MACHINES[h].name} rental is over. Rent again at the showroom or buy it.`); }
  const ta = tileAt(ip.x, ip.z); let changed = false;
  if (Math.random() < 0.5 && h !== 'sprayer') emitDust(ip.x, ip.z);
  if (ta) {
    const { p, k } = ta;
    if (h === 'cultivator' || h === 'rotavator') {
      const r = G.tillTile(p, k, h === 'rotavator' ? 2 : 1);
      if (r === 'crop') say(`${p.name} has a standing crop – raise the implement!`);
      else if (!r) { changed = true; ST.ev('plough'); if (G.tilledFrac(p) >= 0.8 && !p._told) { p._told = true; toast(`${p.name}: ploughed – ready to sow.`, 1); } }
    } else if (h === 'seeddrill') {
      const hp = T.hopper;
      if (!hp.crop || hp.kg <= 0) say('The seed drill hopper is empty – fill it at the store.');
      else { const e = G.canSowHere(p, k, hp.crop), need = G.seedPerTile(CROPS[hp.crop]); if (!e && hp.kg + 1e-6 >= need) { hp.kg -= need; G.sowTile(p, k, hp.crop); changed = true; ST.ev('sow'); } else if (e && e !== 'Already sown.') say(e); }
    } else if (h === 'sprayer') {
      const b = T.boom;
      if (!b.chem || b.L < 6) say('The boom sprayer tank is empty – fill it at the store.');
      else if ((p.stage === 'Growing' || p.stage === 'Ready') && p.sown[k]) { p._spr = p._spr || []; if (p._spr[k] !== G.day()) { p._spr[k] = G.day(); b.L -= 6; G.sprayTile(p); } }
    } else if (h === 'harvester') {
      const r = G.harvestTile(p, k);
      if (r >= 0) { changed = true; ST.ev('reap'); } else if (p.stage === 'Growing') say(`${p.name} is not ready yet (${pct(p.growth)} grown).`);
    }
    if (changed) { updatePlots(); const j = G.checkJobs(); if (j) { ST.ev('job_done'); toast(`Job done! ${j.who} paid ₹${rs(j.reward)}.`, 1); } }
  }
  if (h === 'sprayer' && T.boom.chem && T.boom.L >= 3) {
    for (const tr of nearTrees(ip.x, ip.z, 4.5)) { if (tr.obj._boom === G.day()) continue; tr.obj._boom = G.day(); T.boom.L -= 3; G.treeSprayBoom(tr.obj, tr.kind === 'palm', T.boom.chem); if (T.boom.L < 3) break; }
  }
}

/* ================================================================== camera */
const camV = new THREE.Vector3();
function updateCamera(dt) {
  if (keys.KeyQ) cam.yaw += dt * 1.8; if (keys.KeyZ) cam.yaw -= dt * 1.8;
  const f = driving ? W.tractor.position : W.player.position;
  if (camMode === 1) {
    const y = driving ? 2.6 : (inHouse(f) ? 0.3 : 0) + (kid() ? 1.15 : 1.7) + hop.y;
    W.camera.position.set(f.x, y, f.z);
    W.camera.lookAt(f.x - Math.sin(cam.yaw) * Math.cos(cam.pitch - 0.3), y - Math.sin(cam.pitch - 0.3), f.z - Math.cos(cam.yaw) * Math.cos(cam.pitch - 0.3));
    W.player.visible = false; return;
  }
  W.player.visible = !driving;
  if (driving && look.id === null) { let dy = st().tractor.ry + Math.PI - cam.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); cam.yaw += dy * Math.min(1, dt * 1.5); }
  cam.zoom = (cam.zoom ?? 1) + ((work ? 0.72 : 1) - (cam.zoom ?? 1)) * (1 - Math.exp(-dt * 3));
  let d = (driving ? 1.7 : kid() ? 0.78 : 1) * cam.dist * cam.zoom * (inHouse(f) ? 0.75 : 1);
  const roofAt = (x, z) => W.roofs.find(r => x > r.x0 - 0.4 && x < r.x1 + 0.4 && z > r.z0 - 0.4 && z < r.z1 + 0.4);
  const under = roofAt(f.x, f.z);
  const camAt = dd => [f.x + Math.sin(cam.yaw) * Math.cos(cam.pitch) * dd, 1.6 + Math.sin(cam.pitch) * dd, f.z + Math.cos(cam.yaw) * Math.cos(cam.pitch) * dd];
  let [tx, ty, tz] = camAt(d);
  // never put the camera inside or above another building: pull it in towards the player
  for (let i = 0; i < 12; i++) { const r = roofAt(tx, tz); if (!r || r === under || ty > r.y + 6) break; d *= 0.8; [tx, ty, tz] = camAt(d); }
  if (under) ty = Math.min(ty, under.y - 0.5);
  if (inHouse(f) && !driving) { // stay inside the walls
    const k = Math.min(1, ...[[tx, f.x, -11.5, 11.5], [tz, f.z, -7.5, 7.5]].map(([c, o, lo, hi]) => (c < lo ? (lo - o) / (c - o) : c > hi ? (hi - o) / (c - o) : 1)));
    if (k < 1) { tx = f.x + (tx - f.x) * k; tz = f.z + (tz - f.z) * k; ty = Math.min(ty, 2.6); }
  }
  // damped follow: frame-rate independent, looks slightly ahead, leans in while working, opens up when running
  // while working, swing round to the side of the job that has the clearest view
  if (work && look.id === null && work.tree) {
    if (work.view == null) { const o = work.tree.obj, a = Math.atan2(f.x - o.x, f.z - o.z); work.view = a; let best = -1e9; for (const da of [0.75, -0.75, 1.2, -1.2, 0.3, -0.3]) { const x = f.x + Math.sin(a + da) * d, z = f.z + Math.cos(a + da) * d; let sc = -Math.abs(da) * 0.3; for (const n of nearTrees(x, z, 4)) if (n.obj !== o) sc -= 4 - Math.hypot(n.obj.x - x, n.obj.z - z); if (sc > best) { best = sc; work.view = a + da; } } }
    const dy = work.view - cam.yaw; cam.yaw += Math.atan2(Math.sin(dy), Math.cos(dy)) * (1 - Math.exp(-dt * 3.5)); cam.pitch += (0.3 - cam.pitch) * (1 - Math.exp(-dt * 2));
  }
  const kp = 1 - Math.exp(-dt * 9), kl = 1 - Math.exp(-dt * 12), sp = driving ? tSpeed : 0, eye = kid() && !driving ? 1.0 : 1.4;
  W.camera.position.lerp(camV.set(tx, ty, tz), kp);
  if (!cam.look || cam.look.distanceTo(f) > 30) { cam.look = new THREE.Vector3(f.x, eye, f.z); W.camera.position.set(tx, ty, tz); }
  cam.look.lerp(camV.set(f.x + Math.sin(st().tractor.ry) * sp * 0.25, eye + hop.y * 0.4 + (inHouse(f) ? 0.2 : 0), f.z + Math.cos(st().tractor.ry) * sp * 0.25), kl);
  const a = FX.shake.a, n = performance.now() / 1000; if (a > 0.002) { W.camera.position.x += Math.sin(n * 61) * a * 0.35; W.camera.position.y += Math.sin(n * 53 + 1) * a * 0.35; }
  W.camera.lookAt(cam.look);
  const fov = 55 + (cam.run && !driving ? 4 : 0) + (driving ? Math.min(6, Math.abs(tSpeed) * 0.6) : 0) - (work ? 4 : 0); if (Math.abs(W.camera.fov - fov) > 0.05) { W.camera.fov += (fov - W.camera.fov) * (1 - Math.exp(-dt * 4)); W.camera.updateProjectionMatrix(); }
}
function updateMapCam() { W.camera.position.set(cam.mapX, cam.mapH, cam.mapZ + cam.mapH * 0.25); W.camera.lookAt(cam.mapX, 0, cam.mapZ); W.player.visible = !driving; }

/* ================================================================== input */
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return; if (MG.key(e.code)) { e.preventDefault(); return; }
  keys[e.code] = true; if (mode !== 'play') return;
  if (e.code === 'Escape') back(); if (panel || dialog) return;
  if (e.code === 'KeyE' && target && !work) { const l = actionsFor(target); const a = l.find(x => x.cls.includes('primary')) || l[0]; if (a) runAction(a.id); }
  if (e.code === 'Space' && !driving) doHop();
  if (e.code === 'KeyF') toggleDrive(); if (e.code === 'KeyR' && driving) toggleLower(); if (e.code === 'KeyC') cycleCam(); if (e.code === 'KeyM') toggleMap();
  if (e.code === 'Tab') { e.preventDefault(); openPanel('overview'); }
  if (/^Digit[1-9]$/.test(e.code)) { const ts = ownedTools(), i = +e.code.slice(5) - 1; if (ts[i]) selectTool(ts[i]); }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('wheel', e => { if (mode !== 'play' || panel || dialog) return; if (camMode === 2) cam.mapH = clamp(cam.mapH * (1 + e.deltaY * 0.001), 40, 600); else cam.dist = clamp(cam.dist * (1 + e.deltaY * 0.001), 2.5, 40); }, { passive: true });
const touchLayer = () => $('#touch');
function pdown(e) {
  if (mode !== 'play' || panel || dialog) return;
  const x = e.clientX, y = e.clientY;
  if (camMode !== 2 && x < innerWidth * 0.4 && joy.id === null && !(driving && settings.tctl === 'wheel')) { joy.id = e.pointerId; joy.ox = x; joy.oy = y; joy.x = joy.y = 0; showJoy(x, y, 0, 0); }
  else if (look.id === null) { look.id = e.pointerId; look.x = x; look.y = y; look.sx = x; look.sy = y; look.t = performance.now(); }
  else { pinch.d = Math.hypot(x - look.x, y - look.y); pinch.id = e.pointerId; }
  try { touchLayer().setPointerCapture(e.pointerId); } catch { /* synthetic */ }
}
function pmove(e) {
  if (e.pointerId === joy.id) { const r = 60 * settings.ui; let dx = (e.clientX - joy.ox) / r, dy = (e.clientY - joy.oy) / r; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = -dy; showJoy(joy.ox, joy.oy, dx * r, dy * r); }
  else if (e.pointerId === look.id) {
    const dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY;
    if (camMode === 2) { const k = (cam.mapH / innerHeight) * 1.2; cam.mapX -= dx * k; cam.mapZ -= dy * k; }
    else { cam.yaw -= dx * 0.006 * settings.sens; cam.pitch = clamp(cam.pitch + dy * 0.004 * settings.sens, -0.2, 1.35); }
  } else if (e.pointerId === pinch.id) {
    const d = Math.hypot(e.clientX - look.x, e.clientY - look.y), k = pinch.d / Math.max(20, d); pinch.d = d;
    if (camMode === 2) cam.mapH = clamp(cam.mapH * k, 40, 600); else cam.dist = clamp(cam.dist * k, 2.5, 40);
  }
}
function pup(e) {
  if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; $('#joy').style.display = 'none'; }
  if (e.pointerId === look.id) { look.id = null; if (camMode === 2 && Math.hypot(e.clientX - look.sx, e.clientY - look.sy) < 8 && performance.now() - look.t < 400) mapTap(e.clientX, e.clientY); }
  if (e.pointerId === pinch.id) pinch.id = null;
}
function showJoy(x, y, kx, ky) { const j = $('#joy'); j.style.display = 'block'; j.style.left = x + 'px'; j.style.top = y + 'px'; $('#knob').style.transform = `translate(${kx}px,${ky}px)`; }
touchLayer().addEventListener('pointerdown', pdown); touchLayer().addEventListener('pointermove', pmove);
touchLayer().addEventListener('pointerup', pup); touchLayer().addEventListener('pointercancel', pup);
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; e.preventDefault(); sfx.click(); runAction(b.dataset.act, b); });
document.addEventListener('input', e => { setupInput(e.target); if (e.target.id === 'loanamt') loanPreview(); const k = e.target.dataset.set; if (!k) return; settings[k] = +e.target.value; syncAudio(); });
window.grameenBack = back;
function back() {
  if (mode !== 'play') return false;
  if (dialog) { closeDialog(); return true; } if (panel) { closePanel(); return true; }
  if (work) { cancelWork(); return true; }
  if (camMode === 2) { toggleMap(); return true; } return false;
}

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
const PLACES = [['Farmhouse', 2, -13], ['Garage / tractor', 23.5, -7.5], ['Stores', -13, -3], ['Cattle shed', -24, -19], ['Mosambi orchard', 50, -10], ['Mosambi pump', 172, -10], ['Oil palm', 0, 52], ['Oil palm pump', 190, 50], ['Leased land', -30, -100], ['Neighbour fields', -100, -56], ['Village', 345, -58, Math.PI / 2], ['Rythu Vedika', 436, -58, Math.PI / 2]];
function travel(i) {
  const [name, x, z, yaw = 0] = PLACES[i]; const from = driving ? W.tractor.position : W.player.position;
  const dist = Math.hypot(x - from.x, z - from.z), mins = Math.round(dist / (driving ? 6 : 1.3) / 60) + 1;
  G.advanceMinutes(mins);
  if (driving) { const T = st().tractor; T.x = x; T.z = z - 4; if (yaw) T.ry = -Math.PI / 2; placeTractor(); tractorFuel(mins); } else W.player.position.set(x, 0, z);
  st().player.x = x; st().player.z = z;
  cam.yaw = driving ? st().tractor.ry + Math.PI : yaw; toggleMap(); toast(`Travelled to ${name} (${mins} min).`, 0);
}

/* ================================================================== targets */
let palmIdx = null;
function palmsNearRow(row) {
  if (!palmIdx) { palmIdx = {}; for (const p of st().palms) { const r = Math.round((p.z - 60) / 7.8); (palmIdx[r] = palmIdx[r] || []).push(p); } }
  return [...(palmIdx[row - 1] || []), ...(palmIdx[row] || []), ...(palmIdx[row + 1] || [])];
}
function nearTrees(x, z, r) {
  const out = [];
  for (const t of st().mos) if ((t.x - x) ** 2 + (t.z - z) ** 2 < r * r) out.push({ kind: 'mos', obj: t });
  for (const p of palmsNearRow(Math.round((z - 60) / 7.8))) if ((p.x - x) ** 2 + (p.z - z) ** 2 < r * r) out.push({ kind: 'palm', obj: p });
  return out;
}
function nearestTree(x, z, r) {
  let best = null, bd = r * r;
  for (const t of nearTrees(x, z, r)) { const d = (t.obj.x - x) ** 2 + (t.obj.z - z) ** 2; if (d < bd) { bd = d; best = t; } }
  return best;
}
const DRIVE_ANCHORS = ['fruit', 'opc', 'yard', 'fuel', 'rack', 'diesel', 'store', 'dealer', 'kirana'];
function findTarget() {
  if (camMode === 2) { target = mapPick; highlightTile(null); return; }
  const p = driving ? W.tractor.position : W.player.position; let best = null, bd = 1e9;
  const key = b => (b ? b.kind + (b.obj && (b.obj.id || '')) + (b.k ?? '') + (b.id || '') : '');
  if (driving) {
    for (const [id, a] of Object.entries(W.anchors)) { const d = Math.hypot(a.x - p.x, a.z - p.z); if (d < 11 && d < bd && DRIVE_ANCHORS.includes(id)) { bd = d; best = { kind: 'anchor', id, obj: a }; } }
    const nt = best || { kind: 'tractor' }; const changed = key(nt) !== key(target); target = nt;
    W.ring.visible = false; highlightTile(null); if (changed) renderActions(); return;
  }
  for (const [id, a] of Object.entries(W.anchors)) { const d = Math.hypot(a.x - p.x, a.z - p.z); if (d < 2.6 && d < bd) { bd = d; best = { kind: 'anchor', id, obj: a }; } }
  if (people.family) { const f = people.family.position, d = Math.hypot(f.x - p.x, f.z - p.z); if (d < 2.4 && d < bd) { bd = d; best = { kind: 'family', obj: people.family }; } }
  if (people.ramulu) { const r = people.ramulu.position, d = Math.hypot(r.x - p.x, r.z - p.z); if (d < 2.4 && d < bd) { bd = d; best = { kind: 'ramulu', obj: people.ramulu }; } }
  if (people.dog && !work) { const r = people.dog.position, d = Math.hypot(r.x - p.x, r.z - p.z); if (!best && d < 1.5 && people.dog.userData.still > 1.2) { bd = d; best = { kind: 'dog', obj: people.dog }; } }
  const td = Math.hypot(W.tractor.position.x - p.x, W.tractor.position.z - p.z); if (td < 3.5 && td < bd) { bd = td; best = { kind: 'tractor', obj: W.tractor }; }
  if (!best || best.kind === 'dog') best = nearestTree(p.x, p.z, 3.2) || best;
  if (!best) { const ta = tileAt(p.x, p.z); if (ta) best = { kind: 'tile', obj: ta.p, k: ta.k }; }
  const changed = key(best) !== key(target);
  if (work && changed) return; // keep the job's target while working
  target = best;
  if (target && (target.kind === 'mos' || target.kind === 'palm')) { W.ring.visible = true; W.ring.position.set(target.obj.x, 0.12, target.obj.z); } else W.ring.visible = false;
  highlightTile(target && target.kind === 'tile' ? target.obj : null, target && target.k);
  if (changed && !work) renderActions();
}

/* ================================================================== tools & hand work */
const ownedTools = () => Object.keys(TOOLS).filter(id => st().tools[id]);
function selectTool(id) { tool = id; setTool(W.player, id === 'hands' ? null : id); renderToolbar(); renderActions(); }
function carryLabel(id) {
  const c = st().carry;
  if (id === 'can') return `${c.water.toFixed(0)} L`;
  if (id === 'bag') return c.fert.id ? `${c.fert.kg.toFixed(1)}kg ${ITEMS[c.fert.id].name.split(' ')[0]}` : 'empty';
  if (id === 'seedbag') return c.seed.crop ? `${c.seed.kg.toFixed(1)} ${CROPS[c.seed.crop].name}` : 'empty';
  if (id === 'sprayer') return c.spray.chem ? `${c.spray.L.toFixed(0)} L` : 'empty';
  return '';
}
function renderToolbar() {
  if (mode !== 'play') return;
  $('#toolbar').classList.toggle('hidden', driving || camMode === 2);
  put('#toolbar', ownedTools().map(id => `<button class="tool ${tool === id ? 'on' : ''}" data-act="tool:${id}" title="${TOOLS[id].name}"><span>${TOOLS[id].icon}</span><small>${carryLabel(id) || TOOLS[id].name.split(' ')[0]}</small></button>`).join(''));
}
/** Start a timed job: the farmer animates with the tool for `secs` real seconds, then the effect is applied. */
function startWork(label, secs, anim, mins, energy, fn, sound) {
  const P = st(), sf = SK.workFactor(SK.skillFor(anim, label)); secs *= sf.t; mins = Math.round(mins * sf.t); energy *= sf.e;
  if (!kid() && P.player.energy < energy) { toast('!You are too tired. Eat a meal, have chai or sleep.', 2); return; }
  const adult = kid() && !!ADULT_JOB[anim];
  if (target && target.obj && target.obj.x != null) W.player.rotation.y = Math.atan2(target.obj.x - W.player.position.x, target.obj.z - W.player.position.z);
  if (adult) { setTool(W.player, null); callHelper(anim); } else if (anim && TOOLS[anim] && anim !== 'hands') setTool(W.player, anim); else setTool(W.player, null);
  work = { label, secs, t: 0, anim, mins, energy, fn, sound, tick: 0, adult, tree: target && (target.kind === 'mos' || target.kind === 'palm') ? target : null, stars: 0 };
  $('#actions').innerHTML = ''; $('#card').innerHTML = ''; document.body.classList.add('working');
  const game = settings.mini && MG.GAME_OF[anim], ic = { pick: '🍊', milk: '🥛', turn: '☸️', feed: '🌾' }[anim] || (TOOLS[anim] && TOOLS[anim].icon) || '✋';
  if (game) { work.game = true; $('#work').classList.add('hidden'); MG.start(game, adult ? ADULT_JOB[anim] : label, ic, kid(), { onStroke: workStroke, onPour: () => workPour(), onDone: stars => { if (work) { work.stars = stars; finishWork(); } }, onCancel: () => cancelWork() }); }
  else { $('#work').classList.remove('hidden'); $('#work').innerHTML = `<b>${label}</b><span class="bar wide"><i></i></span><small>move to stop</small>`; }
}
function cancelWork() { MG.stop(); work = null; document.body.classList.remove('working'); $('#work').classList.add('hidden'); setTool(W.player, tool === 'hands' ? null : tool); renderActions(); }
/** The spot the tool touches: in front of whoever is working. */
function workSpot() { const b = work && work.adult ? people.nanna : W.player, a = b.rotation.y, k = kid() && b === W.player ? 0.6 : 0.95; return { x: b.position.x + Math.sin(a) * k, z: b.position.z + Math.cos(a) * k, a, b }; }
const treeIdx = w => (w.tree.kind === 'mos' ? st().mos : st().palms).indexOf(w.tree.obj);
/** One stroke of work landed (q 0 miss, 1 good, 2 perfect): make the world answer. */
function workStroke(q, btn) {
  const w = work; if (!w) return; const s = workSpot(), T = w.tree && w.tree.obj;
  if (w.anim === 'pick') { if (!T) return; if (q) { FX.shakeTree('mos', treeIdx(w), 0.09); const p = W.player.position; FX.toss('fruit', new THREE.Vector3(T.x + (p.x - T.x) * 0.45, 1.9, T.z + (p.z - T.z) * 0.45), new THREE.Vector3(p.x, 0.5, p.z), 0.6, 0.6); FX.burst('leaf', T.x, 2, T.z, 3); if (btn) { const r = btn.getBoundingClientRect(); FX.fly('🍊', { x: r.left + r.width / 2, y: r.top + r.height / 2 }, '#mini .mg-ic'); } sfx.pop(); } else sfx.bad(); }
  else if (w.anim === 'pole') { sfx.chop(); FX.addShake(q ? 0.1 : 0.04); if (T) { FX.shakeTree('palm', treeIdx(w), 0.16); FX.burst('leaf', T.x, 2.4, T.z, 6); if (q) FX.drop('loose', new THREE.Vector3(T.x + (s.x - T.x) * 0.5, 2, T.z + (s.z - T.z) * 0.5)); } }
  else if (w.anim === 'hoe') { sfx.hoe(); FX.addShake(q ? 0.09 : 0.04); FX.burst('dirt', s.x, 0.1, s.z, q === 2 ? 24 : 13); }
  else if (w.anim === 'sickle') { sfx.cut(); FX.burst('straw', s.x, 0.4, s.z, q === 2 ? 22 : 13); }
  else if (w.anim === 'feed') { sfx.sow(); FX.burst('straw', s.x, 0.7, s.z, 14); }
  else if (w.anim === 'milk') sfx.squirt(); else if (w.anim === 'turn') sfx.switch();
  else { sfx.sow(); FX.burst('seed', s.b.position.x + Math.sin(s.a) * 0.3, kid() ? 0.7 : 1.05, s.b.position.z + Math.cos(s.a) * 0.3, 16, s.a); }
}
function workPour() {
  const w = work; if (!w) return; const s = workSpot(), h = w.adult || !kid() ? 1 : 0.62;
  if (w.anim === 'sprayer') FX.burst('mist', s.x, 1.2, s.z, 3, s.a); else FX.burst('water', s.b.position.x + Math.sin(s.a) * 0.55, 0.85 * h, s.b.position.z + Math.cos(s.a) * 0.55, 3, s.a);
  const n = performance.now(); if (n - w.tick > 480) { w.tick = n; sfx[w.anim === 'sprayer' ? 'spray' : 'pour'](); }
}
function updateWork(dt, t) {
  const w = work; w.t += dt; const b = w.adult ? people.nanna : W.player, look = w.tree ? w.tree.obj : null;
  if (look) for (const q of w.adult ? [b, W.player] : [b]) { const a = Math.atan2(look.x - q.position.x, look.z - q.position.z), d = a - q.rotation.y; q.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 10); }
  const phase = w.game ? MG.update(dt) : null, hit = animate(b, w.anim || 'hands', t, 1, phase == null ? {} : { p: phase });
  if (work !== w) return; // the game may just have finished
  if (w.adult) animate(W.player, 'clap', t, 1);
  if (w.game) return;
  if (hit) workStroke(1); else if ((w.anim === 'can' || w.anim === 'sprayer') && Math.random() < 0.5) workPour();
  const i = $('#work .bar i'); if (i) i.style.width = Math.min(100, (w.t / w.secs) * 100) + '%';
  if (w.t >= w.secs) finishWork();
}
const KID_DONE = { pick: 'Yummy! The basket is full of mosambi!', pole: 'Thump! Down comes the palm fruit!', can: 'Glug glug! The tree feels better.', hoe: 'Nice and tidy! Strong arms!', milk: 'Fresh milk! Good girl, buffalo!', feed: 'Munch munch! The cattle are happy.', bag: 'Yum! Plant food.', seedbag: 'Sleep well, little seeds!', sickle: 'Swish! Harvest time!', turn: 'Round and round! Here comes the water.' };
function finishWork() {
  const w = work, P = st(); work = null; document.body.classList.remove('working'); $('#work').classList.add('hidden');
  const eff = w.stars === 3 ? 0.75 : w.stars === 2 ? 0.9 : 1; // neat work is quicker and less tiring
  P.player.energy = Math.max(0, P.player.energy - w.energy * eff); G.advanceMinutes(Math.round(w.mins * eff));
  if (w.stars === 3) { ST.ev('stars3'); FX.burst('confetti', W.player.position.x, kid() ? 1.2 : 1.8, W.player.position.z, 22); sfx.win(); }
  const before = w.tree && w.tree.kind === 'palm' ? w.tree.obj.ripe.length : 0;
  const msg = w.fn(); if (msg) toast(kid() && !String(msg).startsWith('!') ? KID_DONE[w.anim] || 'Well done!' : msg, kid() ? 1 : 0);
  if (before && !w.tree.obj.ripe.length) for (let i = 0; i < Math.min(3, before); i++) setTimeout(() => { const o = w.tree.obj; FX.drop('bunch', new THREE.Vector3(o.x + (W.player.position.x - o.x) * 0.4 + i * 0.4, 2, o.z + (W.player.position.z - o.z) * 0.4), () => { sfx.thud(); FX.addShake(0.16); }); }, i * 170);
  const j = G.checkJobs(); if (j) { ST.ev('job_done'); toast(`Job done! ${j.who} paid ₹${rs(j.reward)}.`, 1); }
  if (!W.player.userData.emote && (kid() || w.stars === 3)) emote(W.player, 'cheer', 1.3);
  setTool(W.player, tool === 'hands' ? null : tool);
  updateMosambi(false); updatePalms(false); updatePlots(); refreshStoreVisuals(); updateValves(); renderUI();
}

/* ================================================================== actions */
const A = (id, label, cls = '') => ({ id, label, cls });
function actionsFor(t) {
  if (!t) return [];
  const P = st(), c = P.carry, has = id => !!P.tools[id];
  const tag = (id, need, label, primary) => A(id, `${TOOLS[need] ? TOOLS[need].icon + ' ' : ''}${label}`, (tool === need || primary ? 'primary' : '') + (has(need) || need === 'hands' ? '' : ' dim'));
  if (t.kind === 'mos' || t.kind === 'palm') {
    if (camMode === 2) return [A('inspect', 'Details')];
    const o = t.obj, a = [];
    if (t.kind === 'mos' && G.mosCanHarvest(o)) a.push(A('mharvest', `✋ Pick fruit (${o.fruits})`, 'primary'));
    if (t.kind === 'palm' && o.ripe.length) a.push(tag('pharvest', 'pole', `Cut ${o.ripe.length} ripe bunch${o.ripe.length > 1 ? 'es' : ''}`, true));
    a.push(tag('pour', 'can', `Pour water (${c.water.toFixed(0)} L)`), tag('weed', 'hoe', 'Weed the basin'));
    a.push(tag('fert', 'bag', c.fert.id ? `Apply ${ITEMS[c.fert.id].name.split(' ')[0]}` : 'Fertilize (bag empty)'));
    if (has('sprayer')) a.push(tag('tspray', 'sprayer', c.spray.chem ? `Spray ${ITEMS[c.spray.chem].name.split(' ')[0]}` : 'Spray (tank empty)'));
    a.push(A('inspect', 'Details'));
    return sortTool(a);
  }
  if (t.kind === 'tile') {
    const p = t.obj, k = t.k, a = [], crop = p.stage === 'Growing' || p.stage === 'Ready', mine = p.owner !== 'nbr';
    if (!crop && p.soil[k] < 1) a.push(tag('dig', 'hoe', 'Dig this patch'));
    if (p.soil[k] >= 1 && !p.sown[k] && p.stage !== 'Ready') a.push(tag('sowtile', 'seedbag', c.seed.crop ? `Sow ${CROPS[c.seed.crop].name}` : 'Sow (seed bag empty)'));
    if (p.stage === 'Ready' && p.sown[k] && !p.cut[k]) a.push(tag('reap', 'sickle', 'Harvest this patch', true));
    if (p.stage === 'Growing') { a.push(tag('hoeweed', 'hoe', 'Hoe out weeds')); if (c.fert.id === 'urea') a.push(tag('topdress', 'bag', 'Top-dress urea')); if (has('sprayer')) a.push(tag('pspray', 'sprayer', 'Spray patch')); }
    a.push(tag('fillcanal', 'can', 'Fill can from the channel'));
    if (mine) {
      if (!crop && G.tilledFrac(p) < 0.8) a.push(A('hiretill', `Hire tilling ₹${rs(G.ECON.tillService * p.acres)}`));
      if (p.stage === 'Ready') a.push(A('hireharvest', `Hire 6 for harvest ₹${rs(6 * G.ECON.wage)}`));
    }
    a.push(A('plotinfo', mine ? 'Field details' : 'Whose field?'));
    return sortTool(a);
  }
  if (t.kind === 'dog') return [A('petdog', '🐶 Pet Raju', 'primary')];
  if (t.kind === 'family') return [A('talk', kid() ? '💬 Talk to Amma' : '💬 Talk to Sujatha', 'primary'), A('askmeal', kid() ? '🍛 I am hungry!' : '🍛 Ask for a meal'), ...(P.milked !== G.day() && !(P.sujTask && P.sujTask.day === G.day()) ? [A('sujmilk', '🥛 Ask her to milk the buffalo')] : [])];
  if (t.kind === 'ramulu') return [A('talkramulu', '💬 Talk to Ramulu', ST.ramuluUnlocked() ? '' : 'primary'), ...(ST.ramuluUnlocked() ? [A('dlg:ramulu', P.contracts.some(c => c.ramulu) ? '📋 Today\'s job (assigned)' : '📋 Give Ramulu a job', 'primary')] : [])];
  if (t.kind === 'tractor') {
    if (driving) { const a = [A('exit', 'Get out')]; if (P.tractor.hitch && P.tractor.hitch !== 'trailer' && settings.tctl !== 'wheel') a.unshift(A('lower', P.tractor.lowered ? `Raise ${MACHINES[P.tractor.hitch].name.split(' ')[0]}` : `Lower ${MACHINES[P.tractor.hitch].name.split(' ')[0]} – start work`, 'primary')); return a; }
    return [A('drive', kid() ? '🚜 Nanna, let\'s go!' : '🚜 Drive tractor', 'primary'), A('tinfo', 'Tractor info')];
  }
  const id = t.id, near = (x, z, r = 14) => Math.hypot(W.tractor.position.x - x, W.tractor.position.z - z) < r;
  const withDrive = a => (driving ? [...a, A('exit', 'Get out'), ...(P.tractor.hitch && P.tractor.hitch !== 'trailer' && settings.tctl !== 'wheel' ? [A('lower', P.tractor.lowered ? 'Raise implement' : 'Lower implement')] : [])] : a);
  if (id === 'bed') return [A('sleep', 'Sleep till 6 AM (save)', 'primary'), A('nap', 'Nap 2 hours')];
  if (id === 'stove') return [A('cook', 'Cook a meal (1 groceries)', 'primary')];
  if (id === 'wardrobe') return [A('dlg:wardrobe', 'Change clothes', 'primary')];
  if (id === 'computer') return [A('panel:overview', 'Open farm office', 'primary')];
  if (id === 'tv') return [A('tv', '📺 Watch Rythu news (30 min)', 'primary')];
  if (id === 'pooja') return [A('pooja', P.poojaDay === G.day() ? '🪔 Deepam is lit' : '🪔 Light the deepam', 'primary')];
  if (id === 'swing') return [A('swing', '😌 Sit on the uyyala (30 min)', 'primary')];
  if (id === 'fridge') return [A('fridge', '🥛 Drink buttermilk', 'primary')];
  if (id === 'tap_house' || id.startsWith('cistern_')) return [A('fillcan', `🪣 Fill water can (${c.water.toFixed(0)}/15 L)`, 'primary')];
  if (id === 'cattle') return [A('milk', P.milked === G.day() ? 'Already milked today' : '🥛 Milk the buffalo', 'primary'), A('feed', '🌾 Feed fodder'), A('petcow', '🤚 Pet the buffalo')];
  if (id === 'store') {
    const a = [];
    const T = P.tractor;
    if (near(-15.6, 0) && T.hitch === 'trailer') a.push(A('loadtrailer', `Load produce into trailer (${G.cargoKg().toFixed(0)}/${G.TRAILER_CAP} kg)`, 'primary'), A('unloadtrailer', 'Unload trailer to store'));
    if (near(-15.6, 0) && T.hitch === 'seeddrill') a.push(A('dlg:filldrill', `Fill seed drill (${T.hopper.kg.toFixed(0)} ${T.hopper.crop ? CROPS[T.hopper.crop].name : ''})`, 'primary'));
    if (near(-15.6, 0) && T.hitch === 'sprayer') a.push(A('dlg:fillboom', `Fill boom sprayer (${T.boom.L.toFixed(0)} L)`, 'primary'));
    if (!driving) { a.push(A('dlg:fillbag', '👜 Fill fertilizer bag', a.length ? '' : 'primary'), A('dlg:fillseed', '🌱 Fill seed bag')); if (P.tools.sprayer) a.push(A('dlg:fillspray', '💨 Fill knapsack sprayer')); a.push(A('panel:store', 'Check stores')); }
    return withDrive(a);
  }
  if (id === 'diesel') return withDrive([A('refuel', 'Fill tractor from the drums', 'primary')]);
  if (id === 'rack') {
    if (!near(26.5, -0.6, 13)) return [A('noop', 'Bring the tractor here to hitch')];
    const a = [], T = P.tractor; if (T.hitch) a.push(A('unhitch', `Unhitch ${MACHINES[T.hitch].name}`));
    for (const m of Object.keys(MACHINES)) if (m !== T.hitch && G.machineReady(m)) a.push(A(`hitch:${m}`, `Hitch ${MACHINES[m].name}`, 'primary'));
    if (!a.length) a.push(A('noop', 'No implements – buy or rent at the showroom'));
    return withDrive(a);
  }
  if (id.startsWith('pump_')) { const k = id.slice(5), pm = P.pumps[k], a = []; if (pm.broken) a.push(A(`repair:${k}`, `Call mechanic ₹${rs(G.ECON.pumpRepair)}`, 'primary')); else a.push(A(`pump:${k}`, pm.on ? '⏹ Press STOP' : '▶ Press START', 'primary')); a.push(A(`pumppanel:${k}`, 'Timer settings…')); return a; }
  if (id.startsWith('valve_')) return [A(`valve:${id}`, valveState(id) ? 'Close the valve' : 'Open the valve', 'primary')];
  if (id.startsWith('gate_')) { const p = P.plots[+id.slice(5)]; return [A(`gate:${id.slice(5)}`, p.gate ? 'Close canal gate' : 'Open canal gate', 'primary'), A('fillcanal', '🪣 Fill water can from canal')]; }
  if (id === 'fruit') return withDrive([A('sellat:fruit', 'Sell mosambi…', 'primary')]);
  if (id === 'opc') return withDrive([A('sellat:opc', 'Sell oil palm FFB…', 'primary')]);
  if (id === 'yard') return withDrive([A('sellat:yard', 'Sell grain & crops…', 'primary')]);
  if (id === 'fert') return [A('shop:fert', 'Buy fertilizer, seed, pesticide, tools…', 'primary')];
  if (id === 'kirana') return withDrive([A('shop:kirana', 'Buy groceries…', 'primary'), A('sellat:dairy', 'Sell milk (dairy point)')]);
  if (id === 'fuel') return withDrive([A('fuelup', 'Fill tractor tank', 'primary'), A('shop:fuel', 'Buy diesel for the farm drums…')]);
  if (id === 'dealer') return withDrive([A('dealer', 'Machinery – buy or rent…', 'primary'), A('dlg:paint', 'Paint the tractor…')]);
  if (id === 'bank') return [A('panel:finance', 'Bank: loans & accounts', 'primary')];
  if (id === 'labour') return [A('panel:labour', 'Hire workers…', 'primary')];
  if (id === 'vedika') return [A('dlg:jobs', 'Job board (neighbour fields)', 'primary'), A('advice', 'Ask the agriculture officer')];
  if (id === 'chai') return [A('chai', kid() ? '🥛 Milk and biscuit ₹15' : '☕ Have a chai ₹15', 'primary')];
  return [];
}
function sortTool(a) { return a.sort((x, y) => (y.cls.includes('primary') ? 1 : 0) - (x.cls.includes('primary') ? 1 : 0)); }
function valveState(id) { const P = st(); return id === 'valve_mos' ? P.pumps.mos.valves[0] : P.pumps.palm.valves[+id.slice(-1)]; }
const needTool = id => { if (!st().tools[id]) { toast(`!You don't have a ${TOOLS[id].name}. Buy one at the fertilizer shop.`, 2); return false; } return true; };

function runAction(act) {
  const [cmd, arg] = act.split(/:(.*)/s); const P = st(); const t = target;
  switch (cmd) {
    case 'setup': openSetup(SHIRTS, TRACTOR_COLS); return;
    case 'su': setupAct(arg); sfx.pop(); return;
    case 'new': startGame(true, (setup.farm || 'Grameen Farm').trim(), 0, { ...setup, kidName: (setup.kidName || 'Chinnu').trim() }); return;
    case 'menu': showMenu(); return;
    case 'tour': tour(+arg); return;
    case 'hop': doHop(); return;
    case 'mini': settings.mini = !settings.mini; saveSettings(); renderPanel(); return;
    case 'guide': settings.guide = !settings.guide; saveSettings(); renderPanel(); return;
    case 'qty': { const [id, d] = arg.split('|'); qty[id] = clamp((qty[id] || 1) + +d, 1, 50); const el = document.querySelector(`[data-q="${id}"]`); if (el) refreshQty(el, id); return; }
    case 'loango': { const v = +$('#loanamt').value; if (v > 0) { G.takeLoan(v); toast(`₹${rs(v)} added to your KCC loan.`, 1); } renderPanel(); return; }
    case 'repaygo': { const v = Math.min(+$('#loanamt').value, st().loan, st().cash); if (v > 0) { G.repayLoan(v); sfx.coin(); toast(`Repaid ₹${rs(v)}.`, 1); } else toast('Nothing to repay, or no cash in hand.', 0); renderPanel(); return; }
    case 'petdog': people.dog.userData.happy = 2.6; emote(W.player, 'pet', 2.2); { const d = people.dog.position; W.player.rotation.y = Math.atan2(d.x - W.player.position.x, d.z - W.player.position.z); FX.hearts(FX.toScreen(d.x, 1, d.z)); } sfx.bark(); ST.ev('pet_dog'); return;
    case 'petcow': emote(W.player, 'pet', 2.2); W.player.rotation.y = Math.PI; FX.hearts(FX.toScreen(W.player.position.x, 1.6, W.player.position.z - 1.5)); sfx.moo(); ST.ev('pet_cow'); return;
    case 'load': startGame(false, '', +arg); return;
    case 'quality': settings.quality = +arg; saveSettings(); if (W.renderer) toast('Graphics quality applies after restarting the app.', 0); if (mode === 'menu') showMenu(); else renderPanel(); return;
    case 'noop': return;
    case 'tool': selectTool(arg); return;
    case 'farm': openPanel('overview'); return;
    case 'map': toggleMap(); return;
    case 'cam': cycleCam(); return;
    case 'speed': settings.speed = +arg; saveSettings(); renderHud(); return;
    case 'panel': openPanel(arg); return;
    case 'tab': panel = arg; renderPanel(); return;
    case 'close': closePanel(); return;
    case 'closedlg': closeDialog(); return;
    case 'travel': travel(+arg); return;
    case 'drive': case 'exit': toggleDrive(); return;
    case 'lower': toggleLower(); return;
    case 'tinfo': openDialog('Tractor – 45 HP', tractorHtml()); return;
    case 'inspect': openDialog(t.kind === 'mos' ? `Mosambi ${t.obj.id}` : `Oil palm ${t.obj.id}`, treeHtml(t)); return;
    // ---------------- hand work on trees
    case 'mharvest': startWork(`Picking mosambi from ${t.obj.id}`, 4, 'pick', 45, 10, () => { const r = G.mosHarvest(t.obj); if (r) ST.ev('pick_mos'); return r ? `Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} · B ${r.b.toFixed(0)} · C ${r.c.toFixed(0)} kg) → crates at the store.` : 'Nothing to pick.'; }, 'pick'); return;
    case 'pharvest': if (!needTool('pole')) return; startWork(`Cutting bunches on ${t.obj.id}`, 4.5, 'pole', 15, 7, () => { const r = G.palmHarvest(t.obj); if (r) ST.ev('cut_ffb', r.bunches); sfx.thud(); return r ? `Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB → produce store. Sell within a day!` : 'No ripe bunches.'; }, 'chop'); return;
    case 'pour': if (!needTool('can')) return; if (P.carry.water < 15) return toast('!The can is empty. Fill it at a tap, cistern or the canal.', 2); startWork('Watering the basin', 2.2, 'can', 8, 2, () => { P.carry.water -= 15; ST.ev('water_tree'); if (t.kind === 'mos') G.mosAddWater(t.obj, 15); else G.palmAddWater(t.obj, 15); return `Poured 15 L. Soil water now ${pct(t.obj.moisture)}.`; }, 'pour'); return;
    case 'weed': if (!needTool('hoe')) return; startWork('Weeding the basin', 3.2, 'hoe', 20, 5, () => { const w = t.obj.weeds; t.obj.weeds = 0; ST.ev('weed'); return `Basin weeded (weeds ${w.toFixed(0)}% → 0%).`; }, 'hoe'); return;
    case 'fert': if (!needTool('bag')) return; if (!P.carry.fert.id || P.carry.fert.kg <= 0) return toast('!The fertilizer bag is empty – fill it at the store.', 2); startWork('Applying fertilizer in a ring', 2.2, 'bag', 5, 2, () => { const m = G.treeFertCarry(t.obj, t.kind === 'palm'); if (!String(m).startsWith('!')) ST.ev('fert_tree'); return m; }, 'sow'); return;
    case 'tspray': if (!needTool('sprayer')) return; if (!P.carry.spray.chem) return toast('!The knapsack sprayer is empty – fill it at the store.', 2); startWork('Spraying the tree', 2.8, 'sprayer', 8, 3, () => G.treeSprayCarry(t.obj, t.kind === 'palm'), 'spray'); return;
    // ---------------- hand work on field patches
    case 'dig': if (!needTool('hoe')) return; startWork('Digging the patch with the hoe', 3.5, 'hoe', 45, 6, () => { G.tillTile(t.obj, t.k, 1); ST.ev('dig'); return `Patch dug (${pct(G.tilledFrac(t.obj))} of ${t.obj.id} ploughed). A tractor does this 30× faster.`; }, 'hoe'); return;
    case 'hoeweed': if (!needTool('hoe')) return; startWork('Hoeing out weeds', 3, 'hoe', 30, 5, () => { G.weedTile(t.obj); return `Weeds in ${t.obj.id}: ${t.obj.weeds.toFixed(0)}%.`; }, 'hoe'); return;
    case 'sowtile': {
      if (!needTool('seedbag')) return; const sd = P.carry.seed; if (!sd.crop) return toast('!The seed bag is empty – fill it at the input store.', 2);
      const e = G.canSowHere(t.obj, t.k, sd.crop); if (e) return toast('!' + e, 2);
      const need = G.seedPerTile(CROPS[sd.crop]); if (sd.kg + 1e-6 < need) return toast(`!Not enough seed in the bag (need ${need.toFixed(2)}).`, 2);
      startWork(`Sowing ${CROPS[sd.crop].name} by hand`, 2.6, 'seedbag', 20, 3, () => { sd.kg -= need; G.sowTile(t.obj, t.k, sd.crop); ST.ev('sow'); if (sd.kg < 1e-3) sd.crop = null; return `Sown. ${pct(G.sownFrac(t.obj))} of ${t.obj.id} sown.`; }, 'sow'); return;
    }
    case 'reap': if (!needTool('sickle')) return; startWork('Cutting the crop with the sickle', 3.8, 'sickle', 50, 7, () => { const crop = CROPS[t.obj.crop]?.name || ''; const kg = G.harvestTile(t.obj, t.k); if (kg >= 0) ST.ev('reap'); return kg > 0 ? `Harvested ${kg.toFixed(0)} kg ${crop} → store.` : kg === 0 ? 'Cut and stacked for the neighbour.' : 'Nothing to cut.'; }, 'cut'); return;
    case 'topdress': startWork('Broadcasting urea', 2, 'bag', 10, 2, () => { const q = 45 / 64; if (P.carry.fert.kg < q) return '!Bag is empty.'; P.carry.fert.kg -= q; G.fertTile(t.obj, q); return `Top-dressed ${q.toFixed(1)} kg urea. Field N ${t.obj.n.toFixed(0)}.`; }, 'sow'); return;
    case 'pspray': startWork('Spraying the crop', 2.5, 'sprayer', 15, 3, () => { const c = P.carry.spray; if (!c.chem || c.L < 4) return '!Sprayer tank empty.'; c.L -= 4; G.sprayTile(t.obj); if (c.L < 1) c.chem = null; return `Sprayed. Pest pressure ${t.obj.pest.toFixed(0)}%.`; }, 'spray'); return;
    case 'plotinfo': openDialog(t.obj.name, plotHtml(t.obj)); return;
    case 'hiretill': { const p = t.obj; if (!G.spend(G.ECON.tillService * p.acres, 'Leased land', `Tilling service ${p.id}`)) return toast('!Not enough cash.', 2); G.advanceMinutes(120); for (let k = 0; k < 64; k++) G.tillTile(p, k, 1); p._told = true; updatePlots(); toast(`A hired tractor ploughed ${p.name}. Ready to sow.`, 1); renderActions(); return; }
    case 'hireharvest': { const p = t.obj, cost = 6 * G.ECON.wage; if (!G.spend(cost, 'Leased land', `Harvest labour ${p.id}`)) return toast('!Not enough cash for harvest wages.', 2); G.advanceMinutes(240); let kg = 0; for (let k = 0; k < 64; k++) { const r = G.harvestTile(p, k); if (r > 0) kg += r; } updatePlots(); toast(`The crew harvested ${kg.toFixed(0)} kg → store.`, 1); renderUI(); return; }
    // ---------------- home & yard
    case 'sleep': { const h = G.hourF(); const mins = Math.round((h >= 6 ? 30 - h : 6 - h) * 60); G.advanceMinutes(mins); P.player.energy = Math.min(100, 40 + (mins / 60) * 9); updateMosambi(false); updatePalms(false); updatePlots(); autosave(); toast(`Slept ${Math.round(mins / 60)} hours. Game saved. ${G.fmtDate(G.day())}.`, 1); renderUI(); return; }
    case 'nap': G.advanceMinutes(120); P.player.energy = Math.min(100, P.player.energy + 20); renderUI(); toast('Napped for 2 hours.', 0); return;
    case 'cook': if (G.inv('groceries') < 1) return toast('!No groceries. Buy some at the kirana store in the village.', 2); startWork('Cooking rice, dal and curry', 3, 'hands', 40, 0, () => { G.invTake('groceries', 1); P.player.food = Math.min(100, P.player.food + 55); ST.ev('eat'); P.player.energy = Math.min(100, P.player.energy + 10); return 'Ate a hot meal. Food +55.'; }); return;
    case 'askmeal': if (!G.invTake('groceries', 1)) return toast('Sujatha: "There is nothing in the kitchen – please bring groceries from the kirana."', 2); G.advanceMinutes(30); P.player.food = Math.min(100, P.player.food + 60); ST.ev('eat'); P.player.energy = Math.min(100, P.player.energy + 12); toast('Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.', 1); renderHud(); return;
    case 'talk': storyScene([{ who: 'sujatha', text: familyLine() }], 'Sujatha', ''); return;
    case 'talkramulu': ST.ev('talk_ramulu'); storyScene([{ who: 'ramulu', text: ramuluLine() }], 'Ramulu', ''); return;
    case 'ramulujob': { if (P.contracts.some(c => c.ramulu)) return; G.hire(arg, 1, 1); P.contracts[P.contracts.length - 1].ramulu = true; ST.ev('assign_ramulu'); closeDialog(); toast(`Ramulu: "${G.hourF() < 17 ? 'I am going now, babu.' : 'I will start at 8 tomorrow, babu.'}" (${G.JOBS[arg].name})`, 1); return; }
    case 'sujmilk': P.sujTask = { type: 'milk', day: G.day() }; toast('Sujatha: "I\'ll do it – you look after the fields."', 0); renderActions(); return;
    case 'questtoggle': settings.questMin = !settings.questMin; saveSettings(); renderHud(); return;
    case 'replay': { const ch = ST.chapter(); if (ch) { closePanel(); storyScene(ST.introOf(ch), `Chapter ${ST.storyState().ch + 1} · ${ch.title}`, ch.te); } return; }
    case 'fillcan': case 'fillcanal':
      if (!needTool('can')) return;
      if (cmd === 'fillcanal' && t.kind === 'tile' && !(t.obj.gate && G.canalFlowing())) return toast('!No water in the field channel – open the canal gate on a flowing day, or use a tap or cistern.', 2);
      startWork('Filling the water can', 1.5, 'can', 3, 0, () => { P.carry.water = 15; return 'Can full: 15 L.'; }, 'pour'); return;
    case 'milk': if (P.milked === G.day()) return toast('The buffalo was already milked today.', 0); startWork('Milking the buffalo', 3.5, 'milk', 25, 3, () => { P.milked = G.day(); ST.ev('milk'); const L = 5 + (P.fedDay >= G.day() - 1 ? 3 : 0) + G.mods.bonus('milkL'); G.invAdd('milk', L); sfx.moo(); return `Milked ${L} L. Sell it at the dairy point (kirana) – it sours in a day.`; }); return;
    case 'feed': startWork('Feeding fodder', 2, 'feed', 10, 2, () => { P.fedDay = G.day(); ST.ev('feed'); return 'The cattle are fed. Well-fed buffalo give more milk.'; }); return;
    case 'refuel': { const need = 60 - P.tractor.fuel, q = Math.min(need, G.inv('diesel')); if (Math.hypot(W.tractor.position.x - 17.6, W.tractor.position.z) > 12) return toast('!Park the tractor next to the drums first.', 2); if (q <= 0) return toast(need <= 0 ? 'Tank is full.' : '!No diesel in the drums.', 2); G.invTake('diesel', q); P.tractor.fuel += q; toast(`Filled ${q.toFixed(1)} L. Tank ${P.tractor.fuel.toFixed(0)} L.`, 1); renderHud(); return; }
    case 'fuelup': { const need = 60 - P.tractor.fuel; if (Math.hypot(W.tractor.position.x - W.anchors.fuel.x, W.tractor.position.z - W.anchors.fuel.z) > 14) return toast('!Bring the tractor to the pump.', 2); if (need <= 0) return toast('Tank is full.', 0); if (!G.spend(need * ITEMS.diesel.buy, 'General', `Diesel ${need.toFixed(0)} L (tractor)`)) return toast('!Not enough cash.', 2); P.tractor.fuel = 60; toast(`Filled ${need.toFixed(1)} L diesel.`, 1); renderHud(); return; }
    case 'hitch': P.tractor.hitch = arg; P.tractor.lowered = false; placeTractor(); sfx.thud(); toast(`Hitched the ${MACHINES[arg].name}. ${arg === 'trailer' ? 'Load produce at the store.' : 'Lower it with the green button when you are on the field.'}`, 1); renderUI(); return;
    case 'unhitch': P.tractor.hitch = null; P.tractor.lowered = false; placeTractor(); sfx.thud(); renderUI(); return;
    case 'loadtrailer': { const m = G.loadCargo(); if (m > 0) ST.ev('load_trailer'); toast(m > 0 ? `Loaded ${m.toFixed(0)} kg into the trailer. Drive to the village to sell.` : 'Nothing to load (or the trailer is full).', m > 0 ? 1 : 0); G.advanceMinutes(Math.ceil(m / 100) * 2); refreshStoreVisuals(); renderUI(); return; }
    case 'unloadtrailer': { const m = G.unloadCargo(); toast(`Unloaded ${m.toFixed(0)} kg into the store.`, 0); refreshStoreVisuals(); renderUI(); return; }
    // ---------------- irrigation
    case 'pump': { const pm = P.pumps[arg]; pm.on = !pm.on; if (kid()) toast('Nanna pressed the switch for you. Never touch a motor switch yourself!', 1); if (pm.on) ST.ev('pump_on'); sfx.switch(); if (pm.on && !P.power) toast('Power cut – the motor will start when power returns.', 2); else toast(pm.on ? 'Motor started.' : (pm.auto ? `Motor stopped (the timer still runs ${pm.t0}:00–${pm.t1}:00).` : 'Motor stopped.'), 0); renderActions(); return; }
    case 'repair': if (!G.spend(G.ECON.pumpRepair, arg === 'mos' ? 'Mosambi' : 'Oil palm', 'Pump motor rewinding')) return toast('!Not enough cash.', 2); G.advanceMinutes(180); P.pumps[arg].broken = false; toast('The mechanic rewound the motor. Pump works again.', 1); renderActions(); return;
    case 'pumppanel': openDialog(arg === 'mos' ? 'Mosambi pump – starter panel' : 'Oil palm pump – starter panel', pumpHtml(arg)); return;
    case 'pset': { const [k, f, v] = arg.split('|'); const pm = P.pumps[k]; if (f === 'auto') pm.auto = !pm.auto; else pm[f] = (pm[f] + +v + 24) % 24; setDialogBody(pumpHtml(k)); return; }
    case 'valve': startWork('Turning the valve wheel', 1.6, 'turn', 3, 1, () => { if (arg === 'valve_mos') P.pumps.mos.valves[0] = !P.pumps.mos.valves[0]; else { const i = +arg.slice(-1); P.pumps.palm.valves[i] = !P.pumps.palm.valves[i]; } ST.ev('valve'); return valveState(arg) ? 'Valve opened – water flows to this block when the pump runs.' : 'Valve closed.'; }); return;
    case 'gate': startWork('Lifting the canal gate', 2, 'turn', 5, 2, () => { const p = P.plots[+arg]; p.gate = !p.gate; updatePlots(); return p.gate ? (G.canalSeason() ? `${p.id} gate open. Water flows on your warabandi days.` : 'Gate open, but the canal is closed this month.') : `${p.id} gate closed.`; }); return;
    // ---------------- shops, market
    case 'sellat': openDialog({ fruit: 'Fruit Centre', opc: 'Oil Palm Collection Centre', yard: 'Market Yard', dairy: 'Dairy collection point' }[arg], sellHtml(arg)); return;
    case 'sellc': { const [id, place] = arg.split('|'); const kg = st().cargo[id] || 0, r = G.sellCargo(id); if (r) { sellEv(id); receipt(id, kg, r, 0); } setDialogBody(sellHtml(place)); refreshStoreVisuals(); return; }
    case 'sells': { const [id, place] = arg.split('|'); const q = G.inv(id); const res = G.sell(id, q, true); if (res) { sellEv(id); const tr = q * G.ECON.transportPerKg; G.ledger(-tr, ITEMS[id].ent || 'General', 'Auto-rickshaw transport'); receipt(id, q, res, tr); } setDialogBody(sellHtml(place)); refreshStoreVisuals(); return; }
    case 'sellgate': { const q = G.inv(arg); const r = G.sell(arg, q, false); if (r) sellEv(arg); if (r) toast(`Trader paid ₹${rs(r.net)} at the farm gate.`, 1); renderPanel(); refreshStoreVisuals(); return; }
    case 'shop': openDialog({ kirana: 'Kirana Store', fuel: 'Petrol Bunk', fert: 'Fertilizer, Seeds & Tools' }[arg], shopHtml(arg)); return;
    case 'buy': { const [id, n, shopId] = arg.split('|'); const bm = G.buy(id, +n); toast(bm, 0); if (shopId === 'fert' && bm.startsWith('Bought')) ST.ev('buy_input'); setDialogBody(shopHtml(shopId)); return; }
    case 'buytool': { const tt = TOOLS[arg]; if (P.tools[arg]) return; if (!G.spend(tt.price, 'General', `Bought ${tt.name}`)) return toast('!Not enough cash.', 2); P.tools[arg] = 1; toast(`Bought a ${tt.name}. It is on your tool bar.`, 1); setDialogBody(shopHtml('fert')); renderToolbar(); return; }
    case 'dealer': openDialog('Tractor Showroom & Custom Hiring Centre', dealerHtml()); return;
    case 'buymach': { const m = MACHINES[arg]; if (P.machines[arg]) return; if (!G.spend(m.price, 'General', `Bought ${m.name}`)) return toast(`!Need ₹${rs(m.price)}. Take a loan at the bank.`, 2); P.machines[arg] = true; ST.ev('rent_mach'); placeTractor(); toast(`${m.name} delivered to your implement rack at the garage.`, 1); setDialogBody(dealerHtml()); return; }
    case 'rentmach': { const m = MACHINES[arg]; if (G.machineReady(arg)) return; if (!G.spend(m.rent, 'General', `Rented ${m.name} for the day`)) return toast('!Not enough cash.', 2); P.rentals[arg] = G.day(); ST.ev('rent_mach'); placeTractor(); toast(`${m.name} rented until midnight – it is waiting at your implement rack.`, 1); setDialogBody(dealerHtml()); return; }
    case 'loan': G.takeLoan(+arg); renderPanel(); return;
    case 'repay': G.repayLoan(+arg); renderPanel(); return;
    case 'hire': { const job = $('#hjob').value, n = qty.hn || 4, d = qty.hd || 1; G.hire(job, n, d); toast(`${n} workers hired for ${d} day${d > 1 ? 's' : ''}.`, 1); renderPanel(); return; }
    case 'takejob': { const j = P.jobs.find(x => x.id === arg); if (j) { j.taken = true; ST.ev('take_job'); toast(`Accepted: ${j.title}. Due ${G.fmtDate(j.due)}.`, 1); } if (dialog) setDialogBody(jobsHtml()); if (panel) renderPanel(); return; }
    case 'advice': ST.ev('advice'); openDialog('Agriculture Extension Officer (AEO)', adviceHtml()); return;
    case 'chai': if (!G.spend(15, 'Household', kid() ? 'Milk and biscuit' : 'Chai')) return; G.advanceMinutes(15); P.player.energy = Math.min(100, P.player.energy + 8); ST.ev('chai'); toast(kid() ? 'Warm milk and an Osmania biscuit. Yum!' : chaiGossip(), 0); renderHud(); return;
    // ---------------- dialogs & customisation
    case 'dlg': openFillDialog(arg); return;
    case 'fill': doFill(arg); return;
    case 'wear': { const [k, v] = arg.split('|'); P.custom[k] = +v; applyCustom(); if (dialog) setDialogBody(wardrobeHtml()); if (panel) renderPanel(); return; }
    case 'paint': { const i = +arg; if (P.custom.tractor === i) return; if (!G.spend(6000, 'General', 'Tractor repainting')) return toast('!Painting costs ₹6,000.', 2); P.custom.tractor = i; applyCustom(); toast('The workshop repainted your tractor.', 1); setDialogBody(paintHtml()); return; }
    case 'housepaint': { if (P.custom.walls === +arg) return; if (!G.spend(9000, 'Household', 'House painting')) return toast('!Painting the house costs ₹9,000.', 2); P.custom.walls = +arg; applyCustom(); toast('The painters finished – the house looks new!', 1); renderPanel(); return; }
    case 'signname': { const v = ($('#signin').value || P.name).trim().slice(0, 24); P.custom.sign = v; applyCustom(); toast('New farm name board painted.', 1); renderPanel(); return; }
    case 'solar': if (P.upgrades.solar) return; if (!G.spend(185000, 'General', 'Solar pump panels (after PM-KUSUM subsidy)')) return toast('!Need ₹1,85,000 (after subsidy).', 2); P.upgrades.solar = true; toast('Solar panels installed: your pumps run 9 AM–4 PM even in power cuts.', 1); renderPanel(); return;
    case 'audio':
      if (arg === 'music') settings.music = !settings.music; else if (arg === 'sfx') settings.sfx = !settings.sfx;
      else { if (settings.music && settings.sfx) settings.music = false; else if (settings.sfx) settings.sfx = false; else { settings.music = settings.sfx = true; } toast(settings.music ? 'Music and sounds on.' : settings.sfx ? 'Music off – sounds on.' : 'All sound off.', 0); }
      syncAudio(); if (mode === 'menu') showMenu(); else { renderPanel(); renderHud(); } return;
    case 'tctl': settings.tctl = settings.tctl === 'wheel' ? 'joy' : 'wheel'; saveSettings(); renderDrivePad(); renderPanel(); toast(settings.tctl === 'wheel' ? 'Tractor: steering wheel and pedals.' : 'Tractor: joystick.', 0); return;
    case 'cruise': drv.cruise = !drv.cruise; drv.cruiseV = Math.abs(tSpeed) > 0.5 ? tSpeed : (st().tractor.lowered && st().tractor.hitch ? MACHINES[st().tractor.hitch].speed : 4); renderDrivePad(); return;
    case 'tv': W.tvOn = true; G.advanceMinutes(30); P.player.energy = Math.min(100, P.player.energy + 3); openDialog('T-News Telangana · Rythu programme', tvHtml()); return;
    case 'pooja': if (P.poojaDay === G.day()) return toast('The deepam is already burning today.', 0); startWork('Lighting the deepam and praying', 2.5, 'hands', 10, 0, () => { P.poojaDay = G.day(); ST.ev('pooja'); P.player.energy = Math.min(100, P.player.energy + 6); sfx.pick(); return 'You lit the deepam. A calm start – energy +6.'; }); return;
    case 'swing': W.swing.userData.push = true; startWork('Resting on the uyyala', 3, 'idle', 30, 0, () => { P.player.energy = Math.min(100, P.player.energy + 12); return 'Rested on the swing for half an hour. Energy +12.'; }); return;
    case 'fridge': if (G.inv('milk') >= 0.5) { G.invTake('milk', 0.5); P.player.food = Math.min(100, P.player.food + 12); P.player.energy = Math.min(100, P.player.energy + 5); toast('Cold majjiga (buttermilk) with curry leaves and ginger. Food +12.', 1); } else { P.player.energy = Math.min(100, P.player.energy + 2); toast('Only cold water – milk the buffalo for buttermilk.', 0); } G.advanceMinutes(5); renderHud(); return;
    case 'sens': settings.sens = clamp(+(settings.sens + +arg).toFixed(1), 0.4, 2.5); saveSettings(); renderPanel(); return;
    case 'save': saveTo(+arg); renderPanel(); return;
    case 'loadslot': startGame(false, '', +arg); return;
    case 'quit': autosave(); closePanel(); if (driving) toggleDrive(); showMenu(); return;
    case 'uisize': settings.ui = clamp(+(settings.ui + +arg).toFixed(2), 0.7, 1.5); saveSettings(); document.documentElement.style.setProperty('--ui', settings.ui); renderPanel(); return;
    case 'help': openDialog('How to play', helpHtml()); return;
  }
}
function sellEv(id) {
  ST.ev('sell_any');
  if (id.startsWith('ffb')) ST.ev('sell_ffb'); else if (id.startsWith('mosambi')) ST.ev('sell_mos'); else if (id !== 'milk') ST.ev('sell_crop');
}
function toggleDrive() {
  if (work) cancelWork();
  const T = st().tractor;
  Object.assign(drv, { steer: 0, gas: false, brake: false, cruise: false });
  if (driving) { driving = false; tSpeed = 0; T.lowered = false; placeTractor(); W.player.position.set(T.x - Math.cos(T.ry) * 2, 0, T.z + Math.sin(T.ry) * 2); }
  else { if (Math.hypot(W.tractor.position.x - W.player.position.x, W.tractor.position.z - W.player.position.z) > 4) return toast('Walk up to the tractor first.', 0); driving = true; cam.yaw = T.ry + Math.PI; placeTractor(); sfx.switch(); }
  target = null; renderUI();
}
function toggleLower() {
  const T = st().tractor; if (!T.hitch || T.hitch === 'trailer') return toast('No working implement hitched.', 0);
  if (!T.lowered && !G.machineReady(T.hitch)) return toast('!The rental period is over. Rent it again at the showroom.', 2);
  T.lowered = !T.lowered; placeTractor(); sfx.thud();
  toast(T.lowered ? `${MACHINES[T.hitch].name} working – drive slowly over the field (max ${Math.round(MACHINES[T.hitch].speed * 3.6)} km/h).` : 'Implement raised.', 0); renderUI();
}

/* ================================================================== fill dialogs */
function openFillDialog(kind) {
  const P = st(), c = P.carry;
  if (kind === 'fillbag') openDialog('Fill fertilizer bag (25 kg)', `<p>Bag now: ${c.fert.id ? `${c.fert.kg.toFixed(1)} kg ${ITEMS[c.fert.id].name}` : 'empty'}. Choosing another fertilizer returns the rest to the store.</p>` + ['urea', 'dap', 'mop', 'micro'].filter(id => ITEMS[id]).map(id => `<button class="wide" data-act="fill:bag|${id}">${ITEMS[id].name}<small>In store ${G.inv(id).toFixed(1)} kg · ${ITEMS[id].desc || ''}</small></button>`).join(''));
  else if (kind === 'fillseed') openDialog('Fill seed bag', `<p>Bag now: ${c.seed.crop ? `${c.seed.kg.toFixed(1)} ${ITEMS[CROPS[c.seed.crop].seed].unit} ${CROPS[c.seed.crop].name}` : 'empty'}.</p>` + Object.entries(CROPS).map(([id, cr]) => `<button class="wide ${cr.months.includes(G.month()) ? '' : 'dim'}" data-act="fill:seed|${id}">${cr.name} – ${cr.seedPerAcre} ${ITEMS[cr.seed].unit}/acre<small>In store ${G.inv(cr.seed).toFixed(1)} · sow in ${cr.months.map(m => G.MONTHS[m]).join(', ')} · ${cr.days} days</small></button>`).join('') + '<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>');
  else if (kind === 'fillspray') openDialog('Fill knapsack sprayer (16 L)', ['insecticide', 'fungicide'].map(id => `<button class="wide" data-act="fill:spray|${id}">${ITEMS[id].name}<small>${ITEMS[id].desc || ''} · uses 0.25 ${ITEMS[id].unit} per tank · in store ${G.inv(id).toFixed(2)}</small></button>`).join(''));
  else if (kind === 'filldrill') openDialog('Fill seed drill hopper', Object.entries(CROPS).map(([id, cr]) => `<button class="wide ${cr.months.includes(G.month()) ? '' : 'dim'}" data-act="fill:drill|${id}">${cr.name}<small>In store ${G.inv(cr.seed).toFixed(1)} ${ITEMS[cr.seed].unit} · ${cr.seedPerAcre}/acre</small></button>`).join(''));
  else if (kind === 'fillboom') openDialog('Fill boom sprayer (400 L)', ['insecticide', 'fungicide'].map(id => `<button class="wide" data-act="fill:boom|${id}">${ITEMS[id].name}<small>Uses 2 ${ITEMS[id].unit} per 400 L tank · in store ${G.inv(id).toFixed(2)}</small></button>`).join(''));
  else if (kind === 'wardrobe') openDialog('Wardrobe', wardrobeHtml());
  else if (kind === 'ramulu') openDialog('Give Ramulu a job', ramuluJobHtml());
  else if (kind === 'paint') openDialog('Workshop – tractor paint', paintHtml());
  else if (kind === 'jobs') openDialog('Rythu Vedika – job board', jobsHtml());
}
function doFill(arg) {
  const [k, id] = arg.split('|'), P = st(), c = P.carry;
  if (k === 'bag') {
    if (c.fert.id && c.fert.id !== id) { G.invAdd(c.fert.id, c.fert.kg); c.fert = { id: null, kg: 0 }; }
    const have = c.fert.id === id ? c.fert.kg : 0, q = Math.min(25 - have, G.inv(id));
    if (q <= 0) return toast(have ? 'The bag is already full.' : `!No ${ITEMS[id].name} in store – buy it in the village.`, 2);
    G.invTake(id, q); c.fert = { id, kg: have + q }; toast(`Bag filled: ${c.fert.kg.toFixed(1)} kg ${ITEMS[id].name}.`, 1); if (P.tools.bag) selectTool('bag');
  } else if (k === 'seed') {
    const sid = CROPS[id].seed;
    if (c.seed.crop && c.seed.crop !== id) { G.invAdd(CROPS[c.seed.crop].seed, c.seed.kg); c.seed = { crop: null, kg: 0 }; }
    const have = c.seed.crop === id ? c.seed.kg : 0, q = Math.min(30 - have, G.inv(sid));
    if (q <= 0) return toast(have ? 'The seed bag is already full.' : `!No ${ITEMS[sid].name} in store – buy it in the village.`, 2);
    G.invTake(sid, q); c.seed = { crop: id, kg: have + q }; toast(`Seed bag: ${c.seed.kg.toFixed(1)} ${ITEMS[sid].unit} ${CROPS[id].name}.`, 1); if (P.tools.seedbag) selectTool('seedbag');
  } else if (k === 'spray') {
    if (!G.invTake(id, 0.25)) return toast(`!Need 0.25 ${ITEMS[id].unit} of ${ITEMS[id].name} in store.`, 2);
    c.spray = { chem: id, L: 16 }; toast(`Sprayer filled with ${ITEMS[id].name} mix (16 L).`, 1); selectTool('sprayer');
  } else if (k === 'drill') {
    const T = P.tractor, sid = CROPS[id].seed;
    if (T.hopper.crop && T.hopper.crop !== id) { G.invAdd(CROPS[T.hopper.crop].seed, T.hopper.kg); T.hopper = { crop: null, kg: 0 }; }
    const have = T.hopper.crop === id ? T.hopper.kg : 0, q = Math.min(G.DRILL_CAP - have, G.inv(sid));
    if (q <= 0) return toast(`!No ${ITEMS[sid].name} in store.`, 2);
    G.invTake(sid, q); T.hopper = { crop: id, kg: have + q }; toast(`Seed drill hopper: ${T.hopper.kg.toFixed(0)} ${ITEMS[sid].unit} ${CROPS[id].name}.`, 1);
  } else if (k === 'boom') {
    if (!G.invTake(id, 2)) return toast(`!Need 2 ${ITEMS[id].unit} of ${ITEMS[id].name} in store.`, 2);
    P.tractor.boom = { chem: id, L: G.BOOM_CAP }; toast(`Boom sprayer filled (400 L ${ITEMS[id].name} mix).`, 1);
  }
  sfx.pour(); closeDialog(); renderToolbar();
}

/* ================================================================== people: family, villagers, workers */
function spawnPeople() {
  const fam = makePerson({ shirt: 0xc2185b, lower: 0xc2185b, sari: true, skin: 0x8a5a3a }); fam.position.set(8.5, 0.3, 6.2); W.scene.add(fam); people.family = fam;
  const shirts = [0xf5f5f5, 0x1e88e5, 0xfdd835, 0x8e24aa, 0x43a047, 0xff7043, 0x6d4c41, 0x26a69a];
  const spots = [[350, -58], [372, -58], [392, -58], [414, -58], [436, -58], [345, -70], [368, -70], [450, -72], [462, -54], [478, -58], [390, -70]];
  for (let i = 0; i < 10; i++) {
    const sari = i % 3 === 0;
    const v = makePerson({ shirt: shirts[i % 8], lower: sari ? shirts[(i + 3) % 8] : (i % 2 ? 0x2e6fb0 : 0xfaf6ea), sari, towel: !sari && i % 4 === 1 ? 0xffffff : 0, skin: [0x9c6b45, 0x8a5a3a, 0xb07d56][i % 3] });
    const s = spots[i % spots.length]; v.position.set(s[0], 0, s[1]); Object.assign(v.userData, { goal: null, wait: Math.random() * 4, spots }); W.scene.add(v); people.villagers.push(v);
  }
  const ram = makePerson({ shirt: 0xe8e4d8, lower: 0xfaf6ea, towel: 0xc62828, skin: 0x7a4e30, age: 'old', build: 0.92 }); setLook(ram, { towelIdx: 2, lowerIdx: 0 }); ram.position.set(-20, 0, -15); W.scene.add(ram); people.ramulu = ram;
  const nan = makePerson({ shirt: 0x1e88e5, lower: 0xfaf6ea, lowerIdx: 0 }); nan.visible = false; W.scene.add(nan); people.nanna = nan;
  const dog = makeDog(); W.scene.add(dog); people.dog = dog;
  for (let i = 0; i < 6; i++) { const w = makePerson({ shirt: shirts[(i + 2) % 8], lower: i % 2 ? 0x2e6fb0 : 0xfaf6ea, sari: i % 3 === 2, towel: i % 3 === 2 ? 0 : 0xffffff }); w.visible = false; W.scene.add(w); people.workers.push(w); }
}
function walkTo(p, gx, gz, dt, speed, t) {
  const dx = gx - p.position.x, dz = gz - p.position.z, d = Math.hypot(dx, dz);
  if (d < 0.4) return true;
  const s = Math.min(d, speed * dt); p.position.x += (dx / d) * s; p.position.z += (dz / d) * s; p.rotation.y = Math.atan2(dx, dz); animate(p, 'walk', t, speed / 1.3); return false;
}
const WORK_ANIM = job => (job === 'ffb' ? 'pole' : job.startsWith('weed') ? 'hoe' : job.startsWith('spray') ? 'sprayer' : job.startsWith('fert') ? 'bag' : 'pick');
function updatePeople(dt, t) {
  if (mode !== 'play') return;
  const h = G.hourF(), me = driving ? W.tractor.position : W.player.position;
  // Sujatha cooks in the kitchen morning and evening, sweeps the yard in the morning, rests on the veranda in the afternoon.
  const f = people.family;
  if (f) {
    const cooking = (h >= 6 && h < 9) || (h >= 18 && h < 21);
    const task = st().sujTask && st().sujTask.day === G.day() ? st().sujTask : null;
    let g = cooking ? [8.5, 5] : h >= 21 || h < 6 ? [-7.5, 4] : h < 13 ? [-3, -15] : [-8, -11];
    if (task) {
      g = [-24, -15.4];
      if (walkTo(f, g[0], g[1], dt, 1.4, t)) { f.rotation.y = Math.PI; animate(f, 'milk', t); task.t = (task.t || 0) + dt;
        if (task.t > 6) { const P = st(); P.sujTask = null; if (P.milked !== G.day()) { P.milked = G.day(); const L = 5 + (P.fedDay >= G.day() - 1 ? 3 : 0); G.invAdd('milk', L); ST.ev('milk', 1, false); toast(`Sujatha milked the buffalo: ${L} L in the store.`, 1); } } }
      f.position.y = 0;
    } else {
      const arrived = walkTo(f, g[0], g[1], dt, 1.1, t); f.position.y = inHouse(f.position) ? 0.3 : 0;
      const sweeping = !cooking && h >= 9 && h < 13;
      if (arrived) { setTool(f, sweeping ? 'hoe' : null); animate(f, cooking ? 'hands' : sweeping ? 'hoe' : 'idle', t); } else if (f.userData.toolId) setTool(f, null);
    }
  }
  // Ramulu: feeds the cattle at dawn, works the job you gave him 8–5, sits by the shed otherwise
  const R = people.ramulu;
  if (R) {
    const job = h >= 8 && h < 17 ? (st().contracts.find(c => c.ramulu) || {}).job : null, u = R.userData;
    if (job) {
      const trees = job.includes('palm') || job === 'ffb' ? st().palms : st().mos;
      if (!u.tree || u.jobId !== job) { u.jobId = job; u.tree = trees[Math.floor(Math.random() * trees.length)]; u.work = 0; setTool(R, WORK_ANIM(job) === 'pick' ? null : WORK_ANIM(job)); }
      if (walkTo(R, u.tree.x + 1.2, u.tree.z + 1.2, dt, 1.8, t)) { u.work += dt; R.rotation.y = Math.atan2(u.tree.x - R.position.x, u.tree.z - R.position.z); animate(R, WORK_ANIM(job), t); if (u.work > 9) { const nb = trees.filter(q => Math.abs(q.x - u.tree.x) < 14 && Math.abs(q.z - u.tree.z) < 14); u.tree = nb[Math.floor(Math.random() * nb.length)]; u.work = 0; } }
    } else {
      if (u.jobId) { u.jobId = null; u.tree = null; setTool(R, null); }
      const g = h >= 5 && h < 8 ? [-25.5, -15.2] : [-19.5, -14.5];
      if (walkTo(R, g[0], g[1], dt, 1.6, t)) { R.rotation.y = h >= 5 && h < 8 ? Math.PI : 2.6; animate(R, h >= 5 && h < 8 ? 'feed' : 'idle', t); }
    }
  }
  // villagers wander between shops when you are near the village
  if (Math.hypot(me.x - 400, me.z + 64) < 260) for (const v of people.villagers) {
    const u = v.userData; if (u.wait > 0) { u.wait -= dt; animate(v, 'idle', t); continue; }
    if (!u.goal) { const s = u.spots[Math.floor(Math.random() * u.spots.length)]; u.goal = [s[0] + (Math.random() - 0.5) * 6, s[1] + (Math.random() - 0.5) * 4]; }
    if (walkTo(v, u.goal[0], u.goal[1], dt, 1.2, t)) { u.goal = null; u.wait = 2 + Math.random() * 8; }
  }
  // hired workers in the orchards during working hours
  const crew = [];
  if (h >= 8 && h < 17) for (const c of st().contracts) if (!c.ramulu) for (let i = 0; i < c.workers && crew.length < 6; i++) crew.push(c.job);
  people.workers.forEach((w, i) => {
    const job = crew[i]; w.visible = !!job; const u = w.userData;
    if (!job) { u.tree = null; u.placed = false; return; }
    const trees = job.includes('palm') || job === 'ffb' ? st().palms : st().mos;
    if (!u.tree || u.jobId !== job) { u.jobId = job; u.tree = trees[Math.floor(Math.random() * trees.length)]; if (!u.placed) { w.position.set(u.tree.x + 3, 0, u.tree.z - 2); u.placed = true; } u.work = 0; setTool(w, WORK_ANIM(job) === 'pick' ? null : WORK_ANIM(job)); }
    if (walkTo(w, u.tree.x + 1.2, u.tree.z + 1.2, dt, 1.4, t)) {
      u.work += dt; w.rotation.y = Math.atan2(u.tree.x - w.position.x, u.tree.z - w.position.z); animate(w, WORK_ANIM(job), t);
      if (u.work > 8) { const nb = trees.filter(q => Math.abs(q.x - u.tree.x) < 14 && Math.abs(q.z - u.tree.z) < 14); u.tree = nb[Math.floor(Math.random() * nb.length)]; u.work = 0; }
    }
  });
}
function familyLine() {
  if (kid()) { const l = ['Did you drink water, kanna? It is hot outside.', 'I made jonna rotte with ghee. Come and eat!', 'Raju has been waiting for you all morning.', 'Your grandfather planted these trees. Say good morning to them!', 'Wash your hands after touching the soil, okay?']; return l[Math.floor(Math.random() * l.length)]; }
  const P = st(), lines = [];
  const dryM = P.mos.filter(x => x.moisture < 0.3).length, dryP = P.palms.filter(x => x.moisture < 0.3).length, ripe = P.palms.reduce((a, p) => a + p.ripe.length, 0);
  if (P.player.food < 35) lines.push('You have not eaten properly today. Sit, I will serve you something hot.');
  if (dryP > 50) lines.push(`Ramulu said ${dryP} palms in the plantation look thirsty. Did the motor run today?`);
  if (dryM > 40) lines.push(`The mosambi basins near the road are dry – ${dryM} trees. Check the valve.`);
  if (ripe > 40) lines.push(`There are many orange bunches on the palms (${ripe}). The collection centre weighs FFB until 6 PM.`);
  if (G.inv('groceries') < 3) lines.push('Rice and dal are almost finished. Please bring groceries from the kirana.');
  if (P.loan > 350000) lines.push('The bank loan keeps growing. Let us sell the fruit before prices fall.');
  if (G.month() === 9 && G.dateOf(G.day()).d < 19) lines.push('Bathukamma is here! The girls are collecting tangedu and gunugu flowers.');
  if (P.milked !== G.day()) lines.push('The buffalo is waiting to be milked. The dairy point pays well for fresh milk.');
  lines.push('Our elders always said: the land gives back what you give it.', 'Ask the officer at the Rythu Vedika before buying expensive pesticides.', 'The children want to ride in the tractor-trailer to the santha this week.');
  return lines[Math.floor(Math.random() * Math.min(lines.length, 3))];
}
function chaiGossip() {
  const ids = ['mosambi_a', 'ffb', 'maize', 'groundnut', 'cotton', 'tomato'].filter(i => ITEMS[i]), id = ids[Math.floor(Math.random() * ids.length)];
  const r = (G.S.pmul && G.S.pmul[id]) || 1, word = r > 1.08 ? 'going up nicely' : r < 0.93 ? 'very low – better wait' : 'steady';
  return `Chai-wallah: "${ITEMS[id].name} prices are ${word} this week – ₹${G.priceOf(id).toFixed(1)} at the centre."`;
}

/* ================================================================== save */
function saveTo(slot) { try { localStorage.setItem(SAVE_KEY(slot), JSON.stringify(st())); toast(slot === 0 ? 'Autosaved.' : `Saved to slot ${slot}.`, slot === 0 ? -1 : 1); } catch (e) { toast('Save failed: ' + e.message, 3); } }
function autosave() { if (mode === 'play') saveTo(0); }
window.grameenSave = autosave;
document.addEventListener('visibilitychange', () => { if (document.hidden) autosave(); });

/* ================================================================== UI */
/** Replace HTML only when it changed, so a button is never swapped out from under a finger. */
function put(sel, html) { const el = $(sel); if (el._html !== html || !el.firstChild) { el._html = html; el.innerHTML = html; } }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const pct = v => `${Math.round(v * 100)}%`;
function bar(v, max = 100, cls = '') { return `<span class="bar ${cls}"><i style="width:${clamp((v / max) * 100, 0, 100)}%"></i></span>`; }
function toast(text, lvl = 0) {
  if (lvl < 0) return; text = String(text);
  if (text.startsWith('!')) { text = text.slice(1); lvl = Math.max(lvl, 2); sfx.bad(); }
  const el = document.createElement('div'); el.className = 'toast l' + lvl; el.textContent = text; $('#toasts').prepend(el);
  while ($('#toasts').children.length > 4) $('#toasts').lastChild.remove();
  setTimeout(() => el.classList.add('fade'), 4200); setTimeout(() => el.remove(), 5000);
}
function renderUI() { renderHud(); renderActions(); renderToolbar(); renderDrivePad(); }
const WX = c => (/thunder|storm/i.test(c) ? '⛈️' : /heavy rain/i.test(c) ? '🌧️' : /rain|shower|drizzle/i.test(c) ? '🌦️' : /cloud|overcast/i.test(c) ? '⛅' : /haze|mist|fog/i.test(c) ? '🌫️' : G.hourF() > 18.5 || G.hourF() < 5.5 ? '🌙' : '☀️');
let hudCash = null;
function renderHud() {
  if (mode !== 'play') return; const P = st(), w = P.weather;
  let left = `<div class="clockrow"><span class="clock">${G.fmtTime(P.min)}</span><span class="wxi">${WX(w.cond)}</span><span class="temp">${G.tempNow().toFixed(0)}°</span></div>
   <div class="date">${G.fmtDate(G.day())} · ${G.cropSeason()} · ${G.karte()} karte${!P.power ? ' · <b class="warn">⚡ Power cut</b>' : ''}</div>`;
  if (driving) { const T = P.tractor; left += `<div class="dash"><b>${Math.abs(tSpeed * 3.6).toFixed(0)}</b> km/h <span class="fuel">⛽ ${bar(T.fuel, 60, T.fuel < 8 ? 'low' : 'gold')}</span>${T.hitch ? `<span class="chip ${T.lowered ? 'ok' : ''}">${MACHINES[T.hitch].name.split(' ')[0]}${T.hitch === 'trailer' ? ` · ${G.cargoKg().toFixed(0)} kg` : T.lowered ? ' · WORKING' : ' · raised'}</span>` : ''}${T.hitch === 'seeddrill' ? `<span class="chip">🌱 ${T.hopper.kg.toFixed(0)}</span>` : ''}${T.hitch === 'sprayer' ? `<span class="chip">💧 ${T.boom.L.toFixed(0)} L</span>` : ''}</div>`; }
  $('#hud-left').innerHTML = left + questHtml();
  $('#hud-mid').innerHTML = `<div class="cash"><span>₹</span><b>${rs(hudCash ?? P.cash)}</b></div><div class="stats"><span title="Energy">⚡${bar(P.player.energy, 100, P.player.energy < 25 ? 'low' : 'gold')}</span><span title="Food">🍛${bar(P.player.food, 100, P.player.food < 25 ? 'low' : '')}</span></div>`;
  if (hudCash == null || Math.abs(hudCash - P.cash) < 1) hudCash = P.cash; else { const from = hudCash; hudCash = P.cash; FX.countTo($('#hud-mid .cash b'), from, P.cash, rs); }
  $('#hud-right').innerHTML = `<div class="seg">${[1, 5, 20].map(s => `<button class="${settings.speed === s ? 'on' : ''}" data-act="speed:${s}">${s}×</button>`).join('')}</div>
   <button class="ic" data-act="audio:cycle" title="Music / sound">${settings.music ? '🔊' : settings.sfx ? '🔉' : '🔇'}</button><button class="ic" data-act="cam" title="Camera">${camMode === 1 ? '👁' : '🎥'}</button><button class="ic ${camMode === 2 ? 'on' : ''}" data-act="map" title="Map">🗺️</button><button class="farm" data-act="farm">📱 FARM</button>`;
}
const kidFilter = a => (kid() && camMode !== 2 ? a.filter(x => !/inspect|plotinfo|tinfo|pumppanel|hiretill|hireharvest|paint/.test(x.id)).slice(0, 3) : a);
function renderActions() {
  if (mode !== 'play') return;
  const t = target; let card = '';
  if (camMode === 2) { card = `<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${PLACES.map((p, i) => `<button data-act="travel:${i}">${p[0]}</button>`).join('')}</div></div>`; if (t) card += cardFor(t); }
  else if (t) card = cardFor(t);
  put('#card', card);
  put('#actions', work ? '' : kidFilter(actionsFor(t)).map(a => `<button class="act ${a.cls}" data-act="${a.id}">${a.label}</button>`).join(''));
}
function cardFor(t) {
  if (kid()) return kidCard(t);
  if (t.kind === 'mos') { const o = t.obj; return `<div class="card"><b>Mosambi ${o.id}</b> · ${(o.age / 365).toFixed(1)} yrs<br>${G.mosStageLabel(o)}${G.mosHasFruit(o) ? ` · ${o.fruits} fruit @ ${o.fw.toFixed(0)} g` : ''}<br>Health ${bar(o.health)} Water ${bar(o.moisture, 1, o.moisture < 0.3 ? 'low' : 'blue')}<br>Weeds ${bar(o.weeds, 100, 'low')}${o.psylla > 10 ? ' <b class="warn">Psylla</b>' : ''}${o.canker > 10 ? ' <b class="warn">Canker</b>' : ''}</div>`; }
  if (t.kind === 'palm') { const o = t.obj; return `<div class="card"><b>Oil palm ${o.id}</b> · ${(o.age / 365).toFixed(1)} yrs<br>Ripe bunches: <b>${o.ripe.length}</b>${o.ripe.some(d => d > 7) ? ' <b class="warn">over-ripe</b>' : ''} · developing ${o.bunches.length}<br>Health ${bar(o.health)} Water ${bar(o.moisture, 1, o.moisture < 0.3 ? 'low' : 'blue')}<br>Weeds ${bar(o.weeds, 100, 'low')}${o.beetle > 10 ? ' <b class="warn">Beetle</b>' : ''}</div>`; }
  if (t.kind === 'tile') {
    const p = t.obj, k = t.k;
    const s = p.cut[k] ? 'Stubble (harvested)' : p.sown[k] ? (p.stage === 'Ready' ? 'Ripe – harvest' : `${CROPS[p.crop]?.name || 'Crop'} ${pct(p.growth)}`) : ['Unploughed', 'Ploughed', 'Fine tilth (rotavated)'][p.soil[k]];
    const job = st().jobs.find(j => j.plot === p.id);
    return `<div class="card"><b>${p.name}</b> · patch ${String.fromCharCode(65 + (k % 8))}${Math.floor(k / 8) + 1}<br>This patch: <b>${s}</b><br>Ploughed ${pct(G.tilledFrac(p))} · sown ${pct(G.sownFrac(p))} · weeds ${p.weeds.toFixed(0)}%${job ? `<br><b class="ok">Job: ${esc(job.title)} – ₹${rs(job.reward)}${job.taken ? '' : ' (accept at Rythu Vedika)'}</b>` : ''}</div>`;
  }
  if (t.kind === 'dog') return '<div class="card"><b>Raju</b><br><small>The farm dog. He follows you everywhere.</small></div>';
  if (t.kind === 'tractor') { const T = st().tractor; return `<div class="card"><b>Tractor</b> · Diesel ${T.fuel.toFixed(1)} L · ${T.hitch ? MACHINES[T.hitch].name : 'no implement'}</div>`; }
  if (t.kind === 'ramulu') { const c = st().contracts.find(x => x.ramulu); return `<div class="card"><b>Ramulu</b> · farmhand<br><small>${c ? `Today: ${G.JOBS[c.job].name}` : 'Waiting for work near the shed'}</small></div>`; }
  if (t.kind === 'family') { const h = G.hourF(); return `<div class="card"><b>Sujatha</b> ${kid() ? '(your mother)' : '(your wife)'}<br><small>${(h >= 6 && h < 9) || (h >= 18 && h < 21) ? 'Cooking in the kitchen' : 'Working around the house'}</small></div>`; }
  if (t.kind === 'anchor') {
    const id = t.id, te = t.obj.te ? `<br><span class="te">${t.obj.te}</span>` : '';
    if (id.startsWith('pump_')) { const k = id.slice(5), pm = st().pumps[k]; return `<div class="card"><b>${t.obj.name}</b><br>${pm.broken ? '<b class="warn">Motor burnt out</b>' : G.pumpRunning(k) ? '<b class="ok">RUNNING</b>' : 'Stopped'} · borewell ${G.pumpLpm(k).toFixed(0)} L/min<br>Timer ${pm.auto ? `${pm.t0}:00–${pm.t1}:00` : 'off'} · today ${(pm.today / 1000).toFixed(1)} kL</div>`; }
    if (id.startsWith('valve_')) return `<div class="card"><b>${t.obj.name}</b><br>${valveState(id) ? '<b class="ok">OPEN</b>' : '<b class="warn">CLOSED</b>'}</div>`;
    if (id.startsWith('gate_')) { const p = st().plots[+id.slice(5)]; return `<div class="card"><b>${t.obj.name}</b><br>Gate ${p.gate ? 'OPEN' : 'closed'} · Canal ${G.canalSeason() ? (G.canalFlowing() ? 'flowing today' : 'not your turn today') : 'closed this month'}</div>`; }
    if (id === 'store') return `<div class="card"><b>${t.obj.name}</b>${te}<br><small>Bag: ${carryLabel('bag')} · Seed: ${carryLabel('seedbag')}${st().tools.sprayer ? ' · Sprayer: ' + carryLabel('sprayer') : ''}</small></div>`;
    if (id === 'cattle') return `<div class="card"><b>${t.obj.name}</b>${te}<br><small>Milk in store: ${G.inv('milk').toFixed(0)} L · ${st().milked === G.day() ? 'milked today' : 'not milked yet today'}</small></div>`;
    return `<div class="card"><b>${t.obj.name}</b>${te}</div>`;
  }
  return '';
}
const face = v => (v > 0.7 ? '😀' : v > 0.4 ? '🙂' : '😟');
/** Pictures and a few words for young players. */
function kidCard(t) {
  const c = (ic, name, line) => `<div class="card kidcard"><span>${ic}</span><div><b>${name}</b><br>${line}</div></div>`;
  if (t.kind === 'mos') { const o = t.obj; return c('🍊', 'Mosambi tree', o.moisture < 0.35 ? '😟 I am thirsty!' : o.weeds > 50 ? '🌿 Weeds tickle me!' : G.mosCanHarvest(o) ? '🟡 My fruit is ripe!' : `${face(o.health / 100)} I am growing!`); }
  if (t.kind === 'palm') { const o = t.obj; return c('🌴', 'Oil palm', o.ripe.length ? '🟠 Ripe bunch! Call Nanna.' : o.moisture < 0.35 ? '😟 I am thirsty!' : `${face(o.health / 100)} Not ripe yet.`); }
  if (t.kind === 'tile') { const p = t.obj, k = t.k; return c(p.cut[k] ? '🟫' : p.stage === 'Ready' ? '🌾' : p.sown[k] ? '🌱' : '🟫', 'Field', p.cut[k] ? 'All done here!' : p.sown[k] ? (p.stage === 'Ready' ? 'Golden and ready!' : 'Shhh… seeds are growing.') : p.soil[k] ? 'Soft soil, ready for seeds!' : 'Hard soil. Dig it soft!'); }
  if (t.kind === 'dog') return c('🐶', 'Raju', 'Woof! Pet me!'); if (t.kind === 'tractor') return c('🚜', 'Tractor', 'Nanna drives. You are the captain!');
  if (t.kind === 'ramulu') return c('👴🏽', 'Ramulu thatha', 'He knows every tree.'); if (t.kind === 'family') return c('👩🏽', 'Amma', 'She has food for you.');
  return t.obj && t.obj.name ? c('📍', t.obj.name, '') : '';
}
function plotHtml(p) {
  const c = CROPS[p.crop], job = st().jobs.find(j => j.plot === p.id);
  if (p.owner === 'nbr') return `<p>${esc(p.name)} belongs to a neighbour.</p>${job ? `<p class="ok">Open job: <b>${esc(job.title)}</b> – ₹${rs(job.reward)}, due ${G.fmtDate(job.due)}. ${job.taken ? 'You accepted it.' : 'Accept it at the Rythu Vedika job board.'}</p>` : '<p>No work offered here now. Check the Rythu Vedika job board.</p>'}`;
  return `<table><tr><td>Stage</td><td>${p.stage}${c ? ` – ${c.name} ${pct(p.growth)}` : ''}</td></tr><tr><td>Ploughed / sown</td><td>${pct(G.tilledFrac(p))} / ${pct(G.sownFrac(p))}</td></tr><tr><td>Soil water</td><td>${bar(p.moisture, 1, 'blue')} ${pct(p.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${p.weeds.toFixed(0)}% / ${p.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${p.n.toFixed(0)} (${G.nutrientLabel(p.n)})</td></tr><tr><td>Canal gate</td><td>${p.gate ? 'open' : 'closed'}</td></tr>${c ? `<tr><td>Health / yield outlook</td><td>${p.health.toFixed(0)}% / ${pct(p.yp)}</td></tr><tr><td>Expected</td><td>${rs(c.yieldKg * p.yp * G.sownFrac(p))} kg</td></tr>` : ''}</table>
  <p class="small">Each field is 64 patches of 8×8 m. Plough every patch (hoe, cultivator or rotavator – rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`;
}
function nutrientTable(o) { return `<table class="small"><tr><td>N</td><td>${o.n.toFixed(0)} ${G.nutrientLabel(o.n)}</td><td>P</td><td>${o.p.toFixed(0)} ${G.nutrientLabel(o.p)}</td></tr><tr><td>K</td><td>${o.k.toFixed(0)} ${G.nutrientLabel(o.k)}</td><td>Micro</td><td>${o.mi.toFixed(0)} ${G.nutrientLabel(o.mi)}</td></tr></table>`; }
function treeHtml(t) {
  const o = t.obj;
  if (t.kind === 'mos') return `<p><b>${G.mosStageLabel(o)}</b>${o.bahar ? ` · bahar ${o.bahar}` : ''}<br>Age ${(o.age / 365).toFixed(1)} years · health ${o.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${pct(o.moisture)} ${bar(o.moisture, 1, 'blue')}</td></tr><tr><td>Fruit</td><td>${o.fruits} @ ${o.fw.toFixed(0)} g · quality ${pct(o.q)}</td></tr><tr><td>Expected yield</td><td>${G.mosExpectedKg(o).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${o.psylla.toFixed(0)} / ${o.canker.toFixed(0)} / ${o.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${o.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${o.yearKg.toFixed(0)} kg</td></tr></table>${nutrientTable(o)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window – Ambe (Jan–Feb), Mrig (Jun–Jul) or Hasta (Sep–Oct). Fruit matures ~220 days after flowering.</p>`;
  return `<p>Age ${(o.age / 365).toFixed(1)} years · health ${o.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${pct(o.moisture)} ${bar(o.moisture, 1, 'blue')}</td></tr><tr><td>Ripe bunches</td><td>${o.ripe.length} (${G.palmBunchKg(o).toFixed(1)} kg each)${o.ripe.some(d => d > 7) ? ' – <b class="warn">over-ripe</b>' : ''}</td></tr><tr><td>Developing bunches</td><td>${o.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${o.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${o.beetle.toFixed(0)} / ${o.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${o.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${o.yearKg.toFixed(0)} kg</td></tr></table>${nutrientTable(o)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7–10 days with the pole and get FFB to the collection centre the same day.</p>`;
}
function tractorHtml() {
  const T = st().tractor;
  return `<p>Diesel <b>${T.fuel.toFixed(1)} L</b> / 60 L · Implement: <b>${T.hitch ? MACHINES[T.hitch].name : 'none'}</b></p><table>${Object.entries(MACHINES).map(([id, m]) => `<tr><td>${m.name}</td><td>${st().machines[id] || id === 'trailer' ? 'owned' : st().rentals[id] === G.day() ? 'rented today' : '—'}</td><td class="small">${m.desc}</td></tr>`).join('')}</table>
  ${T.hitch === 'trailer' ? `<p>Trailer load: ${Object.entries(st().cargo).filter(([, q]) => q > 0).map(([id, q]) => `${ITEMS[id].name} ${q.toFixed(0)} kg`).join(', ') || 'empty'}</p>` : ''}${T.hitch === 'seeddrill' ? `<p>Seed hopper: ${T.hopper.kg.toFixed(1)} ${T.hopper.crop ? CROPS[T.hopper.crop].name : ''}</p>` : ''}${T.hitch === 'sprayer' ? `<p>Boom tank: ${T.boom.L.toFixed(0)} L ${T.boom.chem ? ITEMS[T.boom.chem].name : ''}</p>` : ''}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8×8 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`;
}
function pumpHtml(k) {
  const pm = st().pumps[k], bw = G.BOREWELLS[k];
  return `<p>${bw.name}: yield this month <b>${G.pumpLpm(k).toFixed(0)} L/min</b>. ${pm.broken ? '<b class="warn">Motor burnt out.</b>' : G.pumpRunning(k) ? '<b class="ok">Running</b>' : 'Stopped'}${!st().power ? ' · <b class="warn">Power cut</b>' : ''}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${k}|auto">${pm.auto ? 'Enabled' : 'Disabled'}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${k}|t0|-1">−</button> ${pm.t0}:00 <button data-act="pset:${k}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${k}|t1|-1">−</button> ${pm.t1}:00 <button data-act="pset:${k}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${k === 'palm' ? `West ${pm.valves[0] ? 'open' : 'closed'}, East ${pm.valves[1] ? 'open' : 'closed'}` : pm.valves[0] ? 'open' : 'closed'} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(pm.today / 1000).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed – the motor overheats and burns out.</p>`;
}
function sellHtml(place) {
  const ids = (place === 'fruit' ? ['mosambi_a', 'mosambi_b', 'mosambi_c'] : place === 'opc' ? ['ffb', 'ffb_low'] : place === 'dairy' ? ['milk'] : ['paddy', 'maize', 'groundnut', 'cotton', 'tomato']).filter(id => ITEMS[id]);
  const T = st().tractor, trailerHere = T.hitch === 'trailer' && (driving || Math.hypot(T.x - W.player.position.x, T.z - W.player.position.z) < 30);
  const rows = ids.map(id => {
    const inT = st().cargo[id] || 0, inS = G.inv(id), q = G.sellQuote(id, 1, true), tr = place === 'dairy' ? 0 : G.ECON.transportPerKg;
    return `<tr><td>${ITEMS[id].name}</td><td>₹${G.priceOf(id).toFixed(1)}</td>
    <td>${inT >= 1 ? `${inT.toFixed(0)} ${ITEMS[id].unit} ${trailerHere ? `<button class="primary" data-act="sellc:${id}|${place}">Sell ₹${rs(q.net * inT)}</button>` : '<small>trailer not here</small>'}` : '–'}</td>
    <td>${inS >= 1 ? `${inS.toFixed(0)} ${ITEMS[id].unit} <button data-act="sells:${id}|${place}">${place === 'dairy' ? 'Sell' : 'Send by auto'} ₹${rs(q.net * inS - inS * tr)}</button>` : '–'}</td></tr>`;
  }).join('');
  return `<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for ₹${G.ECON.transportPerKg}/kg.${place === 'fruit' ? ` The commission agent (adthi) keeps ${Math.round(G.ECON.commission * (1 - G.mods.bonus('commCut')) * 1000) / 10}% and hamali (loading and weighing) is ₹${G.ECON.hamali * 100}/quintal.` : place === 'opc' ? ` FFB is paid at the state-notified price: ₹${rs((st().ffbNotice || {}).t || 0)}/tonne this month (OER ${(st().ffbNotice || {}).oer || '–'}%). Bunches must arrive within 24 hours of cutting.` : place === 'dairy' ? '' : ` Hamali ₹${G.ECON.hamali * 100}/quintal. Paddy is bought at MSP plus the ₹500 Sanna bonus.`}${SK.level('vyaparam') > 1 ? ` <b>Bargaining bonus +${(G.mods.bonus('price') * 100).toFixed(1)}%.</b>` : ''}</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${rows}</table>`;
}
function shopHtml(shopId) {
  const ids = shopId === 'kirana' ? ['groceries'] : shopId === 'fuel' ? ['diesel'] : Object.keys(ITEMS).filter(i => ['Fertilizer', 'Pesticide', 'Seed'].includes(ITEMS[i].cat));
  const tools = shopId === 'fert' ? Object.entries(TOOLS).filter(([, t]) => t.price).map(([id, t]) => `<tr><td>${t.icon} ${t.name}<br><small>${t.desc || ''}</small></td><td>tool</td><td>₹${rs(t.price)}</td><td>${st().tools[id] ? 'owned' : ''}</td><td>${st().tools[id] ? '' : `<button data-act="buytool:${id}">Buy</button>`}</td></tr>`).join('') : '';
  return `<p>Cash: <b>₹${rs(st().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${tools}${ids.map(id => { const it = ITEMS[id], pk = it.pack * it.buy; return `<tr><td>${it.name}<br><small>${it.desc || ''}</small></td><td>${it.pack} ${it.unit}</td><td>₹${rs(pk)}</td><td>${G.inv(id).toFixed(id === 'insecticide' || id === 'fungicide' ? 2 : 0)}</td><td class="buycell">${stepper(id, `data-pk="${pk}" data-shop="${shopId}"`)}<button class="primary ${pk * (qty[id] || 1) > st().cash ? 'dim' : ''}" data-buy="${id}" data-act="buy:${id}|${qty[id] || 1}|${shopId}">Buy <b>₹${rs(pk * (qty[id] || 1))}</b></button></td></tr>`; }).join('')}</table>`;
}
function dealerHtml() {
  const P = st();
  return `<p>Cash: <b>₹${rs(P.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(MACHINES).filter(([id]) => id !== 'trailer').map(([id, m]) => `<tr><td><b>${m.name}</b><br><small>${m.desc}</small></td><td>${P.machines[id] ? 'Owned' : `<button data-act="buymach:${id}">₹${rs(m.price)}</button>`}</td><td>${P.machines[id] ? '' : P.rentals[id] === G.day() ? 'Rented today' : `<button data-act="rentmach:${id}">₹${rs(m.rent)}</button>`}</td></tr>`).join('')}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`;
}
const hex = c => '#' + c.toString(16).padStart(6, '0');
function wardrobeHtml() {
  const c = st().custom;
  return `<p>Shirt</p><div class="row">${SHIRTS.map((s, i) => `<button class="swatch ${c.shirt === i ? 'on' : ''}" style="background:${hex(s)}" data-act="wear:shirt|${i}"></button>`).join('')}</div>
   <p>Lower</p><div class="row">${LOWERS.map((l, i) => `<button class="${c.lower === i ? 'on' : ''}" data-act="wear:lower|${i}">${l[0]}</button>`).join('')}</div>
   <p>Head / towel</p><div class="row">${TOWELS.map((l, i) => `<button class="${c.towel === i ? 'on' : ''}" data-act="wear:towel|${i}">${l[0]}</button>`).join('')}</div>`;
}
function paintHtml() { const c = st().custom; return `<p>Repainting costs ₹6,000.</p><div class="row">${TRACTOR_COLS.map((s, i) => `<button class="swatch big ${c.tractor === i ? 'on' : ''}" style="background:${hex(s)}" data-act="paint:${i}"></button>`).join('')}</div>`; }
function jobsHtml() {
  const P = st();
  return `<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${P.jobs.length ? P.jobs.map(j => `<div class="card"><b>${esc(j.title)}</b> – ₹${rs(j.reward)}<br><small>${j.type === 'plough' ? 'Plough at least 90% of the field' : 'Cut all the ripe paddy'} · due ${G.fmtDate(j.due)}</small> ${j.taken ? '<b class="ok">Accepted</b>' : `<button class="primary" data-act="takejob:${j.id}">Accept</button>`}</div>`).join('') : '<p>No jobs posted today. Check again tomorrow.</p>'}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${P.stats.jobs || 0}.</p>`;
}
function adviceHtml() {
  const m = G.month(), tips = [];
  tips.push(`<b>Season:</b> ${G.seasonOf(m)} (${['Yasangi (Rabi)', 'Yasangi (Rabi)', 'Yasangi harvest', 'Summer – irrigate trees', 'Summer – irrigate trees', 'Vanakalam (Kharif) sowing', 'Vanakalam sowing', 'Vanakalam', 'Vanakalam', 'Kharif harvest / Yasangi prep', 'Yasangi sowing', 'Yasangi'][m]}).`);
  const sow = Object.entries(CROPS).filter(([, c]) => c.months.includes(m)).map(([, c]) => c.name); tips.push(`<b>Can be sown now:</b> ${sow.join(', ') || 'nothing – prepare land'}.`);
  tips.push('<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2–3 splits. Spray imidacloprid at new flush against psylla.');
  tips.push('<b>Oil palm:</b> harvest every 7–10 days; deliver FFB within 24 hours. Needs 150–250 L water per palm per day in summer.');
  tips.push('<b>Schemes:</b> Rythu Bharosa pays ₹6,000/acre each season; the date is announced by the state. Solar pumps under PM-KUSUM are subsidised (FARM ▸ Customize).');
  return tips.map(x => `<p>${x}</p>`).join('');
}
function tvHtml() {
  const fc = G.forecast(5), ids = ['mosambi_a', 'ffb', 'maize', 'paddy', 'groundnut', 'cotton', 'tomato', 'milk'].filter(i => ITEMS[i]);
  const tips = ['Agriculture officers advise soil testing before Vanakalam sowing – free at the Rythu Vedika.', 'Oil palm growers: deliver FFB within 24 hours of cutting to get the full TG Oilfed price.', 'Citrus psylla is active on new flush – inspect mosambi leaves and spray if needed.', 'Rythu Bharosa instalments are credited in phases, smallest holdings first.', 'Drip irrigation saves up to 40% water – check your laterals for blocked emitters.', 'Farmers are advised to keep harvested paddy covered – rain is likely this week.'];
  return `<div class="grid"><div><b>Weather (IMD Hyderabad)</b><br>${fc.map(w => `${G.fmtDate(w.day).slice(0, 10)}: ${w.cond}, ${w.tMin.toFixed(0)}–${w.tMax.toFixed(0)}°C${w.rain > 1 ? `, rain ${w.rain.toFixed(0)} mm` : ''}`).join('<br>')}</div>
  <div><b>Market prices today</b><br>${ids.map(id => `${ITEMS[id].name}: ₹${G.priceOf(id).toFixed(1)}/${ITEMS[id].unit}`).join('<br>')}</div></div>
  <p><b>Rythu news:</b> ${tips[G.day() % tips.length]}</p><p class="small">Watching took 30 minutes.</p>`;
}
function helpHtml() { return `<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1×/5×/20× speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1–9 tools.</li></ul>`; }

function skillsHtml() {
  const r = SK.rank();
  return `<p class="small">Ravi gets better at whatever he does himself. Each level makes that work faster and less tiring, and adds a bonus.</p>
  <div class="rankcard"><span class="rk-ic">🏅</span><div><b>${r.en}</b> <span class="te">${r.te}</span><br><small>Total skill level ${r.total} / ${Object.keys(SK.SKILLS).length * SK.MAX}</small></div></div>
  <div class="grid">${Object.entries(SK.SKILLS).map(([id, k]) => { const p = SK.progress(id); return `<div class="skill"><div class="sk-h"><span class="sk-ic">${k.icon}</span><b>${k.name}</b><span class="lv">Lv ${p.l}</span></div><span class="te">${k.te}</span>
    <span class="bar gold wide"><i style="width:${Math.round(p.frac * 100)}%"></i></span><small>${p.l >= SK.MAX ? 'Mastered' : `${p.need} XP to level ${p.l + 1}`}</small>
    <p class="small">${k.desc}</p><p class="ok small">${p.l > 1 ? SK.SKILLS[id].perk(p.l) : 'No bonus yet – practise to improve.'}</p></div>`; }).join('')}</div>`;
}
/** Visual-novel style scene: portrait, name plate, line by line. */
let typing = null;
/** Letter-by-letter dialogue; the first tap shows the whole line, the next one moves on. */
function typeOut(el, text) {
  let i = 0; const done = () => { clearInterval(iv); el.textContent = text; typing = null; };
  const iv = setInterval(() => { if (!el.isConnected) { clearInterval(iv); if (typing === done) typing = null; return; } i += 2; el.textContent = text.slice(0, i); if (i % 6 === 0) sfx.talk(); if (i >= text.length) done(); }, 24);
  if (typing) typing(); typing = done;
}
/** Whoever is speaking turns to you and gestures. */
function speakAs(who) { const b = { sujatha: people.family, ramulu: people.ramulu }[who]; if (!b || !W.player) return; const p = W.player.position; if (Math.hypot(b.position.x - p.x, b.position.z - p.z) < 6) { b.rotation.y = Math.atan2(p.x - b.position.x, p.z - b.position.z); emote(b, 'talk', 4); } }
/** The market bill (patti), line by line with the money counting up. */
function receipt(id, q, r, tr) {
  const el = document.createElement('div'); el.className = 'receipt'; const net = r.net - tr, row = (a, b) => (Math.abs(b) >= 0.5 ? `<tr><td>${a}</td><td>${b < 0 ? '−' : ''}₹${rs(Math.abs(b))}</td></tr>` : '');
  el.innerHTML = `<div class="rc-h">🧾 ${kid() ? 'We sold it!' : 'Patti · sale bill'}</div><div class="rc-k">${ITEMS[id].name}<b>${q.toFixed(0)} ${ITEMS[id].unit}</b></div>${kid() ? '' : `<table>${row(`Sale @ ₹${(r.gross / q).toFixed(2)}`, r.gross)}${row('Commission', -r.comm)}${row('Hamali', -r.hamali)}${row('Auto transport', -tr)}</table>`}<div class="rc-t">You get <b>₹0</b></div>`;
  document.body.appendChild(el); FX.countTo(el.querySelector('.rc-t b'), 0, net, v => '₹' + rs(v), 1100); const bye = () => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }; el.onclick = bye; setTimeout(bye, 4200);
}
/* ---- number entry without typing: steppers and a slider */
const qty = { hn: 4, hd: 1 };
const stepper = (id, extra = '') => `<span class="stepper" data-q="${id}" ${extra}><button data-act="qty:${id}|-1">−</button><b>${qty[id] || 1}</b><button data-act="qty:${id}|1">+</button></span>`;
function refreshQty(el, id) { const b = el.querySelector('b'); b.textContent = qty[id]; FX.bump(b); sfx.pop(); const pk = +el.dataset.pk, buy = document.querySelector(`[data-buy="${id}"]`); if (buy) { buy.dataset.act = `buy:${id}|${qty[id]}|${el.dataset.shop}`; buy.querySelector('b').textContent = '₹' + rs(pk * qty[id]); buy.classList.toggle('dim', pk * qty[id] > st().cash); } const w = $('#hirecost'); if (w) w.textContent = '₹' + rs(qty.hn * qty.hd * G.ECON.wage); }
function loanPreview() { const v = +$('#loanamt').value, o = $('#loanout'); if (o) o.innerHTML = `<b>₹${rs(v)}</b><small>costs about ₹${rs(v * G.ECON.loanRate)} interest a year (₹${rs(v * 0.04)} if you repay on time)</small>`; }
function storyScene(lines, title, te, outro, choices) {
  let i = 0;
  const show = () => {
    const l = lines[i], c = ST.castOf(l.who), last = i === lines.length - 1;
    dialog = { title, story: true };
    $('#dialog').innerHTML = `<div class="scene ${l.who === 'narrator' ? 'narr' : ''}"><div class="sc-head"><span class="chap">${esc(title)}</span>${te ? `<span class="te">${te}</span>` : ''}</div>
      <div class="sc-body"><div class="portrait" style="--pc:${c.color}"><span>${c.icon}</span></div><div class="sc-text"><b class="who" style="color:${c.color}">${esc(c.name)}</b>${c.role ? `<small>${esc(c.role)}</small>` : ''}<p class="tw"></p></div></div>
      <div class="sc-foot"><span class="dots">${lines.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>${last && choices ? `<span class="choices">${choices.map((c, k) => `<button class="${k === 0 ? 'primary' : ''}" data-ch="${k}">${esc(c.label)}</button>`).join('')}</span>` : `<button class="primary" id="scnext">${last ? (outro ? 'Continue ▶' : te ? 'Let\'s begin ▶' : 'OK ✔') : 'Next ▶'}</button>`}</div></div>`;
    $('#dialog').classList.remove('hidden'); typeOut($('#dialog .tw'), l.text); speakAs(l.who);
    if (last && choices) { for (const b of $('#dialog').querySelectorAll('[data-ch]')) b.onclick = e => { e.stopPropagation(); sfx.click(); const c = choices[+b.dataset.ch]; closeDialog(); const res = c.fx ? c.fx() : null; if (res) storyScene([{ who: res.who || 'narrator', text: res.text }], title, ''); renderHud(); }; return; }
    $('#scnext').onclick = e => { e.stopPropagation(); sfx.click(); if (typing) { typing(); return; } if (last) { closeDialog(); if (storyAfter) { const f = storyAfter; storyAfter = null; f(); } else setTimeout(() => ST.check(), 300); } else { i++; show(); } };
  };
  if (outro) sfx.coin();
  show();
}
function questHtml() {
  const ch = ST.chapter(), s = ST.storyState(), dl = ST.daily();
  if (settings.questMin) return `<div class="quest min" data-act="questtoggle">📜 ${ch ? `Ch. ${s.ch + 1}: ${esc(ch.title)}` : 'Chores'} ▾</div>`;
  if (kid()) { // one thing at a time
    const goal = (ch && ch.goals.find(x => !ST.goalProgress(x).done)), dt2 = dl.list.find(x => x.n < x.need), text = goal ? ST.goalText(goal, ch) : dt2 ? dt2.text : 'All done! Go and play!', p = goal ? ST.goalProgress(goal) : { label: dt2 && dt2.need > 1 ? `${dt2.n}/${dt2.need}` : '' };
    return `<div class="quest kidq"><b>${esc(text)}</b>${p.label ? `<em>${p.label}</em>` : ''}${goal ? `<div class="dots">${ch.goals.map(x => `<i class="${ST.goalProgress(x).done ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>`;
  }
  const g = ch ? ch.goals.map(goal => { const p = ST.goalProgress(goal); return `<li class="${p.done ? 'done' : ''}"><i>${p.done ? '✔' : '○'}</i>${esc(ST.goalText(goal))}${p.label ? ` <em>${p.label}</em>` : ''}</li>`; }).join('') : '';
  const d = dl.list.map(t => `<li class="${t.n >= t.need ? 'done' : ''}"><i>${t.n >= t.need ? '✔' : '○'}</i>${esc(t.text)}${t.need > 1 ? ` <em>${t.n}/${t.need}</em>` : ''}</li>`).join('');
  return `<div class="quest" data-act="questtoggle">${ch ? `<div class="qh">📜 Chapter ${s.ch + 1} · ${esc(ch.title)}</div><ul>${g}</ul>` : '<div class="qh">🏆 Story complete</div>'}<div class="qh sub">☀️ Today's chores${dl.claimed ? ' ✔' : ''}</div><ul>${d}</ul></div>`;
}
function storyTabHtml() {
  const s = ST.storyState();
  return `<p class="small">The main story: <b>Matti Bidda</b> (Son of the Soil). You can also play freely – chapters complete whenever you do the work.</p>` + ST.CHAPTERS.map((c, i) => {
    const st2 = s.finished || i < s.ch ? 'done' : i === s.ch ? 'now' : 'locked';
    return `<div class="card chapter ${st2}"><b>${i + 1}. ${esc(c.title)}</b> <span class="te">${c.te}</span> <span class="badge">${st2 === 'done' ? '✔ Done' : st2 === 'now' ? 'In progress' : '🔒'}</span>
      ${st2 === 'now' ? `<ul>${c.goals.map(goal => { const p = ST.goalProgress(goal); return `<li>${p.done ? '✔' : '○'} ${esc(ST.goalText(goal, c))} ${p.label}</li>`; }).join('')}</ul><button data-act="replay">Replay chapter intro</button>` : ''}</div>`;
  }).join('') + `<h3>Village stories</h3><p class="small">Side stories happen when the time is right. Your choices change the farm.</p><div class="grid">${ST.SIDE.map(e => { const seen = (s.side || {})[e.id] !== undefined; return `<div class="${seen ? '' : 'dim'}"><b>${seen ? esc(e.title) : '???'}</b> <span class="te">${seen ? e.te : ''}</span><br><small>${seen ? `Happened on ${G.fmtDate(s.side[e.id])}` : 'Not yet happened'}</small></div>`; }).join('')}</div><h3>Cast</h3><div class="grid">${Object.entries(ST.CAST).filter(([k]) => !['narrator', 'ravi'].includes(k)).map(([, c]) => `<div><span class="avatar" style="--pc:${c.color}">${c.icon}</span> <b>${esc(c.name)}</b><br><small>${esc(c.role)}</small></div>`).join('')}</div>`;
}
function ramuluLine() {
  if (kid()) { const l = ['Orange means ripe, black means wait. That is the palm secret!', 'The buffalo likes it when you pet her neck.', 'When I was small, I climbed every tree on this farm!', 'Trees drink with their feet. That is why we pour water at the bottom.', 'Do you hear the birds? They wake up even before me.']; return l[Math.floor(Math.random() * l.length)]; }
  const lines = ['Your father planted the first palm saplings with his own hands three years ago. He would talk to them every evening.', 'Never cut a half-ripe bunch, babu. Wait until five or six fruitlets fall on the ground.', 'Close the mosambi valve for three weeks before the bahar. The tree must rest and then it flowers like a festival.', 'Rats love the palm bunches. A clean circle around the trunk keeps them away.', 'When the power comes at dawn, the motor must already be on the timer, or we lose the whole morning.', 'The buffalo gives more milk when she is fed green fodder.'];
  return lines[Math.floor(Math.random() * lines.length)];
}
function ramuluJobHtml() {
  const c = st().contracts.find(x => x.ramulu);
  return `<p>Ramulu works one day at a time for ₹${G.ECON.wage}. He starts at 8 AM, and you can watch him working in the orchard until 5 PM.</p>${c ? `<p class="ok">Today he is doing: <b>${G.JOBS[c.job].name}</b>.</p>` : ''}
   ${Object.entries(G.JOBS).map(([id, j]) => `<button class="wide" data-act="ramulujob:${id}" ${c ? 'disabled' : ''}>${j.name}<small>About ${j.perWorker} ${id === 'ffb' ? 'bunches' : 'trees'} a day</small></button>`).join('')}`;
}
function openDialog(title, html) { dialog = { title }; $('#dialog').innerHTML = `<div class="dlg"><div class="dh"><b>${esc(title)}</b><button data-act="closedlg">✕</button></div><div class="db">${html}</div></div>`; $('#dialog').classList.remove('hidden'); }
function setDialogBody(html) { const b = $('#dialog .db'); if (b) b.innerHTML = html; renderHud(); }
function closeDialog() { dialog = null; $('#dialog').classList.add('hidden'); renderUI(); }
function openPanel(id) { panel = id; renderPanel(); $('#panel').classList.remove('hidden'); }
function closePanel() { panel = null; $('#panel').classList.add('hidden'); renderUI(); }

const TABS = [['story', '📜 Story'], ['stickers', '🏷️ Stickers'], ['skills', '⭐ Skills'], ['overview', 'Overview'], ['trees', 'Trees'], ['fields', 'Fields'], ['water', 'Water'], ['store', 'Store'], ['market', 'Market'], ['labour', 'Labour'], ['jobs', 'Jobs'], ['finance', 'Finance'], ['diary', 'Diary'], ['custom', 'Customize'], ['system', 'Settings']];
function renderPanel() {
  if (!panel) return; const P = st(); let body = '';
  const tabs = kid() ? TABS.filter(x => ['story', 'stickers', 'store', 'system'].includes(x[0])) : TABS; if (!tabs.some(x => x[0] === panel)) panel = 'story';
  if (panel === 'story') body = storyTabHtml();
  else if (panel === 'stickers') body = `<h3>${SB.count()} of ${SB.STICKERS.length} stickers</h3><div class="album">${SB.STICKERS.map((k, i) => `<div class="stk ${SB.got(k.id) ? 'got' : ''}" style="--r:${((i * 7) % 9) - 4}deg"><span>${k.icon}</span><b>${k.name}</b><small>${k.how}${SB.got(k.id) ? '' : ` · ${SB.progress(k)}/${k.n}`}</small></div>`).join('')}</div>`;
  else if (panel === 'skills') body = skillsHtml();
  else if (panel === 'overview') {
    const fc = G.forecast(5), ripeP = P.palms.reduce((a, p) => a + p.ripe.length, 0), harvM = P.mos.filter(G.mosCanHarvest).length;
    const dryM = P.mos.filter(t => t.moisture < 0.3).length, dryP = P.palms.filter(p => p.moisture < 0.3).length;
    body = `<h3>${esc(P.name)} · ${G.fmtDate(G.day())}</h3>
    <div class="grid"><div><b>Today</b><br>${P.weather.cond}, ${P.weather.tMin.toFixed(0)}–${P.weather.tMax.toFixed(0)}°C, rain ${P.weather.rain.toFixed(0)} mm, ET₀ ${G.et0Today().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${fc.map(w => `${G.fmtDate(w.day).slice(0, 3)}: ${w.cond} ${w.tMax.toFixed(0)}°`).join('<br>')}</div>
    <div><b>To do</b><br>${harvM ? `${harvM} mosambi trees ready to pick<br>` : ''}${ripeP ? `${ripeP} ripe palm bunches<br>` : ''}${dryM ? `<span class="warn">${dryM} mosambi trees dry</span><br>` : ''}${dryP ? `<span class="warn">${dryP} palms dry</span><br>` : ''}${P.plots.filter(p => p.stage === 'Ready' && p.owner !== 'nbr').length ? 'Field crop ready to harvest<br>' : ''}${G.inv('ffb') > 1 ? `<span class="warn">${G.inv('ffb').toFixed(0)} kg FFB waiting – sell today</span><br>` : ''}${P.milked !== G.day() ? 'Milk the buffalo<br>' : ''}${P.jobs.filter(j => j.taken).map(j => `Job: ${esc(j.title)}<br>`).join('')}${P.player.food < 30 ? 'You are hungry – eat<br>' : ''}</div>
    <div><b>Money</b><br>Cash ₹${rs(P.cash)}<br>KCC loan ₹${rs(P.loan)}<br>Net ₹${rs(P.cash - P.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${rs(P.stats.mosKg)} kg · FFB ${rs(P.stats.ffbKg)} kg · field crops ${rs(P.stats.cropKg)} kg · sales ₹${rs(P.stats.revenue)} · jobs ${P.stats.jobs || 0}</p>
    <button data-act="help">How to play</button>`;
  } else if (panel === 'trees') {
    const avg = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length;
    const stages = G.MSTAGE.map((n, i) => `${n}: ${P.mos.filter(t => t.stage === i).length}`).join(' · ');
    body = `<h3>Mosambi – 300 trees</h3><p>Health ${avg(P.mos, t => t.health).toFixed(0)}% · soil water ${pct(avg(P.mos, t => t.moisture))} · ${stages}<br>Fruit on trees: ${rs(P.mos.reduce((a, t) => a + (G.mosHasFruit(t) ? t.fruits : 0), 0))} · expected ${rs(P.mos.reduce((a, t) => a + (G.mosHasFruit(t) ? G.mosExpectedKg(t) : 0), 0))} kg<br>Psylla in ${P.mos.filter(t => t.psylla > 5).length} trees · canker ${P.mos.filter(t => t.canker > 5).length} · weedy basins ${P.mos.filter(t => t.weeds > 50).length}</p>
    <h3>Oil palm – ${P.palms.length} palms</h3><p>Health ${avg(P.palms, p => p.health).toFixed(0)}% · soil water ${pct(avg(P.palms, p => p.moisture))}<br>Ripe bunches ${P.palms.reduce((a, p) => a + p.ripe.length, 0)} · developing ${P.palms.reduce((a, p) => a + p.bunches.length, 0)} · lost ${P.palms.reduce((a, p) => a + p.lost, 0)}<br>Beetle in ${P.palms.filter(p => p.beetle > 5).length} palms · weedy circles ${P.palms.filter(p => p.weeds > 50).length}</p>`;
  } else if (panel === 'fields') {
    body = `<p>Canal: ${G.canalSeason() ? (G.canalFlowing() ? '<b class="ok">flowing today</b> (your warabandi turn)' : 'flowing on alternate days – not today') : 'closed this month'} · Lease rent ₹${rs(G.ECON.leaseRentPerAcre * 6)}/year, paid Jan & Jul.</p>${P.plots.filter(p => p.owner !== 'nbr').map(p => `<div class="card"><b>${p.name}</b> · ${p.stage}${CROPS[p.crop] ? ` – ${CROPS[p.crop].name} ${pct(p.growth)}` : ''}<br>Ploughed ${pct(G.tilledFrac(p))} · sown ${pct(G.sownFrac(p))} · water ${bar(p.moisture, 1, 'blue')} weeds ${p.weeds.toFixed(0)}%</div>`).join('')}`;
  } else if (panel === 'water') {
    body = ['palm', 'mos'].map(k => `<h3>${G.BOREWELLS[k].name}</h3>${pumpHtml(k)}`).join('') + `<p class="small">${P.upgrades.solar ? 'Solar panels: pumps also run 9 AM–4 PM during power cuts.' : 'Tip: solar panels (Customize) keep pumps running during power cuts.'} Pumps are switched on and off at the pump houses themselves.</p>`;
  } else if (panel === 'store') {
    const cats = {}; for (const [id, q] of Object.entries(P.inv)) { const it = ITEMS[id]; if (!it || q < 0.005) continue; (cats[it.cat] = cats[it.cat] || []).push(`${it.name}: <b>${q.toFixed(q < 10 ? 2 : 0)} ${it.unit}</b>`); }
    body = Object.entries(cats).map(([c, l]) => `<h3>${c}</h3><p>${l.join('<br>')}</p>`).join('') + `<h3>Carried</h3><p>Water can ${carryLabel('can')} · Fertilizer bag ${carryLabel('bag')} · Seed bag ${carryLabel('seedbag')}${P.tools.sprayer ? ' · Sprayer ' + carryLabel('sprayer') : ''}</p><h3>Trailer</h3><p>${Object.entries(P.cargo).filter(([, q]) => q > 0).map(([id, q]) => `${ITEMS[id].name} ${q.toFixed(0)} kg`).join('<br>') || 'empty'}</p>`;
  } else if (panel === 'market') {
    body = `<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) – or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${G.PRODUCE().map(id => { const q = G.inv(id); return `<tr><td>${ITEMS[id].name}</td><td>₹${G.priceOf(id).toFixed(1)}</td><td>${q.toFixed(0)}</td><td>${q >= 1 ? `<button data-act="sellgate:${id}">Trader ₹${rs(G.sellQuote(id, q, false).net)}</button>` : ''}</td></tr>`; }).join('')}</table>`;
  } else if (panel === 'labour') {
    body = `<p>Daily wage ₹${G.ECON.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(G.JOBS).map(([id, j]) => `<option value="${id}">${j.name} (${j.perWorker}/worker/day)</option>`).join('')}</select>
    ${stepper('hn')} workers ${stepper('hd')} days <button class="primary" data-act="hire">Hire · <b id="hirecost">₹${rs(qty.hn * qty.hd * G.ECON.wage)}</b></button></div>
    <h3>Active contracts</h3>${P.contracts.length ? P.contracts.map(c => `<p>${G.JOBS[c.job].name}: ${c.workers} workers, ${c.days} day(s) left</p>`).join('') : '<p>None.</p>'}`;
  } else if (panel === 'jobs') body = jobsHtml();
  else if (panel === 'finance') {
    const months = Object.entries(P.monthly).sort((a, b) => a[0] - b[0]).slice(-12), mx = Math.max(1, ...months.map(([, r]) => Math.max(r.rev, r.cost)));
    body = `<div class="grid"><div><b>Cash</b><br>₹${rs(P.cash)}</div><div><b>KCC loan (7%)</b><br>₹${rs(P.loan)}</div>
     <div><b>Bank</b><br><input type="range" id="loanamt" min="10000" max="300000" step="10000" value="50000"><div id="loanout"><b>₹50,000</b><small>slide to choose an amount</small></div><button data-act="loango">Borrow</button><button class="primary" data-act="repaygo">Repay</button><button data-act="repay:${Math.ceil(P.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(P.byEnt).map(([e, v]) => `<tr><td>${e}</td><td>₹${rs(v.rev)}</td><td>₹${rs(v.cost)}</td><td>₹${rs(v.rev - v.cost)}</td></tr>`).join('')}</table>
     <h3>Cash flow by month</h3><div class="chart">${months.map(([k, r]) => `<div class="col"><i class="rev" style="height:${(r.rev / mx) * 100}%"></i><i class="cost" style="height:${(r.cost / mx) * 100}%"></i><span>${G.MONTHS[k % 12]}</span></div>`).join('')}</div>
     <h3>Ledger</h3><table class="small">${P.ledger.slice(0, 40).map(l => `<tr><td>${G.fmtDate(l.d).slice(4)}</td><td>${esc(l.desc)}</td><td class="${l.a < 0 ? 'neg' : 'pos'}">₹${rs(l.a)}</td></tr>`).join('')}</table>`;
  } else if (panel === 'diary') {
    body = P.journal.slice(0, 80).map(j => `<p class="j l${j.level}"><small>${G.fmtDate(j.d).slice(4)} ${j.t}</small><br>${esc(j.text)}</p>`).join('');
  } else if (panel === 'custom') {
    body = `<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${wardrobeHtml()}
    <h3>Farmhouse colour (₹9,000)</h3><div class="row">${WALL_COLORS.map((c, i) => `<button class="swatch big ${P.custom.walls === i ? 'on' : ''}" style="background:${hex(c)}" data-act="housepaint:${i}"></button>`).join('')}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${esc(P.custom.sign || P.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (₹6,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${P.upgrades.solar ? 'disabled' : ''}>☀️ Solar panels for both pumps – ₹1,85,000 after PM-KUSUM subsidy<small>${P.upgrades.solar ? 'Installed' : 'Pumps keep running 9 AM–4 PM during power cuts'}</small></button>`;
  } else if (panel === 'system') {
    const slot = i => { const r = localStorage.getItem(SAVE_KEY(i)); if (!r) return 'empty'; try { const s = JSON.parse(r); return `${esc(s.name)} – ${G.fmtDate(Math.floor(s.min / 1440))}`; } catch { return '?'; } };
    body = `<h3>Save / Load</h3>${[1, 2, 3].map(i => `<div class="row">Slot ${i}: ${slot(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(SAVE_KEY(i)) ? `<button data-act="loadslot:${i}">Load</button>` : ''}</div>`).join('')}<div class="row">Autosave: ${slot(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Music & sound</h3><div class="row"><button class="${settings.music ? 'on' : ''}" data-act="audio:music">🎵 Music ${settings.music ? 'ON' : 'OFF'}</button> volume <input type="range" min="0" max="1" step="0.05" value="${settings.musicVol}" data-set="musicVol"></div>
    <div class="row"><button class="${settings.sfx ? 'on' : ''}" data-act="audio:sfx">🔊 Sounds ${settings.sfx ? 'ON' : 'OFF'}</button> volume <input type="range" min="0" max="1" step="0.05" value="${settings.sfxVol}" data-set="sfxVol"></div>
    <p class="small">The 🔊 button at the top of the screen also switches music and sounds: all on → music off → everything off.</p>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Play</h3><div class="row">Hands-on work <button class="${settings.mini ? 'on' : ''}" data-act="mini">${settings.mini ? '🎯 Mini-games' : '⏱ Automatic'}</button> Yellow arrows <button class="${settings.guide ? 'on' : ''}" data-act="guide">${settings.guide ? 'ON' : 'OFF'}</button></div>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">−</button> ${settings.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Tractor controls <button data-act="tctl">${settings.tctl === 'wheel' ? 'Steering wheel + pedals' : 'Joystick'}</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">−</button> ${Math.round(settings.ui * 100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${['Low', 'Medium', 'High'].map((q, i) => `<button class="${settings.quality === i ? 'on' : ''}" data-act="quality:${i}">${q}</button>`).join('')}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`;
  }
  $('#panel').innerHTML = `<div class="ph"><div class="tabs">${tabs.map(([id, n]) => `<button class="${panel === id ? 'on' : ''}" data-act="tab:${id}">${n}</button>`).join('')}</div><button data-act="close">✕</button></div><div class="pb">${body}</div>`;
}
function refreshStoreVisuals() {
  if (!W.ffbHeap) return;
  const f = G.inv('ffb') + G.inv('ffb_low'); W.ffbHeap.visible = f > 1; W.ffbHeap.scale.set(Math.min(2.5, 0.5 + f / 800), Math.min(1.5, 0.3 + f / 1500), Math.min(2.5, 0.5 + f / 800));
  const m = G.inv('mosambi_a') + G.inv('mosambi_b') + G.inv('mosambi_c'); W.fruitCrates.children.forEach((c, i) => (c.visible = m > i * 60));
  const gr = ['paddy', 'maize', 'groundnut', 'cotton', 'tomato'].reduce((a, id) => a + G.inv(id), 0); W.grainBags.children.forEach((c, i) => (c.visible = gr > i * 100));
  const cargo = W.tractor.userData.impl.trailer.userData.cargo, ck = G.cargoKg(); cargo.visible = ck > 1; cargo.scale.set(1, 0.3 + Math.min(1.2, ck / 2000), 1.4);
}
