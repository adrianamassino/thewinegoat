/* Reel "why does Pinot Noir drive growers mad?" (Dec 2026) — uses kit.js. Thin skin: falls ill easily and rots; buds early (spring frosts)
   and ripens early; loves cool climates, loses its delicate aromas in the heat; home is Burgundy, above all the Côte d'Or, where every
   small vineyard has a name (its climat) and the soil changes from one to the next; pale and see-through, low tannin, high acidity;
   strawberry, raspberry, cherry, with age forest floor and mushroom; also Champagne, Germany, Oregon, New Zealand, Alto Adige; Pinot Gris
   and Pinot Blanc are colour mutations with the same DNA. Facts: WSET Level 3 (grape varieties: Pinot Noir; Burgundy), BIVB.
   Footage: dark compact bunches on the vine (hook), a vineyard from above (the last words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'skin', 'frost', 'cool', 'home', 'climat', 'style', 'aroma', 'world', 'family', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp'], ['map', 'tools/social/pilot/pinotmap.js']]);
let PM = null; KIT.after = () => { const M = window.PINOTMAP, P = (b) => ({ ...b, P: Object.fromEntries(Object.entries(b.p).map(([k, d]) => [k, new Path2D(d)])) }); PM = { fr: P(M.fr), bg: P(M.bg), w: P(M.w) }; };
const T = {
  h2: LNt('hook', 1),
  thin: wordT(LI('skin'), 'sottile', .3), sick: wordT(LI('skin'), 'ammala', .45), rot: wordT(LI('skin'), 'marcisce', .8),
  bud: wordT(LI('frost'), 'germoglia', .05), frost: wordT(LI('frost'), 'gelate', .5), spring: wordT(LI('frost'), 'primavera', .7), ripe: wordT(LI('frost'), 'matura', .85),
  coolw: wordT(LI('cool'), 'freschi', .3), hot: wordT(LI('cool'), 'caldo', .55), arom: wordT(LI('cool'), 'profumi', .85),
  burg: wordT(LI('home'), 'borgogna', .3), fra: wordT(LI('home'), 'francia', .5), cote: wordT(LI('home'), 'côte', .85),
  name: wordT(LI('climat'), 'nome', .25), climat: wordT(LI('climat'), 'climat', .4), soil: wordT(LI('climat'), 'terreno', .6), other: wordT(LI('climat'), 'allaltra', .95),
  pale: wordT(LI('style'), 'chiaro', .3), tan: wordT(LI('style'), 'tannini', .65), acid: wordT(LI('style'), 'acidità', .95),
  straw: wordT(LI('aroma'), 'fragola', .2), rasp: wordT(LI('aroma'), 'lampone', .3), cher: wordT(LI('aroma'), 'ciliegia', .42), aged: wordT(LI('aroma'), 'invecchiando', .55), forest: wordT(LI('aroma'), 'sottobosco', .75), mush: wordT(LI('aroma'), 'funghi', .95),
  champ: wordT(LI('world'), 'champagne', .35), de: wordT(LI('world'), 'germania', .45), or: wordT(LI('world'), 'oregon', .55), nz: wordT(LI('world'), 'zelanda', .75), aa: wordT(LI('world'), 'adige', .97),
  gris: wordT(LI('family'), 'grigio', .15), blanc: wordT(LI('family'), 'bianco', .3), mut: wordT(LI('family'), 'mutazioni', .55), dna: wordT(LI('family'), 'dna', .95),
  p2: wordT(LI('pay'), 'riesce', .55),
};
const PN = ['#b8344a', '#7a1428'];
/* ---------- pictures ---------- */
function cbunch(x, y, s, cols, rot = 0, rotk = 0) {   // a small compact bunch (Pinot is shaped like a pine cone); cols: [light, dark]; rotk 0..1 grey rot
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -90); c.quadraticCurveTo(8, -112, 24, -122); c.stroke();
  const rows = [4, 5, 5, 4, 4, 3, 2]; let yy = -74; rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 27, g = c.createRadialGradient(xx - 5, yy - 5, 2, xx, yy, 15);
    g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 14.5, 0, 7); c.fill();
    if (rotk > 0 && rnd(r * 7 + i) < rotk) { c.fillStyle = 'rgba(150,150,140,.85)'; c.beginPath(); c.arc(xx + 2, yy + 1, 12, 0, 7); c.fill(); c.fillStyle = 'rgba(220,220,210,.6)'; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(xx - 6 + rnd(j + i) * 12, yy - 6 + rnd(j + r) * 12, 2.5, 0, 7); c.fill(); } }
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(xx - 5, yy - 5, 3.5, 0, 7); c.fill(); } yy += 22; });
  c.restore(); }
