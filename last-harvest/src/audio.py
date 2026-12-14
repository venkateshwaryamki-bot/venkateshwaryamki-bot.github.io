"""Original score + sound design for THE LAST HARVEST - EP01, synthesized from scratch.

Writes ../audio/score_sfx.wav (48 kHz stereo). All music is generated here
(no samples, no existing themes). Cue times come from timeline.json.
"""
import json, os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, "timeline.json")))
SR = 48000
TOTAL = TL["total"]
N = int(TOTAL * SR)
rs = np.random.default_rng(1)
L = np.zeros(N); R = np.zeros(N)
SC = TL["scenes"]; S = {int(k): v for k, v in SC.items()}
CUES = TL["cues"]
MUSIC_CUT = next(c["t"] for c in CUES if c["k"] == "music_cut")
DLG_PATH = os.path.join(HERE, "dialogue.json")
DLG = json.load(open(DLG_PATH)) if os.path.exists(DLG_PATH) else []
if DLG:  # with recorded dialogue: cut the music right after Shankar's last word
    MUSIC_CUT = max(MUSIC_CUT, DLG[-1]["t1"] + 0.05)


def cue_times(k):
    return [c for c in CUES if c["k"] == k]


def tt(n):
    return np.arange(n) / SR


def bandpass(x, lo, hi, soft=0.15):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo > 0: m *= 1 / (1 + (lo / np.maximum(f, 1e-3)) ** 4)
    if hi: m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))


def env_adsr(n, a, d, s_lvl, r):
    e = np.ones(n) * s_lvl
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    na = min(na, n); e[:na] = np.linspace(0, 1, na)
    nd = min(nd, n - na); e[na:na + nd] = np.linspace(1, s_lvl, nd)
    if nr > 0 and nr < n: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def add(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i]
    gl = gain * np.sqrt(0.5 * (1 - pan)); gr = gain * np.sqrt(0.5 * (1 + pan))
    if sig.ndim == 2:
        L[i:i + len(sig)] += sig[:, 0] * gain; R[i:i + len(sig)] += sig[:, 1] * gain
    else:
        L[i:i + len(sig)] += sig * gl * 1.414; R[i:i + len(sig)] += sig * gr * 1.414


def seg_env(points, n=N):
    """piecewise-linear automation from [(t, v), ...]"""
    ts = np.array([p[0] for p in points]); vs = np.array([p[1] for p in points])
    return np.interp(np.arange(n) / SR, ts, vs)


def noise(n):
    return rs.standard_normal(n)


def pink(n):
    X = np.fft.rfft(rs.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); f[0] = 1
    return np.fft.irfft(X / np.sqrt(f), n) * 30


def norm(x):
    return x / (np.max(np.abs(x)) + 1e-9)


# ---------------- AMBIENCE ----------------
# wind: pink noise, low-passed, slow gusts; loud outside, faint inside
wind = bandpass(pink(N), 80, 900)
wind = norm(wind)
gust = 0.6 + 0.4 * np.interp(np.arange(N), np.linspace(0, N, 60), rs.random(60))
wenv = seg_env([(0, 0.0), (0.2, 0.55), (2.2, 0.5), (2.6, 0.12), (MUSIC_CUT, 0.12), (MUSIC_CUT + 0.4, 0.05), (TOTAL, 0.06)])
w2 = np.roll(wind, 12345)
L += wind * gust * wenv * 0.5; R += w2 * gust * wenv * 0.5

# ceiling fan: low hum + soft rhythmic whoosh, inside only
t = tt(N)
fan = (np.sin(2 * np.pi * 50 * t) * 0.3 + np.sin(2 * np.pi * 100 * t) * 0.15) * 0.02
wh = bandpass(noise(N), 200, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.05 * t)) ** 2
fan = fan + norm(wh) * 0.025
fenv = seg_env([(0, 0), (2.4, 0), (2.6, 1), (MUSIC_CUT, 1), (MUSIC_CUT + 0.3, 0.3), (TOTAL - 3.7, 0.3), (TOTAL - 3.6, 0), (TOTAL, 0)])
L += fan * fenv; R += fan * fenv * 0.9

