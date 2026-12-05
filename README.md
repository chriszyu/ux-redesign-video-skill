# UX Redesign Video Skill

Turn two UI states into a short redesign video. Components morph in place, and each distinct change gets a phase with synchronized brackets and one representative annotation.

https://github.com/user-attachments/assets/cc1af5f6-be06-43f2-90d5-fb9a7bfba406


[![Animated demo of a release approval workflow. Cards widen and get descriptions, followed by step numbers and path labels.](examples/workflow-redesign/demo.gif)](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4)

[Download the 1080p demo MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4) · [See the source assets and reproduction steps](examples/workflow-redesign/README.md)

The demo uses a fictional release-approval workflow. The same redesign was rendered from editable SVGs and from flattened PNG screenshots.

<details>
<summary>Compare the source designs</summary>

| Before | After |
| --- | --- |
| ![Original workflow with three action buttons](examples/workflow-redesign/inputs/before.png) | ![Redesigned workflow with descriptions, step numbers, and path labels](examples/workflow-redesign/inputs/after.png) |

</details>

## Quickstart

Clone the repo:

```sh
git clone https://github.com/chriszyu/ux-redesign-video-skill.git
cd ux-redesign-video-skill
```

For a local Codex installation, copy the skill and its references into the Codex skills directory:

```sh
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/ux-redesign-video-skill"
mkdir -p "$skill_dir"
cp SKILL.md "$skill_dir/"
cp -R references "$skill_dir/"
```

Give your agent the two design states, then paste this in a session with the repo open:

```text
Use the UX Redesign Video Skill on examples/workflow-redesign/inputs/before.svg
and examples/workflow-redesign/inputs/after.svg. Create a silent 16:9 MP4
and a scrubbable HTML preview. Morph the cards together, then reveal
the step numbers together, then reveal the path labels. Bracket each
affected element and annotate one representative bracket per phase.
```

For a screenshot run, use the matching `before.png` and `after.png` files in that prompt. The [example](examples/workflow-redesign/README.md) also has direct build commands for its prepared source.

## Choose your inputs

| Inputs | What the skill does |
| --- | --- |
| Layered SVGs | Reuses vector geometry and text where available. |
| JPEG or PNG screenshots | Rebuilds moving regions in editable HTML/CSS or SVG and matches the visible design. |
| SVGs with embedded bitmap regions | Uses vector extraction and screenshot reconstruction where each applies. |
| Screen recordings | Uses approved frames as endpoints and keeps interaction claims grounded in the recording. |

Use the same viewport for both states when possible. Supply exact copy or design values if precise typography or measurements matter.

## What you get

- A silent 16:9 H.264 MP4 for a deck, case study, or portfolio.
- A scrubbable HTML preview when you request it.
- A short handoff that identifies any reconstruction choices that matter to the result.

## Repository guide

| Path | Purpose |
| --- | --- |
| [`SKILL.md`](SKILL.md) | Shared workflow and rules for phased animation and annotations. |
| [`references/svg-input.md`](references/svg-input.md) | Vector extraction and measurement. |
| [`references/raster-input.md`](references/raster-input.md) | Screenshot reconstruction and fidelity checks. |
| [`references/qa.md`](references/qa.md) | Visual and export verification. |
| [`examples/workflow-redesign/`](examples/workflow-redesign/README.md) | Source inputs, original demo, and reproducible SVG and PNG paths. |
