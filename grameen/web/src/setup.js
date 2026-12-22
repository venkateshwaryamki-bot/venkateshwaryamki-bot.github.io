// GRAMEEN new-farm setup: three friendly cards with a live character instead of a form.
import * as THREE from 'three';
import { makePerson, setLook, animate, emote } from './chars.js';
const $ = s => document.querySelector(s);
export const setup = { who: 'ravi', kidName: '', farm: 'Grameen Farm', shirt: 0, tractor: 0, step: 0 };
let shirts = [], tractors = [], pv = null;
const KNAMES = ['Chinnu', 'Bunny', 'Ammulu', 'Pandu', 'Chitti', 'Sunny', 'Laddu', 'Bujji'];
const FARMS = ['Pacchani Polam', 'Bangaru Thota', 'Matti Bidda Farm', 'Sri Lakshmi Farms', 'Palamuru Green', 'Vennela Farm', 'Mosambi Mane', 'Appa\'s Farm'];
const hex = c => '#' + c.toString(16).padStart(6, '0'), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const WHO = [['ravi', '🧑🏽‍🌾', 'Ravi', 'The full farm: money, bank, machines'], ['boy', '👦🏽', 'Little farmer', 'Big buttons, short words, no worries'], ['girl', '👧🏽', 'Little farmer', 'Big buttons, short words, no worries']];
export function openSetup(sh, tr) { shirts = sh; tractors = tr; setup.step = 0; render(); }
export function setupHtml() {
  const s = setup, kid = s.who !== 'ravi', dots = `<div class="dots">${[0, 1, 2].map(i => `<i class="${i === s.step ? 'on' : ''}"></i>`).join('')}</div>`;
  const nav = `<div class="su-nav"><button data-act="${s.step ? 'su:step|-1' : 'menu'}">◀ Back</button>${dots}${s.step < 2 ? '<button class="primary jumbo" data-act="su:step|1">Next ▶</button>' : '<button class="primary jumbo" data-act="new">Start! 🌱</button>'}</div>`;
  const chips = (list, key) => `<div class="su-chips">${list.map(n => `<button class="${s[key] === n ? 'on' : ''}" data-act="su:${key}|${esc(n)}">${esc(n)}</button>`).join('')}</div>`;
  if (s.step === 0) return `<h2>Who are you?</h2><div class="su-who">${WHO.map(([id, ic, n, d]) => `<button class="${s.who === id ? 'on' : ''}" data-act="su:who|${id}"><span>${ic}</span><b>${n}</b><small>${d}</small></button>`).join('')}</div>${nav}`;
  if (s.step === 1) return `<h2>${kid ? 'What is your name?' : 'Name your farm'}</h2><div class="su-name"><input id="suname" data-su="${kid ? 'kidName' : 'farm'}" maxlength="${kid ? 14 : 24}" placeholder="${kid ? 'Your nickname' : 'Farm name'}" value="${esc(kid ? s.kidName : s.farm)}" autocomplete="off"><button data-act="su:dice|${kid ? 'kidName' : 'farm'}" class="dice" aria-label="Surprise me">🎲</button></div>${chips(kid ? KNAMES : FARMS, kid ? 'kidName' : 'farm')}${kid ? '<p class="small">A nickname is best. It stays on this phone.</p>' : ''}${nav}`;
  const sw = (list, key) => `<div class="row">${list.map((c, i) => `<button class="swatch big ${s[key] === i ? 'on' : ''}" style="background:${hex(c)}" data-act="su:${key}|${i}" aria-label="colour ${i + 1}"></button>`).join('')}</div>`;
  return `<h2>Pick your colours</h2><h3>👕 Shirt</h3>${sw(shirts, 'shirt')}<h3>🚜 Tractor</h3>${sw(tractors, 'tractor')}${nav}`;
}
function render() { $('#menu').innerHTML = `<div class="su-stage"><canvas id="pv"></canvas><div class="su-label"></div></div><div class="menucard setup">${setupHtml()}</div>`; preview(); label(); }
function label() { const l = $('.su-label'); if (l) l.textContent = setup.who === 'ravi' ? setup.farm : setup.kidName || 'Hello!'; }
export function setupInput(el) { const k = el.dataset.su; if (k) { setup[k] = el.value; label(); } }
export function setupAct(arg) {
  const i = arg.indexOf('|'), k = arg.slice(0, i), v = arg.slice(i + 1); let act = 'wave';
  if (k === 'step') { setup.step += +v; act = +v > 0 ? 'cheer' : 'wave'; if (setup.who !== 'ravi' && setup.step === 2 && !setup.kidName) setup.kidName = 'Chinnu'; }
  else if (k === 'dice') { const l = v === 'farm' ? FARMS : KNAMES; let n; do n = l[Math.floor(Math.random() * l.length)]; while (n === setup[v]); setup[v] = n; act = 'cheer'; }
  else setup[k] = k === 'shirt' || k === 'tractor' ? +v : v;
  if (k === 'step') render(); else { $('.setup').innerHTML = setupHtml(); label(); dress(); } if (pv) emote(pv.man, act, 1.3);
}
function preview() {
  closePreview(); const cv = $('#pv'); if (!cv) return; let r; try { r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch { return; }
  const w = cv.clientWidth || 260, h = cv.clientHeight || 300; r.setPixelRatio(Math.min(2, devicePixelRatio)); r.setSize(w, h, false); r.outputColorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, w / h, 0.1, 50); sc.add(new THREE.HemisphereLight(0xfff4dc, 0x8a6a40, 2.2)); const d = new THREE.DirectionalLight(0xfff1d6, 2.6); d.position.set(2, 4, 4); sc.add(d);
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 0.16, 28), new THREE.MeshLambertMaterial({ color: 0x7a5432 })), grass = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.05, 28), new THREE.MeshLambertMaterial({ color: 0x6fae3c })); mound.position.y = -0.16; grass.position.y = -0.09; sc.add(mound, grass);
  pv = { r, sc, cam, man: null, who: null }; dress(); emote(pv.man, 'wave', 2); const me = pv;
  const tick = () => { if (pv !== me) return; const t = performance.now() / 1000; animate(me.man, 'idle', t); me.man.rotation.y = Math.sin(t * 0.6) * 0.45; const kd = me.who !== 'ravi'; me.cam.position.set(0, kd ? 1.05 : 1.35, kd ? 3.9 : 4.9); me.cam.lookAt(0, kd ? 0.68 : 0.98, 0); me.r.render(me.sc, me.cam); requestAnimationFrame(tick); }; tick();
}
function dress() {
  if (!pv) return; if (pv.who !== setup.who) { if (pv.man) pv.sc.remove(pv.man); pv.man = makePerson(setup.who === 'ravi' ? { lower: 0xfaf6ea, lowerIdx: 0, towelIdx: 1 } : { kid: setup.who, lower: 0x1f4e9e }); pv.sc.add(pv.man); pv.who = setup.who; }
  setLook(pv.man, { shirt: shirts[setup.shirt] });
}
export function closePreview() { if (!pv) return; const p = pv; pv = null; p.r.dispose(); p.r.forceContextLoss(); }
