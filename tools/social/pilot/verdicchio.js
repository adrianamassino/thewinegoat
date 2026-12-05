/* Reel "Verdicchio = Trebbiano di Soave" (Dec 2026) — uses kit.js, uses art.js. DNA analysis found Verdicchio identical to Trebbiano di Soave;
   it probably migrated from Veneto to the Marche in the 15th century and is first mentioned as Verdicchio in 1569 (Falstaff); Decanter lists
   Trebbiano di Soave and Trebbiano di Lugana (Turbiana) as synonyms or biotypes; the name "Trebbiano" is carried by many different grapes;
   Castelli di Jesi lies towards the Adriatic, Matelica at the foot of the Apennines (300–400 m, continental climate); powerful acidity, a
   touch of bitterness, almond; the Riservas of both became DOCG in 2010; Verdicchio was made famous in the 1970s by curvy, amphora-shaped
   bottles (Decanter, Verdicchio panel tasting). Maps from Natural Earth (public domain); everything else is drawn (a generic bottle). */
'use strict';
kitScenes(['hook', 'dna', 'trebbiano', 'veneto', 'zones', 'taste', 'aging', 'bottle', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/verdicchiomap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VERDICCHIOMAP); };
const T = {
  ver: wordT(LI('hook'), 'verdicchio', .1), mar: wordT(LI('hook'), 'marche', .25), tre: wordT(LI('hook'), 'trebbiano', .4), soa: wordT(LI('hook'), 'soave', .55), ste: wordT(LI('hook'), 'stessa', .9),
  dna: wordT(LI('dna'), 'dna', .2), tur: wordT(LI('dna'), 'turbiana', .45), lug: wordT(LI('dna'), 'lugana', .65), vrn: wordT(LI('dna'), 'variante', .97),
  att: wordT(LI('trebbiano'), 'attenzione', .1), trb: wordT(LI('trebbiano'), 'trebbiano', .5), div: wordT(LI('trebbiano'), 'diverse', .97),
  ven: wordT(LI('veneto'), 'veneto', .2), mrc: wordT(LI('veneto'), 'marche', .3), qua: wordT(LI('veneto'), 'quattrocento', .45), y69: wordT(LI('veneto'), '1569', .97),
  jes: wordT(LI('zones'), 'jesi', .35), adr: wordT(LI('zones'), 'ladriatico', .55), mat: wordT(LI('zones'), 'matelica', .7), app: wordT(LI('zones'), 'dellappennino', .97),
  aci: wordT(LI('taste'), 'unacidità', .15), ama: wordT(LI('taste'), 'amarognolo', .6), man: wordT(LI('taste'), 'mandorla', .97),
  inv: wordT(LI('aging'), 'invecchia', .1), y10: wordT(LI('aging'), '2010', .35), dcg: wordT(LI('aging'), 'docg', .97),
  set: wordT(LI('bottle'), 'settanta', .2), bot: wordT(LI('bottle'), 'bottiglia', .6), anf: wordT(LI('bottle'), 'anfora', .97),
  p2: wordT(LI('pay'), 'una', .5),
};
const VERD = ['#dfe89a', '#8a9a2e'], WINE = ['#f2edb0', '#c9c25a'];
/* ---------- drawings ---------- */
function wbunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function almond(x, y, r) {   // two almonds
  [[-.24, .04, -.45], [.24, -.04, .4]].forEach(([a, b, q]) => { c.save(); c.translate(x + a * r, y + b * r); c.rotate(q); const L = r * .62, Wd = r * .3; const g = c.createLinearGradient(-Wd, 0, Wd, 0); g.addColorStop(0, '#9a6236'); g.addColorStop(.5, '#c48a56'); g.addColorStop(1, '#8a5428'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -L); c.bezierCurveTo(Wd * 1.3, -L * .4, Wd * 1.1, L * .6, 0, L * .8); c.bezierCurveTo(-Wd * 1.1, L * .6, -Wd * 1.3, -L * .4, 0, -L); c.fill();
    c.strokeStyle = 'rgba(80,40,15,.4)'; c.lineWidth = 2.5; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * Wd * .22, -L * .7); c.quadraticCurveTo(i * Wd * .32, 0, i * Wd * .2, L * .65); c.stroke(); } c.restore(); }); }
