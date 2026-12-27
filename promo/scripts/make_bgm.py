import math
import wave
import numpy as np

SR = 44100
DUR = 34.0
N = int(SR * DUR)
rng = np.random.default_rng(20261227)
L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)

def midi(n): return 440.0 * (2.0 ** ((n - 69) / 12.0))

def add(sig, start, gain=1.0, pan=0.0):
    i = int(round(start * SR))
    if i >= N: return
    n = min(len(sig), N - i)
    if n <= 0: return
    gl = math.sqrt((1 - pan) / 2)
    gr = math.sqrt((1 + pan) / 2)
    L[i:i+n] += sig[:n] * gain * gl
    R[i:i+n] += sig[:n] * gain * gr

def smooth_edges(n, attack, release):
    e = np.ones(n)
    a = min(n, max(1, int(attack * SR)))
    r = min(n, max(1, int(release * SR)))
    e[:a] *= np.sin(np.linspace(0, math.pi / 2, a)) ** 2
    e[-r:] *= np.cos(np.linspace(0, math.pi / 2, r)) ** 2
    return e

def note_curve(notes, start, end, attack=0.03, release=0.2, decay=3.0, harmonics=0.22, detune=0.0):
    dur = end - start
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    for k, note in enumerate(notes):
        f = midi(note) * (1 + detune * (k - 1))
        # soft, slightly warm sine core plus a little second harmonic
        sig += np.sin(2 * math.pi * f * t + k * 0.7) * (1 - harmonics * 0.5)
        sig += np.sin(2 * math.pi * f * 2.0 * t + k * 1.1) * harmonics * 0.34
    e = smooth_edges(n, attack, release)
    if decay:
        e *= np.exp(-t * (decay * 0.14))
    return sig * e

# ---------------- pads ----------------
# (start, end, chord midi notes, pad gain, bass root)
sections = [
    (0.0, 3.0,  [45, 52, 57, 60, 64, 67], 0.030, 45),          # A minor 9
    (3.0, 6.5,  [41, 48, 53, 57, 60, 64, 67], 0.032, 41),       # Fmaj9
    (6.5, 9.2,  [36, 43, 48, 52, 55, 59, 64], 0.030, 36),       # Cmaj9
    (9.2, 12.5, [43, 50, 55, 59, 62, 64, 67], 0.031, 43),       # G6/9
    (12.5, 15.2, [45, 52, 57, 60, 64, 67], 0.028, 45),          # Am9 (reveal lift)
    (15.2, 18.0, [41, 48, 53, 57, 60, 64, 67], 0.033, 41),      # Fmaj9
    (18.0, 20.8, [36, 43, 48, 52, 55, 59, 64], 0.035, 36),      # Cmaj9
    (20.8, 24.0, [43, 50, 55, 59, 62, 64, 67], 0.034, 43),      # G6/9
    (24.0, 26.0, [41, 48, 53, 57, 60, 64, 67], 0.032, 41),      # Fmaj7
    (26.0, 28.0, [43, 50, 55, 59, 62, 64, 67], 0.035, 43),      # G6
    (28.0, 34.0, [36, 43, 48, 52, 55, 60, 64, 67, 72], 0.040, 36),  # Cmaj9 final
]
for start, end, notes, gain, root in sections:
    n = int((end - start) * SR)
    t = np.arange(n) / SR
    pad = np.zeros(n)
    for k, note in enumerate(notes):
        for det in (-0.004, 0.0, 0.005):
            f = midi(note) * (1 + det + 0.0006 * k)
            pad += np.sin(2 * math.pi * f * t + k * 0.6 + det * 9)
            pad += 0.16 * np.sin(2 * math.pi * f * 2 * t + k * 0.19)
    pad *= smooth_edges(n, 0.55 if start > 0 else 0.1, 0.8 if end < DUR else 0.5)
    add(pad, start, gain, -0.16)
    add(pad, start, gain, 0.16)

# gentle high shimmer at the landing
for k, note in enumerate([72, 76, 79, 84, 88]):
    n = int(3.8 * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * math.pi * midi(note) * t) * np.exp(-t * 0.3) * smooth_edges(n, 0.8, 1.2)
    add(s, 28.2 + k * 0.05, 0.02, (-0.35 + 0.17 * k))

# ---------------- bass ----------------
def add_bass(start, end, root, gain):
    n = int((end - start) * SR)
    t = np.arange(n) / SR
    f = midi(root)
    env = smooth_edges(n, 0.03, 0.2)
    sig = np.sin(2 * math.pi * f * t) * 0.75 + np.sin(2 * math.pi * f * 2 * t) * 0.14
    # pulsing envelope on 8th-note positions, kept low in the intro
    pulse = 0.62 + 0.38 * np.maximum(0, np.sin(2 * math.pi * (t / 0.5) - math.pi / 2))
    add(sig * env * pulse, start, gain, 0.0)

