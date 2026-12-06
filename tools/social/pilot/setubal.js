/* Reel "Moscatel de Setúbal: the sweet wine that rests on its skins" (Dec 2026) — uses kit.js, uses art.js. Setúbal, south of Lisbon,
   on the slopes of the Serra da Arrábida; at least 85% Moscatel to carry the name; fermentation stopped with grape spirit, keeping the
   sugar; then three months or more on the skins; at least 18 months in wood, a few aged 20 years; a rare version from Moscatel Roxo, a
   pink-skinned grape (Wines of Portugal, Wine with Seth, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no
   emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'fortify', 'skins', 'wood', 'roxo', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/setubalmap.js']]);
let ST = null; KIT.after = () => { ST = mapP(window.SETUBALMAP); };
const T = {
  por: wordT(LI('hook'), 'portogallo', .05), lis: wordT(LI('hook'), 'lisbona', .2), buc: wordT(LI('hook'), 'bucce', .55), mes: wordT(LI('hook'), 'mesi', .65), mos: wordT(LI('hook'), 'moscatel', .9),
  set: wordT(LI('where'), 'setúbal', .4), ser: wordT(LI('where'), 'serra', .75), arr: wordT(LI('where'), 'arrábida', .95),
  p85: wordT(LI('grape'), 'l85', .7), mo2: wordT(LI('grape'), 'moscatel', .95),
  acq: wordT(LI('fortify'), 'acquavite', .35), fer: wordT(LI('fortify'), 'ferma', .6), zuc: wordT(LI('fortify'), 'zucchero', .8),
  bu2: wordT(LI('skins'), 'bucce', .3), tre: wordT(LI('skins'), 'tre', .45), pro: wordT(LI('skins'), 'profumi', .95),
  m18: wordT(LI('wood'), '18', .25), leg: wordT(LI('wood'), 'legno', .4), ven: wordT(LI('wood'), 'ventanni', .95),
  rar: wordT(LI('roxo'), 'rara', .3), rox: wordT(LI('roxo'), 'roxo', .55), rsa: wordT(LI('roxo'), 'rosata', .95),
  p2: wordT(LI('pay'), 'bucce', .9),
};
const MOS = ['#f2df8e', '#c8a23e'], ROX = ['#eaa6b0', '#a8566a'], SW = ['#e6a848', '#a8641a'];
/* ---------- drawings ---------- */
function vat(x, y, s, k, t, o) {   // a glass-fronted vat: o.fill 0..1, o.bubbles 0..1 (fermenting), o.skins 0..1, o.sugar 0..1
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#c8ccd0'; rr(-200, -280, 400, 560, 40); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(240,246,250,.9)'; rr(-170, -250, 340, 500, 26); c.fill();
  const top = 240 - 470 * (o.fill ?? .85); c.save(); rr(-170, -250, 340, 500, 26); c.clip(); const g = c.createLinearGradient(0, top, 0, 250); g.addColorStop(0, SW[0]); g.addColorStop(1, SW[1]); c.fillStyle = g; c.fillRect(-180, top, 360, 260 - top);
  if (o.skins > 0) for (let i = 0; i < 46; i++) { const u = rnd(i + 3), px = -150 + rnd(i) * 300, py = lerp(top + 20, 230, u) + Math.sin(t * 1.2 + i) * 4, a = Math.min(1, o.skins * 1.6 - rnd(i + 9) * .6); if (a <= 0) continue;
    c.globalAlpha = a; c.fillStyle = i % 3 ? '#d8b850' : '#b89030'; c.beginPath(); c.ellipse(px, py, 16, 9, rnd(i + 5) * 3, 0, 7); c.fill(); } c.globalAlpha = 1;
  if (o.bubbles > 0) { c.fillStyle = `rgba(255,255,255,${.7 * o.bubbles})`; for (let i = 0; i < 26; i++) { const p = (t * .5 + rnd(i)) % 1, bx = -140 + rnd(i + 7) * 280, by = lerp(230, top + 10, p); c.beginPath(); c.arc(bx, by, 4 + rnd(i + 2) * 5, 0, 7); c.fill(); } }
  if (o.sugar > 0) { c.globalAlpha = Math.min(1, o.sugar); cubes(0, 150, 1.1, 5); c.globalAlpha = 1; } c.restore();
  c.fillStyle = 'rgba(255,255,255,.35)'; rr(-150, -230, 18, 440, 9); c.fill(); c.fillStyle = '#9aa0a6'; [-140, 140].forEach((lx) => { rr(lx - 14, 270, 28, 70, 6); c.fill(); }); c.restore(); }
