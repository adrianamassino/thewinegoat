#!/usr/bin/env node
/* Pilot reel renderer: draws tools/social/pilot/<scene>.js frame by frame in Chromium and pipes the frames to ffmpeg.
   node render.js <workdir> stills 1.2,4,7      -> <workdir>/still-<t>.jpg  (to look at single moments)
   node render.js <workdir> pngs 1.2,4,7        -> <workdir>/still-<t>.png  (transparent where the footage shows through)
   node render.js <workdir> video               -> <workdir>/video.mp4 (silent, 30 fps, 1080x1920)
   With <workdir>/bg.mp4 (footage track from footage.py) the page is drawn on a transparent background and laid over it. */
'use strict';
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const [wd, mode, arg] = process.argv.slice(2);
const TL = JSON.parse(fs.readFileSync(path.join(wd, 'timeline.json'), 'utf8'));
const TX = Object.assign(JSON.parse(fs.readFileSync(path.join(__dirname, `labels.${TL.lang}.json`), 'utf8')), TL.labels || {});   // shared labels (ending, stores), then the topic's own
const BG = path.join(wd, 'bg.mp4'), OVER = mode === 'pngs' || (mode === 'video' && fs.existsSync(BG));
const TOPICJS = TL.topic && TL.topic !== 'champagne' ? path.join(__dirname, `${TL.topic}.js`) : null;
const KIT = TOPICJS && /\buses kit\.js\b/.test(fs.readFileSync(TOPICJS, 'utf8')) ? '<script src="tools/social/pilot/kit.js"></script>' : '';   // the shared drawing kit, for the topics that ask for it
const ART = TOPICJS && /\buses art\.js\b/.test(fs.readFileSync(TOPICJS, 'utf8')) ? '<script src="tools/social/pilot/art.js"></script>' : '';   // shared drawings of the newer reels
const GXK = TOPICJS && /\buses gx\.js\b/.test(fs.readFileSync(TOPICJS, 'utf8')) ? '<script src="tools/social/pilot/gx.js"></script>' : '';   // the "Goat explains" look (large goats, new type and backgrounds)
const TOPIC = TOPICJS ? `<script src="tools/social/pilot/goat.js"></script>${KIT}${ART}${GXK}<script src="tools/social/pilot/${TL.topic}.js"></script>` : '';
const html = `<!doctype html><html><head><meta charset="utf-8"><base href="file://${ROOT}/"><style>
@font-face{font-family:"Fraunces";font-weight:600;src:url(fonts/fraunces-600.woff2) format("woff2")}
@font-face{font-family:"Fraunces";font-weight:800;src:url(fonts/fraunces-800.woff2) format("woff2")}
@font-face{font-family:"Fraunces";font-weight:600;src:url(fonts/fraunces-ext-600.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Fraunces";font-weight:800;src:url(fonts/fraunces-ext-800.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"DM Sans";font-weight:500;src:url(fonts/dmsans-500.woff2) format("woff2")}
@font-face{font-family:"DM Sans";font-weight:700;src:url(fonts/dmsans-700.woff2) format("woff2")}
@font-face{font-family:"DM Sans";font-weight:800;src:url(fonts/dmsans-800.woff2) format("woff2")}
@font-face{font-family:"DM Sans";font-weight:500;src:url(fonts/dmsans-ext-500.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"DM Sans";font-weight:700;src:url(fonts/dmsans-ext-700.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"DM Sans";font-weight:800;src:url(fonts/dmsans-ext-800.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Fraunces";font-weight:600;src:url(tools/social/pilot/fonts/serif-greek-600.woff2) format("woff2");unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:"Fraunces";font-weight:800;src:url(tools/social/pilot/fonts/serif-greek-800.woff2) format("woff2");unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:"DM Sans";font-weight:500;src:url(tools/social/pilot/fonts/sans-greek-500.woff2) format("woff2");unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:"DM Sans";font-weight:700;src:url(tools/social/pilot/fonts/sans-greek-700.woff2) format("woff2");unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:"DM Sans";font-weight:800;src:url(tools/social/pilot/fonts/sans-greek-800.woff2) format("woff2");unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:"Fraunces";font-weight:600;src:url(tools/social/pilot/fonts/serif-cyrillic-600.woff2) format("woff2");unicode-range:U+0400-052F,U+2116}
@font-face{font-family:"Fraunces";font-weight:800;src:url(tools/social/pilot/fonts/serif-cyrillic-800.woff2) format("woff2");unicode-range:U+0400-052F,U+2116}
@font-face{font-family:"DM Sans";font-weight:500;src:url(tools/social/pilot/fonts/sans-cyrillic-500.woff2) format("woff2");unicode-range:U+0400-052F,U+2116}
@font-face{font-family:"DM Sans";font-weight:700;src:url(tools/social/pilot/fonts/sans-cyrillic-700.woff2) format("woff2");unicode-range:U+0400-052F,U+2116}
@font-face{font-family:"DM Sans";font-weight:800;src:url(tools/social/pilot/fonts/sans-cyrillic-800.woff2) format("woff2");unicode-range:U+0400-052F,U+2116}
html,body{margin:0;background:${OVER ? 'transparent' : '#000'}}canvas{display:block}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>
<script>window.TL=${JSON.stringify(TL)};window.TX=${JSON.stringify(TX)};</script><script src="tools/social/pilot/champagne.js"></script>${TOPIC}</body></html>`;
(async () => {
  const page = path.join(wd, 'page.html'); fs.writeFileSync(page, html);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto('file://' + page); await p.evaluate(() => window.ready);
  /* Over footage every frame must keep an alpha channel: Chromium saves a fully opaque screenshot as an RGB PNG and one with
     transparency as RGBA, and each switch between the two made ffmpeg rebuild its filters and lose up to ten frames (a
     freeze at every change between a footage scene and a drawn one). One corner pixel left 3% transparent keeps them all RGBA. */
  const shot = async (t) => { await p.evaluate(([x, over]) => { window.draw(x); if (over) { const g = document.getElementById('c').getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.03)'; g.fillRect(0, 0, 1, 1); g.restore(); } }, [t, OVER]);
    return OVER ? p.screenshot({ type: 'png', omitBackground: true }) : p.screenshot({ type: 'jpeg', quality: 93 }); };
  if (mode === 'stills' || mode === 'pngs') { for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.join(wd, `still-${t.toFixed(2)}.${OVER ? 'png' : 'jpg'}`), await shot(t)); }
  else { const fps = 30, n = Math.round(TL.dur * fps);
    const ff = spawn('ffmpeg', OVER
      ? ['-y', '-loglevel', 'error', '-i', BG, '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-filter_complex', '[0:v][1:v]overlay=format=auto:shortest=1,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(wd, 'video.mp4')]
      : ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(wd, 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) { const buf = await shot(i / fps); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 300 === 0) console.log(`frame ${i}/${n}`); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); }
  await b.close();
})();
