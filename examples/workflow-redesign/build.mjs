import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { duration, appWidth, appHeight, stageStyles, renderAppSvg, cameraTransformAt } from './scene.mjs';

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
  if (!svg.includes(`viewBox="0 0 ${appWidth} ${appHeight}"`)) throw new Error('Unexpected SVG viewport');
  const cards = [...svg.matchAll(/<g data-card="([^"]+)">([\s\S]*?)<\/g>(?=<g data-card=|<g opacity="1">|<\/g><rect)/g)].map(([, id, body]) => {
    const value = role => decode(body.match(new RegExp(`<text [^>]*data-role="${role}"[^>]*>([^<]*)`))?.[1] || '');
    const surface = attributes(body.match(/<rect [^>]*data-role="surface"[^>]*>/)[0]);
    return {
      id,
      x: +surface.x,
      y: +surface.y,
      w: +surface.width,
      h: +surface.height,
      radius: +surface.rx,
      title: value('title'),
      action: value('action'),
      description: value('description')
    };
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
  const initialCam = cameraTransformAt(0);
  const html = `<!doctype html>
<html lang="en" data-theme="dark">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Relay workflow redesign (${mode})</title>
<style>${stageStyles()}</style>
<body class="preview">
  <div class="stage" id="stage">
    <div class="camera" id="camera" style="transform: translateY(${initialCam.shiftY}px) scale(${initialCam.scale})">
      <div class="app-shadow"></div>
      <div class="scene-host" id="sceneHost">${renderAppSvg(0, model, 'dark')}</div>
    </div>
  </div>
  <div class="controls">
    <button type="button" id="playBtn">Play</button>
    <input type="range" id="scrubber" min="0" max="${duration}" step="0.01" value="0" aria-label="Seek through the redesign">
    <output id="timeOut">0.00 s</output>
    <button type="button" id="themeBtn">Light stage</button>
  </div>
<script>
${scene}
const model = ${JSON.stringify(model).replace(/</g, '\\u003c')};
const params = new URLSearchParams(location.search);
let currentTheme = params.get('theme') === 'light' ? 'light' : 'dark';
let currentTime = Math.max(0, Math.min(duration, Number(params.get('t') || 0)));
if (params.get('export') === '1') {
  document.body.classList.remove('preview');
  document.body.classList.add('export');
}
const camera = document.getElementById('camera');
const sceneHost = document.getElementById('sceneHost');
const playBtn = document.getElementById('playBtn');
const scrubber = document.getElementById('scrubber');
const timeOut = document.getElementById('timeOut');
const themeBtn = document.getElementById('themeBtn');
let rafId = null;
let startMs = null;

function fitPreviewCamera() {
  if (document.body.classList.contains('export')) return 1;
  const stage = document.getElementById('stage');
  return stage.clientWidth / width;
}

function draw(seconds) {
  currentTime = Math.max(0, Math.min(duration, seconds));
  const cam = cameraTransformAt(currentTime);
  const k = fitPreviewCamera();
  camera.style.transform = \`translateY(\${cam.shiftY * k}px) scale(\${cam.scale * k})\`;
  sceneHost.innerHTML = renderAppSvg(currentTime, model, currentTheme);
  scrubber.value = currentTime;
  timeOut.value = currentTime.toFixed(2) + ' s';
}

window.__setTime = (seconds) => {
  stop();
  draw(Number(seconds));
};

window.__setTheme = (theme) => {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeBtn.textContent = currentTheme === 'dark' ? 'Light stage' : 'Dark stage';
  draw(currentTime);
};

function stop() {
  if (rafId !== null) cancelAnimationFrame(rafId);
  rafId = startMs = null;
  playBtn.textContent = currentTime >= duration ? 'Replay' : 'Play';
}

function tick(now) {
  if (startMs === null) startMs = now - currentTime * 1000;
  draw((now - startMs) / 1000);
  if (currentTime < duration) rafId = requestAnimationFrame(tick);
  else stop();
}

playBtn.addEventListener('click', () => {
  if (rafId !== null) { stop(); return; }
  if (currentTime >= duration) draw(0);
  playBtn.textContent = 'Pause';
  rafId = requestAnimationFrame(tick);
});

scrubber.addEventListener('input', () => { stop(); draw(Number(scrubber.value)); });
themeBtn.addEventListener('click', () => window.__setTheme(currentTheme === 'dark' ? 'light' : 'dark'));
window.addEventListener('resize', () => draw(currentTime));
window.__setTheme(currentTheme);
</script>
</html>`;
  await mkdir(output, { recursive: true });
  await writeFile(resolve(output, `workflow-redesign-${mode}.html`), html);
}

const entry = process.argv[1] && await realpath(process.argv[1]).catch(() => null);
if (entry && import.meta.url === pathToFileURL(entry).href) {
  const mode = process.argv[2] ?? 'svg';
  const output = process.argv[3] ?? 'out';
  await buildPreview(mode, output);
}
