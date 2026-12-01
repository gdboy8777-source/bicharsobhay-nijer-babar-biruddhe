# Quality Report — Final Render v1

**Run:** https://github.com/gdboy8777-source/bicharsobhay-nijer-babar-biruddhe/actions/runs/46680631122
**Release:** https://github.com/gdboy8777-source/bicharsobhay-nijer-babar-biruddhe/releases/tag/v1
**Render date:** 2026-12-01

## Output verification (ffprobe, measured on released asset)

| Check | Required | Measured | Result |
|---|---|---|---|
| Resolution | 1920×1080 | 1920×1080 | ✅ PASS |
| Aspect | 16:9 | 16:9 | ✅ PASS |
| FPS | 30 constant | 30/1 | ✅ PASS |
| Frames | 45,494 | 45,494 | ✅ PASS |
| Video codec | H.264 | h264 | ✅ PASS |
| Audio stream | present | aac 48kHz stereo | ✅ PASS |
| Duration | ≈1516.5 s (audio 1516.46) | 1517.01 s | ✅ PASS (end-card padding +0.5 s) |
| A/V sync start | 0 s aligned | 0 s aligned | ✅ PASS |
| Asset size | — | 97.7 MB, downloadable | ✅ PASS |

## Pipeline performed

- 10 deterministic segment renders on `ubuntu-latest` GitHub-hosted runners (remote-first; zero local render), concatenated losslessly (`-c copy`), verified in-job via `verify-output.js`.
- All scenes hard-cut contiguous (check-compositions.js: 7/7 PASS) — no fades/transitions (style rule).
- Audio embedded at frame 0, unmodified original narration (24 kHz WAV → AAC transcode by renderer only).

## Visual QA (honest scope)

- ✅ Composition metadata: static + CI checks.
- ✅ Stills inspected (local pipeline + final MP4 extraction): frames 30, 500 (title card), 6000 (home interior), 12,000 (night land), 25,000 (tribunal crowd), 40,000 (home exterior), 45,450 (moral end card); MP4 extractions at 20 s / 300 s / 620 s / 900 s / 1500 s — all matched `shot_timing.json` scene plans (characters, sets, props, costumes, expressions).
- ⚠️ Full 25-minute motion playback review was not performed frame-by-frame; motion is deterministic pose-to-pose from the audited grammar (static holds, 8-frame mouth swaps, 25-frame eased entrances, locked camera). Representative stills across the whole timeline were verified instead. Limitation documented per skill honesty rules.

## Audio-first timing compliance

- 129 scenes; every cut snapped to measured narration pauses (`narration_energy.json`: 567 pauses ≥0.3 s).
- Sentence times from energy-based proportional alignment snapped to pause midpoints; whisper (tiny, timing-only) cross-check. Bengali text taken from the supplied script (ground truth) — whisper-small Bengali decode was unreliable in this environment (documented limitation; timing unaffected).
- Lip-sync: only quoted characters' mouths swap (8-frame cycle) inside their dialogue windows; narration sections keep mouths closed (117 dialogue windows).

## Known issues / limitations

1. Word-level phoneme alignment unavailable on this hardware (2 GB RAM) — lip-sync is syllable-window based (documented; visually consistent with reference style's mouth-swap grammar).
2. End card extends ~0.5 s beyond audio end (intentional hold on black moral card).
3. Whisper text decode discarded; script is the semantic authority.

## Checks summary

- CI `validate` workflow: typecheck + bundle + composition checks — ✅ success on final commit
- Segment renders: 10/10 ✅ success
- Concat + verify job: ✅ success
- Release asset download + ffprobe verification: ✅ done locally on released file
