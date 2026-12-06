/* Reel "Alsace: the whites between the Vosges and the Rhine" (Dec 2026) — uses kit.js, uses art.js. Alsace, on the border with Germany:
   vineyards on the foothills of the Vosges, which shelter them from rain; a grape named on the label means the wine is made only from it;
   the four "noble" grapes Riesling, Pinot Gris, Muscat, Gewurztraminer; 51 Grand Crus; Vendanges Tardives and Sélection de Grains Nobles
   (late harvest, noble rot); still wines must be bottled in the tall "flûte" (Wikipedia "Alsace wine", Vins d'Alsace, Dec 2026). The vine
   strip and the Grand Cru dots are drawn approximately. Map from Natural Earth (public domain); everything else is drawn (no emblems, no
   producer names). */
'use strict';
kitScenes(['hook', 'vosges', 'varietal', 'noble', 'grandcru', 'sweet', 'flute', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/alsaziamap.js']]);
let AS = null, GC = []; KIT.after = () => { AS = mapP(window.ALSAZIAMAP); GC = stripDots(AS.as, 51); };
const T = {
  vos: wordT(LI('hook'), 'vosgi', .1), ren: wordT(LI('hook'), 'reno', .2), ger: wordT(LI('hook'), 'germania', .4), bia: wordT(LI('hook'), 'bianchi', .8), als: wordT(LI('hook'), 'lalsazia', .95),
  vig: wordT(LI('vosges'), 'vigne', .1), col: wordT(LI('vosges'), 'colline', .35), vo2: wordT(LI('vosges'), 'vosgi', .55), pio: wordT(LI('vosges'), 'pioggia', .95),
  eti: wordT(LI('varietal'), 'etichetta', .15), nom: wordT(LI('varietal'), 'nome', .35), sol: wordT(LI('varietal'), 'solo', .8), qu: wordT(LI('varietal'), 'quelluva', .95),
  qua: wordT(LI('noble'), 'quattro', .05), nob: wordT(LI('noble'), 'nobili', .4), ri: wordT(LI('noble'), 'riesling', .55), pg: wordT(LI('noble'), 'gris', .7), mu: wordT(LI('noble'), 'muscat', .8), gw: wordT(LI('noble'), 'gewurztraminer', .95),
  mig: wordT(LI('grandcru'), 'migliori', .2), gc: wordT(LI('grandcru'), 'cru', .6), n51: wordT(LI('grandcru'), '51', .95),
  ven: wordT(LI('sweet'), 'vendemmia', .35), tar: wordT(LI('sweet'), 'tardiva', .45), aci: wordT(LI('sweet'), 'acini', .65), muf: wordT(LI('sweet'), 'muffa', .85), no2: wordT(LI('sweet'), 'nobile', .95),
  fer: wordT(LI('flute'), 'fermi', .2), bot: wordT(LI('flute'), 'bottiglia', .5), sla: wordT(LI('flute'), 'slanciata', .75), flu: wordT(LI('flute'), 'flûte', .95),
  p2: wordT(LI('pay'), 'reno', .9),
};
const RIES = ['#d8e48a', '#94a838'], PGRIS = ['#bfa2b0', '#6e4c5e'], MUSC = ['#ecd890', '#b49a3a'], GEWU = ['#e6a6ae', '#a4566a'], WHITE = ['#f2eeb0', '#d6ce78'], BGLASS = '#4e6e34';
/* ---------- drawings ---------- */
function stripDots(M, n) {   // n points inside the vine strip (map units), placed once
  const P = M.P.vigne, out = []; if (!P) return out; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; out.length < n && i < 9000; i++) { const x = 250 + rnd(i * 2 + 11) * 330, y = 220 + rnd(i * 2 + 12) * 680; if (c.isPointInPath(P, x, y) && out.every(([a, b]) => Math.hypot(a - x, b - y) > 9)) out.push([x, y]); }
  c.restore(); return out.sort((a, b) => a[1] - b[1]); }
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function hexC(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function mixC(a, b, u) { const A = hexC(a), B = hexC(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; }
function fluteBottle(x, y, s, k, o = {}) {   // the tall, slender Alsace bottle; (x, y) is the middle of its base
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = o.alpha ?? 1; c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = o.glass || BGLASS; c.beginPath(); c.moveTo(-14, -640); c.lineTo(14, -640); c.lineTo(15, -470); c.bezierCurveTo(18, -400, 56, -350, 58, -280); c.lineTo(58, -20); c.quadraticCurveTo(58, 0, 38, 0);
  c.lineTo(-38, 0); c.quadraticCurveTo(-58, 0, -58, -20); c.lineTo(-58, -280); c.bezierCurveTo(-56, -350, -18, -400, -15, -470); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = o.capsule || '#c8a040'; rr(-17, -662, 34, 64, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; rr(-46, -270, 10, 230, 5); c.fill();
  if (o.label !== false) { c.fillStyle = K.foam; rr(-52, -230, 104, 140, 8); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; rr(-46, -224, 92, 128, 6); c.stroke();
    if (o.text) fitTxt(o.text, 0, -150, 24, 86, { serif: true, w: 800, col: K.wine }); if (o.hl) { c.fillStyle = `rgba(184,134,43,${.5 * o.hl})`; rr(-44, -178, 88, 44, 10); c.fill(); if (o.text) fitTxt(o.text, 0, -150, 24, 86, { serif: true, w: 800, col: K.wine }); } }
  c.restore(); }
function rainShadow(t, kVines) {   // the Vosges seen from the south: rain clouds stop on the western side, the sunny eastern foothills carry the vines
  const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#aeb8c2'); g.addColorStop(.42, '#cdd6dc'); g.addColorStop(.6, '#e8eef0'); g.addColorStop(1, '#f6eed8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const mt = new Path2D('M-20,1500 L-20,980 C60,860 200,640 360,560 C420,535 470,560 520,640 C600,760 700,880 820,960 C920,1020 1020,1040 1100,1050 L1100,1500 Z');
  c.fillStyle = '#6f8a86'; c.fill(mt); c.save(); c.clip(mt); c.fillStyle = 'rgba(40,64,60,.22)'; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(-20, 980); c.bezierCurveTo(60, 860, 200, 640, 360, 560); c.lineTo(300, 1500); c.closePath(); c.fill();
  const vy = new Path2D('M560,1500 C600,1100 700,960 820,990 C920,1020 1020,1040 1100,1050 L1100,1500 Z'); if (kVines > 0) { c.globalAlpha = Math.min(1, kVines); c.fillStyle = '#a8bc78'; c.fill(vy); c.strokeStyle = '#557a30'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 18]);
    for (let i = 0; i < 11; i++) { c.beginPath(); c.moveTo(560 + i * 20, 1500); c.lineTo(760 + i * 34, 990 + i * 6); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; } c.restore();
  c.fillStyle = '#d8cca8'; c.fillRect(-20, 1440, W + 40, 80);
  sun(880, 470, 64, t); for (const [x, y, s] of [[130, 500, 1.6], [300, 420, 1.25], [90, 700, 1.2]]) cloud(x + Math.sin(t * .6 + x) * 8, y, s, t); }
function lateBunch(x, y, s, k, shrivel, rot) {   // a bunch of round berries: golden, shrivelled late in the season, then with the grey bloom of noble rot
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -170); c.quadraticCurveTo(14, -140, 0, -112); c.stroke();
  const counts = [5, 6, 5, 4, 3, 2, 1], sh = Math.min(1, shrivel), r = 22 * (1 - .22 * sh); counts.forEach((n, row) => { for (let i = 0; i < n; i++) { const bx = (i - (n - 1) / 2) * 38, by = -90 + row * 40, j = row * 7 + i;
    const gg = c.createRadialGradient(bx - r * .35, by - r * .35, 2, bx, by, r); gg.addColorStop(0, mixC('#fbeaa0', '#c88a5a', sh)); gg.addColorStop(1, mixC('#d8b04a', '#7a4a2a', sh)); c.fillStyle = gg;
    c.beginPath(); c.ellipse(bx, by, r * (1 - .1 * sh * rnd(j)), r * (1 - .18 * sh * rnd(j + 3)), rnd(j) * 3, 0, 7); c.fill();
    if (rot > 0) { c.fillStyle = `rgba(214,214,204,${.65 * Math.min(1, rot)})`; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(bx + (rnd(j * 5 + q) - .5) * r * 1.2, by + (rnd(j * 7 + q) - .5) * r * 1.2, 3 + 3 * rnd(j + q), 0, 7); c.fill(); } } } });
  c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function nightVosges(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#121a2a'); g.addColorStop(1, '#262c40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1c2232'; c.beginPath(); c.moveTo(-20, 1100); c.bezierCurveTo(120, 900, 260, 760, 400, 740); c.bezierCurveTo(520, 760, 620, 900, 800, 980); c.bezierCurveTo(920, 1030, 1020, 1040, 1100, 1050); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  const hill = new Path2D('M560,1920 C600,1300 700,1060 820,1000 C920,1030 1020,1045 1100,1050 L1100,1920 Z'); c.save(); c.clip(hill); c.strokeStyle = 'rgba(150,170,110,.32)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]);
  for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(560, 1060 + i * 52); c.lineTo(1100, 1000 + i * 60); c.stroke(); } c.restore(); c.setLineDash([]); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!AS) return; const M = AS.as, [cx, cy, s] = camEase([[0, 470, 560, .95], [T.als - .4, 440, 600, 1.15]], t), ka = io(seg(t, T.als - .5, T.als + .3));
  drawMap(M, s, cx, cy, [['DEU', K.land2, '#8a6a3a', 2], ['CHE', K.land2, '#8a6a3a', 2], ['FRA', K.land, '#8a6a3a', 2.5],
    ['FRA/Bas-Rhin', `rgba(184,134,43,${.12 + .35 * ka})`, `rgba(122,83,32,${.3 + .5 * ka})`, 3], ['FRA/Haute-Rhin', `rgba(184,134,43,${.12 + .35 * ka})`, `rgba(122,83,32,${.3 + .5 * ka})`, 3]]);
  c.save(); cam(cx, cy, s); const kr = io(seg(t, T.ren - .4, T.ren + .8)); riverLine(M.riv.Rhin || [], kr, s, 7); riverLine(M.riv.Rhine || [], kr, s, 7); c.restore();
  const km = pop(t, T.vos - .3, .45); if (km > 0) for (const [mx, my, ms] of [[330, 420, .55], [300, 610, .62], [270, 800, .5]]) { const [x, y] = atMap(mx, my, s, cx, cy); c.save(); c.translate(x, y); c.scale(Math.min(km, 1.05), Math.min(km, 1.05)); mountains(0, 0, ms, false); c.restore(); }
  let [x, y] = atMap(250, 520, s, cx, cy); tag('Vosgi', x, y, pop(t, T.vos - .1, .45), true, 32); [x, y] = atMap(800, 700, s, cx, cy); tag('Reno', x, y, pop(t, T.ren - .1, .45), true, 32);
  [x, y] = atMap(850, 420, s, cx, cy); tag('Germania', x, y, pop(t, T.ger - .2, .45), false, 32); [x, y] = mapAt(M, 'colmar', s, cx, cy); pin(x, y, pop(t, T.als - .3, .45)); tag('Alsazia', x, y - 100, pop(t, T.als - .2, .45), true, 36);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); }
