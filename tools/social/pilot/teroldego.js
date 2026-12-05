/* Reel "Teroldego: Syrah's uncle" (Dec 2026) — uses kit.js, uses art.js. Teroldego grows in the Campo Rotaliano, an alluvial plain between the
   Adige and the Noce (Trentino); Teroldego Rotaliano DOC since 18 February 1971; DNA shows it is a full sibling of Dureza, a French variety that
   is one parent of Syrah; dark colour, a hint of spice, soft and velvety with round tannins; the name may come from the 'tirelle' wire
   training, a legend links it to "gold of the Tyrol" (Wikipedia, "Teroldego"); Lagrein is a descendant of Teroldego and is related to Syrah
   (Wikipedia, "Lagrein"). Maps from Natural Earth (public domain; the Noce is drawn by hand, approximate); everything else is drawn. */
'use strict';
kitScenes(['hook', 'dna', 'where', 'doc', 'wine', 'name', 'lagrein', 'family', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-looking-back-with-grape-bunch.webp'], ['map', 'tools/social/pilot/teroldegomap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TEROLDEGOMAP); };
const T = {
  ter: wordT(LI('hook'), 'teroldego', .1), tre: wordT(LI('hook'), 'trentino', .45), zio: wordT(LI('hook'), 'nipote', .75), syr: wordT(LI('hook'), 'syrah', .97),
  fra: wordT(LI('dna'), 'fratello', .2), dur: wordT(LI('dna'), 'dureza', .35), gen: wordT(LI('dna'), 'genitori', .8), sy2: wordT(LI('dna'), 'syrah', .97),
  cam: wordT(LI('where'), 'campo', .3), pia: wordT(LI('where'), 'piana', .55), adi: wordT(LI('where'), 'ladige', .85), noc: wordT(LI('where'), 'noce', .97),
  y71: wordT(LI('doc'), '1971', .9),
  scu: wordT(LI('wine'), 'scuro', .3), spe: wordT(LI('wine'), 'speziati', .45), mor: wordT(LI('wine'), 'morbidi', .6), tan: wordT(LI('wine'), 'tannini', .85),
  tir: wordT(LI('name'), 'tirelle', .3), leg: wordT(LI('name'), 'leggenda', .65), tiro: wordT(LI('name'), 'tirolo', .97),
  lag: wordT(LI('lagrein'), 'lagrein', .1), alt: wordT(LI('lagrein'), 'alto', .4), dis: wordT(LI('lagrein'), 'discende', .7),
  par: wordT(LI('family'), 'parenti', .97),
  p2: wordT(LI('pay'), 'dalle', .55),
};
const TER = ['#4a1a4a', '#14041a'], DEEP = ['#4a0a2a', '#14020c'];
/* ---------- drawings ---------- */
function rbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, TER, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3) {   // a family-tree card: a small bunch and the grape's name
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-150, -120, 300, 240, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .32, TER, 0, n); fitTxt(lab, 0, 80, 40, 260, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function link(x1, y1, x2, y2, k, dash) { if (k <= 0) return; c.save(); c.strokeStyle = K.bronze; c.lineWidth = 6; if (dash) c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x1, y1); const xm = lerp(x1, x2, Math.min(1, k)), ym = lerp(y1, y2, Math.min(1, k)); c.lineTo(xm, ym); c.stroke(); c.restore(); }
function wires(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#7a5a3a'; c.lineWidth = 14; [-300, 0, 300].forEach((a) => { c.beginPath(); c.moveTo(x + a, y + 260); c.lineTo(x + a, y - 160); c.stroke(); });
  c.strokeStyle = 'rgba(90,90,90,.8)'; c.lineWidth = 4; [-120, -40, 40].forEach((b) => { c.beginPath(); c.moveTo(x - 320, y + b); c.quadraticCurveTo(x, y + b + 20, x + 320, y + b); c.stroke(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); card(340, 1000, 'Teroldego', pop(t, T.ter - .2, .45), t, true, 4); card(760, 1260, 'Syrah', pop(t, T.syr - .4, .45), t, false, 3);
  link(440, 1080, 650, 1180, seg(t, T.zio - .3, T.zio + .3), true); }
function tree(t, kD, kT, kS, kL, hot) {   // Dureza and Teroldego (siblings), Syrah below Dureza, Lagrein below Teroldego
  link(330, 720, 750, 720, Math.min(kD, kT), false); card(330, 720, 'Dureza', kD, t, hot.includes('D'), 2); card(750, 720, 'Teroldego', kT, t, hot.includes('T'), 4);
  link(330, 840, 330, 1080, kS, false); card(330, 1200, 'Syrah', kS, t, hot.includes('S'), 3); link(750, 840, 750, 1080, kL, false); card(750, 1200, 'Lagrein', kL, t, hot.includes('L'), 5); }
function shDna(t) { bgPaper(t, .1); tree(t, pop(t, T.dur - .4, .45), pop(t, S.dna + .05, .45), seg(t, T.gen - .4, T.sy2), 0, t > T.sy2 - .2 ? 'TS' : 'T');
  tag(TX.sib, 540, 470, pop(t, T.fra - .3, .45), true, 44); tag(TX.parent, 540, 1480, pop(t, T.gen - .3, .45), false, 36); }
function shWhere(t) { sea(false); if (!TM) return; const M = TM.tn, cm = camEase([[0, 500, 480, 1.0], [T.cam - .4, 465, 690, 1.45]], t), [cx, cy, s] = cm;
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA/Bozen', K.land2, 'rgba(138,106,58,.6)', 1.5], ['ITA/Trento', 'rgba(201,166,70,.28)', K.wine, 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Adige || [], seg(t, T.adi - .5, T.adi + .3) * .7 + .3, s, 7); riverLine(['noce0', 'noce1', 'noce2', 'noce3', 'noce4'].map((p) => M.pt[p]), seg(t, T.noc - .5, T.noc + .2), s, 6); c.restore();
  const [mx, my] = mapAt(M, 'mezzolombardo', s, cx, cy), kc = pop(t, T.cam - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc) * .45; c.fillStyle = K.wine; c.beginPath(); c.ellipse(mx + 20, my, 70 * s, 50 * s, .3, 0, 7); c.fill(); c.restore(); }
  tag(TX.where, 540, 1470, pop(t, T.cam - .2, .45), true, 44); const [tx, ty] = mapAt(M, 'trento', s, cx, cy); disc(tx, ty, 11, { fill: K.bronze }); tag('Trento', tx + 70, ty + 30, 1, false, 32); vignette(); }
function shDoc(t) { bgPaper(t, .12); bottleB(540, 1120, 1.25, pop(t, S.doc + .05, .45), { glass: '#1e0a1e', label: '#f2e6c8', band: K.wine }); stamp(TX.doc, 760, 640, pop(t, T.y71 - .35, .4), .1, K.wine); }
function shWine(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.wine + .05, .45)), DEEP[0], DEEP[1], .6, t); aromaDisc('spice', 780, 820, pop(t, T.spe - .45, .45), null, { r: 120 });
  aromaDisc('peppercorns', 780, 1140, pop(t, T.mor - .45, .45), null, { r: 100 }); tag(TX.wine, 540, 470, pop(t, T.scu - .3, .45), true, 44); }
