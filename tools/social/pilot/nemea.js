/* Reel "Nemea: the blood of Hercules" (Dec 2026) — uses kit.js, uses art.js. Nemea, in the Peloponnese: the largest red-wine zone of Greece;
   by myth Hercules fought the Nemean lion here, the first of his twelve labours; local tradition calls its dark red the "blood of Hercules";
   made only from Agiorgitiko; about 3,000 ha in 17 villages; vineyards from 230 to 850 m, in three altitude bands; a protected designation
   since 1971 (Wines of Greece, Decanter, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no flags,
   no human figures, no weapons, no producer names). */
'use strict';
kitScenes(['hook', 'legend', 'blood', 'grape', 'size', 'altitude', 'pdo', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/nemeamap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.NEMEAMAP); };
const T = {
  pel: wordT(LI('hook'), 'peloponneso', .05), gre: wordT(LI('hook'), 'grecia', .25), ros: wordT(LI('hook'), 'rosso', .7), nem: wordT(LI('hook'), 'nemea', .93),
  mit: wordT(LI('legend'), 'mito', .15), leo: wordT(LI('legend'), 'leone', .5), pri: wordT(LI('legend'), 'prima', .7), dod: wordT(LI('legend'), 'dodici', .85),
  tra: wordT(LI('blood'), 'tradizione', .2), san: wordT(LI('blood'), 'sangue', .8),
  sol: wordT(LI('grape'), 'solo', .35), vit: wordT(LI('grape'), 'vitigno', .55), agi: wordT(LI('grape'), 'lagiorgitiko', .88),
  ha: wordT(LI('size'), '3000', .35), dic: wordT(LI('size'), 'diciassette', .75), vil: wordT(LI('size'), 'villaggi', .9),
  m230: wordT(LI('altitude'), '230', .3), m850: wordT(LI('altitude'), '850', .5), tre: wordT(LI('altitude'), 'tre', .7), fas: wordT(LI('altitude'), 'fasce', .8),
  den: wordT(LI('pdo'), 'denominazione', .4), y71: wordT(LI('pdo'), '1971', .9),
  p2: wordT(LI('pay'), 'peloponneso', .85),
};
const AGI = ['#4a3060', '#150a22'], RED = ['#6e0f26', '#24030c'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function lionHead(x, y, s, k, t) {   // a geometric lion's head: a ring of mane rays, a round face
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.2) * .02); c.shadowColor = 'rgba(60,35,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2 + .1; c.fillStyle = '#8a4a16'; c.beginPath(); c.arc(Math.cos(an) * 200, 20 + Math.sin(an) * 205, 72, 0, 7); c.fill(); }
  c.shadowColor = 'transparent'; for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; c.fillStyle = i % 2 ? '#b0621e' : '#a35a1a'; c.beginPath(); c.arc(Math.cos(an) * 160, 20 + Math.sin(an) * 165, 66, 0, 7); c.fill(); }
  c.shadowColor = 'transparent'; c.fillStyle = '#c88a3a'; [[-112, -98], [112, -98]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 40, 0, 7); c.fill(); }); c.fillStyle = '#e8b45a'; [[-116, -104], [116, -104]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 22, 0, 7); c.fill(); });
  c.fillStyle = '#e8b45a'; c.beginPath(); c.arc(0, 10, 150, 0, 7); c.fill(); c.fillStyle = '#f2cf86'; c.beginPath(); c.ellipse(0, 70, 80, 60, 0, 0, 7); c.fill();
  c.fillStyle = '#3a2410'; c.beginPath(); c.ellipse(-55, -10, 14, 18, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(55, -10, 14, 18, 0, 0, 7); c.fill();
  c.fillStyle = '#6a3a1a'; c.beginPath(); c.moveTo(-26, 40); c.lineTo(26, 40); c.lineTo(0, 66); c.closePath(); c.fill(); c.strokeStyle = '#6a3a1a'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 66); c.lineTo(0, 86); c.moveTo(0, 86); c.quadraticCurveTo(-24, 104, -44, 92); c.moveTo(0, 86); c.quadraticCurveTo(24, 104, 44, 92); c.stroke(); c.restore(); }
