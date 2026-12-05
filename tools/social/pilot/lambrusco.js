/* Reel "Lambrusco: the red with bubbles" (Dec 2026) — uses kit.js, uses art.js. Lambrusco comes mainly from Emilia (provinces of
   Modena, Reggio Emilia and Parma) and partly from the province of Mantua; the name comes from the Latin labrusca, the wild vine growing
   at the edges of fields; Lambrusco is not a single variety but a name shared by several; Sorbara is the palest, close to pink, very
   fresh; Grasparossa di Castelvetro has an intense ruby colour and more tannin; Salamino di Santa Croce smells of red fruit and roses;
   dry, medium-sweet (amabile) or sweet (UNIMORE Lexi-Term, "Lambrusco wine"; Italia.it, "Lambrusco"; wein.plus, "Lambrusco").
   Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'name', 'many', 'sorbara', 'grasp', 'salamino', 'styles', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp'], ['map', 'tools/social/pilot/lambruscomap.js']]);
let LM = null; KIT.after = () => { LM = mapP(window.LAMBRUSCOMAP); };
const T = {
  bol: wordT(LI('hook'), 'bollicine', .45), lam: wordT(LI('hook'), 'lambrusco', .95),
  emi: wordT(LI('where'), 'dallemilia', .2), mod: wordT(LI('where'), 'modena', .35), reg: wordT(LI('where'), 'reggio', .45), par: wordT(LI('where'), 'parma', .6), man: wordT(LI('where'), 'mantova', .97),
  lab: wordT(LI('name'), 'labrusca', .35), sel: wordT(LI('name'), 'selvatica', .55), mar: wordT(LI('name'), 'margini', .85),
  sol: wordT(LI('many'), 'sola', .3), div: wordT(LI('many'), 'diverse', .9),
  sor: wordT(LI('sorbara'), 'sorbara', .3), chi: wordT(LI('sorbara'), 'chiaro', .5), ros: wordT(LI('sorbara'), 'rosato', .7), fre: wordT(LI('sorbara'), 'fresco', .97),
  gra: wordT(LI('grasp'), 'grasparossa', .15), scu: wordT(LI('grasp'), 'scuro', .6), tan: wordT(LI('grasp'), 'tannino', .97),
  sal: wordT(LI('salamino'), 'salamino', .15), fru: wordT(LI('salamino'), 'frutti', .7), rsa: wordT(LI('salamino'), 'rosa', .97),
  sec: wordT(LI('styles'), 'secco', .4), ama: wordT(LI('styles'), 'amabile', .7), dol: wordT(LI('styles'), 'dolce', .97),
  sau: wordT(LI('food'), 'salumi', .25), ric: wordT(LI('food'), 'ricchi', .4), bo2: wordT(LI('food'), 'bollicine', .6), pul: wordT(LI('food'), 'puliscono', .85),
  p2: wordT(LI('pay'), 'da', .6),
};
const SORB = ['#ef8aa0', '#c4405e'], GRAS = ['#5e0f36', '#240314'], SALA = ['#b52446', '#64091f'], FOAM = '#f4b7c6';
/* ---------- drawings ---------- */
function bubble(x, y, r, a = 1) { if (a <= 0 || r <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = Math.max(2, r * .22);
  c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.restore(); }
function fizzGlass(x, y, s, cols, t, k = 1, foam = FOAM) {   // a glass of sparkling red: rising bubbles and a pink foam on top
  if (k <= 0) return; const z = s * Math.min(k, 1.05); glass(x, y, z, cols[0], cols[1], .62, t);
  c.save(); c.translate(x, y); c.scale(z, z); c.beginPath(); c.moveTo(-110, -230); c.bezierCurveTo(-128, -60, -86, 40, 0, 52); c.bezierCurveTo(86, 40, 128, -60, 110, -230); c.closePath(); c.clip();
  for (let i = 0; i < 16; i++) { const ph = (t * (.35 + rnd(i) * .3) + rnd(i + 9)) % 1; bubble(-60 + rnd(i + 3) * 120, lerp(36, -30, ph), 3 + rnd(i + 5) * 3.5, .8 * (1 - ph * .5)); }
  c.fillStyle = foam; for (let i = 0; i < 11; i++) { c.beginPath(); c.arc(-96 + i * 19, -42 + Math.sin(t * 3 + i) * 2 - (i % 2) * 5, 12, 0, 7); c.fill(); } c.restore(); }
function bunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, cols, Math.sin(t + n) * .04, n); c.restore(); }
function field(t, k) {   // the edge of a field: a ploughed strip, a hedge and a wild vine climbing it
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, 760, 0, 1500); g.addColorStop(0, '#d9c9a0'); g.addColorStop(1, '#c2ab78'); c.fillStyle = g; rr(90, 780, 900, 700, 40); c.fill();
  c.strokeStyle = 'rgba(122,83,32,.35)'; c.lineWidth = 6; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(130 + i * 100, 1460); c.quadraticCurveTo(300 + i * 70, 1100, 520 + i * 40, 1000); c.stroke(); }
  c.fillStyle = '#5f8a3a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(140 + i * 60, 830 + Math.sin(i * 1.7) * 14, 46 + rnd(i) * 16, 0, 7); c.fill(); }
  c.restore(); }
