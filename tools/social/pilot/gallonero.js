/* Reel "Why a black rooster on Chianti Classico" (Dec 2026) — uses kit.js, uses art.js. The medieval legend: Florence and Siena, fighting
   over the Chianti, agreed to fix the border with a race: two knights would ride out at the rooster's crow, and where they met would be the
   border; Siena chose a white rooster, well fed; Florence a black one, kept hungry, which crowed before dawn; the Florentine knight left much
   earlier and met the Sienese only a few kilometres from Siena, so almost all of Chianti went to Florence. In 1716 Cosimo III de' Medici set
   the borders of Chianti by law, one of the first wine areas delimited in the world. Today Chianti Classico must be at least 80% Sangiovese;
   Chianti and Chianti Classico are two different denominations. Facts: Consorzio Vino Chianti Classico, WSET Level 3 (Tuscany).
   The rooster drawn here is our own, not the trademark of the Consorzio. Footage: Siena from a drone, the Tuscan hills (the last words);
   the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'rivals', 'rule', 'siena', 'florence', 'result', 'medici', 'rules', 'two', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/galloneromap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GALLONEROMAP); };
const T = {
  h2: LNt('hook', 1),
  fi: wordT(LI('rivals'), 'firenze', .05), si: wordT(LI('rivals'), 'siena', .1), conf: wordT(LI('rivals'), 'confine', .8), gara: wordT(LI('rivals'), 'gara', .95),
  cav: wordT(LI('rule'), 'cavalieri', .15), gal: wordT(LI('rule'), 'gallo', .4), inc: wordT(LI('rule'), 'incontrati', .7),
  bia: wordT(LI('siena'), 'bianco', .6), nut: wordT(LI('siena'), 'nutrito', .95),
  ner: wordT(LI('florence'), 'nero', .3), dig: wordT(LI('florence'), 'digiuno', .5), alb: wordT(LI('florence'), 'dellalba', .95),
  par: wordT(LI('result'), 'partì', .3), fir: wordT(LI('result'), 'firenze', .95),
  y16: wordT(LI('medici'), '1716', .05), leg: wordT(LI('medici'), 'legge', .5), pri: wordT(LI('medici'), 'prime', .7),
  ott: wordT(LI('rules'), 'ottanta', .7), san: wordT(LI('rules'), 'sangiovese', .95),
  div: wordT(LI('two'), 'diverse', .95),
  p2: wordT(LI('pay'), 'regione', .8),
};
/* ---------- drawings ---------- */
function rooster(x, y, s, k, t, o = {}) {   // a rooster (our own drawing): black or white, plump or thin, crowing or not
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z * (o.flip ? -1 : 1), z); const black = !o.white, fat = o.fat ? 1.18 : 1;
  const body = black ? '#1c1a1a' : '#f7f4ec', line = black ? '#000' : '#b8b0a0';
  c.lineCap = 'round'; c.strokeStyle = '#d9a23a'; c.lineWidth = 9; c.beginPath(); c.moveTo(-14, 70); c.lineTo(-20, 150); c.lineTo(-44, 162); c.moveTo(-20, 150); c.lineTo(0, 162); c.moveTo(22, 70); c.lineTo(26, 150); c.lineTo(4, 162); c.moveTo(26, 150); c.lineTo(48, 162); c.stroke();
  [[-120, -80, '#2a4a3a'], [-140, -40, black ? '#3a2a5a' : '#e8e2d4'], [-150, 0, black ? '#1e3a2e' : '#f2eee4'], [-130, 30, '#2a2a2a']].forEach(([a, b, col], i) => { c.strokeStyle = black ? col : (i % 2 ? '#d8d0c0' : '#eee8dc'); c.lineWidth = 22 - i * 3;
    c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(a, b - 40, a - 10 + Math.sin(t * 2 + i) * 4, b + 40); c.stroke(); });
  c.fillStyle = body; c.strokeStyle = line; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 10, 82 * fat, 66 * fat, -.15, 0, 7); c.fill(); if (!black) c.stroke();
  c.beginPath(); c.ellipse(50, -60, 34, 50, .35, 0, 7); c.fill(); if (!black) c.stroke();
  c.fillStyle = body; c.beginPath(); c.arc(66, -108, 30, 0, 7); c.fill(); if (!black) c.stroke();
  c.fillStyle = '#d0262e'; [[52, -138, 14], [68, -144, 16], [84, -136, 13]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.beginPath(); c.ellipse(90, -84, 9, 16, 0, 0, 7); c.fill();
  const op = o.crow ? .5 + .5 * Math.abs(Math.sin(t * 6)) : 0; c.fillStyle = '#e8b23a'; c.beginPath(); c.moveTo(92, -114); c.lineTo(120, -108 - op * 10); c.lineTo(94, -102); c.fill(); c.beginPath(); c.moveTo(94, -102); c.lineTo(118, -96 + op * 10); c.lineTo(92, -98); c.fill();
  c.fillStyle = black ? '#f2c94c' : '#2a2a2a'; c.beginPath(); c.arc(74, -114, 5, 0, 7); c.fill();
  if (o.crow) { c.strokeStyle = 'rgba(217,169,58,.9)'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; c.globalAlpha = 1 - p; c.beginPath(); c.arc(124, -104, 20 + p * 90, -.6, .6); c.stroke(); } c.globalAlpha = 1; }
  c.restore(); }
