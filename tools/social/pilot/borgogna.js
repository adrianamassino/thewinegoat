/* Reel "Burgundy: the land of the climats" (Dec 2026) — uses kit.js, uses art.js. Burgundy: from Dijon southwards runs a ribbon of vineyards
   about 60 km long, divided into 1,247 climats, precisely defined plots each with its own soil and exposure; listed as UNESCO World Heritage in
   2015; after the Gallo-Roman era the vineyards passed to Cistercian and Benedictine monks, then to the Dukes, the lords of Burgundy (France.fr: the 5-minute
   guide to the Burgundy climats); Chardonnay (57%) for the whites and Pinot Noir (34%) for the reds; 84 appellations in Burgundy (BIVB, key
   figures 2024); 33 Grand Cru appellations (winewithseth: Burgundy wine classification; Dec 2026). Maps from Natural Earth (public domain); the
   parcels are a drawing (not a map of real climats); no emblems (the word UNESCO only), no flags, no coats of arms, no crosses, no producer names. */
'use strict';
kitScenes(['hook', 'climats', 'unesco', 'monks', 'grapes', 'numbers', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['map', 'tools/social/pilot/borgognamap.js']]);
let BG = null; KIT.after = () => { BG = mapP(window.BORGOGNAMAP); };
const T = {
  bor: wordT(LI('hook'), 'borgogna', .05), str: wordT(LI('hook'), 'striscia', .3), km: wordT(LI('hook'), '60', .55), dig: wordT(LI('hook'), 'digione', .8), sud: wordT(LI('hook'), 'sud', .97),
  n12: wordT(LI('climats'), '1247', .2), cli: wordT(LI('climats'), 'climats', .3), par: wordT(LI('climats'), 'parcelle', .45), suo: wordT(LI('climats'), 'suolo', .75), esp: wordT(LI('climats'), 'esposizione', .95),
  y15: wordT(LI('unesco'), '2015', .1), pat: wordT(LI('unesco'), 'patrimonio', .6), une: wordT(LI('unesco'), 'unesco', .95),
  rom: wordT(LI('monks'), 'romana', .2), mon: wordT(LI('monks'), 'monaci', .5), ben: wordT(LI('monks'), 'benedettini', .7), duc: wordT(LI('monks'), 'signori', .85),
  cha: wordT(LI('grapes'), 'chardonnay', .45), bia: wordT(LI('grapes'), 'bianchi', .6), pin: wordT(LI('grapes'), 'pinot', .8), ros: wordT(LI('grapes'), 'rossi', .97),
  n84: wordT(LI('numbers'), '84', .4), n33: wordT(LI('numbers'), '33', .85),
  p2: wordT(LI('pay'), 'grandi', .3),
};
const CHA = ['#f0d890', '#c09838'], PN = ['#5a2050', '#200818'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
const PG = (() => { const cols = 9, rows = 11, x0 = 40, y0 = 520, w = 1000 / cols, h = 960 / rows, P = []; for (let r = 0; r <= rows; r++) { P.push([]); for (let q = 0; q <= cols; q++) { const jx = (q === 0 || q === cols) ? 0 : (rnd(r * 31 + q * 7) - .5) * w * .5, jy = (r === 0 || r === rows) ? 0 : (rnd(r * 13 + q * 17 + 5) - .5) * h * .5; P[r].push([x0 + q * w + jx, y0 + r * h + jy]); } } return { P, cols, rows }; })();
function parcels(t, k, dark, hi) {   // a mosaic of small vineyard plots on the slope, each with its rows going its own way (a drawing, not a real map)
  const { P, cols, rows } = PG, n = cols * rows, shown = Math.floor(n * Math.min(1, k)); for (let i = 0; i < shown; i++) { const r = Math.floor(i / cols), q = i % cols, a = P[r][q], b = P[r][q + 1], cc = P[r + 1][q + 1], d = P[r + 1][q];
    const poly = () => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(cc[0], cc[1]); c.lineTo(d[0], d[1]); c.closePath(); }, g = rnd(i + 3), on = hi === i;
    c.save(); poly(); c.fillStyle = dark ? ['#0e160e', '#121a10', '#101810'][i % 3] : (on ? '#e9c06c' : ['#a9c48a', '#97b676', '#b8c98e', '#8fae6c', '#c2cf96'][Math.floor(g * 5)]); c.fill(); c.clip();
    c.strokeStyle = dark ? 'rgba(0,0,0,.5)' : 'rgba(50,80,30,.55)'; c.lineWidth = 4; const an = g < .5 ? .15 : 1.45 + (g - .5) * .4, cx = (a[0] + cc[0]) / 2, cy = (a[1] + cc[1]) / 2;
    for (let j = -8; j <= 8; j++) { c.beginPath(); c.moveTo(cx + Math.cos(an) * -150 - Math.sin(an) * j * 13, cy + Math.sin(an) * -150 + Math.cos(an) * j * 13); c.lineTo(cx + Math.cos(an) * 150 - Math.sin(an) * j * 13, cy + Math.sin(an) * 150 + Math.cos(an) * j * 13); c.stroke(); }
    c.restore(); poly(); c.strokeStyle = dark ? '#1c2418' : (on ? K.wine : '#e8e0c8'); c.lineWidth = on ? 7 : 4; c.stroke(); } }
