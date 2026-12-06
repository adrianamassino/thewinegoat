/* Reel "Crémant: French bubbles beyond Champagne" (Dec 2026) — uses kit.js, uses art.js. The eight French Crémant appellations (Alsace,
   Bourgogne, Loire, Jura, Savoie, Limoux, Die, Bordeaux) and Crémant de Luxembourg: traditional method (second fermentation in bottle),
   hand harvest, whole-bunch pressing, at most 100 litres of must from 150 kg of grapes, at least nine months on the lees (Wine Folly,
   Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'method', 'where', 'harvest', 'press', 'lees', 'lux', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/cremantmap.js']]);
let CR = null; KIT.after = () => { CR = mapP(window.CREMANTMAP); };
const T = {
  fra: wordT(LI('hook'), 'francia', .05), cha: wordT(LI('hook'), 'champagne', .45), cre: wordT(LI('hook'), 'crémant', .95),
  met: wordT(LI('method'), 'metodo', .25), sec: wordT(LI('method'), 'seconda', .55), bot: wordT(LI('method'), 'bottiglia', .95),
  ott: wordT(LI('where'), 'otto', .3), als: wordT(LI('where'), 'alsazia', .4), bor: wordT(LI('where'), 'borgogna', .5), loi: wordT(LI('where'), 'loira', .58), jur: wordT(LI('where'), 'jura', .66),
  sav: wordT(LI('where'), 'savoia', .74), lim: wordT(LI('where'), 'limoux', .82), die: wordT(LI('where'), 'die', .88), brd: wordT(LI('where'), 'bordeaux', .95),
  man: wordT(LI('harvest'), 'mano', .4), int: wordT(LI('harvest'), 'interi', .95),
  k150: wordT(LI('press'), '150', .1), l100: wordT(LI('press'), '100', .75), mos: wordT(LI('press'), 'mosto', .95),
  lie: wordT(LI('lees'), 'lieviti', .55), nov: wordT(LI('lees'), 'nove', .85),
  cr2: wordT(LI('lux'), 'crémant', .35), lux: wordT(LI('lux'), 'lussemburgo', .95),
  p2: wordT(LI('pay'), 'champagne', .9),
};
const PINS = [['alsace', 'Alsazia', 'als', 1], ['bourgogne', 'Borgogna', 'bor', -1], ['loire', 'Loira', 'loi', 1], ['jura', 'Jura', 'jur', 1], ['savoie', 'Savoia', 'sav', 1], ['limoux', 'Limoux', 'lim', 1], ['die', 'Die', 'die', -1], ['bordeaux', 'Bordeaux', 'brd', 1]];
const CHD = ['#ece88e', '#bcb04a'];
/* ---------- drawings ---------- */
function bubbleBottle(x, y, s, k, t, fizz) {   // a sparkling-wine bottle; fizz 0..1: the bubbles of the second fermentation rising inside
  bottleB(x, y, s, k, { glass: '#3a5a34', label: '#f6ecd4', capsule: '#c8c8c8', band: '#c8a040' }); if (k <= 0 || fizz <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.beginPath(); c.rect(-64, -80, 128, 70); c.rect(-64, 120, 128, 60); c.clip(); c.fillStyle = `rgba(240,230,170,${.8 * fizz})`; for (let i = 0; i < 26; i++) { const p = (t * .6 + rnd(i)) % 1; c.beginPath(); c.arc(-50 + rnd(i + 3) * 100, lerp(180, -80, p), 3 + rnd(i) * 4, 0, 7); c.fill(); } c.restore(); }
function basket(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(-60, -70, .5, CHD, .2, 1); grapes(10, -84, .52, CHD, -.1, 3); grapes(76, -66, .48, CHD, .3, 5);
  c.fillStyle = '#b8864a'; c.beginPath(); c.moveTo(-160, -40); c.lineTo(160, -40); c.lineTo(120, 110); c.lineTo(-120, 110); c.closePath(); c.fill(); c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 44, -40); c.lineTo(i * 34, 110); c.stroke(); }
  for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(-150 + j * 12, -2 + j * 40); c.lineTo(150 - j * 12, -2 + j * 40); c.stroke(); } c.restore(); }
