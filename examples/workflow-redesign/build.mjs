import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { duration, frameAt, appWidth, appHeight } from './scene.mjs';

const example = new URL('./', import.meta.url);
const input = name => new URL('inputs/' + name, example);
const states = ['before', 'after'];
const attributes = fragment => Object.fromEntries(
  Array.from(fragment.matchAll(/([\w-]+)="([^"]*)"/g), match => [match[1], match[2]])
);
const decode = value => value.replace(/&(amp|lt|gt|quot|#39);/g,
  (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[entity]
);

function readVector(svg) {
  // The public inputs use authored data-role attributes for this reproducible example.
  if (!svg.includes(`viewBox="0 0 ${appWidth} ${appHeight}"`)) throw new Error('Unexpected SVG viewport');
  const cards = [...svg.matchAll(/<g data-card="([^"]+)">([\s\S]*?)<\/g>(?=<g data-card=|<g opacity="1">|<\/g><rect)/g)].map(([, id, body]) => {
    const value = role => decode(body.match(new RegExp(`<text [^>]*data-role="${role}"[^>]*>([^<]*)`))?.[1] || '');
    const surface = attributes(body.match(/<rect [^>]*data-role="surface"[^>]*>/)[0]);
    return { id, x: +surface.x, y: +surface.y, w: +surface.width, h: +surface.height, radius: +surface.rx,
      title: value('title'), action: value('action'), description: value('description') };
  });
  const routes = [...svg.matchAll(/<g data-route="[^"]+">(<rect [^>]*>)<text [^>]*>([^<]*)/g)]
    .map(([, rect, title]) => ({ title: decode(title), w: +attributes(rect).width }));
  if (cards.length !== 4) throw new Error('Expected four source cards');
  return { cards, routes };
}

export async function loadModel(mode) {
  if (mode === 'svg') {
    const [before, after] = await Promise.all(states.map(async state =>
      readVector(await readFile(input(state + '.svg'), 'utf8'))));
    if (after.routes.length !== 2) throw new Error('Expected two after-state paths');
    return { before, after };
  }
  if (mode === 'png') {
    // This mapping was recovered from the two screenshots and is independent of the SVGs.
    for (const state of states) {
      const png = await readFile(input(state + '.png'));
      if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
          png.readUInt32BE(16) !== appWidth || png.readUInt32BE(20) !== appHeight) {
        throw new Error('Unexpected PNG image or viewport for ' + state);
      }
    }
    return JSON.parse(await readFile(new URL('raster-layout.json', example), 'utf8'));
  }
  throw new Error('Expected input mode svg or png');
}

export async function buildPreview(mode, output) {
  const model = await loadModel(mode);
  const scene = (await readFile(new URL('scene.mjs', example), 'utf8')).replace(/^export /gm, '');
  const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Workflow redesign demo</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:clamp(10px,2vw,24px);background:#eaece3;color:#17362e;font:16px Arial,sans-serif}
main{max-width:min(1440px,calc((100svh - 94px)*16/9));margin:auto}
#screen{aspect-ratio:16/9}svg{display:block;width:100%;height:auto}
.controls{display:flex;align-items:center;gap:14px;padding:8px 16px;border:1px solid #cad2c4;border-radius:10px}
button{min-width:76px;background:#fffefa;color:inherit;border:1px solid #9dae9f;border-radius:6px;padding:7px 10px;font:inherit}
input{flex:1;min-width:0;accent-color:#305e4c}
output{width:74px;text-align:right;font:13px monospace}
</style>
<main>
<div id="screen">${frameAt(0,model)}</div>
<div class="controls">
<button type="button">Play</button>
<input type="range" min="0" max="${duration}" step=".01" value="0" aria-label="Seek through the redesign">
<output>0.00 s</output>
</div>
</main>
<script>
${scene}
const model = ${JSON.stringify(model).replace(/</g,'\\u003c')};
const button = document.querySelector('button');
const slider = document.querySelector('input');
const output = document.querySelector('output');
const screen = document.getElementById('screen');
let time = 0;
let request = null;
let start = null;
function draw(seconds) {
  time = Math.min(seconds, duration);
  screen.innerHTML = frameAt(time, model);
  slider.value = time;
  output.value = time.toFixed(2) + ' s';
}
function stop() {
  if (request !== null) cancelAnimationFrame(request);
  request = start = null;
  button.textContent = time === duration ? 'Replay' : 'Play';
}
function tick(now) {
  if (start === null) start = now - time * 1000;
  draw((now - start) / 1000);
  if (time < duration) request = requestAnimationFrame(tick);
  else stop();
}
button.addEventListener('click', () => {
  if (request !== null) { stop(); return; }
  if (time === duration) draw(0);
  button.textContent = 'Pause';
  request = requestAnimationFrame(tick);
});
slider.addEventListener('input', () => { draw(Number(slider.value)); stop(); });
</script>
</html>`;
  await mkdir(output, {recursive:true});
  await writeFile(resolve(output, `workflow-redesign-${mode}.html`), html);
}

const entry = process.argv[1] && await realpath(process.argv[1]).catch(() => null);
if (entry && import.meta.url === pathToFileURL(entry).href) {
  const mode = process.argv[2] ?? 'svg';
  const output = process.argv[3] ?? 'out';
  await buildPreview(mode, output);
}
