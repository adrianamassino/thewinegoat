/* Reel "Negroamaro: black twice?" (Dec 2026) — uses kit.js, uses art.js. The name seems to mean "black and bitter", but the etymology is
   disputed: "amaro" may come from the Greek "mavro", black; grown almost only in Apulia, above all in Salento, the heel of Italy; very deep
   colour, rustic, perfume with an earthy bitterness; Salice Salentino (Brindisi and Lecce) is its best-known DOC, often blended with the
   scented Malvasia Nera (Wikipedia, "Negroamaro"). Named for its very dark wines, Latin and Greek roots both meaning black; long hot
   summers; deep-coloured, full-bodied, plenty of tannin, plum and prune, prone to bitter notes; a long tradition of rosato; Salice Salentino
   red or rosé (Vinorandum, "Negroamaro"). Maps from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'color', 'where', 'hot', 'taste', 'rosato', 'salice', 'malv', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/negroamaromap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.NEGROAMAROMAP); };
const T = {
  ner: wordT(LI('hook'), 'nero', .35), ama: wordT(LI('hook'), 'amaro', .45), due: wordT(LI('hook'), 'due', .75), neg: wordT(LI('hook'), 'negroamaro', .97),
  lat: wordT(LI('name'), 'latino', .3), gre: wordT(LI('name'), 'greco', .55), ne2: wordT(LI('name'), 'nero', .97),
  col: wordT(LI('color'), 'colore', .6), scu: wordT(LI('color'), 'scuro', .97),
  pug: wordT(LI('where'), 'puglia', .3), sal: wordT(LI('where'), 'salento', .65), tac: wordT(LI('where'), 'tacco', .85),
  est: wordT(LI('hot'), 'lestate', .3), cal: wordT(LI('hot'), 'calda', .97),
  pie: wordT(LI('taste'), 'pieni', .15), tan: wordT(LI('taste'), 'tannino', .35), pru: wordT(LI('taste'), 'prugna', .6), amg: wordT(LI('taste'), 'amarognola', .97),
  lun: wordT(LI('rosato'), 'lunga', .45), ros: wordT(LI('rosato'), 'rosato', .97),
  sli: wordT(LI('salice'), 'salice', .6), rr: wordT(LI('salice'), 'rosso', .85),
  mal: wordT(LI('malv'), 'malvasia', .55), pro: wordT(LI('malv'), 'profumata', .97),
  p2: wordT(LI('pay'), 'ma', .6),
};
const NEG = ['#2a1030', '#0a0410'], DARK = ['#4a0620', '#120208'], ROSE = ['#f0707e', '#c8404e'], MALV = ['#5a2050', '#200818'];
/* ---------- drawings ---------- */
function gbunch(x, y, s, k, t, n = 3, cols = NEG) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function inkDot(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-r * .3, -r * .3, 4, 0, 0, r); g.addColorStop(0, '#3a2a3a'); g.addColorStop(1, '#0a050a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); }
function heat(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = .5 * Math.min(1, k); c.strokeStyle = '#e0a040'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { const x = 300 + i * 160; c.beginPath(); for (let y = 1350; y > 1000; y -= 10) c.lineTo(x + Math.sin(y / 30 + t * 4 + i) * 14, y); c.stroke(); } c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3, cols = NEG) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-170, -130, 340, 260, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -32, .34, cols, 0, n); fitTxt(lab, 0, 86, 40, 300, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function bitterDisc(x, y, r) { c.save(); c.fillStyle = '#6a4a2a'; c.beginPath(); c.ellipse(x, y, r * .55, r * .35, -.4, 0, 7); c.fill(); c.strokeStyle = '#3a2410'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - r * .45, y + r * .2); c.lineTo(x + r * .45, y - r * .2); c.stroke(); c.restore(); }   // a coffee-bean-like mark for a bitter note
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); gbunch(540, 1000, 1.05, pop(t, .35, .5), t, 4);
  tag('nero', 330, 1350, pop(t, T.ner - .3, .45), true, 50); txt('+', 540, 1366, 60 * Math.min(1, pop(t, T.ama - .4, .4)), { serif: true, w: 800, col: K.gold });
  tag('amaro', 750, 1350, pop(t, T.ama - .3, .45) * (1 - seg(t, T.due - .4, T.due - .15)), false, 50); tag('nero', 750, 1350, pop(t, T.due - .2, .45), true, 50); }
function shName(t) { bgPaper(t, .1); inkDot(300, 900, 130, pop(t, S.name + .05, .45)); inkDot(780, 900, 130, pop(t, T.gre - .4, .45)); tag(TX.lat, 300, 1110, pop(t, T.lat - .3, .45), true, 40); tag(TX.gre, 780, 1110, pop(t, T.gre - .3, .45), true, 40);
  txt('=', 540, 930, 110 * Math.min(1, pop(t, T.ne2 - .5, .4)), { serif: true, w: 800, col: K.wine }); gbunch(540, 1300, .55, pop(t, T.ne2 - .4, .45), t, 3); }
