/* Reel "Tokaji: wine of kings" (Dec 2026) — uses kit.js, uses art.js. The Tokaj vineyard classification began in 1730; a royal decree in the
   18th century (1737 or 1757) established a closed production district, supposedly the world's earliest wine appellation, a claim disputed by
   Chianti, defined in 1716; the region is in north-eastern Hungary and south-eastern Slovakia; aszú is made by individually picking
   botrytised grapes, and Tokaji aszú is called the world's oldest botrytised wine; grapes include Furmint; UNESCO World Heritage cultural
   landscape since 2002; "Vinum Regum, Rex Vinorum", wine of kings, king of wines (Wikipedia, "Tokaj wine region"). Map from Natural Earth
   (public domain); everything else is drawn (no portraits, no emblems). */
'use strict';
kitScenes(['hook', 'class', 'chianti', 'where', 'aszu', 'oldest', 'furmint', 'unesco', 'louis', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp'], ['map', 'tools/social/pilot/tokajimap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TOKAJIMAP); };
const T = {
  leg: wordT(LI('hook'), 'legge', .55), tok: wordT(LI('hook'), 'tokaj', .8), ung: wordT(LI('hook'), 'ungheria', .97),
  cla: wordT(LI('class'), 'classificati', .15), y30: wordT(LI('class'), '1730', .4), dec: wordT(LI('class'), 'decreto', .65), con: wordT(LI('class'), 'confini', .97),
  pri: wordT(LI('chianti'), 'prima', .2), chi: wordT(LI('chianti'), 'chianti', .55), y16: wordT(LI('chianti'), '1716', .75),
  nor: wordT(LI('where'), 'nordest', .3), slo: wordT(LI('where'), 'slovacchia', .97),
  asz: wordT(LI('aszu'), 'laszú', .3), muf: wordT(LI('aszu'), 'muffa', .55), man: wordT(LI('aszu'), 'mano', .8),
  ant: wordT(LI('oldest'), 'antico', .3),
  fur: wordT(LI('furmint'), 'furmint', .9),
  y02: wordT(LI('unesco'), '2002', .2), pat: wordT(LI('unesco'), 'patrimonio', .7),
  lui: wordT(LI('louis'), 'luigi', .35), re: wordT(LI('louis'), 're', .75),
  p2: wordT(LI('pay'), 'trecento', .5),
};
const AMBER = ['#e8a030', '#9a5208'], FUR = ['#dcd486', '#9c9438'], BOT = ['#c8a050', '#7a5a20'];
/* ---------- drawings ---------- */
function fbunch(x, y, s, k, t, n = 3, cols = FUR) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function botry(x, y, s, k, t) { if (k <= 0) return; fbunch(x, y, s, k, t, 4, BOT); c.save(); c.globalAlpha = .55 * Math.min(1, k); c.fillStyle = '#d8d0c0'; for (let i = 0; i < 46; i++) { c.beginPath(); c.arc(x + (rnd(i) - .5) * 220 * s, y + (rnd(i + 9) - .3) * 260 * s, 4 + rnd(i + 3) * 6, 0, 7); c.fill(); } c.restore(); }
function parchment(x, y, w, h, k, rot = -.03) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,80,30,.35)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = -h / 2 + 80 + i * 46; c.beginPath(); c.moveTo(-w / 2 + 50, yy); c.lineTo(w / 2 - 50 - (i % 3) * 40, yy); c.stroke(); } c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 80, h / 2 - 70, 34, 0, 7); c.fill(); c.restore(); }
function plots(x, y, k) {   // a slope of vineyard plots in three classes
  const cls = [K.wine, '#b06a4a', '#d8b884']; for (let i = 0; i < 12; i++) { const kk = seg(k, i / 12 * .7, i / 12 * .7 + .3); if (kk <= 0) continue; const xx = x + (i % 4) * 170, yy = y + Math.floor(i / 4) * 140, cl = [0, 1, 0, 2, 1, 0, 2, 1, 2, 2, 1, 0][i];
    c.save(); c.globalAlpha = kk; c.fillStyle = cls[cl]; rr(xx - 72, yy - 56, 144, 112, 14); c.fill(); txt(['I', 'II', 'III'][cl], xx, yy + 14, 40, { serif: true, w: 800, col: '#fffaf0' }); c.restore(); } }
function basket(x, y, s, k, t, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a8763e'; c.beginPath(); c.moveTo(-150, -110); c.lineTo(150, -110); c.lineTo(110, 130); c.lineTo(-110, 130); c.closePath(); c.fill();
  c.strokeStyle = '#7a5226'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-145 + i * 8, -60 + i * 45); c.lineTo(145 - i * 8, -60 + i * 45); c.stroke(); } c.save(); c.beginPath(); c.rect(-150, -150, 300, 40 + 0); c.clip(); c.restore();
  for (let i = 0; i < Math.floor(fill * 14); i++) { c.fillStyle = i % 2 ? BOT[0] : '#b08a40'; c.beginPath(); c.arc(-110 + (i % 7) * 36, -118 - Math.floor(i / 7) * 26, 18, 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); glass(330, 1170, .95 * Math.min(1.05, pop(t, .35, .5)), AMBER[0], AMBER[1], .45, t);
  crown(330, 820, 1.0, pop(t, .5, .45), t); parchment(790, 1100, 380, 460, pop(t, T.leg - .4, .45), .05); }
