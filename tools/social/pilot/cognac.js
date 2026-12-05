/* Reel "Cognac: the grape is Italian" (Dec 2026) — uses kit.js, uses art.js. Ugni Blanc is present in over 98% of the vineyards of the Cognac
   geographical indication; high acidity and low sugar give a wine of about 9% vol; the acidity gives good natural ageing potential and the
   neutral profile suits fine spirits; double distillation, to be completed by 31 March after the harvest; ageing in oak; the grape "originates
   from Tuscany" (BNIC, cognac.fr). Ugni Blanc is the French name of Trebbiano Toscano, introduced from Italy in the 14th century during the
   papacy in Avignon (wein.plus; Wikipedia, "possibly"), and it is the most widely planted white grape of France (Wikipedia, "Trebbiano").
   Map from Natural Earth (public domain); everything else is drawn (a generic glass and still, no brand). */
'use strict';
kitScenes(['hook', 'ugni', 'treb', 'avignon', 'wine', 'why', 'distill', 'oak', 'france', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/cognacmap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.COGNACMAP); };
const T = {
  cog: wordT(LI('hook'), 'cognac', .1), fra: wordT(LI('hook'), 'francese', .3), ita: wordT(LI('hook'), 'dallitalia', .97),
  bia: wordT(LI('ugni'), 'bianca', .35), ugn: wordT(LI('ugni'), 'lugni', .5), p98: wordT(LI('ugni'), '98', .8),
  nom: wordT(LI('treb'), 'nome', .5), tre: wordT(LI('treb'), 'trebbiano', .75), tos: wordT(LI('treb'), 'toscano', .97),
  tc: wordT(LI('avignon'), 'trecento', .4), pap: wordT(LI('avignon'), 'papi', .65), avi: wordT(LI('avignon'), 'avignone', .97),
  leg: wordT(LI('wine'), 'leggero', .3), aci: wordT(LI('wine'), 'acido', .55), g9: wordT(LI('wine'), '9', .85),
  neu: wordT(LI('why'), 'neutro', .05), dis: wordT(LI('why'), 'distillare', .4), inv: wordT(LI('why'), 'invecchiare', .9),
  due: wordT(LI('distill'), 'due', .2), m31: wordT(LI('distill'), '31', .65), ven: wordT(LI('distill'), 'vendemmia', .97),
  bot: wordT(LI('oak'), 'botti', .6), rov: wordT(LI('oak'), 'rovere', .97),
  col: wordT(LI('france'), 'coltivata', .7), frn: wordT(LI('france'), 'francia', .97),
  p2: wordT(LI('pay'), 'nel', .55),
};
const AMB = ['#e0a040', '#8a4a10'], UGNI = ['#e4ecb0', '#a4b05a'], PALE = ['#f6eebc', '#d8c870'];
/* ---------- drawings ---------- */
function snifter(x, y, s, k, t, fill = 1) {   // a balloon glass with an amber spirit
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const bowl = () => { c.beginPath(); c.moveTo(-70, -200); c.bezierCurveTo(-150, -120, -170, 20, -90, 70); c.quadraticCurveTo(0, 110, 90, 70); c.bezierCurveTo(170, 20, 150, -120, 70, -200); c.closePath(); };
  c.save(); bowl(); c.clip(); const lv = lerp(80, -10, fill); const g = c.createLinearGradient(0, lv, 0, 90); g.addColorStop(0, AMB[0]); g.addColorStop(1, AMB[1]); c.fillStyle = g;
  c.beginPath(); c.moveTo(-180, lv); for (let xx = -180; xx <= 180; xx += 20) c.lineTo(xx, lv + Math.sin(t * 2 + xx * .03) * 3); c.lineTo(180, 120); c.lineTo(-180, 120); c.closePath(); c.fill(); c.restore();
  bowl(); c.strokeStyle = 'rgba(120,100,80,.6)'; c.lineWidth = 5; c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-90, -60, 10, 60, .2, 0, 7); c.fill();
  c.fillStyle = 'rgba(225,220,205,.95)'; rr(-7, 88, 14, 70, 5); c.fill(); c.beginPath(); c.ellipse(0, 162, 80, 15, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,100,80,.4)'; c.lineWidth = 3; c.stroke(); c.restore(); }
