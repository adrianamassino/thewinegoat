/* Reel "Valtellina: the Nebbiolo of the Alps" (Dec 2026) — uses kit.js, uses art.js. In Valtellina (province of Sondrio, Lombardy) Nebbiolo is
   called Chiavennasca; steep Alpine terraces held by about 2,500 km of dry-stone walls; the zone runs east to west along the Adda, so the
   vineyards face south; 300 to 800 m; Valtellina Superiore DOCG since 1998, five sub-zones: Sassella, Grumello, Inferno, Valgella, Maroggia
   (Wine with Seth, "Valtellina Superiore DOCG"). Sforzato (Sfursat) di Valtellina DOCG since 2003: at least 90% Nebbiolo/Chiavennasca, the
   grapes dry until the end of January, at least 14% vol, at least 20 months of ageing, 12 in wood (production rules, D.M. 19.03.2003). Maps
   from Natural Earth (public domain; the vineyard band is approximate); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'south', 'terr', 'walls', 'docg', 'zones', 'sfz', 'sfzdocg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/valtellinamap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VALTELLINAMAP); };
const T = {
  neb: wordT(LI('hook'), 'nebbiolo', .3), nom: wordT(LI('hook'), 'nome', .5), chi: wordT(LI('hook'), 'chiavennasca', .97),
  lom: wordT(LI('where'), 'lombardia', .25), son: wordT(LI('where'), 'sondrio', .55), add: wordT(LI('where'), 'adda', .97),
  est: wordT(LI('south'), 'est', .3), ove: wordT(LI('south'), 'ovest', .4), vig: wordT(LI('south'), 'vigneti', .6), sud: wordT(LI('south'), 'sud', .97),
  ter: wordT(LI('terr'), 'terrazze', .35), m3: wordT(LI('terr'), '300', .65), m8: wordT(LI('terr'), '800', .85),
  km: wordT(LI('walls'), '2500', .5), mur: wordT(LI('walls'), 'muretti', .8),
  sup: wordT(LI('docg'), 'superiore', .3), y98: wordT(LI('docg'), '1998', .65), cin: wordT(LI('docg'), 'cinque', .8),
  sas: wordT(LI('zones'), 'sassella', .05), gru: wordT(LI('zones'), 'grumello', .2), vgl: wordT(LI('zones'), 'valgella', .35), mar: wordT(LI('zones'), 'maroggia', .5), inf: wordT(LI('zones'), 'inferno', .97),
  sfo: wordT(LI('sfz'), 'sforzato', .25), app: wordT(LI('sfz'), 'appassire', .55), gen: wordT(LI('sfz'), 'gennaio', .97),
  y03: wordT(LI('sfzdocg'), '2003', .25), p14: wordT(LI('sfzdocg'), '14', .5), ven: wordT(LI('sfzdocg'), 'venti', .75),
  p2: wordT(LI('pay'), 'con', .55),
};
const NEB = ['#7a2a3a', '#3a0e18'], GARNET = ['#9a3a2a', '#4a120a'];
/* ---------- drawings ---------- */
function nbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, NEB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function stones(x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#9a948a'; c.fillRect(x, y, w, h); const sh = 26;
  for (let r = 0; r * sh < h + sh; r++) for (let i = -1; i * 58 < w + 60; i++) { const sx = x + i * 58 + (r % 2) * 29 + rnd(r * 31 + i) * 10, sy = y + r * sh; c.fillStyle = ['#b2aca0', '#a49d90', '#bdb7aa', '#968f82'][(r + i * 3) & 3]; rr(sx + 2, sy + 2, 52 + rnd(i + r) * 6, sh - 4, 8); c.fill(); } c.restore(); }
function terraces(k, t, n = 7) {   // a steep slope cut into terraces: dry-stone walls, a strip of soil and a row of vines on each step
  if (k <= 0) return; for (let i = n - 1; i >= 0; i--) { const kk = seg(k, i / n * .6, i / n * .6 + .4); if (kk <= 0) continue; c.save(); c.globalAlpha = kk; const x0 = 40 + i * 70, y = 1460 - i * 118;
    c.fillStyle = '#8a6a44'; c.fillRect(x0 + 20, y - 112, W - x0, 54); stones(x0, y - 60, W - x0, 64);
    for (let j = 0; x0 + 60 + j * 90 < W; j++) { const vx = x0 + 60 + j * 90; c.strokeStyle = '#6b4a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(vx, y - 60); c.lineTo(vx, y - 120); c.stroke(); vineLeaf(vx, y - 130, .28, 0, Math.sin(t + j) * .2); } c.restore(); } }
function sunS(x, y, r, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); sun(x, y, r, t); c.restore(); }
function crate(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b07a42'; rr(-200, 0, 400, 110, 14); c.fill(); c.strokeStyle = '#7a5232'; c.lineWidth = 6; [30, 70].forEach((yy) => { c.beginPath(); c.moveTo(-200, yy); c.lineTo(200, yy); c.stroke(); }); c.restore();
  [-120, 0, 120].forEach((a, i) => nbunch(x + a * s, y - 40 * s, .42 * s, k, t, i + 2)); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 28, { w: 800, col: K.bronze }); }); c.restore(); }
