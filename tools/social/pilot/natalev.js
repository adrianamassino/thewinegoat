/* Reel "Christmas: which wine with panettone?", voiced (natalev) (Dec 2026) — uses kit.js, uses art.js. Sugar in a dessert makes a wine taste more acidic,
   more bitter and less fruity, so the wine should be at least as sweet as the dessert (WSET food and wine principles); Moscato d'Asti:
   sweet, lightly sparkling (frizzante), about 5% abv, peach and orange-blossom aromas; pandoro was born in Verona, near the Recioto di
   Soave zone (sweet passito white, Garganega); vin brulé: red wine heated with sugar, cinnamon, cloves and orange peel, the name from the
   French "vin brûlé" (burnt wine); heating drives off part of the alcohol, not all of it; a dry sparkling wine suits the toast and the
   starters. Everything is drawn (no brands, no people). */
'use strict';
kitScenes(['hook', 'sugar', 'rule', 'moscato', 'aroma', 'pandoro', 'brule', 'name', 'alcohol', 'toast', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp']]);
const T = {
  pan: wordT(LI('hook'), 'panettone', .25), sec: wordT(LI('hook'), 'secco', .5), mig: wordT(LI('hook'), 'migliore', .95),
  aci: wordT(LI('sugar'), 'acido', .55), ama: wordT(LI('sugar'), 'amaro', .75), fru: wordT(LI('sugar'), 'fruttato', .95),
  dol: wordT(LI('rule'), 'dolce', .6), dl2: wordT(LI('rule'), 'dolce2', .95),
  mos: wordT(LI('moscato'), 'moscato', .3), dlc: wordT(LI('moscato'), 'dolce', .55), fri: wordT(LI('moscato'), 'frizzante', .7), cin: wordT(LI('moscato'), 'cinque', .9),
  pes: wordT(LI('aroma'), 'pesca', .2), fio: wordT(LI('aroma'), 'arancio', .45), can: wordT(LI('aroma'), 'canditi', .8),
  pdr: wordT(LI('pandoro'), 'pandoro', .1), ver: wordT(LI('pandoro'), 'verona', .3), rec: wordT(LI('pandoro'), 'recioto', .65), pas: wordT(LI('pandoro'), 'passito', .95),
  mer: wordT(LI('brule'), 'mercatini', .1), vbr: wordT(LI('brule'), 'brulé', .3), ros: wordT(LI('brule'), 'rosso', .4), zuc: wordT(LI('brule'), 'zucchero', .55),
  can2: wordT(LI('brule'), 'cannella', .65), chi: wordT(LI('brule'), 'chiodi', .78), sco: wordT(LI('brule'), 'scorza', .9),
  fra: wordT(LI('name'), 'francese', .45), bru: wordT(LI('name'), 'bruciato', .95),
  sca: wordT(LI('alcohol'), 'scaldandolo', .1), alc: wordT(LI('alcohol'), 'alcol', .45), eva: wordT(LI('alcohol'), 'evapora', .65), tut: wordT(LI('alcohol'), 'tutto', .95),
  spu: wordT(LI('toast'), 'secco', .3), bri: wordT(LI('toast'), 'brindisi', .65), ant: wordT(LI('toast'), 'antipasti', .95),
  p2: wordT(LI('pay'), 'bicchiere', .9),
};
const GOLD = ['#f6e6a0', '#e2c25c'], MOS = ['#fbf0b8', '#efd77a'], AMB = ['#f2c060', '#c8862a'], RED = ['#9a1e3a', '#4a0a1c'];
/* ---------- drawings ---------- */
function panettone(x, y, s, k, cut = 0) {   // a tall domed cake in its paper case; cut: a slice open, showing raisins and candied peel
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#b8742c'; c.beginPath(); c.moveTo(-150, -40); c.bezierCurveTo(-170, -230, 170, -230, 150, -40); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#8a4e18'; c.beginPath(); c.ellipse(-20, -160, 70, 22, -.2, 0, 7); c.fill(); c.fillStyle = '#d89a48'; c.beginPath(); c.ellipse(40, -120, 50, 14, .3, 0, 7); c.fill();
  c.strokeStyle = '#7a4214'; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, -175); c.lineTo(60, -105); c.moveTo(60, -175); c.lineTo(-60, -105); c.stroke();   // the cross cut on top
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#6a2a1a'); g.addColorStop(.5, '#a84a2a'); g.addColorStop(1, '#6a2a1a'); c.fillStyle = g; rr(-150, -50, 300, 210, 12); c.fill();
  c.strokeStyle = 'rgba(255,235,200,.35)'; c.lineWidth = 3; for (let i = -130; i <= 130; i += 26) { c.beginPath(); c.moveTo(i, -44); c.lineTo(i, 154); c.stroke(); }
  c.fillStyle = K.goldL; rr(-150, 40, 300, 22, 4); c.fill();
  if (cut > 0) { c.save(); c.globalAlpha = Math.min(1, cut); c.fillStyle = '#f2d27a'; c.beginPath(); c.moveTo(0, -190); c.lineTo(150, -40); c.lineTo(150, 160); c.lineTo(0, 160); c.closePath(); c.fill();
    [[40, -60, '#5a2a1a'], [90, 0, '#d0402a'], [60, 70, '#5a2a1a'], [110, 110, '#e8a020'], [30, 30, '#4a8a3a'], [100, -60, '#5a2a1a'], [40, 120, '#d0402a']].forEach(([a, b, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, 11, 8, a, 0, 7); c.fill(); }); c.restore(); }
  c.restore(); }
function pandoro(x, y, s, k, t = 0) {   // the eight-pointed star cake, dusted with icing sugar
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const star = (w, yy) => { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? w * .78 : w; c.lineTo(Math.cos(a) * r, yy + Math.sin(a) * r * .32); } c.closePath(); };
  const g = c.createLinearGradient(0, -230, 0, 160); g.addColorStop(0, '#f6d98a'); g.addColorStop(1, '#d89a40'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-40, -230); c.lineTo(40, -230); c.lineTo(150, 130); c.lineTo(-150, 130); c.closePath(); c.fill(); star(150, 130); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(160,100,30,.35)'; c.lineWidth = 4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 12, -228); c.lineTo(i * 48, 128); c.stroke(); }
  c.fillStyle = '#fffaf0'; c.beginPath(); c.ellipse(0, -232, 52, 16, 0, 0, 7); c.fill(); for (let i = 0; i < 40; i++) { c.globalAlpha = .7; c.beginPath(); c.arc((rnd(i) - .5) * (60 + rnd(i + 1) * 200), -220 + rnd(i + 2) * 330, 3 + rnd(i + 3) * 3, 0, 7); c.fill(); }
  c.restore(); }
