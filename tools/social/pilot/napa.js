/* Reel "Napa Valley: the valley of Cabernet" (Dec 2026) — uses kit.js, uses art.js. Napa Valley, California: about 30 miles (50 km) long;
   only 4% of California's wine grape harvest; a dry Mediterranean climate, found in only 2% of the world; summer fog keeps the nights cool;
   1968, the first Agricultural Preserve in the United States; 1981, the first American Viticultural Area designated in California;
   Cabernet Sauvignon is 54% of the planted acreage (Napa Valley Vintners, Dec 2026). The valley outline is approximate.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'size', 'climate', 'fog', 'preserve', 'ava', 'cab', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/napamap.js']]);
let NV = null; KIT.after = () => { NV = mapP(window.NAPAMAP); };
const T = {
  cal: wordT(LI('hook'), 'california', .1), val: wordT(LI('hook'), 'valle', .3), mon: wordT(LI('hook'), 'mondo', .6), nap: wordT(LI('hook'), 'napa', .9),
  lun: wordT(LI('size'), 'lunga', .1), km: wordT(LI('size'), 'chilometri', .35), sol: wordT(LI('size'), 'solo', .5), p4: wordT(LI('size'), '4', .6), ca2: wordT(LI('size'), 'california', .95),
  med: wordT(LI('climate'), 'mediterraneo', .25), sec: wordT(LI('climate'), 'secco', .4), p2c: wordT(LI('climate'), '2', .8), mo2: wordT(LI('climate'), 'mondo', .95),
  est: wordT(LI('fog'), 'destate', .05), not: wordT(LI('fog'), 'notte', .2), neb: wordT(LI('fog'), 'nebbia', .35), bai: wordT(LI('fog'), 'baia', .6), rin: wordT(LI('fog'), 'rinfresca', .8), vig: wordT(LI('fog'), 'vigne', .95),
  y68: wordT(LI('preserve'), '1968', .1), ris: wordT(LI('preserve'), 'riserva', .35), uni: wordT(LI('preserve'), 'uniti', .6), cam: wordT(LI('preserve'), 'campi', .85), cem: wordT(LI('preserve'), 'cemento', .95),
  y81: wordT(LI('ava'), '1981', .15), pri: wordT(LI('ava'), 'prima', .45), uff: wordT(LI('ava'), 'ufficiale', .75), ca3: wordT(LI('ava'), 'california', .95),
  met: wordT(LI('cab'), 'metà', .35), cs: wordT(LI('cab'), 'cabernet', .75), sau: wordT(LI('cab'), 'sauvignon', .95),
  p2: wordT(LI('pay'), 'cabernet', .9),
};
const CAB = ['#3c2c5c', '#140a26'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function globe(x, y, r, k, v, t) {   // a plain globe: ocean, a few soft land shapes, and a small highlighted slice (v of the whole)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#8fbcd4'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#c8d8a0'; [[-.4, -.35, .5, .3], [.3, -.1, .35, .45], [-.2, .45, .3, .2], [.55, .5, .2, .15]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a * r + Math.sin(t * .3) * 6, b * r, w * r, h * r, .4, 0, 7); c.fill(); });
  if (v > 0) { c.fillStyle = 'rgba(184,134,43,.9)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); } c.restore();
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function dryHills(t) {   // golden summer hills under a hot sky, rows of vines on the valley floor
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#e8d8b0'); g.addColorStop(1, '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#d6b870'; c.beginPath(); c.moveTo(-20, 900); c.bezierCurveTo(200, 700, 360, 760, 520, 820); c.bezierCurveTo(700, 880, 860, 720, 1100, 760); c.lineTo(1100, 1100); c.lineTo(-20, 1100); c.closePath(); c.fill();
  c.fillStyle = '#c4a45a'; c.beginPath(); c.moveTo(-20, 1020); c.bezierCurveTo(300, 920, 700, 980, 1100, 940); c.lineTo(1100, 1200); c.lineTo(-20, 1200); c.closePath(); c.fill();
  c.fillStyle = '#a8b878'; c.fillRect(-20, 1120, W + 40, H - 1120); c.strokeStyle = '#5f7e36'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]); for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(-20, 1140 + i * 40); c.lineTo(1100, 1130 + i * 42); c.stroke(); } c.setLineDash([]); }
function nightValley(t, fog) {   // the valley at night between two ridges; fog rolls in over the vines
  const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#101828'); g.addColorStop(1, '#283048'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1c2436'; c.beginPath(); c.moveTo(-20, 760); c.bezierCurveTo(200, 600, 330, 700, 440, 860); c.lineTo(440, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(1100, 700); c.bezierCurveTo(900, 620, 760, 760, 640, 880); c.lineTo(640, 1000); c.lineTo(1100, 1000); c.closePath(); c.fill();
  c.fillStyle = '#1a2230'; c.fillRect(-20, 940, W + 40, H - 940); c.strokeStyle = 'rgba(150,170,110,.35)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]);
  for (let i = 0; i < 18; i++) { const xb = -700 + i * 140; c.beginPath(); c.moveTo(540 + (xb - 540) * .1, 950); c.lineTo(xb + 200, H + 40); c.stroke(); } c.setLineDash([]); if (fog > 0) fogBands(t, 980, 1420, fog); }
function fieldGrid(x0, y0, cols, rows, sz, k, t) { for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const kk = pop(t, k + (r * cols + i) * .02, .3); if (kk <= 0) continue; c.save(); c.globalAlpha = Math.min(1, kk);
  c.fillStyle = (r + i) % 3 === 0 ? '#c8b860' : (r + i) % 2 ? '#9db06a' : '#8fa660'; rr(x0 + i * (sz + 10), y0 + r * (sz + 10), sz, sz, 8); c.fill(); c.restore(); } }
function blocks(x, y, s, k) {   // grey concrete buildings
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-90, -150, 70, 150], [-10, -220, 80, 220], [80, -120, 60, 120]].forEach(([a, b, w, h]) => { c.fillStyle = '#9a9a9c'; c.fillRect(a, b, w, h);
    c.fillStyle = '#c8ccd2'; for (let yy = b + 16; yy < -14; yy += 34) for (let xx = a + 12; xx < a + w - 14; xx += 24) c.fillRect(xx, yy, 12, 18); }); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!NV) return; const M = NV.ca, [cx, cy, s] = camEase([[0, 420, 440, 1.35], [T.val - .2, 260, 380, 2.6]], t), kc = io(seg(t, T.cal - .4, T.cal + .4));
  drawMap(M, s, cx, cy, [['MEX', K.land2, '#8a6a3a', 2], ['USA', K.land2, '#8a6a3a', 2], ['USA/Nevada', null, 'rgba(138,106,58,.5)', 2], ['USA/Oregon', null, 'rgba(138,106,58,.5)', 2], ['USA/Arizona', null, 'rgba(138,106,58,.5)', 2], ['USA/California', `rgba(232,216,180,${.6 + .4 * kc})`, '#8a6a3a', 2.5]]);
  let [x, y] = atMap(470, 520, s, cx, cy); tag('California', x, y, pop(t, T.cal - .2, .45) * (1 - io(seg(t, T.val - .3, T.val + .2))), true, 34); [x, y] = mapAt(M, 'napa', s, cx, cy); pin(x, y, pop(t, T.nap - .4, .45)); tag('Napa Valley', x + 60, y - 100, pop(t, T.nap - .3, .45), true, 36);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); }
function shSize(t) { sea(false); if (!NV) return; const M = NV.nv, cx = 500, cy = 540, s = 1.0; drawMap(M, s, cx, cy, [['USA', K.land, '#8a6a3a', 2.5], ['valley', `rgba(110,140,60,${.3 + .45 * io(seg(t, S.size + .05, S.size + .6))})`, '#557a30', 3]]);
  const [x1, y1] = mapAt(M, 'calistoga', s, cx, cy), [x2, y2] = mapAt(M, 'napa', s, cx, cy), km = io(seg(t, T.lun - .3, T.km)), nx = (y2 - y1), ny = -(x2 - x1), nl = Math.hypot(nx, ny), ox = nx / nl * 90, oy = ny / nl * 90;
  if (km > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x1 + ox, y1 + oy); c.lineTo(lerp(x1, x2, km) + ox, lerp(y1, y2, km) + oy); c.stroke(); c.restore(); }
  tag('≈ 50 km', (x1 + x2) / 2 + ox * 1.9, (y1 + y2) / 2 + oy * 1.9, pop(t, T.km - .3, .45), true, 36); disc(x1, y1, 8); disc(x2, y2, 8); tag('Calistoga', x1 - 20, y1 - 46, pop(t, S.size + .2, .45), false, 26); tag('Napa', x2 + 20, y2 + 50, pop(t, S.size + .3, .45), false, 26);
  const [bx, by] = mapAt(M, 'bay', s, cx, cy); tag('baia di San Pablo', bx, by + 30, pop(t, S.size + .4, .45), false, 26);
  const kp = pop(t, T.p4 - .5, .45); pie(820, 430, 120, .04 * io(seg(t, T.p4 - .4, T.p4 + .4)), kp, K.wine); if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); txt('4%', 820, 600, 44, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.size, 540, 1470, pop(t, T.ca2 - .2, .45), true, 26); vignette(); }
function shClimate(t) { dryHills(t); sun(860, 430, 80, t); globe(330, 520, 150, pop(t, T.p2c - .6, .45), .02 * io(seg(t, T.p2c - .4, T.p2c + .4)), t); const kp = pop(t, T.p2c - .3, .45);
  if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); txt('2%', 330, 740, 50, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('mediterraneo secco', 600, 920, pop(t, T.sec - .3, .45), true, 36);
  fadeB(1380, 1500); tag(TX.climate, 540, 1460, pop(t, T.mo2, .45), true, 28); }
function shFog(t) { nightValley(t, .25 + .65 * io(seg(t, S.fog + .05, T.neb + .8))); moon(820, 420, 70); thermoM(200, 560, .6, pop(t, S.fog + .1, .45), .7 - .4 * io(seg(t, T.rin - .3, T.rin + .5)), '#6aa8e0');
  tag('nebbia', 540, 1180, pop(t, T.neb - .2, .45), true, 40); tag('dalla baia', 540, 1290, pop(t, T.bai - .3, .45), false, 32); tag(TX.fog, 540, 1440, pop(t, T.vig - .2, .45), true, 30); }
function shPreserve(t) { bgPaper(t, .12); calendarPage(540, 520, .5, pop(t, S.preserve + .05, .45), '1968', ''); fieldGrid(150, 760, 5, 3, 120, T.ris - .4, t);
  const kf = pop(t, T.ris - .2, .45); if (kf > 0) { c.save(); c.globalAlpha = Math.min(1, kf); c.strokeStyle = K.gold; c.lineWidth = 8; c.setLineDash([22, 14]); rr(126, 736, 698, 438, 26); c.stroke(); c.restore(); }
  blocks(950, 1180, .75, pop(t, T.cem - .9, .45)); noEntry(950, 1240, 56, pop(t, T.cem - .4, .4)); tag('riserva agricola', 475, 1240, pop(t, T.uni - .3, .45), true, 34); tag(TX.preserve, 540, 1440, pop(t, T.cem, .45), true, 26); }
function shAva(t) { bgPaper(t, .12); calendarPage(330, 640, .55, pop(t, S.ava + .05, .45), '1981', ''); medal(780, 600, .8, pop(t, T.pri - .2, .45), '1ª');
  if (NV) { const M = NV.nv, k = pop(t, T.uff - .4, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(540, 1080); c.scale(.55, .55); c.translate(-480, -420); c.fillStyle = 'rgba(110,140,60,.55)'; c.fill(M.P.valley); c.strokeStyle = '#557a30'; c.lineWidth = 6; c.stroke(M.P.valley); c.restore(); } }
  tag('AVA', 700, 1080, pop(t, T.uff - .2, .45), true, 40); tag(TX.ava, 540, 1440, pop(t, T.ca3 - .2, .45), true, 30); }
function shCab(t) { bgPaper(t, .12); pie(720, 820, 230, .54 * io(seg(t, S.cab + .1, T.met + .4)), pop(t, S.cab + .05, .45), K.wine); grapes(270, 820, 1.0 * Math.min(1.05, pop(t, T.cs - .6, .45)), CAB, .04, 9);
  tag('più di metà', 720, 1110, pop(t, T.met - .2, .45), true, 36); tag('Cabernet Sauvignon', 270, 1060, pop(t, T.cs - .2, .45), true, 32); tag(TX.cab, 540, 1440, pop(t, T.sau, .45), true, 28); }
function shPay(t) { nightValley(t, .4); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1240, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.fog - .05, shFog, 1, 0], [S.preserve - .05, shPreserve, 0, 1], [S.ava - .05, shAva, 0, 1],
  [S.cab - .05, shCab, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