for start, end, notes, gain, root in sections:
    # leave the final 2 seconds as a held pad/landing rather than pumping sub
    add_bass(start, min(end, 33.2), root - 12 if root >= 40 else root, 0.085 if start < 3 else 0.12)
# a final sub swell under the landing
n = int(2.4 * SR); t = np.arange(n) / SR
add(np.sin(2 * math.pi * midi(24) * t) * smooth_edges(n, 0.4, 1.4), 31.0, 0.09, 0.0)

# ---------------- plucked arps ----------------
arp_sections = [
    (3.0, 6.5, [65, 69, 72, 76, 72, 69, 67, 69]),
    (6.5, 9.2, [60, 64, 67, 71, 67, 64, 62, 64]),
    (9.2, 12.5, [67, 71, 74, 76, 74, 71, 69, 71]),
    (12.5, 15.2, [64, 67, 72, 76, 72, 67, 64, 67]),
    (15.2, 18.0, [65, 69, 72, 76, 72, 69, 67, 69]),
    (18.0, 20.8, [60, 64, 67, 71, 67, 64, 62, 64]),
    (20.8, 24.0, [67, 71, 74, 76, 74, 71, 69, 71]),
    (24.0, 26.0, [65, 69, 72, 76, 72, 69, 67, 69]),
    (26.0, 28.0, [67, 71, 74, 76, 74, 71, 69, 71]),
    (28.0, 33.0, [72, 76, 79, 84, 79, 76, 74, 76]),
]
for start, end, pat in arp_sections:
    step = 0.25
    idx = 0
    when = start
    while when < end - 0.01:
        note = pat[idx % len(pat)]
        n = int(0.34 * SR)
        t = np.arange(n) / SR
        f = midi(note)
        sig = (np.sin(2 * math.pi * f * t) + 0.24 * np.sin(2 * math.pi * f * 2.01 * t)) * np.exp(-t * 15)
        sig *= smooth_edges(n, 0.004, 0.1)
        gain = 0.055 * (1.0 if idx % 4 == 0 else 0.72)
        if start < 12.5:
            gain *= 0.8
        add(sig, when, gain, -0.22 + 0.12 * (idx % 3))
        add(sig, when + 0.25, gain * 0.24, 0.25 - 0.1 * (idx % 2))
        idx += 1
        when += step

