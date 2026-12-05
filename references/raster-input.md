# Raster reconstruction

Use this path for JPEG or PNG screenshots, embedded bitmap regions, and frames from recordings.

- Normalize the reference states to a shared viewport. Inspect edge, baseline, and spacing changes at full size before deciding which regions need editable layers.
- Group repeated components by role. Use visible edges and whitespace to approximate their bounds, radius, color, typography, and alignment. Infer design intent from both states and repeated components.
- Reconstruct moving regions as editable HTML/CSS or inline SVG. Use the original pixels for complex static imagery when that improves fidelity. Keep each rebuilt component in the same source coordinate system so routes, badges, and overlays can follow it.
- For matching elements, animate shared geometry and treat added or removed content as separate layers. If a source is too soft to resolve a detail, use a visually plausible approximation and note significant reconstruction choices in the handoff.
- Compare rebuilt endpoints to the supplied screenshots using side-by-side views or an overlay. Prioritize geometry, spacing, text baselines, and important alignments. Check that the final hold preserves the approved corrections.
