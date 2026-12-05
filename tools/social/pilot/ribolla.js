/* Reel "Ribolla Gialla: a border grape" (Dec 2026) — uses kit.js, uses art.js. The theory of a Greek origin (Robola) was disproved by DNA
   profiling in 2007–2008; Ribolla is now thought to come from the Collio / Gorizia hills; first documented in a 1289 notarial contract in
   Friuli; a 1402 law in Udine against adulterating Ribolla; in Slovenia it is called Rebula (Brda, Vipava) and most of it is grown there;
   typically light-bodied, high acidity, floral; skin fermentation gives a more substantial style now commonly known as orange wine; with age
   it can develop nutty flavours (Wikipedia, "Ribolla Gialla"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'origin', 'y1289', 'y1402', 'rebula', 'style', 'orange', 'aging', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp'], ['map', 'tools/social/pilot/ribollamap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RIBOLLAMAP); };
const T = {
  rib: wordT(LI('hook'), 'ribolla', .3), gre: wordT(LI('hook'), 'grecia', .55), dna: wordT(LI('hook'), 'dna', .75), no: wordT(LI('hook'), 'no', .97),
  nat: wordT(LI('origin'), 'nata', .4), col: wordT(LI('origin'), 'collio', .6), gor: wordT(LI('origin'), 'gorizia', .97),
  doc: wordT(LI('y1289'), 'documento', .2), con: wordT(LI('y1289'), 'contratto', .6), y89: wordT(LI('y1289'), '1289', .8), fri: wordT(LI('y1289'), 'friuli', .97),
  y02: wordT(LI('y1402'), '1402', .15), udi: wordT(LI('y1402'), 'udine', .3), leg: wordT(LI('y1402'), 'norma', .5), adu: wordT(LI('y1402'), 'adulterare', .8),
  cnf: wordT(LI('rebula'), 'confine', .2), slo: wordT(LI('rebula'), 'slovenia', .35), reb: wordT(LI('rebula'), 'rebula', .55), piu: wordT(LI('rebula'), 'più', .97),
  le2: wordT(LI('style'), 'leggero', .35), fre: wordT(LI('style'), 'fresco', .5), fio: wordT(LI('style'), 'fiori', .97),
  buc: wordT(LI('orange'), 'bucce', .3), amb: wordT(LI('orange'), 'ambrata', .45), ora: wordT(LI('orange'), 'orange', .85),
  inv: wordT(LI('aging'), 'invecchiando', .2), fru: wordT(LI('aging'), 'frutta', .8),
  p2: wordT(LI('pay'), 'con', .55),
};
const RIB = ['#e8d886', '#b09a3a'], PALE = ['#f6efc0', '#ddd078'], AMBER = ['#e8a650', '#a65a14'];
/* ---------- drawings ---------- */
function gbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, RIB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function parchment(x, y, w, h, k, rot = -.03) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,80,30,.35)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = -h / 2 + 90 + i * (h - 160) / 6; c.beginPath(); c.moveTo(-w / 2 + 60, yy); c.lineTo(w / 2 - 60 - (i % 3) * 40, yy); c.stroke(); } c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 90, h / 2 - 80, 40, 0, 7); c.fill(); c.restore(); }
function jug(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(-60, -120); c.lineTo(60, -120); c.quadraticCurveTo(120, 0, 70, 120); c.lineTo(-70, 120); c.quadraticCurveTo(-120, 0, -60, -120); c.fill();
  c.strokeStyle = '#c8a070'; c.lineWidth = 18; c.beginPath(); c.arc(90, -20, 50, -1.2, 1.2); c.stroke(); c.fillStyle = '#7fb0d0'; c.beginPath(); c.moveTo(-70, -120); c.quadraticCurveTo(-120, -110, -150, -60); c.lineTo(-130, -50); c.quadraticCurveTo(-100, -90, -60, -110); c.fill(); c.restore(); }
function flowersY(x, y, r) { [[-.3, -.15], [.28, -.22], [0, .25], [.36, .22], [-.36, .22]].forEach(([a, b], j) => { const cx = x + a * r, cy = y + b * r, pr = r * .17; c.fillStyle = j % 2 ? '#fff6d8' : '#fbf0c0';
  for (let i = 0; i < 5; i++) { const q = i / 5 * 6.283; c.beginPath(); c.ellipse(cx + Math.cos(q) * pr, cy + Math.sin(q) * pr, pr * .8, pr * .5, q, 0, 7); c.fill(); } c.fillStyle = '#e0a830'; c.beginPath(); c.arc(cx, cy, pr * .5, 0, 7); c.fill(); }); }
function walnut(x, y, r) { [[-.22, .05], [.24, -.04]].forEach(([a, b], i) => { const cx = x + a * r, cy = y + b * r; c.fillStyle = i ? '#a87a48' : '#b88a58'; c.beginPath(); c.ellipse(cx, cy, r * .3, r * .34, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy - r * .32); c.lineTo(cx, cy + r * .32); c.stroke(); for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(cx + (j % 2 ? r * .1 : -r * .1), cy - r * .2 + j * r * .13, r * .08, 0, 3.14); c.stroke(); } }); }
function skinsVat(x, y, s, k, t, u) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-200, -160, 400, 330, 26); c.fill();
  const col = u > .5 ? AMBER[0] : PALE[0]; c.fillStyle = `rgb(${[0, 1, 2].map((i) => Math.round(lerp(parseInt(PALE[0].slice(1 + i * 2, 3 + i * 2), 16), parseInt(AMBER[0].slice(1 + i * 2, 3 + i * 2), 16), u))).join(',')})`; rr(-180, -120, 360, 270, 18); c.fill();
  for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? '#c9a84a' : '#a8882a'; c.beginPath(); c.ellipse(-160 + rnd(i) * 320, -100 + rnd(i + 5) * 60 + Math.sin(t * 2 + i) * 5, 16, 9, rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); gbunch(320, 1080, 1.0, pop(t, .35, .5), t, 4); const kf = pop(t, T.gre - .3, .45);   // the old Greek theory fades when the DNA answers (no crossed-out flag)
  if (kf > 0) { c.save(); c.globalAlpha = 1 - .65 * seg(t, T.dna - .2, T.dna + .3); flagGR(780, 860, 180, kf); c.restore(); qmark(885, 785, 40, kf * (1 - seg(t, T.dna - .2, T.dna + .1))); }
  tag(TX.greece, 780, 1010, pop(t, T.dna - .1, .4), true, 42); const k = pop(t, T.dna - .3, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); helix(780, 1290, 1.6, t); c.restore(); } }
