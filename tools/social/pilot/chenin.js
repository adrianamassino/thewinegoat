/* Reel "Chenin blanc: one grape, every style" (Dec 2026) — uses kit.js, uses art.js. Chenin blanc comes from the Loire Valley; its high
   acidity lets it make everything from sparkling wines to dessert wines: dry (Anjou), off-dry (Vouvray), sparkling (Saumur, Crémant de
   Loire), sweet botrytised wines (Coteaux du Layon); the most widely planted variety in South Africa, historically called Steen; quince and
   apple, honey with age (Wikipedia, "Chenin blanc"). The name likely comes from Mont Chenin in the Loire Valley; high acidity in every style;
   about 55% of the world's Chenin is in South Africa; quince, yellow apple, pear, chamomile and honey; sweet wines can age for many years
   (Wine Folly, "Chenin Blanc"). Maps from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'loire', 'acid', 'vouvray', 'layon', 'sa', 'aromas', 'age', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['map', 'tools/social/pilot/cheninmap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CHENINMAP); };
const T = {
  spu: wordT(LI('hook'), 'spumanti', .3), sec: wordT(LI('hook'), 'secchi', .5), dol: wordT(LI('hook'), 'dolci', .7), che: wordT(LI('hook'), 'chenin', .9),
  loi: wordT(LI('loire'), 'loira', .25), fra: wordT(LI('loire'), 'francia', .4), mon: wordT(LI('loire'), 'mont', .85),
  aci: wordT(LI('acid'), 'unacidità', .15), sti: wordT(LI('acid'), 'stile', .45), ver: wordT(LI('acid'), 'versatile', .97),
  vou: wordT(LI('vouvray'), 'vouvray', .1), dlc: wordT(LI('vouvray'), 'dolce', .5), sau: wordT(LI('vouvray'), 'saumur', .7), sp2: wordT(LI('vouvray'), 'spumante', .97),
  lay: wordT(LI('layon'), 'layon', .3), muf: wordT(LI('layon'), 'muffa', .8),
  met: wordT(LI('sa'), 'metà', .2), sud: wordT(LI('sa'), 'sudafrica', .6), ste: wordT(LI('sa'), 'steen', .97),
  cot: wordT(LI('aromas'), 'cotogna', .3), gia: wordT(LI('aromas'), 'gialla', .5), cam: wordT(LI('aromas'), 'camomilla', .7), mie: wordT(LI('aromas'), 'miele', .97),
  dl2: wordT(LI('age'), 'dolci', .4), inv: wordT(LI('age'), 'invecchiano', .7),
  p2: wordT(LI('pay'), 'tutti', .55),
};
const CH = ['#e2d88a', '#a8a03a'], WHITE = ['#f2eab0', '#d8ca70'], SWEET = ['#e8b040', '#a86a10'];
/* ---------- drawings ---------- */
function cbunch(x, y, s, k, t, n = 3, cols = CH) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function sweetGlass(x, y, s, k, t) { glass(x, y, s * .8 * Math.min(1.05, k), SWEET[0], SWEET[1], .45, t); }
function trio(y, s, ks, t) { flute(260, y, s, ks[0], t); glass(540, y, s * .8 * Math.min(1.05, ks[1]), WHITE[0], WHITE[1], .5, t); sweetGlass(820, y + 20, s, ks[2], t); }
function quince(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .2, 3, 0, 0, r * .8); g.addColorStop(0, '#f6e27a'); g.addColorStop(1, '#c8a62a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * .62); c.bezierCurveTo(r * .55, -r * .6, r * .62, r * .1, r * .4, r * .5); c.bezierCurveTo(r * .2, r * .72, -r * .3, r * .72, -r * .45, r * .45); c.bezierCurveTo(-r * .65, r * .05, -r * .45, -r * .6, 0, -r * .62); c.fill();
  c.strokeStyle = '#6b4a22'; c.lineWidth = r * .07; c.beginPath(); c.moveTo(0, -r * .6); c.lineTo(r * .05, -r * .8); c.stroke(); c.fillStyle = '#6f9a3a'; c.beginPath(); c.ellipse(r * .25, -r * .78, r * .2, r * .08, -.3, 0, 7); c.fill(); c.restore(); }
