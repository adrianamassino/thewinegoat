/* Reel "Wachau: three names for the whites of the Danube" (Dec 2026) — uses kit.js, uses art.js. The Wachau, along the Danube in Austria:
   Steinfeder at most 11.5% vol, named after a feather grass of the terraces; Federspiel up to 12.5%, named after the falconry lure used to
   call the falcon back; Smaragd at least 12.5%, named after the emerald-green lizard; all dry, without oak flavours; Grüner Veltliner and
   Riesling the best-known grapes; the Wachau landscape a World Heritage site since 2000 (Vinea Wachau rules and research notes, Dec 2026).
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names, no real landmarks). */
'use strict';
kitScenes(['hook', 'three', 'stein', 'feder', 'smaragd', 'dry', 'grapes', 'unesco', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp'], ['map', 'tools/social/pilot/wachaumap.js']]);
let WM = null; KIT.after = () => { WM = mapP(window.WACHAUMAP); };
const T = {
  aus: wordT(LI('hook'), 'austria', .05), dan: wordT(LI('hook'), 'danubio', .25), wac: wordT(LI('hook'), 'wachau', .55), nat: wordT(LI('hook'), 'natura', .9),
  st: wordT(LI('three'), 'steinfeder', .45), fe: wordT(LI('three'), 'federspiel', .7), sm: wordT(LI('three'), 'smaragd', .9),
  s115: wordT(LI('stein'), '115', .35), erb: wordT(LI('stein'), 'unerba', .75), ter: wordT(LI('stein'), 'terrazze', .9),
  f125: wordT(LI('feder'), '125', .2), fal: wordT(LI('feder'), 'falconeria', .45), ric: wordT(LI('feder'), 'richiamo', .7), fco: wordT(LI('feder'), 'falco', .95),
  m125: wordT(LI('smaragd'), '125', .35), luc: wordT(LI('smaragd'), 'lucertola', .7), sme: wordT(LI('smaragd'), 'smeraldo', .92),
  sec: wordT(LI('dry'), 'secchi', .45), leg: wordT(LI('dry'), 'legno', .9),
  gru: wordT(LI('grapes'), 'grüner', .6), rie: wordT(LI('grapes'), 'riesling', .9),
  y00: wordT(LI('unesco'), '2000', .1), pae: wordT(LI('unesco'), 'paesaggio', .3), pat: wordT(LI('unesco'), 'patrimonio', .75),
  p2: wordT(LI('pay'), 'bianco', .9),
};
const CAT = [['Steinfeder', '#cfe08e', 10, 11.5], ['Federspiel', '#82b24e', 11.5, 12.5], ['Smaragd', '#1d8a5a', 12.5, 14]];
const GV = ['#d2e48c', '#86a23e'], RI = ['#ece49c', '#b4a444'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function scale(t, hi, k) {   // the alcohol scale, 10 to 14% vol: the three categories as segments, the one being told highlighted
  if (k <= 0) return; const x0 = 140, w = 800, X = (v) => x0 + (v - 10) / 4 * w, y = 1180; c.save(); c.globalAlpha = Math.min(1, k);
  CAT.forEach(([n, col, a, b], i) => { c.save(); c.globalAlpha = Math.min(1, k) * (i === hi ? 1 : .28); c.fillStyle = col; const r = i === 0 ? [40, 0, 0, 40] : i === 2 ? [0, 40, 40, 0] : 0; rr(X(a), y - 40, X(b) - X(a), 80, r); c.fill(); c.restore(); });
  c.strokeStyle = K.gold; c.lineWidth = 6; const h = CAT[hi]; rr(X(h[2]), y - 40, X(h[3]) - X(h[2]), 80, hi === 0 ? [40, 0, 0, 40] : hi === 2 ? [0, 40, 40, 0] : 0); c.stroke();
  c.fillStyle = K.bronze; [11.5, 12.5].forEach((v) => { c.fillRect(X(v) - 2, y + 44, 4, 18); txt(String(v).replace('.', ',') + '°', X(v), y + 88, 32, { w: 800, col: K.bronze }); });
  txt('gradi', 540, y - 72, 30, { w: 800, col: K.bronze }); if (hi === 2) { c.fillStyle = K.foam; c.beginPath(); c.moveTo(X(13.6), y - 18); c.lineTo(X(13.9), y); c.lineTo(X(13.6), y + 18); c.closePath(); c.fill(); } c.restore(); }
function wall(y, k) {   // a dry-stone terrace wall
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#8a7a62'; c.fillRect(0, y, W, 160); let rw = 0; for (let yy = y + 4; yy < y + 150; yy += 38) { let xx = -(rw % 2) * 40; while (xx < W) { const sw = 70 + rnd(xx + rw * 13) * 60;
    c.fillStyle = ['#cbbd9c', '#bfae8a', '#d6c9aa', '#b4a27e'][Math.floor(rnd(xx * 3 + rw) * 4)]; rr(xx + 3, yy, sw - 6, 34, 8); c.fill(); xx += sw; } rw++; }
  c.fillStyle = '#86a556'; c.fillRect(0, y - 14, W, 16); c.restore(); }
function featherGrass(x, y, s, k, t) {   // a tuft of feather grass: long silvery plumes bending in the wind
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.strokeStyle = '#7a9a4a'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3, L = 90 + rnd(i) * 40; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(a) * L * .4, -L * .5, Math.cos(a) * L * .55, -L); c.stroke(); }
  for (let i = 0; i < 7; i++) { const sw = Math.sin(t * 1.6 + i) * .12, a0 = -.75 + i * .25 + sw, L = 330 + rnd(i + 4) * 120, pts = [];
    for (let j = 0; j <= 20; j++) { const u = j / 20, bend = u * u * (.9 + .4 * rnd(i)); pts.push([Math.sin(a0 + bend * (a0 > 0 ? 1 : -1) * .6) * L * u, -Math.cos(a0 * .6) * L * u + bend * 160]); }
    c.strokeStyle = '#a8a878'; c.lineWidth = 4; c.beginPath(); pts.forEach(([a, b], j) => (j ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
    c.strokeStyle = 'rgba(250,248,236,.9)'; c.lineWidth = 3; for (let j = 8; j < 20; j++) { const [a, b] = pts[j], [d, e] = pts[j + 1], an = Math.atan2(e - b, d - a); for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(a, b); c.lineTo(a + Math.cos(an + sg * 1.2) * 26, b + Math.sin(an + sg * 1.2) * 26); c.stroke(); } } }
  c.restore(); }
