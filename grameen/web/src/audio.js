// GRAMEEN audio: procedural Telangana-folk-inspired music (raga Mohanam flute over a
// tanpura-style drone and dappu / dolak rhythm) plus synthesized farm sounds.
// Optional real recordings: put music/day.mp3, music/evening.mp3, music/night.mp3 next to index.html
// and they are used instead of the generated music.

let ctx = null, master, musicBus, sfxBus, noiseBuf;
const A = { musicVol: 0.55, sfxVol: 0.8, on: true, mood: 'day', files: {}, fileEl: null, started: false };
export const audioSettings = A;

export function initAudio(settings) {
  Object.assign(A, { musicVol: settings.musicVol ?? 0.55, sfxVol: settings.sfxVol ?? 0.8, on: settings.music ?? true });
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.connect(ctx.destination);
  const comp = ctx.createDynamicsCompressor(); comp.connect(master);
  musicBus = ctx.createGain(); musicBus.connect(comp); sfxBus = ctx.createGain(); sfxBus.connect(comp);
  // small room reverb for the music
  const conv = ctx.createConvolver(), len = ctx.sampleRate * 1.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  conv.buffer = ir; A.rev = ctx.createGain(); A.rev.gain.value = 0.28; A.rev.connect(conv); conv.connect(musicBus);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  applyVolumes();
  probeFiles();
  setInterval(schedule, 90);
  startLoops();
}
export function resumeAudio() { if (ctx && ctx.state !== 'running') ctx.resume(); }
export function applyVolumes() {
  if (!ctx) return;
  musicBus.gain.setTargetAtTime(A.on ? A.musicVol * 0.9 : 0, ctx.currentTime, 0.3);
  sfxBus.gain.setTargetAtTime(A.sfxVol, ctx.currentTime, 0.1);
  if (A.fileEl) A.fileEl.volume = A.on ? A.musicVol : 0;
}
function probeFiles() {
  for (const m of ['day', 'evening', 'night']) {
    const el = new Audio(); el.preload = 'auto'; el.loop = true; el.src = `music/${m}.mp3`;
    el.addEventListener('canplaythrough', () => { A.files[m] = el; }, { once: true });
    el.addEventListener('error', () => {}, { once: true });
  }
}
export function setMood(m) {
  if (m === A.mood && A.started) return; A.mood = m; A.started = true;
  if (A.fileEl) { A.fileEl.pause(); A.fileEl = null; }
  const f = A.files[m]; if (f) { A.fileEl = f; f.currentTime = 0; f.volume = A.on ? A.musicVol : 0; f.play().catch(() => {}); }
}

