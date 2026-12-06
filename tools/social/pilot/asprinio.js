/* Reel "Asprinio di Aversa: the harvest ten metres up" (Dec 2026) — uses kit.js, uses art.js. The Asprinio vines of the alberata
   aversana climb poplars and run from tree to tree in festoons, often more than 10 m high; they are picked from the scalillo, a long,
   narrow ladder, into the fescina, a conical basket with a pointed base; tradition traces the vines "married" to trees back to the
   Etruscans (told as a tradition); about 16,000 ha of alberate in the 1960s, fewer than 200 today; DOC Aversa since 1993 (research notes,
   Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'tree', 'height', 'name', 'ladder', 'basket', 'etruschi', 'area', 'doc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp'], ['map', 'tools/social/pilot/aspriniomap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.ASPRINIOMAP); };
const T = {
  die: wordT(LI('hook'), 'dieci', .5), asp: wordT(LI('hook'), 'lasprinio', .85),
  pio: wordT(LI('tree'), 'pioppi', .45), alt: wordT(LI('tree'), 'allaltro', .8),
  dm: wordT(LI('height'), 'dieci', .7),
  alb: wordT(LI('name'), 'alberata', .85),
  sca: wordT(LI('ladder'), 'scalillo', .45), lun: wordT(LI('ladder'), 'lunga', .75),
  fes: wordT(LI('basket'), 'fescina', .45), pun: wordT(LI('basket'), 'punta', .9),
  spo: wordT(LI('etruschi'), 'sposare', .3), etr: wordT(LI('etruschi'), 'etruschi', .9),
  sed: wordT(LI('area'), '16000', .45), ogg: wordT(LI('area'), 'oggi', .75), due: wordT(LI('area'), '200', .95),
  y93: wordT(LI('doc'), '1993', .85),
  p2: wordT(LI('pay'), 'alto', .9),
};
const ASP = ['#dfe39a', '#a9b552'];   // Asprinio: a white grape, green-gold
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function field(t) { const g = c.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#d3e2e6'); g.addColorStop(1, '#f3ebd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#a9b878'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) c.lineTo(x, 1372 + 10 * Math.sin(x / 120)); c.lineTo(W, H); c.closePath(); c.fill(); fadeB(1440, 1540); }
function poplar(x, y, h, k, t, g = 1, o = {}) {   // a poplar used as a living stake: a narrow crown, a pruned trunk, a vine climbing it (g 0..1) with bunches
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const dk = o.dark, bark = dk ? '#2c2620' : '#8a7050', sw = Math.sin(t * 1.2 + x * .01) * 5;
  c.fillStyle = dk ? '#22301c' : '#7a9a52'; for (let i = 0; i < 8; i++) { const yy = y - h - 210 + i * 34; c.beginPath(); c.ellipse(x + sw * (1 - i / 8) + (i % 2 ? 9 : -9), yy, 40 - Math.abs(i - 4) * 4, 52, 0, 0, 7); c.fill(); }
  c.fillStyle = bark; c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x - 8, y - h - 60); c.lineTo(x + 8, y - h - 60); c.lineTo(x + 20, y); c.closePath(); c.fill();
  c.strokeStyle = bark; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const yy = y - h * (.35 + i * .12), sd = i % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + sd * 50, yy - 34); c.stroke(); }
  if (g > 0) { const top = y - h * .96 * Math.min(1, g), pts = []; for (let yy = y; yy >= top; yy -= 12) { const v = (y - yy) / h; pts.push([x + 24 * Math.sin(v * 16), yy]); }
    c.strokeStyle = dk ? '#3a4a2a' : '#4f6e2c'; c.lineWidth = 7; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
    for (let i = 3; i < pts.length; i += 5) { const [a, b] = pts[i]; if (dk) { c.fillStyle = '#2e4424'; c.beginPath(); c.ellipse(a + (i % 2 ? 22 : -22), b, 22, 14, i % 2 ? .6 : -.6, 0, 7); c.fill(); } else vineLeaf(a + (i % 2 ? 26 : -26), b, .26, 0, i % 2 ? .6 : -.6); }
    if (o.fruit !== false) for (let i = 0; i < 4; i++) { const v = .45 + i * .13; if (v > g * .96) break; grapes(x + (i % 2 ? 44 : -44), y - h * v + 40, .2, ASP, 0, i); } }
  c.restore(); }
function festoon(x1, y1, x2, y2, k, sag = 110, o = {}) {   // the vine running from one tree to the next, sagging, with leaves and bunches
  if (k <= 0) return; const kk = Math.min(1, k), n = 24, pts = []; for (let i = 0; i <= n * kk; i++) { const u = i / n; pts.push([lerp(x1, x2, u), lerp(y1, y2, u) + sag * 4 * u * (1 - u)]); }
  c.save(); c.strokeStyle = o.dark ? '#3a4a2a' : '#4f6e2c'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
  pts.forEach(([a, b], i) => { if (i % 2) { if (o.dark) { c.fillStyle = '#2e4424'; c.beginPath(); c.ellipse(a, b - 8, 20, 13, i * .7, 0, 7); c.fill(); } else vineLeaf(a, b - 8, .22, 0, i * .7); } if (o.fruit !== false && i % 6 === 3) grapes(a, b + 44, .17, ASP, 0, i); }); c.restore(); }
function row(t, xs, y, h, k, gk, fk, o = {}) {   // a row of poplars and the festoons between them
  xs.forEach((x, i) => poplar(x, y, h * (1 + .03 * Math.sin(i * 2.1)), k, t, gk, o));
  for (let i = 0; i < xs.length - 1; i++) festoon(xs[i] + 14, y - h * .78, xs[i + 1] - 14, y - h * .8, fk(i), h * .14, o); }
function ruler(x, y0, hpx, v, k, kl, lab) {   // a measuring staff from the ground: v 0..1 of ten metres
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const top = y0 - hpx * Math.max(0, Math.min(1, v));
  c.fillStyle = 'rgba(255,250,240,.9)'; rr(x - 22, y0 - hpx - 12, 44, hpx + 12, 12); c.fill(); c.fillStyle = K.wine; rr(x - 13, top, 26, y0 - top, 8); c.fill();
  c.strokeStyle = K.bronze; c.lineWidth = 4; for (let i = 0; i <= 10; i++) { const yy = y0 - hpx * i / 10; c.beginPath(); c.moveTo(x + 22, yy); c.lineTo(x + (i % 5 ? 36 : 50), yy); c.stroke(); }
  txt('5 m', x + 92, y0 - hpx / 2, 30, { w: 800, col: K.bronze }); c.restore(); tag(lab || '10 m', x + 26, y0 - hpx - 58, kl, true, 40); }
function ladder(x0, y0, x1, y1, k, kr) {   // the scalillo: two long rails close together, the rungs appearing from the bottom (kr 0..1)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const L = Math.hypot(x1 - x0, y1 - y0), an = Math.atan2(y1 - y0, x1 - x0); c.translate(x0, y0); c.rotate(an);
  c.fillStyle = 'rgba(40,25,5,.18)'; c.fillRect(0, -26, L, 60); c.strokeStyle = '#b98a4e'; c.lineWidth = 12; c.lineCap = 'round';
  for (const d of [-28, 28]) { c.beginPath(); c.moveTo(0, d); c.lineTo(L * Math.min(1, k), d * .7); c.stroke(); }
  c.strokeStyle = '#a07438'; c.lineWidth = 9; const n = Math.floor(L / 58); for (let i = 1; i < n; i++) { const u = i / n; if (u > kr) break; const d = 28 * (1 - .3 * u); c.beginPath(); c.moveTo(L * u, -d); c.lineTo(L * u, d); c.stroke(); }
  c.restore(); }
function fescina(x, y, s, k, fill, t) {   // the fescina: a wicker basket shaped like a cone, with a pointed base
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const body = () => { c.beginPath(); c.moveTo(-170, -250); c.bezierCurveTo(-160, -40, -70, 180, 0, 300); c.bezierCurveTo(70, 180, 160, -40, 170, -250); c.closePath(); };
  c.shadowColor = 'rgba(60,35,10,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = '#c8a064'; body(); c.fill(); c.shadowColor = 'transparent';
  c.save(); body(); c.clip(); c.strokeStyle = 'rgba(110,70,30,.55)'; c.lineWidth = 5; for (let yy = -230; yy < 300; yy += 26) { c.beginPath(); for (let xx = -180; xx <= 180; xx += 20) c.lineTo(xx, yy + 6 * Math.sin(xx / 10 + yy)); c.stroke(); }
  c.strokeStyle = 'rgba(150,105,50,.7)'; c.lineWidth = 7; for (let xx = -160; xx <= 160; xx += 40) { c.beginPath(); c.moveTo(xx, -250); c.lineTo(xx * .1, 300); c.stroke(); } c.restore();
  if (fill > 0) { c.save(); c.beginPath(); c.ellipse(0, -250, 166, 40, 0, 0, 7); c.clip(); for (let i = 0; i < 26; i++) { const bx = -150 + rnd(i) * 300, by = -250 + 30 - fill * 50 + rnd(i + 5) * 40, gg = c.createRadialGradient(bx - 6, by - 6, 2, bx, by, 20);
    gg.addColorStop(0, ASP[0]); gg.addColorStop(1, ASP[1]); c.fillStyle = gg; c.beginPath(); c.arc(bx, by, 20, 0, 7); c.fill(); } c.restore(); }
  c.strokeStyle = '#8a5e2a'; c.lineWidth = 16; c.beginPath(); c.ellipse(0, -250, 170, 40, 0, 0, 7); c.stroke(); c.strokeStyle = '#d8b47a'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -250, 170, 40, 0, 0, 7); c.stroke();
  c.restore(); }
function vase(x, y, s, k) {   // an ancient terracotta jar with a dark band of running scrolls (generic, no real object)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const body = () => { c.beginPath(); c.moveTo(-58, -250); c.lineTo(58, -250); c.lineTo(50, -190); c.bezierCurveTo(175, -140, 195, 50, 90, 170); c.lineTo(58, 215); c.lineTo(92, 250); c.lineTo(-92, 250); c.lineTo(-58, 215); c.lineTo(-90, 170); c.bezierCurveTo(-195, 50, -175, -140, -50, -190); c.closePath(); };
  c.strokeStyle = '#a4552c'; c.lineWidth = 18; c.lineCap = 'round'; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(sg * 54, -222); c.bezierCurveTo(sg * 150, -236, sg * 175, -150, sg * 132, -108); c.stroke(); }
  c.shadowColor = 'rgba(60,30,10,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; const g = c.createLinearGradient(-180, 0, 180, 0); g.addColorStop(0, '#a85a30'); g.addColorStop(.45, '#d27a46'); g.addColorStop(1, '#9a4e28'); c.fillStyle = g; body(); c.fill(); c.shadowColor = 'transparent';
  c.save(); body(); c.clip(); c.fillStyle = '#2e1c14'; c.fillRect(-200, -60, 400, 130); c.fillRect(-200, -110, 400, 12); c.fillRect(-200, 92, 400, 12);
  c.strokeStyle = '#d27a46'; c.lineWidth = 7; for (let i = -4; i <= 4; i++) { const cx = i * 46; c.beginPath(); c.arc(cx, 5, 18, Math.PI, 2.6 * Math.PI); c.stroke(); c.beginPath(); c.moveTo(cx + 18, 5); c.quadraticCurveTo(cx + 28, 40, cx + 46 - 18, 5); c.stroke(); } c.restore();
  c.restore(); }
function rings(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(80,50,5,.35)'; c.shadowBlur = 14;
  [[-36, '#d9a52e'], [36, '#f0c850']].forEach(([dx, col]) => { c.strokeStyle = col; c.lineWidth = 18; c.beginPath(); c.arc(dx, 0, 62, 0, 7); c.stroke(); }); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,250,220,.8)'; c.lineWidth = 5; c.beginPath(); c.arc(-36, 0, 62, 3.6, 4.4); c.stroke(); c.beginPath(); c.arc(36, 0, 62, 3.6, 4.4); c.stroke(); c.restore(); }
const thou = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/* ---------- shots ---------- */
function shHook(t) { field(t); const kt = pop(t, .2, .5);
  row(t, [330, 640, 950], 1400, 620, kt, 1, (i) => io(seg(t, .5 + i * .3, 1.4 + i * .3)));
  ruler(110, 1400, 620, io(seg(t, T.die - .3, T.die + .9)), pop(t, T.die - .5, .45), pop(t, T.die + .6, .45));
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shTree(t) { field(t); const g = io(seg(t, S.tree + .1, T.pio + .7));
  row(t, [210, 540, 870], 1400, 800, pop(t, S.tree + .05, .45), g, (i) => io(seg(t, T.alt - .7 + i * .45, T.alt + .3 + i * .45)));
  tag(TX.tree, 540, 1470, pop(t, T.alt - .2, .45), true, 34); }
function shHeight(t) { field(t); poplar(640, 1400, 880, pop(t, S.height + .05, .45), t, 1);
  festoon(654, 1400 - 880 * .78, 1120, 1400 - 880 * .72, 1, 120); festoon(-60, 1400 - 880 * .7, 626, 1400 - 880 * .78, 1, 120);
  ruler(250, 1400, 880, io(seg(t, S.height + .15, T.dm + .5)), pop(t, S.height + .05, .45), pop(t, T.dm + .3, .45));
  tag(TX.height, 540, 1470, pop(t, T.dm + .1, .45), false, 40); }
function shName(t) { bgPaper(t, .1); row(t, [170, 410, 650, 890], 1380, 380, pop(t, S.name + .05, .45), 1, () => 1);
  const k = pop(t, T.alb - .35, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(540, 560); const z = .9 + .1 * Math.min(1, k); c.scale(z, z); txt('alberata', 0, 0, 170, { serif: true, w: 800, col: K.ink });
    c.strokeStyle = K.gold; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-330, 96); c.lineTo(-330 + 660 * io(seg(t, T.alb - .1, T.alb + .5)), 96); c.stroke(); c.restore(); } }
