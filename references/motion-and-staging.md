# Motion, Staging, and Blueprint HUD

Use these visual and timing tokens so redesign videos feel crisp, deliberate, and effortless to follow at portfolio or slide embed sizes.

## Studio Stage (`theme: dark | light | auto`)

When `theme` is `auto`, inspect the UI surface luminance:
- **Light-mode UI → Dark Dot-Grid Studio (`dark`)**
  - Base backdrop: deep obsidian with a subtle brand-tinted radial center glow (e.g., obsidian-forest `#0A0F0D → #15221D` for green UIs; obsidian-plum `#0B0914 → #1B1332` for purple UIs; neutral `#0B0D11 → #151922` otherwise).
  - Dot matrix: `24px` spacing, `1px` radius dots at `10–14%` opacity, masked softly near the edges.
  - Window bezel & shadow: `1px solid rgba(255, 255, 255, 0.10)` + multi-layer drop shadow (`0 30px 90px rgba(0,0,0,0.62), 0 8px 24px rgba(0,0,0,0.35)`).
- **Dark-mode UI (or explicit `light` preset) → Light Elevated Studio (`light`)**
  - Base backdrop: neutral studio off-white `#F5F6F8` with `#FFFFFF` center radial lift.
  - Dot matrix: `24px` spacing, `1px` dots in `rgba(15, 23, 42, 0.08)`.
  - Window bezel & shadow: `1px solid rgba(15, 23, 42, 0.09)` + soft deep shadow (`0 28px 72px rgba(15, 23, 42, 0.14), 0 6px 18px rgba(15, 23, 42, 0.06)`).

Size the UI window to occupy ~`66–78%` of the `1920 × 1080` frame (`80–120px` outer margin) so extended drafting hairlines have room to breathe without clipping.

## Sequential "Cue → Deliberate Morph → Absorb" Choreography

Never morph unrelated regions (such as nav chrome, card layout, and step badges) all at once. Give each distinct UX change its own sequential beat (~`2.5–3.3s` per beat, totaling `10–15s` for full workflows or `5–7s` for compact single-component widgets):

| Phase | Duration | Behavior |
| --- | --- | --- |
| **Before hold** | `1.40s – 1.50s` | Pristine initial state. Guides at `0%`, camera at `1.00×`. |
| **Beat: Cue** | `0.35s – 0.40s` | Target brackets, animated dashed alignment rails (`stroke-dashoffset`), or initial dimension readouts lock on *before* motion starts so the viewer's eye lands first. |
| **Beat: Deliberate Morph** | `1.25s – 1.55s` | Smooth architectural glide (`easeInOutQuart` for containers; `0.65–0.90s` gentle spring with `120–180ms` readable staggers for badges/pills). Keep a faint dashed **Before-bounds ghost outline** (`opacity ~0.22`) behind morphing cards so the spatial change is unmistakable. |
| **Beat: Absorb** | `0.80s – 1.05s` | Calm settle after the beat lands so the viewer registers the improvement before that beat's guides fade out (`0.35–0.45s`). |
| **Guide melt-away** | `0.60s` | Outer drafting frame, extended hairlines, crosshairs, and telemetry dissolve smoothly to `0%`; camera glides back to `1.00×`. |
| **After hold** | `2.00s – 2.20s` | Completely clean settled final UI (`0%` overlays). |

### Architectural Glide & Gentle Spring Helpers

Use smooth `easeInOutQuart` (`1.25–1.55s`) for container bounds, polarity transitions, and camera travel so viewers can read the geometry changing in real time, and reserve gentle springs (`0.65–0.90s`, `120–180ms` stagger) for small badges, pills, and cards entering a branch:

```js
function easeInOutQuart(t, start, dur) {
  const x = Math.max(0, Math.min(1, (t - start) / dur));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

function spring(t, start, dur = 0.72, overshoot = 0.04) {
  const x = Math.max(0, Math.min(1, (t - start) / dur));
  if (x === 0 || x === 1) return x;
  const decay = Math.exp(-7.2 * x);
  const osc = Math.cos(x * Math.PI * (overshoot > 0 ? 2.05 : 1.0));
  return 1 - decay * (1 + (1 - x) * overshoot * 3.2) * osc;
}
```

## Blueprint Drafting HUD Rules

Drafting guides explain *the detail of each change* during motion and vanish completely at rest:
- **Outer drafting frame:** `1px` dashed border (`stroke-dasharray: 4 4`) around the UI window, `56px` bleeding extended corner hairlines, `7px` `+` registration ticks, and `11px` monospace viewport telemetry (`1120 × 590   t=2.40s`).
- **Before-bounds ghost outlines:** While a container morphs width/height/position, leave its original bounds behind as a faint dashed outline (`opacity: 0.22`) that fades cleanly once the card lands.
- **Animated alignment rails:** Draw vertical or horizontal dashed alignment spines (`stroke-dashoffset`) during the `0.35s` Cue before staggered badges or branch pills enter along that rail.
- **Spacing & dimension ticks:** Show live compact dimension deltas (`272×90 → 346×61  R13`) alongside morphing cards and Ref 2–style end-capped gap ticks (e.g. `16`) where alignment spacing matters.
- **Never include:** Static top slide titles (`"Workflow redesign"`), bottom explanatory paragraphs, or tautological labels (`"Step number"`, `"Path label"`).

## Optional: Annotated Callout Mode

Enable this mode **only** when the user explicitly requests text callouts or design rationale highlights (such as color, navigation, or IA callouts):

- **Floating status pills (`× Problem` → `✓ Solved`):**
  - **Light studio (`light`):** Problem state `#FDECEE` fill / `#F5B8C0` border / `#B42318` text; Solved state `#E8F8F0` fill / `#9AE6B4` border / `#15803D` text.
  - **Dark studio (`dark`):** Problem state `rgba(224, 82, 82, 0.16)` fill / `rgba(245, 130, 140, 0.38)` border / `#FCA5A5` text; Solved state `rgba(34, 197, 94, 0.16)` fill / `rgba(110, 231, 183, 0.38)` border / `#86EFAC` text.
- **Placement:** Position the status pill cleanly in the top studio margin above the active UI frame (never overlapping in-app headers or the top-left `W × H  t=...s` telemetry). Keep any secondary Blueprint leader callout tags compact (`2–5` words max, `1px` leader line + terminal dot).
- **Strict beat lifecycle:** Enter at **Beat Cue**, flip cleanly mid-morph (`×` → `✓`), hold through **Beat Absorb**, and dissolve smoothly to `0%` before the next beat begins and before the final **After hold**.