function spiritFlask(x, y, s, k, tilt) {   // a bottle of grape spirit, tipping to pour
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(tilt || 0); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = 'rgba(225,238,244,.95)'; c.beginPath(); c.moveTo(-22, -150); c.lineTo(22, -150); c.lineTo(22, -96); c.quadraticCurveTo(70, -80, 70, -30); c.lineTo(70, 96); c.quadraticCurveTo(70, 116, 50, 116); c.lineTo(-50, 116); c.quadraticCurveTo(-70, 116, -70, 96); c.lineTo(-70, -30); c.quadraticCurveTo(-70, -80, -22, -96); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(200,225,240,.9)'; rr(-62, -10, 124, 118, 14); c.fill(); c.fillStyle = K.foam; rr(-56, 10, 112, 58, 8); c.fill(); txt('acquavite', 0, 46, 22, { w: 800, col: K.bronze }); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .15); vat(540, 1150, 1.05, pop(t, S.hook + .05, .45), t, { fill: .85, skins: io(seg(t, T.buc - .6, T.buc + .6)), bubbles: 0 });
  const km = t - (T.mes - .4); if (km > 0) for (let i = 0; i < 3; i++) calendarPage(250 + i * 290, 700, .34, pop(km, i * .3, .4), ['1', '2', '3+'][i], 'mesi');
  tag('Portogallo', 540, 560, pop(t, T.por - .1, .45), true, 34); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 90); }
