/* Reel "Fires in the vineyard" (Dec 2026) — uses kit.js, uses art.js. Spring frost: in April the vine's new buds open and are very
   fragile; a frost of a couple of degrees below zero can kill them and much of the crop can be lost; growers light large paraffin
   candles between the rows, which warm the air by a degree or two; others spray water: as it freezes it releases heat and keeps the
   buds at about 0 °C; wind machines and even helicopters mix the air; Chablis, in Burgundy, is famous for these nights (Decanter,
   "How do winemakers prevent frost?"; Berry Bros. & Rudd, "Fighting frost"; Euronews, "In pictures: French winemakers light fires in
   vineyards", 2021). Everything is drawn. */
'use strict';
kitScenes(['hook', 'buds', 'frost', 'candles', 'heat', 'water', 'ice', 'fans', 'chablis', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp']]);
const T = {
  pri: wordT(LI('hook'), 'primavera', .25), acc: wordT(LI('hook'), 'accendono', .6), fuo: wordT(LI('hook'), 'fuochi', .97),
  apr: wordT(LI('buds'), 'aprile', .1), gem: wordT(LI('buds'), 'gemme', .7),
  gel: wordT(LI('frost'), 'gelata', .15), zer: wordT(LI('frost'), 'zero', .45), bru: wordT(LI('frost'), 'bruciarle', .55), rac: wordT(LI('frost'), 'raccolto', .97),
  ac2: wordT(LI('candles'), 'accendono', .35), can: wordT(LI('candles'), 'candele', .8),
  ari: wordT(LI('heat'), 'laria', .2), gra: wordT(LI('heat'), 'gradi', .45), sal: wordT(LI('heat'), 'salvare', .8),
  con: wordT(LI('water'), 'contrario', .4), spr: wordT(LI('water'), 'spruzzano', .6), acq: wordT(LI('water'), 'acqua', .75),
  gl: wordT(LI('ice'), 'gela', .2), cal: wordT(LI('ice'), 'calore', .4), ze2: wordT(LI('ice'), 'zero', .85),
  ven: wordT(LI('fans'), 'ventilatori', .35), eli: wordT(LI('fans'), 'elicotteri', .6), rim: wordT(LI('fans'), 'rimescolare', .85),
  cha: wordT(LI('chablis'), 'chablis', .1), fu2: wordT(LI('chablis'), 'fuochi', .7),
  p2: wordT(LI('pay'), 'salvare', .55),
};
/* ---------- drawings ---------- */
function night(t, rows = true) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1228'); g.addColorStop(.6, '#1c2446'); g.addColorStop(1, '#262038'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const a = .3 + .7 * Math.abs(Math.sin(t * (.6 + rnd(i) * 1.4) + i)); c.fillStyle = `rgba(255,250,230,${a * .75})`; c.beginPath(); c.arc(rnd(i * 3) * W, 260 + rnd(i * 5) * 620, 1.5 + rnd(i * 7) * 2.2, 0, 7); c.fill(); }
  if (rows) { c.fillStyle = '#121828'; c.beginPath(); c.moveTo(0, 1120); c.quadraticCurveTo(540, 1040, W, 1110); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); } }
const ROWS = (() => { const a = []; for (let r = 0; r < 7; r++) { const y = 1140 + r * r * 9 + r * 40, d = .35 + r * .14; for (let i = 0; i < 9 + r; i++) a.push([60 + (i + (r % 2) * .5) * (960 / (9 + r)), y, d, a.length]); } return a; })();
function flame(x, y, s, t, i) { c.save(); c.translate(x, y); c.scale(s, s); const f = 1 + .12 * Math.sin(t * 11 + i * 1.7); const g = c.createRadialGradient(0, -10, 2, 0, -10, 60); g.addColorStop(0, 'rgba(255,190,80,.55)'); g.addColorStop(1, 'rgba(255,150,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -10, 60, 0, 7); c.fill();
  c.fillStyle = '#f08a2a'; c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-16, -30 * f, 0, -48 * f); c.quadraticCurveTo(16, -30 * f, 14, 0); c.closePath(); c.fill(); c.fillStyle = '#ffd860'; c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(-8, -18 * f, 0, -28 * f); c.quadraticCurveTo(8, -18 * f, 7, 0); c.closePath(); c.fill(); c.restore(); }
