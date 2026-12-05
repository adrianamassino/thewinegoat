/* Reel "Marzemino: the wine in Don Giovanni" (Dec 2026) — uses kit.js, uses art.js. In Mozart's Don Giovanni (1787, libretto by Lorenzo
   Da Ponte) the title character calls for a glass just before going to hell: "Versa il vino! Eccellente Marzimino!"; Marzemino grows mainly
   around Isera, in the south of Trentino, and also in Lombardy, Veneto and Friuli; DNA profiling found a parent-offspring relationship with
   Marzemina bianca, Refosco dal Peduncolo Rosso and Teroldego; dark colour, plummy, lively acidity; some sweet passito wines are made in
   northern Italy (Wikipedia, "Marzemino"). Isera is the centre of Marzemino production in the Vallagarina; intense colour, violet aromas
   (Visit Trentino, "On the trail of Marzemino"). Maps from Natural Earth (public domain; the Vallagarina area is approximate); everything
   else is drawn (no portraits). */
'use strict';
kitScenes(['hook', 'opera', 'inferno', 'y1787', 'where', 'also', 'dna', 'style', 'passito', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/marzeminomap.js']]);
let ZM = null; KIT.after = () => { ZM = mapP(window.MARZEMINOMAP); };
const T = {
  cmp: wordT(LI('hook'), 'compare', .3), don: wordT(LI('hook'), 'don', .45), moz: wordT(LI('hook'), 'mozart', .7), mar: wordT(LI('hook'), 'marzemino', .97),
  fin: wordT(LI('opera'), 'finale', .15), chi: wordT(LI('opera'), 'chiede', .4), ver: wordT(LI('opera'), 'versa', .55), mzi: wordT(LI('opera'), 'marzimino', .97),
  dop: wordT(LI('inferno'), 'dopo', .2), inf: wordT(LI('inferno'), 'allinferno', .97),
  y87: wordT(LI('y1787'), '1787', .3), lib: wordT(LI('y1787'), 'libretto', .6), dap: wordT(LI('y1787'), 'ponte', .97),
  val: wordT(LI('where'), 'vallagarina', .55), tre: wordT(LI('where'), 'trentino', .97),
  lom: wordT(LI('also'), 'lombardia', .4), ven: wordT(LI('also'), 'veneto', .65), fri: wordT(LI('also'), 'friuli', .97),
  dna: wordT(LI('dna'), 'dna', .1), gen: wordT(LI('dna'), 'genitore', .3), ter: wordT(LI('dna'), 'teroldego', .6), ref: wordT(LI('dna'), 'refosco', .75),
  col: wordT(LI('style'), 'colore', .2), pru: wordT(LI('style'), 'prugna', .45), vio: wordT(LI('style'), 'violetta', .6), aci: wordT(LI('style'), 'unacidità', .8),
  nor: wordT(LI('passito'), 'nord', .45), pas: wordT(LI('passito'), 'passito', .85),
  p2: wordT(LI('pay'), 'entrato', .45),
};
const MZ = ['#4a1a4a', '#16061a'], RUBY = ['#7a1040', '#2a0418'];
/* ---------- drawings ---------- */
function mbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, MZ, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function curtains(t, k, dim = 0) {   // theatre drapes at the sides and a scalloped valance on top
  if (k <= 0) return; const w = 210 * Math.min(1, k); c.save();
  for (const side of [0, 1]) { c.save(); if (side) { c.translate(W, 0); c.scale(-1, 1); } const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#5a0a18'); g.addColorStop(.6, '#9a1a30'); g.addColorStop(1, '#7a1224'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.bezierCurveTo(w * .62, 640, w * 1.12, 1120, w * .5, 1700); c.lineTo(0, 1720); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,0,8,.35)'; c.lineWidth = 10; for (let i = 1; i < 4; i++) { const x = w * i / 4.2; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x * .7, 640, x * 1.1, 1120, x * .55, 1690); c.stroke(); }
    c.fillStyle = K.gold; c.beginPath(); c.arc(w * .82, 980, 16, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = '#8a1428'; c.fillRect(0, 0, W, 120 * Math.min(1, k)); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(60 + i * 120, 120 * Math.min(1, k), 62, 0, Math.PI); c.fill(); }
  c.strokeStyle = K.gold; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 9; i++) c.arc(60 + i * 120, 120 * Math.min(1, k), 62, 0, Math.PI); c.stroke();
  if (dim) { c.fillStyle = `rgba(10,0,4,${dim})`; c.fillRect(0, 0, W, H); } c.restore(); }
function note(x, y, s, a, col = K.wine) { c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = a; c.fillStyle = col; c.strokeStyle = col; c.beginPath(); c.ellipse(0, 0, 20, 14, -.4, 0, 7); c.fill();
  c.lineWidth = 6; c.beginPath(); c.moveTo(17, -6); c.lineTo(17, -90); c.stroke(); c.beginPath(); c.moveTo(17, -90); c.quadraticCurveTo(52, -66, 40, -34); c.stroke(); c.restore(); }
function notes(t, k, col, top = 550) { if (k <= 0) return; for (let i = 0; i < 6; i++) { const u = (t * .25 + rnd(i)) % 1, x = 260 + rnd(i + 3) * 560 + Math.sin(t * 1.5 + i) * 20, y = 1250 - u * (1250 - top); note(x, y, .8 + rnd(i + 7) * .5, Math.min(1, k) * Math.sin(u * Math.PI), col); } }
function flames(k, t) { if (k <= 0) return; c.save(); const top = 1500 - 330 * k; [['#7a1a0a', 0], ['#c8441a', 60], ['#f0a030', 130]].forEach(([col, off], j) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 40) { const h = (top + off) + Math.sin(x / 70 + t * (5 + j) + j) * 40 + Math.sin(x / 31 - t * 7) * 22; c.lineTo(x, h); } c.lineTo(W, H); c.closePath(); c.fill(); }); c.restore(); }
function parchment(x, y, w, h, k, rot = -.03) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,80,30,.35)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = -h / 2 + 80 + i * 52; c.beginPath(); c.moveTo(-w / 2 + 50, yy); c.lineTo(w / 2 - 50 - (i % 3) * 40, yy); c.stroke(); } c.restore(); }
function quill(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(.6); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(0, -200); c.quadraticCurveTo(70, -60, 6, 120); c.quadraticCurveTo(-50, -60, 0, -200); c.fill();
  c.strokeStyle = '#b8a888'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -190); c.lineTo(4, 170); c.stroke(); c.strokeStyle = '#33240f'; c.lineWidth = 6; c.beginPath(); c.moveTo(4, 150); c.lineTo(6, 190); c.stroke(); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-160, -125, 320, 250, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .34, MZ, 0, n); fitTxt(lab, 0, 84, 40, 280, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function link(x1, y1, x2, y2, k) { if (k <= 0) return; c.save(); c.strokeStyle = K.bronze; c.lineWidth = 6; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, Math.min(1, k)), lerp(y1, y2, Math.min(1, k))); c.stroke(); c.restore(); }
