/* Reel "Navarra: from the pilgrims to Tempranillo" (Dec 2026) — uses kit.js, uses art.js. In the Middle Ages viticulture prospered partly thanks to
   the pilgrims on the Camino de Santiago, and in the 12th century Navarre wine was recommended to pilgrims in guidebooks; the 1892 phylloxera
   destroyed an estimated 98% of the 50,000 ha of vines; the DO statutes were first approved in 1933; 10,774 ha today, in five sub-zones (Tierra
   Estella, Valdizarbe, Baja Montaña, Ribera Alta, Ribera Baja); the north has Atlantic influences, the Ribera Baja in the south is a dry, sandy
   plain (Wikipedia: Navarra (DO); Dec 2026); Navarra was once renowned above all for its rosado, from Garnacha, by far the most planted grape;
   Tempranillo has overtaken Garnacha as the most planted variety, with Cabernet Sauvignon third (Jancis Robinson: Navarra; winewithseth: Navarra
   DO). Maps from Natural Earth (public domain); the pilgrims' route is drawn through the towns it passes (approximate); the five sub-zones are
   shown only as five pins (approximate); no people, no religious symbols, no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'phyllo', 'rules', 'zones', 'climate', 'rosado', 'podium', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/navarramap.js']]);
let NV = null; KIT.after = () => { NV = mapP(window.NAVARRAMAP); };
const T = {
  sec: wordT(LI('hook'), 'secolo', .15), gui: wordT(LI('hook'), 'guide', .25), pel: wordT(LI('hook'), 'pellegrini', .4), san: wordT(LI('hook'), 'santiago', .6), nav: wordT(LI('hook'), 'navarra', .95),
  y92: wordT(LI('phyllo'), '1892', .12), fil: wordT(LI('phyllo'), 'fillossera', .35), dis: wordT(LI('phyllo'), 'distrusse', .5), p98: wordT(LI('phyllo'), '98', .65), h50: wordT(LI('phyllo'), '50000', .8),
  den: wordT(LI('rules'), 'denominazione', .45), y33: wordT(LI('rules'), '1933', .92),
  ha: wordT(LI('zones'), '10800', .45), cin: wordT(LI('zones'), 'cinque', .85), zon: wordT(LI('zones'), 'zone', .95),
  nor: wordT(LI('climate'), 'nord', .05), mon: wordT(LI('climate'), 'montagne', .2), atl: wordT(LI('climate'), 'dellatlantico', .42), sud: wordT(LI('climate'), 'sud', .5), rib: wordT(LI('climate'), 'ribera', .6), sec2: wordT(LI('climate'), 'secca', .88), sab: wordT(LI('climate'), 'sabbiosa', .97),
  tem0: wordT(LI('rosado'), 'tempo', .1), ros: wordT(LI('rosado'), 'rosati', .7), gar: wordT(LI('rosado'), 'garnacha', .95),
  tem: wordT(LI('podium'), 'tempranillo', .25), sup: wordT(LI('podium'), 'superato', .4), gar2: wordT(LI('podium'), 'garnacha', .55), ter: wordT(LI('podium'), 'terzo', .7), cab: wordT(LI('podium'), 'cabernet', .9),
  p2: wordT(LI('pay'), 'tempranillo', .45),
};
const TEMP = ['#43204a', '#14061a'], GARN = ['#9a2c52', '#420c22'], CABS = ['#2c1236', '#0a040e'], ROSE = ['#f6b0b4', '#e0707e'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function guideBook(x, y, s, k) {   // a small old travel guide: a leather cover with a gold ribbon and the page edges
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.08); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#f4ead2'; rr(-118, -150, 250, 300, 14); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(150,120,80,.5)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(118, -138 + i * 52); c.lineTo(128, -138 + i * 52); c.stroke(); }
  c.fillStyle = '#6a2a1a'; rr(-130, -160, 250, 300, 16); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 6; rr(-104, -134, 198, 248, 10); c.stroke();
  c.fillStyle = K.gold; c.beginPath(); c.moveTo(40, 120); c.lineTo(40, 210); c.lineTo(58, 190); c.lineTo(76, 210); c.lineTo(76, 120); c.closePath(); c.fill();
  c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, -60); c.lineTo(50, -60); c.moveTo(-60, -20); c.lineTo(50, -20); c.stroke(); c.restore(); }
function sprig(x, y, s, w) {   // a young vine: a stake and three leaves; w 0..1 withers it (the leaves brown, drooping, fading)
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = 1 - .62 * w; c.strokeStyle = '#7a5530'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 34); c.lineTo(0, -26); c.stroke();
  const col = `rgb(${Math.round(lerp(96, 140, w))},${Math.round(lerp(150, 104, w))},${Math.round(lerp(58, 62, w))})`; c.fillStyle = col;
  [[-16, -18, -.7], [16, -10, .7], [0, -34, 0]].forEach(([a, b, r]) => { c.save(); c.translate(a, b + w * 10); c.rotate(r + w * (r >= 0 ? .9 : -.9)); c.beginPath(); c.ellipse(0, 0, 13 * (1 - .3 * w), 18 * (1 - .3 * w), 0, 0, 7); c.fill(); c.restore(); }); c.restore(); }
function docSheet(x, y, s, k) {   // a document with ruled lines: the first rules
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = '#fffaf0'; rr(-230, -300, 460, 600, 18); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; rr(-170, -250, 340, 36, 10); c.fill(); c.strokeStyle = 'rgba(90,70,40,.45)'; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const yy = -170 + i * 44, w = i % 3 === 2 ? 220 : 340; c.beginPath(); c.moveTo(-170, yy); c.lineTo(-170 + w, yy); c.stroke(); } c.restore(); }
function stepP(x, base, w, h, k, num) { if (k <= 0) return; const hh = h * Math.min(1, k); c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillStyle = num === 1 ? K.wine : (num === 2 ? K.wineL : '#a8604a'); rr(x - w / 2, base - hh, w, hh, [18, 18, 0, 0]); c.fill(); c.restore();
  if (k > .6) { c.save(); c.globalAlpha = Math.min(1, (k - .6) / .4); fitTxt(String(num), x, base - hh + Math.min(hh * .5, 90), 96, w, { serif: true, w: 800, col: K.foam }); c.restore(); } }
function windA(x, y, len, k, t, col = '#5f8fb0') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const yy = y + i * 46, off = ((t * 90 + i * 40) % 60) - 30;
  c.beginPath(); c.moveTo(x + off, yy); c.bezierCurveTo(x + len * .35 + off, yy - 22, x + len * .65 + off, yy + 22, x + len + off, yy); c.stroke(); c.beginPath(); c.moveTo(x + len + off - 22, yy - 16); c.lineTo(x + len + off, yy); c.lineTo(x + len + off - 24, yy + 14); c.stroke(); } c.restore(); }
function nightHills(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a44'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  [[900, 110, '#1c1a26', 0], [1030, 130, '#14141c', 2], [1180, 150, '#0c100c', 4]].forEach(([y, a, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - a * (.5 + .5 * Math.sin(x / 240 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = '#060a06'; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const y = 1240 + i * 52, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
const ROUTE = ['sjpp', 'roncesvalles', 'pamplona', 'puente', 'estella', 'logrono', 'burgos', 'leon', 'ponferrada', 'santiago'];
function shHook(t) { sea(false); if (!NV) return; const M = NV.es, [nx, ny] = M.pt.nav, [cx, cy, s] = camEase([[0, ...M.pt.cam0, 1.84], [T.pel - .3, ...M.pt.cam1, 2.07], [T.nav - .5, ...M.pt.cam2, 2.16]], t);
  const kn = io(seg(t, T.nav - .5, T.nav + .2)); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['ESP', '#ecd6a4', '#6a4518', 3.5], ['ESP/Navarra', `rgba(140,42,79,${.15 + .4 * kn})`, 'rgba(94,18,48,.9)', 3 + 2 * kn]]);
  c.save(); cam(cx, cy, s); goldRoute(ROUTE.map((n) => M.pt[n]), io(seg(t, T.pel - .4, T.san + .4)), s, 10); c.restore();
  let [x, y] = mapAt(M, 'santiago', s, cx, cy); pin(x, y, pop(t, T.san - .3, .45)); tag('Santiago', Math.max(170, x), y + 60, pop(t, T.san - .2, .45), false, 32);
  [x, y] = mapAt(M, 'nav', s, cx, cy); tag('Navarra', Math.min(x, 900), y - 110, pop(t, T.nav - .3, .45), true, 44); tag('Cammino di Santiago', 470, 1060, pop(t, T.pel - .1, .45), false, 32);
  guideBook(250, 1300, .75, pop(t, T.gui - .35, .45)); tag('le guide dei pellegrini', 330, 1480, pop(t, T.gui - .1, .45), false, 30); calendarPage(860, 1290, .4, pop(t, T.sec - .35, .45), 'XII sec.', '');
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shPhyllo(t) { bgPaper(t, .12); calendarPage(230, 520, .42, pop(t, S.phyllo - .05, .4), '1892', ''); louse(820, 540, 1.5, t, pop(t, T.fil - .35, .45)); tag('fillossera', 820, 700, pop(t, T.fil - .1, .45), true, 36);
  const kd = io(seg(t, T.dis - .1, T.p98 + .3)); for (let i = 0; i < 50; i++) { const col = i % 10, row = Math.floor(i / 10), keep = i === 24, w = keep ? 0 : io(seg(kd * 50, (i * 7) % 50 * .9, (i * 7) % 50 * .9 + 5));
    sprig(140 + col * 89, 800 + row * 98, 1.25 * Math.min(1, pop(t, S.phyllo - .05 + i * .005, .25)), w); }
  tag('50.000 ettari di vigna', 540, 1450, pop(t, T.h50 - .3, .45), false, 32); bigCard(540, 1325, 520, 150, pop(t, T.p98 - .3, .45), K.wine); bigNum('≈ 98% distrutto', 540, 1325, 64, pop(t, T.p98 - .25, .45), K.foam); }
function shRules(t) { bgPaper(t, .12); docSheet(450, 900, 1.05, pop(t, S.rules + .02, .45)); stamp('D.O.', 560, 1100, io(seg(t, T.den - .3, T.den + .3)), -.18, '#8c2a4f'); calendarPage(820, 560, .42, pop(t, T.y33 - .45, .45), '1933', '');
  tag('le prime regole', 450, 520, pop(t, S.rules + .3, .45), false, 34); tag('denominazione d’origine', 540, 1440, pop(t, T.den - .2, .45), true, 34); }
function zoneMap(t, M, s, cx, cy, sandK) { drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['ESP', '#ecd6a4', '#6a4518', 3], ['ESP/Navarra', 'rgba(140,42,79,.32)', 'rgba(94,18,48,.95)', 4]]);
  c.save(); cam(cx, cy, s); if (M.riv.Ebro) riverLine(M.riv.Ebro, 1, s, 7);
  if (sandK > 0) { c.clip(M.P['ESP/Navarra']); c.globalAlpha = Math.min(1, sandK); c.fillStyle = 'rgba(214,176,108,.55)'; c.fillRect(0, 700, 1000, 300); c.fillStyle = 'rgba(150,110,60,.5)'; for (let i = 0; i < 260; i++) { c.beginPath(); c.arc(rnd(i * 3) * 1000, 700 + rnd(i * 3 + 1) * 260, 2.6 / s * 1.2, 0, 7); c.fill(); } }
  c.restore(); }
const ZP = ['tierraestella', 'valdizarbe', 'bajamontana', 'riberaalta', 'riberabaja'];
function shZones(t) { sea(false); if (!NV) return; const M = NV.nv, s = 1.08, cx = 520, cy = 470; zoneMap(t, M, s, cx, cy, 0);
  ZP.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); pin(x, y, pop(t, T.cin - .3 + i * .14, .4), [K.wine, '#8c2a4f', '#b8862b', '#5b2a7a', '#a8503a'][i]); });
  tag('5 zone', 540, 1440, pop(t, T.zon - .3, .45), true, 40); bigCard(540, 330, 640, 160, pop(t, S.zones + .02, .45), K.wine); bigNum('≈ 10.800 ettari', 540, 330, 76, pop(t, Math.min(T.ha - .3, S.zones + .1), .45), K.foam); vignette(); }
function shClimate(t) { sea(false); if (!NV) return; const M = NV.nv, [cx, cy, s] = camEase([[S.climate, 520, 330, 1.45], [T.sud - .2, 520, 700, 1.45]], t); zoneMap(t, M, s, cx, cy, io(seg(t, T.sec2 - .5, T.sec2 + .3)));
  let [x, y] = mapAt(M, 'north', s, cx, cy); c.save(); mountains(x - 60, y + 40, 1.3, true); c.restore(); cloud(x + 200, y - 120, 1.4, t); windA(x - 480, y - 60, 300, pop(t, T.atl - .5, .45), t); tag('Atlantico', x - 330, y - 130, pop(t, T.atl - .3, .45), true, 34);
  tag('montagne', x - 40, y + 110, pop(t, T.mon - .2, .45), false, 30); [x, y] = mapAt(M, 'riberabaja', s, cx, cy); const ks = pop(t, T.sud - .1, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); sun(Math.min(x + 300, 900), y - 260, 70, t); c.restore(); }
  pin(x, y, pop(t, T.rib - .3, .45)); tag('Ribera Baja', x, y + 60, pop(t, T.rib - .2, .45), true, 36); tag('secca e sabbiosa', x, y + 150, pop(t, T.sab - .4, .45), false, 30); vignette(); }
function shRosado(t) { bgPaper(t, .12); const kd = pop(t, S.rosado + .03, .45); if (kd > 0) disc(320, 860, 250 * Math.min(kd, 1.05), { bg: '#f0d4dc', ring: '#9a2c52' }); grapes(320, 860, 1.0 * Math.min(1.05, pop(t, S.rosado + .1, .45)), GARN, -.04, 3);
  tag('Garnacha', 320, 1160, pop(t, T.gar - .25, .45), true, 42); const kg = pop(t, T.ros - .45, .45); if (kg > 0) { c.save(); const z = Math.min(1.05, kg); c.translate(790, 1010); c.scale(z, z); glass(0, 0, .95, ROSE[0], ROSE[1], .55, t); c.restore(); }
  tag('rosati', 790, 1160, pop(t, T.ros - .2, .45), true, 42); tag('un tempo', 540, 420, pop(t, S.rosado + .2, .45), false, 34); }
function shPodium(t) { bgPaper(t, .12); const base = 1330, ks = io(seg(t, T.sup - .2, T.sup + .7)), arc = Math.sin(ks * Math.PI) * 140;
  stepP(540, base, 280, 330, pop(t, S.podium + .02, .5), 1); stepP(250, base, 260, 230, pop(t, S.podium + .1, .5), 2); stepP(830, base, 260, 160, pop(t, S.podium + .18, .5), 3);
  const gx = lerp(540, 250, ks), gy = lerp(base - 330, base - 230, ks) - 150 - arc * .4, tx = lerp(250, 540, ks), ty = lerp(base - 230, base - 330, ks) - 150 - arc;
  grapes(gx, gy, .72 * Math.min(1.05, pop(t, S.podium + .25, .45)), GARN, -.04, 3); tag('Garnacha', gx, gy - 150, pop(t, S.podium + .35, .45), false, 30);
  grapes(tx, ty, .72 * Math.min(1.05, pop(t, T.tem - .45, .45)), TEMP, .04, 5); tag('Tempranillo', tx, ty - 150, pop(t, T.tem - .25, .45), true, 34);
  grapes(830, base - 160 - 150, .72 * Math.min(1.05, pop(t, T.cab - .5, .45)), CABS, .03, 7); tag('Cabernet Sauvignon', 830, base - 160 - 300, pop(t, T.cab - .3, .45), false, 26);
  tag('le uve più piantate', 540, 420, pop(t, S.podium + .2, .45), false, 34); if (ks > .98) sparkle(540, base - 480, io(seg(t, T.sup + .7, T.sup + 1.5)), 10, 60); }
function shPay(t) { nightHills(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(640, 1260, .75, ROSE[0], ROSE[1], .5, t); glass(860, 1270, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.phyllo - .05, shPhyllo, 0, 1], [S.rules - .05, shRules, 0, 1], [S.zones - .05, shZones, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.rosado - .05, shRosado, 0, 1],
  [S.podium - .05, shPodium, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