function lure(x, y, s, k, t, an) {   // a falconry lure: a padded weight with a pair of wings, hanging from a cord that swings from (x, y)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.rotate(an || 0); c.translate(0, 420);
  c.strokeStyle = '#6a4a2c'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, -420); c.stroke();
  for (const sg of [-1, 1]) { c.save(); c.scale(sg, 1); c.rotate(-.25 + Math.sin(t * 2.4) * .05); const wg = () => { c.beginPath(); c.moveTo(24, -26); c.quadraticCurveTo(130, -100, 250, -70); for (let i = 0; i <= 5; i++) { const x = 250 - i * 42, y = -70 + i * 12; c.lineTo(x - 4, y + 34); c.lineTo(x - 26, y + 16); } c.lineTo(24, 22); c.closePath(); };
    c.fillStyle = '#9a7a56'; wg(); c.fill(); c.fillStyle = '#c0a27c'; c.beginPath(); c.moveTo(24, -26); c.quadraticCurveTo(130, -100, 250, -70); c.quadraticCurveTo(130, -60, 24, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,40,20,.45)'; c.lineWidth = 3; for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(34, -2); c.lineTo(242 - i * 42, -46 + i * 12); c.stroke(); } c.restore(); }
  c.fillStyle = '#7a4a26'; c.beginPath(); c.ellipse(0, 0, 54, 66, 0, 0, 7); c.fill(); c.strokeStyle = '#4a2a14'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 54, 66, 0, 0, 7); c.stroke();
  c.strokeStyle = '#d8b47a'; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(0, -60); c.lineTo(0, 60); c.stroke(); c.setLineDash([]); c.restore(); }