function crate(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b07a42'; rr(-200, 0, 400, 110, 14); c.fill(); c.strokeStyle = '#7a5232'; c.lineWidth = 6; [30, 70].forEach((yy) => { c.beginPath(); c.moveTo(-200, yy); c.lineTo(200, yy); c.stroke(); }); c.restore();
  [-120, 0, 120].forEach((a, i) => mbunch(x + a * s, y - 40 * s, .42 * s, k, t, i + 2)); }
function stageLight(a) { c.save(); const g = c.createRadialGradient(540, 1280, 20, 540, 1280, 420); g.addColorStop(0, `rgba(255,236,180,${.55 * a})`); g.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(540, 1280, 420, 120, 0, 0, 7); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 380, pop(t, .15, .5), false, 92); stageLight(seg(t, .3, .9));
  glass(540, 1160, .9 * Math.min(1.05, pop(t, .4, .5)), RUBY[0], RUBY[1], .6, t); notes(t, seg(t, T.don - .4, T.don + .3)); }
function shOpera(t) { bgPaper(t, .1); curtains(t, 1); stageLight(1); c.save(); c.translate(540, 1100); c.rotate(-.12 * io(seg(t, T.chi - .3, T.ver))); glass(0, 0, .95, RUBY[0], RUBY[1], .6, t); c.restore();
  notes(t, 1); tag(TX.quote, 540, 560, pop(t, T.ver - .35, .45), true, 40); }
function shInferno(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a080c'); g.addColorStop(1, '#3a0c10'); c.fillStyle = g; c.fillRect(0, 0, W, H); curtains(t, 1, .45);
  c.save(); c.translate(540, 920); c.rotate(.25 * io(seg(t, S.inferno, T.inf))); glass(0, 0, .85, RUBY[0], RUBY[1], .6, t); c.restore(); flames(io(seg(t, S.inferno + .1, T.inf + .2)), t); c.save(); c.globalAlpha = .72; c.fillStyle = '#1a080c'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore();   // a dark plate keeps the captions readable over the flames
  tag(TX.inferno, 540, 470, pop(t, S.inferno + .1, .45), false, 44); }
function shY1787(t) { bgPaper(t, .14); calendarPage(300, 620, .6, pop(t, S.y1787 + .05, .45), '1787', ''); parchment(680, 1060, 540, 560, pop(t, T.lib - .45, .45), .04); quill(860, 1000, .9, pop(t, T.lib - .3, .45));
  notes(t, seg(t, S.y1787, S.y1787 + .6) * (1 - seg(t, T.lib - .5, T.lib)), K.bronze); tag(TX.y1787, 540, 1460, pop(t, T.dap - .6, .45), true, 42); }
