/* Reel "Chardonnay: the grape that becomes what you make of it" (Dec 2026) — uses kit.js, uses art.js. One of the most planted white grapes
   in the world, fairly neutral on its own: it reflects climate and winemaking. Born in Burgundy, where a village is called Chardonnay
   (Mâconnais); its parents are Pinot and Gouais Blanc (Bowers et al., 1999). Cool: green apple, lemon; warm: peach, pineapple. In Chablis it
   grows on Kimmeridgian marl full of fossil oyster shells (Exogyra virgula). Oak: vanilla, toast; malolactic: butter; lees: bread crust,
   biscuit. The grape of Blanc de Blancs Champagne. Facts: WSET Level 3 (Chardonnay, Burgundy, Champagne), Bourgogne wine board (BIVB).
   Footage: the closing words only; everything else is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'dna', 'climate', 'chablis', 'oak', 'malo', 'lees', 'champ', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/chardonnaymap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CHARDONNAYMAP); };
const T = {
  h2: LNt('hook', 1),
  ch: wordT(LI('who'), 'chardonnay', .1), bou: wordT(LI('who'), 'borgogna', .35), pae: wordT(LI('who'), 'paese', .75),
  fig: wordT(LI('dna'), 'figlio', .3), pin: wordT(LI('dna'), 'pinot', .55), gou: wordT(LI('dna'), 'gouais', .95),
  mel: wordT(LI('climate'), 'mela', .2), lim: wordT(LI('climate'), 'limone', .4), pes: wordT(LI('climate'), 'pesca', .75), ana: wordT(LI('climate'), 'ananas', .95), cal: wordT(LI('climate'), 'caldo', .55),
  fos: wordT(LI('chablis'), 'fossili', .45), ost: wordT(LI('chablis'), 'ostriche', .55), tes: wordT(LI('chablis'), 'tesi', .85),
  bar: wordT(LI('oak'), 'barrique', .15), van: wordT(LI('oak'), 'vaniglia', .6), tos: wordT(LI('oak'), 'tostato', .95),
  mal: wordT(LI('malo'), 'malolattica', .5), bur: wordT(LI('malo'), 'burroso', .95),
  lie: wordT(LI('lees'), 'lieviti', .3), cro: wordT(LI('lees'), 'crosta', .6), bis: wordT(LI('lees'), 'biscotto', .95),
  bdb: wordT(LI('champ'), 'blanc', .3), bia: wordT(LI('champ'), 'bianche', .95),
  p2: wordT(LI('pay'), 'specchio', .6),
};
const PALE = ['#f4efbf', '#dcd486'], GOLD = ['#f0d36a', '#c9a032'];
/* ---------- drawings ---------- */
function soil(x, y, s, k, t) {   // Chablis: vines on the surface, marl full of small fossil oysters below
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
  c.fillStyle = '#d8e8ee'; rr(-400, -330, 800, 660, 34); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-400, -330, 800, 660, 34); c.clip();
  const g = c.createLinearGradient(0, -150, 0, 330); g.addColorStop(0, '#c9b48e'); g.addColorStop(1, '#a8916a'); c.fillStyle = g; c.fillRect(-400, -150, 800, 480);
  c.fillStyle = '#d9ccb0'; c.fillRect(-400, 20, 800, 150); c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 5; i++) c.fillRect(-400, -120 + i * 95, 800, 6);
  for (let i = 0; i < 38; i++) oyster(-370 + rnd(i) * 740, 30 + rnd(i + 50) * 130, .8 + rnd(i + 9) * .5, rnd(i + 4) * 6);
  c.strokeStyle = 'rgba(110,70,30,.7)'; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const vx = -270 + i * 180; c.lineWidth = 4; c.beginPath(); c.moveTo(vx, -150); c.bezierCurveTo(vx - 20, -60, vx + 30, 40, vx + 6, 240); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.moveTo(vx - 4, -40); c.lineTo(vx - 50, 40); c.moveTo(vx + 10, 60); c.lineTo(vx + 60, 140); c.stroke(); }
  for (let i = 0; i < 4; i++) { const vx = -270 + i * 180; c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.beginPath(); c.moveTo(vx, -150); c.lineTo(vx, -230); c.stroke(); vineLeaf(vx - 30, -250, .28, 0, -.3 + Math.sin(t + i) * .04); vineLeaf(vx + 32, -258, .26, 0, .3); }
  c.restore(); c.restore(); }