/* ------------------------------------------------------------------ music generator */
const SA = 146.83; // D3
const MOHANAM = [0, 2, 4, 7, 9]; // Sa Ri Ga Pa Dha
const hz = semis => SA * Math.pow(2, semis / 12);
let nextBeat = 0, beat = 0, phrase = [], phraseIdx = 0, deg = 7, drone = null;
const BPM = { day: 100, evening: 84, night: 64, festival: 118 };
function schedule() {
  if (!ctx || ctx.state !== 'running' || !A.on || A.fileEl) return;
  const spb = 60 / BPM[A.mood] / 2; // eighth notes
  if (nextBeat < ctx.currentTime) nextBeat = ctx.currentTime + 0.05;
  if (!drone) startDrone();
  while (nextBeat < ctx.currentTime + 0.3) { playStep(beat, nextBeat, spb); nextBeat += spb; beat = (beat + 1) % 16; }
}
function startDrone() {
  drone = [];
  for (const [f, g] of [[SA / 2, 0.05], [SA * 0.75, 0.03], [SA, 0.035]]) {
    const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), gn = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = 3;
    lfo.frequency.value = 0.07 + Math.random() * 0.05; lg.gain.value = 300; lfo.connect(lg); lg.connect(lp.frequency);
    gn.gain.value = g; o.connect(lp); lp.connect(gn); gn.connect(musicBus); gn.connect(A.rev); o.start(); lfo.start(); drone.push(gn);
  }
}
function playStep(b, t, spb) {
  const m = A.mood, night = m === 'night';
  // drone breathes with the mood
  if (drone && b === 0) drone.forEach((g, i) => g.gain.setTargetAtTime((night ? 0.6 : 1) * [0.05, 0.03, 0.035][i], t, 1));
  // percussion: dappu (deep frame drum) + dolak slaps, 8-beat (Adi-like) cycle
  if (!night) {
    const strong = [0, 3, 6, 8, 11, 14], light = [2, 5, 7, 10, 13, 15];
    if (strong.includes(b)) drum(t, b === 0 || b === 8 ? 1 : 0.7);
    if (light.includes(b) && (m !== 'evening' || b % 4 === 2)) slap(t, 0.35 + Math.random() * 0.2);
    if (m === 'festival' && b % 2 === 1) slap(t, 0.2);
  } else if (b === 0) drum(t, 0.35);
  // flute melody in Mohanam
  if (phraseIdx >= phrase.length) newPhrase();
  const n = phrase[phraseIdx++];
  if (n && n.on) flute(t, hz(n.s + 12), spb * n.len * 0.95, night ? 0.09 : 0.13, n.glide);
}
function newPhrase() {
  phrase = []; const len = 16; let i = 0;
  const rest = Math.random() < (A.mood === 'night' ? 0.45 : 0.2);
  while (i < len) {
    const l = [1, 1, 2, 2, 3, 4][Math.floor(Math.random() * 6)];
    if (rest && i > 8) { phrase.push({ on: false }); i++; continue; }
    // random walk over the scale, favouring Sa and Pa as resting notes
    const step = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
    deg = Math.max(-5, Math.min(14, deg + step));
    const oct = Math.floor(deg / 5), s = MOHANAM[((deg % 5) + 5) % 5] + oct * 12;
    phrase.push({ on: true, s, len: l, glide: Math.random() < 0.25 });
    for (let k = 1; k < l; k++) phrase.push(null);
    i += l;
  }
  phrase = phrase.slice(0, len); phraseIdx = 0;
  if (Math.random() < 0.3) deg = 7;
}
function flute(t, f, dur, vol, glide) {
  const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
  o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2;
  if (glide) { o.frequency.setValueAtTime(f * 0.94, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.12); }
  vib.frequency.value = 5.2; vg.gain.value = f * 0.012; vib.connect(vg); vg.connect(o.frequency);
  const g2 = ctx.createGain(); g2.gain.value = 0.12; o2.connect(g2); g2.connect(g);
  // breath noise
  const n = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain(); n.buffer = noiseBuf; nf.type = 'bandpass'; nf.frequency.value = f * 2; nf.Q.value = 2; ng.gain.value = 0.05; n.connect(nf); nf.connect(ng); ng.connect(g);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.06); g.gain.setTargetAtTime(vol * 0.8, t + 0.1, 0.2); g.gain.setTargetAtTime(0, t + dur, 0.08);
  o.connect(g); g.connect(musicBus); g.connect(A.rev);
  for (const x of [o, o2, vib, n]) { x.start(t); x.stop(t + dur + 0.5); }
}
function drum(t, v) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.18);
  g.gain.setValueAtTime(0.5 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35); o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.4);
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), ng = ctx.createGain(); n.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = 900; ng.gain.setValueAtTime(0.18 * v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  n.connect(f); f.connect(ng); ng.connect(musicBus); n.start(t, Math.random()); n.stop(t + 0.1);
}
function slap(t, v) {
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = 2200 + Math.random() * 600; f.Q.value = 1.4;
  g.gain.setValueAtTime(0.35 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07); n.connect(f); f.connect(g); g.connect(musicBus); n.start(t, Math.random()); n.stop(t + 0.09);
}

/* ------------------------------------------------------------------ sound effects */
function burst(freq, q, dur, vol, type = 'bandpass', t = ctx.currentTime) {
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); n.connect(f); f.connect(g); g.connect(sfxBus); n.start(t, Math.random()); n.stop(t + dur + 0.05);
}
function tone(f0, f1, dur, vol, type = 'sine', t = ctx.currentTime) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  step(soft) { if (!ctx) return; burst(soft ? 500 : 900, 0.8, 0.07, 0.07); },
  hoe() { if (!ctx) return; tone(180, 60, 0.15, 0.25, 'triangle'); burst(700, 0.7, 0.18, 0.25); },
  cut() { if (!ctx) return; burst(3500, 1.5, 0.14, 0.18, 'highpass'); burst(1500, 1, 0.1, 0.1); },
  chop() { if (!ctx) return; tone(220, 90, 0.1, 0.3, 'square'); burst(1200, 1, 0.2, 0.2); },
  thud() { if (!ctx) return; tone(120, 40, 0.3, 0.4); burst(300, 0.7, 0.3, 0.2, 'lowpass'); },
  pour() { if (!ctx) return; for (let i = 0; i < 6; i++) burst(800 + Math.random() * 1500, 3, 0.25, 0.08, 'bandpass', ctx.currentTime + i * 0.12); },
  spray() { if (!ctx) return; burst(5000, 0.5, 0.6, 0.12, 'highpass'); },
  pick() { if (!ctx) return; tone(500, 300, 0.06, 0.12, 'triangle'); burst(1500, 2, 0.05, 0.08); },
  coin() { if (!ctx) return; tone(1320, 1320, 0.12, 0.15, 'square'); tone(1980, 1980, 0.25, 0.12, 'square', ctx.currentTime + 0.08); },
  click() { if (!ctx) return; tone(900, 700, 0.04, 0.08, 'triangle'); },
  sow() { if (!ctx) return; for (let i = 0; i < 5; i++) burst(4000, 2, 0.05, 0.06, 'bandpass', ctx.currentTime + i * 0.06); },
  switch() { if (!ctx) return; tone(300, 280, 0.05, 0.3, 'square'); burst(2000, 1, 0.05, 0.2); },
  pop() { if (!ctx) return; tone(420, 900, 0.09, 0.14, 'sine'); },
  hop() { if (!ctx) return; tone(260, 620, 0.16, 0.12, 'sine'); },
  win() { if (!ctx) return; [0, 4, 7, 12].forEach((n, i) => tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.22, 0.1, 'triangle', ctx.currentTime + i * 0.085)); },
  talk() { if (!ctx) return; const f = 190 + Math.random() * 120; tone(f, f * 0.9, 0.05, 0.03, 'triangle'); },
  squirt() { if (!ctx) return; burst(2600, 1.2, 0.16, 0.12, 'highpass'); },
  bark() { if (!ctx) return; for (const d of [0, 0.22]) { tone(420, 180, 0.11, 0.22, 'sawtooth', ctx.currentTime + d); burst(900, 1, 0.08, 0.12, 'bandpass', ctx.currentTime + d); } },
  bad() { if (!ctx) return; tone(300, 180, 0.25, 0.15, 'sawtooth'); },
  moo() { if (!ctx) return; const t = ctx.currentTime; const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.linearRampToValueAtTime(150, t + 0.4); o.frequency.linearRampToValueAtTime(100, t + 1.2); f.type = 'lowpass'; f.frequency.value = 600; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.2); g.gain.linearRampToValueAtTime(0, t + 1.3); o.connect(f); f.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 1.4); },
};

