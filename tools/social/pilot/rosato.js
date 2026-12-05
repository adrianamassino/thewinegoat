/* Reel "Rosé: not a mix of white and red" (Dec 2026) — uses kit.js, uses art.js. In the EU a still rosé may not be made by blending
   white and red wine; the best-known exception is rosé Champagne (blending allowed for sparkling wine); the colour of red wine comes
   from the skins (the juice of nearly all grapes is clear); rosé: short contact with the skins (a few hours to a couple of days), or
   direct pressing (very pale rosés), or saignée (salasso: some pink juice bled off a tank meant for red); in 2009 the EU proposed to
   allow blending, producers protested and the proposal was withdrawn (Decanter, BKWine 2009; EU wine-making rules; WSET Level 3).
   Everything is drawn. */
'use strict';
kitScenes(['hook', 'champ', 'skins', 'hours', 'press', 'sal', 'eu', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp']]);
const T = {
  mes: wordT(LI('hook'), 'mescolando', .35), bia: wordT(LI('hook'), 'bianco', .6), ros: wordT(LI('hook'), 'rosso', .95), h2: LNt('hook', 1), fer: wordT(LI('hook', 1), 'fermi', .6), vie: wordT(LI('hook', 1), 'vietato', .95),
  ecc: wordT(LI('champ'), 'leccezione', .15), cha: wordT(LI('champ'), 'champagne', .75),
  buc: wordT(LI('skins'), 'bucce', .45), suc: wordT(LI('skins'), 'succo', .6), chi: wordT(LI('skins'), 'chiaro', .95),
  bu2: wordT(LI('hours'), 'bucce', .55), ore: wordT(LI('hours'), 'ore', .75), gio: wordT(LI('hours'), 'giorni', .95),
  pre: wordT(LI('press'), 'pressano', .3), chs: wordT(LI('press'), 'chiarissimi', .95),
  sal: wordT(LI('sal'), 'salasso', .2), mos: wordT(LI('sal'), 'mosto', .5), vas: wordT(LI('sal'), 'vasca', .75),
  y09: wordT(LI('eu'), '2009', .1), mis: wordT(LI('eu'), 'miscela', .4), pro: wordT(LI('eu'), 'protestarono', .65), rit: wordT(LI('eu'), 'ritirata', .95),
  p2: wordT(LI('pay'), 'sé', .95),
};
const RO = ['#f0a0b0', '#d8708a'], PALE = ['#f8d8d8', '#f0c0c4'], RED = ['#9a2a3a', '#4a0814'];
/* ---------- drawings ---------- */
function berryCut(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = '#3a1a3a'; c.beginPath(); c.ellipse(0, 0, r, r * 1.1, 0, 0, 7); c.fill();
  c.shadowColor = 'transparent'; const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r * .9); g.addColorStop(0, '#f2f4d8'); g.addColorStop(1, '#d8e0a8'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r * .84, r * .95, 0, 0, 7); c.fill(); c.restore(); }
function pressR(x, y, s, k, t, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a4a2a'; c.fillRect(-170, 120, 340, 40); c.fillStyle = '#8a6234'; for (let i = 0; i < 9; i++) c.fillRect(-140 + i * 32, -60, 22, 180);
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 10; [-30, 70].forEach((yy) => { c.beginPath(); c.moveTo(-150, yy); c.lineTo(150, yy); c.stroke(); }); c.fillStyle = '#4a4a4a'; c.fillRect(-12, -260, 24, 200); c.fillRect(-120, -80, 240, 26);
  c.fillStyle = col; c.beginPath(); c.moveTo(150, 140); c.quadraticCurveTo(200, 150, 205, 205); c.lineTo(195, 205); c.quadraticCurveTo(190, 160, 150, 152); c.fill(); c.restore(); }
function jug(x, y, s, k, fill, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(-70, -100); c.lineTo(70, -100); c.lineTo(90, 100); c.lineTo(-90, 100); c.closePath(); c.fill();
  c.save(); c.clip(); c.fillStyle = col; c.fillRect(-100, 100 - 200 * fill, 200, 200 * fill); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-70, -100); c.lineTo(70, -100); c.lineTo(90, 100); c.lineTo(-90, 100); c.closePath(); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 96);
  glass(210, 950, .62 * Math.min(1, pop(t, T.bia - .5, .45)), '#f4ecb8', '#e4d488', .8, t); txt('+', 375, 950, 90, { w: 800, col: K.ink }); glass(540, 950, .62 * Math.min(1, pop(t, T.ros - .5, .45)), RED[0], RED[1], .8, t);
  txt('=', 705, 950, 90, { w: 800, col: K.ink }); glass(870, 950, .62 * Math.min(1, pop(t, T.ros - .2, .45)), RO[0], RO[1], .8, t); qmark(870, 700, 56, pop(t, T.ros, .4));
  crossX(540, 950, 300, pop(t, T.vie - .3, .4)); stamp(TX.no, 540, 1340, pop(t, T.vie - .2, .4), -.06); tag(TX.still, 540, 1460, pop(t, T.fer - .3, .45), false, 40); }
