# UX Redesign Video Skill

An AI agent skill for turning before-and-after UI designs into animated UX redesign videos from layered SVGs, screenshots or recordings. Use **Blueprint Morph** motion to communicate changes in a portfolio case study, design critique or stakeholder presentation.

[![ux-redesign-video-skill trailer](examples/trailer/trailer.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/trailer/trailer.mp4)

[Download the 1080p 60fps trailer MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/trailer/trailer.mp4) · [Interactive trailer HTML (download to scrub locally)](examples/trailer/trailer.html) · [See Relay example assets](examples/workflow-redesign/README.md)

The trailer above is styled in a stark editorial drafting system (`Helvetica Neue` + `Martian Mono`, Void Dark ↔ Lab Paper polarity, `4-dot` corner reticles) and walks through a calm 23.5-second dark-mode SaaS navigation & home overhaul (`MERIDIAN`): grouped workstream navigation, reclaiming a redundant `232px` sidebar, and structuring a 3-tier Home (`Summary → Active Work → Trends`). The `Relay` example below was rendered identically from editable SVGs and from flattened PNG screenshots.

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
- **Sequential `Cue → Morph → Absorb` pacing:** Each distinct UX change unfolds in its own single-focus beat (`~3.0–4.2s` per beat: `0.45–0.55s` cueing, `1.65–2.05s` deliberate architectural glides, and `1.05–1.35s` settle time) so viewers can follow every detail.
- **Flexible inputs:** Works from layered SVGs, JPEG/PNG screenshots (including mismatched resolutions or viewport sizes), hybrid SVGs, or screen recordings.
- **Single source of truth:** Outputs a self-contained, scrubbable HTML preview (with a stage theme toggle) that renders pixel-identically to a silent 1080p 60fps H.264 MP4.

## Visual modes & examples

Every mode runs the same `Relay` release-approval redesign so you can compare how each storytelling layer frames spatial motion:

| Mode | Best for | Staging & visual language | Preview (`15fps` GIF → `60fps` MP4) |
| --- | --- | --- | --- |
| **`minimal` (Blueprint Morph)** | Clean portfolio reels, subtle UI polish | Adaptive dark/light dot-grid stage, `1px` dashed bounds, Before ghost outlines, alignment calipers | [![Relay minimal Blueprint Morph](examples/workflow-redesign/demo.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4) |
| **`annotated` (Callout Pills)** | Design critiques, stakeholder decks | Adds live `BEFORE → AFTER` status pill and floating callout cards with curved dashed leader arrows | [![Relay annotated callout pills](examples/workflow-redesign/demo-annotated.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-annotated.mp4) |
| **`schematic` (Architectural Redline)** | IA restructures, nav/layout overhauls | Full-color → monochrome drafting paper CAD wipe, `45°` hatch zones, 4-corner markers, inactive linework dimming | [![Relay architectural schematic redline](examples/workflow-redesign/demo-schematic.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-schematic.mp4) |

## How to install

The root [SKILL.md](SKILL.md) is the canonical implementation. The standard [skills/ux-redesign-video-skill/](skills/ux-redesign-video-skill/) package is generated from it for Agent Skills and compatible plugin hosts. The [portable manifest](plugin.json) and [Claude Code manifest](.claude-plugin/plugin.json) describe the same implementation; verify host support before installing. Review any skill before installing it.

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
cp -R skills/ux-redesign-video-skill/. "$skill_dir/"
```

### Requirements

- **[Google Chrome](https://www.google.com/chrome/)** (or Chromium) for deterministic 60fps headless frame capture. On Linux or Windows, set `CHROME_PATH` if Chrome/Chromium is not in a default install path.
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
4. **Scrub & iterate.** Open the generated self-contained HTML preview in your browser to play, scrub frame-by-frame, toggle between visual `Mode` (`Minimal`, `Annotated`, `Schematic`) and studio backdrop (`Dark`, `Light`, `Paper`), and refine timing or reconstruction details before exporting the final 1080p 60fps MP4.

## Supported inputs

| Input | How the skill handles it |
| --- | --- |
| Layered SVGs | Reuses vector geometry and icons inside an HTML/CSS + inline SVG browser scene. |
| JPEG or PNG screenshots | Rebuilds morphing UI regions in editable HTML/CSS or inline SVG, keeps complex static crops when needed, and normalizes mismatched screen sizes without distortion. |
| SVGs with embedded bitmaps | Combines vector extraction with screenshot reconstruction per region. |
| Screen recordings | Uses approved frames as endpoints and keeps interaction claims grounded in the recording. |

## Try the included example

Clone the repo and build or render the included `Relay` release-approval example in any visual mode (`minimal`, `annotated`, or `schematic`) from `svg` or `png` inputs:

```sh
node examples/workflow-redesign/build.mjs svg out
node examples/workflow-redesign/build.mjs png out
node examples/workflow-redesign/build.mjs svg out --mode=annotated
node examples/workflow-redesign/build.mjs svg out --mode=schematic

node examples/workflow-redesign/render.mjs out/workflow-redesign-svg.html out/workflow-redesign-svg.mp4 dark 60 minimal
node examples/workflow-redesign/render.mjs out/workflow-redesign-png.html out/workflow-redesign-png.mp4 dark 60 minimal
node examples/workflow-redesign/render.mjs out/workflow-redesign-svg-annotated.html out/workflow-redesign-annotated.mp4 dark 60 annotated
node examples/workflow-redesign/render.mjs out/workflow-redesign-svg-schematic.html out/workflow-redesign-schematic.mp4 paper 60 schematic
```

See [examples/workflow-redesign/README.md](examples/workflow-redesign/README.md) for the full `Relay` beat timelines and reproduction details.

## What's inside

- [`SKILL.md`](SKILL.md) — Core Blueprint Morph workflow and rules.
- [`references/motion-and-staging.md`](references/motion-and-staging.md) — Dark/light dot-grid studio tokens, `Cue → Morph → Absorb` pacing, ghost bounds, and Blueprint HUD specs.
- [`references/rendering.md`](references/rendering.md) — Deterministic HTML hook contract (`window.__setTime`, `window.__setTheme`) and 60fps Chrome + FFmpeg export commands.
- [`references/svg-input.md`](references/svg-input.md) — Vector extraction and HTML/CSS + inline SVG composition.
- [`references/raster-input.md`](references/raster-input.md) — Selective screenshot reconstruction and mismatched screen-size normalization.
- [`references/qa.md`](references/qa.md) — Visual contrast, guide melt-away, and export verification checklist.
- [`examples/trailer/`](examples/trailer/trailer.html) — Self-contained 23.5s sizzle-reel trailer HTML, 1080p 60fps MP4, and README preview GIF.
- [`examples/workflow-redesign/`](examples/workflow-redesign/README.md) — Source inputs, Blueprint Morph scene, and reproducible SVG and PNG paths.

## License and safe use

The original code and skill documentation are available under the [MIT License](LICENSE). See [asset rights](ASSET-RIGHTS.md) for the example media and third-party materials. Only supply approved designs and remove sensitive data. The skill is Markdown guidance; the agent host’s privacy and network behavior, browser rendering and the local tools you invoke may differ.

## Maintaining the portable skill

Edit root `SKILL.md` and `references/`, then run `python3 scripts/sync_skill.py` and `python3 scripts/sync_skill.py --check` to keep the standard package identical. Do not edit the generated copies manually.

## Changelog

- **v2.5** — Redesigned the 23.5s GitHub trailer (`examples/trailer/trailer.html`, `trailer.mp4`, and `trailer.gif`) in the editorial drafting system (`Helvetica Neue` + embedded `Martian Mono`, Void Dark ↔ Lab Paper polarity, `48px` hairline grid, `4-dot` corner reticles) with slower, calmer pacing centered on a dark-mode SaaS navigation & home overhaul (`MERIDIAN`).

- **v2.4** — Added a 23.5-second silent sizzle-reel GitHub trailer (`examples/trailer/trailer.html`, `trailer.mp4`, and `trailer.gif`) featuring an interactive prompt hook, 3-up live mode carousel, architectural schematic dashboard overhaul (`SENTINEL`), normalized 1×/2× PNG morph (`Pulse`), and hero end-card.

- **v2.3** — Slowed beat pacing ~25–30% (~`3.0–4.2s` per beat, `0.45–0.55s` Cue, `1.65–2.05s` Morph, `1.05–1.35s` Absorb, `1.6–1.8s` Before / `2.4–2.6s` After holds) so viewers can appreciate every transition; upgraded `examples/workflow-redesign/` to all three visual modes (`minimal`, `annotated`, `schematic`) with live mode/stage toggles; added the Visual Modes showcase and changelog to `README.md`.
- **v2.2** — Added spotlight linework dimming (`0.22–0.28` opacity on inactive regions) in `schematic` mode and strict separation of multi-zone structural beats (e.g., expanding navigation before collapsing panels or inserting new IA anchors).
- **v2.1** — Introduced three selectable visual modes (`minimal`, `annotated`, `schematic`), warm drafting-paper (`paper`) studio backdrop, full-color ↔ monochrome CAD scanner wipes, `45°` diagonal hatch zones, and 4-corner bounding markers.
- **v2.0** — Upgraded to high-contrast adaptive dark/light dot-grid studio staging, Before-bounds ghost outlines, sequential `Cue → Morph → Absorb` beat rhythm, and optical-scale normalization for mismatched screenshot resolutions.
