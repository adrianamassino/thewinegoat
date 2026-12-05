/* Reel "Greco di Tufo: a white born on tuff" (Dec 2026) — uses kit.js, uses art.js. A white wine from Campania named after the village of Tufo,
   which takes its name from tuff, the volcanic rock made of compacted ash; sulphur deposits lie under many vineyards (mined from the 19th
   century); DOC 1970, DOCG 2003; eight communes in the province of Avellino (Irpinia); at least 85% Greco, the rest may be Coda di Volpe;
   by tradition the grape came to Campania with the Pelasgians from Thessaly; lively acidity, a mineral note, a bitter-almond finish; the
   spumante rests at least 36 months on the lees (Wikipedia, "Greco di Tufo"; the DOCG rules). Maps from Natural Earth (public domain);
   everything else is drawn. */
'use strict';
kitScenes(['hook', 'tuff', 'sulfur', 'doc', 'where', 'grapes', 'origin', 'taste', 'spum', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp'], ['map', 'tools/social/pilot/grecomap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GRECOMAP); };
const T = {
  cam: wordT(LI('hook'), 'campano', .2), pae: wordT(LI('hook'), 'paese', .45), tuf: wordT(LI('hook'), 'tufo', .75), gre: wordT(LI('hook'), 'greco', .9),
  cen: wordT(LI('tuff'), 'cenere', .2), vul: wordT(LI('tuff'), 'vulcanica', .3), com: wordT(LI('tuff'), 'compattata', .4), pa2: wordT(LI('tuff'), 'paese', .6), roc: wordT(LI('tuff'), 'roccia', .97),
  vig: wordT(LI('sulfur'), 'vigneti', .25), gia: wordT(LI('sulfur'), 'giacimenti', .4), zol: wordT(LI('sulfur'), 'zolfo', .55), ott: wordT(LI('sulfur'), 'nellottocento', .97),
  y70: wordT(LI('doc'), '1970', .4), y03: wordT(LI('doc'), '2003', .97),
  ot8: wordT(LI('where'), 'otto', .2), ave: wordT(LI('where'), 'avellino', .6), irp: wordT(LI('where'), 'irpinia', .97),
  p85: wordT(LI('grapes'), 'l85', .15), grk: wordT(LI('grapes'), 'greco', .4), cod: wordT(LI('grapes'), 'coda', .75),
  cmp: wordT(LI('origin'), 'campania', .45), pel: wordT(LI('origin'), 'pelasgi', .65), tes: wordT(LI('origin'), 'tessaglia', .97),
  aci: wordT(LI('taste'), 'unacidità', .15), min: wordT(LI('taste'), 'minerale', .45), man: wordT(LI('taste'), 'mandorla', .8),
  spu: wordT(LI('spum'), 'spumante', .3), m36: wordT(LI('spum'), '36', .65), lie: wordT(LI('spum'), 'lieviti', .97),
  p2: wordT(LI('pay'), 'con', .45),
};
const STRAW = ['#ece49a', '#b8a848'], GRK = ['#d8d080', '#94903a'], CODA = ['#ece6b0', '#b8ae6a'], TUFF = ['#dccb9c', '#b9a374', '#c9b688', '#a8915f'];
/* ---------- drawings ---------- */
function tuffRock(x, y, w, h, k) {   // a block of tuff: soft, porous, layered, the colour of sand and ash; (x, y) is the middle of its top
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); c.beginPath(); c.moveTo(-w / 2, 0);
  for (let i = 1; i <= 8; i++) c.lineTo(-w / 2 + i * w / 8, (rnd(i) - .5) * 14); c.lineTo(w / 2 + 10, h * .4); c.lineTo(w / 2 - 6, h); c.lineTo(-w / 2 + 8, h); c.lineTo(-w / 2 - 12, h * .5); c.closePath(); c.save(); c.clip();
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, TUFF[0]); g.addColorStop(1, TUFF[3]); c.fillStyle = g; c.fillRect(-w, -20, w * 2, h + 40);
  for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? 'rgba(255,248,225,.16)' : 'rgba(110,90,50,.12)'; c.fillRect(-w, h * (.1 + i * .15), w * 2, h * .07); }
  c.fillStyle = 'rgba(100,80,45,.35)'; for (let i = 0; i < 70; i++) { c.beginPath(); c.ellipse((rnd(i) - .5) * w, rnd(i + 5) * h, 3 + rnd(i + 2) * 7, 2 + rnd(i + 3) * 4, 0, 0, 7); c.fill(); } c.restore();
  c.strokeStyle = 'rgba(110,88,50,.6)'; c.lineWidth = 4; c.stroke(); c.restore(); }
