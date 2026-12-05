/* Reel "Body: what does a 'full-bodied' wine mean?" (Dec 2026) — uses kit.js, uses art.js. Body is the sense of weight of the wine
   in the mouth (the skimmed / whole milk / cream comparison used in wine courses); it comes above all from alcohol, and also from sugar
   and tannin; warm climates give riper grapes and more alcohol, so often fuller wines; light: Pinot Grigio, Gamay; full: oaked
   Chardonnay, Syrah; a hint on the label: under about 12.5% abv often light, over 13.5% often full (Laithwaites, "What is wine body";
   WSET Level 2/3 Systematic Approach to Tasting). Everything is drawn. */
'use strict';
kitScenes(['hook', 'milk', 'alc', 'other', 'warm', 'light', 'full', 'abv', 'tip', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp']]);
const T = {
  cor: wordT(LI('hook'), 'corposo', .45), h2: LNt('hook', 1), pes: wordT(LI('hook', 1), 'peso', .6),
  scr: wordT(LI('milk'), 'scremato', .3), int: wordT(LI('milk'), 'intero', .45), pan: wordT(LI('milk'), 'panna', .6), pe2: wordT(LI('milk'), 'peso', .85),
  alc: wordT(LI('alc'), 'dallalcol', .9),
  zuc: wordT(LI('other'), 'zucchero', .55), tan: wordT(LI('other'), 'tannini', .9),
  cal: wordT(LI('warm'), 'caldi', .2), mat: wordT(LI('warm'), 'mature', .4), al2: wordT(LI('warm'), 'alcol', .55), co2: wordT(LI('warm'), 'corposi', .95),
  leg: wordT(LI('light'), 'leggero', .2), pg: wordT(LI('light'), 'grigio', .5), gam: wordT(LI('light'), 'gamay', .9),
  cor2: wordT(LI('full'), 'corposo', .2), cha: wordT(LI('full'), 'chardonnay', .45), bot: wordT(LI('full'), 'botte', .65), syr: wordT(LI('full'), 'syrah', .9),
  eti: wordT(LI('abv'), 'etichetta', .15), dod: wordT(LI('abv'), 'dodici', .3), le2: wordT(LI('abv'), 'leggero', .55), tre: wordT(LI('abv'), 'tredici', .75), co3: wordT(LI('abv'), 'corposo', .95),
  acq: wordT(LI('tip'), 'acqua', .6), lat: wordT(LI('tip'), 'latte', .75), pa2: wordT(LI('tip'), 'panna', .9),
  p2: wordT(LI('pay'), 'stile', .9),
};
const SYR = ['#5a1a4a', '#2a0a20'], GAM = ['#d0405a', '#8a1430'];
/* ---------- drawings ---------- */
function balance(x, y, s, k, tilt, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-90, 230, 180, 30, 10); c.fill(); c.fillRect(-10, -60, 20, 300);
  c.save(); c.translate(0, -60); c.rotate(tilt); c.fillStyle = '#a8864a'; rr(-300, -12, 600, 24, 10); c.fill(); [-1, 1].forEach((sd) => { c.save(); c.translate(sd * 280, 0); c.rotate(-tilt); c.strokeStyle = '#a8864a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(-70, 150); c.moveTo(0, 0); c.lineTo(70, 150); c.stroke();
    c.fillStyle = '#c8a46a'; c.beginPath(); c.ellipse(0, 150, 90, 18, 0, 0, 7); c.fill(); if (sd < 0) glass(0, 30, .42, GAM[0], GAM[1], .8, t); else { c.fillStyle = '#4a4a4a'; rr(-46, 70, 92, 72, 14); c.fill(); c.fillStyle = '#fff'; txt('?', 0, 108, 50, { w: 800, col: '#fff' }); } c.restore(); }); c.restore(); c.restore(); }
function milkGlass(x, y, s, k, kind) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const cols = ['rgba(225,236,245,.75)', '#fbfaf4', '#fff3d6'];
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-80, -140); c.lineTo(80, -140); c.lineTo(64, 140); c.lineTo(-64, 140); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,110,90,.55)'; c.lineWidth = 5; c.stroke();
  c.fillStyle = cols[kind]; c.beginPath(); c.moveTo(-74, -80 - kind * 10); c.lineTo(74, -80 - kind * 10); c.lineTo(63, 134); c.lineTo(-63, 134); c.closePath(); c.fill();
  if (kind === 2) { c.fillStyle = '#fff3d6'; c.beginPath(); c.moveTo(60, -90); c.quadraticCurveTo(96, -60, 84, 10); c.quadraticCurveTo(76, 30, 70, 0); c.closePath(); c.fill(); } c.restore(); }