# ---------------- drums ----------------
def kick(strength=1.0):
    n = int(0.32 * SR); t = np.arange(n) / SR
    f = 48 + 88 * np.exp(-t * 45)
    phase = 2 * math.pi * np.cumsum(f) / SR
    sig = np.sin(phase) * np.exp(-t * 13) + 0.18 * np.sin(2 * phase) * np.exp(-t * 24)
    sig[:int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
    return sig * strength

def snare(strength=1.0):
    n = int(0.28 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    # cheap high-pass / band shaping with a short moving average
    noise = noise - np.convolve(noise, np.ones(7) / 7, mode='same')
    noise *= np.exp(-t * 21)
    sig = noise * 0.36 + np.sin(2 * math.pi * 185 * t) * np.exp(-t * 30) * 0.25
    sig *= smooth_edges(n, 0.002, 0.08)
    return sig * strength

def hat(strength=1.0):
    n = int(0.11 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    noise = noise - np.convolve(noise, np.ones(12) / 12, mode='same')
    sig = noise * np.exp(-t * 62) * smooth_edges(n, 0.002, 0.03)
    return sig * strength

def drum_gate(t, kind):
    if t < 3.0:
        return 0.0
    if kind == 'kick':
        if 3.0 <= t < 6.5: return 0.52
        if 6.5 <= t < 12.5: return 0.76
        if 12.5 <= t < 14.15: return 0.26 if 13.0 <= t < 13.7 else 0.0
        if 14.15 <= t < 18.0: return 0.62
        if 18.0 <= t < 24.0: return 0.82
        if 24.0 <= t < 28.0: return 0.88
        if 28.0 <= t < 33.0: return 0.92
        if 33.0 <= t < 34.0: return 0.3 * max(0.0, (34.0 - t) / 1.0)
        return 0.0
    if kind == 'snare':
        if 3.0 <= t < 6.5: return 0.26
        if 6.5 <= t < 12.5: return 0.62
        if 12.5 <= t < 14.15: return 0.0
        if 14.15 <= t < 18.0: return 0.42
        if 18.0 <= t < 28.0: return 0.75
        if 28.0 <= t < 33.0: return 0.80
        if 33.0 <= t < 34.0: return 0.2 * max(0.0, (34.0 - t))
        return 0.0
    if kind == 'hat':
        if 3.0 <= t < 6.5: return 0.26
        if 6.5 <= t < 12.5: return 0.52
        if 12.5 <= t < 14.15: return 0.16
        if 14.15 <= t < 18.0: return 0.42
        if 18.0 <= t < 28.0: return 0.60
        if 28.0 <= t < 33.0: return 0.64
        if 33.0 <= t < 34.0: return 0.15 * max(0.0, (34.0 - t))
        return 0.0
    return 0.0

# kick on every 0.5 s beat
for when in np.arange(0.5, 33.5, 0.5):
    g = drum_gate(float(when), 'kick')
    if g: add(kick(1.0), float(when), g, 0.0)
# snare on beats 2 and 4 (offset 0.5 mod 1.0)
for when in np.arange(0.75, 33.5, 1.0):
    g = drum_gate(float(when), 'snare')
    if g: add(snare(1.0), float(when), g, 0.08)
# hats on 8th notes with occasional 16th ghost
for when in np.arange(3.0, 33.0, 0.25):
    g = drum_gate(float(when), 'hat')
    if g: add(hat(1.0), float(when), g * (1.0 if (round(when / 0.25) % 2 == 0) else 0.62), -0.25 if (round(when / 0.25) % 2 == 0) else 0.25)

# ---------------- risers, impacts, clicks ----------------
def riser(dur, gain=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    noise = noise - np.convolve(noise, np.ones(16) / 16, mode='same')
    e = (t / dur) ** 2.3
    sig = noise * e * 0.22
    # rising tone sweep underneath
    f = 190 + 700 * (t / dur) ** 1.8
    sig += np.sin(2 * math.pi * np.cumsum(f) / SR) * e * 0.055
    return sig * smooth_edges(n, 0.03, 0.08) * gain

def impact(gain=1.0):
    n = int(0.9 * SR); t = np.arange(n) / SR
    f = 36 + 68 * np.exp(-t * 16)
    phase = 2 * math.pi * np.cumsum(f) / SR
    low = np.sin(phase) * np.exp(-t * 7.5)
    noise = rng.standard_normal(n)
    noise = noise - np.convolve(noise, np.ones(18) / 18, mode='same')
    air = noise * np.exp(-t * 10) * 0.42
    sig = (low + air) * smooth_edges(n, 0.004, 0.15)
    return sig * gain

for cut in [3.0, 6.5, 12.5, 14.15, 18.0, 24.0, 28.0]:
    add(riser(0.85), cut - 0.85, 0.9 if cut in (3.0, 24.0, 28.0) else 0.65, 0.0)
    add(impact(1.0 if cut in (3.0, 28.0) else 0.72), cut - 0.01, 0.85 if cut in (3.0, 28.0) else 0.55, 0.0)

# click at the CTA and quick whooshes at the report cuts
n = int(0.09 * SR); t = np.arange(n) / SR
click = np.sin(2 * math.pi * 1100 * t) * np.exp(-t * 80)
add(click, 14.14, 0.22, 0.0)
for cut in [18.7, 19.7, 20.6, 21.4, 21.9, 22.4, 22.9]:
    add(riser(0.24, 1.0), cut - 0.22, 0.2, 0.0)
# tiny sparkle hits on the six theme cards
for when in [24.18, 24.26, 24.34, 24.42, 24.50, 24.58]:
    n = int(0.22 * SR); t = np.arange(n) / SR
    s = np.sin(2 * math.pi * 1320 * t) * np.exp(-t * 24)
    add(s, when, 0.065, 0.22 if int(when * 10) % 2 else -0.22)

# final air
n = int(1.3 * SR); t = np.arange(n) / SR
air = rng.standard_normal(n)
air = air - np.convolve(air, np.ones(20) / 20, mode='same')
add(air * np.exp(-t * 5.2) * smooth_edges(n, 0.25, 0.5), 32.0, 0.12, 0.0)

# ---------------- master ----------------
mix = np.column_stack([L, R])
peak = float(np.max(np.abs(mix)))
if peak > 0.92:
    mix *= 0.92 / peak
# gentle fade at the very start/end
fade_in = int(0.18 * SR)
fade_out = int(0.7 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None] ** 2
mix[-fade_out:] *= np.cos(np.linspace(0, math.pi / 2, fade_out))[:, None] ** 2
peak2 = float(np.max(np.abs(mix)))
print('pre-master peak', peak, 'post peak', peak2, 'rms', float(np.sqrt(np.mean(mix ** 2))))
# 16-bit PCM
out = np.int16(np.clip(mix, -1, 1) * 32767)
with wave.open('promo/assets/audio/bgm.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('wrote promo/assets/audio/bgm.wav', N / SR)