function shVosges(t) { rainShadow(t, pop(t, S.vosges + .05, .5)); tag('Vosgi', 360, 700, pop(t, T.vo2 - .2, .45), true, 38); tag('pioggia', 200, 860, pop(t, T.pio - .35, .45), false, 32); tag('vigne', 860, 1160, pop(t, T.col - .2, .45), true, 34);
  fadeB(1380, 1500); tag(TX.vosges, 540, 1460, pop(t, T.pio, .45), true, 32); }
function shVarietal(t) { bgPaper(t, .12); fluteBottle(330, 1300, 1.05, pop(t, S.varietal + .05, .45), { text: 'Riesling', hl: io(seg(t, T.nom - .3, T.nom + .2)) });
  arrowLine(470, 900, 610, 900, io(seg(t, T.sol - .6, T.sol - .1)), K.gold, 10); grapes(780, 880, 1.05 * Math.min(1.05, pop(t, T.sol - .4, .45)), RIES, .04, 3);
  stamp('100%', 800, 600, pop(t, T.sol - .1, .4), -.12); tag('Riesling', 780, 1110, pop(t, T.sol - .2, .45), true, 36); tag(TX.varietal, 540, 1450, pop(t, T.qu - .2, .45), true, 28); }
function shNoble(t) { bgPaper(t, .12); const kq = pop(t, S.noble + .05, .45); if (kq > 0) { c.save(); c.globalAlpha = Math.min(1, kq); txt('4 uve nobili', 540, 470, 64, { serif: true, w: 800, col: K.wine }); c.restore(); }
  [[300, 740, RIES, 'Riesling', T.ri], [780, 740, PGRIS, 'Pinot Gris', T.pg], [300, 1130, MUSC, 'Muscat', T.mu], [780, 1130, GEWU, 'Gewurztraminer', T.gw]].forEach(([x, y, col, name, tt], i) => {
    grapes(x, y, .78 * Math.min(1.05, pop(t, Math.min(tt - .4, S.noble + .2 + i * .15), .45)), col, (i % 2 ? -1 : 1) * .05, i + 1); tag(name, x, y + 190, pop(t, tt - .25, .45), true, 32); }); }