function gauge2(x, y, r, k, v, lab) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.lineCap = 'round'; c.lineWidth = 36; c.strokeStyle = 'rgba(94,18,48,.12)'; c.beginPath(); c.arc(0, 0, r, Math.PI, 0); c.stroke();
  c.strokeStyle = K.wine; c.beginPath(); c.arc(0, 0, r, Math.PI, Math.PI + v * Math.PI); c.stroke(); c.strokeStyle = K.ink; c.lineWidth = 8; const an = Math.PI + v * Math.PI; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * (r - 40), Math.sin(an) * (r - 40)); c.stroke(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill(); c.restore(); if (lab) tag(lab, x, y + 70, k, true, 40); }
function feather(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 2) * 10); c.rotate(-.5 + Math.sin(t * 1.5) * .1); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#dbe4ec'; c.strokeStyle = '#8fa2b4'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -130); c.quadraticCurveTo(90, -40, 10, 120); c.quadraticCurveTo(-90, -20, 0, -130); c.fill(); c.stroke();
  c.strokeStyle = '#b8a88a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -116); c.quadraticCurveTo(4, 0, 8, 140); c.stroke(); c.restore(); }
function kettlebell(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(0, 20, 80, 0, 7); c.fill(); c.strokeStyle = '#2a2a2a'; c.lineWidth = 24; c.beginPath(); c.arc(0, -50, 46, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.restore(); }
function abvBar(x, y, k, mk1, mk2, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const W0 = 860, L = x - W0 / 2, g = c.createLinearGradient(L, 0, L + W0, 0); g.addColorStop(0, '#f2d0d8'); g.addColorStop(1, '#5a1a3a'); c.fillStyle = g; rr(L, y - 40, W0, 80, 40); c.fill();
  const px = (v) => L + (v - 11) / 4 * W0; [11, 12, 13, 14, 15].forEach((v) => txt(v + '%', px(v), y + 80, 30, { w: 800, col: K.ink }));
  [[12.5, mk1, TX.l125], [13.5, mk2, TX.g135]].forEach(([v, kk, lab]) => { if (kk <= 0) return; c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(px(v), y - 70); c.lineTo(px(v), y + 50); c.stroke(); tag(lab, px(v), y - 110, kk, true, 36); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92); const tilt = -.18 + Math.sin(t * 1.2) * .04; balance(540, 960, 1.25, pop(t, .4, .5), tilt, t); tag(TX.weight, 540, 1390, pop(t, T.pes - .3, .45), true, 50); }
function shMilk(t) { bgPaper(t, .1); [[T.scr, 0, TX.skim], [T.int, 1, TX.whole], [T.pan, 2, TX.cream]].forEach(([a, kind, lab], i) => { const x = 200 + i * 340; milkGlass(x, 880, 1, pop(t, S.milk + .05 + i * .1, .45), kind); tag(lab, x, 1140, pop(t, a - .25, .45), i === 2, 40); });
  arrowLine(170, 1280, 910, 1280, io(seg(t, T.pe2 - .7, T.pe2)), K.gold, 9); tag(TX.weight, 540, 1400, pop(t, T.pe2 - .3, .45), false, 40); }
function shAlc(t) { bgPaper(t, .1); glass(330, 880, Math.min(1, pop(t, S.alc + .05, .45)), SYR[0], SYR[1], .8, t); gauge2(780, 900, 170, pop(t, S.alc + .2, .45), .2 + .6 * io(seg(t, T.alc - .8, T.alc + .4)), TX.alc); }
function shOther(t) { bgPaper(t, .1); const ck = pop(t, T.zuc - .4, .45); if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); cubes(300, 900, 1.6, 4); c.restore(); } tag(TX.sug, 300, 1120, ck, false, 44);
  const gk = pop(t, T.tan - .4, .45); if (gk > 0) { c.save(); c.translate(780, 860); c.scale(Math.min(gk, 1.05) * 1.1, Math.min(gk, 1.05) * 1.1); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); } tag(TX.tan, 780, 1120, gk, false, 44); slotQ(540, 880, 80, pop(t, S.other + .05, .4) * (1 - seg(t, T.zuc - .5, T.zuc - .2))); }