function shWhere(t) { sea(false); if (!ST) return; const M = ST.st, [cx, cy, s] = camEase([[0, 520, 430, .95], [T.set - .3, 490, 500, 1.4]], t), kp = io(seg(t, T.set - .4, T.set + .3));
  drawMap(M, s, cx, cy, [['PRT', K.land2, '#8a6a3a', 2], ['PRT/Lisboa', K.land, 'rgba(138,106,58,.6)', 2], ['PRT/Setúbal', `rgba(184,134,43,${.1 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Tejo || [], 1, s, 7); riverLine(M.riv.Sado || [], 1, s, 5); c.restore();
  [[420, 568], [455, 558], [490, 552]].forEach(([mx, my], i) => { const [x, y] = atMap(mx, my, s, cx, cy), k = pop(t, T.ser - .3 + i * .08, .4); if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * s / 1.4; c.scale(z, z);
    c.fillStyle = '#9a8a6a'; c.beginPath(); c.moveTo(-50, 20); c.lineTo(0, -46); c.lineTo(50, 20); c.closePath(); c.fill(); c.fillStyle = '#6f8f40'; c.beginPath(); c.moveTo(-50, 20); c.lineTo(-20, -18); c.lineTo(10, 20); c.closePath(); c.fill(); c.restore(); });
  let [x, y] = mapAt(M, 'lisboa', s, cx, cy); disc(x, y, 11); tag('Lisbona', x, y - 60, pop(t, S.where + .05, .45), false, 32);
  [x, y] = mapAt(M, 'setubal', s, cx, cy); pin(x, y, pop(t, T.set - .35, .45)); tag('Setúbal', x + 120, y - 70, pop(t, T.set - .25, .45), true, 36);
  [x, y] = atMap(455, 560, s, cx, cy); tag('Serra da Arrábida', x - 40, y + 80, pop(t, T.arr - .3, .45), false, 30); tag(TX.where, 540, 1470, pop(t, T.arr, .45), true, 28); vignette(); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), MOS, Math.sin(t) * .03, 3); tag('Moscatel', 540, 1060, pop(t, T.mo2 - .4, .45), true, 40);
  meterH(140, 1250, 800, .85 * io(seg(t, S.grape + .3, T.p85 + .2)), pop(t, S.grape + .15, .45), '#c8a23e', [[.85, '85%']]); tag(TX.grape, 540, 1450, pop(t, T.mo2, .45), true, 32); }
function shFortify(t) { bgPaper(t, .12); const stop = io(seg(t, T.fer - .3, T.fer + .3)); vat(400, 950, .95, pop(t, S.fortify + .05, .45), t, { fill: .8, bubbles: 1 - stop, skins: 0, sugar: pop(t, T.zuc - .3, .45) });
  const kf = pop(t, T.acq - .5, .45), tilt = -.9 * io(seg(t, T.acq - .2, T.acq + .4)); spiritFlask(800, 600, .85, kf, tilt);
  const pour = io(seg(t, T.acq, T.acq + .3)) * (1 - io(seg(t, T.fer, T.fer + .3))); if (pour > 0) { c.save(); c.strokeStyle = 'rgba(220,235,245,.9)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(730, 560); c.quadraticCurveTo(640, 600, 560, 560 + 120 * pour); c.stroke(); c.restore(); }
  tag(TX.fortify, 540, 1450, pop(t, T.zuc, .45), true, 26); }
function shSkins(t) { bgPaper(t, .12); vat(360, 960, .95, pop(t, S.skins + .05, .45), t, { fill: .85, skins: 1, bubbles: 0 });
  for (let i = 0; i < 3; i++) calendarPage(800, 560 + i * 230, .36, pop(t, T.tre - .6 + i * .25, .4), ['1', '2', '3+'][i], 'mesi');
  tag(TX.skins, 540, 1450, pop(t, T.pro - .3, .45), true, 32); }
function shWood(t) { bgPaper(t, .12); barrelS(540, 720, 1.3, pop(t, S.wood + .05, .45)); const kb = pop(t, S.wood + .15, .45);
  if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); c.fillStyle = 'rgba(122,83,32,.15)'; rr(140, 1146, 800, 68, 34); c.fill(); const a = io(seg(t, S.wood + .3, T.m18 + .3)), b2 = io(seg(t, T.ven - .9, T.ven + .2));
    c.fillStyle = '#9a6a3a'; rr(140, 1146, Math.max(68, 800 * (.12 * a + .88 * b2)), 68, 34); c.fill(); c.fillStyle = K.wine; rr(140, 1146, Math.max(68, 800 * .12 * a), 68, 34); c.fill(); c.restore(); }
  tag('almeno 18 mesi', 220, 1290, pop(t, T.m18 - .2, .45), true, 30); tag('alcuni: 20 anni', 840, 1290, pop(t, T.ven - .4, .45), false, 30); tag(TX.wood, 540, 1450, pop(t, T.ven, .45), true, 28); }
function shRoxo(t) { bgPaper(t, .12); grapes(300, 820, 1.05 * Math.min(1.05, pop(t, S.roxo + .05, .45)), MOS, .04, 2); tag('Moscatel', 300, 1030, pop(t, S.roxo + .2, .45), false, 32);
  grapes(780, 820, 1.05 * Math.min(1.05, pop(t, T.rox - .5, .45)), ROX, -.04, 5); tag('Moscatel Roxo', 780, 1030, pop(t, T.rox - .3, .45), true, 34); stamp('raro', 780, 1180, pop(t, T.rar, .4), -.12);
  tag(TX.roxo, 540, 1450, pop(t, T.rsa - .2, .45), true, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1810'); g.addColorStop(1, '#3a2a14'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  c.save(); c.globalAlpha = .5; vat(330, 1180, .7, 1, t, { fill: .85, skins: 1, bubbles: 0 }); c.restore(); glass(760, 1250, .8, SW[0], SW[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.fortify - .05, shFortify, 0, 1], [S.skins - .05, shSkins, 0, 1], [S.wood - .05, shWood, 0, 1],
  [S.roxo - .05, shRoxo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
