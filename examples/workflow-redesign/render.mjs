import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { loadModel } from './build.mjs';
import { duration, frameAt } from './scene.mjs';

const require = createRequire(import.meta.url);
const sharp = require(process.env.SHARP_MODULE || 'sharp');
const [mode = 'svg', output = 'frames', width = '1920', frameRate = '30'] = process.argv.slice(2);
const fps = Number(frameRate);
const count = Math.round(duration * fps);
const model = await loadModel(mode);

await mkdir(output, {recursive: true});
for (let start = 0; start < count; start += 4) {
  const batch = [];
  for (let frame = start; frame < Math.min(start + 4, count); frame++) {
    const name = String(frame).padStart(5, '0') + '.jpg';
    batch.push(sharp(Buffer.from(frameAt(frame / fps, model)))
      .resize(Number(width))
      .jpeg({quality: 93, chromaSubsampling: '4:4:4'})
      .toFile(resolve(output, name)));
  }
  await Promise.all(batch);
}
console.log(`Rendered ${count} ${mode} frames at ${fps} fps`);
