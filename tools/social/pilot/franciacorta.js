/* Reel "Franciacorta: the sparkling wine that cannot say 'spumante'" (Dec 2026) — uses kit.js, uses art.js. From the Franciacorta production
   rules (Consorzio Franciacorta, disciplinare 2017, English text): the area lies wholly in the province of Brescia, south of Lake Iseo
   (Paratico, Capriolo, Adro, Erbusco, Cortefranca, Iseo …); Chardonnay and/or Pinot nero, Pinot bianco up to 50%, Erbamat up to 10%
   (an old Brescian variety that ripens late and keeps acidity, allowed from the 2017 harvest — Decanter, 2017); second fermentation in the
   bottle; at least 18 months on the lees, 24 for Satèn and Rosé, 30 for Millesimato, 60 for Riserva; Satèn: white grapes only
   (Chardonnay, Pinot bianco), at most 5 bar; the labels may not say "vino spumante" nor the method ("metodo classico"); DOC 1967, DOCG 1995
   (Italian Wine Central). The lake and the zone are drawn by hand (approximate); the rest of the map is Natural Earth (public domain). */
'use strict';
kitScenes(['hook', 'where', 'grapes', 'erbamat', 'method', 'lees', 'saten', 'label', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/franciacortamap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FRANCIACORTAMAP); };
const T = {
  spu: wordT(LI('hook'), 'spumante', .5), eti: wordT(LI('hook'), 'etichetta', .7), fra: wordT(LI('hook'), 'franciacorta', .95),
  lom: wordT(LI('where'), 'lombardia', .2), bre: wordT(LI('where'), 'brescia', .45), col: wordT(LI('where'), 'colline', .65), ise: wordT(LI('where'), 'diseo', .97),
  cha: wordT(LI('grapes'), 'chardonnay', .3), ner: wordT(LI('grapes'), 'nero', .5), met: wordT(LI('grapes'), 'metà', .75), bia: wordT(LI('grapes'), 'bianco', .97),
  y17: wordT(LI('erbamat'), '2017', .08), ant: wordT(LI('erbamat'), 'antica', .4), p10: wordT(LI('erbamat'), '10', .6), tar: wordT(LI('erbamat'), 'tardi', .8), aci: wordT(LI('erbamat'), 'acidità', .97),
  sec: wordT(LI('method'), 'seconda', .1), bot: wordT(LI('method'), 'bottiglia', .6), chm: wordT(LI('method'), 'champagne', .95),
  lie: wordT(LI('lees'), 'lieviti', .3), m18: wordT(LI('lees'), '18', .45), m30: wordT(LI('lees'), '30', .65), m60: wordT(LI('lees'), '60', .85),
  sat: wordT(LI('saten'), 'satèn', .08), bi2: wordT(LI('saten'), 'bianche', .3), pre: wordT(LI('saten'), 'pressione', .5), bar: wordT(LI('saten'), 'bar', .65), mor: wordT(LI('saten'), 'morbide', .97),
  ls: wordT(LI('label'), 'spumante', .3), lm: wordT(LI('label'), 'classico', .55), ln: wordT(LI('label'), 'franciacorta', .97),
  y67: wordT(LI('docg'), '1967', .35), y95: wordT(LI('docg'), '1995', .97),
  p2: wordT(LI('pay'), 'e', .5),
};
const GL = '#1e3524', GOLDW = ['#f6e7a8', '#c9a646'];
/* ---------- drawings ---------- */
function sparkBottle(x, y, s, k, o = {}) {   // a sparkling-wine bottle standing (o.rot to lay it down): dark glass, foil, a plain label; o.cut shows the wine inside with rising bubbles; o.lees = sediment along the lower side
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot || 0); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const P = () => { c.beginPath(); c.moveTo(-90, 260); c.lineTo(-90, -40); c.bezierCurveTo(-90, -120, -34, -140, -30, -210); c.lineTo(-30, -300); c.lineTo(30, -300); c.lineTo(30, -210); c.bezierCurveTo(34, -140, 90, -120, 90, -40); c.lineTo(90, 260); c.quadraticCurveTo(90, 280, 70, 280); c.lineTo(-70, 280); c.quadraticCurveTo(-90, 280, -90, 260); c.closePath(); };
  P(); c.fillStyle = GL; c.fill(); c.shadowColor = 'transparent';
  if (o.cut) { c.save(); P(); c.clip(); const g = c.createLinearGradient(0, -180, 0, 280); g.addColorStop(0, '#fbeeb6'); g.addColorStop(1, '#e2c766'); c.fillStyle = g; c.fillRect(-84, -170, 168, 444);
    for (let i = 0; i < 26; i++) { const ph = ((o.t || 0) * (.25 + rnd(i) * .3) + rnd(i + 5)) % 1; c.strokeStyle = `rgba(255,255,255,${.85 * (1 - ph * .6) * (o.cut || 1)})`; c.lineWidth = 3; c.beginPath(); c.arc(-70 + rnd(i + 2) * 140, lerp(260, -160, ph), 4 + rnd(i + 8) * 4, 0, 7); c.stroke(); }
    if (o.lees) { c.fillStyle = `rgba(170,140,90,${.9 * Math.min(1, o.lees)})`; c.beginPath(); c.ellipse(-80, 70, 22, 190 * Math.min(1, o.lees), 0, 0, 7); c.fill(); } c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.14)'; rr(-70, -60, 18, 300, 9); c.fill();
  c.fillStyle = '#c9a646'; c.beginPath(); c.moveTo(-34, -306); c.lineTo(34, -306); c.lineTo(38, -160); c.lineTo(-38, -160); c.closePath(); c.fill(); c.fillStyle = '#b08a2e'; rr(-34, -318, 68, 20, 8); c.fill();
  if (!o.cut) { c.fillStyle = o.label || '#f4ecd6'; rr(-78, 20, 156, 170, 12); c.fill(); c.strokeStyle = '#c9a646'; c.lineWidth = 4; rr(-70, 28, 140, 154, 9); c.stroke();
    if (o.word) fitTxt(o.word, 0, 104, 26, 124, { serif: true, w: 800, col: K.ink }); else { c.fillStyle = 'rgba(122,83,32,.4)'; [70, 104, 136].forEach((yy, i) => rr(-44 + i * 6, yy, 88 - i * 12, 10, 5)); c.fill(); } }
  c.restore(); }
