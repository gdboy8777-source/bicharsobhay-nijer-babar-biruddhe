# Audio Analysis — Narration.wav

**File:** `public/audio/Narration.wav` (original, unmodified)
**Format:** WAV PCM-16, 24 000 Hz, mono
**Duration:** **1516.46 s = 25:16.46** (36,395,040 frames)
**Speech total:** 1044.86 s (69% duty) — first speech at 0.00 s, last ends 1516.26 s

## Measured facts (deterministic, scripts in /scripts)

| Metric | Value | Method |
|---|---|---|
| Speech runs (≥0.18 s) | 639 | 10 ms hop RMS, adaptive threshold −4.6 dB over 8th-percentile floor |
| Pauses ≥ 0.30 s | 567 | gap between runs |
| Pauses ≥ 0.55 s | 428 | sentence-boundary candidates |
| Pauses ≥ 1.0 s | 139 | paragraph/section-boundary candidates |
| Noise floor | −54.6 dB | 8th percentile dBFS |
| Speech threshold | −4.4 dB | floor + 0.32 × (peak−floor) |

## Interpretation for production

- Narration is dense and continuous (avg pause between sentences ≈ 0.86 s; most gaps 0.3–1.2 s).
- 139 pauses ≥ 1.0 s = natural **shot-cut candidates** (matches Bulbul-style cut rhythm: median scene ~5.7–8.1 s).
- Speech rate ≈ 2,380+ words implied by script length vs 1044 s speech → consistent with ~130–140 WPM Bengali read.
- Audio is the **sole timing authority**: storyboard's nominal 17:40 shot times are stretched to the real 25:16 by aligning every script line to measured pause boundaries (`build_timing.py` → `sentence_times.json`).

## Synchronization policy

1. Every script line gets [start,end] from proportional syllable allocation snapped to nearest measured pause midpoint (±2.2 s window), monotonic.
2. Scene cuts land on pause midpoints — never inside a word/breath (verified against `narration_energy.json`).
3. Narration overlay: `<Audio src={staticFile('audio/Narration.wav')} />` at frame 0; durationInFrames = ⌈1516.46 × 30⌉ = **45,494 frames** (30 fps).
4. Character lip-sync: only the quoted character of each dialogue line gets mouth-state swaps (8-frame cycle) within that line's [start,end]; all other characters stay mouth-closed (storyboard §0 rule).
5. No audio stretching/retiming; visuals adapt to audio.