function field(t, lit) {   // vine rows with candles between them; lit 0..1 how many are burning
  ROWS.forEach(([x, y, d, i]) => { c.fillStyle = '#1e2a1e'; c.beginPath(); c.arc(x, y - 20 * d, 22 * d, 0, 7); c.fill(); });
  ROWS.forEach(([x, y, d, i]) => { if (rnd(i + 3) < lit) { c.fillStyle = '#5a5a66'; rr(x + 30 * d - 10 * d, y - 6 * d, 20 * d, 18 * d, 3); c.fill(); flame(x + 30 * d, y - 6 * d, d, t, i); } }); }
function candlePot(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a929a'; rr(-70, -40, 140, 120, 12); c.fill(); c.fillStyle = '#6a727a'; c.beginPath(); c.ellipse(0, -40, 70, 18, 0, 0, 7); c.fill(); c.fillStyle = '#d8d0b8'; c.beginPath(); c.ellipse(0, -40, 56, 12, 0, 0, 7); c.fill(); c.restore(); flame(x, y - 44 * z, 2.2 * z, t, 1); }
function darkPlate() { c.save(); c.globalAlpha = .78; c.fillStyle = '#0c1228'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps light captions readable over the flames
function cane(x1, y1, x2, y2) { c.save(); c.strokeStyle = '#6b4a22'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 - 30, x2, y2); c.stroke(); c.restore(); }
function bud(x, y, s, g, frost, burnt, t) {   // a bud on the cane: g 0..1 opening into tiny leaves; frost: white crystals; burnt: browns it
  c.save(); c.translate(x, y); c.scale(s, s); const lc = burnt > 0 ? `rgb(${Math.round(lerp(122, 120, burnt))},${Math.round(lerp(176, 80, burnt))},${Math.round(lerp(74, 40, burnt))})` : '#7ab04a';
  c.fillStyle = '#8a6a3a'; c.beginPath(); c.ellipse(0, -10, 22, 30, 0, 0, 7); c.fill();
  if (g > 0) for (let i = 0; i < 3; i++) { c.save(); c.rotate((i - 1) * .7 * g); c.fillStyle = lc; c.beginPath(); c.ellipse(0, -30 - 40 * g, 18 + 22 * g, 30 + 30 * g, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,60,20,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -60 - 60 * g); c.stroke(); c.restore(); }
  if (frost > 0) { c.globalAlpha = Math.min(1, frost); for (let i = 0; i < 10; i++) snowflake(-50 + rnd(i) * 100, -120 + rnd(i + 4) * 120, 10 + rnd(i + 8) * 8, 1, '#e8f4ff'); } c.restore(); }
function sprinkler(x, y, s, k, t, on) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a828a'; rr(-8, -300, 16, 300, 6); c.fill(); c.fillStyle = '#5a626a'; rr(-24, -320, 48, 30, 8); c.fill();
  if (on > 0) { c.globalAlpha = on; c.fillStyle = '#9ac8ec'; for (let i = 0; i < 40; i++) { const ph = (t * .9 + i / 40) % 1, side = i % 2 ? 1 : -1, xx = side * ph * 300, yy = -310 - Math.sin(ph * Math.PI) * 140 + ph * 200; c.beginPath(); c.arc(xx, yy, 6, 0, 7); c.fill(); } } c.restore(); }
