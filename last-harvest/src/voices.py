"""Dialogue for EP01 with Kokoro TTS (kokoro-onnx, Apache-2.0 model).

Needs the model files (not committed, ~350 MB):
  KOKORO_DIR/kokoro-v1.0.onnx, KOKORO_DIR/voices-v1.0.bin
  from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Writes ../audio/dialogue.wav (48 kHz stereo stem), dialogue.json (actual line timings)
and mouth.js (per-frame mouth-open envelope per character, used by render.html).
"""
import json, os, sys, wave
import numpy as np
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
KDIR = os.environ.get("KOKORO_DIR", os.path.join(HERE, "kokoro"))
TL = json.load(open(os.path.join(HERE, "timeline.json")))
SR = 48000
N = int(TL["total"] * SR)
FPS = TL["fps"]
rs = np.random.default_rng(3)

k = Kokoro(os.path.join(KDIR, "kokoro-v1.0.onnx"), os.path.join(KDIR, "voices-v1.0.bin"))
V = lambda n: k.get_voice_style(n)

# Casting: Kokoro voice blends + speed + pitch shift (semitones) + character processing
CAST = {
    "KHAN": dict(style=0.55 * V("am_onyx") + 0.45 * V("hm_omega"), speed=0.9, pitch=-1.5, grit=0.10),
    "CHARI": dict(style=0.5 * V("am_eric") + 0.5 * V("hm_psi"), speed=1.12, pitch=+0.8, grit=0.0),
    "PADMANABHA": dict(style=0.6 * V("hm_psi") + 0.4 * V("bm_daniel"), speed=0.95, pitch=-0.3, grit=0.0),
    "SHANKAR": dict(style=0.5 * V("bm_lewis") + 0.5 * V("hm_omega"), speed=0.84, pitch=-2.2, grit=0.22),
    "UNKNOWN VOICE": dict(style=0.6 * V("am_echo") + 0.4 * V("jm_kumo"), speed=0.86, pitch=-2.8, grit=0.05, phone=True),
}
# Delivery tweaks per line (Kokoro reads punctuation for phrasing)
TEXT = {
    "Funny. Twelve years ago,": "Funny... Twelve years ago,",
    "The man you buried.": "The man... you buried.",
    "Looks like the meeting has finally started.": "Looks like the meeting... has finally started.",
    "Missed me?": "Missed me?",
    "Hello?": "Hello?",
}


def resample(x, ratio):
    """ratio > 1 lengthens (lowers pitch when played at the same rate)."""
    n = int(len(x) * ratio)
    return np.interp(np.arange(n) / ratio, np.arange(len(x)), x)


def bandpass(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo: m *= 1 / (1 + (lo / np.maximum(f, 1e-3)) ** 4)
    if hi: m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))


def synth(who, text, speed_mul=1.0):
    c = CAST[who]
    r = 2 ** (-c["pitch"] / 12)  # resample ratio for the pitch shift
    a, sr = k.create(TEXT.get(text, text), voice=c["style"], speed=c["speed"] * speed_mul * r, lang="en-us")
    a = np.asarray(a, dtype=np.float64)
    a = resample(a, SR / sr * r)  # to 48k and pitch-shift in one step
    # trim silence
    e = np.abs(a) > 0.01
    if e.any():
        i0, i1 = np.argmax(e), len(a) - np.argmax(e[::-1])
        a = a[max(0, i0 - 480):i1 + 2400]
    if c["grit"]:  # rasp: amplitude-modulated breath noise riding the voice
        env = np.convolve(np.abs(a), np.ones(480) / 480, "same")
        a = a + bandpass(rs.standard_normal(len(a)), 1500, 6000) * env * c["grit"] * 3
        a = np.tanh(a * (1 + c["grit"] * 4)) / (1 + c["grit"] * 2)
    if c.get("phone"):
        a = bandpass(a, 350, 3200)
        a = np.tanh(a * 3) / 2
        a = a + bandpass(rs.standard_normal(len(a)), 350, 3200) * 0.012
    a = a / (np.sqrt(np.mean(a ** 2)) + 1e-9) * 0.1  # level-match lines (~ -20 dBFS RMS)
    return a


subs = TL["subs"]
shot_end = {s["id"]: s["t0"] + s["dur"] for s in TL["shots"]}
dlg = np.zeros(N)
lines = []
mouth = {w: np.zeros(int(TL["total"] * FPS) + 2) for w in ("khan", "chari", "padma", "shankar")}
WHO = {"KHAN": "khan", "CHARI": "chari", "PADMANABHA": "padma", "SHANKAR": "shankar"}

for i, sb in enumerate(subs):
    who = sb["who"]
    if who not in CAST:
        lines.append(dict(sb)); continue
    nxt = subs[i + 1]["t0"] if i + 1 < len(subs) else TL["total"]
    # a line may spill up to 0.35 s into the next shot (J/L cut) but never into the next line
    slot = min(nxt - 0.06, shot_end[sb["shot"]] + 0.35) - sb["t0"]
    a = synth(who, sb["text"])
    if len(a) / SR > slot:
        a = synth(who, sb["text"], speed_mul=min(1.4, (len(a) / SR) / slot * 1.02))
        if len(a) / SR > slot:  # last resort: gentle time squeeze (pitch rises slightly)
            a = resample(a, slot * SR / len(a))
    i0 = int(sb["t0"] * SR)
    a = a[:N - i0]
    dlg[i0:i0 + len(a)] += a
    dur = len(a) / SR
    lines.append(dict(sb, t1=round(sb["t0"] + max(dur, 0.6), 3), spoken=round(dur, 3)))
    if who in WHO:  # per-frame mouth envelope
        fl = SR // FPS
        for f in range(int(len(a) / fl)):
            seg = a[f * fl:(f + 1) * fl]
            mouth[WHO[who]][int(sb["t0"] * FPS) + f] = min(1.0, np.sqrt(np.mean(seg ** 2)) / 0.12)
    print(f"{sb['t0']:6.2f}  {who:13s} {dur:4.2f}s / slot {slot:4.2f}s  {sb['text']}")

# small-room ambience on dialogue (not the phone voice)
ir_n = int(0.25 * SR)
ir = rs.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 22)
ir = bandpass(ir, 200, 5000); ir /= np.sqrt(np.sum(ir ** 2))
wet = np.fft.irfft(np.fft.rfft(dlg, N + ir_n) * np.fft.rfft(ir, N + ir_n), N + ir_n)[:N]
out = dlg + wet * 0.08
os.makedirs(os.path.join(os.path.dirname(HERE), "audio"), exist_ok=True)
with wave.open(os.path.join(os.path.dirname(HERE), "audio", "dialogue.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    st = np.clip(np.stack([out, out], 1), -1, 1)
    w.writeframes((st * 32767).astype("<i2").tobytes())
json.dump(lines, open(os.path.join(HERE, "dialogue.json"), "w"), indent=1)
with open(os.path.join(HERE, "mouth.js"), "w") as f:
    f.write("window.MOUTH = " + json.dumps({w: [round(float(v), 2) for v in m] for w, m in mouth.items()}) + ";\n")
    f.write("window.DLG = " + json.dumps(lines) + ";\n")
print("ok")