# tube light buzz
buzz = (np.sign(np.sin(2 * np.pi * 100 * t)) * 0.3 + np.sin(2 * np.pi * 200 * t)) * 0.004
L += buzz * fenv * 0.6; R += buzz * fenv


# ---------------- THUNDER ----------------
def thunder(dur=5.0, crack=False):
    n = int(dur * SR)
    x = bandpass(noise(n), 20, 220 if not crack else 2500)
    tt_ = tt(n)
    e = np.exp(-tt_ * (1.1 if not crack else 2.0)) * (1 - np.exp(-tt_ * 18))
    rumble = 0.6 + 0.4 * np.interp(np.arange(n), np.linspace(0, n, 30), rs.random(30))
    return norm(x * e * rumble)


add(thunder(5.5), 0.0, 0.55, -0.2)
add(thunder(4.5, crack=True), 1.55, 0.5, 0.3)
add(thunder(5), 34.0, 0.22, 0.4)
add(thunder(5), 52.5, 0.2, -0.4)
add(thunder(6), TOTAL - 3.0, 0.15, 0)


# ---------------- MUSIC ----------------
def tanpura(dur, f0, amp=1.0):
    """Tanpura-like drone: Pa-Sa-Sa-Sa plucks with buzzing (jawari) harmonic sweep."""
    n = int(dur * SR); out = np.zeros(n)
    strings = [f0 * 1.5 / 2, f0, f0, f0 / 2]
    period = 3.2
    k = 0
    while k * period / 4 < dur:
        fr = strings[k % 4]; t0 = k * period / 4
        m = min(int(4.5 * SR), n - int(t0 * SR))
        if m <= 0: break
        tl = tt(m); sig = np.zeros(m)
        for h in range(1, 18):
            sweep = np.exp(-((h - 2 - tl * 4.5) ** 2) / 8)  # formant sweeping up the harmonics
            sig += np.sin(2 * np.pi * fr * h * tl * (1 + 0.0004 * h)) * (1 / h ** 0.6) * (0.25 + sweep)
        sig *= np.exp(-tl * 0.55) * (1 - np.exp(-tl * 60))
        i0 = int(t0 * SR); out[i0:i0 + m] += sig
        k += 1
    return out * amp / 10


Sa = 69.3  # C#2
drone = tanpura(S[3] + 1.5, Sa)
drone = bandpass(drone, 40, 3000)
add(drone * seg_env([(0, 0), (1.0, 0.6), (S[2], 0.5), (S[3], 0.35), (S[3] + 1.5, 0)], len(drone)), 0, 0.35)

# sub rumble under opening
sub = np.sin(2 * np.pi * 34.6 * tt(int(9 * SR))) * seg_env([(0, 0), (1, 1), (8, 0.6), (9, 0)], int(9 * SR))
add(sub, 0, 0.12)


def pluck(freq, dur=1.6, bright=0.5):
    """Karplus-Strong muted pluck (veena/guitar-ish), vectorised by blocks."""
    n = int(dur * SR); p = int(SR / freq)
    buf = rs.uniform(-1, 1, p) * bright + rs.uniform(-1, 1, p) * (1 - bright) * 0.3
    out = np.zeros(n)
    i = 0
    while i < n:
        m = min(p, n - i)
        out[i:i + m] = buf[:m]
        buf = 0.497 * (buf + np.roll(buf, 1))
        i += p
    out *= np.exp(-tt(n) * 3.0)
    return bandpass(out, 80, 3500)


for c in cue_times("pluck"):
    add(pluck(185.0), c["t"], 0.22, -0.3); add(pluck(138.6, 1.2), c["t"] + 0.22, 0.17, 0.2)
for c in cue_times("pluck2"):
    add(pluck(155.6), c["t"], 0.2, 0.25); add(pluck(103.8, 1.4), c["t"] + 0.3, 0.16, -0.2)
# muted percussion ticks in comedy section
for tk in np.arange(S[2] + 0.4, S[3] - 0.5, 1.6):
    n = int(0.12 * SR); x = bandpass(noise(n), 300, 1800) * np.exp(-tt(n) * 45)
    add(x, tk, 0.03, 0.4 * np.sin(tk))