function falcon(x, y, s, flap, rot) {   // a falcon in flight, seen from below: pointed wings, a long tail
  c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.fillStyle = '#4a3a2e'; const f = Math.sin(flap) * .35;
  for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(sg * 90, -40 - 50 * f, sg * 200, 10 - 40 * f); c.quadraticCurveTo(sg * 110, 20, sg * 20, 30); c.closePath(); c.fill(); }
  c.beginPath(); c.ellipse(0, 10, 26, 62, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-16, 60); c.lineTo(-30, 130); c.lineTo(30, 130); c.lineTo(16, 60); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, -50, 22, 0, 7); c.fill(); c.fillStyle = '#d8b040'; c.beginPath(); c.moveTo(-7, -70); c.lineTo(0, -84); c.lineTo(7, -70); c.closePath(); c.fill(); c.restore(); }
function lizard(x, y, s, k, t) {   // an emerald lizard basking on a stone
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); const wg = Math.sin(t * 3) * .06;
  c.fillStyle = '#9a9488'; c.beginPath(); c.ellipse(0, 70, 330, 70, 0, 0, 7); c.fill(); c.fillStyle = '#b4aea2'; c.beginPath(); c.ellipse(-40, 50, 250, 40, 0, 0, 7); c.fill();
  c.fillStyle = '#1d8a5a'; c.beginPath(); c.moveTo(-60, 10); c.bezierCurveTo(-200, 20, -300, -10 + wg * 200, -380, 40 + wg * 300); c.bezierCurveTo(-300, 0 + wg * 200, -200, 40, -60, 34); c.closePath(); c.fill();
  c.strokeStyle = '#1d8a5a'; c.lineWidth = 14; c.lineCap = 'round'; [[-40, 1], [90, -1]].forEach(([lx, sg], i) => { for (const side of [-1, 1]) { c.beginPath(); c.moveTo(lx, 20); c.lineTo(lx + sg * 26, 20 + side * 44); c.lineTo(lx + sg * 46, 20 + side * 50); c.stroke(); } });
  const g = c.createLinearGradient(0, -20, 0, 50); g.addColorStop(0, '#2fb06e'); g.addColorStop(1, '#147048'); c.fillStyle = g; c.beginPath(); c.ellipse(30, 22, 130, 34, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(190, 12, 58, 30, -.08, 0, 7); c.fill(); c.fillStyle = '#3a8acc'; c.beginPath(); c.ellipse(186, 26, 30, 14, 0, 0, 7); c.fill();
  c.fillStyle = '#0c2a1a'; c.beginPath(); c.arc(212, 2, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(-60 + i * 14, 12 + (i % 3) * 8, 3, 0, 7); c.fill(); } c.restore(); }
function slimBottle(x, y, s, k, col, name) {   // a tall, slim bottle for white wine, its label naming the category
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = '#5a6a3a';
  c.beginPath(); c.moveTo(-18, -330); c.lineTo(18, -330); c.lineTo(18, -220); c.bezierCurveTo(20, -150, 62, -120, 62, -40); c.lineTo(62, 250); c.quadraticCurveTo(62, 270, 42, 270); c.lineTo(-42, 270); c.quadraticCurveTo(-62, 270, -62, 250); c.lineTo(-62, -40); c.bezierCurveTo(-62, -120, -20, -150, -18, -220); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = col; rr(-22, -346, 44, 70, 7); c.fill(); c.fillStyle = '#f6efd8'; rr(-56, 20, 112, 170, 10); c.fill(); c.fillStyle = col; rr(-56, 150, 112, 40, [0, 0, 10, 10]); c.fill();
  c.save(); c.translate(0, 85); c.rotate(-Math.PI / 2); fitTxt(name, 0, 0, 30, 150, { serif: true, w: 800, col: K.ink }); c.restore(); c.restore(); }
