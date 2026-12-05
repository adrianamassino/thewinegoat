/* Reel "The Speyer bottle: 1,700 years old and never opened" (Dec 2026) — uses kit.js, uses art.js. The oldest known unopened bottle of
   wine: found in 1867 near Speyer (Spira), Germany, in the 4th-century tomb of a Roman nobleman; dated about 325–350 AD; 1.5 litres,
   yellow-green glass with dolphin-shaped handles; olive oil was poured on the wine to keep air out, and it was sealed with hot wax; on
   show at the Historical Museum of the Palatinate in Speyer; never opened, for fear of how the contents would react to air (Wikipedia,
   "Speyer wine bottle"; Atlas Obscura; Wines of Germany, "The Roman wine of Speyer"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'found', 'age', 'glass', 'oil', 'wax', 'museum', 'never', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp']]);
const T = {
  ant: wordT(LI('hook'), 'antica', .4), chi: wordT(LI('hook'), 'chiusa', .95),
  y67: wordT(LI('found'), '1867', .25), spi: wordT(LI('found'), 'spira', .4), tom: wordT(LI('found'), 'tomba', .7), rom: wordT(LI('found'), 'romano', .97),
  qua: wordT(LI('age'), 'quarto', .2), y17: wordT(LI('age'), '1700', .85),
  vet: wordT(LI('glass'), 'vetro', .1), lit: wordT(LI('glass'), 'litro', .35), man: wordT(LI('glass'), 'manici', .7), del: wordT(LI('glass'), 'delfino', .97),
  ari: wordT(LI('oil'), 'dallaria', .35), ver: wordT(LI('oil'), 'versarono', .5), str: wordT(LI('oil'), 'strato', .7),
  cer: wordT(LI('wax'), 'cera', .9),
  mus: wordT(LI('museum'), 'museo', .4), pal: wordT(LI('museum'), 'palatinato', .75),
  ape: wordT(LI('never'), 'aperta', .25), esp: wordT(LI('never'), 'esperti', .4), ar2: wordT(LI('never'), 'allaria', .97),
  p2: wordT(LI('pay'), 'sotto', .5),
};
/* ---------- drawings ---------- */
function speyer(x, y, s, k, o = {}) {   // the bottle: yellow-green glass, amphora-like shoulders, two dolphin handles; o.wine, o.oil 0..1 (the oil layer), o.wax 0..1 (the seal), o.glow
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  if (o.glow) { const g = c.createRadialGradient(0, 0, 40, 0, 0, 420); g.addColorStop(0, `rgba(255,230,150,${.35 * o.glow})`); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; c.fillRect(-440, -440, 880, 880); }
  const P = () => { c.beginPath(); c.moveTo(-34, -300); c.lineTo(34, -300); c.lineTo(30, -170); c.bezierCurveTo(150, -150, 190, -60, 180, 40); c.bezierCurveTo(170, 160, 120, 230, 0, 240); c.bezierCurveTo(-120, 230, -170, 160, -180, 40); c.bezierCurveTo(-190, -60, -150, -150, -30, -170); c.closePath(); };
  c.save(); P(); c.clip(); c.fillStyle = 'rgba(214,214,120,.42)'; c.fillRect(-200, -320, 400, 580); if (o.wine) { c.fillStyle = 'rgba(190,140,40,.75)'; c.fillRect(-200, 70, 400, 200); }
  if (o.oil > 0) { c.fillStyle = `rgba(150,160,40,${.85 * Math.min(1, o.oil)})`; c.fillRect(-200, 70 - 46 * Math.min(1, o.oil), 400, 46 * Math.min(1, o.oil)); }
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-110, -20, 22, 110, -.12, 0, 7); c.fill(); c.restore();
  c.strokeStyle = 'rgba(120,120,40,.9)'; c.lineWidth = 7; P(); c.stroke();
  [-1, 1].forEach((d) => { c.save(); c.scale(d, 1); c.strokeStyle = 'rgba(150,150,60,.95)'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, -230); c.bezierCurveTo(150, -250, 220, -150, 160, -80); c.stroke();
    c.fillStyle = 'rgba(150,150,60,.95)'; c.beginPath(); c.ellipse(120, -244, 30, 14, -.3, 0, 7); c.fill(); c.beginPath(); c.moveTo(96, -240); c.lineTo(72, -262); c.lineTo(76, -232); c.fill(); c.fillStyle = 'rgba(60,60,20,.8)'; c.beginPath(); c.arc(132, -248, 4, 0, 7); c.fill(); c.restore(); });
  if (o.wax > 0) { c.fillStyle = `rgba(160,40,40,${Math.min(1, o.wax)})`; rr(-44, -330, 88, 44, 14); c.fill(); for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(-28 + i * 28, -286 + 18 * o.wax * (1 + (i % 2)), 9, 18 * o.wax, 0, 0, 7); c.fill(); } }
  c.restore(); }