function wildVine(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; const u = Math.min(1, k);
  c.beginPath(); for (let i = 0; i <= 40 * u; i++) { const a = i / 40; c.lineTo(-300 + a * 600, -40 * Math.sin(a * 9) - a * 60); } c.stroke(); c.restore();
  [[-220, -10, .55, .3], [-80, -50, .5, -.5], [60, -40, .6, .4], [200, -110, .5, -.3]].forEach(([a, b, z, r], i) => { if (u > (i + 1) / 5) vineLeaf(x + a * s, y + b * s, z * s, 0, r); });
  if (u > .7) bunch(x + 130 * s, y + 40 * s, .45 * s, seg(k, .7, 1) * 1.5, ['#5a3a6a', '#1e0c26'], t, 2); }
function sugarRow(x, y, n, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); if (n) cubes(x, y, 1.1, n); else { c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 6; c.setLineDash([14, 10]); rr(x - 30, y - 30, 60, 60, 10); c.stroke(); c.setLineDash([]); } c.restore(); }
function board(x, y, s, k, t) {   // a cutting board with salumi: salame slices, a fold of ham, a piece of cheese
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.fillStyle = '#b07a44'; rr(-300, -120, 600, 240, 40); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#9a6a38'; rr(280, -26, 90, 52, 26); c.fill();
  [[-190, -20], [-110, 30], [-40, -30]].forEach(([a, b]) => { c.fillStyle = '#a8283a'; c.beginPath(); c.arc(a, b, 58, 0, 7); c.fill(); c.fillStyle = '#f0d8d0'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(a - 34 + rnd(i + a) * 68, b - 34 + rnd(i + b) * 68, 6, 0, 7); c.fill(); } });
  c.fillStyle = '#e8909a'; c.beginPath(); c.moveTo(40, -70); c.quadraticCurveTo(160, -110, 220, -30); c.quadraticCurveTo(170, 60, 60, 60); c.quadraticCurveTo(110, 0, 40, -70); c.fill(); c.strokeStyle = '#f8e6e0'; c.lineWidth = 8; c.stroke();
  c.restore(); }
function emiliaMap(t, cm, hl) { if (!LM) return null; const M = LM.em, [cx, cy, s] = cm;
  const lay = [['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Emilia-Romagna', '#efe0bd', 'rgba(138,106,58,.5)', 1.5], ['ITA:Lombardia', K.land2, 'rgba(138,106,58,.5)', 1.5]];
  ['Parma', 'Reggio Emilia', 'Modena', 'Mantova'].forEach((p) => { const k = hl[p] || 0; lay.push(['ITA/' + p, k > 0 ? `rgba(196,64,94,${.45 * Math.min(1, k)})` : null, 'rgba(138,106,58,.6)', 1.5]); });
  drawMap(M, s, cx, cy, lay); c.save(); cam(cx, cy, s); riverLine(M.riv.Po || [], 1, s, 6); c.restore(); return M; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); fizzGlass(540, 1130, 1.25, SALA, t, pop(t, .35, .5)); sparkle(540, 900, seg(t, T.bol - .3, T.bol + .5), 12, 120); }
function shWhere(t) { sea(false); if (!LM) return; const cm = camEase([[0, 500, 330, 1.02], [T.mod - .5, 470, 300, 1.6]], t);
  const M = emiliaMap(t, cm, { Modena: seg(t, T.mod - .3, T.mod + .3), 'Reggio Emilia': seg(t, T.reg - .3, T.reg + .3), Parma: seg(t, T.par - .3, T.par + .3), Mantova: .5 * seg(t, T.man - .4, T.man + .2) });
  [['modena', 'Modena', T.mod, 50, 62], ['reggio', 'Reggio Emilia', T.reg, 0, 62], ['parma', 'Parma', T.par, -50, 62], ['mantova', 'Mantova', T.man, 0, -72]].forEach(([p, n, a, dx, dy]) => { const [x, y] = mapAt(M, p, cm[2], cm[0], cm[1]); const k = pop(t, a - .3, .45); pin(x, y, k); tag(n, x + dx, y + dy, k, false, 34); });
  vignette(); }
