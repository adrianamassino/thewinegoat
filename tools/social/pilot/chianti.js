/* Reel "Chianti Classico: soils, levels and UGA" (Dec 2026) — uses kit.js, uses art.js. Chianti Classico has three quality levels, with Gran
   Selezione at the top; the zone lies between Florence and Siena, about 70,000 ha of territory (Consorzio Chianti Classico: UGA page); galestro
   (clay schist that crumbles) and alberese (limestone); minimum ageing: Annata 12 months, Riserva 24, Gran Selezione 30, the last only from
   estate-grown grapes; 11 additional geographical units (UGA) for Gran Selezione labels, such as Panzano and Lamole (winewithseth: Chianti
   Classico DOCG; Consorzio; Dec 2026). The 1716 boundaries and the black rooster legend are in an earlier reel, so they are left out here. Maps
   from Natural Earth (public domain); the outline of the zone is drawn by hand (approximate) and the UGA are shown only as the villages they are
   named after; no trademarks or emblems (no black rooster), no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'where', 'soils', 'aging', 'estate', 'uga', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/chiantimap.js']]);
let CH = null; KIT.after = () => { CH = mapP(window.CHIANTIMAP); };
const T = {
  tre: wordT(LI('hook'), 'tre', .25), liv: wordT(LI('hook'), 'livelli', .35), ver: wordT(LI('hook'), 'vertice', .7), gs: wordT(LI('hook'), 'gran', .85),
  fir: wordT(LI('where'), 'firenze', .3), sie: wordT(LI('where'), 'siena', .45), ha: wordT(LI('where'), '70000', .85),
  gal: wordT(LI('soils'), 'galestro', .3), sbr: wordT(LI('soils'), 'sbriciola', .5), alb: wordT(LI('soils'), 'alberese', .7), cal: wordT(LI('soils'), 'calcare', .9),
  ann: wordT(LI('aging'), 'lannata', .05), m12: wordT(LI('aging'), '12', .3), ris: wordT(LI('aging'), 'riserva', .45), m24: wordT(LI('aging'), '24', .6), gs2: wordT(LI('aging'), 'gran', .75), m30: wordT(LI('aging'), '30', .97),
  ten: wordT(LI('estate'), 'tenuta', .95), sol: wordT(LI('estate'), 'solo', .6),
  eti: wordT(LI('uga'), 'etichetta', .1), u11: wordT(LI('uga'), '11', .35), pan: wordT(LI('uga'), 'panzano', .8), lam: wordT(LI('uga'), 'lamole', .95),
  p2: wordT(LI('pay'), 'gran', .5),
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
function tier(y, w, h, label, k, hi) { if (k <= 0) return; c.save(); c.translate(540, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = hi ? K.wine : '#f3e6c8'; c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2 + 60, -h / 2); c.lineTo(w / 2 - 60, -h / 2); c.lineTo(w / 2, h / 2); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 5; c.stroke();
  fitTxt(label, 0, 4, 54, w - 160, { serif: true, w: 800, col: hi ? '#f3d488' : K.ink }); c.restore(); }
function shHook(t) { tuscan(t, false); tier(1330, 860, 150, 'Annata', pop(t, .05, .45)); tier(1170, 660, 150, 'Riserva', pop(t, Math.min(T.liv - .2, .6), .45)); tier(1010, 460, 150, 'Gran Selezione', pop(t, T.ver - .3, .45), true);
  if (pop(t, T.gs - .2, .45) > 0) crown(540, 860, .42, pop(t, T.gs - .2, .45), t); tag('tre livelli di qualità', 540, 720, pop(t, T.tre - .2, .45) * (1 - io(seg(t, T.ver - .5, T.ver - .1))), true, 34);
  fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!CH) return; const M = CH.tc, [zx, zy] = M.pt.cc, s = 1.6, cx = zx, cy = zy - 30;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Firenze', '#ecd6a4', '#6a4518', 2.5], ['ITA/Siena', '#ecd6a4', '#6a4518', 2.5], ['ITA/Arezzo', K.land2, '#8a6a3a', 2], ['cc', 'rgba(140,42,79,.55)', 'rgba(94,18,48,.95)', 4]]);
  let [x, y] = mapAt(M, 'cc', s, cx, cy); tag('Chianti Classico', x, y, pop(t, S.where + .05, .45), true, 40);
  [x, y] = mapAt(M, 'firenze', s, cx, cy); disc(x, y, 18 * pop(t, T.fir - .3, .45), { bg: K.ink, ring: K.foam }); tag('Firenze', x + 140, y - 10, pop(t, T.fir - .2, .45), false, 34);
  [x, y] = mapAt(M, 'siena', s, cx, cy); disc(x, y, 18 * pop(t, T.sie - .3, .45), { bg: K.ink, ring: K.foam }); tag('Siena', x + 120, y + 10, pop(t, T.sie - .2, .45), false, 34);
  bigCard(540, 1380, 700, 150, pop(t, T.ha - .45, .45)); bigNum('≈ 70.000 ettari', 540, 1380, 76, pop(t, T.ha - .35, .45)); vignette(); }
function shSoils(t) { bgPaper(t, .12); const kd = pop(t, S.soils + .03, .45); if (kd > 0) disc(300, 760, 250 * Math.min(kd, 1.05), { bg: '#e6dccb', ring: '#8a7a68' });
  galestro(300, 760, 1.1, pop(t, S.soils + .1, .45), io(seg(t, T.sbr - .4, T.sbr + 1.2)), t); tag('galestro', 300, 1050, pop(t, T.gal - .2, .45), true, 40); tag('si sbriciola', 300, 1130, pop(t, T.sbr - .2, .45), false, 30);
  if (pop(t, T.alb - .5, .45) > 0) disc(790, 900, 240 * Math.min(pop(t, T.alb - .5, .45), 1.05), { bg: '#f2ecdc', ring: '#b8ae8e' }); alberese(790, 900, 1.05, pop(t, T.alb - .4, .45));
  tag('alberese', 790, 1180, pop(t, T.alb - .2, .45), true, 40); tag('calcare duro', 790, 1260, pop(t, T.cal - .2, .45), false, 30); tag('i suoli tipici', 540, 420, pop(t, S.soils + .2, .45), false, 34); }
function monthBar(y, months, label, k, hi) { if (k <= 0) return; const w = 640 * months / 30 * Math.min(1, k); c.save(); c.fillStyle = hi ? K.wine : '#c9a43c'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 12; rr(300, y - 40, Math.max(w, 1), 80, 40); c.fill(); c.restore();
  txt(label, 160, y + 2, 34, { w: 800, col: K.ink }); if (k > .6) txt(months + ' mesi', 300 + w - 90, y + 2, 30, { w: 800, col: K.foam }); }
function shAging(t) { bgPaper(t, .12); const kc = pop(t, S.aging + .03, .45); calendarPage(540, 520, .45, kc, 'mesi', 'almeno'); barrelS(860, 560, .5, kc);
  monthBar(860, 12, 'Annata', io(seg(t, T.m12 - .4, T.m12 + .3))); monthBar(1020, 24, 'Riserva', io(seg(t, T.m24 - .4, T.m24 + .3))); monthBar(1180, 30, 'Gran Sel.', io(seg(t, T.m30 - .4, T.m30 + .3)), true);
  tag('invecchiamento minimo', 540, 1380, pop(t, T.ann - .1, .45), false, 32); }
function shEstate(t) { bgPaper(t, .12); const kd = pop(t, S.estate + .03, .45); if (kd > 0) disc(320, 800, 240 * Math.min(kd, 1.05), { bg: '#e8d0dc', ring: '#5a1a40' }); bottleC(320, 800, 1.05, pop(t, S.estate + .08, .45), '#5a1a40');
  tag('Gran Selezione', 320, 1080, pop(t, S.estate + .2, .45), true, 36); estate(760, 860, 1.05, pop(t, T.sol - .4, .45)); tag('solo uve della propria tenuta', 600, 1300, pop(t, T.ten - .4, .45), false, 32); }
function shUga(t) { sea(false); if (!CH) return; const M = CH.tc, [zx, zy] = M.pt.cc, s = 2.4, cx = zx, cy = zy + 40;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Firenze', '#ecd6a4', '#6a4518', 2.5], ['ITA/Siena', '#ecd6a4', '#6a4518', 2.5], ['cc', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.95)', 4]]);
  UGA.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); const k = pop(t, T.u11 - .4 + i * .06, .35), hi = n === 'panzano' ? pop(t, T.pan - .3, .45) : n === 'lamole' ? pop(t, T.lam - .3, .45) : 0; disc(x, y, (14 + 8 * Math.min(1, hi)) * Math.min(1.05, k), { bg: hi > 0 ? K.wine : '#c9a43c', ring: K.foam }); });
  let [x, y] = mapAt(M, 'panzano', s, cx, cy); tag('Panzano', x - 160, y + 10, pop(t, T.pan - .2, .45), true, 34); [x, y] = mapAt(M, 'lamole', s, cx, cy); tag('Lamole', x + 140, y - 10, pop(t, T.lam - .2, .45), true, 34);
  bigCard(540, 420, 860, 200, pop(t, S.uga + .02, .45)); bigNum('11 UGA', 540, 400, 84, pop(t, Math.min(T.u11 - .35, S.uga + .1), .45)); tag('unità geografiche aggiuntive', 540, 490, pop(t, T.u11, .45), false, 28);
  tag('in etichetta', 540, 1430, pop(t, T.eti - .2, .45), false, 32); vignette(); }
function shPay(t) { tuscan(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.soils - .05, shSoils, 0, 1], [S.aging - .05, shAging, 0, 1], [S.estate - .05, shEstate, 0, 1],
  [S.uga - .05, shUga, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
