# SVG inputs

Use this path for editable vector objects, shapes, and outlined glyphs in the before and after designs.

- Render both SVGs before extracting elements. Resolve the viewBox, transforms, masks, and clipping into a shared viewport and preserve the approved endpoint framing.
- Inventory the paths, shapes, text, and embedded images by region. Route moving bitmap regions to [raster reconstruction](raster-input.md). Preserve static raster details as source layers or crops.
- Match by visible role and component identity. Reuse original paths, icons, and wordmarks where practical. Interpolate shared bounds and radii. For paths with incompatible geometry, animate the enclosing component and transition its contents in place.
- Use font size when editable text has a known size. For outlined text, label a measured outline as glyph height. Anchor measurements and guides to the geometry at that frame.
- Compare the opening and closing scene to the source SVG renders at the same scale. Preserve source-based layer ordering, font appearance, and connector alignment.
