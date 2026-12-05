/* Reel "Wine tears: do more mean a better wine?" (Dec 2026) — uses kit.js, uses art.js. Tears (legs) say nothing about quality
   (Decanter, "Do wine legs mean a better wine?"): they form because alcohol, with a lower surface tension, evaporates faster than water
   from the film on the glass; the surface-tension gradient pulls liquid up the glass and it falls back as drops: the Marangoni (Gibbs-
   Marangoni) effect, after the Italian physicist Carlo Marangoni (1865; first explained by James Thomson, 1855); more alcohol or more
   sugar usually means more tears; the glass, temperature and humidity matter too; "legs" in English, "Kirchenfenster" (church windows)
   in German (Wikipedia, Tears of wine). Everything is drawn. */
'use strict';
kitScenes(['hook', 'what', 'why', 'tension', 'mar', 'more', 'other', 'names', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp']]);
const T = {
  lac: wordT(LI('hook'), 'lacrime', .2), mig: wordT(LI('hook'), 'migliore', .9), h2: LNt('hook', 1), qua: wordT(LI('hook', 1), 'qualità', .9),
  goc: wordT(LI('what'), 'gocce', .2), rot: wordT(LI('what'), 'roteare', .8),
  alc: wordT(LI('why'), 'lalcol', .35), eva: wordT(LI('why'), 'evapora', .5), acq: wordT(LI('why'), 'dellacqua', .95),
  ten: wordT(LI('tension'), 'tensione', .25), ris: wordT(LI('tension'), 'risale', .55), go2: wordT(LI('tension'), 'gocce', .95),
  mar: wordT(LI('mar'), 'marangoni', .3), ita: wordT(LI('mar'), 'italiano', .95),
  al2: wordT(LI('more'), 'alcol', .1), zuc: wordT(LI('more'), 'zucchero', .35), la2: wordT(LI('more'), 'lacrime', .95),
  bic: wordT(LI('other'), 'bicchiere', .4), tem: wordT(LI('other'), 'temperatura', .7), umi: wordT(LI('other'), 'lumidità', .95),
  gam: wordT(LI('names'), 'gambe', .4), chi: wordT(LI('names'), 'chiesa', .95),
  p2: wordT(LI('pay'), 'naso', .8),
};
const LW = ['#a8243a', '#5a0a1e'];
/* ---------- drawings ---------- */
function tearGlass(x, y, s, k, t, n = 7, swirl = 0, col = LW) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const bowl = () => { c.beginPath(); c.moveTo(-150, -300); c.bezierCurveTo(-170, -60, -120, 60, 0, 80); c.bezierCurveTo(120, 60, 170, -60, 150, -300); c.closePath(); };
  c.fillStyle = 'rgba(255,255,255,.3)'; bowl(); c.fill(); c.save(); bowl(); c.clip(); const lv = -60 + Math.sin(t * 3) * 10 * swirl; c.fillStyle = col[0]; c.beginPath(); c.moveTo(-200, lv); for (let xx = -200; xx <= 200; xx += 20) c.lineTo(xx, lv + Math.sin(xx / 40 + t * 4) * 8 * swirl); c.lineTo(200, 120); c.lineTo(-200, 120); c.closePath(); c.fill();
  c.fillStyle = `${col[0]}66`; c.fillRect(-170, -190, 340, 22);
  for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, xx = side * (128 - (i % 3) * 8) + side * -6, ph = (t * (.35 + (i % 4) * .07) + i * .37) % 1, yy = lerp(-168, lv - 6, ph); c.fillStyle = col[0]; c.beginPath(); c.ellipse(xx + side * ph * 6, yy, 7, 12, 0, 0, 7); c.fill(); c.fillRect(xx - 2 + side * ph * 6, -170, 4, yy + 170); }
  c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 5; bowl(); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-6, 78, 12, 200, 4); c.fill(); c.beginPath(); c.ellipse(0, 284, 110, 20, 0, 0, 7); c.fill(); c.restore(); }
function molAlc(x, y, s, a, up) { if (a <= 0) return; c.save(); c.translate(x, y - up); c.globalAlpha = a; c.scale(s, s); c.fillStyle = '#3a3a3a'; [[-30, 0], [10, 0]].forEach(([p, q]) => { c.beginPath(); c.arc(p, q, 18, 0, 7); c.fill(); }); c.fillStyle = '#d0302a'; c.beginPath(); c.arc(44, -16, 16, 0, 7); c.fill();
  c.fillStyle = '#f4f4f4'; c.strokeStyle = '#aaa'; c.lineWidth = 2; [[-52, -16], [-52, 16], [-30, 26], [12, 26], [64, -30]].forEach(([p, q]) => { c.beginPath(); c.arc(p, q, 9, 0, 7); c.fill(); c.stroke(); }); c.restore(); }
function molWater(x, y, s, a, up) { if (a <= 0) return; c.save(); c.translate(x, y - up); c.globalAlpha = a; c.scale(s, s); c.fillStyle = '#d0302a'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); c.fillStyle = '#f4f4f4'; c.strokeStyle = '#aaa'; c.lineWidth = 2;
  [[-20, 16], [20, 16]].forEach(([p, q]) => { c.beginPath(); c.arc(p, q, 10, 0, 7); c.fill(); c.stroke(); }); c.restore(); }