function village(x, y, s, k) {   // a few houses and a bell tower on top of the rock; (x, y) is ground level
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[-150, 70, 70], [-75, 64, 96], [40, 74, 80], [120, 66, 62], [-10, 40, 170]].forEach(([dx, w, h], i) => { c.fillStyle = i === 4 ? '#e8d8b4' : '#f2e6c8'; c.strokeStyle = '#8a6a3a'; c.lineWidth = 3;
    c.fillRect(dx - w / 2, -h, w, h); c.strokeRect(dx - w / 2, -h, w, h); c.fillStyle = '#b5562e'; c.beginPath();
    if (i === 4) { c.moveTo(dx - w / 2 - 4, -h); c.lineTo(dx, -h - 40); c.lineTo(dx + w / 2 + 4, -h); } else { c.moveTo(dx - w / 2 - 8, -h); c.lineTo(dx, -h - 30); c.lineTo(dx + w / 2 + 8, -h); }
    c.closePath(); c.fill(); c.fillStyle = '#5a4030'; if (i === 4) { c.beginPath(); c.arc(dx, -h + 30, 9, Math.PI, 0); c.lineTo(dx + 9, -h + 46); c.lineTo(dx - 9, -h + 46); c.fill(); }
    else { c.fillRect(dx - 10, -h * .6, 20, 22); c.fillRect(dx - 9, -24, 18, 24); } }); c.restore(); }
function strata(x, y, w, h, n, u) {   // layers of ash settling one on top of the other (u 0..1), (x, y) the middle of the bottom
  for (let i = 0; i < n; i++) { const kk = seg(u, i / n, (i + 1) / n); if (kk <= 0) break; const hh = h / n, yy = y - (i + 1) * hh; c.save(); c.globalAlpha = kk;
    c.fillStyle = TUFF[i % 4]; c.beginPath(); c.moveTo(x - w / 2, yy + hh); c.lineTo(x - w / 2, yy + 6 * Math.sin(i)); for (let j = 1; j <= 10; j++) c.lineTo(x - w / 2 + j * w / 10, yy + 5 * Math.sin(i * 3 + j)); c.lineTo(x + w / 2, yy + hh); c.closePath(); c.fill();
    c.fillStyle = 'rgba(100,80,45,.25)'; for (let j = 0; j < 14; j++) { c.beginPath(); c.arc(x - w / 2 + rnd(i * 20 + j) * w, yy + hh * (.3 + .5 * rnd(j + i)), 3 + rnd(j * 3 + i) * 4, 0, 7); c.fill(); } c.restore(); } }
function vine(x, y, s, k, t, n = 2) {   // a vine trained low, with leaves and a small bunch; (x, y) is the foot of the trunk
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .9 + x) * .015); c.strokeStyle = '#6a4a2a'; c.lineCap = 'round';
  c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -60, 0, -115); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(0, -112); c.quadraticCurveTo(-40, -122, -78, -116); c.moveTo(0, -112); c.quadraticCurveTo(40, -122, 78, -116); c.stroke();
  vineLeaf(-66, -150, .42, 0, -.4); vineLeaf(66, -150, .42, 0, .4); vineLeaf(0, -170, .48, 0, 0); grapes(-36, -86, .27, GRK, 0, n); c.restore(); }
function sulfur(x, y, s, k) {   // a cluster of sulphur crystals
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[-.7, 70], [-.35, 96], [0, 120], [.3, 88], [.65, 64], [-.15, 60], [.15, 70]].forEach(([an, L], i) => { c.save(); c.rotate(an); const g = c.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, '#f7e45a'); g.addColorStop(.5, '#e8c81a'); g.addColorStop(1, '#b8960c');
    c.fillStyle = g; c.beginPath(); c.moveTo(-13, 0); c.lineTo(-13, -L); c.lineTo(0, -L - 20); c.lineTo(13, -L); c.lineTo(13, 0); c.closePath(); c.fill(); c.strokeStyle = '#8a700a'; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = 'rgba(255,255,230,.5)'; c.fillRect(-9, -L + 6, 5, L - 14); c.restore(); }); c.fillStyle = '#9a8a60'; c.beginPath(); c.ellipse(0, 4, 70, 18, 0, 0, 7); c.fill(); c.restore(); }
