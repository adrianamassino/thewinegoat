/* Reel "Alto Adige: mountain wine in two languages" (Dec 2026) — uses kit.js, uses art.js. Alto Adige (Südtirol), among the Alps on the border
   with Austria, one of Italy's most northerly wine areas: Italian and German are spoken; about 5,600 ha of vines, 98% of the wine is DOC;
   vineyards from 200 m up to about 1,000 m; the Alps shelter it from the cold north and it has about 300 days of sunshine a year; 64% of the
   wine is white; typical reds Schiava and Lagrein (Decanter, Dec 2026). Map from Natural Earth (public domain); everything else is drawn
   (no emblems, no coats of arms, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'lang', 'size', 'altitude', 'sun', 'white', 'reds', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/altoadigemap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.ALTOADIGEMAP); };
const T = {
  alp: wordT(LI('hook'), 'alpi', .1), aus: wordT(LI('hook'), 'laustria', .35), nor: wordT(LI('hook'), 'nord', .7), aa: wordT(LI('hook'), 'adige', .97),
  ita: wordT(LI('lang'), 'italiano', .3), ted: wordT(LI('lang'), 'tedesco', .45), sud: wordT(LI('lang'), 'südtirol', .95),
  ha: wordT(LI('size'), '5600', .3), p98: wordT(LI('size'), '98', .75), doc: wordT(LI('size'), 'doc', .95),
  m200: wordT(LI('altitude'), '200', .2), km: wordT(LI('altitude'), 'chilometro', .75),
  ven: wordT(LI('sun'), 'venti', .3), nor2: wordT(LI('sun'), 'nord', .5), g300: wordT(LI('sun'), '300', .7),
  p64: wordT(LI('white'), '64', .2), bia: wordT(LI('white'), 'bianco', .9),
  sch: wordT(LI('reds'), 'schiava', .7), lag: wordT(LI('reds'), 'lagrein', .95),
  p2: wordT(LI('pay'), 'lingue', .85),
};
const SCH = ['#d0607a', '#6a1a30'], LAG = ['#3a1a40', '#0a0410'], WHITE = ['#f4e6a2', '#d8c060'], RED = ['#8e1c34', '#3c0616'];
const ALPS = [[300, 250], [380, 200], [470, 170], [560, 160], [650, 175], [740, 215], [820, 260]];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function peak(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
  c.fillStyle = '#8a8a9a'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -90); c.lineTo(60, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#6e6e80'; c.beginPath(); c.moveTo(0, -90); c.lineTo(60, 0); c.lineTo(14, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-20, -60); c.lineTo(0, -90); c.lineTo(20, -60); c.lineTo(7, -64); c.lineTo(0, -55); c.lineTo(-7, -64); c.closePath(); c.fill(); c.restore(); }
function signpost(x, y, k, k2) {   // a plain road sign with the two names of the region
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a5a48'; c.fillRect(-10, 0, 20, 420); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#fbf6ea'; rr(-300, -60, 600, 240, 22); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.wine; c.lineWidth = 8; rr(-284, -44, 568, 208, 14); c.stroke();
  txt('Alto Adige', 0, 20, 70, { serif: true, w: 800, col: K.ink }); if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); txt('Südtirol', 0, 110, 70, { serif: true, w: 800, col: K.wine }); c.restore(); } c.restore(); }
function speechBubble(x, y, text, k, dark) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = dark ? K.wine : K.foam; rr(-170, -60, 340, 120, 50); c.fill(); c.beginPath(); c.moveTo(-40, 56); c.lineTo(-70, 110); c.lineTo(10, 56); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  txt(text, 0, 4, 44, { w: 800, col: dark ? K.foam : K.bronze }); c.restore(); }
function slope(t, kr) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c9d8e2'); g.addColorStop(.6, '#f1e4c8'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#9aa4b4'; c.beginPath(); c.moveTo(-20, 700); [[150, 420], [300, 560], [450, 380], [620, 520], [780, 360], [960, 500], [1100, 420]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill();
  const hill = () => { c.beginPath(); c.moveTo(-20, 1420); c.bezierCurveTo(300, 1380, 560, 1100, 800, 760); c.bezierCurveTo(900, 640, 1000, 600, 1100, 590); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); };
  c.fillStyle = '#b39264'; hill(); c.fill(); c.save(); hill(); c.clip(); const top = lerp(1420, 640, Math.min(1, kr)); c.fillStyle = '#8fa862'; c.fillRect(-20, top, W + 40, H);
  c.strokeStyle = 'rgba(40,70,24,.75)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([3, 14]); for (let yy = 1420; yy > top; yy -= 26) { c.beginPath(); c.moveTo(-20, yy); c.lineTo(W + 20, yy - 40); c.stroke(); } c.setLineDash([]); c.restore();
  c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 1430); c.lineTo(110, 600); c.stroke(); for (let i = 0; i <= 10; i++) { const yy = lerp(1430, 600, i / 10); c.beginPath(); c.moveTo(96, yy); c.lineTo(124, yy); c.stroke(); } }
function shield(t, kw, ks) {   // the Alps across the top, cold winds from the north hitting them, the sunny valley below
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfd2e0'); g.addColorStop(.5, '#f2e6cc'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#8a8a9a'; c.beginPath(); c.moveTo(-20, 760); [[100, 520], [220, 640], [360, 470], [500, 610], [640, 450], [800, 600], [940, 480], [1100, 620]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 780); c.lineTo(-20, 780); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; [[360, 470], [640, 450], [940, 480], [100, 520]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 40, b + 50); c.lineTo(a, b); c.lineTo(a + 40, b + 50); c.closePath(); c.fill(); });
  c.fillStyle = '#9cb06a'; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(-20, 800); c.bezierCurveTo(300, 900, 780, 900, 1100, 800); c.lineTo(1100, 1500); c.closePath(); c.fill();
  if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); c.strokeStyle = '#4f86c0'; c.lineWidth = 10; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = 180 + i * 240, l = 150 * Math.min(1, kw); c.beginPath(); c.moveTo(x, 200); c.lineTo(x, 200 + l); c.stroke();
    c.beginPath(); c.moveTo(x - 30, 330); c.lineTo(x + 30, 390); c.moveTo(x + 30, 330); c.lineTo(x - 30, 390); c.strokeStyle = '#b3262e'; c.lineWidth = 8; if (kw > .8) c.stroke(); c.strokeStyle = '#4f86c0'; c.lineWidth = 10; } c.restore(); }
  if (ks > 0) { c.save(); c.translate(540, 1080); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 80, t); c.restore(); } }
function nightAlps(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 380, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#1c2032'; c.beginPath(); c.moveTo(-20, 1000); [[100, 640], [240, 780], [380, 560], [520, 740], [680, 580], [840, 760], [980, 620], [1100, 720]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1010); c.lineTo(-20, 1010); c.closePath(); c.fill();
  c.fillStyle = 'rgba(230,235,245,.35)'; [[380, 560], [680, 580], [100, 640]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 36, b + 44); c.lineTo(a, b); c.lineTo(a + 36, b + 44); c.closePath(); c.fill(); });
  c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1000); c.bezierCurveTo(300, 1080, 780, 1080, 1100, 1000); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1060); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!AM) return; const M = AM.aa, [cx, cy, s] = camEase([[0, 480, 400, 1.3], [T.aus - .5, 487, 330, 1.9]], t), ka = io(seg(t, T.aa - .5, T.aa + .2));
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#8a6a3a', 2], ['DEU', K.land2, '#8a6a3a', 2], ['AUT', K.land2, '#8a6a3a', 2.5], ['ITA', K.land, '#8a6a3a', 2.5], ['ITA/Trento', null, 'rgba(122,83,32,.4)', 1.5],
    ['ITA/Bozen', `rgba(140,42,79,${.06 + .38 * ka})`, `rgba(122,83,32,${.4 + .5 * ka})`, 2.5], ['lake:Lago di Garda', '#9cc3dc', '#6a9ab8', 1.2]]);
  ALPS.forEach(([ax, ay], i) => { const [x, y] = atMap(ax, ay, s, cx, cy); peak(x, y, .7, pop(t, T.alp - .3 + i * .06, .35)); });
  let [x, y] = mapAt(M, 'aut', s, cx, cy); tag('Austria', x, y, pop(t, T.aus - .2, .45), false, 36); const kn = pop(t, T.nor - .4, .45); [x, y] = mapAt(M, 'aa', s, cx, cy);
  if (kn > 0) { arrowLine(x + 260, y + 120, x + 260, y - 120, kn, '#fffaf0', 22); arrowLine(x + 260, y + 120, x + 260, y - 120, kn, K.wine, 12); tag('nord', x + 260, y + 170, kn, false, 30); }
  tag('Alto Adige', x - 30, y + 40, pop(t, T.aa - .35, .45), true, 44); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shLang(t) { bgPaper(t, .12); signpost(540, 900, pop(t, S.lang + .05, .45), io(seg(t, T.sud - .4, T.sud))); speechBubble(300, 520, 'italiano', pop(t, S.lang + .1, .45), true); speechBubble(780, 520, 'tedesco', pop(t, T.ted - .2, .45), false); }
function shSize(t) { bgPaper(t, .12); const kn = pop(t, S.size + .05, .45); if (kn > 0) { c.save(); c.translate(540, 440); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 5.600 ettari', 0, 0, 110, { serif: true, w: 800, col: K.wine }); c.restore(); }
  pie(540, 860, 210, .98 * io(seg(t, T.p98 - .6, T.p98 + .05)), pop(t, T.p98 - .8, .45), K.wine); stamp('DOC', 540, 1180, pop(t, T.doc - .25, .4), -.08); tag('98% DOC', 840, 640, pop(t, T.p98, .45), true, 34); }
function shAltitude(t) { slope(t, io(seg(t, S.altitude + .05, T.km))); tag('200 m', 230, 1420, pop(t, T.m200 - .2, .45), true, 34); tag('≈ 1 km', 230, 620, pop(t, T.km - .25, .45), true, 34); }
function shSun(t) { shield(t, io(seg(t, T.ven - .3, T.nor2 + .2)), pop(t, T.g300 - .4, .45)); tag('venti freddi del nord', 540, 140 + 120, pop(t, T.ven - .1, .45), false, 30); tag('Alpi', 540, 820, pop(t, S.sun + .05, .45), true, 36);
  tag('≈ 300 giorni di sole', 540, 1300, pop(t, T.g300 - .2, .45), true, 38); }
function shWhite(t) { bgPaper(t, .12); pie(380, 820, 190, .64 * io(seg(t, S.white + .1, T.p64 + .1)), pop(t, S.white + .05, .45), '#d9b44a'); tag('64% bianco', 380, 1080, pop(t, T.p64 - .1, .45), true, 36);
  const kg = pop(t, T.bia - .3, .45); if (kg > 0) { c.save(); c.translate(800, 860); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .7, WHITE[0], WHITE[1], .5, t); c.restore(); } }
function shReds(t) { bgPaper(t, .12); tag('rossi tipici', 540, 420, pop(t, S.reds + .08, .45), true, 36);
  { const kg = pop(t, S.reds + .05, .45), u = io(seg(t, T.sch - .7, T.sch - .2)); if (kg > 0) { c.save(); c.translate(540, lerp(800, 1250, u)); const z = Math.min(kg, 1.05) * lerp(1.15, .62, u); c.scale(z, z); glass(0, 0, 1, RED[0], RED[1], .55, t); c.restore(); } }
  grapes(320, 780, 1.05 * Math.min(1.05, pop(t, T.sch - .4, .45)), SCH, -.03, 2); tag('Schiava', 320, 1030, pop(t, T.sch - .3, .45), true, 38);
  grapes(780, 780, 1.05 * Math.min(1.05, pop(t, T.lag - .4, .45)), LAG, .03, 5); tag('Lagrein', 780, 1030, pop(t, T.lag - .3, .45), true, 38); }
function shPay(t) { nightAlps(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(860, 1250, .7, WHITE[0], WHITE[1], .5, t); glass(690, 1260, .7, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.lang - .05, shLang, 0, 1], [S.size - .05, shSize, 0, 1], [S.altitude - .05, shAltitude, 0, 0], [S.sun - .05, shSun, 0, 0], [S.white - .05, shWhite, 0, 1],
  [S.reds - .05, shReds, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