function plate(x, y, w) { c.save(); c.fillStyle = 'rgba(40,20,10,.14)'; c.beginPath(); c.ellipse(x, y + 12, w * .52, w * .1, 0, 0, 7); c.fill(); c.fillStyle = '#fbf6ea'; c.beginPath(); c.ellipse(x, y, w / 2, w * .09, 0, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 4; c.stroke(); c.restore(); }
function balance(x, y, s, tilt, k, L, R) {   // scales: L and R draw what sits in each pan; tilt > 0: the right pan goes down
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.bronze; rr(-14, -300, 28, 340, 10); c.fill(); c.beginPath(); c.ellipse(0, 50, 140, 28, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(0, -310, 22, 0, 7); c.fill(); const a = tilt * .22; c.save(); c.translate(0, -300); c.rotate(a); c.fillStyle = K.gold; rr(-330, -10, 660, 20, 10); c.fill(); c.restore();
  [-1, 1].forEach((sd) => { const px = sd * 320 * Math.cos(a), py = -300 + sd * 320 * Math.sin(a); c.strokeStyle = K.bronze; c.lineWidth = 4; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 110, py + 170); c.moveTo(px, py); c.lineTo(px + 110, py + 170); c.stroke();
    c.fillStyle = K.gold; c.beginPath(); c.ellipse(px, py + 176, 130, 24, 0, 0, 7); c.fill(); c.save(); c.translate(px, py + 160); (sd < 0 ? L : R)(); c.restore(); }); c.restore(); }
function peach(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 2, 0, 0, r * .9); g.addColorStop(0, '#ffd08a'); g.addColorStop(.6, '#f49a5a'); g.addColorStop(1, '#d0503a'); c.fillStyle = g; c.beginPath(); c.arc(0, r * .05, r * .72, 0, 7); c.fill();
  c.strokeStyle = 'rgba(160,60,40,.45)'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, -r * .62); c.quadraticCurveTo(r * .2, 0, 0, r * .7); c.stroke(); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(r * .25, -r * .72, r * .3, r * .12, -.5, 0, 7); c.fill(); c.restore(); }