def piano(freq, dur=3.0):
    n = int(dur * SR); tl = tt(n); out = np.zeros(n)
    B = 0.0004
    for h in range(1, 12):
        fh = freq * h * np.sqrt(1 + B * h * h)
        out += np.sin(2 * np.pi * fh * tl) * (1 / h ** 1.3) * np.exp(-tl * (0.9 + h * 0.35))
    hammer = bandpass(noise(int(0.02 * SR)), 1000, 6000) * 0.05
    out[:len(hammer)] += hammer
    return out * (1 - np.exp(-tl * 400))


# two-note motif from the photograph until the phone rings for real
m0 = next(c["t"] for c in CUES if c["k"] == "motif_start")
m_end = S[5]
k = 0
for tk in np.arange(m0, m_end - 1, 1.25):
    f = 146.8 if k % 2 == 0 else 155.6  # D3 - Eb3, a minor second
    prog = (tk - m0) / (m_end - m0)
    add(piano(f, 3.0), tk, 0.16 + 0.1 * prog, -0.15 if k % 2 == 0 else 0.15)
    if k % 4 == 3: add(piano(f / 2, 3.0), tk, 0.1)
    k += 1


def metal(dur, base=420.0, swell=True):
    n = int(dur * SR); tl = tt(n); out = np.zeros(n)
    ratios = [1, 2.76, 5.4, 8.93, 13.34, 1.41, 3.9]
    for i, r in enumerate(ratios):
        out += np.sin(2 * np.pi * base * r * tl + np.sin(2 * np.pi * 0.3 * tl * (i + 1)) * 2) / (i + 1)
    e = (tl / dur) ** 2 if swell else np.exp(-tl * 2.5)
    return out * e


# soft metallic texture under the photo scene
mt = metal(S[4] - m0, 311, swell=False)
mt = mt * seg_env([(0, 0), (3, 0.5), (S[4] - m0 - 1, 1), (S[4] - m0, 0)], len(mt))
add(bandpass(mt, 300, 6000), m0, 0.03)

# Shankar section: deep drone + cello + heartbeat
d0, d1 = S[4], S[5]
n = int((d1 - d0 + 2) * SR); tl = tt(n)
deep = np.sin(2 * np.pi * 36.7 * tl) + 0.5 * np.sin(2 * np.pi * 55 * tl + np.sin(2 * np.pi * 0.2 * tl))
saw = np.zeros(n)
for h in range(1, 14): saw += np.sin(2 * np.pi * 73.4 * h * tl * (1 + 0.003 * np.sin(2 * np.pi * 5 * tl))) / h
cello = bandpass(saw, 60, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * tl))
bed = deep * 0.5 + cello * 0.25
sub_t = next(c["t"] for c in CUES if c["k"] == "sub_impact")
for d in DLG:  # land the hit just after "buried", never on top of it
    if d["text"] == "The man you buried.": sub_t = max(sub_t, d["t1"] + 0.03)
bed_env = seg_env([(0, 0), (1.5, 0.8), (sub_t - d0, 1.0), (sub_t - d0 + 0.05, 0.08), (d1 - d0, 0.15), (d1 - d0 + 2, 0)], n)
add(bed * bed_env, d0, 0.22)
# heartbeat, 62 bpm, faint, stops at the impact
hb = []
for b in np.arange(d0 + 1.0, sub_t, 60 / 62):
    for off, a in ((0, 1.0), (0.24, 0.65)):
        m = int(0.25 * SR); x = np.sin(2 * np.pi * 48 * tt(m)) * np.exp(-tt(m) * 18)
        add(x, b + off, 0.2 * a)
# sub-bass impact on "The man you buried"
m = int(3.0 * SR); tl = tt(m)
imp = np.sin(2 * np.pi * (30 + 50 * np.exp(-tl * 6)) * tl) * np.exp(-tl * 1.5)
imp += bandpass(noise(m), 20, 200) * np.exp(-tl * 4) * 0.4
add(imp, sub_t, 0.6)

