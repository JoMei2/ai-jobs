// Renders every clip in clips.js to MP4 (1920x1080, 30fps) using frame-by-frame screenshots.
// Usage: node render.js [outDir] [filter]   e.g. node render.js ../ 01-
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const clips = require('./clips.js');

const FPS = 30;
const outDir = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const filter = process.argv[3] || '';
const still = process.argv.includes('--still');
const WORKERS = 4;

async function renderClip(page, clip) {
  const dur = await page.evaluate(c => window.load(c), clip);
  const file = path.join(outDir, clip.video, clip.id + (still ? '.png' : '.mp4'));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (still) {
    await page.evaluate(t => window.frame(t), dur - 0.5);
    await page.screenshot({ path: file });
    return { file, dur };
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file]);
  const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
  const n = Math.ceil(dur * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.frame(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;
  return { file, dur };
}

(async () => {
  const list = clips.filter(c => (c.video + '/' + c.id).includes(filter));
  const browser = await chromium.launch();
  let idx = 0;
  const results = [];
  await Promise.all(Array.from({ length: Math.min(WORKERS, list.length) }, async () => {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, 'renderer.html'));
    await page.evaluate(() => document.fonts.ready);
    while (idx < list.length) {
      const clip = list[idx++];
      const r = await renderClip(page, clip);
      results.push({ video: clip.video, id: clip.id, seconds: +r.dur.toFixed(1) });
      console.log('done', clip.video + '/' + clip.id, r.dur.toFixed(1) + 's');
    }
  }));
  await browser.close();
  if (!still) fs.writeFileSync(path.join(outDir, 'durations.json'), JSON.stringify(results.sort((a, b) => (a.video + a.id).localeCompare(b.video + b.id)), null, 1));
})();
