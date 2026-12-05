/* Reel "The Mosel: Europe's steepest vineyard" (Dec 2026) — uses kit.js, uses art.js. The Bremmer Calmont on the Mosel is the steepest
   vineyard in Europe (Wines of Germany); its slate formed about 400 million years ago (Devonian); slate keeps the sun's heat, and the
   steep slopes facing the sun get more light, which helps grapes ripen this far north (WSET Level 3, Germany); slate walls hold the
   soil; up to 1,800 hours of hand work per hectare; since the 1990s a monorack train has eased the carrying (Wines of Germany);
   Riesling gives light, high-acid, aromatic wines (WSET Level 3). Footage: a boat on the Moselle (hook); the rest is drawn. */
'use strict';
kitScenes(['hook', 'slate', 'heat', 'sun', 'walls', 'hand', 'rail', 'ries', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['gHarv', 'img/goats/goat-harvesting-grapes-in-vineyard.webp']]);
const T = {
  rip: wordT(LI('hook'), 'ripido', .6), h2: LNt('hook', 1), cal: wordT(LI('hook', 1), 'calmont', .3), ger: wordT(LI('hook', 1), 'germania', .9),
  ard: wordT(LI('slate'), 'ardesia', .3), qua: wordT(LI('slate'), 'quattrocento', .7),
  cal2: wordT(LI('heat'), 'calore', .35), mat: wordT(LI('heat'), 'maturare', .7), nor: wordT(LI('heat'), 'nord', .95),
  sol: wordT(LI('sun'), 'sole', .55), luc: wordT(LI('sun'), 'luce', .95),
  mur: wordT(LI('walls'), 'muretti', .15), ter: wordT(LI('walls'), 'terra', .6),
  man: wordT(LI('hand'), 'mano', .45), ore: wordT(LI('hand'), 'ore', .85),
  nov: wordT(LI('rail'), 'novanta', .15), mon: wordT(LI('rail'), 'monorotaia', .45), car: wordT(LI('rail'), 'carico', .95),
  rie: wordT(LI('ries'), 'riesling', .3), leg: wordT(LI('ries'), 'leggeri', .65), aci: wordT(LI('ries'), 'acidi', .8), pro: wordT(LI('ries'), 'profumati', .95),
  p2: wordT(LI('pay'), 'salita', .9),
};
const SL = ['#5a6470', '#3e4650', '#717c88'];
/* ---------- drawings ---------- */
function slateBlock(x, y, w, h, heat, t) { c.save(); c.translate(x, y); for (let r = 0; r < Math.ceil(h / 34); r++) for (let i = 0; i < Math.ceil(w / 90) + 1; i++) { const sx = -w / 2 + i * 90 - (r % 2) * 45, sy = r * 34;
    c.fillStyle = SL[(r + i) % 3]; rr(sx, sy, 86, 30, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(sx + 6, sy + 4, 60, 3); }
  if (heat > 0) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(255,120,40,${.35 * heat})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(-w / 2, 0, w, h); } c.restore(); }
function steepHill(t, o = {}) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.s0 || '#cfe0ea'); g.addColorStop(1, o.s1 || '#f3ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const P = [[-40, 1700], [1120, 380], [1120, H + 40], [-40, H + 40]]; c.fillStyle = o.hill || '#7f9a5a'; c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.fill();
  c.save(); c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.clip(); c.strokeStyle = o.rows || '#5f7a3c'; c.lineWidth = 6; for (let i = 0; i < 40; i++) { const x0 = -900 + i * 60; c.beginPath(); c.moveTo(x0, 1980); c.lineTo(x0 + 1560, 205); c.stroke(); }
  if (o.walls) for (let i = 0; i < 7; i++) { const y = 1650 - i * 160, x = (1700 - y) / (1320 / 1160) - 40; c.fillStyle = '#5a6470'; c.fillRect(x - 10, y, 1200, 22); } c.restore();
  c.fillStyle = o.river || '#5f9cc2'; c.beginPath(); c.moveTo(-40, 1760); c.quadraticCurveTo(500, 1700, 1120, 1800); c.lineTo(1120, H + 40); c.lineTo(-40, H + 40); c.closePath(); c.fill(); }
function monorail(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8a8f96'; c.lineWidth = 10; const A = [200, 1560], B = [900, 640]; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 40); c.stroke(); }
  const u = .5 + .45 * Math.sin(t * .8), x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u); c.translate(x, y - 40); c.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); c.fillStyle = '#d0402a'; rr(-60, -30, 120, 46, 10); c.fill();
  c.fillStyle = '#c8a46a'; rr(-48, -74, 44, 42, 5); c.fill(); rr(4, -74, 44, 42, 5); c.fill(); c.restore(); }