function shName(t) { bgPaper(t, .1); field(t, pop(t, S.name + .05, .45)); wildVine(540, 1150, 1.2, seg(t, T.sel - .6, T.mar + .3), t);
  const k = pop(t, T.lab - .3, .45); if (k > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('labrusca', 0, 0, 120, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.latin, 540, 690, pop(t, T.sel - .2, .45), true, 40); }
function shMany(t) { bgPaper(t, .1); const k = pop(t, S.many + .05, .45); if (k > 0) { c.save(); c.translate(540, 540); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('Lambrusco', 0, 0, 110, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const B = [SORB, ['#8a2a4a', '#3a0a1e'], SALA, GRAS, ['#6a2a5a', '#2a0a24']]; B.forEach((cl, i) => { const x = 150 + i * 195, kk = pop(t, T.sol - .2 + i * .14, .4); bunch(x, 1060 + (i % 2) * 70, .62, kk, cl, t, i + 2);
    if (kk > 0) { c.save(); c.globalAlpha = Math.min(1, kk); c.strokeStyle = 'rgba(122,83,32,.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(540, 620); c.lineTo(x, 900 + (i % 2) * 70); c.stroke(); c.restore(); } });
  tag(TX.many, 540, 1380, pop(t, T.div - .4, .45), true, 42); }
function shSorbara(t) { bgPaper(t, .1); fizzGlass(540, 1120, 1.15, SORB, t, pop(t, S.sorbara + .05, .45)); tag(TX.sorbara, 540, 470, pop(t, T.sor - .3, .45), true, 46);
  }
function meterV(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 44, y - h, 88, h, 44); c.fill(); c.fillStyle = col; const hh = Math.max(88, h * v * Math.min(1, k)); rr(x - 44, y - hh, 88, hh, 44); c.fill(); c.restore(); if (lab) tag(lab, x, y + 60, k, false, 34); }
function shGrasp(t) { bgPaper(t, .1); fizzGlass(380, 1120, 1.15, GRAS, t, pop(t, S.grasp + .05, .45), '#c88aa8'); tag(TX.grasp, 540, 470, pop(t, T.gra - .2, .45), true, 44);
  meterV(840, 1300, 560, .85 * io(seg(t, T.tan - .6, T.tan + .2)), pop(t, T.scu - .2, .45), '#5e0f36', TX.tan); }
function shSalamino(t) { bgPaper(t, .1); fizzGlass(330, 1140, 1.1, SALA, t, pop(t, S.salamino + .05, .45)); tag(TX.salamino, 540, 470, pop(t, T.sal - .2, .45), true, 44);
  aromaDisc('cherry', 790, 820, pop(t, T.fru - .4, .45), null, { r: 115 }); aromaDisc('rose', 790, 1130, pop(t, T.rsa - .4, .45), null, { r: 115 }); }
function shStyles(t) { bgPaper(t, .1); const L = TX.styles.split(' · '), A = [T.sec, T.ama, T.dol];
  [0, 1, 3].forEach((n, i) => { const x = 220 + i * 320, k = pop(t, A[i] - .4, .45); if (k <= 0) return; fizzGlass(x, 1100, .72, SALA, t + i, k); sugarRow(x, 700, n, k); tag(L[i], x, 1380, k, true, 42); }); }
function shFood(t) { bgPaper(t, .1); board(520, 1200, 1.15, pop(t, S.food + .05, .45), t); fizzGlass(840, 930, .7, SALA, t, pop(t, T.bo2 - .4, .45)); tag(TX.food, 540, 470, pop(t, T.sau - .2, .45), true, 44);
  const k = seg(t, T.pul - .4, T.pul + .8); if (k > 0) for (let i = 0; i < 4; i++) sparkle(330 + i * 130, 1080 + (i % 2) * 70, (k * 1.3 + i * .15) % 1, 8, 40, '#f4b7c6'); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); fizzGlass(540, 1250, .95, SALA, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.name - .05, shName, 0, 1], [S.many - .05, shMany, 0, 1], [S.sorbara - .05, shSorbara, 0, 1], [S.grasp - .05, shGrasp, 0, 1],
  [S.salamino - .05, shSalamino, 0, 1], [S.styles - .05, shStyles, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
