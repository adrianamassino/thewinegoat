/* Reel "Cerasuolo di Vittoria: Sicily's only DOCG" (Dec 2026) — uses kit.js, uses art.js. DOC in 1973, DOCG in 2005, the only DOCG in Sicily;
   "cerasuolo" means cherry red, after the colour of the blend; Nero d'Avola 50-70%, Frappato the rest; Frappato brings fragrant, floral
   notes, Nero d'Avola body and tannins; from the area around Vittoria; at least 13% alcohol; some producers age it in terracotta amphorae
   instead of oak (Wikipedia, "Cerasuolo di Vittoria"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'doc', 'blend', 'roles', 'where', 'alc', 'amph', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/cerasuolomap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CERASUOLOMAP); };
const T = {
  sol: wordT(LI('hook'), 'sola', .35), vit: wordT(LI('hook'), 'vittoria', .97),
  cil: wordT(LI('name'), 'ciliegia', .45), ros: wordT(LI('name'), 'rosso', .97),
  y73: wordT(LI('doc'), '1973', .4), y05: wordT(LI('doc'), '2005', .97),
  due: wordT(LI('blend'), 'due', .2), ner: wordT(LI('blend'), 'nero', .35), p70: wordT(LI('blend'), '70', .6), fra: wordT(LI('blend'), 'frappato', .8),
  crp: wordT(LI('roles'), 'corpo', .3), frp: wordT(LI('roles'), 'frappato', .65), flo: wordT(LI('roles'), 'floreali', .97),
  vt2: wordT(LI('where'), 'vittoria', .4), sud: wordT(LI('where'), 'sudest', .7),
  p13: wordT(LI('alc'), '13', .6),
  anf: wordT(LI('amph'), 'anfore', .5), leg: wordT(LI('amph'), 'legno', .97),
  p2: wordT(LI('pay'), 'una', .5),
};
const CHERRY = ['#c0203a', '#5a0a1a'], NERO = ['#3a1430', '#10040e'], FRAP = ['#8a2a4a', '#3a0a1e'];
/* ---------- drawings ---------- */
function cbunch(x, y, s, k, t, n = 3, cols = NERO) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3, cols = NERO) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-170, -130, 340, 260, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -32, .34, cols, 0, n); fitTxt(lab, 0, 86, 38, 300, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function amphora(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#a8582e'); g.addColorStop(.45, '#d88a52'); g.addColorStop(1, '#94481f'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-60, -260); c.lineTo(60, -260); c.quadraticCurveTo(70, -210, 110, -180); c.bezierCurveTo(230, -100, 220, 150, 80, 250); c.lineTo(-80, 250); c.bezierCurveTo(-220, 150, -230, -100, -110, -180); c.quadraticCurveTo(-70, -210, -60, -260); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-80, -20, 24, 120, .05, 0, 7); c.fill(); c.restore(); }
function stackBar(x, y, w, k, u) {   // Nero d'Avola from 50% to 70% (the hatched part is the allowed range), Frappato the rest
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = FRAP[0]; rr(x, y - 50, w, 100, 30); c.fill(); c.fillStyle = NERO[0]; rr(x, y - 50, w * .5 * u, 100, 30); c.fill();
  if (u >= 1) { c.save(); c.beginPath(); c.rect(x + w * .5, y - 50, w * .2, 100); c.clip(); c.strokeStyle = NERO[0]; c.lineWidth = 10; for (let i = -10; i < 30; i++) { c.beginPath(); c.moveTo(x + w * .5 + i * 22, y + 50); c.lineTo(x + w * .5 + i * 22 + 60, y - 50); c.stroke(); } c.restore(); }
  [[.5, '50%'], [.7, '70%']].forEach(([v, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * v - 2, y + 54, 4, 20); txt(s, x + w * v, y + 104, 32, { w: 800, col: K.bronze }); }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); glass(330, 1160, 1.0 * Math.min(1.05, pop(t, .35, .5)), CHERRY[0], CHERRY[1], .55, t);
  stamp('DOCG', 780, 880, pop(t, T.sol - .2, .4), .1, K.wine); cbunch(780, 1240, .7, pop(t, T.vit - .5, .45), t, 4); }
function shName(t) { bgPaper(t, .1); glass(330, 1150, 1.05 * Math.min(1.05, pop(t, S.name + .05, .45)), CHERRY[0], CHERRY[1], .55, t); aromaDisc('cherry', 790, 900, pop(t, T.cil - .45, .45), null, { r: 130 }); tag(TX.name, 540, 470, pop(t, S.name + .15, .45), true, 44); }
function shDoc(t) { bgPaper(t, .12); bottleB(320, 1130, 1.15, pop(t, S.doc + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp(TX.doc, 760, 760, pop(t, T.y73 - .35, .4), -.1); stamp(TX.docg, 760, 1060, pop(t, T.y05 - .35, .4), .08, K.wine); }
function shBlend(t) { bgPaper(t, .1); cbunch(300, 760, .8, pop(t, T.ner - .4, .45), t, 4); cbunch(780, 760, .8, pop(t, T.fra - .4, .45), t, 2, FRAP); tag('Nero d’Avola', 300, 990, pop(t, T.ner - .3, .45), true, 36); tag('Frappato', 780, 990, pop(t, T.fra - .3, .45), false, 36);
  stackBar(140, 1250, 800, pop(t, S.blend + .1, .45), io(seg(t, T.ner - .3, T.p70))); }
function shRoles(t) { bgPaper(t, .1); card(300, 900, 'Nero d’Avola', pop(t, S.roles + .05, .45), t, true, 4); tag('corpo · tannini', 300, 1100, pop(t, T.crp - .3, .45), true, 34);
  card(780, 900, 'Frappato', pop(t, T.frp - .4, .45), t, false, 2, FRAP); aromaDisc('blossom', 780, 1230, pop(t, T.flo - .45, .45), null, { r: 90 }); tag('profumi floreali', 780, 1400, pop(t, T.flo - .3, .45), false, 32); }
function shWhere(t) { sea(false); if (!CM) return; const M = CM.si, [cx, cy, s] = camEase([[0, 500, 351, 1.0], [T.vt2 - .4, 620, 470, 1.7]], t), kr = seg(t, T.vt2 - .4, T.vt2);
  drawMap(M, s, cx, cy, [['MLT', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2], ...['Trapani', 'Palermo', 'Agrigento', 'Caltanissetta', 'Enna', 'Catania', 'Messina', 'Siracusa'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.5)', 1.5]), ['ITA/Ragusa', `rgba(140,42,79,${.1 + .4 * kr})`, K.wine, 2.5]]);
  const [cx2, cy2] = mapAt(M, 'catania', s, cx, cy); disc(cx2, cy2, 10, { fill: K.bronze }); tag('Catania', cx2 - 20, cy2 - 46, 1, false, 30);
  const [x, y] = mapAt(M, 'vittoria', s, cx, cy), k = pop(t, T.vt2 - .35, .45); if (k > 0) { pin(x, y, k); tag('Vittoria', x - 40, y - 92, k, true, 36); } tag(TX.where, 540, 1470, pop(t, T.sud - .3, .45), true, 40); vignette(); }
function shAlc(t) { bgPaper(t, .12); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.alc + .05, .45)), CHERRY[0], CHERRY[1], .55, t); meterH(500, 1000, 460, (13 / 16) * io(seg(t, T.p13 - .4, T.p13 + .3)), pop(t, S.alc + .15, .45), K.wine, [[13 / 16, '13%']]);
  tag(TX.alc, 540, 470, pop(t, T.p13 - .3, .45), true, 46); }
function shAmph(t) { bgPaper(t, .14); amphora(360, 1080, 1.1, pop(t, T.anf - .45, .45)); const kb = pop(t, S.amph + .05, .45) * (1 - .6 * seg(t, T.leg - .4, T.leg + .2)); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); barrelS(800, 1120, .9, 1); c.restore(); }
  tag(TX.amph, 540, 470, pop(t, T.anf - .3, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, CHERRY[0], CHERRY[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.blend - .05, shBlend, 0, 1], [S.roles - .05, shRoles, 0, 1], [S.where - .05, shWhere, 0, 0],
  [S.alc - .05, shAlc, 0, 1], [S.amph - .05, shAmph, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
