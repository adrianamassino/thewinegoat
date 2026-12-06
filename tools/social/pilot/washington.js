/* Reel "Washington: the wine of the Northwest" (Dec 2026) — uses kit.js, uses art.js. Washington State is the second-largest wine region of
   the United States, after California; the Olympic and Cascade mountains keep the wet weather of the Pacific out of the Columbia Valley, which
   gets 6–8 inches (about 150–200 mm) of rain a year; the soils are loess, wind-deposited sand and silt from the ice-age (Missoula) flood deposits,
   floods that came several times between 15,000 and 13,000 years ago; up to 17 hours of sunlight a day in the growing season; day-night swings of
   35–47 °F (about 20–26 °C); main grapes Cabernet Sauvignon, Chardonnay, Merlot, Riesling and Syrah; 1,000+ wineries, ninety percent small,
   family-owned (Washington State Wine Commission: Fast facts; Washington Wine 101, Sept 2025; Dec 2026). Maps from Natural Earth (public domain);
   the mountains are drawn as symbols; no emblems, no flags, no producer names. */
'use strict';
kitScenes(['hook', 'rain', 'floods', 'light', 'grapes', 'wineries', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/washingtonmap.js']]);
let WM = null; KIT.after = () => { WM = mapP(window.WASHINGTONMAP); };
const T = {
  cal: wordT(LI('hook'), 'california', .1), gra: wordT(LI('hook'), 'grande', .5), was: wordT(LI('hook'), 'washington', .97),
  mon: wordT(LI('rain'), 'montagne', .08), pio: wordT(LI('rain'), 'piogge', .2), pac: wordT(LI('rain'), 'pacifico', .3), col: wordT(LI('rain'), 'columbia', .45), mm: wordT(LI('rain'), '150200', .65),
  suo: wordT(LI('floods'), 'suoli', .05), sab: wordT(LI('floods'), 'sabbia', .15), all: wordT(LI('floods'), 'alluvioni', .5), gla: wordT(LI('floods'), 'glaciale', .65), y15: wordT(LI('floods'), '15000', .8),
  h17: wordT(LI('light'), '17', .15), luc: wordT(LI('light'), 'luce', .3), not: wordT(LI('light'), 'notte', .55), g20: wordT(LI('light'), '20', .8),
  cab: wordT(LI('grapes'), 'cabernet', .35), cha: wordT(LI('grapes'), 'chardonnay', .55), mer: wordT(LI('grapes'), 'merlot', .7), rie: wordT(LI('grapes'), 'riesling', .82), syr: wordT(LI('grapes'), 'syrah', .97),
  mil: wordT(LI('wineries'), 'mille', .3), nov: wordT(LI('wineries'), 'nove', .5), fam: wordT(LI('wineries'), 'famiglia', .95),
  p2: wordT(LI('pay'), 'tanto', .4),
};
const CS = ['#3a1a3a', '#14060e'], CHW = ['#f0d890', '#c09838'], MER = ['#5a1a40', '#24061a'], RIE = ['#e0e6a0', '#a0a848'], SYR = ['#2a1438', '#0e0414'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function peak(x, y, h, k) { if (k <= 0) return; const z = Math.min(k, 1.05); c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#7d6a5a'; c.beginPath(); c.moveTo(-h * .75, 0); c.lineTo(0, -h); c.lineTo(h * .75, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-h * .26, -h * .65); c.lineTo(0, -h); c.lineTo(h * .26, -h * .65); c.lineTo(h * .1, -h * .72); c.lineTo(0, -h * .62); c.lineTo(-h * .1, -h * .72); c.closePath(); c.fill(); c.restore(); }
function rainCloud(x, y, s, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7a8a9a'; [[-60, 0, 60], [0, -24, 74], [66, 0, 56], [10, 18, 64]].forEach(([a, b, r]) => { c.beginPath(); c.arc(x + a * s, y + b * s, r * s, 0, 7); c.fill(); });
  c.strokeStyle = '#4a7aa6'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const dx = (i - 4) * 18 * s, ph = ((t * 1.6 + rnd(i) ) % 1), yy = y + 60 * s + ph * 150 * s; c.beginPath(); c.moveTo(x + dx, yy); c.lineTo(x + dx - 8 * s, yy + 26 * s); c.stroke(); } c.restore(); }
function steppe(t, dark, vines) {   // the dry hills east of the mountains: bare brown slopes, sagebrush, and a green patch of irrigated vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#cfe0ee'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[860, 120, dark ? '#1c1814' : '#c8a878', 1], [1000, 150, dark ? '#16120e' : '#b89464', 3]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 240 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.fillStyle = dark ? '#100c0a' : '#a8845a'; c.fillRect(0, 1120, W, H - 1120); if (!dark) for (let i = 0; i < 30; i++) { c.fillStyle = '#8a9a6a'; c.beginPath(); c.ellipse(rnd(i + 11) * W, 1000 + rnd(i + 21) * 120, 16, 9, 0, 0, 7); c.fill(); }
  if (vines) { c.save(); c.strokeStyle = dark ? '#0a120a' : '#4f7a2a'; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const y = 1150 + i * 46, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore(); } }
function floodScene(t, kw, kl) {   // a section of the ground: a huge wall of water passes, and leaves layers of sand and silt behind
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#cfdce6'); g.addColorStop(1, '#eef0e8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#c8bca0'; c.beginPath(); c.moveTo(-20, 920); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, 860 - 50 * (.5 + .5 * Math.sin(x / 210 + 1))); c.lineTo(W + 20, 920); c.closePath(); c.fill(); c.fillStyle = '#5a5048'; c.fillRect(0, 1300, W, H - 1300);
  const n = Math.round(6 * Math.min(1, kl)); for (let i = 0; i < n; i++) { const y = 1300 - (i + 1) * 66, sand = i % 2 === 0; c.fillStyle = sand ? '#d8c49a' : '#a89a80'; c.beginPath(); c.moveTo(0, y + 66); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + 8 * Math.sin(x / 90 + i)); c.lineTo(W, y + 66); c.closePath(); c.fill();
    if (sand) for (let j = 0; j < 60; j++) { c.fillStyle = j % 2 ? 'rgba(120,96,60,.5)' : 'rgba(255,248,230,.7)'; c.beginPath(); c.arc(rnd(i * 97 + j) * W, y + 16 + rnd(i * 53 + j) * 44, 3.5, 0, 7); c.fill(); } }
  if (kw > 0 && kw < 1) { const x = lerp(-700, 1500, kw); c.save(); const wg = c.createLinearGradient(x - 600, 0, x, 0); wg.addColorStop(0, 'rgba(70,120,160,.9)'); wg.addColorStop(1, 'rgba(120,170,200,.95)'); c.fillStyle = wg;
    c.beginPath(); c.moveTo(x - 900, 1300); c.lineTo(x - 900, 600); c.quadraticCurveTo(x - 300, 540, x - 40, 680); c.quadraticCurveTo(x + 80, 760, x + 20, 880); c.quadraticCurveTo(x + 120, 1080, x + 60, 1300); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 10; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x - 600 + i * 90, 680 + i * 30); c.quadraticCurveTo(x - 520 + i * 90, 640 + i * 30, x - 440 + i * 90, 680 + i * 30); c.stroke(); } c.restore(); } }
