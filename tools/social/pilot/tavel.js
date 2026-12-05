/* Reel "Tavel: the appellation of rosé only" (Dec 2026) — uses kit.js, uses art.js. Tavel AOC (1936): all its wines are rosé; across the
   Rhône from Châteauneuf-du-Pape, just north of Avignon; about ten permitted varieties (Grenache, Cinsault, Bourboulenc, Clairette rose and
   blanche, Mourvèdre, Picpoul, Syrah, Carignan, Calitor), Syrah and Mourvèdre allowed only since 1969; soils of limestone, sand and rounded
   stones (galets roulés); said to have been enjoyed by Louis XIV, the popes of Avignon and Hemingway (Wikipedia, "Tavel AOC" — told as
   lore). Map from Natural Earth (public domain); everything else is drawn (no emblems, no portraits). */
'use strict';
kitScenes(['hook', 'where', 'y1936', 'grapes', 'y1969', 'soils', 'fans', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-headphones-studying-wine-on-laptop.webp'], ['map', 'tools/social/pilot/tavelmap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.TAVELMAP); };
const T = {
  sol: wordT(LI('hook'), 'solo', .7), ros: wordT(LI('hook'), 'rosato', .8), tav: wordT(LI('hook'), 'tavel', .95),
  rod: wordT(LI('where'), 'rodano', .2), cha: wordT(LI('where'), 'châteauneufdupape', .5), avi: wordT(LI('where'), 'avignone', .95),
  y36: wordT(LI('y1936'), '1936', .8),
  dec: wordT(LI('grapes'), 'decina', .4), gre: wordT(LI('grapes'), 'grenache', .8), cin: wordT(LI('grapes'), 'cinsault', .97),
  syr: wordT(LI('y1969'), 'syrah', .1), mou: wordT(LI('y1969'), 'mourvèdre', .3), y69: wordT(LI('y1969'), '1969', .95),
  cal: wordT(LI('soils'), 'calcare', .5), sab: wordT(LI('soils'), 'sabbia', .65), cio: wordT(LI('soils'), 'ciottoli', .85),
  lui: wordT(LI('fans'), 'luigi', .45), pap: wordT(LI('fans'), 'papi', .65), hem: wordT(LI('fans'), 'hemingway', .97),
  p2: wordT(LI('pay'), 'sua', .95),
};
const ROSE = ['#f6a8b0', '#d86a7e'], RED = ['#8a1a34', '#3a0614'], WHT = ['#f4eaa8', '#d8c46a'], BLK = ['#5a3a6a', '#24102e'];
/* ---------- drawings ---------- */
function roseBottle(x, y, s, k, word) { bottleB(x, y, s, k, { glass: '#f0d8d4', label: '#fbf3e6', band: '#d86a7e' }); if (k > 0) { c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05));
  c.globalAlpha = .55; c.fillStyle = ROSE[1]; c.fillRect(-60, -60, 120, 220); c.globalAlpha = 1; if (word) fitTxt(word, 0, 70, 30, 120, { serif: true, w: 800, col: K.ink }); c.restore(); } }
function palace(x, y, s, k) {   // a fortified Gothic palace: tall square towers, battlements, pointed windows (drawn, generic); (x, y) the ground line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e2d4b0'; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillRect(-220, -240, 440, 240); [[-250, -360, 90], [160, -400, 100], [-40, -320, 80]].forEach(([tx, ty, w]) => c.fillRect(tx, ty, w, -ty)); c.shadowColor = 'transparent';
  c.fillStyle = '#d2c29a'; [[-250, -360, 90], [160, -400, 100], [-40, -320, 80], [-220, -240, 440]].forEach(([tx, ty, w]) => { for (let xx = tx; xx < tx + w - 10; xx += 26) c.fillRect(xx, ty - 18, 14, 18); });
  c.fillStyle = '#6a5440'; [[-205, -300], [195, -330], [0, -260], [-120, -150], [120, -150]].forEach(([wx, wy]) => { c.beginPath(); c.moveTo(wx - 12, wy + 50); c.lineTo(wx - 12, wy + 10); c.lineTo(wx, wy - 8); c.lineTo(wx + 12, wy + 10); c.lineTo(wx + 12, wy + 50); c.closePath(); c.fill(); });
  c.beginPath(); c.moveTo(-34, 0); c.lineTo(-34, -80); c.lineTo(0, -120); c.lineTo(34, -80); c.lineTo(34, 0); c.closePath(); c.fill(); c.restore(); }
