/* Reel "Dingač: the wine with its own tunnel" (Dec 2026) — uses kit.js, uses art.js. Dingač, on the Pelješac peninsula in Dalmatia
   (Croatia): steep south-facing vineyards running down to the sea; Plavac Mali; before, the grapes travelled on donkeys and mules along
   narrow paths, more than an hour; in 1975 the growers had a 400 m tunnel dug under the hill, cutting the way from 20 km to 4; already in 1964
   Dingač had been protected internationally as a "famous wine" (Croatia Week, Wine with Seth and research notes, Dec 2026). Map from Natural
   Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'slopes', 'grape', 'before', 'tunnel', 'km', 'protect', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/dingacmap.js']]);
let DG = null; KIT.after = () => { DG = mapP(window.DINGACMAP); };
const T = {
  cro: wordT(LI('hook'), 'croazia', .05), tun: wordT(LI('hook'), 'tunnel', .8), din: wordT(LI('hook'), 'dingač', .95),
  dal: wordT(LI('where'), 'dalmazia', .3), pel: wordT(LI('where'), 'pelješac', .9),
  rip: wordT(LI('slopes'), 'ripide', .35), mar: wordT(LI('slopes'), 'mare', .65), sud: wordT(LI('slopes'), 'sud', .95),
  pla: wordT(LI('grape'), 'plavac', .35), da2: wordT(LI('grape'), 'dalmazia', .95),
  asi: wordT(LI('before'), 'dasino', .3), sen: wordT(LI('before'), 'sentieri', .6), ora: wordT(LI('before'), 'unora', .95),
  y75: wordT(LI('tunnel'), '1975', .1), tu2: wordT(LI('tunnel'), 'tunnel', .55), m400: wordT(LI('tunnel'), '400', .7),
  k20: wordT(LI('km'), '20', .5), k4: wordT(LI('km'), '4', .95),
  y64: wordT(LI('protect'), '1964', .15), pro: wordT(LI('protect'), 'protetto', .5), fam: wordT(LI('protect'), 'famoso', .95),
  p2: wordT(LI('pay'), 'tunnel', .9),
};
const PLA = ['#6a2a4a', '#1e0614'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function hillTunnel(t, k, dig, o = {}) {   // a hill in section: on the left the village side, on the right the vines running down to the sea; a tunnel through the hill (dig 0..1)
  const dk = o.dark, g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dk ? '#141a28' : '#d2e2ec'); g.addColorStop(1, dk ? '#2a2a38' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dk ? '#16202e' : '#5fa0c0'; c.fillRect(760, 1240, 340, 260); c.fillStyle = dk ? '#1c1a1e' : '#b8a888'; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(-20, 1220); c.quadraticCurveTo(200, 1180, 330, 840); c.quadraticCurveTo(420, 660, 520, 680); c.quadraticCurveTo(660, 720, 800, 1260); c.lineTo(820, 1500); c.closePath(); c.fill();
  if (!dk) { c.fillStyle = '#5d7d38'; for (let r = 0; r < 10; r++) for (let j = 0; j < 7; j++) { const u = j / 7, x = 540 + u * 250 + r * 8, y = 720 + r * 52 + u * 40; if (y < 1250) { c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); } } }
  c.fillStyle = dk ? '#20242c' : '#e8dcc4'; [[60, 1150, 70], [140, 1160, 60], [210, 1140, 64]].forEach(([x, y, w]) => { c.fillRect(x, y - w * .7, w, w * .7); c.fillStyle = dk ? '#12141a' : '#a8582e'; c.beginPath(); c.moveTo(x - 6, y - w * .7); c.lineTo(x + w / 2, y - w * 1.05); c.lineTo(x + w + 6, y - w * .7); c.closePath(); c.fill(); c.fillStyle = dk ? '#20242c' : '#e8dcc4'; });
  if (dig > 0) { const x0 = 250, x1 = lerp(250, 720, Math.min(1, dig)), y = 1130; c.fillStyle = '#2a2420'; c.beginPath(); c.moveTo(x0, y + 40); c.lineTo(x0, y - 10); c.arc(x0 + 30, y - 10, 30, Math.PI, Math.PI * 1.5); c.lineTo(x1, y - 40); c.lineTo(x1, y + 40); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,214,120,.9)'; for (let x = x0 + 40; x < x1 - 20; x += 70) { c.beginPath(); c.arc(x, y - 24, 6, 0, 7); c.fill(); } } }
function donkey(x, y, s, k, t) {   // a donkey carrying two baskets of grapes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); const st = Math.sin(t * 6) * 6; c.fillStyle = '#8a7a6a';
  [[-60, 0], [-30, 0], [40, 0], [70, 0]].forEach(([lx], i) => { c.save(); c.translate(lx, 40); c.rotate((i % 2 ? 1 : -1) * st * .02); c.fillRect(-8, 0, 16, 70); c.restore(); });
  c.beginPath(); c.ellipse(0, 20, 100, 48, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(80, 0); c.lineTo(130, -60); c.lineTo(160, -50); c.lineTo(110, 20); c.closePath(); c.fill(); c.beginPath(); c.ellipse(160, -48, 34, 22, .4, 0, 7); c.fill();
  c.beginPath(); c.moveTo(140, -70); c.lineTo(132, -118); c.lineTo(150, -72); c.closePath(); c.fill(); c.beginPath(); c.moveTo(156, -70); c.lineTo(160, -120); c.lineTo(168, -68); c.closePath(); c.fill(); c.fillStyle = '#2a2420'; c.beginPath(); c.arc(170, -52, 4, 0, 7); c.fill();
  c.fillStyle = '#c8a064'; rr(-70, -40, 70, 60, 10); c.fill(); rr(0, -40, 70, 60, 10); c.fill(); grapes(-35, -60, .2, PLA, 0, 1); grapes(35, -60, .2, PLA, 0, 2); c.restore(); }
function route(pts, k, col, w, dash) { if (k <= 0) return; const q = partial(pts, Math.min(1, k)); c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); smooth(q, false); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { hillTunnel(t, 1, io(seg(t, T.tun - .6, T.tun + .9))); tag('Croazia', 540, 640, pop(t, T.cro, .45), true, 36); grapes(900, 900, .45 * Math.min(1.05, pop(t, T.din - .5, .45)), PLA, .05, 3);
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!DG) return; const M = DG.dg, [cx, cy, s] = camEase([[0, 520, 380, 1.0], [T.pel - .4, 470, 330, 1.6]], t);
  drawMap(M, s, cx, cy, [['BIH', '#e2d5b6', '#a89270', 2], ['MNE', '#e2d5b6', '#a89270', 2], ['HRV', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = atMap(560, 60, s, cx, cy); tag('Dalmazia', x, Math.max(y, 560), pop(t, T.dal - .2, .45), false, 34); [x, y] = atMap(330, 500, s, cx, cy); tag('Adriatico', x, y, pop(t, S.where + .3, .45), false, 30);
  [x, y] = mapAt(M, 'dingac', s, cx, cy); pin(x, y, pop(t, T.pel - .2, .45)); tag('Pelješac', x + 40, y - 90, pop(t, T.pel - .3, .45), true, 38); vignette(); }
function shSlopes(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#d2e2ec'); g.addColorStop(1, '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(860, 320, 70, t);
  c.fillStyle = '#5fa0c0'; c.fillRect(0, 1200, W, 300); c.fillStyle = '#b8a888'; c.beginPath(); c.moveTo(-20, 1260); c.lineTo(-20, 460); c.quadraticCurveTo(300, 520, 700, 1220); c.lineTo(-20, 1260); c.closePath(); c.fill();
  const kv = pop(t, S.slopes + .05, .45); if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv); c.fillStyle = '#5d7d38'; for (let r = 0; r < 14; r++) { const yy = 520 + r * 52; for (let x = 10; x < 660; x += 30) { const edge = 640 * (yy - 460) / 760 + 20; if (x < edge - 20) { c.beginPath(); c.arc(x + (r % 2) * 14, yy, 7, 0, 7); c.fill(); } } } c.restore(); }
  fadeB(1440, 1540); tag('mare', 900, 1300, pop(t, T.mar - .3, .45), false, 34); const ks = pop(t, T.sud - .4, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); disc(860, 620, 70); txt('S', 860, 626, 60, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.slopes, 540, 1470, pop(t, T.sud - .2, .45), true, 32); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 820, 1.05 * Math.min(1.05, pop(t, S.grape + .05, .45)), PLA, Math.sin(t) * .03, 6); tag('Plavac Mali', 540, 1180, pop(t, T.pla - .3, .45), true, 50); tag('Dalmazia', 540, 1290, pop(t, T.da2 - .3, .45), false, 34); }
function dotRows(y0, y1, n) { c.strokeStyle = 'rgba(93,125,56,.55)'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 22]); for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / (n - 1)); c.beginPath(); c.moveTo(-20, y); c.lineTo(1100, y + 10); c.stroke(); } c.setLineDash([]); }
function shBefore(t) { bgPaper(t, .12); const k = pop(t, S.before + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#c9b386'; c.beginPath(); c.moveTo(-20, 1300); c.quadraticCurveTo(540, 500, 1100, 1300); c.closePath(); c.fill(); c.clip(); dotRows(820, 1280, 9); c.restore(); }
  const path = [[80, 1260], [260, 1080], [180, 1000], [420, 860], [340, 780], [600, 720], [700, 820], [860, 1000], [1000, 1220]]; route(path, k, '#a0805a', 10, [16, 12]);
  const u = .84 * io(seg(t, S.before + .3, T.ora + .5)), p = along(path, u); donkey(p.x, p.y - 70, .6, pop(t, T.asi - .4, .45), t);
  const kc = pop(t, T.ora - .4, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(860, 500, 110); txt('1 h+', 860, 508, 64, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.before, 540, 1440, pop(t, T.sen, .45), true, 30); }
function shTunnel(t) { hillTunnel(t, 1, io(seg(t, S.tunnel + .2, T.m400 + .5))); calendarPage(860, 420, .45, pop(t, T.y75 - .3, .45), '1975', ''); tag('400 m', 485, 1060, pop(t, T.m400 - .2, .45), true, 40); fadeB(1440, 1540); }
function shKm(t) { bgPaper(t, .12); const kh = pop(t, S.km + .05, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); c.fillStyle = '#c9b386'; c.beginPath(); c.moveTo(-20, 1300); c.quadraticCurveTo(540, 200, 1100, 1300); c.closePath(); c.fill(); c.clip(); dotRows(780, 1280, 10); c.restore(); }
  const A = [140, 1180], B = [940, 1180]; c.save(); c.globalAlpha = Math.min(1, pop(t, S.km + .05, .45)); disc(A[0], A[1], 30); disc(B[0], B[1], 30); c.restore();
  route([A, [100, 900], [300, 560], [700, 520], [980, 820], B], io(seg(t, S.km + .1, T.k20 + .3)), '#a0805a', 12, [18, 12]); tag('20 km', 540, 470, pop(t, T.k20 - .2, .45), false, 40);
  route([A, B], io(seg(t, T.k4 - .3, T.k4 + .3)), K.wine, 16); tag('4 km', 540, 1260, pop(t, T.k4 - .2, .45), true, 44); }
function shProtect(t) { bgPaper(t, .14); calendarPage(300, 700, .55, pop(t, S.protect + .05, .45), '1964', ''); laurel(760, 760, .7, pop(t, T.pro - .4, .45));
  const kf = pop(t, T.fam - .4, .45); if (kf > 0) { c.save(); c.globalAlpha = Math.min(1, kf); txt('«vino famoso»', 760, 720, 48, { serif: true, w: 800, col: K.wine }); c.restore(); } bottleB(540, 1180, .8, pop(t, S.protect + .3, .45), { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  tag(TX.protect, 540, 1460, pop(t, T.fam, .45), true, 30); }
function shPay(t) { hillTunnel(t, 1, 1, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(880, 1270, .7, '#8a2a4a', '#3a0a1e', .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.slopes - .05, shSlopes, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.before - .05, shBefore, 0, 1], [S.tunnel - .05, shTunnel, 0, 1],
  [S.km - .05, shKm, 0, 1], [S.protect - .05, shProtect, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
