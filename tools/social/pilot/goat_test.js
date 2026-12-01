#!/usr/bin/env node
/* Test clip of the cartoon goat (tools/social/pilot/goat.js): node goat_test.js <outdir> stills 1,3,5 | video */
'use strict';
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..', '..'), [wd, mode, arg] = process.argv.slice(2), DUR = 13;
const html = `<!doctype html><html><head><meta charset="utf-8"><base href="file://${ROOT}/"><style>
@font-face{font-family:"Fraunces";font-weight:800;src:url(fonts/fraunces-800.woff2) format("woff2")}html,body{margin:0;background:#000}</style></head><body>
<canvas id="c" width="1080" height="1920"></canvas><script src="tools/social/pilot/goat.js"></script><script>
const c=document.getElementById('c').getContext('2d'),W=1080,H=1920;
const cl=(x)=>Math.max(0,Math.min(1,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),io=(k)=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const bump=(t,a,b)=>io(seg(t,a,a+.35))-io(seg(t,b-.35,b));
const wm=new Image();wm.src='img/wordmark-light.webp';
window.ready=Promise.all([new Promise(r=>{wm.onload=r}),document.fonts.load('800 40px Fraunces')]);
window.draw=function(t){
  const g=c.createRadialGradient(540,760,60,540,900,1350);g.addColorStop(0,'#8a2146');g.addColorStop(.42,'#521229');g.addColorStop(1,'#1c0610');c.fillStyle=g;c.fillRect(0,0,W,H);
  const lg=c.createLinearGradient(0,0,0,1500);lg.addColorStop(0,'rgba(255,224,160,.16)');lg.addColorStop(1,'rgba(255,224,160,0)');c.fillStyle=lg;c.beginPath();c.moveTo(380,0);c.lineTo(700,0);c.lineTo(1120,1500);c.lineTo(-40,1500);c.closePath();c.fill();
  c.fillStyle='rgba(255,214,140,.12)';c.beginPath();c.ellipse(540,1330,520,70,0,0,7);c.fill();
  const inn=io(seg(t,.2,2.4)),out=seg(t,11.2,13),x=-260+800*inn+out*out*1100,walk=(t<2.4?1-seg(t,2.1,2.4):0)+(t>11.2?seg(t,11.2,11.5):0);
  const j=(a)=>{const k=seg(t,a,a+.55);return k>0&&k<1?Math.sin(k*Math.PI)*150:0}, jump=j(8.1)+j(8.75);
  drawGoat(c,t,{x,y:1330,s:1.25,walk,wave:bump(t,2.6,4.3),talk:bump(t,4.4,7.2),point:bump(t,5.4,7.3),cheer:bump(t,7.6,9.6),jump,happy:bump(t,7.9,9.5),look:t>9.8&&t<11.2?Math.sin((t-9.8)*4.5):(t<2.4?.8:0),tilt:Math.sin(t*1.3)*.03+bump(t,9.7,11.1)*.12});
  const k=bump(t,5.5,9.6);if(k>0){const ww=560*k;c.save();c.globalAlpha=k;c.drawImage(wm,540-ww/2,250-ww*wm.height/wm.width/2,ww,ww*wm.height/wm.width);c.restore();}
};</script></body></html>`;
(async () => { fs.mkdirSync(wd, { recursive: true }); const page = path.join(wd, 'page.html'); fs.writeFileSync(page, html);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto('file://' + page); await p.evaluate(() => window.ready);
  const shot = async (t) => { await p.evaluate((x) => window.draw(x), t); return p.screenshot({ type: 'jpeg', quality: 93 }); };
  if (mode === 'stills') for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.join(wd, `g-${t.toFixed(2)}.jpg`), await shot(t));
  else { const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(wd, 'capra-animata-prova.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < DUR * 30; i++) { const buf = await shot(i / 30); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); } ff.stdin.end(); await new Promise((r) => ff.on('close', r)); }
  await b.close(); })();
