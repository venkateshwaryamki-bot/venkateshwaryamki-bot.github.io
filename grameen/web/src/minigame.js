// GRAMEEN hands-on work: instead of waiting for a bar, the player does the job. Four small games cover every task:
//   pick   – tap the ripe fruit, leave the green ones
//   swing  – tap when the marker is in the green; every tap is one stroke of the tool
//   hold   – hold to pour, let go inside the band
//   rhythm – tap left and right in turn (milking, sowing, turning a wheel)
// Each returns 1–3 stars. Nobody fails: a missed tap only costs a star.
const $ = s => document.querySelector(s);
export const GAME_OF = { pick: 'pick', pole: 'swing', hoe: 'swing', sickle: 'swing', feed: 'swing', can: 'hold', sprayer: 'hold', bag: 'rhythm', seedbag: 'rhythm', milk: 'rhythm', turn: 'rhythm' };
const HINT = { pick: 'Tap the ripe yellow fruit. Leave the green ones!', swing: 'Tap when the marker is in the green', hold: 'Hold to pour – let go in the green band', rhythm: 'Tap left, right, left, right!' };
const KIDHINT = { pick: 'Tap the yellow fruit!', swing: 'Tap on GREEN!', hold: 'Hold… and let go on GREEN!', rhythm: 'Left! Right! Left! Right!' };
let g = null;
export const active = () => g;

