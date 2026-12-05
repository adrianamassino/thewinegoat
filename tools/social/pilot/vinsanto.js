/* Reel "Vin Santo: a wine you wait for" (Dec 2026) — uses kit.js, uses art.js. Tuscan Vin Santo is made mostly from Trebbiano and
   Malvasia; the bunches are laid on straw or cane mats or hung on racks indoors to dry for months; the very sweet must ferments and ages
   in small wooden barrels that are traditionally not topped up, often with a 'madre' that can include some Vin Santo of earlier years; in
   many DOCs at least 3 years of ageing (Vin Santo del Chianti: not released before 1 November of the third year after the harvest); the
   most probable origin of the name is its use at Mass; a legend links it to the Council of Florence of 1439 and a Greek prelate who
   likened it to the wine of Xanthos; traditionally served with cantucci (Wikipedia, "Vin Santo"; Visit Tuscany, "Vin Santo del Chianti
   DOC"). Everything is drawn; no producer or real person is shown. */
'use strict';
kitScenes(['hook', 'grapes', 'dry', 'barrels', 'madre', 'years', 'mass', 'legend', 'cantucci', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp']]);
const T = {
  uva: wordT(LI('hook'), 'luva', .4), app: wordT(LI('hook'), 'appassire', .7), mes: wordT(LI('hook'), 'mesi', .97),
  tos: wordT(LI('grapes'), 'toscana', .15), tre: wordT(LI('grapes'), 'trebbiano', .6), mal: wordT(LI('grapes'), 'malvasia', .9),
  ste: wordT(LI('dry'), 'stendono', .2), gra: wordT(LI('dry'), 'graticci', .35), ape: wordT(LI('dry'), 'appendono', .55), ven: wordT(LI('dry'), 'ventilate', .95),
  mos: wordT(LI('barrels'), 'mosto', .05), dol: wordT(LI('barrels'), 'dolcissimo', .2), fer: wordT(LI('barrels'), 'fermenta', .35), pic: wordT(LI('barrels'), 'piccole', .45), col: wordT(LI('barrels'), 'colmate', .97),
  mad: wordT(LI('madre'), 'madre', .2), fon: wordT(LI('madre'), 'fondo', .45), pre: wordT(LI('madre'), 'precedenti', .95),
  ann: wordT(LI('years'), 'anni', .3), y3: wordT(LI('years'), 'tre', .5), mol: wordT(LI('years'), 'molti', .8),
  nom: wordT(LI('mass'), 'nome', .1), pro: wordT(LI('mass'), 'probabile', .5), mes2: wordT(LI('mass'), 'messa', .97),
  leg: wordT(LI('legend'), 'leggenda', .15), y39: wordT(LI('legend'), '1439', .25), fir: wordT(LI('legend'), 'firenze', .35), gre: wordT(LI('legend'), 'greco', .55), xan: wordT(LI('legend'), 'xantos', .97),
  can: wordT(LI('cantucci'), 'cantucci', .9),
  p2: wordT(LI('pay'), 'che', .3),
};
const AMB = ['#eab04a', '#9a5214'];
function mixH(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); }
/* ---------- drawings ---------- */
function dbunch(x, y, s, k, t, d, rot = 0, n = 3) {   // a white bunch that turns golden-brown and shrinks a little as it dries (d 0..1)
  if (k <= 0) return; const cols = [mixH(GR.white[0], '#d8a058', d), mixH(GR.white[1], '#7a4214', d)]; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05) * (1 - .1 * d); c.scale(z, z); grapes(0, 0, 1, cols, rot + Math.sin(t * .8 + n) * .03, n); c.restore(); }