function donut(x, y, r, w, u, v) {   // Greco (at least 85%, u grows to .85) and the rest, Coda di Volpe (v fades in)
  c.save(); c.lineWidth = w; c.strokeStyle = 'rgba(122,83,32,.16)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); const a0 = -Math.PI / 2;
  if (u > 0) { c.strokeStyle = GRK[1]; c.beginPath(); c.arc(x, y, r, a0, a0 + u * Math.PI * 2); c.stroke(); }
  if (v > 0) { c.globalAlpha = v; c.strokeStyle = '#e2cf7a'; c.beginPath(); c.arc(x, y, r, a0 + .85 * Math.PI * 2 + .03, a0 + Math.PI * 2 - .03); c.stroke(); } c.restore(); }
function gauge(x, y, r, u) {   // a dial: how lively the acidity is
  c.save(); c.translate(x, y + r * .25); c.lineCap = 'round'; c.lineWidth = r * .2; c.strokeStyle = 'rgba(122,83,32,.2)'; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, 0); c.stroke();
  const g = c.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c8d86a'); g.addColorStop(1, '#5aa040'); c.strokeStyle = g; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, Math.PI + Math.max(.01, u) * Math.PI); c.stroke();
  const an = Math.PI + u * Math.PI; c.strokeStyle = K.ink; c.lineWidth = r * .07; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .6, Math.sin(an) * r * .6); c.stroke(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.restore(); }
function stones(x, y, r) { c.save(); c.translate(x, y); [[-.32, .2, .34, '#9a968c'], [.3, .22, .3, '#b4aea0'], [0, -.18, .32, '#848076']].forEach(([a, b, q, col]) => { const g = c.createRadialGradient(a * r - q * r * .3, b * r - q * r * .3, 2, a * r, b * r, q * r * 1.2);
    g.addColorStop(0, '#e8e4da'); g.addColorStop(1, col); c.fillStyle = g; c.beginPath(); c.ellipse(a * r, b * r, q * r * 1.15, q * r * .85, a, 0, 7); c.fill(); }); c.restore(); }
function almond(x, y, r) { c.save(); c.translate(x, y); c.rotate(.5); const g = c.createRadialGradient(-r * .1, -r * .2, 3, 0, 0, r * .6); g.addColorStop(0, '#e0b888'); g.addColorStop(1, '#a8733e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * .6); c.bezierCurveTo(r * .42, -r * .3, r * .38, r * .4, 0, r * .62); c.bezierCurveTo(-r * .38, r * .4, -r * .42, -r * .3, 0, -r * .6); c.fill();
  c.strokeStyle = 'rgba(110,60,20,.35)'; c.lineWidth = r * .03; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * .07, -r * .45); c.quadraticCurveTo(i * r * .12, 0, i * r * .07, r * .48); c.stroke(); } c.restore(); }
function bottleSide(x, y, s, k, lees) {   // a bottle resting on its side, the lees settled along the lower wall
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.PI / 2); bottleB(0, 0, s, k, { glass: '#2c3a1c', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); c.restore();
  if (lees > 0) { const z = s * Math.min(k, 1.05); c.save(); c.globalAlpha = lees; c.fillStyle = '#efe2b8'; c.beginPath(); c.ellipse(x - 60 * z, y + 56 * z, 100 * z, 9 * z, 0, 0, 7); c.fill(); c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); glass(300, 1230, 1.0 * Math.min(1.05, pop(t, .35, .5)), STRAW[0], STRAW[1], .5, t);
  tuffRock(760, 1130, 470, 470, pop(t, .5, .5)); village(760, 1136, .95, pop(t, T.pae - .3, .45)); tag('Tufo', 760, 860, pop(t, T.tuf - .3, .45), true, 44); }