function shWhere(t) { sea(false); if (!ZM) return; const M = ZM.tn, [cx, cy, s] = camEase([[0, 500, 503, 1.0], [T.val - .5, 440, 600, 1.45]], t), kv = seg(t, T.val - .4, T.val + .1);
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA/Bozen', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Verona', null, 'rgba(138,106,58,.6)', 1.5],
    ['ITA/Vicenza', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Brescia', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Trento', 'rgba(201,166,70,.25)', K.wine, 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Adige || [], .9, s, 7); if (kv > 0) { c.globalAlpha = .45 * kv; c.fillStyle = K.wine; c.beginPath(); c.ellipse(418, 585, 48, 150, .12, 0, 7); c.fill(); } c.restore();
  const [tx, ty] = mapAt(M, 'trento', s, cx, cy); disc(tx, ty, 11, { fill: K.bronze }); tag('Trento', tx + 80, ty, 1, false, 32);
  const [x, y] = mapAt(M, 'isera', s, cx, cy), k = pop(t, T.val + .1, .45); if (k > 0) { pin(x, y, k); tag(TX.isera, x - 110, y - 40, k, true, 34); }
  tag(TX.where, 540, 1470, pop(t, T.val - .25, .45), true, 46); vignette(); }
function shAlso(t) { sea(false); if (!ZM) return; const M = ZM.ni, s = 1.0, cx = 500, cy = 335, a = (w) => seg(t, w - .4, w);
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['FRA', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['LIE', K.land2, '#b49a6c', 1],
    ['ITA', K.land, '#8a6a3a', 2], ...['Piemonte', 'Liguria', 'Emilia-Romagna', 'Toscana'].map((r) => ['ITA:' + r, null, 'rgba(138,106,58,.5)', 1.5]),
    ['ITA:Trentino-Alto Adige', 'rgba(140,42,79,.45)', K.wine, 2.5], ['ITA:Lombardia', `rgba(201,166,70,${.08 + .4 * a(T.lom)})`, '#8a6a3a', 2], ['ITA:Veneto', `rgba(201,166,70,${.08 + .4 * a(T.ven)})`, '#8a6a3a', 2],
    ['ITA:Friuli-Venezia Giulia', `rgba(201,166,70,${.08 + .4 * a(T.fri)})`, '#8a6a3a', 2]]);
  const [x, y] = mapAt(M, 'isera', s, cx, cy); pin(x, y, 1); tag(TX.also, 540, 1470, pop(t, T.lom - .3, .45), true, 44); vignette(); }
function shDna(t) { bgPaper(t, .1); const kh = pop(t, S.dna + .05, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh) * .9; helix(900, 640, 1.2, t); c.restore(); }
  card(540, 650, TX.a1, pop(t, S.dna + .05, .45), t, true, 4); link(540, 780, 290, 1020, seg(t, T.ter - .6, T.ter)); link(540, 780, 790, 1020, seg(t, T.ref - .6, T.ref));
  card(290, 1150, 'Teroldego', pop(t, T.ter - .35, .45), t, false, 3); card(790, 1150, 'Refosco', pop(t, T.ref - .35, .45), t, false, 2); tag(TX.dna, 540, 1440, pop(t, T.gen - .3, .45), true, 44); }
function shStyle(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.style + .05, .45)), RUBY[0], RUBY[1], .6, t);
  aromaDisc('plum', 790, 700, pop(t, T.pru - .45, .45), null, { r: 115 }); aromaDisc('violet', 790, 1000, pop(t, T.vio - .45, .45), null, { r: 105 });
  tag(TX.style, 540, 470, pop(t, T.col - .3, .45), true, 42); tag(TX.acid, 790, 1240, pop(t, T.aci - .3, .45), false, 36); }
function shPassito(t) { bgPaper(t, .16); crate(370, 1050, 1.0, pop(t, S.passito + .05, .45), t); bottleB(820, 1130, .85, pop(t, T.pas - .55, .45), { glass: '#3a0a1a', label: '#f2e6c8', band: K.gold });
  tag(TX.passito, 540, 470, pop(t, T.pas - .35, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RUBY[0], RUBY[1], .6, t); notes(t, .8, K.goldL, 860);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.opera - .05, shOpera, 0, 1], [S.inferno - .05, shInferno, 1, 0], [S.y1787 - .05, shY1787, 0, 1], [S.where - .05, shWhere, 0, 0], [S.also - .05, shAlso, 0, 0],
  [S.dna - .05, shDna, 0, 1], [S.style - .05, shStyle, 0, 1], [S.passito - .05, shPassito, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
