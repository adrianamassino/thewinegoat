/* Reel "Brut or Extra Dry: which is sweeter?" (Dec 2026) — uses kit.js, uses art.js. EU terms for the sugar content of sparkling wines
   (Commission Delegated Regulation (EU) 2019/33, Annex III part A and art. 47(3)): brut nature / dosaggio zero under 3 g/l and no sugar
   added after the second fermentation; extra brut 0–6; brut under 12; extra dry 12–17; sec/dry 17–32; demi-sec 32–50; doux/dolce over 50;
   the sugar content may not differ by more than 3 g/l from what the label states. Everything is drawn (no brands, no labels of real wines). */
'use strict';
kitScenes(['hook', 'brut', 'xdry', 'dry', 'demi', 'zero', 'xbrut', 'tol', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp']]);
const T = {
  bru: wordT(LI('hook'), 'brut', .05), xd: wordT(LI('hook'), 'dry', .3), dol: wordT(LI('hook'), 'dolce', .7),
  b12: wordT(LI('brut'), '12', .45), zuc: wordT(LI('brut'), 'zucchero', .75),
  x17: wordT(LI('xdry'), '17', .45), xdol: wordT(LI('xdry'), 'dolce', .85),
  d32: wordT(LI('dry'), '32', .95),
  dem: wordT(LI('demi'), 'demisec', .15), d50: wordT(LI('demi'), '50', .45), dlc: wordT(LI('demi'), 'dolce', .7),
  zer: wordT(LI('zero'), 'zero', .25), z3: wordT(LI('zero'), '3', .4), nes: wordT(LI('zero'), 'nessuno', .55),
  xb6: wordT(LI('xbrut'), '6', .95),
  dif: wordT(LI('tol'), 'differenza', .6), t3: wordT(LI('tol'), '3', .8),
  p2: wordT(LI('pay'), 'dry', .95),
};
const X0 = 150, X1 = 950, GMAX = 60, PX = (X1 - X0) / GMAX;
const ROWS = [   // name, from, to (g/l), colour, when it appears
  ['Dosaggio zero', 0, 3, '#c9bc8c', () => S.zero], ['Extra Brut', 0, 6, '#d4b86a', () => S.xbrut], ['Brut', 0, 12, '#d8a850', () => S.brut], ['Extra Dry', 12, 17, '#cc8e40', () => S.xdry],
  ['Dry', 17, 32, '#b8703a', () => S.dry], ['Demi-Sec', 32, 50, '#9a4a30', () => S.demi], ['Dolce', 50, 60, '#6a1a30', () => T.dlc - .3]];
const NOW_ROW = { brut: 2, xdry: 3, dry: 4, demi: 5, zero: 0, xbrut: 1 };
/* ---------- drawings ---------- */
function chart(t, scene) {   // range bars on a shared axis of grams of sugar per litre; the bar of this scene is lit, the others stay faint
  const yA = 1300; c.save(); c.strokeStyle = K.bronze; c.lineWidth = 5; c.beginPath(); c.moveTo(X0, yA); c.lineTo(X1 + 30, yA); c.stroke(); c.beginPath(); c.moveTo(X1 + 30, yA); c.lineTo(X1 + 10, yA - 12); c.moveTo(X1 + 30, yA); c.lineTo(X1 + 10, yA + 12); c.stroke();
  [0, 3, 6, 12, 17, 32, 50].forEach((g) => { c.fillStyle = K.bronze; c.fillRect(X0 + g * PX - 2, yA - 10, 4, 20); }); [0, 12, 17, 32, 50].forEach((g) => txt(String(g), X0 + g * PX, yA + 44, 32, { w: 800, col: K.bronze }));
  txt('grammi di zucchero per litro', 540, yA + 104, 34, { w: 700, col: K.bronze }); c.restore();
  ROWS.forEach(([n, a, b, col, at], i) => { const k = pop(t, at(), .45); if (k <= 0) return; const y = 470 + i * 120, lit = i === NOW_ROW[scene] || (scene === 'demi' && i === 6), x = X0 + a * PX, w = Math.max(34, (b - a) * PX) * Math.min(1, k);
    c.save(); c.globalAlpha = lit ? 1 : .42; c.fillStyle = col; rr(x, y - 40, w, 80, 40); c.fill(); if (i === 6) { c.beginPath(); c.moveTo(x + w - 4, y - 40); c.lineTo(x + w + 44, y); c.lineTo(x + w - 4, y + 40); c.closePath(); c.fill(); }
    if (lit) { c.strokeStyle = K.gold; c.lineWidth = 5; rr(x, y - 40, w, 80, 40); c.stroke(); }
    const lab = i === 6 ? `${n} > 50` : (i < 3 ? `${n} · ${i === 1 ? '0–6' : '< ' + b}` : `${n} · ${a}–${b}`); c.font = '800 38px "DM Sans"'; const lw = c.measureText(lab).width;
    if (x + w + 18 + lw <= W - 30) txt(lab, x + w + 18, y + 2, 38, { w: 800, col: K.ink, al: 'left' }); else txt(lab, x - 18, y + 2, 38, { w: 800, col: K.ink, al: 'right' }); c.restore(); }); }
function fluteTag(x, y, s, k, t, name, col) { flute(x, y, s, k, t, col); tag(name, x, y + 120 * s, k, true, 40); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); fluteTag(320, 1150, 1.3, pop(t, T.bru - .3, .45), t, 'Brut', '#f2e6b0'); fluteTag(760, 1150, 1.3, pop(t, T.xd - .3, .45), t, 'Extra Dry', '#f0d890'); qmark(540, 900, 90, pop(t, T.dol - .4, .45));
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shBrut(t) { bgPaper(t, .1); chart(t, 'brut'); cubes(540, 330, .9, Math.min(5, Math.floor(seg(t, S.brut + .1, T.zuc) * 6))); }
function shXdry(t) { bgPaper(t, .1); chart(t, 'xdry'); const k = pop(t, T.xdol - .5, .45); if (k > 0) { tag('più dolce del Brut', 540, 330, k, true, 40); arrowLine(X0 + 12 * PX - 30, 470 + 3 * 120, X0 + 12 * PX - 130, 470 + 2 * 120 + 46, Math.min(1, k), K.wine, 7); } }
function shDry(t) { bgPaper(t, .1); chart(t, 'dry'); tag('Dry = secco', 540, 330, pop(t, S.dry + .3, .45), false, 40); }
function shDemi(t) { bgPaper(t, .1); chart(t, 'demi'); tag('Demi-Sec · Dolce', 540, 330, pop(t, S.demi + .2, .45), true, 40); }
function shZero(t) { bgPaper(t, .1); chart(t, 'zero'); tag('nessuno zucchero aggiunto', 540, 330, pop(t, T.nes - .3, .45), true, 36); }
function shXbrut(t) { bgPaper(t, .1); chart(t, 'xbrut'); tag('Extra Brut · 0–6', 540, 330, pop(t, S.xbrut + .2, .45), true, 40); }
function shTol(t) { bgPaper(t, .12); const k = pop(t, S.tol + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = K.foam; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(240, 560, 600, 360, 30); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = K.goldL; c.lineWidth = 6; rr(256, 576, 568, 328, 24); c.stroke(); txt('etichetta', 540, 640, 40, { serif: true, w: 800, col: K.bronze }); txt('9 g/l', 540, 760, 110, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const kb = pop(t, T.dif - .4, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); const y = 1100, gx = (g) => 160 + g * 50; c.strokeStyle = K.bronze; c.lineWidth = 5; c.beginPath(); c.moveTo(gx(0), y); c.lineTo(gx(15), y); c.stroke();
    c.fillStyle = 'rgba(184,134,43,.35)'; rr(gx(6), y - 30, gx(12) - gx(6), 60, 30); c.fill(); c.fillStyle = K.wine; c.beginPath(); c.arc(gx(9), y, 16, 0, 7); c.fill(); [6, 9, 12].forEach((g) => txt(String(g), gx(g), y + 60, 34, { w: 800, col: K.bronze })); c.restore(); }
  tag('± 3 g/l', 540, 1260, pop(t, T.t3 - .35, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); fluteTag(380, 1300, 1.1, 1, t, 'Brut', '#f2e6b0'); fluteTag(700, 1300, 1.1, 1, t, 'Extra Dry', '#f0d890');
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.brut - .05, shBrut, 0, 1], [S.xdry - .05, shXdry, 0, 1], [S.dry - .05, shDry, 0, 1], [S.demi - .05, shDemi, 0, 1], [S.zero - .05, shZero, 0, 1],
  [S.xbrut - .05, shXbrut, 0, 1], [S.tol - .05, shTol, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