function shLadder(t) { field(t); poplar(720, 1400, 900, pop(t, S.ladder + .05, .45), t, 1); festoon(734, 1400 - 900 * .78, 1130, 1400 - 900 * .7, 1, 110);
  ladder(430, 1420, 690, 420, io(seg(t, S.ladder + .05, S.ladder + .6)), io(seg(t, S.ladder + .2, T.sca + .8)));
  tag(TX.ladder, 540, 1470, pop(t, T.lun - .3, .45), true, 34); }
function shBasket(t) { bgPaper(t, .1); const fl = io(seg(t, T.fes, T.fes + 1.6)); fescina(540, 860, 1.15, pop(t, S.basket + .05, .45), fl, t);
  for (let i = 0; i < 3; i++) { const a = T.fes - .2 + i * .45, u = seg(t, a, a + .75); if (u <= 0 || u >= 1) continue; c.save(); c.globalAlpha = Math.min(1, (1 - u) * 4); grapes(460 + i * 80, lerp(300, 600, u * u), .5, ASP, (i - 1) * .2, i); c.restore(); }
  const kp = pop(t, T.pun - .35, .45); if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); c.strokeStyle = K.gold; c.lineWidth = 9; c.setLineDash([18, 12]); c.beginPath(); c.arc(540, 860 + 300 * 1.15 - 30, 70, 0, 7); c.stroke(); c.setLineDash([]); c.restore(); }
  tag(TX.basket, 540, 1470, pop(t, T.pun - .2, .45), true, 40); }
