/* Reel "Prosecco: Extra Dry is sweeter than Brut" (Dec 2026) — uses kit.js, uses art.js. Sparkling-wine sweetness terms (EU),
   driest to sweetest: Extra Brut, Brut, Extra Dry, Dry; the name Prosecco comes from the village of Prosecco near Trieste; the grape
   was renamed Glera in 2009, when "Prosecco" became the protected name of the wine only; Prosecco Superiore DOCG is made in the hills
   between Conegliano and Valdobbiadene, a UNESCO World Heritage Site since 7 July 2019 ("hogback" hills, ciglioni: small plots of vines
   on narrow grassy terraces); most of the work there is done by hand; Cartizze covers about 107 hectares; the bubbles come from a
   second fermentation in sealed tanks (autoclavi, the tank method), which keeps the fresh apple and pear fruit. Facts: UNESCO World
   Heritage Centre, Consorzio di Tutela Conegliano Valdobbiadene (types of wine), GuildSomm (Cartizze), AP (hand work), WSET Level 2/3.
   Everything is drawn (the hills too: our own picture, not a map of the real ones); the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'scale', 'name', 'glera', 'hills', 'cig', 'hand', 'cart', 'tank', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['gCut', 'img/goats/goat-cutting-grapes-with-secateurs.webp'], ['map', 'tools/social/pilot/proseccomap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PROSECCOMAP); };
function wIx(li, i) { const l = TL.lines[li]; if (!l) return BIG; const ws = l.text.split(' '), wt = ws.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const LSC = LI('scale');
const T = {
  h2: LNt('hook', 1), dol: wordT(LI('hook', 1), 'dolce', .7), brt: wordT(LI('hook', 1), 'brut', .95),
  sec: wIx(LSC, 2), dl2: wIx(LSC, 5), f0: wIx(LSC, 6), f1: wIx(LSC, 8), f2: wIx(LSC, 9), f3: wIx(LSC, 12),
  tri: wordT(LI('name'), 'trieste', .55), pro: wordT(LI('name'), 'prosecco', .95),
  gle: wordT(LI('glera'), 'glera', .3), y09: wordT(LI('glera'), '2009', .45), ris: wordT(LI('glera'), 'riservato', .8),
  col: wordT(LI('hills'), 'colline', .35), con: wordT(LI('hills'), 'conegliano', .5), val: wordT(LI('hills'), 'valdobbiadene', .65), une: wordT(LI('hills'), 'unesco', .85), y19: wordT(LI('hills'), '2019', .95),
  pen: wordT(LI('cig'), 'pendii', .3), ter: wordT(LI('cig'), 'terrazze', .65), cig: wordT(LI('cig'), 'ciglioni', .95),
  mac: wordT(LI('hand'), 'macchine', .15), man: wordT(LI('hand'), 'mano', .95),
  car: wordT(LI('cart'), 'cartizze', .4), ett: wordT(LI('cart'), 'ettari', .95),
  bol: wordT(LI('tank'), 'bollicine', .1), aut: wordT(LI('tank'), 'autoclavi', .45), fre: wordT(LI('tank'), 'fresco', .7), mel: wordT(LI('tank'), 'mela', .85), per: wordT(LI('tank'), 'pera', .97),
  p2: wordT(LI('pay'), 'bollicine', .4),
};
const PRO = '#f2e2a0';
/* ---------- drawings ---------- */
function bokehBg(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fbf3dc'); g.addColorStop(1, '#efd79c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) { let y = (rnd(i + 3) * H - t * (8 + rnd(i + 6) * 14)) % H; if (y < 0) y += H; c.fillStyle = `rgba(226,180,80,${.1 + .12 * rnd(i + 2)})`; c.beginPath(); c.arc(rnd(i) * W, y, 30 + rnd(i + 9) * 70, 0, 7); c.fill(); } }
function hogbacks(t, o = {}) {   // steep "hogback" hills: a long gentle side and a short steep one, vine rows along the slopes (drawn, generic)
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, o.s0 || '#cfe0e6'); sky.addColorStop(.5, o.s1 || '#f4ecd6'); sky.addColorStop(1, o.s2 || '#d8c8a0'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  const L = o.layers || [[800, 280, 520, '#bccb9c', '#a1b37f', .1], [1020, 320, 460, '#9cb67a', '#7f9a5e', .55], [1280, 340, 420, '#7fa05e', '#5f8040', .25]];
  L.forEach(([y0, amp, wl, col, rowc, ph], i) => { const f = (x) => { let u = (x / wl + ph) % 1; if (u < 0) u += 1; return u < .7 ? Math.sin(Math.PI / 2 * u / .7) : Math.cos(Math.PI / 2 * (u - .7) / .3); };
    const pts = []; for (let x = -20; x <= W + 20; x += 10) pts.push([x, y0 - amp * (.3 + .7 * f(x))]);
    const shape = () => { c.beginPath(); c.moveTo(-20, H); pts.forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(W + 20, H); c.closePath(); };
    shape(); c.fillStyle = col; c.fill(); c.save(); shape(); c.clip(); c.strokeStyle = rowc; c.lineWidth = 3 + i * 1.5;
    for (let r = 0; r < 22; r++) { c.beginPath(); pts.forEach(([a, b], j) => { const yy = b + 16 + r * (18 + i * 8); j ? c.lineTo(a, yy) : c.moveTo(a, yy); }); c.stroke(); }
    if (o.trees) { c.fillStyle = o.tree || '#4f6a34'; for (let j = 0; j < 7; j++) { const x = rnd(j + i * 11) * W; const yy = pts[Math.round((x + 20) / 10)][1]; c.beginPath(); c.arc(x, yy + 4, 22 + i * 6, Math.PI, 0); c.fill(); } }
    c.restore(); }); }
function smallVine(x, y, s, t, i = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#5a3a1e'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-6, -40, 0, -80); c.stroke();
  vineLeaf(-30, -96, .26, 0, -.4 + Math.sin(t * 1.5 + i) * .05); vineLeaf(28, -100, .26, 0, .4); c.save(); c.translate(6, -60); c.scale(.32, .32); grapes(0, 0, 1, GR.white, 0, i); c.restore(); c.restore(); }
function terraces(x, y, s, k, t) {   // a steep slope in section: narrow grassy terraces (ciglioni), one vine on each
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.02); c.scale(z, z); const n = 6, sw = 150, rise = 118;
  c.fillStyle = '#8a6a44'; c.beginPath(); c.moveTo(-460, 380); for (let i = 0; i < n; i++) { const x0 = -460 + i * sw, y0 = 380 - i * rise; c.lineTo(x0, y0 - rise); c.lineTo(x0 + sw, y0 - rise); } c.lineTo(-460 + n * sw, 420); c.lineTo(-460, 420); c.closePath(); c.fill();
  for (let i = 0; i < n; i++) { const x0 = -460 + i * sw, y0 = 380 - i * rise; c.fillStyle = '#6f9a3c'; c.beginPath(); c.moveTo(x0 - 6, y0 + 2); c.quadraticCurveTo(x0 - 26, y0 - rise / 2, x0 + 4, y0 - rise - 4); c.lineTo(x0 + sw, y0 - rise - 4); c.lineTo(x0 + sw, y0 - rise + 16); c.lineTo(x0 + 22, y0 - rise + 16); c.quadraticCurveTo(x0 + 4, y0 - rise / 2, x0 + 14, y0 + 2); c.closePath(); c.fill();
    smallVine(x0 + sw * .62, y0 - rise - 2, .9, t, i); } c.restore(); }