function typewriter(x, y, s, k, t) {   // an old typewriter with a sheet of paper (drawn, generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f6f2e6'; c.fillRect(-90, -210, 180, 150); c.fillStyle = 'rgba(60,50,40,.35)'; for (let i = 0; i < 4; i++) c.fillRect(-70, -190 + i * 26, 140 - i * 20, 8);
  c.fillStyle = '#2e2a2a'; rr(-170, -80, 340, 40, 16); c.fill(); c.fillStyle = '#3a3636'; c.beginPath(); c.moveTo(-190, 90); c.lineTo(-150, -50); c.lineTo(150, -50); c.lineTo(190, 90); c.closePath(); c.fill();
  c.fillStyle = '#e8e2d2'; for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) { c.beginPath(); c.arc(-120 + r * 14 + i * 30, -10 + r * 32, 11, 0, 7); c.fill(); } c.restore(); }
function sample(x, y, k, kind, t) {   // a round soil sample: limestone, sand or rounded stones
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.beginPath(); c.arc(0, 0, 150, 0, 7); c.save(); c.clip();
  if (kind === 0) { c.fillStyle = '#ece4cc'; c.fillRect(-150, -150, 300, 300); c.strokeStyle = 'rgba(150,130,90,.5)'; c.lineWidth = 4; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(-150, i * 34); c.lineTo(150, i * 34 + 10); c.stroke(); } }
  if (kind === 1) { c.fillStyle = '#e6cc94'; c.fillRect(-150, -150, 300, 300); c.fillStyle = 'rgba(160,120,60,.5)'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc(-150 + rnd(i) * 300, -150 + rnd(i + 3) * 300, 2.5, 0, 7); c.fill(); } }
  if (kind === 2) { c.fillStyle = '#b89a6a'; c.fillRect(-150, -150, 300, 300); for (let i = 0; i < 16; i++) { const px = -110 + (i % 4) * 74 + rnd(i) * 20, py = -110 + Math.floor(i / 4) * 74 + rnd(i + 2) * 20, r = 30 + rnd(i + 5) * 10, g = c.createRadialGradient(px - r * .3, py - r * .3, 3, px, py, r);
    g.addColorStop(0, '#f2eadb'); g.addColorStop(1, '#a8957a'); c.fillStyle = g; c.beginPath(); c.ellipse(px, py, r, r * .8, rnd(i) * 2, 0, 7); c.fill(); } }
  c.restore(); c.strokeStyle = K.goldL; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke(); c.restore(); }
function gcard(x, y, k, t, cols, name, w = 360) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = K.foam; rr(-w / 2, -150, w, 300, 28); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-w / 2 + 12, -138, w - 24, 276, 22); c.stroke(); grapes(0, -20, .55, cols, Math.sin(t + x) * .03, 3); fitTxt(name, 0, 104, 38, w - 40, { serif: true, w: 800, col: K.ink }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); const kx = pop(t, T.sol - .2, .4); glass(250, 1220, .8 * Math.min(1.05, pop(t, .4, .45)), WHT[0], WHT[1], .55, t); glass(830, 1220, .8 * Math.min(1.05, pop(t, .55, .45)), RED[0], RED[1], .55, t);
  crossX(250, 1100, 70, kx); crossX(830, 1100, 70, kx); const kr = pop(t, T.ros - .3, .5); if (kr > 0) { for (let i = 0; i < 10; i++) sparkle(540 + Math.cos(i * .63) * 210, 1100 + Math.sin(i * .63) * 210, kr * (.5 + .4 * Math.sin(t * 3 + i)), 6, 14); }
  glass(540, 1200, 1.05 * Math.min(1.05, pop(t, .7, .45)), ROSE[0], ROSE[1], .55, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!VM) return; const M = VM.tv, [cx, cy, s] = camEase([[0, 520, 450, 1.1], [S.where + .2, 520, 440, 1.45]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land, '#8a6a3a', 2], ['FRA/Gard', 'rgba(140,42,79,.08)', 'rgba(138,106,58,.5)', 1.5], ['FRA/Vaucluse', null, 'rgba(138,106,58,.5)', 1.5], ['FRA/Bouches-du-Rhône', null, 'rgba(138,106,58,.4)', 1.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv['Rhône'] || [], seg(t, S.where, T.rod + .4), s, 9); c.restore();
  let [x, y] = mapAt(M, 'avignone', s, cx, cy); disc(x, y, 10); tag('Avignone', x + 20, y + 50, pop(t, T.avi - .35, .45), false, 32); [x, y] = mapAt(M, 'chateauneuf', s, cx, cy); disc(x, y, 9); tag('Châteauneuf-du-Pape', x + 40, y - 50, pop(t, T.cha - .35, .45), false, 28);
  [x, y] = mapAt(M, 'tavel', s, cx, cy); const k = pop(t, S.where + .3, .45); if (k > 0) { pin(x, y, k); tag('Tavel', x - 20, y - 96, k, true, 38); }
  [x, y] = atMap(470, 180, s, cx, cy); tag('Rodano', x - 40, y, pop(t, T.rod - .2, .45), false, 28); tag(TX.where, 540, 1470, pop(t, T.rod - .1, .45), true, 34); vignette(); }
