/* Reel "Vinho Verde is not green" (Dec 2026) — uses kit.js, uses art.js. "Vinho Verde", literally "green wine", is understood as young
   wine; traditionally released three to six months after the harvest; the region is in the far north of Portugal (the Minho, high
   rainfall); red, white or rosé, but mostly white; the whites are around 8.5–11% alcohol; the slight spritz once came from a
   fermentation in the bottle, today it is usually added carbon dioxide; vines were trained high, up trees, fences and even telephone
   poles, to grow vegetables and maize below; grapes Alvarinho, Loureiro, Arinto; Alvarinho from Monção e Melgaço is the Albariño of
   Spain (Wikipedia "Vinho Verde"; WSET Level 3, Portugal). Everything is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'where', 'young', 'white', 'light', 'spritz', 'co2', 'trees', 'crops', 'grapes', 'alv', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/verdemap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VERDEMAP); };
const T = {
  h2: LNt('hook', 1), gio: wordT(LI('hook', 1), 'giovane', .9),
  por: wordT(LI('where'), 'portogallo', .45), min: wordT(LI('where'), 'minho', .7), pio: wordT(LI('where'), 'piove', .9),
  tre: wordT(LI('young'), 'tre', .45), ven: wordT(LI('young'), 'vendemmia', .9),
  bia: wordT(LI('white'), 'bianco', .3), ros: wordT(LI('white'), 'rosato', .42), rss: wordT(LI('white'), 'rosso', .55), sem: wordT(LI('white'), 'sempre', .85),
  leg: wordT(LI('light'), 'leggeri', .35), ott: wordT(LI('light'), 'otto', .6), und: wordT(LI('light'), 'undici', .95),
  fri: wordT(LI('spritz'), 'frizzante', .9),
  bot: wordT(LI('co2'), 'bottiglia', .4), ogg: wordT(LI('co2'), 'oggi', .55), ani: wordT(LI('co2'), 'anidride', .85),
  alt: wordT(LI('trees'), 'alto', .35), alb: wordT(LI('trees'), 'alberi', .5), rec: wordT(LI('trees'), 'recinti', .65), pal: wordT(LI('trees'), 'pali', .85),
  ort: wordT(LI('crops'), 'ortaggi', .7), mai: wordT(LI('crops'), 'mais', .95),
  alv: wordT(LI('grapes'), 'alvarinho', .6), lou: wordT(LI('grapes'), 'loureiro', .8), ari: wordT(LI('grapes'), 'arinto', .95),
  mon: wordT(LI('alv'), 'monção', .35), spa: wordT(LI('alv'), 'spagna', .75), alb2: wordT(LI('alv'), 'albariño', .95),
  p2: wordT(LI('pay'), 'età', .75),
};
const VV = ['#f1f2c0', '#dfe38e'], RO = ['#f2b0b8', '#dc8090'], RD = ['#9a2a3a', '#4a0814'];
/* ---------- drawings ---------- */
function sprout(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a5a3a'; c.beginPath(); c.ellipse(0, 40, 90, 22, 0, 0, 7); c.fill();
  c.strokeStyle = '#5f8f2e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 36); c.quadraticCurveTo(6, -20, 0, -70); c.stroke(); c.fillStyle = '#86b84a';
  [[-1, -40], [1, -62]].forEach(([d, yy]) => { c.save(); c.translate(0, yy); c.scale(d, 1); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, -46, 92, -30); c.quadraticCurveTo(54, 14, 0, 0); c.fill(); c.restore(); }); c.restore(); }
function bubblesIn(x, y, s, t, n, a = 1) {   // bubbles rising inside a glass bowl drawn at (x, y) with scale s
  for (let i = 0; i < n; i++) { const ph = (t * (.35 + rnd(i) * .3) + rnd(i + 9)) % 1, bx = x + (rnd(i * 3) - .5) * 150 * s, by = y + (30 - ph * 220) * s; bubble(bx, by, (4 + rnd(i + 2) * 5) * s, a * Math.min(1, (1 - ph) * 3)); } }