function wglass(x, y, s, k, t, col) { if (k <= 0) return; glass(x, y, s * Math.min(1.05, k), col || '#eef0b8', '#d6d88a', .45, t); }
function valleyLand(t, k) {   // the Danube in its valley: terraced slopes on both sides, the river in the middle
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#cfe0ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#9aa77a'; c.beginPath(); c.moveTo(0, 620); c.quadraticCurveTo(300, 560, 470, 1010); c.lineTo(0, 1010); c.closePath(); c.fill(); c.beginPath(); c.moveTo(W, 580); c.quadraticCurveTo(760, 560, 610, 1010); c.lineTo(W, 1010); c.closePath(); c.fill();
  c.strokeStyle = '#d8ccb0'; c.lineWidth = 6; for (let i = 0; i < 8; i++) { const yy = 700 + i * 40; c.beginPath(); c.moveTo(0, yy); c.lineTo(Math.min(470, 120 + i * 48 + 180), yy); c.stroke(); c.beginPath(); c.moveTo(W, yy - 20); c.lineTo(Math.max(610, W - 130 - i * 46 - 160), yy - 20); c.stroke(); }
  c.fillStyle = '#5d7d38'; for (let i = 0; i < 8; i++) { const yy = 690 + i * 40; for (let x = 16; x < Math.min(470, 300 + i * 48); x += 26) { c.beginPath(); c.arc(x, yy, 5, 0, 7); c.fill(); } for (let x = W - 16; x > Math.max(610, W - 290 - i * 46); x -= 26) { c.beginPath(); c.arc(x, yy - 20, 5, 0, 7); c.fill(); } }
  c.fillStyle = '#b8d2de'; c.fillRect(0, 1010, W, 160); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 1030 + i * 22, x = (rnd(i) * 900 + t * 30) % 1200 - 80; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 90, yy); c.stroke(); }
  c.fillStyle = '#a9b878'; c.fillRect(0, 1170, W, 300); fadeB(1380, 1500); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!WM) return; const M = WM.wa, [cx, cy, s] = camEase([[0, 480, 560, 1.05], [T.wac - .2, 470, 520, 1.25]], t), rv = (M.riv.Donau || []).slice().reverse();
  drawMap(M, s, cx, cy, [['AUT', K.land, '#8a6a3a', 2], ['CZE', K.land2, '#8a6a3a', 2], ['AUT/Niederösterreich', null, 'rgba(138,106,58,.5)', 2, 14]]);
  c.save(); cam(cx, cy, s); riverLine(rv.slice(30), io(seg(t, .05, T.dan + .4)), s, 10); c.restore();
  const st = (M.riv.Donau || []).slice(38, 51).reverse().map(([a, b]) => atMap(a, b, s, cx, cy)), kv = io(seg(t, T.wac, T.wac + 1));
  if (kv > 0) { c.save(); c.fillStyle = '#6f9a44'; st.forEach(([x, y], i) => { if (i / st.length > kv) return; const [x2, y2] = st[Math.min(st.length - 1, i + 1)], an = Math.atan2(y2 - y, x2 - x) + Math.PI / 2;
    for (const sg of [-1, 1]) for (let r = 1; r <= 3; r++) for (let j = -1; j <= 1; j++) { const d = sg * (18 + r * 16), px = x + Math.cos(an) * d + Math.cos(an - Math.PI / 2) * j * 12, py = y + Math.sin(an) * d + Math.sin(an - Math.PI / 2) * j * 12; c.beginPath(); c.arc(px, py, 4.5, 0, 7); c.fill(); } }); c.restore(); }
  goldRoute(st, io(seg(t, T.wac - .3, T.wac + .7)), 1, 12);
  tag('Austria', 760, 1180, pop(t, T.aus - .1, .45), false, 36); const md = rv[65] || [760, 370]; let [x, y] = atMap(md[0], md[1], s, cx, cy); tag('Danubio', x, y + 64, pop(t, T.dan, .45), false, 32);
  const mw = st[Math.floor(st.length / 2)] || [540, 800]; tag('Wachau', mw[0], mw[1] - 80, pop(t, T.wac, .45), true, 40);
  const kn = pop(t, T.nat - .3, .45); if (kn > 0) { featherGrass(250, 1440, .3, kn, t); lure(540, 1400 - 420 * .4, .4, pop(t, T.nat - .15, .45), t, 0); lizard(840, 1380, .4, pop(t, T.nat, .45), t); }
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shThree(t) { bgPaper(t, .12); const N = TX.three.split(' · ');
  [[T.st, 0], [T.fe, 1], [T.sm, 2]].forEach(([tt, i]) => { const x = 220 + i * 320, k = pop(t, Math.min(tt - .35, S.three + .05 + i * .1), .45); slimBottle(x, 940, 1.05, k, CAT[i][1], N[i]); tag(N[i], x, 1330, pop(t, tt - .25, .45), true, 32); }); }