function shEtruschi(t) { bgPaper(t, .12); poplar(800, 1360, 640, pop(t, S.etruschi + .05, .45), t, 1);
  rings(800, 1360 - 640 * .62, .9, pop(t, T.spo - .1, .45), t); vase(300, 900, 1.15, pop(t, T.etr - .55, .45));
  tag(TX.etruschi, 540, 1470, pop(t, T.etr - .2, .45), true, 36); }
function shArea(t) { bgPaper(t, .12); const L = 560, x0 = 70, y1 = 1160, l = L / Math.sqrt(80), L2 = TX.area.split(' · '), kb = pop(t, S.area + .05, .45), gh = io(seg(t, T.ogg - .2, T.ogg + .5));
  if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb) * (1 - .78 * gh); c.fillStyle = '#9db06a'; const z = Math.min(1, kb); rr(x0, y1 - L * z, L * z, L * z, 16); c.fill(); c.fillStyle = '#7f9650';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const px = x0 + 35 + i * 70, py = y1 - L + 35 + j * 70; if (px < x0 + L * z && py > y1 - L * z) { c.beginPath(); c.arc(px, py, 14, 0, 7); c.fill(); } } c.restore();
    c.save(); c.strokeStyle = K.bronze; c.lineWidth = 5; c.setLineDash([16, 12]); c.globalAlpha = gh; rr(x0, y1 - L, L, L, 16); c.stroke(); c.restore();
    c.save(); c.globalAlpha = Math.min(1, kb); txt(thou(16000 * io(seg(t, S.area + .2, T.sed + .5))), x0 + L / 2, 860, 120, { serif: true, w: 800, col: K.wine }); txt('ettari', x0 + L / 2, 950, 44, { w: 800, col: K.bronze }); c.restore(); }
  tag(L2[0], x0 + L / 2, 520, pop(t, S.area + .15, .45), true, 36);
  const ks = pop(t, T.ogg - .1, .45); if (ks > 0) { c.save(); c.translate(840 + l / 2, y1 - l / 2); const z = Math.min(1.05, ks); c.scale(z, z); c.fillStyle = '#6f8a44'; rr(-l / 2, -l / 2, l, l, 6); c.fill(); c.restore(); }
  tag(L2[1], 870, 1010, pop(t, T.due - .4, .45), false, 34); }
