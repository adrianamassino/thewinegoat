/* Reel "Txakoli: the white poured from high" (Dec 2026) — uses kit.js, uses art.js. Txakoli (Basque Country) is poured from a height into the
   glass to lift its aroma and give it a light sparkle; the main grape is the local Hondarrabi Zuri; crisp, lively acidity, fruity touches;
   the Getariako Txakolina DO was recognised in 1989, and Getaria holds about 45% of its vineyards; records of winemaking in Basque farmhouses
   go back to the 9th century; with fish, shellfish and pintxos (Basque tourism board; the Getariako Txakolina DO site). Map from Natural
   Earth (public domain); everything else is drawn (no people: the bottle pours by itself). */
'use strict';
kitScenes(['hook', 'pour', 'grape', 'style', 'getaria', 'share', 'ix', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/txakolimap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TXAKOLIMAP); };
const T = {
  bas: wordT(LI('hook'), 'baschi', .15), ver: wordT(LI('hook'), 'versa', .6), txa: wordT(LI('hook'), 'txakoli', .97),
  alt: wordT(LI('pour'), 'altezza', .25), pro: wordT(LI('pour'), 'profumi', .6), fri: wordT(LI('pour'), 'frizzante', .95),
  loc: wordT(LI('grape'), 'locale', .55), zur: wordT(LI('grape'), 'zuri', .97),
  fre: wordT(LI('style'), 'fresco', .3), aci: wordT(LI('style'), 'unacidità', .5), fru: wordT(LI('style'), 'fruttate', .95),
  get: wordT(LI('getaria'), 'getaria', .5), y89: wordT(LI('getaria'), '1989', .95),
  met: wordT(LI('share'), 'metà', .25), ge2: wordT(LI('share'), 'getaria', .8), mar: wordT(LI('share'), 'mare', .97),
  fat: wordT(LI('ix'), 'fattorie', .15), doc: wordT(LI('ix'), 'documenti', .45), nin: wordT(LI('ix'), 'ix', .85),
  pes: wordT(LI('food'), 'pesce', .35), fru2: wordT(LI('food'), 'frutti', .55), pin: wordT(LI('food'), 'pintxos', .95),
  p2: wordT(LI('pay'), 'versare', .55),
};
const PALE = ['#eef0b8', '#c8cc6a'], HZ = ['#d8e08a', '#8aa03a'];
/* ---------- drawings ---------- */
function tumbler(x, y, s, k, fill, fizz, t) {   // a wide, flat-bottomed glass; fill 0..1; fizz 0..1 bubbles
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-90, -150); c.lineTo(90, -150); c.lineTo(74, 110); c.lineTo(-74, 110); c.closePath(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-100, -160, 200, 280); const top = lerp(110, -40, fill); const g = c.createLinearGradient(0, top, 0, 110); g.addColorStop(0, PALE[0]); g.addColorStop(1, PALE[1]); c.fillStyle = g; c.fillRect(-100, top + Math.sin(t * 6) * 3, 200, 140);
  if (fizz > 0) { c.fillStyle = `rgba(255,255,255,${.9 * fizz})`; for (let i = 0; i < 22; i++) { const p = (t * .8 + rnd(i)) % 1; c.beginPath(); c.arc(-60 + rnd(i + 3) * 120, lerp(100, top, p), 3 + rnd(i) * 3, 0, 7); c.fill(); } } c.restore();
  c.strokeStyle = 'rgba(110,100,80,.6)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-90, -150); c.lineTo(-74, 110); c.lineTo(74, 110); c.lineTo(90, -150); c.stroke(); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-64, -120, 10, 200); c.restore(); }
