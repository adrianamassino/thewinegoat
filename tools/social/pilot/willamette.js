/* Reel "Willamette Valley: Oregon's Pinot Noir" (Dec 2026) — uses kit.js, uses art.js. Willamette Valley, Oregon, around the 45th
   parallel north; first Pinot Noir planted in 1965; cool climate, Pacific air cooling summer afternoons and keeping the acidity; soils
   include volcanic Jory and marine sedimentary Willakenzie; Pinot Noir about three quarters of the valley's plantings; at a 1979 tasting in
   Paris an Oregon Pinot Noir finished near the top (Wine with Seth, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'parallel', 'y1965', 'climate', 'soils', 'share', 'paris', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/willamettemap.js']]);
let WL = null; KIT.after = () => { WL = mapP(window.WILLAMETTEMAP); };
const T = {
  sta: wordT(LI('hook'), 'stati', .05), pin: wordT(LI('hook'), 'pinot', .5), wil: wordT(LI('hook'), 'willamette', .75), ore: wordT(LI('hook'), 'oregon', .95),
  p45: wordT(LI('parallel'), '45', .6), par: wordT(LI('parallel'), 'parallelo', .8),
  y65: wordT(LI('y1965'), '1965', .9),
  fre: wordT(LI('climate'), 'fresco', .2), pac: wordT(LI('climate'), 'pacifico', .35), pom: wordT(LI('climate'), 'pomeriggi', .55), aci: wordT(LI('climate'), 'lacidità', .95),
  jor: wordT(LI('soils'), 'jory', .4), vul: wordT(LI('soils'), 'vulcanico', .5), wk: wordT(LI('soils'), 'willakenzie', .75), mar: wordT(LI('soils'), 'marina', .95),
  tre: wordT(LI('share'), 'tre', .5), qua: wordT(LI('share'), 'quarti', .6),
  y79: wordT(LI('paris'), '1979', .1), pa2: wordT(LI('paris'), 'parigi', .45), pri: wordT(LI('paris'), 'primi', .95),
  p2: wordT(LI('pay'), 'oregon', .9),
};
const PN = ['#6a4a7a', '#28142e'], RED = ['#b83a4a', '#681424'];
/* ---------- drawings ---------- */
function fir(x, y, h, dark) { c.save(); c.fillStyle = dark ? '#141a24' : '#3a5a3a'; for (let i = 0; i < 3; i++) { const yy = y - h * (.3 + i * .25), w = h * (.36 - i * .08); c.beginPath(); c.moveTo(x, yy - h * .3); c.lineTo(x + w, yy + h * .1); c.lineTo(x - w, yy + h * .1); c.closePath(); c.fill(); } c.fillStyle = dark ? '#141a24' : '#5a3e24'; c.fillRect(x - h * .03, y - h * .2, h * .06, h * .2); c.restore(); }
function oregonValley(dark) {   // forested hills around a valley floor of vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d0e0ea'); g.addColorStop(1, dark ? '#262c40' : '#f0ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1c2232' : '#8a9aa0'; c.beginPath(); c.moveTo(-20, 820); [[160, 680], [360, 760], [560, 640], [760, 740], [960, 660], [1100, 720], [1100, 860], [-20, 860]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  for (let i = 0; i < 16; i++) fir(20 + i * 70, 860 + (i % 3) * 14, 120 + (i % 4) * 20, dark);
  const hill = new Path2D('M-20,1100 Q300,920 600,1000 Q860,1060 1100,960 L1100,1920 L-20,1920 Z'); c.fillStyle = dark ? '#18202e' : '#9cb072'; c.fill(hill);
  c.save(); c.clip(hill); c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#4f6e2e'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([2, 26]); for (let i = 0; i < 11; i++) { const y = 1000 + i * 75; c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 18 * Math.sin(x / 260 + i)); c.stroke(); } c.restore(); }
function soilBlock(x, y, w, h, k, kind) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = kind ? '#c8a878' : '#9a4a30'; rr(-w / 2, -h / 2, w, h, 18); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 18); c.clip();
  for (let i = 0; i < 36; i++) { const px = -w / 2 + rnd(i + kind * 40) * w, py = -h / 2 + rnd(i + 9 + kind * 40) * h; if (!kind) { c.fillStyle = i % 3 ? '#5a2a1a' : '#2e2a2a'; c.beginPath(); c.ellipse(px, py, 8 + rnd(i) * 10, 6 + rnd(i + 2) * 7, rnd(i) * 3, 0, 7); c.fill(); }
    else { c.strokeStyle = 'rgba(120,90,50,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-w / 2, py); c.lineTo(w / 2, py + 6); c.stroke(); if (i % 6 === 0) { c.fillStyle = '#f4ead2'; c.beginPath(); c.arc(px, py, 8, Math.PI, 0); c.fill(); } } }
  c.restore(); c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function sprout(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -60, 0, -120); c.stroke();
  vineLeaf(-30, -130, .32, 0, -.5); vineLeaf(30, -140, .32, 0, .5); vineLeaf(0, -170, .32, 0, 0); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { oregonValley(false); popGlass(540, 1460, .8, pop(t, T.pin - .3, .45), RED, t); tag('Oregon', 540, 620, pop(t, T.ore - .3, .45), true, 36); tag('Stati Uniti', 540, 540, pop(t, T.sta - .1, .45), false, 30);
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 90); }
function shParallel(t) { sea(false); if (!WL) return; const M = WL.wl, s = 1.1, cx = 520, cy = 600;
  drawMap(M, s, cx, cy, [['USA', K.land2, '#8a6a3a', 2], ['USA/Washington', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['USA/Oregon', K.land, '#8a6a3a', 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Willamette || [], 1, s, 6); riverLine(M.riv.Columbia || [], 1, s, 7); c.restore();
  const kl = io(seg(t, T.p45 - .4, T.par + .2)); if (kl > 0) { const [, y45] = atMap(0, 624, s, cx, cy); c.save(); c.strokeStyle = K.wine; c.lineWidth = 6; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(0, y45); c.lineTo(W * kl, y45); c.stroke(); c.restore(); tag('45° N', 900, y45 - 50, pop(t, T.p45 - .2, .45), true, 36); }
  [['portland', 'Portland'], ['salem', 'Salem'], ['eugene', 'Eugene']].forEach(([k, n], i) => { const [x, y] = mapAt(M, k, s, cx, cy); disc(x, y, 9); tag(n, x + 110, y, pop(t, S.parallel + .1 + i * .15, .45), false, 28); });
  tag('Willamette Valley', 300, 1340, pop(t, S.parallel + .3, .45), true, 34); tag(TX.parallel, 540, 1470, pop(t, T.par, .45), true, 32); vignette(); }
function shY1965(t) { bgPaper(t, .12); calendarPage(540, 620, .6, pop(t, S.y1965 + .05, .45), '1965', ''); c.fillStyle = '#c8b48a'; c.fillRect(0, 1180, W, 40); sprout(540, 1190, 1.6, pop(t, S.y1965 + .3, .45));
  grapes(640, 1060, .35 * Math.min(1.05, pop(t, T.y65 - .3, .45)), PN, .1, 2); tag(TX.y1965, 540, 1450, pop(t, T.y65, .45), true, 32); }
function shClimate(t) { oregonValley(false); c.fillStyle = '#7ab0c8'; c.fillRect(0, 0, 120, H); const kw = io(seg(t, T.pac - .4, T.pom + .4));
  for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, kw * 1.4 - i * .12)); if (k <= 0) continue; c.save(); c.globalAlpha = .85; c.strokeStyle = '#e6f4fa'; c.lineWidth = 10; c.lineCap = 'round'; const y = 520 + i * 90; c.beginPath(); c.moveTo(60, y); c.bezierCurveTo(300, y - 40, 600, y + 40, 60 + 900 * k, y); c.stroke(); c.restore(); }
  sun(860, 300, 60, t); thermoM(900, 640, .6, pop(t, T.fre - .3, .45), .45, '#6aa8e0'); tag('aria del Pacifico', 400, 470, pop(t, T.pac - .2, .45), true, 34); const pg = c.createLinearGradient(0, 1300, 0, 1440); pg.addColorStop(0, 'rgba(246,236,212,0)'); pg.addColorStop(1, K.paper); c.fillStyle = pg; c.fillRect(0, 1300, W, H - 1300);
  tag(TX.climate, 540, 1450, pop(t, T.aci - .3, .45), true, 30); }
function shSoils(t) { bgPaper(t, .12); soilBlock(300, 860, 360, 460, pop(t, Math.min(T.jor - .4, S.soils + .1), .45), 0); soilBlock(780, 860, 360, 460, pop(t, T.wk - .4, .45), 1);
  tag('Jory', 300, 1140, pop(t, T.jor - .2, .45), true, 40); tag('vulcanico', 300, 1210, pop(t, T.vul - .2, .45), false, 30); tag('Willakenzie', 780, 1140, pop(t, T.wk - .2, .45), true, 40); tag('marino', 780, 1210, pop(t, T.mar - .2, .45), false, 30); }
function shShare(t) { bgPaper(t, .12); pie(620, 840, 280, .75 * io(seg(t, S.share + .1, S.share + 1.1)), pop(t, S.share + .05, .45), K.wine); grapes(240, 760, .8 * Math.min(1.05, pop(t, S.share + .2, .45)), PN, .05, 4);
  const kt = pop(t, T.qua - .2, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); disc(860, 560, 90); txt('≈ 3/4', 860, 578, 48, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.share, 540, 1450, pop(t, T.qua, .45), true, 32); }
function shParis(t) { bgPaper(t, .12); calendarPage(300, 620, .5, pop(t, S.paris + .05, .45), '1979', ''); tag('Parigi', 300, 860, pop(t, T.pa2 - .3, .45), true, 40);
  laurel(760, 900, 1.1, pop(t, T.pri - .7, .45));
  popGlass(760, 930, .7, pop(t, S.paris + .15, .45), RED, t); tag(TX.paris, 540, 1450, pop(t, T.pri, .45), true, 26); }
function shPay(t) { oregonValley(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.parallel - .05, shParallel, 0, 0], [S.y1965 - .05, shY1965, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.share - .05, shShare, 0, 1],
  [S.paris - .05, shParis, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
