# Workflow Redesign Example (`Relay`)

A self-contained example demonstrating **Minimal Blueprint Morph**, **Annotated Callout Pills**, and **Architectural Schematic Redline** transitions from either crisp vector inputs (`inputs/before.svg`, `inputs/after.svg`) or raster screenshots (`inputs/before.png`, `inputs/after.png` + `raster-layout.json`).

## Timelines

### Minimal & Annotated Modes (`14.8s` @ `60fps`)

| Window | Beat | Behavior |
| --- | --- | --- |
| `0.00 – 1.70s` | **Before hold** | Clean initial `Relay` workflow with inline `Execute` CTAs. |
| `1.70 – 5.70s` | **Beat 1 · Card Reflow** | Cue (`0.50s`) → container morph (`easeInOutQuart`, `1.85s`) with Before-bounds ghost outlines → Absorb (`1.17s`). Drop `Execute` buttons and reveal plain-language descriptions. |
| `5.70 – 9.00s` | **Beat 2 · Scan Order** | Left-gutter alignment rail & `16px` gap caliper → staggered spring entrance of step badges `1–3` (`240ms` staggers). |
| `9.00 – 12.35s` | **Beat 3 · Branch Clarity** | Horizontal fork rail → spring entrance of `Approved` and `Changes needed` route pills → drafting guide melt-away. |
| `12.35 – 14.80s` | **After hold** | Completely settled final UI with `0%` guides. |

In `annotated` mode, frosted callout pills, a live `BEFORE → AFTER` status pill, and curved dashed leader arrows accompany each beat in open canvas margins.

### Architectural Schematic Redline Mode (`17.6s` @ `60fps`)

| Window | Beat | Behavior |
| --- | --- | --- |
| `0.00 – 1.60s` | **Color Before hold** | Full-color starting `Relay` workflow on architectural paper (`paper` stage). |
| `1.60 – 2.95s` | **CAD Wipe 1** | Vertical red scanner line sweeps full-color UI into warm monochrome linework (`#FAF7F0` / `#2A2D34`). |
| `2.95 – 7.05s` | **Beat 1 · Card Geometry** | `45°` diagonal red hatch marks pruned CTAs; inactive chrome dims to `0.28` while cards reflow with ghost bounds and dimension calipers. |
| `7.05 – 10.35s` | **Beat 2 · Step Gutter** | Spotlight shifts to the `+46px` left gutter, `16px` metric caliper, and corner-marked step badges `1–3`. |
| `10.35 – 13.65s` | **Beat 3 · Branch Fork** | Red fork hatch & corner markers frame the `Approved` / `Changes needed` outcome pills. |
| `13.65 – 15.20s` | **CAD Wipe 2** | Reverse color sweep restores the forest-emerald & warm-sage palette with semantic swatch confirmation. |
| `15.20 – 17.60s` | **After hold** | Clean settled full-color final UI (`2.40s`). |

## Build & Render

Build scrubbable HTML previews (supports `Mode: Minimal | Annotated | Schematic` and `Stage: Dark | Light | Paper` toggles in-browser):

```bash
node build.mjs svg out
node build.mjs png out
node build.mjs svg out --mode=annotated
node build.mjs svg out --mode=schematic
```

Render deterministic `1920×1080` `60fps` MP4s via headless Chrome CDP + FFmpeg:

```bash
node render.mjs out/workflow-redesign-svg.html out/workflow-redesign-svg.mp4 dark 60 minimal
node render.mjs out/workflow-redesign-png.html out/workflow-redesign-png.mp4 dark 60 minimal
node render.mjs out/workflow-redesign-svg-annotated.html out/workflow-redesign-annotated.mp4 dark 60 annotated
node render.mjs out/workflow-redesign-svg-schematic.html out/workflow-redesign-schematic.mp4 paper 60 schematic
```
