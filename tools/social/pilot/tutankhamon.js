/* Reel "Wine labels, more than 3,000 years ago" (Dec 2026) — uses kit.js, uses art.js. Tutankhamun's tomb (Valley of the Kings, Egypt)
   held dozens of wine amphorae (36, 26 of them inscribed); the inscriptions give the regnal year, the estate and the head vintner, e.g.
   "Year 5, wine of the estate of Tutankhamun from the Western River, head of vintners Kha'y" (wein.plus, "Tutankhamun"; History Files);
   red wine was confirmed in 2004 through a red-wine marker (wein.plus; Phys.org 2005); white wine residues were identified later, the
   first evidence of white wine in ancient Egypt; a red-wine jar stood by the west wall of the burial chamber and a white-wine one by the
   opposite wall, possibly with a symbolic meaning linked to rebirth that the researchers wanted to test (Science News, "Jarring clues to
   Tut's white wine", 2006). Map from Natural Earth (public domain); no portrait, mask or real object is reproduced: all drawn. */
'use strict';
kitScenes(['hook', 'tomb', 'labels', 'example', 'vintage', 'red', 'white', 'walls', 'meaning', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/tutankhamonmap.js']]);
let EM = null; KIT.after = () => { EM = mapP(window.TUTMAP); };
const T = {
  eti: wordT(LI('hook'), 'etichette', .15), tre: wordT(LI('hook'), 'tremila', .8),
  tom: wordT(LI('tomb'), 'tomba', .15), tut: wordT(LI('tomb'), 'tutankhamon', .3), egi: wordT(LI('tomb'), 'egitto', .45), anf: wordT(LI('tomb'), 'anfore', .8),
  ann: wordT(LI('labels'), 'lanno', .4), ten: wordT(LI('labels'), 'tenuta', .6), vig: wordT(LI('labels'), 'vignaiolo', .97),
  an5: wordT(LI('example'), 'anno', .2), te2: wordT(LI('example'), 'tenuta', .5), fiu: wordT(LI('example'), 'fiume', .85),
  reg: wordT(LI('vintage'), 'regno', .4), far: wordT(LI('vintage'), 'faraone', .6), unn: wordT(LI('vintage'), 'unannata', .97),
  y04: wordT(LI('red'), '2004', .1), res: wordT(LI('red'), 'residui', .35), ros: wordT(LI('red'), 'rosso', .97),
  bia: wordT(LI('white'), 'bianco', .4), pro: wordT(LI('white'), 'prova', .7),
  ove: wordT(LI('walls'), 'ovest', .35), cam: wordT(LI('walls'), 'camera', .5), opp: wordT(LI('walls'), 'opposta', .97),
  sim: wordT(LI('meaning'), 'simbolico', .4), rin: wordT(LI('meaning'), 'rinascita', .97),
  p2: wordT(LI('pay'), 'tremila', .6),
};
const RED = ['#7a1a3a', '#3a0a1a'], WHI = ['#f0e4a8', '#d8c880'], SAND = ['#f2dcae', '#d9b27a'];
/* ---------- drawings ---------- */
function desert(t, k = 1) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6e6c4'); g.addColorStop(.6, SAND[0]); g.addColorStop(1, SAND[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(190,140,80,.25)'; c.beginPath(); c.moveTo(0, 1500); c.quadraticCurveTo(300, 1380, 620, 1470); c.quadraticCurveTo(860, 1530, W, 1440); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); }
function hieratic(x, y, w, k, seed = 0, col = '#3a2410') {   // abstract ink strokes standing for an ancient hand-written docket (not real signs)
  if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round'; c.globalAlpha = Math.min(1, k); const n = Math.floor(10 * Math.min(1, k));
  for (let i = 0; i < n; i++) { const xx = x - w / 2 + (i + .5) * w / 10, h = 14 + rnd(i + seed) * 16; c.beginPath(); c.moveTo(xx - 6, y - h / 2); c.quadraticCurveTo(xx + 8 * (rnd(i + seed + 3) - .5), y, xx + 4, y + h / 2); if (rnd(i + seed + 7) > .5) { c.moveTo(xx - 8, y - 4); c.lineTo(xx + 8, y - 6); } c.stroke(); } c.restore(); }
