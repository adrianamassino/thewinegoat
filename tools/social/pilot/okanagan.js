/* Reel "Okanagan: wine between lake and mountains" (Dec 2026) — uses kit.js, uses art.js. The Okanagan Valley, in British Columbia (western
   Canada): vineyards along Okanagan Lake, about 135 km long; between the 49th and 50th parallel north, the latitude of Champagne; in the south of
   the valley summer days are often above 30 °C and less than 250 mm of rain falls in a year (near Osoyoos); the first vines were planted in 1859
   at a Catholic mission, for sacramental wine; in January 2024 a cold snap well below −20 °C destroyed almost all of that year's crop; today the
   most planted grapes are Pinot Noir, Merlot and Chardonnay (Wikipedia: Okanagan Valley (wine region); CBC, Jan 2024; BC 2025 grape acreage
   report, Dec 2026). Maps from Natural Earth (public domain); the lakes are drawn by hand (approximate); no emblems, no flags, no producer names. */
'use strict';
kitScenes(['hook', 'latitude', 'hot', 'y1859', 'freeze', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp'], ['map', 'tools/social/pilot/okanaganmap.js']]);
let OK = null; KIT.after = () => { OK = mapP(window.OKANAGANMAP); };
const T = {
  ove: wordT(LI('hook'), 'nellovest', .05), can: wordT(LI('hook'), 'canada', .15), lag: wordT(LI('hook'), 'lago', .6), km: wordT(LI('hook'), '135', .75), oka: wordT(LI('hook'), 'lokanagan', .95),
  lat: wordT(LI('latitude'), 'latitudine', .25), cha: wordT(LI('latitude'), 'champagne', .45), p49: wordT(LI('latitude'), '49', .65), p50: wordT(LI('latitude'), '50', .8),
  sud: wordT(LI('hot'), 'sud', .1), est: wordT(LI('hot'), 'lestate', .25), g30: wordT(LI('hot'), '30', .55), pio: wordT(LI('hot'), 'piovono', .75), mm: wordT(LI('hot'), '250', .9),
  y59: wordT(LI('y1859'), '1859', .35), mis: wordT(LI('y1859'), 'missione', .55), mes: wordT(LI('y1859'), 'messa', .95),
  inv: wordT(LI('freeze'), 'inverni', .05), gen: wordT(LI('freeze'), 'gennaio', .4), m20: wordT(LI('freeze'), '20', .6), dis: wordT(LI('freeze'), 'distrutto', .8), rac: wordT(LI('freeze'), 'raccolto', .97),
  pin: wordT(LI('grapes'), 'pinot', .5), mer: wordT(LI('grapes'), 'merlot', .75), chd: wordT(LI('grapes'), 'chardonnay', .95),
  p2: wordT(LI('pay'), 'gelo', .45),
};
const PN = ['#4a2a4e', '#160a1c'], ME = ['#3a2a5e', '#0e0820'], CH = ['#eef0b0', '#b8b050'], RED = ['#8e1c34', '#3c0616'], LAKE = '#7fb2d6', LAKED = '#2f6f9a';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function numDisc(x, y, n, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5;
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); txt(n, 0, 3, 46, { serif: true, w: 800, col: K.foam }); c.restore(); }
function ridge(pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); pts.forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(W + 20, H); c.closePath(); c.fill(); }
function lakeBand(y, h, t, dark) {   // the long lake seen from the slope: a band of water with soft waves
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, dark ? '#1d3550' : '#8fc0dc'); g.addColorStop(1, dark ? '#10203a' : '#5f9cc6'); c.fillStyle = g; c.fillRect(0, y, W, h);
  c.save(); c.globalAlpha = dark ? .25 : .45; c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { const yy = y + 14 + i * h / 5.5; c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const w = yy + Math.sin(x * .02 + t * 1.4 + i) * 3; x < 0 ? c.moveTo(x, w) : c.lineTo(x, w); } c.stroke(); } c.restore(); }