# phone section: low pulse that grows with each ring
p0 = S[5]; p1 = S[6] + 2
n = int((p1 - p0) * SR); tl = tt(n)
tens = np.sin(2 * np.pi * 41.2 * tl) * 0.6 + bandpass(noise(n), 30, 120) * 2
tens *= seg_env([(0, 0), (1, 0.3), (6, 0.6), (10, 0.8), (p1 - p0, 0.5)], n)
add(tens, p0, 0.12)

# final section dread pad (high cluster) under the reveal, cut at the last line
f0 = S[6]
n = int((MUSIC_CUT - f0) * SR); tl = tt(n)
clus = sum(np.sin(2 * np.pi * f * tl) for f in (1244.5, 1318.5, 1396.9)) * 0.3
clus *= seg_env([(0, 0), (n / SR * 0.5, 0.3), (n / SR, 0.6)], n)
add(clus, f0, 0.02)

# ---------------- MUSIC CUT ----------------
cut_i = int(MUSIC_CUT * SR)
fade = int(0.04 * SR)
# everything so far except ambience beds gets cut: we cut the whole mix, then re-add bed tail below
mask = np.ones(N); mask[cut_i:cut_i + fade] = np.linspace(1, 0, fade); mask[cut_i + fade:] = 0
L *= mask; R *= mask
# faint wind returns under the title card, after a beat of silence
tail0 = MUSIC_CUT + 0.9
n = N - int(tail0 * SR)
wt = bandpass(pink(n), 80, 600); wt = norm(wt) * seg_env([(0, 0), (1.2, 0.05), (n / SR - 0.6, 0.05), (n / SR, 0)], n)
add(wt, tail0, 1.0)
add(thunder(6), TOTAL - 2.6, 0.12, 0)


# ---------------- SFX ----------------
def slam():
    n = int(1.2 * SR); tl = tt(n)
    thump = np.sin(2 * np.pi * (60 + 120 * np.exp(-tl * 30)) * tl) * np.exp(-tl * 9)
    crack = bandpass(noise(n), 400, 5000) * np.exp(-tl * 40)
    rattle = bandpass(noise(n), 1500, 7000) * np.exp(-tl * 8) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 23 * tl)))
    return thump * 1.0 + crack * 0.4 + rattle * 0.08


def lighter():
    n = int(1.6 * SR); tl = tt(n)
    flick = bandpass(noise(n), 2000, 9000) * np.exp(-tl * 60)
    flame = bandpass(noise(n), 200, 2000) * env_adsr(n, 0.15, 0.2, 0.6, 0.6) * 0.15
    inhale = bandpass(noise(n), 500, 3000) * np.clip(np.sin(np.pi * (tl - 0.7) / 0.8), 0, 1) * 0.1 * (tl > 0.7)
    return flick + flame + inhale


def photo_slide():
    n = int(0.7 * SR); tl = tt(n)
    return bandpass(noise(n), 1500, 7000) * np.sin(np.pi * tl / 0.7) ** 2 * 0.3


def bell_ring(lvl=1.0, ring=0):
    """Old electromechanical double ring: 0.4 on, 0.2 off, 0.4 on."""
    n = int(1.1 * SR); tl = tt(n)
    gate = ((tl < 0.4) | ((tl > 0.6) & (tl < 1.0))).astype(float)
    gate = np.convolve(gate, np.ones(200) / 200, 'same')
    clap = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * tl)))
    tone = np.zeros(n)
    det = 1 + ring * 0.006  # each ring slightly sourer
    for f, a in ((1020, 1), (1310 * det, 0.8), (2120, 0.4), (3080 * det, 0.25), (4400, 0.12)):
        tone += np.sin(2 * np.pi * f * tl) * a
    tone = tone * np.convolve(clap, np.exp(-np.arange(400) / 90), 'same')[:n] / 40
    return np.tanh(tone * gate * 2) * lvl


def pickup():
    n = int(0.6 * SR); tl = tt(n)
    clunk = np.sin(2 * np.pi * 140 * tl) * np.exp(-tl * 40) + bandpass(noise(n), 800, 5000) * np.exp(-tl * 60) * 0.5
    clunk[int(0.12 * SR):] += (bandpass(noise(n - int(0.12 * SR)), 2000, 6000) * np.exp(-tt(n - int(0.12 * SR)) * 80)) * 0.4
    return clunk


def telephone_band(x):
    return bandpass(x, 350, 3200)


