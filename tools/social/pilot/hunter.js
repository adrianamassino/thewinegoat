/* Reel "Hunter Valley Semillon: the white that changes with time" (Dec 2026) — uses kit.js, uses art.js. Hunter Valley, New South Wales:
   hot and humid, with summer storms; Semillon picked early to escape the rain, wines of about 10–11% alcohol; no new oak, no malolactic;
   young: citrus and very high acidity; after 5–10 years, toast and honey (Wine with Seth, Decanter, Dec 2026). Map from Natural Earth
   (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'climate', 'early', 'oak', 'young', 'aged', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp'], ['map', 'tools/social/pilot/huntermap.js']]);
let HV = null; KIT.after = () => { HV = mapP(window.HUNTERMAP); };
const T = {
  aus: wordT(LI('hook'), 'australia', .05), leg: wordT(LI('hook'), 'leggero', .3), tem: wordT(LI('hook'), 'tempo', .45), sem: wordT(LI('hook'), 'semillon', .8),
  gal: wordT(LI('where'), 'galles', .6), sud: wordT(LI('where'), 'sud', .95),
  cal: wordT(LI('climate'), 'caldo', .4), umi: wordT(LI('climate'), 'umido', .6), tm2: wordT(LI('climate'), 'temporali', .85),
  pio: wordT(LI('early'), 'piogge', .2), pre: wordT(LI('early'), 'presto', .5), die: wordT(LI('early'), 'dieci', .8), und: wordT(LI('early'), 'undici', .9),
  lg2: wordT(LI('oak'), 'legno', .25), mal: wordT(LI('oak'), 'malolattica', .8),
  gio: wordT(LI('young'), 'giovane', .2), agr: wordT(LI('young'), 'agrumi', .4), aci: wordT(LI('young'), 'unacidità', .75),
  cin: wordT(LI('aged'), 'cinque', .15), tos: wordT(LI('aged'), 'tostate', .65), mie: wordT(LI('aged'), 'miele', .95),
  p2: wordT(LI('pay'), 'tempo', .9),
};
const SEM = ['#e8e48e', '#b8b04a'], PALE = ['#f2f0c0', '#e0dc90'], GOLD = ['#f0c860', '#c8902a'];
/* ---------- drawings ---------- */
function rainCloud(x, y, s, k, t, rain) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6a7888'; [[-90, 10, 70], [-20, -30, 90], [70, 0, 75], [130, 30, 55], [-140, 40, 50]].forEach(([cx, cy, r]) => { c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); });
  c.fillRect(-160, 30, 320, 60); if (rain > 0) { c.strokeStyle = `rgba(120,170,220,${.8 * rain})`; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const px = -140 + i * 22, p = (t * 1.6 + rnd(i)) % 1; c.beginPath(); c.moveTo(px, 110 + p * 160); c.lineTo(px - 10, 140 + p * 160); c.stroke(); } } c.restore(); }
function bolt(x, y, s, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#f4d040'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-40, 110); c.lineTo(-6, 110); c.lineTo(-30, 220); c.lineTo(50, 80); c.lineTo(12, 80); c.lineTo(36, 0); c.closePath(); c.fill(); c.restore(); }
function lemon(x, y, s, k, rot) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(rot || 0); c.fillStyle = '#f4d840'; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.fillStyle = '#fbf2b0'; c.beginPath(); c.arc(0, 0, 66, 0, 7); c.fill();
  c.strokeStyle = '#f4d840'; c.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); c.stroke(); } c.restore(); }
function toast(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b8742e'; c.beginPath(); c.moveTo(-90, 80); c.lineTo(-90, -40); c.bezierCurveTo(-110, -110, -40, -120, 0, -100); c.bezierCurveTo(40, -120, 110, -110, 90, -40); c.lineTo(90, 80); c.closePath(); c.fill();
  c.fillStyle = '#e8b060'; c.beginPath(); c.moveTo(-74, 66); c.lineTo(-74, -36); c.bezierCurveTo(-90, -94, -34, -100, 0, -84); c.bezierCurveTo(34, -100, 90, -94, 74, -36); c.lineTo(74, 66); c.closePath(); c.fill(); c.restore(); }
