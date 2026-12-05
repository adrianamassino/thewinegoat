/* Reel "Cava: the sparkling wine of the cellar" (Dec 2026) — uses kit.js, uses art.js. "Cava" is Spanish for cave or cellar, where the wine
   rested; the name was officially adopted in 1970 to set it apart from Champagne; only the traditional method; the traditional grapes are
   Macabeo, Xarel·lo and Parellada; about 95% is made in the Penedès (Catalonia), around Sant Sadurní d'Anoia; Catalan sparkling wine was
   made as early as the mid-1800s; it may also be made in other parts of Spain (Wikipedia, "Cava (Spanish wine)"). Maps from Natural Earth
   (public domain); everything else is drawn (no producers named). */
'use strict';
kitScenes(['hook', 'name', 'y1970', 'method', 'grapes', 'penedes', 'sadurni', 'y1851', 'spain', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/cavamap.js'], ['map2', 'tools/social/pilot/prioratmap.js']]);
let CV = null, ES = null; KIT.after = () => { CV = mapP(window.CAVAMAP); ES = mapP(window.PRIORATMAP); };
const T = {
  spu: wordT(LI('hook'), 'spumante', .3), can: wordT(LI('hook'), 'cantina', .6), cav: wordT(LI('hook'), 'cava', .95),
  gro: wordT(LI('name'), 'grotta', .45), ca2: wordT(LI('name'), 'cantina', .55), rip: wordT(LI('name'), 'riposava', .85),
  y70: wordT(LI('y1970'), '1970', .45), cha: wordT(LI('y1970'), 'champagne', .95),
  cla: wordT(LI('method'), 'classico', .35), sec: wordT(LI('method'), 'seconda', .55), bot: wordT(LI('method'), 'bottiglia', .95),
  tre: wordT(LI('grapes'), 'tre', .4), mac: wordT(LI('grapes'), 'macabeo', .6), xar: wordT(LI('grapes'), 'xarello', .8), par: wordT(LI('grapes'), 'parellada', .97),
  p95: wordT(LI('penedes'), '95', .25), pen: wordT(LI('penedes'), 'penedès', .7),
  cuo: wordT(LI('sadurni'), 'cuore', .2), san: wordT(LI('sadurni'), 'sant', .6),
  met: wordT(LI('y1851'), 'metà', .7),
  cat: wordT(LI('spain'), 'catalano', .3), alt: wordT(LI('spain'), 'altre', .7),
  p2: wordT(LI('pay'), 'cantina', .9),
};
const PALE = ['#f2e8b0', '#d0bc5a'], WH = [['#e2d88a', '#a8983a'], ['#d8e08a', '#8aa03a'], ['#ece0a0', '#b8a450']];
/* ---------- drawings ---------- */
function vault(x, y, s, k, t) {   // a stone cellar vault with racks of bottles lying down
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a4a3a'; c.beginPath(); c.moveTo(-340, 300); c.lineTo(-340, -80); c.arc(0, -80, 340, Math.PI, 0); c.lineTo(340, 300); c.closePath(); c.fill();
  c.fillStyle = '#2e241c'; c.beginPath(); c.moveTo(-280, 300); c.lineTo(-280, -60); c.arc(0, -60, 280, Math.PI, 0); c.lineTo(280, 300); c.closePath(); c.fill(); c.strokeStyle = 'rgba(200,180,150,.25)'; c.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const an = Math.PI + i / 8 * Math.PI; c.beginPath(); c.moveTo(Math.cos(an) * 280, -60 + Math.sin(an) * 280); c.lineTo(Math.cos(an) * 340, -80 + Math.sin(an) * 340); c.stroke(); }
  for (let r = 0; r < 5; r++) for (let i = 0; i < 8; i++) { const bx = -210 + i * 60, by = 40 + r * 50; c.fillStyle = '#1e3018'; c.beginPath(); c.arc(bx, by, 20, 0, 7); c.fill(); c.fillStyle = `rgba(200,220,170,${.2 + .15 * Math.sin(t * 2 + i + r)})`; c.beginPath(); c.arc(bx - 6, by - 6, 6, 0, 7); c.fill(); }
  c.restore(); }
function card(x, y, lab, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.foam; rr(-150, -150, 300, 300, 24); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -40, .38, cols, Math.sin(t * .8 + x) * .03, 3); fitTxt(lab, 0, 100, 40, 260, { serif: true, w: 800, col: K.wine }); c.restore(); }
function bubblesIn(x, y, s, k, t) {   // a bottle standing, bubbles forming inside: the second fermentation
  if (k <= 0) return; bottleB(x, y, s, k, { glass: '#3a5a2a', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); const z = s * Math.min(k, 1.05); c.save(); c.fillStyle = 'rgba(255,255,240,.85)';
  for (let i = 0; i < 18; i++) { const p = (t * .45 + rnd(i)) % 1; c.beginPath(); c.arc(x + (rnd(i + 5) - .5) * 100 * z, y + (150 - p * 330) * z, (3 + rnd(i) * 4) * z, 0, 7); c.fill(); } c.restore(); }
function pie(x, y, r, u, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 22, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.closePath(); c.fill(); c.restore(); }
function ctMap(t, cam, kB) { sea(false); if (!CV) return null; const M = CV.pn, [cx, cy, s] = cam;
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['AND', K.land2, '#b49a6c', 1.5], ['ESP', K.land2, '#8a6a3a', 2], ['ESP:Cataluña', K.land, '#8a6a3a', 2.5], ...['Tarragona', 'Lérida', 'Gerona'].map((p) => ['ESP/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ESP/Barcelona', `rgba(140,42,79,${.05 + .25 * kB})`, kB > 0 ? K.wine : 'rgba(138,106,58,.45)', 2]]); return { M, cx, cy, s }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); vault(700, 1150, .85, pop(t, T.can - .45, .5), t); flute(300, 1160, 1.0, pop(t, .35, .5), t, PALE[0]); }
function shName(t) { bgPaper(t, .1); vault(540, 1050, 1.15, pop(t, S.name + .05, .45), t); tag(TX.name, 540, 470, pop(t, T.gro - .35, .45), true, 42); }
function shY1970(t) { bgPaper(t, .12); calendarPage(300, 760, .55, pop(t, T.y70 - .45, .45), '1970', ''); bubblesIn(300, 1230, .8, pop(t, S.y1970 + .05, .45), t); tag('Cava', 300, 1470, pop(t, S.y1970 + .2, .45), true, 40);
  neq(540, 1180, 44, pop(t, T.cha - .45, .4)); bottleB(780, 1230, .8, pop(t, T.cha - .4, .45), { glass: '#2a3a24', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); tag('Champagne', 780, 1470, pop(t, T.cha - .3, .45), false, 40);
  tag(TX.y1970, 540, 470, pop(t, T.y70 - .3, .45), true, 38); }
function shMethod(t) { bgPaper(t, .12); bubblesIn(540, 1050, 1.25, pop(t, S.method + .05, .45), t); tag(TX.method, 540, 470, pop(t, T.cla - .35, .45), true, 42); stamp('2ª', 820, 760, pop(t, T.sec - .3, .4), .1, K.wine); }
function shGrapes(t) { bgPaper(t, .1); const L = TX.grapes.split(' · '); [[200, T.mac], [540, T.xar], [880, T.par]].forEach(([x, a], i) => card(x, 900, L[i], pop(t, S.grapes + .05 + i * .1, .45) * (1 + .06 * Math.sin(Math.PI * seg(t, a - .3, a + .3))), t, WH[i]));
  const kb = pop(t, T.tre - .3, .45); if (kb > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('3', 0, 24, 70, { serif: true, w: 800, col: K.foam }); c.restore(); } }
function shPenedes(t) { const m = ctMap(t, camEase([[0, 500, 680, 1.2], [S.penedes + .2, 470, 690, 1.7]], t), seg(t, T.pen - .4, T.pen)); if (!m) return; const { M, cx, cy, s } = m;
  const [vx, vy] = mapAt(M, 'vilafranca', s, cx, cy), kz = seg(t, T.pen - .4, T.pen); if (kz > 0) { c.save(); c.globalAlpha = kz; c.setLineDash([12, 9]); c.strokeStyle = K.wine; c.lineWidth = 5; c.beginPath(); c.ellipse(vx + 10, vy - 30, 120, 90, -.4, 0, 7); c.stroke(); c.restore(); tag('Penedès', vx - 60, vy + 90, kz, true, 34); }
  const [bx, by] = mapAt(M, 'barcellona', s, cx, cy); disc(bx, by, 10); tag('Barcellona', bx + 30, by - 46, 1, false, 30);
  pie(880, 520, 100, .95 * io(seg(t, T.p95 - .3, T.p95 + .6)), pop(t, S.penedes + .1, .45)); tag(TX.penedes, 540, 1470, pop(t, T.p95 - .3, .45), true, 40); vignette(); }
function shSadurni(t) { const m = ctMap(t, camEase([[0, 470, 690, 1.7], [S.sadurni + .1, 490, 660, 3.0]], t), 1); if (!m) return; const { M, cx, cy, s } = m;
  const [x, y] = mapAt(M, 'sadurni', s, cx, cy), k = pop(t, T.san - .35, .45); if (k > 0) { pin(x, y, k); tag(TX.sadurni, x, y - 92, k, true, 34); } vault(860, 1250, .35, pop(t, T.cuo - .3, .45), t); vignette(); }
function shY1851(t) { bgPaper(t, .12); calendarPage(540, 760, .65, pop(t, S.y1851 + .05, .45), '’800', 'metà'); flute(300, 1230, .8, pop(t, T.met - .4, .45), t, PALE[0]); flute(780, 1230, .8, pop(t, T.met - .3, .45), t, PALE[0]); tag(TX.y1851, 540, 1470, pop(t, T.met - .3, .45), true, 38); }
function shSpain(t) { sea(false); if (!ES) return; const M = ES.es, s = 1.47, cx = 520, cy = 560;
  drawMap(M, s, cx, cy, [...['PRT', 'FRA', 'AND', 'MAR', 'DZA', 'ITA', 'CHE', 'GBR', 'MCO'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ['ESP', K.land, '#8a6a3a', 2], ['ESP:Cataluña', 'rgba(140,42,79,.35)', K.wine, 2], ['ESP/La Rioja', `rgba(140,42,79,${.3 * seg(t, T.alt - .4, T.alt)})`, K.wine, 2]]);
  tag('Catalogna', 760, 640, pop(t, T.cat - .3, .45), true, 34); tag(TX.spain, 540, 1470, pop(t, T.alt - .3, .45), true, 38); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .6; vault(700, 1300, .6, 1, t); c.restore(); flute(360, 1250, .95, 1, t, PALE[0]);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.y1970 - .05, shY1970, 0, 1], [S.method - .05, shMethod, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.penedes - .05, shPenedes, 0, 0],
  [S.sadurni - .05, shSadurni, 0, 0], [S.y1851 - .05, shY1851, 0, 1], [S.spain - .05, shSpain, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
