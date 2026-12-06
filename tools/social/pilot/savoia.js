/* Reel "Savoie: vines on the landslide of 1248" (Dec 2026) — uses kit.js, uses art.js. In November 1248 (24–25 November) part of Mont Granier
   collapsed into the valley and destroyed five villages (Wikipedia: Mont Granier); today the vineyards of Apremont grow on the debris (Decanter:
   Forgotten France, the wines born on the fallen mountain of Apremont); Jacquère is about 40% of the vineyard; about 2,000 ha, about 70% white
   wine; Altesse (white) and Mondeuse (red) are local grapes; Roussanne is called Bergeron locally (at Chignin, Francin, Montmélian); soils mostly limestone scree and glacial
   moraine (winewithseth: Savoie; Dec 2026). Maps from Natural Earth (public domain); the collapse is a drawing; no people, no emblems, no flags,
   no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'vines', 'jacquere', 'size', 'local', 'bergeron', 'soils', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/savoiamap.js']]);
let SV = null; KIT.after = () => { SV = mapP(window.SAVOIAMAP); };
const T = {
  nov: wordT(LI('hook'), 'novembre', .08), y48: wordT(LI('hook'), '1248', .15), gra: wordT(LI('hook'), 'granier', .45), cro: wordT(LI('hook'), 'crollò', .55), cin: wordT(LI('hook'), 'cinque', .85), vil: wordT(LI('hook'), 'villaggi', .95),
  det: wordT(LI('vines'), 'detriti', .35), vig: wordT(LI('vines'), 'vigne', .7), apr: wordT(LI('vines'), 'apremont', .95),
  jac: wordT(LI('jacquere'), 'jacquère', .6), p40: wordT(LI('jacquere'), '40', .85),
  ha: wordT(LI('size'), '2000', .35), p70: wordT(LI('size'), '70', .75), bia: wordT(LI('size'), 'bianco', .97),
  alt: wordT(LI('local'), 'laltesse', .4), mon: wordT(LI('local'), 'mondeuse', .8),
  chi: wordT(LI('bergeron'), 'qui', .15), rou: wordT(LI('bergeron'), 'roussanne', .45), ber: wordT(LI('bergeron'), 'bergeron', .95),
  cal: wordT(LI('soils'), 'calcarei', .55), mor: wordT(LI('soils'), 'morene', .75), ghi: wordT(LI('soils'), 'ghiacciai', .95),
  p2: wordT(LI('pay'), 'vini', .5),
};
const JAC = ['#e4eaa8', '#a8b050'], ALT = ['#f0dc90', '#c0a040'], MON = ['#3a1a4a', '#140618'], ROU = ['#f0d080', '#c09030'], WHITE = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function sky(dark) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, dark ? '#0d1322' : '#cfdce8'); g.addColorStop(1, dark ? '#22304a' : '#f0ecdf'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function cliff(dark, scar) {   // the mountain: a tall limestone wall on the right, its top flat; after the fall, a pale scar
  c.fillStyle = dark ? '#16161c' : '#b8b4a6'; c.beginPath(); c.moveTo(1100, 1250); c.lineTo(560, 1250); c.lineTo(600, 1000); c.lineTo(650, 760); c.lineTo(700, 560); c.lineTo(1100, 520); c.closePath(); c.fill();
  if (!dark) { c.strokeStyle = 'rgba(120,116,104,.6)'; c.lineWidth = 5; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(720 + i * 40, 560 - i * 3); c.lineTo(690 + i * 46, 1250); c.stroke(); } }
  if (scar > 0) { c.save(); c.globalAlpha = Math.min(1, scar); c.fillStyle = dark ? '#22222a' : '#e8e4d8'; c.beginPath(); c.moveTo(650, 760); c.lineTo(700, 560); c.lineTo(860, 545); c.lineTo(820, 820); c.lineTo(700, 980); c.closePath(); c.fill(); c.restore(); } }
function houses(k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); [[120, 1300], [230, 1330], [340, 1290], [450, 1340], [560, 1300]].forEach(([x, y]) => { c.fillStyle = '#f2e8d6'; c.fillRect(x - 34, y - 46, 68, 46); c.fillStyle = '#a8503a'; c.beginPath(); c.moveTo(x - 44, y - 46); c.lineTo(x, y - 82); c.lineTo(x + 44, y - 46); c.closePath(); c.fill(); }); c.restore(); }
function rubble(k, vines, dark) {   // the heaps of fallen rock across the valley; later, rows of vines on them
  if (k <= 0) return; const hs = [[60, 230], [250, 200], [430, 240], [610, 190], [800, 220], [980, 200]];
  hs.forEach(([x, w], i) => { const hh = (90 + (i % 3) * 30) * Math.min(1, k); c.fillStyle = dark ? '#1a1a1e' : (i % 2 ? '#c8c2b0' : '#bcb6a2'); c.beginPath(); c.ellipse(x, 1380, w, hh, 0, Math.PI, 0); c.fill();
    if (!dark) for (let j = 0; j < 10; j++) { c.fillStyle = 'rgba(110,104,90,.55)'; const a = Math.PI + rnd(i * 13 + j) * Math.PI, rr2 = rnd(j + i) * .85; c.beginPath(); c.arc(x + Math.cos(a) * w * rr2, 1380 + Math.sin(a) * hh * rr2, 7 + rnd(j) * 6, 0, 7); c.fill(); }
    if (vines > 0) { c.save(); c.beginPath(); c.ellipse(x, 1380, w, hh, 0, Math.PI, 0); c.clip(); c.strokeStyle = dark ? '#0a120a' : '#4f7a2a'; c.lineWidth = 11; c.lineCap = 'round'; c.setLineDash([9, 14]); c.globalAlpha = Math.min(1, vines);
      for (let r = 0; r < 5; r++) { c.beginPath(); c.moveTo(x - w, 1380 - r * hh * .2 - 6); c.lineTo(x + w, 1380 - r * hh * .2 - 6); c.stroke(); } c.setLineDash([]); c.restore(); } });
  c.fillStyle = dark ? '#121410' : '#9aa878'; c.fillRect(0, 1378, W, H - 1378); }
function fallingRock(k) { if (k <= 0 || k >= 1) return; const x = lerp(760, 380, k), y = lerp(700, 1220, k * k); c.save(); c.translate(x, y); c.rotate(-k * 1.2); c.fillStyle = '#c8c4b6'; c.beginPath(); c.moveTo(-110, -90); c.lineTo(90, -120); c.lineTo(140, 40); c.lineTo(-20, 130); c.lineTo(-130, 40); c.closePath(); c.fill(); c.restore();
  for (let i = 0; i < 14; i++) { const a = rnd(i) * 6.28, d = 80 + rnd(i + 3) * 200 * k; c.fillStyle = `rgba(200,196,182,${.7 * (1 - k)})`; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 14 + rnd(i) * 20, 0, 7); c.fill(); } }
function donutP(x, y, r, v, k, col, txtS) { if (k <= 0) return; c.save(); c.lineWidth = 44; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = col; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + v * Math.min(1, k) * Math.PI * 2); c.stroke(); c.restore(); bigNum(txtS, x, y, 58, k); }
function scree(x, y, w, h, k, moraine) {   // a slice of ground: angular limestone stones, or rounded glacial pebbles of many colours
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = moraine ? '#a89a84' : '#d8d2c0'; rr(x - w / 2, y - h / 2, w, h, 26); c.fill(); c.save(); rr(x - w / 2, y - h / 2, w, h, 26); c.clip();
  for (let i = 0; i < 34; i++) { const px = x - w / 2 + rnd(i * 5 + (moraine ? 7 : 1)) * w, py = y - h / 2 + rnd(i * 5 + (moraine ? 9 : 3)) * h, r = 14 + rnd(i) * 22;
    if (moraine) { c.fillStyle = ['#7a7a84', '#c8b89a', '#5a6a5a', '#e0d8c8', '#9a6a5a'][i % 5]; c.beginPath(); c.ellipse(px, py, r, r * .75, rnd(i + 2) * 3, 0, 7); c.fill(); }
    else { c.fillStyle = i % 2 ? '#f4f0e6' : '#bcb6a4'; c.beginPath(); c.moveTo(px - r, py + r * .4); c.lineTo(px - r * .3, py - r * .8); c.lineTo(px + r, py - r * .3); c.lineTo(px + r * .5, py + r * .7); c.closePath(); c.fill(); } }
  c.restore(); c.restore(); }
function glacier(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a8a96'; c.beginPath(); c.moveTo(-220, 120); c.lineTo(-60, -140); c.lineTo(40, -60); c.lineTo(130, -170); c.lineTo(240, 120); c.closePath(); c.fill();
  c.fillStyle = '#e8f2f8'; c.beginPath(); c.moveTo(-90, -100); c.lineTo(-60, -140); c.lineTo(40, -60); c.lineTo(130, -170); c.lineTo(170, -90); c.quadraticCurveTo(60, 40, 0, 120); c.quadraticCurveTo(-40, 20, -90, -100); c.closePath(); c.fill(); c.strokeStyle = '#9ac0d8'; c.lineWidth = 5; c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sky(false); const kc = io(seg(t, T.cro - .2, T.cro + 1.3)); cliff(false, kc); houses(1 - io(seg(t, T.cro + .6, T.cro + 1.4))); rubble(io(seg(t, T.cro + .5, T.cro + 1.5)), 0, false); fallingRock(kc);
  calendarPage(220, 760, .42, pop(t, T.y48 - .35, .45), '1248', 'novembre'); tag('Mont Granier', 860, 640, pop(t, T.gra - .2, .45), true, 40); tag('5 villaggi distrutti', 380, 1450, pop(t, T.cin - .3, .45), false, 32);
  fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shVines(t) { sky(false); cliff(false, 1); rubble(1, io(seg(t, S.vines + .1, T.vig + .4)), false); tag('su quei detriti', 380, 900, pop(t, T.det - .2, .45), false, 34); tag('Apremont', 540, 1160, pop(t, T.apr - .25, .45), true, 46); }
function shJacquere(t) { bgPaper(t, .12); const kd = pop(t, S.jacquere + .03, .45); if (kd > 0) disc(330, 820, 260 * Math.min(kd, 1.05), { bg: '#eef0cc', ring: '#a8b050' });
  grapes(330, 820, 1.05 * Math.min(1.05, pop(t, S.jacquere + .1, .45)), JAC, -.04, 3); tag('Jacquère', 330, 1130, pop(t, T.jac - .2, .45), true, 44); tag('l’uva più coltivata', 540, 420, pop(t, S.jacquere + .25, .45), false, 34);
  donutP(800, 820, 150, .4, io(seg(t, T.p40 - .5, T.p40 + .4)), '#a8b050', '≈ 40%'); tag('delle vigne', 800, 1030, pop(t, T.p40 - .1, .45), false, 30); }
function shSize(t) { sea(false); if (!SV) return; const M = SV.sv, [mx, my] = M.pt.mid, s = 1.3, cx = mx, cy = my;
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#8a6a3a', 2], ['ITA', K.land2, '#8a6a3a', 2], ['FRA', '#ecd6a4', '#6a4518', 3], ['FRA/Savoie', 'rgba(140,42,79,.35)', 'rgba(94,18,48,.9)', 3], ['FRA/Haute-Savoie', 'rgba(140,42,79,.35)', 'rgba(94,18,48,.9)', 3],
    ['lake:Lake Geneva', '#8fc0dc', '#5f8fb0', 2], ['lake:Lac du Bourget', '#8fc0dc', '#5f8fb0', 2], ["lake:Lac d' Annecy", '#8fc0dc', '#5f8fb0', 2]]);
  bigCard(540, 520, 760, 200, pop(t, S.size + .02, .45), K.wine); bigNum('≈ 2.000 ettari', 540, 520, 88, pop(t, Math.min(T.ha - .35, S.size + .1), .45), K.foam);
  if (pop(t, T.p70 - .5, .45) > 0) { disc(820, 1280, 170 * Math.min(1.05, pop(t, T.p70 - .5, .45)), { bg: '#f6ecd4', ring: K.gold }); glass(820, 1310, .6, WHITE[0], WHITE[1], .5, t); } tag('≈ 70% bianco', 820, 1470, pop(t, T.p70 - .2, .45), true, 34); vignette(); }
function shLocal(t) { bgPaper(t, .12); const kd = pop(t, S.local + .03, .45); if (kd > 0) disc(300, 820, 230 * Math.min(kd, 1.05), { bg: '#f3e6b0', ring: '#c0a040' });
  grapes(300, 820, .95 * Math.min(1.05, pop(t, S.local + .1, .45)), ALT, -.04, 2); tag('Altesse', 300, 1110, pop(t, T.alt - .2, .45), true, 40); tag('bianchi', 300, 1200, pop(t, T.alt + .2, .45), false, 30);
  grapes(780, 820, .95 * Math.min(1.05, pop(t, T.mon - .45, .45)), MON, .04, 3); tag('Mondeuse', 780, 1110, pop(t, T.mon - .2, .45), true, 40); tag('rossi', 780, 1200, pop(t, T.mon + .2, .45), false, 30); tag('uve locali', 540, 420, pop(t, S.local + .2, .45), false, 34); }
function shBergeron(t) { bgPaper(t, .12); const kd = pop(t, S.bergeron + .03, .45); if (kd > 0) disc(540, 800, 260 * Math.min(kd, 1.05), { bg: '#f6e2b0', ring: '#c09030' }); grapes(540, 800, 1.05 * Math.min(1.05, pop(t, S.bergeron + .1, .45)), ROU, .04, 5);
  const km = io(seg(t, T.ber - .4, T.ber + .2)); tag('Roussanne', 540 - 230 * km, 1150, pop(t, T.rou - .2, .45), false, 40); arrowLine(410, 1250, 670, 1250, km, K.gold, 9); tag('Bergeron', 540 + 230 * km, 1150 + 200 * km, pop(t, T.ber - .3, .45), true, 44);
  tag('il nome locale', 540, 420, pop(t, T.ber - .2, .45), false, 34); }
function shSoils(t) { bgPaper(t, .12); glacier(780, 560, .8, pop(t, T.ghi - .6, .45)); scree(300, 900, 460, 300, pop(t, S.soils + .03, .45), false); tag('detriti calcarei', 300, 1100, pop(t, T.cal - .2, .45), true, 32);
  scree(760, 1050, 460, 300, pop(t, T.mor - .45, .45), true); tag('morene dei ghiacciai', 760, 1250, pop(t, T.mor - .2, .45), true, 32); tag('i suoli', 540, 420, pop(t, S.soils + .2, .45), false, 34); }
function shPay(t) { sky(true); cliff(true, 1); rubble(1, 1, true); c.save(); c.globalAlpha = .9; moon(250, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 380, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.vines - .05, shVines, 0, 0], [S.jacquere - .05, shJacquere, 0, 1], [S.size - .05, shSize, 0, 0], [S.local - .05, shLocal, 0, 1], [S.bergeron - .05, shBergeron, 0, 1],
  [S.soils - .05, shSoils, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