function hang(x, y0, len, s, k, t, d, n) {   // a bunch hanging on a string from a beam at y0
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8a6a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + 30 * s, y0 + len); c.stroke(); c.restore(); dbunch(x, y0 + len + 132 * s, s, k, t, d, 0, n); }
function beam(x1, x2, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7a5232'; rr(x1, y - 16, (x2 - x1) * Math.min(1, k), 32, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; rr(x1, y - 14, (x2 - x1) * Math.min(1, k), 8, 4); c.fill(); c.restore(); }
function tuscany(x, y, w, h, k, t) {   // a small landscape card: hills, cypresses and a farmhouse
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); rr(-w / 2, -h / 2, w, h, 36); c.save(); c.clip(); const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#f6dca0'); g.addColorStop(1, '#f2c27a'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = '#c8b46a'; c.beginPath(); c.moveTo(-w / 2, h * .1); c.quadraticCurveTo(-w * .2, -h * .25, w * .1, h * .05); c.quadraticCurveTo(w * .3, -h * .2, w / 2, 0); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.fill();
  c.fillStyle = '#a8a050'; c.beginPath(); c.moveTo(-w / 2, h * .3); c.quadraticCurveTo(-w * .05, 0, w * .25, h * .25); c.quadraticCurveTo(w * .4, h * .15, w / 2, h * .2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.fill();
  c.fillStyle = '#e8d8b8'; c.fillRect(w * .12, -h * .1, 90, 60); c.fillStyle = '#b8603a'; c.beginPath(); c.moveTo(w * .12 - 8, -h * .1); c.lineTo(w * .12 + 45, -h * .1 - 34); c.lineTo(w * .12 + 98, -h * .1); c.fill();
  [[-w * .34, h * .02, 1], [-w * .27, h * .04, .8], [w * .02, h * .02, .9], [w * .3, -h * .05, 1.1], [w * .38, -h * .04, .8], [-w * .1, h * .2, .7]].forEach(([a, b, s]) => { c.fillStyle = '#3a5a2a'; c.beginPath(); c.moveTo(a, b - 120 * s); c.quadraticCurveTo(a + 26 * s, b - 40 * s, a + 14 * s, b); c.lineTo(a - 14 * s, b); c.quadraticCurveTo(a - 26 * s, b - 40 * s, a, b - 120 * s); c.fill(); });
  c.restore(); c.restore(); }
function mat(x, y, w, k) {   // a cane mat (graticcio) on two trestles
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7a5232'; [-w * .38, w * .38].forEach((d) => { c.beginPath(); c.moveTo(x + d - 40, y + 150); c.lineTo(x + d, y + 10); c.lineTo(x + d + 40, y + 150); c.lineWidth = 12; c.strokeStyle = '#7a5232'; c.stroke(); });
  c.fillStyle = '#d8b878'; rr(x - w / 2, y - 14, w, 28, 8); c.fill(); c.strokeStyle = 'rgba(122,83,32,.55)'; c.lineWidth = 3; for (let i = 1; i < 40; i++) { const xx = x - w / 2 + i * w / 40; c.beginPath(); c.moveTo(xx, y - 14); c.lineTo(xx, y + 14); c.stroke(); } c.restore(); }
function windowW(x, y, k, t, wind) {   // a small open window with air flowing in
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7a5232'; rr(x - 130, y - 160, 260, 320, 16); c.fill(); c.fillStyle = '#cfe6f2'; rr(x - 110, y - 140, 220, 280, 8); c.fill(); c.fillStyle = '#7a5232'; c.fillRect(x - 6, y - 140, 12, 280); c.fillRect(x - 110, y - 6, 220, 12);
  if (wind > 0) { c.strokeStyle = `rgba(90,140,170,${Math.min(1, wind) * .85})`; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1, xx = x - 160 - ph * 260, yy = y - 90 + i * 90; c.beginPath(); c.moveTo(xx + 120, yy); c.bezierCurveTo(xx + 80, yy - 20, xx + 40, yy + 20, xx, yy); c.stroke(); } } c.restore(); }