function still(x, y, s, k, t, heat = 1) {   // a copper pot still: pot over a flame, swan neck, coil in a water tank, a drop falling
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  for (let i = 0; i < 7; i++) { const g = .5 + .5 * Math.sin(t * 9 + i * 1.3); c.fillStyle = `rgba(${230 + 25 * g},${110 + 70 * g},40,${.85 * heat})`; c.beginPath(); c.moveTo(-150 + i * 50, 250); c.quadraticCurveTo(-130 + i * 50, 200 - 40 * g, -110 + i * 50, 250); c.fill(); }
  c.fillStyle = '#4a3a30'; rr(-190, 250, 380, 30, 10); c.fill(); const cu = c.createLinearGradient(-170, 0, 170, 0); cu.addColorStop(0, '#9a4a1e'); cu.addColorStop(.45, '#e89a5a'); cu.addColorStop(1, '#8a3a12'); c.fillStyle = cu;
  c.beginPath(); c.moveTo(-170, 240); c.lineTo(-170, 80); c.quadraticCurveTo(-170, -40, 0, -50); c.quadraticCurveTo(170, -40, 170, 80); c.lineTo(170, 240); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(0, -60, 70, 26, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-40, -70); c.quadraticCurveTo(0, -190, 60, -170); c.lineTo(330, -100); c.lineTo(330, -80); c.lineTo(60, -150); c.quadraticCurveTo(20, -150, 40, -70); c.closePath(); c.fill();
  c.fillStyle = 'rgba(170,200,215,.75)'; rr(300, -110, 160, 260, 18); c.fill(); c.strokeStyle = '#8a3a12'; c.lineWidth = 12; c.beginPath(); for (let i = 0; i < 5; i++) { c.moveTo(320, -70 + i * 50); c.quadraticCurveTo(440, -45 + i * 50, 320, -20 + i * 50); } c.stroke();
  c.fillStyle = '#8a3a12'; rr(370, 150, 20, 40, 6); c.fill(); const ph = (t * 1.2) % 1; c.fillStyle = AMB[0]; c.beginPath(); c.arc(380, 200 + ph * 70, 10, 0, 7); c.fill(); c.restore(); }
function wbunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function ring(x, y, r, v, k, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.lineWidth = 34; c.lineCap = 'round'; c.strokeStyle = 'rgba(122,83,32,.15)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.strokeStyle = K.gold; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * v); c.stroke(); txt(label, 0, 8, r * .6, { serif: true, w: 800, col: K.wine }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); snifter(540, 1150, 1.5, pop(t, .35, .5), t);
  flagFR(250, 1500, 160, pop(t, T.fra - .3, .45)); flagIT(830, 1500, 160, pop(t, T.ita - .4, .45)); }
function shUgni(t) { bgPaper(t, .12); wbunch(330, 1020, 1.15, pop(t, S.ugni + .05, .45), UGNI, t, 4); tag(TX.ugni, 330, 1330, pop(t, T.ugn - .3, .45), true, 48);
  const u = io(seg(t, T.p98 - .6, T.p98 + .3)); ring(780, 1000, 170, .98 * u, pop(t, T.p98 - .7, .45), Math.round(98 * u) + '%'); tag(TX.p98, 780, 1260, pop(t, T.p98 - .2, .45), false, 34); }
function shTreb(t) { sea(false); if (!CM) return; const M = CM.fi, s = 1.0, cx = 500, cy = 420, kt = seg(t, T.tos - .4, T.tos);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['ESP', K.land2, '#b49a6c', 1.5], ['CHE', K.land2, '#b49a6c', 1.5], ['DEU', K.land2, '#b49a6c', 1.5], ['BEL', K.land2, '#b49a6c', 1.5], ['GBR', K.land2, '#b49a6c', 1.5],
    ['AUT', K.land2, '#b49a6c', 1.5], ['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Toscana', `rgba(201,166,70,${.2 + .55 * kt})`, K.wine, 2.5]]);
  const [fx, fy] = mapAt(M, 'firenze', s, cx, cy); pin(fx, fy, pop(t, T.tos - .3, .45)); const k = pop(t, T.tre - .5, .45);
  if (k > 0) { c.save(); c.translate(540, 1380); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = K.foam; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(-430, -70, 860, 140, 70); c.fill(); c.shadowColor = 'transparent';
    fitTxt(TX.treb, 0, 6, 54, 800, { serif: true, w: 800, col: K.wine }); c.restore(); } vignette(); }