function yeastDot(x, y, r, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#f6dfa6'; c.strokeStyle = '#b4862f'; c.lineWidth = r * .2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.arc(x + r * .8, y - r * .6, r * .42, 0, 7); c.fill(); c.stroke(); c.restore(); }
function wbunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function gaugeB(x, y, r, v, k, t) {   // a pressure gauge 0–8 bar, the needle at v, the 5-bar mark in gold
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.bronze; c.lineWidth = 12; c.stroke(); const A0 = Math.PI * .8, A1 = Math.PI * 2.2, an = (b) => lerp(A0, A1, b / 8);
  c.lineWidth = 20; c.strokeStyle = 'rgba(122,83,32,.18)'; c.beginPath(); c.arc(0, 0, r - 36, an(0), an(8)); c.stroke(); c.strokeStyle = K.goldL; c.beginPath(); c.arc(0, 0, r - 36, an(0), an(5)); c.stroke();
  for (let b = 0; b <= 8; b++) { const q = an(b); c.strokeStyle = K.ink; c.lineWidth = b === 5 ? 9 : 5; c.beginPath(); c.moveTo(Math.cos(q) * (r - 58), Math.sin(q) * (r - 58)); c.lineTo(Math.cos(q) * (r - 16), Math.sin(q) * (r - 16)); c.stroke();
    txt(String(b), Math.cos(q) * (r - 86), Math.sin(q) * (r - 86), b === 5 ? 40 : 30, { w: 800, col: b === 5 ? K.wine : K.bronze }); }
  const q = an(v) + Math.sin(t * 30) * .006; c.strokeStyle = K.wine; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-Math.cos(q) * 20, -Math.sin(q) * 20); c.lineTo(Math.cos(q) * (r - 64), Math.sin(q) * (r - 64)); c.stroke();
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); txt('bar', 0, r * .5, 34, { w: 800, col: K.bronze }); c.restore(); }
function monthChip(x, y, s, k, big, small, hot) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam;
  rr(-140, -80, 280, 160, 28); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); fitTxt(big, 0, -12, 74, 240, { serif: true, w: 800, col: hot ? K.foam : K.wine }); fitTxt(small, 0, 50, 30, 240, { w: 800, col: hot ? K.goldL : K.bronze }); c.restore(); }