function sunAngle(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); sun(880, 380, 70, t); c.strokeStyle = 'rgba(233,169,47,.55)'; c.lineWidth = 10; c.setLineDash([24, 18]);
  [[880, 380, 560, 1180], [880, 380, 260, 1500]].forEach(([a, b, cc, d]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); }); c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.55); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96); }   // footage: a boat on the Moselle
function shCal(t) { steepHill(t, { walls: 1 }); tag(TX.cal, 330, 470, pop(t, T.h2 + .05, .45), true, 66); flagDE(330, 660, 150, pop(t, T.ger - .4, .45)); }   // drawn: the Calmont itself
function shSlate(t) { bgPaper(t, .1); slateBlock(540, 700, 980, 560, 0, t); tag(TX.slate, 540, 470, pop(t, T.ard - .3, .45), true, 56); tag(TX.my400, 540, 1360, pop(t, T.qua - .3, .45), false, 46);
  c.save(); c.globalAlpha = 1 - pop(t, S.slate + .05, .5) * 0; c.restore(); }
function shHeat(t) { bgPaper(t, .1); sun(200, 420, 70, t); const hk = seg(t, T.cal2 - .5, T.cal2 + .5); slateBlock(540, 1060, 980, 380, hk, t);
  for (let i = 0; i < 6; i++) { const x = 220 + i * 128, ph = (t * .7 + i * .3) % 1; c.save(); c.globalAlpha = hk * (1 - ph); c.strokeStyle = '#ff9a4a'; c.lineWidth = 7; c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = 1040 - ph * 200 - j * 10; j ? c.lineTo(x + Math.sin(j + t * 4) * 9, yy) : c.moveTo(x, yy); } c.stroke(); c.restore(); }
  const gk = pop(t, T.mat - .5, .45); if (gk > 0) { c.save(); c.translate(760, 720); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t) * .04, 2); c.restore(); }
  tag(TX.heat, 540, 1500, pop(t, T.cal2 - .2, .45), true, 46); }
function shSun(t) { steepHill(t); sunAngle(t, pop(t, S.sun + .1, .5)); tag(TX.sun, 540, 470, pop(t, T.luc - .4, .45), true, 52); }
function shWalls(t) { steepHill(t, { walls: true }); tag(TX.walls, 540, 470, pop(t, T.mur - .2, .45), true, 50); }
function shHand(t) { steepHill(t); img(IMG.gHarv, 560, 1050, 560, pop(t, S.hand + .1, .5)); tag(TX.hand, 540, 470, pop(t, T.man - .3, .45), true, 56); tag(TX.h1800, 540, 600, pop(t, T.ore - .5, .45), false, 46); }
function shRail(t) { steepHill(t); monorail(t, pop(t, S.rail + .05, .5)); tag(TX.y90, 540, 470, pop(t, T.nov - .2, .45), false, 46); tag(TX.rail, 540, 600, pop(t, T.mon - .3, .45), true, 50); }
function shRies(t) { bgPaper(t, .15); glass(330, 880, Math.min(1, pop(t, S.ries + .05, .45)), '#f4ecb0', '#e0d070', .8, t); tag(TX.ries, 330, 1150, pop(t, T.rie - .2, .45), true, 50);
  rate(760, 700, 2, pop(t, T.leg - .3, .45), TX.light); rate(760, 840, 5, pop(t, T.aci - .3, .45), TX.acid); aromaDisc('apple', 700, 1120, pop(t, T.pro - .4, .45), null, { r: 80 }); aromaDisc('lemon', 880, 1120, pop(t, T.pro - .3, .45), null, { r: 80 });
  tag(TX.arom, 790, 1260, pop(t, T.pro - .2, .45), false, 40); }
function shPay(t) { steepHill(t, { s0: '#2f2448', s1: '#e0905a', hill: '#3e4a2e', rows: '#2e3a22', river: '#6a5a7a' }); monorail(t, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [T.h2 - .05, shCal, 0, 1], [S.slate - .05, shSlate, 0, 1], [S.heat - .05, shHeat, 0, 1], [S.sun - .05, shSun, 0, 1], [S.walls - .05, shWalls, 0, 1], [S.hand - .05, shHand, 0, 1],
  [S.rail - .05, shRail, 0, 1], [S.ries - .05, shRies, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