const POUR = -2.56;   // the bottle's tilt: the neck points down and to the left
function pourBottle(x, y, s, k, t) {   // a green bottle tilted down, high above the glass
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(POUR + Math.sin(t * 1.5) * .02); bottleB(0, 0, s * Math.min(k, 1.05), 1, { glass: '#3a5a2a', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); c.restore(); }
function stream(x0, y0, x1, y1, u, t) { if (u <= 0) return; c.save(); c.strokeStyle = 'rgba(232,230,160,.95)'; c.lineCap = 'round'; c.lineWidth = 10; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 8, (y0 + y1) / 2, x1, lerp(y0, y1, u)); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 - 2, y0); c.quadraticCurveTo(x0 + 6, (y0 + y1) / 2, x1 - 2, lerp(y0, y1, u)); c.stroke(); c.restore(); }
function pourScene(t, bx, by, gx, gy, k, u, fill, fizz) { tumbler(gx, gy, 1.0, k, fill, fizz, t); pourBottle(bx, by, .75, k, t); const mx = bx + Math.sin(POUR) * 264 * .75, my = by - Math.cos(POUR) * 264 * .75; if (k >= 1) stream(mx, my, gx, gy - 40, u, t); }
function gauge(x, y, r, u) { c.save(); c.translate(x, y + r * .25); c.lineCap = 'round'; c.lineWidth = r * .2; c.strokeStyle = 'rgba(122,83,32,.2)'; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, 0); c.stroke();
  const g = c.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c8d86a'); g.addColorStop(1, '#5aa040'); c.strokeStyle = g; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, Math.PI + Math.max(.01, u) * Math.PI); c.stroke();
  const an = Math.PI + u * Math.PI; c.strokeStyle = K.ink; c.lineWidth = r * .07; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .6, Math.sin(an) * r * .6); c.stroke(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.restore(); }
function farmhouse(x, y, s, k) {   // a Basque farmhouse: wide gabled roof, white walls, wooden balcony; (x, y) is the ground
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9aa870'; c.fillRect(-460, 0, 920, 40);
  c.fillStyle = '#f4eee0'; c.fillRect(-300, -320, 600, 320); c.fillStyle = '#b5562e'; c.beginPath(); c.moveTo(-360, -300); c.lineTo(0, -470); c.lineTo(360, -300); c.lineTo(330, -290); c.lineTo(0, -440); c.lineTo(-330, -290); c.closePath(); c.fill();
  c.fillStyle = '#8a3a22'; c.beginPath(); c.moveTo(-330, -290); c.lineTo(0, -440); c.lineTo(330, -290); c.lineTo(300, -300); c.lineTo(-300, -300); c.closePath(); c.fill();
  c.fillStyle = '#7a4a28'; c.fillRect(-240, -250, 480, 18); for (let i = 0; i < 13; i++) c.fillRect(-236 + i * 38, -232, 8, 60); c.fillRect(-240, -176, 480, 10);
  c.fillStyle = '#5a3a22'; [[-200, -110], [200, -110]].forEach(([a, b]) => c.fillRect(a - 40, b - 50, 80, 90)); rr(-70, -170, 140, 170, [70, 70, 0, 0]); c.fill(); c.restore(); }
