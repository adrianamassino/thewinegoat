/* Reel "Pico: vines among walls of lava" (Dec 2026) — uses kit.js, uses art.js. The island of Pico, in the Azores, in the middle of the Atlantic:
   since 2004 its vineyard landscape is a UNESCO World Heritage site; thousands of small plots, the currais, are enclosed by walls of black basalt
   that protect the vines from the wind and the salty sea spray; viticulture began in the late 15th century with the first Portuguese settlers;
   in the 19th century Pico's wines, above all the Verdelho, were known far beyond the island; above the vineyards rises Mount Pico, the
   highest mountain in Portugal (UNESCO, Wikipedia, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems,
   no flags, no producer names). */
'use strict';
kitScenes(['hook', 'unesco', 'currais', 'basalt', 'history', 'verdelho', 'mountain', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/picomap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PICOMAP); };
const T = {
  atl: wordT(LI('hook'), 'allatlantico', .1), pic: wordT(LI('hook'), 'pico', .35), azz: wordT(LI('hook'), 'azzorre', .5), mur: wordT(LI('hook'), 'muri', .8),
  y04: wordT(LI('unesco'), '2004', .1), une: wordT(LI('unesco'), 'dellunesco', .85),
  mig: wordT(LI('currais'), 'migliaia', .05), cur: wordT(LI('currais'), 'currais', .35), ven: wordT(LI('currais'), 'vento', .65), spr: wordT(LI('currais'), 'spruzzi', .8),
  bas: wordT(LI('basalt'), 'basalto', .45), lav: wordT(LI('basalt'), 'lava', .9),
  qua: wordT(LI('history'), 'quattrocento', .5), col: wordT(LI('history'), 'coloni', .8),
  ott: wordT(LI('verdelho'), 'nellottocento', .1), ver: wordT(LI('verdelho'), 'verdelho', .35), fuo: wordT(LI('verdelho'), 'fuori', .8),
  vul: wordT(LI('mountain'), 'vulcano', .45), alt: wordT(LI('mountain'), 'alta', .8),
  p2: wordT(LI('pay'), 'alloceano', .85),
};
const VERD = ['#eef0a8', '#a8b048'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function peakCone(x, y, s, k, dark) {   // a tall volcano cone with a small summit peak
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(0, -420, 0, 0); g.addColorStop(0, dark ? '#2a2c3a' : '#5a5a66'); g.addColorStop(1, dark ? '#1a1c26' : '#3e4048'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-520, 0); c.bezierCurveTo(-300, -60, -120, -330, -40, -400); c.lineTo(-20, -440); c.lineTo(0, -415); c.lineTo(40, -400); c.bezierCurveTo(120, -330, 300, -60, 520, 0); c.closePath(); c.fill();
  c.fillStyle = dark ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.1)'; c.beginPath(); c.moveTo(-40, -400); c.bezierCurveTo(-120, -330, -300, -60, -520, 0); c.lineTo(-200, 0); c.bezierCurveTo(-120, -120, -80, -300, -40, -400); c.closePath(); c.fill(); c.restore(); }
function wallsGrid(x0, y0, cols, rows, cw, ch, k, t, dark) {   // small rectangular plots enclosed by black stone walls, a vine in each
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const kk = Math.min(1, Math.max(0, k * (cols * rows) - (r * cols + i) * .55)); if (kk <= 0) continue; const x = x0 + i * cw, y = y0 + r * ch;
    c.save(); c.globalAlpha = Math.min(1, kk * 1.4); c.fillStyle = dark ? '#1c2018' : '#6a5a48'; c.fillRect(x, y, cw, ch); c.fillStyle = dark ? '#1a2a1a' : '#7f9a52';
    for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(x + cw * (.25 + j * .25), y + ch * .5 + (j % 2) * 6, Math.min(cw, ch) * .16, 0, 7); c.fill(); }
    c.strokeStyle = dark ? '#05070a' : '#22242c'; c.lineWidth = 9; c.strokeRect(x, y, cw, ch); c.restore(); } }
