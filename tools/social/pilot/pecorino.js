/* Reel "Pecorino: not just a cheese" (Dec 2026) — uses kit.js, uses art.js. Pecorino is a white grape of Marche and Abruzzo (also Umbria,
   Lazio, Tuscany); its likely native home is the Marche, near Arquata del Tronto; early ripening, naturally low yields; 87 ha in Italy in
   2000, about 1,260 ha in Abruzzo alone more recently; Offida DOCG (Wikipedia, "Pecorino (grape)"). The name is believed to come from the
   sheep (pecora), fond of the sweet, early-ripening grapes; it accumulates sugar quickly; nearly extinct until the 1980s, when a few old vines
   were rediscovered; high acidity, pear, white peach and lemon zest (Vinorandum, "Pecorino"). Map from Natural Earth (public domain);
   everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'early', 'extinct', 'home', 'growth', 'docg', 'taste', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp'], ['map', 'tools/social/pilot/pecorinomap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PECORINOMAP); };
const T = {
  pec: wordT(LI('hook'), 'pecorino', .1), frm: wordT(LI('hook'), 'formaggio', .45), uva: wordT(LI('hook'), 'unuva', .8), bia: wordT(LI('hook'), 'bianca', .97),
  pco: wordT(LI('name'), 'pecore', .5), gol: wordT(LI('name'), 'golose', .65), aci: wordT(LI('name'), 'acini', .85),
  pre: wordT(LI('early'), 'presto', .25), zuc: wordT(LI('early'), 'zucchero', .7), fre: wordT(LI('early'), 'fretta', .97),
  poc: wordT(LI('extinct'), 'poca', .1), ott: wordT(LI('extinct'), 'ottanta', .35), est: wordT(LI('extinct'), 'scomparsa', .5), rit: wordT(LI('extinct'), 'ritrovate', .75), vec: wordT(LI('extinct'), 'vecchie', .9),
  mar: wordT(LI('home'), 'marche', .45), arq: wordT(LI('home'), 'arquata', .75), tro: wordT(LI('home'), 'tronto', .97),
  y2k: wordT(LI('growth'), '2000', .1), e87: wordT(LI('growth'), '87', .35), abr: wordT(LI('growth'), 'abruzzo', .75), e12: wordT(LI('growth'), '1260', .97),
  docg: wordT(LI('docg'), 'docg', .7), off: wordT(LI('docg'), 'offida', .97),
  frs: wordT(LI('taste'), 'freschi', .15), ac2: wordT(LI('taste'), 'unacidità', .3), per: wordT(LI('taste'), 'pera', .6), pes: wordT(LI('taste'), 'pesca', .7), agr: wordT(LI('taste'), 'agrumi', .97),
  p2: wordT(LI('pay'), 'bianco', .6),
};
const PEC = ['#e4d88a', '#a89a3a'], PALE = ['#f4ecc0', '#dccf7a'];
/* ---------- drawings ---------- */
function pbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, PEC, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function cheese(x, y, s, k) {   // a wedge of aged sheep's cheese
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#f3e2a8'; c.beginPath(); c.moveTo(-170, 60); c.lineTo(170, 60); c.lineTo(150, -70); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#e8d08a'; c.beginPath(); c.moveTo(-170, 60); c.lineTo(150, -70); c.lineTo(150, -40); c.lineTo(-170, 100); c.closePath(); c.fill();
  c.fillStyle = '#8a6a3a'; c.beginPath(); c.moveTo(170, 60); c.lineTo(150, -70); c.lineTo(160, -70); c.lineTo(182, 60); c.closePath(); c.fill(); c.fillRect(-170, 60, 352, 40);
  c.fillStyle = 'rgba(200,170,90,.55)'; [[20, 20, 9], [80, 0, 7], [-60, 40, 8], [110, 30, 6]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.restore(); }
function sheep(x, y, s, k, t) {   // a cartoon sheep, head down towards the grapes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#3a3030'; [[-70, 60], [-30, 70], [40, 70], [80, 60]].forEach(([a, b]) => c.fillRect(a - 9, b, 18, 70));
  c.fillStyle = '#fbf7ee'; [[-80, 0, 60], [-20, -30, 66], [50, -20, 62], [90, 20, 52], [-40, 40, 60], [30, 40, 60]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(180,170,150,.6)'; c.lineWidth = 3; [[-80, 0, 60], [-20, -30, 66], [50, -20, 62]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r * .7, .5, 2.4); c.stroke(); });
  const nod = Math.sin(t * 2.2) * .06; c.save(); c.translate(140, 20); c.rotate(.35 + nod); c.fillStyle = '#3a3030'; c.beginPath(); c.ellipse(30, 10, 46, 32, .2, 0, 7); c.fill();
  c.beginPath(); c.ellipse(4, -22, 22, 10, -.6, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(40, 0, 7, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(42, 1, 3.5, 0, 7); c.fill(); c.restore(); c.restore(); }
function oldVine(x, y, s, k, a = 1) {   // a gnarled old trunk with a few leaves
  if (k <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6b4a2a'; c.lineCap = 'round'; c.lineWidth = 34;
  c.beginPath(); c.moveTo(0, 220); c.bezierCurveTo(-40, 120, 40, 60, -10, -40); c.bezierCurveTo(-40, -100, 30, -130, 60, -160); c.stroke(); c.lineWidth = 16; c.beginPath(); c.moveTo(-10, -40); c.quadraticCurveTo(-90, -80, -140, -150); c.stroke();
  [[60, -175, .3], [-140, -170, -.4], [10, -200, 0]].forEach(([a, b, r]) => vineLeaf(a, b, .42, 0, r)); c.restore(); }
function meterH(x, y, w, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 36, w, 72, 36); c.fill(); c.fillStyle = col; rr(x, y - 36, Math.max(72, w * v), 72, 36); c.fill(); c.restore(); if (lab) tag(lab, x + w / 2, y - 96, k, true, 40); }
function itNum(n) { return n >= 1000 ? Math.floor(n / 1000) + '.' + String(n % 1000).padStart(3, '0') : String(n); }   // 1.260, as the voice says it
function bar(x, base, h, k, col, num) { if (k <= 0) return; c.save(); c.fillStyle = col; rr(x - 90, base - h, 180, Math.max(10, h), 14); c.fill(); c.restore(); txt(num, x, base - h - 36, 52, { serif: true, w: 800, col: K.wine }); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); cheese(320, 1100, 1.0, pop(t, .35, .5)); pbunch(770, 1060, 1.05, pop(t, T.uva - .45, .45), t, 4); }
function shName(t) { hills(t, {}); sheep(330, 1180, 1.05, pop(t, S.name + .05, .45), t); pbunch(700, 1080, .6, pop(t, S.name + .15, .45), t, 3); pbunch(850, 1120, .5, pop(t, T.gol - .4, .45), t, 2);
  tag(TX.name, 540, 470, pop(t, T.pco - .3, .45), true, 50); plateCap(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps the captions readable over the green hills
function shEarly(t) { bgPaper(t, .16); sun(850, 600, 80, t); pbunch(330, 980, 1.1, pop(t, S.early + .05, .45), t, 4); tag(TX.early, 540, 470, pop(t, T.pre - .3, .45), true, 46);
  meterH(170, 1420, 740, .9 * io(seg(t, T.zuc - .3, T.fre + .1)), pop(t, T.zuc - .45, .45), K.gold, TX.sugar); }
function shExtinct(t) { bgPaper(t, .12); const fade = 1 - .6 * seg(t, T.est - .3, T.est + .2) + .6 * seg(t, T.rit - .3, T.rit + .2);
  oldVine(330, 1050, 1.1, pop(t, S.extinct + .05, .45), fade); pbunch(390, 1000, .35, pop(t, T.poc - .2, .45), t, 2); tag(TX.yield, 330, 1360, pop(t, T.poc - .1, .45), false, 38);
  calendarPage(790, 640, .55, pop(t, T.ott - .4, .45), '’80', 'anni'); magnifier(800, 1080, 150 * Math.min(1, pop(t, T.rit - .35, .45)), pop(t, T.rit - .35, .45));
  oldVine(800, 1110, .45, pop(t, T.rit - .3, .45)); tag(TX.y80, 540, 1460, pop(t, T.vec - .35, .45), true, 40); }
function shHome(t) { sea(false); if (!PM) return; const M = PM.ma, s = 1.0, cx = 500, cy = 543, km = seg(t, T.mar - .4, T.mar);
  drawMap(M, s, cx, cy, [['SMR', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2], ...['Umbria', 'Lazio', 'Toscana', 'Molise', 'Emilia-Romagna'].map((r) => ['ITA:' + r, null, 'rgba(138,106,58,.5)', 1.5]),
    ['ITA:Abruzzo', 'rgba(201,166,70,.18)', '#8a6a3a', 2], ['ITA:Marche', `rgba(140,42,79,${.1 + .4 * km})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'arquata', s, cx, cy), k = pop(t, T.arq - .35, .45); if (k > 0) { pin(x, y, k); tag('Arquata del Tronto', x - 30, y - 92, k, true, 34); }
  const [ax, ay] = mapAt(M, 'ancona', s, cx, cy); disc(ax, ay, 10, { fill: K.bronze }); tag('Ancona', ax - 20, ay - 46, 1, false, 30); tag('Marche', 540, 1470, pop(t, T.mar - .3, .45), true, 46); vignette(); }
function shGrowth(t) { bgPaper(t, .1); const base = 1290, k1 = pop(t, S.growth + .05, .45), u2 = io(seg(t, T.abr - .3, T.e12 - .15));
  bar(320, base, 700 * 87 / 1260 * Math.min(1, k1), k1, '#c9b46a', '87 ha'); tag(TX.b1, 320, base + 80, k1, false, 34); calendarPage(320, 760, .5, k1, '2000', 'Italia');
  const ko = pop(t, S.growth + .2, .45); if (ko > 0) { c.save(); c.globalAlpha = Math.min(1, ko) * .8; c.setLineDash([18, 14]); c.strokeStyle = K.bronze; c.lineWidth = 5; rr(670, base - 700, 180, 700, 14); c.stroke(); c.restore(); qmark(760, base - 350, 50, ko * (1 - seg(t, T.abr - .4, T.abr))); }   // an empty frame waits for the Abruzzo figure
  if (t > T.abr - .4) { bar(760, base, 700 * u2, 1, K.wine, itNum(Math.round(1260 * u2 / 10) * 10) + ' ha'); tag(TX.b2, 760, base + 80, pop(t, T.abr - .3, .45), true, 34); }
  c.save(); c.strokeStyle = 'rgba(122,83,32,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(150, base); c.lineTo(930, base); c.stroke(); c.restore(); }
function shDocg(t) { sea(false); if (!PM) return; const M = PM.ma, [cx, cy, s] = camEase([[0, 500, 543, 1.0], [S.docg + .3, 516, 560, 1.5]], t);
  drawMap(M, s, cx, cy, [['SMR', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Marche', 'rgba(140,42,79,.22)', K.wine, 2], ['ITA/Ascoli Piceno', 'rgba(201,166,70,.3)', 'rgba(138,106,58,.6)', 1.5]]);
  const [x, y] = mapAt(M, 'offida', s, cx, cy), k = pop(t, T.off - .4, .45); if (k > 0) { pin(x, y, k); tag('Offida', x, y - 92, k, true, 36); }
  stamp(TX.docg, 760, 560, pop(t, T.docg - .3, .4), .1, K.wine); vignette(); }
function shTaste(t) { bgPaper(t, .1); glass(290, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), PALE[0], PALE[1], .5, t);
  aromaDisc('pear', 790, 650, pop(t, T.per - .45, .45), null, { r: 100 }); aromaDisc('peach', 790, 920, pop(t, T.pes - .45, .45), null, { r: 100 }); aromaDisc('lemon', 790, 1190, pop(t, T.agr - .45, .45), null, { r: 100 });
  tag(TX.taste, 540, 470, pop(t, T.ac2 - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(620, 1250, .9, PALE[0], PALE[1], .5, t); cheese(330, 1400, .6, 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 0], [S.early - .05, shEarly, 0, 1], [S.extinct - .05, shExtinct, 0, 1], [S.home - .05, shHome, 0, 0], [S.growth - .05, shGrowth, 0, 1],
  [S.docg - .05, shDocg, 0, 0], [S.taste - .05, shTaste, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
