/* Reel "The ISO tasting glass" (Dec 2026) — uses kit.js, uses art.js. ISO 3591:1977 "Sensory analysis — Apparatus — Wine-tasting glass":
   about 155 mm tall, 215 ml capacity; an egg-shaped cup on a stem, wider below and narrower at the rim so the aromas gather; colourless
   transparent glass, to judge colour and clarity; an optional ground circular area 5 mm wide at the bottom of the cup for effervescence
   (iso.org; ANSI blog "ISO 3591:1977 wine tasting glass"; standards.iteh.ai sample). Holding the stem keeps the hand from warming the
   wine; a small pour leaves room to swirl. Everything is drawn. */
'use strict';
kitScenes(['hook', 'size', 'shape', 'clear', 'stem', 'pour', 'bubbles', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp']]);
const T = {
  h2: LNt('hook', 1), iso: wordT(LI('hook', 1), 'iso', .5), y77: wordT(LI('hook', 1), '1977', .9),
  alt: wordT(LI('size'), 'alto', .15), cen: wordT(LI('size'), 'centimetri', .4), mil: wordT(LI('size'), 'millilitri', .95),
  lar: wordT(LI('shape'), 'larga', .15), str: wordT(LI('shape'), 'stretta', .35), nas: wordT(LI('shape'), 'naso', .97),
  tra: wordT(LI('clear'), 'trasparente', .3), ved: wordT(LI('clear'), 'vedere', .8),
  ste: wordT(LI('stem'), 'stelo', .2), sca: wordT(LI('stem'), 'scalda', .8),
  poc: wordT(LI('pour'), 'poco', .2), rot: wordT(LI('pour'), 'roteare', .6),
  spu: wordT(LI('bubbles'), 'spumanti', .15), pun: wordT(LI('bubbles'), 'punto', .45), bol: wordT(LI('bubbles'), 'bollicine', .95),
  p2: wordT(LI('pay'), 'tutto', .95),
};
const RED = ['#9a2a3a', '#4a0814'], SPK = ['#f4e8b0', '#e2cf7e'];
/* ---------- drawings ---------- */
const CUP = [[0, -520], [86, -505], [128, -440], [140, -350], [128, -250], [92, -170], [36, -128], [0, -122]];   // half the cup outline, rim to bottom (glass units)
function cupPath(sx = 1) { c.beginPath(); c.moveTo(-86 * sx, -505); c.bezierCurveTo(-150 * sx, -470, -150 * sx, -300, -128 * sx, -250); c.bezierCurveTo(-104 * sx, -180, -50 * sx, -126, 0, -122); c.bezierCurveTo(50 * sx, -126, 104 * sx, -180, 128 * sx, -250); c.bezierCurveTo(150 * sx, -300, 150 * sx, -470, 86 * sx, -505); }
function isoGlass(x, y, s, k, o = {}) {   // the ISO tasting glass standing on (x, y): o.fill 0..1 (wine level, as a share of the cup height), o.col, o.tilt (swirl), o.t, o.dot
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  if (o.fill > 0) { c.save(); cupPath(); c.clip(); const lv = -122 - (o.fill || 0) * 383, tl = o.tilt || 0; const g = c.createLinearGradient(0, lv, 0, -122); g.addColorStop(0, (o.col || RED)[0]); g.addColorStop(1, (o.col || RED)[1]); c.fillStyle = g;
    c.beginPath(); c.moveTo(-160, lv + tl * 60); c.quadraticCurveTo(0, lv - tl * 10 + Math.sin((o.t || 0) * 3) * 4, 160, lv - tl * 60); c.lineTo(160, 0); c.lineTo(-160, 0); c.closePath(); c.fill();
    if (o.bub) for (let i = 0; i < 14; i++) { const ph = ((o.t || 0) * (.4 + rnd(i) * .3) + rnd(i + 5)) % 1, bx = Math.sin(i * 7 + ph * 6) * 10 * ph, by = lerp(-130, lv + 6, ph); bubble(bx, by, 4 + rnd(i) * 4, Math.min(1, (1 - ph) * 3)); }
    c.restore(); }
  c.fillStyle = 'rgba(225,236,244,.28)'; cupPath(); c.fill(); c.strokeStyle = 'rgba(120,140,160,.95)'; c.lineWidth = 7; cupPath(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-108, -430); c.quadraticCurveTo(-124, -330, -100, -260); c.stroke();
  c.fillStyle = 'rgba(215,228,238,.9)'; c.strokeStyle = 'rgba(120,140,160,.95)'; c.lineWidth = 5; rr(-11, -124, 22, 116, 8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0, -6, 98, 16, 0, 0, 7); c.fill(); c.stroke();
  if (o.dot) { c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#8aa0ae'; c.lineWidth = 3; c.beginPath(); c.arc(0, -128, 8, 0, 7); c.fill(); c.stroke(); }
  c.restore(); }
function dimV(x, y1, y2, k, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.wine; c.fillStyle = K.wine; c.lineWidth = 6; const m = lerp(y2, y1, Math.min(1, k));
  c.beginPath(); c.moveTo(x, y2); c.lineTo(x, m); c.stroke(); [[y2, 1], [m, -1]].forEach(([yy, d]) => { c.beginPath(); c.moveTo(x - 18, yy); c.lineTo(x + 18, yy); c.stroke(); }); c.restore(); if (lab) tag(lab, x, (y1 + y2) / 2, k, true, 46); }
function aromaRise(x, y0, y1, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .9; c.strokeStyle = '#c06a8a'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const off = (i - 2) * 46, ph = (t * .5 + i * .2) % 1; c.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, yy = lerp(y0, y1, u), xx = x + off * (1 - u * .85) + Math.sin(u * 9 + t * 3 + i) * 10 * (1 - u); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.globalAlpha = Math.min(1, k) * (.4 + .5 * (1 - ph)); c.stroke(); } c.restore(); }
function nose(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.ink; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.fillStyle = '#f3d6bc';
  c.beginPath(); c.moveTo(-10, -130); c.quadraticCurveTo(10, -40, 70, 20); c.quadraticCurveTo(80, 50, 40, 56); c.quadraticCurveTo(10, 70, -30, 50); c.lineTo(-60, 40); c.lineTo(-60, -130); c.closePath(); c.fill(); c.stroke(); c.restore(); }
function eyeI(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fff'; c.strokeStyle = K.ink; c.lineWidth = 8; c.beginPath(); c.moveTo(-90, 0); c.quadraticCurveTo(0, -70, 90, 0); c.quadraticCurveTo(0, 70, -90, 0); c.fill(); c.stroke();
  c.fillStyle = '#6a8ab0'; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.fill(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill(); c.restore(); }
function hand(x, y, s, k, rot = 0) {   // two fingers and a thumb pinching (a stem at the origin)
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f0c8a6'; c.strokeStyle = '#b07a5a'; c.lineWidth = 5;
  rr(14, -40, 150, 40, 20); c.fill(); c.stroke(); rr(14, 6, 140, 38, 19); c.fill(); c.stroke(); rr(-160, -14, 150, 40, 20); c.fill(); c.stroke(); c.beginPath(); c.ellipse(130, 90, 90, 64, -.3, 0, 7); c.fill(); c.stroke(); c.restore(); }
function heatWaves(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#e0602a'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12, yy = y - u * 120, xx = x + (i - 1) * 40 + Math.sin(u * 8 + t * 4 + i) * 10; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); isoGlass(540, 1500, 1.55, pop(t, .35, .55), { fill: .22, t });
  tag(TX.iso, 540, 620, pop(t, T.iso - .2, .45), true, 50); stamp('1977', 830, 1000, pop(t, T.y77 - .1, .4)); }
function shSize(t) { bgPaper(t, .1); const f = .22 + .7 * io(seg(t, T.mil - .9, T.mil + .4)); isoGlass(470, 1440, 1.6, pop(t, S.size + .05, .45), { fill: f, t });
  dimV(860, 1440 - 520 * 1.6, 1440, seg(t, T.alt - .3, T.cen + .2), TX.h); tag(TX.ml, 470, 520, pop(t, T.mil - .3, .45), true, 56); }
function shShape(t) { bgPaper(t, .1); isoGlass(540, 1520, 1.6, 1, { fill: .22, t }); aromaRise(540, 1520 - 300 * 1.6, 1520 - 640 * 1.6, t, seg(t, T.lar - .2, T.str + .3));
  nose(560, 470, .8, pop(t, T.nas - .5, .45)); tag(TX.wide, 220, 1060, pop(t, T.lar - .3, .45), false, 38); tag(TX.narrow, 860, 700, pop(t, T.str - .3, .45), false, 38); tag(TX.nose, 540, 300, pop(t, T.nas - .3, .45), true, 40); }
function shClear(t) { bgPaper(t, .1); isoGlass(420, 1500, 1.6, 1, { fill: .3, t }); eyeI(850, 800, .9, pop(t, T.ved - .5, .45)); arrowLine(780, 860, 560, 1020, seg(t, T.ved - .4, T.ved + .1));
  tag(TX.clear, 540, 470, pop(t, T.tra - .3, .45), true, 50); }
function shStem(t) { bgPaper(t, .1); isoGlass(540, 1400, 1.45, 1, { fill: .3, t }); hand(540, 1400 - 66 * 1.45, .9, pop(t, T.ste - .4, .45));
  tag(TX.stem, 250, 1300, pop(t, T.ste - .2, .45), true, 42); heatWaves(540, 1400 - 300 * 1.45, t, seg(t, T.sca - .6, T.sca - .2)); crossX(540, 1400 - 360 * 1.45, 90, pop(t, T.sca - .2, .4)); tag(TX.warm, 540, 420, pop(t, T.sca - .3, .45), true, 40); }
function shPour(t) { bgPaper(t, .1); const sw = seg(t, T.rot - .5, CE.pour); const a = Math.sin(t * 5) * .18 * sw; c.save(); c.translate(540, 1520); c.rotate(a * .5); isoGlass(0, 0, 1.6, 1, { fill: .2, tilt: a * 4, t }); c.restore();
  tag(TX.little, 540, 470, pop(t, T.poc - .3, .45), true, 50); tag(TX.swirl, 540, 585, pop(t, T.rot - .3, .45), false, 40); }
function shBubbles(t) { bgPaper(t, .1); isoGlass(460, 1560, 1.6, 1, { fill: .4, col: SPK, bub: seg(t, T.pun - .2, T.pun + .4) > 0, t, dot: seg(t, T.pun - .4, T.pun) > 0 });
  magnifier(820, 1150, 120, pop(t, T.pun - .3, .45)); tag(TX.dot, 820, 1330, pop(t, T.pun - .1, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1420'); g.addColorStop(1, '#3a2a3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 24; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); isoGlass(540, 1660, 1.45, 1, { fill: .25, t }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.size - .05, shSize, 0, 1], [S.shape - .05, shShape, 0, 1], [S.clear - .05, shClear, 0, 1], [S.stem - .05, shStem, 0, 1], [S.pour - .05, shPour, 0, 1],
  [S.bubbles - .05, shBubbles, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
