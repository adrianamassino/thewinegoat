/* Reel "Collio and Brda: the hills divided in two" (Dec 2026) — uses kit.js, uses art.js. One cross-border area of hills, Collio in Italy and
   Brda in Slovenia, and both names mean "hills" (Jancis Robinson: Brda, land of a thousand terraces); after the Second World War most of the
   region went to Yugoslavia, and today about 60% of its territory is in Slovenia (Wikipedia: Gorizia Hills); the soil is flysch, alternating
   layers of marl and sandstone, called ponca in Friulian and opoka in Slovenian, formed in the Eocene in a shallow sea (winewithseth: ponca
   flysch; flysch soils of Brda); steep slopes, terraced since Roman times (Jancis Robinson); the Julian Alps shelter the hills from cold northern
   winds and the Adriatic brings mild air (winewithseth: ponca flysch; Goriška Brda); mostly white wines: Ribolla Gialla, Friulano, Malvasia
   (Wikipedia: Gorizia Hills). Maps from Natural Earth (public domain): the border from the admin-1 units (Friuli-Venezia Giulia, Goriška), Brda
   from its municipality, the Collio drawn by hand (approximate); no people, no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'meaning', 'border', 'ponca', 'sea', 'terraces', 'climate', 'whites', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/brdamap.js']]);
let BD = null; KIT.after = () => { BD = mapP(window.BRDAMAP); };
const T = {
  due: wordT(LI('hook'), 'due', .35), ita: wordT(LI('hook'), 'italia', .6), col: wordT(LI('hook'), 'collio', .7), slo: wordT(LI('hook'), 'slovenia', .85), brd: wordT(LI('hook'), 'brda', .97),
  dir: wordT(LI('meaning'), 'dire', .5), hil: wordT(LI('meaning'), 'colline', .9),
  gue: wordT(LI('border'), 'guerra', .2), con: wordT(LI('border'), 'confine', .4), div: wordT(LI('border'), 'divise', .5), p60: wordT(LI('border'), '60', .7), slo2: wordT(LI('border'), 'slovenia', .95),
  str: wordT(LI('ponca'), 'strati', .2), mar: wordT(LI('ponca'), 'marna', .3), are: wordT(LI('ponca'), 'arenaria', .42), pon: wordT(LI('ponca'), 'ponca', .7), opo: wordT(LI('ponca'), 'opoka', .95),
  dec: wordT(LI('sea'), 'decine', .25), fon: wordT(LI('sea'), 'fondo', .65), mare: wordT(LI('sea'), 'mare', .8),
  rip: wordT(LI('terraces'), 'ripidi', .2), sec: wordT(LI('terraces'), 'secoli', .5), ter: wordT(LI('terraces'), 'terrazze', .95),
  alp: wordT(LI('climate'), 'alpi', .1), fre: wordT(LI('climate'), 'freddo', .45), sud: wordT(LI('climate'), 'sud', .55), mit: wordT(LI('climate'), 'mite', .8), adr: wordT(LI('climate'), 'delladriatico', .95),
  bia: wordT(LI('whites'), 'bianchi', .35), rib: wordT(LI('whites'), 'ribolla', .55), fri: wordT(LI('whites'), 'friulano', .75), mal: wordT(LI('whites'), 'malvasia', .95),
  p2: wordT(LI('pay'), 'una', .55),
};
const ITC = '#ecd6a4', SIC = '#d9dcb4', RIB = ['#f2f0c0', '#cfc870'], FRI = ['#eee2a0', '#c8b050'], MAL = ['#f0d890', '#c89a3a'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function twoLands(M, s, cx, cy, extra) {   // Italy and Slovenia; near the hills the border comes from the admin-1 units (more precise than the country outlines)
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ITA', ITC, '#6a4518', 2], ['SVN', SIC, '#6a4518', 2], ['ITA:Friuli-Venezia Giulia', ITC, 'rgba(0,0,0,0)', 0], ['SVN:Goriška', SIC, 'rgba(0,0,0,0)', 0], ...(extra || [])]); }
function borderLine(M, s, cx, cy, k, w = 7) { if (k <= 0) return; c.save(); cam(cx, cy, s); c.clip(M.P['ITA:Friuli-Venezia Giulia']); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#7a1a30'; c.lineWidth = 2 * w / s; c.setLineDash([16 / s, 10 / s]); c.stroke(M.P['SVN:Goriška']); c.setLineDash([]); c.restore(); }
function collioTint(M, s, cx, cy, k) { if (k <= 0) return; c.save(); cam(cx, cy, s); c.clip(M.P['ITA:Friuli-Venezia Giulia']); c.fillStyle = `rgba(184,134,43,${.55 * Math.min(1, k)})`; c.fill(M.P.collio); c.restore(); }
function brdaTint(M, s, cx, cy, k) { if (k <= 0) return; c.save(); cam(cx, cy, s); c.fillStyle = `rgba(140,42,79,${.5 * Math.min(1, k)})`; c.fill(M.P['SVN/Brda']); c.restore(); }
function softHills(x, y, w, k, dark) {   // three soft rolling hills with rows of vines
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); [[-w * .3, 0, w * .42, 200, dark ? '#1a2216' : '#9ab06e'], [w * .25, 20, w * .4, 170, dark ? '#141c12' : '#86a05c'], [-w * .02, 70, w * .55, 150, dark ? '#0e140c' : '#748e4c']].forEach(([dx, dy, rx, ry, col]) => {
    c.fillStyle = col; c.beginPath(); c.ellipse(x + dx, y + dy + ry, rx, ry, 0, Math.PI, 0); c.fill(); c.save(); c.beginPath(); c.ellipse(x + dx, y + dy + ry, rx, ry, 0, Math.PI, 0); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.5)' : 'rgba(60,80,30,.55)'; c.lineWidth = 6; c.setLineDash([8, 12]);
    for (let i = 1; i < 6; i++) { c.beginPath(); c.ellipse(x + dx, y + dy + ry + i * 22, rx, ry, 0, Math.PI, 0); c.stroke(); } c.setLineDash([]); c.restore(); }); c.restore(); }
const LAY = ['#a3b0b4', '#d9b878', '#8e9ca2', '#e2c486', '#9aa6aa', '#d4b070', '#a8b4b8'];
function soilBlock(x, y, w, h, k, t) {   // a cut through the hill: alternating grey marl and sandy sandstone, vines on top
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = LAY[0]; rr(x - w / 2, y - h / 2, w, h, 26); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(x - w / 2, y - h / 2, w, h, 26); c.clip();
  const n = LAY.length, lh = h / n; for (let i = 0; i < n; i++) { c.fillStyle = LAY[i]; c.beginPath(); c.moveTo(x - w / 2, y - h / 2 + i * lh); for (let j = 0; j <= 20; j++) c.lineTo(x - w / 2 + j * w / 20, y - h / 2 + i * lh + Math.sin(j * .9 + i) * 7); c.lineTo(x + w / 2, y + h / 2); c.lineTo(x - w / 2, y + h / 2); c.closePath(); c.fill();
    if (i % 2) { c.fillStyle = 'rgba(120,90,40,.35)'; for (let q = 0; q < 26; q++) { c.beginPath(); c.arc(x - w / 2 + rnd(i * 40 + q) * w, y - h / 2 + i * lh + 10 + rnd(i * 40 + q + 1) * (lh - 14), 3, 0, 7); c.fill(); } } }
  c.restore(); c.fillStyle = '#6a8a3a'; c.fillRect(x - w / 2, y - h / 2 - 16, w, 18); for (let i = 0; i < 6; i++) { const vx = x - w / 2 + 50 + i * (w - 100) / 5; c.strokeStyle = '#6a4a2a'; c.lineWidth = 7; c.beginPath(); c.moveTo(vx, y - h / 2 - 10); c.lineTo(vx, y - h / 2 - 80); c.stroke(); vineLeaf(vx, y - h / 2 - 96, .5, 0, Math.sin(t + i) * .1); }
  c.restore(); }
function seaBed(t, k) {   // an ancient shallow sea: light from above, grains sinking and settling in layers
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd0d8'); g.addColorStop(.6, '#3f8fa4'); g.addColorStop(1, '#245a6c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .18; c.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { const x = 120 + i * 220 + Math.sin(t * .5 + i) * 30; c.beginPath(); c.moveTo(x - 30, 0); c.lineTo(x + 30, 0); c.lineTo(x + 140, 1300); c.lineTo(x + 40, 1300); c.closePath(); c.fill(); } c.restore();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 0; x <= W; x += 30) { const yy = 60 + i * 26 + Math.sin(x * .02 + t * 1.5 + i) * 8; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
  const top = 1420 - 300 * k; for (let i = 0; i < 6; i++) { const y0 = lerp(1420, top, i / 6), y1 = lerp(1420, top, (i + 1) / 6); c.fillStyle = LAY[i % LAY.length]; c.beginPath(); c.moveTo(0, y0); for (let x = 0; x <= W; x += 40) c.lineTo(x, y1 + Math.sin(x * .012 + i) * 6); c.lineTo(W, y0); c.closePath(); c.fill(); }
  c.fillStyle = LAY[1]; c.fillRect(0, 1418, W, H - 1418); for (let i = 0; i < 70; i++) { const x = rnd(i) * W, y = ((t * (40 + rnd(i + 5) * 40) + rnd(i + 9) * 1400) % 1400); if (y > top) continue; c.fillStyle = i % 2 ? 'rgba(220,200,150,.8)' : 'rgba(170,180,186,.8)'; c.beginPath(); c.arc(x, y, 4 + rnd(i + 2) * 4, 0, 7); c.fill(); } }
function terraceHill(t, k) {   // a steep slope cut into terraces, a row of vines on each step
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdce4'); g.addColorStop(.6, '#efe6d2'); c.fillStyle = g; c.fillRect(0, 0, W, H); const n = 9;
  for (let i = 0; i < n; i++) { const kk = io(seg(k * n, i * .6, i * .6 + 1.6)); if (kk <= 0) continue; const x0 = -40 + i * 125, y0 = 520 + i * 118, x1 = x0 + 125;
    c.save(); c.globalAlpha = kk; c.fillStyle = i % 2 ? '#b8a27a' : '#c4ae84'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 + 40, y0); c.lineTo(x1 + 40, H); c.lineTo(x0, H); c.closePath(); c.fill(); c.fillStyle = '#8a7a5a'; c.fillRect(x1, y0, 40, H - y0);
    c.fillStyle = '#7a9a4a'; c.fillRect(x0, y0 - 10, x1 - x0 + 40, 14); for (let v = 0; v < 3; v++) { const vx = x0 + 24 + v * 36; c.strokeStyle = '#5a4026'; c.lineWidth = 5; c.beginPath(); c.moveTo(vx, y0 - 6); c.lineTo(vx, y0 - 56); c.stroke(); c.fillStyle = v % 2 ? '#5e8a32' : '#6e9a3c'; c.beginPath(); c.arc(vx, y0 - 66, 20, 0, 7); c.fill(); }
    c.restore(); } }
function windDown(x, y, len, k, t, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const xx = x + (i - 1) * 70, off = ((t * 80 + i * 30) % 40);
  c.beginPath(); c.moveTo(xx, y + off); c.bezierCurveTo(xx - 20, y + len * .4 + off, xx + 20, y + len * .7 + off, xx, y + len + off); c.stroke(); c.beginPath(); c.moveTo(xx - 16, y + len + off - 22); c.lineTo(xx, y + len + off); c.lineTo(xx + 16, y + len + off - 22); c.stroke(); } c.restore(); }
function windUp(x, y, len, k, t, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const xx = x + (i - 1) * 70, off = -((t * 80 + i * 30) % 40);
  c.beginPath(); c.moveTo(xx, y + off); c.bezierCurveTo(xx + 20, y - len * .4 + off, xx - 20, y - len * .7 + off, xx, y - len + off); c.stroke(); c.beginPath(); c.moveTo(xx - 16, y - len + off + 22); c.lineTo(xx, y - len + off); c.lineTo(xx + 16, y - len + off + 22); c.stroke(); } c.restore(); }
function donut60(x, y, r, k) { if (k <= 0) return; disc(x, y, r + 60, { bg: '#fbf6e8', ring: K.goldL }); c.save(); c.lineWidth = 46; c.strokeStyle = ITC; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = 'rgba(140,42,79,.85)';
  c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + .6 * Math.min(1, k) * Math.PI * 2); c.stroke(); c.restore(); bigNum('60%', x, y, 52, k); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BD) return; const M = BD.eu, [hx, hy] = M.pt.hills, [cx, cy, s] = camEase([[0, ...M.pt.cam0, 2.1], [T.due - .3, hx, hy + 3.6, 5.72], [T.col - .5, hx, hy + 2.4, 14.3]], t);
  twoLands(M, s, cx, cy); collioTint(M, s, cx, cy, io(seg(t, T.col - .3, T.col + .3))); brdaTint(M, s, cx, cy, io(seg(t, T.brd - .4, T.brd + .2))); borderLine(M, s, cx, cy, io(seg(t, T.due - .5, T.due + .3)), 5);
  let [x, y] = atMap(hx, hy, s, cx, cy); const kz = io(seg(t, T.due - .3, T.due + .8));
  tag('Italia', lerp(320, x - 270, kz), lerp(1060, y + 330, kz), pop(t, T.ita - .25, .45), false, 40); tag('Slovenia', lerp(760, x + 250, kz), lerp(720, y - 330, kz), pop(t, T.slo - .25, .45), false, 40);
  [x, y] = mapAt(M, 'collio', s, cx, cy); tag('Collio', x - 170, y + 150, pop(t, T.col - .2, .45), true, 46); [x, y] = mapAt(M, 'brda', s, cx, cy); tag('Brda', x + 170, y - 150, pop(t, T.brd - .25, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shMeaning(t) { bgPaper(t, .12); softHills(540, 980, 900, pop(t, S.meaning + .02, .45), false); tag('Collio', 280, 640, pop(t, S.meaning + .08, .45), true, 44); tag('Brda', 800, 640, pop(t, S.meaning + .15, .45), true, 44);
  const ka = io(seg(t, T.dir - .3, T.dir + .4)); arrowLine(330, 700, 470, 1010, ka, K.gold, 9); arrowLine(750, 700, 610, 1010, ka, K.gold, 9);
  bigCard(540, 1300, 560, 170, pop(t, T.hil - .4, .45), K.wine); bigNum('= «colline»', 540, 1300, 80, pop(t, T.hil - .35, .45), K.foam); }
function shBorder(t) { sea(false); if (!BD) return; const M = BD.zm, s = 2.35, cx = 505, cy = 455; twoLands(M, s, cx, cy); collioTint(M, s, cx, cy, 1); brdaTint(M, s, cx, cy, 1);
  borderLine(M, s, cx, cy, io(seg(t, T.con - .4, T.div + .2)), 8); let [x, y] = mapAt(M, 'collio', s, cx, cy); tag('Italia', x - 250, y + 300, pop(t, S.border + .05, .45), false, 36); [x, y] = mapAt(M, 'brda', s, cx, cy); tag('Slovenia', x + 260, y - 300, pop(t, S.border + .12, .45), false, 36);
  tag('dopo la Seconda guerra mondiale', 540, 420, pop(t, T.gue - .3, .45), false, 30); donut60(830, 1250, 92, io(seg(t, T.p60 - .4, T.p60 + .5))); tag('in Slovenia', 830, 1450, pop(t, T.slo2 - .3, .45), true, 30); vignette(); }
function shPonca(t) { bgPaper(t, .12); soilBlock(540, 900, 820, 560, pop(t, S.ponca + .02, .45), t);
  tag('marna', 250, 1250, pop(t, T.mar - .2, .45), false, 34); arrowLine(250, 1215, 280, 1110, pop(t, T.mar - .1, .4), K.ink, 6); tag('arenaria', 800, 1250, pop(t, T.are - .2, .45), false, 34); arrowLine(800, 1215, 760, 1030, pop(t, T.are - .1, .4), K.ink, 6);
  tag('ponca', 300, 370, pop(t, T.pon - .25, .45), true, 44); tag('in friulano', 300, 450, pop(t, T.pon - .15, .45), false, 28); tag('opoka', 780, 370, pop(t, T.opo - .25, .45), true, 44); tag('in sloveno', 780, 450, pop(t, T.opo - .15, .45), false, 28); }
function shSea(t) { seaBed(t, io(seg(t, S.sea, S.sea + 4.2))); tag('decine di milioni di anni fa', 540, 420, pop(t, T.dec - .25, .45), true, 32); tag('un mare poco profondo', 540, 560, pop(t, T.mare - .3, .45), false, 32); }
function shTerraces(t) { terraceHill(t, io(seg(t, S.terraces - .7, S.terraces + 2.2))); const kr = pop(t, T.rip - .3, .45); if (kr > 0) { c.save(); c.globalAlpha = Math.min(1, kr); c.strokeStyle = K.wine; c.lineWidth = 8; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(40, 500); c.lineTo(1080, 1560); c.stroke(); c.setLineDash([]); c.restore(); }
  tag('ripidi', 700, 760, kr, true, 38); tag('da secoli', 300, 420, pop(t, T.sec - .3, .45), false, 34); tag('terrazze', 760, 1440, pop(t, T.ter - .35, .45), true, 40); }
function shClimate(t) { sea(false); if (!BD) return; const M = BD.eu, [hx, hy] = M.pt.hills, s = 5.04, cx = hx, cy = hy + 6; twoLands(M, s, cx, cy); collioTint(M, s, cx, cy, 1); brdaTint(M, s, cx, cy, 1);
  let [x, y] = mapAt(M, 'alps', s, cx, cy); const km = pop(t, T.alp - .3, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); mountains(x - 60, y + 60, 1.6, true); c.restore(); } tag('Alpi Giulie', x + 40, y + 120, pop(t, T.alp - .1, .45), true, 34);
  windDown(x + 10, 260, 170, pop(t, T.fre - .5, .45), t, '#5f8fb0'); tag('vento freddo', 250, 330, pop(t, T.fre - .3, .45), false, 30); crossX(x + 10, 520, 40, pop(t, T.fre + .1, .4));
  const [hxs, hys] = atMap(hx, hy, s, cx, cy); [x, y] = mapAt(M, 'gulf', s, cx, cy); windUp(x, y + 120, 170, pop(t, T.mit - .5, .45), t, '#e0902a'); tag('Adriatico', x, y + 220, pop(t, T.adr - .3, .45), true, 34); tag('aria mite', x + 290, y + 40, pop(t, T.mit - .3, .45), false, 30);
  pin(hxs, hys, pop(t, S.climate + .05, .45)); vignette(); }
function shWhites(t) { bgPaper(t, .12); [[230, RIB, 'Ribolla Gialla', T.rib], [540, FRI, 'Friulano', T.fri], [850, MAL, 'Malvasia', T.mal]].forEach(([x, col, nm, tt], i) => { const k = pop(t, i ? tt - .45 : S.whites - .05, .4);
  if (k > 0) { disc(x, 940, 150 * Math.min(1.05, k), { bg: '#f6ecd0', ring: K.gold }); c.save(); c.translate(x, 1010); const z = Math.min(1.05, k); c.scale(z, z); glass(0, 0, .72, col[0], col[1], .5, t); c.restore(); } tag(nm, x, 1150, pop(t, tt - .25, .45), true, 30); });
  tag('vini bianchi', 540, 430, pop(t, Math.min(T.bia - .3, S.whites - .05), .4), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(250, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  softHills(540, 960, 1200, 1, true); c.fillStyle = '#0a0e0a'; c.fillRect(0, 1270, W, H - 1270); c.save(); c.strokeStyle = 'rgba(243,212,136,.55)'; c.lineWidth = 6; c.setLineDash([22, 16]); c.beginPath(); c.moveTo(520, 760); c.bezierCurveTo(600, 980, 480, 1160, 560, 1700); c.stroke(); c.setLineDash([]); c.restore();
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(780, 1290, .85, RIB[0], RIB[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.meaning - .05, shMeaning, 0, 1], [S.border - .05, shBorder, 0, 0], [S.ponca - .05, shPonca, 0, 1], [S.sea - .05, shSea, 1, 0], [S.terraces - .05, shTerraces, 0, 0],
  [S.climate - .05, shClimate, 0, 0], [S.whites - .05, shWhites, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