function house(x, y, s, k, col, big) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; if (big) { c.fillRect(-60, -70, 120, 70); c.fillRect(-60, -110, 40, 40); } else { c.beginPath(); c.moveTo(-34, 0); c.lineTo(-34, -40); c.lineTo(0, -66); c.lineTo(34, -40); c.lineTo(34, 0); c.closePath(); c.fill(); }
  c.fillStyle = K.foam; rr(-10, -26, 20, 26, 4); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!WM) return; const M = WM.us, [ux, uy] = M.pt.ca, [wx, wy] = M.pt.wa, [cx, cy, s] = camEase([[0, (ux + wx) / 2 + 40, (uy + wy) / 2, 2.2], [T.gra, wx, wy + 20, 4.6]], t), kc = io(seg(t, T.cal - .3, T.cal + .3)), kw = io(seg(t, T.was - .6, T.was + .2));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['USA', '#ecd6a4', '#6a4518', 3], ['USA/California', `rgba(233,192,108,${.3 + .6 * kc})`, '#6a4518', 3], ['USA/Oregon', '#ecd6a4', '#6a4518', 2], ['USA/Idaho', '#ecd6a4', '#6a4518', 2], ['USA/Washington', `rgba(140,42,79,${.15 + .65 * kw})`, `rgba(94,18,48,${.4 + .6 * kw})`, 3]]);
  let [x, y] = mapAt(M, 'ca', s, cx, cy); medal(Math.min(x + 40, 900), Math.min(y - 60, 1380), .55, pop(t, T.cal - .2, .45), '1'); tag('California', Math.max(200, Math.min(x + 40, 880)), Math.min(y + 80, 1440), pop(t, T.cal - .15, .45), false, 36);
  [x, y] = mapAt(M, 'wa', s, cx, cy); medal(Math.max(160, Math.min(x + 200, 900)), Math.max(640, y - 40), .55, pop(t, T.was - .4, .45), '2'); tag('Washington', Math.max(220, Math.min(x, 860)), Math.min(y + 150, 1440), pop(t, T.was - .3, .45), true, 44);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shRain(t) { sea(false); if (!WM) return; const M = WM.wa, [mx, my] = M.pt.mid, s = 1.3, cx = mx, cy = my;
  drawMap(M, s, cx, cy, [['CAN', K.land2, '#8a6a3a', 2], ['USA', K.land2, '#8a6a3a', 2], ['USA/Oregon', K.land2, '#8a6a3a', 2], ['USA/Idaho', K.land2, '#8a6a3a', 2], ['USA/Washington', '#ecd6a4', '#6a4518', 3]]);
  riverMap(M, s, cx, cy, ['Columbia', 'Snake'], 6); ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); peak(x, y + 40, 90, pop(t, S.rain + .02 + i * .05, .4)); });
  const kr = pop(t, T.pio - .3, .45); [[0, 0], [-90, 220], [-40, 440]].forEach(([dx, dy], i) => { const [x, y] = mapAt(M, 'pac', s, cx, cy); rainCloud(x + 160 + dx, y - 260 + dy, .7, kr, t + i * .3); });
  let [x, y] = mapAt(M, 'pac', s, cx, cy); tag('Pacifico', Math.max(160, x + 60), y + 380, pop(t, T.pac - .2, .45), false, 32); tag('montagne', 520, 520, pop(t, T.mon - .1, .45), false, 30);
  [x, y] = mapAt(M, 'cv', s, cx, cy); sun(x + 120, y - 220, 50 * Math.min(1.05, pop(t, T.col - .3, .45)), t); tag('Columbia Valley', x, y + 40, pop(t, T.col - .2, .45), true, 36);
  bigCard(Math.min(x, 700), y + 170, 620, 120, pop(t, T.mm - .45, .45), K.wine); c.save(); c.translate(Math.min(x, 700), y + 170); const zm = Math.min(pop(t, T.mm - .35, .45), 1.05); if (zm > 0) { c.scale(zm, zm); fitTxt('150–200 mm l’anno', 0, 0, 50, 560, { serif: true, w: 800, col: K.foam }); } c.restore(); vignette(); }