function shTuff(t) { bgPaper(t, .1); volcano(300, 800, .55, pop(t, S.tuff + .05, .45), t); const ka = seg(t, T.cen - .4, T.roc);
  if (ka > 0 && ka < 1) { c.fillStyle = 'rgba(120,110,100,.55)'; for (let i = 0; i < 26; i++) { const p = (t * .5 + rnd(i)) % 1, x0 = 300 + rnd(i + 3) * 160; c.beginPath(); c.arc(lerp(x0, 420 + rnd(i + 5) * 560, p), lerp(560, 1050, p), 4 + rnd(i) * 4, 0, 7); c.fill(); } }
  strata(600, 1400, 900, 360, 6, io(seg(t, T.cen - .2, T.com + .6))); village(780, 1046, .7, pop(t, T.pa2 - .3, .45)); tag('Tufo', 780, 820, pop(t, T.pa2 - .2, .45), true, 36);
  tag(TX.tuff, 540, 470, pop(t, T.vul - .3, .45), true, 40); }
function shSulfur(t) { bgPaper(t, .1); const gy = 780, g = c.createLinearGradient(0, gy, 0, 1450); g.addColorStop(0, '#b9a374'); g.addColorStop(1, '#8a7650'); c.fillStyle = g; c.fillRect(0, gy, W, 1450 - gy);
  for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? 'rgba(255,248,225,.1)' : 'rgba(90,70,40,.12)'; c.fillRect(0, gy + 60 + i * 120, W, 50); }
  [140, 340, 540, 740, 940].forEach((x, i) => vine(x, gy, .8, pop(t, S.sulfur + .05 + i * .07, .45), t, 2 + (i % 2)));
  [[250, 1130, .8], [600, 1270, 1.0], [880, 1090, .75]].forEach(([x, y, s], i) => sulfur(x, y, s, pop(t, T.gia - .25 + i * .15, .45)));
  const [cb, ...cs] = TX.c800.split(' '); calendarPage(850, 470, .42, pop(t, T.ott - .45, .45), cb, cs.join(' ')); tag(TX.sulfur, 380, 470, pop(t, T.zol - .3, .45), true, 38); }
function shDoc(t) { bgPaper(t, .12); const u = io(seg(t, S.doc + .05, T.y03)); if (u > 0) arrowLine(140, 1000, 140 + 800 * u, 1000, 1, K.gold, 10);
  calendarPage(300, 720, .55, pop(t, T.y70 - .4, .45), '1970', 'DOC'); calendarPage(780, 720, .55, pop(t, T.y03 - .4, .45), '2003', 'DOCG');
  [[300, T.y70], [780, T.y03]].forEach(([x, a]) => { const k = pop(t, a - .3, .4); if (k > 0) disc(x, 1000, 18 * Math.min(k, 1), { fill: K.wine }); });
  bottleB(540, 1260, .8, pop(t, S.doc + .05, .45), { glass: '#2c3a1c', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); }
function shWhere(t) { sea(false); if (!GM) return; const M = GM.ca, [cx, cy, s] = camEase([[0, 500, 413, 1.0], [S.where + .3, 480, 390, 1.5]], t), ka = seg(t, T.ave - .4, T.ave);
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2], ...['Lazio', 'Molise', 'Apulia', 'Basilicata'].map((r) => ['ITA:' + r, K.land2, 'rgba(138,106,58,.6)', 1.5]), ['ITA:Campania', K.land, '#8a6a3a', 2.5],
    ...['Napoli', 'Benevento', 'Salerno', 'Caserta'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]), ['ITA/Avellino', `rgba(140,42,79,${.1 + .38 * ka})`, K.wine, 2.5]]);
  const [nx, ny] = mapAt(M, 'napoli', s, cx, cy); disc(nx, ny, 10, { fill: K.bronze }); tag('Napoli', nx, ny + 46, 1, false, 30);
  const [vx, vy] = mapAt(M, 'vesuvio', s, cx, cy); volcano(vx, vy - 14, .09, 1, t);
  const [ax, ay] = mapAt(M, 'avellino', s, cx, cy), kc = pop(t, T.ave - .3, .45); if (kc > 0) { disc(ax, ay, 9, { fill: K.bronze }); tag('Avellino', ax + 10, ay + 44, kc, false, 30); }
  const [x, y] = mapAt(M, 'tufo', s, cx, cy), kz = seg(t, T.ot8 - .3, T.ot8 + .3); if (kz > 0) { c.save(); c.globalAlpha = kz; c.setLineDash([10, 8]); c.strokeStyle = K.wine; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 58, 0, 7); c.stroke(); c.restore(); }
  const k = pop(t, S.where + .1, .45); if (k > 0) { pin(x, y, k); tag('Tufo', x, y - 92, k, true, 36); } tag(TX.where, 540, 1470, pop(t, T.ot8 - .3, .45), true, 38); vignette(); }