function tank(x, y, s, k, t) {   // a tank, cut away: pale wine on its lees, a stick stirring them up
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#e8eef0'; rr(-150, -260, 300, 520, 60); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-136, -246, 272, 492, 52); c.clip();
  const g = c.createLinearGradient(0, -180, 0, 246); g.addColorStop(0, '#f6eec0'); g.addColorStop(1, '#e4d27c'); c.fillStyle = g; c.fillRect(-140, -170, 280, 420);
  c.fillStyle = '#efe3c0'; c.beginPath(); c.moveTo(-140, 200); for (let i = 0; i <= 14; i++) c.lineTo(-140 + i * 20, 170 + Math.sin(i * 1.3 + t * 2) * 8); c.lineTo(140, 250); c.lineTo(-140, 250); c.closePath(); c.fill();
  c.fillStyle = 'rgba(200,180,120,.8)'; for (let i = 0; i < 40; i++) { const p = (rnd(i) + t * .05 * (rnd(i + 2) - .5)) % 1, bx = -120 + rnd(i + 7) * 240, by = 230 - Math.abs(Math.sin(t * .9 + i)) * 160 * rnd(i + 11); c.beginPath(); c.arc(bx, by, 3 + rnd(i + 5) * 3, 0, 7); c.fill(); }
  c.restore(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 12; c.lineCap = 'round'; const sw = Math.sin(t * 2.2) * 30; c.beginPath(); c.moveTo(40 + sw * .3, -320); c.lineTo(sw, 200); c.stroke(); c.restore(); }
function fan(t, k) {   // the bunch and what the cellar makes of it, around it
  const I = [[230, 820, (x, y, r) => barrelS(x, y + 6, r / 120, 1)], [850, 820, ARO.butter], [230, 1190, ARO.toast], [850, 1190, (x, y, r) => { for (let i = 0; i < 3; i++) oyster(x - r * .3 + i * r * .3, y + (i % 2 ? -r * .2 : r * .15), r / 34, i * 1.1); }]];
  I.forEach(([x, y, fn], i) => { const kk = pop(t, k + i * .18, .45); if (kk <= 0) return; c.save(); c.globalAlpha = Math.min(1, kk); c.setLineDash([12, 10]); c.strokeStyle = K.gold; c.lineWidth = 5; c.beginPath(); c.moveTo(540, 1000); c.lineTo(lerp(540, x, Math.min(1, kk)), lerp(1000, y, Math.min(1, kk))); c.stroke(); c.restore();
    aromaDisc(fn, x, y, kk, null, { r: 96 }); }); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92);
  fan(t, T.h2 + .15); const bk = pop(t, .45, .5); if (bk > 0) { c.save(); c.translate(540, 1000); c.scale(Math.min(bk, 1.05) * 1.35, Math.min(bk, 1.05) * 1.35); grapes(0, 0, 1, GR.gold, Math.sin(t * 1.2) * .04, 2); c.restore(); }
  tag(TX.cellar, 540, 1400, pop(t, T.h2 + .8, .45), true, 46); }
function shWho(t) { sea(false); if (!CM) return; const M = CM.fr, [fx, fy] = M.pt.fc, [bx0, by0] = M.pt.bourg;
  const [cx, cy, s] = camEase([[0, fx, fy - 60, 1.62], [T.bou - .45, bx0 - 20, by0 + 10, 3.6]], t), gk = io(seg(t, T.bou - .3, T.bou + .4));
  drawMap(M, s, cx, cy, [...['ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'GBR', 'IRL', 'AND', 'MCO', 'NLD', 'AUT', 'CZE', 'DNK', 'SVN', 'HRV', 'DZA', 'TUN', 'MAR', 'LIE', 'SMR'].map((k) => [k, K.land2, '#b49a6c', 2]),
    ['FRA', K.land, '#8a6a3a', 4], ...["Côte-d'Or", 'Saône-et-Loire', 'Yonne'].map((d) => [`FRA/${d}`, `rgba(140,42,79,${.08 + .36 * gk})`, `rgba(94,18,48,${.3 + .6 * gk})`, 2.5])]);
  const [vx, vy] = mapAt(M, 'village', s, cx, cy); pin(vx, vy, pop(t, T.pae - .3, .4)); tag(TX.village, vx, vy + 70, pop(t, T.pae - .2, .4), true, 38);
  tag(TX.bourg, 540, 560, pop(t, T.bou - .2, .45), true, 50); tag(TX.ch, 540, 430, pop(t, S.who + .1, .45), true, 58); flagFR(880, 430, 110, pop(t, S.who + .2, .45)); vignette(); }
function shDna(t) { bgPaper(t, .1); helix(540, 470, .9, t); const sq = pop(t, S.dna + .2, .45);
  [[270, 760, T.pin - .3], [810, 760, T.gou - .3], [540, 1180, T.fig - .3]].forEach(([x, y, at]) => slotQ(x, y, 118, sq * (1 - seg(t, at, at + .25))));
  [[270, T.pin, GR.black, TX.pinot, 0], [810, T.gou, GR.white, TX.gouais, 1]].forEach(([x, at, cols, n, i]) => { const k = pop(t, at - .3, .45); if (k <= 0) return; c.save(); c.translate(x, 760); c.scale(Math.min(k, 1.05) * 1.12, Math.min(k, 1.05) * 1.12); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 4 + 2); c.restore(); tag(n, x, 950, k, true, 38);
    const lk = seg(t, at + .1, at + .7); if (lk > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 995); c.quadraticCurveTo(x, 1080, lerp(x, 540, lk), lerp(995, 1080, lk)); c.stroke(); c.restore(); } });
  const ck = pop(t, T.fig - .3, .5); if (ck > 0) { c.save(); c.translate(540, 1180); c.scale(Math.min(ck, 1.05) * 1.1, Math.min(ck, 1.05) * 1.1); grapes(0, 0, 1, GR.gold, 0, 9); c.restore(); tag(TX.ch, 540, 1370, ck, true, 44); } }