function caskPath(a, b) { c.beginPath(); c.moveTo(-a, -b); c.quadraticCurveTo(0, -b * 1.3, a, -b); c.quadraticCurveTo(a * 1.1, 0, a, b); c.quadraticCurveTo(0, b * 1.3, -a, b); c.quadraticCurveTo(-a * 1.1, 0, -a, -b); c.closePath(); }
function cask(x, y, s, k, t, o = {}) {   // a small barrel cut open: o.level (wine height 0..1), o.madre (dark layer), o.bub (fermenting), o.gap (highlight the air space)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#9a6a3a'; caskPath(260, 150); c.fill(); c.shadowColor = 'transparent';
  c.save(); caskPath(260, 150); c.clip(); c.fillStyle = '#5a3a1a'; [-200, -110, 110, 200].forEach((d) => c.fillRect(d - 10, -220, 20, 440)); c.restore();
  c.save(); caskPath(232, 128); c.clip(); c.fillStyle = '#3a2412'; c.fillRect(-300, -220, 600, 440); const lv = o.level ?? .7, top = 160 - 320 * lv;
  const g = c.createLinearGradient(0, top, 0, 170); g.addColorStop(0, AMB[0]); g.addColorStop(1, AMB[1]); c.fillStyle = g; c.beginPath(); c.moveTo(-300, top); for (let i = 0; i <= 20; i++) c.lineTo(-300 + i * 30, top + Math.sin(i * .9 + t * 2) * 5); c.lineTo(300, 220); c.lineTo(-300, 220); c.fill();
  if (o.madre > 0) { c.fillStyle = `rgba(74,40,10,${Math.min(1, o.madre)})`; c.beginPath(); c.moveTo(-300, 100); for (let i = 0; i <= 20; i++) c.lineTo(-300 + i * 30, 100 + Math.sin(i * 1.3) * 6); c.lineTo(300, 220); c.lineTo(-300, 220); c.fill(); }
  if (o.bub > 0) { c.fillStyle = `rgba(255,240,200,${.6 * Math.min(1, o.bub)})`; for (let i = 0; i < 14; i++) { const ph = (t * .5 + rnd(i)) % 1; c.beginPath(); c.arc(-200 + rnd(i + 7) * 400, 120 - ph * (120 - top), 5 + rnd(i + 3) * 5, 0, 7); c.fill(); } }
  if (o.gap > 0) { c.strokeStyle = `rgba(233,201,121,${Math.min(1, o.gap) * (.6 + .4 * Math.sin(t * 5))})`; c.lineWidth = 8; c.setLineDash([18, 14]); rr(-200, -118, 400, top + 108, 20); c.stroke(); c.setLineDash([]); }
  c.restore(); c.fillStyle = '#c8a060'; rr(-18, -200, 36, 34, 8); c.fill(); c.restore(); }
function chalice(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#a87a2a'); g.addColorStop(.45, '#f2d88a'); g.addColorStop(1, '#9a6a1a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-120, -200); c.lineTo(120, -200); c.quadraticCurveTo(116, -40, 20, -10); c.lineTo(-20, -10); c.quadraticCurveTo(-116, -40, -120, -200); c.fill(); c.fillRect(-14, -12, 28, 150); c.beginPath(); c.ellipse(0, 50, 34, 22, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-14, 130); c.quadraticCurveTo(-110, 160, -120, 200); c.lineTo(120, 200); c.quadraticCurveTo(110, 160, 14, 130); c.fill(); c.fillStyle = AMB[1]; c.beginPath(); c.ellipse(0, -196, 112, 14, 0, 0, 7); c.fill(); c.restore(); }
function candle(x, y, s, k, t, i) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f4ecd8'; rr(-24, -220, 48, 220, 8); c.fill(); c.fillStyle = '#b8862b'; rr(-50, -6, 100, 18, 8); c.fill();
  const f = 1 + .08 * Math.sin(t * 9 + i * 2); c.fillStyle = 'rgba(255,200,90,.35)'; c.beginPath(); c.arc(0, -262, 46 * f, 0, 7); c.fill(); c.fillStyle = '#f6b23a'; c.beginPath(); c.moveTo(0, -300 * f + 22); c.quadraticCurveTo(18, -250, 0, -228); c.quadraticCurveTo(-18, -250, 0, -300 * f + 22); c.fill(); c.restore(); }