function shChamp(t) { bgPaper(t, .15); flute(540, 980, 1.5, pop(t, S.champ + .05, .5), t, '#f4b8c0'); tag(TX.champ, 540, 1370, pop(t, T.cha - .4, .45), true, 46); }
function shSkins(t) { bgPaper(t, .1); berryCut(540, 860, 260, pop(t, S.skins + .05, .5)); arrowLine(880, 560, 760, 680, seg(t, T.buc - .4, T.buc), K.wine, 8); tag(TX.skins, 760, 470, pop(t, T.buc - .3, .45), true, 42);
  tag(TX.juice, 540, 1240, pop(t, T.chi - .5, .45), false, 46); }
function shHours(t) { bgPaper(t, .1); const u = seg(t, T.bu2 - .3, CE.hours - .3), col = `rgb(${Math.round(lerp(248, 214, u))},${Math.round(lerp(220, 110, u))},${Math.round(lerp(220, 138, u))})`;
  tankS(400, 860, 1, pop(t, S.hours + .05, .5), t, { fill: col, level: 50, bunches: GR.black }); const ck = pop(t, T.ore - .5, .45); if (ck > 0) { c.save(); c.translate(820, 760); c.scale(Math.min(ck, 1.05), Math.min(ck, 1.05)); disc(0, 0, 120, { bg: '#fffaf0' });
    c.strokeStyle = K.ink; c.lineWidth = 8; c.lineCap = 'round'; const an = -Math.PI / 2 + u * Math.PI * 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * 80, Math.sin(an) * 80); c.stroke(); c.restore(); }
  tag(TX.hours, 820, 960, pop(t, T.gio - .5, .45), true, 40); }
function shPress(t) { bgPaper(t, .1); const gk = pop(t, S.press + .05, .45); if (gk > 0) { c.save(); c.translate(200, 820); c.scale(.8 * Math.min(gk, 1.05), .8 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); }
  pressR(520, 860, .85, pop(t, S.press + .2, .45), t, PALE[0]); glass(860, 900, .75 * Math.min(1, pop(t, T.chs - .6, .45)), PALE[0], PALE[1], .8, t); tag(TX.press, 520, 470, pop(t, T.pre - .3, .45), true, 46); tag(TX.pale, 860, 1180, pop(t, T.chs - .3, .45), false, 40); }
function shSal(t) { bgPaper(t, .1); tankS(380, 860, 1, pop(t, S.sal + .05, .5), t, { fill: RED[0], level: 40 }); const fk = seg(t, T.mos - .3, CE.sal - .3);
  if (fk > 0) { c.fillStyle = RO[0]; c.fillRect(560, 1060, 120, 14); c.fillRect(668, 1060, 12, 70 + 10 * Math.sin(t * 9)); } jug(760, 1200, .9, pop(t, T.mos - .5, .45), fk * .7, RO[0]); tag(TX.sal, 540, 470, pop(t, T.sal - .2, .45), true, 52); }
function shEu(t) { bgPaper(t, .1); calendarPage(540, 760, .8, pop(t, S.eu + .05, .45), '2009', 'UE'); const gk = pop(t, T.mis - .4, .45); if (gk > 0) { c.save(); c.globalAlpha = Math.min(1, gk); glass(300, 1180, .45, '#f4ecb8', '#e4d488', .8, t); txt('+', 420, 1180, 70, { w: 800, col: K.ink }); glass(540, 1180, .45, RED[0], RED[1], .8, t); c.restore(); }
  stamp(TX.eu, 540, 1180, pop(t, T.rit - .5, .4), -.08); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1a3a'); g.addColorStop(1, '#a8506a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  glass(380, 1200, .9, RO[0], RO[1], .8, t); glass(700, 1200, .9, PALE[0], PALE[1], .8, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.champ - .05, shChamp, 0, 1], [S.skins - .05, shSkins, 0, 1], [S.hours - .05, shHours, 0, 1], [S.press - .05, shPress, 0, 1], [S.sal - .05, shSal, 0, 1],
  [S.eu - .05, shEu, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