function labelCard(x, y, k, t) {   // the front label: one word only
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#f4ecd6'; rr(-360, -230, 720, 460, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#c9a646'; c.lineWidth = 6; rr(-334, -204, 668, 408, 18); c.stroke(); c.lineWidth = 2; rr(-320, -190, 640, 380, 14); c.stroke(); laurel(0, -96, .55, 1, '#b08a2e');
  fitTxt(TX.label, 0, 40, 86, 600, { serif: true, w: 800, col: K.ink }); c.fillStyle = '#c9a646'; rr(-150, 104, 300, 6, 3); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); sparkBottle(540, 1180, 1.25, pop(t, .35, .5), { t });
  const k = pop(t, T.spu - .3, .45); if (k > 0) { tag(TX.no1, 830, 900, k, false, 46); crossX(830, 900, 70, pop(t, T.spu + .1, .4)); } sparkle(540, 760, seg(t, T.fra - .3, T.fra + .5), 12, 110); }
function shWhere(t) { sea(false); if (!FM) return; const M = FM.lo, cm = camEase([[0, 500, 450, 1.0], [T.bre - .6, 535, 445, 3.0]], t), [cx, cy, s] = cm, pb = io(seg(t, T.bre - .4, T.bre + .2)), pz = io(seg(t, T.col - .4, T.col + .3));
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Piemonte', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Veneto', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Emilia-Romagna', K.land2, 'rgba(138,106,58,.5)', 1.5],
    ['ITA:Lombardia', '#efe0bd', K.wine, 3], ['ITA/Bergamo', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Brescia', `rgba(140,42,79,${.08 + .2 * pb})`, 'rgba(138,106,58,.7)', 2],
    ['zona', `rgba(140,42,79,${.55 * pz})`, `rgba(94,18,48,${.8 * pz})`, 2], ['iseo', '#8fbcd4', '#3f7fa6', 2]]);
  const [bx, by] = mapAt(M, 'brescia', s, cx, cy), kb = pop(t, T.bre - .3, .45); if (kb > 0) { disc(bx, by, 12, { fill: K.bronze }); tag('Brescia', bx + 40, by + 56, kb, false, 34); }
  const [ix, iy] = mapAt(M, 'iseo', s, cx, cy), ki = pop(t, T.ise - .5, .45); tag(TX.lake, ix - 30, iy - 250, ki, false, 34);
  const [ex, ey] = mapAt(M, 'erbusco', s, cx, cy); tag(TX.a1, ex, ey + 100, pop(t, T.col - .2, .45), true, 38);
  const kl = pop(t, T.lom - .3, .45) * (1 - seg(t, T.bre - .5, T.bre - .2)); if (kl > 0) tag(TX.lom, 540, 540, kl, true, 46);
  tag(TX.where, 540, 1470, pop(t, T.bre - .2, .45), true, 46); vignette(); }
function shGrapes(t) { bgPaper(t, .1); const G = [[GR.white, T.cha, 'Chardonnay'], [GR.black, T.ner, 'Pinot nero'], [['#eef0c0', '#b8b86a'], T.bia, 'Pinot bianco']];
  G.forEach(([cl, a, n], i) => { const x = 220 + i * 320, k = pop(t, a - .45, .45); wbunch(x, 1000, .9, k, cl, t, i + 2); tag(n, x, 1290, k, true, 38); });
  const k = pop(t, T.met - .3, .45); if (k > 0) tag(TX.half, 860, 1400, k, false, 34); }
