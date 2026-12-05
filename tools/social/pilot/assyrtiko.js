/* Reel "Assyrtiko: vines shaped like baskets" (Dec 2026) — uses kit.js, uses art.js. On Santorini (Greece) Assyrtiko vines are trained as
   "kouloura": the canes are woven into a ring on the ground and the bunches grow inside, sheltered from the strong wind and the Aegean
   sun; the soil is volcanic ash and pumice from an ancient eruption; phylloxera never reached the island, so the vines grow on their own
   roots; very little rain: at night the vines take the moisture that comes in from the sea; despite the heat the wine keeps high acidity,
   with a saline character; sun-dried grapes make the sweet, amber Vinsanto. Facts: WSET Level 3 (Greece), Wines of Greece (PDO Santorini).
   Footage: Santorini (hook), the caldera (the last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'basket', 'wind', 'volcano', 'phyl', 'water', 'taste', 'vinsanto', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/greecemap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GREECEMAP); };
const T = {
  h2: LNt('hook', 1), ven0: wordT(LI('hook', 1), 'vento', .95),
  san: wordT(LI('who'), 'santorini', .25), gre: wordT(LI('who'), 'grecia', .45), ass: wordT(LI('who'), 'lassyrtiko', .95),
  cer: wordT(LI('basket'), 'cerchio', .3), rip: wordT(LI('basket'), 'riparo', .95),
  ven: wordT(LI('wind'), 'vento', .5), sol: wordT(LI('wind'), 'sole', .8),
  cen: wordT(LI('volcano'), 'cenere', .3), pom: wordT(LI('volcano'), 'pomice', .5), eru: wordT(LI('volcano'), 'eruzione', .95),
  fil: wordT(LI('phyl'), 'fillossera', .2), rad: wordT(LI('phyl'), 'radici', .95),
  pio: wordT(LI('water'), 'piove', .1), not: wordT(LI('water'), 'notte', .4), mar: wordT(LI('water'), 'mare', .95),
  cal: wordT(LI('taste'), 'caldo', .2), aci: wordT(LI('taste'), 'acido', .6), sal: wordT(LI('taste'), 'salato', .95),
  app: wordT(LI('vinsanto'), 'appassite', .25), vin: wordT(LI('vinsanto'), 'vinsanto', .6), amb: wordT(LI('vinsanto'), 'ambrato', .95),
  p2: wordT(LI('pay'), 'vento', .7),
};
const PALE = ['#f4efc8', '#e0d48a'], AMBER = ['#c8822a', '#7a3a10'];
/* ---------- drawings ---------- */
function kouloura(x, y, s, k, t) {   // the vine woven into a basket on the ground, the bunches inside
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = 'rgba(60,40,20,.22)'; c.beginPath(); c.ellipse(0, 40, 330, 120, 0, 0, 7); c.fill();
  [[-80, 10], [10, -5], [90, 14]].forEach(([a, b], i) => { c.save(); c.translate(a, b - 30); c.scale(.55, .55); grapes(0, 0, 1, GR.gold, Math.sin(t + i) * .03, i + 3); c.restore(); });
  c.lineCap = 'round'; for (let j = 0; j < 5; j++) { c.strokeStyle = j % 2 ? '#7a5530' : '#5e3f22'; c.lineWidth = 16 - j; c.beginPath();
    for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, rx = 280 + j * 10, ry = 100 + j * 5, w = Math.sin(a * 9 + j * 1.7) * 10; const px = Math.cos(a) * (rx + w), py = Math.sin(a) * (ry + w * .5) + 10 - j * 6; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + i * .09), px = Math.cos(a) * 300, py = Math.sin(a) * 112 - 14; vineLeaf(px, py - 20, .3 + rnd(i) * .1, 0, (rnd(i + 3) - .5) * .9 + Math.sin(t * 1.4 + i) * .04); }
  c.restore(); }
function windLines(t, k, y0, y1) { if (k <= 0) return; c.save(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = lerp(y0, y1, rnd(i)), sp = 700 + rnd(i + 3) * 500, L = 160 + rnd(i + 5) * 220, x = ((t * sp + rnd(i + 7) * 2000) % 1700) - 300;
  c.globalAlpha = Math.min(1, k) * .85; c.lineWidth = 5 + rnd(i + 2) * 5; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + L * .3, y - 14, x + L * .6, y + 14, x + L, y); c.stroke(); } c.restore(); }
