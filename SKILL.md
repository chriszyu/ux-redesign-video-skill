---
name: ux-redesign-video-skill
description: Create before-and-after UI redesign videos for case studies and product presentations from layered SVGs, JPEG/PNG screenshots, or recordings. Use when explaining changes to interface components, visual hierarchy, or interaction through a measured morph.
---

# UX Redesign Video Skill

1. Inspect both approved states. Align the viewport and choose the input path per region. Read [SVG inputs](references/svg-input.md) for editable vectors and outlined text. Read [raster inputs](references/raster-input.md) for JPEG/PNG captures, bitmaps embedded in SVGs, and stills from recordings. Use approved moments from recordings and show inferred behavior only when separately supported.
2. Match elements across states by role and identity. Build an editable, time-driven HTML/SVG scene on one coordinate system. Interpolate the bounds, radii, positions, and spacing of persistent components. Give additions and removals their own motion. When elements share an alignment line, derive their animated and final positions from the same geometry.
3. Use progressive disclosure. Give each distinct, meaningful change a phase. During a phase, animate equivalent changes together and show their brackets together. Track the actual animated bounds and annotate one representative bracket with a useful dimension or short label. Keep completed changes visible, clear their guides, and hold later changes for their own phases. A workflow might morph cards, then reveal step numbers, then reveal path labels.
4. Preserve approved endpoints and wording. Register the closing state at the same scale and position as the animation and carry approved corrections through the hold. Keep measurement labels appropriate to the measured property. For a portfolio or deck, default to a silent 16:9 H.264 MP4 and provide a scrubbable HTML preview when useful.
5. Verify the rendered preview and the export with [video QA](references/qa.md). Record meaningful reconstruction choices or source corrections in the handoff where they affect interpretation.