function band(M, s, cx, cy, k) {   // the vineyards on the sunny side of the valley, between Ardenno and Tirano (approximate)
  if (k <= 0 || !M.pt.ardenno) return; c.save(); cam(cx, cy, s); c.globalAlpha = .55 * Math.min(1, k); c.strokeStyle = '#5f8f3a'; c.lineWidth = 22 / s; c.lineCap = 'round';
  const a = M.pt.ardenno, b = M.pt.sondrio, d = M.pt.tirano, u = Math.min(1, k); c.beginPath(); c.moveTo(a[0], a[1] - 28); c.quadraticCurveTo(b[0], b[1] - 40, lerp(a[0], d[0], u), lerp(a[1], d[1], u) - 26); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); mountains(540, 1000, 2.2, true); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); nbunch(540, 1130, .95, pop(t, .35, .5), t, 4);
  const kn = pop(t, T.neb - .3, .45) * (1 - seg(t, T.chi - .6, T.chi - .3)); tag('Nebbiolo', 540, 1420, kn, false, 46); tag('Chiavennasca', 540, 1420, pop(t, T.chi - .35, .45), true, 50); }
function shWhere(t) { sea(false); if (!VM) return; const M = VM.lo, s = 1.0, cx = 500, cy = 470, ks = seg(t, T.son - .4, T.son);
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ...['Piemonte', 'Trentino-Alto Adige', 'Veneto', 'Emilia-Romagna'].map((r) => ['ITA:' + r, null, 'rgba(138,106,58,.5)', 1.5]),
    ['ITA:Lombardia', `rgba(201,166,70,${.1 + .25 * seg(t, T.lom - .4, T.lom)})`, '#8a6a3a', 2], ['ITA/Sondrio', `rgba(140,42,79,${.1 + .45 * ks})`, K.wine, 2.5]]);
  const [mx, my] = mapAt(M, 'milano', s, cx, cy); disc(mx, my, 10, { fill: K.bronze }); tag('Milano', mx, my + 46, 1, false, 30);
  const [x, y] = mapAt(M, 'sondrio', s, cx, cy), k = pop(t, T.son - .3, .45); if (k > 0) { pin(x, y, k); tag('Sondrio', x, y - 92, k, true, 34); } tag(TX.where, 540, 1470, pop(t, S.where + .15, .45), true, 46); vignette(); }
