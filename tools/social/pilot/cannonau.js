/* Reel "Cannonau: the Sardinian twin" (Dec 2026) — uses kit.js, uses art.js. Cannonau is genetically identical to Grenache/Garnacha, with some
   differences from centuries of isolation; Decanter dates its arrival to the 14th century, when the Kingdom of Aragon conquered Sardinia (an
   origin still debated in Sardinia); the Cannonau di Sardegna DOC was established in 1972 and covers the whole island, with three subzones
   (Nepente di Oliena, Jerzu, Capo Ferrato); it is the largest vineyard area of the island, a little more than a quarter of all plantings
   (Anthony Rose, 2022); full-bodied, high in alcohol, soft acidity, light tannins, red fruit, some floral and white-pepper notes (Decanter,
   "What is Cannonau?"). Maps from Natural Earth (public domain); everything else is drawn (no regional emblems). */
'use strict';
kitScenes(['hook', 'dna', 'origin', 'isolation', 'doc', 'share', 'style', 'aromas', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp'], ['map', 'tools/social/pilot/cannonaumap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.CANNONAUMAP); };
const T = {
  can: wordT(LI('hook'), 'cannonau', .1), sar: wordT(LI('hook'), 'sardegna', .4), gem: wordT(LI('hook'), 'gemelli', .6), fra: wordT(LI('hook'), 'francia', .8), spa: wordT(LI('hook'), 'spagna', .97),
  dna: wordT(LI('dna'), 'dna', .1), ste: wordT(LI('dna'), 'stessa', .35), gre: wordT(LI('dna'), 'grenache', .6), gar: wordT(LI('dna'), 'garnacha', .9),
  dis: wordT(LI('origin'), 'discute', .3), tre: wordT(LI('origin'), 'trecento', .7), ara: wordT(LI('origin'), 'aragonesi', .97),
  sec: wordT(LI('isolation'), 'secoli', .1), car: wordT(LI('isolation'), 'carattere', .75),
  doc: wordT(LI('doc'), 'doc', .45), y72: wordT(LI('doc'), '1972', .6), iso: wordT(LI('doc'), 'lisola', .97),
  vig: wordT(LI('share'), 'vigneti', .5), qua: wordT(LI('share'), 'quarto', .97),
  pie: wordT(LI('style'), 'pieni', .2), cal: wordT(LI('style'), 'caldi', .35), aci: wordT(LI('style'), 'unacidità', .55), tan: wordT(LI('style'), 'tannini', .85),
  fru: wordT(LI('aromas'), 'frutti', .25), fio: wordT(LI('aromas'), 'fiori', .65), pep: wordT(LI('aromas'), 'pepe', .9),
  p2: wordT(LI('pay'), 'con', .55),
};
const CAN = ['#6a2a4a', '#2a0818'], RUBY = ['#a8203a', '#4a0614'], ESC = (x, y, w, k) => flagHorz(x, y, w, k, ['#c60b1e', '#ffc400', '#ffc400', '#c60b1e']);
/* ---------- drawings ---------- */
function rbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, CAN, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function hbar(x, y, w, v, k, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); fitTxt(lab, x - 20, y + 4, 38, 260, { w: 800, col: K.bronze, al: 'right' }); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 26, w, 52, 26); c.fill();
  c.fillStyle = K.wine; rr(x, y - 26, Math.max(52, w * v * Math.min(1, k)), 52, 26); c.fill(); c.restore(); }
function whitePepper(x, y, r) { [[-.3, .2], [.05, .3], [.38, .15], [-.12, -.08], [.22, -.12], [0, -.38], [-.38, -.25]].forEach(([a, b], i) => { const g = c.createRadialGradient(x + a * r - r * .05, y + b * r - r * .05, 2, x + a * r, y + b * r, r * .2);
  g.addColorStop(0, '#fbf4e2'); g.addColorStop(1, '#cdbb92'); c.fillStyle = g; c.beginPath(); c.arc(x + a * r, y + b * r, r * .19, 0, 7); c.fill(); }); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); rbunch(540, 1050, 1.15, pop(t, .35, .5), t, 4); tag(TX.a1, 540, 1330, pop(t, T.sar - .3, .45), true, 46);
  rbunch(200, 1150, .7, pop(t, T.fra - .4, .45), t, 2); flagFR(200, 1450, 130, pop(t, T.fra - .3, .45)); rbunch(880, 1150, .7, pop(t, T.spa - .4, .45), t, 3); ESC(880, 1450, 130, pop(t, T.spa - .3, .45)); }
function shDna(t) { bgPaper(t, .1); const k = pop(t, T.dna - .3, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); helix(540, 700, 2.6, t); c.restore(); } tag(TX.dna, 540, 960, pop(t, T.ste - .3, .45), true, 48);
  [[200, TX.a1, T.ste - .2, null], [540, TX.fr, T.gre - .3, flagFR], [880, TX.es, T.gar - .3, ESC]].forEach(([x, lab, a, fl]) => { const kk = pop(t, a, .45); rbunch(x, 1220, .62, kk, t, 3); tag(lab, x, 1440, kk, false, 38); if (fl) fl(x, 1060, 100, kk); }); }