function labours(x, y, k1, kn, t) {   // twelve discs, the first one marked
  for (let i = 0; i < 12; i++) { const cx = x - 275 + (i % 6) * 110, cy = y + Math.floor(i / 6) * 110, k = pop(t, kn + i * .04, .3); if (k <= 0) continue; c.save(); c.translate(cx, cy); const z = Math.min(k, 1.05) * (i === 0 ? 1 + .25 * Math.min(1, k1) : 1); c.scale(z, z);
    c.fillStyle = i === 0 && k1 > 0 ? '#d9a93a' : '#efe4c8'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.strokeStyle = i === 0 && k1 > 0 ? K.wine : K.gold; c.lineWidth = 5; c.stroke();
    txt(String(i + 1), 0, 3, 38, { serif: true, w: 800, col: i === 0 && k1 > 0 ? K.wine : K.bronze }); c.restore(); } }
function vRows(y0, y1, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#a9bd7c'); g.addColorStop(1, '#7f9a52'); c.fillStyle = g; rr(60, y0, 960, y1 - y0, 28); c.fill();
  c.save(); rr(60, y0, 960, y1 - y0, 28); c.clip(); c.strokeStyle = 'rgba(52,84,30,.75)'; c.lineCap = 'round'; for (let i = -12; i <= 12; i++) { c.lineWidth = 7; c.setLineDash([3, 15]); c.beginPath(); c.moveTo(540 + i * 14, y0 - 10); c.lineTo(540 + i * 120, y1 + 20); c.stroke(); } c.setLineDash([]); c.restore(); c.restore(); }
function hut(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbf3e2'; c.fillRect(-30, -40, 60, 40); c.fillStyle = '#b3532e'; c.beginPath(); c.moveTo(-38, -38); c.lineTo(0, -66); c.lineTo(38, -38); c.closePath(); c.fill();
  c.fillStyle = '#6a3a22'; c.fillRect(-8, -20, 16, 20); c.restore(); }
function slopeBands(t, k, kb) {   // a hillside rising to the right, cut into three altitude bands
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdbe0'); g.addColorStop(.6, '#f1e4c8'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = () => { c.beginPath(); c.moveTo(-20, 1420); c.bezierCurveTo(300, 1350, 520, 1050, 760, 760); c.bezierCurveTo(880, 620, 980, 560, 1100, 540); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); };
  c.fillStyle = '#b39264'; hill(); c.fill(); c.save(); hill(); c.clip();
  [[1420, 1180, '#9cb06a', kb[0]], [1180, 940, '#8aa25a', kb[1]], [940, 520, '#78924c', kb[2]]].forEach(([a, b, col, kk]) => { if (kk <= 0) return; c.save(); c.globalAlpha = Math.min(1, kk); c.fillStyle = col; c.fillRect(-20, b, W + 40, a - b);
    c.strokeStyle = 'rgba(40,70,24,.75)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([3, 14]); for (let yy = a - 14; yy > b; yy -= 26) { c.beginPath(); c.moveTo(-20, yy); c.lineTo(W + 20, yy - 30); c.stroke(); } c.setLineDash([]); c.restore(); });
  c.strokeStyle = 'rgba(255,250,235,.9)'; c.lineWidth = 5; c.setLineDash([16, 12]); [1180, 940].forEach((yy) => { if (Math.min(kb[1], kb[2]) > 0 || (yy === 1180 && kb[1] > 0)) { c.beginPath(); c.moveTo(-20, yy); c.lineTo(W + 20, yy); c.stroke(); } }); c.setLineDash([]); c.restore();
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 1430); c.lineTo(110, 520); c.stroke(); for (let i = 0; i <= 10; i++) { const yy = lerp(1430, 520, i / 10); c.beginPath(); c.moveTo(96, yy); c.lineTo(124, yy); c.stroke(); } c.restore(); } }
function nightHills(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2438'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1c1c2c'; c.beginPath(); c.moveTo(-20, 1050); c.bezierCurveTo(240, 860, 460, 820, 640, 860); c.bezierCurveTo(820, 900, 960, 820, 1100, 760); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.fillStyle = '#14141f'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1230); c.bezierCurveTo(300, 1120, 780, 1110, 1100, 1220); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1140); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!NM) return; const M = NM.gr, n = M.pt.nemea, [cx, cy, s] = camEase([[0, 430, 520, .95], [T.ros - .6, n[0] + 10, n[1] - 30, 3.0]], t), kp = io(seg(t, T.pel - .2, T.pel + .5));
  drawMap(M, s, cx, cy, [['ALB', K.land2, '#8a6a3a', 2], ['MKD', K.land2, '#8a6a3a', 2], ['BGR', K.land2, '#8a6a3a', 2], ['TUR', K.land2, '#8a6a3a', 2], ['GRC', K.land, '#8a6a3a', 2.5], ['GRC/Peloponnisos', `rgba(140,42,79,${.08 + .22 * kp})`, `rgba(122,83,32,${.3 + .4 * kp})`, 2]]);
  let [x, y] = atMap(560, 330, s, cx, cy); tag('Grecia', x, y, pop(t, T.gre - .2, .45) * (1 - io(seg(t, T.ros - .6, T.ros - .2))), true, 40);
  [x, y] = atMap(300, 700, s, cx, cy); tag('Peloponneso', x, y, pop(t, T.pel - .1, .45) * (1 - io(seg(t, T.ros - .6, T.ros - .2))), false, 36);
  [x, y] = mapAt(M, 'nemea', s, cx, cy); pin(x, y, pop(t, T.nem - .45, .45)); tag('Nemea', x + 20, y - 100, pop(t, T.nem - .35, .45), true, 44); tag('la più grande zona di rossi della Grecia', 540, 1180, pop(t, T.ros - .1, .45), false, 30);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shLegend(t) { bgPaper(t, .12); tag('secondo il mito', 540, 380, pop(t, S.legend + .08, .45), true, 38); lionHead(540, 740, .95, pop(t, S.legend + .15, .5), t);
  tag('il leone di Nemea', 540, 1030, pop(t, T.leo - .2, .45), true, 40); labours(540, 1170, pop(t, T.pri - .2, .45), T.pri - .9, t); tag('la prima delle dodici fatiche', 540, 1420, pop(t, T.dod - .1, .45), false, 32); }
