/* Reel "Gavi: one white, one grape" (Dec 2026) — uses kit.js, uses art.js. Gavi (Cortese di Gavi): 100% Cortese; DOC 1974, DOCG 1998; eleven
   communes in the province of Alessandria (Piedmont), near the border with Liguria; the rules cite a document of 3 June 972 in the State
   Archive of Genoa, a vineyard leased by the bishop of Genoa to two people of Gavi, and a letter of 1659 about vines "tutte di cortese";
   "del comune di Gavi" may be added when the grapes come from that commune; still, frizzante or spumante; the Riserva ages at least one
   year, six months of it in bottle (the DOCG rules; Wikipedia, "Cortese di Gavi"). Map from Natural Earth (public domain); everything
   else is drawn. */
'use strict';
kitScenes(['hook', 'doc', 'where', 'y972', 'y1659', 'comune', 'styles', 'ris', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['map', 'tools/social/pilot/gavimap.js']]);
let GV = null; KIT.after = () => { GV = mapP(window.GAVIMAP); };
const T = {
  sol: wordT(LI('hook'), 'sola', .6), cor: wordT(LI('hook'), 'cortese', .95),
  y74: wordT(LI('doc'), '1974', .35), dcg: wordT(LI('doc'), 'docg', .6), y98: wordT(LI('doc'), '1998', .95),
  und: wordT(LI('where'), 'undici', .2), ale: wordT(LI('where'), 'alessandria', .55), con: wordT(LI('where'), 'confine', .75), lig: wordT(LI('where'), 'liguria', .95),
  dcm: wordT(LI('y972'), 'documento', .15), y97: wordT(LI('y972'), '972', .35), ves: wordT(LI('y972'), 'vescovo', .5), aff: wordT(LI('y972'), 'affitto', .7), due: wordT(LI('y972'), 'due', .85),
  let: wordT(LI('y1659'), 'lettera', .3), y59: wordT(LI('y1659'), '1659', .45), tut: wordT(LI('y1659'), 'tutte', .8),
  cmn: wordT(LI('comune'), 'comune', .45), dir: wordT(LI('comune'), 'dire', .8),
  fer: wordT(LI('styles'), 'fermo', .4), fri: wordT(LI('styles'), 'frizzante', .65), spu: wordT(LI('styles'), 'spumante', .9),
  ris: wordT(LI('ris'), 'riserva', .2), ann: wordT(LI('ris'), 'anno', .55), sei: wordT(LI('ris'), 'sei', .75),
  p2: wordT(LI('pay'), 'più', .5),
};
const PALE = ['#efe8b0', '#c8bc62'], COR = ['#d4d27e', '#8e8c36'], BOTTLE = { glass: '#c9d2a0', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' };
/* ---------- drawings ---------- */
function gbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, COR, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function ring(x, y, r, w, u, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = 'rgba(122,83,32,.16)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  if (u > 0) { c.strokeStyle = K.gold; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.stroke(); } c.restore(); }
function scroll(x, y, w, h, k, rot = -.04) {   // an old document: parchment, lines of writing, a red seal
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 14); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#e2c98f'; [-1, 1].forEach((sg) => { c.beginPath(); c.ellipse(0, sg * h / 2, w / 2 + 6, 22, 0, 0, 7); c.fill(); }); c.strokeStyle = 'rgba(110,70,30,.45)'; c.lineWidth = 4;
  for (let i = 0; i < 8; i++) { const yy = -h / 2 + 70 + i * (h - 170) / 7; c.beginPath(); c.moveTo(-w / 2 + 44, yy); for (let x = -w / 2 + 44; x < w / 2 - 44 - (i % 3) * 30; x += 12) c.lineTo(x, yy + Math.sin(x * .3 + i) * 2); c.stroke(); }
  c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 70, h / 2 - 66, 30, 0, 7); c.fill(); c.fillStyle = '#8a1a20'; c.beginPath(); c.arc(w / 2 - 70, h / 2 - 66, 18, 0, 7); c.fill(); c.restore(); }
