/* Reel "Gattinara: the Nebbiolo born from ancient volcanoes" (Dec 2026) — uses kit.js, uses art.js. Gattinara DOCG (1990), Alto Piemonte:
   one comune, Gattinara, province of Vercelli, along the Sesia; Nebbiolo, here called Spanna, at least 90%; soils of volcanic porphyry about
   250 million years old, weathering into sandy, acidic, well-drained soils; at least 35 months of ageing, 24 in wood, Riserva at least 47;
   about 100 ha (production rules via Wine with Seth and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'spanna', 'soil', 'acid', 'ageing', 'docg', 'size', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'], ['map', 'tools/social/pilot/gattinaramap.js']]);
let GA = null; KIT.after = () => { GA = mapP(window.GATTINARAMAP); };
const T = {
  pie: wordT(LI('hook'), 'piemonte', .15), neb: wordT(LI('hook'), 'nebbiolo', .3), vul: wordT(LI('hook'), 'vulcaniche', .75), gat: wordT(LI('hook'), 'gattinara', .95),
  sol: wordT(LI('where'), 'solo', .15), wg: wordT(LI('where'), 'gattinara', .3), ver: wordT(LI('where'), 'vercelli', .6), ses: wordT(LI('where'), 'sesia', .95),
  spa: wordT(LI('spanna'), 'spanna', .4), p90: wordT(LI('spanna'), '90', .95),
  vu2: wordT(LI('soil'), 'vulcani', .35), por: wordT(LI('soil'), 'porfidi', .5), m250: wordT(LI('soil'), '250', .7), ann: wordT(LI('soil'), 'anni', .95),
  sbr: wordT(LI('acid'), 'sbriciolano', .15), sab: wordT(LI('acid'), 'sabbiose', .45), aci: wordT(LI('acid'), 'acide', .6), dre: wordT(LI('acid'), 'drenano', .85),
  m35: wordT(LI('ageing'), '35', .2), m24: wordT(LI('ageing'), '24', .45), ris: wordT(LI('ageing'), 'riserva', .7), m47: wordT(LI('ageing'), '47', .95),
  y90: wordT(LI('docg'), '1990', .8),
  h100: wordT(LI('size'), '100', .75),
  p2: wordT(LI('pay'), 'vulcano', .9),
};
const NEB = ['#8a5a86', '#3e1a36'], POR = ['#b06a6a', '#8a4a50', '#c88a84', '#7a3e46'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function rock(x, y, r, i, k) {   // a chunk of porphyry: reddish, with pale crystals
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.fillStyle = POR[i % 4]; c.beginPath(); for (let j = 0; j < 9; j++) { const a = j / 9 * Math.PI * 2, rr2 = r * (.75 + .3 * rnd(i * 7 + j)); c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 * .8); } c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,240,230,.75)'; for (let j = 0; j < 7; j++) { c.save(); c.translate((rnd(i + j * 3) - .5) * r, (rnd(i * 3 + j) - .5) * r * .6); c.rotate(rnd(j + i)); c.fillRect(-r * .08, -r * .03, r * .16, r * .06); c.restore(); } c.restore(); }
function oldVolcano(x, y, s, k, dk) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * (dk ? .6 : .55); c.translate(x, y); c.scale(s, s); c.fillStyle = dk ? '#2a1e26' : '#a89aa4'; c.beginPath(); c.moveTo(-420, 120); c.lineTo(-90, -230); c.quadraticCurveTo(0, -250, 90, -230); c.lineTo(420, 120); c.closePath(); c.fill();
  c.fillStyle = dk ? '#1e161c' : '#988a94'; c.beginPath(); c.ellipse(0, -236, 92, 16, 0, 0, 7); c.fill(); c.restore(); }
function hillVines(t, k) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#d0dee8'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#aab4c4'; c.beginPath(); c.moveTo(-20, 900); [[80, 700], [220, 760], [360, 620], [500, 720], [640, 600], [800, 700], [940, 640], [1100, 720], [1100, 900]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = '#f6f8fb'; [[360, 620], [640, 600], [940, 640]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 50); c.lineTo(x, y); c.lineTo(x + 50, y + 50); c.closePath(); c.fill(); });
  c.fillStyle = '#93a56c'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1080); c.quadraticCurveTo(400, 820, 1100, 980); c.lineTo(1100, H); c.closePath(); c.fill();
  c.fillStyle = '#5d7d38'; for (let r = 0; r < 9; r++) { const yy = 1040 + r * 50; for (let x = 10; x < W; x += 30) { c.beginPath(); c.arc(x + (r % 2) * 15, yy - 60 * Math.sin(x / 400) + r * 4, 7, 0, 7); c.fill(); } } }
function monthBar(x, y, w, months, max, v, k, label, wood) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const u = w / max, L = Math.max(80, u * months * v); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  c.save(); rr(x, y - 40, L, 80, 40); c.clip(); c.fillStyle = K.wine; c.fillRect(x, y - 40, L, 80); if (wood) { c.fillStyle = '#9a6a3a'; c.fillRect(x, y - 40, Math.min(L, u * wood), 80); } c.restore();
  txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); if (v > .98) txt(months + ' mesi', x + u * months - 90, y + 3, 32, { w: 800, col: K.foam }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { hillVines(t, 1); for (let i = 0; i < 5; i++) rock(150 + i * 190, 1520 + (i % 2) * 40, 70 + (i % 3) * 16, i, pop(t, T.vul - .4 + i * .1, .4));
  grapes(800, 1180, .5 * Math.min(1.05, pop(t, T.neb - .2, .45)), NEB, .05, 3); tag('Alto Piemonte', 540, 640, pop(t, T.pie, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!GA) return; const M = GA.ga, [cx, cy, s] = camEase([[0, 520, 540, .85], [T.wg - .2, 470, 480, 1.25]], t), kp = io(seg(t, T.ver - .4, T.ver + .3));
  drawMap(M, s, cx, cy, [['CHE', '#e2d5b6', '#a89270', 2], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2.5], ['ITA/Vercelli', `rgba(184,134,43,${.1 + .3 * kp})`, `rgba(122,83,32,${.3 + .6 * kp})`, 3], ['ITA/Novara', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Biella', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'vercelli', s, cx, cy); disc(x, y, 11); tag('Vercelli', x + 30, y + 54, pop(t, T.ver - .3, .45), false, 32);
  [x, y] = mapAt(M, 'gattinara', s, cx, cy); pin(x, y, pop(t, S.where + .05, .45)); tag('Gattinara', x - 30, y - 100, pop(t, T.wg - .3, .45), true, 36);
  tag(TX.where, 540, 1470, pop(t, T.ses - .3, .45), true, 28); vignette(); }
function shSpanna(t) { bgPaper(t, .1); grapes(540, 700, .85 * Math.min(1.05, pop(t, S.spanna + .05, .45)), NEB, Math.sin(t) * .03, 4); const k = pop(t, T.spa - .3, .45);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('Nebbiolo = Spanna', 540, 1020, 76, { serif: true, w: 800, col: K.wine }); c.restore(); } meterH(140, 1240, 800, .9 * io(seg(t, T.spa, T.p90 + .3)), pop(t, S.spanna + .1, .45), K.wineL, [[.9, '90%']]); }
function shSoil(t) { bgPaper(t, .12); oldVolcano(540, 760, 1.2, pop(t, S.soil + .05, .45)); for (let i = 0; i < 6; i++) rock(160 + i * 150, 1080 + (i % 2) * 50, 80, i + 2, pop(t, S.soil + .1 + i * .08, .4));
  tag('porfidi vulcanici', 540, 1240, pop(t, T.por - .1, .45), true, 40); const kc = pop(t, T.m250 - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('circa 250 milioni di anni', 540, 420, 52, { serif: true, w: 800, col: K.bronze }); c.restore(); } }
function shAcid(t) { bgPaper(t, .12); const crumb = io(seg(t, T.sbr - .2, T.sab + .4)); rock(540, 620, 160 * (1 - .4 * crumb), 3, pop(t, S.acid + .05, .45));
  c.save(); c.fillStyle = '#c49a8a'; for (let i = 0; i < 90; i++) { const u = Math.min(1, crumb * 1.4 - rnd(i) * .4); if (u <= 0) continue; const px = 380 + rnd(i + 3) * 320, py = lerp(700, 960 + rnd(i + 5) * 120, u); c.beginPath(); c.arc(px, py, 4 + rnd(i) * 4, 0, 7); c.fill(); } c.restore();
  c.save(); c.globalAlpha = Math.min(1, pop(t, S.acid + .1, .45)); c.fillStyle = '#d8b8a0'; rr(140, 1000, 800, 200, 30); c.fill(); c.restore(); tag('sabbiose e acide', 540, 1100, pop(t, T.aci - .3, .45), true, 40);
  const kd = io(seg(t, T.dre - .4, T.dre + .8)); if (kd > 0) for (let i = 0; i < 4; i++) { arrowLine(260 + i * 180, 1020, 260 + i * 180, 1020 + 170 * kd, 1, '#5a9ad0', 8); } tag('drenano bene', 540, 1300, pop(t, T.dre - .2, .45), false, 34); }
function shAgeing(t) { bgPaper(t, .12); barrelS(540, 450, .72, pop(t, S.ageing + .05, .45)); monthBar(140, 780, 800, 35, 48, io(seg(t, S.ageing + .15, T.m24 + .4)), pop(t, S.ageing + .05, .45), 'Gattinara', 24); tag('24 in legno', 140 + 800 * 12 / 48, 900, pop(t, T.m24 - .2, .45), false, 30);
  monthBar(140, 1100, 800, 47, 48, io(seg(t, T.ris - .2, T.m47 + .4)), pop(t, T.ris - .4, .45), 'Riserva', 0); tag(TX.ageing, 540, 1440, pop(t, T.m47 - .2, .45), true, 30); }
function shDocg(t) { bgPaper(t, .12); bottleB(340, 1000, 1.45, pop(t, S.docg + .05, .45), { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  const kb = pop(t, S.docg + .05, .45); if (kb > 0) { c.save(); c.translate(340, 1000); const z = 1.45 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Gattinara', 0, 56, 24, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 760, .6, pop(t, T.y90 - .5, .45), '1990', ''); stamp('DOCG', 780, 1160, pop(t, T.y90 - .2, .4), -.1); }
function shSize(t) { bgPaper(t, .12); const s0 = 62, g = 12, x0 = 540 - (10 * s0 + 9 * g) / 2, y0 = 520;
  for (let i = 0; i < 100; i++) { const k = pop(t, S.size + .05 + i * .02, .3); if (k <= 0) continue; const x = x0 + (i % 10) * (s0 + g), y = y0 + Math.floor(i / 10) * (s0 + g); c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = i % 2 ? '#9db06a' : '#93a862'; rr(x, y, s0, s0, 8); c.fill(); c.restore(); }
  const kc = pop(t, T.h100 - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(540, 1350, 120); txt('100', 540, 1335, 80, { serif: true, w: 800, col: K.wine }); txt('ettari circa', 540, 1395, 26, { w: 800, col: K.bronze }); c.restore(); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#18121e'); g.addColorStop(1, '#30202e'); c.fillStyle = g; c.fillRect(0, 0, W, H); oldVolcano(540, 1250, 1.4, 1, true);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, '#a83a4a', '#5a1424', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.spanna - .05, shSpanna, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.acid - .05, shAcid, 0, 1], [S.ageing - .05, shAgeing, 0, 1],
  [S.docg - .05, shDocg, 0, 1], [S.size - .05, shSize, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