function churchWindow(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8d8b0'; c.beginPath(); c.moveTo(-80, 140); c.lineTo(-80, -40); c.quadraticCurveTo(-80, -150, 0, -170); c.quadraticCurveTo(80, -150, 80, -40); c.lineTo(80, 140); c.closePath(); c.fill();
  c.fillStyle = '#6aa6c8'; c.beginPath(); c.moveTo(-60, 120); c.lineTo(-60, -36); c.quadraticCurveTo(-60, -126, 0, -146); c.quadraticCurveTo(60, -126, 60, -36); c.lineTo(60, 120); c.closePath(); c.fill(); c.strokeStyle = '#e8d8b0'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -146); c.lineTo(0, 120); c.moveTo(-60, 10); c.lineTo(60, 10); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); tearGlass(540, 1060, 1.5, pop(t, .3, .5), t, 9); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 96); crossX(540, 900, 220, pop(t, T.qua - .4, .4)); tag(TX.no, 540, 1520, pop(t, T.qua - .3, .45), true, 40); }
function shWhat(t) { bgPaper(t, .1); const sw = 1 - seg(t, T.rot + .2, T.rot + 1.2); tearGlass(540, 1000, 1.5, pop(t, S.what + .05, .5), t, Math.round(9 * seg(t, T.goc - .5, T.goc + .5)), sw * seg(t, S.what, T.rot)); tag(TX.drops, 540, 430, pop(t, T.goc - .3, .45), true, 52); }
function shWhy(t) { bgPaper(t, .1); tearGlass(540, 1150, 1.1, 1, t, 5); for (let i = 0; i < 4; i++) { const ph = (t * .5 + i / 4) % 1; molAlc(330 + i * 40, 760, .9, seg(t, T.alc - .4, T.alc + .2) * (1 - ph), ph * 320); }
  for (let i = 0; i < 3; i++) { const ph = (t * .2 + i / 3) % 1; molWater(700 + i * 50, 760, .9, seg(t, T.acq - .6, T.acq) * (1 - ph) * .9, ph * 120); } tag(TX.alc, 540, 430, pop(t, T.eva - .3, .45), true, 46); }
function shTension(t) { bgPaper(t, .1); tearGlass(540, 1000, 1.5, 1, t, 9); arrowLine(330, 920, 330, 700, seg(t, T.ris - .4, T.ris + .2), K.gold, 9); arrowLine(750, 700, 750, 920, seg(t, T.go2 - .6, T.go2), K.wine, 9); tag(TX.tension, 540, 430, pop(t, T.ten - .3, .45), true, 46); }
function shMar(t) { bgPaper(t, .1); flagIT(540, 520, 170, pop(t, S.mar + .05, .45)); stamp(TX.mar, 540, 880, pop(t, T.mar - .3, .4), -.06); tag(TX.it, 540, 1100, pop(t, T.ita - .4, .45), false, 44); tag('1865', 540, 1230, pop(t, T.ita - .2, .45), true, 44); }
function shMore(t) { bgPaper(t, .1); tearGlass(300, 1000, .95, pop(t, S.more + .05, .45), t, 2, 0, ['#e8c060', '#c08a20']); tearGlass(780, 1000, .95, pop(t, S.more + .2, .45), t, 11);
  tag(TX.more, 780, 1360, pop(t, T.zuc - .3, .45), true, 40); const ck = pop(t, T.zuc - .5, .45); if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); cubes(780, 560, 2.4, 2); c.restore(); } }
function shOther(t) { bgPaper(t, .1); tearGlass(240, 1000, .8, pop(t, S.other + .05, .45), t, 5); thermoM(560, 980, .75, pop(t, S.other + .2, .45), .5); const hk = pop(t, S.other + .35, .45);
  if (hk > 0) for (let i = 0; i < 3; i++) { c.save(); c.translate(860, 820 + i * 130); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05)); c.fillStyle = '#5aa0d8'; c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(34, 0, 0, 34); c.quadraticCurveTo(-34, 0, 0, -40); c.fill(); c.restore(); }
  tag(TX.glass, 240, 1330, pop(t, T.bic - .2, .45), false, 38); tag(TX.temp, 560, 1330, pop(t, T.tem - .2, .45), false, 38); tag(TX.hum, 860, 1330, pop(t, T.umi - .3, .45), false, 38); }
function shNames(t) { bgPaper(t, .1); const gk = pop(t, S.names + .05, .45); if (gk > 0) { c.save(); c.translate(300, 860); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); [-48, 48].forEach((dx) => { c.fillStyle = K.wine; c.beginPath(); c.moveTo(dx - 40, -175); c.quadraticCurveTo(dx - 46, -40, dx - 20, 60); c.lineTo(dx - 18, 112); c.lineTo(dx + 18, 112); c.lineTo(dx + 20, 60); c.quadraticCurveTo(dx + 44, -40, dx + 40, -175); c.closePath(); c.fill();
      c.fillStyle = '#3a1018'; c.beginPath(); c.moveTo(dx - 22, 100); c.lineTo(dx - 22, 142); c.lineTo(dx + 74, 142); c.quadraticCurveTo(dx + 72, 108, dx + 20, 100); c.closePath(); c.fill(); });
    c.fillStyle = K.ink; rr(-104, -200, 208, 40, 14); c.fill(); c.restore(); }
  tag(TX.legs, 300, 1150, pop(t, T.gam - .3, .45), true, 48); churchWindow(780, 860, 1.2, pop(t, S.names + .2, .45)); tag(TX.church, 780, 1150, pop(t, T.chi - .4, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24101a'); g.addColorStop(1, '#4a1424'); c.fillStyle = g; c.fillRect(0, 0, W, H); tearGlass(540, 1120, .95, 1, t, 9); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.what - .05, shWhat, 0, 1], [S.why - .05, shWhy, 0, 1], [S.tension - .05, shTension, 0, 1], [S.mar - .05, shMar, 0, 1], [S.more - .05, shMore, 0, 1],
  [S.other - .05, shOther, 0, 1], [S.names - .05, shNames, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