function sprayDrops(t, k, x0, y0, x1, y1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 40; i++) { const u = ((t * .6 + rnd(i)) % 1), x = lerp(x0, x1, u) + Math.sin(i + t * 3) * 20, y = lerp(y0, y1, rnd(i + 5)) - Math.sin(u * Math.PI) * 60; c.beginPath(); c.arc(x, y, 4 + rnd(i + 9) * 4, 0, 7); c.fill(); } c.restore(); }
function windArrows(t, k, x0, y0, len) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const y = y0 + i * 110, l = len * Math.min(1, k); c.beginPath(); for (let s = 0; s <= l; s += 8) { const w = 10 * Math.sin(s / 30 - t * 5 + i); s ? c.lineTo(x0 + s, y + w) : c.moveTo(x0, y + w); }
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(x0 + l + 24, y0 + i * 110); c.lineTo(x0 + l - 6, y0 + i * 110 - 16); c.lineTo(x0 + l - 6, y0 + i * 110 + 16); c.closePath(); c.fill(); } c.restore(); }
function basaltWall(x, y, k) {   // a dry-stone wall of black basalt blocks, full of small holes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  c.fillStyle = '#141519'; c.beginPath(); c.moveTo(-470, 300); c.lineTo(-450, -300); c.quadraticCurveTo(0, -340, 450, -300); c.lineTo(470, 300); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.beginPath(); c.moveTo(-470, 300); c.lineTo(-450, -300); c.quadraticCurveTo(0, -340, 450, -300); c.lineTo(470, 300); c.closePath(); c.clip();
  for (let r = 0; r < 6; r++) for (let i = 0; i < 7; i++) { const bx = -470 + i * 150 + (r % 2) * 75 + (rnd(r * 9 + i) - .5) * 16, by = -270 + r * 108, w = 150 + rnd(r * 7 + i) * 30, h = 112 + rnd(r * 5 + i) * 14;
    c.fillStyle = ['#2a2c32', '#34363e', '#24262c'][(r + i) % 3]; c.beginPath(); for (let j = 0; j < 7; j++) { const an = j / 7 * 6.28, rr2 = .5 + .1 * rnd(r * 31 + i * 7 + j); c.lineTo(bx + Math.cos(an) * w * rr2, by + Math.sin(an) * h * rr2); } c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.45)'; for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(bx + (rnd(r * 13 + i * 3 + j) - .5) * w * .7, by + (rnd(r * 17 + i * 5 + j) - .5) * h * .6, 3 + rnd(j + i) * 4, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.ellipse(bx - w * .12, by - h * .18, w * .22, h * .1, -.3, 0, 7); c.fill(); }
  c.restore(); c.restore(); }
function lavaFlow(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#3a3a44'; c.beginPath(); c.moveTo(-160, 60); c.lineTo(-40, -90); c.lineTo(40, -90); c.lineTo(160, 60); c.closePath(); c.fill();
  const g = c.createLinearGradient(0, -90, 0, 60); g.addColorStop(0, '#ffd060'); g.addColorStop(1, '#e0501c'); c.fillStyle = g; c.beginPath(); c.moveTo(-14, -90); c.quadraticCurveTo(-30 + 8 * Math.sin(t * 2), -10, -60, 60); c.lineTo(10, 60); c.quadraticCurveTo(20, -10, 14, -90); c.closePath(); c.fill(); c.restore(); }