function thinBerry(x, y, r, k) { c.save(); c.translate(x, y); c.fillStyle = '#3a0c2a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();   // cut open: a thin skin
  const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r); g.addColorStop(0, '#f2d0d6'); g.addColorStop(1, '#d48a9a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * .96, 0, 7); c.fill();
  c.fillStyle = '#8a5a2a'; [[-r * .2, r * .12, .5], [r * .2, r * .1, -.5]].forEach(([a, b, rt]) => { c.save(); c.translate(a, b); c.rotate(rt); c.beginPath(); c.ellipse(0, 0, r * .09, r * .15, 0, 0, 7); c.fill(); c.restore(); });
  if (k > 0) { c.strokeStyle = K.gold; c.lineWidth = 5; c.globalAlpha = k; c.beginPath(); c.arc(0, 0, r + 14, -1.2, -.2); c.stroke(); } c.restore(); }
function bud(x, y, s, frost) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8ab858'; c.beginPath(); c.ellipse(0, -18, 14, 24, 0, 0, 7); c.fill(); c.fillStyle = '#6a9a3a'; c.beginPath(); c.ellipse(-16, -30, 14, 8, -.6, 0, 7); c.fill(); c.beginPath(); c.ellipse(16, -30, 14, 8, .6, 0, 7); c.fill();
  if (frost > 0) { c.fillStyle = `rgba(230,244,255,${.85 * frost})`; c.beginPath(); c.ellipse(0, -20, 20, 30, 0, 0, 7); c.fill(); for (let i = 0; i < 5; i++) snowflake(-16 + i * 8, -40 + (i % 2) * 18, 6, frost, '#9ac8e8'); } c.restore(); }
function strawberry(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .3, 4, 0, 0, r); g.addColorStop(0, '#f05a5a'); g.addColorStop(1, '#a81a2a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.1, r * .2, -r * .9, -r * .8, 0, -r * .7); c.bezierCurveTo(r * .9, -r * .8, r * 1.1, r * .2, 0, r); c.fill(); c.fillStyle = '#f6e08a'; for (let i = 0; i < 12; i++) { c.beginPath(); c.ellipse(-r * .5 + (i % 4) * r * .33, -r * .3 + Math.floor(i / 4) * r * .4, 2.5, 4, 0, 0, 7); c.fill(); }
  c.fillStyle = '#4f8a2a'; for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -r * .7); c.rotate(-1.2 + i * .6); c.beginPath(); c.ellipse(0, -r * .18, r * .1, r * .26, 0, 0, 7); c.fill(); c.restore(); } c.restore(); }
function raspberry(x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 16; i++) { const a = rnd(i) * 7, d = Math.sqrt(rnd(i + 3)) * r * .7; const g = c.createRadialGradient(Math.cos(a) * d - 3, Math.sin(a) * d - 3, 1, Math.cos(a) * d, Math.sin(a) * d, r * .3); g.addColorStop(0, '#ff6a8a'); g.addColorStop(1, '#b01a4a'); c.fillStyle = g; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, r * .28, 0, 7); c.fill(); } c.restore(); }
function cherryP(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .4, 0); c.quadraticCurveTo(-r * .2, -r * .9, r * .2, -r); c.moveTo(r * .4, r * .05); c.quadraticCurveTo(r * .3, -r * .6, r * .2, -r); c.stroke();
  [[-r * .4, r * .3], [r * .4, r * .35]].forEach(([a, b]) => { const g = c.createRadialGradient(a - r * .12, b - r * .12, 2, a, b, r * .4); g.addColorStop(0, '#e2464f'); g.addColorStop(1, '#8e0f1f'); c.fillStyle = g; c.beginPath(); c.arc(a, b, r * .38, 0, 7); c.fill(); }); c.restore(); }
