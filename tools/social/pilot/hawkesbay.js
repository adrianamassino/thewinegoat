/* Reel "Hawke's Bay: sun and great reds" (Dec 2026) — uses kit.js, uses art.js. Hawke's Bay, on the east coast of New Zealand's North Island:
   vines first planted in 1851 by Marist missionaries; New Zealand's second largest wine region; a temperate climate with plenty of sunshine;
   gravelly, stony, free-draining soils near the coast and along the rivers; known for red blends of Bordeaux grapes (Merlot, Cabernet) and for
   Syrah, and for Chardonnay (New Zealand Winegrowers, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems,
   no flags, no religious symbols, no producer names, no protected place names of private schemes). */
'use strict';
kitScenes(['hook', 'y1851', 'second', 'sun', 'soils', 'reds', 'chard', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/hawkesbaymap.js']]);
let HM = null; KIT.after = () => { HM = mapP(window.HAWKESBAYMAP); };
const T = {
  est: wordT(LI('hook'), 'est', .1), nz: wordT(LI('hook'), 'zelanda', .25), nor: wordT(LI('hook'), 'nord', .4), sol: wordT(LI('hook'), 'sole', .6), ros: wordT(LI('hook'), 'rossi', .75), hb: wordT(LI('hook'), 'hawkes', .9),
  y51: wordT(LI('y1851'), '1851', .55), mis: wordT(LI('y1851'), 'missionari', .8),
  sec: wordT(LI('second'), 'seconda', .2), gra: wordT(LI('second'), 'grandezza', .95),
  tem: wordT(LI('sun'), 'temperato', .45), sol2: wordT(LI('sun'), 'sole', .9),
  cos: wordT(LI('soils'), 'costa', .2), fiu: wordT(LI('soils'), 'fiumi', .35), ghi: wordT(LI('soils'), 'ghiaia', .6), dre: wordT(LI('soils'), 'drenano', .9),
  bdx: wordT(LI('reds'), 'bordeaux', .4), mer: wordT(LI('reds'), 'merlot', .55), cab: wordT(LI('reds'), 'cabernet', .7), syr: wordT(LI('reds'), 'syrah', .95),
  cha: wordT(LI('chard'), 'chardonnay', .9),
  p2: wordT(LI('pay'), 'rossi', .85),
};
const MER = ['#5a3a7a', '#1c0a2c'], CAB = ['#2c2048', '#0f0a1c'], SYR = ['#3a1a40', '#100410'], CH = ['#eef0b0', '#b8b050'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function missionHouse(x, y, s, k) {   // a plain wooden mission house with a small bell turret
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#f2ead6'; c.fillRect(-180, -150, 360, 150); c.shadowColor = 'transparent'; c.fillStyle = '#7a4a34'; c.beginPath(); c.moveTo(-200, -146); c.lineTo(0, -250); c.lineTo(200, -146); c.closePath(); c.fill();
  c.fillStyle = '#f2ead6'; c.fillRect(-24, -310, 48, 70); c.fillStyle = '#7a4a34'; c.beginPath(); c.moveTo(-34, -306); c.lineTo(0, -350); c.lineTo(34, -306); c.closePath(); c.fill(); c.fillStyle = '#c9a43c'; c.beginPath(); c.arc(0, -276, 12, 0, 7); c.fill();
  c.strokeStyle = 'rgba(122,90,58,.35)'; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-180, -150 + i * 25); c.lineTo(180, -150 + i * 25); c.stroke(); }
  c.fillStyle = '#6a4a2a'; c.fillRect(-28, -80, 56, 80); c.fillStyle = '#9cc3dc'; [-120, 90].forEach((wx) => c.fillRect(wx, -110, 40, 40)); c.restore(); }
function youngVine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3e26'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-6, -60, 0, -110); c.stroke(); c.restore();
  vineLeaf(x - 34 * s, y - 120 * s * Math.min(k, 1), .26 * s * Math.min(k, 1), 0, -1); vineLeaf(x + 30 * s, y - 128 * s * Math.min(k, 1), .26 * s * Math.min(k, 1), 0, 1); }
