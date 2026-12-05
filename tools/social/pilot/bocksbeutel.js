/* Reel "Bocksbeutel: Franconia's bottle" (Dec 2026) — uses kit.js, uses art.js. The Bocksbeutel: a flattened ellipsoid bottle, a protected bottle
   shape in the EU, used in Franconia and a few other places (parts of Baden, some wines of Alto Adige, Greece, Portugal); in 1728 the
   Würzburg city council decided that the best wines of the city's Bürgerspital should go into it; two explanations of the name: a small
   sack for prayer books, or a ram's scrotum (both on Wikipedia, "Bocksbeutel"); Silvaner is Franconia's signature grape. Map from Natural
   Earth (public domain); everything else is drawn (no emblems, no flags). */
'use strict';
kitScenes(['hook', 'shape', 'eu', 'others', 'y1728', 'name', 'silvaner', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/bocksbeutelmap.js']]);
let DM = null; KIT.after = () => { DM = mapP(window.BOCKSBEUTELMAP); };
const T = {
  fra: wordT(LI('hook'), 'franconia', .1), bot: wordT(LI('hook'), 'bottiglia', .6), boc: wordT(LI('hook'), 'bocksbeutel', .97),
  pia: wordT(LI('shape'), 'piatta', .15), pan: wordT(LI('shape'), 'panciuta', .35), ell: wordT(LI('shape'), 'ellisse', .7),
  pro: wordT(LI('eu'), 'protetta', .55),
  poc: wordT(LI('others'), 'poche', .4), ita: wordT(LI('others'), 'italia', .65), gre: wordT(LI('others'), 'grecia', .8), por: wordT(LI('others'), 'portogallo', .97),
  y28: wordT(LI('y1728'), '1728', .1), wur: wordT(LI('y1728'), 'würzburg', .5), mig: wordT(LI('y1728'), 'migliori', .95),
  spi: wordT(LI('name'), 'spiegazioni', .2), sac: wordT(LI('name'), 'sacchetto', .35), pre: wordT(LI('name'), 'preghiera', .55), int: wordT(LI('name'), 'intima', .85),
  sil: wordT(LI('silvaner'), 'silvaner', .4), sim: wordT(LI('silvaner'), 'simbolo', .7),
  p2: wordT(LI('pay'), 'riconosce', .6),
};
const PALE = ['#ece6a8', '#bdb45a'], SIL = ['#d8d68a', '#8e9a3a'], GLASSG = ['#5a7a3a', '#2e4a1e'];
/* ---------- drawings ---------- */
function bocks(x, y, s, k, side = 0) {   // the Bocksbeutel: seen from the front a round, flat-bellied flask with a short neck; side 1 shows it edge-on (thin)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const w = lerp(170, 70, side), g = c.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, GLASSG[1]); g.addColorStop(.45, GLASSG[0]); g.addColorStop(1, GLASSG[1]);
  c.shadowColor = 'rgba(20,30,10,.4)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = g; c.beginPath(); c.ellipse(0, 40, w, 175, 0, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.moveTo(-26, -120); c.lineTo(-24, -230); c.lineTo(24, -230); c.lineTo(26, -120); c.closePath(); c.fill(); c.fillStyle = '#c9a24a'; rr(-28, -262, 56, 46, 8); c.fill();
  if (side < .5) { c.fillStyle = '#f2e6c8'; c.beginPath(); c.ellipse(0, 70, w * .6, 70, 0, 0, 7); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 70, w * .6 - 10, 60, 0, 0, 7); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-w * .55, 0, w * .1, 110, 0, 0, 7); c.fill(); c.restore(); }
function pouch(x, y, s, k) {   // a cloth pouch with a book inside, its drawstring tied
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a3a24'; rr(-90, -190, 180, 130, 10); c.fill(); c.fillStyle = '#e8d8b0'; c.fillRect(-80, -180, 10, 110);
  const g = c.createLinearGradient(0, -120, 0, 160); g.addColorStop(0, '#b8946a'); g.addColorStop(1, '#8a6a44'); c.fillStyle = g; c.beginPath(); c.moveTo(-120, -100); c.quadraticCurveTo(-180, 100, -110, 160); c.lineTo(110, 160); c.quadraticCurveTo(180, 100, 120, -100); c.quadraticCurveTo(0, -70, -120, -100); c.fill();
  c.strokeStyle = '#5a3a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-110, -86); c.quadraticCurveTo(0, -54, 110, -86); c.stroke(); c.beginPath(); c.moveTo(40, -70); c.quadraticCurveTo(70, -20, 50, 10); c.stroke(); c.restore(); }
function ram(x, y, s, k) {   // a ram's head with curled horns
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#b89a6a'; c.lineWidth = 30; c.lineCap = 'round';
  [-1, 1].forEach((sg) => { c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, an = -Math.PI / 2 + sg * u * Math.PI * 1.6, r = 80 * (1 - .6 * u), px = sg * 110 + Math.cos(an) * r, py = -20 + Math.sin(an) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); });
  c.fillStyle = '#f2ead8'; c.beginPath(); c.moveTo(-60, -80); c.quadraticCurveTo(0, -110, 60, -80); c.quadraticCurveTo(70, 40, 30, 130); c.lineTo(-30, 130); c.quadraticCurveTo(-70, 40, -60, -80); c.fill();
  c.fillStyle = '#2a1a10'; [-1, 1].forEach((sg) => { c.beginPath(); c.arc(sg * 30, -10, 9, 0, 7); c.fill(); }); c.fillStyle = '#c8a090'; c.beginPath(); c.ellipse(0, 110, 30, 18, 0, 0, 7); c.fill(); c.restore(); }
function sbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, SIL, Math.sin(t * .8 + x) * .03, n); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), PALE[0], PALE[1], .5, t); bocks(760, 1120, 1.15, pop(t, T.bot - .45, .5)); }
function shShape(t) { bgPaper(t, .1); bocks(330, 1000, 1.1, pop(t, S.shape + .05, .45)); bocks(780, 1000, 1.1, pop(t, T.pia - .3, .45), 1); tag(TX.shape, 540, 470, pop(t, T.pan - .4, .45), true, 40);
  const ka = seg(t, T.pia - .1, T.pia + .4); if (ka > 0) { arrowLine(700, 1290, 700 + 160 * ka, 1290, 1, K.gold, 8); arrowLine(860, 1290, 860 - 160 * ka, 1290, 1, K.gold, 8); } }