function shStein(t) { bgPaper(t, .1); wall(860, pop(t, S.stein + .05, .45)); featherGrass(540, 860, 1.05, pop(t, T.erb - .6, .45), t); scale(t, 0, pop(t, S.stein + .1, .45)); fadeB(1380, 1420);
  tag(TX.stein, 540, 1440, pop(t, T.ter - .3, .45), true, 30); }
function shFeder(t) { bgPaper(t, .1); scale(t, 1, pop(t, S.feder + .05, .45)); const sw = Math.sin(t * 2.4) * .5, kl = pop(t, S.feder + .1, .45);
  lure(540, 470, 1, kl, t, sw * .35); const u = io(seg(t, T.ric, T.fco + .4)); if (u > 0) falcon(lerp(1180, 600, u), lerp(260, 640, u), .75, t * 9, lerp(-.5, -.1, u));
  tag(TX.feder, 540, 1440, pop(t, T.ric - .2, .45), true, 30); }
function shSmaragd(t) { bgPaper(t, .1); scale(t, 2, pop(t, S.smaragd + .05, .45)); sun(880, 470, 70, t); lizard(520, 860, 1.05, pop(t, T.luc - .5, .45), t);
  tag(TX.smaragd, 540, 1440, pop(t, T.sme - .3, .45), true, 30); }
function shDry(t) { bgPaper(t, .1); [200, 370, 540].forEach((x, i) => wglass(x, 900, .62, pop(t, S.dry + .05 + i * .1, .45), t, ['#f0f2c0', '#e6eaa8', '#d8e090'][i])); tag('secchi', 370, 1260, pop(t, T.sec - .3, .45), true, 36);
  barrelS(830, 900, .85, pop(t, T.leg - .7, .45)); noEntry(830, 900, 170, pop(t, T.leg - .35, .45)); tag('senza legno', 830, 1260, pop(t, T.leg - .25, .45), true, 36); }
function shGrapes(t) { bgPaper(t, .1); const L = TX.grapes.split(' · '); grapes(300, 820, .9 * Math.min(1.05, pop(t, S.grapes + .05, .45)), GV, Math.sin(t) * .03, 1); tag(L[0], 300, 1180, pop(t, T.gru - .3, .45), true, 36);
  grapes(780, 820, .9 * Math.min(1.05, pop(t, T.rie - .5, .45)), RI, -Math.sin(t) * .03, 4); tag(L[1], 780, 1180, pop(t, T.rie - .25, .45), true, 36); }
function shUnesco(t) { valleyLand(t, 1); const k = pop(t, S.unesco + .05, .45); if (k > 0) { disc(540, 400, 190, { bg: 'rgba(255,250,240,.92)' }); laurel(540, 430, .62, k); c.save(); c.globalAlpha = Math.min(1, k); txt('2000', 540, 400, 92, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.unesco, 540, 1440, pop(t, T.pat - .3, .45), true, 34); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141c18'); g.addColorStop(1, '#24342a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  CAT.forEach(([n, col], i) => wglass(300 + i * 240, 1260, .62, 1, t + i, ['#f0f2c0', '#e2e8a0', '#cfdc84'][i])); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.three - .05, shThree, 0, 1], [S.stein - .05, shStein, 0, 1], [S.feder - .05, shFeder, 0, 1], [S.smaragd - .05, shSmaragd, 0, 1], [S.dry - .05, shDry, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.unesco - .05, shUnesco, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
