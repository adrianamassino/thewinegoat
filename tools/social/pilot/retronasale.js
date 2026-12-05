/* Reel "Your nose works in your mouth too" (Dec 2026) — uses kit.js, uses art.js. The tongue detects only the basic tastes (sweet, salty,
   sour, bitter, umami); fruit, flowers, spices are aromas, perceived by smell; with wine in the mouth, aromas travel from the back of the
   mouth up to the nose: retronasal smell; that is why food tastes of little with a cold, why tasters draw air in with the wine, and why
   a fruit sweet with the nose pinched tastes only sweet (Wikipedia, "Retronasal smell"; Scientific American, "How do sight and smell
   affect taste?"; WSET Level 2/3 tasting technique). The head is a schematic cut, no real person. */
'use strict';
kitScenes(['hook', 'tongue', 'rest', 'path', 'name', 'cold', 'slurp', 'candy', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp']]);
const T = {
  nas: wordT(LI('hook'), 'naso', .4), boc: wordT(LI('hook'), 'bocca', .95),
  cin: wordT(LI('tongue'), 'cinque', .3), dol: wordT(LI('tongue'), 'dolce', .5), sal: wordT(LI('tongue'), 'salato', .6), aci: wordT(LI('tongue'), 'acido', .7), ama: wordT(LI('tongue'), 'amaro', .8), uma: wordT(LI('tongue'), 'umami', .97),
  fru: wordT(LI('rest'), 'frutta', .35), fio: wordT(LI('rest'), 'fiori', .5), spe: wordT(LI('rest'), 'spezie', .65), pro: wordT(LI('rest'), 'profumi', .95),
  sag: wordT(LI('path'), 'salgono', .5), gol: wordT(LI('path'), 'gola', .75), na2: wordT(LI('path'), 'naso', .97),
  ret: wordT(LI('name'), 'retronasale', .8),
  raf: wordT(LI('cold'), 'raffreddore', .4), nie: wordT(LI('cold'), 'niente', .97),
  asp: wordT(LI('slurp'), 'aspira', .35), na3: wordT(LI('slurp'), 'naso', .97),
  car: wordT(LI('candy'), 'caramella', .15), chi: wordT(LI('candy'), 'chiuso', .4), do2: wordT(LI('candy'), 'dolce', .6), apr: wordT(LI('candy'), 'apri', .7), arr: wordT(LI('candy'), '~', .93),
  p2: wordT(LI('pay'), 'gusto', .7),
};
const RED = ['#7a1a3a', '#3a0a1a'];
const PATH = [[150, 92], [70, 84], [24, 40], [26, -16], [110, -28], [236, 2]];
/* ---------- drawings ---------- */
function head(x, y, s, k, t, o = {}) {   // a schematic head in section, facing right: nose, mouth with tongue, throat; o.wine, o.path 0..1 (aromas rising to the nose), o.pinch (a clothespin), o.block (a cross on the nose)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-60, 330); c.lineTo(-70, 180); c.bezierCurveTo(-200, 120, -240, -60, -170, -200); c.bezierCurveTo(-100, -320, 120, -330, 190, -200); c.bezierCurveTo(215, -150, 215, -110, 225, -70);
    c.lineTo(292, 12); c.lineTo(236, 32); c.lineTo(246, 62); c.lineTo(232, 80); c.lineTo(244, 100); c.bezierCurveTo(230, 150, 190, 178, 140, 182); c.lineTo(110, 200); c.lineTo(90, 330); c.closePath(); };
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#f2d6c0'; P(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#b08a70'; c.lineWidth = 6; P(); c.stroke();
  c.fillStyle = '#e3c2aa'; c.beginPath(); c.ellipse(-60, -30, 34, 56, .1, 0, 7); c.fill(); c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(150, -110, 10, 0, 7); c.fill(); c.strokeStyle = '#8a6a50'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(120, -146); c.lineTo(178, -142); c.stroke();
  c.save(); P(); c.clip();
  c.fillStyle = '#e8b4ac'; c.beginPath(); c.moveTo(262, 4); c.bezierCurveTo(200, -44, 100, -62, 30, -34); c.bezierCurveTo(6, -14, 16, 8, 60, 10); c.bezierCurveTo(130, 10, 200, 22, 244, 28); c.closePath(); c.fill();
  c.strokeStyle = '#dca8a2'; c.lineWidth = 36; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, -18); c.quadraticCurveTo(-8, 40, 22, 340); c.stroke();
  c.fillStyle = '#c86a6a'; c.beginPath(); c.moveTo(234, 80); c.bezierCurveTo(180, 58, 90, 48, 38, 70); c.bezierCurveTo(28, 102, 60, 132, 140, 132); c.bezierCurveTo(190, 132, 222, 112, 238, 90); c.closePath(); c.fill();
  c.fillStyle = '#ec9090'; c.beginPath(); c.moveTo(222, 102); c.bezierCurveTo(170, 82, 90, 82, 48, 102); c.bezierCurveTo(60, 126, 140, 132, 212, 114); c.closePath(); c.fill();
  if (o.wine) { c.fillStyle = 'rgba(122,26,58,.85)'; c.beginPath(); c.ellipse(140, 96, 64, 13, 0, 0, 7); c.fill(); } c.restore();
  if (o.path > 0) { const n = PATH.length - 1, m = o.path * n; c.strokeStyle = '#b07ac0'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([22, 16]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(PATH[0][0], PATH[0][1]);
    let ex = PATH[0][0], ey = PATH[0][1], an = 0; for (let i = 1; i <= n; i++) { const u = Math.min(1, Math.max(0, m - (i - 1))); if (u <= 0) break; ex = lerp(PATH[i - 1][0], PATH[i][0], u); ey = lerp(PATH[i - 1][1], PATH[i][1], u); an = Math.atan2(PATH[i][1] - PATH[i - 1][1], PATH[i][0] - PATH[i - 1][0]); c.lineTo(ex, ey); }
    c.stroke(); c.setLineDash([]); c.fillStyle = '#b07ac0'; c.save(); c.translate(ex, ey); c.rotate(an); c.beginPath(); c.moveTo(18, 0); c.lineTo(-14, -16); c.lineTo(-14, 16); c.closePath(); c.fill(); c.restore(); }
  if (o.pinch > 0) { c.save(); c.globalAlpha = Math.min(1, o.pinch); c.translate(262, 8); c.rotate(-.5); c.fillStyle = '#d8a050'; rr(-14, -90, 28, 120, 8); c.fill(); rr(-14, -10, 28, 120, 8); c.fill(); c.fillStyle = '#9aa4ac'; rr(-22, -4, 44, 16, 6); c.fill(); c.restore(); }
  c.restore(); if (o.block > 0) crossX(x + 250 * z, y - 10 * z, 70 * z, o.block); }
function tongueBig(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e88a8a'; c.beginPath(); c.moveTo(-200, -120); c.bezierCurveTo(-220, 120, -120, 260, 0, 260); c.bezierCurveTo(120, 260, 220, 120, 200, -120); c.closePath(); c.fill();
  c.strokeStyle = '#c86a6a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -110); c.lineTo(0, 200); c.stroke(); c.fillStyle = 'rgba(200,100,100,.35)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(-160 + rnd(i) * 320, -100 + rnd(i + 5) * 320, 6, 0, 7); c.fill(); } c.restore(); }
