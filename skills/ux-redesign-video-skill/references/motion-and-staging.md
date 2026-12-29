# Motion, Staging, and Visual Modes

Use these visual and timing tokens so redesign videos feel crisp, deliberate, and effortless to follow at portfolio or slide embed sizes.

## Studio Stage (`theme: dark | light | paper | auto`)

When `theme` is `auto`, pick the stage by mode and UI luminance:
- **Light-mode UI (`minimal` / `annotated`) → Dark Dot-Grid Studio (`dark`):** Deep obsidian with a subtle brand-tinted radial glow (e.g. obsidian-forest `#0A0F0D → #15221D`, obsidian-plum `#0B0914 → #1B1332`, or neutral `#0B0D11 → #151922`), `24px` dot matrix (`10–14%` opacity), `1px solid rgba(255,255,255,0.10)` bezel, and deep drop shadow (`0 30px 90px rgba(0,0,0,0.62)`).
- **Dark-mode UI (`minimal` / `annotated`) or explicit `light` → Light Elevated Studio (`light`):** Neutral `#EEF0F4` with `#FFFFFF` center radial lift, `24px` dark dots (`rgba(15,23,42,0.08)`), `1px` bezel, and soft shadow (`0 32px 84px rgba(15,23,42,0.15)`).
- **Architectural Schematic (`schematic`) → Warm Drafting Paper Studio (`paper`):** Warm beige drafting paper `#EAE6DC` with `#F5F2EA` center lift, faint `24px` graphite dot/grid matrix (`rgba(43,46,53,0.09)`), and crisp architectural elevation shadow.

Size the UI window to occupy ~`66–78%` of the `1920 × 1080` frame (`80–120px` outer margin) so extended drafting hairlines, right-margin labels, and top status pills never clip.

## Sequential "Cue → Deliberate Morph → Absorb" Choreography

Never morph unrelated regions all at once. Give each distinct UX change its own sequential beat:

| Phase | Duration | Behavior |
| --- | --- | --- |
| **Before hold** | `1.60s – 1.80s` | Pristine initial state. Guides at `0%`, camera at `1.00×`. |
| **Beat: Cue** | `0.45s – 0.55s` | Target brackets, 4 corner markers, diagonal zone hatching, animated alignment rails, or status pill lock on *before* motion begins. |
| **Beat: Deliberate Morph** | `1.65s – 2.05s` | Smooth architectural glide (`easeInOutQuart` for containers; `0.75–1.05s` gentle spring with `160–240ms` readable staggers for badges/items). Keep a faint dashed **Before-bounds ghost outline** (`opacity ~0.22`) behind morphing cards so the spatial delta is obvious. |
| **Beat: Absorb** | `1.05s – 1.35s` | Calm settle after the beat lands so the viewer registers the change before guides fade (`0.45–0.55s`). |
| **Guide melt-away / Reveal** | `0.85s – 1.70s` | Dissolve all drafting guides to `0%` (or sweep back to full color in `schematic` mode); camera glides back to `1.00×`. |
| **After hold** | `2.40s – 2.60s` | Completely clean settled final UI (`0%` overlays). |

### Architectural Glide & Gentle Spring Helpers

```js
function easeInOutQuart(t, start, dur) {
  const x = Math.max(0, Math.min(1, (t - start) / dur));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

function spring(t, start, dur = 0.85, overshoot = 0.04) {
  const x = Math.max(0, Math.min(1, (t - start) / dur));
  if (x === 0 || x === 1) return x;
  const decay = Math.exp(-7.2 * x);
  const osc = Math.cos(x * Math.PI * (overshoot > 0 ? 2.05 : 1.0));
  return 1 - decay * (1 + (1 - x) * overshoot * 3.2) * osc;
}
```

## Three Visual Modes

### Mode 1: `minimal` (Blueprint Morph — Default)
- **Outer drafting frame:** `1px` dashed border (`stroke-dasharray: 4 4`), `56px` bleeding extended corner hairlines, `7px` `+` registration ticks, and `11px` monospace telemetry (`1120 × 590   t=2.40s`).
- **Before-bounds ghost outlines:** Faint dashed outline (`opacity: 0.22`) left behind while containers morph.
- **Animated alignment rails & spacing ticks:** Progressive rail draws (`stroke-dashoffset` or length interpolation), live `W×H  R` caliper ticks, and inline gap dimension ticks (`16`).
- **Zero** static titles, bottom prose captions, or tautological labels.

### Mode 2: `annotated` (Callout Pills)
Builds on `minimal` when the user explicitly requests text callouts or design rationale highlights:
- **Floating status pills (`× Problem` → `✓ Solved`):**
  - *Light / paper stage:* Problem `#FDECEE` fill / `#F5B8C0` border / `#B42318` text; Solved `#E8F8F0` fill / `#86EFAC` border / `#15803D` text.
  - *Dark stage:* Problem `rgba(224,82,82,0.18)` / `rgba(245,130,140,0.45)` / `#FCA5A5`; Solved `rgba(34,197,94,0.18)` / `rgba(110,231,183,0.45)` / `#86EFAC`.
- **Placement:** Center in the top studio margin above the UI frame (`y = -34`) so pills never collide with in-app headers or top-left `W × H` telemetry. Keep any secondary `1px` leader tags compact (`2–5` words).
- **Lifecycle:** Enter at **Beat Cue**, flip cleanly mid-morph (`×` → `✓`), hold through **Beat Absorb**, and dissolve to `0%` before the next beat and before the final hold.

### Mode 3: `schematic` (Architectural Redline)
Best for major structural, navigation, IA, and multi-region layout overhauls:
- **Color → Linework → Color Wipes:** Start with `1.45s` full-color Before hold, sweep a `1.5px` `#C83E3B` drafting scan line via animated `clipPath` (`~1.2s`) into clean monochrome graphite linework (`#2B2E35` strokes on warm `#F3F0E8` drafting paper), run all structural beats in crisp schematic view, then sweep back (`~1.3s`) into the full-color After UI.
- **CAD Redline Grammar (`#C83E3B`):**
  - **45° diagonal hatching:** `<pattern id="redHatch" width="8" height="8" patternTransform="rotate(45)">` (`stroke: rgba(200, 62, 59, 0.24)`) filling large removed or reorganized zones (such as collapsed sidebars or deprecated grid regions).
  - **4 corner bounding marker dots:** `3.5 × 3.5px` solid `#C83E3B` squares anchored at the four corners of focal bounding boxes.
  - **Dotted construction guidelines:** `stroke-dasharray: 2 4` projecting alignment across the canvas and out to margin CAD tags (`01 SKIM`, `02 TRIAGE`, `03 TRENDS`).
  - **Red CAD dimension lines:** Arrow-headed width/height callouts (`292px → 168px`).
  - **Workstream accordion walkthroughs:** When left-rail IA groupings change, open each redesigned accordion sequentially inside the schematic rail so viewers see how features cluster by workstream.
  - **Spotlight dimming:** While a beat highlights one architectural region (such as the left rail, side panel, top bar, or workspace), soften all inactive schematic linework to `0.22–0.28` opacity so the active region, redlines, and 45° hatching command immediate focus.
  - **Separate structural beats:** Never combine left-nav reorganization and side-panel removal into the same beat; run navigation expansion/clustering, side-panel migration, top-bar splits, and new landing-page/workspace reveals sequentially.
