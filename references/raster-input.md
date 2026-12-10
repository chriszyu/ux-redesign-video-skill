# Raster Reconstruction

Use this path for JPEG or PNG screenshots, bitmaps embedded inside SVGs, and approved still frames from screen recordings.

## Selective Hybrid Reconstruction

- **Rebuild morphing UI regions as editable HTML/CSS + inline SVG.** Cards, nav bars, pills, badges, buttons, typography, and connector lines must be real editable elements on the shared coordinate system so bounds, radii, polarity shifts, and text reflows animate cleanly without pixel stretching.
- **Keep complex static imagery as source crops when needed.** Photos, rich illustrations, or complex non-morphing chrome can remain cropped image layers inside the same coordinate space when pixel fidelity beats vector approximation.
- **Group repeated components by role.** Measure bounds, border radii, padding, colors, and alignment baselines from the screenshots so repeated cards and badges share one consistent geometry.

## Handling Mismatched Screen Sizes

Never stretch or distort a screenshot to force two different captures to match. Normalize by case:

1. **Same aspect ratio, different scale (e.g., `1280×720` vs. `2560×1440` Retina):** Normalize both states onto one shared logical CSS coordinate system anchored on optical scale (header height or base body font size) so elements do not falsely grow or shrink.
2. **Different viewport widths or heights:**
   - If caused by accidental capture differences (different browser window sizes), match optical UI scale and normalize/extend canvas margins to a shared viewport (defaulting to the **After** framing) so only real UX changes move.
   - If the container itself intentionally resized (compact drawer → expanded modal, or narrow → wide panel), smoothly morph the app window's own `W × H` on the studio stage while the outer Blueprint frame and extended hairlines track the resize.
3. **Full page vs. tightly cropped component:** Anchor on the overlapping UI region, crop/frame both states consistently to that shared region, and document the framing choice in the handoff.

## Endpoint Parity

- Overlay or side-by-side compare `t = 0` against the Before screenshot and the settled final frame against the After screenshot. Prioritize geometry, nav/canvas polarity, text baselines, icons, and alignment rails, and record any material approximations in the handoff.
