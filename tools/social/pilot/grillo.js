/* Reel "Grillo: from Marsala to white wine" (Dec 2026) — uses kit.js, uses art.js. Grillo withstands high temperatures and is widely used for
   Marsala; already widely planted in the province of Trapani by 1897 (Wikipedia, "Grillo"). A 2007 DNA analysis: probably a natural cross of
   Catarratto Bianco Lucido and Muscat of Alexandria (Zibibbo); first mentioned in 1873; used for Marsala until phylloxera around 1880, then
   replaced by more productive Catarratto and Inzolia; 1,803 ha in Italy in 2000, 6,295 ha in 2010; ripens late; wines rich in alcohol and
   extract, with citrus and herbal aromas (wein.plus, "Grillo"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'heat', 'dna', 'y1873', 'marsala', 'repl', 'back', 'taste', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/grillomap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GRILLOMAP); };
const T = {
  sic: wordT(LI('hook'), 'sicilia', .1), cal: wordT(LI('hook'), 'caldo', .45), mar: wordT(LI('hook'), 'marsala', .8), gri: wordT(LI('hook'), 'grillo', .97),
  tem: wordT(LI('heat'), 'temperature', .5), tar: wordT(LI('heat'), 'tardi', .97),
  dna: wordT(LI('dna'), 'dna', .2), inc: wordT(LI('dna'), 'incrocio', .55), cat: wordT(LI('dna'), 'catarratto', .8), zib: wordT(LI('dna'), 'zibibbo', .97),
  y73: wordT(LI('y1873'), '1873', .3), y97: wordT(LI('y1873'), '1897', .55), tra: wordT(LI('y1873'), 'trapani', .97),
  mrs: wordT(LI('marsala'), 'marsala', .4), fil: wordT(LI('marsala'), 'fillossera', .75), y80: wordT(LI('marsala'), '1880', .97),
  sos: wordT(LI('repl'), 'sostituito', .2), pro: wordT(LI('repl'), 'produttive', .45), ca2: wordT(LI('repl'), 'catarratto', .7), inz: wordT(LI('repl'), 'linzolia', .97),
  tor: wordT(LI('back'), 'tornato', .1), e18: wordT(LI('back'), '1800', .45), e63: wordT(LI('back'), '6300', .8),
  ric: wordT(LI('taste'), 'ricchi', .3), agr: wordT(LI('taste'), 'agrumi', .7), erb: wordT(LI('taste'), 'erbe', .97),
  p2: wordT(LI('pay'), 'fatto', .55),
};
const GB = ['#d6d888', '#94983a'], CAT = ['#e2dc96', '#a8a046'], ZIB = ['#f0d880', '#b89a30'], PALE = ['#f2ebb4', '#d6c870'], MARS = ['#b8641a', '#5a2a06'];
/* ---------- drawings ---------- */
function gbunch(x, y, s, k, t, n = 3, cols = GB) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function cricket(x, y, s, k, t, hop = 0) {   // a cartoon cricket (grillo), in profile
  if (k <= 0) return; c.save(); c.translate(x, y - Math.sin(Math.min(1, hop) * Math.PI) * 160); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round';
  c.strokeStyle = '#4a5a24'; c.lineWidth = 9; c.beginPath(); c.moveTo(20, 10); c.lineTo(80, -70); c.lineTo(110, 60); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(-40, 20); c.lineTo(-60, 70); c.moveTo(-10, 25); c.lineTo(-20, 75); c.stroke();
  const g = c.createLinearGradient(-90, -40, 90, 40); g.addColorStop(0, '#8aa040'); g.addColorStop(1, '#5a7224'); c.fillStyle = g; c.beginPath(); c.ellipse(10, 0, 100, 42, -.05, 0, 7); c.fill();
  c.fillStyle = '#6a8a30'; c.beginPath(); c.ellipse(-100, -6, 40, 36, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-112, -16, 11, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(-115, -16, 5, 0, 7); c.fill();
  c.strokeStyle = '#4a5a24'; c.lineWidth = 4; const w = Math.sin(t * 4) * 8; c.beginPath(); c.moveTo(-120, -32); c.quadraticCurveTo(-170, -110 + w, -230, -120); c.moveTo(-110, -36); c.quadraticCurveTo(-140, -130 - w, -190, -160); c.stroke();
  c.strokeStyle = 'rgba(40,60,20,.5)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-50 + i * 35, -38); c.lineTo(-40 + i * 35, 36); c.stroke(); } c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3, cols = GB) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-160, -125, 320, 250, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .32, cols, 0, n); fitTxt(lab, 0, 84, 38, 280, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function herbs(x, y, r) { c.save(); c.strokeStyle = '#5f8a3a'; c.lineWidth = r * .06; c.lineCap = 'round'; [-.3, 0, .3].forEach((a) => { c.beginPath(); c.moveTo(x + a * r * .3, y + r * .5); c.quadraticCurveTo(x + a * r, y, x + a * r * 1.3, y - r * .5); c.stroke();
  for (let i = 0; i < 4; i++) { const u = .2 + i * .2, px = x + a * r * (.3 + u), py = y + r * .5 - u * r; c.fillStyle = '#7aa84a'; c.beginPath(); c.ellipse(px + 8, py, r * .12, r * .05, .5, 0, 7); c.fill(); c.beginPath(); c.ellipse(px - 8, py, r * .12, r * .05, -.5, 0, 7); c.fill(); } }); c.restore(); }