function blossom(x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 5; i++) { c.save(); c.rotate(i / 5 * Math.PI * 2); c.fillStyle = '#fffdf4'; c.strokeStyle = 'rgba(200,180,140,.7)'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, -r * .42, r * .2, r * .4, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle = '#f2c230'; c.beginPath(); c.arc(0, 0, r * .16, 0, 7); c.fill(); c.fillStyle = '#e6a020'; for (let i = 0; i < 8; i++) { const a = i / 8 * 7; c.beginPath(); c.arc(Math.cos(a) * r * .22, Math.sin(a) * r * .22, r * .04, 0, 7); c.fill(); } c.restore(); }
function candied(x, y, r) { c.save(); c.translate(x, y); [[-.35, -.2, '#e8a020'], [.3, -.25, '#4a8a3a'], [-.1, .3, '#d0402a'], [.35, .3, '#e8a020']].forEach(([a, b, col], i) => { c.fillStyle = col; c.save(); c.translate(a * r, b * r); c.rotate(i); rr(-r * .18, -r * .18, r * .36, r * .36, r * .06); c.fill(); c.restore(); });
  c.fillStyle = '#4a2418'; [[0, -.05], [-.45, .35], [.05, .55]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a * r, b * r, r * .14, r * .1, a, 0, 7); c.fill(); }); c.restore(); }
function cinnamon(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.5); [-1, 1].forEach((d) => { c.fillStyle = '#9a5428'; rr(-r * .9, d * r * .18 - r * .14, r * 1.8, r * .28, r * .12); c.fill(); c.fillStyle = '#c87a40'; c.beginPath(); c.ellipse(r * .9, d * r * .18, r * .08, r * .14, 0, 0, 7); c.fill(); }); c.restore(); }
function clove(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#5a2e18'; [-.35, 0, .35].forEach((d, i) => { c.save(); c.translate(d * r, 0); c.rotate(d); rr(-r * .06, -r * .2, r * .12, r * .7, r * .05); c.fill(); for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(Math.cos(j * 1.57) * r * .1, -r * .28 + Math.sin(j * 1.57) * r * .1, r * .08, 0, 7); c.fill(); } c.restore(); }); c.restore(); }
function peel(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#f08a20'; c.lineWidth = r * .22; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 9, rr2 = r * (.15 + i / 40 * .6); c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 * .8); } c.stroke(); c.restore(); }
function sugarCube(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#fffdf8'; c.strokeStyle = 'rgba(150,130,100,.6)'; c.lineWidth = 3; [[-.3, .15], [.3, .15], [0, -.35]].forEach(([a, b]) => { rr(a * r - r * .28, b * r - r * .28, r * .56, r * .56, r * .06); c.fill(); c.stroke(); }); c.restore(); }
function pot(x, y, s, k, t, steam = 1) {   // a copper pot of hot red wine, steaming
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  if (steam > 0) { c.save(); c.globalAlpha = .55 * Math.min(1, steam); c.strokeStyle = '#fffaf0'; c.lineWidth = 16; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (t * .6 + i / 4) % 1, xx = -120 + i * 80; c.globalAlpha = .55 * Math.min(1, steam) * Math.sin(ph * Math.PI);
    c.beginPath(); for (let j = 0; j <= 12; j++) { const yy = -110 - ph * 160 - j * 14; c.lineTo(xx + Math.sin(j * .7 + t * 2 + i) * 16, yy); } c.stroke(); } c.restore(); }
  c.shadowColor = 'rgba(20,10,5,.45)'; c.shadowBlur = 26; c.shadowOffsetY = 10; const g = c.createLinearGradient(-200, 0, 200, 0); g.addColorStop(0, '#7a3a1a'); g.addColorStop(.45, '#d8864a'); g.addColorStop(1, '#6a2e14'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-200, -100); c.lineTo(200, -100); c.lineTo(180, 120); c.quadraticCurveTo(170, 160, 120, 160); c.lineTo(-120, 160); c.quadraticCurveTo(-170, 160, -180, 120); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#5a2a10'; rr(-260, -80, 70, 24, 10); c.fill(); rr(190, -80, 70, 24, 10); c.fill(); c.fillStyle = '#c87a40'; c.beginPath(); c.ellipse(0, -100, 200, 34, 0, 0, 7); c.fill();
  c.fillStyle = '#6a0e24'; c.beginPath(); c.ellipse(0, -96, 184, 26, 0, 0, 7); c.fill(); c.fillStyle = '#f08a20'; c.beginPath(); c.arc(-60, -96, 14, 0, 7); c.fill(); c.fillStyle = '#9a5428'; rr(30, -104, 90, 12, 6); c.fill(); c.restore(); }
function flame(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[1, '#e8501a'], [.7, '#f4a020'], [.4, '#ffe680']].forEach(([f, col], i) => { c.fillStyle = col; const w = Math.sin(t * 9 + i) * 6;
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-70 * f, -20 * f, -50 * f + w, -110 * f, 0 + w, -170 * f); c.bezierCurveTo(50 * f + w, -110 * f, 70 * f, -20 * f, 0, 0); c.fill(); }); c.restore(); }
function stall(t) {   // a Christmas-market night: dark sky, snow, a wooden stall roof, string lights
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1626'); g.addColorStop(1, '#2a1a24'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) snowflake(rnd(i) * W, (t * (30 + rnd(i + 1) * 40) + rnd(i + 2) * H) % H, 6 + rnd(i + 3) * 8, .7);
  c.fillStyle = '#5a3a20'; c.beginPath(); c.moveTo(-20, 560); c.lineTo(540, 330); c.lineTo(1100, 560); c.lineTo(1100, 620); c.lineTo(-20, 620); c.closePath(); c.fill(); c.fillStyle = '#f4f4f8'; c.beginPath(); c.moveTo(-20, 545); c.lineTo(540, 315); c.lineTo(1100, 545); c.lineTo(1100, 565); c.lineTo(540, 345); c.lineTo(-20, 565); c.closePath(); c.fill();
  for (let i = 0; i < 16; i++) { const x = 40 + i * 66, y = 650 + Math.sin(i * .9) * 12; c.save(); c.fillStyle = ['#f2c230', '#e8501a', '#7ac85a', '#f6f0e0'][i % 4]; c.globalAlpha = .6 + .4 * Math.sin(t * 3 + i); c.shadowColor = c.fillStyle; c.shadowBlur = 24; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = '#3a2414'; c.fillRect(0, 1360, W, H - 1360); c.fillStyle = '#5a3a20'; c.fillRect(0, 1340, W, 30); }
function moleculeUp(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 7; i++) { const ph = (t * .4 + i / 7) % 1, xx = x + (rnd(i) - .5) * 260 + Math.sin(t * 2 + i) * 14, yy = y - ph * 360;
  c.globalAlpha = Math.min(1, k) * Math.sin(ph * Math.PI); tag(TX.alc, xx, yy, 1, false, 34); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); plate(380, 1290, 420); panettone(380, 1140, 1.05, pop(t, T.pan - .3, .45));
  flute(780, 1090, 1.05, pop(t, T.sec - .4, .45), t); tag(TX.brut, 780, 1400, pop(t, T.sec - .2, .45), true, 36); crossX(780, 960, 90, pop(t, T.mig - .3, .4)); }