function iceBud(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); bud(0, 0, 1, .7, 0, 0, t); c.fillStyle = 'rgba(200,230,250,.55)'; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-90, 20); c.quadraticCurveTo(-120, -110, -40, -190); c.quadraticCurveTo(0, -230, 40, -190); c.quadraticCurveTo(120, -110, 90, 20); c.closePath(); c.fill(); c.stroke();
  [[-60, 20, 50], [-10, 20, 80], [40, 20, 56], [74, 16, 36]].forEach(([a, b, h]) => { c.beginPath(); c.moveTo(a - 12, b); c.lineTo(a, b + h); c.lineTo(a + 12, b); c.closePath(); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-50, -120, 12, 40, -.4, 0, 7); c.fill(); c.restore(); }
function windMachine(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a929a'; rr(-12, -520, 24, 520, 8); c.fill(); c.fillStyle = '#6a727a'; rr(-40, -540, 80, 50, 12); c.fill();
  c.save(); c.translate(0, -515); c.scale(Math.cos(t * 6), 1); c.fillStyle = '#c8ccd0'; c.beginPath(); c.ellipse(-130, 0, 130, 18, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(130, 0, 130, 18, 0, 0, 7); c.fill(); c.restore(); c.restore(); }
function heli(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8402a'; c.beginPath(); c.ellipse(0, 0, 110, 60, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(150,200,230,.85)'; c.beginPath(); c.ellipse(50, -10, 46, 36, 0, 0, 7); c.fill();
  c.fillStyle = '#c8402a'; c.beginPath(); c.moveTo(-90, -14); c.lineTo(-280, -30); c.lineTo(-280, 0); c.lineTo(-90, 20); c.closePath(); c.fill(); c.fillRect(-300, -60, 20, 70); c.strokeStyle = '#3a3a44'; c.lineWidth = 8; c.beginPath(); c.moveTo(-60, 70); c.lineTo(80, 70); c.moveTo(-40, 50); c.lineTo(-40, 70); c.moveTo(60, 50); c.lineTo(60, 70); c.stroke();
  c.fillStyle = '#3a3a44'; rr(-8, -86, 16, 30, 4); c.fill(); c.save(); c.translate(0, -86); c.scale(Math.cos(t * 9), 1); c.fillRect(-220, -5, 440, 10); c.restore(); c.restore(); }
function mixArrows(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 2; i++) { const a0 = t * 1.6 + i * Math.PI; c.strokeStyle = i ? '#ff9a5a' : '#8ab8e8'; c.beginPath(); c.arc(x, y, 170, a0, a0 + 2.2); c.stroke();
  const ax = x + Math.cos(a0 + 2.2) * 170, ay = y + Math.sin(a0 + 2.2) * 170, an = a0 + 2.2 + Math.PI / 2; c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(ax + Math.cos(an) * 26, ay + Math.sin(an) * 26); c.lineTo(ax + Math.cos(an + 2.5) * 22, ay + Math.sin(an + 2.5) * 22); c.lineTo(ax + Math.cos(an - 2.5) * 22, ay + Math.sin(an - 2.5) * 22); c.closePath(); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { night(t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), true, 110); field(t, io(seg(t, T.acc - .6, T.fuo + .2))); }
function shBuds(t) { bgPaper(t, .1); cane(80, 1080, 1000, 1000); [[280, 1060], [540, 1030], [800, 1010]].forEach(([x, y], i) => bud(x, y, 1.5, seg(t, S.buds + .2 + i * .25, T.gem + .3), 0, 0, t)); calendarPage(540, 620, .55, pop(t, T.apr - .3, .45), TX.april, ''); tag(TX.buds, 540, 1350, pop(t, T.gem - .3, .45), true, 46); }
function shFrost(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c8dcec'); g.addColorStop(1, '#e8eef2'); c.fillStyle = g; c.fillRect(0, 0, W, H); cane(80, 1080, 1000, 1000);
  const fr = seg(t, T.gel - .3, T.zer + .3), br = seg(t, T.bru - .3, T.rac); [[280, 1060], [540, 1030], [800, 1010]].forEach(([x, y]) => bud(x, y, 1.5, 1, fr, br, t)); thermoM(880, 620, .75, pop(t, S.frost + .05, .45), .1, '#6aa6d6'); tag(TX.m3, 600, 560, pop(t, T.zer - .3, .45), true, 46); }
function shCandles(t) { night(t); field(t, io(seg(t, S.candles - .1, S.candles + 2.6))); candlePot(540, 900, 1.3, pop(t, S.candles + .05, .45), t); tag(TX.candles, 540, 560, pop(t, T.can - .3, .45), true, 46);  darkPlate(); }
function shHeat(t) { night(t); field(t, 1); const wk = seg(t, T.ari - .4, T.gra + .4); if (wk > 0) { const g = c.createRadialGradient(540, 1450, 60, 540, 1450, 760); g.addColorStop(0, `rgba(255,150,60,${.3 * wk})`); g.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = g; c.fillRect(0, 600, W, 1320); }
  thermoM(540, 760, .8, pop(t, S.heat + .05, .45), .12 + .18 * io(wk), '#e08a3a'); tag(TX.c12, 540, 470, pop(t, T.gra - .3, .45), true, 50);  darkPlate(); }
function shWater(t) { night(t); field(t, 0); sprinkler(330, 1200, 1, pop(t, S.water + .05, .45), t, seg(t, T.spr - .3, T.acq + .2)); sprinkler(780, 1240, .85, pop(t, S.water + .25, .45), t, seg(t, T.spr - .1, T.acq + .4)); tag(TX.water, 540, 520, pop(t, T.acq - .3, .45), true, 50); }
function shIce(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c8dcec'); g.addColorStop(1, '#e8eef2'); c.fillStyle = g; c.fillRect(0, 0, W, H); iceBud(420, 1180, 1.6, pop(t, S.ice + .05, .45), t); thermoM(860, 980, .85, pop(t, T.cal - .4, .45), .3, '#6aa6d6');
  tag(TX.ice, 540, 520, pop(t, T.ze2 - .4, .45), true, 46); const hk = seg(t, T.cal - .3, T.cal + .6); if (hk > 0) { c.save(); c.globalAlpha = hk * (1 - hk); c.strokeStyle = '#ff9a5a'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(420, 1000, 120 + i * 50 + hk * 60, -2.5, -.6); c.stroke(); } c.restore(); } }