function rain(x0, y0, w, h, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#6aa6d6'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const ph = (t * (1.1 + rnd(i) * .5) + rnd(i + 3)) % 1, x = x0 + rnd(i * 7) * w - ph * 30, y = y0 + ph * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 10, y + 34); c.stroke(); } c.restore(); }
function cylinder(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,30,30,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = '#8a9aa6'; rr(-60, -150, 120, 300, 46); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#6a7a86'; c.fillRect(-16, -190, 32, 44); c.fillStyle = '#3a4a56'; c.fillRect(-36, -204, 72, 18);
  c.fillStyle = 'rgba(255,255,255,.25)'; rr(-44, -130, 20, 250, 10); c.fill(); txt('CO₂', 0, 10, 50, { w: 800, col: '#fff' }); c.restore(); }
function tree(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-16, -300); c.lineTo(16, -300); c.lineTo(26, 0); c.fill();
  c.fillStyle = '#5d8a3a'; [[0, -380, 150], [-110, -320, 100], [110, -320, 100], [-60, -450, 100], [70, -450, 100]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.restore(); }
function garland(pts, t, k, bunches = true) {   // a vine climbing along a path of points, with leaves and bunches
  if (k <= 0) return; const n = Math.max(2, Math.round(pts.length * Math.min(1, k))); c.save(); c.strokeStyle = '#5a3d22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); pts.slice(0, n).forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
  pts.slice(0, n).forEach(([a, b], i) => { if (i % 2) vineLeaf(a, b - 10, .32, 0, (i * .7) % 3 - 1.2); else if (bunches && i > 1) { c.save(); c.translate(a, b + 30); c.scale(.32, .32); grapes(0, 0, 1, GR.white, Math.sin(t + i) * .05, 2); c.restore(); } }); c.restore(); }
function fence(x, y, w, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9a7650'; for (let i = 0; i <= 3; i++) c.fillRect(x + i * w / 3 - 10, y - 200, 20, 200); c.fillRect(x - 10, y - 170, w + 20, 16); c.fillRect(x - 10, y - 90, w + 20, 16); c.restore(); }
function pole(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7a5a3a'; c.fillRect(x - 13, y - 560, 26, 560); c.fillRect(x - 90, y - 520, 180, 14);
  c.fillStyle = '#d8d0c0'; [-70, 70].forEach((d) => { c.beginPath(); c.arc(x + d, y - 528, 9, 0, 7); c.fill(); }); c.strokeStyle = '#3a3a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, y - 500); c.quadraticCurveTo(x - 300, y - 440, x - 70, y - 528); c.moveTo(x + 70, y - 528); c.quadraticCurveTo(x + 200, y - 440, W + 40, y - 500); c.stroke(); c.restore(); }
function maize(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.5 + x) * .03); c.strokeStyle = '#6a9a3a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -260); c.stroke();
  c.fillStyle = '#7aac44'; [[-1, -90], [1, -150], [-1, -210]].forEach(([d, yy]) => { c.save(); c.translate(0, yy); c.scale(d, 1); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(60, -40, 120, 10); c.quadraticCurveTo(60, -10, 0, 12); c.fill(); c.restore(); });
  c.fillStyle = '#f2c84a'; c.beginPath(); c.ellipse(16, -170, 16, 42, .25, 0, 7); c.fill(); c.restore(); }
function abvBar(x, y, w, k, a, b, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#e8dcc0'; rr(x - w / 2, y - 22, w, 44, 22); c.fill(); const sx = (v) => x - w / 2 + v / 16 * w;
  c.fillStyle = '#8fb84a'; rr(sx(a), y - 22, sx(b) - sx(a), 44, 22); c.fill(); [0, 4, 8, 12, 16].forEach((v) => txt(v + '%', sx(v), y + 62, 30, { w: 700, col: K.bronze })); if (lab) tag(lab, (sx(a) + sx(b)) / 2, y - 80, k, true, 42); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 104); const gk = pop(t, .3, .5);
  if (gk > 0) { glass(540, 1050, 1.15 * Math.min(1, gk), VV[0], VV[1], .7, t); bubblesIn(540, 1050, 1.15, t, 14, Math.min(1, gk)); }
  const sw = pop(t, .7, .45); if (sw > 0) { c.save(); c.translate(860, 760); c.scale(Math.min(sw, 1.05), Math.min(sw, 1.05)); c.fillStyle = '#2e9a46'; rr(-70, -70, 140, 140, 22); c.fill(); c.restore(); crossX(860, 760, 90, pop(t, .95, .4)); }
  sprout(230, 820, 1, pop(t, T.gio - .6, .45)); tag(TX.young, 540, 1430, pop(t, T.gio - .3, .45), true, 60); }