function mitre(x, y, s, k) {   // a bishop's mitre
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = K.foam;
  c.beginPath(); c.moveTo(-80, 90); c.lineTo(-86, -20); c.quadraticCurveTo(-60, -110, 0, -150); c.quadraticCurveTo(60, -110, 86, -20); c.lineTo(80, 90); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.gold; c.fillRect(-80, 56, 160, 26); c.fillRect(-13, -140, 26, 200); c.strokeStyle = '#a8761c'; c.lineWidth = 4; c.beginPath(); c.moveTo(-80, 90); c.lineTo(-86, -20); c.quadraticCurveTo(-60, -110, 0, -150); c.quadraticCurveTo(60, -110, 86, -20); c.lineTo(80, 90); c.closePath(); c.stroke();
  c.fillStyle = K.wine; [[-50, 82], [50, 82]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 12, b + 8); c.lineTo(a - 18, b + 80); c.lineTo(a + 6, b + 64); c.lineTo(a + 14, b + 8); c.fill(); }); c.restore(); }
function vinePlot(x, y, s, k, t) {   // a small walled vineyard: rows of vines
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d9c79a'; rr(-170, -100, 340, 200, 18); c.fill(); c.strokeStyle = '#a08a5c'; c.lineWidth = 6; c.stroke();
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const xx = -140 + i * 56, yy = -66 + r * 46; c.fillStyle = '#6a8a3a'; c.beginPath(); c.arc(xx, yy, 15 + Math.sin(t * 2 + i + r) * 1.5, 0, 7); c.fill(); c.fillStyle = '#7a5a30'; c.fillRect(xx - 2, yy + 10, 4, 14); } c.restore(); }
function letter(x, y, s, k) {   // a folded letter with a quill
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(.06); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 20; c.fillStyle = '#f4e8c8'; rr(-200, -140, 400, 280, 10); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(160,120,60,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-200, -140); c.lineTo(0, 10); c.lineTo(200, -140); c.stroke(); c.strokeStyle = 'rgba(110,70,30,.45)'; c.lineWidth = 4;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-150, 40 + i * 24); c.lineTo(120 - i * 30, 40 + i * 24); c.stroke(); }
  c.save(); c.translate(150, -40); c.rotate(-.7); c.fillStyle = '#fbf6ea'; c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(46, -60, 6, 60); c.lineTo(-6, 60); c.quadraticCurveTo(-30, -60, 0, -150); c.fill(); c.strokeStyle = '#b8a888'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -140); c.lineTo(0, 80); c.stroke(); c.restore(); c.restore(); }
function labelCard(x, y, k, t, kLine, line) {   // a bottle label seen close up
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.fillStyle = '#f7efd8'; rr(-320, -260, 640, 520, 24); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 6; rr(-296, -236, 592, 472, 16); c.stroke(); grapes(0, -150, .3, COR, 0, 3); txt('Gavi', 0, 10, 130, { serif: true, w: 800, col: K.ink }); txt('DOCG', 0, 84, 40, { w: 800, col: K.bronze });
  if (kLine > 0) { c.globalAlpha = Math.min(1, kLine); c.fillStyle = 'rgba(201,166,70,.28)'; rr(-250, 122, 500, 76, 38); c.fill(); fitTxt(line, 0, 172, 44, 460, { serif: true, w: 800, col: K.wine }); } c.restore(); }
function smallGlass(x, y, s, k, t, bubbles) {   // a white-wine glass; bubbles 0 = still, 1 = a few (frizzante)
  if (k <= 0) return; glass(x, y, s * Math.min(k, 1.05), PALE[0], PALE[1], .5, t); if (bubbles > 0) { c.save(); c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 7; i++) { const p = (t * .4 + rnd(i)) % 1; c.beginPath(); c.arc(x - 40 * s + rnd(i + 3) * 80 * s, y + 20 * s - p * 150 * s, 3 + rnd(i) * 3, 0, 7); c.fill(); } c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(300, 1230, 1.0 * Math.min(1.05, pop(t, .35, .5)), PALE[0], PALE[1], .5, t);
  ring(760, 1000, 200, 28, io(seg(t, T.sol - .3, T.cor + .2)), pop(t, .5, .5)); gbunch(760, 990, .7, pop(t, .55, .5), t, 4); tag(TX.cortese, 760, 1300, pop(t, T.cor - .35, .45), true, 46); }
function shDoc(t) { bgPaper(t, .12); bottleB(540, 1240, .95, pop(t, S.doc + .05, .45), BOTTLE); stamp(TX.doc, 290, 760, pop(t, T.y74 - .35, .4), -.1);
  const ka = seg(t, T.dcg - .6, T.dcg - .1); if (ka > 0) arrowLine(440, 760, 440 + 170 * ka, 760, 1, K.gold, 10); stamp(TX.docg, 790, 760, pop(t, T.dcg - .3, .4), .08, K.wine); }
