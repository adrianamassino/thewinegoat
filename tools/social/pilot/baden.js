/* Reel "Baden: sun, volcanoes and Pinot Noir" (Dec 2026) — uses kit.js, uses art.js. Baden, Germany: about 400 km long from north to south,
   from the Tauber valley to Lake Constance; the only German wine region in EU wine-growing zone B, which asks for higher must weights (riper
   grapes) than elsewhere in Germany; 15,142 ha, the third largest region; the Kaiserstuhl is an extinct volcano and Germany's warmest area; first
   in Germany for Pinot Noir (4,765 ha); about 100 cooperatives make and sell about 85% of the wine (Wines of Germany: Baden; Dec 2026). Maps from
   Natural Earth (public domain); the line of the region is drawn by hand (approximate); everything else is drawn (no emblems, no flags, no coats
   of arms, no producer names). */
'use strict';
kitScenes(['hook', 'zoneb', 'size', 'kaiserstuhl', 'pinot', 'coops', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp'], ['map', 'tools/social/pilot/badenmap.js']]);
let BD = null; KIT.after = () => { BD = mapP(window.BADENMAP); };
const T = {
  ger: wordT(LI('hook'), 'germania', .08), km: wordT(LI('hook'), '400', .4), tau: wordT(LI('hook'), 'tauber', .6), cos: wordT(LI('hook'), 'costanza', .85), bad: wordT(LI('hook'), 'baden', .97),
  uni: wordT(LI('zoneb'), 'unica', .1), zb: wordT(LI('zoneb'), 'b', .3), uve: wordT(LI('zoneb'), 'uve', .55), mat: wordT(LI('zoneb'), 'mature', .7), res: wordT(LI('zoneb'), 'resto', .85),
  ha: wordT(LI('size'), '15000', .3), ter: wordT(LI('size'), 'terza', .7),
  kai: wordT(LI('kaiserstuhl'), 'kaiserstuhl', .15), vul: wordT(LI('kaiserstuhl'), 'vulcano', .35), cal: wordT(LI('kaiserstuhl'), 'calda', .85),
  pin: wordT(LI('pinot'), 'pinot', .25), alt: wordT(LI('pinot'), 'altra', .55), ha2: wordT(LI('pinot'), '4800', .85),
  p85: wordT(LI('coops'), '85', .25), vin: wordT(LI('coops'), 'vino', .45), cen: wordT(LI('coops'), 'centinaio', .7), coo: wordT(LI('coops'), 'cooperative', .95),
  p2: wordT(LI('pay'), 'e', .3),
};
const PN = ['#4a2060', '#1c0828'], GREENISH = ['#9aa868', '#5a6a38'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bigCard(x, y, w, h, k) { if (k <= 0) return; c.save(); c.fillStyle = `rgba(246,236,212,${.93 * Math.min(1, k)})`; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function ripeBar(x, y, h, lv, k, col) {   // a bar that fills up: how ripe the grapes have to be (no scale, only higher or lower)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#fffaf0'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 14; rr(x - 34, y - h, 68, h, 34); c.fill(); c.shadowColor = 'transparent';
  const f = h * lv * Math.min(1, k), g = c.createLinearGradient(0, y, 0, y - h); g.addColorStop(0, '#9aa868'); g.addColorStop(1, col); c.fillStyle = g; rr(x - 22, y - 12 - f + 12, 44, f - 12 > 0 ? f - 12 : 0, 22); c.fill();
  c.strokeStyle = K.gold; c.lineWidth = 4; rr(x - 34, y - h, 68, h, 34); c.stroke(); c.restore(); }
function podiumB(x, y, w, h, n, k, hi) { if (k <= 0) return; const hh = h * Math.min(1, k); c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = hi ? K.wine : '#c8b4a0'; rr(x - w / 2, y - hh, w, hh, [18, 18, 0, 0]); c.fill(); c.shadowColor = 'transparent';
  if (k > .5) txt(n, x, y - hh + 60, 70, { serif: true, w: 800, col: K.foam }); c.restore(); }
function kaiserHill(t, dark, terr) {   // the Kaiserstuhl: an old, worn-down volcano, its crater long quiet, its flanks cut into terraces of vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#f3d9a6'); g.addColorStop(1, dark ? '#2a2438' : '#fbefd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = () => { c.beginPath(); c.moveTo(-40, 1380); c.bezierCurveTo(150, 1250, 250, 760, 400, 700); c.quadraticCurveTo(470, 740, 540, 742); c.quadraticCurveTo(610, 740, 680, 700); c.bezierCurveTo(830, 760, 930, 1250, 1120, 1380); c.lineTo(1120, H); c.lineTo(-40, H); c.closePath(); };
  hill(); c.fillStyle = dark ? '#141a14' : '#9ab07c'; c.fill(); c.save(); hill(); c.clip();
  if (terr > 0) { c.globalAlpha = Math.min(1, terr); for (let i = 0; i < 11; i++) { const y = 790 + i * 58, w = 150 + i * 92; c.fillStyle = dark ? '#0e140e' : (i % 2 ? '#e6d4a8' : '#dcc89a'); c.fillRect(540 - w / 2, y + 30, w, 12);
      c.strokeStyle = dark ? '#0a100a' : '#4f7a34'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([8, 16]); c.beginPath(); c.moveTo(540 - w / 2 + 10, y + 18); c.lineTo(540 + w / 2 - 10, y + 18); c.stroke(); c.setLineDash([]); } c.globalAlpha = 1; }
  c.restore(); c.strokeStyle = dark ? '#1e261e' : '#6a8a50'; c.lineWidth = 8; c.beginPath(); c.moveTo(400, 700); c.quadraticCurveTo(470, 740, 540, 742); c.quadraticCurveTo(610, 740, 680, 700); c.stroke();
  c.fillStyle = dark ? '#0a100a' : '#7a9a5c'; c.fillRect(0, 1380, W, H - 1380); }
function winery(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.wine; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-26, -26); c.lineTo(0, -46); c.lineTo(26, -26); c.lineTo(26, 0); c.closePath(); c.fill();
  c.fillStyle = K.foam; rr(-8, -18, 16, 18, 4); c.fill(); c.restore(); }
function donut(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.lineCap = 'butt'; c.lineWidth = 54; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.strokeStyle = col; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + v * Math.min(1, k) * Math.PI * 2); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BD) return; const M = BD.de, [dx, dy] = M.pt.dec, [mx, my] = M.pt.mid, [cx, cy, s] = camEase([[0, dx, dy + 15, 2.0], [T.km - .3, dx - 10, dy + 30, 2.1], [T.tau + .2, mx, my, 3.6]], t);
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['FRA', K.land2, '#8a6a3a', 2.5], ['CHE', K.land2, '#8a6a3a', 2.5], ['DEU', '#e9c06c', '#6a4518', 4], ['lake:Bodensee', '#8fc0dc', '#5f8fb0', 2]]);
  riverMap(M, s, cx, cy, ['Rhine', 'Rhein', 'Rhin'], 7); const route = ['tauber', 'berg', 'kraich', 'karls', 'orten', 'kaiser', 'mgl', 'basel', 'hoch', 'bodensee'].map((n) => M.pt[n]);
  c.save(); cam(cx, cy, s); goldRoute(route, io(seg(t, T.km - .1, T.cos + .2)), s, 16); c.restore();
  let [x, y] = mapAt(M, 'dec', s, cx, cy); tag('Germania', Math.max(180, Math.min(x, 900)), Math.max(620, Math.min(y, 1380)), pop(t, T.ger - .15, .45) * (1 - io(seg(t, T.km, T.km + .5))), true, 40);
  [x, y] = mapAt(M, 'tauber', s, cx, cy); disc(x, y, 18 * pop(t, T.tau - .3, .45), { bg: K.wine, ring: K.goldL }); tag('valle del Tauber', Math.min(x + 40, 860), y - 70, pop(t, T.tau - .2, .45), false, 32);
  [x, y] = mapAt(M, 'bodensee', s, cx, cy); disc(x, y, 18 * pop(t, T.cos - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Lago di Costanza', Math.min(x + 40, 820), y + 80, pop(t, T.cos - .2, .45), false, 32);
  [x, y] = mapAt(M, 'orten', s, cx, cy); tag('≈ 400 km', Math.max(170, x - 150), y - 40, pop(t, T.km - .1, .45), true, 38);
  [x, y] = mapAt(M, 'mid', s, cx, cy); tag('Baden', Math.min(x + 150, 900), y + 30, pop(t, T.bad - .35, .45), true, 48);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shZoneb(t) { bgPaper(t, .12); const kd = pop(t, S.zoneb + .03, .45); if (kd > 0) disc(740, 760, 250 * Math.min(kd, 1.05), { bg: '#e3cfe6', ring: '#7a4a8a' });
  tag('unica regione tedesca', 540, 400, pop(t, T.uni - .2, .45), false, 34); grapes(740, 760, 1.0 * Math.min(1.05, pop(t, S.zoneb + .1, .45)), PN, .04, 2); tag('Baden: zona B', 740, 1060, pop(t, T.zb - .2, .45), true, 36);
  grapes(320, 780, .85 * Math.min(1.05, pop(t, T.res - .5, .45)), GREENISH, -.04, 4); tag('resto della Germania', 320, 1060, pop(t, T.res - .3, .45), false, 28);
  const km = io(seg(t, T.mat - .4, T.mat + .6)); ripeBar(740, 1400, 260, .92, pop(t, T.uve - .3, .45) * (.4 + .6 * km), '#5a2a6a'); ripeBar(320, 1400, 260, .55, pop(t, T.res - .3, .45), '#7a7a48');
  tag('più mature', 960, 1250, pop(t, T.mat - .2, .45), true, 32); }
function shSize(t) { bgPaper(t, .12); bigCard(540, 470, 820, 240, pop(t, S.size + .02, .45)); bigNum('≈ 15.000 ettari', 540, 470, 104, pop(t, Math.min(T.ha - .35, S.size + .05), .45));
  const kp = io(seg(t, S.size - .05, S.size + .45)); podiumB(540, 1380, 230, 420, '1', kp, false); podiumB(300, 1380, 230, 320, '2', kp, false); podiumB(780, 1380, 230, 240, '3', pop(t, T.ter - .5, .5), true);
  tag('Baden', 780, 1060, pop(t, T.ter - .2, .45), true, 40); tag('terza regione del vino tedesca', 540, 1450, pop(t, T.ter, .45), false, 30); }
function shKaiserstuhl(t) { kaiserHill(t, false, io(seg(t, S.kaiserstuhl + .02, S.kaiserstuhl + .6))); sun(860, 330, 80 * Math.min(1.05, pop(t, S.kaiserstuhl + .03, .45)), t);
  tag('Kaiserstuhl', 540, 600, pop(t, T.kai - .2, .45), true, 46); tag('vulcano spento', 540, 480, pop(t, T.vul - .1, .45), false, 34);
  thermoM(170, 460, .8, pop(t, T.cal - .6, .45), .25 + .7 * io(seg(t, T.cal - .5, T.cal + .4))); tag('la zona più calda della Germania', 540, 1450, pop(t, T.cal - .2, .45), true, 30); }
function shPinot(t) { bgPaper(t, .12); const kd = pop(t, S.pinot + .03, .45); if (kd > 0) disc(540, 820, 290 * Math.min(kd, 1.05), { bg: '#e3cfe6', ring: '#7a4a8a' });
  grapes(540, 820, 1.2 * Math.min(1.05, pop(t, S.pinot + .1, .45)), PN, -.03, 6); tag('Pinot Nero', 540, 1170, pop(t, T.pin - .2, .45), true, 44); medal(850, 520, .9, pop(t, T.alt - .4, .45), '1ª');
  tag('più che in ogni altra regione tedesca', 540, 400, pop(t, T.alt - .2, .45), false, 28); bigCard(540, 1330, 700, 160, pop(t, T.ha2 - .45, .45)); bigNum('quasi 4.800 ettari', 540, 1330, 76, pop(t, T.ha2 - .35, .45)); }
function shCoops(t) { bgPaper(t, .12); const kr = pop(t, S.coops + .03, .45); if (kr > 0) disc(540, 600, 250 * Math.min(kr, 1.05), { bg: '#f6ecd4', ring: K.gold });
  donut(540, 600, 190, .85, io(seg(t, T.p85 - .4, T.p85 + .5)), K.wine); bigNum('≈ 85%', 540, 600, 96, pop(t, T.p85 - .3, .45)); tag('del vino', 540, 880, pop(t, T.vin - .2, .45), false, 32);
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), q = i % 10; winery(170 + q * 82, 1010 + r * 44, .62, pop(t, T.cen - .5 + (r * 10 + q) * .012, .3)); }
  tag('≈ 100 cooperative', 540, 1470, pop(t, T.coo - .25, .45), true, 34); }
function shPay(t) { kaiserHill(t, true, 1); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .8, RED[0], RED[1], .55, t); glass(860, 1250, .7, PN[0], PN[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.zoneb - .05, shZoneb, 0, 1], [S.size - .05, shSize, 0, 1], [S.kaiserstuhl - .05, shKaiserstuhl, 0, 0], [S.pinot - .05, shPinot, 0, 1], [S.coops - .05, shCoops, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
