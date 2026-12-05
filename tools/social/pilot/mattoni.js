/* Reel "Wine in bricks" (Dec 2026) — uses kit.js, uses art.js. US Prohibition (1920–1933) banned making and selling alcoholic drinks, but
   not grape juice; California producers sold bricks of concentrated grape juice, to be dissolved in a gallon of water (about 3.8 litres);
   the package warned not to leave the jug in a cool cupboard for 21 days, or it would turn into wine: a warning that worked as a recipe;
   the bricks helped California vineyards survive (Smithsonian Magazine, "During Prohibition, vintners sold 'wine bricks' rather than
   wine"; Britannica, "Why did vineyards once sell bricks of concentrated grape juice?"). No brand or label of the time is shown. */
'use strict';
kitScenes(['hook', 'years', 'juice', 'bricks', 'water', 'warning', 'wink', 'survive', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp']]);
const T = {
  pro: wordT(LI('hook'), 'proibizionismo', .2), mat: wordT(LI('hook'), 'mattoni', .95),
  y20: wordT(LI('years'), '1920', .1), y33: wordT(LI('years'), '1933', .2), vie: wordT(LI('years'), 'vietato', .55), alc: wordT(LI('years'), 'alcolici', .97),
  suc: wordT(LI('juice'), 'succo', .4), no: wordT(LI('juice'), 'no', .97),
  cal: wordT(LI('bricks'), 'california', .35), ma2: wordT(LI('bricks'), 'mattoni', .6), con: wordT(LI('bricks'), 'concentrato', .97),
  gal: wordT(LI('water'), 'gallone', .45), qua: wordT(LI('water'), 'quattro', .85),
  cnf: wordT(LI('warning'), 'confezione', .15), bro: wordT(LI('warning'), 'brocca', .4), arm: wordT(LI('warning'), 'armadio', .5), ven: wordT(LI('warning'), 'ventun', .65), vin: wordT(LI('warning'), 'vino', .97),
  ric: wordT(LI('wink'), 'ricetta', .95),
  vig: wordT(LI('survive'), 'vigneti', .35), sop: wordT(LI('survive'), 'sopravvivere', .97),
  p2: wordT(LI('pay'), 'spiegare', .6),
};
const PUR = ['#5a2a4a', '#3a1230'];
/* ---------- drawings ---------- */
function brick(x, y, s, k, t, o = {}) {   // a block of concentrated grape juice in a paper band with a grape drawing (no brand)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(o.rot || 0); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 22;
  c.fillStyle = PUR[0]; c.fillRect(-150, -60, 300, 140); c.shadowColor = 'transparent'; c.fillStyle = '#7a3a64'; c.beginPath(); c.moveTo(-150, -60); c.lineTo(-100, -110); c.lineTo(200, -110); c.lineTo(150, -60); c.closePath(); c.fill();
  c.fillStyle = PUR[1]; c.beginPath(); c.moveTo(150, -60); c.lineTo(200, -110); c.lineTo(200, 30); c.lineTo(150, 80); c.closePath(); c.fill();
  c.fillStyle = '#f2e6c8'; c.fillRect(-60, -60, 120, 140); c.beginPath(); c.moveTo(-60, -60); c.lineTo(-10, -110); c.lineTo(110, -110); c.lineTo(60, -60); c.closePath(); c.fill();
  c.save(); c.translate(0, 18); c.scale(.32, .32); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); c.restore(); }
function jug(x, y, s, k, lv, tint) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-40, -220); c.lineTo(40, -220); c.lineTo(40, -160); c.bezierCurveTo(150, -120, 160, 40, 130, 160); c.quadraticCurveTo(120, 190, 90, 190); c.lineTo(-90, 190); c.quadraticCurveTo(-120, 190, -130, 160); c.bezierCurveTo(-160, 40, -150, -120, -40, -160); c.closePath(); };
  c.fillStyle = 'rgba(220,232,238,.55)'; P(); c.fill(); c.save(); P(); c.clip(); const top = lerp(190, -120, lv); c.fillStyle = `rgba(${Math.round(lerp(170, 90, tint))},${Math.round(lerp(200, 30, tint))},${Math.round(lerp(220, 70, tint))},.85)`; c.fillRect(-170, top, 340, 400); c.restore();
  c.strokeStyle = 'rgba(120,140,150,.9)'; c.lineWidth = 7; P(); c.stroke(); c.lineWidth = 16; c.beginPath(); c.arc(150, -40, 60, -1.3, 1.2); c.stroke(); c.restore(); }
function cupboard(x, y, s, k, open) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#8a5a30'; rr(-220, -300, 440, 600, 16); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#4a2e18'; rr(-196, -276, 392, 552, 10); c.fill(); c.fillStyle = '#8a5a30'; c.fillRect(-196, 0, 392, 16); const w = 196 * (1 - .8 * open); c.fillStyle = '#a06a3a'; rr(-196, -276, w, 552, 8); c.fill(); rr(196 - w, -276, w, 552, 8); c.fill();
  c.fillStyle = '#d8b060'; c.beginPath(); c.arc(-196 + w - 22, 0, 9, 0, 7); c.fill(); c.beginPath(); c.arc(196 - w + 22, 0, 9, 0, 7); c.fill(); c.restore(); }
