/* Reel "Vin de paille: the sweet wine born on straw" (Dec 2026) — uses kit.js, uses art.js. Vin de paille du Jura (France): "straw wine";
   Chardonnay, Savagnin and Poulsard; the grapes dry off the vine for at least six weeks, on straw, on racks or hanging; 100 kg of grapes give
   only 15–18 litres of must; a very sweet must, at least 14% vol in the wine; a long ageing with at least 18 months in wood (INAO rules via
   Wine with Seth and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'name', 'grapes', 'drying', 'yield', 'sugar', 'ageing', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp'], ['map', 'tools/social/pilot/vinpaillemap.js']]);
let VP = null; KIT.after = () => { VP = mapP(window.VINPAILLEMAP); };
const T = {
  jur: wordT(LI('hook'), 'jura', .05), dol: wordT(LI('hook'), 'dolce', .35), pag: wordT(LI('hook'), 'paglia', .75), vin: wordT(LI('hook'), 'vin', .9),
  vdp: wordT(LI('name'), 'vino', .65), pg2: wordT(LI('name'), 'paglia', .95),
  cha: wordT(LI('grapes'), 'chardonnay', .3), sav: wordT(LI('grapes'), 'savagnin', .6), pou: wordT(LI('grapes'), 'poulsard', .9),
  sei: wordT(LI('drying'), 'sei', .3), lt: wordT(LI('drying'), 'letti', .55), gra: wordT(LI('drying'), 'graticci', .75), app: wordT(LI('drying'), 'appesa', .95),
  k100: wordT(LI('yield'), '100', .1), l15: wordT(LI('yield'), '1518', .65), mos: wordT(LI('yield'), 'mosto', .95),
  zuc: wordT(LI('sugar'), 'zucchero', .45), g14: wordT(LI('sugar'), '14', .9),
  lun: wordT(LI('ageing'), 'lungo', .3), m18: wordT(LI('ageing'), '18', .65), leg: wordT(LI('ageing'), 'legno', .95),
  p2: wordT(LI('pay'), 'paglia', .9),
};
const CHA = ['#eae49a', '#b0a64a'], SAV = ['#e4e8a0', '#9aaa48'], POU = ['#d8909a', '#8a3a4a'];
/* ---------- drawings ---------- */
function strawBed(x, y, w, h, k, t) {   // a bed of straw: golden stalks in every direction
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#d8b860'; rr(x, y, w, h, 20); c.fill(); c.lineCap = 'round';
  for (let i = 0; i < 140; i++) { const px = x + 10 + rnd(i) * (w - 20), py = y + 8 + rnd(i + 3) * (h - 16), a = (rnd(i + 5) - .5) * 1.2, L = 40 + rnd(i + 7) * 60; c.strokeStyle = ['#f0d880', '#c8a040', '#e8c868'][i % 3]; c.lineWidth = 4;
    c.beginPath(); c.moveTo(px - Math.cos(a) * L / 2, py - Math.sin(a) * L / 2); c.lineTo(px + Math.cos(a) * L / 2, py + Math.sin(a) * L / 2); c.stroke(); } c.restore(); }
function rack(x, y, w, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8a6a44'; c.lineWidth = 10; c.strokeRect(x, y, w, 60); c.lineWidth = 4; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(x + i * w / 8, y); c.lineTo(x + i * w / 8, y + 60); c.stroke(); } c.restore(); }
function shrivel(x, y, s, cols, dry, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (1 - .18 * dry), s * (1 - .18 * dry)); grapes(0, 0, 1, dry > .5 ? ['#c8a050', '#7a5420'] : cols, 0, 3); c.restore(); }
function hanging(x, y, s, k, t, dry) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8a6a44'; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 120, y); c.lineTo(x + 120, y); c.stroke();
  for (let i = 0; i < 3; i++) { const bx = x - 80 + i * 80, sw = Math.sin(t * 1.5 + i) * .05; c.strokeStyle = '#a08860'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, y); c.lineTo(bx, y + 40); c.stroke(); shrivel(bx, y + 90, s, CHA, dry, sw); } c.restore(); }
function crate(x, y, s, k, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); for (let i = 0; i < 5; i++) grapes(-110 + i * 55, -40 - (i % 2) * 20, .3, i % 2 ? CHA : SAV, (i - 2) * .2, i);
  c.fillStyle = '#c89a5a'; rr(-170, -20, 340, 140, 10); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-170, 14 + i * 34); c.lineTo(170, 14 + i * 34); c.stroke(); } txt(label, 0, 60, 48, { serif: true, w: 800, col: K.ink }); c.restore(); }
