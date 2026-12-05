/* Reel "Pantelleria: the head-trained bush vine" (Dec 2026) — uses kit.js, uses art.js. The traditional practice of growing the 'vite ad
   alberello' of the community of Pantelleria: the soil is levelled and a hollow is dug to plant the vine, the hollow is reshaped all the
   time so the plant grows in the right microclimate, the stem is pruned to six branches in a radial bush; harvest by hand from the end of
   July; skills passed on in families, by word of mouth, in the local dialect; on UNESCO's intangible heritage list since 2014 (UNESCO,
   "Traditional agricultural practice of cultivating the 'vite ad alberello' (head-trained bush vines) of the community of Pantelleria").
   The island's emblem grape is Zibibbo. Map from Natural Earth (public domain); everything else is drawn (no emblems). */
'use strict';
kitScenes(['hook', 'bush', 'hollow', 'six', 'unesco', 'harvest', 'family', 'grape', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp'], ['map', 'tools/social/pilot/pantelleriamap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PANTELLERIAMAP); };
const T = {
  pan: wordT(LI('hook'), 'pantelleria', .1), une: wordT(LI('hook'), 'lunesco', .65),
  alb: wordT(LI('bush'), 'alberello', .35), bas: wordT(LI('bush'), 'bassa', .6), ces: wordT(LI('bush'), 'cespuglio', .95),
  buc: wordT(LI('hollow'), 'buca', .3), ter: wordT(LI('hollow'), 'terreno', .45), rim: wordT(LI('hollow'), 'rimodellata', .75),
  tro: wordT(LI('six'), 'tronco', .15), sei: wordT(LI('six'), 'sei', .7), rag: wordT(LI('six'), 'raggiera', .95),
  y14: wordT(LI('unesco'), '2014', .15), imm: wordT(LI('unesco'), 'immateriale', .8),
  ven: wordT(LI('harvest'), 'vendemmia', .2), man: wordT(LI('harvest'), 'mano', .45), lug: wordT(LI('harvest'), 'luglio', .95),
  tra: wordT(LI('family'), 'tramanda', .3), fam: wordT(LI('family'), 'famiglie', .5), voc: wordT(LI('family'), 'voce', .65), dia: wordT(LI('family'), 'dialetto', .85),
  sim: wordT(LI('grape'), 'simbolo', .35), zib: wordT(LI('grape'), 'zibibbo', .9),
  p2: wordT(LI('pay'), 'grande', .9),
};
const ZIB = ['#f0cf6a', '#a8781c'], SOIL = ['#4a3c34', '#2e241f'], AMBER = ['#e6b04a', '#9a5a12'];
/* ---------- drawings ---------- */
function soilBed(x, y, w, k) {   // dark volcanic soil with small stones, its top edge at y
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y, 0, y + 420); g.addColorStop(0, SOIL[0]); g.addColorStop(1, SOIL[1]); c.fillStyle = g; c.fillRect(x - w / 2, y, w, 600);
  c.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(x - w / 2 + rnd(i) * w, y + 20 + rnd(i + 9) * 380, 4 + rnd(i + 4) * 7, 0, 7); c.fill(); } c.restore(); }
function alberello(x, y, s, k, t, o = {}) {   // a low bush vine (side view): a short gnarled trunk, six arms spread low, leaves and small amber bunches; (x, y) is the foot of the trunk
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = '#5a3a22'; c.lineWidth = 30; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-14, -30, 0, -62); c.stroke();
  const tips = []; for (let i = 0; i < 6; i++) { const a = Math.PI + (i + .5) * Math.PI / 6, L = 150 + (i % 2) * 40, ex = Math.cos(a) * L * 1.25, ey = -62 + Math.sin(a) * L * .45;
    c.lineWidth = 16; c.beginPath(); c.moveTo(0, -62); c.quadraticCurveTo(ex * .45, -62 + (ey + 62) * .2 - 14, ex, ey); c.stroke(); tips.push([ex, ey]); }
  const sw = Math.sin(t * 1.3) * .04; tips.forEach(([ex, ey], i) => { vineLeaf(ex, ey - 30, .62, 0, -.3 + i * .12 + sw); vineLeaf(ex * .62, ey - 46, .48, 0, .4 - i * .1 - sw); });
  if (!o.noFruit) [[1, 70], [4, 70], [2, 60]].forEach(([i, dy], j) => { const [ex, ey] = tips[i]; grapes(ex * .78, ey + dy, .34, ZIB, Math.sin(t + j) * .04, 2); });
  c.restore(); }
