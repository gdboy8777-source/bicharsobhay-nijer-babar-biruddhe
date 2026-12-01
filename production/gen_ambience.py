#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
gen_ambience.py — procedural ambience + SFX track, VERY LOW volume (user requirement:
"খুবই low, noise-এর মতো না")। Per-scene ambience with 1.5s crossfades + dig thuds.
Output: ambience.wav (mono 22050Hz) — muxed as <Audio> layer under narration.
"""
import json, wave, struct, math, random, sys
import numpy as np
import array

SR = 22050
timing = json.load(open('/home/user/project_inputs/shot_timing.json'))
scenes = timing['scenes']
TOTAL_F = timing['totalFrames']
DUR = TOTAL_F / 30.0 + 0.5
N = int(DUR * SR)
AMB = timing['ambience_map']  # bg -> type

mix = np.zeros(N, dtype=np.float32)
RAND = np.random.default_rng(20261201)

rng = random.Random(20261201)

# ---------- synth helpers ----------
def env_ad(n, a, d):
    e = [0.0] * n
    na = max(1, int(a * SR)); nd = max(1, int(d * SR))
    for i in range(min(na, n)):
        e[i] = i / na
    for i in range(n):
        if i >= na:
            e[i] = max(0.0, 1.0 - (i - na) / nd)
    return e

def add_span(start_t, dur_t, vol, fn):
    i0 = int(start_t * SR); n = int(dur_t * SR)
    i1 = min(i0 + n, N)
    if i1 <= i0: return
    mix[i0:i1] += (vol * np.asarray(fn(np.arange(i1 - i0)), dtype=np.float32))

def chirp_bird(t0, base_f=2600.0):
    dur = rng.uniform(0.35, 0.7)
    n = int(dur * SR)
    k = np.arange(n)
    f = base_f * rng.uniform(0.9, 1.15)
    e = np.minimum(np.arange(n) / max(1, int(0.02 * SR)), 1.0) * np.minimum((n - np.arange(n)) / max(1, int((dur - 0.05) * SR)), 1.0)
    half = int(n * 0.45)
    v = np.sin(2 * np.pi * f * k / SR + 3.0 * np.sin(2 * np.pi * 14 * k / SR))
    v2 = np.sin(2 * np.pi * f * 1.19 * k / SR)
    v[half:] = v2[half:]
    add_span(t0, dur, 1.0, lambda kk: v[:len(kk)] * e[:len(kk)] * 0.5)

def cricket(t0):
    dur = 0.22
    n = int(dur * SR)
    k = np.arange(n)
    e = np.minimum(np.arange(n) / max(1, int(0.01 * SR)), 1.0) * np.minimum((n - np.arange(n)) / max(1, int(0.05 * SR)), 1.0)
    f = rng.uniform(3900, 4600)
    pul = ((k % int(SR * 0.045)) < int(SR * 0.02)).astype(float)
    add_span(t0, dur, 1.0, lambda kk: np.sin(2 * np.pi * f * kk / SR) * e[:len(kk)] * pul[:len(kk)] * 0.5)

def owl(t0):
    dur = 0.9
    n = int(dur * SR)
    k = np.arange(n)
    e = np.minimum(np.arange(n) / max(1, int(0.15 * SR)), 1.0) * np.minimum((n - np.arange(n)) / max(1, int(0.5 * SR)), 1.0)
    add_span(t0, dur, 1.0, lambda kk: np.sin(2 * np.pi * 340 * kk / SR + 1.2 * np.sin(2 * np.pi * 5.5 * kk / SR)) * e[:len(kk)])

def thud(t0):
    dur = 0.28
    n = int(dur * SR)
    k = np.arange(n)
    e = np.minimum(np.arange(n) / max(1, int(0.004 * SR)), 1.0) * np.exp(-k / (SR * 0.09))
    f = 95 * (1 + 0.15 * np.exp(-k / (SR * 0.04)))
    v = np.sin(2 * np.pi * np.cumsum(f) / SR) * e
    nz = RAND.uniform(-0.5, 0.5, n) * np.exp(-k / (SR * 0.015)) * 0.6
    add_span(t0, dur, 1.0, lambda kk: (v[:len(kk)] * 0.8 + nz[:len(kk)]) * 0.9)

def wind_bed(t0, dur):
    n = int(dur * SR)
    w = RAND.uniform(-0.5, 0.5, n)
    kern = np.exp(-np.arange(0, int(SR * 0.5)) / (0.008 * SR * 10))
    kern /= kern.sum()
    lp = np.convolve(w, kern)[:n]
    k = np.arange(n)
    m = 0.5 + 0.5 * np.sin(2 * np.pi * k / (SR * 11) + np.sin(2 * np.pi * k / (SR * 27)))
    add_span(t0, dur, 1.0, lambda kk: lp[:len(kk)] * (0.35 + 0.65 * m[:len(kk)]))

def sizzle_bed(t0, dur):
    n = int(dur * SR)
    k = np.arange(n)
    a = 0.4 + 0.6 * np.abs(np.sin(2 * np.pi * k / (SR * 3.1)))
    add_span(t0, dur, 1.0, lambda kk: RAND.uniform(-0.5, 0.5, len(kk)) * a[:len(kk)])

def murmur_bed(t0, dur):
    n = int(dur * SR)
    w = RAND.uniform(-0.5, 0.5, n)
    kern = np.exp(-np.arange(0, int(SR * 0.12)) / (0.02 * SR * 8))
    kern /= kern.sum()
    lp = np.convolve(w, kern)[:n]
    k = np.arange(n)
    v = 0.22 * np.sin(2 * np.pi * 132 * k / SR + np.sin(2 * np.pi * k / (SR * 2.7)))
    v += 0.18 * np.sin(2 * np.pi * 198 * k / SR + np.sin(2 * np.pi * k / (SR * 3.9)))
    env = 0.6 + 0.4 * np.sin(2 * np.pi * k / (SR * 8))
    add_span(t0, dur, 1.0, lambda kk: (v[:len(kk)] + lp[:len(kk)] * 0.5) * env[:len(kk)])

# ---------- build timeline ----------
VOL = {  # global per-type volume (VERY low)
    'outdoor': 0.045,
    'night': 0.050,
    'kitchen': 0.030,
    'shop': 0.035,
    'room': 0.0,
    'none': 0.0,
}
XF = 1.5

spans = []
for si, s in enumerate(scenes):
    t0 = s['startFrame'] / 30.0
    t1 = s['endFrame'] / 30.0
    amb = AMB.get(s['bg'], 'none')
    spans.append((t0, t1, amb, s))

for t0, t1, amb, s in spans:
    if amb == 'outdoor':
        wind_bed(t0, t1 - t0)
        t = t0 + rng.uniform(0.5, 3)
        while t < t1 - 0.8:
            chirp_bird(t)
            t += rng.uniform(5.0, 13.0)
    elif amb == 'night':
        t = t0 + rng.uniform(0.3, 1.5)
        while t < t1 - 0.4:
            cricket(t)
            t += rng.uniform(0.7, 2.4)
        if rng.random() < 0.28:
            owl(t0 + rng.uniform(2, max(2.5, (t1 - t0) * 0.6)))
    elif amb == 'kitchen':
        sizzle_bed(t0, t1 - t0)
    elif amb == 'shop':
        murmur_bed(t0, t1 - t0)
        t = t0 + rng.uniform(1, 4)
        while t < t1 - 0.6:
            chirp_bird(t, 2100)
            t += rng.uniform(9.0, 17.0)

# dig thuds (rhythmic, quiet) + tie/none
for t0, t1, amb, s in spans:
    for cid, act in s.get('actions', {}).items():
        if act == 'dig':
            t = t0 + 0.8
            while t < t1 - 0.3:
                thud(t)
                t += rng.uniform(1.35, 1.75)
        if act == 'cook' and s['bg'] == 'kitchen':
            pass  # sizzle bed already covers
        if act == 'tea':
            pass

# ---------- master: soft-clip + normalize to VERY low ceiling ----------
PEAK = 0.055  # ~ -25 dBFS max, ambience whisper-quiet
cur = float(np.abs(mix[::97]).max()) or 1.0
gain = min(1.0, PEAK / cur)
mix = np.tanh(mix * gain * 1.2) * 0.92
mix16 = (np.clip(mix, -1, 1) * 32767).astype('<i2')
frames = mix16.tobytes()
w = wave.open('/home/user/repo/public/audio/ambience.wav', 'wb')
w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes(bytes(frames))
w.close()
print(f"ambience.wav: {N/SR:.1f}s mono {SR}Hz, peak≈{PEAK}")
