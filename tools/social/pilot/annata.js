/* Reel "Vintage: what the year on the label means" (Dec 2026) — uses kit.js, uses art.js. The vintage is the year the grapes were
   harvested, not the bottling year; in the EU a vintage may appear on the label only if at least 85% of the grapes were harvested that
   year (Reg. (EU) 2019/33, art. 49(1)); wines traditionally made from grapes picked in January or February carry the previous year
   (art. 49(3)); the weather changes every year, so the same wine changes from vintage to vintage; most Champagne is non-vintage, a
   blend of several years for a constant house style, and a "millesimato" (vintage Champagne) is made in special years.
   Everything is drawn; no flags or official emblems. */
'use strict';
kitScenes(['hook', 'rule', 'weather', 'change', 'nv', 'mill', 'jan', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp']]);
const T = {
  imb: wordT(LI('hook'), 'imbottigliato', .9), h2: LNt('hook', 1), ann: wordT(LI('hook', 1), 'annata', .15), rac: wordT(LI('hook', 1), 'raccolta', .75),
  eur: wordT(LI('rule'), 'europa', .06), p85: wordT(LI('rule'), 'l85', .6), qua: wordT(LI('rule'), 'quellanno', .95),
  sol: wordT(LI('weather'), 'sole', .55), pio: wordT(LI('weather'), 'pioggia', .7), fre: wordT(LI('weather'), 'freddo', .82), gra: wordT(LI('weather'), 'grandine', .95),
  cam: wordT(LI('change'), 'cambiare', .55), all: wordT(LI('change'), 'unannata', .8),
  noa: wordT(LI('nv'), 'annata', .3), div: wordT(LI('nv'), 'diversi', .6), sti: wordT(LI('nv'), 'stile', .95),
  spe: wordT(LI('mill'), 'speciale', .4), mil: wordT(LI('mill'), 'millesimato', .95),
  gen: wordT(LI('jan'), 'gennaio', .45), pri: wordT(LI('jan'), 'prima', .95),
  p2: wordT(LI('pay'), 'vigna', .95),
};
const CH = { glass: '#24402c', capsule: '#d8b860', label: '#f8f0dc', band: '#d8b860' };
/* ---------- drawings ---------- */
function yearBottle(x, y, s, k, year, o = {}) {   // a bottle whose label shows a year
  if (k <= 0) return; bottleB(x, y, s, k, o); c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = o.label || '#f6ecd4'; rr(-58, 2, 116, 112, 6); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; rr(-52, 8, 104, 100, 5); c.stroke();
  if (year) fitTxt(year, 0, 62, 46, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
function hailCloud(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#7f8c96'; [[-40, 0, 34], [0, -18, 42], [42, 0, 32], [10, 10, 34]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.fillStyle = '#eef6fb'; c.strokeStyle = '#9ab4c6'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { const yy = 50 + ((t * 140 + i * 31) % 70); c.beginPath(); c.arc(-40 + i * 20, yy, 8, 0, 7); c.fill(); c.stroke(); } c.restore(); }
function bunchIcon(x, y, s, col, a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); grapes(0, 0, 1, col, 0, 2); c.restore(); }
function pourArc(x1, y1, x2, y2, k, col) { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.globalAlpha = .9; const n = 24, m = Math.round(n * Math.min(1, k));
  c.beginPath(); for (let i = 0; i <= m; i++) { const p = i / n, xx = lerp(x1, x2, p), yy = lerp(y1, y2, p) - Math.sin(p * Math.PI) * 120; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); }
function star(x, y, r, k, col = K.gold) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r; c.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); } c.closePath(); c.fill(); c.restore(); }
function bottlingLine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9aa6b0'; rr(-150, 40, 300, 30, 10); c.fill();
  [-90, 0, 90].forEach((bx) => { c.fillStyle = '#2c3e30'; rr(bx - 20, -60, 40, 100, 10); c.fill(); c.fillRect(bx - 8, -90, 16, 34); }); c.fillStyle = '#6a7a86'; rr(-40, -160, 80, 50, 10); c.fill(); c.fillRect(-6, -112, 12, 26); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); yearBottle(380, 1100, 1.7, pop(t, .35, .5), '2019');
  const zk = pop(t, .7, .45); if (zk > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 8; c.globalAlpha = Math.min(1, zk); c.beginPath(); c.arc(380, 1205, 120 * Math.min(1, zk), 0, 7); c.stroke(); c.restore(); }
  bottlingLine(800, 900, .9, pop(t, T.imb - .6, .45)); crossX(800, 860, 110, pop(t, T.imb - .2, .4)); tag(TX.notbottle, 800, 1040, pop(t, T.imb - .1, .45), false, 34);
  const hk = pop(t, T.rac - .5, .45); if (hk > 0) { c.save(); c.translate(800, 1360); c.scale(.7 * Math.min(hk, 1.05), .7 * Math.min(hk, 1.05)); grapes(0, 0, 1, GR.black, Math.sin(t) * .04, 3); c.restore(); }
  tag(TX.harvest, 540, 1580, pop(t, T.ann - .2, .45), true, 50); }