function jug(x, y, s, k, fill, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); const body = () => { c.beginPath(); c.moveTo(-40, -150); c.lineTo(40, -150); c.lineTo(40, -110); c.quadraticCurveTo(120, -80, 120, 40); c.quadraticCurveTo(120, 150, 0, 150); c.quadraticCurveTo(-120, 150, -120, 40); c.quadraticCurveTo(-120, -80, -40, -110); c.closePath(); };
  c.fillStyle = 'rgba(220,235,240,.6)'; body(); c.fill(); c.save(); body(); c.clip(); c.fillStyle = '#d89a3a'; c.fillRect(-130, 150 - 280 * fill, 260, 300); c.restore(); c.strokeStyle = '#8aa0a8'; c.lineWidth = 6; body(); c.stroke(); txt(label, 0, 210, 48, { serif: true, w: 800, col: K.wine }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!VP) return; const M = VP.vp, [cx, cy, s] = camEase([[0, 520, 600, .85], [T.jur + .3, 420, 640, 1.0]], t);
  drawMap(M, s, cx, cy, [['CHE', '#e2d5b6', '#a89270', 2], ['FRA', K.land2, '#8a6a3a', 2], ['FRA/Jura', K.land, '#8a6a3a', 3]]); const kj = pop(t, T.jur, .45); if (kj > 0) drawMap(M, s, cx, cy, [['FRA/Jura', null, `rgba(184,134,43,${Math.min(1, kj)})`, 7]]);
  let [x, y] = atMap(300, 650, s, cx, cy); tag('Jura', x, y, pop(t, T.jur, .45), true, 40); [x, y] = atMap(900, 380, s, cx, cy); tag('Svizzera', Math.min(x, 920), y, pop(t, T.jur + .3, .45), false, 30);
  strawBed(80, 1250, 920, 280, pop(t, T.pag - .4, .45), t); for (let i = 0; i < 4; i++) shrivel(220 + i * 210, 1330, .42, [CHA, SAV, POU, CHA][i], io(seg(t, T.pag, T.pag + 2)), (i - 1.5) * .3);
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shName(t) { bgPaper(t, .12); strawBed(140, 1050, 800, 220, pop(t, S.name + .05, .45), t); const k = pop(t, S.name + .1, .45);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('vin de paille', 540, 560, 110, { serif: true, w: 800, col: K.ink }); c.restore(); } arrowLine(540, 640, 540, 740, io(seg(t, T.vdp - .5, T.vdp)));
  const kv = pop(t, T.vdp - .2, .45); if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv); txt('«vino di paglia»', 540, 840, 84, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shGrapes(t) { bgPaper(t, .1); [[CHA, 'Chardonnay', T.cha], [SAV, 'Savagnin', T.sav], [POU, 'Poulsard', T.pou]].forEach(([col, n, tt], i) => { const x = 210 + i * 330;
  grapes(x, 820, .62 * Math.min(1.05, pop(t, Math.min(tt - .4, S.grapes + .05 + i * .1), .45)), col, Math.sin(t + i) * .03, i + 2); tag(n, x, 1080, pop(t, tt - .2, .45), true, 34); }); }
function shDrying(t) { bgPaper(t, .12); const dry = io(seg(t, S.drying + .2, T.app + .6)); strawBed(60, 1020, 300, 120, pop(t, S.drying + .05, .45), t); shrivel(210, 1000, .45, CHA, dry, .2);
  tag('paglia', 210, 1220, pop(t, T.lt - .2, .45), true, 32); rack(400, 1040, 280, pop(t, S.drying + .15, .45)); shrivel(540, 1000, .45, SAV, dry, -.1); tag('graticci', 540, 1220, pop(t, T.gra - .2, .45), true, 32);
  hanging(870, 840, .34, pop(t, S.drying + .25, .45), t, dry); tag('appesa', 870, 1220, pop(t, T.app - .3, .45), true, 32);
  const kc = pop(t, T.sei - .2, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(540, 560, 130); txt('6+', 540, 545, 90, { serif: true, w: 800, col: K.wine }); txt('settimane', 540, 610, 28, { w: 800, col: K.bronze }); c.restore(); } }
function shYield(t) { bgPaper(t, .12); crate(300, 960, 1.0, pop(t, S.yield + .05, .45), '100 kg'); arrowLine(520, 960, 640, 960, io(seg(t, T.l15 - .6, T.l15 - .1)));
  jug(800, 920, .95, pop(t, T.l15 - .3, .45), .35 * io(seg(t, T.l15 - .2, T.mos)), '15–18 litri'); }
function shSugar(t) { bgPaper(t, .12); shrivel(300, 760, .8, CHA, 1, 0); c.save(); c.globalAlpha = Math.min(1, pop(t, Math.min(T.zuc - .3, S.sugar + .25), .45)); cubes(760, 780, 1.3, 5); c.restore();
  meterH(140, 1220, 800, 14 / 18 * io(seg(t, T.zuc, T.g14 + .3)), pop(t, S.sugar + .1, .45), '#d89a3a', [[14 / 18, '14°']]); tag('almeno 14 gradi', 540, 1400, pop(t, T.g14 - .2, .45), true, 36); }
function shAgeing(t) { bgPaper(t, .12); barrelS(540, 760, 1.1, pop(t, S.ageing + .05, .45)); meterH(140, 1180, 800, .75 * io(seg(t, T.lun, T.m18 + .4)), pop(t, S.ageing + .15, .45), '#9a6a3a', [[.75, '18 mesi']]);
  tag(TX.ageing, 540, 1400, pop(t, T.leg - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e180e'); g.addColorStop(1, '#3a2c12'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .55; strawBed(60, 1700, 960, 240, 1, t); c.restore();
  glass(540, 1240, .75, '#e0a040', '#b06a1a', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.drying - .05, shDrying, 0, 1], [S.yield - .05, shYield, 0, 1], [S.sugar - .05, shSugar, 0, 1],
  [S.ageing - .05, shAgeing, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