function vineRows(y0, y1, k, col) {   // rows of vines on the slope, in perspective
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col || '#4f6e2e'; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = lerp(y0, y1, i / 8), w = lerp(5, 11, i / 8); c.lineWidth = w; c.setLineDash([w * .6, w * 1.6]); c.beginPath(); c.moveTo(-20, y + 30); c.quadraticCurveTo(540, y - 26, W + 20, y + 30); c.stroke(); } c.setLineDash([]); c.restore(); }
function sage(n, y0, y1, dark) { for (let i = 0; i < n; i++) { const x = rnd(i + 11) * W, y = lerp(y0, y1, rnd(i + 29)); c.fillStyle = dark ? '#1c2418' : (i % 2 ? '#a2a77a' : '#8d9466'); c.beginPath(); c.ellipse(x, y, 16 + rnd(i) * 12, 9 + rnd(i + 5) * 5, 0, 0, 7); c.fill(); } }
function rainBox(x, y, s, k, level) {   // a rain gauge with very little water in it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = 'rgba(255,250,240,.95)'; rr(-50, -150, 100, 220, 18); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#5f9cc6'; const h = 200 * level; rr(-40, 60 - h, 80, h, 10); c.fill(); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 40 - i * 34; c.beginPath(); c.moveTo(-48, yy); c.lineTo(-30, yy); c.stroke(); }
  c.fillStyle = 'rgba(255,250,240,.95)'; c.beginPath(); c.moveTo(-80, -150); c.lineTo(80, -150); c.lineTo(50, -110); c.lineTo(-50, -110); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 3; c.stroke(); c.restore(); }
function logHouse(x, y, s, k) {   // a small timber mission house
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#8a5a32'; c.fillRect(-170, -150, 340, 150); c.shadowColor = 'transparent'; c.strokeStyle = '#6a4224'; c.lineWidth = 5; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-170, -150 + i * 25); c.lineTo(170, -150 + i * 25); c.stroke(); }
  c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(-200, -146); c.lineTo(0, -270); c.lineTo(200, -146); c.closePath(); c.fill(); c.fillStyle = '#3e2614'; rr(-34, -96, 68, 96, 6); c.fill();
  c.fillStyle = '#f3d98a'; [-110, 110].forEach((a) => { rr(a - 30, -112, 60, 50, 6); c.fill(); }); c.strokeStyle = '#6a4224'; c.lineWidth = 4; [-110, 110].forEach((a) => { c.beginPath(); c.moveTo(a, -112); c.lineTo(a, -62); c.moveTo(a - 30, -87); c.lineTo(a + 30, -87); c.stroke(); }); c.restore(); }
function youngVine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke();
  c.strokeStyle = '#9a8060'; c.lineWidth = 4; c.beginPath(); c.moveTo(14, 0); c.lineTo(14, -110); c.stroke(); vineLeaf(-16, -78, .22, 0, -.5); vineLeaf(14, -96, .2, 0, .4); c.restore(); }
function iceBunch(x, y, s, k, frz) { grapes(x, y, s * Math.min(1.05, k), PN, 0, 3); if (frz > 0 && k > 0) { c.save(); c.globalAlpha = Math.min(1, frz) * .78; c.fillStyle = '#e4f2fb'; c.beginPath(); c.ellipse(x, y + 10 * s, 90 * s, 120 * s, 0, 0, 7); c.fill(); c.restore();
  if (frz > .5) { c.save(); c.globalAlpha = Math.min(1, (frz - .5) * 2); snowflake(x, y + 10 * s, 34 * s, 1, '#6fa6cc'); c.restore(); } } }