def static(dur):
    n = int(dur * SR); tl = tt(n)
    hiss = telephone_band(noise(n)) * 0.08
    crackle = np.zeros(n); idx = rs.integers(0, n, int(dur * 40)); crackle[idx] = rs.uniform(-1, 1, len(idx))
    crackle = telephone_band(np.convolve(crackle, np.exp(-np.arange(80) / 15), 'same')) * 0.6
    # breathing: two slow breaths
    br = telephone_band(bandpass(noise(n), 300, 1800)) * (np.clip(np.sin(2 * np.pi * tl / 1.6 - 0.5), 0, 1) ** 2) * 0.5
    return hiss + crackle + br


def reverse_swell(dur=1.0):
    x = metal(dur, 520, swell=False)[::-1]
    return bandpass(x, 200, 8000) * 0.8


def disconnect():
    n = int(0.25 * SR); tl = tt(n)
    return np.sin(2 * np.pi * 900 * tl) * np.exp(-tl * 50) * 0.5 + bandpass(noise(n), 1000, 5000) * np.exp(-tl * 80) * 0.6


def busy(dur=1.1):
    n = int(dur * SR); tl = tt(n)
    on = (np.mod(tl, 0.5) < 0.25).astype(float)
    return telephone_band(np.sin(2 * np.pi * 400 * tl) * on) * 0.25


def hangup():
    n = int(0.8 * SR); tl = tt(n)
    return np.sin(2 * np.pi * 110 * tl) * np.exp(-tl * 25) + bandpass(noise(n), 500, 4000) * np.exp(-tl * 50) * 0.6 + \
        np.sin(2 * np.pi * 2200 * tl) * np.exp(-tl * 30) * 0.08


def kiran_hit():
    n = int(4.0 * SR); tl = tt(n)
    bass = np.sin(2 * np.pi * (28 + 70 * np.exp(-tl * 8)) * tl) * np.exp(-tl * 1.1)
    body = bandpass(noise(n), 30, 300) * np.exp(-tl * 5) * 0.5
    sting = metal(1.5, 1730, swell=False)
    st = np.zeros(n); st[int(0.05 * SR):int(0.05 * SR) + len(sting)] = sting
    st = bandpass(st, 2000, 12000) * 0.25
    return bass + body + st


def voice_bed(dur):
    """Placeholder for the unknown caller line: narrow-band line hum + low distorted murmur bed.
    The actual line is carried by the subtitle until a voice is recorded."""
    n = int(dur * SR); tl = tt(n)
    hum = telephone_band(np.sign(np.sin(2 * np.pi * 50 * tl)) * 0.05)
    return hum + static(dur) * 0.6


ring_n = 0
for c in CUES:
    k, t0 = c["k"], c["t"]
    if k == "slam": add(slam(), t0, 0.9)
    elif k == "lighter": add(lighter(), t0, 0.5, 0.3)
    elif k == "photo_slide": add(photo_slide(), t0, 0.5)
    elif k == "ring":
        add(bell_ring(c.get("lvl", 1.0), ring_n), t0, 0.38 * c.get("lvl", 1.0), 0.05); ring_n += 1
    elif k == "pickup": add(pickup(), t0, 0.45)
    elif k == "static": add(static(1.6), t0, 0.35)
    elif k == "reverse_swell": add(reverse_swell(1.0), t0, 0.12)
    elif k == "voice_bed": add(voice_bed(c.get("dur", 1.2)), t0, 0.3)
    elif k == "disconnect": add(disconnect(), t0, 0.5)
    elif k == "busy": add(busy(1.1), t0, 0.35)
    elif k == "hangup": add(hangup(), t0, 0.5)
    elif k == "kiran_hit": add(kiran_hit(), t0, 0.75)

# ---------------- master ----------------
mix = np.stack([L, R], 1)
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
peak = np.max(np.abs(mix)); mix = mix / peak * 0.89
os.makedirs(os.path.join(os.path.dirname(HERE), "audio"), exist_ok=True)
out = os.path.join(os.path.dirname(HERE), "audio", "score_sfx.wav")
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("wrote", out, "%.1fs" % (len(mix) / SR), "peak", peak)
