/* Reel "Food and wine: the basic rules" (Dec 2026) — uses kit.js, uses art.js. Sweetness in food makes a wine taste more bitter and more
   acidic, so with a dessert the wine should be at least as sweet; salt makes a wine taste softer and less bitter; acidity in food makes
   the wine taste rounder and fruitier; chilli heat increases the burn of alcohol and bitterness, so spicy dishes suit low-alcohol,
   perhaps off-dry wines; with fatty dishes the wine's acidity and tannin cleanse the palate (WSET Level 2/3: food and wine).
   Everything is drawn. */
'use strict';
kitScenes(['hook', 'sweet', 'rule', 'salt', 'acidf', 'spicy', 'offdry', 'fat', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp']]);
const T = {
  buo: wordT(LI('hook'), 'buonissimo', .35), sba: wordT(LI('hook'), 'sbagliato', .5), pia: wordT(LI('hook'), 'piatto', .95),
  dol: wordT(LI('sweet'), 'dolce', .1), ama: wordT(LI('sweet'), 'amaro', .75), aci: wordT(LI('sweet'), 'acido', .95),
  des: wordT(LI('rule'), 'dessert', .35), alm: wordT(LI('rule'), 'almeno', .75),
  sal: wordT(LI('salt'), 'sale', .1), mor: wordT(LI('salt'), 'morbido', .65),
  acf: wordT(LI('acidf'), 'lacidità', .2), rot: wordT(LI('acidf'), 'rotondo', .8),
  pic: wordT(LI('spicy'), 'piccante', .1), alc: wordT(LI('spicy'), 'dellalcol', .65),
  poc: wordT(LI('offdry'), 'poco', .55), abb: wordT(LI('offdry'), 'abboccato', .95),
  gra: wordT(LI('fat'), 'grassi', .2), pul: wordT(LI('fat'), 'puliscono', .85),
  p2: wordT(LI('pay'), 'piatto', .95),
};
const RED = ['#9a2a3a', '#4a0814'], WH = ['#f1edb8', '#ddd38a'], GOLD = ['#f2c860', '#c98a2a'];
/* ---------- drawings ---------- */
function plate(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; c.fillStyle = '#fffdf6'; c.beginPath(); c.ellipse(0, 0, 210, 70, 0, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#e8dcc0'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 150, 46, 0, 0, 7); c.stroke(); c.restore(); }
function cake(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2d8a8'; c.beginPath(); c.moveTo(-110, 40); c.lineTo(110, 40); c.lineTo(110, -50); c.lineTo(-110, -110); c.closePath(); c.fill();
  c.fillStyle = '#f6a8b8'; c.beginPath(); c.moveTo(-110, -110); c.lineTo(110, -50); c.lineTo(110, -26); c.lineTo(-110, -86); c.fill(); c.fillStyle = '#e04a5a'; c.beginPath(); c.arc(-60, -112, 18, 0, 7); c.fill(); c.fillStyle = '#c98a5a'; c.fillRect(-110, -10, 220, 10); c.restore(); }
function shaker(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.5 + Math.sin(t * 6) * .08); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(230,240,246,.85)'; c.strokeStyle = '#9aa6b0'; c.lineWidth = 6; rr(-55, -80, 110, 180, 26); c.fill(); c.stroke();
  c.fillStyle = '#b8c2ca'; rr(-60, -120, 120, 50, 20); c.fill(); c.fillStyle = '#5a6a76'; [[-24, -100], [0, -106], [24, -100]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 5, 0, 7); c.fill(); }); c.fillStyle = '#fff'; c.fillRect(-46, 10, 92, 80); c.restore();
  for (let i = 0; i < 8; i++) { const ph = (t * .9 + i / 8) % 1; c.fillStyle = `rgba(255,255,255,${1 - ph})`; c.strokeStyle = 'rgba(150,160,170,.6)'; c.lineWidth = 1; c.beginPath(); c.rect(x - 70 + rnd(i) * 40 + ph * 60, y - 80 + ph * 220, 7, 7); c.fill(); c.stroke(); } }
function fish(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8d6e0'; c.beginPath(); c.moveTo(-150, 0); c.quadraticCurveTo(-30, -90, 110, 0); c.quadraticCurveTo(-30, 90, -150, 0); c.fill();
  c.beginPath(); c.moveTo(100, 0); c.lineTo(170, -60); c.lineTo(170, 60); c.closePath(); c.fill(); c.fillStyle = '#3a4a56'; c.beginPath(); c.arc(-100, -10, 9, 0, 7); c.fill(); c.strokeStyle = '#9aaebc'; c.lineWidth = 4; [-40, 0, 40].forEach((a) => { c.beginPath(); c.arc(a, 0, 40, -.8, .8); c.stroke(); }); c.restore(); }
function lemonW(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2d23a'; c.beginPath(); c.arc(0, 0, 80, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = '#fbeea0'; c.beginPath(); c.arc(0, 0, 66, Math.PI, 0); c.closePath(); c.fill();
  c.strokeStyle = '#f2d23a'; c.lineWidth = 5; for (let i = 1; i < 6; i++) { const an = Math.PI + i / 6 * Math.PI; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * 64, Math.sin(an) * 64); c.stroke(); } c.restore(); }