function iceCap(k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#e8f2f8'; c.strokeStyle = '#9ac0d8'; c.lineWidth = 6; c.beginPath(); c.moveTo(-20, 560); c.lineTo(120, 520); c.lineTo(200, 560); c.lineTo(300, 530); c.lineTo(400, 600); c.lineTo(380, 760); c.lineTo(-20, 800); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = '#b8d4e6'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 620); c.lineTo(160, 700); c.moveTo(220, 600); c.lineTo(300, 690); c.stroke(); c.restore(); }
function grainLens(x, y, r, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = '#e6d6b0'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 46; i++) { c.fillStyle = ['#c8a878', '#a88a5a', '#e8dcc0', '#8a7a68'][i % 4]; c.beginPath(); c.ellipse(x - r + rnd(i * 7 + 1) * 2 * r, y - r + rnd(i * 7 + 2) * 2 * r, 10 + rnd(i) * 10, 8 + rnd(i + 3) * 8, rnd(i + 5) * 3, 0, 7); c.fill(); } c.restore(); c.restore(); magnifier(x, y, r, k); }
function shFloods(t) { floodScene(t, io(seg(t, T.all - .8, T.all + 2.2)), 1); grainLens(820, 600, 150, pop(t, S.floods + .05, .45) * (1 - io(seg(t, T.y15 - .8, T.y15 - .4)))); iceCap(pop(t, T.gla - .5, .5)); tag('era glaciale', 200, 860, pop(t, T.gla - .3, .45), false, 30); tag('alluvioni dell’era glaciale', 540, 420, pop(t, T.all - .2, .45), true, 34);
  tag('sabbia', 300, 1267, pop(t, T.sab - .2, .45), false, 30); tag('limo', 760, 1201, pop(t, T.sab, .45), false, 30); calendarPage(830, 620, .4, pop(t, T.y15 - .4, .45), '15.000', 'anni fa'); bigCard(540, 1420, 760, 110, pop(t, T.y15 - .3, .45)); bigNum('da 15.000 a 13.000 anni fa', 540, 1420, 46, pop(t, T.y15 - .2, .45)); }