function shFans(t) { night(t); field(t, .5); windMachine(300, 1240, 1.1, pop(t, T.ven - .5, .45), t); tag(TX.fans, 300, 1300 + 40, pop(t, T.ven - .3, .45), true, 40); heli(lerp(1300, 760, io(seg(t, T.eli - .9, T.eli + .2))), 620, .9, pop(t, T.eli - .9, .45), t);
  tag(TX.heli, 760, 800, pop(t, T.eli - .1, .45), true, 40); mixArrows(560, 960, seg(t, T.rim - .5, T.rim + .3), t);  darkPlate(); }
function shChablis(t) { night(t); field(t, 1); tag(TX.chablis, 540, 560, pop(t, T.cha - .2, .45), true, 50); const sk = seg(t, T.fu2 - .4, T.fu2 + .8); if (sk > 0) for (let i = 0; i < 6; i++) sparkle(150 + rnd(i) * 780, 1150 + rnd(i + 4) * 280, (sk + i / 6) % 1, 8, 40, '#ffb85a');  darkPlate(); }
function shPay(t) { night(t); field(t, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5);  darkPlate(); }
SH = [[0, shHook, 1, 0], [S.buds - .05, shBuds, 0, 1], [S.frost - .05, shFrost, 0, 1], [S.candles - .05, shCandles, 1, 0], [S.heat - .05, shHeat, 1, 0], [S.water - .05, shWater, 1, 0],
  [S.ice - .05, shIce, 0, 1], [S.fans - .05, shFans, 1, 0], [S.chablis - .05, shChablis, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