function chili(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.4); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(-120, -20, 120, 20); g.addColorStop(0, '#e83a2a'); g.addColorStop(1, '#a8141a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-110, -20); c.quadraticCurveTo(40, -60, 150, 40); c.quadraticCurveTo(30, 30, -110, 30); c.closePath(); c.fill(); c.fillStyle = '#4a8a2a'; rr(-150, -26, 52, 46, 18); c.fill(); c.strokeStyle = '#4a8a2a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-150, 0); c.quadraticCurveTo(-190, -10, -200, -50); c.stroke(); c.restore(); }
function flames(x, y, s, t, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = Math.min(1, k); [['#f2a83a', 1], ['#e8602a', .7], ['#f2d23a', .4]].forEach(([col, sc], i) => { c.fillStyle = col; c.beginPath(); const h = 120 * sc * (1 + .08 * Math.sin(t * 9 + i));
  c.moveTo(-60 * sc, 0); c.quadraticCurveTo(-70 * sc, -h * .6, 0, -h); c.quadraticCurveTo(70 * sc, -h * .6, 60 * sc, 0); c.closePath(); c.fill(); }); c.restore(); }
function steak(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(-150, -10); c.bezierCurveTo(-140, -80, 60, -90, 140, -40); c.bezierCurveTo(170, 20, 100, 70, -20, 66); c.bezierCurveTo(-120, 62, -160, 40, -150, -10); c.fill();
  c.strokeStyle = '#f2e2c8'; c.lineWidth = 14; c.beginPath(); c.moveTo(-130, -30); c.bezierCurveTo(-110, -70, 40, -76, 120, -36); c.stroke(); c.strokeStyle = '#5a2218'; c.lineWidth = 6; [-60, -10, 40, 90].forEach((a) => { c.beginPath(); c.moveTo(a - 30, -30); c.lineTo(a + 20, 30); c.stroke(); }); c.restore(); }
function effect(x, y, k, up, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = up ? '#b3262e' : '#2e7a4a'; c.beginPath(); if (up) { c.moveTo(x, y - 40); c.lineTo(x + 34, y + 10); c.lineTo(x - 34, y + 10); } else { c.moveTo(x, y + 40); c.lineTo(x + 34, y - 10); c.lineTo(x - 34, y - 10); } c.fill(); c.restore(); if (lab) tag(lab, x, y + 90, k, false, 36); }
function gauge(x, y, v, k, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 150, y - 22, 300, 44, 22); c.fill(); c.fillStyle = '#c98a2a'; rr(x - 150, y - 22, 300 * v, 44, 22); c.fill(); c.restore(); if (lab) txt(lab, x, y + 60, 32, { w: 700, col: K.bronze }); }
function face(x, y, r, k, happy) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = happy ? '#f2c84a' : '#e8b0a0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = K.ink; [[-r * .35, -r * .2], [r * .35, -r * .2]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, r * .1, 0, 7); c.fill(); }); c.strokeStyle = K.ink; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath();
  if (happy) c.arc(0, r * .1, r * .45, .2, Math.PI - .2); else { c.moveTo(-r * .4, r * .45); c.quadraticCurveTo(-r * .2, r * .25, 0, r * .45); c.quadraticCurveTo(r * .2, r * .65, r * .4, r * .4); } c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(330, 1250, 1.1, RED[0], RED[1], .7, t * Math.min(1, pop(t, .3, .5))); plate(740, 1200, 1.1, pop(t, .5, .5)); steak(740, 1160, .7, pop(t, .7, .5));
  const a = pop(t, T.buo - .3, .4), b = pop(t, T.sba - .3, .4); face(330, 760, 70, a, true); face(740, 760, 70, b, false); }
