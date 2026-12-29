# Rendering & Deterministic Export

Use the interactive HTML/CSS/SVG preview as the **single source of truth** for the MP4 export so real typography, multi-layer shadows, dot-grid masks, and subpixel springs match pixel-for-pixel.

## Deterministic Scene Contract

Every generated HTML scene must expose:

- `window.__setTime(seconds)` — synchronously updates the DOM/SVG to the exact visual state at `seconds`.
- `window.__setTheme(mode)` — switches between `'dark'`, `'light'`, and `'paper'` studio stages.
- `window.__setMode(mode)` — switches between `'minimal'`, `'annotated'`, and `'schematic'` visual modes.
- URL query parameters:
  - `?export=1` — hides scrub controls and centers the `1920 × 1080` stage edge-to-edge.
  - `?theme=dark|light|paper` — sets the initial studio backdrop.
  - `?mode=minimal|annotated|schematic` — sets the initial visual mode.
  - `?t=<seconds>` — jumps to a timestamp on load for single-frame inspection.

## 60fps MP4 Export (Headless Chrome + FFmpeg)

Capture lossless PNG frames from Headless Chrome (`1920 × 1080`, `deviceScaleFactor: 1`) while stepping `window.__setTime(frame / 60)` and waiting two `requestAnimationFrame` ticks per frame:

```sh
# 1. Build the self-contained HTML preview
node examples/workflow-redesign/build.mjs svg out

# 2. Capture 60fps frames via Headless Chrome CDP and encode H.264 MP4
node examples/workflow-redesign/render.mjs out/workflow-redesign-svg.html out/workflow-redesign-svg.mp4
```

Set `CHROME_PATH` if Chrome or Chromium is installed in a non-default location on macOS, Linux, or Windows.

Recommended FFmpeg encoding flags for silent portfolio/deck MP4s:

```sh
ffmpeg -y -framerate 60 -i frames/%05d.png \
  -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p \
  -movflags +faststart -an output.mp4
```

For a lightweight README looping GIF (`960 × 540` at `20fps` with palette optimization):

```sh
ffmpeg -y -i output.mp4 \
  -vf "fps=20,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=diff[p];[s1][p]paletteuse=dither=bayer" \
  -loop 0 demo.gif
```