function shName(t) { bgPaper(t, .14); const kw = pop(t, S.name + .05, .45); wires(540, 900, kw);   // the wires carry leaves and a few bunches, so the frame is never bare
  if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); [[300, 792, -.3], [450, 806, .4], [640, 806, -.2], [790, 792, .3]].forEach(([x, y, r]) => vineLeaf(x, y, .55, 0, r)); c.restore(); rbunch(380, 900, .42, kw, t, 2); rbunch(700, 900, .42, kw, t, 3); } tag(TX.name, 540, 520, pop(t, T.tir - .2, .45), true, 46); const kg = pop(t, T.leg - .3, .45);
  if (kg > 0) { nugget(540, 1300, 1.1, kg, t); tag(TX.gold, 540, 1480, kg, true, 44); } }
function shLagrein(t) { bgPaper(t, .1); tree(t, .0, 1, 0, seg(t, T.lag - .4, T.dis + .2), 'L'); tag(TX.lagrein, 540, 470, pop(t, T.dis - .3, .45), true, 44); }
function shFamily(t) { bgPaper(t, .1); tree(t, 1, 1, 1, 1, t > T.par - .5 ? 'TSL' : 'T'); tag(TX.family, 540, 470, pop(t, S.family + .1, .45), true, 44); if (t > T.par - .4) [[330, 1200], [750, 720], [750, 1200]].forEach(([x, y], i) => sparkle(x, y, seg(t, T.par - .4 + i * .1, T.par + .6), 9, 120)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, DEEP[0], DEEP[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.dna - .05, shDna, 0, 1], [S.where - .05, shWhere, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.wine - .05, shWine, 0, 1], [S.name - .05, shName, 0, 1],
  [S.lagrein - .05, shLagrein, 0, 1], [S.family - .05, shFamily, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
