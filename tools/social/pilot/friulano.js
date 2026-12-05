/* Reel "Friulano: the grape that changed its name" (Dec 2026) — uses kit.js, uses art.js. Friulano was called Tocai until 31 March 2007, after
   a ruling of the European Court of Justice; the confusion was with Hungary's Tokaji, which does not contain the grape at all; since 2007
   the wines are labelled Friulano (Wikipedia, "Tocai Friulano"). The grape is Sauvignonasse, a French variety brought to Italy in the 19th
   century; grown mainly in Friuli Venezia Giulia (Collio, Friuli Colli Orientali, Isonzo, Grave) and parts of the Veneto; good body, floral
   and fruity aromas, a slightly almond finish (Vino.com, "Friulano"). Maps from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'why', 'court', 'none', 'grape', 'where', 'taste', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/friulanomap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FRIULANOMAP); };
const T = {
  y07: wordT(LI('hook'), '2007', .15), toc: wordT(LI('hook'), 'tocai', .35), cam: wordT(LI('hook'), 'cambiare', .6), fri: wordT(LI('hook'), 'friulano', .97),
  con: wordT(LI('why'), 'confondeva', .3), tok: wordT(LI('why'), 'tokaji', .5), ung: wordT(LI('why'), 'dellungheria', .97),
  sen: wordT(LI('court'), 'sentenza', .15), cor: wordT(LI('court'), 'corte', .3), y7: wordT(LI('court'), '2007', .55), eti: wordT(LI('court'), 'etichetta', .65),
  tk2: wordT(LI('none'), 'tokaji', .3), non: wordT(LI('none'), 'non', .75),
  sau: wordT(LI('grape'), 'sauvignonasse', .25), fra: wordT(LI('grape'), 'francese', .5), ott: wordT(LI('grape'), 'nellottocento', .97),
  fvg: wordT(LI('where'), 'friuli', .3), col: wordT(LI('where'), 'collio', .55), ori: wordT(LI('where'), 'orientali', .75), ven: wordT(LI('where'), 'veneto', .97),
  crp: wordT(LI('taste'), 'corpo', .3), flo: wordT(LI('taste'), 'floreali', .5), fru: wordT(LI('taste'), 'fruttati', .65), man: wordT(LI('taste'), 'mandorla', .97),
  p2: wordT(LI('pay'), 'non', .6),
};
const FB = ['#d8d48a', '#9a9a3a'], PALE = ['#f2ecbc', '#d8cd78'], TOKAJ = ['#e0a030', '#9a5a10'];
/* ---------- drawings ---------- */
function fbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, FB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function label(x, y, s, k, name, strike = 0, fade = 0) {   // a wine label; strike (0-1) draws a line through the name
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 20; c.fillStyle = '#fbf5e4'; rr(-280, -170, 560, 340, 22); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 6; rr(-260, -150, 520, 300, 16); c.stroke(); c.globalAlpha = 1 - fade; fitTxt(name, 0, 30, 110, 460, { serif: true, w: 800, col: K.wine });
  if (strike > 0) { c.strokeStyle = '#d0262e'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-220, 0); c.lineTo(lerp(-220, 220, Math.min(1, strike)), 0); c.stroke(); } c.restore(); }
function scales(x, y, s, k, t) {   // the scales of justice (generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.bronze; c.fillStyle = K.bronze; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -200); c.lineTo(0, 200); c.moveTo(-120, 200); c.lineTo(120, 200); c.stroke(); const a = Math.sin(t * 1.5) * .06; c.save(); c.translate(0, -170); c.rotate(a); c.beginPath(); c.moveTo(-200, 0); c.lineTo(200, 0); c.stroke();
  [-200, 200].forEach((px) => { c.lineWidth = 3; c.beginPath(); c.moveTo(px, 0); c.lineTo(px - 60, 140); c.moveTo(px, 0); c.lineTo(px + 60, 140); c.stroke(); c.beginPath(); c.ellipse(px, 145, 80, 22, 0, 0, Math.PI); c.fill(); }); c.restore();
  c.beginPath(); c.arc(0, -200, 18, 0, 7); c.fill(); c.restore(); }
function almond(x, y, r) { c.save(); c.translate(x, y); c.rotate(.5); const g = c.createRadialGradient(-r * .1, -r * .2, 3, 0, 0, r * .6); g.addColorStop(0, '#e0b888'); g.addColorStop(1, '#a8733e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * .6); c.bezierCurveTo(r * .42, -r * .3, r * .38, r * .4, 0, r * .62); c.bezierCurveTo(-r * .38, r * .4, -r * .42, -r * .3, 0, -r * .6); c.fill();
  c.strokeStyle = 'rgba(90,55,25,.45)'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * .08, -r * .45); c.quadraticCurveTo(i * r * .12, 0, i * r * .08, r * .45); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); const kt = pop(t, .35, .5), sw = seg(t, T.cam - .3, T.fri - .5);
  label(540, 1000, 1.0, kt, sw < 1 ? 'Tocai' : 'Friulano', io(seg(t, T.toc + .1, T.cam + .2)) * (sw < 1 ? 1 : 0), 0); if (sw >= 1) sparkle(540, 1000, seg(t, T.fri - .5, T.fri + .4), 10, 280);
  calendarPage(830, 700, .45, pop(t, T.y07 - .3, .45), '2007', ''); fbunch(540, 1400, .45, pop(t, .6, .45), t, 3); }