function shEu(t) { bgPaper(t, .12); bocks(540, 1000, 1.3, pop(t, S.eu + .05, .45)); stamp(TX.eu, 540, 1350, pop(t, T.pro - .3, .4), -.08, K.wine); }
function shOthers(t) { bgPaper(t, .12); bocks(540, 1000, 1.05, pop(t, S.others + .05, .45)); tag('Franconia', 540, 560, pop(t, S.others + .15, .45), true, 40);
  [['Italia', 250, 860, T.ita], ['Grecia', 830, 860, T.gre], ['Portogallo', 540, 1380, T.por]].forEach(([n, x, y, a]) => tag(n, x, y, pop(t, a - .3, .45), false, 38)); }
function shY1728(t) { sea(false); if (!DM) return; const M = DM.de, s = 1.3, cx = 454, cy = 590;
  drawMap(M, s, cx, cy, [...['FRA', 'BEL', 'NLD', 'LUX', 'CHE', 'AUT', 'CZE', 'POL', 'DNK', 'SWE', 'ITA', 'LIE'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ['DEU', K.land, '#8a6a3a', 2], ['DEU:Bayern', `rgba(140,42,79,${.08 + .22 * seg(t, T.wur - .5, T.wur)})`, K.wine, 2]]);
  const [x, y] = mapAt(M, 'wurzburg', s, cx, cy), k = pop(t, T.wur - .35, .45); if (k > 0) { pin(x, y, k); tag('Würzburg', x, y - 92, k, true, 36); }
  calendarPage(860, 560, .42, pop(t, T.y28 - .4, .45), '1728', ''); bocks(250, 560, .55, pop(t, T.mig - .45, .45)); vignette(); }
function shName(t) { bgPaper(t, .12); pouch(300, 1000, 1.1, pop(t, T.sac - .45, .45)); txt('o', 540, 1010, 64, { serif: true, w: 800, col: K.bronze }); ram(790, 980, 1.1, pop(t, T.int - .5, .45));
  qmark(540, 700, 60, pop(t, S.name + .05, .4)); tag(TX.name, 540, 1380, pop(t, T.spi - .2, .45), true, 36); }
function shSilvaner(t) { bgPaper(t, .1); sbunch(330, 950, .9, pop(t, S.silvaner + .05, .45), t, 4); bocks(780, 1060, .95, pop(t, T.sil - .4, .45)); tag(TX.silvaner, 330, 1300, pop(t, T.sil - .3, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); bocks(720, 1220, .95, 1); glass(360, 1270, .9, PALE[0], PALE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.shape - .05, shShape, 0, 1], [S.eu - .05, shEu, 0, 1], [S.others - .05, shOthers, 0, 1], [S.y1728 - .05, shY1728, 0, 0], [S.name - .05, shName, 0, 1],
  [S.silvaner - .05, shSilvaner, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