function volcano(x, y, s, k, t) {   // a volcano in section: layers of ash, the conduit, smoke
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const cone = () => { c.beginPath(); c.moveTo(-400, 230); c.lineTo(-110, -190); c.quadraticCurveTo(0, -215, 110, -190); c.lineTo(400, 230); c.closePath(); };
  c.save(); cone(); c.clip(); const g = c.createLinearGradient(0, -200, 0, 230); g.addColorStop(0, '#8a7a6a'); g.addColorStop(1, '#5a4a3e'); c.fillStyle = g; c.fillRect(-400, -220, 800, 460);
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? 'rgba(230,220,200,.35)' : 'rgba(40,30,25,.25)'; c.beginPath(); c.moveTo(-420, 230 - i * 60); c.quadraticCurveTo(0, 200 - i * 60, 420, 230 - i * 60); c.lineTo(420, 260 - i * 60); c.quadraticCurveTo(0, 230 - i * 60, -420, 260 - i * 60); c.fill(); }
  const m = c.createLinearGradient(0, -200, 0, 230); m.addColorStop(0, '#f2a23a'); m.addColorStop(1, '#c8321e'); c.fillStyle = m; c.beginPath(); c.moveTo(-14, -200); c.lineTo(14, -200); c.lineTo(22, 240); c.lineTo(-22, 240); c.fill(); c.restore();
  c.fillStyle = '#c8321e'; c.beginPath(); c.ellipse(0, 250, 120, 36, 0, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) { const p = (t * .25 + i / 6) % 1; c.fillStyle = `rgba(150,140,130,${.55 * (1 - p)})`; c.beginPath(); c.arc(Math.sin(i * 2 + t) * 30 * p, -220 - p * 260, 30 + p * 70, 0, 7); c.fill(); }
  c.restore(); }