function oneHill(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z);
  const shape = () => { c.beginPath(); c.moveTo(-420, 220); c.bezierCurveTo(-300, -40, -120, -230, 40, -230); c.bezierCurveTo(200, -230, 300, -20, 420, 220); c.closePath(); };
  shape(); c.fillStyle = '#93b06e'; c.fill(); c.save(); shape(); c.clip(); c.strokeStyle = '#6f8a4c'; c.lineWidth = 5; for (let r = 0; r < 16; r++) { c.beginPath(); c.ellipse(40, 260, 460 - r * 22, 470 - r * 30, 0, Math.PI, 0); c.stroke(); } c.restore(); c.restore(); }
function sweetCol(x, k0, k, n, lab, t, i) { if (k0 <= 0) return; flute(x, 960, .78, k0, t, PRO); if (k <= 0) return; if (n) { c.save(); c.globalAlpha = Math.min(1, k); cubes(x, 640 - (1 - Math.min(1, k)) * 80, .9, n); c.restore(); } tag(lab, x, 1240, k, i === 2, 32); }
/* ---------- shots ---------- */
function shHook(t) { bokehBg(t); flute(540, 1010, 1.55, pop(t, .3, .5), t, PRO); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 96);
  const ck = pop(t, T.dol - .5, .45); if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); cubes(800, 760 + (1 - Math.min(1, ck)) * -120, 1.2, 3); c.restore(); }
  stamp(TX.stamp, 540, 1380, pop(t, T.brt - .5, .4), -.08); }
