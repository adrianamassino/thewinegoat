/* Reel "Fiano: the grape of the bees" (Dec 2026) — uses kit.js, uses art.js. Fiano may be the grape behind the Roman wine Apianum; its Latin
   name vitis apiana is linked to apis, the bee, and bees are still drawn to its sweet pulp; its home is Irpinia (province of Avellino,
   Campania); Fiano di Avellino DOCG since 2003, at least 85% Fiano; it nearly died out in the second half of the 20th century, when growers
   preferred higher-yielding varieties, then it was replanted around Avellino; young wines are aromatic, with floral, honey and spice notes;
   it ages well, turning nutty (hazelnut); also grown in Sicily and in Australia (McLaren Vale, Clare Valley) — Wikipedia, "Fiano (grape)",
   citing Jancis Robinson and Oz Clarke. Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'bees', 'where', 'docg', 'decline', 'revival', 'aromas', 'aging', 'world', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/fianomap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FIANOMAP); };
const T = {
  bia: wordT(LI('hook'), 'bianca', .2), nom: wordT(LI('hook'), 'nome', .55), api: wordT(LI('hook'), 'api', .75), fia: wordT(LI('hook'), 'fiano', .95),
  vit: wordT(LI('bees'), 'vitis', .3), apn: wordT(LI('bees'), 'apiana', .4), aps: wordT(LI('bees'), 'apis', .5), ama: wordT(LI('bees'), 'amano', .75), aci: wordT(LI('bees'), 'acini', .9),
  irp: wordT(LI('where'), 'casa', .2), cam: wordT(LI('where'), 'campana', .3), ave: wordT(LI('where'), 'avellino', .95),
  dcg: wordT(LI('docg'), 'docg', .35), y03: wordT(LI('docg'), '2003', .5), p85: wordT(LI('docg'), 'l85', .8),
  nov: wordT(LI('decline'), 'novecento', .3), sco: wordT(LI('decline'), 'scomparendo', .5), pro: wordT(LI('decline'), 'produttive', .97),
  rip: wordT(LI('revival'), 'ripiantato', .35), ave2: wordT(LI('revival'), 'avellino', .7), tor: wordT(LI('revival'), 'tornato', .97),
  fio: wordT(LI('aromas'), 'fiori', .5), mie: wordT(LI('aromas'), 'miele', .75), spe: wordT(LI('aromas'), 'spezie', .97),
  inv: wordT(LI('aging'), 'invecchia', .15), fru: wordT(LI('aging'), 'frutta', .7), noc: wordT(LI('aging'), 'nocciola', .97),
  sic: wordT(LI('world'), 'sicilia', .5), aus: wordT(LI('world'), 'australia', .97),
  p2: wordT(LI('pay'), 'vale', .5),
};
const FIA = ['#eedf8a', '#b5a23a'], WINE = ['#f4e3a0', '#d9b84e'];
/* ---------- drawings ---------- */
function bee(x, y, s, t, rot = 0, k = 1) {   // a small honeybee, wings beating
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); const f = Math.sin(t * 46) * .35;
  c.fillStyle = 'rgba(235,245,255,.75)'; c.strokeStyle = 'rgba(120,140,160,.6)'; c.lineWidth = 2; [-1, 1].forEach((d) => { c.save(); c.rotate(d * (.55 + f)); c.beginPath(); c.ellipse(d * 4, -26, 12, 24, 0, 0, 7); c.fill(); c.stroke(); c.restore(); });
  c.fillStyle = '#f2b928'; c.beginPath(); c.ellipse(0, 0, 30, 19, 0, 0, 7); c.fill(); c.fillStyle = '#2a1a0a'; [-8, 6].forEach((a) => { c.beginPath(); c.ellipse(a, 0, 5, 18, 0, 0, 7); c.fill(); });
  c.beginPath(); c.arc(30, 0, 13, 0, 7); c.fill(); c.beginPath(); c.moveTo(-30, -3); c.lineTo(-42, 0); c.lineTo(-30, 3); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(34, -4, 3.5, 0, 7); c.fill(); c.restore(); }
function wbunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function flowersW(x, y, r) {   // three small white flowers with yellow hearts
  [[-.34, -.12, .5], [.32, -.2, .46], [0, .3, .52]].forEach(([a, b, z]) => { const cx = x + a * r, cy = y + b * r, pr = r * z * .42; c.fillStyle = '#fffdf6'; c.strokeStyle = 'rgba(160,140,100,.5)'; c.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const q = i / 5 * 6.283; c.beginPath(); c.ellipse(cx + Math.cos(q) * pr * .9, cy + Math.sin(q) * pr * .9, pr * .7, pr * .45, q, 0, 7); c.fill(); c.stroke(); }
    c.fillStyle = '#e8b83a'; c.beginPath(); c.arc(cx, cy, pr * .42, 0, 7); c.fill(); }); }
