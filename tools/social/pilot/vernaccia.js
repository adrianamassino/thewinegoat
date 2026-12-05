/* Reel "Vernaccia di San Gimignano: Italy's first DOC" (Dec 2026) — uses kit.js, uses art.js. The first Italian wine to be awarded DOC status,
   in 1966; DOCG on 9 July 1993; first recorded in the San Gimignano archives in 1276; Dante mentions it in Purgatorio XXIV, about Pope
   Martin IV, who ate eels from Bolsena pickled in it; dry, crisp acidity, slightly bitter finish; at least 90% Vernaccia; the Riserva ages at
   least 12 months, 4 of them in bottle (Wikipedia, "Vernaccia di San Gimignano"). The quoted verse is Dante's (public domain). Map from
   Natural Earth (public domain); everything else is drawn (no portraits, no emblems). */
'use strict';
kitScenes(['hook', 'doc', 'town', 'y1276', 'dante', 'quote', 'taste', 'rules', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/vernacciamap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VERNACCIAMAP); };
const T = {
  pri: wordT(LI('hook'), 'primo', .1), tos: wordT(LI('hook'), 'toscano', .6), ver: wordT(LI('hook'), 'vernaccia', .8),
  y66: wordT(LI('doc'), '1966', .35), y93: wordT(LI('doc'), '1993', .97),
  san: wordT(LI('town'), 'gimignano', .5), tor: wordT(LI('town'), 'torri', .97),
  dc2: wordT(LI('y1276'), 'documento', .2), y76: wordT(LI('y1276'), '1276', .6), arc: wordT(LI('y1276'), 'archivi', .8),
  dan: wordT(LI('dante'), 'dante', .1), pur: wordT(LI('dante'), 'purgatorio', .3), mar: wordT(LI('dante'), 'martino', .45), ang: wordT(LI('dante'), 'anguille', .65), bol: wordT(LI('dante'), 'bolsena', .75),
  dig: wordT(LI('quote'), 'digiuno', .35), an2: wordT(LI('quote'), 'languille', .55), vq: wordT(LI('quote'), 'vernaccia', .95),
  sec: wordT(LI('taste'), 'secco', .2), aci: wordT(LI('taste'), 'unacidità', .4), fin: wordT(LI('taste'), 'finale', .65),
  p90: wordT(LI('rules'), '90', .2), ris: wordT(LI('rules'), 'riserva', .5), dod: wordT(LI('rules'), 'dodici', .7), qua: wordT(LI('rules'), 'quattro', .85),
  p2: wordT(LI('pay'), '750', .6),
};
const VB = ['#e4da8e', '#a89c3c'], PALE = ['#f4ecbc', '#dccd74'];
/* ---------- drawings ---------- */
function vbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, VB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function towers(x, y, s, k) {   // a hill town of tall stone towers (generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9ab86a'; c.beginPath(); c.ellipse(0, 170, 380, 150, 0, Math.PI, 0); c.fill();
  [[-250, 60, 120, '#d8b884'], [-170, 70, 300, '#c9a874'], [-110, 60, 230, '#d4b27e'], [-40, 70, 360, '#c2a06a'], [30, 60, 260, '#d2ae78'], [90, 70, 330, '#c8a670'], [160, 60, 210, '#d6b680'], [230, 70, 150, '#ccab76']].forEach(([a, w, h, col]) => {
    c.fillStyle = col; c.fillRect(a - w / 2, 120 - h, w, h + 40); c.fillStyle = 'rgba(80,50,20,.4)'; for (let j = 0; j < Math.floor(h / 70); j++) c.fillRect(a - 7, 150 - h + j * 70, 14, 22); });
  c.fillStyle = '#b8443a'; [[-200, 10, 130, 70], [100, 30, 150, 60]].forEach(([a, b, w, h]) => { c.fillStyle = '#e0c08a'; c.fillRect(a, 110 - h + b, w, h); c.fillStyle = '#b8443a'; c.beginPath(); c.moveTo(a - 8, 110 - h + b); c.lineTo(a + w / 2, 80 - h + b); c.lineTo(a + w + 8, 110 - h + b); c.fill(); }); c.restore(); }
function parchment(x, y, w, h, k, rot = -.03, lines = 6) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,80,30,.35)'; c.lineWidth = 4; for (let i = 0; i < lines; i++) { const yy = -h / 2 + 80 + i * 48; c.beginPath(); c.moveTo(-w / 2 + 50, yy); c.lineTo(w / 2 - 50 - (i % 3) * 40, yy); c.stroke(); } c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 80, h / 2 - 70, 34, 0, 7); c.fill(); c.restore(); }
function book(x, y, s, k) {   // an open book
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 20; c.fillStyle = '#7a2a2a'; rr(-330, -200, 660, 420, 20); c.fill(); c.shadowColor = 'transparent';
  [-1, 1].forEach((d) => { c.fillStyle = '#fbf3dc'; c.beginPath(); c.moveTo(0, -180); c.quadraticCurveTo(d * 150, -210, d * 310, -180); c.lineTo(d * 310, 190); c.quadraticCurveTo(d * 150, 165, 0, 195); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,90,50,.35)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = -130 + i * 42; c.beginPath(); c.moveTo(d * 40, yy); c.lineTo(d * 270, yy - 6); c.stroke(); } }); c.restore(); }