function drops(t, k, x0, y0, w, h) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#4f86c0'; for (let i = 0; i < 14; i++) { const u = (t * .5 + rnd(i)) % 1, x = x0 + rnd(i + 3) * w, y = y0 + u * h; c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(x + 8, y, x, y + 6); c.quadraticCurveTo(x - 8, y, x, y - 12); c.fill(); } c.restore(); }
function nightBay(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#25304a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } c.save(); c.globalAlpha = .9; moon(820, 320, 46); c.restore();
  c.fillStyle = '#1a1c2c'; c.beginPath(); c.moveTo(-20, 980); c.bezierCurveTo(200, 860, 420, 840, 600, 900); c.bezierCurveTo(760, 950, 900, 930, 1100, 880); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill();
  c.fillStyle = '#1a2a40'; c.fillRect(0, 990, W, 160); c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1180); c.bezierCurveTo(300, 1120, 780, 1120, 1100, 1180); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1150); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!HM) return; const M = HM.nz, n = M.pt.napier, [cx, cy, s] = camEase([[0, 560, 640, .85], [T.nor - .4, n[0] - 30, n[1], 2.6]], t), kh = io(seg(t, T.hb - .5, T.hb + .2));
  drawMap(M, s, cx, cy, [['NZL', K.land, '#8a6a3a', 2.5], ["NZL/Hawke's Bay", `rgba(140,42,79,${.06 + .4 * kh})`, `rgba(122,83,32,${.3 + .5 * kh})`, 2]]);
  let [x, y] = mapAt(M, 'nic', s, cx, cy); tag('Nuova Zelanda', x - 150, y + 260, pop(t, T.nz - .2, .45) * (1 - io(seg(t, T.nor - .4, T.nor))), true, 38); tag('Isola del Nord', x - 120, y - 60, pop(t, T.nor - .1, .45), false, 32);
  [x, y] = mapAt(M, 'napier', s, cx, cy); const ks = pop(t, T.sol - .3, .45); if (ks > 0) { c.save(); c.translate(x + 150, y - 210); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 44, t); c.restore(); }
  grapes(x + 170, y + 80, .45 * Math.min(1.05, pop(t, T.ros - .3, .45)), RED, .05, 2); pin(x, y, pop(t, T.hb - .45, .45)); tag('Hawke’s Bay', x - 60, y + 140, pop(t, T.hb - .35, .45), true, 42);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shY1851(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e4'); g.addColorStop(.6, '#f2e6cc'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#a8b47a'; c.fillRect(0, 1150, W, H - 1150);
  calendarPage(540, 430, .5, pop(t, S.y1851 + .05, .45), '1851', ''); missionHouse(400, 1150, .9, pop(t, T.mis - .5, .45)); youngVine(800, 1160, 1.2, pop(t, T.y51 - .2, .45)); tag('missionari maristi', 540, 1300, pop(t, T.mis - .2, .45), true, 36); tag('le prime viti', 800, 760, pop(t, T.y51, .45), false, 30); }
function shSecond(t) { sea(false); if (!HM) return; const M = HM.nz, cx = 640, cy = 560, s = 1.15; drawMap(M, s, cx, cy, [['NZL', K.land, '#8a6a3a', 2.5], ["NZL/Hawke's Bay", 'rgba(140,42,79,.45)', '#8a6a3a', 2]]);
  const [x, y] = mapAt(M, 'napier', s, cx, cy); medal(x + 170, y + 40, .7, pop(t, T.sec - .2, .45), '2'); vignette(); tag('la seconda zona del vino della Nuova Zelanda', 540, 1460, pop(t, T.gra - .4, .45), true, 28); tag('Hawke’s Bay', x - 60, y - 90, pop(t, S.second + .05, .45), true, 34); }
