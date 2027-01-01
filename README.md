# OneMoreTab EP01 — Can Your Laptop Actually Run Free Local AI? (8GB to 64GB Guide)

1920×1080 · 30 fps · 671.0 s (20,130 frames) · H.264 High yuv420p · AAC 320k · -14 LUFS · TP ≤ -1.0 dBTP

Single-file HyperFrames composition (`index.html`, assembled from `src/` by `tools/build_html.py`) with a paused GSAP master timeline registered as `window.__timelines["main"]`. No render is performed on the authoring machine — GitHub Actions renders shards, concatenates, muxes audio, runs QA, and publishes the deliverable.

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | Generated composition (do not edit by hand) |
| `src/00-head.html` | CSS tokens, texture layers, persistent 4-tier tab bar |
| `src/10..13-*.html` | Scene markup (hook, catch, three buckets, hardware, tiers 1–4, tools, decision, outro) |
| `src/20..22-tl-*.js` | GSAP master timeline (`paused: true`) |
| `audio/vo.flac` | Clean VO (48 kHz stereo, 671.000 s source trimmed to length) |
| `audio/cues.json` | Sparse SFX cue sheet (peak -17 dBFS) |
| `tools/build_html.py` | Assembles `src/` → `index.html` |
| `tools/build_audio.py` | VO decode → SFX → premix (no music) → 2-pass loudnorm to -14 LUFS |
| `tools/finalize.py` | Mux + H.264/AAC encode (`--target social`) |
| `tools/qa.py` | Loudness / peak / cue QA |
| `.github/workflows/render.yml` | Audio job, 8-shard render matrix, concat + finalize + QA + release |

## Build

```bash
python tools/build_html.py
python tools/build_audio.py
npx hyperframes check .
```

CI (on push to `main` or manual dispatch):

```bash
npx hyperframes browser ensure
npx hyperframes render . -o renders/shard_N.mp4 --start S --end E --quality delivery --workers 4 --strict
# then concat -> finalize --target social -> qa -> artifact + release v1.0
```

Output artifact: `out/onemoretab_ep01_local_ai_8_to_64gb.mp4` (also attached to GitHub Release `v1.0`).

## Brand

Palette `#14171D` / `#F7F8FA` / `#1E232D` / `#323A4A` / `#F6D32D` / `#2D6BFF` / `#22C55E` / `#EF4444`. Fonts Inter Tight (display), Plus Jakarta Sans (UI), JetBrains Mono (mono) — all vendored locally, OFL.