function shSweet(t) { bgPaper(t, .1); plate(300, 1080, .95, pop(t, S.sweet + .05, .45)); cake(300, 1040, .95, pop(t, T.dol - .3, .45)); glass(780, 1250, 1.05, RED[0], RED[1], .7, t);
  tag(TX.sweet, 300, 1230, pop(t, T.dol - .2, .45), true, 40); effect(780, 560, pop(t, T.ama - .4, .45), true, TX.bitter); }
function shRule(t) { bgPaper(t, .1); plate(290, 1080, .95, 1); cake(290, 1040, .95, 1); glass(790, 1250, 1.05, GOLD[0], GOLD[1], .7, t); txt('≥', 540, 1000, 160, { w: 800, col: K.wine });
  tag(TX.rule, 540, 520, pop(t, T.alm - .4, .45), true, 40); tag(TX.sweet, 290, 1230, pop(t, T.des - .3, .45), false, 36); }
function shSalt(t) { bgPaper(t, .1); shaker(300, 950, 1.15, pop(t, S.salt + .05, .45), t); glass(780, 1250, 1.05, RED[0], RED[1], .7, t); tag(TX.salt, 300, 1250, pop(t, T.sal - .2, .45), true, 42); effect(780, 560, pop(t, T.mor - .4, .45), false, TX.soft); }
function shAcidf(t) { bgPaper(t, .1); plate(300, 1120, 1, 1); fish(300, 1090, .85, pop(t, S.acidf + .05, .45)); lemonW(300, 900, .8, pop(t, T.acf - .3, .45)); glass(790, 1250, 1.05, WH[0], WH[1], .7, t);
  tag(TX.acidf, 300, 1280, pop(t, T.acf - .2, .45), true, 40); effect(790, 560, pop(t, T.rot - .4, .45), false, TX.round); }
function shSpicy(t) { bgPaper(t, .1); chili(300, 1050, 1.15, pop(t, S.spicy + .05, .45), t); flames(300, 960, .9, t, seg(t, T.pic, T.pic + .5)); glass(790, 1250, 1.05, RED[0], RED[1], .7, t);
  tag(TX.spicy, 300, 1250, pop(t, T.pic - .2, .45), true, 42); effect(790, 560, pop(t, T.alc - .4, .45), true, TX.burn); }
function shOffdry(t) { bgPaper(t, .1); chili(290, 1050, 1, 1, t); glass(790, 1150, 1.05, WH[0], WH[1], .7, t); sugar(890, 860, 1.4 * Math.min(1, pop(t, T.abb - .4, .45)), .2);
  gauge(290, 1300, .35, pop(t, T.poc - .3, .45), '% vol'); tag(TX.offdry, 540, 520, pop(t, T.poc - .2, .45), true, 40); }
function shFat(t) { bgPaper(t, .1); plate(300, 1120, 1, pop(t, S.fat + .05, .45)); steak(300, 1080, .85, pop(t, S.fat + .15, .45)); glass(790, 1250, 1.05, RED[0], RED[1], .7, t);
  const ck = seg(t, T.pul - .4, T.pul + .5); if (ck > 0) for (let i = 0; i < 6; i++) sparkle(560 + rnd(i) * 120, 780 + rnd(i + 2) * 260, ck * (.6 + .4 * Math.sin(t * 6 + i)), 5, 22);
  tag(TX.fat, 300, 1270, pop(t, T.gra - .3, .45), true, 42); tag(TX.clean, 540, 520, pop(t, T.pul - .3, .45), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24101a'); g.addColorStop(1, '#4a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); plate(720, 1420, 1, 1); steak(720, 1385, .65, 1); glass(330, 1460, .95, RED[0], RED[1], .7, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.sweet - .05, shSweet, 0, 1], [S.rule - .05, shRule, 0, 1], [S.salt - .05, shSalt, 0, 1], [S.acidf - .05, shAcidf, 0, 1], [S.spicy - .05, shSpicy, 0, 1],
  [S.offdry - .05, shOffdry, 0, 1], [S.fat - .05, shFat, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