function warnSign(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e9b42a'; c.strokeStyle = '#3a2a10'; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, -100); c.lineTo(110, 90); c.lineTo(-110, 90); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#3a2a10'; rr(-10, -40, 20, 80, 8); c.fill(); c.beginPath(); c.arc(0, 66, 11, 0, 7); c.fill(); c.restore(); }
function recipe(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.06); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#fbf3dc'; rr(-200, -260, 400, 520, 14); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-150, -130 + i * 50); c.lineTo(i % 3 === 2 ? 40 : 150, -130 + i * 50); c.stroke(); } c.fillStyle = K.wine; rr(-150, -220, 220, 40, 10); c.fill(); c.restore(); }
function cal2(x, y, s, k, big) { calendarPage(x, y, s, k, big, ''); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps the captions readable over the green hills
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 110); brick(540, 1060, 1.9, pop(t, T.mat - .6, .45), t, { rot: -.05 }); bottleB(220, 1150, .9, pop(t, T.pro - .3, .45), { glass: '#2c4a32', capsule: '#7a1428' }); crossX(220, 1150, 110, pop(t, T.pro, .45)); }
function shYears(t) { bgPaper(t, .1); cal2(300, 720, .55, pop(t, T.y20 - .3, .45), '1920'); cal2(780, 720, .55, pop(t, T.y33 - .3, .45), '1933'); arrowLine(450, 720, 620, 720, seg(t, T.y20, T.y33 + .2));
  bottleB(540, 1220, 1, pop(t, T.vie - .4, .45), { glass: '#2c4a32', capsule: '#7a1428' }); crossX(540, 1200, 150, pop(t, T.vie - .1, .45)); tag(TX.banned, 540, 1470 - 20, pop(t, T.alc - .4, .45), true, 42); }
function shJuice(t) { bgPaper(t, .1); glass(420, 1180, 1.1, '#6a2a5a', '#3a1040', .7, t); const ck = pop(t, T.no - .4, .45); if (ck > 0) { c.save(); c.translate(780, 900); const z = Math.min(ck, 1.05); c.scale(z, z); c.fillStyle = '#3a8a4a'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-8, 32); c.lineTo(46, -30); c.stroke(); c.restore(); } tag(TX.juice, 540, 470, pop(t, T.suc - .3, .45), true, 48); }
function shBricks(t) { bgPaper(t, .1); tag(TX.cal, 540, 470, pop(t, T.cal - .3, .45), true, 50); const gk = pop(t, S.bricks + .05, .45); if (gk > 0) { c.save(); c.translate(240, 900); c.scale(.9 * Math.min(gk, 1.05), .9 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); }
  arrowLine(380, 900, 520, 900, seg(t, T.ma2 - .6, T.ma2 - .2)); [0, 1, 2].forEach((i) => brick(760, 1000 - i * 150, 1, pop(t, T.ma2 - .4 + i * .15, .4), t)); tag(TX.brick, 540, 1300, pop(t, T.con - .4, .45), false, 40); }
function shWater(t) { bgPaper(t, .1); const d = io(seg(t, T.gal - .4, T.qua + .4)); brick(300, 900 + d * 200, 1 - .6 * d, 1 - d, t); jug(720, 1130, 1.2, pop(t, S.water + .05, .45), .8, d); tag(TX.gallon, 720, 650, pop(t, T.qua - .4, .45), true, 44); }
function shWarning(t) { bgPaper(t, .1); const ok = io(seg(t, T.arm - .3, T.arm + .3)); cupboard(330, 1050, 1, pop(t, T.arm - .6, .45), ok); jug(330, 1000, .6, pop(t, T.bro - .3, .45), .8, 1 - .1 * Math.sin(t)); warnSign(800, 760, 1, pop(t, T.cnf - .2, .45));
  const vk = pop(t, T.ven - .3, .45); if (vk > 0) cal2(800, 1160, .5, vk, '21'); tag(TX.warning, 540, 470, pop(t, T.cnf - .1, .45), true, 36); glass(800, 1460 - 80, .35, '#7a1a3a', '#3a0a1a', .6 * pop(t, T.vin - .5, .45), t); }
function shWink(t) { bgPaper(t, .12); recipe(540, 1000, 1.2, pop(t, S.wink + .05, .45)); jug(860, 1260, .55, pop(t, S.wink + .3, .45), .8, 1); tag(TX.wink, 540, 470, pop(t, T.ric - .4, .45), true, 48); sparkle(540, 800, seg(t, T.ric - .2, T.ric + .6), 10, 120); }
function shSurvive(t) { hills(t, {}); tag(TX.cal, 540, 470, pop(t, T.vig - .3, .45), true, 50); sun(860, 640, 70, t); plateCap(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); brick(380, 1280, 1.1, 1, t, { rot: -.05 }); jug(800, 1280, .8, 1, .75, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.years - .05, shYears, 0, 1], [S.juice - .05, shJuice, 0, 1], [S.bricks - .05, shBricks, 0, 1], [S.water - .05, shWater, 0, 1], [S.warning - .05, shWarning, 0, 1],
  [S.wink - .05, shWink, 0, 1], [S.survive - .05, shSurvive, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