function nightLake(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0b1220'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 34; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 90 + rnd(i + 90) * 460, 2.5, 0, 7); c.fill(); } c.save(); c.globalAlpha = .9; moon(780, 300, 46); c.restore();
  ridge([[0, 860], [150, 760], [300, 820], [420, 740], [560, 840], [700, 880]], '#141c2a'); ridge([[400, 900], [560, 800], [720, 860], [860, 770], [1000, 830], [1100, 800]], '#18202e');
  lakeBand(940, 160, t, true); c.save(); c.globalAlpha = .35; c.fillStyle = '#f1e7c4'; for (let i = 0; i < 5; i++) { c.fillRect(780 - 40 + i * 6, 955 + i * 26, 80 - i * 12, 5); } c.restore();
  c.fillStyle = '#131910'; c.fillRect(0, 1100, W, H - 1100); vineRows(1160, 1480, 1, '#0c120a'); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!OK) return; const M = OK.ca, [ox, oy] = M.pt.ok, [cx, cy, s] = camEase([[0, 420, 400, 2.4], [T.lag - .9, ox, oy + 6, 9]], t), kb = io(seg(t, T.ove - .2, T.ove + .5));
  drawMap(M, s, cx, cy, [['USA', K.land2, '#8a6a3a', 2], ['CAN', K.land, '#8a6a3a', 2.5], ['CAN/British Columbia', `rgba(184,134,43,${.08 + .3 * kb})`, `rgba(122,83,32,${.35 + .45 * kb})`, 2.5], ['oklake', LAKE, LAKED, 7]]);
  const zoomOut = 1 - io(seg(t, T.lag - .9, T.lag - .3));
  let [x, y] = atMap(533, 255, s, cx, cy); tag('Canada', x, y, pop(t, T.can - .2, .45) * zoomOut, true, 40); [x, y] = mapAt(M, 'vancouver', s, cx, cy); tag('ovest', x - 40, y + 70, pop(t, T.ove, .45) * zoomOut, false, 32);
  [x, y] = mapAt(M, 'ok', s, cx, cy); const kz = io(seg(t, T.lag - .2, T.lag + .4));
  if (kz > 0) { c.save(); c.globalAlpha = kz; [[-300, -150, 1.1], [-260, 170, .9], [280, -60, 1.0], [300, 260, .85], [-320, 420, .8], [250, -330, .8]].forEach(([a, b, z]) => mountains(x + a, y + b, z)); c.restore();
    [[-70, -60], [-90, 40], [60, 90], [30, -140], [-40, 150]].forEach(([a, b], i) => vineLeaf(x + a, y + b, .2 * kz, 0, i * .7 - 1)); } pin(x + 40, y - 20, pop(t, T.oka - .45, .45)); tag('lago di 135 km', x + 230, y + 60, pop(t, T.km - .2, .45) * kz, false, 32);
  tag('Okanagan', x, y + 200, pop(t, T.oka - .35, .45), true, 46); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shLatitude(t) { bgPaper(t, .12); if (!OK) return; const M = OK.nh, kc = pop(t, S.latitude + .05, .45); tag('la stessa latitudine', 540, 440, pop(t, S.latitude + .1, .45), true, 38);
  if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); c.translate(540, 880); const z = lerp(.9, 1, Math.min(1, kc)); c.scale(z, z); c.translate(-540, -880); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = K.sea; rr(40, 665, 1000, 430, 26); c.fill(); c.shadowColor = 'transparent';
    c.save(); rr(40, 665, 1000, 430, 26); c.clip(); drawMap(M, 1, 500, 215, [['land', K.land, '#8a6a3a', 1.5], ['CAN', K.land, '#8a6a3a', 1.5], ['FRA', 'rgba(184,134,43,.25)', '#8a6a3a', 1.5]]);
      const kb = io(seg(t, T.p49 - .4, T.p50 + .2)); if (kb > 0) { const [, ya] = mapAt(M, 'a0', 1, 500, 215), [, yb] = mapAt(M, 'b0', 1, 500, 215); c.fillStyle = `rgba(140,42,79,${.45 * kb})`; c.fillRect(40, yb - 3, 1000 * kb, ya - yb + 6);
        c.strokeStyle = `rgba(94,18,48,${.9 * kb})`; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(40, ya + 3); c.lineTo(40 + 1000 * kb, ya + 3); c.moveTo(40, yb - 3); c.lineTo(40 + 1000 * kb, yb - 3); c.stroke(); c.setLineDash([]); } c.restore();
    c.strokeStyle = K.border; c.lineWidth = 4; rr(40, 665, 1000, 430, 26); c.stroke(); c.restore(); }
  let [x, y] = mapAt(M, 'ok', 1, 500, 215); pin(x, y, pop(t, S.latitude + .4, .45)); tag('Okanagan', x + 40, y - 120, pop(t, S.latitude + .5, .45), true, 34);
  [x, y] = mapAt(M, 'champ', 1, 500, 215); pin(x, y, pop(t, T.cha - .35, .45), K.gold); tag('Champagne', x - 40, y - 120, pop(t, T.cha - .25, .45), true, 34);
  tag('tra il 49° e il 50° parallelo nord', 540, 1220, pop(t, T.p49 - .2, .45), false, 32); }