function chamomile(x, y, r) { [[-.25, -.15], [.25, -.05], [0, .28]].forEach(([a, b]) => { const cx = x + a * r, cy = y + b * r, pr = r * .2; c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(150,135,100,.7)'; c.lineWidth = 2; for (let i = 0; i < 10; i++) { const q = i / 10 * 6.283; c.beginPath(); c.ellipse(cx + Math.cos(q) * pr, cy + Math.sin(q) * pr, pr * .65, pr * .25, q, 0, 7); c.fill(); c.stroke(); }
  c.fillStyle = '#f0b82a'; c.beginPath(); c.arc(cx, cy, pr * .5, 0, 7); c.fill(); }); }
function yellowApple(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .25, -r * .25, 3, 0, 0, r * .8); g.addColorStop(0, '#fbe680'); g.addColorStop(1, '#d4a82a'); c.fillStyle = g;   // a golden apple (the text says yellow apple)
  c.beginPath(); c.moveTo(0, -r * .42); c.bezierCurveTo(r * .55, -r * .75, r * .85, -r * .05, r * .5, r * .45); c.bezierCurveTo(r * .3, r * .7, -r * .3, r * .7, -r * .5, r * .45); c.bezierCurveTo(-r * .85, -r * .05, -r * .55, -r * .75, 0, -r * .42); c.fill();
  c.strokeStyle = '#6b4a22'; c.lineWidth = r * .07; c.beginPath(); c.moveTo(0, -r * .4); c.lineTo(r * .06, -r * .66); c.stroke(); c.fillStyle = '#6f9a3a'; c.beginPath(); c.ellipse(r * .24, -r * .62, r * .2, r * .08, -.4, 0, 7); c.fill(); c.restore(); }
function botrytis(x, y, s, k, t) { if (k <= 0) return; cbunch(x, y, s, k, t, 4, SWEET); c.save(); c.globalAlpha = .55 * Math.min(1, k); c.fillStyle = '#d8d0c0'; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(x + (rnd(i) - .5) * 220 * s, y + (rnd(i + 9) - .3) * 260 * s, 4 + rnd(i + 3) * 6, 0, 7); c.fill(); } c.restore(); }   // grapes touched by noble rot (a grey bloom)
function ring(x, y, r, v, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.lineWidth = 34; c.lineCap = 'round'; c.strokeStyle = 'rgba(122,83,32,.15)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.strokeStyle = K.wine; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * v); c.stroke(); txt('> ½', 0, 16, 64, { serif: true, w: 800, col: K.wine }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); cbunch(540, 760, .8, pop(t, .35, .5), t, 4);
  trio(1250, 1.0, [pop(t, T.spu - .4, .45), pop(t, T.sec - .4, .45), pop(t, T.dol - .4, .45)], t); }
function frMap(t, cam0) { sea(false); if (!CM) return null; const M = CM.fr, [cx, cy, s] = cam0;
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['BEL', K.land2, '#b49a6c', 2], ['LUX', K.land2, '#b49a6c', 1], ['GBR', K.land2, '#b49a6c', 2], ['AND', K.land2, '#b49a6c', 1], ['FRA', K.land, '#8a6a3a', 2]]);
  return { M, cx, cy, s }; }
function shLoire(t) { const m = frMap(t, [500, 475, 1.0]); if (!m) return; const { M, cx, cy, s } = m; c.save(); cam(cx, cy, s); riverLine(M.riv.Loire || [], seg(t, T.loi - .6, T.loi + .6), s, 8); c.restore();
  const [px, py] = mapAt(M, 'parigi', s, cx, cy); disc(px, py, 10, { fill: K.bronze }); tag('Parigi', px + 20, py - 46, 1, false, 30); const [ax, ay] = mapAt(M, 'vouvray', s, cx, cy); tag('Loira', ax - 60, ay + 70, pop(t, T.loi - .2, .45), true, 36);
  tag(TX.mont, 540, 470, pop(t, T.mon - .35, .45), true, 42); tag(TX.loire, 540, 1470, pop(t, T.loi - .3, .45), true, 46); vignette(); }
