# BACKUP_MANIFEST.md

| Item | Location | Storage | Verified |
|---|---|---|---|
| User skill doc | docs/SKILL.md | Git | ✅ verified |
| Style audit bible | docs/ANIMATION_STYLE_AUDIT.md | Git | ✅ verified |
| Script (user, Drive) | docs/Script.md | Git | ✅ verified |
| Storyboard (user, Drive) | docs/Storyboard.md | Git | ✅ verified |
| Narration audio (original) | public/audio/Narration.wav (72,790,124 B) | Git (<100 MB limit OK) | ✅ verified |
| Audio pause/energy analysis | production/narration_energy.json | Git | ✅ verified |
| Visual research log | research/visual_research.md | Git | ✅ verified |
| Reference source log | research/reference_sources.md | Git | ✅ verified |
| Reference contact sheets | local only (image-search/sheet1–3.jpg) — URLs logged in reference_sources.md | not committed (third-party photos) | n/a |
| Whisper word-timing transcript | production/transcript.md + sentence_times.json | Git | ✅ verified |
| Dialogue map / shot timing | production/dialogue_map.json, shot_timing.json | Git | ✅ verified |
| Character/environment/scene approvals | approvals/… | Git | ✅ verified |
| Remotion source | src/ | Git | ✅ verified |
| Final MP4 | GitHub Release asset | Release | ✅ verified |

Policy: no tokens/credentials committed (GitHub token kept outside repo, /tmp only). Original inputs never overwritten — derivatives carry new names.
