# SVG Inputs

Use this path when the approved Before and After states are provided as layered vector SVGs (or contain editable shapes, icons, and outlined glyphs).

- **Normalize the viewport first.** Inspect both SVGs at full size, resolve `viewBox`, root transforms, and clip paths onto one shared coordinate system matching the approved framing.
- **Inventory layers by role.** Extract persistent components (cards, nav bars, connectors, buttons), added/removed elements (step badges, branch pills), and reusable inline `<svg>` icons. Route any embedded bitmaps to [raster reconstruction](raster-input.md).
- **Compose in HTML/CSS + inline SVG.** Render the staged scene inside the browser preview using crisp UI typography (`-apple-system, BlinkMacSystemFont, "Inter", sans-serif`), subtle card elevation, and inline `<svg>` vectors for icons, connectors, and Blueprint drafting overlays.
- **Morph shared bounds; transition incompatible interiors.** Interpolate position, width, height, and border-radius smoothly with spring easing, dynamically updating connector paths to follow card edges. For icons or copy that change structure, crossfade or collapse/expand cleanly in place.
- **Verify endpoint parity.** Compare `t = 0` and the settled final hold against the rendered source SVGs at the same scale to confirm colors, wording, alignment, and connector anchors match.