function bowl(x, y, s, full) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(-70, -10); c.quadraticCurveTo(0, 60, 70, -10); c.closePath(); c.fill();
  if (full) { c.fillStyle = '#e8c24a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(-50 + rnd(i) * 100, -14 - rnd(i + 5) * 22, 6, 0, 7); c.fill(); } } c.restore(); }
function tower(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; rr(-18, -80, 36, 80, 4); c.fill(); rr(-28, -96, 56, 18, 3); c.fill(); for (let i = 0; i < 3; i++) { rr(-26 + i * 20, -110, 12, 16, 2); c.fill(); } c.fillStyle = 'rgba(255,255,255,.5)'; rr(-6, -60, 12, 20, 6); c.fill(); c.restore(); }
function chMap(t, o = {}) { bgPaper(t, .1); if (!GM) return null; const M = GM.ch, [ccx, ccy] = M.pt.cc, s = 1.08, cx = ccx, cy = ccy + 30;
  drawMap(M, s, cx, cy, [['chianti', `rgba(110,150,70,${.18 + .2 * (o.ck || 0)})`, 'rgba(80,110,50,.7)', 3, 14]]); c.save(); cam(cx, cy, s); riverLine(M.riv.Arno || [], 1, s, 6); c.restore();
  const P = (n) => mapAt(M, n, s, cx, cy); const [fx, fy] = P('firenze'), [sx, sy] = P('siena'); tower(fx, fy + 10, 1, '#5e1230'); tower(sx, sy + 10, 1, '#3a3a3a');
  tag(TX.fi, fx + 120, fy - 40, o.fk ?? 1, true, 42); tag(TX.si, sx + 110, sy + 20, o.sk ?? 1, false, 42); return { M, s, cx, cy, P }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 100); rooster(540, 900, 1.9, pop(t, .4, .5), t, { crow: t > .9 && t < T.h2 });
  tag(TX.legend, 540, 1330, pop(t, T.h2 + .1, .45), true, 48); }
function shRivals(t) { const m = chMap(t, { fk: pop(t, T.fi - .2, .45), sk: pop(t, T.si - .2, .45), ck: io(seg(t, T.conf - .5, T.conf + .3)) }); if (!m) return;
  const [qx, qy] = m.P('castellina'); const qk = pop(t, T.conf - .3, .45); if (qk > 0) { c.save(); c.translate(qx, qy); c.scale(Math.min(qk, 1.05), Math.min(qk, 1.05)); disc(0, 0, 54); txt('?', 0, 6, 70, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.border, 540, 430, pop(t, T.conf - .2, .45), true, 50); tag(TX.race, 540, 1420, pop(t, T.gara - .3, .45), false, 44); }
function shRule(t) { const m = chMap(t, {}); if (!m) return; const [fx, fy] = m.P('firenze'), [sx, sy] = m.P('siena'), go = io(seg(t, T.gal, T.inc + .2));
  const mx = lerp(fx, sx, .5), my = lerp(fy, sy, .5); [[fx, fy, '#1c1a1a'], [sx, sy, '#f7f4ec']].forEach(([x, y, col], i) => { const k = pop(t, T.cav - .2 + i * .15, .45); if (k <= 0) return;
    const px = lerp(x, mx, go * .92), py = lerp(y, my + (i ? 20 : -20), go * .92); c.save(); c.translate(px, py); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 46, { bg: col }); c.strokeStyle = K.gold; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.stroke(); c.restore(); });
  const bk = pop(t, T.inc - .1, .45); if (bk > 0) { c.save(); c.globalAlpha = Math.min(1, bk); c.strokeStyle = K.wine; c.lineWidth = 8; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(mx - 260, my + 80); c.lineTo(mx + 260, my - 80); c.stroke(); c.restore(); }
  tag(TX.dawn, 540, 430, pop(t, T.gal - .3, .45), true, 46); }
function shSiena(t) { topShade(.6); bottomShade(.55);   // footage: Siena, its tower and roofs from a drone
  const k = pop(t, S.siena + .1, .5); if (k > 0) { c.save(); c.translate(540, 980); const z = Math.min(k, 1.03); c.scale(z, z); disc(0, 0, 250); c.restore(); rooster(530, 960, 1.05, k, t, { white: true, fat: true }); bowl(650, 1150, .8, true); }
  tag(TX.white, 540, 430, pop(t, T.bia - .3, .45), true, 54); tag(TX.fed, 540, 1310, pop(t, T.nut - .3, .45), false, 44); }