function bar(x, base, h, k, col, num) { if (k <= 0) return; c.save(); c.fillStyle = col; rr(x - 90, base - h, 180, Math.max(10, h), 14); c.fill(); c.restore(); txt(num, x, base - h - 36, 50, { serif: true, w: 800, col: K.wine }); }
function siMap(t, cam0, extra) { sea(false); if (!GM) return null; const M = GM.si, [cx, cy, s] = cam0;
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2], ...['Palermo', 'Agrigento', 'Caltanissetta', 'Enna', 'Catania', 'Messina', 'Ragusa', 'Siracusa'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.5)', 1.5]), ...extra]); return { M, cx, cy, s }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .16); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); sun(870, 640, 70, t); gbunch(330, 1050, 1.0, pop(t, .35, .5), t, 4);
  glass(800, 1190, .7 * Math.min(1.05, pop(t, T.mar - .45, .45)), MARS[0], MARS[1], .45, t); cricket(560, 1400, .9, pop(t, T.gri - .45, .45), t, seg(t, T.gri - .2, T.gri + .5)); }
function shHeat(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6d9a0'); g.addColorStop(1, '#f0c27a'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(540, 700, 120, t); gbunch(360, 1150, .9, pop(t, S.heat + .05, .45), t, 3);
  thermoM(780, 1150, .8, pop(t, T.tem - .5, .45), .9 * io(seg(t, T.tem - .4, T.tem + .4))); tag(TX.heat, 540, 1470, pop(t, T.tem - .3, .45), true, 40); }
function shDna(t) { bgPaper(t, .1); card(290, 720, 'Catarratto', pop(t, T.cat - .4, .45), t, false, 3, CAT); card(790, 720, 'Zibibbo', pop(t, T.zib - .4, .45), t, false, 2, ZIB); txt('×', 540, 745, 90 * Math.min(1, pop(t, T.cat, .4)), { serif: true, w: 800, col: K.gold });
  card(540, 1170, TX.a1, pop(t, S.dna + .05, .45), t, true, 4); qmark(720, 1060, 40, pop(t, T.inc - .2, .4)); const kh = pop(t, T.dna - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); helix(170, 1170, 1.0, t); c.restore(); }
  calendarPage(900, 1170, .4, pop(t, T.dna - .1, .45), '2007', 'DNA'); }
