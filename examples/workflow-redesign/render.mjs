import { execFile, spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';
import { durationForMode, width, height } from './scene.mjs';

const execFileAsync = promisify(execFile);
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [htmlArg, mp4Arg = 'out/workflow-redesign.mp4', theme = 'dark', fpsArg = '60', modeArg = 'minimal'] = process.argv.slice(2);

if (!htmlArg) {
  console.error('Usage: node render.mjs <preview.html> [output.mp4] [dark|light|paper] [fps] [minimal|annotated|schematic]');
  process.exit(1);
}

const htmlPath = resolve(htmlArg);
const mp4Path = resolve(mp4Arg);
const fps = Number(fpsArg);
const activeDuration = durationForMode(modeArg);
const totalFrames = Math.round(activeDuration * fps);
const workDir = await mkdtemp(join(tmpdir(), 'ux-redesign-render-'));
const framesDir = join(workDir, 'frames');
const profileDir = join(workDir, 'chrome');
await mkdir(framesDir, { recursive: true });

const port = 9222 + Math.floor(Math.random() * 1000);
const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profileDir}`,
  `--window-size=${width},${height}`,
  'about:blank'
], { stdio: 'ignore' });

async function waitForTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find(t => t.type === 'page') || targets[0];
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('Timed out waiting for Chrome DevTools Protocol');
}

try {
  const wsUrl = await waitForTarget();
  const ws = new WebSocket(wsUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    ws.addEventListener('open', resolveOpen, { once: true });
    ws.addEventListener('error', rejectOpen, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', event => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
    }
  });
  const call = (method, params = {}) => new Promise((res, rej) => {
    const id = ++nextId;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: `${pathToFileURL(htmlPath).href}?export=1&theme=${theme}&mode=${modeArg}&t=0` });

  for (let i = 0; i < 100; i++) {
    const ready = await call('Runtime.evaluate', {
      expression: "document.readyState === 'complete' && typeof window.__setTime === 'function'",
      returnByValue: true
    });
    if (ready.result?.value) break;
    await new Promise(r => setTimeout(r, 50));
  }

  await call('Runtime.evaluate', {
    expression: `if (typeof window.__setMode === 'function') window.__setMode(${JSON.stringify(modeArg)});`
  });

  for (let frame = 0; frame < totalFrames; frame++) {
    const t = Math.min(activeDuration, frame / fps);
    await call('Runtime.evaluate', {
      expression: `new Promise(r => { window.__setTime(${t.toFixed(6)}); requestAnimationFrame(() => requestAnimationFrame(r)); })`,
      awaitPromise: true
    });
    const { data } = await call('Page.captureScreenshot', { format: 'png', fromSurface: true });
    await writeFile(join(framesDir, `${String(frame).padStart(5, '0')}.png`), Buffer.from(data, 'base64'));
  }

  ws.close();
  await execFileAsync('ffmpeg', [
    '-y', '-framerate', String(fps),
    '-i', join(framesDir, '%05d.png'),
    '-c:v', 'libx264', '-crf', '16', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an',
    mp4Path
  ]);
  console.log(`Rendered ${totalFrames} frames @ ${fps}fps -> ${mp4Path}`);
} finally {
  chrome.kill();
  await rm(workDir, { recursive: true, force: true });
}