/** cb: {onStroke(quality), onDone(stars), onCancel()} */
export function start(kind, label, icon, easy, cb) {
  g = { kind, cb, t: 0, easy, score: 0, max: 0, done: false, stroke: -1, held: false, fill: 0, side: 0, n: 0, combo: 0 };
  const el = $('#mini'); el.classList.remove('hidden'); el.className = `mg-${kind}`;
  const head = `<div class="mg-head"><span class="mg-ic">${icon}</span><div><b>${label}</b><small>${(easy ? KIDHINT : HINT)[kind]}</small></div><button class="mg-x" data-mg="x" aria-label="Stop">✕</button></div>`;
  if (kind === 'pick') {
    g.total = easy ? 6 : 9; g.green = easy ? 2 : 4; g.max = g.total; const spots = [];
    const all = Array.from({ length: g.total + g.green }, (_, i) => i >= g.total).sort(() => Math.random() - 0.5);
    for (let i = 0; i < all.length; i++) { let x, y, k = 0; do { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()); x = 50 + Math.cos(a) * r * 41; y = 50 + Math.sin(a) * r * 36; } while (k++ < 60 && spots.some(s => Math.hypot((s[0] - x) * 1.7, s[1] - y) < 22)); spots.push([x, y]); }
    el.innerHTML = head + `<div class="mg-tree">${all.map((gr, i) => `<button class="mg-fruit ${gr ? 'green' : ''}" data-mg="f${i}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;animation-delay:${i * 0.035}s"><i></i></button>`).join('')}</div>`;
  } else if (kind === 'swing') { g.need = 3; g.max = 3; g.w = easy ? 0.36 : 0.22; g.c = 0.5; g.speed = easy ? 0.62 : 0.95; el.innerHTML = head + `<div class="mg-track"><i class="zone" style="left:${(g.c - g.w / 2) * 100}%;width:${g.w * 100}%"></i><i class="mark"></i></div><div class="mg-pips">${'<i></i>'.repeat(3)}</div><button class="mg-big" data-mg="tap">${icon}<small>TAP</small></button>`; }
  else if (kind === 'hold') { g.max = 1; g.lo = easy ? 0.6 : 0.72; g.hi = easy ? 0.97 : 0.92; el.innerHTML = head + `<div class="mg-tank"><i class="water"></i><i class="band" style="bottom:${g.lo * 100}%;height:${(g.hi - g.lo) * 100}%"></i></div><button class="mg-big" data-mg="hold">${icon}<small>HOLD</small></button>`; }
  else { g.need = easy ? 8 : 12; g.max = g.need; el.innerHTML = head + `<div class="mg-lr"><button class="mg-side next" data-mg="L">👈</button><div class="mg-ring"><b>0</b><small>/ ${g.need}</small></div><button class="mg-side" data-mg="R">👉</button></div>`; }
}
function say(text, cls, at) { const el = document.createElement('div'); el.className = `mg-say ${cls}`; el.textContent = text; (at || $('#mini')).appendChild(el); setTimeout(() => el.remove(), 700); }
const PRAISE = ['Super!', 'Bagundi!', 'Shabash!', 'Perfect!'];
function finish(frac) {
  if (g.done) return; g.done = true; const stars = frac > 0.84 ? 3 : frac > 0.5 ? 2 : 1, cb = g.cb, me = g;
  const el = $('#mini'); const s = document.createElement('div'); s.className = 'mg-stars'; s.innerHTML = [1, 2, 3].map(i => `<i class="${i <= stars ? 'on' : ''}" style="animation-delay:${i * 0.12}s">★</i>`).join(''); el.appendChild(s);
  setTimeout(() => { if (g === me) stop(); cb.onDone(stars); }, 650);
}
export function stop() { g = null; const el = $('#mini'); el.classList.add('hidden'); el.innerHTML = ''; }
export function press(id, btn) {
  if (!g || g.done) return; if (id === 'x') { const cb = g.cb; stop(); cb.onCancel(); return; }
  if (g.kind === 'pick' && id[0] === 'f') {
    if (btn.classList.contains('got')) return;
    if (btn.classList.contains('green')) { btn.classList.remove('no'); void btn.offsetWidth; btn.classList.add('no'); g.score -= 0.5; say(g.easy ? 'Not ripe yet!' : 'Unripe', 'miss'); g.cb.onStroke(0, btn); return; }
    btn.classList.add('got'); g.n++; g.score++; g.cb.onStroke(2, btn); if (g.n >= g.total) finish(g.score / g.max);
  } else if (g.kind === 'swing') {
    if (g.stroke >= 0) return; const d = Math.abs(g.pos - g.c), good = d <= g.w / 2, perfect = d <= g.w / 5; g.score += perfect ? 1 : good ? 0.8 : 0.3; g.stroke = 0; g.q = perfect ? 2 : good ? 1 : 0;
    const pip = document.querySelectorAll('.mg-pips i')[g.n++]; if (pip) pip.className = ['ok', 'good', 'perf'][g.q]; say(perfect ? PRAISE[Math.floor(Math.random() * 4)] : good ? 'Good!' : g.easy ? 'Nice try!' : 'Glancing cut', perfect ? 'perf' : good ? 'good' : 'miss');
  } else if (g.kind === 'hold') { g.held = true; }
  else if (id === 'L' || id === 'R') {
    const right = (id === 'L') === (g.side === 0); if (right) { g.score++; g.n++; g.side ^= 1; g.cb.onStroke(1, btn); } else { g.score -= 0.35; say('Other hand!', 'miss'); }
    const r = document.querySelector('.mg-ring'); if (r) { r.querySelector('b').textContent = g.n; r.style.setProperty('--p', g.n / g.need); r.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], 160); }
    document.querySelectorAll('.mg-side').forEach((b, i) => b.classList.toggle('next', i === g.side)); if (g.n >= g.need) finish(g.score / g.max);
  }
}
export function release() {
  if (!g || g.done || g.kind !== 'hold' || !g.held) return; g.held = false; if (g.fill < 0.12) return;
  const f = g.fill; finish(f >= g.lo && f <= g.hi ? 1 : f > g.lo - 0.2 ? 0.7 : 0.4); say(f >= g.lo && f <= g.hi ? PRAISE[Math.floor(Math.random() * 4)] : f < g.lo ? 'A little short' : 'A bit too much', f >= g.lo && f <= g.hi ? 'perf' : 'miss');
}
/** Returns the stroke phase 0..1 for the character animation, or null to let it run by itself. */
export function update(dt) {
  if (!g) return null; g.t += dt;
  if (g.kind === 'swing') {
    if (g.stroke >= 0) { const was = g.stroke; g.stroke += dt * 1.7; if (was < 0.2 && g.stroke >= 0.2) g.cb.onStroke(g.q); if (g.stroke >= 0.62) { g.stroke = -1; g.t = 0; if (g.n >= g.need) finish(g.score / g.max); } return Math.min(0.999, 0.42 + Math.max(0, g.stroke)); }
    if (g.done) return 0.9; g.pos = 0.5 - 0.5 * Math.cos(g.t * g.speed * Math.PI * 1.35 + 0.4); const m = document.querySelector('.mark'); if (m) m.style.left = g.pos * 100 + '%';
    return Math.min(0.42, 0.05 + g.t * 0.8);
  }
  if (g.kind === 'hold') { if (g.held && !g.done) { g.fill = Math.min(1, g.fill + dt * (g.easy ? 0.4 : 0.55)); const w = document.querySelector('.water'); if (w) w.style.height = g.fill * 100 + '%'; g.cb.onPour && g.cb.onPour(); if (g.fill >= 1) release(); } return g.held ? 0.5 : g.done ? 0.95 : 0.06; }
  return null;
}
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-mg]'); if (!b) return; e.preventDefault(); e.stopPropagation(); press(b.dataset.mg, b); }, true);
for (const ev of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(ev, release);
export function key(code) { if (!g) return false; if (g.kind === 'swing' && (code === 'Space' || code === 'KeyE')) press('tap'); else if (g.kind === 'hold' && (code === 'Space' || code === 'KeyE')) press('hold'); else if (g.kind === 'rhythm' && (code === 'ArrowLeft' || code === 'ArrowRight')) press(code === 'ArrowLeft' ? 'L' : 'R', null); else if (code === 'Escape') press('x'); else return false; return true; }
