/* Reel "Casablanca: the fresh whites of Chile" (Dec 2026) — uses kit.js, uses art.js. The Casablanca Valley, in Chile between Santiago and the
   Pacific (on the way to Valparaíso), not the Moroccan city of the same name: first vines planted in 1982, considered Chile's first cool-climate
   valley; the cool comes from the sea, the cold Humboldt Current that comes up from Antarctica; foggy, cool mornings, then the fog lifts and the
   sun comes out; mostly white wines, Sauvignon Blanc and Chardonnay, and a red, Pinot Noir; spring frost, which damages the buds, is the main
   danger; Andean snowmelt does not reach the valley, so water comes from wells (Cellar Tours and Wines of Chile; Berry Bros. & Rudd; Wine with
   Seth: Casablanca Valley; Dec 2026). Maps from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'y1982', 'humboldt', 'fog', 'whites', 'frost', 'water', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['map', 'tools/social/pilot/casablancamap.js']]);
let CB = null; KIT.after = () => { CB = mapP(window.CASABLANCAMAP); };
const T = {
  cas: wordT(LI('hook'), 'casablanca', .05), mar: wordT(LI('hook'), 'marocco', .3), cil: wordT(LI('hook'), 'cile', .45), san: wordT(LI('hook'), 'santiago', .55), pac: wordT(LI('hook'), 'pacifico', .65),
  val: wordT(LI('hook'), 'valle', .8), nom: wordT(LI('hook'), 'nome', .97),
  y82: wordT(LI('y1982'), '1982', .3), pri: wordT(LI('y1982'), 'prima', .55), fre: wordT(LI('y1982'), 'fresco', .95),
  mar2: wordT(LI('humboldt'), 'mare', .2), hum: wordT(LI('humboldt'), 'humboldt', .5), fre2: wordT(LI('humboldt'), 'fredda', .65), ant: wordT(LI('humboldt'), 'dallantartide', .95),
  mat: wordT(LI('fog'), 'mattine', .15), neb: wordT(LI('fog'), 'nebbiose', .4), alz: wordT(LI('fog'), 'alza', .65), sol: wordT(LI('fog'), 'sole', .95),
  bia: wordT(LI('whites'), 'bianchi', .2), sau: wordT(LI('whites'), 'sauvignon', .4), cha: wordT(LI('whites'), 'chardonnay', .6), ros: wordT(LI('whites'), 'rosso', .8), pin: wordT(LI('whites'), 'pinot', .95),
  per: wordT(LI('frost'), 'pericolo', .15), gel: wordT(LI('frost'), 'gelo', .5), pri2: wordT(LI('frost'), 'primavera', .65), ger: wordT(LI('frost'), 'germogli', .95),
  acq: wordT(LI('water'), 'lacqua', .1), nev: wordT(LI('water'), 'neve', .3), and: wordT(LI('water'), 'ande', .45), qui: wordT(LI('water'), 'qui', .65), poz: wordT(LI('water'), 'pozzi', .95),
  p2: wordT(LI('pay'), 'sole', .5),
};
const SB = ['#d8e8a0', '#8aa848'], CH = ['#eef0b0', '#b8b050'], PN = ['#4a2a4e', '#160a1c'], WHITE = ['#f4e6a2', '#d8c060'], RED = ['#8e1c34', '#3c0616'], CUR = '#2f7fc0';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function current(pts, k, t) {   // the cold current: a wide blue arrow along the coast, with flowing dashes
  if (k <= 0) return; const q = partial(pts, Math.min(1, k)); if (q.length < 2) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  smooth(q, false); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 46; c.stroke(); smooth(q, false); c.strokeStyle = CUR; c.lineWidth = 30; c.stroke();
  smooth(q, false); c.strokeStyle = 'rgba(220,240,255,.9)'; c.lineWidth = 6; c.setLineDash([22, 26]); c.lineDashOffset = t * 80; c.stroke(); c.setLineDash([]);
  const [ax, ay] = q[q.length - 1], [bx, by] = q[Math.max(0, q.length - 3)], an = Math.atan2(ay - by, ax - bx); c.translate(ax, ay); c.rotate(an); c.fillStyle = CUR; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(40, 0); c.lineTo(-14, -38); c.lineTo(-14, 38); c.closePath(); c.stroke(); c.fill(); c.restore(); }
function valley(t, o = {}) {   // the valley seen from a slope: low coastal hills, rows of vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, o.sky ? o.sky[0] : '#c9d6dc'); g.addColorStop(1, o.sky ? o.sky[1] : '#eef0e6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[820, 90, o.dark ? '#1c2420' : '#a9b98a', 0], [930, 110, o.dark ? '#18201a' : '#93a874', 2], [1060, 130, o.dark ? '#141a14' : '#7b9a5a', 4]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H);
    for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 260 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = o.dark ? 'rgba(10,14,10,.8)' : 'rgba(52,84,30,.7)'; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const y = 1150 + i * 50, w = 5 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.6]); c.beginPath(); c.moveTo(-20, y + 20); c.quadraticCurveTo(540, y - 20, W + 20, y + 20); c.stroke(); } c.setLineDash([]); c.restore(); }
function well(x, y, s, k, t) {   // a stone well with a bucket
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#9a8a78'; rr(-120, -80, 240, 150, 18); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#7a6a58'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-120, -30 + i * 40); c.lineTo(120, -30 + i * 40); c.stroke(); }
  for (let i = 0; i < 4; i++) { const yy = -80 + i * 40, off = i % 2 ? 0 : 40; for (let xx = -120 + off; xx < 120; xx += 80) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + 40); c.stroke(); } }
  c.fillStyle = '#5a3a22'; c.fillRect(-110, -260, 16, 180); c.fillRect(94, -260, 16, 180); c.beginPath(); c.moveTo(-150, -250); c.lineTo(0, -320); c.lineTo(150, -250); c.closePath(); c.fill();
  c.strokeStyle = '#6a4a30'; c.lineWidth = 10; c.beginPath(); c.moveTo(-100, -200); c.lineTo(100, -200); c.stroke(); c.strokeStyle = '#8a7a60'; c.lineWidth = 3; const by = -150 + Math.sin(t * 1.5) * 10; c.beginPath(); c.moveTo(0, -200); c.lineTo(0, by); c.stroke();
  c.fillStyle = '#6a4a30'; c.beginPath(); c.moveTo(-26, by); c.lineTo(26, by); c.lineTo(20, by + 40); c.lineTo(-20, by + 40); c.closePath(); c.fill(); c.fillStyle = '#5f9cc6'; c.beginPath(); c.ellipse(0, by + 4, 22, 6, 0, 0, 7); c.fill(); c.restore(); }
function waterDrop(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(0, -80); c.bezierCurveTo(50, -10, 56, 40, 0, 56); c.bezierCurveTo(-56, 40, -50, -10, 0, -80); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-16, 6, 8, 16, -.4, 0, 7); c.fill(); c.restore(); }
function sprout(x, y, s, k, frz) {   // a young spring shoot on the cane; frz 0..1 covers it with ice
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#7a5a30'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-260, 60); c.lineTo(260, 60); c.stroke();
  c.strokeStyle = '#6a9a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 56); c.quadraticCurveTo(-10, 0, 6, -70); c.stroke(); vineLeaf(-50, -40, .45, 0, -.8); vineLeaf(56, -70, .4, 0, .7); vineLeaf(4, -120, .34, 0, 0);
  if (frz > 0) { c.globalAlpha = Math.min(1, frz) * .7; c.fillStyle = '#e8f4fc'; c.beginPath(); c.ellipse(0, -40, 150, 130, 0, 0, 7); c.fill(); c.globalAlpha = Math.min(1, frz); for (let i = 0; i < 7; i++) snowflake(-110 + rnd(i + 4) * 220, -150 + rnd(i + 8) * 200, 14 + rnd(i) * 10, 1, '#6fa6cc'); }
  c.restore(); }
function dawn(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#16203a'); g.addColorStop(.6, '#5a4a6a'); g.addColorStop(1, '#e0a066'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.shadowColor = 'rgba(255,200,110,.8)'; c.shadowBlur = 60; c.fillStyle = '#f6c66a'; c.beginPath(); c.arc(300, 720, 80, 0, 7); c.fill(); c.restore(); valley(t, { dark: true, sky: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'] }); fogBands(t, 860, 1060, .5); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!CB) return; const M = CB.w, [mx, my] = M.pt.cma, [qx, qy] = M.pt.ccl;
  const [cx, cy, s0] = camEase([[0, mx - 20, my + 70, 3.2], [T.mar - .15, qx + 50, qy - 60, 2.0]], t), kx = io(seg(t, T.san - .1, T.san + .35)), s = s0 * (1 + 2.5 * kx), kc = io(seg(t, T.cil - .3, T.cil + .4));
  if (kx < 1) { drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['MAR', K.land, '#8a6a3a', 2.5], ['CHL', `rgba(184,134,43,${.15 + .45 * kc})`, '#8a6a3a', 2.5]]);
    let [x, y] = mapAt(M, 'cma', s, cx, cy); const km = 1 - io(seg(t, T.mar + .2, T.mar + .6)); pin(x, y, pop(t, T.cas - .3, .45) * km); tag('Casablanca', x - 40, y + 110, pop(t, T.cas - .2, .45) * km, true, 36); tag('Marocco', x + 60, y + 190, pop(t, T.mar - .2, .45) * km, false, 32);
    [x, y] = mapAt(M, 'ccl', s, cx, cy); tag('Cile', x - 150, y - 60, pop(t, T.cil - .2, .45) * (1 - kx), true, 40); }
  if (kx > 0) { const P = CB.cl, [px, py] = P.pt.casablanca, s2 = 1.25; c.save(); c.globalAlpha = kx; sea(false); drawMap(P, s2, px + 60, py + 10, [['ARG', K.land2, '#8a6a3a', 2], ['CHL', K.land, '#8a6a3a', 2.5]]); c.restore();
    let [x, y] = mapAt(P, 'santiago', s2, px + 60, py + 10); disc(x, y, 16 * kx, { bg: K.wine, ring: K.goldL }); tag('Santiago', x + 30, y + 80, pop(t, T.san + .2, .45), false, 34);
    [x, y] = mapAt(P, 'pac', s2, px + 60, py + 10); tag('Pacifico', x, y, pop(t, T.pac - .2, .45), false, 34);
    [x, y] = mapAt(P, 'casablanca', s2, px + 60, py + 10); const kv = pop(t, T.val - .3, .45); if (kv > 0) [[-60, -40], [50, -60], [-30, 50], [70, 30], [0, -110]].forEach(([a, b], i) => vineLeaf(x + a, y + b, .22 * Math.min(1, kv), 0, i * .7 - 1));
    pin(x, y, pop(t, T.val - .5, .45)); tag('Casablanca', x, y + 170, pop(t, T.nom - .4, .45), true, 44); }
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shY1982(t) { bgPaper(t, .12); const kf = pop(t, S.y1982 + .05, .45); if (kf > 0) { c.save(); c.globalAlpha = Math.min(1, kf); const g = c.createLinearGradient(0, 1050, 0, 1400); g.addColorStop(0, '#a9bd7c'); g.addColorStop(1, '#7f9a52'); c.fillStyle = g; rr(60, 1050, 960, 330, 28); c.fill();
    c.save(); rr(60, 1050, 960, 330, 28); c.clip(); c.strokeStyle = 'rgba(52,84,30,.75)'; c.lineCap = 'round'; for (let i = -12; i <= 12; i++) { c.lineWidth = 7; c.setLineDash([3, 15]); c.beginPath(); c.moveTo(540 + i * 14, 1040); c.lineTo(540 + i * 120, 1400); c.stroke(); } c.setLineDash([]); c.restore(); c.restore(); }
  calendarPage(540, 620, .62, pop(t, T.y82 - .35, .45), '1982', ''); thermoM(880, 640, .6, pop(t, T.fre - .5, .45), .35, '#3f86c6'); tag('la prima valle del Cile a clima fresco', 540, 960, pop(t, T.pri - .2, .45), true, 32); }
function shHumboldt(t) { sea(false); if (!CB) return; const M = CB.sa, s = 1.25, cx = 560, cy = 860;
  drawMap(M, s, cx, cy, [['BRA', K.land2, '#8a6a3a', 2], ['PRY', K.land2, '#8a6a3a', 2], ['URY', K.land2, '#8a6a3a', 2], ['BOL', K.land2, '#8a6a3a', 2], ['PER', K.land2, '#8a6a3a', 2], ['ARG', K.land2, '#8a6a3a', 2], ['ATA', '#f4f8fa', '#9ab', 2], ['CHL', K.land, '#8a6a3a', 2.5]]);
  const pts = ['h0', 'h1', 'h2', 'h3', 'h4'].map((n) => mapAt(M, n, s, cx, cy)); current(pts, io(seg(t, S.humboldt + .05, T.ant + .3)) * 1.0, t);
  let [x, y] = mapAt(M, 'ccl', s, cx, cy); pin(x + 10, y, pop(t, S.humboldt + .1, .45)); tag('Casablanca', x + 160, y + 20, pop(t, S.humboldt + .2, .45), true, 32);
  tag('corrente di Humboldt', 300, 1180, pop(t, T.hum - .2, .45), true, 34); tag('fredda', 300, 1250, pop(t, T.fre2 - .2, .45), false, 32); tag('dall’Antartide', 330, 1440, pop(t, T.ant - .3, .45), true, 32); vignette(); }
function shFog(t) { valley(t); const kl = io(seg(t, T.alz - .3, T.alz + 1.2)), ks = pop(t, T.sol - .6, .5);
  if (ks > 0) { c.save(); c.translate(800, 420); const z = Math.min(ks, 1.05) * 1.5; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  fogBands(t, lerp(820, 380, kl), lerp(1300, 760, kl), 1.6 * (1 - kl * .85)); c.save(); c.globalAlpha = .35 * (1 - kl); c.fillStyle = '#f4f6f6'; c.fillRect(0, 0, W, H); c.restore();
  tag('mattine fresche e nebbiose', 540, 420, pop(t, S.fog + .08, .45) * (1 - io(seg(t, T.alz, T.alz + .4))), true, 36); tag('poi arriva il sole', 540, 420, pop(t, T.sol - .3, .45), true, 36); }
function shWhites(t) { bgPaper(t, .12); tag('soprattutto bianchi', 540, 420, pop(t, S.whites + .08, .45), true, 36);
  grapes(300, 760, 1.05 * Math.min(1.05, pop(t, S.whites + .1, .45)), SB, -.04, 2); tag('Sauvignon Blanc', 300, 980, pop(t, T.sau - .2, .45), true, 34);
  grapes(780, 760, .95 * Math.min(1.05, pop(t, T.cha - .4, .45)), CH, .04, 3); tag('Chardonnay', 780, 980, pop(t, T.cha - .2, .45), true, 34);
  grapes(420, 1220, .7 * Math.min(1.05, pop(t, T.ros - .3, .45)), PN, -.02, 4); tag('un rosso: Pinot Nero', 700, 1240, pop(t, T.pin - .2, .45), true, 32); }
function shFrost(t) { bgPaper(t, .12); warn(540, 470, 90, pop(t, S.frost + .05, .45)); tag('il pericolo più grande', 540, 620, pop(t, T.per - .1, .45), true, 34);
  const fz = io(seg(t, T.gel - .2, T.ger)); sprout(540, 1040, 1.1, pop(t, S.frost + .2, .45), fz); tag('gelo di primavera', 540, 1300, pop(t, T.pri2 - .25, .45), true, 36); tag('germogli', 820, 860, pop(t, T.ger - .3, .45), false, 30); }
function shWater(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#cfdbe2'); g.addColorStop(1, '#f1ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#c8b48a'; c.fillRect(0, 1000, W, H - 1000);
  const km = pop(t, T.nev - .4, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); mountains(860, 1000, 2.2, true); c.restore(); } tag('neve delle Ande', 840, 620, pop(t, T.and - .2, .45), true, 32);
  const ka = io(seg(t, T.nev, T.qui)); if (ka > 0) { c.save(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([4, 26]); c.beginPath(); c.moveTo(720, 980); c.lineTo(lerp(720, 480, ka), lerp(980, 1060, ka)); c.stroke(); c.setLineDash([]); c.restore(); }
  crossX(470, 1060, 60, pop(t, T.qui - .2, .45)); tag('non arriva fin qui', 470, 1170, pop(t, T.qui - .1, .45), false, 30);
  waterDrop(300, 500, 1.2, pop(t, S.water + .05, .45)); tag('l’acqua?', 300, 640, pop(t, T.acq, .45), true, 34); well(240, 1340, .8, pop(t, T.poz - .5, .45), t); tag('pozzi', 240, 1480, pop(t, T.poz - .2, .45), true, 34); }
function shPay(t) { dawn(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .7, WHITE[0], WHITE[1], .5, t); glass(860, 1250, .7, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.y1982 - .05, shY1982, 0, 1], [S.humboldt - .05, shHumboldt, 0, 0], [S.fog - .05, shFog, 0, 0], [S.whites - .05, shWhites, 0, 1], [S.frost - .05, shFrost, 0, 1],
  [S.water - .05, shWater, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
