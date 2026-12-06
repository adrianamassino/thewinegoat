/* Reel "Somló: the wine of wedding nights" (Dec 2026) — uses kit.js, uses art.js. Somló, the smallest Hungarian wine region, is a lone extinct
   volcano (Falstaff: Somló; winewithseth: Somló, "Hungary's smallest wine region"); the bedrock is basalt from ancient lava flows; the hill is
   crowned by the ruins of an 11th-century castle; grapes Hárslevelű, Furmint, Juhfark, Welschriesling (Olaszrizling) (Wikipedia: Somló);
   Juhfark means "sheep's tail", from the shape of its bunches; Habsburg emperors traditionally drank Somló wine on their wedding nights, hence
   the nickname "wedding night wine" (winewithseth: Somló; Wikipedia: "the wine of nuptial nights"). Maps from Natural Earth (public domain);
   the hill, the castle and the sheep are drawings; no people, no crowns, no religious symbols, no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'basalt', 'castle', 'juhfark', 'whites', 'legend', 'nick', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/somlomap.js']]);
let SO = null; KIT.after = () => { SO = mapP(window.SOMLOMAP); };
const T = {
  pic: wordT(LI('hook'), 'piccola', .25), ung: wordT(LI('hook'), 'dellungheria', .4), col: wordT(LI('hook'), 'collina', .65), vul: wordT(LI('hook'), 'vulcanica', .75), som: wordT(LI('hook'), 'somló', .97),
  bas: wordT(LI('basalt'), 'basalto', .35), lav: wordT(LI('basalt'), 'lava', .95),
  cim: wordT(LI('castle'), 'cima', .1), rov: wordT(LI('castle'), 'rovine', .4), cas: wordT(LI('castle'), 'castello', .75),
  juh: wordT(LI('juhfark'), 'juhfark', .3), cod: wordT(LI('juhfark'), 'coda', .55), pec: wordT(LI('juhfark'), 'pecora', .65), gra: wordT(LI('juhfark'), 'grappoli', .95),
  bia: wordT(LI('whites'), 'bianchi', .2), fur: wordT(LI('whites'), 'furmint', .55), har: wordT(LI('whites'), 'hárslevelű', .75), ola: wordT(LI('whites'), 'olaszrizling', .95),
  asb: wordT(LI('legend'), 'asburgo', .35), not: wordT(LI('legend'), 'notte', .8), noz: wordT(LI('legend'), 'nozze', .95),
  chi: wordT(LI('nick'), 'chiamano', .3), vin: wordT(LI('nick'), 'vino', .55),
  p2: wordT(LI('pay'), 'coda', .45),
};
const JUH = ['#e6eaa8', '#b0b468'], FUR = ['#eee8a0', '#c8b850'], HAR = ['#f0e2a0', '#c8a848'], OLA = ['#e2eab0', '#a8b870'], WHITE = ['#f2ecb0', '#c8b858'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function butte(x, y, s, k, dark, vines) {   // a lone flat-topped volcanic hill on a plain, vine rows on its slopes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const hill = () => { c.beginPath(); c.moveTo(-420, 120); c.bezierCurveTo(-300, 100, -220, -150, -110, -190); c.lineTo(110, -195); c.bezierCurveTo(220, -150, 300, 100, 420, 120); c.closePath(); };
  c.fillStyle = dark ? '#16121a' : '#8a9a5a'; hill(); c.fill(); if (vines) { c.save(); hill(); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.4)' : 'rgba(60,80,30,.6)'; c.lineWidth = 7; c.setLineDash([8, 12]); for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-420, 110 - i * 40); c.quadraticCurveTo(0, 60 - i * 40 - 60, 420, 110 - i * 40); c.stroke(); } c.setLineDash([]); c.restore(); }
  c.restore(); }
function basaltCut(x, y, w, h, k, t) {   // inside the hill: dark basalt columns over a glowing band of old lava
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#3a3a40'; rr(x - w / 2, y - h / 2, w, h, 26); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(x - w / 2, y - h / 2, w, h, 26); c.clip();
  const g = c.createLinearGradient(0, y + h * .2, 0, y + h / 2); g.addColorStop(0, '#5a3a30'); g.addColorStop(1, `rgb(${Math.round(200 + 40 * Math.sin(t * 2))},90,40)`); c.fillStyle = g; c.fillRect(x - w / 2, y + h * .2, w, h * .3);
  const cw = 56; for (let i = 0; i * cw < w + cw; i++) { const cx = x - w / 2 + i * cw + (i % 2 ? cw / 2 : 0) * 0, top = y - h / 2 + 60 + (i % 3) * 14; c.fillStyle = i % 2 ? '#4a4a52' : '#56565e'; c.beginPath(); c.moveTo(cx, top); c.lineTo(cx + cw / 2, top - 16); c.lineTo(cx + cw, top); c.lineTo(cx + cw, y + h * .2); c.lineTo(cx, y + h * .2); c.closePath(); c.fill(); c.strokeStyle = 'rgba(20,20,24,.6)'; c.lineWidth = 3; c.stroke(); }
  c.fillStyle = '#7a9a4a'; c.fillRect(x - w / 2, y - h / 2, w, 46); c.restore(); for (let i = 0; i < 6; i++) { const vx = x - w / 2 + 70 + i * (w - 140) / 5; c.strokeStyle = '#5a4026'; c.lineWidth = 7; c.beginPath(); c.moveTo(vx, y - h / 2 + 6); c.lineTo(vx, y - h / 2 - 60); c.stroke(); vineLeaf(vx, y - h / 2 - 76, .45, 0, Math.sin(t + i) * .1); } c.restore(); }
function longBunch(x, y, s, k, cols) {   // a long, cylindrical bunch, like a tail
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a5a2a'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -300); c.quadraticCurveTo(10, -270, 0, -240); c.stroke(); vineLeaf(60, -280, .5, 0, .4);
  for (let r = 0; r < 15; r++) for (let j = -1; j <= 1; j++) { const bx = j * 34 * (1 - r / 26) + Math.sin(r) * 4, by = -230 + r * 34; const g = c.createRadialGradient(bx - 8, by - 8, 2, bx, by, 24); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.beginPath(); c.arc(bx, by, 22 * (1 - r / 40), 0, 7); c.fill(); }
  c.restore(); }
function sheep(x, y, s, k, t) {   // a woolly sheep in profile, its long tail hanging down
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#3a3030'; [[-80, 60], [-30, 64], [50, 64], [100, 60]].forEach(([a, b]) => { rr(a - 9, b, 18, 90, 8); c.fill(); });
  const tail = () => { c.beginPath(); c.moveTo(-150, 0); c.bezierCurveTo(-190, 120, -150, 250, -122, 300); c.bezierCurveTo(-104, 326, -66, 318, -74, 282); c.bezierCurveTo(-88, 200, -112, 120, -100, 40); c.closePath(); };
  const B = [[-90, -20, 70], [-20, -40, 80], [60, -24, 74], [100, 20, 62], [-60, 40, 70], [20, 40, 74]];
  c.fillStyle = '#cfc4ae'; tail(); c.lineWidth = 14; c.strokeStyle = '#cfc4ae'; c.stroke(); B.forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r + 6, 0, 7); c.fill(); });
  c.fillStyle = '#f4efe4'; tail(); c.fill(); B.forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(170,160,140,.6)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-118 + (i % 2) * 14, 90 + i * 36, 12, .5, 3.6); c.stroke(); } c.strokeStyle = 'rgba(160,150,130,.5)'; c.lineWidth = 4; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(-100 + rnd(i) * 220, -40 + rnd(i + 4) * 90, 14, 0, 4); c.stroke(); }
  c.fillStyle = '#3a3030'; c.beginPath(); c.ellipse(170, -40 + Math.sin(t * 2) * 3, 44, 58, .5, 0, 7); c.fill(); c.beginPath(); c.ellipse(150, -90, 26, 12, -.6, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(186, -54, 6, 0, 7); c.fill(); c.restore(); }
function rings(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineWidth = 16; [[-30, 0, '#e2b43a'], [30, 0, '#f0d070']].forEach(([a, b, col]) => { c.strokeStyle = col; c.beginPath(); c.arc(a, b, 56, 0, 7); c.stroke(); }); c.restore(); }
function nightSky(t, moonX) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120a22'); g.addColorStop(1, '#3a1838'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(moonX, 320, 50); c.restore();
  for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 80 + rnd(i + 90) * 900, 2.5, 0, 7); c.fill(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SO) return; const M = SO.hu, [ax, ay] = M.pt.cam, s = 1.25, kh = io(seg(t, T.ung - .4, T.ung + .3));
  drawMap(M, s, ax, ay, [['land', K.land2, '#8a6a3a', 2], ['HUN', `rgba(236,214,164,1)`, '#6a4518', 3 + 2 * kh], ['lake:Lake Balaton', '#8fc0dc', '#5f8fb0', 2]]); c.save(); cam(ax, ay, s); ['Danube', 'Donau'].forEach((n) => { if (M.riv[n]) riverLine(M.riv[n], 1, s, 6); }); c.restore();
  let [x, y] = mapAt(M, 'somlo', s, ax, ay); pin(x, y, pop(t, T.som - .45, .45)); tag('Somló', x, y + 60, pop(t, T.som - .3, .45), true, 40); [x, y] = mapAt(M, 'hu', s, ax, ay); tag('Ungheria', x + 60, y - 40, pop(t, T.ung - .2, .45), false, 34);
  const kb = pop(t, T.col - .45, .45); if (kb > 0) { disc(540, 1330, 200 * Math.min(1.05, kb), { bg: '#e8eef0', ring: K.gold }); c.save(); c.beginPath(); c.arc(540, 1330, 186 * Math.min(1.05, kb), 0, 7); c.clip(); butte(540, 1420, .42, kb, false, true); c.restore(); }
  tag('la regione più piccola', 540, 1580, pop(t, T.pic - .1, .45), false, 30); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shBasalt(t) { bgPaper(t, .12); basaltCut(540, 920, 820, 620, pop(t, S.basalt + .02, .45), t); tag('basalto', 540, 520, pop(t, T.bas - .3, .45), true, 42); tag('antiche colate di lava', 540, 1290, pop(t, T.lav - .45, .45), false, 32); }
function shCastle(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d4e0ea'); g.addColorStop(.6, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#c8bc8c'; c.fillRect(0, 1250, W, H - 1250);
  castleRuin(540, 1060, 1.35, pop(t, S.castle + .02, .45)); tag('in cima', 300, 520, pop(t, T.cim - .2, .45), false, 34); tag('le rovine di un castello medievale', 540, 1400, pop(t, T.rov - .3, .45), true, 30); }
function shJuhfark(t) { bgPaper(t, .12); longBunch(300, 900, 1.2, pop(t, S.juhfark + .02, .45), JUH); tag('Juhfark', 300, 1300, pop(t, T.juh - .25, .45), true, 44);
  sheep(760, 820, .95, pop(t, T.pec - .5, .45), t); arrowLine(470, 1040, 600, 1060, io(seg(t, T.gra - .5, T.gra + .2)), K.gold, 8); tag('«coda di pecora»', 760, 1180, pop(t, T.cod - .2, .45), false, 34); tag('la forma dei grappoli', 540, 450, pop(t, T.gra - .4, .45), false, 32); }
function shWhites(t) { bgPaper(t, .12); [[230, FUR, 'Furmint', T.fur], [540, HAR, 'Hárslevelű', T.har], [850, OLA, 'Olaszrizling', T.ola]].forEach(([x, col, nm, tt], i) => { const k = pop(t, i ? tt - .45 : S.whites - .05, .4);
  if (k > 0) disc(x, 900, 140 * Math.min(1.05, k), { bg: '#f2f0d0', ring: '#b0b060' }); grapes(x, 900, .5 * Math.min(1.05, k), col, 0, i + 2); tag(nm, x, 1090, pop(t, tt - .25, .45), true, 30); });
  tag('una terra di bianchi', 540, 450, pop(t, Math.min(T.bia - .3, S.whites), .45), true, 36); }
function shLegend(t) { nightSky(t, 860); laurel(540, 700, .8, pop(t, T.asb - .45, .45)); tag('gli Asburgo', 540, 700, pop(t, T.asb - .2, .45), true, 40);
  const kg = pop(t, S.legend + .02, .45); if (kg > 0) { c.save(); c.translate(540, 1260); c.rotate(-.12); glass(-110, 0, .7, WHITE[0], WHITE[1], .5, t); c.restore(); c.save(); c.translate(540, 1260); c.rotate(.12); glass(110, 0, .7, WHITE[0], WHITE[1], .5, t); c.restore(); }
  rings(540, 1010, .9, pop(t, T.noz - .4, .45)); tag('la prima notte di nozze', 540, 1460, pop(t, T.not - .3, .45), false, 32); }
function shNick(t) { nightSky(t, 240); bottleB(780, 1000, 1.0, pop(t, S.nick + .02, .45), { glass: '#c8c890', label: '#f4ead2', band: K.wine }); for (let i = 0; i < 18; i++) sparkle(100 + rnd(i) * 880, 600 + rnd(i + 3) * 800, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  bigCard(540, 620, 900, 150, pop(t, T.vin - .45, .45), K.wine); bigNum('«il vino delle notti di nozze»', 540, 620, 52, pop(t, T.vin - .4, .45), K.foam); }
function shPay(t) { nightSky(t, 820); butte(540, 1220, 1.25, 1, true, true); castleRuin(540, 954, .55, 1, { noHill: true, light: '#2a2430', dark: '#1a1620', win: '#0a0810' }); c.fillStyle = '#0a080c'; c.fillRect(0, 1340, W, H - 1340);
  for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1320, .85, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.basalt - .05, shBasalt, 0, 1], [S.castle - .05, shCastle, 0, 0], [S.juhfark - .05, shJuhfark, 0, 1], [S.whites - .05, shWhites, 0, 1], [S.legend - .05, shLegend, 1, 0],
  [S.nick - .05, shNick, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
