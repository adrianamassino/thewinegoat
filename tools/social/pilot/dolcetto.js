/* Reel "Dolcetto: not sweet at all" (Dec 2026) — uses kit.js, uses art.js. Dolcetto ("little sweet one") gives wines that are nearly always
   dry; the name may not refer to sugar but to the name of the hills where it grows; mainly Piedmont (Dogliani, Diano d'Alba, Alba, Ovada);
   Dogliani DOCG since 2005 (DOC 1974); a 1593 Dogliani ordinance is taken to refer to the variety; tannic and fruity, moderate or low
   acidity; many estates sell it early while Nebbiolo and Barbera mature, to be drunk within a few years; called Ormeasco in Liguria
   (Wikipedia, "Dolcetto"). Black cherry and blackberry among its aromas (MasterClass, Dolcetto wine guide). Map from Natural Earth (public
   domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'hills', 'where', 'docg', 'y1593', 'taste', 'early', 'liguria', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp'], ['map', 'tools/social/pilot/dolcettomap.js']]);
let DM = null; KIT.after = () => { DM = mapP(window.DOLCETTOMAP); };
const T = {
  dol: wordT(LI('hook'), 'dolcetto', .3), sec: wordT(LI('hook'), 'secco', .97),
  pic: wordT(LI('name'), 'piccolo', .35), dlc: wordT(LI('name'), 'dolce', .45), zuc: wordT(LI('name'), 'zucchero', .97),
  nom: wordT(LI('hills'), 'nome', .4), col: wordT(LI('hills'), 'colline', .75),
  pie: wordT(LI('where'), 'piemonte', .35), dog: wordT(LI('where'), 'dogliani', .6), alb: wordT(LI('where'), 'alba', .8), ova: wordT(LI('where'), 'ovada', .97),
  docg: wordT(LI('docg'), 'docg', .6), y05: wordT(LI('docg'), '2005', .97),
  ord: wordT(LI('y1593'), 'unordinanza', .2), y93: wordT(LI('y1593'), '1593', .55), nmn: wordT(LI('y1593'), 'nominarlo', .97),
  fru: wordT(LI('taste'), 'fruttati', .2), aci: wordT(LI('taste'), 'unacidità', .45), tan: wordT(LI('taste'), 'tannino', .97),
  ven: wordT(LI('early'), 'vendono', .2), neb: wordT(LI('early'), 'nebbiolo', .45), bar: wordT(LI('early'), 'barbera', .55), aff: wordT(LI('early'), 'riposano', .62), gio: wordT(LI('early'), 'giovane', .97),
  lig: wordT(LI('liguria'), 'liguria', .3), orm: wordT(LI('liguria'), 'ormeasco', .97),
  p2: wordT(LI('pay'), 'secco', .55),
};
const DOL = ['#3a2a5a', '#0e0820'], RUBY = ['#6a1040', '#22041a'];
/* ---------- drawings ---------- */
function dbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, DOL, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function parchment(x, y, w, h, k, rot = -.03) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,80,30,.35)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = -h / 2 + 80 + i * 44; c.beginPath(); c.moveTo(-w / 2 + 50, yy); c.lineTo(w / 2 - 50 - (i % 3) * 40, yy); c.stroke(); } c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 80, h / 2 - 70, 36, 0, 7); c.fill(); c.restore(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps the captions readable over the green hills
function cubesK(x, y, s, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); cubes(x, y, s * Math.min(k, 1.05), 3); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); dbunch(320, 1060, 1.1, pop(t, .35, .5), t, 4);
  glass(770, 1150, .9 * Math.min(1.05, pop(t, T.sec - .8, .45)), RUBY[0], RUBY[1], .55, t); tag(TX.dry, 770, 1450, pop(t, T.sec - .35, .45), true, 50); }
function shName(t) { bgPaper(t, .1); tag(TX.name, 540, 500, pop(t, S.name + .1, .45), true, 50); dbunch(540, 900, .7, pop(t, S.name + .05, .45), t, 3);
  cubesK(540, 1270, 1.7, pop(t, T.dlc - .3, .45)); qmark(720, 1170, 58, pop(t, T.zuc - .35, .4)); }