function sarcophagus(x, y, s, k, open) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.fillStyle = '#d6cbb4'; rr(-360, -110, 720, 260, 18); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,100,70,.5)'; c.lineWidth = 6; rr(-330, -80, 660, 200, 12); c.stroke(); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-300 + i * 75, -60); c.quadraticCurveTo(-262 + i * 75, 20, -300 + i * 75, 100); c.stroke(); }
  c.save(); c.translate(open * 170, -open * 50); c.rotate(open * .12); c.fillStyle = '#c8bca2'; rr(-380, -160, 760, 56, 14); c.fill(); c.restore(); c.restore(); }
function vitrine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a3a22'; rr(-230, 300, 460, 180, 14); c.fill(); c.fillStyle = '#7a5232'; rr(-250, 280, 500, 40, 10); c.fill();
  c.fillStyle = 'rgba(205,228,238,.25)'; c.strokeStyle = 'rgba(150,175,190,.9)'; c.lineWidth = 8; rr(-220, -380, 440, 660, 14); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 10; c.beginPath(); c.moveTo(-170, -320); c.lineTo(-120, -200); c.stroke();
  c.fillStyle = '#f6ecd4'; rr(-90, 352, 180, 70, 8); c.fill(); c.restore(); }
function corkscrew(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a5a30'; rr(-110, -150, 220, 46, 22); c.fill(); c.strokeStyle = '#8a929a'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, -110); c.lineTo(0, -60); c.stroke();
  c.lineWidth = 9; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; c.lineTo(Math.sin(u * 6.28 * 4) * 26, -60 + u * 200); } c.stroke(); c.restore(); }
function airPuffs(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8ab8d8'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1, yy = y - 120 + i * 120, xx = x - 260 + ph * 120; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 50, yy - 30, xx + 100, yy); c.quadraticCurveTo(xx + 130, yy + 20, xx + 110, yy + 40); c.stroke(); } c.restore(); }
function jug(x, y, s, k, tilt) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(tilt); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c0663a'; c.beginPath(); c.moveTo(-60, -90); c.lineTo(60, -90); c.bezierCurveTo(120, -40, 120, 80, 70, 120); c.lineTo(-70, 120); c.bezierCurveTo(-120, 80, -120, -40, -60, -90); c.fill();
  c.fillStyle = '#d4784a'; rr(-70, -110, 140, 30, 10); c.fill(); c.strokeStyle = '#c0663a'; c.lineWidth = 16; c.beginPath(); c.arc(110, 10, 46, -1.2, 1.2); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); speyer(540, 1150, 1.35, pop(t, .35, .5), { wine: 1, oil: 1, wax: 1, glow: .6 + .4 * Math.sin(t * 2) }); sparkle(540, 700, seg(t, T.chi - .3, T.chi + .6), 10, 70); }
function shFound(t) { bgPaper(t, .1); calendarPage(270, 650, .55, pop(t, S.found + .05, .45), '1867', ''); tag(TX.spira, 700, 600, pop(t, T.spi - .3, .45), true, 42); const ok = seg(t, T.tom - .2, T.rom);
  speyer(540, 1150, .75, pop(t, T.tom, .45), { wine: 1, oil: 1, wax: 1 }); sarcophagus(540, 1300, 1, pop(t, T.tom - .5, .45), io(ok)); tag(TX.tomb, 540, 1480 - 30, pop(t, T.rom - .4, .45), false, 40); }