function shErbamat(t) { bgPaper(t, .1); calendarPage(270, 560, .62, pop(t, T.y17 - .3, .45), '2017', '');
  wbunch(620, 1000, 1.05, pop(t, T.ant - .4, .45), ['#d6e48a', '#7f9a2e'], t, 4); tag(TX.erbamat, 620, 1310, pop(t, T.p10 - .3, .45), true, 42);
  aromaDisc('lemon', 860, 560, pop(t, T.aci - .5, .45), null, { r: 110 }); tag(TX.late, 540, 1440, pop(t, T.tar - .3, .45), false, 38); }
function shMethod(t) { bgPaper(t, .12); const k = pop(t, S.method + .05, .45), cut = seg(t, T.sec - .2, T.sec + .4);
  sparkBottle(540, 1120, 1.4, k, { cut: Math.max(.001, cut), t });
  for (let i = 0; i < 5; i++) { const kk = pop(t, T.sec + .1 + i * .08, .35) * (1 - seg(t, T.bot + .2, T.bot + .8)); yeastDot(470 + (i % 3) * 60, 1260 - Math.floor(i / 3) * 70, 18, kk); }
  tag(TX.method, 540, 470, pop(t, T.sec - .2, .45), true, 42); }
function shLees(t) { bgPaper(t, .1); const k = pop(t, S.lees + .05, .45), lees = seg(t, T.lie - .4, T.lie + .4);
  for (let i = 0; i < 3; i++) sparkBottle(540, 740 + i * 205, .72, pop(t, S.lees + .05 + i * .1, .4), { rot: -Math.PI / 2, cut: 1, lees, t: t + i });
  [['18', TX.base, T.m18], ['30', TX.mill, T.m30], ['60', TX.ris, T.m60]].forEach(([n, w, a], i) => { const x = 230 + i * 310, kk = pop(t, a - .3, .45); monthChip(x, 1290, .85, kk, n, TX.mesi, i === 2); tag(w, x, 1440, kk, false, 34); });
  tag(TX.lees, 540, 470, pop(t, T.lie - .3, .45), true, 46); }
function shSaten(t) { bgPaper(t, .12); tag(TX.saten, 540, 470, pop(t, T.sat - .2, .45), true, 46); wbunch(230, 740, .62, pop(t, T.bi2 - .4, .45), GR.white, t, 3); wbunch(370, 800, .52, pop(t, T.bi2 - .3, .45), ['#eef0c0', '#b8b86a'], t, 5);
  const v = lerp(0, 5, io(seg(t, T.pre - .2, T.bar + .2))); gaugeB(760, 930, 230, v, pop(t, T.pre - .45, .45), t); tag(TX.bar, 760, 1230, pop(t, T.bar - .2, .45), false, 38);
  flute(300, 1220, .75, pop(t, T.mor - .6, .45), t); }
function shLabel(t) { bgPaper(t, .1); labelCard(540, 1080, pop(t, S.label + .05, .45), t);
  [[TX.no1, 300, 620, T.ls], [TX.no2, 760, 620, T.lm]].forEach(([w, x, y, a]) => { const k = pop(t, a - .35, .45); if (k <= 0) return; tag(w, x, y, k, false, 44); crossX(x, y, 74, pop(t, a, .4)); });
  sparkle(540, 1120, seg(t, T.ln - .3, T.ln + .6), 12, 200); }
function shDocg(t) { bgPaper(t, .12); sparkBottle(540, 1120, 1.25, pop(t, S.docg + .05, .45), { word: TX.label });
  stamp(TX.doc, 300, 640, pop(t, T.y67 - .25, .4), -.14); stamp(TX.docg, 780, 780, pop(t, T.y95 - .25, .4), .1, K.wine); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(540, 1330, 1.1, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grapes - .05, shGrapes, 0, 1], [S.erbamat - .05, shErbamat, 0, 1], [S.method - .05, shMethod, 0, 1], [S.lees - .05, shLees, 0, 1],
  [S.saten - .05, shSaten, 0, 1], [S.label - .05, shLabel, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