function honeyD(x, y, r) {   // a wooden honey dipper with a golden drop
  c.save(); c.translate(x, y); c.rotate(-.5); c.fillStyle = '#b07a42'; rr(-r * .08, -r * 1.0, r * .16, r * 1.1, r * .08); c.fill();
  c.fillStyle = '#e8a93a'; for (let i = 0; i < 5; i++) { rr(-r * .34, r * .06 + i * r * .13, r * .68, r * .1, r * .05); c.fill(); } c.fillStyle = '#c9862a'; rr(-r * .3, r * .02, r * .6, r * .7, r * .2); c.globalAlpha = .45; c.fill(); c.globalAlpha = 1;
  c.fillStyle = '#f0a820'; c.beginPath(); c.moveTo(0, r * .74); c.quadraticCurveTo(r * .2, r * 1.0, 0, r * 1.08); c.quadraticCurveTo(-r * .2, r * 1.0, 0, r * .74); c.fill(); c.restore(); }
function hazel(x, y, r) {   // two hazelnuts
  [[-.26, .08, -.3], [.26, -.06, .35]].forEach(([a, b, q]) => { c.save(); c.translate(x + a * r, y + b * r); c.rotate(q); c.fillStyle = '#9a5a26'; c.beginPath(); c.ellipse(0, r * .05, r * .32, r * .36, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-r * .1, -r * .02, r * .08, r * .16, .3, 0, 7); c.fill(); c.fillStyle = '#d8b07a'; c.beginPath(); c.ellipse(0, -r * .26, r * .26, r * .1, 0, 0, 7); c.fill(); c.restore(); }); }
function vineRow(x, y, n, sp, s, k, cols, big = 0, fadeFrom = 99) {   // a row of vines with bunches; big > 0: heavier bunches (high-yield vines)
  for (let i = 0; i < n; i++) { const kk = k * (i >= fadeFrom ? 0 : 1); if (kk <= 0) continue; const xx = x + i * sp; c.save(); c.globalAlpha = Math.min(1, kk); c.strokeStyle = '#5a3a1e'; c.lineWidth = 12 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(xx, y); c.quadraticCurveTo(xx + 10 * s, y - 80 * s, xx, y - 150 * s); c.stroke(); c.restore(); [[-50, -170], [40, -180]].forEach(([a, b], j) => { c.save(); c.globalAlpha = Math.min(1, kk); vineLeaf(xx + a * s, y + b * s, .36 * s, 0, j ? .4 : -.4); c.restore(); });
    wbunch(xx + 6 * s, y - 70 * s, (.34 + big * .22) * s, kk, cols, 0, i % 3 + 2); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); wbunch(540, 1080, 1.35, pop(t, .35, .5), FIA, t, 4);
  for (let i = 0; i < 4; i++) { const a = t * (.9 + i * .15) + i * 1.6, kk = pop(t, T.api - .5 + i * .12, .4); bee(540 + Math.cos(a) * (250 + i * 30), 1060 + Math.sin(a * 1.3) * 200, .9, t + i, Math.cos(a) < 0 ? Math.PI : 0, kk); } }
function shBees(t) { bgPaper(t, .14); const k = pop(t, T.vit - .35, .45); if (k > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt(TX.latin, 0, 0, 104, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.apis, 540, 700, pop(t, T.aps - .3, .45), true, 46); wbunch(540, 1180, 1.2, pop(t, S.bees + .05, .45), FIA, t, 5);
  const land = io(seg(t, T.ama - .6, T.ama + .2)); bee(lerp(900, 600, land), lerp(820, 1100, land), 1.1, t, Math.PI * .1, pop(t, T.aps, .4)); bee(lerp(160, 470, land), lerp(1500, 1240, land), 1, t + 1, Math.PI, pop(t, T.ama - .4, .4));
  sparkle(560, 1150, seg(t, T.aci - .2, T.aci + .6), 9, 60, '#f2b928'); }
function shWhere(t) { sea(false); if (!FM) return; const M = FM.ca, cm = camEase([[0, 500, 400, 1.0], [T.cam - .3, 560, 380, 1.55]], t), [cx, cy, s] = cm, pa = io(seg(t, T.irp - .4, T.irp + .3));
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Lazio', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Molise', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Apulia', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Basilicata', K.land2, 'rgba(138,106,58,.5)', 1.5],
    ['ITA:Campania', '#efe0bd', K.wine, 3], ['ITA/Napoli', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Benevento', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Caserta', null, 'rgba(138,106,58,.6)', 1.5], ['ITA/Salerno', null, 'rgba(138,106,58,.6)', 1.5],
    ['ITA/Avellino', `rgba(201,166,70,${.15 + .5 * pa})`, K.wine, 2.5]]);
  const [ax, ay] = mapAt(M, 'avellino', s, cx, cy); pin(ax, ay, pop(t, T.ave - .3, .45)); tag('Avellino', ax, ay - 92, pop(t, T.ave - .25, .45), true, 40);
  const kc = pop(t, T.cam - .3, .45) * (1 - seg(t, T.ave - .5, T.ave - .2)); if (kc > 0) tag('Campania', 540, 560, kc, true, 46);
  tag(TX.where, 540, 1470, pop(t, T.irp - .2, .45), true, 46); vignette(); }