function shGrapes(t) { bgPaper(t, .1); const k0 = pop(t, S.grapes + .05, .45); if (k0 > 0) { c.save(); c.globalAlpha = Math.min(1, k0); donut(540, 860, 270, 96, .85 * io(seg(t, T.p85 - .3, T.p85 + .8)), seg(t, T.cod - .4, T.cod)); c.restore(); }
  c.save(); c.translate(540, 830); const z = .55 * Math.min(1.05, k0); if (k0 > 0) { c.scale(z, z); grapes(0, 0, 1, GRK, Math.sin(t * .8) * .03, 4); } c.restore();
  tag(TX.min85, 540, 1260, pop(t, T.grk - .3, .45), true, 42); tag(TX.coda, 540, 1360, pop(t, T.cod - .3, .45), false, 38); }
function shOrigin(t) { sea(false); if (!GM) return; const M = GM.gr, s = 1.4, cx = 508, cy = 536;   // the map data reaches past every edge of the frame
  drawMap(M, s, cx, cy, [...['ALB', 'MKD', 'MNE', 'KOS', 'SRB', 'BGR', 'TUR', 'BIH', 'HRV', 'SVN', 'HUN', 'ROU', 'AUT', 'SVK', 'DEU', 'SMR', 'MLT', 'TUN'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ['GRC', K.land, '#8a6a3a', 2], ['ITA', K.land, '#8a6a3a', 2],
    ['ITA:Campania', `rgba(140,42,79,${.1 + .35 * seg(t, T.cmp - .4, T.cmp)})`, K.wine, 2]]);
  const a = M.pt.larissa, b = M.pt.tufo, kr = io(seg(t, T.pel - .3, T.tes + .4)); if (kr > 0) { c.save(); cam(cx, cy, s); goldRoute([a, [a[0] - 160, a[1] - 190], [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 150], [b[0] + 60, b[1] - 50], b], kr, s); c.restore(); }
  const [lx, ly] = mapAt(M, 'larissa', s, cx, cy), kl = pop(t, S.origin + .1, .45); if (kl > 0) { pin(lx, ly, kl, K.gold); tag('Tessaglia', lx - 40, ly + 62, kl, false, 32); }
  const [tx, ty] = mapAt(M, 'tufo', s, cx, cy), kt = pop(t, T.cmp - .3, .45); if (kt > 0) { pin(tx, ty, kt); tag('Campania', tx + 40, ty - 92, kt, true, 32); }
  tag(TX.origin, 540, 1470, pop(t, T.pel - .3, .45), true, 40); vignette(); }
function shTaste(t) { bgPaper(t, .12); glass(280, 1160, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), STRAW[0], STRAW[1], .5, t); const L = TX.taste.split(' · ');
  aromaDisc((x, y, r) => gauge(x, y, r, .85 * io(seg(t, T.aci - .2, T.aci + .6))), 780, 560, pop(t, T.aci - .35, .45), L[0], { r: 100 });
  aromaDisc(stones, 780, 900, pop(t, T.min - .35, .45), L[1], { r: 100 }); aromaDisc(almond, 780, 1240, pop(t, T.man - .35, .45), L[2], { r: 100 }); }
function shSpum(t) { bgPaper(t, .12); flute(230, 1150, .95, pop(t, S.spum + .05, .45), t, STRAW[0]); bottleSide(600, 1110, .85, pop(t, T.spu - .3, .45), seg(t, T.lie - .6, T.lie));
  calendarPage(830, 760, .5, pop(t, T.m36 - .45, .45), '36', 'mesi'); tag(TX.spum, 540, 470, pop(t, T.m36 - .3, .45), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 500, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  c.save(); c.globalAlpha = .85; strata(540, 1560, 1120, 300, 5, 1); c.restore(); roots(540, 1262, .7, 1); vine(540, 1262, 1.6, 1, t, 3); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.tuff - .05, shTuff, 0, 1], [S.sulfur - .05, shSulfur, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grapes - .05, shGrapes, 0, 1],
  [S.origin - .05, shOrigin, 0, 0], [S.taste - .05, shTaste, 0, 1], [S.spum - .05, shSpum, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