function amphoraBottle(x, y, s, k, t) {   // a curvy, amphora-shaped green bottle (generic, no label text)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,30,10,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#5f8a3a'; c.beginPath(); c.moveTo(-22, -330); c.lineTo(22, -330); c.lineTo(24, -230); c.bezierCurveTo(30, -180, 120, -150, 118, -40); c.bezierCurveTo(116, 80, 40, 170, 50, 250); c.quadraticCurveTo(52, 290, 0, 292);
  c.quadraticCurveTo(-52, 290, -50, 250); c.bezierCurveTo(-40, 170, -116, 80, -118, -40); c.bezierCurveTo(-120, -150, -30, -180, -24, -230); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-70, -40, 14, 110, .05, 0, 7); c.fill(); c.fillStyle = K.gold; rr(-26, -350, 52, 40, 8); c.fill(); c.fillStyle = '#f2ead0'; c.beginPath(); c.ellipse(0, -20, 70, 50, 0, 0, 7); c.fill();
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -20, .16, VERD, 0, 2); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); wbunch(270, 1050, .95, pop(t, T.ver - .3, .45), VERD, t, 3); tag(TX.a1, 270, 1330, pop(t, T.mar - .3, .45), true, 40);
  wbunch(810, 1050, .95, pop(t, T.tre - .3, .45), VERD, t, 4); tag(TX.soave, 810, 1330, pop(t, T.soa - .3, .45), true, 40); const k = pop(t, T.ste - .4, .45); if (k > 0) { c.save(); c.translate(540, 1050); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('=', 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shDna(t) { bgPaper(t, .1); const k = pop(t, T.dna - .3, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); helix(540, 680, 2.6, t); c.restore(); } tag(TX.dna, 540, 940, pop(t, T.dna, .45), true, 46);
  [[220, TX.a1, S.dna], [540, TX.soave, S.dna + .1], [860, TX.turb, T.tur - .3]].forEach(([x, lab, a], i) => { const kk = pop(t, a, .45); wbunch(x, 1200, .6, kk, i === 2 ? ['#e6ec9e', '#98a43a'] : VERD, t, i + 2); tag(lab, x, 1420, kk, false, 29); }); }
function shTrebbiano(t) { bgPaper(t, .1); tag(TX.treb, 540, 470, pop(t, T.att - .1, .45), true, 46);
  const C = [['#e6e8a0', '#a0a640'], ['#f0dc8a', '#b89a3a'], ['#d8e490', '#7e9a32'], ['#ece6b4', '#b0a85a'], ['#e0d27a', '#9a8a2a'], ['#dce8a8', '#8aa046']];
  C.forEach((cl, i) => { const x = 200 + (i % 3) * 340, y = 850 + Math.floor(i / 3) * 460, k = pop(t, T.trb - .5 + i * .12, .4); wbunch(x, y, .62, k, cl, t, i + 2); tag('Trebbiano', x, y + 230, k, false, 32); if (k > 0) qmark(x + 120, y - 120, 36, k); }); }
function shVeneto(t) { sea(false); if (!VM) return; const M = VM.it, s = .95, cx = 500, cy = 540;
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 1.5], ['AUT', K.land2, '#b49a6c', 1.5], ['SVN', K.land2, '#b49a6c', 1.5], ['HRV', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#b49a6c', 2],
    ['ITA:Veneto', `rgba(201,166,70,${.2 + .4 * seg(t, T.ven - .4, T.ven)})`, K.bronze, 2.5], ['ITA:Marche', `rgba(140,42,79,${.15 + .4 * seg(t, T.mrc - .4, T.mrc)})`, K.wine, 2.5]]);
  const a = M.pt.soave, b = M.pt.jesi, R = [a, [a[0] + 150, a[1] + 120], [b[0] - 60, b[1] - 150], b], rk = io(seg(t, T.ven - .2, T.qua + .4)); c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 8); c.restore();
  [['soave', 'Soave'], ['jesi', 'Jesi']].forEach(([p, n]) => { const [x, y] = mapAt(M, p, s, cx, cy); pin(x, y, 1); tag(n, x + 90, y + 10, 1, false, 32); });
  calendarPage(300, 1420, .45, pop(t, T.qua - .4, .45), '1400', TX.cent); calendarPage(800, 1420, .45, pop(t, T.y69 - .4, .45), '1569', TX.a1); vignette(); }