function shBlood(t) { const g = c.createRadialGradient(540, 820, 80, 540, 900, 1200); g.addColorStop(0, '#f6e2d0'); g.addColorStop(1, '#d8b49a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const kg = pop(t, S.blood + .05, .45); if (kg > 0) { c.save(); c.translate(540, 900); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, 1.05, RED[0], RED[1], .62, t); c.restore(); }
  tag('tradizione locale', 540, 400, pop(t, T.tra - .2, .45), true, 38); tag('«sangue di Ercole»', 540, 1260, pop(t, T.san - .2, .45), true, 46); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 720, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), AGI, .03, 7); tag('solo un vitigno greco', 540, 400, pop(t, T.vit - .2, .45), false, 34);
  tag('Agiorgitiko', 540, 1010, pop(t, T.agi - .3, .45), true, 46); const k1 = pop(t, T.sol - .2, .45); if (k1 > 0) { c.save(); c.translate(540, 1210); const z = Math.min(k1, 1.05); c.scale(z, z); txt('100%', 0, 0, 110, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shSize(t) { bgPaper(t, .12); vRows(1190, 1440, pop(t, S.size + .05, .45));
  const kn = pop(t, T.ha - .3, .45); if (kn > 0) { c.save(); c.translate(540, 430); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 3.000', 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('ettari', 540, 560, pop(t, T.ha + .1, .45), false, 36);
  for (let i = 0; i < 17; i++) { const row = i < 6 ? 0 : i < 12 ? 1 : 2, col = row < 2 ? i - row * 6 : i - 12, nrow = row < 2 ? 6 : 5; hut(540 + (col - (nrow - 1) / 2) * 130, 760 + row * 120, 1.2, pop(t, lerp(T.dic - .5, T.vil - .3, i / 16), .3)); }
  tag('17 villaggi', 540, 1110, pop(t, T.vil - .2, .45), true, 38); }
function shAltitude(t) { const kb = [pop(t, T.tre - .35, .4), pop(t, T.tre - .2, .4), pop(t, T.tre - .05, .4)]; slopeBands(t, pop(t, S.altitude + .05, .45), kb);
  tag('230 m', 230, 1430, pop(t, T.m230 - .2, .45), true, 34); tag('850 m', 230, 520, pop(t, T.m850 - .2, .45), true, 34); tag('tre fasce di altitudine', 540, 360, pop(t, T.fas - .2, .45), false, 34); }
function shPdo(t) { bgPaper(t, .12); bottleB(540, 820, 1.25, pop(t, S.pdo + .05, .45), { glass: '#2a0a14', capsule: '#7a1428' }); stamp('DOP', 540, 1210, pop(t, T.den - .2, .4), -.08);
  calendarPage(850, 470, .45, pop(t, T.y71 - .35, .45), '1971', ''); tag('denominazione protetta', 540, 1360, pop(t, T.den, .45), true, 32); }
function shPay(t) { nightHills(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(820, 1250, .8, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.legend - .05, shLegend, 0, 1], [S.blood - .05, shBlood, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.size - .05, shSize, 0, 1], [S.altitude - .05, shAltitude, 0, 0],
  [S.pdo - .05, shPdo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
