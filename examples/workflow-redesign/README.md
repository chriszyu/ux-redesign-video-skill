# Release approval workflow

This original example shows the same redesign from authored SVGs and flattened screenshots.

| Input | Before | After |
| --- | --- | --- |
| SVG | [before.svg](inputs/before.svg) | [after.svg](inputs/after.svg) |
| PNG | [before.png](inputs/before.png) | [after.png](inputs/after.png) |

| Time | Change |
| --- | --- |
| 0:00 | Before |
| 0:02 | Cards morph together and descriptions appear |
| 0:08 | All three step numbers appear together |
| 0:13 | Both path labels appear together |
| 0:18 | Final design holds |

[SVG demo MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-svg.mp4) · [PNG reconstruction MP4](https://raw.githubusercontent.com/chriszyu/ux-redesign-video-skill/main/examples/workflow-redesign/workflow-redesign-png.mp4)

## Reproduce the example

From the repository root, use Node.js 22 or later to build both self-contained HTML previews. Open either HTML file in your browser.

```sh
node examples/workflow-redesign/build.mjs svg out
node examples/workflow-redesign/build.mjs png out
```

The SVG build reads the annotated vector components from the sample files. The PNG build uses [a prepared mapping](raster-layout.json) measured and transcribed from the screenshots. Both use [the same scene and timeline](scene.mjs). For your own inputs, the skill matches and reconstructs the components before building the timeline.

To render the example to video, use Sharp for frame generation and FFmpeg for encoding. Run the render step with `png` and a separate frame directory to encode the screenshot version.

```sh
npm install --no-save --package-lock=false sharp@0.35.5
node examples/workflow-redesign/render.mjs svg out/svg-frames
ffmpeg -framerate 30 -i out/svg-frames/%05d.jpg -c:v libx264 -pix_fmt yuv420p -movflags +faststart -an out/workflow-redesign-svg.mp4
```