function shWhere(t) { sea(false); if (!GV) return; const M = GV.gv, [cx, cy, s] = camEase([[0, 500, 990, 1.08], [S.where + .3, 500, 1080, 1.5]], t), ka = seg(t, T.ale - .4, T.ale), kl = seg(t, T.con - .4, T.con + .2);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2], ...['Lombardia', 'Emilia-Romagna'].map((r) => ['ITA:' + r, K.land2, 'rgba(138,106,58,.6)', 1.5]),
    ...['Asti', 'Pavia', 'Savona', 'Piacenza', 'Genova'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]), ['ITA/Alessandria', `rgba(140,42,79,${.08 + .32 * ka})`, K.wine, 2.5],
    ['ITA:Liguria', null, `rgba(94,18,48,${.15 + .75 * kl})`, 3 + 3 * kl]]);
  [['alessandria', 'Alessandria', -46], ['genova', 'Genova', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'gavi', s, cx, cy), k = pop(t, S.where + .1, .45); if (k > 0) { pin(x, y, k); tag('Gavi', x, y - 92, k, true, 38); }
  const [gx, gy] = mapAt(M, 'genova', s, cx, cy); tag(TX.liguria, Math.min(gx + 150, 900), gy + 6, pop(t, T.lig - .35, .45), false, 32); tag(TX.where, 540, 1470, pop(t, T.und - .3, .45), true, 40); vignette(); }
function shY972(t) { bgPaper(t, .12); scroll(320, 1010, 420, 560, pop(t, S.y972 + .05, .45)); calendarPage(800, 660, .5, pop(t, T.y97 - .45, .45), '972', '');
  mitre(800, 1000, .9, pop(t, T.ves - .35, .45)); vinePlot(760, 1300, .75, pop(t, T.aff - .35, .45), t); tag(TX.y972, 540, 470, pop(t, T.ves - .2, .45), true, 34); }
function shY1659(t) { bgPaper(t, .12); letter(540, 820, 1.0, pop(t, S.y1659 + .05, .45)); calendarPage(860, 560, .42, pop(t, T.y59 - .45, .45), '1659', '');
  for (let i = 0; i < 5; i++) gbunch(220 + i * 160, 1230, .45, pop(t, T.tut - .45 + i * .08, .45), t, 3); tag(TX.y1659, 540, 1420, pop(t, T.tut - .3, .45), true, 38); }
function shComune(t) { bgPaper(t, .1); labelCard(540, 900, pop(t, S.comune + .05, .45), t, seg(t, T.dir - .3, T.dir + .1), TX.comune.replace(/[«»]/g, '')); }
function shStyles(t) { bgPaper(t, .12); const L = TX.styles.split(' · ');
  smallGlass(230, 1150, .78, pop(t, T.fer - .4, .45), t, 0); smallGlass(540, 1150, .78, pop(t, T.fri - .4, .45), t, 1); flute(850, 1100, .85, pop(t, T.spu - .4, .45), t, PALE[0]);
  [[230, T.fer], [540, T.fri], [850, T.spu]].forEach(([x, a], i) => tag(L[i], x, 1420, pop(t, a - .3, .45), i === 2, 36)); gbunch(540, 640, .55, pop(t, S.styles + .05, .45), t, 3); }
function shRis(t) { bgPaper(t, .12); const ka = pop(t, S.ris + .05, .45); if (ka > 0) { c.save(); c.translate(300, 960); const z = Math.min(1.05, ka); c.scale(z, z); hourglass(0, 0, 1.3, io(seg(t, T.ann - .6, T.sei))); c.restore(); }
  tag(TX.m12, 300, 1270, pop(t, T.ann - .3, .45), false, 38); bottleB(780, 1060, .95, pop(t, T.sei - .45, .45), BOTTLE); tag(TX.m6, 780, 1330, pop(t, T.sei - .3, .45), true, 36);
  tag(TX.ris, 540, 470, pop(t, T.ris - .3, .45), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(470, 1260, .95, PALE[0], PALE[1], .5, t); gbunch(760, 1170, .5, 1, t, 3);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y972 - .05, shY972, 0, 1], [S.y1659 - .05, shY1659, 0, 1], [S.comune - .05, shComune, 0, 1],
  [S.styles - .05, shStyles, 0, 1], [S.ris - .05, shRis, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
