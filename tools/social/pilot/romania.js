/* Reel "Romania: the wine giant of the East" (Dec 2026) — uses kit.js, uses art.js. Romania has about 187,000 ha of vines, among the
   largest vineyards in Europe (Wikipedia: Romanian wine, sixth); Greek vineyards in Dobrogea, on the Black Sea, in the 6th century BC (600–500 BC);
   the Carpathians block the cold northern air and the Black Sea moderates the south-east; Fetească Neagră is the best-known red grape, Fetească
   Albă and Fetească Regală are white; at Cotnari, Grasă makes a botrytised sweet wine, famous at European courts since the 1500s (winewithseth:
   Romania, Europe's sleeping wine giant; Wikipedia; Dec 2026). Maps from Natural Earth (public domain); the mountains are drawn as symbols;
   no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'greeks', 'climate', 'neagra', 'whites', 'cotnari', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/romaniamap.js']]);
let RO = null; KIT.after = () => { RO = mapP(window.ROMANIAMAP); };
const T = {
  rom: wordT(LI('hook'), 'romania', .08), ha: wordT(LI('hook'), '187000', .4), eur: wordT(LI('hook'), 'deuropa', .95),
  ses: wordT(LI('greeks'), 'sesto', .15), gre: wordT(LI('greeks'), 'greci', .45), dob: wordT(LI('greeks'), 'dobrugia', .8), mar: wordT(LI('greeks'), 'mar', .92),
  car: wordT(LI('climate'), 'carpazi', .05), fre: wordT(LI('climate'), 'fredda', .4), nero: wordT(LI('climate'), 'nero', .7), sud: wordT(LI('climate'), 'sudest', .95),
  fet: wordT(LI('neagra'), 'fetească', .75), nea: wordT(LI('neagra'), 'neagră', .95),
  alb: wordT(LI('whites'), 'albă', .6), reg: wordT(LI('whites'), 'regală', .95),
  cot: wordT(LI('cotnari'), 'cotnari', .05), gra: wordT(LI('cotnari'), 'grasă', .2), dol: wordT(LI('cotnari'), 'dolce', .4), muf: wordT(LI('cotnari'), 'muffa', .5), cor: wordT(LI('cotnari'), 'corti', .75), cin: wordT(LI('cotnari'), 'cinquecento', .97),
  p2: wordT(LI('pay'), 'fetească', .6),
};
const FN = ['#3a1028', '#14040e'], FA = ['#e4e6a8', '#a4a850'], FR = ['#ece0a0', '#b8a448'], GRA = ['#d8b468', '#8a6420'], RED = ['#8e1c34', '#3c0616'], SWEET = ['#e0a640', '#9a5a10'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function peakR(x, y, h, k) { if (k <= 0) return; const z = Math.min(k, 1.05); c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#7d6a5a'; c.beginPath(); c.moveTo(-h * .75, 0); c.lineTo(0, -h); c.lineTo(h * .75, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-h * .26, -h * .65); c.lineTo(0, -h); c.lineTo(h * .26, -h * .65); c.lineTo(0, -h * .6); c.closePath(); c.fill(); c.restore(); }
function roMap(M, s, cx, cy, kd) { drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['ROU', '#e9c06c', '#6a4518', 4], ['ROU/Constanta', `rgba(140,42,79,${.6 * kd})`, null, 0], ['ROU/Tulcea', `rgba(140,42,79,${.6 * kd})`, null, 0]]); riverMap(M, s, cx, cy, ['Danube', 'Donau'], 6); }
function noble(x, y, s, k) {   // botrytised grapes: shrivelled golden berries with a grey, velvety bloom
  if (k <= 0) return; grapes(x, y, s * Math.min(1.05, k), GRA, .03, 7); c.save(); for (let i = 0; i < 40; i++) { const a = rnd(i * 3) * 6.28, r = rnd(i * 3 + 1) * 120 * s; c.fillStyle = `rgba(190,186,176,${.55 * Math.min(1, k)})`; c.beginPath(); c.arc(x + Math.cos(a) * r * .7, y + 40 * s + Math.sin(a) * r, (6 + rnd(i) * 9) * s, 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!RO) return; const M = RO.ro, [rx, ry] = M.pt.rou, [cx, cy, s] = camEase([[0, rx + 30, ry + 10, 2.0], [T.rom + .2, rx, ry + 30, 2.8]], t);
  roMap(M, s, cx, cy, 0); let [x, y] = mapAt(M, 'rou', s, cx, cy); tag('Romania', Math.max(200, Math.min(x, 860)), Math.max(640, Math.min(y - 80, 1300)), pop(t, T.rom - .15, .45), true, 48);
  bigCard(540, 1330, 820, 170, pop(t, T.ha - .45, .45), K.wine); bigNum('≈ 187.000 ettari di vigne', 540, 1330, 66, pop(t, T.ha - .35, .45), K.foam); tag('uno dei vigneti più grandi d’Europa', 540, 1490, pop(t, T.eur - .5, .45), false, 28);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shGreeks(t) { sea(false); if (!RO) return; const M = RO.ro, [dx, dy] = M.pt.dobr, s = 4.2, cx = dx + 20, cy = dy; roMap(M, s, cx, cy, io(seg(t, T.dob - .4, T.dob + .3)));
  let [x, y] = mapAt(M, 'dobr', s, cx, cy), [sx, sy] = mapAt(M, 'sea', s, cx, cy); const kb = io(seg(t, S.greeks, T.dob)); boat(lerp(Math.min(sx, 1000), x + 140, kb), lerp(sy, y + 40, kb), 3, 0, true);
  tag('Dobrugia', Math.max(200, x - 130), y - 120, pop(t, T.dob - .25, .45), true, 40); tag('Mar Nero', Math.min(sx, 880), Math.min(sy + 150, 1420), pop(t, Math.min(T.mar - .25, S.greeks + .1), .45), false, 34); tag('i Greci', 760, 520, pop(t, T.gre - .2, .45), true, 36);
  calendarPage(260, 520, .42, pop(t, T.ses - .35, .45), 'VI sec.', 'a.C.'); vignette(); }
function shClimate(t) { sea(false); if (!RO) return; const M = RO.ro, [rx, ry] = M.pt.rou, s = 2.6, cx = rx + 20, cy = ry - 10; roMap(M, s, cx, cy, 0);
  ['k0', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6'].forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); peakR(x, y + 30, 70, pop(t, S.climate + .02 + i * .05, .4)); }); let [x, y] = mapAt(M, 'k3', s, cx, cy); tag('Carpazi', x + 150, y - 40, pop(t, T.car - .1, .45), true, 38);
  const [nx, ny] = mapAt(M, 'north', s, cx, cy); arrowLine(nx, Math.max(560, ny - 200), nx, Math.max(760, ny + 120), io(seg(t, T.fre - .5, T.fre + .3)), '#4a8ac8', 18); crossX(nx, Math.max(800, ny + 160), 44, pop(t, T.fre + .2, .45)); tag('aria fredda', Math.min(nx + 170, 900), Math.max(600, ny - 120), pop(t, T.fre - .2, .45), false, 30);
  const [sx, sy] = mapAt(M, 'sea', s, cx, cy); arrowLine(Math.min(sx, 1020), Math.min(sy, 1480), Math.min(sx, 1020) - 180, Math.min(sy, 1480) - 200, io(seg(t, T.nero - .4, T.sud + .2)), '#e0782a', 18); tag('Mar Nero', Math.min(sx, 860), Math.min(sy, 1480) + 10, pop(t, T.nero - .2, .45), false, 32); vignette(); }
function shNeagra(t) { bgPaper(t, .12); const kd = pop(t, S.neagra + .03, .45); if (kd > 0) disc(360, 820, 270 * Math.min(kd, 1.05), { bg: '#e8d0dc', ring: '#3a1028' }); grapes(360, 820, 1.1 * Math.min(1.05, pop(t, S.neagra + .1, .45)), FN, -.04, 3);
  tag('Fetească Neagră', 360, 1140, pop(t, T.fet - .3, .45), true, 40); tag('la più famosa', 360, 1230, pop(t, T.nea, .45), false, 30); glass(820, 1000, .9, RED[0], RED[1], .55, t * pop(t, T.fet - .2, .45)); tag('uva rossa', 540, 420, pop(t, S.neagra + .2, .45), false, 34); }
function shWhites(t) { bgPaper(t, .12); const kd = pop(t, S.whites + .03, .45); if (kd > 0) disc(300, 820, 230 * Math.min(kd, 1.05), { bg: '#eef0cc', ring: '#a4a850' }); tag('uve bianche', 540, 420, pop(t, S.whites + .15, .45), false, 34);
  grapes(300, 820, .95 * Math.min(1.05, pop(t, S.whites + .1, .45)), FA, -.04, 2); tag('Fetească Albă', 300, 1110, pop(t, T.alb - .3, .45), true, 36); grapes(780, 820, .95 * Math.min(1.05, pop(t, T.reg - .5, .45)), FR, .04, 3); tag('Fetească Regală', 780, 1110, pop(t, T.reg - .3, .45), true, 36); }
function shCotnari(t) { bgPaper(t, .12); const kd = pop(t, S.cotnari + .03, .45); if (kd > 0) disc(320, 780, 260 * Math.min(kd, 1.05), { bg: '#f3e2a8', ring: '#c08a2a' }); noble(320, 760, 1.0, pop(t, S.cotnari + .1, .45));
  tag('Cotnari', 540, 420, pop(t, T.cot - .1, .45), true, 40); tag('Grasă', 320, 1080, pop(t, T.gra - .2, .45), true, 36); tag('muffa nobile', 320, 1160, pop(t, T.muf - .2, .45), false, 30);
  glass(800, 900, .85, SWEET[0], SWEET[1], .5, t * pop(t, T.dol - .3, .45)); tag('vino dolce', 800, 1120, pop(t, T.dol - .2, .45), true, 32); crown(800, 600, .5, pop(t, T.cor - .4, .45), t); calendarPage(540, 1330, .36, pop(t, T.cin - .45, .45), 'XVI sec.', 'Cinquecento'); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#16141c'; c.beginPath(); c.moveTo(-20, 1050); [[100, 760], [260, 900], [420, 700], [600, 880], [780, 720], [960, 860], [1100, 780]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1100, 1050); c.closePath(); c.fill(); c.fillStyle = '#0c120c'; c.fillRect(0, 1040, W, H - 1040);
  c.save(); c.strokeStyle = '#08100a'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1080 + i * 46, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore();
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.greeks - .05, shGreeks, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.neagra - .05, shNeagra, 0, 1], [S.whites - .05, shWhites, 0, 1], [S.cotnari - .05, shCotnari, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