function shClimate(t) { bgPaper(t, .1); const bk = pop(t, S.climate + .1, .45), mk = io(seg(t, T.mel - .2, T.ana));
  if (bk > 0) { c.save(); c.globalAlpha = Math.min(1, bk); const g = c.createLinearGradient(140, 0, 940, 0); g.addColorStop(0, '#7fb0d8'); g.addColorStop(.5, '#f2d48a'); g.addColorStop(1, '#e8743a'); c.fillStyle = g; rr(140, 1150, 800, 34, 17); c.fill();
    c.fillStyle = K.foam; c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.arc(lerp(170, 910, mk), 1167, 30, 0, 7); c.fill(); c.stroke(); c.restore(); }
  tag(TX.cool, 250, 1250, bk, false, 38); tag(TX.warm, 830, 1250, pop(t, T.cal - .2, .45), false, 38);
  glass(540, 560, .7 * Math.min(1, pop(t, S.climate + .15, .45)), mixC(PALE[0], GOLD[0], mk), mixC(PALE[1], GOLD[1], mk), .8, t);
  [['apple', TX.apple, T.mel, 190], ['lemon', TX.lemon, T.lim, 420], ['peach', TX.peach, T.pes, 660], ['pineapple', TX.pine, T.ana, 890]].forEach(([f, n, a, x]) => aromaDisc(f, x, 880, pop(t, a - .3, .45), n, { r: 88, size: 32 })); }
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
function mixC(a, b, k) { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; }
function shChablis(t) { bgPaper(t, .1); soil(540, 930, 1.0, pop(t, S.chablis + .1, .5), t); tag(TX.chablis, 540, 430, pop(t, S.chablis + .15, .45), true, 58);
  const fk = pop(t, T.fos - .2, .45); if (fk > 0) { c.save(); c.globalAlpha = .9 * Math.min(1, fk); c.strokeStyle = K.wine; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -NOW * 30; rr(150, 930 + 20, 780, 150, 20); c.stroke(); c.restore(); }
  tag(TX.fossils, 540, 1335, fk, true, 44); }
function shOak(t) { bgPaper(t, .1); barrelS(540, 720, 1.5, pop(t, S.oak + .1, .5)); tag(TX.oak, 540, 430, pop(t, T.bar - .2, .45), true, 54);
  aromaDisc('vanilla', 300, 1150, pop(t, T.van - .3, .45), TX.vanilla, { r: 100 }); aromaDisc('toast', 780, 1150, pop(t, T.tos - .3, .45), TX.toast, { r: 100 }); }
function shMalo(t) { bgPaper(t, .1); const ak = pop(t, S.malo + .1, .45), bk = pop(t, T.bur - .4, .45);
  aromaDisc('apple', 280, 880, ak, null, { r: 130 }); const lk = seg(t, T.mal - .2, T.bur - .3); if (lk > 0) arrowLine(430, 880, 640, 880, lk, K.gold);
  aromaDisc('butter', 800, 880, bk, null, { r: 130 }); tag(TX.malo, 540, 470, pop(t, T.mal - .3, .45), true, 54); tag(TX.butter, 800, 1090, pop(t, T.bur - .2, .45), true, 44); }
function shLees(t) { bgPaper(t, .1); tank(330, 900, .95, pop(t, S.lees + .1, .5), t); tag(TX.lees, 330, 1280, pop(t, T.lie - .2, .45), true, 44);
  aromaDisc('toast', 790, 680, pop(t, T.cro - .3, .45), TX.crust, { r: 100 }); aromaDisc('biscuit', 790, 1060, pop(t, T.bis - .3, .45), TX.biscuit, { r: 100 }); }
function shChamp(t) { bgPaper(t, .1); flute(380, 880, 1.25, pop(t, S.champ + .1, .5), t);
  const bk = pop(t, T.bia - .45, .45); if (bk > 0) { c.save(); c.translate(780, 860); c.scale(Math.min(bk, 1.05) * 1.25, Math.min(bk, 1.05) * 1.25); grapes(0, 0, 1, GR.gold, Math.sin(t * 1.2) * .04, 5); c.restore(); }
  tag(TX.bdb, 540, 430, pop(t, T.bdb - .25, .45), true, 58); tag(TX.white, 780, 1100, pop(t, T.bia - .25, .45), false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.who - .05, shWho, 0, 1], [S.dna - .05, shDna, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.chablis - .05, shChablis, 0, 1], [S.oak - .05, shOak, 0, 1],
  [S.malo - .05, shMalo, 0, 1], [S.lees - .05, shLees, 0, 1], [S.champ - .05, shChamp, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