function seaBand(y0, dark) { const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, dark ? '#1a2a40' : '#6fa3c0'); g.addColorStop(1, dark ? '#0e1a2c' : '#4f86a8'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function islandScene(t, dark, kc) {   // sky, the sea, the big volcano, walls of vines along the shore
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#c4d8e2'); g.addColorStop(1, dark ? '#25304a' : '#f2e8d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  peakCone(560, 1060, 1.15, kc, dark); if (!dark) { c.save(); c.globalAlpha = .85; [[300, 700, 1.4], [820, 640, 1.2]].forEach(([x, y, s]) => { c.fillStyle = '#ffffff'; [[-60, 0, 46], [0, -20, 56], [60, 0, 44]].forEach(([a, b, r]) => { c.beginPath(); c.arc(x + a * s + Math.sin(t * .3) * 10, y + b * s, r * s, 0, 7); c.fill(); }); }); c.restore(); }
  c.fillStyle = dark ? '#151a22' : '#5a5048'; c.fillRect(0, 1040, W, 260); wallsGrid(20, 1060, 9, 2, 116, 110, 1, t, dark); seaBand(1290, dark); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!PM) return; const M = PM.az, [cx, cy, s] = camEase([[0, 470, 380, 1.0], [T.azz - .7, 150, 320, 4.0]], t);
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['PRT', K.land, '#8a6a3a', 2.5], ['PRT/Azores', K.land, '#8a6a3a', 2]]);
  let [x, y] = mapAt(M, 'atl', s, cx, cy); tag('Oceano Atlantico', x, y, pop(t, T.atl - .2, .45) * (1 - io(seg(t, T.azz - .7, T.azz - .3))), false, 38);
  [x, y] = mapAt(M, 'prt', s, cx, cy); tag('Portogallo', x - 60, y - 80, pop(t, .4, .45) * (1 - io(seg(t, T.azz - .7, T.azz - .3))), false, 30);
  [x, y] = mapAt(M, 'pico', s, cx, cy); tag('Azzorre', x + 40, y + 150, pop(t, T.azz - .2, .45), false, 36); pin(x, y, pop(t, T.pic - .35, .45)); tag('Pico', x, y - 100, pop(t, T.pic - .3, .45), true, 44);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shUnesco(t) { sea(false); if (!PM) return; const M = PM.pi, cx = 430, cy = 330, s = 1.25; drawMap(M, s, cx, cy, [['PRT', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = mapAt(M, 'mt', s, cx, cy); c.save(); c.translate(x + 20, y + 30); c.scale(.28, .28); peakCone(0, 0, 1, 1, false); c.restore();
  [x, y] = mapAt(M, 'vines', s, cx, cy); const kv = io(seg(t, T.une - .6, T.une)); if (kv > 0) { c.save(); c.globalAlpha = .85 * kv; c.beginPath(); c.ellipse(x - 10, y, 62, 42, -.5, 0, 7); c.fillStyle = '#7f9a52'; c.fill(); c.clip(); c.strokeStyle = '#22242c'; c.lineWidth = 3;
    for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(x - 90, y + i * 12); c.lineTo(x + 70, y + i * 12 - 20); c.stroke(); c.beginPath(); c.moveTo(x - 80 + i * 14, y - 60); c.lineTo(x - 80 + i * 14 + 10, y + 60); c.stroke(); } c.restore(); }
  pin(x, y, pop(t, T.une - .5, .45)); calendarPage(540, 420, .55, pop(t, S.unesco + .05, .45), '2004', ''); tag('patrimonio dell’UNESCO', 540, 1200, pop(t, T.une - .2, .45), true, 40); vignette(); }
function shCurrais(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c8d6dc'); g.addColorStop(1, '#efe4cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#4f86a8'; c.beginPath(); c.moveTo(0, 380); c.lineTo(200, 380); c.bezierCurveTo(170, 700, 230, 1000, 170, 1500); c.lineTo(0, 1500); c.closePath(); c.fill();
  c.fillStyle = '#3e3a36'; c.beginPath(); c.moveTo(200, 380); c.lineTo(W, 380); c.lineTo(W, 1500); c.lineTo(170, 1500); c.bezierCurveTo(230, 1000, 170, 700, 200, 380); c.closePath(); c.fill();
  wallsGrid(250, 420, 6, 8, 130, 128, io(seg(t, S.currais + .05, T.cur + .3)), t, false); windArrows(t, io(seg(t, T.ven - .4, T.ven + .4)), 20, 560, 260); sprayDrops(t, io(seg(t, T.spr - .3, T.spr + .3)), 120, 470, 320, 1300);
  tag('currais', 640, 340, pop(t, T.cur - .2, .45), true, 44); tag('vento', 170, 500, pop(t, T.ven - .1, .45), false, 32); tag('spruzzi del mare', 330, 1420, pop(t, T.spr - .1, .45), false, 32); }
function shBasalt(t) { bgPaper(t, .12); basaltWall(540, 800, pop(t, S.basalt + .05, .45)); vineLeaf(820, 560, .5 * Math.min(1, pop(t, S.basalt + .3, .45)), 0, .6);
  tag('basalto', 540, 1170, pop(t, T.bas - .25, .45), true, 46); lavaFlow(540, 1320, .8, pop(t, T.lav - .35, .45), t); tag('lava', 760, 1340, pop(t, T.lav - .2, .45), false, 36); }
function shHistory(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdde4'); g.addColorStop(1, '#f2e6cc'); c.fillStyle = g; c.fillRect(0, 0, W, H); seaBand(900, false);
  c.fillStyle = '#3e3a36'; c.beginPath(); c.moveTo(620, 900); c.bezierCurveTo(720, 760, 900, 720, 1100, 700); c.lineTo(1100, 905); c.closePath(); c.fill();
  const kb = io(seg(t, S.history + .05, T.col + .2)); boat(lerp(80, 500, kb), 980 + Math.sin(t * 2) * 6, 2.6, 0, true);
  calendarPage(540, 440, .5, pop(t, T.qua - .4, .45), 'XV', 'secolo'); tag('fine del Quattrocento', 540, 650, pop(t, T.qua - .1, .45), true, 36); tag('i primi coloni portoghesi', 540, 1250, pop(t, T.col - .2, .45), false, 34); }
function shVerdelho(t) { bgPaper(t, .12); calendarPage(240, 420, .42, pop(t, S.verdelho + .05, .45), 'XIX', 'secolo'); grapes(540, 760, 1.25 * Math.min(1.05, pop(t, T.ver - .35, .45)), VERD, -.03, 3);
  tag('Verdelho', 540, 1030, pop(t, T.ver - .25, .45), true, 46); const ka = io(seg(t, T.fuo - .5, T.fuo + .3));
  if (ka > 0) [[-1, -1], [1, -1], [1, .3]].forEach(([dx, dy], i) => arrowLine(540 + dx * 170, 760 + dy * 160, 540 + dx * 420, 760 + dy * 330, ka, K.gold, 10));
  tag('famoso anche fuori dall’isola', 540, 1230, pop(t, T.fuo - .2, .45), false, 32); }
function shMountain(t) { islandScene(t, false, pop(t, S.mountain + .05, .5)); tag('Pico', 560, 520, pop(t, T.vul - .25, .45), true, 46); tag('la montagna più alta del Portogallo', 540, 1440, pop(t, T.alt - .2, .45), true, 30); }
function shPay(t) { islandScene(t, true, 1); c.save(); c.globalAlpha = .9; moon(860, 300, 50); c.restore(); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.unesco - .05, shUnesco, 0, 0], [S.currais - .05, shCurrais, 0, 0], [S.basalt - .05, shBasalt, 0, 1], [S.history - .05, shHistory, 0, 0], [S.verdelho - .05, shVerdelho, 0, 1],
  [S.mountain - .05, shMountain, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
