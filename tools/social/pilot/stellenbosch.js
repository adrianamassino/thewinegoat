/* Reel "Stellenbosch: mountains, sea and Cabernet" (Dec 2026) — uses kit.js, uses art.js. Stellenbosch, near Cape Town in South Africa: the town
   was founded in 1679, the country's second-oldest wine area after Constantia; about 11,500 ha of vines, more than 13% of the South African
   vineyard (SAWIS); many vineyards climb mountain slopes such as the Simonsberg; in summer a cool breeze comes from False Bay, to the south;
   granite, shale and clay soils; Cabernet Sauvignon its signature grape (WOSA, Wine Folly, Dec 2026). Map from Natural Earth (public domain);
   everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'founded', 'size', 'mountains', 'bay', 'soils', 'cab', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/stellenboschmap.js']]);
let SM = null, RZ = 18;
KIT.after = () => { SM = mapP(window.STELLENBOSCHMAP); const a = SM.za.pt, b = SM.st.pt; RZ = (b.stellenbosch[0] - b.capetown[0]) / (a.stellenbosch[0] - a.capetown[0]); };
const z2s = (x, y) => [SM.st.pt.stellenbosch[0] + (x - SM.za.pt.stellenbosch[0]) * RZ, SM.st.pt.stellenbosch[1] + (y - SM.za.pt.stellenbosch[1]) * RZ];   // country map -> Cape map
const s2z = (x, y) => [SM.za.pt.stellenbosch[0] + (x - SM.st.pt.stellenbosch[0]) / RZ, SM.za.pt.stellenbosch[1] + (y - SM.st.pt.stellenbosch[1]) / RZ];
const T = {
  sud: wordT(LI('hook'), 'sudafrica', .05), cap: wordT(LI('hook'), 'capo', .34), ste: wordT(LI('hook'), 'stellenbosch', .87),
  y79: wordT(LI('founded'), '1679', .22), sec: wordT(LI('founded'), 'seconda', .4), con: wordT(LI('founded'), 'constantia', .87),
  ha: wordT(LI('size'), '11500', .13), p13: wordT(LI('size'), '13', .59),
  sal: wordT(LI('mountains'), 'salgono', .25), sim: wordT(LI('mountains'), 'simonsberg', .85),
  est: wordT(LI('bay'), 'destate', .03), fal: wordT(LI('bay'), 'false', .22), sud2: wordT(LI('bay'), 'sud', .43), bre: wordT(LI('bay'), 'brezza', .66), mar: wordT(LI('bay'), 'mare', .89),
  gra: wordT(LI('soils'), 'granito', .4), sci: wordT(LI('soils'), 'scisto', .6), arg: wordT(LI('soils'), 'argilla', .8),
  cab: wordT(LI('cab'), 'cabernet', .7),
  p2: wordT(LI('pay'), 'cabernet', .8),
};
const CAB = ['#2c2048', '#0f0a1c'], RED = ['#8e1c34', '#3c0616'];
const PROF = [[-40, 1120], [90, 1040], [200, 935], [290, 860], [360, 800], [430, 700], [500, 600], [560, 520], [600, 468], [640, 500], [680, 452], [720, 520], [800, 610], [880, 700], [960, 760], [1040, 820], [1120, 860]];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function numDisc(x, y, n, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5;
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke();
  txt(n, 0, 3, 46, { serif: true, w: 800, col: K.foam }); c.restore(); }
function townIcon(x, y, s, k) {   // a few small white houses with dark roofs
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
  [[-70, 0, 60, 50], [0, -10, 70, 62], [74, 4, 56, 44]].forEach(([a, b, w, h]) => { c.fillStyle = '#fbf6ea'; c.fillRect(a - w / 2, b - h, w, h); c.fillStyle = '#4a3a34'; c.beginPath(); c.moveTo(a - w / 2 - 6, b - h + 2); c.lineTo(a, b - h - 34); c.lineTo(a + w / 2 + 6, b - h + 2); c.closePath(); c.fill();
    c.fillStyle = '#7a5a3a'; c.fillRect(a - 7, b - 22, 14, 22); });
  c.restore(); }
function rowsField(y0, y1, k) {   // a vineyard seen from the road: green ground and rows running to the horizon
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#a9bd7c'); g.addColorStop(1, '#7f9a52'); c.fillStyle = g; rr(60, y0, 960, y1 - y0, 28); c.fill();
  c.save(); rr(60, y0, 960, y1 - y0, 28); c.clip(); c.strokeStyle = 'rgba(52,84,30,.75)'; c.lineCap = 'round';
  for (let i = -12; i <= 12; i++) { c.lineWidth = 7; c.setLineDash([3, 15]); c.beginPath(); c.moveTo(540 + i * 14, y0 - 10); c.lineTo(540 + i * 120, y1 + 20); c.stroke(); } c.setLineDash([]); c.restore(); c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function massifPath() { c.beginPath(); c.moveTo(-40, H); PROF.forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1120, H); c.closePath(); }
function massif(t, kr, dark) {   // a big granite mountain with a double summit; vineyard rows climb its lower slopes up to a height set by kr
  const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, dark ? '#0e1424' : '#b9d0de'); g.addColorStop(1, dark ? '#232a40' : '#f1e4c8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a2034' : '#a9b6c6'; c.beginPath(); c.moveTo(-40, 1000); [[120, 820], [260, 760], [380, 800], [520, 740], [700, 760], [860, 700], [1000, 740], [1120, 720]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1120, 1100); c.lineTo(-40, 1100); c.closePath(); c.fill();
  const m = c.createLinearGradient(0, 450, 0, 1200); m.addColorStop(0, dark ? '#2a3046' : '#6c7891'); m.addColorStop(1, dark ? '#1c2030' : '#55607a'); c.fillStyle = m; massifPath(); c.fill();
  c.save(); massifPath(); c.clip(); c.fillStyle = dark ? 'rgba(0,0,0,.18)' : 'rgba(30,36,56,.22)'; c.beginPath(); c.moveTo(640, 500); c.lineTo(680, 452); c.lineTo(1120, 860); c.lineTo(1120, H); c.lineTo(760, H); c.lineTo(700, 760); c.closePath(); c.fill();
  c.strokeStyle = dark ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.18)'; c.lineWidth = 5; c.lineCap = 'round';
  [[600, 470, 520, 640, 470, 820], [680, 455, 700, 600, 660, 760], [560, 520, 430, 690, 330, 900], [720, 520, 820, 650, 860, 800]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  if (kr > 0) { const fr = .5 * Math.min(1, kr); c.save(); c.beginPath(); c.moveTo(-40, H); PROF.forEach(([a, b]) => c.lineTo(a, 1150 - fr * (1150 - b))); c.lineTo(1120, H); c.closePath(); c.clip();
    [[-40, 520, '#8fa862'], [500, 820, '#9db46c'], [820, 1120, '#87a05a']].forEach(([a, b, col]) => { c.fillStyle = dark ? '#1e2a22' : col; c.fillRect(a, 0, b - a, H); });
    c.strokeStyle = dark ? 'rgba(10,16,10,.6)' : 'rgba(52,84,30,.8)'; c.lineWidth = 7; c.setLineDash([3, 14]);
    for (let yy = 1150; yy > 760; yy -= 24) { c.beginPath(); for (let x = -20; x <= W + 20; x += 30) { const w = yy + 18 * Math.sin(x / 150 + yy / 80); x < 0 ? c.moveTo(x, w) : c.lineTo(x, w); } c.stroke(); }
    c.setLineDash([]); c.restore(); }
  c.restore();
  const f = c.createLinearGradient(0, 1150, 0, H); f.addColorStop(0, dark ? '#1a2418' : '#9cb46c'); f.addColorStop(1, dark ? '#10160e' : '#6f8a46'); c.fillStyle = f; c.fillRect(0, 1150, W, H - 1150);
  c.strokeStyle = dark ? 'rgba(0,0,0,.4)' : 'rgba(52,84,30,.75)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 16]);
  for (let i = -10; i <= 10; i++) { c.beginPath(); c.moveTo(540 + i * 30, 1150); c.lineTo(540 + i * 150, H + 40); c.stroke(); } c.setLineDash([]); }
function compassN(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 4;
  c.fillStyle = 'rgba(251,246,232,.97)'; c.beginPath(); c.arc(0, 0, 62, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, -46); c.lineTo(15, 0); c.lineTo(-15, 0); c.closePath(); c.fill(); c.fillStyle = '#b9a88a'; c.beginPath(); c.moveTo(0, 46); c.lineTo(15, 0); c.lineTo(-15, 0); c.closePath(); c.fill();
  txt('N', 0, -84, 34, { w: 800, col: K.wine }); txt('S', 0, 88, 34, { w: 800, col: K.bronze }); c.restore(); }
function breeze(t, k, x0, y0, x1, y1) {   // wavy arrows of cool air going from (x0, y0) towards (x1, y1)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  for (let i = -1; i <= 1; i++) { c.save(); c.translate(x0 + i * 70 * Math.cos(an + Math.PI / 2), y0 + i * 70 * Math.sin(an + Math.PI / 2)); c.rotate(an); const len = L * (.75 + .1 * (1 - Math.abs(i))) * Math.min(1, k);
    c.beginPath(); for (let s = 0; s <= len; s += 8) { const w = 12 * Math.sin(s / 34 - t * 4 + i); s ? c.lineTo(s, w) : c.moveTo(s, w); }
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 8; c.stroke();
    c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(len + 26, 0); c.lineTo(len - 6, -18); c.lineTo(len - 6, 18); c.closePath(); c.fill(); c.restore(); } c.restore(); }
function soilBox(x, y, k, kind, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  const cols = { granito: '#cdbdb4', scisto: '#6c7280', argilla: '#a8573f' }; c.fillStyle = cols[kind]; rr(-150, -115, 300, 230, 24); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-150, -115, 300, 230, 24); c.clip();
  if (kind === 'granito') [['#2c2a2a', 70, 4], ['#fbf8f2', 60, 5], ['#d79a92', 50, 6]].forEach(([col, n, r], j) => { c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.ellipse(-145 + rnd(i * 3 + j * 101) * 290, -110 + rnd(i * 7 + j * 53) * 220, r * (.6 + rnd(i + j) * .8), r * .7, rnd(i * 5 + j) * 3, 0, 7); c.fill(); } });
  if (kind === 'scisto') { c.strokeStyle = 'rgba(190,200,214,.55)'; c.lineWidth = 5; for (let i = -9; i < 9; i++) { c.beginPath(); c.moveTo(-170, i * 30); c.lineTo(170, i * 30 - 90); c.stroke(); }
    c.strokeStyle = 'rgba(30,34,44,.4)'; c.lineWidth = 3; for (let i = -9; i < 9; i++) { c.beginPath(); c.moveTo(-170, i * 30 + 12); c.lineTo(170, i * 30 - 78); c.stroke(); } }
  if (kind === 'argilla') { c.strokeStyle = 'rgba(70,24,14,.45)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { let px = -150 + rnd(i + 31) * 300, py = -110 + rnd(i + 37) * 220; c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd(i * 4 + j) - .5) * 90; py += (rnd(i * 4 + j + 9) - .5) * 90; c.lineTo(px, py); } c.stroke(); } }
  c.restore(); c.restore(); tag(label, x, y + 156, k, true, 34); }
function soilCut(x, y, k) {   // a block of earth in section with a young vine on top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#8a6440'; rr(-300, -20, 600, 150, 22); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-300, -20, 600, 150, 22); c.clip(); c.fillStyle = '#6c4a30'; c.fillRect(-300, 30, 600, 40); c.fillStyle = '#a06a4e'; c.fillRect(-300, 70, 600, 70); c.restore();
  c.strokeStyle = '#5a3e26'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(-8, -70, 0, -120); c.stroke(); c.lineWidth = 5; c.strokeStyle = 'rgba(240,220,190,.7)';
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(i * 20, 30, i * 44, 100); c.stroke(); } c.restore(); vineLeaf(x - 46, y - 136 * Math.min(k, 1), .32 * Math.min(k, 1), 0, -1); vineLeaf(x + 44, y - 150 * Math.min(k, 1), .32 * Math.min(k, 1), 0, 1); }
function nightCape(t) { massif(t, 1, true); c.save(); c.globalAlpha = .9; moon(860, 300, 50); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 380, 2.5, 0, 7); c.fill(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SM) return; const Z = SM.za, St = SM.st, f = s2z(400, 420), zp = Z.pt.stellenbosch;
  const [zx, zy, zs] = camEase([[0, 520, 470, .95], [1.0, zp[0] - 4, zp[1] - 1, 4.6], [2.3, f[0], f[1], RZ * .8]], t), kx = io(seg(t, 1.8, 2.3)), kw = io(seg(t, .5, 1.2));
  if (kx < 1) { c.save(); c.globalAlpha = 1 - kx; drawMap(Z, zs, zx, zy, [['ZAF', K.land, '#8a6a3a', 2.5], ['ZAF/Western Cape', `rgba(184,134,43,${.12 + .3 * kw})`, `rgba(122,83,32,${.3 + .5 * kw})`, 2],
    ['NAM', K.land2, '#8a6a3a', 2], ['BWA', K.land2, '#8a6a3a', 2], ['ZWE', K.land2, '#8a6a3a', 2], ['MOZ', K.land2, '#8a6a3a', 2], ['LSO', K.land2, '#8a6a3a', 2], ['SWZ', K.land2, '#8a6a3a', 2]]); c.restore(); }
  const [sx, sy] = z2s(zx, zy), ss = zs / RZ;
  if (kx > 0) { c.save(); c.globalAlpha = kx; drawMap(St, ss, sx, sy, [['ZAF', K.land, '#8a6a3a', 2.5]]); c.restore(); }
  let [x, y] = atMap(520, 480, zs, zx, zy); tag('Sudafrica', x, y, pop(t, T.sud - .2, .45) * (1 - io(seg(t, 1.0, 1.35))), true, 38);
  [x, y] = mapAt(St, 'capetown', ss, sx, sy); pin(x, y, pop(t, T.cap - .35, .45), K.bronze); tag('Città del Capo', x - 30, y - 100, pop(t, T.cap - .3, .45), false, 32);
  [x, y] = mapAt(St, 'stellenbosch', ss, sx, sy); pin(x, y, pop(t, T.ste - .45, .45)); tag('Stellenbosch', x + 20, y - 100, pop(t, T.ste - .35, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shFounded(t) { sea(false); if (!SM) return; const M = SM.st, cx = 400, cy = 420, s = .8; drawMap(M, s, cx, cy, [['ZAF', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = mapAt(M, 'stellenbosch', s, cx, cy); townIcon(x + 120, y + 40, .9, pop(t, S.founded + .1, .45)); pin(x, y, 1); tag('Stellenbosch', x + 20, y - 100, 1, true, 40); numDisc(x - 92, y - 40, '2', pop(t, T.sec - .3, .45));
  [x, y] = mapAt(M, 'constantia', s, cx, cy); pin(x, y, pop(t, T.con - .45, .45), K.bronze); tag('Constantia', x + 10, y + 60, pop(t, T.con - .35, .45), false, 32); numDisc(x - 92, y - 40, '1', pop(t, T.con - .2, .45));
  vignette(); calendarPage(540, 380, .55, pop(t, T.y79 - .35, .45), '1679', 'fondata'); tag(TX.founded, 540, 1460, pop(t, T.con + .1, .45), true, 28); }
function shSize(t) { bgPaper(t, .12); rowsField(1170, 1440, pop(t, S.size + .05, .45));
  const kn = pop(t, T.ha - .3, .45); if (kn > 0) { c.save(); c.translate(540, 470); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 11.500', 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('ettari di vigne', 540, 600, pop(t, T.ha + .1, .45), false, 36);
  pie(540, 890, 170, .13 * io(seg(t, T.p13 - .5, T.p13 + .05)), pop(t, T.p13 - .7, .45), K.wine); tag('più del 13% del Sudafrica', 540, 1100, pop(t, T.p13 - .1, .45), true, 34); }
function shMountains(t) { massif(t, io(seg(t, S.mountains + .05, T.sim - .2)), false); const ka = pop(t, T.sal - .2, .45); arrowLine(230, 1120, 400, 880, ka, '#fffaf0', 22); arrowLine(230, 1120, 400, 880, ka, K.wine, 12);
  tag('Simonsberg', 640, 370, pop(t, T.sim - .35, .45), true, 40); }
function shBay(t) { sea(false); if (!SM) return; const M = SM.st, cx = 520, cy = 500, s = .85; drawMap(M, s, cx, cy, [['ZAF', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = mapAt(M, 'stellenbosch', s, cx, cy); pin(x, y, 1); tag('Stellenbosch', x + 20, y - 100, 1, true, 36);
  const [bx, by] = mapAt(M, 'falsebay', s, cx, cy); breeze(t, io(seg(t, T.bre - .4, T.bre + .5)), bx - 20, by - 30, x - 10, y + 50);
  tag('False Bay', bx, by + 40, pop(t, T.fal - .25, .45), true, 38); tag('brezza fresca', 840, 900, pop(t, T.bre + .1, .45), false, 32);
  vignette(); const ks = pop(t, S.bay + .05, .45); if (ks > 0) { c.save(); c.translate(190, 330); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  tag('estate', 190, 450, pop(t, T.est - .1, .45), true, 32); compassN(920, 380, pop(t, T.sud2 - .3, .45)); tag(TX.bay, 540, 1460, pop(t, T.mar - .2, .45), true, 30); }
function shSoils(t) { bgPaper(t, .12); soilCut(540, 400, pop(t, S.soils + .05, .45));
  soilBox(290, 760, pop(t, T.gra - .3, .45), 'granito', 'granito'); soilBox(790, 760, pop(t, T.sci - .3, .45), 'scisto', 'scisto'); soilBox(540, 1130, pop(t, T.arg - .3, .45), 'argilla', 'argilla'); }
function shCab(t) { bgPaper(t, .12); laurel(540, 760, .95, pop(t, S.cab + .05, .45)); grapes(540, 720, 1.25 * Math.min(1.05, pop(t, S.cab + .1, .45)), CAB, .03, 5);
  tag('Cabernet Sauvignon', 540, 1050, pop(t, T.cab - .3, .45), true, 44); const kg = pop(t, T.cab, .45); if (kg > 0) { c.save(); c.translate(540, 1290); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .62, RED[0], RED[1], .55, t); c.restore(); } }
function shPay(t) { nightCape(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.founded - .05, shFounded, 0, 0], [S.size - .05, shSize, 0, 1], [S.mountains - .05, shMountains, 0, 0], [S.bay - .05, shBay, 0, 0], [S.soils - .05, shSoils, 0, 1],
  [S.cab - .05, shCab, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