function fish(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#6a8aa0'); g.addColorStop(1, '#d8e4ea'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-130, 0); c.quadraticCurveTo(-40, -70, 80, -10); c.lineTo(140, -50); c.lineTo(130, 0); c.lineTo(140, 50); c.lineTo(80, 10); c.quadraticCurveTo(-40, 70, -130, 0); c.fill(); c.fillStyle = '#1a2a34'; c.beginPath(); c.arc(-90, -8, 7, 0, 7); c.fill(); c.restore(); }
function mussel(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.4); const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#1e2230'); g.addColorStop(.6, '#3a4256'); g.addColorStop(1, '#1a1e28'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -110); c.bezierCurveTo(70, -80, 70, 80, 10, 110); c.bezierCurveTo(-60, 80, -60, -60, 0, -110); c.fill(); c.strokeStyle = 'rgba(150,160,190,.35)'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.ellipse(4, 6, 50 - i * 12, 100 - i * 24, 0, -1.2, 1.4); c.stroke(); } c.restore(); }
function pintxo(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e0b070'; rr(-110, 10, 220, 60, 22); c.fill(); c.fillStyle = '#f4dca0'; rr(-100, 18, 200, 20, 10); c.fill();
  c.fillStyle = '#c8402a'; rr(-90, -30, 180, 42, 18); c.fill(); c.fillStyle = '#6a9a3a'; c.beginPath(); c.arc(-30, -40, 22, 0, 7); c.fill(); c.fillStyle = '#f2e8c8'; c.beginPath(); c.arc(30, -42, 26, 0, 7); c.fill();
  c.strokeStyle = '#a8865a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, -150); c.stroke(); c.restore(); }
function pie(x, y, r, u, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 22, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.closePath(); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); pourScene(t, 760, 640, 540, 1330, pop(t, .4, .5), seg(t, T.ver - .3, T.ver + .3), .55 * seg(t, T.ver, T.txa + .5), seg(t, T.ver + .2, T.txa)); }
function shPour(t) { bgPaper(t, .12); pourScene(t, 760, 600, 540, 1330, pop(t, S.pour + .05, .45), 1, .55, seg(t, T.fri - .6, T.fri)); const ka = seg(t, T.alt - .3, T.alt + .3);
  if (ka > 0) { arrowLine(250, 900, 250, 900 - 260 * ka, 1, K.gold, 8); arrowLine(250, 900, 250, 900 + 300 * ka, 1, K.gold, 8); } tag(TX.pour, 540, 470, pop(t, T.pro - .4, .45), true, 34); }
function shGrape(t) { const g0 = pop(t, S.grape + .05, .45); bgPaper(t, .1); if (g0 > 0) { c.save(); c.translate(540, 900); c.scale(.95 * Math.min(1.05, g0), .95 * Math.min(1.05, g0)); grapes(0, 0, 1, HZ, Math.sin(t * .8) * .03, 4); c.restore(); }
  tag(TX.grape, 540, 1320, pop(t, T.zur - .4, .45), true, 46); }
function shStyle(t) { bgPaper(t, .12); tumbler(300, 1150, 1.1, pop(t, S.style + .05, .45), .55, .6, t); aromaDisc((x, y, r) => gauge(x, y, r, .85 * io(seg(t, T.aci - .2, T.aci + .6))), 790, 760, pop(t, T.aci - .35, .45), null, { r: 100 });
  aromaDisc('apple', 790, 1110, pop(t, T.fru - .4, .45), null, { r: 100 }); tag(TX.style, 540, 470, pop(t, T.fre - .3, .45), true, 36); }
function euMap(t, cam, kG) { sea(false); if (!TM) return null; const M = TM.eu, [cx, cy, s] = cam;
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['ESP', K.land2, '#8a6a3a', 2], ['ESP:País Vasco', K.land, '#8a6a3a', 2.5], ...['Bizkaia', 'Álava', 'Navarra', 'Cantabria', 'Burgos'].map((p) => ['ESP/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ESP/Gipuzkoa', `rgba(140,42,79,${.06 + .3 * kG})`, kG > 0 ? K.wine : 'rgba(138,106,58,.45)', 2]]); return { M, cx, cy, s }; }
function shGetaria(t) { const m = euMap(t, camEase([[0, 520, 460, 1.3], [S.getaria + .2, 560, 470, 1.5]], t), seg(t, T.get - .4, T.get)); if (!m) return; const { M, cx, cy, s } = m;
  [['bilbao', 'Bilbao', 46], ['donostia', 'Donostia', 46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'getaria', s, cx, cy), k = pop(t, T.get - .35, .45); if (k > 0) { pin(x, y, k); tag('Getaria', x - 40, y - 92, k, true, 36); } calendarPage(860, 1180, .42, pop(t, T.y89 - .45, .45), '1989', 'DO'); vignette(); }
function shShare(t) { const m = euMap(t, camEase([[0, 560, 470, 1.5], [S.share + .1, 640, 330, 2.6]], t), 1); if (!m) return; const { M, cx, cy, s } = m;
  const [x, y] = mapAt(M, 'getaria', s, cx, cy); pin(x, y, 1); tag('Getaria', x, y - 92, 1, true, 36); pie(880, 520, 100, .45 * io(seg(t, T.met - .3, T.met + .6)), pop(t, T.met - .4, .45)); tag(TX.share, 540, 1470, pop(t, T.met - .3, .45), true, 38); vignette(); }
function shIx(t) { bgPaper(t, .1); farmhouse(540, 1330, 1.0, pop(t, S.ix + .05, .45)); const [cb, ...cs] = TX.ix.split(' '); calendarPage(860, 600, .42, pop(t, T.nin - .5, .45), cb, cs.join(' ')); tag('documenti', 300, 600, pop(t, T.doc - .3, .45), false, 34); }
function shFood(t) { bgPaper(t, .12); fish(300, 760, 1.2, pop(t, T.pes - .35, .45)); mussel(800, 760, 1.0, pop(t, T.fru2 - .35, .45)); pintxo(540, 1180, 1.3, pop(t, T.pin - .4, .45)); tumbler(870, 1250, .7, pop(t, S.food + .05, .45), .5, .4, t); tag(TX.food, 540, 470, pop(t, T.pes - .2, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); pourScene(t, 760, 800, 540, 1400, 1, 1, .55, .8); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.pour - .05, shPour, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.style - .05, shStyle, 0, 1], [S.getaria - .05, shGetaria, 0, 0], [S.share - .05, shShare, 0, 0],
  [S.ix - .05, shIx, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