/* ------------------------------------------------------------------ continuous loops: engine, pump, rain, birds, crickets */
const L = {};
function loopNoise(freq, type, q) { const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7; const g = ctx.createGain(); g.gain.value = 0; n.connect(f); f.connect(g); g.connect(sfxBus); n.start(); return { g, f }; }
function startLoops() {
  // engine: two detuned saws through a lowpass, pitch follows rpm
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), am = ctx.createOscillator(), ag = ctx.createGain();
  o1.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0;
  am.frequency.value = 14; ag.gain.value = 0.4; am.connect(ag); const amG = ctx.createGain(); amG.gain.value = 0.6; ag.connect(amG.gain);
  o1.connect(f); o2.connect(f); f.connect(amG); amG.connect(g); g.connect(sfxBus); o1.start(); o2.start(); am.start();
  L.engine = { o1, o2, g, am };
  const ph = ctx.createOscillator(), pg = ctx.createGain(); ph.type = 'sawtooth'; ph.frequency.value = 100; const pf = ctx.createBiquadFilter(); pf.type = 'lowpass'; pf.frequency.value = 300; pg.gain.value = 0; ph.connect(pf); pf.connect(pg); pg.connect(sfxBus); ph.start(); L.pump = { g: pg };
  L.rain = loopNoise(1200, 'lowpass'); L.wind = loopNoise(400, 'lowpass');
}
export function updateLoops(s) {
  if (!ctx || !L.engine) return; const t = ctx.currentTime;
  const e = L.engine, rpm = s.engine ? 0.35 + Math.min(1, Math.abs(s.speed) / 8) * 0.65 + (s.load ? 0.15 : 0) : 0;
  e.o1.frequency.setTargetAtTime(38 + rpm * 55, t, 0.2); e.o2.frequency.setTargetAtTime(38.6 + rpm * 55, t, 0.2); e.am.frequency.setTargetAtTime(9 + rpm * 16, t, 0.2);
  e.g.gain.setTargetAtTime(s.engine ? 0.09 + rpm * 0.08 : 0, t, 0.25);
  L.pump.g.gain.setTargetAtTime(s.pump * 0.05, t, 0.4);
  L.rain.g.gain.setTargetAtTime(s.rain ? 0.22 : 0, t, 1);
  L.wind.g.gain.setTargetAtTime(0.015 + s.wind * 0.06, t, 1);
  // birds in the day, crickets and frogs at night, an occasional cow
  if (s.outdoors && Math.random() < (s.day ? 0.04 : 0.08)) {
    if (s.day) { const b = 2200 + Math.random() * 1800, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone(b, b * (0.7 + Math.random() * 0.6), 0.08 + Math.random() * 0.06, 0.03, 'sine', t + i * 0.11); }
    else { for (let i = 0; i < 6; i++) tone(4300, 4200, 0.025, 0.012, 'sine', t + i * 0.045); if (Math.random() < 0.15) tone(300, 200, 0.12, 0.03, 'sine', t + 0.4); }
  }
  if (s.nearCattle && Math.random() < 0.002) sfx.moo();
}