function shDocg(t) { bgPaper(t, .12); bottleB(400, 1100, 1.25, pop(t, S.docg + .05, .45), { glass: '#c9cf9a', label: '#f4ecd6', band: '#b5a23a' });
  stamp(TX.docg, 760, 640, pop(t, T.y03 - .25, .4), .1, K.wine); const k = pop(t, T.p85 - .45, .45), u = io(seg(t, T.p85 - .3, T.p85 + .5));
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(780, 1080); c.fillStyle = 'rgba(122,83,32,.15)'; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill(); c.fillStyle = '#c9a646'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + 6.283 * .85 * u); c.closePath(); c.fill();
    c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, 84, 0, 7); c.fill(); txt('85%', 0, 6, 54, { serif: true, w: 800, col: K.wine }); c.restore(); tag(TX.p85, 780, 1300, k, false, 36); } }
function shDecline(t) { bgPaper(t, .1); calendarPage(540, 500, .6, pop(t, T.nov - .4, .45), TX.cbig, TX.csmall); const k = pop(t, S.decline + .05, .45), f = io(seg(t, T.sco - .4, T.sco + .4)), b = io(seg(t, T.pro - .8, T.pro + .1));
  vineRow(190, 1180, 5, 175, 1, k * (1 - .8 * f), FIA, 0, f > .5 ? 1 : 99); vineRow(365, 1180, 4, 175, 1, b, ['#c9d27a', '#7a8a2a'], 1);
  tag(TX.decline, 540, 760, pop(t, T.sco - .2, .45), true, 44); tag(TX.prod, 620, 1340, pop(t, T.pro - .5, .45), false, 38); }
function shRevival(t) { bgPaper(t, .12); hills(t, { y: 1260 }); for (let r = 0; r < 3; r++) vineRow(150 + r * 40, 1080 + r * 170, 6, 160 - r * 6, .8 + r * .12, pop(t, T.rip - .5 + r * .25, .45), FIA);
  tag(TX.revival, 540, 560, pop(t, T.rip - .3, .45), true, 48); tag('Avellino', 540, 680, pop(t, T.ave2 - .3, .45), false, 38); if (t > T.tor - .4) for (let i = 0; i < 6; i++) sparkle(200 + i * 140, 900 + (i % 2) * 120, seg(t, T.tor - .4 + i * .08, T.tor + .7), 7, 40); }
function shAromas(t) { bgPaper(t, .1); glass(540, 1250, .9 * Math.min(1.05, pop(t, S.aromas + .05, .45)), WINE[0], WINE[1], .5, t);
  aromaDisc(flowersW, 230, 760, pop(t, T.fio - .45, .45), null, { r: 125 }); aromaDisc(honeyD, 540, 640, pop(t, T.mie - .45, .45), null, { r: 125 }); aromaDisc('spice', 850, 760, pop(t, T.spe - .45, .45), null, { r: 125 });
  tag(TX.aromas, 540, 450, pop(t, S.aromas + .1, .45), true, 46); }
function shAging(t) { bgPaper(t, .12); const u = io(seg(t, T.inv - .2, T.fru)); glass(380, 1150, .95 * Math.min(1.05, pop(t, S.aging + .05, .45)), lerpC(WINE[0], '#e8b860', u), lerpC(WINE[1], '#b9852a', u), .5, t);
  aromaDisc(hazel, 780, 1000, pop(t, T.noc - .5, .45), null, { r: 140 }); const kh = pop(t, T.inv - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(780, 640, .8 * Math.min(kh, 1.05), u); c.restore(); } tag(TX.aging, 540, 1480, pop(t, T.fru - .3, .45), true, 44); }
function lerpC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); }
function shWorld(t) { sea(false); if (!FM) return; const M = FM.wd, s = .98, cx = 500, cy = 330;
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.5], ['ITA', `rgba(201,166,70,${.25 + .4 * seg(t, S.world, T.sic)})`, K.wine, 2], ['AUS', `rgba(201,166,70,${.25 + .4 * seg(t, T.sic, T.aus)})`, K.wine, 2]]);
  [['avellino', S.world + .1], ['sicilia', T.sic - .3], ['mclaren', T.aus - .3]].forEach(([p, a]) => { const [x, y] = mapAt(M, p, s, cx, cy); pin(x, y, pop(t, a, .45)); });
  tag(TX.world, 540, 1400, pop(t, T.sic - .2, .45), true, 46); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, WINE[0], WINE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.bees - .05, shBees, 0, 1], [S.where - .05, shWhere, 0, 0], [S.docg - .05, shDocg, 0, 1], [S.decline - .05, shDecline, 0, 1], [S.revival - .05, shRevival, 0, 1],
  [S.aromas - .05, shAromas, 0, 1], [S.aging - .05, shAging, 0, 1], [S.world - .05, shWorld, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