function shDoc(t) { sea(false); if (!AM) return; const M = AM.av, [cx, cy, s] = camEase([[0, 480, 660, 1.3], [S.doc + .3, 470, 640, 1.6]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Campania', K.land, '#8a6a3a', 2.5], ['ITA/Caserta', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Napoli', null, 'rgba(138,106,58,.5)', 1.5]]);
  let [x, y] = mapAt(M, 'napoli', s, cx, cy); disc(x, y, 11); tag('Napoli', x + 10, y + 50, pop(t, S.doc + .2, .45), false, 30);
  [x, y] = mapAt(M, 'aversa', s, cx, cy); pin(x, y, pop(t, S.doc + .05, .45)); tag('Aversa', x - 150, y - 40, pop(t, S.doc + .1, .45), true, 36);
  [x, y] = atMap(640, 900, s, cx, cy); tag('Campania', x, y, pop(t, S.doc + .25, .45), false, 30);
  calendarPage(850, 430, .5, pop(t, T.y93 - .45, .45), '1993', ''); stamp('DOC', 850, 610, pop(t, T.y93 - .15, .4), -.1);
  tag(TX.doc, 540, 1470, pop(t, T.y93, .45), true, 36); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1c22'); g.addColorStop(1, '#2c3424'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  row(t, [150, 420, 690, 960], 1660, 640, 1, 1, () => 1, { dark: true, fruit: false }); glass(780, 1330, .8, '#f2e8b0', '#d8cc78', .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.tree - .05, shTree, 0, 1], [S.height - .05, shHeight, 0, 1], [S.name - .05, shName, 0, 1], [S.ladder - .05, shLadder, 0, 1], [S.basket - .05, shBasket, 0, 1],
  [S.etruschi - .05, shEtruschi, 0, 1], [S.area - .05, shArea, 0, 1], [S.doc - .05, shDoc, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