function shSun(t) { bgPaper(t, .15); const ks = pop(t, S.sun + .05, .5); if (ks > 0) { c.save(); c.translate(540, 720); const z = Math.min(ks, 1.05) * 2.2; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  thermoM(860, 1000, .7, pop(t, T.tem - .3, .45), .55, '#e08a2a'); tag('temperato', 860, 1220, pop(t, T.tem - .1, .45), false, 34); tag('tanto sole', 540, 1100, pop(t, T.sol2 - .3, .45), true, 42); }
function shSoils(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e4'); g.addColorStop(1, '#efe4cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#c9b48e'; c.fillRect(0, 600, W, 280); c.fillStyle = '#6fa3c0'; c.beginPath(); c.moveTo(-20, 560); c.lineTo(330, 560); c.bezierCurveTo(260, 650, 300, 760, 220, 880); c.lineTo(-20, 880); c.closePath(); c.fill();
  c.fillStyle = K.river; c.beginPath(); c.moveTo(1100, 640); c.bezierCurveTo(880, 700, 640, 650, 290, 760); c.lineTo(282, 800); c.bezierCurveTo(640, 700, 880, 750, 1100, 690); c.closePath(); c.fill(); tag('costa', 150, 500, pop(t, T.cos - .2, .45), false, 30); tag('fiumi', 860, 600, pop(t, T.fiu - .2, .45), false, 30);
  const kp = pop(t, S.soils + .05, .45); if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); pebbles(540, 860, 900, 440, 0, t); c.restore(); } drops(t, io(seg(t, T.dre - .5, T.dre + .2)), 140, 880, 800, 400);
  tag('ghiaia e sassi', 540, 1360, pop(t, T.ghi - .2, .45), true, 40); tag('drenano bene', 540, 1460, pop(t, T.dre - .2, .45), false, 32); }
function shReds(t) { bgPaper(t, .12); tag('uve di Bordeaux', 380, 420, pop(t, T.bdx - .2, .45), true, 36); grapes(240, 700, .9 * Math.min(1.05, pop(t, T.mer - .35, .45)), MER, -.04, 2); tag('Merlot', 240, 900, pop(t, T.mer - .25, .45), true, 32);
  grapes(520, 700, .9 * Math.min(1.05, pop(t, T.cab - .35, .45)), CAB, .02, 3); tag('Cabernet', 520, 900, pop(t, T.cab - .25, .45), true, 32);
  grapes(840, 760, 1.05 * Math.min(1.05, pop(t, T.syr - .35, .45)), SYR, .04, 4); tag('Syrah', 840, 990, pop(t, T.syr - .25, .45), true, 36);
  const kg = pop(t, S.reds + .05, .45), u = io(seg(t, T.mer - .75, T.mer - .25)); if (kg > 0) { c.save(); c.translate(540, lerp(800, 1250, u)); const z = Math.min(kg, 1.05) * lerp(1.15, .6, u); c.scale(z, z); glass(0, 0, 1, RED[0], RED[1], .55, t); c.restore(); } }
function shChard(t) { bgPaper(t, .12); grapes(400, 760, 1.2 * Math.min(1.05, pop(t, S.chard + .05, .45)), CH, -.03, 5); tag('Chardonnay', 400, 1030, pop(t, T.cha - .3, .45), true, 42);
  const kg = pop(t, S.chard + .2, .45); if (kg > 0) { c.save(); c.translate(790, 860); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .72, WHITE[0], WHITE[1], .5, t); c.restore(); } tag('tra i bianchi', 790, 1100, pop(t, S.chard + .1, .45), false, 32); }
function shPay(t) { nightBay(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.y1851 - .05, shY1851, 0, 0], [S.second - .05, shSecond, 0, 0], [S.sun - .05, shSun, 0, 1], [S.soils - .05, shSoils, 0, 0], [S.reds - .05, shReds, 0, 1],
  [S.chard - .05, shChard, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