function candy(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.2 + Math.sin(t * 2) * .05); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8504a';
  c.beginPath(); c.moveTo(-90, 0); c.lineTo(-170, -60); c.lineTo(-170, 60); c.closePath(); c.fill(); c.beginPath(); c.moveTo(90, 0); c.lineTo(170, -60); c.lineTo(170, 60); c.closePath(); c.fill();
  c.fillStyle = '#f26a5a'; c.beginPath(); c.ellipse(0, 0, 100, 66, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 10; c.lineCap = 'round'; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-60 + i * 30, -50); c.lineTo(-20 + i * 30, 50); c.stroke(); } c.restore(); }
function cube(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbfbf6'; c.strokeStyle = '#c8ccd4'; c.lineWidth = 5; c.beginPath(); c.moveTo(-50, -20); c.lineTo(0, -45); c.lineTo(50, -20); c.lineTo(50, 40); c.lineTo(0, 65); c.lineTo(-50, 40); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-50, -20); c.lineTo(0, 5); c.lineTo(50, -20); c.moveTo(0, 5); c.lineTo(0, 65); c.stroke(); c.restore(); }
function plateQ(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbfbf6'; c.beginPath(); c.ellipse(0, 0, 170, 60, 0, 0, 7); c.fill(); c.strokeStyle = '#d8d0c0'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 120, 40, 0, 0, 7); c.stroke();
  c.fillStyle = '#a0522d'; c.beginPath(); c.ellipse(0, -14, 80, 30, 0, 0, 7); c.fill(); c.restore(); }
function airLines(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8ab8d8'; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1, xx = x + 160 - ph * 140, yy = y - 30 + i * 30; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 80, yy); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); head(450, 1120, 1.25, pop(t, .35, .5), t, { wine: 1, path: seg(t, T.boc - .5, T.boc + 1) }); glass(860, 1300, .7, RED[0], RED[1], .6, t); }
function shTongue(t) { bgPaper(t, .1); tongueBig(540, 1100, 1.1, pop(t, S.tongue + .05, .45)); tag(TX.five, 540, 470, pop(t, T.cin - .3, .45), true, 50);
  [[TX.sweet, T.dol, 230, 650], [TX.salty, T.sal, 540, 650], [TX.sour, T.aci, 850, 650], [TX.bitter, T.ama, 380, 780], [TX.umami, T.uma, 700, 780]].forEach(([lab, a, x, y]) => tag(lab, x, y, pop(t, a - .25, .45), false, 44)); }
function shRest(t) { bgPaper(t, .1); glass(300, 1250, 1.05, RED[0], RED[1], .65, t); [['cherry', 780, 640, T.fru], ['rose', 780, 940, T.fio], ['spice', 780, 1240, T.spe]].forEach(([k, x, y, a]) => aromaDisc(k, x, y, pop(t, a - .4, .45), null, { r: 105 }));
  tag(TX.aromas, 300, 560, pop(t, T.pro - .4, .45), true, 40); }
function shPath(t) { bgPaper(t, .1); head(480, 1020, 1.6, 1, t, { wine: 1, path: seg(t, T.sag - .5, T.na2 + .2) }); }
function shName(t) { bgPaper(t, .1); head(480, 1060, 1.45, 1, t, { wine: 1, path: 1 }); tag(TX.retro, 540, 470, pop(t, T.ret - .4, .45), true, 56); }
function shCold(t) { bgPaper(t, .1); head(380, 1000, 1.15, 1, t, { block: pop(t, T.raf - .3, .45) }); plateQ(780, 1330, .9, pop(t, T.raf, .45)); qmark(780, 1130, 70, pop(t, T.nie - .5, .45)); tag(TX.cold, 540, 470, pop(t, T.raf - .2, .45), true, 50); }
function shSlurp(t) { bgPaper(t, .1); head(430, 1020, 1.4, 1, t, { wine: 1, path: seg(t, T.asp, T.na3) }); airLines(430 + 250 * 1.4, 1020 + 90 * 1.4, seg(t, T.asp - .5, T.asp + 1.2), t); tag(TX.slurp, 540, 470, pop(t, T.asp - .2, .45), true, 50); }
function shCandy(t) { bgPaper(t, .1); const open = seg(t, T.apr - .2, T.apr + .3); head(400, 1060, 1.2, 1, t, { pinch: 1 - open, path: open > 0 ? seg(t, T.apr, T.arr + .3) : 0 }); candy(830, 700, .9, pop(t, T.car - .3, .45), t); tag(TX.candy, 760, 860, pop(t, T.car - .1, .45), false, 36);
  cube(830, 1150, 1.2, pop(t, T.do2 - .3, .45) * (1 - .6 * open)); tag(TX.sweet, 830, 1290, pop(t, T.do2 - .2, .45), true, 40); aromaDisc('cherry', 900, 1450 - 40, pop(t, T.arr - .4, .45), null, { r: 80 }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); head(420, 1250, 1, 1, t, { wine: 1, path: 1 }); glass(830, 1320, .7, RED[0], RED[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.tongue - .05, shTongue, 0, 1], [S.rest - .05, shRest, 0, 1], [S.path - .05, shPath, 0, 1], [S.name - .05, shName, 0, 1], [S.cold - .05, shCold, 0, 1],
  [S.slurp - .05, shSlurp, 0, 1], [S.candy - .05, shCandy, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