function dome(x, y, s, k) {   // a ribbed dome on its drum with a small lantern
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8dcc0'; c.fillRect(-190, 40, 380, 130); c.fillStyle = 'rgba(122,83,32,.4)'; for (let i = 0; i < 6; i++) { rr(-160 + i * 60, 70, 24, 60, 12); c.fill(); }
  c.fillStyle = '#c8603a'; c.beginPath(); c.moveTo(-170, 40); c.quadraticCurveTo(-160, -170, 0, -220); c.quadraticCurveTo(160, -170, 170, 40); c.closePath(); c.fill(); c.strokeStyle = '#f4ecd8'; c.lineWidth = 9; [-100, 0, 100].forEach((d) => { c.beginPath(); c.moveTo(d * 1.6, 40); c.quadraticCurveTo(d * 1.1, -120, d * .2, -216); c.stroke(); });
  c.fillStyle = '#f4ecd8'; c.fillRect(-26, -280, 52, 64); c.beginPath(); c.moveTo(-34, -280); c.lineTo(0, -320); c.lineTo(34, -280); c.fill(); c.fillStyle = '#b8862b'; c.beginPath(); c.arc(0, -330, 10, 0, 7); c.fill(); c.fillStyle = '#d8ccb0'; c.fillRect(-230, 170, 460, 30); c.restore(); }
function sayBubble(x, y, w, k, text) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = K.foam; rr(-w / 2, -80, w, 160, 60); c.fill(); c.beginPath(); c.moveTo(-w / 2 + 60, 60); c.lineTo(-w / 2 + 20, 140); c.lineTo(-w / 2 + 130, 70); c.fill(); c.shadowColor = 'transparent';
  fitTxt(text, 0, 0, 70, w - 70, { serif: true, w: 800, col: K.ink }); c.restore(); }
function cantuccio(x, y, s, rot, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d8a860'; rr(-90, -36, 180, 72, [30, 30, 12, 12]); c.fill(); c.fillStyle = '#e8c890'; rr(-80, -26, 160, 52, [24, 24, 8, 8]); c.fill();
  c.fillStyle = '#f6ead0'; [[-50, -4, .3], [0, 8, -.2], [46, -6, .5]].forEach(([a, b, r]) => { c.beginPath(); c.ellipse(a, b, 16, 10, r, 0, 7); c.fill(); c.strokeStyle = '#b8864a'; c.lineWidth = 3; c.stroke(); }); c.restore(); }
function plate(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#f8f2e6'; c.beginPath(); c.ellipse(0, 0, 260, 90, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#d8cbb0'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 200, 64, 0, 0, 7); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); beam(140, 940, 640, pop(t, .25, .5)); const d = io(seg(t, T.app - .3, T.mes + .3));
  [300, 540, 780].forEach((x, i) => hang(x, 640, 60 + i * 14, .95, pop(t, .35 + i * .12, .45), t, d, i)); const gk = pop(t, T.mes - .4, .45); if (gk > 0) glass(540, 1240, .8 * Math.min(gk, 1.05), AMB[0], AMB[1], .55, t); }
function shGrapes(t) { bgPaper(t, .1); tuscany(540, 700, 860, 360, pop(t, S.grapes + .05, .45), t); const L = TX.grapes.split(' · ');
  dbunch(320, 1130, 1.15, pop(t, T.tre - .4, .45), t, .15, 0, 2); tag(L[0], 320, 1380, pop(t, T.tre - .3, .45), true, 42); dbunch(760, 1130, 1.15, pop(t, T.mal - .4, .45), t, .3, 0, 5); tag(L[1], 760, 1380, pop(t, T.mal - .3, .45), true, 42); }
function shDry(t) { bgPaper(t, .1); tag(TX.dry, 540, 470, pop(t, S.dry + .1, .45), true, 42); windowW(850, 800, pop(t, S.dry + .2, .45), t, seg(t, T.ven - .6, T.ven)); const d = io(seg(t, S.dry, S.barrels));
  beam(80, 640, 620, pop(t, T.ape - .5, .45)); [170, 340, 510].forEach((x, i) => hang(x, 620, 40 + (i % 2) * 30, .7, pop(t, T.ape - .3 + i * .1, .4), t, d, i + 4));
  mat(540, 1240, 820, pop(t, T.ste - .4, .45)); [250, 440, 630, 820].forEach((x, i) => dbunch(x, 1166, .66, pop(t, T.ste - .2 + i * .1, .4), t, d, 1.5 + (i % 2) * .15, i)); tag(TX.mats, 540, 1400, pop(t, T.gra - .3, .45), false, 40); }