function shClass(t) { bgPaper(t, .12); calendarPage(270, 600, .55, pop(t, S.class + .05, .45), '1730', ''); plots(290, 900, io(seg(t, T.cla - .2, T.y30 + .8))); stamp('decreto reale', 760, 600, pop(t, T.dec - .3, .4), .08, K.wine);
  tag(TX.decree, 540, 1460, pop(t, T.con - .5, .45), true, 40); }
function shChianti(t) { bgPaper(t, .1); calendarPage(300, 900, .7, pop(t, T.chi - .4, .45), '1716', 'Chianti'); calendarPage(780, 900, .7, pop(t, S.chianti + .05, .45), '1730', 'Tokaj');
  tag('Chianti', 300, 1180, pop(t, T.chi - .3, .45), false, 40); tag('Tokaj', 780, 1180, pop(t, S.chianti + .15, .45), true, 40); qmark(540, 860, 54, pop(t, T.pri - .2, .4)); }
function shWhere(t) {   // all land around Hungary, so the background is land, not sea
  c.fillStyle = K.land2; c.fillRect(0, 0, W, H); if (!TM) return; const M = TM.hu, s = 1.0, cx = 520, cy = 430, ks = seg(t, T.slo - .5, T.slo);
  drawMap(M, s, cx, cy, [...['AUT', 'SVN', 'HRV', 'SRB', 'ROU', 'UKR', 'POL', 'CZE', 'BIH'].map((k) => [k, K.land2, '#b49a6c', 2]), ['SVK', K.land2, '#b49a6c', 2], ['HUN', K.land, '#8a6a3a', 2],
    ['HUN/Borsod-Abaúj-Zemplén', `rgba(140,42,79,${.12 + .35 * seg(t, T.nor - .4, T.nor)})`, K.wine, 2], ['SVK/Košický', `rgba(140,42,79,${.08 + .22 * ks})`, K.wine, 1.5]]);
  const mg = M.h / 4.4, yt = 880 + (-mg - cy) * s, yb = 880 + (M.h + mg - cy) * s;   // the map data ends 1 degree past the box: fade it into the land colour
  [[yt, 1], [yb, -1]].forEach(([y0, d]) => { c.fillStyle = K.land2; d > 0 ? c.fillRect(0, 0, W, y0 + 3) : c.fillRect(0, y0 - 3, W, H); const g = c.createLinearGradient(0, y0, 0, y0 + d * 150);
    g.addColorStop(0, K.land2); g.addColorStop(1, 'rgba(236,224,196,0)'); c.fillStyle = g; d > 0 ? c.fillRect(0, y0, W, 150) : c.fillRect(0, y0 - 150, W, 150); });
  const [bx, by] = mapAt(M, 'budapest', s, cx, cy); disc(bx, by, 10, { fill: K.bronze }); tag('Budapest', bx, by + 46, 1, false, 30);
  const [x, y] = mapAt(M, 'tokaj', s, cx, cy), k = pop(t, S.where + .1, .45); if (k > 0) { pin(x, y, k, K.gold); tag('Tokaj', x, y - 92, k, true, 36); } tag(TX.where, 540, 1470, pop(t, T.nor - .3, .45), true, 38); vignette(); }
function shAszu(t) { bgPaper(t, .12); botry(330, 880, 1.0, pop(t, S.aszu + .05, .45), t); basket(760, 1180, .9, pop(t, T.man - .5, .45), t, seg(t, T.man - .3, T.man + 1.2));
  const u = ((t - T.man) * 1.4) % 1; if (t > T.man - .2 && t < S.oldest) { c.fillStyle = BOT[0]; c.beginPath(); c.arc(lerp(430, 740, u), lerp(980, 1040, u) - Math.sin(u * Math.PI) * 120, 18, 0, 7); c.fill(); }
  tag(TX.aszu, 540, 470, pop(t, T.asz - .3, .45), true, 42); tag(TX.hand, 760, 1400, pop(t, T.man - .35, .45), false, 34); }
function shOldest(t) { bgPaper(t, .12); glass(330, 1160, 1.0 * Math.min(1.05, pop(t, S.oldest + .05, .45)), AMBER[0], AMBER[1], .45, t); medal(780, 960, 1.4, pop(t, T.ant - .3, .45), '1º'); tag(TX.oldest, 540, 470, pop(t, T.ant - .2, .45), true, 40); }
function shFurmint(t) { bgPaper(t, .1); fbunch(540, 980, 1.3, pop(t, S.furmint + .05, .45), t, 4); tag(TX.furmint, 540, 1360, pop(t, T.fur - .4, .45), true, 54); }
function shUnesco(t) { hills(t, {}); sun(860, 600, 70, t); tag(TX.unesco, 540, 470, pop(t, T.pat - .4, .45), true, 40); calendarPage(200, 700, .45, pop(t, T.y02 - .3, .45), '2002', ''); c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }
function shLouis(t) { bgPaper(t, .12); crown(540, 680, 1.4, pop(t, T.lui - .3, .45), t); glass(540, 1180, 1.0 * Math.min(1.05, pop(t, S.louis + .05, .45)), AMBER[0], AMBER[1], .45, t); tag(TX.louis, 540, 1470, pop(t, T.re - .5, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1260, .95, AMBER[0], AMBER[1], .45, t); crown(540, 960, .8, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.class - .05, shClass, 0, 1], [S.chianti - .05, shChianti, 0, 1], [S.where - .05, shWhere, 0, 0], [S.aszu - .05, shAszu, 0, 1], [S.oldest - .05, shOldest, 0, 1],
  [S.furmint - .05, shFurmint, 0, 1], [S.unesco - .05, shUnesco, 0, 0], [S.louis - .05, shLouis, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
