/* Reel "Oltrepò Pavese: beyond the Po, Pinot Noir" (Dec 2026) — uses kit.js, uses art.js. The Oltrepò Pavese, in Lombardy, beyond (south of) the
   Po: vineyards on the Apennine hills of the province of Pavia, about 11,500 ha (11,539 ha); Pinot Noir is now the most planted grape, about 2,900 ha
   (2,869 ha, 24.9%), just ahead of Croatina (24.7%), the grape of Bonarda (Bonarda dell'Oltrepò Pavese DOC: at least 85% Croatina); Barbera third
   (13.6%); classic-method sparkling wines made with Pinot Noir, called Classese since 1984, from "classico" and "pavese" (Il Sole 24 Ore, Jan 2026;
   Italian Wine Central; Dec 2026). Maps from Natural Earth (public domain); the Oltrepò outline is drawn by hand (approximate); no emblems, no
   coats of arms, no flags, no producer names. */
'use strict';
kitScenes(['hook', 'hills', 'pinot', 'croatina', 'barbera', 'classese', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/oltrepomap.js']]);
let OP = null; KIT.after = () => { OP = mapP(window.OLTREPOMAP); };
const T = {
  olt: wordT(LI('hook'), 'oltre', .35), po: wordT(LI('hook'), 'po', .45), olp: wordT(LI('hook'), 'loltrepò', .7), lom: wordT(LI('hook'), 'lombardia', .95),
  col: wordT(LI('hills'), 'colline', .25), app: wordT(LI('hills'), 'dellappennino', .4), pav: wordT(LI('hills'), 'pavia', .65), ha: wordT(LI('hills'), '11500', .9),
  pin: wordT(LI('pinot'), 'pinot', .35), ha2: wordT(LI('pinot'), '2900', .55), qua: wordT(LI('pinot'), 'quarto', .85),
  sup: wordT(LI('croatina'), 'superato', .3), cro: wordT(LI('croatina'), 'croatina', .55), bon: wordT(LI('croatina'), 'bonarda', .95),
  ter: wordT(LI('barbera'), 'terzo', .3), bar: wordT(LI('barbera'), 'barbera', .9),
  spu: wordT(LI('classese'), 'spumanti', .3), y84: wordT(LI('classese'), '1984', .6), cla: wordT(LI('classese'), 'classese', .75), pav2: wordT(LI('classese'), 'pavese', .97),
  p2: wordT(LI('pay'), 'un', .4),
};
const PN = ['#4a2a4e', '#160a1c'], CR = ['#5a1430', '#1c0410'], BA = ['#6a1a40', '#24061a'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function numDisc(x, y, n, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5;
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); txt(n, 0, 3, 46, { serif: true, w: 800, col: K.foam }); c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function podium(x, y, w, h, n, label, k, hi) { if (k <= 0) return; const hh = h * Math.min(1, k); c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = hi ? K.wine : '#b89a86'; rr(x - w / 2, y - hh, w, hh, [18, 18, 0, 0]); c.fill(); c.shadowColor = 'transparent';
  if (k > .5) txt(n, x, y - hh + 60, 70, { serif: true, w: 800, col: K.foam }); c.restore(); tag(label, x, y + 46, k, hi, 30); }
function rivers(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function hillsOP(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#d4dee4'); g.addColorStop(1, dark ? '#22304a' : '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[860, 140, dark ? '#141c14' : '#9ab07c', 1], [1000, 150, dark ? '#101810' : '#86a066', 3], [1160, 160, dark ? '#0c140c' : '#6f8e50', 5]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H);
    for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 200 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(40,70,24,.8)'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1190 + i * 48, w = 5 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.7]); c.beginPath(); c.moveTo(-20, y + 20); c.quadraticCurveTo(540, y - 24, W + 20, y + 20); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!OP) return; const M = OP.it, [ox, oy] = M.pt.op, [cx, cy, s] = camEase([[0, 330, 330, 2.2], [T.olt - .3, ox, oy - 20, 5.5]], t), kl = io(seg(t, T.lom - .4, T.lom + .3)), ko = io(seg(t, T.olp - .3, T.olp + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ITA', '#f2dca8', '#7a5320', 3], ['ITA:Lombardia', `rgba(184,134,43,${.08 + .3 * kl})`, `rgba(122,83,32,${.3 + .5 * kl})`, 2.5], ['opz', `rgba(140,42,79,${.1 + .55 * ko})`, `rgba(94,18,48,${.3 + .6 * ko})`, 3]]);
  rivers(M, s, cx, cy, ['Po'], 9); let [x, y] = mapAt(M, 'op', s, cx, cy); const kp = pop(t, T.po - .3, .45);
  if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); arrowLine(x - 10, y - 330, x - 10, y - 90, 1, '#fffaf0', 26); arrowLine(x - 10, y - 330, x - 10, y - 90, 1, K.wine, 13); c.restore(); }
  tag('Po', x + 120, y - 250, kp, true, 38); tag('oltre', x - 150, y - 210, pop(t, T.olt - .1, .45), false, 32); tag('Oltrepò Pavese', x, y + 200, pop(t, T.olp - .3, .45), true, 44);
  [x, y] = mapAt(M, 'lomb', s, cx, cy); tag('Lombardia', x, y, pop(t, T.lom - .3, .45), false, 34); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shHills(t) { sea(false); if (!OP) return; const M = OP.op, s = 1.0, cx = 500, cy = 560;
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2.5], ...['Milano', 'Alessandria', 'Piacenza', 'Lodi'].map((n) => ['ITA/' + n, 'rgba(0,0,0,0)', 'rgba(122,83,32,.35)', 2]), ['ITA/Pavia', `rgba(184,134,43,${.08 + .25 * io(seg(t, T.pav - .3, T.pav + .3))})`, 'rgba(122,83,32,.7)', 3], ['opz', 'rgba(140,42,79,.5)', 'rgba(94,18,48,.9)', 3]]);
  rivers(M, s, cx, cy, ['Po', 'Ticino'], 9); const kh = pop(t, T.col - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); [[460, 830], [560, 860], [500, 930], [600, 960], [420, 900]].forEach(([a, b], i) => { const [x, y] = atMap(a, b, s, cx, cy); c.fillStyle = i % 2 ? '#6f8e50' : '#86a066'; c.beginPath(); c.ellipse(x, y, 60, 30, 0, Math.PI, 0); c.fill(); }); c.restore(); }
  let [x, y] = mapAt(M, 'hills', s, cx, cy); tag('Appennino', x, y + 110, pop(t, T.app - .3, .45), true, 34); [x, y] = mapAt(M, 'pavia', s, cx, cy); disc(x, y, 16 * pop(t, T.pav - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Pavia', x - 60, y - 60, pop(t, T.pav - .2, .45), true, 32);
  [x, y] = mapAt(M, 'po', s, cx, cy); tag('Po', x + 60, y - 50, pop(t, S.hills + .1, .45), false, 30); const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.9 * Math.min(1, kn)})`; rr(160, 300, 760, 200, 40); c.fill(); c.restore(); }
  if (kn > 0) { c.save(); c.translate(540, 380); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 11.500 ettari', 0, 0, 74, { serif: true, w: 800, col: K.wine }); c.restore(); } vignette(); }
function shPinot(t) { bgPaper(t, .12); grapes(330, 800, 1.2 * Math.min(1.05, pop(t, S.pinot + .1, .45)), PN, -.03, 2); numDisc(170, 580, '1', pop(t, T.pin - .2, .45)); tag('Pinot Nero', 330, 1080, pop(t, T.pin - .2, .45), true, 42);
  const kn = pop(t, T.ha2 - .35, .45); if (kn > 0) { c.save(); c.translate(780, 520); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 2.900 ha', 0, 0, 70, { serif: true, w: 800, col: K.wine }); c.restore(); }
  pie(780, 820, 160, .249 * io(seg(t, T.qua - .5, T.qua + .05)), pop(t, T.qua - .7, .45), K.wine); tag('quasi un quarto delle vigne', 780, 1020, pop(t, T.qua - .1, .45), false, 28); }
function shCroatina(t) { bgPaper(t, .12); const u = io(seg(t, T.sup - .4, T.sup + .4)); grapes(lerp(780, 300, u), lerp(900, 700, u), .9, PN, -.03, 2); numDisc(lerp(780, 300, u) - 140, lerp(900, 700, u) - 180, u > .5 ? '1' : '2', pop(t, S.croatina + .05, .45));
  tag('Pinot Nero', lerp(780, 300, u), lerp(900, 700, u) + 220, pop(t, S.croatina + .1, .45), true, 32); grapes(lerp(300, 780, u), lerp(700, 900, u), .9, CR, .03, 4); numDisc(lerp(300, 780, u) - 140, lerp(700, 900, u) - 180, u > .5 ? '2' : '1', pop(t, S.croatina + .05, .45));
  tag('Croatina', lerp(300, 780, u), lerp(700, 900, u) + 220, pop(t, T.cro - .2, .45), true, 32); bottleB(540, 1300, .62, pop(t, T.bon - .6, .45), { glass: '#2a0a14', capsule: '#7a1428' }); tag('l’uva della Bonarda', 540, 1450, pop(t, T.bon - .3, .45), false, 30); }
function shBarbera(t) { bgPaper(t, .12); podium(540, 1200, 240, 460, '1', 'Pinot Nero', pop(t, S.barbera + .05, .45), false); podium(280, 1200, 240, 360, '2', 'Croatina', pop(t, S.barbera + .15, .45), false); podium(800, 1200, 240, 260, '3', 'Barbera', pop(t, T.ter - .3, .45), true);
  grapes(800, 820, .7 * Math.min(1.05, pop(t, T.bar - .4, .45)), BA, .03, 6); tag('al terzo posto', 540, 420, pop(t, T.ter - .2, .45), true, 34); }
function shClassese(t) { bgPaper(t, .12); { const kd = pop(t, S.classese + .05, .45); if (kd > 0) disc(320, 820, 270 * Math.min(kd, 1.05), { bg: '#e6cf8a', ring: '#b8862b' }); } flute(330, 900, 1.15, pop(t, S.classese + .1, .45), t); tag('metodo classico', 330, 1150, pop(t, T.spu - .1, .45), true, 32); calendarPage(780, 560, .45, pop(t, T.y84 - .35, .45), '1984', '');
  const kc = pop(t, T.cla - .35, .45); if (kc > 0) { c.save(); c.translate(780, 880); const z = Math.min(kc, 1.05); c.scale(z, z); txt('Classese', 0, 0, 84, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('classico + pavese', 780, 980, pop(t, T.pav2 - .5, .45), false, 30); }
function shPay(t) { hillsOP(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .7, RED[0], RED[1], .5, t); flute(850, 1250, .62, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.hills - .05, shHills, 0, 0], [S.pinot - .05, shPinot, 0, 1], [S.croatina - .05, shCroatina, 0, 1], [S.barbera - .05, shBarbera, 0, 1], [S.classese - .05, shClassese, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