function shAge(t) { bgPaper(t, .1); const k = pop(t, S.age + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(150, 1150); c.lineTo(150 + 780 * Math.min(1, seg(t, S.age + .1, T.y17)), 1150); c.stroke();
    c.fillStyle = K.wine; c.beginPath(); c.arc(150, 1150, 22, 0, 7); c.fill(); c.restore(); } tag(TX.c4, 230, 1250, pop(t, T.qua - .3, .45), true, 38);
  const ek = pop(t, T.y17 - .6, .45); if (ek > 0) { c.save(); c.fillStyle = K.wine; c.beginPath(); c.arc(930, 1150, 22, 0, 7); c.fill(); c.restore(); txt('2026', 900, 1250, 40, { w: 800, col: K.bronze }); }
  const nk = pop(t, T.y17 - .4, .45); if (nk > 0) { c.save(); c.translate(540, 900); const z = Math.min(nk, 1.05); c.scale(z, z); txt('1700', 0, 0, 200, { serif: true, w: 800, col: K.wine }); c.restore(); } speyer(540, 600, .5, pop(t, S.age + .2, .45), { wine: 1, oil: 1, wax: 1 }); }
function shGlass(t) { bgPaper(t, .12); speyer(540, 1120, 1.45, pop(t, S.glass + .05, .45), { wine: 1, oil: 1, wax: 1 }); tag(TX.l15, 540, 470, pop(t, T.lit - .3, .45), true, 50);
  const dk = pop(t, T.man - .3, .45); if (dk > 0) { c.save(); c.globalAlpha = Math.min(1, dk); c.strokeStyle = K.gold; c.lineWidth = 6; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(830, 680); c.lineTo(790, 790); c.stroke(); c.restore(); } tag(TX.dolphins, 830, 640, dk, false, 40); }
function shOil(t) { bgPaper(t, .1); const pk = seg(t, T.ver - .3, T.str + .4); speyer(540, 1150, 1.4, pop(t, S.oil + .05, .45), { wine: 1, oil: io(seg(t, T.ver, T.str + .3)) }); jug(820, 640, .8, pop(t, T.ver - .5, .45), -.9 * io(Math.min(1, pk * 2)));
  if (pk > .1 && pk < .95) { c.save(); c.strokeStyle = 'rgba(160,170,50,.9)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(740, 650); c.quadraticCurveTo(620, 640, 560, 760); c.stroke(); c.restore(); }
  tag(TX.oil, 540, 470, pop(t, T.str - .3, .45), true, 48); airPuffs(260, 900, seg(t, T.ari - .5, T.ari + .5) * (1 - seg(t, T.str, T.str + .6)), t); }
function shWax(t) { bgPaper(t, .1); speyer(540, 1150, 1.4, 1, { wine: 1, oil: 1, wax: io(seg(t, S.wax + .1, T.cer)) }); tag(TX.wax, 540, 470, pop(t, T.cer - .4, .45), true, 50); }
function shMuseum(t) { bgPaper(t, .12); vitrine(540, 1000, 1.05, pop(t, S.museum + .05, .45)); speyer(540, 990, .85, pop(t, S.museum + .25, .45), { wine: 1, oil: 1, wax: 1 }); tag(TX.museum, 540, 470, pop(t, T.mus - .3, .45), true, 40); }
function shNever(t) { bgPaper(t, .1); speyer(380, 1150, 1.2, 1, { wine: 1, oil: 1, wax: 1 }); corkscrew(820, 900, 1.1, pop(t, T.ape - .4, .45)); crossX(820, 920, 150, pop(t, T.ape - .1, .45)); tag(TX.never, 540, 470, pop(t, T.ape - .3, .45), true, 50);
  const ak = seg(t, T.ar2 - .6, T.ar2 + .2); if (ak > 0) airPuffs(800, 1300, ak, t); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1810'); g.addColorStop(1, '#3a2c14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); speyer(540, 1230, 1.15, 1, { wine: 1, oil: 1, wax: 1, glow: .8 }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.found - .05, shFound, 0, 1], [S.age - .05, shAge, 0, 1], [S.glass - .05, shGlass, 0, 1], [S.oil - .05, shOil, 0, 1], [S.wax - .05, shWax, 0, 1],
  [S.museum - .05, shMuseum, 0, 1], [S.never - .05, shNever, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