function shY1873(t) { const kt = seg(t, T.tra - .5, T.tra), m = siMap(t, camEase([[0, 500, 341, 1.0], [T.y97 - .3, 200, 260, 2.0]], t), [['ITA/Trapani', `rgba(140,42,79,${.12 + .45 * kt})`, K.wine, 2.5]]); if (!m) return;
  const { M, cx, cy, s } = m, [x, y] = mapAt(M, 'trapani', s, cx, cy), k = pop(t, T.tra - .35, .45); if (k > 0) { pin(x, y, k); tag('Trapani', x + 30, y - 92, k, true, 34); }
  calendarPage(860, 500, .45, pop(t, S.y1873 + .05, .45), '1873', ''); calendarPage(860, 780, .45, pop(t, T.y97 - .4, .45), '1897', 'Trapani'); tag(TX.trapani, 540, 1470, pop(t, T.tra - .25, .45), true, 42); vignette(); }
function shMarsala(t) { const m = siMap(t, [200, 260, 2.0], [['ITA/Trapani', 'rgba(140,42,79,.35)', K.wine, 2.5]]); if (!m) return; const { M, cx, cy, s } = m, [x, y] = mapAt(M, 'marsala', s, cx, cy), k = pop(t, T.mrs - .35, .45);
  if (k > 0) { pin(x, y, k); tag('Marsala', x + 60, y + 40, k, true, 34); } glass(820, 1180, .6 * Math.min(1.05, pop(t, S.marsala + .05, .45)), MARS[0], MARS[1], .45, t);
  const kl = pop(t, T.fil - .4, .45); if (kl > 0) louse(300, 1250, .9, t, kl); calendarPage(820, 560, .5, pop(t, T.y80 - .45, .45), '1880', 'circa'); tag(TX.phyl, 540, 1470, pop(t, T.fil - .3, .45), true, 42); vignette(); }
function shRepl(t) { bgPaper(t, .12); const kf = 1 - .7 * seg(t, T.sos - .2, T.sos + .4); c.save(); c.globalAlpha = Math.max(.3, kf); card(540, 680, TX.a1, pop(t, S.repl + .05, .45), t, true, 4); c.restore();
  card(300, 1150, 'Catarratto', pop(t, T.ca2 - .4, .45), t, false, 3, CAT); card(780, 1150, 'Inzolia', pop(t, T.inz - .4, .45), t, false, 2, CAT); tag('più produttive', 540, 1400, pop(t, T.pro - .3, .45), false, 36); }
function shBack(t) { bgPaper(t, .1); const base = 1300, k1 = pop(t, S.back + .05, .45), u2 = io(seg(t, T.e18, T.e63 + .1));
  bar(320, base, 700 * 1800 / 6300 * Math.min(1, k1), k1, '#c9b46a', '≈ 1.800'); tag('2000', 320, base + 80, k1, false, 34);
  if (t > T.e18 - .2) { bar(760, base, 700 * (.29 + .71 * u2), 1, K.wine, '≈ ' + (u2 > .99 ? '6.300' : (Math.round((1800 + 4500 * u2) / 100) * 100).toString().replace(/(\d)(\d{3})$/, '$1.$2'))); tag('2010', 760, base + 80, 1, true, 34); }
  c.save(); c.strokeStyle = 'rgba(122,83,32,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(150, base); c.lineTo(930, base); c.stroke(); c.restore(); tag(TX.ha, 540, 470, pop(t, T.tor - .2, .45), true, 42);
  cricket(540, 1500, .55, pop(t, T.e63 - .5, .45), t, seg(t, T.e63 - .3, T.e63 + .5)); }
function shTaste(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), PALE[0], PALE[1], .5, t); aromaDisc('lemon', 790, 760, pop(t, T.agr - .45, .45), null, { r: 110 });
  aromaDisc(herbs, 790, 1070, pop(t, T.erb - .45, .45), null, { r: 105 }); tag(TX.taste, 540, 470, pop(t, T.ric - .3, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(420, 1250, .9, PALE[0], PALE[1], .5, t); cricket(760, 1360, .6, 1, t, ((t - S.pay) * .7) % 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.heat - .05, shHeat, 0, 0], [S.dna - .05, shDna, 0, 1], [S.y1873 - .05, shY1873, 0, 0], [S.marsala - .05, shMarsala, 0, 0], [S.repl - .05, shRepl, 0, 1],
  [S.back - .05, shBack, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
