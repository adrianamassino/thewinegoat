/* Reel "Trento DOC: the first DOC of the classic method" (Dec 2026) — uses kit.js, uses art.js. Trentodoc was the first classic-method
   sparkling wine to get a DOC in Italy, in 1993 (Provincia autonoma di Trento, press release 2809, 2022); grapes Chardonnay, Pinot bianco,
   Pinot nero, Meunier; at least 15 months on the lees, 24 for a vintage, 36 for Riserva; 74 wine communes of the province of Trento; first
   sparkling wines in the early 1900s; 12th-century "Statuti di Trento" protected local wine; grape pips from the Bronze Age pile-dwelling
   settlement at Ledro (disciplinare "Trento" DOC, art. 2, 3, 6, 9). Map and lakes from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'y1993', 'grapes', 'lees', 'vint', 'area', 'y1900', 'statuti', 'ledro', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/trentomap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.TRENTOMAP); };
const T = {
  tre: wordT(LI('hook'), 'trento', .1), pri: wordT(LI('hook'), 'prima', .35), cla: wordT(LI('hook'), 'classico', .95),
  y93: wordT(LI('y1993'), '1993', .8),
  cha: wordT(LI('grapes'), 'chardonnay', .3), pbi: wordT(LI('grapes'), 'bianco', .5), pne: wordT(LI('grapes'), 'nero', .72), meu: wordT(LI('grapes'), 'meunier', .95),
  qui: wordT(LI('lees'), 'quindici', .55), lie: wordT(LI('lees'), 'lieviti', .95),
  mil: wordT(LI('vint'), 'millesimato', .15), v24: wordT(LI('vint'), 'ventiquattro', .45), ris: wordT(LI('vint'), 'riserva', .65), v36: wordT(LI('vint'), 'trentasei', .95),
  set: wordT(LI('area'), 'settantaquattro', .35), prv: wordT(LI('area'), 'trento', .95),
  spu: wordT(LI('y1900'), 'spumante', .25), nov: wordT(LI('y1900'), 'novecento', .95),
  sec: wordT(LI('statuti'), 'secolo', .3), sta: wordT(LI('statuti'), 'statuti', .45), loc: wordT(LI('statuti'), 'locale', .97),
  led: wordT(LI('ledro'), 'ledro', .2), vin: wordT(LI('ledro'), 'vinaccioli', .6), bro: wordT(LI('ledro'), 'bronzo', .97),
  p2: wordT(LI('pay'), 'loro', .9),
};
const GLS = '#2c3a26', WG = ['#eef0b8', '#b8b862'], BG = ['#5a3a6a', '#24102e'], FIZZ = '#f2e2a0';
/* ---------- drawings ---------- */
function sparkBottle(x, y, s, k, o = {}) {   // a sparkling-wine bottle (o.rot lays it down): dark glass, gold foil, a plain label; o.cage adds the wire cage; o.lees puts sediment along the lower side
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot || 0); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const P = () => { c.beginPath(); c.moveTo(-90, 260); c.lineTo(-90, -40); c.bezierCurveTo(-90, -120, -34, -140, -30, -210); c.lineTo(-30, -300); c.lineTo(30, -300); c.lineTo(30, -210); c.bezierCurveTo(34, -140, 90, -120, 90, -40); c.lineTo(90, 260); c.quadraticCurveTo(90, 280, 70, 280); c.lineTo(-70, 280); c.quadraticCurveTo(-90, 280, -90, 260); c.closePath(); };
  P(); c.fillStyle = GLS; c.fill(); c.shadowColor = 'transparent';
  if (o.lees) { c.save(); P(); c.clip(); c.fillStyle = `rgba(214,190,130,${.95 * Math.min(1, o.lees)})`; c.beginPath(); c.ellipse(-84, 70, 26, 200 * Math.min(1, o.lees), 0, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.14)'; rr(-70, -60, 18, 300, 9); c.fill();
  c.fillStyle = o.foil || '#c9a646'; c.beginPath(); c.moveTo(-34, -306); c.lineTo(34, -306); c.lineTo(38, -160); c.lineTo(-38, -160); c.closePath(); c.fill(); c.fillStyle = '#b08a2e'; rr(-34, -318, 68, 20, 8); c.fill();
  if (o.cage) { c.strokeStyle = '#d8d8d0'; c.lineWidth = 4; [-20, 0, 20].forEach((dx) => { c.beginPath(); c.moveTo(dx * 1.3, -318); c.lineTo(dx * 1.6, -250); c.stroke(); }); c.beginPath(); c.moveTo(-36, -250); c.lineTo(36, -250); c.stroke(); }
  c.fillStyle = o.label || '#f4ecd6'; rr(-78, 20, 156, 170, 12); c.fill(); c.strokeStyle = '#c9a646'; c.lineWidth = 4; rr(-70, 28, 140, 154, 9); c.stroke();
  if (o.word) fitTxt(o.word, 0, 104, 30, 124, { serif: true, w: 800, col: K.ink }); else { c.fillStyle = 'rgba(122,83,32,.4)'; [70, 104, 136].forEach((yy, i) => { rr(-44 + i * 6, yy, 88 - i * 12, 10, 5); c.fill(); }); }
  c.restore(); }
