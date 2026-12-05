/* Reel "Brachetto d'Acqui: the aromatic red" (Dec 2026) — uses kit.js, uses art.js. An aromatic red, often sweet and sparkling, named after the spa
   town of Acqui Terme (province of Alessandria); at least 97% Brachetto; 26 communes in the provinces of Asti and Alessandria; DOC 1969,
   DOCG 1996; still, spumante or passito; the Charmat spumante came about in the 1950s; the passito has at least 50 g/l of sugar; Roman
   writers mentioned a wine of the area, vinum acquense (the DOCG rules; Wikipedia, "Brachetto d'Acqui"). Map from Natural Earth (public
   domain); everything else is drawn (no producers named). */
'use strict';
kitScenes(['hook', 'name', 'grape', 'zone', 'doc', 'types', 'charmat', 'passito', 'roman', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/brachettomap.js']]);
let BR = null; KIT.after = () => { BR = mapP(window.BRACHETTOMAP); };
const T = {
  aro: wordT(LI('hook'), 'aromatico', .35), dol: wordT(LI('hook'), 'dolce', .55), fri: wordT(LI('hook'), 'frizzante', .7), bra: wordT(LI('hook'), 'brachetto', .85),
  acq: wordT(LI('name'), 'acqui', .3), ter: wordT(LI('name'), 'termale', .55), ale: wordT(LI('name'), 'alessandria', .97),
  p97: wordT(LI('grape'), '97', .55),
  ven: wordT(LI('zone'), 'ventisei', .25), ast: wordT(LI('zone'), 'asti', .7), al2: wordT(LI('zone'), 'alessandria', .97),
  y69: wordT(LI('doc'), '1969', .35), dcg: wordT(LI('doc'), 'docg', .6), y96: wordT(LI('doc'), '1996', .95),
  fer: wordT(LI('types'), 'fermo', .4), spu: wordT(LI('types'), 'spumante', .65), pas: wordT(LI('types'), 'passito', .95),
  cha: wordT(LI('charmat'), 'charmat', .4), cin: wordT(LI('charmat'), 'cinquanta', .95),
  g50: wordT(LI('passito'), '50', .5), zuc: wordT(LI('passito'), 'zucchero', .75),
  rom: wordT(LI('roman'), 'romana', .2), vin: wordT(LI('roman'), 'vinum', .8),
  p2: wordT(LI('pay'), 'bollicine', .9),
};
const RED = ['#c02848', '#5a0a1e'], BRA = ['#6a1a3a', '#24060e'], SWEET = ['#c8402a', '#6a1410'];
/* ---------- drawings ---------- */
function bbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, BRA, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function spring(x, y, s, k, t) {   // a hot spring: a stone basin, water, steam rising
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8b894'; c.beginPath(); c.ellipse(0, 40, 260, 70, 0, 0, 7); c.fill(); c.fillStyle = '#a8986e'; c.fillRect(-260, 40, 520, 90); c.beginPath(); c.ellipse(0, 130, 260, 60, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#8ab8c8'; c.beginPath(); c.ellipse(0, 40, 220, 48, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 10; c.lineCap = 'round';
  for (let i = -2; i <= 2; i++) { c.beginPath(); for (let j = 0; j <= 16; j++) { const yy = 10 - j * 18, xx = i * 70 + Math.sin(j * .5 + t * 2.5 + i) * 16; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.globalAlpha = .8; c.stroke(); } c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function amphora(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#a8582e'); g.addColorStop(.45, '#d88a52'); g.addColorStop(1, '#94481f'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-34, -300); c.lineTo(34, -300); c.lineTo(40, -230); c.bezierCurveTo(130, -180, 130, 120, 30, 250); c.lineTo(12, 320); c.lineTo(-12, 320); c.lineTo(-30, 250); c.bezierCurveTo(-130, 120, -130, -180, -40, -230); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#94481f'; c.lineWidth = 14; c.lineCap = 'round'; [-1, 1].forEach((sg) => { c.beginPath(); c.moveTo(sg * 38, -270); c.quadraticCurveTo(sg * 100, -280, sg * 92, -180); c.stroke(); }); c.restore(); }
function mat(x, y, s, k, u) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d8c08a'; c.beginPath(); c.moveTo(-300, -40); c.lineTo(300, -40); c.lineTo(340, 60); c.lineTo(-340, 60); c.closePath(); c.fill();
  for (let i = 0; i < 16; i++) { const a = -250 + (i % 8) * 70 + (i > 7 ? 30 : 0), b = -28 + (i > 7 ? 46 : 0); c.fillStyle = `rgb(${lerp(110, 70, u)},${lerp(26, 20, u)},${lerp(60, 30, u)})`; c.beginPath(); c.arc(a, b, lerp(17, 12, u), 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); flute(300, 1150, 1.0, pop(t, .35, .5), t, RED[0]); bbunch(770, 1130, .62, pop(t, .5, .5), t, 4);
  aromaDisc('rose', 770, 790, pop(t, T.aro - .35, .45), null, { r: 100 }); }
function shName(t) { bgPaper(t, .1); spring(540, 1050, 1.15, pop(t, S.name + .05, .45), t); tag(TX.name, 540, 470, pop(t, T.acq - .3, .45), true, 40); }
function shGrape(t) { bgPaper(t, .1); bbunch(540, 760, .9, pop(t, S.grape + .05, .45), t, 4); meterH(140, 1120, 800, .97 * io(seg(t, S.grape + .15, T.p97 + .3)), pop(t, S.grape + .1, .45), K.wine, [[.97, '97%']]);
  tag(TX.min97, 540, 1330, pop(t, T.p97 - .3, .45), true, 44); }
function shZone(t) { sea(false); if (!BR) return; const M = BR.pa, s = 1.12, cx = 450, cy = 950, ka = seg(t, T.ast - .4, T.ast), kb = seg(t, T.al2 - .4, T.al2);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2], ...['Cuneo', 'Torino', 'Genova', 'Savona'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Asti', `rgba(140,42,79,${.06 + .3 * ka})`, K.wine, 2], ['ITA/Alessandria', `rgba(140,42,79,${.06 + .3 * kb})`, K.wine, 2]]);
  [['asti', 'Asti', -46], ['alessandria', 'Alessandria', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'acqui', s, cx, cy), k = pop(t, S.zone + .1, .45); if (k > 0) { pin(x, y, k); tag('Acqui Terme', x, y - 92, k, true, 36); }
  const kb2 = pop(t, T.ven - .3, .45); if (kb2 > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb2, 1.05), Math.min(kb2, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('26', 0, 22, 66, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.zone, 540, 1470, pop(t, T.ven - .2, .45), true, 38); vignette(); }
function shDoc(t) { bgPaper(t, .12); bottleB(540, 1240, .95, pop(t, S.doc + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp(TX.doc, 290, 760, pop(t, T.y69 - .35, .4), -.1);
  const ka = seg(t, T.dcg - .6, T.dcg - .1); if (ka > 0) arrowLine(440, 760, 440 + 170 * ka, 760, 1, K.gold, 10); stamp(TX.docg, 790, 760, pop(t, T.dcg - .3, .4), .08, K.wine); }
function shTypes(t) { bgPaper(t, .12); const L = TX.types.split(' · '); glass(230, 1170, .78 * Math.min(1.05, pop(t, T.fer - .4, .45)), RED[0], RED[1], .55, t); flute(540, 1110, .85, pop(t, T.spu - .4, .45), t, RED[0]);
  dessertGlass(850, 1150, 1.1, pop(t, T.pas - .45, .45), t, SWEET); [[230, T.fer], [540, T.spu], [850, T.pas]].forEach(([x, a], i) => tag(L[i], x, 1420, pop(t, a - .3, .45), i === 1, 36)); bbunch(540, 640, .55, pop(t, S.types + .05, .45), t, 3); }
function shCharmat(t) { bgPaper(t, .1); tankS(360, 1050, 1.0, pop(t, S.charmat + .05, .45), t, { fill: RED[0], level: 120, bubbles: 1 }); calendarPage(820, 700, .45, pop(t, T.cin - .45, .45), '’50', 'anni');
  flute(820, 1220, .7, pop(t, T.cha - .3, .45), t, RED[0]); tag(TX.charmat, 540, 470, pop(t, T.cha - .3, .45), true, 36); }
function shPassito(t) { bgPaper(t, .12); mat(540, 760, 1.0, pop(t, S.passito + .05, .45), io(seg(t, S.passito + .2, T.zuc))); dessertGlass(330, 1240, 1.2, pop(t, T.g50 - .5, .45), t, SWEET);
  const kc = pop(t, T.zuc - .4, .45); if (kc > 0) { c.save(); c.translate(760, 1180); const z = Math.min(1.05, kc); c.scale(z, z); cubes(0, 0, 1.4, 5); c.restore(); } tag(TX.passito, 540, 1450, pop(t, T.g50 - .3, .45), true, 38); }
function shRoman(t) { bgPaper(t, .12); amphora(360, 1100, 1.05, pop(t, S.roman + .05, .45)); tag(TX.roman, 760, 900, pop(t, T.vin - .35, .45), true, 44); laurel(760, 1180, .55, pop(t, T.rom - .3, .45)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(420, 1230, 1.0, 1, t, RED[0]); bbunch(720, 1180, .55, 1, t, 3);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.zone - .05, shZone, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.types - .05, shTypes, 0, 1],
  [S.charmat - .05, shCharmat, 0, 1], [S.passito - .05, shPassito, 0, 1], [S.roman - .05, shRoman, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