function pumice(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[-60, 10, 52], [40, 20, 44], [0, -36, 38], [80, -30, 30]].forEach(([a, b, r], i) => { c.fillStyle = '#e6e0d2'; c.strokeStyle = '#b8b0a0'; c.lineWidth = 3; c.beginPath(); for (let j = 0; j < 9; j++) { const an = j / 9 * Math.PI * 2, rr2 = r * (.82 + rnd(i * 9 + j) * .3); c.lineTo(a + Math.cos(an) * rr2, b + Math.sin(an) * rr2 * .8); } c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(150,140,120,.6)'; for (let j = 0; j < 7; j++) { c.beginPath(); c.arc(a + (rnd(i + j * 3) - .5) * r * 1.2, b + (rnd(i + j * 5) - .5) * r * .9, 3 + rnd(i + j) * 4, 0, 7); c.fill(); } }); c.restore(); }
function roots(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#7a5530'; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const an = -.9 + i * .3; c.lineWidth = 8 - Math.abs(i - 3); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(Math.sin(an) * 60, 80, Math.sin(an) * 140, 160, Math.sin(an) * 190 + rnd(i) * 30, 260 + rnd(i + 2) * 60); c.stroke(); } c.restore(); }
function night(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1a33'); g.addColorStop(.6, '#22325a'); g.addColorStop(1, '#2a3a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 40; i++) { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(rnd(i) * W, rnd(i + 40) * 700, 1.5 + rnd(i + 9) * 2, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(820, 300, 70, 0, 7); c.fill(); c.fillStyle = '#13203d'; c.beginPath(); c.arc(852, 278, 62, 0, 7); c.fill();
  const s = c.createLinearGradient(0, 1500, 0, H); s.addColorStop(0, '#1e3a5a'); s.addColorStop(1, '#0f2238'); c.fillStyle = s; c.fillRect(0, 1500, W, H - 1500); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: Santorini, the white houses over the sea
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 100); windLines(t, seg(t, T.h2 - .2, T.h2 + .3), 760, 1260); tag(TX.wind, 540, 1300, pop(t, T.ven0 - .3, .45), true, 54); }
function shWho(t) { sea(false); if (!GM) return; const M = GM.gr, [gx, gy] = M.pt.gc, [sx0, sy0] = M.pt.santorini;
  const [cx, cy, s] = camEase([[0, gx, gy, 1.15], [T.san - .45, sx0, sy0 - 8, 8]], t);
  drawMap(M, s, cx, cy, [...['ALB', 'MKD', 'BGR', 'TUR', 'ITA', 'MNE', 'SRB', 'KOS', 'CYP'].map((k) => [k, K.land2, '#b49a6c', 2]), ['GRC', K.land, '#8a6a3a', 3]]);
  const [px, py] = mapAt(M, 'santorini', s, cx, cy); pin(px, py, pop(t, T.san - .2, .4)); tag(TX.santorini, px, py + 90, pop(t, T.san - .1, .4), true, 48);
  flagGR(540, 400, 140, pop(t, S.who + .1, .45)); tag(TX.assyrtiko, 540, 1400, pop(t, T.ass - .3, .45), true, 60); vignette(); }
function ground(y0, a) { const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(120,100,80,0)'); g.addColorStop(.25, `rgba(120,100,80,${a * .7})`); g.addColorStop(1, `rgba(90,72,58,${a})`); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function shBasket(t) { bgPaper(t, .1); ground(680, .35);
  kouloura(540, 950, 1.35, pop(t, S.basket + .1, .5), t); tag(TX.basket, 540, 440, pop(t, T.cer - .3, .45), true, 52); tag(TX.grapes, 540, 1320, pop(t, T.rip - .3, .45), false, 42); }
function shWind(t) { bgPaper(t, .1); kouloura(540, 1080, 1.1, pop(t, S.wind + .1, .5), t); const wk = seg(t, T.ven - .5, T.ven + .2); windLines(t, wk, 620, 980);
  const sk = pop(t, T.sol - .3, .45); if (sk > 0) sun(830, 470, 70 * Math.min(1, sk), t); tag(TX.meltemi, 330, 470, pop(t, T.ven - .3, .45), true, 46); tag(TX.sun, 830, 600, pop(t, T.sol - .2, .45), false, 40); }
function shVolcano(t) { bgPaper(t, .1); volcano(540, 900, 1.05, pop(t, S.volcano + .1, .5), t); pumice(820, 1300, 1.0, pop(t, T.pom - .3, .45));
  tag(TX.ash, 380, 1300, pop(t, T.cen - .2, .45), true, 44); tag(TX.volcano, 540, 430, pop(t, T.eru - .35, .45), false, 46); }
function shPhyl(t) { bgPaper(t, .1); const vk = pop(t, S.phyl + .1, .5); if (vk > 0) { c.save(); c.globalAlpha = Math.min(1, vk); ground(880, .35); c.restore(); }
  roots(540, 980, 1.2, vk); kouloura(540, 930, .8, vk, t); louse(800, 560, 1.1, t, pop(t, T.fil - .3, .45)); crossX(800, 560, 150, pop(t, T.fil + .1, .4));
  tag(TX.phyl, 330, 560, pop(t, T.fil - .1, .45), true, 44); tag(TX.roots, 540, 1420, pop(t, T.rad - .3, .45), true, 46); }
function shWater(t) { night(t); kouloura(540, 1350, 1.0, pop(t, S.water + .05, .5), t); fogBands(t, 1150, 1500, seg(t, T.not - .3, T.not + .8) * .9);
  tag(TX.rain, 330, 520, pop(t, T.pio - .2, .45), true, 42); tag(TX.dew, 540, 1100, pop(t, T.mar - .4, .45), false, 44); }
function shTaste(t) { bgPaper(t, .15); const sk = pop(t, S.taste + .1, .45); if (sk > 0) sun(820, 480, 66 * Math.min(1, sk), t);
  glass(380, 900, Math.min(1, pop(t, S.taste + .15, .45)), PALE[0], PALE[1], .8, t); rate(600, 1260, 5, pop(t, T.aci - .3, .45), TX.acid);
  aromaDisc('salt', 790, 860, pop(t, T.sal - .35, .45), TX.salty, { r: 100 }); }
function shVinsanto(t) { bgPaper(t, .1); const dk = pop(t, S.vinsanto + .1, .5); if (dk > 0) { c.save(); c.globalAlpha = Math.min(1, dk); c.fillStyle = '#d8c08a'; rr(90, 1110, 560, 44, 14); c.fill(); c.restore();
    [[200, 1000], [370, 1010], [530, 1000]].forEach(([a, b], i) => { c.save(); c.translate(a, b); c.scale(Math.min(dk, 1.05) * .6, Math.min(dk, 1.05) * .6); grapes(0, 0, 1, ['#c8902a', '#6a3a10'], 0, i + 4); c.restore(); }); sun(250, 560, 60 * Math.min(1, dk), t); }
  glass(800, 940, .95 * Math.min(1, pop(t, T.vin - .4, .45)), AMBER[0], AMBER[1], .8, t); tag(TX.vinsanto, 540, 430, pop(t, T.vin - .25, .45), true, 56); tag(TX.sweet, 800, 1250, pop(t, T.amb - .3, .45), false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the caldera of Santorini
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.who - .05, shWho, 0, 1], [S.basket - .05, shBasket, 0, 1], [S.wind - .05, shWind, 0, 1], [S.volcano - .05, shVolcano, 0, 1], [S.phyl - .05, shPhyl, 0, 1],
  [S.water - .05, shWater, 1, 0], [S.taste - .05, shTaste, 0, 1], [S.vinsanto - .05, shVinsanto, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
