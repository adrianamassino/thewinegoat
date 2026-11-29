// Renders a "motion" video: for every beat, window.render(spec) once, then window.seek(tScene, tBeat, progress) for each
// frame; the JPEG screenshots are piped straight into ffmpeg (no frame files on disk).
// Usage: NODE_PATH=$(npm root -g) node motion.js job.json
// job.json = {"page": "/abs/motion.html", "fps": 30, "out": "/abs/video.mp4", "total": 120.0,
//             "beats": [{"spec": {...}, "frames": 87, "t0": 12.3, "ts0": 1.2}], "stills": "/abs/dir" (optional: first
//             frame of every beat saved there as JPEG for checks), "only": [beat indexes] (optional, stills only)}
const fs = require('fs');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
(async () => {
  const J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const fps = J.fps || 30;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file://' + J.page);
  let ff = null;
  if (!J.only) {
    ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', String(fps), '-g', '60', J.out],
      { stdio: ['pipe', 'inherit', 'inherit'] });
  }
  const write = buf => new Promise(res => (ff.stdin.write(buf) ? res() : ff.stdin.once('drain', res)));
  const warn = [];
  for (let bi = 0; bi < J.beats.length; bi++) {
    if (J.only && !J.only.includes(bi)) continue;
    const B = J.beats[bi];
    const bad = await page.evaluate(s => window.render(s), B.spec);
    if (bad && bad.length) warn.push(bi + ': ' + bad.join(', '));
    const n = J.only ? 1 : B.frames;
    for (let f = 0; f < n; f++) {
      const tb = J.only ? (B.peek || 1.2) : f / fps;
      await page.evaluate(([a, b, p]) => window.seek(a, b, p), [B.ts0 + tb, tb, (B.t0 + tb) / J.total]);
      const buf = await page.screenshot({ type: 'jpeg', quality: 88 });
      if (J.stills && (f === 0 || J.only)) fs.writeFileSync(`${J.stills}/b${String(bi).padStart(3, '0')}.jpg`, buf);
      if (ff) await write(buf);
    }
  }
  await browser.close();
  if (ff) {
    ff.stdin.end();
    const code = await new Promise(r => ff.on('close', r));
    if (code) { console.error('ffmpeg failed ' + code); process.exit(1); }
  }
  if (warn.length) console.log('OVERFLOW ' + JSON.stringify(warn));
})().catch(e => { console.error(e); process.exit(1); });
