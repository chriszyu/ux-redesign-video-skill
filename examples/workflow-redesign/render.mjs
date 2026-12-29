import { execFile, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';
import { durationForMode, width, height } from './scene.mjs';

const execFileAsync = promisify(execFile);

function resolveChrome() {
  if (process.env.CHROME_PATH) {
    if (!existsSync(process.env.CHROME_PATH)) {
      throw new Error(`CHROME_PATH does not exist: ${process.env.CHROME_PATH}`);
    }
    return process.env.CHROME_PATH;
  }
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'Google\\Chrome\\Application\\chrome.exe') : ''
  ];
  const found = candidates.find(candidate => candidate && existsSync(candidate));
  if (!found) {
    throw new Error('Chrome/Chromium not found. Install Google Chrome or set CHROME_PATH=/path/to/chrome.');
  }
  return found;
}

const CHROME = resolveChrome();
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
  await mkdir(dirname(mp4Path), { recursive: true });
  try {
    await execFileAsync('ffmpeg', [
      '-y', '-framerate', String(fps),
      '-i', join(framesDir, '%05d.png'),
      '-c:v', 'libx264', '-crf', '16', '-preset', 'slow',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an',
      mp4Path
    ]);
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new Error('FFmpeg not found on PATH. Install FFmpeg to encode MP4s.');
    }
    throw err;
  }
  console.log(`Rendered ${totalFrames} frames @ ${fps}fps -> ${mp4Path}`);
} finally {
  if (chrome.exitCode === null) {
    const exited = new Promise(r => chrome.once('exit', r));
    chrome.kill();
    await Promise.race([exited, new Promise(r => setTimeout(r, 1500))]);
  }
  await rm(workDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }).catch(() => {});
}