function amphora(x, y, s, k, o = {}) {   // a tall Egyptian wine jar with a pale docket painted on the shoulder
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(80,50,10,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#a8643a'); g.addColorStop(.45, '#d89a62'); g.addColorStop(1, '#94522c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-34, -250); c.lineTo(34, -250); c.lineTo(36, -200); c.quadraticCurveTo(110, -170, 112, -40); c.quadraticCurveTo(110, 120, 30, 230); c.quadraticCurveTo(0, 270, -30, 230); c.quadraticCurveTo(-110, 120, -112, -40); c.quadraticCurveTo(-110, -170, -36, -200); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#7a3a1a'; c.lineWidth = 6; [[-60, -160], [60, -160]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a * .5, -215); c.quadraticCurveTo(a * 1.5, -230, a, b); c.stroke(); });
  if (o.label) { c.fillStyle = '#f2e6c8'; rr(-70, -120, 140, 90, 10); c.fill(); hieratic(0, -96, 110, o.label, o.seed || 0); hieratic(0, -58, 90, o.label, (o.seed || 0) + 20); }
  if (o.wine) { c.fillStyle = o.wine; c.beginPath(); c.arc(0, 60, 26, 0, 7); c.fill(); } c.restore(); }
function papyrus(x, y, w, h, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(80,50,10,.3)'; c.shadowBlur = 30; c.fillStyle = '#f0deb2'; rr(-w / 2, -h / 2, w, h, 18); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(160,120,60,.25)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-w / 2 + 20, -h / 2 + 30 + i * h / 12); c.lineTo(w / 2 - 20, -h / 2 + 30 + i * h / 12); c.stroke(); } c.restore(); }
function crookFlail(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round';
  c.save(); c.rotate(-.35); c.strokeStyle = '#c8962a'; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 200); c.lineTo(0, -140); c.arc(-50, -140, 50, 0, Math.PI, true); c.stroke(); c.strokeStyle = '#2a4a8a'; c.lineWidth = 22; c.setLineDash([22, 22]); c.beginPath(); c.moveTo(0, 190); c.lineTo(0, -130); c.stroke(); c.setLineDash([]); c.restore();
  c.save(); c.rotate(.35); c.strokeStyle = '#c8962a'; c.lineWidth = 20; c.beginPath(); c.moveTo(0, 200); c.lineTo(0, -120); c.stroke(); c.strokeStyle = '#c8962a'; c.lineWidth = 8; [-40, 0, 40].forEach((d) => { c.beginPath(); c.moveTo(0, -120); c.quadraticCurveTo(d + 20, -150, d + 30, -60); c.stroke(); }); c.restore(); c.restore(); }
function flask(x, y, s, k, col, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,255,255,.55)'; c.strokeStyle = '#8a9aa8'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-30, -180); c.lineTo(30, -180); c.lineTo(30, -60); c.lineTo(120, 120); c.quadraticCurveTo(130, 150, 100, 150); c.lineTo(-100, 150); c.quadraticCurveTo(-130, 150, -120, 120); c.lineTo(-30, -60); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle = col; c.fillRect(-140, 150 - 150 * fill, 280, 200); c.restore(); c.restore(); }
function chamber(x, y, k, t, kr, kw) {   // the burial chamber seen from above, a compass, a jar of red by the west wall and one of white by the opposite wall
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#e8d2a6'; rr(x - 380, y - 260, 760, 520, 20); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 14; rr(x - 380, y - 260, 760, 520, 20); c.stroke();
  c.fillStyle = 'rgba(138,106,58,.25)'; rr(x - 130, y - 90, 260, 180, 16); c.fill(); c.restore();
  c.save(); c.globalAlpha = Math.min(1, k); txt(TX.w, x - 440, y, 46, { w: 800, col: K.bronze }); txt(TX.e, x + 440, y, 46, { w: 800, col: K.bronze }); c.restore();
  amphora(x - 300, y + 20, .42, kr, { wine: RED[0] }); amphora(x + 300, y + 20, .42, kw, { wine: WHI[1] }); }
function sunrise(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const r = 150, y = 1160 - 120 * io(Math.min(1, k)); const g = c.createRadialGradient(540, y, 20, 540, y, 420); g.addColorStop(0, 'rgba(255,214,120,.9)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(0, 600, W, 900);
  c.fillStyle = '#f2b23a'; c.beginPath(); c.arc(540, y, r, Math.PI, 0); c.fill(); c.restore(); c.fillStyle = SAND[1]; c.fillRect(0, 1160, W, 400); }
/* ---------- shots ---------- */
function shHook(t) { desert(t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); amphora(540, 1100, 1.4, pop(t, .35, .5), { label: seg(t, T.eti - .2, T.eti + 1.2), seed: 3 }); }
function shTomb(t) { sea(false); if (!EM) return; const M = EM.eg; const cm = camEase([[0, 520, 470, 1.0], [T.egi - .3, 660, 560, 1.7]], t);
  drawMap(M, cm[2], cm[0], cm[1], [['LBY', K.land2, '#b49a6c', 1.5], ['SDN', K.land2, '#b49a6c', 1.5], ['SAU', K.land2, '#b49a6c', 1.5], ['ISR', K.land2, '#b49a6c', 1.5], ['JOR', K.land2, '#b49a6c', 1.5], ['EGY', '#ecd6a4', '#8a6a3a', 2.5]]);
  c.save(); cam(cm[0], cm[1], cm[2]); riverLine(M.riv.Nile || [], 1, cm[2], 7); c.restore();
  const [x, y] = mapAt(M, 'valle', cm[2], cm[0], cm[1]); pin(x, y, pop(t, T.tut - .3, .45)); tag(TX.where, x - 40, y + 66, pop(t, T.egi - .2, .45), true, 40);
  vignette(); const sk = pop(t, T.anf - .7, .5); if (sk > 0) { c.save(); c.globalAlpha = Math.min(1, sk); const g = c.createLinearGradient(0, 1180, 0, H); g.addColorStop(0, SAND[0]); g.addColorStop(1, SAND[1]); c.fillStyle = g; c.beginPath(); c.moveTo(0, 1240); c.quadraticCurveTo(540, 1190, W, 1240); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); c.restore(); }
  for (let i = 0; i < 5; i++) amphora(220 + i * 160, 1330, .32, pop(t, T.anf - .5 + i * .08, .4), { label: 1, seed: i * 7 }); }
function shLabels(t) { desert(t); amphora(330, 1080, 1.25, 1, { label: 1, seed: 11 }); const L = TX.lab.split(' · ');
  [[T.ann, '1'], [T.ten, '2'], [T.vig, '3']].forEach(([a, n], i) => { const k = pop(t, a - .3, .45); tag(L[i], 780, 760 + i * 170, k, true, 44); }); }
function shExample(t) { desert(t); papyrus(540, 1000, 860, 640, pop(t, S.example + .05, .45)); hieratic(540, 770, 600, seg(t, S.example + .1, S.example + 1), 31);
  [[TX.ex1, T.an5, 900], [TX.ex2, T.te2, 1010], [TX.ex3, T.fiu, 1120]].forEach(([s, a, y]) => { const k = pop(t, a - .3, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); fitTxt(s, 540, y, 54, 760, { serif: true, w: 800, col: K.ink }); c.restore(); } }); }