function shHills(t) { hills(t, {}); sun(860, 560, 70, t); tag(TX.hills, 540, 470, pop(t, T.col - .4, .45), true, 52); plateCap(); }
function shWhere(t) { sea(false); if (!DM) return; const M = DM.pm, s = 1.0, cx = 500, cy = 442, kp = seg(t, T.pie - .4, T.pie);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Piemonte', `rgba(201,166,70,${.08 + .3 * kp})`, '#8a6a3a', 2],
    ['ITA/Cuneo', null, 'rgba(138,106,58,.55)', 1.5], ['ITA/Asti', null, 'rgba(138,106,58,.55)', 1.5], ['ITA/Alessandria', null, 'rgba(138,106,58,.55)', 1.5], ['ITA/Turin', null, 'rgba(138,106,58,.55)', 1.5]]);
  const [tx, ty] = mapAt(M, 'torino', s, cx, cy); disc(tx, ty, 11, { fill: K.bronze }); tag('Torino', tx + 10, ty - 50, 1, false, 30);
  [['dogliani', 'Dogliani', T.dog, -10], ['alba', 'Alba', T.alb, 0], ['ovada', 'Ovada', T.ova, 0]].forEach(([p, n, a, dx]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .3, .45); if (k > 0) { pin(x, y, k); tag(n, x + dx, y - 92, k, true, 34); } });
  tag(TX.pm, 540, 1470, pop(t, T.pie - .3, .45), true, 46); vignette(); }
function shDocg(t) { bgPaper(t, .12); bottleB(540, 1130, 1.25, pop(t, S.docg + .05, .45), { glass: '#1a0a22', label: '#f2e6c8', band: K.wine }); stamp(TX.docg, 760, 640, pop(t, T.docg - .3, .4), .1, K.wine); }
function shY1593(t) { bgPaper(t, .14); calendarPage(300, 620, .6, pop(t, S.y1593 + .05, .45), '1593', 'Dogliani'); parchment(700, 1060, 540, 560, pop(t, T.ord - .3, .45), .04);
  dbunch(690, 1110, .42, pop(t, T.nmn - .55, .45), t, 2); }
function shTaste(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), RUBY[0], RUBY[1], .6, t);
  aromaDisc('blackcherry', 790, 760, pop(t, T.fru - .45, .45), null, { r: 115 }); aromaDisc('blackberry', 790, 1070, pop(t, T.fru - .2, .45), null, { r: 105 }); tag(TX.taste, 540, 470, pop(t, T.aci - .3, .45), true, 44); }
function shEarly(t) { bgPaper(t, .12); bottleB(270, 1100, .95, pop(t, S.early + .05, .45), { glass: '#1a0a22', label: '#f2e6c8', band: K.wine }); tag(TX.a1, 270, 1420, pop(t, S.early + .15, .45), false, 38);
  const kv = seg(t, T.ven - .2, T.ven + .6); if (kv > 0) arrowLine(380, 1260, lerp(380, 520, kv), 1260, 1, K.gold, 10);
  barrelS(720, 800, .85, pop(t, S.early + .2, .45)); tag('Nebbiolo', 720, 960, pop(t, T.neb - .25, .45), false, 34); barrelS(720, 1160, .85, pop(t, S.early + .3, .45)); tag('Barbera', 720, 1320, pop(t, T.bar - .25, .45), false, 34);
  const kh = pop(t, T.aff - .35, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(925, 980, .7 * Math.min(kh, 1.05), seg(t, T.aff - .2, S.liguria)); c.restore(); }
  tag(TX.young, 540, 470, pop(t, T.gio - .45, .45), true, 46); }
function shLiguria(t) { sea(false); if (!DM) return; const M = DM.pm, [cx, cy, s] = camEase([[0, 500, 442, 1.0], [T.lig - .5, 470, 700, 1.45]], t), kl = seg(t, T.lig - .4, T.lig + .2);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Piemonte', 'rgba(201,166,70,.2)', '#8a6a3a', 2], ['ITA:Liguria', `rgba(140,42,79,${.1 + .4 * kl})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'imperia', s, cx, cy); dbunch(x - 40, y - 170, .45, pop(t, T.orm - .6, .45), t, 3); tag(TX.liguria, 540, 1470, pop(t, T.orm - .35, .45), true, 48); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RUBY[0], RUBY[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.hills - .05, shHills, 0, 0], [S.where - .05, shWhere, 0, 0], [S.docg - .05, shDocg, 0, 1], [S.y1593 - .05, shY1593, 0, 1],
  [S.taste - .05, shTaste, 0, 1], [S.early - .05, shEarly, 0, 1], [S.liguria - .05, shLiguria, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
