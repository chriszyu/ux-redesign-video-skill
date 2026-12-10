# Release approval workflow

This example renders the same 12.0s **Blueprint Morph** redesign from authored SVGs and flattened screenshots on an obsidian-forest dot-grid studio stage, paced in sequential **Cue → Deliberate Morph → Absorb** beats.

| Input | Before | After |
| --- | --- | --- |
| SVG | [before.svg](inputs/before.svg) | [after.svg](inputs/after.svg) |
| PNG | [before.png](inputs/before.png) | [after.png](inputs/after.png) |

| Time | Beat |
| --- | --- |
| `0:00.0` | Clean Before hold (`1.4s`) |
| `0:01.4` | **Beat 1 (Cue → Morph → Absorb):** Blueprint frame & card brackets lock on; Before-bounds ghost outlines linger while `Configure`/`Edit` buttons fold away, cards glide from `272×90 R7` to `346×61 R13`, and descriptions appear |
| `0:04.5` | **Beat 2 (Cue → Morph → Absorb):** Vertical dashed alignment rail draws down the left spine, then step badges `1`, `2`, `3` stagger in cleanly with a `16px` spacing tick |
| `0:07.1` | **Beat 3 (Cue → Morph → Absorb):** Horizontal fork rail draws across the branches, then `Approved` and `Changes needed` pills enter symmetrically |
| `0:09.2` | All drafting guides and telemetry melt smoothly to `0%`; camera glides back to `1.00×` |
| `0:09.8` | Pristine settled After hold (`2.15s`) |

[SVG demo MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4) · [PNG reconstruction MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-png.mp4)

## Reproduce the example

From the repository root, use Node.js 22 or later to build both self-contained HTML previews. Open either HTML file in your browser to scrub the timeline or toggle between `Dark` and `Light` studio backdrops.

```sh
node examples/workflow-redesign/build.mjs svg out
node examples/workflow-redesign/build.mjs png out
```

The SVG build reads the annotated vector components from the sample files. The PNG build uses [a prepared mapping](raster-layout.json) measured and transcribed from the screenshots. Both use [the same scene and timeline](scene.mjs).

To render either HTML preview to a 1080p 60fps H.264 MP4 using Google Chrome and FFmpeg:

```sh
node examples/workflow-redesign/render.mjs out/workflow-redesign-svg.html out/workflow-redesign-svg.mp4 dark 60
node examples/workflow-redesign/render.mjs out/workflow-redesign-png.html out/workflow-redesign-png.mp4 dark 60
```