function shRule(t) { bgPaper(t, .1); tag(TX.eu, 540, 420, pop(t, S.rule + .1, .45), false, 46); const k = seg(t, S.rule + .2, T.p85 - .2);
  for (let i = 0; i < 20; i++) { const col = i < 17 ? GR.black : GR.white, x = 210 + (i % 5) * 165, y = 640 + Math.floor(i / 5) * 190, a = seg(k * 20, i, i + 1);
    if (a > 0) bunchIcon(x, y, .32, col, Math.min(1, a)); }
  const ring = seg(t, T.p85 - .3, T.p85 + .6); if (ring > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 10; c.lineCap = 'round'; c.setLineDash([22, 16]); c.globalAlpha = Math.min(1, ring * 2);
    c.beginPath(); c.moveTo(130, 560); c.lineTo(950, 560); c.lineTo(950, 1080); c.lineTo(458, 1080); c.lineTo(458, 1290); c.lineTo(130, 1290); c.closePath(); c.stroke(); c.restore(); }
  tag(TX.p85, 540, 1420, pop(t, T.p85 - .2, .5), true, 60); }
function shWeather(t) { bgPaper(t, .1); const P = [[300, 760, T.sol, TX.sun], [780, 760, T.pio, TX.rain], [300, 1180, T.fre, TX.cold], [780, 1180, T.gra, TX.hail]];
  P.forEach(([x, y, a, lab], i) => { const k0 = pop(t, S.weather + .05 + i * .12, .45), k = pop(t, a - .35, .45); if (k0 <= 0) return;   // four empty plates first, then the weather fills them
    c.save(); c.translate(x, y); const z = Math.min(k0, 1.05); c.scale(z, z); disc(0, 0, 150, { bg: '#fffaf0' });
    if (k <= 0) txt('?', 0, 18, 150, { serif: true, w: 800, col: 'rgba(122,83,32,.22)' });
    else { const z2 = Math.min(k, 1.05); c.scale(z2, z2); if (i === 0) sun(0, 0, 70, t); if (i === 1) cloud(0, -30, 1.6, t); if (i === 2) snowflake(0, 0, 80, 1, '#6aa6d6'); if (i === 3) hailCloud(0, -40, 1.5, t); }
    c.restore(); tag(lab, x, y + 190, k, true, 40); }); }
function shChange(t) { bgPaper(t, .1); const Y = [['2019', 5, '#7a1428'], ['2020', 3, '#3a5a8a'], ['2021', 4, '#2e7a4a']];
  Y.forEach(([yr, n, cap], i) => { const x = 230 + i * 310, k = pop(t, S.change + .05 + i * .2, .45); yearBottle(x, 1000, 1.1, k, yr, { capsule: cap }); rate(x - 110, 1330, n, pop(t, T.cam - .3 + i * .15, .45)); });
  tag(TX.same, 540, 480, pop(t, T.cam - .3, .45), true, 46); }
function shNv(t) { bgPaper(t, .12); const yrs = ['2021', '2022', '2023'];
  yrs.forEach((yr, i) => { const x = 220 + i * 320, k = pop(t, S.nv + .05 + i * .12, .45); glass(x, 860, .55 * Math.min(1, k), '#f6e6a8', '#e8cf78', .7, t); tag(yr, x, 980, k, false, 34);
    pourArc(x, 760, 540, 1150, seg(t, T.div - .4 + i * .1, T.div + .5 + i * .1), 'rgba(240,214,130,.9)'); });
  flute(540, 1420, 1.05, pop(t, T.div - .2, .45), t); tag(TX.nv, 540, 470, pop(t, T.noa - .3, .45), true, 50); tag(TX.style, 540, 1500, pop(t, T.sti - .4, .45), false, 40); }
function shMill(t) { bgPaper(t, .12); const k = pop(t, S.mill + .05, .45); yearBottle(540, 1000, 1.6, k, '2012', CH); for (let i = 0; i < 6; i++) star(540 + Math.cos(i * 1.05 + t * .5) * 260, 900 + Math.sin(i * 1.05 + t * .5) * 300, 26, pop(t, T.spe - .3 + i * .06, .4));
  medal(800, 620, .9, pop(t, T.spe - .2, .45), '★'); tag(TX.mill, 540, 1420, pop(t, T.mil - .3, .45), true, 54); }
function shJan(t) { bgPaper(t, .1); for (let i = 0; i < 16; i++) { const ph = (t * .12 + rnd(i)) % 1; snowflake(60 + rnd(i * 3) * 960, lerp(420, 1480, ph), 14 + rnd(i) * 14, .7, '#9ac4e6'); }
  calendarPage(300, 860, .95, pop(t, S.jan + .05, .45), '2025', TX.janShort); const gk = pop(t, T.gen - .4, .45); if (gk > 0) { c.save(); c.translate(300, 1290); c.scale(.6 * Math.min(gk, 1.05), .6 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, 0, 2); c.restore(); }
  arrowLine(500, 900, 640, 900, seg(t, T.pri - .8, T.pri - .3)); yearBottle(800, 980, 1.25, pop(t, T.pri - .6, .45), '2024');
  tag(TX.jan, 300, 470, pop(t, T.gen - .3, .45), true, 44); tag(TX.prev, 740, 1330, pop(t, T.pri - .3, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1a10'); g.addColorStop(1, '#46341a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 24; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); yearBottle(540, 1300, 1.55, 1, '2019'); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.rule - .05, shRule, 0, 1], [S.weather - .05, shWeather, 0, 1], [S.change - .05, shChange, 0, 1], [S.nv - .05, shNv, 0, 1], [S.mill - .05, shMill, 0, 1],
  [S.jan - .05, shJan, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