function mushroom(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#efe2c8'; rr(-r * .18, -r * .1, r * .36, r * .8, r * .12); c.fill(); const g = c.createRadialGradient(-r * .2, -r * .4, 4, 0, -r * .2, r); g.addColorStop(0, '#c8955a'); g.addColorStop(1, '#7a4a22'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-r * .8, 0); c.quadraticCurveTo(-r * .8, -r * .8, 0, -r * .8); c.quadraticCurveTo(r * .8, -r * .8, r * .8, 0); c.closePath(); c.fill(); c.restore(); }
function leaves(x, y, r) { c.save(); c.translate(x, y); [['#b8642a', -.5, -r * .2], ['#8a4a1a', .4, r * .15], ['#c8953a', 1.2, 0]].forEach(([col, rt, dx]) => { c.save(); c.translate(dx, 0); c.rotate(rt); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, r * .25, r * .6, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(60,30,10,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -r * .55); c.lineTo(0, r * .55); c.stroke(); c.restore(); }); c.restore(); }
function drawMap(M, s, cx, cy, layers) { c.save(); cam(cx, cy, s); for (const [k, fill, stroke, lw] of layers) { const p = M.P[k]; if (!p) continue; if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw / s; c.stroke(p); } } c.restore(); }
function bars(x, y, n, k, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 5; i++) { c.fillStyle = i < n ? K.wine : 'rgba(94,18,48,.15)'; rr(x + i * 46, y - 18, 36, 36, 8); c.fill(); } c.restore(); tag(lab, x - 150, y, k, false, 34); }

/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.35);   // footage: dark compact bunches on the vine
  const k1 = pop(t, .3, .5), k2 = pop(t, T.h2 - .2, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1 * 1.5); c.translate(540, 430); const z = .94 + .06 * Math.min(k1, 1); c.scale(z, z); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q1, 0, 0, 124, 940, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(540, 580); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 86, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shSkin(t) { bgPaper(t, .1); const a = S.skin, bk = pop(t, a + .05, .45), rk = io(seg(t, T.rot - .4, T.rot + .6));
  if (bk > 0) { c.save(); c.translate(330, 880); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); thinBerry(0, 0, 220, seg(t, T.thin - .2, T.thin + .3)); c.restore(); }
  const ck = pop(t, T.sick - .3, .45); if (ck > 0) { c.save(); c.translate(800, 930); c.scale(Math.min(ck, 1.05) * 1.6, Math.min(ck, 1.05) * 1.6); cbunch(0, 0, 1, ['#7a5aa8', '#2a1238'], 0, rk * .7); c.restore(); }
  tag(TX.thinskin, 330, 1180, pop(t, T.thin - .1, .4), true, 44); tag(TX.sick, 800, 470, pop(t, T.sick, .4), false, 40); tag(TX.rot, 800, 1230, pop(t, T.rot, .4), true, 40, '#6a6a5a'); }
function shFrost(t) { const fr = seg(t, T.frost - .5, T.frost + .2) * (1 - seg(t, T.ripe - .4, T.ripe)), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, fr > .3 ? '#c9dcea' : '#f3ead2'); g.addColorStop(1, '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const a = S.frost; c.save(); c.strokeStyle = '#6b4a2a'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(120, 980); c.bezierCurveTo(350, 940, 650, 1010, 960, 950); c.stroke(); c.restore();
  for (let i = 0; i < 5; i++) { const k = pop(t, T.bud - .2 + i * .1, .4); if (k > 0) { c.save(); c.translate(200 + i * 170, 970 - (i % 2) * 20); c.scale(Math.min(k, 1.05) * 2.2, Math.min(k, 1.05) * 2.2); bud(0, 0, 1, fr); c.restore(); } }
  snowfall2(t, fr);
  const rk = pop(t, T.ripe - .2, .45); if (rk > 0) { c.save(); c.translate(780, 1300); c.scale(Math.min(rk, 1.05) * 1.1, Math.min(rk, 1.05) * 1.1); cbunch(0, 0, 1, ['#7a5aa8', '#2a1238']); c.restore(); }
  tag(TX.earlybud, 540, 470, pop(t, T.bud - .1, .4), true, 44); tag(TX.frost, 540, 570, pop(t, T.frost - .1, .4), false, 40, '#e6f2fa'); tag(TX.early, 420, 1320, rk, true, 40); }