function soilCut(x, y, s, k) {   // a slice of ground: brown topsoil, then limestone and marl
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#7a5a3a'; rr(-120, -90, 240, 180, 18); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-120, -90, 240, 180, 18); c.clip(); c.fillStyle = '#d8cfb0'; c.fillRect(-120, -20, 240, 60); c.fillStyle = '#b8a888'; c.fillRect(-120, 40, 240, 60); c.fillStyle = '#5f8a34'; c.fillRect(-120, -90, 240, 16);
  for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(-100 + rnd(i) * 200, -10 + rnd(i + 4) * 40, 5, 0, 7); c.fill(); } c.restore(); c.restore(); }
function abbey(x, y, s, k) {   // a stone abbey church with a bell tower and a cloister (no cross)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#e4d8bc'; c.fillRect(-260, -160, 360, 160); c.shadowColor = 'transparent'; c.fillStyle = '#7a4a3a'; c.beginPath(); c.moveTo(-280, -160); c.lineTo(-80, -290); c.lineTo(120, -160); c.closePath(); c.fill();
  c.fillStyle = '#d8ccb0'; c.fillRect(110, -330, 110, 330); c.fillStyle = '#6a3a2a'; c.beginPath(); c.moveTo(100, -330); c.lineTo(165, -420); c.lineTo(230, -330); c.closePath(); c.fill();
  c.fillStyle = '#4a3a2a'; rr(140, -290, 50, 70, [25, 25, 0, 0]); c.fill(); c.fillStyle = '#3a2a20'; rr(-110, -100, 60, 100, [30, 30, 0, 0]); c.fill();
  c.fillStyle = '#c8bc9e'; for (let i = 0; i < 4; i++) { rr(-240 + i * 40, -110, 26, 60, [13, 13, 0, 0]); c.fill(); } c.restore(); }