function shLight(t) { steppe(t, false, true); sun(300, 520, 90 * Math.min(1.05, pop(t, S.light + .03, .45)), t); bigCard(700, 520, 420, 170, pop(t, T.h17 - .45, .45)); bigNum('17 ore', 700, 520, 84, pop(t, T.h17 - .35, .45)); tag('di luce al giorno', 700, 650, pop(t, T.luc - .2, .45), false, 30);
  thermoM(380, 1040, .7, pop(t, T.not - .5, .45), .85, '#d0302a'); moon(700, 860, 40 * Math.min(1, pop(t, T.not - .4, .45))); thermoM(700, 1040, .7, pop(t, T.not - .4, .45), .25 + .55 * (1 - io(seg(t, T.not, T.g20))), '#4a8ac8');
  tag('> 20 °C di differenza', 540, 1440, pop(t, T.g20 - .3, .45), true, 34); }
function shGrapes(t) { bgPaper(t, .12); const kd = pop(t, S.grapes + .03, .45); if (kd > 0) disc(250, 700, 190 * Math.min(kd, 1.05), { bg: '#e3cfe6', ring: '#5a2a6a' });
  [[T.cab, 'Cabernet Sauvignon', 250, 700, CS], [T.cha, 'Chardonnay', 540, 700, CHW], [T.mer, 'Merlot', 830, 700, MER], [T.rie, 'Riesling', 390, 1110, RIE], [T.syr, 'Syrah', 690, 1110, SYR]].forEach(([tt, n, x, y, col], i) => {
    grapes(x, y, .62 * Math.min(1.05, pop(t, i ? tt - .35 : S.grapes + .1, .45)), col, (i % 2 ? .04 : -.04), i + 2); tag(n, x, y + 180, pop(t, tt - .25, .45), true, 26); }); tag('le uve principali', 540, 420, pop(t, S.grapes + .3, .45), false, 32); }
function shWineries(t) { bgPaper(t, .12); bigCard(540, 470, 820, 210, pop(t, S.wineries + .02, .45), K.wine); bigNum('più di 1.000 cantine', 540, 470, 76, pop(t, Math.min(T.mil - .35, S.wineries + .1), .45), K.foam);
  for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), q = i % 5, x = 200 + q * 170, y = 900 + r * 240, big = i === 9; house(x, y, big ? 1.6 : 1.6, pop(t, T.nov - .5 + i * .06, .35), big ? '#8a8a92' : K.wine, big); }
  tag('nove su dieci', 540, 1240, pop(t, T.nov - .1, .45), true, 34); tag('piccole aziende di famiglia', 540, 1330, pop(t, T.fam - .3, .45), false, 30); }
function shPay(t) { steppe(t, true, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .8, RED[0], RED[1], .55, t); glass(850, 1250, .75, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.rain - .05, shRain, 0, 0], [S.floods - .05, shFloods, 0, 0], [S.light - .05, shLight, 0, 0], [S.grapes - .05, shGrapes, 0, 1], [S.wineries - .05, shWineries, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