function gcard(x, y, k, t, cols, name) {   // a grape card: a bunch and the variety's name
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = K.foam; rr(-190, -170, 380, 340, 30); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-178, -158, 356, 316, 24); c.stroke(); grapes(0, -10, .62, cols, Math.sin(t + x) * .03, 3); fitTxt(name, 0, 122, 40, 330, { serif: true, w: 800, col: K.ink }); c.restore(); }
function bar(x, y, w, v, k, col, label, val) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill();
  txt(label, x + 10, y - 66, 34, { w: 800, col: K.bronze, al: 'left' }); txt(val, x + Math.max(80, w * v) - 52, y + 13, 40, { w: 800, col: K.foam }); c.restore(); }
function scroll(x, y, s, k) {   // an old parchment with lines of writing and a wax seal
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#efe0b8'; rr(-220, -280, 440, 560, 18); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#e2cf9c'; rr(-240, -300, 480, 44, 22); c.fill(); rr(-240, 256, 480, 44, 22); c.fill();
  c.fillStyle = 'rgba(90,60,30,.45)'; for (let i = 0; i < 9; i++) { rr(-170, -220 + i * 46, 340 - (i % 3) * 50, 12, 6); c.fill(); } c.fillStyle = '#9a1e2a'; c.beginPath(); c.arc(120, 200, 44, 0, 7); c.fill(); c.fillStyle = '#7a1420'; c.beginPath(); c.arc(120, 200, 28, 0, 7); c.fill(); c.restore(); }
function pileHouse(x, y, s, k, t) {   // a Bronze Age pile dwelling on a lake: a thatched hut on stilts (drawn, generic); (x, y) is the water line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 60, -120); c.lineTo(i * 60 + 4, 80); c.stroke(); }
  c.fillStyle = '#8a6a3a'; c.fillRect(-220, -130, 440, 24); c.fillStyle = '#b08a50'; c.fillRect(-170, -260, 340, 132); c.strokeStyle = 'rgba(90,60,30,.4)'; c.lineWidth = 4; for (let i = -150; i <= 150; i += 30) { c.beginPath(); c.moveTo(i, -256); c.lineTo(i, -132); c.stroke(); }
  c.fillStyle = '#c8a24a'; c.beginPath(); c.moveTo(-210, -250); c.lineTo(0, -400); c.lineTo(210, -250); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,90,30,.5)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-180 + i * 52, -258); c.lineTo(-10 + i * 4, -390); c.stroke(); }
  c.fillStyle = '#4a3420'; rr(-30, -230, 60, 100, 8); c.fill(); c.restore(); }
function pips(x, y, r, k) {   // grape pips seen through a magnifier
  if (k <= 0) return; magnifier(x, y, r, k); c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); [[-40, -20, .3], [30, -34, -.5], [0, 30, .9], [-50, 44, -.2], [52, 24, .2]].forEach(([px, py, a]) => {
    c.save(); c.translate(px, py); c.rotate(a); c.fillStyle = '#7a5226'; c.beginPath(); c.moveTo(0, -26); c.bezierCurveTo(22, -14, 18, 20, 0, 26); c.bezierCurveTo(-18, 20, -22, -14, 0, -26); c.fill(); c.fillStyle = 'rgba(255,230,180,.35)'; c.beginPath(); c.ellipse(-5, -4, 5, 12, 0, 0, 7); c.fill(); c.restore(); });
  c.restore(); }
function dolomites(y, k, col = '#8a7a8a') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const pk = [[-40, 160], [80, 330], [170, 250], [260, 420], [350, 280], [470, 380], [560, 240], [680, 450], [790, 300], [900, 400], [1010, 260], [1120, 330]];
  c.fillStyle = col; c.beginPath(); c.moveTo(-40, y); pk.forEach(([x, h], i) => { c.lineTo(x - 30, y - h + 40); c.lineTo(x, y - h); c.lineTo(x + 26, y - h + 30); }); c.lineTo(1120, y); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.75)'; pk.forEach(([x, h]) => { if (h < 300) return; c.beginPath(); c.moveTo(x - 22, y - h + 30); c.lineTo(x, y - h); c.lineTo(x + 20, y - h + 24); c.lineTo(x, y - h + 40); c.closePath(); c.fill(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); dolomites(1180, pop(t, .2, .6)); c.fillStyle = '#9aae6a'; c.fillRect(0, 1180, W, 400); fadeB(1330, 1500);
  flute(400, 1200, 1.25, pop(t, .4, .5), t, FIZZ); flute(680, 1220, 1.1, pop(t, .6, .5), t, FIZZ); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function shY1993(t) { bgPaper(t, .1); sparkBottle(380, 1080, 1.2, pop(t, S.y1993 + .05, .45), { cage: true, word: 'Trento' }); calendarPage(780, 760, .62, pop(t, T.y93 - .5, .45), '1993', ''); stamp('DOC', 780, 1180, pop(t, T.y93 - .2, .4), -.1); }