function shHot(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#f2d79a'); g.addColorStop(1, '#f8ecd2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  ridge([[0, 860], [180, 760], [360, 820], [520, 720], [700, 800], [880, 700], [1080, 780]], '#c9a26c'); ridge([[0, 980], [240, 900], [520, 960], [800, 880], [1080, 950]], '#d8b47a'); sage(26, 900, 1060, false);
  lakeBand(1060, 120, t, false); c.fillStyle = '#c8a874'; c.fillRect(0, 1180, W, H - 1180); vineRows(1210, 1500, 1, '#5f7a34');
  const ks = pop(t, S.hot + .05, .5); if (ks > 0) { c.save(); c.translate(820, 400); const z = Math.min(ks, 1.05) * 1.6; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  thermoM(230, 640, 1.0, pop(t, T.g30 - .5, .45), .25 + .55 * io(seg(t, T.g30 - .4, T.g30 + .3))); tag('oltre 30 °C', 230, 860, pop(t, T.g30 - .1, .45), true, 34);
  rainBox(560, 640, .9, pop(t, T.pio - .4, .45), .12); tag('< 250 mm l’anno', 560, 860, pop(t, T.mm - .2, .45), true, 32); tag('sud della valle', 540, 300, pop(t, S.hot + .1, .45), true, 36); }
function shY1859(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#dfe8e4'); g.addColorStop(1, '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  ridge([[0, 900], [200, 820], [420, 870], [640, 790], [860, 850], [1080, 800]], '#b8c49a'); c.fillStyle = '#d9c48e'; c.fillRect(0, 1040, W, H - 1040);
  logHouse(330, 1050, 1.0, pop(t, S.y1859 + .05, .45)); for (let i = 0; i < 5; i++) youngVine(130 + i * 110, 1250 + (i % 2) * 18, .9, pop(t, S.y1859 + .25 + i * .07, .4));
  calendarPage(800, 560, .5, pop(t, T.y59 - .35, .45), '1859', ''); tag('una missione', 330, 1110, pop(t, T.mis - .2, .45), true, 34);
  bottleB(800, 1090, .8, pop(t, T.mes - .7, .45), { glass: '#2a0a14', capsule: '#7a1428' }); tag('vino per la Messa', 800, 1300, pop(t, T.mes - .3, .45), false, 32); }
function shFreeze(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2c44'); g.addColorStop(1, '#3a5270'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = (rnd(i + 3) * W + Math.sin(t + i) * 20) % W, y = (rnd(i + 9) * H + t * (40 + rnd(i) * 50)) % H; snowflake(x, y, 6 + rnd(i + 1) * 8, .7); }
  c.fillStyle = '#dfe9f2'; c.beginPath(); c.moveTo(0, 1260); c.quadraticCurveTo(540, 1180, W, 1260); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  thermoM(230, 620, 1.0, pop(t, S.freeze + .05, .45), .7 - .6 * io(seg(t, T.m20 - .6, T.m20 + .2)), '#3f86c6'); tag('−20 °C', 230, 840, pop(t, T.m20 - .2, .45), true, 40);
  calendarPage(780, 540, .5, pop(t, T.gen - .35, .45), '2024', 'gennaio');
  const fz = io(seg(t, T.dis - .3, T.rac + .2)); for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), j = i % 5; iceBunch(150 + j * 195 + r * 40, 1040 + r * 170, .42, pop(t, S.freeze + .2 + i * .04, .4), i === 7 ? 0 : fz * 1.3 - i * .03); }
  tag('quasi tutto il raccolto perso', 540, 1440, pop(t, T.rac - .3, .45), true, 34); }
function shGrapes(t) { bgPaper(t, .12); tag('le uve più coltivate', 540, 420, pop(t, S.grapes + .08, .45), true, 36);
  grapes(220, 800, .85 * Math.min(1.05, pop(t, S.grapes + .1, .45)), PN, -.04, 2); numDisc(110, 620, '1', pop(t, T.pin - .2, .45)); tag('Pinot Nero', 220, 1000, pop(t, T.pin - .2, .45), true, 34);
  grapes(540, 820, .85 * Math.min(1.05, pop(t, T.mer - .4, .45)), ME, .02, 3); numDisc(430, 640, '2', pop(t, T.mer - .2, .45)); tag('Merlot', 540, 1020, pop(t, T.mer - .2, .45), true, 34);
  grapes(860, 800, .85 * Math.min(1.05, pop(t, T.chd - .4, .45)), CH, .04, 4); numDisc(750, 620, '3', pop(t, T.chd - .2, .45)); tag('Chardonnay', 860, 1000, pop(t, T.chd - .2, .45), true, 34); }
function shPay(t) { nightLake(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1260, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.latitude - .05, shLatitude, 0, 1], [S.hot - .05, shHot, 0, 0], [S.y1859 - .05, shY1859, 0, 0], [S.freeze - .05, shFreeze, 1, 0], [S.grapes - .05, shGrapes, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