function shZones(t) { sea(false); if (!VM) return; const M = VM.ma, s = .98, cx = 500, cy = 470;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#b49a6c', 2], ['ITA:Marche', '#efe0bd', K.wine, 3], ['ITA/Ancona', `rgba(201,166,70,${.15 + .4 * seg(t, T.jes - .4, T.jes)})`, 'rgba(138,106,58,.6)', 1.5],
    ['ITA/Macerata', `rgba(140,42,79,${.12 + .35 * seg(t, T.mat - .4, T.mat)})`, 'rgba(138,106,58,.6)', 1.5]]);
  const [jx, jy] = mapAt(M, 'jesi', s, cx, cy), [mx, my] = mapAt(M, 'matelica', s, cx, cy); pin(jx, jy, pop(t, T.jes - .3, .45)); tag(TX.jesi, jx, jy - 92, pop(t, T.jes - .25, .45), true, 36);
  pin(mx, my, pop(t, T.mat - .3, .45)); tag(TX.mat, mx, my + 70, pop(t, T.mat - .25, .45), true, 36); const ka = pop(t, T.app - .5, .5); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); mountains(mx - 200, my + 260, .8, true); c.restore(); }
  tag(TX.adr, 860, 520, pop(t, T.adr - .3, .45), false, 34); vignette(); }
function shTaste(t) { bgPaper(t, .1); glass(540, 1260, .95 * Math.min(1.05, pop(t, S.taste + .05, .45)), WINE[0], WINE[1], .5, t); aromaDisc('lemon', 260, 760, pop(t, T.aci - .4, .45), null, { r: 125 });
  aromaDisc(almond, 820, 760, pop(t, T.man - .6, .45), null, { r: 125 }); tag(TX.taste, 540, 470, pop(t, T.aci - .2, .45), true, 46); }
function shAging(t) { bgPaper(t, .12); bottleB(330, 1150, 1.15, pop(t, S.aging + .05, .45), { glass: '#9aa860', label: '#f4ecd6', band: K.gold });
  const kh = pop(t, T.inv - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(780, 1150, 1.1 * Math.min(kh, 1.05), seg(t, T.inv, S.bottle)); c.restore(); } stamp(TX.docg, 600, 620, pop(t, T.y10 - .3, .4), -.08, K.wine); }
function shBottle(t) { bgPaper(t, .14); calendarPage(800, 560, .55, pop(t, T.set - .4, .45), '’70', TX.anni); amphoraBottle(420, 1120, 1.25, pop(t, T.bot - .5, .45), t); tag(TX.bottle, 540, 1460, pop(t, T.anf - .4, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, WINE[0], WINE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.dna - .05, shDna, 0, 1], [S.trebbiano - .05, shTrebbiano, 0, 1], [S.veneto - .05, shVeneto, 0, 0], [S.zones - .05, shZones, 0, 0], [S.taste - .05, shTaste, 0, 1],
  [S.aging - .05, shAging, 0, 1], [S.bottle - .05, shBottle, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