function secateurs(x, y, s, k, rot) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(rot || 0); c.fillStyle = '#c8ccd2'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(60, -30, 110, -10); c.quadraticCurveTo(60, 0, 0, 10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(60, 30, 104, 22); c.quadraticCurveTo(60, 14, 0, -8); c.closePath(); c.fill(); c.fillStyle = '#b8262e'; rr(-120, -16, 120, 26, 12); c.fill(); c.save(); c.rotate(.35); rr(-120, -10, 120, 26, 12); c.fill(); c.restore();
  c.fillStyle = '#5a5a60'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.restore(); }
function crate(x, y, s, k, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(-70, -60, .45, CHD, .2, 2); grapes(0, -70, .48, CHD, -.1, 4); grapes(70, -58, .44, CHD, .3, 6);
  c.fillStyle = '#c8945a'; rr(-170, -30, 340, 140, 10); c.fill(); c.fillStyle = '#a8743a'; for (let i = 0; i < 3; i++) { c.fillRect(-170, -14 + i * 44, 340, 8); } c.fillStyle = K.foam; rr(-90, 20, 180, 60, 10); c.fill(); fitTxt(label, 0, 62, 40, 170, { serif: true, w: 800, col: K.ink }); c.restore(); }
function jug(x, y, s, k, v, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  const p = new Path2D('M-40,-170 L40,-170 L40,-120 Q130,-90 130,20 Q130,150 0,160 Q-130,150 -130,20 Q-130,-90 -40,-120 Z'); c.fillStyle = 'rgba(235,244,248,.95)'; c.fill(p); c.shadowColor = 'transparent';
  c.save(); c.clip(p); c.fillStyle = '#e8d070'; c.fillRect(-140, 160 - 300 * v, 280, 320); c.restore(); c.strokeStyle = 'rgba(90,110,130,.45)'; c.lineWidth = 5; c.stroke(p); fitTxt(label, 0, 60, 46, 200, { serif: true, w: 800, col: K.ink }); c.restore(); }