function eel(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a6a4a'; c.lineCap = 'round'; c.lineWidth = 34; c.beginPath();
  for (let i = 0; i <= 30; i++) { const u = i / 30, xx = -220 + u * 440, yy = Math.sin(u * 7 + t * 3) * 40 * (1 - u * .3); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.fillStyle = '#4a5a3a'; c.beginPath(); c.ellipse(232, Math.sin(7 + t * 3) * 28, 34, 22, 0, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(246, Math.sin(7 + t * 3) * 28 - 6, 6, 0, 7); c.fill(); c.restore(); }
function bitterDisc(x, y, r) { c.save(); c.fillStyle = '#c8a878'; c.beginPath(); c.ellipse(x, y, r * .3, r * .5, .5, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,60,30,.5)'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x - r * .2 + i * 6, y - r * .3); c.lineTo(x + r * .15 + i * 6, y + r * .35); c.stroke(); } c.restore(); }   // an almond-like kernel for the slightly bitter finish
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 80); glass(330, 1160, .95 * Math.min(1.05, pop(t, .4, .5)), PALE[0], PALE[1], .5, t);
  medal(780, 1050, 1.5, pop(t, T.pri - .3, .45), '1ª'); vbunch(780, 1380, .5, pop(t, T.ver - .5, .45), t, 3); }
function shDoc(t) { bgPaper(t, .12); bottleB(320, 1130, 1.15, pop(t, S.doc + .05, .45), { glass: '#cfe0a8', label: '#f2e6c8', band: K.gold }); stamp(TX.doc, 760, 760, pop(t, T.y66 - .35, .4), -.1); stamp(TX.docg, 760, 1060, pop(t, T.y93 - .35, .4), .08, K.wine); }
function shTown(t) { sea(false); if (!VM) return; const M = VM.to, [cx, cy, s] = camEase([[0, 470, 573, 1.0], [S.town + .3, 380, 470, 1.6]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ...['Umbria', 'Lazio', 'Emilia-Romagna', 'Liguria', 'Marche'].map((r) => ['ITA:' + r, null, 'rgba(138,106,58,.5)', 1.5]), ['ITA:Toscana', 'rgba(201,166,70,.2)', '#8a6a3a', 2], ['ITA/Siena', 'rgba(140,42,79,.25)', K.wine, 2]]);
  [['firenze', 'Firenze'], ['siena', 'Siena']].forEach(([p, n]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10, { fill: K.bronze }); tag(n, x + 70, y, 1, false, 30); });
  const [x, y] = mapAt(M, 'sangimignano', s, cx, cy), k = pop(t, T.san - .35, .45); towers(x, y + 70, .3, pop(t, T.tor - .5, .45));   // the town of towers, drawn on its own spot
  if (k > 0) { pin(x, y, k); tag('San Gimignano', x - 40, y - 92, k, true, 34); } tag(TX.town, 540, 1470, pop(t, S.town + .15, .45), true, 44); vignette(); }
function shY1276(t) { bgPaper(t, .14); calendarPage(300, 620, .6, pop(t, S.y1276 + .05, .45), '1276', 'San Gimignano'); parchment(700, 1070, 540, 560, pop(t, T.dc2 - .35, .45), .04); vbunch(690, 1110, .4, pop(t, T.y76 - .2, .45), t, 2); }
function shDante(t) { bgPaper(t, .12); laurel(540, 620, 1.0, pop(t, T.dan - .3, .45)); tag('Purgatorio', 540, 630, pop(t, T.pur - .3, .45), true, 42); book(540, 1030, .9, pop(t, S.dante + .05, .45));
  eel(450, 1360, .7, pop(t, T.ang - .4, .45), t); glass(860, 1300, .55 * Math.min(1.05, pop(t, T.bol - .2, .45)), PALE[0], PALE[1], .5, t); tag('Bolsena', 450, 1470, pop(t, T.bol - .3, .45), false, 36); }
function shQuote(t) { bgPaper(t, .14); const k = pop(t, S.quote + .05, .45); if (k > 0) { c.save(); c.translate(540, 960); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 24; c.fillStyle = '#f4e4c0'; rr(-430, -260, 860, 520, 20); c.fill(); c.shadowColor = 'transparent';
    [['«e purga per digiuno', T.dig], ['l’anguille di Bolsena', T.an2], ['e la vernaccia»', T.vq]].forEach(([s2, a], i) => { c.globalAlpha = seg(t, a - .8, a - .3); txt(s2, 0, -120 + i * 120, 62, { serif: true, w: 700, col: K.wine }); }); c.restore(); }
  tag(TX.dante, 540, 1330, pop(t, S.quote + .3, .45), false, 36); }
function shTaste(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), PALE[0], PALE[1], .5, t); aromaDisc('lemon', 790, 760, pop(t, T.aci - .45, .45), null, { r: 110 });
  aromaDisc(bitterDisc, 790, 1060, pop(t, T.fin - .45, .45), null, { r: 100 }); tag(TX.taste, 540, 470, pop(t, T.sec - .3, .45), true, 36); }
function shRules(t) { bgPaper(t, .12); vbunch(250, 760, .8, pop(t, S.rules + .05, .45), t, 4); meterH(420, 760, 520, .9 * io(seg(t, T.p90 - .4, T.p90 + .3)), pop(t, T.p90 - .5, .45), K.gold, [[.9, '90%']]);
  bottleB(330, 1240, .8, pop(t, T.ris - .4, .45), { glass: '#cfe0a8', label: '#f2e6c8', band: K.wine }); tag('Riserva', 330, 1440, pop(t, T.ris - .3, .45), true, 34);
  calendarPage(640, 1160, .45, pop(t, T.dod - .4, .45), '12', 'mesi'); calendarPage(850, 1160, .45, pop(t, T.qua - .4, .45), '4', 'in bottiglia'); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, PALE[0], PALE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.town - .05, shTown, 0, 0], [S.y1276 - .05, shY1276, 0, 1], [S.dante - .05, shDante, 0, 1], [S.quote - .05, shQuote, 0, 1],
  [S.taste - .05, shTaste, 0, 1], [S.rules - .05, shRules, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