function shBarrels(t) { bgPaper(t, .1); tag(TX.barrels, 540, 470, pop(t, T.pic - .3, .45), true, 42); const k = pop(t, S.barrels + .05, .45); cubes(250, 700, .9 * Math.min(1, pop(t, T.dol - .4, .45) + .001), 3);
  cask(540, 1080, 1.4, k, t, { level: .55 + .15 * io(seg(t, T.mos - .3, T.fer)), bub: seg(t, T.fer - .3, T.fer + .3), gap: seg(t, T.col - .6, T.col) }); cask(850, 700, .45, pop(t, T.pic - .2, .45), t, { level: .7 }); }
function shMadre(t) { bgPaper(t, .1); cask(540, 1080, 1.4, 1, t, { level: .7, madre: seg(t, T.mad - .4, T.mad + .2), bub: .4 }); tag(TX.madre, 540, 1430, pop(t, T.mad - .2, .45), true, 46);
  cask(240, 640, .4, pop(t, T.fon - .3, .45), t, { level: .5 }); cask(840, 640, .4, pop(t, T.fon - .1, .45), t, { level: .5 }); arrowLine(300, 740, 430, 860, seg(t, T.pre - .5, T.pre)); arrowLine(780, 740, 650, 860, seg(t, T.pre - .4, T.pre + .1)); }
function shYears(t) { bgPaper(t, .1); tag(TX.years, 540, 470, pop(t, T.y3 - .3, .45), true, 44); ['1', '2', '3'].forEach((n, i) => calendarPage(200 + i * 220, 720, .42, pop(t, T.ann - .3 + i * .22, .4), n, ''));
  calendarPage(880, 720, .42, pop(t, T.mol - .4, .4), '+', ''); cask(540, 1200, 1.1, pop(t, S.years + .05, .45), t, { level: .7, madre: 1 }); }
function shMass(t) { bgPaper(t, .1); qmark(540, 690, 70, pop(t, T.nom - .3, .45) * (1 - seg(t, T.pro - .2, T.pro + .3))); c.save(); c.fillStyle = '#f4ecd8'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(130, 1240, 820, 200, 16); c.fill(); c.restore();
  c.fillStyle = K.goldL; c.fillRect(130, 1240, 820, 14); chalice(540, 1030, 1, pop(t, S.mass + .05, .45), t); candle(250, 1240, .9, pop(t, T.pro - .1, .45), t, 0); candle(830, 1240, .9, pop(t, T.pro, .45), t, 1); tag(TX.mass, 540, 470, pop(t, T.mes2 - .3, .45), true, 46); }
function shLegend(t) { bgPaper(t, .1); tag(TX.y1439, 540, 470, pop(t, T.fir - .3, .45), true, 46); calendarPage(270, 780, .5, pop(t, S.legend + .1, .45), '1439', ''); dome(780, 860, .85, pop(t, T.fir - .4, .45));
  glass(300, 1180, .75, AMB[0], AMB[1], .55, t); sayBubble(680, 1180, 520, pop(t, T.xan - .5, .45), TX.xantos); }
function shCantucci(t) { bgPaper(t, .1); tag(TX.cantucci, 540, 470, pop(t, T.can - .3, .45), true, 50); plate(380, 1200, 1, pop(t, S.cantucci + .05, .45));
  [[260, 1170, -.1], [380, 1150, .1], [500, 1175, -.05], [330, 1215, .05], [450, 1220, -.1]].forEach(([x, y, r], i) => cantuccio(x, y, .85, r, pop(t, S.cantucci + .15 + i * .08, .4)));
  glass(820, 1080, .8, AMB[0], AMB[1], .5, t); cantuccio(860, 860 + 40 * io(seg(t, T.can - .2, T.can + .5)), .75, 1.2, pop(t, T.can - .4, .45)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a2414'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(420, 1260, .9, AMB[0], AMB[1], .55, t); cask(780, 1300, .5, 1, t, { level: .7 }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.dry - .05, shDry, 0, 1], [S.barrels - .05, shBarrels, 0, 1], [S.madre - .05, shMadre, 0, 1], [S.years - .05, shYears, 0, 1],
  [S.mass - .05, shMass, 0, 1], [S.legend - .05, shLegend, 0, 1], [S.cantucci - .05, shCantucci, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