function shY1936(t) { bgPaper(t, .12); roseBottle(360, 1100, 1.1, pop(t, S.y1936 + .05, .45), 'Tavel'); calendarPage(770, 760, .6, pop(t, T.y36 - .5, .45), '1936', ''); stamp('AOC', 770, 1150, pop(t, T.y36 - .2, .4), -.1); }
function shGrapes(t) { bgPaper(t, .1); for (let i = 0; i < 10; i++) { const x = 170 + (i % 5) * 185, y = 640 + Math.floor(i / 5) * 230, ki = pop(t, S.grapes + .05 + i * .07, .4), hl = (i === 0 && t > T.gre - .3) || (i === 1 && t > T.cin - .3);
    if (ki > 0) { c.save(); c.translate(x, y); c.scale(Math.min(ki, 1.05) * (hl ? 1.12 : 1), Math.min(ki, 1.05) * (hl ? 1.12 : 1)); grapes(0, 0, .5, i < 6 ? BLK : (i < 9 ? WHT : ['#f2b4bc', '#c47082']), Math.sin(t + i) * .04, i); c.restore(); } }
  tag('Grenache', 170, 790, pop(t, T.gre - .3, .45), true, 32); tag('Cinsault', 355, 790, pop(t, T.cin - .3, .45), true, 32); tag(TX.grapes, 540, 1300, pop(t, T.dec - .3, .45), false, 38); }
function shY1969(t) { bgPaper(t, .12); gcard(290, 1000, pop(t, Math.min(T.syr - .4, S.y1969 + .1), .45), t, BLK, 'Syrah'); gcard(790, 1000, pop(t, Math.min(T.mou - .4, S.y1969 + .3), .45), t, BLK, 'Mourvèdre');
  calendarPage(540, 600, .5, pop(t, T.y69 - .5, .45), '1969', ''); tag(TX.y1969, 540, 1320, pop(t, T.y69 - .3, .45), true, 36); }
function shSoils(t) { bgPaper(t, .1); const L = TX.soils.split(' · '); [[0, 300, 760, T.cal], [1, 780, 760, T.sab], [2, 540, 1140, T.cio]].forEach(([kd, x, y, tt]) => { const k = pop(t, Math.min(tt - .45, S.soils + .1 + kd * .2), .45); sample(x, y, k, kd, t); tag(L[kd], x, y + 190, k, true, 34); }); }
function shFans(t) { bgPaper(t, .12); const L = TX.fans.split(' · '); crown(250, 860, .7, pop(t, T.lui - .4, .45), t); palace(560, 1100, .7, pop(t, T.pap - .4, .45)); typewriter(890, 960, .72, pop(t, T.hem - .45, .45), t);
  tag(L[0], 250, 1010, pop(t, T.lui - .3, .45), true, 32); tag(L[1], 560, 1170, pop(t, T.pap - .3, .45), true, 30); tag(L[2], 890, 1080, pop(t, T.hem - .35, .45), true, 32);
  roseBottle(540, 600, .55, pop(t, S.fans + .05, .45), ''); txt('si racconta…', 540, 1330, 44, { serif: true, w: 800, col: K.bronze }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(420, 1280, .95, ROSE[0], ROSE[1], .55, t); glass(680, 1300, .85, ROSE[0], ROSE[1], .55, t + 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y1936 - .05, shY1936, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.y1969 - .05, shY1969, 0, 1], [S.soils - .05, shSoils, 0, 1],
  [S.fans - .05, shFans, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