function shGrapes(t) { bgPaper(t, .1); const G = [[WG, T.cha, 'Chardonnay'], [WG, T.pbi, 'Pinot bianco'], [BG, T.pne, 'Pinot nero'], [BG, T.meu, 'Meunier']];
  G.forEach(([cols, tt, n], i) => gcard(300 + (i % 2) * 480, 760 + Math.floor(i / 2) * 420, pop(t, Math.min(tt - .45, S.grapes + .1 + i * .15), .45), t, cols, n)); }
function shLees(t) { bgPaper(t, .12); sparkBottle(500, 1050, 1.15, pop(t, S.lees + .05, .45), { rot: -Math.PI / 2, lees: seg(t, S.lees + .3, T.lie) });
  calendarPage(800, 620, .5, pop(t, T.qui - .45, .45), '15', 'mesi'); tag(TX.lees, 540, 1420, pop(t, T.lie - .4, .45), true, 40); }
function shVint(t) { bgPaper(t, .12); const k = pop(t, S.vint + .05, .45); bar(140, 760, 800, 15 / 36 * io(seg(t, S.vint + .1, S.vint + .7)), k, '#b8a06a', 'Trento', '15');
  bar(140, 990, 800, 24 / 36 * io(seg(t, T.mil, T.v24)), pop(t, T.mil - .3, .45), K.wineL, 'millesimato', '24'); bar(140, 1220, 800, io(seg(t, T.ris, T.v36)), pop(t, T.ris - .3, .45), K.wine, 'Riserva', '36');
  txt('mesi sui lieviti, almeno', 540, 560, 40, { w: 800, col: K.bronze }); }
function shArea(t) { sea(false); if (!NM) return; const M = NM.tn, [cx, cy, s] = camEase([[0, 520, 470, 1.15], [S.area + .2, 500, 450, 1.3]], t), ka = seg(t, T.set - .4, T.set + .1);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#b49a6c', 1.5], ['CHE', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Trentino-Alto Adige', K.land, '#8a6a3a', 2], ['ITA/Trento', `rgba(140,42,79,${.06 + .3 * ka})`, K.wine, 2.5], ...lakes]);
  [['rovereto', 'Rovereto', 46], ['bolzano', 'Bolzano', 46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  let [x, y] = mapAt(M, 'trento', s, cx, cy), k = pop(t, T.prv - .4, .45); if (k > 0) { pin(x, y, k); tag('Trento', x, y - 96, k, true, 36); }
  [x, y] = mapAt(M, 'riva', s, cx, cy); tag('Lago di Garda', x - 10, y + 110, 1, false, 28);
  const kb = pop(t, T.set - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 80, { bg: K.wine }); txt('74', 0, 26, 70, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.area, 540, 1470, pop(t, T.set - .2, .45), true, 36); vignette(); }
function shY1900(t) { bgPaper(t, .12); sparkBottle(380, 1080, 1.2, pop(t, S.y1900 + .05, .45), { cage: true, label: '#efe2c0' }); calendarPage(780, 760, .62, pop(t, T.nov - .55, .45), '’900', 'primi anni');
  flute(780, 1280, .8, pop(t, T.spu - .3, .45), t, FIZZ); }
function shStatuti(t) { bgPaper(t, .12); scroll(400, 1000, 1.05, pop(t, S.statuti + .05, .45)); calendarPage(820, 620, .45, pop(t, T.sec - .45, .45), 'XII', 'secolo'); barrelS(800, 1180, .9, pop(t, T.loc - .6, .45));
  tag(TX.statuti, 540, 1440, pop(t, T.sta - .3, .45), true, 36); }
function shLedro(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d6e2e2'); g.addColorStop(.55, '#f0e8d4'); g.addColorStop(1, '#e8dcc0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  dolomites(980, 1, '#9aa0a8'); c.fillStyle = '#8fb6c9'; c.fillRect(0, 980, W, 260); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = 1000 + i * 28, x = (rnd(i) * 900 + t * 25) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 90, yy); c.stroke(); }
  pileHouse(380, 1040, .95, pop(t, S.ledro + .05, .45), t); fadeB(1240, 1420); pips(800, 700, 150, pop(t, T.vin - .45, .45)); tag(TX.ledro, 540, 1440, pop(t, T.bro - .5, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H); dolomites(1250, 1, '#4a4058');
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(420, 1330, 1.1, 1, t, FIZZ); flute(660, 1350, 1.0, 1, t, FIZZ);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.y1993 - .05, shY1993, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.lees - .05, shLees, 0, 1], [S.vint - .05, shVint, 0, 1], [S.area - .05, shArea, 0, 0],
  [S.y1900 - .05, shY1900, 0, 1], [S.statuti - .05, shStatuti, 0, 1], [S.ledro - .05, shLedro, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