function shSugar(t) { bgPaper(t, .1); plate(300, 900, 340); panettone(300, 780, .8, pop(t, S.sugar + .05, .45), 1); glass(760, 900, .8, GOLD[0], GOLD[1], .55, t); sugarCube(300, 520, 110 * Math.min(1, pop(t, S.sugar + .3, .45)));
  arrowLine(450, 760, 620, 760, seg(t, S.sugar + .4, S.sugar + 1));
  tag(TX.sour, 540, 1150, pop(t, T.aci - .2, .45), true, 46); tag(TX.bitter, 540, 1270, pop(t, T.ama - .2, .45), true, 46); tag(TX.fruit, 540, 1390, pop(t, T.fru - .2, .45), true, 46); }
function shRule(t) { bgPaper(t, .1); const tl = lerp(.6, 0, io(seg(t, T.dol - .3, T.dl2 + .2)));
  balance(540, 1080, 1, tl, pop(t, S.rule + .05, .45), () => { glass(0, -190, .55, MOS[0], MOS[1], .55, t); }, () => { panettone(0, -70, .48, 1); });
  tag(TX.wine, 220, 1330, pop(t, S.rule + .2, .45), false, 40); tag(TX.cake, 860, 1330, pop(t, S.rule + .2, .45), false, 40); tag(TX.rule, 540, 470, pop(t, T.dol - .3, .45), true, 44); }
function shMoscato(t) { bgPaper(t, .12); bottleB(330, 960, 1.6, pop(t, S.moscato + .05, .45), { glass: '#c8d8a0', label: '#f6ecd4', capsule: '#c8902e' });
  flute(770, 1000, .95, pop(t, S.moscato + .3, .45), t, MOS[1]); tag(TX.moscato, 540, 470, pop(t, T.mos - .2, .45), true, 50);
  chip(TX.fizz, 770, 1330, pop(t, T.fri - .3, .45), { size: 38 }); chip(TX.deg5, 330, 1400, pop(t, T.cin - .3, .45), { size: 40 }); }
