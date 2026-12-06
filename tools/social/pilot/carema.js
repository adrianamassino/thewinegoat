/* Reel "Carema: Nebbiolo on stone columns" (Dec 2026) — uses kit.js, uses art.js. Carema DOC (1967), in the province of Turin on the
   border with the Aosta Valley, at the foot of the Alps: steep terraces between about 300 and 600 m; vines on pergolas held up by stone
   columns, the pilun, which warm up in the sun and give the heat back at night; at least 85% Nebbiolo; at least 2 years of ageing, 1 of
   them in wood, Riserva at least 3; about 18 ha of vineyards (production rules and research notes, Dec 2026). Map from Natural Earth
   (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'terraces', 'pilun', 'heat', 'grape', 'ageing', 'doc', 'size', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-looking-back-with-grape-bunch.webp'], ['map', 'tools/social/pilot/caremamap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CAREMAMAP); };
const T = {
  alp: wordT(LI('hook'), 'alpi', .2), col: wordT(LI('hook'), 'colonne', .65), car: wordT(LI('hook'), 'carema', .9),
  tor: wordT(LI('where'), 'torino', .45), con: wordT(LI('where'), 'confine', .65), dao: wordT(LI('where'), 'daosta', .9),
  ter: wordT(LI('terraces'), 'terrazze', .3), m3: wordT(LI('terraces'), '300', .6), m6: wordT(LI('terraces'), '600', .85),
  per: wordT(LI('pilun'), 'pergole', .3), col2: wordT(LI('pilun'), 'colonne', .6), pil: wordT(LI('pilun'), 'pilun', .92),
  gio: wordT(LI('heat'), 'giorno', .08), sol: wordT(LI('heat'), 'sole', .4), not: wordT(LI('heat'), 'notte', .55), cal: wordT(LI('heat'), 'calore', .92),
  p85: wordT(LI('grape'), 'all85', .5),
  due: wordT(LI('ageing'), 'due', .2), bot: wordT(LI('ageing'), 'botte', .5), ris: wordT(LI('ageing'), 'riserva', .7), tre: wordT(LI('ageing'), 'tre', .95),
  y67: wordT(LI('doc'), '1967', .7),
  e18: wordT(LI('size'), '18', .75), ett: wordT(LI('size'), 'ettari', .9),
  p2: wordT(LI('pay'), 'pietra', .9),
};
const NEB = ['#8a5a86', '#3e1a36'];   // Nebbiolo: a red grape with a bluish bloom
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function sky(night) { const g = c.createLinearGradient(0, 0, 0, 1400); if (night) { g.addColorStop(0, '#141a30'); g.addColorStop(1, '#2c3150'); } else { g.addColorStop(0, '#cfdeea'); g.addColorStop(1, '#f2ebd8'); } c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (night) for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,250,230,${.4 + .4 * rnd(i + 9)})`; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 4) * 760, 1.5 + rnd(i + 2) * 2.5, 0, 7); c.fill(); } }
function alps(y, k, dark) {   // the Alps behind: tall peaks with snow
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const pk = [[-60, 220], [110, 380], [250, 280], [400, 440], [560, 320], [700, 410], [860, 290], [1000, 390], [1140, 260]];
  c.fillStyle = dark ? '#262b40' : '#a8b4c4'; c.beginPath(); c.moveTo(-60, y); pk.forEach(([x, h]) => c.lineTo(x, y - h)); c.lineTo(1140, y); c.closePath(); c.fill();
  if (!dark) { c.fillStyle = '#f5f7fa'; pk.forEach(([x, h]) => { if (h < 300) return; c.beginPath(); c.moveTo(x - h * .18, y - h * .8); c.lineTo(x, y - h); c.lineTo(x + h * .18, y - h * .8); c.lineTo(x + h * .06, y - h * .84); c.lineTo(x, y - h * .76); c.lineTo(x - h * .07, y - h * .85); c.closePath(); c.fill(); }); }
  c.fillStyle = dark ? '#1c2032' : '#8a98aa'; c.beginPath(); c.moveTo(-60, y); for (let x = -60; x <= 1140; x += 60) c.lineTo(x, y - 110 - 50 * Math.sin(x / 140)); c.lineTo(1140, y); c.closePath(); c.fill(); c.restore(); }
function pilun(x, y, h, k, o = {}) {   // a stone column of the pergola: stones and lime, a little narrower at the top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.globalAlpha = Math.min(1, k); const wb = o.w || 70, wt = wb * .78;
  const body = () => { c.beginPath(); c.moveTo(-wb / 2, 0); c.lineTo(-wt / 2, -h); c.lineTo(wt / 2, -h); c.lineTo(wb / 2, 0); c.closePath(); };
  c.fillStyle = o.dark ? '#24242a' : '#d6cdbb'; body(); c.fill();
  if (!o.dark) { c.save(); body(); c.clip(); let rw = 0; for (let yy = 0; yy > -h; yy -= 22) { let xx = -wb / 2 - (rw % 2) * 12; while (xx < wb / 2) { const sw = 22 + rnd(xx * 7 + rw) * 18;
    c.fillStyle = ['#bcb19c', '#ab9f89', '#c8bda8', '#a1957f'][Math.floor(rnd(xx + rw * 5) * 4)]; rr(xx + 2, yy - 20, sw - 4, 18, 5); c.fill(); xx += sw; } rw++; } c.restore();
    if (o.glow > 0) { c.save(); body(); c.clip(); c.fillStyle = `rgba(240,120,40,${.45 * o.glow})`; c.fillRect(-wb, -h, wb * 2, h); c.restore(); } }
  c.fillStyle = o.dark ? '#18181c' : '#b4aa94'; rr(-wt / 2 - 10, -h - 14, wt + 20, 18, 4); c.fill(); c.restore(); }
function pergola(xs, y, h, k, kc, t, o = {}) {   // the pilun in a row, wooden poles across their tops, the vines' canopy, the bunches below
  const top = y - h; xs.forEach((x, i) => pilun(x, y, h, typeof k === 'function' ? k(i) : k, o)); if (kc <= 0) return;
  c.save(); c.globalAlpha = Math.min(1, kc); const x0 = xs[0] - 70, x1 = xs[xs.length - 1] + 70, dk = o.dark;
  c.strokeStyle = dk ? '#2a1f16' : '#6a4a2c'; c.lineWidth = 10; c.lineCap = 'round'; xs.forEach((x) => { c.beginPath(); c.moveTo(x + 46, y); c.bezierCurveTo(x + 64, y - h * .4, x + 30, y - h * .7, x + 42, top - 18); c.stroke(); });
  c.strokeStyle = dk ? '#1a1410' : '#7a5a36'; c.lineWidth = 12; c.beginPath(); c.moveTo(x0, top - 16); c.lineTo(x1, top - 16); c.stroke();
  c.lineWidth = 7; for (let x = x0 + 30; x < x1; x += 70) { c.beginPath(); c.moveTo(x, top - 34); c.lineTo(x + 22, top); c.stroke(); }
  if (!dk && o.fruit !== false) for (let i = 0; i < xs.length - 1; i++) { const mx = (xs[i] + xs[i + 1]) / 2; grapes(mx - 46, top + 74, .27 * (o.gs || 1), NEB, -.05, i); grapes(mx + 44, top + 86, .24 * (o.gs || 1), NEB, .05, i + 3); }
  const n = Math.floor((x1 - x0) / 40); for (let i = 0; i < n; i++) { const lx = x0 + 10 + i * 40 + rnd(i) * 10, ly = top - 44 - rnd(i + 3) * 46;
    if (dk) { c.fillStyle = '#1f2d1c'; c.beginPath(); c.ellipse(lx, ly, 30, 20, rnd(i) * 2, 0, 7); c.fill(); } else vineLeaf(lx, ly, .3 + rnd(i + 7) * .08, 0, rnd(i) * 2 - 1); }
  c.restore(); }
function terraceHill(k, t, k3, k6) {   // the slope in section: terraces held by dry-stone walls, a little pergola on each
  const n = 6, x0 = 60, dx = 165, y0 = 1380, dy = 140; c.save(); c.globalAlpha = Math.min(1, k);
  c.fillStyle = '#8c7a5c'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, y0); for (let i = 0; i < n; i++) { c.lineTo(x0 + i * dx, y0 - i * dy); c.lineTo(x0 + (i + 1) * dx, y0 - i * dy); } c.lineTo(W + 20, y0 - (n - 1) * dy); c.lineTo(W + 20, H); c.closePath(); c.fill();
  for (let i = 1; i < n; i++) { const wx = x0 + i * dx, wy = y0 - i * dy; c.fillStyle = '#b8aa8c'; c.fillRect(wx - 26, wy, 26, dy);
    for (let j = 0; j < 6; j++) { c.fillStyle = ['#cbbd9c', '#bfae8a', '#d6c9aa'][j % 3]; rr(wx - 24 + (j % 2) * 4, wy + 4 + j * (dy / 6), 20, dy / 6 - 4, 4); c.fill(); } }
  for (let i = 0; i < n; i++) { const px = x0 + i * dx + dx * .5, py = y0 - i * dy, kk = pop(t, S.terraces + .05 + i * .12, .4);
    if (kk > 0) { c.fillStyle = '#86a556'; c.fillRect(x0 + i * dx, py - 6, dx, 8); pergola([px - 40, px + 40], py, 60, kk, kk, t, { w: 18, fruit: false }); } }
  c.restore();
  [[k3, 0, '300 m'], [k6, n - 1, '600 m']].forEach(([kk, i, s]) => { if (kk <= 0) return; const yy = y0 - i * dy; c.save(); c.globalAlpha = Math.min(1, kk); c.strokeStyle = K.wine; c.lineWidth = 4; c.setLineDash([14, 10]);
    c.beginPath(); c.moveTo(0, yy - 90); c.lineTo(W, yy - 90); c.stroke(); c.setLineDash([]); c.restore(); tag(s, i ? 220 : 860, yy - 90, kk, true, 40); }); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function yearBar(x, y, w, years, maxY, v, k, label, wood) {   // a bar of `years` years on a scale of maxY years; the first `wood` years in the colour of oak
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const u = w / maxY, L = Math.max(80, u * years * v); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  c.save(); rr(x, y - 40, L, 80, 40); c.clip(); c.fillStyle = K.wine; c.fillRect(x, y - 40, L, 80); if (wood) { c.fillStyle = '#9a6a3a'; c.fillRect(x, y - 40, Math.min(L, u * wood), 80); } c.restore();
  txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
function heatWaves(x, y, k, t, n = 4) { if (k <= 0) return; c.save(); c.strokeStyle = '#f08a3a'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const r = 70 + ((t * 90 + i * 60) % 240); c.globalAlpha = Math.min(1, k) * (1 - (r - 70) / 240) * .9; c.lineWidth = 9; [[-.5, .5], [Math.PI - .5, Math.PI + .5], [-2.1, -1.05]].forEach(([a0, a1]) => { c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); }); } c.restore(); }
function sunRays(x0, y0, x1, y1, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .85; c.strokeStyle = K.sun; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([26, 22]); c.lineDashOffset = -t * 80;
  for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x0 + i * 30, y0 + i * 20); c.lineTo(x1 + i * 40, y1 + i * 60); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sky(false); alps(1000, pop(t, .1, .6), false); c.fillStyle = '#9fb070'; c.fillRect(0, 1000, W, H - 1000);
  pergola([230, 540, 850], 1460, 470, (i) => pop(t, T.col - .5 + i * .15, .45), pop(t, .3, .5), t, { gs: 1.1 }); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shWhere(t) { sea(false); if (!CM) return; const M = CM.cr, [cx, cy, s] = camEase([[0, 440, 740, .95], [T.tor + .4, 440, 720, .95], [T.con - .1, 470, 500, 1.6]], t), kb = pop(t, T.con - .2, .45), kt = io(seg(t, T.tor - .3, T.tor + .4)) * (1 - .6 * io(seg(t, T.con, T.con + .6)));
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['FRA', '#e2d5b6', '#a89270', 1.5], ['CHE', '#e2d5b6', '#a89270', 1.5], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2], ['ITA:Lombardia', K.land2, '#8a6a3a', 1.5],
    ['ITA/Torino', `rgba(184,134,43,${.22 * kt})`, null, 0], ['ITA:Valle d\'Aosta', '#efe3c8', '#8a6a3a', 2], ...lakes]);
  c.save(); cam(cx, cy, s); riverLine(M.riv['Dora Baltea'] || [], 1, s, 7); c.restore();
  if (kb > 0) drawMap(M, s, cx, cy, [['ITA:Valle d\'Aosta', null, `rgba(184,134,43,${Math.min(1, kb)})`, 7]]);
  let [x, y] = mapAt(M, 'torino', s, cx, cy); if (y < 1500) { disc(x, y, 11); tag('Torino', x, y + 50, pop(t, T.tor - .3, .45) * (1 - io(seg(t, T.con - .1, T.con + .4))), false, 32); }
  [x, y] = atMap(250, 300, s, cx, cy); tag('Valle d’Aosta', x, y, pop(t, T.dao - .5, .45), false, 32);
  [x, y] = mapAt(M, 'carema', s, cx, cy); pin(x, y, pop(t, S.where + .05, .45)); tag('Carema', x + 120, y - 50, pop(t, S.where + .15, .45), true, 36);
  tag(TX.where, 540, 1470, pop(t, T.dao - .2, .45), true, 30); vignette(); }
function shTerraces(t) { sky(false); alps(760, 1, false); terraceHill(pop(t, S.terraces + .05, .45), t, pop(t, T.m3 - .3, .45), pop(t, T.m6 - .3, .45)); fadeB(1440, 1540);
  tag(TX.terraces, 540, 1470, pop(t, T.m6 + .1, .45), true, 34); }
function shPilun(t) { bgPaper(t, .1); pergola([230, 540, 850], 1340, 600, (i) => pop(t, S.pilun + .05 + i * .1, .45), io(seg(t, T.per - .4, T.per + .5)), t);
  const kp = pop(t, T.pil - .3, .45); if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); txt('pilun', 540, 470, 150, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag(TX.pilun, 540, 1440, pop(t, T.col2 - .2, .45), true, 32); }
function shHeatDay(t) { sky(false); alps(900, 1, false); c.fillStyle = '#9fb070'; c.fillRect(0, 1400, W, H - 1400); fadeB(1440, 1540); const hg = io(seg(t, T.sol - .2, T.sol + 1.2));
  sun(880, 330, 80, t); sunRays(820, 400, 560, 900, pop(t, T.sol - .4, .45), t); pergola([330, 750], 1400, 620, 1, 1, t, { glow: hg });
  tag(TX.heat.split(', ')[0], 540, 1470, pop(t, T.sol - .3, .45), true, 34); }
function shHeatNight(t) { sky(true); alps(900, 1, true); c.fillStyle = '#1c2418'; c.fillRect(0, 1400, W, H - 1400); moon(880, 320, 64);
  pergola([330, 750], 1400, 620, 1, 1, t, { glow: .8 }); heatWaves(330, 1100, pop(t, T.not + .2, .45), t); heatWaves(750, 1100, pop(t, T.not + .4, .45), t + .7);
  tag(TX.heat.split(', ')[1], 540, 1470, pop(t, T.cal - .4, .45), true, 34); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), NEB, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .85 * io(seg(t, S.grape + .15, T.p85 + .4)), pop(t, S.grape + .1, .45), K.wineL, [[.85, '85%']]);
  tag(TX.grape, 540, 1300, pop(t, T.p85 - .2, .45), true, 42); }
function shAgeing(t) { bgPaper(t, .12); const x = 140, w = 800, u = w / 3;
  yearBar(x, 760, w, 2, 3, io(seg(t, S.ageing + .15, T.due + .6)), pop(t, S.ageing + .05, .45), 'Carema', 1); tag('in botte', x + u * .5, 760, pop(t, T.bot - .3, .45), false, 30);
  yearBar(x, 1010, w, 3, 3, io(seg(t, T.ris - .1, T.tre + .4)), pop(t, T.ris - .3, .45), 'Riserva', 0);
  const ka = pop(t, S.ageing + .1, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); c.fillStyle = K.bronze; for (let i = 0; i <= 3; i++) { c.fillRect(x + u * i - 2, 1100, 4, 22); txt(i ? String(i) : '0', x + u * i, 1160, 34, { w: 800, col: K.bronze }); } txt('anni', 540, 1230, 34, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.ageing, 540, 1440, pop(t, T.tre - .3, .45), true, 32); }
function shDoc(t) { bgPaper(t, .12); const k = pop(t, S.doc + .05, .45); bottleB(360, 1000, 1.45, k, { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  if (k > 0) { c.save(); c.translate(360, 1000); c.scale(1.45 * Math.min(k, 1.05), 1.45 * Math.min(k, 1.05)); fitTxt('Carema', 0, 56, 30, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 760, .62, pop(t, T.y67 - .5, .45), '1967', ''); stamp('DOC', 780, 1160, pop(t, T.y67 - .2, .4), -.1); }
function shSize(t) { bgPaper(t, .12); const s0 = 110, g = 20, x0 = 540 - (6 * s0 + 5 * g) / 2, y0 = 560;
  for (let i = 0; i < 18; i++) { const k = pop(t, S.size + .05 + i * .1, .35); if (k <= 0) continue; const x = x0 + (i % 6) * (s0 + g), y = y0 + Math.floor(i / 6) * (s0 + g); c.save(); c.translate(x + s0 / 2, y + s0 / 2); const z = Math.min(1.05, k); c.scale(z, z);
    c.fillStyle = '#9db06a'; rr(-s0 / 2, -s0 / 2, s0, s0, 12); c.fill(); c.fillStyle = '#6f8a44'; for (let r = 0; r < 4; r++) c.fillRect(-s0 / 2 + 12, -s0 / 2 + 18 + r * 24, s0 - 24, 7); c.restore(); }
  const kl = pop(t, S.size + .2, .45); if (kl > 0) { c.save(); c.globalAlpha = Math.min(1, kl); txt('1 quadrato = 1 ettaro', 540, 480, 36, { w: 800, col: K.bronze }); c.restore(); }
  const kc = pop(t, T.e18 - .4, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('circa ' + Math.round(18 * io(seg(t, T.e18 - .4, T.ett + .2))), 540, 1120, 150, { serif: true, w: 800, col: K.wine }); txt('ettari', 540, 1230, 54, { w: 800, col: K.bronze }); c.restore(); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16182a'); g.addColorStop(1, '#30283a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); alps(1180, 1, true);
  pergola([140, 400, 660, 920], 1700, 420, 1, 1, t, { dark: true }); glass(760, 1330, .8, '#a83a4a', '#5a1424', .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.terraces - .05, shTerraces, 0, 1], [S.pilun - .05, shPilun, 0, 1], [S.heat - .05, shHeatDay, 0, 1], [T.not - .25, shHeatNight, 1, 0],
  [S.grape - .05, shGrape, 0, 1], [S.ageing - .05, shAgeing, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.size - .05, shSize, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