function shAvignon(t) { sea(false); if (!CM) return; const M = CM.fi, s = 1.0, cx = 500, cy = 420;
  drawMap(M, s, cx, cy, [['FRA', K.land, '#8a6a3a', 2.5], ['ESP', K.land2, '#b49a6c', 1.5], ['CHE', K.land2, '#b49a6c', 1.5], ['DEU', K.land2, '#b49a6c', 1.5], ['BEL', K.land2, '#b49a6c', 1.5], ['GBR', K.land2, '#b49a6c', 1.5],
    ['AUT', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#b49a6c', 2], ['ITA:Toscana', 'rgba(201,166,70,.6)', K.wine, 2], ['FRA/Vaucluse', `rgba(140,42,79,${.5 * seg(t, T.avi - .4, T.avi)})`, K.wine, 2]]);
  const a = M.pt.firenze, b = M.pt.avignon, R = [a, [a[0] - 90, a[1] + 40], [b[0] + 120, b[1] + 30], b], rk = io(seg(t, T.tc - .3, T.avi));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 8); c.restore(); const [ax, ay] = mapAt(M, 'avignon', s, cx, cy); pin(ax, ay, pop(t, T.avi - .3, .45)); tag('Avignone', ax, ay - 92, pop(t, T.avi - .25, .45), true, 40);
  calendarPage(820, 1380, .5, pop(t, T.tc - .4, .45), '1300', TX.cent); vignette(); }
function shWine(t) { bgPaper(t, .1); glass(380, 1150, 1.0 * Math.min(1.05, pop(t, S.wine + .05, .45)), PALE[0], PALE[1], .5, t); aromaDisc('lemon', 800, 820, pop(t, T.aci - .45, .45), null, { r: 120 });
  tag(TX.vol, 800, 1150, pop(t, T.g9 - .4, .45), true, 46); tag(TX.acid, 540, 470, pop(t, T.leg - .3, .45), true, 44); }
function shWhy(t) { bgPaper(t, .12); still(360, 1050, 1.05, pop(t, T.dis - .6, .45), t); tag(TX.acid, 540, 470, pop(t, S.why + .1, .45), true, 44);
  const kh = pop(t, T.inv - .5, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(850, 1420, .7 * Math.min(kh, 1.05), seg(t, T.inv - .3, S.distill)); c.restore(); } }
function shDistill(t) { bgPaper(t, .12); still(330, 1080, .95, 1, t); const k = pop(t, T.due - .4, .45);
  if (k > 0) { c.save(); c.translate(800, 680); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('2×', 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.dist, 800, 820, k, true, 40);
  calendarPage(800, 1320, .55, pop(t, T.m31 - .45, .45), '31', TX.month); }
function shOak(t) { bgPaper(t, .16); [[270, 1300, .9], [810, 1300, .9], [540, 1300, .9], [405, 1010, .85], [675, 1010, .85]].forEach(([x, y, z], i) => barrelS(x, y, z, pop(t, S.oak + .05 + i * .1, .4)));
  tag(TX.oak, 540, 640, pop(t, T.bot - .4, .45), true, 50); }
function shFrance(t) { sea(false); if (!CM) return; const M = CM.fi, s = 1.0, cx = 500, cy = 420, kf = seg(t, S.france, T.frn);
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 1.5], ['CHE', K.land2, '#b49a6c', 1.5], ['DEU', K.land2, '#b49a6c', 1.5], ['BEL', K.land2, '#b49a6c', 1.5], ['GBR', K.land2, '#b49a6c', 1.5], ['AUT', K.land2, '#b49a6c', 1.5],
    ['ITA', K.land2, '#b49a6c', 2], ['FRA', `rgba(201,166,70,${.2 + .5 * kf})`, K.wine, 3], ['FRA/Charente', 'rgba(140,42,79,.5)', K.wine, 2], ['FRA/Charente-Maritime', 'rgba(140,42,79,.5)', K.wine, 2]]);
  const [gx, gy] = mapAt(M, 'cognac', s, cx, cy); pin(gx, gy, 1); tag(TX.a1, gx - 20, gy - 90, 1, true, 38);
  medal(820, 1330, .85, pop(t, T.col - .4, .45), '1ª'); tag(TX.fr1, 540, 1470, pop(t, T.col - .3, .45), true, 36); wbunch(300, 1300, .7, pop(t, T.col - .5, .45), UGNI, t, 3); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); snifter(540, 1250, 1.1, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.ugni - .05, shUgni, 0, 1], [S.treb - .05, shTreb, 0, 0], [S.avignon - .05, shAvignon, 0, 0], [S.wine - .05, shWine, 0, 1], [S.why - .05, shWhy, 0, 1],
  [S.distill - .05, shDistill, 0, 1], [S.oak - .05, shOak, 0, 1], [S.france - .05, shFrance, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