function shScale(t) { bgPaper(t, .1); arrowLine(160, 470, 920, 470, io(seg(t, S.scale + .1, S.scale + .9)), K.gold, 9); tag(TX.dry, 220, 400, pop(t, T.sec - .2, .45), false, 34); tag(TX.sweet, 860, 400, pop(t, T.dl2 - .2, .45), true, 34);
  [[T.f0, 0, TX.exb], [T.f1, 1, TX.brut], [T.f2, 2, TX.exd], [T.f3, 3, TX.dryl]].forEach(([a, n, lab], i) => sweetCol(165 + i * 250, pop(t, S.scale + .1 + i * .1, .4), pop(t, a - .25, .4), n, lab, t, i)); }
function shName(t) { sea(false); if (!PM) return; const M = PM.ve, [vx, vy] = M.pt.vc, [px, py] = M.pt.prosecco;
  const [cx, cy, s] = camEase([[0, vx, vy, 1.15], [T.tri - .5, px - 40, py + 20, 2.6]], t);
  drawMap(M, s, cx, cy, [...['AUT', 'SVN', 'HRV', 'CHE'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ITA', K.land, '#8a6a3a', 3], ['ITA:Friuli-Venezia Giulia', 'rgba(140,42,79,.12)', 'rgba(94,18,48,.4)', 2]]);
  const [tx, ty] = mapAt(M, 'trieste', s, cx, cy), [qx, qy] = mapAt(M, 'prosecco', s, cx, cy);
  pin(tx, ty, pop(t, T.tri - .3, .4), K.bronze); tag(TX.trieste, tx + 20, ty + 80, pop(t, T.tri - .2, .4), false, 40);
  pin(qx, qy, pop(t, T.pro - .3, .4)); tag(TX.village, qx - 30, qy - 120, pop(t, T.pro - .2, .4), true, 52); flagIT(540, 1420, 150, pop(t, S.name + .2, .45)); vignette(); qmark(540, 500, 100, pop(t, S.name + .05, .45) * (1 - seg(t, T.tri - .7, T.tri - .3))); }
function shGlera(t) { bgPaper(t, .1); const bk = pop(t, S.glera + .1, .5); if (bk > 0) { c.save(); c.translate(320, 860); c.scale(Math.min(bk, 1.05) * 1.35, Math.min(bk, 1.05) * 1.35); grapes(0, 0, 1, GR.white, Math.sin(t * 1.2) * .04, 4); c.restore(); }
  tag(TX.glera, 320, 1130, pop(t, T.gle - .2, .45), true, 52); bottleB(780, 860, .95, pop(t, T.ris - .7, .45), { glass: '#3f6a3a', capsule: '#d9c27a', band: K.gold });
  tag(TX.y2009, 780, 470, pop(t, T.y09 - .2, .45), false, 50); tag(TX.wine, 780, 1130, pop(t, T.ris - .3, .45), false, 38); }
function shHills(t) { hogbacks(t, { trees: true }); const mg = c.createLinearGradient(0, 1380, 0, 1760); mg.addColorStop(0, 'rgba(250,244,228,0)'); mg.addColorStop(.6, 'rgba(250,244,228,.82)'); mg.addColorStop(1, 'rgba(250,244,228,.9)'); c.fillStyle = mg; c.fillRect(0, 1380, W, 540); const lk = pop(t, T.une - .4, .5);
  tag(TX.val, 300, 820, pop(t, T.val - .2, .45), true, 40); tag(TX.con, 790, 900, pop(t, T.con - .2, .45), true, 40);
  if (lk > 0) { laurel(540, 470, .62, lk); tag(TX.y2019, 540, 440, lk, true, 56); } tag(TX.unesco, 540, 590, pop(t, T.une - .2, .45), false, 40); }
function shCig(t) { bgPaper(t, .1); terraces(560, 900, 1.05, pop(t, S.cig + .1, .55), t); tag(TX.steep, 540, 430, pop(t, T.pen - .2, .45), false, 44); tag(TX.cig, 540, 1380, pop(t, T.cig - .3, .45), true, 60); }
function shHand(t) { bgPaper(t, .1); const tk = pop(t, S.hand + .05, .45); tractor(300, 620, .9, tk); crossX(300, 580, 150, pop(t, T.mac + .2, .4)); tag(TX.mach, 300, 420, pop(t, T.mac + .3, .45), false, 36);
  img(IMG.gCut, 650, 1060, 560, pop(t, S.hand + .3, .5)); tag(TX.hand, 760, 1400, pop(t, T.man - .3, .45), true, 56); }
function shCart(t) { bgPaper(t, .1); oneHill(540, 950, 1.15, pop(t, S.cart + .1, .5)); tag(TX.cart, 540, 470, pop(t, T.car - .2, .45), true, 64); tag(TX.ha107, 540, 1300, pop(t, T.ett - .4, .45), false, 50); }
function shTank(t) { bgPaper(t, .1); tankS(540, 800, 1.15, pop(t, S.tank + .05, .5), t, { fill: '#f3e4a8', level: 70, bubbles: true, gauge: true }); tag(TX.tank, 540, 430, pop(t, T.aut - .25, .45), true, 52);
  aromaDisc('apple', 300, 1280, pop(t, T.mel - .3, .45), TX.apple, { r: 92 }); aromaDisc('pear', 780, 1280, pop(t, T.per - .3, .45), TX.pear, { r: 92 }); tag(TX.fresh, 540, 1180, pop(t, T.fre - .25, .45), false, 40); }
function shPay(t) { hogbacks(t, { s0: '#2f2448', s1: '#c7704a', s2: '#3a2a2a', layers: [[860, 280, 520, '#6a5a5a', '#5a4a4a', .1], [1080, 320, 460, '#4a4a3e', '#3e3e32', .55], [1340, 340, 420, '#2f3a26', '#26301e', .25]], trees: true, tree: '#1e2618' });
  const sg = c.createRadialGradient(300, 700, 10, 300, 700, 360); sg.addColorStop(0, 'rgba(255,210,140,.75)'); sg.addColorStop(1, 'rgba(255,210,140,0)'); c.fillStyle = sg; c.fillRect(0, 300, W, 800);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.scale - .05, shScale, 0, 1], [S.name - .05, shName, 0, 1], [S.glera - .05, shGlera, 0, 1], [S.hills - .05, shHills, 0, 1], [S.cig - .05, shCig, 0, 1],
  [S.hand - .05, shHand, 0, 1], [S.cart - .05, shCart, 0, 1], [S.tank - .05, shTank, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