function hollowSection(x, y, s, k, t, work) {   // the planting hollow in cross-section: a bowl in the dark soil, the vine at its bottom; work 0..1 moves a hoe along the rim
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const rimL = -330, rimR = 330, d = 150; c.fillStyle = SOIL[0]; c.beginPath(); c.moveTo(-560, -40); c.lineTo(rimL, -40); c.bezierCurveTo(-220, -40, -170, d, 0, d); c.bezierCurveTo(170, d, 220, -40, rimR, -40); c.lineTo(560, -40); c.lineTo(560, 560); c.lineTo(-560, 560); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 70; i++) { const px = -540 + rnd(i) * 1080, py = 20 + rnd(i + 5) * 520; if (py > d + 10 || Math.abs(px) > 360) { c.beginPath(); c.arc(px, py, 4 + rnd(i + 2) * 7, 0, 7); c.fill(); } }
  c.strokeStyle = '#6a5446'; c.lineWidth = 6; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(rimL, -40); c.bezierCurveTo(-220, -40, -170, d, 0, d); c.bezierCurveTo(170, d, 220, -40, rimR, -40); c.stroke(); c.setLineDash([]);
  if (work > 0) { const side = Math.floor(work * 4) % 2 ? 1 : -1, u = (work * 4) % 1, hx = side * (280 + 40 * Math.sin(u * Math.PI)), hy = -60 - 30 * Math.sin(u * Math.PI);
    for (let i = 0; i < 6; i++) { const p = (u + i / 6) % 1; c.fillStyle = '#5c4a3e'; c.beginPath(); c.arc(side * (250 + p * 90), -46 - Math.sin(p * Math.PI) * 50, 7, 0, 7); c.fill(); }
    c.save(); c.translate(hx, hy); c.rotate(side * (-.6 + .3 * Math.sin(u * Math.PI * 2))); c.strokeStyle = '#8a5a2a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(side * 150, -170); c.stroke();
    c.fillStyle = '#7d8790'; c.beginPath(); c.moveTo(-side * 8, 0); c.lineTo(-side * 44, 30); c.lineTo(-side * 14, 52); c.lineTo(side * 14, 10); c.closePath(); c.fill(); c.restore(); }
  c.restore(); alberello(x, y + 145 * s * Math.min(k, 1.05), s * .78, k, t, { noFruit: true }); }
function sixTop(x, y, s, k, t, n) {   // the vine from above: the hollow's rings, the trunk in the middle, n of six arms in a star, each tip numbered
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[360, SOIL[1]], [300, '#3a2e28'], [230, SOIL[0]]].forEach(([r, col]) => { c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); });
  c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const ki = Math.min(1, Math.max(0, n - i)); if (ki <= 0) continue; const a = -Math.PI / 2 + i * Math.PI / 3, L = 250 * io(ki), ex = Math.cos(a) * L, ey = Math.sin(a) * L;
    c.strokeStyle = '#6a4428'; c.lineWidth = 24; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(a + .25) * L * .5, Math.sin(a + .25) * L * .5, ex, ey); c.stroke();
    if (ki >= 1) { vineLeaf(ex + Math.cos(a) * 40, ey + Math.sin(a) * 40, .5, 0, a + Math.PI / 2 + Math.sin(t + i) * .05); disc(ex, ey, 40, { bg: K.foam }); txt(String(i + 1), ex, ey + 14, 40, { w: 800, col: K.wine }); } }
  c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill(); c.strokeStyle = '#3e2614'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.stroke(); c.restore(); }
