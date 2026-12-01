# বিচারসভায় নিজের বাবার বিরুদ্ধে দাঁড়াল মেয়ে — Remotion 2D Story Production

Audio-first, code-based 2D animated Bengali story in the audited **Flat Vector Bengali Story-Animation style** (Bulbul style), built with [Remotion](https://remotion.dev). All animation assets are procedural SVG/CSS — no AI-generated imagery, no downloaded photos in the final video.

## Locked production spec (storyboard §0 + style audit)

| Parameter | Value |
|---|---|
| Canvas | **1920×1080** (16:9, full HD) — skill spec overrides reference's 720p |
| FPS | 30, constant |
| Editing | Hard cuts only — no fade/dissolve/wipe ever |
| Camera | Locked-off; no pan/zoom/parallax |
| Motion | Static holds + occasional 0.5–1s eased bursts; pose-to-pose |
| Palette | Muted warm earth tones (audit §3.5); outline `#3A2A1E`–`#402010` |
| Dialogue | Single narrator voice; only the quoted character lip-syncs (mouth-state swaps every 6–10 frames) |
| Text | Speech bubbles + title/banner/caption cards only; no burned-in subtitles |
| Audio | `public/audio/Narration.wav` (24 kHz mono, **1516.46 s ≈ 25:16**) — the sole timing authority |

## Repository layout

```
.github/workflows/   validate.yml, preview.yml, render-segments.yml, final-render.yml
docs/                Script.md, Storyboard.md, SKILL.md (production rules), ANIMATION_STYLE_AUDIT.md (style bible)
public/audio/        Narration.wav (original narration, preserved unmodified)
public/fonts/        Hind Siliguri (bundled locally)
research/            visual_research.md, reference_sources.md (bilingual research log)
production/          audio_analysis.md, transcript.md, sentence_times.json, dialogue_map.json, shot_timing.json, camera_plan.md, quality_report.md
approvals/           character_designs/, environment_designs/, key_scenes/
src/                 Remotion project (index.ts, Root.tsx, compositions/, characters/, environments/, props/, animation/, camera/, utils/)
scripts/             production utility scripts
```

## Development

```bash
npm install
npm run studio        # Remotion Studio (localhost:3000)
npm run render        # final render (1920×1080/30fps) — normally run on GitHub Actions
```

## Render pipeline (remote-first)

- `validate.yml` — install, typecheck, bundle check on every push
- `preview.yml` — still-frame contact sheet renders for QA
- `render-segments.yml` — deterministic frame-range segment renders
- `final-render.yml` — full render + MP4 upload to Release/artifacts

## Source materials

- Script + storyboard supplied by the user (Google Drive), backed up in `docs/`
- Narration audio (original, unmodified) in `public/audio/`
- Style authority: `docs/ANIMATION_STYLE_AUDIT.md` (audited from 2 reference videos + SRTs)
- Workflow authority: `docs/SKILL.md` (audio-first, approval gates, GitHub backup policy)