function shOrigin(t) { sea(false); if (!NM) return; const M = NM.md, s = 1.0, cx = 500, cy = 400;
  drawMap(M, s, cx, cy, [['PRT', K.land2, '#b49a6c', 1.5], ['FRA', K.land2, '#b49a6c', 1.5], ['CHE', K.land2, '#b49a6c', 1.5], ['DZA', K.land2, '#b49a6c', 1.5], ['TUN', K.land2, '#b49a6c', 1.5], ['MAR', K.land2, '#b49a6c', 1.5],
    ['ESP', `rgba(198,11,30,${.12 + .3 * seg(t, T.ara - .4, T.ara)})`, '#8a6a3a', 2], ['ITA', K.land2, '#b49a6c', 2], ['ITA:Sardegna', 'rgba(140,42,79,.45)', K.wine, 2.5]]);
  const a = M.pt.zaragoza, b = M.pt.sard, R = [a, [a[0] + 120, a[1] + 20], [b[0] - 160, b[1] + 30], b], rk = io(seg(t, T.tre - .4, T.ara + .2)); c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 8); c.restore();
  qmark(860, 620, 70, pop(t, T.dis - .4, .45) * (1 - seg(t, T.tre - .2, T.tre + .2))); calendarPage(820, 1380, .5, pop(t, T.tre - .4, .45), '1300', TX.cent); tag(TX.y1300, 360, 1420, pop(t, T.ara - .3, .45), true, 36); vignette(); }
function shIsolation(t) { sea(false); if (!NM) return; const M = NM.sa, s = .86, cx = 520, cy = 760;
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#b49a6c', 1.5], ['ITA:Sardegna', `rgba(140,42,79,${.15 + .3 * seg(t, T.car - .4, T.car)})`, K.wine, 3]]);
  tag(TX.isol, 540, 1450, pop(t, T.car - .3, .45), true, 46); calendarPage(860, 470, .42, pop(t, T.sec - .3, .45), '600+', TX.years); vignette(); }
function shDoc(t) { sea(false); if (!NM) return; const M = NM.sa, s = .86, cx = 520, cy = 760, ki = seg(t, T.iso - .5, T.iso);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#b49a6c', 1.5], ['ITA:Sardegna', `rgba(201,166,70,${.25 + .45 * ki})`, K.wine, 3]]);
  [['oliena', 'Oliena'], ['jerzu', 'Jerzu'], ['muravera', 'Capo Ferrato']].forEach(([p, n], i) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, T.iso + .1 + i * .15, .4); if (k > 0) { disc(x, y, 12, { fill: K.wine }); tag(n, x - 170, y, k, false, 34); } });
  stamp(TX.doc, 300, 520, pop(t, T.y72 - .3, .4), -.14, K.wine); tag(TX.isola, 540, 1450, pop(t, T.iso - .3, .45), true, 44); vignette(); }
function shShare(t) { bgPaper(t, .12); const u = io(seg(t, T.vig, T.qua + .2)), k = pop(t, S.share + .05, .45);
  if (k > 0) { c.save(); c.translate(540, 1000); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.fillStyle = '#e2c98f'; c.beginPath(); c.arc(0, 0, 260, 0, 7); c.fill(); c.shadowColor = 'transparent'; txt('Sardegna', 0, 150, 46, { serif: true, w: 800, col: K.bronze });   // the whole island's vineyards, in a stronger sand
    c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 260, -Math.PI / 2, -Math.PI / 2 + 6.283 * .27 * u); c.closePath(); c.fill(); c.strokeStyle = K.foam; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 260, 0, 7); c.stroke(); c.restore(); }
  tag(TX.quarter, 540, 1380, pop(t, T.qua - .3, .45), true, 44); tag(TX.a1, 540, 560, k, false, 44); }
function shStyle(t) { bgPaper(t, .1); glass(250, 1150, .95 * Math.min(1.05, pop(t, S.style + .05, .45)), RUBY[0], RUBY[1], .6, t);
  [[TX.b1, .9, T.pie], [TX.b2, .9, T.cal], [TX.b3, .3, T.aci], [TX.b4, .3, T.tan]].forEach(([lab, v, a], i) => hbar(680, 860 + i * 140, 330, v * io(seg(t, a - .3, a + .4)), pop(t, a - .4, .45), lab));
  tag(TX.style, 540, 520, pop(t, S.style + .1, .45), true, 44); }
function shAromas(t) { bgPaper(t, .1); glass(540, 1250, .9 * Math.min(1.05, pop(t, S.aromas + .05, .45)), RUBY[0], RUBY[1], .6, t);
  aromaDisc('raspberry', 230, 760, pop(t, T.fru - .45, .45), null, { r: 125 }); aromaDisc('rose', 540, 640, pop(t, T.fio - .45, .45), null, { r: 125 }); aromaDisc(whitePepper, 850, 760, pop(t, T.pep - .45, .45), null, { r: 125 });
  tag(TX.aromas, 540, 450, pop(t, S.aromas + .1, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RUBY[0], RUBY[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.dna - .05, shDna, 0, 1], [S.origin - .05, shOrigin, 0, 0], [S.isolation - .05, shIsolation, 0, 0], [S.doc - .05, shDoc, 0, 0], [S.share - .05, shShare, 0, 1],
  [S.style - .05, shStyle, 0, 1], [S.aromas - .05, shAromas, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