function shVintage(t) { desert(t); crookFlail(300, 1040, 1.1, pop(t, T.far - .4, .45)); calendarPage(760, 960, .6, pop(t, S.vintage + .1, .45), '5', ''); tag(TX.vint, 540, 470, pop(t, T.unn - .4, .45), true, 46); }
function shRed(t) { bgPaper(t, .1); calendarPage(270, 700, .45, pop(t, S.red + .1, .45), '2004', ''); flask(540, 1080, 1.2, pop(t, T.res - .4, .45), RED[0], .35 * io(seg(t, T.res, T.ros)));
  glass(820, 1180, .7, RED[0], RED[1], .6, t * Math.min(1, pop(t, T.ros - .5, .45))); tag(TX.red, 540, 470, pop(t, T.ros - .3, .45), true, 46); }
function shWhite(t) { bgPaper(t, .1); flask(330, 1080, 1.0, 1, '#c8b46a', .35 * io(seg(t, S.white, T.bia))); glass(760, 1180, .85, WHI[0], WHI[1], .6, t * Math.min(1, pop(t, T.bia - .5, .45))); tag(TX.white, 540, 470, pop(t, T.bia - .3, .45), true, 46); }
function shWalls(t) { desert(t); chamber(540, 1000, pop(t, S.walls + .05, .45), t, pop(t, T.ove - .3, .45), pop(t, T.opp - .4, .45)); tag(TX.walls, 540, 470, pop(t, T.cam - .3, .45), true, 42); }
function shMeaning(t) { desert(t); sunrise(t, seg(t, S.meaning, T.rin + .3) + .2); qmark(820, 700, 64, pop(t, T.sim - .3, .45)); tag(TX.sym, 540, 470, pop(t, T.rin - .3, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1410'); g.addColorStop(1, '#3a2a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); amphora(400, 1230, .7, 1, { label: 1, seed: 5 }); glass(720, 1290, .75, RED[0], RED[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.tomb - .05, shTomb, 0, 0], [S.labels - .05, shLabels, 0, 1], [S.example - .05, shExample, 0, 1], [S.vintage - .05, shVintage, 0, 1], [S.red - .05, shRed, 0, 1],
  [S.white - .05, shWhite, 0, 1], [S.walls - .05, shWalls, 0, 1], [S.meaning - .05, shMeaning, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
