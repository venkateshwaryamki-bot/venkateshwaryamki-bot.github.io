"""Final mix: dialogue stem over the score/SFX stem with sidechain ducking.
Dialogue sits ~15-20 dB above the score; telephone rings and stingers stay prominent."""
import os, wave
import numpy as np
A = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "audio")
def rd(p):
    w = wave.open(os.path.join(A, p)); x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2) / 32768; return x, w.getframerate()
d, sr = rd("dialogue.wav"); m, _ = rd("score_sfx.wav")
n = min(len(d), len(m)); d, m = d[:n], m[:n]
env = np.sqrt(np.convolve((d[:, 0] ** 2), np.ones(int(0.05 * sr)) / int(0.05 * sr), "same"))
active = (env > 0.01).astype(float)
k = int(0.25 * sr); active = np.convolve(active, np.ones(k) / k, "same").clip(0, 1)  # smooth attack/release
duck = 10 ** ((-6 * active) / 20)
mix = d * 10 ** (2 / 20) + m * 10 ** (-9 / 20) * duck[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= max(1.0, np.max(np.abs(mix)) / 0.89)
with wave.open(os.path.join(A, "final_mix.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix * 32767).astype("<i2").tobytes())
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
sp = active > 0.9
print("dialogue RMS %.1f dBFS, score under dialogue %.1f dBFS" % (db(d[sp, 0] * 10 ** (2 / 20)), db(m[sp, 0] * 10 ** (-15 / 20))))
