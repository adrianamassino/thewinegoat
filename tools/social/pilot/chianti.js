/* Reel "Chianti Classico: boundaries set in 1716" (Dec 2026) — uses kit.js, uses art.js. In 1716 Grand Duke Cosimo III of Tuscany set by law
   (a "bando") the boundaries of the Chianti production zone, today's Chianti Classico, between Florence and Siena: one of the first wine zones in
   the world defined by law (Consorzio Chianti Classico: the 1716 proclamation; winewithseth: Chianti Classico DOCG); about 70,000 ha of territory
   (Consorzio: UGA page); at least 80% Sangiovese; galestro (clay schist that crumbles) and alberese (limestone); three types: Annata, Riserva and Gran
   Selezione, which ages at least 30 months and uses only estate-grown grapes; 11 additional geographical units (UGA) for Gran Selezione labels, such
   as Panzano and Lamole (winewithseth; Consorzio; Dec 2026). Maps from Natural Earth (public domain); the outline of the zone is drawn by hand
   (approximate) and the UGA are shown only as the villages they are named after; no trademarks or emblems (no black rooster), no coats of arms,
   no portraits, no producer names. */
'use strict';
kitScenes(['hook', 'today', 'sangiovese', 'soils', 'levels', 'gransel', 'uga', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/chiantimap.js']]);
let CH = null; KIT.after = () => { CH = mapP(window.CHIANTIMAP); };
const T = {
  y16: wordT(LI('hook'), '1716', .05), cos: wordT(LI('hook'), 'cosimo', .3), ban: wordT(LI('hook'), 'bando', .45), con: wordT(LI('hook'), 'confini', .55), chi: wordT(LI('hook'), 'chianti', .62), pri: wordT(LI('hook'), 'prime', .75),
  cc: wordT(LI('today'), 'classico', .35), ha: wordT(LI('today'), '70000', .6), fir: wordT(LI('today'), 'firenze', .8), sie: wordT(LI('today'), 'siena', .95),
  san: wordT(LI('sangiovese'), 'sangiovese', .4), p80: wordT(LI('sangiovese'), '80', .8),
  gal: wordT(LI('soils'), 'galestro', .3), sbr: wordT(LI('soils'), 'sbriciola', .5), alb: wordT(LI('soils'), 'alberese', .7), cal: wordT(LI('soils'), 'calcare', .9),
  ann: wordT(LI('levels'), 'annata', .5), ris: wordT(LI('levels'), 'riserva', .7), gs: wordT(LI('levels'), 'gran', .85),
  m30: wordT(LI('gransel'), '30', .4), ten: wordT(LI('gransel'), 'tenuta', .95),
  eti: wordT(LI('uga'), 'etichetta', .1), u11: wordT(LI('uga'), '11', .35), pan: wordT(LI('uga'), 'panzano', .8), lam: wordT(LI('uga'), 'lamole', .95),
  p2: wordT(LI('pay'), 'sangiovese', .5),
};
const SG = ['#7a1a34', '#3a0616'], RED = ['#8e1c34', '#3c0616'];
const UGA = ['sancasciano', 'montefioralle', 'panzano', 'sandonato', 'castellina', 'vagliagli', 'greve', 'lamole', 'radda', 'gaiole', 'castelnuovo'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function galestro(x, y, s, k, kc, t) {   // a lump of galestro: grey-brown flakes in layers, some crumbling away
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#8a7a68' : '#a8957c'; c.beginPath(); c.moveTo(-170 + i * 8, -100 + i * 36); c.lineTo(160 - i * 6, -110 + i * 36 + (i % 2) * 8); c.lineTo(150 - i * 6, -80 + i * 36); c.lineTo(-180 + i * 8, -70 + i * 36); c.closePath(); c.fill(); }
  c.shadowColor = 'transparent'; for (let i = 0; i < 9; i++) { const f = Math.min(1, kc * 1.3 - i * .05); if (f <= 0) continue; const fx = 120 + rnd(i) * 90, fy = -40 + rnd(i + 5) * 120 + f * 180, r = 10 + rnd(i + 2) * 14; c.fillStyle = i % 2 ? '#8a7a68' : '#a8957c';
    c.save(); c.translate(fx, fy); c.rotate(f * 2 + i); c.beginPath(); c.moveTo(-r, -r * .4); c.lineTo(r, -r * .6); c.lineTo(r * .8, r * .5); c.lineTo(-r * .9, r * .4); c.closePath(); c.fill(); c.restore(); } c.restore(); }
function alberese(x, y, s, k) {   // a block of alberese: pale, compact limestone
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = '#ece6d4';
  c.beginPath(); c.moveTo(-160, 90); c.lineTo(-170, -60); c.lineTo(-60, -110); c.lineTo(150, -90); c.lineTo(175, 70); c.lineTo(40, 110); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(170,160,130,.35)'; c.beginPath(); c.moveTo(-60, -110); c.lineTo(150, -90); c.lineTo(175, 70); c.lineTo(40, 110); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(140,130,100,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-120, 0); c.lineTo(-40, 10); c.moveTo(60, -40); c.lineTo(120, -30); c.stroke(); c.restore(); }
function bottleC(x, y, s, k, cap) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = '#26301e';
  c.beginPath(); c.moveTo(-50, 200); c.lineTo(-50, -40); c.quadraticCurveTo(-50, -90, -18, -110); c.lineTo(-18, -200); c.lineTo(18, -200); c.lineTo(18, -110); c.quadraticCurveTo(50, -90, 50, -40); c.lineTo(50, 200); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = cap; c.fillRect(-19, -214, 38, 46); c.fillStyle = K.foam; rr(-42, 10, 84, 110, 8); c.fill(); c.fillStyle = cap; c.fillRect(-42, 92, 84, 14); c.restore(); }
function estate(x, y, s, k) {   // a small estate: a farmhouse among its own vines
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9ab07c'; c.beginPath(); c.ellipse(0, 40, 220, 70, 0, 0, 7); c.fill();
  c.strokeStyle = '#4f7a2a'; c.lineWidth = 10; c.lineCap = 'round'; c.setLineDash([8, 12]); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-180 + i * 10, 20 + i * 18); c.lineTo(180 - i * 10, 20 + i * 18); c.stroke(); } c.setLineDash([]);
  c.fillStyle = '#e8d2a8'; c.fillRect(-70, -90, 140, 90); c.fillStyle = '#a8503a'; c.beginPath(); c.moveTo(-85, -90); c.lineTo(0, -140); c.lineTo(85, -90); c.closePath(); c.fill(); c.fillStyle = '#5a3a28'; rr(-14, -50, 28, 50, [14, 14, 0, 0]); c.fill(); c.restore(); }
function cypress(x, y, h, dark) { c.fillStyle = dark ? '#0a120c' : '#3a5a30'; c.beginPath(); c.ellipse(x, y - h / 2, h * .12, h / 2, 0, 0, 7); c.fill(); }
function tuscan(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#dfe6e0'); g.addColorStop(1, dark ? '#2a2438' : '#f4ead2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[900, 110, dark ? '#141c14' : '#b8c48e', 1], [1060, 130, dark ? '#101810' : '#9fb378', 3], [1220, 150, dark ? '#0c140c' : '#86a062', 5]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 230 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  [[120, 920, 170], [170, 935, 130], [780, 860, 190], [830, 875, 150], [880, 890, 120], [420, 1040, 160]].forEach(([x, y, h]) => cypress(x, y, h, dark)); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!CH) return; const M = CH.it, [ix, iy] = M.pt.itc, [zx, zy] = M.pt.cc, [cx, cy, s] = camEase([[0, ix, iy + 10, 2.0], [Math.min(T.cos, T.con - 1.4), (ix + zx) / 2, (iy + zy) / 2, 4], [T.con - .2, zx, zy - 10, 13]], t), kz = io(seg(t, T.con - .3, T.chi + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['ITA', '#ecd6a4', '#6a4518', 3], ['ITA:Toscana', `rgba(233,192,108,${.5 + .3 * kz})`, '#6a4518', 3], ['cc', `rgba(140,42,79,${.15 + .65 * kz})`, `rgba(94,18,48,${.4 + .6 * kz})`, 4]]);
  const kp = 1 - io(seg(t, T.con - .4, T.con + .2)); if (kp > 0) { c.save(); c.globalAlpha = kp; calendarPage(820, 1180, .45, pop(t, T.y16 - .3, .45), '1716', ''); crown(250, 1080, .45, pop(t, T.cos - .4, .45), t); tag('il granduca Cosimo III', 300, 1240, pop(t, T.cos - .2, .45), false, 30);
    scrollTale(540, 760, .7, pop(t, T.ban - .35, .45), 'bando'); c.restore(); }
  let [x, y] = mapAt(M, 'cc', s, cx, cy); tag('i confini del Chianti', Math.max(260, Math.min(x, 820)), Math.min(y + 270, 1420), pop(t, T.chi - .3, .45), true, 36);
  tag('tra le prime zone del vino delimitate al mondo', 540, 1460, pop(t, T.pri - .2, .45), false, 26); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shToday(t) { sea(false); if (!CH) return; const M = CH.tc, [zx, zy] = M.pt.cc, s = 1.6, cx = zx, cy = zy - 30;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Firenze', '#ecd6a4', '#6a4518', 2.5], ['ITA/Siena', '#ecd6a4', '#6a4518', 2.5], ['ITA/Arezzo', K.land2, '#8a6a3a', 2], ['cc', 'rgba(140,42,79,.55)', 'rgba(94,18,48,.95)', 4]]);
  let [x, y] = mapAt(M, 'cc', s, cx, cy); tag('Chianti Classico', x, y, pop(t, Math.min(T.cc - .3, S.today + .05), .45), true, 40);
  [x, y] = mapAt(M, 'firenze', s, cx, cy); disc(x, y, 18 * pop(t, T.fir - .3, .45), { bg: K.ink, ring: K.foam }); tag('Firenze', x + 140, y - 10, pop(t, T.fir - .2, .45), false, 34);
  [x, y] = mapAt(M, 'siena', s, cx, cy); disc(x, y, 18 * pop(t, T.sie - .3, .45), { bg: K.ink, ring: K.foam }); tag('Siena', x + 120, y + 10, pop(t, T.sie - .2, .45), false, 34);
  bigCard(540, 1380, 700, 150, pop(t, T.ha - .45, .45)); bigNum('≈ 70.000 ettari', 540, 1380, 76, pop(t, T.ha - .35, .45)); vignette(); }
function shSangiovese(t) { bgPaper(t, .12); const kd = pop(t, S.sangiovese + .03, .45); if (kd > 0) disc(330, 820, 260 * Math.min(kd, 1.05), { bg: '#ecd3d6', ring: '#7a1a34' });
  grapes(330, 820, 1.05 * Math.min(1.05, pop(t, S.sangiovese + .1, .45)), SG, -.04, 3); tag('Sangiovese', 330, 1130, pop(t, T.san - .2, .45), true, 42);
  const kr = io(seg(t, T.p80 - .5, T.p80 + .4)); if (pop(t, T.p80 - .6, .45) > 0) { c.save(); c.lineWidth = 50; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(800, 820, 160, 0, 7); c.stroke(); c.strokeStyle = K.wine; c.beginPath(); c.arc(800, 820, 160, -Math.PI / 2, -Math.PI / 2 + .8 * kr * Math.PI * 2); c.stroke(); c.restore(); }
  bigNum('≥ 80%', 800, 820, 66, pop(t, T.p80 - .35, .45)); tag('l’uva principale', 540, 420, pop(t, S.sangiovese + .25, .45), false, 34); }
function shSoils(t) { bgPaper(t, .12); const kd = pop(t, S.soils + .03, .45); if (kd > 0) disc(300, 760, 250 * Math.min(kd, 1.05), { bg: '#e6dccb', ring: '#8a7a68' });
  galestro(300, 760, 1.1, pop(t, S.soils + .1, .45), io(seg(t, T.sbr - .4, T.sbr + 1.2)), t); tag('galestro', 300, 1050, pop(t, T.gal - .2, .45), true, 40); tag('si sbriciola', 300, 1130, pop(t, T.sbr - .2, .45), false, 30);
  if (pop(t, T.alb - .5, .45) > 0) disc(790, 900, 240 * Math.min(pop(t, T.alb - .5, .45), 1.05), { bg: '#f2ecdc', ring: '#b8ae8e' }); alberese(790, 900, 1.05, pop(t, T.alb - .4, .45));
  tag('alberese', 790, 1180, pop(t, T.alb - .2, .45), true, 40); tag('calcare duro', 790, 1260, pop(t, T.cal - .2, .45), false, 30); tag('i suoli tipici', 540, 420, pop(t, S.soils + .2, .45), false, 34); }
function shLevels(t) { bgPaper(t, .12); const kd = pop(t, S.levels + .03, .45); if (kd > 0) disc(540, 900, 380 * Math.min(kd, 1.05), { bg: '#efe2c8', ring: K.gold }); tag('tre livelli', 540, 420, pop(t, S.levels + .15, .45), true, 38);
  [[T.ann, 'Annata', 270, .8, '#c9a43c'], [T.ris, 'Riserva', 540, .95, '#9a1c34'], [T.gs, 'Gran Selezione', 810, 1.1, '#5a1a40']].forEach(([tt, n, x, sc, cap], i) => { bottleC(x, 1000 - i * 30, sc, pop(t, i ? tt - .4 : S.levels + .1, .45), cap); tag(n, x, 1290, pop(t, tt - .2, .45), i === 2, 30); }); }
function shGransel(t) { bgPaper(t, .12); const kd = pop(t, S.gransel + .03, .45); if (kd > 0) disc(320, 820, 240 * Math.min(kd, 1.05), { bg: '#e8d0dc', ring: '#5a1a40' }); bottleC(320, 820, 1.05, pop(t, S.gransel + .08, .45), '#5a1a40');
  tag('Gran Selezione', 320, 1100, pop(t, S.gransel + .2, .45), true, 36); calendarPage(800, 560, .45, pop(t, T.m30 - .35, .45), '≥ 30', 'mesi'); barrelS(800, 920, .7, pop(t, T.m30 - .2, .45));
  estate(700, 1260, .8, pop(t, T.ten - .5, .45)); tag('solo uve della tenuta', 640, 1420, pop(t, T.ten - .3, .45), false, 32); }
function shUga(t) { sea(false); if (!CH) return; const M = CH.tc, [zx, zy] = M.pt.cc, s = 2.4, cx = zx, cy = zy + 40;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Firenze', '#ecd6a4', '#6a4518', 2.5], ['ITA/Siena', '#ecd6a4', '#6a4518', 2.5], ['cc', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.95)', 4]]);
  UGA.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); const k = pop(t, T.u11 - .4 + i * .06, .35), hi = n === 'panzano' ? pop(t, T.pan - .3, .45) : n === 'lamole' ? pop(t, T.lam - .3, .45) : 0; disc(x, y, (14 + 8 * Math.min(1, hi)) * Math.min(1.05, k), { bg: hi > 0 ? K.wine : '#c9a43c', ring: K.foam }); });
  let [x, y] = mapAt(M, 'panzano', s, cx, cy); tag('Panzano', x - 160, y + 10, pop(t, T.pan - .2, .45), true, 34); [x, y] = mapAt(M, 'lamole', s, cx, cy); tag('Lamole', x + 140, y - 10, pop(t, T.lam - .2, .45), true, 34);
  bigCard(540, 420, 860, 200, pop(t, S.uga + .02, .45)); bigNum('11 UGA', 540, 400, 84, pop(t, Math.min(T.u11 - .35, S.uga + .1), .45)); tag('unità geografiche aggiuntive', 540, 490, pop(t, T.u11, .45), false, 28);
  tag('in etichetta', 540, 1430, pop(t, T.eti - .2, .45), false, 32); vignette(); }
function shPay(t) { tuscan(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.today - .05, shToday, 0, 0], [S.sangiovese - .05, shSangiovese, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.levels - .05, shLevels, 0, 1], [S.gransel - .05, shGransel, 0, 1],
  [S.uga - .05, shUga, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