function snowfall2(t, a) { if (a <= 0) return; for (let i = 0; i < 40; i++) { const sp = 40 + rnd(i) * 60, y = (t * sp + rnd(i + 3) * H) % H, x = (rnd(i + 7) * W + Math.sin(t + i) * 30) % W; snowflake(x, y, 6 + rnd(i + 9) * 6, a * .8, '#ffffff'); } }
function shCool(t) { bgPaper(t, .1); const a = S.cool, hk = seg(t, T.hot - .3, T.hot + .4);
  c.save(); c.fillStyle = 'rgba(127,183,224,.18)'; rr(60, 560, 450, 820, 40); c.fill(); c.fillStyle = `rgba(232,120,60,${.18 * Math.max(.3, hk)})`; rr(570, 560, 450, 820, 40); c.fill(); c.restore();
  snowflake(285, 660, 40, 1, '#7fb7e0'); if (hk > 0) sun(795, 660, 46 * hk, t);
  glass(285, 1060, .8, PN[0], PN[1], .75, t); glass(795, 1060, .8, '#7a1a2a', '#3a0614', .75, t);
  for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI) * seg(t, T.coolw - .3, T.coolw + .2); c.strokeStyle = K.wineL; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = 860 - j * 10 - p * 60, xx = 250 + i * 35 + Math.sin(j * .8 + t * 3 + i) * 10; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); }
  tag(TX.cool, 285, 470, pop(t, T.coolw - .1, .4), false, 40, '#e6f2fa'); tag(TX.hot, 795, 470, pop(t, T.hot - .1, .4), true, 40, '#b8442a'); tag(TX.aromas, 285, 1440, pop(t, T.arom - .2, .4), true, 36); }