function basket(x, y, s, k, t, fill) {   // a wicker harvest basket; fill 0..1 puts amber bunches inside
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const nb = Math.round(fill * 5); for (let i = 0; i < nb; i++) grapes(-150 + i * 75, -70 - (i % 2) * 26, .48, ZIB, (i - 2) * .12, i);
  c.fillStyle = '#b07a3a'; c.beginPath(); c.moveTo(-230, -60); c.lineTo(230, -60); c.lineTo(190, 150); c.lineTo(-190, 150); c.closePath(); c.fill();
  c.strokeStyle = '#8a5a26'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-226 + i * 3, -26 + i * 38); c.lineTo(226 - i * 3, -26 + i * 38); c.stroke(); }
  for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 44, -60); c.lineTo(i * 36, 150); c.stroke(); }
  c.fillStyle = '#c8924a'; rr(-246, -76, 492, 30, 15); c.fill(); c.restore(); }
function dammuso(x, y, s, k) {   // a Pantelleria stone house: thick white walls, a low dome, an arched door (drawn, generic); (x, y) is the ground line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#f6f1e6'; c.fillRect(-250, -230, 500, 230); c.beginPath(); c.moveTo(-200, -228); c.quadraticCurveTo(0, -400, 200, -228); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(120,100,70,.12)'; c.fillRect(150, -230, 100, 230); c.fillStyle = '#e8e0cc'; c.fillRect(-262, -246, 524, 20);
  c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-50, -120); c.quadraticCurveTo(0, -180, 50, -120); c.lineTo(50, 0); c.closePath(); c.fill();
  c.fillStyle = '#3a5a6a'; rr(120, -170, 60, 60, 8); c.fill(); rr(-180, -170, 60, 60, 8); c.fill(); c.fillStyle = SOIL[0]; c.fillRect(-340, 0, 680, 26); c.restore(); }
function bubble(x, y, k, t, flip, i) {   // a speech bubble with three dots that blink in turn
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z * (flip ? -1 : 1), z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
  c.fillStyle = K.foam; rr(-110, -64, 220, 128, 50); c.fill(); c.beginPath(); c.moveTo(-40, 56); c.lineTo(-74, 110); c.lineTo(0, 60); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-110, -64, 220, 128, 50); c.stroke(); c.scale(flip ? -1 : 1, 1);
  for (let j = 0; j < 3; j++) { const a = .35 + .65 * Math.max(0, Math.sin(t * 5 - j * .9 + i)); c.fillStyle = `rgba(94,18,48,${a})`; c.beginPath(); c.arc(-50 + j * 50, 0, 15, 0, 7); c.fill(); } c.restore(); }
function fadeBottom(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }   // the ground fades into the paper, so the captions stay on paper
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!PM) return; const M = PM.sc, [cx, cy, s] = camEase([[0, 475, 430, 1.3], [T.pan + .3, 475, 372, 1.66]], t);
  drawMap(M, s, cx, cy, [['TUN', K.land2, '#b49a6c', 1.5], ['MLT', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Sicily', K.land, '#8a6a3a', 2]]);
  const ks = pop(t, .9, .45); if (ks > 0) { let [x, y] = atMap(687, 202, s, cx, cy); tag('Sicilia', x, y, ks, false, 34); [x, y] = atMap(225, 512, s, cx, cy); tag('Tunisia', x, y, ks, false, 34); }
  const [x, y] = mapAt(M, 'pantelleria', s, cx, cy), k = pop(t, T.pan - .2, .45); if (k > 0) { pin(x, y, k); tag('Pantelleria', x, y - 96, k, true, 38); }
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); vignette(); }
function shBush(t) { bgPaper(t, .12); soilBed(540, 1290, W, 1); sun(860, 470, 70, t); alberello(540, 1300, 1.35, pop(t, S.bush + .05, .5), t);
  const kb = pop(t, T.bas - .3, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); c.strokeStyle = K.wine; c.lineWidth = 6; c.beginPath(); c.moveTo(980, 1290); c.lineTo(980, 1100); c.moveTo(955, 1290); c.lineTo(1005, 1290); c.moveTo(955, 1100); c.lineTo(1005, 1100); c.stroke(); c.restore(); }
  fadeBottom(1360, 1500); tag(TX.bush, 540, 1460, pop(t, T.alb - .2, .45), true, 36); }