function honey(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(240,180,60,.92)'; rr(-80, -70, 160, 160, 30); c.fill(); c.fillStyle = '#d8a040'; rr(-90, -110, 180, 44, 12); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; rr(-60, -50, 18, 110, 9); c.fill(); c.strokeStyle = '#8a5a2a'; c.lineWidth = 8; c.beginPath(); c.moveTo(40, -110); c.lineTo(90, -190); c.stroke(); c.fillStyle = '#8a5a2a'; c.beginPath(); c.ellipse(96, -200, 20, 14, -.6, 0, 7); c.fill(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function meterH(x, y, w, v, k, col, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (label) txt(label, x + 10, y - 66, 36, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); popGlass(300, 1150, .95, pop(t, S.hook + .05, .45), PALE, t); const kg = pop(t, T.tem - .2, .45); popGlass(780, 1150, .95, kg, GOLD, t);
  arrowLine(450, 1000, 630, 1000, io(seg(t, T.tem - .4, T.tem + .2)), K.gold, 10); tag('giovane', 300, 1480, pop(t, T.leg - .2, .45), false, 34); tag('col tempo', 780, 1480, kg, false, 34);
  tag('Australia', 540, 620, pop(t, T.aus - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 82); }
function shWhere(t) { sea(false); if (!HV) return; const M = HV.hv, [cx, cy, s] = camEase([[0, 520, 540, 1.1], [T.gal - .3, 560, 520, 1.45]], t), kp = io(seg(t, T.gal - .4, T.gal + .3));
  drawMap(M, s, cx, cy, [['AUS', K.land2, '#8a6a3a', 2], ['AUS/New South Wales', `rgba(184,134,43,${.08 + .25 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  let [x, y] = mapAt(M, 'sydney', s, cx, cy); disc(x, y, 10); tag('Sydney', x - 40, y + 56, pop(t, S.where + .1, .45), false, 30); [x, y] = mapAt(M, 'newcastle', s, cx, cy); disc(x, y, 9);
  [x, y] = mapAt(M, 'pokolbin', s, cx, cy); pin(x, y, pop(t, S.where + .3, .45)); tag('Hunter Valley', x - 80, y - 100, pop(t, S.where + .4, .45), true, 36);
  tag(TX.where, 540, 1470, pop(t, T.sud - .3, .45), true, 30); vignette(); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a6878'); g.addColorStop(1, '#c8c0a8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  rainCloud(380, 520, 1.3, pop(t, S.climate + .05, .45), t, io(seg(t, T.tm2 - .5, T.tm2))); rainCloud(800, 640, 1.0, pop(t, S.climate + .2, .45), t, io(seg(t, T.tm2 - .4, T.tm2 + .1)));
  bolt(620, 760, 1.1, (Math.sin(t * 9) > .6 ? 1 : 0) * io(seg(t, T.tm2 - .3, T.tm2))); thermoM(260, 1080, .8, pop(t, T.cal - .3, .45), .8, '#d0302a');
  for (let i = 0; i < 16; i++) { const k = pop(t, T.umi - .3 + i * .03, .3); if (k <= 0) continue; c.save(); c.globalAlpha = .6 * Math.min(1, k); c.fillStyle = '#9ac8e8'; const px = 480 + rnd(i) * 520, py = 1000 + rnd(i + 5) * 300; c.beginPath(); c.moveTo(px, py - 18); c.quadraticCurveTo(px + 12, py, px, py + 8); c.quadraticCurveTo(px - 12, py, px, py - 18); c.fill(); c.restore(); }
  const pg = c.createLinearGradient(0, 1300, 0, 1440); pg.addColorStop(0, 'rgba(246,236,212,0)'); pg.addColorStop(1, K.paper); c.fillStyle = pg; c.fillRect(0, 1300, W, H - 1300); tag(TX.climate, 540, 1450, pop(t, T.tm2, .45), true, 30); }
function shEarly(t) { bgPaper(t, .12); grapes(340, 860, 1.2 * Math.min(1.05, pop(t, S.early + .05, .45)), SEM, .04, 2); rainCloud(880 - 160 * io(seg(t, T.pio - .3, T.pre)), 460, .8, pop(t, T.pio - .4, .45), t, 0);
  const kd = pop(t, T.die - .3, .45); if (kd > 0) { c.save(); c.translate(780, 900); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 120); txt('10–11%', 0, 14, 56, { serif: true, w: 800, col: K.wine }); txt('alcol', 0, 60, 26, { w: 800, col: K.bronze }); c.restore(); }
  tag('vendemmia presto', 340, 1120, pop(t, T.pre - .3, .45), true, 34); tag(TX.early, 540, 1450, pop(t, T.und, .45), true, 28); }
function shOak(t) { bgPaper(t, .12); barrelS(320, 820, 1.1, pop(t, S.oak + .05, .45)); crossX(320, 820, 150, pop(t, T.lg2 - .2, .4)); tag('legno nuovo', 320, 1080, pop(t, T.lg2 - .1, .45), false, 32);
  const km = pop(t, T.mal - .5, .45); if (km > 0) { c.save(); c.translate(780, 820); const z = Math.min(km, 1.05); c.scale(z, z); disc(0, 0, 130); c.fillStyle = 'rgba(225,238,244,.95)'; c.strokeStyle = 'rgba(90,110,130,.6)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-18, -80); c.lineTo(18, -80); c.lineTo(18, -30); c.lineTo(70, 70); c.lineTo(-70, 70); c.lineTo(-18, -30); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e8e08a'; c.beginPath(); c.moveTo(-44, 20); c.lineTo(44, 20); c.lineTo(66, 64); c.lineTo(-66, 64); c.closePath(); c.fill(); c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-30 + i * 15, 10 - (i % 2) * 24 - ((t * 40 + i * 13) % 30), 5, 0, 7); c.fill(); } c.restore(); } crossX(780, 820, 150, pop(t, T.mal - .2, .4));
  tag('malolattica', 780, 1080, pop(t, T.mal - .3, .45), false, 32); tag(TX.oak, 540, 1450, pop(t, T.mal, .45), true, 28); }
function shYoung(t) { bgPaper(t, .12); popGlass(320, 860, .95, pop(t, S.young + .05, .45), PALE, t); lemon(760, 760, 1.0, pop(t, T.agr - .4, .45), .2); lemon(860, 900, .7, pop(t, T.agr - .25, .45), -.4);
  meterH(140, 1260, 800, .92 * io(seg(t, T.aci - .3, T.aci + .5)), pop(t, T.aci - .5, .45), '#c8b840', 'acidità'); tag(TX.young, 540, 1450, pop(t, T.aci, .45), true, 30); }
function shAged(t) { bgPaper(t, .12); popGlass(300, 880, .95, pop(t, S.aged + .05, .45), GOLD, t); calendarPage(760, 560, .42, pop(t, T.cin - .3, .45), '5–10', 'anni'); toast(700, 1000, .9, pop(t, T.tos - .4, .45)); honey(900, 1060, .8, pop(t, T.mie - .4, .45));
  tag(TX.aged, 540, 1450, pop(t, T.mie, .45), true, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1810'); g.addColorStop(1, '#3a2a14'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(380, 1250, .75, PALE[0], PALE[1], .5, t); glass(720, 1250, .75, GOLD[0], GOLD[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.early - .05, shEarly, 0, 1], [S.oak - .05, shOak, 0, 1], [S.young - .05, shYoung, 0, 1],
  [S.aged - .05, shAged, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