function shWhere(t) { sea(false); if (!VM) return; const M = VM.pt, [mx, my] = M.pt.minho;
  const [cx, cy, s] = camEase([[0, 500, 860, 1.1], [T.min - .7, mx, my, 2.6]], t);
  drawMap(M, s, cx, cy, [...['ESP', 'FRA', 'AND', 'MAR', 'GIB', 'DZA'].map((k) => [k, K.land2, '#b49a6c', 2]), ['PRT', K.land, '#8a6a3a', 3], ...['PRT/Viana do Castelo', 'PRT/Braga'].map((k) => [k, '#9cc46a', '#5f8a3a', 2.5])]);
  const [px, py] = mapAt(M, 'minho', s, cx, cy); rain(px - 260, py - 380, 520, 360, t, seg(t, T.pio - .5, T.pio));
  tag(TX.portugal, 540, 400, pop(t, T.por - .3, .45), true, 52); tag(TX.minho, px, py + 70, pop(t, T.min - .2, .45), true, 50); tag(TX.rain, 540, 1400, pop(t, T.pio - .3, .45), false, 44); vignette(); }
function shYoung(t) { bgPaper(t, .1); const gk = pop(t, S.young + .05, .45); if (gk > 0) { c.save(); c.translate(250, 860); c.scale(.85 * Math.min(gk, 1.05), .85 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t) * .04, 3); c.restore(); }
  tag(TX.harvest, 250, 1120, pop(t, S.young + .2, .45), false, 40); arrowLine(380, 860, 680, 860, seg(t, T.tre - .5, T.tre), K.gold, 10);
  tag(TX.months, 530, 760, pop(t, T.tre - .2, .45), true, 46); bottleB(830, 880, .85, pop(t, T.ven - .6, .45), { glass: '#9fb87a', capsule: '#5f8a3a', label: '#fffaf0', band: '#7aa04a' }); tag(TX.release, 830, 1180, pop(t, T.ven - .4, .45), false, 40); }
function shWhite(t) { bgPaper(t, .1); const w = seg(t, T.sem - .4, T.sem + .3), sm = 1 - .35 * w;
  glass(230, 980, .62 * sm * Math.min(1, pop(t, T.ros - .3, .45)), RO[0], RO[1], .8, t); glass(850, 980, .62 * sm * Math.min(1, pop(t, T.rss - .3, .45)), RD[0], RD[1], .8, t);
  glass(540, 1000, (.85 + .3 * w) * Math.min(1, pop(t, S.white + .05, .45)), VV[0], VV[1], .75, t); tag(TX.white, 540, 1180 + 60 * w, pop(t, T.bia - .3, .45), false, 42);
  tag(TX.rose, 230, 1170, pop(t, T.ros - .2, .45) * (1 - w), false, 36); tag(TX.red, 850, 1170, pop(t, T.rss - .2, .45) * (1 - w), false, 36); tag(TX.mostly, 540, 460, pop(t, T.sem - .3, .45), true, 50); }
function shLight(t) { bgPaper(t, .1); glass(540, 900, .9 * Math.min(1, pop(t, S.light + .05, .45)), VV[0], VV[1], .7, t); tag(TX.light, 540, 440, pop(t, T.leg - .3, .45), true, 54);
  abvBar(540, 1280, 820, pop(t, T.ott - .4, .45), 8.5, 11, TX.abv); }
function shSpritz(t) { bgPaper(t, .1); const k = Math.min(1, pop(t, S.spritz + .05, .5)); glass(540, 1020, 1.55 * k, VV[0], VV[1], .7, t);
  if (k > 0) bubblesIn(540, 1020, 1.55, t, 30, seg(t, S.spritz + .2, T.fri)); tag(TX.fizz, 540, 1380, pop(t, T.fri - .3, .45), true, 50); }
function shCo2(t) { bgPaper(t, .1); const lk = pop(t, S.co2 + .05, .45); bottleB(300, 900, .9, lk, { glass: '#9fb87a', capsule: '#5f8a3a', label: '#fffaf0', band: '#7aa04a' });
  if (lk > 0) for (let i = 0; i < 9; i++) { const ph = (t * .5 + rnd(i)) % 1; bubble(300 + (rnd(i * 5) - .5) * 70, 1030 - ph * 260, 6 + rnd(i) * 4, Math.min(1, (1 - ph) * 2) * Math.min(1, lk)); }
  if (lk > 0) yeast(230, 1090, 34 * Math.min(1, lk), {}); tag(TX.once, 300, 1240, pop(t, T.bot - .3, .45), false, 38);
  const ok = pop(t, T.ogg - .3, .45); bottleB(760, 900, .9, ok, { glass: '#9fb87a', capsule: '#5f8a3a', label: '#fffaf0', band: '#7aa04a' }); cylinder(930, 980, .7, pop(t, T.ani - .5, .45));
  if (ok > 0) arrowLine(880, 870, 820, 830, seg(t, T.ani - .3, T.ani + .2), K.wine, 7); tag(TX.now, 780, 1240, pop(t, T.ani - .3, .45), true, 38); }