function shHome(t) { sea(false); const a = S.home, z = io(seg(t, T.fra, T.cote - .2)), M = PM.bg, s = 1.0, cx = 640, cy = 520;
  if (z < 1) { const F = PM.fr, [dx, dy] = F.pt.dijon, sF = lerp(.95, 3.2, z), cxF = lerp(520, dx, z), cyF = lerp(520, dy, z); c.save(); c.globalAlpha = 1 - seg(z, .75, 1);
    drawMap(F, sF, cxF, cyF, [['ESP', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['BEL', K.land2, '#b49a6c', 2], ['LUX', K.land2, '#b49a6c', 2], ['GBR', K.land2, '#b49a6c', 2], ['FRA', K.land, '#8a6a3a', 3], ['CDO', '#c98a9a', '#7a1428', 3]]);
    tag(TX.france, 420, 1300, pop(t, T.fra - .1, .4) * (1 - z), true, 44); c.restore(); }
  if (z > .75) { c.save(); c.globalAlpha = seg(z, .75, 1); drawMap(M, s, cx, cy, [['FRA', K.land, null, 0], ['YON', null, 'rgba(138,106,58,.5)', 2], ['SEL', null, 'rgba(138,106,58,.5)', 2], ['NIE', null, 'rgba(138,106,58,.5)', 2], ['HSA', null, 'rgba(138,106,58,.5)', 2], ['JUR', null, 'rgba(138,106,58,.5)', 2], ['CDO', '#f0d8d8', '#7a1428', 4]]);
    c.save(); cam(cx, cy, s); goldRoute(M.riv.cote, seg(t, T.cote - .3, T.cote + .6), s, 14); c.restore();
    const P = (p) => atMap(p[0], p[1], s, cx, cy); [['dijon', TX.dijon, 1], ['nuits', 'Nuits-St-Georges', 0], ['beaune', TX.beaune, 1]].forEach(([k, lab, big], i) => { const [x, y] = P(M.pt[k]); pin(x, y, pop(t, T.cote - .2 + i * .15, .4)); tag(lab, x + (big ? 150 : 170), y, pop(t, T.cote - .1 + i * .15, .4), big === 1, big ? 38 : 30); });
    c.restore(); }
  tag(TX.burgundy, 540, 440, pop(t, T.burg - .1, .4), true, 50); tag(TX.cotedor, 540, 1440, pop(t, T.cote, .45), true, 46, '#7a1428'); vignette(); }
function shClimat(t) { bgPaper(t, .1); const a = S.climat, COL = ['#d8c49a', '#c9a878', '#e2d2a8', '#b8946a', '#d2b688', '#c4a070', '#e8dab4', '#bfa07a', '#d8bc8e', '#c8aa80'];
  const plots = [[90, 560, 300, 260], [390, 540, 260, 280], [650, 560, 340, 250], [90, 820, 220, 300], [310, 820, 340, 240], [650, 810, 340, 310], [90, 1120, 330, 250], [420, 1060, 230, 310], [650, 1120, 340, 250]];
  plots.forEach(([x, y, w, h], i) => { const k = seg(t, a + .1 + i * .08, a + .5 + i * .08); if (k <= 0) return; c.save(); c.globalAlpha = k; c.fillStyle = COL[i]; rr(x, y, w, h, 6); c.fill();
    c.strokeStyle = 'rgba(90,110,50,.55)'; c.lineWidth = 5; for (let r = 0; r < Math.floor(h / 34); r++) { c.beginPath(); c.moveTo(x + 14, y + 20 + r * 34); c.lineTo(x + w - 14, y + 20 + r * 34); c.stroke(); }
    c.strokeStyle = '#9a8a72'; c.lineWidth = 8; c.setLineDash([14, 6]); rr(x, y, w, h, 6); c.stroke(); c.restore(); });
  const sk = seg(t, T.soil - .2, T.other + .3); if (sk > 0) plots.forEach(([x, y, w, h], i) => { c.save(); c.globalAlpha = sk * .55; c.fillStyle = ['#a8742e', '#7a6a5a', '#c8b07a'][i % 3]; for (let j = 0; j < 14; j++) { c.beginPath(); c.arc(x + 20 + rnd(i * 20 + j) * (w - 40), y + 20 + rnd(i * 20 + j + 7) * (h - 40), 4 + rnd(j) * 5, 0, 7); c.fill(); } c.restore(); });
  [['Chambertin', 240, 690], ['Clos de Vougeot', 820, 690], ['Corton', 480, 950]].forEach(([n, x, y], i) => tag(n, x, y, pop(t, T.name - .1 + i * .2, .4), false, 32, '#fffaf0'));
  tag(TX.climat, 540, 440, pop(t, T.climat - .15, .45), true, 52); tag(TX.soils, 540, 1430, pop(t, T.soil, .45), true, 42); }
function shStyle(t) { bgPaper(t, .1); const a = S.style, gk = pop(t, a + .05, .45);
  c.save(); c.globalAlpha = Math.min(1, gk) * .9; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(51,36,15,.6)'; rr(330, 700 + i * 42, 420 - (i % 3) * 60, 14, 7); c.fill(); } c.restore();   // the lines you read through the glass
  if (gk > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, 1.25, 'rgba(190,60,80,.55)', 'rgba(150,30,55,.55)', .82, t); c.restore(); }
  tag(TX.pale, 540, 440, pop(t, T.pale - .1, .4), true, 46); bars(560, 1290, 1, pop(t, T.tan - .2, .4), TX.tannin); bars(560, 1390, 5, pop(t, T.acid - .3, .4), TX.acidity); }