function shAroma(t) { bgPaper(t, .12); aromaDisc(peach, 290, 680, pop(t, T.pes - .3, .45), TX.peach, { r: 140, size: 38 }); aromaDisc(blossom, 790, 680, pop(t, T.fio - .3, .45), TX.blossom, { r: 140, size: 38 });
  plate(540, 1310, 380); panettone(540, 1170, .85, pop(t, S.aroma + .05, .45), 1); tag(TX.candied, 540, 1420, pop(t, T.can - .2, .45), true, 38); }
function shPandoro(t) { bgPaper(t, .12); plate(320, 1170, 400); pandoro(320, 1030, 1.05, pop(t, T.pdr - .3, .45), t); tag(TX.pandoro, 320, 1310, pop(t, T.pdr, .45), true, 40);
  tag(TX.verona, 540, 470, pop(t, T.ver - .3, .45), false, 50); arrowLine(470, 1000, 610, 1000, seg(t, T.rec - .6, T.rec));
  glass(800, 1050, .82, AMB[0], AMB[1], .5, t); tag(TX.recioto, 800, 1330, pop(t, T.rec - .2, .45), true, 36); tag(TX.passito, 800, 740, pop(t, T.pas - .3, .45), false, 34); }
function shBrule(t) { stall(t); pot(540, 1160, 1.0, pop(t, S.brule + .05, .45), t); tag(TX.brule, 540, 780, pop(t, T.vbr - .3, .45), true, 56);
  const it = [[sugarCube, 170, 980, T.zuc, TX.sugar], [cinnamon, 910, 980, T.can2, TX.cinnamon], [clove, 190, 1290, T.chi, TX.cloves], [peel, 890, 1290, T.sco, TX.orange]];
  it.forEach(([fn, x, y, ta, lab], i) => aromaDisc(fn, x, y, pop(t, ta - .3, .45), '', { r: 92 })); it.forEach(([fn, x, y, ta, lab]) => tag(lab, x, y + 128, pop(t, ta - .2, .45), false, 32)); }
function shName(t) { stall(t); pot(540, 1230, .9, 1, t, .35); const k = pop(t, S.name + .05, .45); if (k > 0) { c.save(); c.translate(540, 740); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; fitTxt('vin brûlé', 0, 0, 130, 900, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.fr, 540, 870, pop(t, T.fra - .3, .45), false, 40); flame(540, 1470, .5, pop(t, T.bru - .6, .45), t); tag(TX.burnt, 540, 990, pop(t, T.bru - .3, .45), true, 46); }
function shAlcohol(t) { bgPaper(t, .12); pot(540, 1180, 1.1, pop(t, S.alcohol + .05, .45), t, 1); flame(540, 1390, .5, pop(t, S.alcohol + .1, .45), t); moleculeUp(540, 1000, seg(t, T.alc - .4, T.alc), t);
  const lv = lerp(1, .6, io(seg(t, T.eva - .3, T.tut))); const kb = pop(t, T.alc - .3, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); c.fillStyle = 'rgba(122,83,32,.18)'; rr(160, 420, 760, 70, 35); c.fill(); c.fillStyle = K.wine; rr(160, 420, 760 * lv, 70, 35); c.fill(); c.restore();
    txt(TX.alc, 540, 540, 40, { w: 800, col: K.bronze }); } tag(TX.part, 540, 1480, pop(t, T.tut - .4, .45), true, 40); }
function shToast(t) { bgPaper(t, .12); const m = io(seg(t, S.toast + .1, T.bri)); c.save(); c.translate(lerp(240, 400, m), 1080); c.rotate(.2 * m); flute(0, 0, 1, 1, t); c.restore(); c.save(); c.translate(lerp(840, 680, m), 1080); c.rotate(-.2 * m); flute(0, 0, 1, 1, t); c.restore();
  sparkle(540, 840, seg(t, T.bri - .1, T.bri + .7), 10, 70); tag(TX.brut, 540, 470, pop(t, T.spu - .3, .45), true, 46); tag(TX.toast, 540, 1420, pop(t, T.ant - .6, .45), false, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a2a'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) snowflake(rnd(i) * W, (t * (30 + rnd(i + 1) * 40) + rnd(i + 2) * H) % H, 6 + rnd(i + 3) * 8, .6);
  plate(330, 1330, 380); panettone(330, 1190, .85, 1, 1); flute(760, 1240, .9, 1, t, MOS[1]); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.sugar - .05, shSugar, 0, 1], [S.rule - .05, shRule, 0, 1], [S.moscato - .05, shMoscato, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.pandoro - .05, shPandoro, 0, 1],
  [S.brule - .05, shBrule, 1, 0], [S.name - .05, shName, 1, 0], [S.alcohol - .05, shAlcohol, 0, 1], [S.toast - .05, shToast, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