function shWarm(t) { bgPaper(t, .1); sun(200, 700, 80, t); tag(TX.warm, 200, 860, pop(t, T.cal - .2, .45), false, 36); arrowLine(300, 700, 400, 700, seg(t, T.mat - .5, T.mat - .1), K.gold, 7);
  const gk = pop(t, T.mat - .4, .45); if (gk > 0) { c.save(); c.translate(510, 700); c.scale(.8 * Math.min(gk, 1.05), .8 * Math.min(gk, 1.05)); grapes(0, 0, 1, SYR, 0, 1); c.restore(); } tag(TX.ripe, 510, 860, gk, false, 34);
  arrowLine(620, 700, 720, 700, seg(t, T.al2 - .5, T.al2 - .1), K.gold, 7); gauge2(870, 720, 110, pop(t, T.al2 - .4, .45), .85, TX.more); glass(540, 1200, .75 * Math.min(1, pop(t, T.co2 - .5, .45)), SYR[0], SYR[1], .8, t); tag(TX.full, 540, 1450, pop(t, T.co2 - .3, .45), true, 46); }
function shLight(t) { bgPaper(t, .1); feather(540, 560, 1, pop(t, S.light + .05, .45), t); glass(300, 1000, .9 * Math.min(1, pop(t, T.pg - .4, .45)), '#f4ecb8', '#e4d488', .8, t); glass(780, 1000, .9 * Math.min(1, pop(t, T.gam - .5, .45)), GAM[0], GAM[1], .8, t);
  tag(TX.pg, 300, 1300, pop(t, T.pg - .3, .45), false, 38); tag(TX.gam, 780, 1300, pop(t, T.gam - .3, .45), false, 38); tag(TX.light, 540, 430, pop(t, T.leg - .2, .45), true, 52); }
function shFull(t) { bgPaper(t, .1); kettlebell(540, 600, .9, pop(t, S.full + .05, .45)); glass(300, 1000, .9 * Math.min(1, pop(t, T.cha - .4, .45)), '#e8c060', '#c08a20', .8, t); barrelS(420, 1250, .32, pop(t, T.bot - .4, .45));
  glass(780, 1000, .9 * Math.min(1, pop(t, T.syr - .5, .45)), SYR[0], SYR[1], .8, t); tag(TX.chard, 300, 1390, pop(t, T.cha - .3, .45), false, 36); tag(TX.syrah, 780, 1300, pop(t, T.syr - .3, .45), false, 38); tag(TX.full, 540, 430, pop(t, T.cor2 - .2, .45), true, 52); }
function shAbv(t) { bgPaper(t, .1); bottleB(540, 760, .9, pop(t, S.abv + .05, .45), { glass: '#2a1418', band: K.wine }); abvBar(540, 1180, pop(t, T.eti - .3, .45), pop(t, T.dod - .3, .45), pop(t, T.tre - .3, .45), t);
  tag(TX.light, 250, 1380, pop(t, T.le2 - .3, .45), false, 38); tag(TX.full, 830, 1380, pop(t, T.co3 - .3, .45), true, 38); tag(TX.often, 540, 1460, pop(t, T.le2 - .1, .45), false, 34); }
function shTip(t) { bgPaper(t, .1); glass(540, 760, Math.min(1, pop(t, S.tip + .05, .45)), GAM[0], GAM[1], .8, t); [[T.acq, 0], [T.lat, 1], [T.pa2, 2]].forEach(([a, kind], i) => milkGlass(220 + i * 320, 1200, .55, pop(t, a - .3, .45), kind));
  tag(TX.q, 540, 1430, pop(t, T.pa2 - .2, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a18'); g.addColorStop(1, '#4a1424'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [['#f4ecb8', '#e4d488'], GAM, SYR].forEach(([a, b], i) => glass(260 + i * 280, 1180, .85, a, b, .8, t)); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.milk - .05, shMilk, 0, 1], [S.alc - .05, shAlc, 0, 1], [S.other - .05, shOther, 0, 1], [S.warm - .05, shWarm, 0, 1], [S.light - .05, shLight, 0, 1],
  [S.full - .05, shFull, 0, 1], [S.abv - .05, shAbv, 0, 1], [S.tip - .05, shTip, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
