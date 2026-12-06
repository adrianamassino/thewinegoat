/* Reel "Elqui Valley: high vines under the stars" (Dec 2026) — uses kit.js, uses art.js. The Elqui Valley, in northern Chile, 500 km from
   Santiago, famous for its starry skies: at the southern edge of the Atacama Desert, with observatories on the mountaintops; in the 20th century
   farmers grew mostly Muscat to make pisco, a spirit; today there are also wine vineyards, some above 2,000 m (1,600–2,200 m); less than 100 mm of
   rain a year and very clean air; Syrah suits the thin granite soils; about 280 ha of quality vineyards (Cellar Tours: Elqui; National Geographic:
   Elqui Valley stargazing; Dec 2026). Maps from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'stars', 'pisco', 'altitude', 'rain', 'syrah', 'size', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/elquimap.js']]);
let EQ = null; KIT.after = () => { EQ = mapP(window.ELQUIMAP); };
const T = {
  nor: wordT(LI('hook'), 'nord', .05), cil: wordT(LI('hook'), 'cile', .15), km: wordT(LI('hook'), '500', .25), san: wordT(LI('hook'), 'santiago', .35), cie: wordT(LI('hook'), 'cieli', .7), elq: wordT(LI('hook'), 'elqui', .97),
  ata: wordT(LI('stars'), 'atacama', .4), oss: wordT(LI('stars'), 'osservatori', .85),
  nov: wordT(LI('pisco'), 'novecento', .1), mos: wordT(LI('pisco'), 'moscato', .45), pis: wordT(LI('pisco'), 'pisco', .75), dis: wordT(LI('pisco'), 'distillato', .95),
  vig: wordT(LI('altitude'), 'vigne', .3), m2k: wordT(LI('altitude'), '2000', .85),
  pio: wordT(LI('rain'), 'piove', .05), mm: wordT(LI('rain'), '100', .35), pul: wordT(LI('rain'), 'pulitissima', .95),
  gra: wordT(LI('syrah'), 'granito', .45), syr: wordT(LI('syrah'), 'syrah', .7),
  ha: wordT(LI('size'), '280', .8), p2: wordT(LI('pay'), 'sotto', .5),
};
const MO = ['#f0e0a0', '#c0a050'], SY = ['#3a1a40', '#0a0410'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function starSky(t, y1, a) { const g = c.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, '#060a1c'); g.addColorStop(1, '#1c2440'); c.fillStyle = g; c.fillRect(0, 0, W, y1); c.save(); c.globalAlpha = a;
  for (let i = 0; i < 120; i++) { const r = 1.2 + rnd(i + 3) * 2.4; c.fillStyle = `rgba(255,250,230,${.35 + .45 * Math.abs(Math.sin(t * 1.5 + i * 1.7))})`; c.beginPath(); c.arc(rnd(i + 11) * W, rnd(i + 29) * y1, r, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(220,210,255,.10)'; c.lineWidth = 120; c.beginPath(); c.moveTo(-50, y1 * .9); c.quadraticCurveTo(540, y1 * .1, W + 50, y1 * .35); c.stroke(); c.restore(); }
function mountainsNight(dark) { c.fillStyle = dark ? '#0e1018' : '#5a4a46'; c.beginPath(); c.moveTo(-20, 1300); [[0, 1000], [180, 820], [320, 900], [480, 740], [640, 860], [800, 760], [960, 880], [1100, 840]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1300); c.closePath(); c.fill();
  c.fillStyle = dark ? '#0a0c12' : '#7a6458'; c.fillRect(0, 1240, W, H - 1240); }
function dome(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8eaf0'; c.fillRect(-40, -40, 80, 40); c.beginPath(); c.arc(0, -40, 40, Math.PI, 0); c.fill(); c.fillStyle = '#3a3e4a'; c.fillRect(-6, -80, 12, 40); c.restore(); }
function still(x, y, s, k, t) {   // a copper pot still: the pisco is distilled
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#9a4a22'); g.addColorStop(.5, '#e08a4a'); g.addColorStop(1, '#8a3a1a');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 120, 110, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.beginPath(); c.moveTo(-40, -100); c.lineTo(-24, -200); c.lineTo(24, -200); c.lineTo(40, -100); c.closePath(); c.fill(); c.strokeStyle = '#b8643a'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -200); c.quadraticCurveTo(120, -260, 220, -120); c.lineTo(220, 40); c.stroke(); c.fillStyle = '#4a3a2a'; c.fillRect(-90, 100, 180, 40); c.fillStyle = `rgba(255,160,60,${.6 + .3 * Math.sin(t * 8)})`; c.beginPath(); c.ellipse(0, 150, 60, 16, 0, 0, 7); c.fill(); c.restore(); }
function rainBox(x, y, s, k, level) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = 'rgba(255,250,240,.95)'; rr(-50, -150, 100, 220, 18); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#5f9cc6'; const h = 200 * level; rr(-40, 60 - h, 80, h, 10); c.fill(); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 40 - i * 34; c.beginPath(); c.moveTo(-48, yy); c.lineTo(-30, yy); c.stroke(); } c.restore(); }
function granite(x, y, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#cdbdb4'; rr(x - w / 2, y - h / 2, w, h, 24); c.fill(); c.save(); rr(x - w / 2, y - h / 2, w, h, 24); c.clip();
  [['#2c2a2a', 90, 4], ['#fbf8f2', 80, 5], ['#d79a92', 60, 6]].forEach(([col, n, r], j) => { c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.ellipse(x - w / 2 + rnd(i * 3 + j * 101) * w, y - h / 2 + rnd(i * 7 + j * 53) * h, r, r * .7, 0, 0, 7); c.fill(); } }); c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!EQ) return; const M = EQ.sa, [ex, ey] = M.pt.elqui, [cx, cy, s] = camEase([[0, 560, 600, 1.6], [T.km - .4, ex, ey + 50, 3.6]], t), kc = io(seg(t, T.cil - .3, T.cil + .4)), kn = io(seg(t, T.cie - .4, T.cie + .6));
  drawMap(M, s, cx, cy, [['ARG', K.land2, '#8a6a3a', 2], ['PER', K.land2, '#8a6a3a', 2], ['BOL', K.land2, '#8a6a3a', 2], ['BRA', K.land2, '#8a6a3a', 2], ['PRY', K.land2, '#8a6a3a', 2], ['URY', K.land2, '#8a6a3a', 2], ['CHL', `rgba(184,134,43,${.25 + .45 * kc})`, '#7a5320', 3]]);
  if (kn > 0) { c.save(); c.globalAlpha = .82 * kn; c.fillStyle = '#0a1026'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.globalAlpha = kn; for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,250,230,${.4 + .4 * Math.abs(Math.sin(t * 1.5 + i * 1.7))})`; c.beginPath(); c.arc(rnd(i + 11) * W, rnd(i + 29) * H, 1.4 + rnd(i) * 2.2, 0, 7); c.fill(); } c.restore(); }
  let [x, y] = mapAt(M, 'santiago', s, cx, cy); disc(x, y, 16 * pop(t, T.san - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Santiago', x + 120, y + 30, pop(t, T.san - .2, .45), true, 34);
  const [qx, qy] = mapAt(M, 'elqui', s, cx, cy), ka = io(seg(t, T.km - .3, T.km + .5)); if (ka > 0) { arrowLine(x, y - 20, lerp(x, qx, ka), lerp(y - 20, qy + 20, ka), 1, '#fffaf0', 26); arrowLine(x, y - 20, lerp(x, qx, ka), lerp(y - 20, qy + 20, ka), 1, K.wine, 13); }
  tag('500 km', x + 140, (y + qy) / 2, pop(t, T.km - .1, .45), true, 34); pin(qx, qy, pop(t, T.elq - .45, .45)); tag('Valle di Elqui', qx + 40, qy - 140, pop(t, T.elq - .35, .45), true, 44);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shStars(t) { starSky(t, 1240, 1); mountainsNight(true); [[180, 822, .9], [480, 742, 1.1], [800, 762, 1.0]].forEach(([x, y, z], i) => dome(x, y, z, pop(t, T.oss - .5 + i * .12, .45))); c.fillStyle = '#c8a070'; c.fillRect(0, 1240, W, H - 1240);
  tag('deserto di Atacama', 540, 1350, pop(t, T.ata - .2, .45), true, 34); tag('osservatori astronomici', 540, 600, pop(t, T.oss - .2, .45), true, 32); tag('cieli limpidissimi', 540, 420, pop(t, S.stars + .1, .45), false, 32); }
function shPisco(t) { bgPaper(t, .12); grapes(300, 800, 1.1 * Math.min(1.05, pop(t, S.pisco + .1, .45)), MO, -.03, 3); tag('Moscato', 300, 1060, pop(t, T.mos - .2, .45), true, 38); calendarPage(540, 430, .36, pop(t, T.nov - .35, .45), 'XX sec.', 'Novecento');
  still(760, 900, .9, pop(t, T.pis - .5, .45), t); tag('pisco, un distillato', 760, 1140, pop(t, T.dis - .3, .45), true, 32); }
function shAltitude(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#9ec4e8'); g.addColorStop(1, '#eaf0f2'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#a8826a'; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(-20, 900); c.lineTo(300, 560); c.lineTo(560, 760); c.lineTo(860, 520); c.lineTo(1100, 700); c.lineTo(1100, 1500); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(860, 520); c.lineTo(800, 580); c.lineTo(840, 572); c.lineTo(860, 600); c.lineTo(890, 570); c.lineTo(930, 568); c.closePath(); c.fill(); const kv = pop(t, S.altitude + .05, .45);
  if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv); c.strokeStyle = '#4f6e2e'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([8, 14]); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(120 + i * 30, 880 - i * 50); c.lineTo(420 + i * 20, 900 - i * 40); c.stroke(); } c.setLineDash([]); c.restore(); }
  c.fillStyle = '#c8a070'; c.fillRect(0, 1500, W, H - 1500); tag('vigne da vino', 330, 1000, pop(t, T.vig - .2, .45), true, 34); tag('> 2.000 m', 300, 520, pop(t, T.m2k - .3, .45), true, 40); }
function shRain(t) { bgPaper(t, .12); { const kd = pop(t, S.rain + .05, .45); if (kd > 0) disc(300, 720, 220 * Math.min(kd, 1.05), { bg: '#b9d0e0', ring: '#5f8fb0' }); } rainBox(300, 760, 1.1, pop(t, S.rain + .1, .45), .06); tag('< 100 mm l’anno', 300, 960, pop(t, T.mm - .3, .45), true, 32); const ks = pop(t, T.pul - .5, .45);
  if (ks > 0) { c.save(); c.translate(780, 700); const z = Math.min(ks, 1.05) * 1.4; c.scale(z, z); sun(0, 0, 60, t); c.restore(); } tag('aria pulitissima', 780, 960, pop(t, T.pul - .3, .45), true, 32); }
function shSyrah(t) { bgPaper(t, .12); granite(540, 1250, 860, 240, pop(t, S.syrah + .05, .45)); tag('suoli sottili di granito', 540, 1420, pop(t, T.gra - .2, .45), true, 32); grapes(540, 800, 1.2 * Math.min(1.05, pop(t, T.syr - .5, .45)), SY, -.03, 4); tag('Syrah', 540, 1060, pop(t, T.syr - .3, .45), true, 42); }
function shSize(t) { starSky(t, 1000, .6); mountainsNight(false); const kp = pop(t, S.size + .05, .45); if (kp > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.92 * Math.min(1, kp)})`; rr(140, 380, 800, 300, 40); c.fill(); c.restore(); }
  const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.translate(540, 500); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 280 ettari', 0, 0, 96, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('vigne di qualità', 540, 610, pop(t, T.ha + .1, .45), false, 32); }
function shPay(t) { starSky(t, 1240, 1); mountainsNight(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1300, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.stars - .05, shStars, 1, 0], [S.pisco - .05, shPisco, 0, 1], [S.altitude - .05, shAltitude, 0, 0], [S.rain - .05, shRain, 0, 1], [S.syrah - .05, shSyrah, 0, 1],
  [S.size - .05, shSize, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
