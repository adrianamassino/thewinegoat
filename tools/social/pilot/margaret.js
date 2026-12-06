/* Reel "Margaret River: Cabernet and Chardonnay on the Indian Ocean" (Dec 2026) — uses kit.js, uses art.js. Margaret River, south-west of
   Western Australia, on the Indian Ocean: the most maritime of Australia's major wine regions; rain mostly in winter, dry summers; the first
   modern commercial vineyard was planted in 1967 with Cabernet Sauvignon and Malbec, vines still growing; about 5,800 ha; about 2% of
   Australia's wine grapes but over 20% of its premium wine market; known above all for Cabernet Sauvignon and Chardonnay (Wikipedia
   "Margaret River (wine region)", Margaret River Wine Association, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'maritime', 'rain', 'first', 'size', 'small', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp'], ['map', 'tools/social/pilot/margaretmap.js']]);
let MR = null; KIT.after = () => { MR = mapP(window.MARGARETMAP); };
const T = {
  aus: wordT(LI('hook'), 'dellaustralia', .15), ind: wordT(LI('hook'), 'indiano', .45), mr: wordT(LI('hook'), 'river', .95),
  gra: wordT(LI('maritime'), 'grandi', .2), mar: wordT(LI('maritime'), 'mare', .95),
  inv: wordT(LI('rain'), 'dinverno', .4), est: wordT(LI('rain'), 'lestate', .7), sec: wordT(LI('rain'), 'secca', .95),
  y67: wordT(LI('first'), '1967', .5), cs: wordT(LI('first'), 'sauvignon', .65), mal: wordT(LI('first'), 'malbec', .75), anc: wordT(LI('first'), 'ancora', .95),
  ett: wordT(LI('size'), 'ettari', .95),
  p2a: wordT(LI('small'), '2', .2), p20: wordT(LI('small'), '20', .6), qua: wordT(LI('small'), 'qualità', .95),
  cs2: wordT(LI('grapes'), 'sauvignon', .6), ch: wordT(LI('grapes'), 'chardonnay', .95),
  p2: wordT(LI('pay'), 'indiano', .9),
};
const CSA = ['#3e2a56', '#140a24'], CHAR = ['#dce690', '#9aae40'], MAL = ['#4a2a4e', '#160a1c'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f2eeb0', '#d6ce78'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function waves(t, x0, x1, y0, y1, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const y = lerp(y0, y1, i / 7), xs = x0 + ((t * 40 + i * 60) % 120); c.beginPath(); for (let x = xs; x < x1; x += 40) { c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 10, x + 20, y); } c.stroke(); } c.restore(); }
function card(x, y, w, h, k, fn) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = K.foam; rr(-w / 2, -h / 2, w, h, 40); c.fill(); c.shadowColor = 'transparent'; fn(); c.restore(); }
function oldVine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3e26'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 22;
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-10, -50, 12, -90, 0, -130); c.stroke(); c.lineWidth = 10; c.beginPath(); c.moveTo(-160, -130); c.lineTo(160, -130); c.stroke(); c.strokeStyle = '#8a7a5e'; c.lineWidth = 3; c.beginPath(); c.moveTo(-200, -134); c.lineTo(200, -134); c.stroke();
  [-120, -40, 40, 120].forEach((lx, i) => vineLeaf(lx, -160, .3, 0, i * .4 - .6)); c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function coastVines(t, dark) {   // gentle land by the ocean: rows of vines, eucalyptus-like trees, the sea on the left
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d4e4ee'); g.addColorStop(1, dark ? '#262c40' : '#f6ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sg = c.createLinearGradient(0, 860, 0, H); sg.addColorStop(0, dark ? '#1a2638' : '#5aa0c8'); sg.addColorStop(1, dark ? '#101824' : '#2f7aa8'); c.fillStyle = sg; c.beginPath(); c.moveTo(-20, 860); c.lineTo(300, 860); c.bezierCurveTo(260, 1100, 200, 1400, 150, H); c.lineTo(-20, H); c.closePath(); c.fill();
  if (!dark) waves(t, 0, 260, 900, 1700, 1); const land = new Path2D('M300,860 C420,820 700,800 1100,840 L1100,1920 L150,1920 C200,1400 260,1100 300,860 Z'); c.fillStyle = dark ? '#181e2c' : '#a6ba7a'; c.fill(land); c.save(); c.clip(land);
  c.strokeStyle = dark ? 'rgba(150,170,110,.32)' : '#557a30'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]); for (let i = 0; i < 20; i++) { const xb = -100 + i * 80; c.beginPath(); c.moveTo(700 + (xb - 700) * .1, 860); c.lineTo(xb + 300, H + 40); c.stroke(); } c.restore(); c.setLineDash([]);
  [[860, 850, 1], [960, 860, .8], [780, 840, .7]].forEach(([x, y, s]) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = dark ? '#2a2a32' : '#d8ccc0'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -120); c.stroke();
    c.fillStyle = dark ? '#1c2420' : '#7a9a6a'; [[-30, -140, 50], [30, -150, 46], [0, -190, 54]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.restore(); }); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MR) return; const M = MR.au, [cx, cy, s] = camEase([[0, 520, 470, .95], [T.ind - .2, 240, 600, 1.8]], t), kw = io(seg(t, T.aus - .4, T.aus + .4));
  drawMap(M, s, cx, cy, [['AUS', K.land, '#8a6a3a', 2.5], ['AUS/Western Australia', `rgba(184,134,43,${.1 + .3 * kw})`, `rgba(122,83,32,${.3 + .5 * kw})`, 2]]);
  let [x, y] = atMap(-60, 760, s, cx, cy); tag('Oceano Indiano', Math.max(200, x), Math.min(1380, y), pop(t, T.ind - .3, .45), false, 32); [x, y] = mapAt(M, 'margaret', s, cx, cy); pin(x, y, pop(t, T.mr - .4, .45)); tag('Margaret River', x + 60, y - 100, pop(t, T.mr - .3, .45), true, 36);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 80); }
function shMaritime(t) { sea(false); if (!MR) return; const M = MR.mr, cx = 470, cy = 600, s = 1.15; drawMap(M, s, cx, cy, [['AUS', K.land, '#8a6a3a', 2.5]]); waves(t, 0, 380, 600, 1400, pop(t, S.maritime + .05, .45));
  const ka = io(seg(t, S.maritime + .1, T.mar)); if (ka > 0) for (let i = 0; i < 3; i++) arrowLine(60, 700 + i * 220, 60 + 260 * ka, 700 + i * 220, 1, '#2f6f9f', 10);
  let [x, y] = mapAt(M, 'margaret', s, cx, cy); pin(x, y, 1); tag('Margaret River', x + 40, y - 100, 1, true, 32); tag('Oceano Indiano', 220, 600, pop(t, S.maritime + .2, .45), false, 30);
  tag('la più marittima', 540, 1440, pop(t, T.mar - .3, .45), true, 36); vignette(); }
function shRain(t) { bgPaper(t, .12); card(290, 860, 400, 560, pop(t, S.rain + .05, .45), () => { cloud(0, -80, 1.6, t); fitTxt('inverno', 0, 200, 40, 340, { w: 800, col: '#2f6f9f' }); });
  card(790, 860, 400, 560, pop(t, T.est - .3, .45), () => { sun(0, -90, 80, t); fitTxt('estate secca', 0, 200, 40, 340, { w: 800, col: '#b3262e' }); }); tag('piove soprattutto d’inverno', 540, 1260, pop(t, T.inv - .2, .45), true, 30); }
function shFirst(t) { bgPaper(t, .12); calendarPage(540, 520, .5, pop(t, S.first + .05, .45), '1967', ''); oldVine(300, 1080, 1.0, pop(t, T.cs - .5, .45)); oldVine(780, 1080, 1.0, pop(t, T.mal - .5, .45));
  c.fillStyle = '#c8b48a'; c.fillRect(80, 1080, 920, 24); tag('Cabernet Sauvignon', 300, 1170, pop(t, T.cs - .3, .45), true, 30); tag('Malbec', 780, 1170, pop(t, T.mal - .3, .45), true, 32); tag('ancora vive', 540, 1290, pop(t, T.anc - .4, .45), false, 34); }
function shSize(t) { coastVines(t, false); const k = pop(t, T.ett - .5, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(255,250,240,.9)'; rr(200, 470, 680, 140, 70); c.fill(); txt('≈ 5.800 ettari', 540, 565, 76, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shSmall(t) { bgPaper(t, .12); pie(300, 820, 190, .02 * io(seg(t, S.small + .1, T.p2a + .3)), pop(t, S.small + .05, .45), K.wine); pie(780, 820, 190, .2 * io(seg(t, T.p20 - .5, T.p20 + .3)), pop(t, T.p20 - .6, .45), K.gold);
  tag('≈ 2% dell’uva', 300, 1080, pop(t, Math.min(T.p2a - .2, S.small + .15), .45), true, 32); tag('> 20% dei vini di qualità', 780, 1080, pop(t, T.p20 - .2, .45), true, 28); }
function shGrapes(t) { bgPaper(t, .12); grapes(300, 800, 1.0 * Math.min(1.05, pop(t, S.grapes + .05, .45)), CSA, .04, 16); grapes(780, 800, 1.0 * Math.min(1.05, pop(t, T.ch - .5, .45)), CHAR, -.04, 17);
  tag('Cabernet Sauvignon', 300, 1040, pop(t, T.cs2 - .3, .45), true, 32); tag('Chardonnay', 780, 1040, pop(t, T.ch - .3, .45), true, 34); }
function shPay(t) { coastVines(t, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(640, 1240, .72, RED[0], RED[1], .5, t); glass(860, 1240, .72, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.maritime - .05, shMaritime, 0, 0], [S.rain - .05, shRain, 0, 1], [S.first - .05, shFirst, 0, 1], [S.size - .05, shSize, 0, 1], [S.small - .05, shSmall, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