function shAcid(t) { bgPaper(t, .1); aromaDisc('lemon', 540, 760, pop(t, S.acid + .05, .45), null, { r: 130 }); trio(1270, .85, [pop(t, T.sti - .4, .45), pop(t, T.sti - .25, .45), pop(t, T.sti - .1, .45)], t); tag(TX.acid, 540, 470, pop(t, T.aci - .25, .45), true, 46); }
function shVouvray(t) { const m = frMap(t, camEase([[0, 500, 475, 1.0], [S.vouvray + .3, 395, 420, 2.6]], t)); if (!m) return; const { M, cx, cy, s } = m; c.save(); cam(cx, cy, s); riverLine(M.riv.Loire || [], 1, s, 8); c.restore();
  [['vouvray', 'Vouvray', T.vou], ['saumur', 'Saumur', T.sau]].forEach(([p, n, a]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .35, .45); if (k > 0) { pin(x, y, k); tag(n, x, y - 92, k, true, 34); } });
  tag(TX.vouvray, 540, 1370, pop(t, T.dlc - .4, .45), true, 38); tag(TX.saumur, 540, 1460, pop(t, T.sp2 - .4, .45), true, 38); vignette(); }
function shLayon(t) { const m = frMap(t, [395, 420, 2.6]); if (!m) return; const { M, cx, cy, s } = m; c.save(); cam(cx, cy, s); riverLine(M.riv.Loire || [], 1, s, 8); c.restore();
  const [x, y] = mapAt(M, 'layon', s, cx, cy), k = pop(t, T.lay - .35, .45); if (k > 0) { pin(x, y, k); tag('Coteaux du Layon', x + 40, y + 70, k, true, 32); }
  botrytis(800, 620, .55, pop(t, T.muf - .5, .45), t); sweetGlass(240, 1180, .9, pop(t, T.muf - .3, .45), t); tag(TX.layon, 540, 1470, pop(t, T.lay - .25, .45), true, 40); vignette(); }
function shSa(t) { sea(false); if (!CM) return; const M = CM.za, s = 1.0, cx = 500, cy = 438, kz = seg(t, T.sud - .4, T.sud);
  drawMap(M, s, cx, cy, [['NAM', K.land2, '#b49a6c', 2], ['BWA', K.land2, '#b49a6c', 2], ['ZWE', K.land2, '#b49a6c', 2], ['MOZ', K.land2, '#b49a6c', 2], ['SWZ', K.land2, '#b49a6c', 1], ['LSO', K.land2, '#b49a6c', 1],
    ['ZAF', `rgba(201,166,70,${.3 + .3 * kz})`, '#8a6a3a', 2], ['ZAF/Western Cape', `rgba(140,42,79,${.1 + .4 * kz})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'capetown', s, cx, cy), k = pop(t, T.sud - .2, .45); if (k > 0) { pin(x, y, k); tag('Città del Capo', x + 70, y - 92, k, true, 30); }
  ring(820, 560, 110, .55 * io(seg(t, T.met - .3, T.met + .5)), pop(t, S.sa + .05, .45)); tag(TX.share, 820, 730, pop(t, T.met - .2, .45), false, 30); tag(TX.sa, 540, 1470, pop(t, T.ste - .4, .45), true, 46); vignette(); }
function shAromas(t) { bgPaper(t, .1); glass(290, 1150, 1.0 * Math.min(1.05, pop(t, S.aromas + .05, .45)), WHITE[0], WHITE[1], .5, t);
  [[quince, T.cot, 640], [yellowApple, T.gia, 870], [chamomile, T.cam, 1100], ['honey', T.mie, 1330]].forEach(([fn, a, y]) => aromaDisc(fn, 800, y, pop(t, a - .45, .45), null, { r: 95 })); tag(TX.aromas, 540, 470, pop(t, T.cot - .3, .45), true, 34); }
function shAge(t) { bgPaper(t, .14); bottleB(320, 1120, 1.0, pop(t, S.age + .05, .45), { glass: '#c89030', label: '#f2e6c8', band: K.wine }); sweetGlass(790, 1210, 1.0, pop(t, T.dl2 - .4, .45), t);
  const kh = pop(t, T.inv - .45, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(790, 720, .8 * Math.min(kh, 1.05), seg(t, T.inv - .3, S.pay)); c.restore(); } tag(TX.age, 540, 1470, pop(t, T.inv - .35, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); trio(1280, .9, [1, 1, 1], t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.loire - .05, shLoire, 0, 0], [S.acid - .05, shAcid, 0, 1], [S.vouvray - .05, shVouvray, 0, 0], [S.layon - .05, shLayon, 0, 0], [S.sa - .05, shSa, 0, 0],
  [S.aromas - .05, shAromas, 0, 1], [S.age - .05, shAge, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