function shTrees(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d6e6ee'); g.addColorStop(1, '#f4ecd2'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#a9c47e'; c.fillRect(0, 1320, W, H - 1320);
  tree(230, 1330, 1.05, pop(t, Math.min(T.alb - .5, S.trees + .1), .45), t); garland([[250, 1320], [262, 1220], [250, 1120], [262, 1020], [240, 930], [200, 850], [150, 800], [110, 760], [300, 820], [350, 760]], t, seg(t, T.alb - .3, T.alb + .9));
  fence(470, 1330, 250, pop(t, T.rec - .5, .45)); garland([[470, 1250], [540, 1240], [610, 1250], [680, 1240], [720, 1250]], t, seg(t, T.rec - .3, T.rec + .6));
  pole(900, 1330, pop(t, T.pal - .5, .45)); garland([[900, 1320], [912, 1200], [896, 1080], [912, 960], [896, 860], [870, 810], [930, 800]], t, seg(t, T.pal - .3, T.pal + .8));
  tag(TX.high, 540, 420, pop(t, T.alt - .3, .45), true, 54); c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }
function shCrops(t) { shTrees(t + 0 * t); const k = seg(t, S.crops, S.crops + .8); if (k <= 0) return;
  const bk = (i, a) => pop(t, a + i * .12, .4); [[120, 1400], [330, 1430], [560, 1400], [760, 1430]].forEach(([x, y], i) => { const z = bk(i, T.ort - .5); if (z > 0) { c.save(); c.translate(x, y); c.scale(Math.min(z, 1.05), Math.min(z, 1.05)); ARO.cabbage(0, 0, 70); c.restore(); } });
  [[440, 1380], [660, 1380], [980, 1400]].forEach(([x, y], i) => maize(x, y, .9, bk(i, T.mai - .6), t)); tag(TX.crops, 540, 560, pop(t, T.ort - .3, .45), false, 46); }
function shGrapes(t) { bgPaper(t, .1); [[TX.alvarinho, T.alv, 230, GR.white], [TX.loureiro, T.lou, 540, GR.gold], [TX.arinto, T.ari, 850, GR.white]].forEach(([n, a, x, col], i) => { const k = pop(t, S.grapes + .05 + i * .18, .45);
  if (k > 0) { c.save(); c.translate(x, 860); c.scale(.7 * Math.min(k, 1.05), .7 * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + i) * .04, 3); c.restore(); } tag(n, x, 1130, pop(t, a - .3, .45), true, 40); }); }
function shAlv(t) { sea(false); if (!VM) return; const M = VM.pt, [mx, my] = M.pt.moncao; const s = 4.2;
  drawMap(M, s, mx, my + 20, [...['ESP', 'FRA', 'MAR'].map((k) => [k, '#ead7b0', '#b49a6c', 2]), ['PRT', K.land, '#8a6a3a', 3], ...['PRT/Viana do Castelo', 'PRT/Braga'].map((k) => [k, '#9cc46a', '#5f8a3a', 2.5])]);
  const [px, py] = mapAt(M, 'moncao', s, mx, my + 20); pin(px, py, pop(t, T.mon - .4, .4)); tag(TX.moncao, px, py + 90, pop(t, T.mon - .2, .45), true, 42);
  tag(TX.portugal, 380, 1240, pop(t, S.alv + .1, .45), false, 40); tag(TX.spain, 700, 520, pop(t, T.spa - .3, .45), false, 40); tag(TX.same, 700, 600, pop(t, T.alb2 - .4, .45), true, 44); vignette(); }
function shPay(t) { hills(t, { sky: ['#9fc4d8', '#f2e8c8'] }); const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(20,40,30,.55)'); g.addColorStop(1, 'rgba(20,40,30,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 700);
  glass(540, 1260, .95, VV[0], VV[1], .7, t); bubblesIn(540, 1260, .95, t, 12, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 1], [S.young - .05, shYoung, 0, 1], [S.white - .05, shWhite, 0, 1], [S.light - .05, shLight, 0, 1], [S.spritz - .05, shSpritz, 0, 1],
  [S.co2 - .05, shCo2, 0, 1], [S.trees - .05, shTrees, 0, 1], [S.crops - .05, shCrops, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.alv - .05, shAlv, 0, 1], [S.pay - .05, shPay, 1, 0],
  [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