function shOrigin(t) { sea(false); if (!RM) return; const M = RM.go, s = 1.0, cx = 500, cy = 420;
  drawMap(M, s, cx, cy, [['SVN', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA/Udine', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Gorizia', `rgba(201,166,70,${.15 + .5 * seg(t, T.col - .4, T.gor)})`, K.wine, 2.5]]);
  [['cormons', 'Cormons', T.col], ['gorizia', 'Gorizia', T.gor]].forEach(([p, n, a]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .3, .45); if (k > 0) { pin(x, y, k); tag(n, x, y - 92, k, true, 34); } });
  tag(TX.origin, 540, 1470, pop(t, T.nat - .2, .45), true, 46); vignette(); }
function shY1289(t) { bgPaper(t, .14); parchment(540, 1080, 700, 820, pop(t, T.doc - .4, .45)); const k = pop(t, T.y89 - .4, .45);
  if (k > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('1289', 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.a1, 540, 1530 - 80, pop(t, T.con - .2, .45), false, 40); }
function shY1402(t) { bgPaper(t, .12); calendarPage(300, 640, .6, pop(t, S.y1402 + .05, .45), '1402', 'Udine'); parchment(760, 760, 420, 520, pop(t, T.leg - .4, .45), .04);
  jug(380, 1180, 1.0, pop(t, T.adu - .5, .45)); glass(640, 1260, .7 * Math.min(1.05, pop(t, T.adu - .5, .45)), PALE[0], PALE[1], .5, t); noEntry(520, 1200, 170, pop(t, T.adu - .1, .4)); }
function shRebula(t) { sea(false); if (!RM) return; const M = RM.go, s = 1.0, cx = 500, cy = 420, ks = seg(t, T.slo - .4, T.slo);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#b49a6c', 2], ['SVN', `rgba(201,166,70,${.15 + .3 * ks})`, '#8a6a3a', 2], ['SVN/Brda', `rgba(140,42,79,${.2 + .4 * seg(t, T.reb - .4, T.reb)})`, K.wine, 2.5], ['ITA/Gorizia', 'rgba(201,166,70,.25)', K.wine, 2]]);
  const [bx, by] = mapAt(M, 'brda', s, cx, cy); tag('Brda', bx + 20, by - 80, pop(t, T.reb - .3, .45), true, 36); tag(TX.rebula, 540, 1470, pop(t, T.reb - .3, .45), true, 46);
  gbunch(820, 1250, .55, pop(t, T.piu - .5, .45), t, 3); gbunch(920, 1280, .5, pop(t, T.piu - .4, .45), t, 4); gbunch(300, 1270, .45, pop(t, T.piu - .5, .45), t, 2); vignette(); }
function shStyle(t) { bgPaper(t, .1); glass(540, 1250, .95 * Math.min(1.05, pop(t, S.style + .05, .45)), PALE[0], PALE[1], .5, t); aromaDisc(flowersY, 280, 760, pop(t, T.fio - .45, .45), null, { r: 125 });
  aromaDisc('lemon', 800, 760, pop(t, T.fre - .45, .45), null, { r: 115 }); tag(TX.style, 540, 460, pop(t, T.le2 - .3, .45), true, 42); }
function shOrange(t) { bgPaper(t, .12); const u = io(seg(t, T.buc - .2, T.amb + .3)); skinsVat(340, 1100, 1.0, pop(t, S.orange + .05, .45), t, u); glass(820, 1180, .8 * Math.min(1.05, pop(t, T.amb - .3, .45)), AMBER[0], AMBER[1], .5, t);
  tag(TX.orange, 540, 520, pop(t, T.amb - .3, .45), true, 46); tag('orange wine', 820, 1460, pop(t, T.ora - .4, .45), false, 40); }
function shAging(t) { bgPaper(t, .12); glass(360, 1180, .95 * Math.min(1.05, pop(t, S.aging + .05, .45)), AMBER[0], AMBER[1], .5, t); aromaDisc(walnut, 800, 1000, pop(t, T.fru - .5, .45), null, { r: 140 });
  const kh = pop(t, T.inv - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(800, 640, .8 * Math.min(kh, 1.05), seg(t, T.inv, S.pay)); c.restore(); } tag(TX.aging, 540, 1470, pop(t, T.fru - .3, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(380, 1250, .85, PALE[0], PALE[1], .5, t); glass(700, 1250, .85, AMBER[0], AMBER[1], .5, t + 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.origin - .05, shOrigin, 0, 0], [S.y1289 - .05, shY1289, 0, 1], [S.y1402 - .05, shY1402, 0, 1], [S.rebula - .05, shRebula, 0, 0], [S.style - .05, shStyle, 0, 1],
  [S.orange - .05, shOrange, 0, 1], [S.aging - .05, shAging, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