function shWhy(t) { sea(false); if (!FM) return; const M = FM.eu, s = 1.0, cx = 520, cy = 330;
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['SVK', K.land2, '#b49a6c', 2], ['CZE', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2],
    ['POL', K.land2, '#b49a6c', 2], ['UKR', K.land2, '#b49a6c', 2], ['ROU', K.land2, '#b49a6c', 2], ['SRB', K.land2, '#b49a6c', 2], ['BIH', K.land2, '#b49a6c', 2], ['MNE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['HUN', `rgba(201,166,70,${.3 + .3 * seg(t, T.ung - .5, T.ung)})`, '#8a6a3a', 2]]);
  const [ux, uy] = mapAt(M, 'udine', s, cx, cy), [tx, ty] = mapAt(M, 'tokaj', s, cx, cy); pin(ux, uy, pop(t, S.why + .05, .45)); tag('Tocai', ux, uy - 92, pop(t, S.why + .1, .45), true, 36);
  const kk = pop(t, T.tok - .35, .45); if (kk > 0) { pin(tx, ty, kk, K.gold); tag('Tokaji', tx, ty - 92, kk, false, 36); } const kl = seg(t, T.con - .2, T.tok); if (kl > 0) { c.save(); c.setLineDash([14, 12]); c.strokeStyle = K.wine; c.lineWidth = 6; c.beginPath(); c.moveTo(ux, uy); c.lineTo(lerp(ux, tx, kl), lerp(uy, ty, kl)); c.stroke(); c.restore(); }
  qmark((ux + tx) / 2, (uy + ty) / 2 - 60, 40, pop(t, T.tok, .4)); glass(tx + 20, ty + 280, .5 * Math.min(1.05, pop(t, T.ung - .4, .45)), TOKAJ[0], TOKAJ[1], .45, t); tag(TX.tokaji, 540, 1470, pop(t, T.ung - .3, .45), true, 44); vignette(); }
function shCourt(t) { bgPaper(t, .12); scales(330, 980, 1.0, pop(t, S.court + .05, .45), t); tag(TX.court, 540, 470, pop(t, T.cor - .3, .45), true, 40); calendarPage(800, 720, .5, pop(t, T.y7 - .4, .45), '2007', '');
  label(780, 1160, .55, pop(t, T.eti - .4, .45), 'Tocai', io(seg(t, T.eti, T.eti + .6))); }
function shNone(t) { bgPaper(t, .12); glass(330, 1150, 1.0 * Math.min(1.05, pop(t, S.none + .05, .45)), TOKAJ[0], TOKAJ[1], .45, t); tag('Tokaji', 330, 1440, pop(t, T.tk2 - .3, .45), false, 40);
  fbunch(780, 1000, .9, pop(t, T.non - .6, .45), t, 4); crossX(780, 1000, 150, pop(t, T.non - .2, .4)); tag(TX.none, 540, 470, pop(t, T.non - .3, .45), true, 44); }
function shGrape(t) { bgPaper(t, .1); flagFR(300, 700, 220, pop(t, T.fra - .4, .45)); fbunch(540, 1050, 1.2, pop(t, S.grape + .05, .45), t, 4); tag(TX.grape, 540, 1380, pop(t, T.sau - .3, .45), true, 40);
  calendarPage(800, 700, .5, pop(t, T.ott - .45, .45), '1800', TX.c800); }
function shWhere(t) { sea(false); if (!FM) return; const M = FM.fv, s = 1.0, cx = 520, cy = 415, kf = seg(t, T.fvg - .4, T.fvg), kv = seg(t, T.ven - .4, T.ven);
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Trentino-Alto Adige', null, 'rgba(138,106,58,.5)', 1.5],
    ['ITA:Veneto', `rgba(201,166,70,${.08 + .3 * kv})`, '#8a6a3a', 2], ['ITA:Friuli-Venezia Giulia', `rgba(140,42,79,${.1 + .35 * kf})`, K.wine, 2.5]]);
  [['cormons', 'Collio', T.col, 60, 60], ['cividale', 'Colli Orientali', T.ori, -40, -92]].forEach(([p, n, a, dx, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .35, .45); if (k > 0) { pin(x, y, k); tag(n, x + dx, y + dy, k, true, 32); } });
  const [ux, uy] = mapAt(M, 'udine', s, cx, cy); disc(ux, uy, 10, { fill: K.bronze }); tag('Udine', ux - 80, uy + 10, 1, false, 30); tag(TX.where, 540, 1470, pop(t, T.fvg - .3, .45), true, 40); vignette(); }
function shTaste(t) { bgPaper(t, .1); glass(290, 1150, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), PALE[0], PALE[1], .5, t); aromaDisc('blossom', 790, 650, pop(t, T.flo - .45, .45), null, { r: 100 });
  aromaDisc('pear', 790, 920, pop(t, T.fru - .45, .45), null, { r: 100 }); aromaDisc(almond, 790, 1190, pop(t, T.man - .45, .45), null, { r: 100 }); tag(TX.taste, 540, 470, pop(t, T.crp - .3, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, PALE[0], PALE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.why - .05, shWhy, 0, 0], [S.court - .05, shCourt, 0, 1], [S.none - .05, shNone, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.where - .05, shWhere, 0, 0],
  [S.taste - .05, shTaste, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