function shGrandcru(t) { sea(false); if (!AS) return; const M = AS.as, cx = 420, cy = 560, s = 1.45;
  drawMap(M, s, cx, cy, [['DEU', K.land2, '#8a6a3a', 2], ['FRA', K.land, '#8a6a3a', 2.5], ['FRA/Bas-Rhin', 'rgba(184,134,43,.12)', 'rgba(122,83,32,.4)', 2], ['FRA/Haute-Rhin', 'rgba(184,134,43,.12)', 'rgba(122,83,32,.4)', 2],
    ['vigne', `rgba(110,140,60,${.35 + .4 * io(seg(t, S.grandcru + .05, S.grandcru + .6))})`, '#557a30', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Rhin || [], 1, s, 6); riverLine(M.riv.Rhine || [], 1, s, 6); c.restore();
  const n = Math.round(51 * io(seg(t, T.gc - .6, T.n51 - .25))); GC.slice(0, n).forEach(([mx, my]) => { const [x, y] = atMap(mx, my, s, cx, cy); disc(x, y, 8, { bg: K.gold, ring: K.foam }); });
  const kn = pop(t, T.gc - .6, .45); if (kn > 0) { c.save(); c.translate(840, 380); const z = Math.min(kn, 1.05); c.scale(z, z); disc(0, 0, 110); txt(String(n), 0, 14, 80, { serif: true, w: 800, col: K.wine }); txt('Grand Cru', 0, 58, 22, { w: 800, col: K.bronze }); c.restore(); }
  let [x, y] = mapAt(M, 'colmar', s, cx, cy); disc(x, y, 8); tag('Colmar', x + 90, y + 10, pop(t, S.grandcru + .2, .45), false, 26); tag(TX.grandcru, 540, 1470, pop(t, T.n51, .45), true, 34); vignette(); }
function shSweet(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f2e0bc'); g.addColorStop(1, '#ead2a0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = '#6a4a2c'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(-20, 470); c.bezierCurveTo(300, 430, 700, 500, 1100, 450); c.stroke();
  vineLeaf(260, 450, .9, .75, -.4); vineLeaf(840, 470, .85, .9, .5); for (let i = 0; i < 6; i++) { const yy = ((t * 70 + i * 260) % 1100) + 420, xx = 120 + i * 170 + Math.sin(t + i) * 40; vineLeaf(xx, yy, .18, .8, t + i); }
  lateBunch(540, 760, 1.5, pop(t, S.sweet + .05, .45), io(seg(t, T.ven - .3, T.tar + .6)), io(seg(t, T.muf - .5, T.muf + .4)));
  tag('Vendanges Tardives', 540, 1190, pop(t, T.tar - .2, .45), true, 36); tag('Sélection de Grains Nobles', 540, 1300, pop(t, T.no2 - .3, .45), true, 34); }
function shFlute(t) { bgPaper(t, .12); const kb = pop(t, S.flute + .05, .45); if (kb > 0) bottleB(330, 1250 - 192 * .95, .95, kb, { glass: '#3a3026', label: '#efe4c8' });
  const kf = pop(t, T.bot - .3, .45); fluteBottle(700, 1250, 1.0, kf, { text: 'Alsace' }); if (kf > 0) { const kh = io(seg(t, T.sla - .5, T.sla + .2)); c.save(); c.globalAlpha = Math.min(1, kf);
    c.strokeStyle = K.gold; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(850, 1250); c.lineTo(850, 1250 - 662 * kh); c.stroke(); c.beginPath(); c.moveTo(830, 1250); c.lineTo(870, 1250); c.stroke(); if (kh > .98) { c.beginPath(); c.moveTo(830, 588); c.lineTo(870, 588); c.stroke(); } c.restore(); }
  tag('vini fermi', 540, 430, pop(t, T.fer - .2, .45), false, 34); tag('flûte', 700, 520, pop(t, T.flu - .3, .45), true, 40); tag(TX.flute, 540, 1440, pop(t, T.flu, .45), true, 32); }
function shPay(t) { nightVosges(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); fluteBottle(560, 1300, .75, 1, { text: 'Alsace' });
  glass(800, 1240, .75, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.vosges - .05, shVosges, 0, 1], [S.varietal - .05, shVarietal, 0, 1], [S.noble - .05, shNoble, 0, 1], [S.grandcru - .05, shGrandcru, 0, 0], [S.sweet - .05, shSweet, 0, 1],
  [S.flute - .05, shFlute, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
