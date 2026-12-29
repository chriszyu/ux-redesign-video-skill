---
name: ux-redesign-video-skill
description: Create before-and-after UI redesign videos for portfolio case studies, design critiques and stakeholder presentations from layered SVGs, screenshots or recordings. Use when a designer needs to explain a redesign through readable sequential motion. Supports Minimal Blueprint Morph, Annotated Callout Pills and Architectural Schematic Redline.
license: MIT
metadata:
  author: Chris Yu
  version: "2.5.0"
---

# UX Redesign Video Skill

1. **Inspect and normalize both approved states.** Align the coordinate system and decide the input strategy per region: read [SVG inputs](references/svg-input.md) for layered vectors and outlined glyphs, or [raster inputs](references/raster-input.md) for JPEG/PNG captures, embedded bitmaps, and recording stills (including mismatched screen sizes).
2. **Choose the visual mode and contrasting studio stage.** Wrap the UI inside an elevated floating frame with multi-layer drop shadows and a `1px` bezel. Select the visual mode (`minimal` | `annotated` | `schematic`, see [motion and staging](references/motion-and-staging.md)):
   - **`minimal` (Blueprint Morph — Default):** Adaptive dark/light dot-grid studio (`dark` for light-mode UIs, `light` for dark-mode UIs), `1px` dashed bounds, Before-bounds ghost outlines, animated alignment rails, spacing/dimension ticks, and zero prose captions or pills.
   - **`annotated` (Callout Pills):** Adds floating `× Problem` → `✓ Solved` status pills and compact `1px` leader tags (`2–5` words max) scoped strictly to each active beat.
   - **`schematic` (Architectural Redline):** Ideal for wholesale IA, navigation, and foundational layout redesigns. Opens in full-color Before UI → wipes into monochrome graphite linework on warm drafting paper → highlights structural reorganization with CAD redlines, 45° diagonal hatching over large changed zones, 4 corner bounding marker dots, dotted construction lines, red dimension calipers, and optional `× → ✓` status pills → wipes cleanly back into the full-color After UI.
3. **Build one deterministic HTML/CSS/SVG scene with sequential, readable beats.** Expose `window.__setTime(t)`, `window.__setTheme(mode)`, and `window.__setMode(mode)` on one shared coordinate system. Scale duration to the number of distinct UX changes (~`3.0–4.2s` per sequential beat, typically `14–30s` for full workflows or `7–9s` for single-component widgets). Give each beat a **Cue (`0.45–0.55s`) → Deliberate Morph (`1.65–2.05s`, `160–240ms` staggers) → Absorb (`1.05–1.35s`)** rhythm framed by clean endpoints (`1.6–1.8s` Before hold, `2.4–2.6s` After hold) and gentle camera push-ins (`1.04–1.12×`).
4. **Keep guides strictly scoped to transformation.** Dissolve all drafting bounds, hatching, redlines, corner markers, and status pills cleanly to `0%` before the final hold. Never use static top slide titles, bottom prose captions, or tautological labels (`Step number`, `Path label`).
5. **Render at 60fps and verify.** Capture deterministic frames directly from the HTML scene via Headless Chrome and encode a silent 16:9 1080p H.264 MP4 (plus scrubbable HTML preview) using [rendering](references/rendering.md). Audit readability, guide melt-away, and endpoint parity with [video QA](references/qa.md), and note any material reconstruction choices in the handoff.