function amphoraB(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b86a3e'; c.beginPath(); c.moveTo(-30, -220); c.lineTo(30, -220); c.lineTo(34, -170); c.bezierCurveTo(130, -120, 120, 60, 20, 170); c.lineTo(0, 230); c.lineTo(-20, 170); c.bezierCurveTo(-120, 60, -130, -120, -34, -170); c.closePath(); c.fill();
  c.strokeStyle = '#8a4a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -200); c.quadraticCurveTo(-90, -190, -70, -130); c.moveTo(34, -200); c.quadraticCurveTo(90, -190, 70, -130); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BG) return; const M = BG.fr, [fx, fy] = M.pt.frc, [bx, by] = M.pt.bourg, [cx, cy, s] = camEase([[0, fx, fy + 20, 1.9], [T.bor + .2, bx + 20, by + 10, 5.2], [Math.max(T.str + .5, T.bor + 1.4), bx + 30, by + 20, 8.5]], t);
  const kb = io(seg(t, T.bor - .2, T.bor + .5)); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['FRA', '#ecd6a4', '#6a4518', 3], ...["Côte-d'Or", 'Saône-et-Loire', 'Yonne'].map((n) => ['FRA/' + n, `rgba(140,42,79,${.12 + .4 * kb})`, `rgba(94,18,48,${.3 + .5 * kb})`, 3])]);
  const pts = ['dijon', 'gevrey', 'nuits', 'beaune', 'meursault', 'santenay'].map((n) => M.pt[n]), kr = io(seg(t, T.str - .1, T.km + .6));
  c.save(); cam(cx, cy, s); goldRoute(pts, kr, s, 12); c.restore();
  let [x, y] = atMap(pts[0][0], pts[0][1], s, cx, cy); disc(x, y, 16 * pop(t, T.dig - .3, .45), { bg: K.ink, ring: K.foam }); tag('Digione', Math.min(x + 140, 900), y - 30, pop(t, T.dig - .2, .45), false, 34);
  [x, y] = atMap(pts[3][0], pts[3][1], s, cx, cy); tag('≈ 60 km', Math.max(180, x - 190), y, pop(t, T.km - .3, .45), true, 40);
  [x, y] = mapAt(M, 'bourg', s, cx, cy); tag('Borgogna', Math.max(200, Math.min(x - 150, 880)), Math.max(640, Math.min(y + 260, 1420)), pop(t, T.bor - .15, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shClimats(t) { bgPaper(t, .12); parcels(t, io(seg(t, S.climats - .05, T.cli + .4)), false, t > T.suo - .3 ? 49 : -1); bigCard(540, 380, 760, 220, pop(t, S.climats + .02, .45), K.wine); bigNum('1.247 climats', 540, 380, 96, pop(t, Math.min(T.n12 - .35, S.climats + .1), .45), K.foam);
  tag('parcelle precise', 540, 560, pop(t, T.par - .2, .45), false, 32); soilCut(860, 1250, .9, pop(t, T.suo - .35, .45)); tag('suolo', 860, 1380, pop(t, T.suo - .2, .45), true, 32);
  sun(230, 1180, 60 * Math.min(1.05, pop(t, T.esp - .4, .45)), t); tag('esposizione', 230, 1300, pop(t, T.esp - .25, .45), true, 32); }
function shUnesco(t) { bgPaper(t, .12); c.save(); c.globalAlpha = .45; parcels(t, 1, false, -1); c.restore(); calendarPage(270, 520, .42, pop(t, S.unesco + .03, .45), '2015', '');
  laurel(620, 900, 1.3, pop(t, T.pat - .5, .45), K.gold); bigCard(620, 900, 470, 170, pop(t, T.pat - .4, .45)); bigNum('UNESCO', 620, 905, 84, pop(t, T.pat - .3, .45));
  tag('patrimonio mondiale', 620, 1110, pop(t, T.pat - .2, .45), true, 36); }
function shMonks(t) { bgPaper(t, .12); const kd = pop(t, S.monks + .03, .45); if (kd > 0) disc(540, 860, 330 * Math.min(kd, 1.05), { bg: '#e8dcc0', ring: K.gold }); const ka = 1 - io(seg(t, T.mon - .6, T.mon - .1));
  if (ka > 0) { c.save(); c.globalAlpha = ka; amphoraB(540, 860, 1.1, kd); tag('epoca romana', 540, 1180, pop(t, T.rom - .2, .45), false, 32); c.restore(); }
  const km = pop(t, T.mon - .4, .45); abbey(560, 1060, 1.0, km); tag('monaci cistercensi', 540, 1180, pop(t, T.mon - .2, .45), true, 32); tag('e benedettini', 540, 1260, pop(t, T.ben - .2, .45), true, 32);
  crown(830, 480, .55, pop(t, T.duc - .4, .45), t); tag('i signori della Borgogna', 700, 640, pop(t, T.duc - .2, .45), false, 32); }
function shGrapes(t) { bgPaper(t, .12); const kd = pop(t, S.grapes + .03, .45); if (kd > 0) { disc(300, 800, 230 * Math.min(kd, 1.05), { bg: '#f3e2a8', ring: '#c09838' }); disc(780, 800, 230 * Math.min(pop(t, T.pin - .5, .45), 1.05), { bg: '#e3cfe6', ring: '#5a2050' }); }
  grapes(300, 800, .95 * Math.min(1.05, pop(t, S.grapes + .1, .45)), CHA, -.04, 2); tag('Chardonnay', 300, 1080, pop(t, T.cha - .2, .45), true, 38); glass(300, 1260, .55, WHITE[0], WHITE[1], .5, t * pop(t, T.bia - .3, .45));
  tag('bianchi', 300, 1400, pop(t, T.bia - .2, .45), false, 30); grapes(780, 800, .95 * Math.min(1.05, pop(t, T.pin - .45, .45)), PN, .04, 3); tag('Pinot Nero', 780, 1080, pop(t, T.pin - .2, .45), true, 38);
  if (pop(t, T.ros - .4, .45) > 0) glass(780, 1260, .55, RED[0], RED[1], .5, t); tag('rossi', 780, 1400, pop(t, T.ros - .2, .45), false, 30); }
function shNumbers(t) { bgPaper(t, .12); c.save(); c.globalAlpha = .35; parcels(t, 1, false, -1); c.restore(); bigCard(540, 700, 920, 230, pop(t, S.numbers + .02, .45), K.wine); bigNum('84 denominazioni', 540, 700, 84, pop(t, Math.min(T.n84 - .35, S.numbers + .1), .45), K.foam);
  bigCard(540, 1080, 680, 230, pop(t, T.n33 - .4, .45)); bigNum('33 Grand Cru', 540, 1080, 88, pop(t, T.n33 - .3, .45)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H); parcels(t, 1, true, -1); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 380, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .8, WHITE[0], WHITE[1], .5, t); glass(850, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.climats - .05, shClimats, 0, 1], [S.unesco - .05, shUnesco, 0, 1], [S.monks - .05, shMonks, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.numbers - .05, shNumbers, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
