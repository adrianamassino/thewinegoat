/* Reel "Frascati: the white of the Castelli Romani" (Dec 2026) — uses kit.js, uses art.js. Frascati, at the gates of Rome among the Castelli
   Romani, about 20 km south-east of the city (Britannica): vines on soils left by an ancient volcano (the Alban Hills); ancient Romans had their
   villas here, and later the popes; DOC in 1966, among the first in Italy; at least 70% Malvasia; since 2011 two DOCGs, Frascati Superiore and
   Cannellino di Frascati (disciplinare, Consorzio, Dec 2026). Map from Natural Earth (public domain); the lakes are drawn by hand; everything
   else is drawn (no emblems, no coats of arms, no real buildings, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'volcanic', 'history', 'doc', 'grapes', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp'], ['map', 'tools/social/pilot/frascatimap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FRASCATIMAP); };
const T = {
  rom: wordT(LI('hook'), 'roma', .15), cas: wordT(LI('hook'), 'castelli', .3), bia: wordT(LI('hook'), 'bianco', .55), fra: wordT(LI('hook'), 'frascati', .93),
  km: wordT(LI('where'), '20', .3), se: wordT(LI('where'), 'sudest', .7),
  suo: wordT(LI('volcanic'), 'suoli', .4), vul: wordT(LI('volcanic'), 'vulcano', .9),
  vil: wordT(LI('history'), 'ville', .3), rom2: wordT(LI('history'), 'romani', .5), pap: wordT(LI('history'), 'papi', .95),
  y66: wordT(LI('doc'), '1966', .1), prim: wordT(LI('doc'), 'prime', .7), doc: wordT(LI('doc'), 'doc', .85),
  p70: wordT(LI('grapes'), '70', .3), mal: wordT(LI('grapes'), 'malvasia', .85),
  y11: wordT(LI('docg'), '2011', .12), docg: wordT(LI('docg'), 'docg', .35), sup: wordT(LI('docg'), 'superiore', .55), can: wordT(LI('docg'), 'cannellino', .8),
  p2: wordT(LI('pay'), 'romani', .85),
};
const MALV = ['#f4e08e', '#c9a43c'], WHITE = ['#f4e6a2', '#d8c060'], GOLD = ['#f2c860', '#c08a20'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function hillsMap(M, s, cx, cy, kh) {   // the map with the Tiber, the Alban Hills shaded, the two crater lakes
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2.5]]); c.save(); cam(cx, cy, s);
  if (kh > 0) { const a = M.pt.albano, g = c.createRadialGradient(a[0] + 20, a[1] - 20, 10, a[0] + 20, a[1] - 20, 170); g.addColorStop(0, `rgba(150,138,86,${.45 * kh})`); g.addColorStop(1, 'rgba(150,138,86,0)'); c.fillStyle = g; c.beginPath(); c.arc(a[0] + 20, a[1] - 20, 170, 0, 7); c.fill(); }
  c.restore(); c.save(); cam(cx, cy, s); riverLine(M.riv.Tevere || [], 1, s, 7); c.fillStyle = K.river; const a = M.pt.albano, n = M.pt.nemi;
  c.beginPath(); c.ellipse(a[0], a[1], 30, 20, -.6, 0, 7); c.fill(); c.beginPath(); c.ellipse(n[0], n[1], 15, 11, -.3, 0, 7); c.fill(); c.restore(); }
function compassN(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 4;
  c.fillStyle = 'rgba(251,246,232,.97)'; c.beginPath(); c.arc(0, 0, 62, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, -46); c.lineTo(15, 0); c.lineTo(-15, 0); c.closePath(); c.fill(); c.fillStyle = '#b9a88a'; c.beginPath(); c.moveTo(0, 46); c.lineTo(15, 0); c.lineTo(-15, 0); c.closePath(); c.fill();
  txt('N', 0, -84, 34, { w: 800, col: K.wine }); c.restore(); }
function oldVolcano(x, y, s, k, t) {   // an old, quiet volcano in section: a broad cone, ash and lava layers, a lake in the crater, no smoke
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const cone = () => { c.beginPath(); c.moveTo(-460, 200); c.bezierCurveTo(-300, 120, -200, -60, -120, -120); c.lineTo(120, -120); c.bezierCurveTo(200, -60, 300, 120, 460, 200); c.closePath(); };
  c.save(); cone(); c.clip(); ['#8a7462', '#6e5a4c', '#9a8270', '#5e4c40', '#7e6858'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(-480, 220); c.bezierCurveTo(-300, 140 - i * 60, -200, -40 - i * 50, 0, -60 - i * 40); c.bezierCurveTo(200, -40 - i * 50, 300, 140 - i * 60, 480, 220); c.closePath(); c.fill(); });
  c.restore(); c.fillStyle = '#5a9ac0'; c.beginPath(); c.ellipse(0, -118, 108, 20, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-30, -122, 40, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#8fa862'; c.beginPath(); c.moveTo(-460, 200); c.bezierCurveTo(-300, 120, -240, 60, -190, 20); c.lineTo(-170, 40); c.bezierCurveTo(-240, 110, -320, 170, -420, 210); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(460, 200); c.bezierCurveTo(300, 120, 240, 60, 190, 20); c.lineTo(170, 40); c.bezierCurveTo(240, 110, 320, 170, 420, 210); c.closePath(); c.fill(); c.restore(); }
function ashSoil(y0, k) {   // dark volcanic soil in section, with a row of vines on top
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y0 + 300); g.addColorStop(0, '#5a4a40'); g.addColorStop(1, '#3a302a'); c.fillStyle = g; rr(70, y0, 940, 300, 26); c.fill();
  c.save(); rr(70, y0, 940, 300, 26); c.clip(); c.fillStyle = 'rgba(200,180,160,.25)'; for (let i = 0; i < 180; i++) { c.beginPath(); c.arc(80 + rnd(i + 3) * 920, y0 + 10 + rnd(i + 7) * 280, 2 + rnd(i) * 3, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(30,24,20,.35)'; c.fillRect(70, y0 + 120, 940, 40); c.restore(); c.restore();
  for (let i = 0; i < 6; i++) { const kv = Math.min(1, k * 1.2 - i * .06); if (kv <= 0) continue; const x = 170 + i * 150; c.save(); c.strokeStyle = '#5a3e26'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x - 10, y0 - 60 * kv, x, y0 - 120 * kv); c.stroke(); c.restore();
    vineLeaf(x - 34, y0 - 130 * kv, .26 * kv, 0, -1); vineLeaf(x + 34, y0 - 140 * kv, .26 * kv, 0, 1); } }
function villaRoman(x, y, s, k) {   // a plain Roman villa: a pediment on columns, a tiled roof wing
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#efe2c6'; c.fillRect(-200, -40, 400, 40); c.shadowColor = 'transparent'; c.fillStyle = '#c0703e'; c.fillRect(-260, -150, 120, 110); c.fillRect(140, -150, 120, 110);
  c.fillStyle = '#f6ecd6'; for (let i = 0; i < 6; i++) c.fillRect(-130 + i * 48, -200, 22, 160); c.fillRect(-150, -214, 300, 18);
  c.fillStyle = '#b8603a'; c.beginPath(); c.moveTo(-164, -212); c.lineTo(0, -290); c.lineTo(164, -212); c.closePath(); c.fill(); c.fillStyle = '#9a4a2a'; c.fillRect(-276, -162, 152, 16); c.fillRect(124, -162, 152, 16); c.restore(); }
function villaLater(x, y, s, k) {   // a later hill villa: a long symmetrical facade with arches, a small central tower
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#e8d2a8'; c.fillRect(-250, -170, 500, 170); c.shadowColor = 'transparent'; c.fillStyle = '#dcc08e'; c.fillRect(-60, -250, 120, 80); c.fillStyle = '#a85a3a'; c.beginPath(); c.moveTo(-74, -246); c.lineTo(0, -290); c.lineTo(74, -246); c.closePath(); c.fill();
  c.fillStyle = '#a85a3a'; c.fillRect(-262, -182, 524, 16); c.fillStyle = '#7a5a3a'; for (let i = 0; i < 7; i++) { const ax = -210 + i * 70; c.beginPath(); c.moveTo(ax - 18, 0); c.lineTo(ax - 18, -50); c.arc(ax, -50, 18, Math.PI, 0); c.lineTo(ax + 18, 0); c.closePath(); c.fill(); rr(ax - 14, -140, 28, 46, 6); c.fill(); }
  c.restore(); }
function cypress(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3e5a32'; c.beginPath(); c.moveTo(0, -220); c.bezierCurveTo(40, -150, 44, -40, 20, 0); c.lineTo(-20, 0); c.bezierCurveTo(-44, -40, -40, -150, 0, -220); c.fill(); c.restore(); }
function nightHills(t) {   // the Alban Hills at night, small warm lights of the hill towns
  const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1c2030'; c.beginPath(); c.moveTo(-20, 1100); c.bezierCurveTo(200, 860, 420, 760, 560, 780); c.bezierCurveTo(720, 790, 900, 900, 1100, 1000); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.fillStyle = '#151a26'; c.beginPath(); c.moveTo(-20, 1250); c.bezierCurveTo(260, 1080, 600, 1020, 1100, 1160); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  for (let i = 0; i < 40; i++) { const x = 120 + rnd(i + 5) * 840, yy = 880 + rnd(i + 9) * 220 + Math.abs(x - 560) * .25; c.fillStyle = `rgba(255,214,140,${.5 + .4 * Math.sin(t * 3 + i)})`; c.beginPath(); c.arc(x, yy, 3.5, 0, 7); c.fill(); }
  for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!FM) return; const M = FM.fr, [cx, cy, s] = camEase([[0, 520, 380, 1.0], [T.cas - .3, 560, 420, 1.15]], t);
  hillsMap(M, s, cx, cy, io(seg(t, T.cas - .3, T.cas + .4)));
  let [x, y] = mapAt(M, 'roma', s, cx, cy); pin(x, y, pop(t, T.rom - .35, .45), K.bronze); tag('Roma', x, y - 100, pop(t, T.rom - .3, .45), false, 38);
  [x, y] = atMap(700, 520, s, cx, cy); tag('Castelli Romani', x + 60, y + 60, pop(t, T.cas - .2, .45), false, 34);
  [x, y] = mapAt(M, 'frascati', s, cx, cy); pin(x, y, pop(t, T.fra - .45, .45)); tag('Frascati', x + 40, y - 100, pop(t, T.fra - .35, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shWhere(t) { sea(false); if (!FM) return; const M = FM.fr, cx = 560, cy = 400, s = 1.15; hillsMap(M, s, cx, cy, 1);
  const [rx, ry] = mapAt(M, 'roma', s, cx, cy), [fx, fy] = mapAt(M, 'frascati', s, cx, cy), kl = io(seg(t, S.where + .05, T.km));
  if (kl > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 8; c.setLineDash([22, 14]); c.lineCap = 'round'; c.beginPath(); c.moveTo(rx, ry); c.lineTo(lerp(rx, fx, kl), lerp(ry, fy, kl)); c.stroke(); c.restore(); }
  pin(rx, ry, 1, K.bronze); tag('Roma', rx, ry - 100, 1, false, 38); pin(fx, fy, 1); tag('Frascati', fx + 40, fy - 100, 1, true, 40);
  tag('≈ 20 km', (rx + fx) / 2 - 90, (ry + fy) / 2 + 60, pop(t, T.km - .25, .45), true, 40); compassN(900, 420, pop(t, T.se - .4, .45)); vignette(); tag(TX.where, 540, 1460, pop(t, T.se + .1, .45), true, 30); }
function shVolcanic(t) { bgPaper(t, .12); ashSoil(1130, pop(t, S.volcanic + .05, .5)); tag('suoli vulcanici', 540, 1350, pop(t, T.suo - .2, .45), true, 36);
  oldVolcano(540, 760, 1.0, pop(t, T.suo + .2, .5), t); tag('antico vulcano', 540, 470, pop(t, T.vul - .3, .45), false, 36); }
function shHistory(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e4'); g.addColorStop(.5, '#f2e6cc'); g.addColorStop(1, '#c8b282'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#a8b47a'; c.beginPath(); c.moveTo(-20, 1000); c.bezierCurveTo(300, 900, 760, 900, 1100, 980); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  cypress(150, 1010, .8); cypress(930, 1000, .9); villaRoman(320, 1000, .85, pop(t, S.history + .05, .45)); tag('antichi Romani', 320, 1120, pop(t, T.rom2 - .25, .45), true, 34);
  villaLater(760, 760, .8, pop(t, T.pap - .6, .45)); tag('i papi', 760, 860, pop(t, T.pap - .3, .45), true, 36); tag('ville', 540, 420, pop(t, T.vil - .2, .45), false, 40); }
function shDoc(t) { bgPaper(t, .12); calendarPage(540, 520, .6, pop(t, S.doc + .05, .45), '1966', ''); stamp('DOC', 540, 930, pop(t, T.doc - .25, .4), -.08);
  tag('tra le prime d’Italia', 540, 1090, pop(t, T.prim - .2, .45), true, 36); const kg = pop(t, T.prim, .45); if (kg > 0) { c.save(); c.translate(540, 1300); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .6, WHITE[0], WHITE[1], .5, t); c.restore(); } }
function shGrapes(t) { bgPaper(t, .12); grapes(400, 720, 1.25 * Math.min(1.05, pop(t, S.grapes + .05, .45)), MALV, -.03, 6); tag('Malvasia', 400, 1000, pop(t, T.mal - .3, .45), true, 44);
  pie(790, 760, 150, .7 * io(seg(t, S.grapes + .15, T.p70)), pop(t, S.grapes + .1, .45), '#c9a43c'); tag('almeno 70%', 790, 960, pop(t, T.p70 - .2, .45), false, 36); }
function shDocg(t) { bgPaper(t, .12); calendarPage(540, 450, .5, pop(t, S.docg + .05, .45), '2011', ''); stamp('DOCG', 540, 740, pop(t, T.docg - .25, .4), -.08);
  const k1 = pop(t, T.sup - .35, .45); if (k1 > 0) { c.save(); c.translate(320, 1020); const z = Math.min(k1, 1.05); c.scale(z, z); glass(0, 0, .65, WHITE[0], WHITE[1], .5, t); c.restore(); }
  const k2 = pop(t, T.can - .35, .45); if (k2 > 0) { c.save(); c.translate(760, 1020); const z = Math.min(k2, 1.05); c.scale(z, z); glass(0, 0, .65, GOLD[0], GOLD[1], .5, t); c.restore(); }
  tag('Frascati Superiore', 320, 1250, pop(t, T.sup - .25, .45), true, 30); tag('Cannellino di Frascati', 760, 1250, pop(t, T.can - .25, .45), true, 30); }
function shPay(t) { nightHills(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(820, 1250, .8, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.volcanic - .05, shVolcanic, 0, 1], [S.history - .05, shHistory, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
