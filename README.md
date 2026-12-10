# UX Redesign Video Skill

Turn any before-and-after UI design into a crisp, portfolio-ready **Blueprint Morph** video from layered SVGs, screenshots, or recordings using Claude, Codex, Gemini, Antigravity, or your favorite coding agent.

[![Relay workflow redesign Blueprint Morph demo](examples/workflow-redesign/demo.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4)

[Download the 1080p 60fps MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4) · [See source assets and reproduction steps](examples/workflow-redesign/README.md)

The demo above uses a fictional release-approval workflow (`Relay`). The exact same redesign was rendered from editable SVGs and from flattened PNG screenshots.

<details>
<summary>Compare the source designs</summary>

| Before | After |
| --- | --- |
| ![Original workflow with three action buttons](examples/workflow-redesign/inputs/before.png) | ![Redesigned workflow with descriptions, step numbers, and path labels](examples/workflow-redesign/inputs/after.png) |

</details>

## Problem

Static before-and-after slides force reviewers to play spot-the-difference. Default AI animations swing the other way—jarring crossfades, sluggish motion, or cluttered explanatory captions that distract from the design itself.

## What UX Redesign Video Skill can do

- **Three visual modes for any storytelling level:**
  - **`minimal` (Default — Blueprint Morph):** Clean adaptive studio (`dark` dot-grid for light UIs, `light` studio for dark UIs) with `1px` dashed bounds, Before-bounds ghost outlines, animated alignment rails, and spacing ticks—zero prose captions.
  - **`annotated` (Callout Pills):** Adds floating `× Problem` → `✓ Solved` status pills and compact `1px` leader tags (`2–5` words) scoped strictly to each active beat.
  - **`schematic` (Architectural Redline):** Opens in full color, wipes into monochrome graphite linework on warm drafting paper, highlights structural IA/layout shifts with CAD redlines, 45° diagonal hatching, 4 corner marker dots, and dotted construction lines, then wipes back into the full-color After UI.
- **Sequential `Cue → Morph → Absorb` pacing:** Each distinct UX change unfolds in its own single-focus beat (`~2.5–3.5s` per beat: `0.35s` cueing, `1.25–1.60s` deliberate architectural glides, and calm settle time) so viewers can follow every detail.
- **Flexible inputs:** Works from layered SVGs, JPEG/PNG screenshots (including mismatched resolutions or viewport sizes), hybrid SVGs, or screen recordings.
- **Single source of truth:** Outputs a self-contained, scrubbable HTML preview (with a stage theme toggle) that renders pixel-identically to a silent 1080p 60fps H.264 MP4.

## How to install

Paste this into your agent (Claude Code, Codex, Antigravity, Cursor, or Gemini):

```text
Install the ux-redesign-video-skill globally from https://github.com/chriszyu/ux-redesign-video-skill
```

Or install directly with `npx`:

```sh
npx skills add chriszyu/ux-redesign-video-skill --skill ux-redesign-video-skill --global --yes
```

Or install manually for Codex / local skill folders:

```sh
git clone https://github.com/chriszyu/ux-redesign-video-skill.git
cd ux-redesign-video-skill
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/ux-redesign-video-skill"
mkdir -p "$skill_dir"
cp SKILL.md "$skill_dir/"
cp -R references "$skill_dir/"
```

### Requirements

- **[Google Chrome](https://www.google.com/chrome/)** (or Chromium) for deterministic 60fps headless frame capture.
- **[Node.js](https://nodejs.org) 22+** and **[FFmpeg](https://ffmpeg.org)** to run the included CLI build and MP4 export scripts (`build.mjs` and `render.mjs`). *(On macOS without Node or FFmpeg installed, an agent can also drive Chrome DevTools Protocol via Python and encode 60fps H.264 MP4s natively with Swift `AVFoundation`.)*

## How to use it

1. **Install.** Paste the install prompt above into your agent once.
2. **Provide your Before and After states.** Attach or point to two SVGs, PNG/JPEG screenshots (different screen sizes or Retina vs. `1×` captures are normalized automatically by optical scale without stretching), or an approved screen recording.
3. **Prompt.** Give a short brief or let the skill sequence the changes automatically:

   ```text
   Use ux-redesign-video-skill on before.png and after.png.
   Create a silent 1080p 60fps MP4 and scrubbable HTML preview
   with a dark studio stage. Show the card reflow first, then
   step numbers, then branch labels.
   ```

   You can customize in plain English: pick a visual mode (`minimal`, `annotated`, or `schematic`), choose a stage backdrop (`dark`, `light`, or `paper`), adjust beat pacing slower or faster, specify beat order, crop to a shared UI region, or provide exact copy/design tokens if precision matters.
4. **Scrub & iterate.** Open the generated self-contained HTML preview in your browser to play, scrub frame-by-frame, toggle between `Dark` and `Light` studio backdrops, and refine timing or reconstruction details before exporting the final 1080p 60fps MP4.

## Supported inputs

| Input | How the skill handles it |
| --- | --- |
| Layered SVGs | Reuses vector geometry and icons inside an HTML/CSS + inline SVG browser scene. |
| JPEG or PNG screenshots | Rebuilds morphing UI regions in editable HTML/CSS or inline SVG, keeps complex static crops when needed, and normalizes mismatched screen sizes without distortion. |
| SVGs with embedded bitmaps | Combines vector extraction with screenshot reconstruction per region. |
| Screen recordings | Uses approved frames as endpoints and keeps interaction claims grounded in the recording. |

## Try the included example

Clone the repo and build or render the included `Relay` release-approval example (`svg` or `png` mode):

```sh
node examples/workflow-redesign/build.mjs svg out
node examples/workflow-redesign/render.mjs out/workflow-redesign-svg.html out/workflow-redesign-svg.mp4 dark 60
```

See [examples/workflow-redesign/README.md](examples/workflow-redesign/README.md) for the full `Relay` beat timeline and both SVG and PNG commands.

## What's inside

- [`SKILL.md`](SKILL.md) — Core Blueprint Morph workflow and rules.
- [`references/motion-and-staging.md`](references/motion-and-staging.md) — Dark/light dot-grid studio tokens, `Cue → Morph → Absorb` pacing, ghost bounds, and Blueprint HUD specs.
- [`references/rendering.md`](references/rendering.md) — Deterministic HTML hook contract (`window.__setTime`, `window.__setTheme`) and 60fps Chrome + FFmpeg export commands.
- [`references/svg-input.md`](references/svg-input.md) — Vector extraction and HTML/CSS + inline SVG composition.
- [`references/raster-input.md`](references/raster-input.md) — Selective screenshot reconstruction and mismatched screen-size normalization.
- [`references/qa.md`](references/qa.md) — Visual contrast, guide melt-away, and export verification checklist.
- [`examples/workflow-redesign/`](examples/workflow-redesign/README.md) — Source inputs, Blueprint Morph scene, and reproducible SVG and PNG paths.