function shAroma(t) { bgPaper(t, .15); const ag = io(seg(t, T.aged - .3, T.aged + .4));
  glass(540, 900, 1.05, PN[0], PN[1], .8, t);
  const I = [[TX.strawberry, T.straw, 210, 620, (x, y) => strawberry(x, y, 62)], [TX.raspberry, T.rasp, 870, 620, (x, y) => raspberry(x, y, 64)], [TX.cherry, T.cher, 540, 1350, (x, y) => cherryP(x, y, 80)],
    [TX.forest, T.forest, 210, 1160, (x, y) => leaves(x, y, 70)], [TX.mushroom, T.mush, 870, 1160, (x, y) => mushroom(x, y, 70)]];
  I.forEach(([n, at, x, y, fn], i) => { const k = pop(t, at - .2, .45); if (k <= 0) return; c.save(); c.globalAlpha = i < 3 ? 1 - .45 * ag : 1; c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 100); fn(0, 4); c.restore(); tag(n, x, y + (i === 2 ? -150 : 140), k, false, 34); });
  tag(TX.aged, 540, 440, pop(t, T.aged - .1, .4), true, 44); }
function shWorld(t) { sea(false); const M = PM.w, s = 1.04, cx = 500, cy = 200;
  c.save(); cam(cx, cy, s); c.fillStyle = K.land; c.fill(M.P.land); c.strokeStyle = '#b49a6c'; c.lineWidth = 1.5 / s; c.stroke(M.P.land); c.restore();
  const P = (p) => atMap(p[0], p[1], s, cx, cy), [bx, by] = P(M.pt.burgundy); pin(bx, by, 1, K.gold);
  const L = [['champagne', TX.champagne, T.champ], ['germany', TX.germany, T.de], ['oregon', TX.oregon, T.or], ['nz', TX.nz, T.nz], ['altoadige', TX.altoadige, T.aa]];
  L.forEach(([k, n, at], i) => { const [x, y] = P(M.pt[k]); pin(x, y, pop(t, at - .1, .4)); tag(n, 540, 1150 + i * 78, pop(t, at - .05, .4), true, 38); });
  tag(TX.burgundy, 540, 470, pop(t, S.world + .1, .4), false, 40, '#fff3c9'); vignette(); }
function shFamily(t) { bgPaper(t, .15); const B = [[TX.noir, S.family + .05, 220, ['#7a5aa8', '#2a1238']], [TX.gris, T.gris - .2, 540, ['#c8a0b0', '#7a5a6a']], [TX.blanc, T.blanc - .2, 860, ['#eef2a8', '#9fb046']]];
  B.forEach(([n, at, x, cols]) => { const k = pop(t, at, .45); if (k <= 0) return; c.save(); c.translate(x, 900); c.scale(Math.min(k, 1.05) * 1.5, Math.min(k, 1.05) * 1.5); cbunch(0, 0, 1, cols, Math.sin(t * 1.3 + x) * .04); c.restore(); tag(n, x, 1130, k, true, 36); });
  const dk = pop(t, T.dna - .5, .45); if (dk > 0) { c.save(); c.translate(540, 1330); c.scale(Math.min(dk, 1.05) * 1.6, Math.min(dk, 1.05) * 1.6); helix(0, 0, 1, t); c.restore(); }
  tag(TX.mutation, 540, 470, pop(t, T.mut - .2, .45), true, 44); tag(TX.dna, 760, 1330, pop(t, T.dna - .2, .45), false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a vineyard from above
  const k1 = pop(t, S.pay - .1, .45), k2 = pop(t, T.p2 - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.pay1, 0, 0, 100, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 600); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.pay2, 0, 0, 100, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
SH = [[0, shHook, 1, 0], [S.skin - .05, shSkin, 0, 1], [S.frost - .05, shFrost, 0, 1], [S.cool - .05, shCool, 0, 1], [S.home - .05, shHome, 0, 1], [S.climat - .05, shClimat, 0, 1],
  [S.style - .05, shStyle, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.world - .05, shWorld, 0, 1], [S.family - .05, shFamily, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