function vtMap(t, s, cx, cy) { sea(false); if (!VM) return null; const M = VM.vt;
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['AUT', K.land2, '#b49a6c', 2], ...['Bergamo', 'Brescia', 'Lecco', 'Como', 'Trento', 'Bozen'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.5)', 1.5]), ['ITA/Sondrio', 'rgba(201,166,70,.2)', K.wine, 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Adda || [], 1, s, 7); c.restore(); return M; }
function shSouth(t) { const s = 1.5, cx = 530, cy = 646, M = vtMap(t, s, cx, cy); if (!M) return; const ke = seg(t, T.est - .3, T.ove + .3);
  if (ke > 0) arrowLine(900, 760, lerp(900, 180, ke), 760, 1, K.wine, 10); tag('E', 940, 760, pop(t, T.est - .3, .4), true, 34); tag('O', 140, 760, pop(t, T.ove - .3, .4), true, 34);
  band(M, s, cx, cy, seg(t, T.vig - .5, T.vig + .4)); const ks = pop(t, T.sud - .6, .45); sunS(540, 1300, 70, ks, t);
  if (ks > 0) [380, 540, 700].forEach((x) => arrowLine(x, 1200, x, lerp(1200, 1000, Math.min(1, ks)), 1, K.gold, 8));
  const [x, y] = mapAt(M, 'sondrio', s, cx, cy); disc(x, y, 10, { fill: K.bronze }); tag('Sondrio', x, y + 50, 1, false, 30); tag(TX.south, 540, 1470, pop(t, T.sud - .35, .45), true, 46); vignette(); }
function shTerr(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfd9df'); g.addColorStop(.6, '#efe6d2'); g.addColorStop(1, '#d8c8a0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  mountains(800, 640, 1.6, true); terraces(io(seg(t, S.terr - .15, S.terr + .8)), t); tag('300 m', 150, 1380, pop(t, T.m3 - .35, .45), true, 34); tag('800 m', 150, 700, pop(t, T.m8 - .35, .45), true, 34);
  tag(TX.terr, 540, 470, pop(t, T.ter - .35, .45), true, 44); plateCap(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps the captions readable over the stones
function shWalls(t) { bgPaper(t, .12); stones(0, 1020, W, 420); for (let j = 0; j < 6; j++) { const vx = 120 + j * 170; c.strokeStyle = '#6b4a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(vx, 1020); c.lineTo(vx, 900); c.stroke(); vineLeaf(vx, 880, .45, 0, Math.sin(t + j) * .2); }
  const k = pop(t, T.km - .45, .45); if (k > 0) { c.save(); c.translate(540, 650); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('2.500 km', 0, 0, 140, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.walls, 540, 1470, pop(t, T.mur - .35, .45), true, 42); }
function shDocg(t) { bgPaper(t, .12); bottleB(300, 1130, 1.15, pop(t, S.docg + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp('DOCG 1998', 780, 760, pop(t, T.y98 - .3, .4), .08, K.wine);
  for (let i = 0; i < 5; i++) { const k = pop(t, T.cin - .3 + i * .08, .4); if (k > 0) { disc(640 + i * 75, 1120, 30 * Math.min(1, k), { fill: K.wine }); txt(String(i + 1), 640 + i * 75, 1131, 30 * Math.min(1, k), { w: 800, col: '#fffaf0' }); } }
  tag(TX.docg, 540, 470, pop(t, T.sup - .3, .45), true, 38); }
function shZones(t) { const s = 1.5, cx = 530, cy = 646, M = vtMap(t, s, cx, cy); if (!M) return; band(M, s, cx, cy, 1);
  [['Sassella', 290, 1330, T.sas], ['Grumello', 540, 1330, T.gru], ['Valgella', 790, 1330, T.vgl], ['Maroggia', 380, 1430, T.mar]].forEach(([n, x, y, a]) => tag(n, x, y, pop(t, a - .25, .4), false, 36));
  const ki = pop(t, T.inf - .45, .45); tag('Inferno', 700, 1430, ki, true, 40); if (t > T.inf - .3) for (let i = 0; i < 5; i++) sparkle(700 + (rnd(i) - .5) * 240, 1430 + (rnd(i + 2) - .5) * 80, seg(t, T.inf - .3 + i * .06, T.inf + .7), 8, 30);
  tag('5 sottozone', 540, 470, pop(t, S.zones + .1, .45), true, 44); vignette(); }
function shSfz(t) { bgPaper(t, .16); crate(370, 1000, 1.05, pop(t, S.sfz + .05, .45), t); crate(370, 1260, 1.05, pop(t, S.sfz + .2, .45), t); calendarPage(820, 760, .55, pop(t, T.gen - .45, .45), '31', 'gennaio');
  tag(TX.sfz, 540, 470, pop(t, T.sfo - .3, .45), true, 48); tag(TX.gen, 540, 1470, pop(t, T.app - .3, .45), true, 40); }
function shSfzdocg(t) { bgPaper(t, .12); bottleB(280, 1130, 1.05, pop(t, S.sfzdocg + .05, .45), { glass: '#1e0a10', label: '#f2e6c8', band: K.gold }); stamp('DOCG 2003', 760, 620, pop(t, T.y03 - .3, .4), .08, K.wine);
  meterH(520, 960, 420, (14 / 16) * io(seg(t, T.p14 - .4, T.p14 + .3)), pop(t, T.p14 - .5, .45), K.wine, [[.875, '14%']]);
  const kh = pop(t, T.ven - .4, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(730, 1250, .7 * Math.min(kh, 1.05), seg(t, T.ven - .2, S.pay)); c.restore(); tag('20 mesi', 880, 1250, kh, false, 34); }
  tag(TX.sfzdocg, 540, 1470, pop(t, S.sfzdocg + .2, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .35; mountains(540, 1500, 2.4, true); c.restore();
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, GARNET[0], GARNET[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.south - .05, shSouth, 0, 0], [S.terr - .05, shTerr, 0, 0], [S.walls - .05, shWalls, 0, 1], [S.docg - .05, shDocg, 0, 1],
  [S.zones - .05, shZones, 0, 0], [S.sfz - .05, shSfz, 0, 1], [S.sfzdocg - .05, shSfzdocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
