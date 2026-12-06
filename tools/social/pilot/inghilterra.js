/* Reel "England: the sparkling wines of the south" (Dec 2026) — uses kit.js, uses art.js. English sparkling wine, mostly from the south (e.g.
   Sussex, Kent): many vineyards on chalk, the same chalk as the white cliffs of Dover and as Champagne; a cool climate, slow ripening and high
   acidity; Chardonnay, Pinot Noir and Pinot Meunier; the finest by the traditional method, second fermentation in bottle; a Champagne house
   has planted vines in Kent (2017); "English wine" is made from grapes grown in England, "British wine" from imported grape concentrate
   (Decanter, The Drinks Business, Wikipedia "Wine from the United Kingdom", Dec 2026). The chalk link drawn on the map is schematic.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'chalk', 'climate', 'grapes', 'method', 'house', 'british', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/inghilterramap.js']]);
let EN = null; KIT.after = () => { EN = mapP(window.INGHILTERRAMAP); };
const T = {
  ing: wordT(LI('hook'), 'linghilterra', .1), bol: wordT(LI('hook'), 'bollicine', .3), sud: wordT(LI('hook'), 'sud', .6), sus: wordT(LI('hook'), 'sussex', .8), ken: wordT(LI('hook'), 'kent', .95),
  ges: wordT(LI('chalk'), 'gesso', .3), sco: wordT(LI('chalk'), 'scogliere', .6), dov: wordT(LI('chalk'), 'dover', .75), cha: wordT(LI('chalk'), 'champagne', .95),
  fre: wordT(LI('climate'), 'fresco', .2), len: wordT(LI('climate'), 'lentamente', .55), aci: wordT(LI('climate'), 'acidità', .95),
  ch1: wordT(LI('grapes'), 'champagne', .3), chd: wordT(LI('grapes'), 'chardonnay', .55), pn: wordT(LI('grapes'), 'noir', .75), pm: wordT(LI('grapes'), 'meunier', .95),
  cla: wordT(LI('method'), 'classico', .35), sec: wordT(LI('method'), 'seconda', .55), bot: wordT(LI('method'), 'bottiglia', .95),
  cas: wordT(LI('house'), 'casa', .2), ch2: wordT(LI('house'), 'champagne', .45), pia: wordT(LI('house'), 'piantato', .65), ke2: wordT(LI('house'), 'kent', .95),
  eti: wordT(LI('british'), 'alletichetta', .1), eng: wordT(LI('british'), 'english', .25), ing2: wordT(LI('british'), 'inglese', .5), bri: wordT(LI('british'), 'british', .6), con: wordT(LI('british'), 'concentrato', .75), imp: wordT(LI('british'), 'importato', .95),
  p2: wordT(LI('pay'), 'gesso', .9),
};
const CHARD = ['#dce690', '#9aae40'], PNOIR = ['#4a3a6a', '#1a1230'], PMEU = ['#6a5a7e', '#2e2440'];
const SUSSEX = ['GBR/East Sussex', 'GBR/West Sussex', 'GBR/Brighton and Hove'], KENT = ['GBR/Kent', 'GBR/Medway'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function chalkPattern(M, keys, a) { if (a <= 0) return; c.save(); for (const k of keys) { const p = M.P[k]; if (!p) continue; c.fillStyle = `rgba(255,255,250,${.75 * a})`; c.fill(p); } c.restore(); }
function cliffs(t, dark, kv) {   // white chalk cliffs over the sea, a grassy top with rows of vines
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#121a2a' : '#cfe0ea'); g.addColorStop(1, dark ? '#262c40' : '#eef2ee'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sg = c.createLinearGradient(0, 1150, 0, H); sg.addColorStop(0, dark ? '#1a2638' : '#7fb0c8'); sg.addColorStop(1, dark ? '#101824' : '#4f8aa8'); c.fillStyle = sg; c.fillRect(0, 1150, W, H - 1150);
  c.strokeStyle = dark ? 'rgba(160,180,200,.2)' : 'rgba(255,255,255,.55)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = 1190 + i * 40, x0 = ((t * 40 + i * 170) % 1300) - 150; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + 90, yy); c.stroke(); }
  const face = new Path2D('M-20,760 L600,720 C700,716 760,740 800,780 L880,1170 L-20,1170 Z'); c.fillStyle = dark ? '#3a4052' : '#f4f2ea'; c.fill(face); c.save(); c.clip(face);
  c.strokeStyle = dark ? 'rgba(20,24,36,.5)' : 'rgba(120,120,110,.45)'; c.lineWidth = 5; for (let i = 0; i < 7; i++) { c.beginPath(); for (let x = -20; x <= 900; x += 30) c.lineTo(x, 820 + i * 52 + 6 * Math.sin(x / 70 + i)); c.stroke(); }
  c.fillStyle = dark ? 'rgba(20,24,36,.35)' : 'rgba(180,176,160,.4)'; c.beginPath(); c.moveTo(700, 730); c.lineTo(880, 1170); c.lineTo(760, 1170); c.lineTo(640, 740); c.closePath(); c.fill(); c.restore();
  const top = new Path2D('M-20,600 C200,560 420,620 600,640 C700,650 760,690 800,780 L600,722 L-20,764 Z'); c.fillStyle = dark ? '#1e2a26' : '#9cbc74'; c.fill(top);
  if (kv > 0) { c.save(); c.clip(top); c.globalAlpha = Math.min(1, kv); c.strokeStyle = dark ? 'rgba(150,170,110,.4)' : '#4f6e2e'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 18]);
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-20, 620 + i * 24); c.bezierCurveTo(200, 590 + i * 24, 420, 646 + i * 22, 760, 700 + i * 14); c.stroke(); } c.restore(); }
  c.fillStyle = dark ? '#151c28' : '#d8e4e0'; c.beginPath(); c.moveTo(860, 1170); c.lineTo(1100, 1100); c.lineTo(1100, 1180); c.closePath(); c.fill(); }
function sparkBottle(x, y, s, k, t, o = {}) {   // a sparkling-wine bottle lying upright, bubbles rising inside it; (x, y) the middle of its base
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const shape = new Path2D('M-22,-560 L22,-560 L24,-400 C30,-330 92,-300 96,-210 L96,-26 Q96,0 70,0 L-70,0 Q-96,0 -96,-26 L-96,-210 C-92,-300 -30,-330 -24,-400 Z');
  c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = '#2a4030'; c.fill(shape); c.shadowColor = 'transparent'; c.save(); c.clip(shape);
  const lg = c.createLinearGradient(0, -330, 0, 0); lg.addColorStop(0, 'rgba(236,220,150,.55)'); lg.addColorStop(1, 'rgba(214,190,110,.55)'); c.fillStyle = lg; c.fillRect(-100, -330, 200, 330);
  const kb = o.bubbles ?? 1; c.fillStyle = 'rgba(255,255,240,.9)'; for (let i = 0; i < 30 * kb; i++) { const p = (t * .3 + rnd(i)) % 1, bx = -70 + rnd(i + 7) * 140 + Math.sin(t * 3 + i) * 4, by = -10 - p * 320; c.beginPath(); c.arc(bx, by, 3 + rnd(i + 2) * 4, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(190,170,120,.85)'; if (o.lees) for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(-70 + rnd(i + 40) * 140, -12 - rnd(i + 44) * 18, 4, 0, 7); c.fill(); } c.restore();
  c.fillStyle = 'rgba(255,255,255,.15)'; rr(-80, -260, 14, 230, 7); c.fill(); c.fillStyle = '#c8c4bc'; rr(-26, -584, 52, 34, 6); c.fill(); c.restore(); }
function maison(x, y, s, k) {   // a plain winery house: walls, roof, door
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 5; c.fillStyle = '#f2e8d4'; c.fillRect(-60, -70, 120, 70); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; c.beginPath(); c.moveTo(-76, -66); c.lineTo(0, -126); c.lineTo(76, -66); c.closePath(); c.fill(); c.fillStyle = '#7a5320'; rr(-14, -42, 28, 42, 6); c.fill(); c.fillStyle = '#9ac0d8'; c.fillRect(-46, -54, 20, 18); c.fillRect(26, -54, 20, 18); c.restore(); }
function sprout(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -90); c.stroke(); vineLeaf(-22, -96, .24, 0, -.5); vineLeaf(22, -108, .24, 0, .5); c.restore(); }
function card(x, y, k, title, fn) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = K.foam; rr(-210, -260, 420, 520, 22); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; rr(-210, -260, 420, 90, [22, 22, 0, 0]); c.fill(); fitTxt(title, 0, -200, 40, 380, { serif: true, w: 800, col: K.foam }); fn(); c.restore(); }
function drum(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a6a9a'; rr(-60, -90, 120, 180, 16); c.fill(); c.strokeStyle = 'rgba(40,20,40,.35)'; c.lineWidth = 6; [-50, 0, 50].forEach((yy) => { c.beginPath(); c.moveTo(-60, yy); c.lineTo(60, yy); c.stroke(); }); c.fillStyle = '#5a3a6a'; rr(-30, -104, 60, 18, 6); c.fill(); c.restore(); }
function ship(x, y, s, t) { c.save(); c.translate(x + Math.sin(t * 1.4) * 6, y + Math.sin(t * 2) * 3); c.scale(s, s); c.fillStyle = '#5a6a7a'; c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.lineTo(66, 36); c.lineTo(-70, 36); c.closePath(); c.fill(); c.fillStyle = '#c0533a'; c.fillRect(-60, -34, 40, 34); c.fillStyle = '#d8a040'; c.fillRect(-16, -34, 40, 34); c.fillStyle = '#4a7a9a'; c.fillRect(28, -34, 40, 34); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!EN) return; const M = EN.en, [cx, cy, s] = camEase([[0, 330, 220, 1.6], [T.sud - .2, 320, 200, 2.2]], t), ks = io(seg(t, T.sus - .4, T.sus + .3)), kk = io(seg(t, T.ken - .4, T.ken + .3));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['GBR', K.land, '#8a6a3a', 2.5], ...SUSSEX.map((k) => [k, `rgba(184,134,43,${.45 * ks})`, `rgba(122,83,32,${.6 * ks})`, 2]), ...KENT.map((k) => [k, `rgba(184,134,43,${.45 * kk})`, `rgba(122,83,32,${.6 * kk})`, 2])]);
  let [x, y] = mapAt(M, 'london', s, cx, cy); disc(x, y, 9); tag('Inghilterra', x - 120, y - 60, pop(t, T.ing - .1, .45), true, 34);
  [x, y] = atMap(284, 214, s, cx, cy); tag('Sussex', x, y + 20, pop(t, T.sus - .2, .45), true, 34); [x, y] = atMap(430, 160, s, cx, cy); tag('Kent', x, y - 10, pop(t, T.ken - .2, .45), true, 34);
  flute(540, 1210, .85, pop(t, T.bol - .3, .45), t); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); }
function shChalk(t) { const kb = io(seg(t, T.cha - .5, T.cha + .1)); if (kb < 1) { cliffs(t, false, pop(t, S.chalk + .05, .5)); tag('gesso', 360, 960, pop(t, T.ges - .2, .45), true, 40); tag('Dover', 300, 520, pop(t, T.dov - .3, .45), true, 36); }
  if (kb > 0 && EN) { c.save(); c.globalAlpha = kb; sea(false); const M = EN.en, cx = 560, cy = 380, s = 1.3;
    drawMap(M, s, cx, cy, [['FRA', K.land, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['GBR', K.land2, '#8a6a3a', 2.5]]); c.save(); cam(cx, cy, s); chalkPattern(M, [...KENT, ...SUSSEX, 'FRA/Marne'], 1);
      for (const k of [...KENT, ...SUSSEX, 'FRA/Marne']) { const p = M.P[k]; if (p) { c.strokeStyle = 'rgba(122,83,32,.6)'; c.lineWidth = 2 / s; c.stroke(p); } } c.restore();
    const [x1, y1] = mapAt(M, 'dover', s, cx, cy), [x2, y2] = mapAt(M, 'reims', s, cx, cy); c.save(); c.strokeStyle = '#fffaf0'; c.lineWidth = 10; c.setLineDash([18, 14]); c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1);
    c.quadraticCurveTo((x1 + x2) / 2 + 160, (y1 + y2) / 2 - 60, x2, y2); c.stroke(); c.restore(); disc(x1, y1, 9); disc(x2, y2, 9); tag('Dover', x1 - 40, y1 - 54, 1, true, 30); tag('Champagne', x2 - 40, y2 + 58, pop(t, T.cha - .2, .45), true, 32); c.restore(); vignette(); }
  tag(TX.chalk, 540, 1470, pop(t, T.cha + .1, .45), true, 28); }
function shClimate(t) { bgPaper(t, .12); thermoM(220, 760, .8, pop(t, S.climate + .05, .45), .32, '#5a9ad0'); tag('fresco', 220, 1010, pop(t, T.fre - .2, .45), true, 34);
  const kg = pop(t, S.climate + .1, .45), ripe = io(seg(t, T.len - .5, T.aci + .6)); if (kg > 0) { grapes(660, 700, .9 * Math.min(1.05, kg), [`rgb(${Math.round(lerp(176, 226, ripe))},${Math.round(lerp(210, 214, ripe))},${Math.round(lerp(110, 120, ripe))})`, '#8aa040'], .04, 4);
    c.save(); c.globalAlpha = Math.min(1, kg); c.fillStyle = 'rgba(122,83,32,.14)'; rr(430, 930, 460, 34, 17); c.fill(); c.fillStyle = K.gold; rr(430, 930, 460 * (.15 + .5 * ripe), 34, 17); c.fill(); c.restore(); tag('maturazione lenta', 660, 1010, pop(t, T.len - .2, .45), false, 30); }
  const ka = pop(t, T.aci - .5, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); c.fillStyle = 'rgba(122,83,32,.14)'; rr(140, 1180, 800, 50, 25); c.fill(); c.fillStyle = '#9ab83a'; rr(140, 1180, 800 * .88 * io(seg(t, T.aci - .5, T.aci + .5)), 50, 25); c.fill(); c.restore(); tag('acidità', 540, 1290, ka, true, 36); } }
function shGrapes(t) { bgPaper(t, .12); tag('come in Champagne', 540, 470, pop(t, T.ch1 - .2, .45), false, 36);
  [[230, 860, CHARD, 'Chardonnay', T.chd], [540, 860, PNOIR, 'Pinot Noir', T.pn], [850, 860, PMEU, 'Pinot Meunier', T.pm]].forEach(([x, y, col, name, tt], i) => {
    grapes(x, y, .78 * Math.min(1.05, pop(t, Math.min(tt - .5, S.grapes + .1 + i * .15), .45)), col, (i - 1) * .05, i + 3); tag(name, x, y + 210, pop(t, tt - .25, .45), true, 30); }); }
function shMethod(t) { bgPaper(t, .12); sparkBottle(540, 1250, 1.05, pop(t, S.method + .05, .45), t, { bubbles: io(seg(t, T.sec - .4, T.bot)), lees: true });
  tag('metodo classico', 540, 430, pop(t, T.cla - .3, .45), true, 40); tag('2ª fermentazione in bottiglia', 540, 1380, pop(t, T.bot - .3, .45), true, 30); }
function shHouse(t) { sea(false); if (!EN) return; const M = EN.en, cx = 600, cy = 380, s = 1.25; drawMap(M, s, cx, cy, [['FRA', K.land, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['GBR', K.land, '#8a6a3a', 2.5],
    ['FRA/Marne', 'rgba(184,134,43,.3)', 'rgba(122,83,32,.6)', 2], ...KENT.map((k) => [k, `rgba(110,150,60,${.15 + .35 * io(seg(t, T.pia - .3, T.ke2))})`, 'rgba(85,122,48,.7)', 2])]);
  let [x, y] = mapAt(M, 'reims', s, cx, cy); maison(x, y + 10, .9, pop(t, T.cas - .3, .45)); tag('Champagne', x - 20, y + 70, pop(t, T.ch2 - .3, .45), true, 30);
  const [kx, ky] = atMap(425, 158, s, cx, cy); arrowLine(x - 60, y - 70, kx + 60, ky + 40, io(seg(t, T.ch2, T.pia + .2)), K.gold, 9); for (let i = 0; i < 3; i++) sprout(kx - 60 + i * 60, ky + 20, .7, pop(t, T.pia + i * .12, .4));
  tag('Kent', kx, ky - 110, pop(t, T.ke2 - .3, .45), true, 34); tag(TX.house, 540, 1470, pop(t, T.ke2, .45), true, 28); vignette(); }
function shBritish(t) { bgPaper(t, .12); card(290, 840, pop(t, T.eng - .3, .45), 'English wine', () => { grapes(0, 20, .7, CHARD, .04, 6); fitTxt('uva inglese', 0, 200, 34, 360, { w: 800, col: K.bronze }); });
  card(790, 840, pop(t, T.bri - .3, .45), 'British wine', () => { drum(0, -10, .9); ship(0, 120, .9, t); fitTxt('concentrato importato', 0, 210, 30, 370, { w: 800, col: K.bronze }); }); neq(540, 840, 56, pop(t, T.bri, .4));
  tag('Attenzione all’etichetta', 540, 470, pop(t, T.eti - .2, .45), false, 34); }
function shPay(t) { cliffs(t, true, 1); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(680, 1180, .8, 1, t); flute(860, 1200, .8, 1, t + 1.3);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.chalk - .05, shChalk, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.method - .05, shMethod, 0, 1], [S.house - .05, shHouse, 0, 0],
  [S.british - .05, shBritish, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