function lyingBottles(x, y, k, t, lees) {   // bottles lying in a stack, a line of lees in each
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let r = 0; r < 3; r++) for (let i = 0; i < 3 - (r === 2 ? 1 : 0); i++) { const bx = x + (i - 1) * 260 + (r === 2 ? 130 : 0), by = y - r * 110;
    c.save(); c.translate(bx, by); c.fillStyle = '#2e4a2a'; rr(-120, -44, 200, 88, 40); c.fill(); rr(70, -18, 70, 36, 14); c.fill(); c.fillStyle = '#c8c8c8'; rr(130, -20, 26, 40, 6); c.fill();
    c.fillStyle = `rgba(232,220,170,${.85 * lees})`; c.beginPath(); c.ellipse(-20, 30, 90, 10, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; rr(-100, -34, 150, 12, 6); c.fill(); c.restore(); }
  c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); for (let i = 0; i < 26; i++) { const p = (t * .25 + rnd(i)) % 1; c.fillStyle = 'rgba(233,201,121,.55)'; c.beginPath(); c.arc(60 + rnd(i + 4) * 960, lerp(1700, 600, p), 6 + rnd(i) * 9, 0, 7); c.fill(); }
  flute(300, 1240, 1.15, pop(t, S.hook + .05, .45), t); flute(540, 1200, 1.25, pop(t, S.hook + .15, .45), t); flute(780, 1240, 1.15, pop(t, S.hook + .25, .45), t, '#f0c8b0');
  tag('Francia', 540, 640, pop(t, T.fra - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shMethod(t) { bgPaper(t, .12); bubbleBottle(540, 900, 1.6, pop(t, S.method + .05, .45), t, io(seg(t, T.sec - .3, T.bot + .3)));
  const kt = pop(t, T.sec - .4, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); txt('2ª fermentazione', 540, 470, 60, { serif: true, w: 800, col: K.wine }); c.restore(); } arrowLine(540, 500, 540, 560, io(seg(t, T.sec - .2, T.sec + .2)), K.gold, 8);
  tag(TX.method, 540, 1450, pop(t, T.bot - .2, .45), true, 26); }
function shWhere(t) { sea(false); if (!CR) return; const M = CR.cr, s = .95, cx = 500, cy = 560;
  drawMap(M, s, cx, cy, [['ESP', '#e2d5b6', '#a89270', 1.5], ['AND', '#e2d5b6', '#a89270', 1], ['ITA', '#e2d5b6', '#a89270', 1.5], ['CHE', '#e2d5b6', '#a89270', 1.5], ['DEU', '#e2d5b6', '#a89270', 1.5], ['BEL', '#e2d5b6', '#a89270', 1.5], ['LUX', '#e2d5b6', '#a89270', 1.5], ['FRA', K.land, '#8a6a3a', 2.5]]);
  PINS.forEach(([k, name, tk, side], i) => { const [x, y] = mapAt(M, k, s, cx, cy), kk = pop(t, Math.min(T[tk] - .35, S.where + .2 + i * .25), .45); pin(x, y, kk); tag(name, x + side * (40 + name.length * 9), y - 40, pop(t, T[tk] - .25, .45), true, 28); });
  const kd = pop(t, T.ott - .3, .45); if (kd > 0) { c.save(); c.translate(150, 1390); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 90); txt('8', 0, 26, 92, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.where, 540, 1470, pop(t, T.brd, .45), true, 30); }
function shHarvest(t) { bgPaper(t, .12); basket(330, 1000, 1.25, pop(t, S.harvest + .05, .45)); secateurs(320, 640, 1.1, pop(t, T.man - .4, .45), -.4);
  const kp = pop(t, T.int - .6, .45); if (kp > 0) { c.save(); c.translate(800, 980); const z = Math.min(kp, 1.05); c.scale(z, z); c.fillStyle = '#8a5a2a'; rr(-120, -160, 240, 300, 20); c.fill(); c.fillStyle = '#6a4220'; for (let i = -2; i <= 2; i++) { c.fillRect(i * 46 - 6, -160, 12, 300); }
    c.fillStyle = '#5a5a60'; rr(-20, -260, 40, 110, 6); c.fill(); rr(-140, -280, 280, 30, 10); c.fill(); grapes(0, -40, .6, CHD, 0, 2); c.restore(); }
  arrowLine(520, 940, 640, 940, io(seg(t, T.int - .5, T.int)), K.gold, 9); tag('grappoli interi', 800, 1210, pop(t, T.int - .3, .45), true, 30); tag(TX.harvest, 540, 1450, pop(t, T.int, .45), true, 30); }
function shPress(t) { bgPaper(t, .12); crate(290, 900, 1.15, pop(t, S.press + .05, .45), '150 kg'); arrowLine(500, 900, 620, 900, io(seg(t, T.l100 - .6, T.l100 - .2)), K.gold, 10);
  jug(800, 900, 1.1, pop(t, T.l100 - .4, .45), io(seg(t, T.l100 - .3, T.mos + .2)) * .8, '100 L'); tag('al massimo', 800, 1130, pop(t, T.l100 - .1, .45), true, 32); tag(TX.press, 540, 1450, pop(t, T.mos, .45), true, 28); }
function shLees(t) { bgPaper(t, .12); lyingBottles(540, 1060, pop(t, S.lees + .05, .45), t, io(seg(t, T.lie - .4, T.lie + .4))); calendarPage(540, 560, .5, pop(t, T.nov - .4, .45), '9+', 'mesi');
  tag('lieviti', 540, 1210, pop(t, T.lie - .2, .45), false, 32); tag(TX.lees, 540, 1450, pop(t, T.nov, .45), true, 34); }
function shLux(t) { sea(false); if (!CR) return; const M = CR.cr, [cx, cy, s] = camEase([[0, 500, 560, .95], [S.lux + .2, 770, 210, 2.2]], t), kp = io(seg(t, T.lux - .5, T.lux + .2));
  drawMap(M, s, cx, cy, [['BEL', '#e2d5b6', '#a89270', 1.5], ['DEU', '#e2d5b6', '#a89270', 1.5], ['FRA', K.land, '#8a6a3a', 2.5], ['LUX', `rgba(184,134,43,${.3 + .5 * kp})`, '#7a5320', 3]]);
  const [x, y] = mapAt(M, 'lux', s, cx, cy); tag('Lussemburgo', x, y - 110, pop(t, T.lux - .3, .45), true, 38); flute(x + 250, y + 140, .6, pop(t, T.cr2 - .3, .45), t);
  tag(TX.lux, 540, 1470, pop(t, T.lux, .45), true, 34); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a26'); g.addColorStop(1, '#2a3040'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  flute(400, 1220, 1.0, 1, t); flute(660, 1230, 1.0, 1, t, '#f0c8b0'); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.method - .05, shMethod, 0, 1], [S.where - .05, shWhere, 0, 0], [S.harvest - .05, shHarvest, 0, 1], [S.press - .05, shPress, 0, 1], [S.lees - .05, shLees, 0, 1],
  [S.lux - .05, shLux, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