function shColor(t) { bgPaper(t, .1); glass(540, 1150, 1.1 * Math.min(1.05, pop(t, S.color + .05, .45)), DARK[0], DARK[1], .62, t); tag(TX.color, 540, 470, pop(t, T.col - .3, .45), true, 46); }
function shWhere(t) { sea(false); if (!NM) return; const M = NM.it, [cx, cy, s] = camEase([[0, 520, 600, .9], [T.sal - .5, 820, 760, 1.7]], t), ks = seg(t, T.sal - .4, T.sal);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['BIH', K.land2, '#b49a6c', 2],
    ['MNE', K.land2, '#b49a6c', 2], ['ALB', K.land2, '#b49a6c', 2], ['TUN', K.land2, '#b49a6c', 2], ['DZA', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2],
    ...['Lecce', 'Brindisi', 'Taranto'].map((p) => ['ITA/' + p, `rgba(140,42,79,${.12 + .45 * ks})`, K.wine, 2])]);
  tag(TX.where, 540, 1470, pop(t, T.pug - .3, .45), true, 46); tag('il tacco d’Italia', 700, 600, pop(t, T.tac - .35, .45), false, 38); vignette(); }
function shHot(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6d9a0'); g.addColorStop(1, '#f0c27a'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(540, 780, 140, t); heat(t, seg(t, S.hot, S.hot + .6));
  thermoM(860, 1150, .8, pop(t, T.cal - .5, .45), .85 * io(seg(t, T.cal - .4, T.cal + .4))); tag(TX.hot, 540, 470, pop(t, T.est - .3, .45), true, 46); }
function shTaste(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), DARK[0], DARK[1], .6, t); aromaDisc('plum', 790, 700, pop(t, T.pru - .45, .45), null, { r: 115 });
  aromaDisc(bitterDisc, 790, 1010, pop(t, T.amg - .5, .45), null, { r: 100 }); tag(TX.bitter, 790, 1160, pop(t, T.amg - .35, .45), false, 32); tag(TX.taste, 540, 470, pop(t, T.pie - .3, .45), true, 44); }
function shRosato(t) { bgPaper(t, .12); glass(540, 1150, 1.05 * Math.min(1.05, pop(t, S.rosato + .05, .45)), ROSE[0], ROSE[1], .55, t); if (t > T.ros - .4) for (let i = 0; i < 7; i++) sparkle(540 + (rnd(i) - .5) * 520, 950 + (rnd(i + 2) - .5) * 380, seg(t, T.ros - .4 + i * .05, T.ros + .8), 8, 70);
  tag(TX.rosato, 540, 470, pop(t, T.lun - .3, .45), true, 44); }
function shSalice(t) { sea(false); if (!NM) return; const M = NM.sa, s = 1.0, cx = 500, cy = 474;
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2], ['ITA/Bari', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Matera', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Taranto', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Lecce', 'rgba(140,42,79,.2)', K.wine, 2], ['ITA/Brindisi', 'rgba(140,42,79,.2)', K.wine, 2]]);
  [['lecce', 'Lecce'], ['brindisi', 'Brindisi']].forEach(([p, n]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10, { fill: K.bronze }); tag(n, x + 70, y + 10, 1, false, 30); });
  const [x, y] = mapAt(M, 'salice', s, cx, cy), k = pop(t, T.sli - .35, .45); if (k > 0) { pin(x, y, k); tag('Salice Salentino', x - 60, y - 92, k, true, 34); }
  glass(220, 1230, .5 * Math.min(1.05, pop(t, T.rr - .4, .45)), DARK[0], DARK[1], .6, t); glass(360, 1230, .5 * Math.min(1.05, pop(t, T.rr - .1, .45)), ROSE[0], ROSE[1], .55, t + 1);
  tag(TX.salice, 540, 1470, pop(t, T.sli - .25, .45), true, 40); vignette(); }
function shMalv(t) { bgPaper(t, .1); card(300, 1000, TX.a1, pop(t, S.malv + .05, .45), t, true, 4); txt('+', 540, 1020, 90 * Math.min(1, pop(t, T.mal - .5, .4)), { serif: true, w: 800, col: K.gold }); card(780, 1000, 'Malvasia nera', pop(t, T.mal - .35, .45), t, false, 2, MALV);
  aromaDisc('blossom', 780, 700, pop(t, T.pro - .5, .45), null, { r: 90 }); tag('Salice Salentino', 540, 1360, pop(t, S.malv + .2, .45), false, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(380, 1250, .85, DARK[0], DARK[1], .62, t); glass(700, 1250, .85, ROSE[0], ROSE[1], .55, t + 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.color - .05, shColor, 0, 1], [S.where - .05, shWhere, 0, 0], [S.hot - .05, shHot, 0, 0], [S.taste - .05, shTaste, 0, 1],
  [S.rosato - .05, shRosato, 0, 1], [S.salice - .05, shSalice, 0, 0], [S.malv - .05, shMalv, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