function shFlorence(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1a33'); g.addColorStop(1, '#2a3a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(rnd(i) * W, rnd(i + 40) * 760, 1.5 + rnd(i + 9) * 2, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(830, 300, 64, 0, 7); c.fill(); c.fillStyle = '#132040'; c.beginPath(); c.arc(860, 280, 56, 0, 7); c.fill();
  const k = pop(t, S.florence + .1, .5); rooster(500, 980, 1.15, k, t, { crow: t > T.alb - .6 }); if (k > 0) bowl(690, 1150, .8, false);
  tag(TX.black, 540, 470, pop(t, T.ner - .3, .45), true, 54); tag(TX.hungry, 300, 1300, pop(t, T.dig - .3, .45), false, 42); tag(TX.early, 760, 1300, pop(t, T.alb - .4, .45), true, 42); }
function shResult(t) { const ck = io(seg(t, T.fir - .8, T.fir + .2)); const m = chMap(t, { ck }); if (!m) return; const [fx, fy] = m.P('firenze'), [sx, sy] = m.P('siena'), [ox, oy] = m.P('fonterutoli');
  const fk = io(seg(t, T.par - .4, T.fir - .6)), sk2 = io(seg(t, T.par + .4, T.fir - .6)); c.save(); c.strokeStyle = 'rgba(28,26,26,.85)'; c.lineWidth = 7; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(fx, fy); c.lineTo(lerp(fx, ox, fk), lerp(fy, oy, fk)); c.stroke(); c.restore();
  [[lerp(fx, ox, fk), lerp(fy, oy, fk), '#1c1a1a'], [lerp(sx, ox, sk2 * .9), lerp(sy, oy, sk2 * .9), '#f7f4ec']].forEach(([x, y, col]) => { c.save(); c.translate(x, y); disc(0, 0, 40, { bg: col }); c.strokeStyle = K.gold; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.stroke(); c.restore(); });
  tag(TX.won, 540, 430, pop(t, T.fir - .3, .45), true, 50); }
function shMedici(t) { bgPaper(t, .15); scrollTale(540, 960, 1.1, pop(t, S.medici + .1, .5), TX.law); const yk = pop(t, T.y16 - .2, .5);
  if (yk > 0) { c.save(); c.globalAlpha = Math.min(1, yk); c.translate(540, 600); const z = Math.min(yk, 1.05); c.scale(z, z); fitTxt(TX.y1716, 0, 0, 170, 700, { serif: true, w: 800, col: K.wine }); c.restore(); }
  stamp(TX.first, 540, 1250, pop(t, T.pri - .2, .45), -.08, '#b3262e'); }
function shRules(t) { bgPaper(t, .1); const bk = pop(t, S.rules + .1, .5); if (bk > 0) { c.save(); c.translate(540, 820); c.scale(Math.min(bk, 1.05) * 1.6, Math.min(bk, 1.05) * 1.6); grapes(0, 0, 1, GR.black, Math.sin(t * 1.2) * .04, 4); c.restore(); }
  const f = .8 * io(seg(t, T.ott - .4, T.ott + .5)); if (bk > 0) { c.save(); c.globalAlpha = Math.min(1, bk); c.fillStyle = 'rgba(94,18,48,.15)'; rr(170, 1150, 740, 40, 20); c.fill(); c.fillStyle = K.wine; rr(170, 1150, 740 * f, 40, 20); c.fill(); c.restore(); }
  tag(TX.cc, 540, 430, pop(t, S.rules + .2, .45), true, 52); tag(TX.s80, 540, 1270, pop(t, T.san - .4, .45), true, 50); }
function shTwo(t) { bgPaper(t, .1); bottleB(300, 860, 1.0, pop(t, S.two + .1, .45), { glass: '#2a3a22' }); bottleB(780, 860, 1.0, pop(t, S.two + .3, .45), { glass: '#2a2a3a', band: '#1c1a1a' });
  tag(TX.ch, 300, 1130, pop(t, S.two + .2, .45), true, 44); tag(TX.cc, 780, 1130, pop(t, S.two + .4, .45), true, 40); neq(540, 860, 62, pop(t, T.div - .5, .45)); tag(TX.diff, 540, 1290, pop(t, T.div - .3, .45), false, 42); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the Tuscan hills, a winding road among olive groves
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.rivals - .05, shRivals, 0, 1], [S.rule - .05, shRule, 0, 1], [S.siena - .05, shSiena, 1, 0], [S.florence - .05, shFlorence, 1, 0], [S.result - .05, shResult, 0, 1],
  [S.medici - .05, shMedici, 0, 1], [S.rules - .05, shRules, 0, 1], [S.two - .05, shTwo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