function shHollow(t) { bgPaper(t, .1); sun(860, 470, 70, t); hollowSection(540, 1150, 1.0, pop(t, S.hollow + .05, .5), t, seg(t, T.rim - .6, S.six - .1)); fadeBottom(1360, 1500); tag(TX.hollow, 540, 1460, pop(t, T.buc - .2, .45), true, 36); }
function shSix(t) { bgPaper(t, .12); sixTop(540, 960, 1.05, pop(t, S.six + .05, .45), t, 6 * seg(t, S.six + .25, T.sei + .1)); tag(TX.six, 540, 1480, pop(t, T.sei - .3, .45), true, 40); }
function shUnesco(t) { bgPaper(t, .1); laurel(540, 1060, 1.25, pop(t, S.unesco + .05, .45)); alberello(540, 1130, .85, pop(t, S.unesco + .15, .45), t, {});
  calendarPage(830, 560, .42, pop(t, T.y14 - .45, .45), '2014', ''); tag(TX.unesco, 540, 1480, pop(t, T.imm - .4, .45), true, 36); }
function shHarvest(t) { bgPaper(t, .14); sun(860, 470, 80, t); calendarPage(250, 560, .42, pop(t, T.lug - .5, .45), 'luglio', 'fine');
  const u = seg(t, S.harvest + .2, T.man + .5); basket(540, 1200, 1.15, pop(t, S.harvest + .05, .45), t, u);
  for (let i = 0; i < 2; i++) { const p = seg(t, S.harvest + .3 + i * .45, S.harvest + .8 + i * .45); if (p > 0 && p < 1) grapes(470 + i * 140, lerp(820, 1100, io(p)), .5, ZIB, .1, i); }
  tag(TX.harvest, 540, 1480, pop(t, T.man - .3, .45), true, 36); }
function shFamily(t) { bgPaper(t, .12); dammuso(540, 1300, 1.25, pop(t, S.family + .05, .45)); soilBed(540, 1300, W, 1);
  bubble(270, 760, pop(t, T.voc - .45, .45), t, false, 0); bubble(810, 700, pop(t, T.voc - .25, .45), t, true, 1); bubble(560, 560, pop(t, T.dia - .4, .45), t, false, 2);
  fadeBottom(1360, 1500); tag(TX.family, 540, 1460, pop(t, T.fam - .3, .45), true, 34); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 900, 1.45 * Math.min(1.05, pop(t, S.grape + .05, .45)), ZIB, Math.sin(t) * .03, 4); vineLeaf(330, 650, 1.0, 0, -.4);
  tag(TX.grape, 540, 1420, pop(t, T.zib - .35, .45), true, 48); for (let i = 0; i < 6; i++) sparkle(300 + rnd(i) * 480, 620 + rnd(i + 2) * 560, pop(t, T.zib - .2, .5) * (.4 + .4 * Math.sin(t * 3 + i)), 6, 14); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); soilBed(540, 1380, W, 1); alberello(440, 1390, 1.0, 1, t); glass(860, 1250, .7, AMBER[0], AMBER[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.bush - .05, shBush, 0, 1], [S.hollow - .05, shHollow, 0, 1], [S.six - .05, shSix, 0, 1], [S.unesco - .05, shUnesco, 0, 1], [S.harvest - .05, shHarvest, 0, 1],
  [S.family - .05, shFamily, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
