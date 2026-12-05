/* Reel "Sauvignon Blanc: why it smells of cut grass" (Dec 2026) — uses kit.js, uses art.js. The name comes from French "sauvage" (wild);
   born in France, between the Loire and Bordeaux; with Cabernet Franc it is a parent of Cabernet Sauvignon (UC Davis, 1997); the green
   aromas come from methoxypyrazines, the same molecules as in green peppers, which the nose perceives at a few parts per trillion (a drop
   in an Olympic pool would do); cool climates: grass and green pepper; more sun: passion fruit and grapefruit; Sancerre and Pouilly-Fumé
   on the Loire; New Zealand (Marlborough) made it famous in the 1980s, and today it is about two vines in three there (NZ Winegrowers,
   vineyard register 2024). Facts: WSET Level 3 (Sauvignon Blanc), NZ Winegrowers. Footage: dewy grass (hook), the New Zealand coast,
   a sunrise over the sea (the last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'home', 'parent', 'pyr', 'drop', 'climate', 'loire', 'nz', 'share', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp'], ['map', 'tools/social/pilot/sauvignonmap.js']]);
let SM = null; KIT.after = () => { SM = mapP(window.SAUVIGNONMAP); };
const T = {
  h2: LNt('hook', 1),
  sb: wordT(LI('who'), 'sauvignon', .15), sauv: wordT(LI('who'), 'sauvage', .75), sel: wordT(LI('who'), 'selvatico', .95),
  loi: wordT(LI('home'), 'loira', .6), bdx: wordT(LI('home'), 'bordeaux', .95),
  cf: wordT(LI('parent'), 'franc', .35), cs: wordT(LI('parent'), 'sauvignon', .95),
  pir: wordT(LI('pyr'), 'pirazine', .4), pep: wordT(LI('pyr'), 'peperone', .95),
  gocc: wordT(LI('drop'), 'goccia', .6), pisc: wordT(LI('drop'), 'piscina', .85),
  erba: wordT(LI('climate'), 'erba', .3), sole: wordT(LI('climate'), 'sole', .55), pass: wordT(LI('climate'), 'passione', .75), pom: wordT(LI('climate'), 'pompelmo', .95),
  san: wordT(LI('loire'), 'sancerre', .5), pou: wordT(LI('loire'), 'pouillyfumé', .75), tesi: wordT(LI('loire'), 'tesi', .95),
  nz: wordT(LI('nz'), 'zelanda', .4), y80: wordT(LI('nz'), 'ottanta', .55),
  tre: wordT(LI('share'), 'tre', .5),
  p2: wordT(LI('pay'), 'star', .6),
};
const PALE = ['#f4efbf', '#dcd486'];
/* ---------- drawings ---------- */
function pyrazine(x, y, s, t, k) {   // a methoxypyrazine (IBMP), drawn as chemists do: the six-membered ring with two N, a methoxy and an isobutyl group
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03); disc(0, 0, 220); c.translate(-50, -10);
  c.strokeStyle = K.ink; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; const P = [[0, -70], [60.6, -35], [60.6, 35], [0, 70], [-60.6, 35], [-60.6, -35]];
  c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke(); c.beginPath(); c.arc(0, 0, 38, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(60.6, -35); c.lineTo(112, -66); c.moveTo(138, -66); c.lineTo(190, -35); c.moveTo(60.6, 35); c.lineTo(121, 70); c.lineTo(121, 132); c.lineTo(68, 166); c.moveTo(121, 132); c.lineTo(174, 166); c.stroke();
  [[0, -70, 'N'], [0, 70, 'N'], [125, -70, 'O']].forEach(([a, b, l]) => { c.fillStyle = 'rgba(251,246,232,1)'; c.beginPath(); c.arc(a, b, 22, 0, 7); c.fill(); txt(l, a, b + 2, 38, { w: 800, col: l === 'N' ? '#2a5aa8' : '#b3262e' }); }); c.restore(); }
function pool(x, y, s, k) {   // an Olympic pool seen from above: lanes and ropes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#e9e4d6'; rr(-330, -190, 660, 380, 26); c.fill(); c.shadowColor = 'transparent'; const g = c.createLinearGradient(0, -170, 0, 170); g.addColorStop(0, '#6cc2e0'); g.addColorStop(1, '#2f8fbf'); c.fillStyle = g; rr(-310, -170, 620, 340, 14); c.fill();
  for (let i = 1; i < 8; i++) { const yy = -170 + i * 340 / 8; c.setLineDash([16, 10]); c.strokeStyle = i % 2 ? '#ffffff' : '#e8404a'; c.lineWidth = 5; c.beginPath(); c.moveTo(-300, yy); c.lineTo(300, yy); c.stroke(); } c.setLineDash([]);
  c.strokeStyle = 'rgba(20,60,110,.5)'; c.lineWidth = 6; for (let i = 0; i < 8; i++) { const yy = -170 + (i + .5) * 340 / 8; c.beginPath(); c.moveTo(-250, yy); c.lineTo(250, yy); c.stroke(); } c.restore(); }
function vinePlant(x, y, s, k, on, t) {   // a vine: trunk, arms, leaves and a bunch; on 0..1: from grey to its colours
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); if (on < 1) c.filter = `grayscale(${1 - on}) opacity(${lerp(.45, 1, on)})`;
  c.strokeStyle = '#7a5530'; c.lineCap = 'round'; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 170); c.bezierCurveTo(-14, 90, 16, 40, 0, -30); c.stroke(); c.lineWidth = 12; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(-60, -40, -120, -24); c.moveTo(0, -30); c.quadraticCurveTo(60, -44, 120, -26); c.stroke();
  vineLeaf(-96, -84, .36, 0, -.3); vineLeaf(92, -92, .38, 0, .3); vineLeaf(0, -128, .4, 0, Math.sin(t * 1.4) * .05);
  c.save(); c.translate(-50, 20); c.scale(.62, .62); grapes(0, 0, 1, GR.white, Math.sin(t * 1.2 + x) * .05, 2); c.restore(); c.filter = 'none'; c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: dewy grass in the morning sun
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96);
  pyrazine(540, 1050, .78, t, pop(t, T.h2 - .15, .5)); tag(TX.mol, 540, 1290, pop(t, T.h2 + .1, .45), true, 50); }
function shWho(t) { bgPaper(t, .15); const bk = pop(t, S.who + .1, .5);
  if (bk > 0) { vineLeaf(330, 560, .62 * Math.min(bk, 1.05), 0, -.35 + Math.sin(t) * .03); vineLeaf(770, 590, .52 * Math.min(bk, 1.05), 0, .4 - Math.sin(t) * .03);
    c.save(); c.translate(540, 840); c.scale(Math.min(bk, 1.05) * 1.9, Math.min(bk, 1.05) * 1.9); grapes(0, 0, 1, GR.white, Math.sin(t * 1.2) * .04, 6); c.restore(); }
  tag(TX.sb, 540, 1170, pop(t, T.sb - .2, .45), true, 58); tag(TX.sauvage, 540, 1280, pop(t, T.sauv - .2, .45), false, 40); }
function shHome(t) { sea(false); if (!SM) return; const M = SM.fr, [fx, fy] = M.pt.fc, s = 1.62, cx = fx, cy = fy - 60, gk = io(seg(t, T.bdx - .4, T.bdx + .3));
  drawMap(M, s, cx, cy, [...['ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'GBR', 'IRL', 'AND', 'MCO', 'NLD', 'AUT', 'CZE', 'DNK', 'SVN', 'HRV', 'DZA', 'TUN', 'MAR', 'LIE', 'SMR', 'VAT'].map((k) => [k, K.land2, '#b49a6c', 2]),
    ['FRA', K.land, '#8a6a3a', 4], ['FRA/Gironde', `rgba(140,42,79,${.12 + .4 * gk})`, K.wine, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Loire, io(seg(t, T.loi - .8, T.loi + .4)), s, 8); c.restore();
  const [ox, oy] = mapAt(M, 'orleans', s, cx, cy); tag(TX.loire, ox + 10, oy - 70, pop(t, T.loi - .1, .45), true, 42);
  const [bx, by] = mapAt(M, 'bordeaux', s, cx, cy); pin(bx, by, pop(t, T.bdx - .2, .4)); tag(TX.bordeaux, bx + 170, by + 40, pop(t, T.bdx - .1, .4), true, 40);
  flagFR(540, 400, 140, pop(t, S.home + .1, .45)); vignette(); }
function shParent(t) { bgPaper(t, .1); const ak = pop(t, S.parent + .1, .45), fk = pop(t, T.cf - .3, .45), ck = pop(t, T.cs - .35, .5);
  slotQ(810, 760, 120, pop(t, S.parent + .3, .45) * (1 - seg(t, T.cf - .3, T.cf - .05))); slotQ(540, 1180, 120, pop(t, S.parent + .45, .45) * (1 - seg(t, T.cs - .35, T.cs - .1)));
  [[270, ak, GR.white, TX.sb, 0], [810, fk, GR.black, TX.cf, 1]].forEach(([x, k, cols, n, i]) => { if (k <= 0) return; c.save(); c.translate(x, 760); c.scale(Math.min(k, 1.05) * 1.15, Math.min(k, 1.05) * 1.15); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 4 + 1); c.restore();
    tag(n, x, 950, k, true, i ? 36 : 34); });
  const lk = seg(t, T.cf + .1, T.cs - .3); if (lk > 0) [270, 810].forEach((x) => { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 995); c.quadraticCurveTo(x, 1080, lerp(x, 540, lk), lerp(995, 1080, lk)); c.stroke(); c.restore(); });
  if (ck > 0) { c.save(); c.translate(540, 1180); c.scale(Math.min(ck, 1.05) * 1.1, Math.min(ck, 1.05) * 1.1); grapes(0, 0, 1, GR.black, 0, 8); c.restore(); tag(TX.cs, 540, 1370, ck, true, 42); } }
function shPyr(t) { bgPaper(t, .1); pyrazine(540, 660, 1.05, t, pop(t, S.pyr + .1, .5)); tag(TX.pyr, 540, 400, pop(t, T.pir - .2, .45), true, 54);
  aromaDisc('grass', 300, 1140, pop(t, S.pyr + .35, .45), TX.grass, { r: 100 }); aromaDisc('pepper', 780, 1140, pop(t, T.pep - .3, .45), TX.pepper, { r: 100 }); }
function shDrop(t) { bgPaper(t, .1); pool(540, 1010, 1.25, pop(t, S.drop + .1, .5));
  const f = seg(t, T.gocc - .7, T.gocc), y = lerp(330, 1010, f * f); if (f > 0 && f < 1) { c.save(); c.translate(540, y); c.fillStyle = '#d8b44a'; c.beginPath(); c.moveTo(0, -46); c.bezierCurveTo(26, -10, 34, 8, 34, 18); c.arc(0, 18, 34, 0, Math.PI); c.bezierCurveTo(-34, 8, -26, -10, 0, -46); c.fill(); c.restore(); }
  for (let i = 0; i < 3; i++) { const r = seg(t, T.gocc + i * .35, T.gocc + i * .35 + 1.6); if (r <= 0 || r >= 1) continue; c.save(); c.globalAlpha = 1 - r; c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.beginPath(); c.ellipse(540, 1010, 30 + r * 300, (30 + r * 300) * .5, 0, 0, 7); c.stroke(); c.restore(); }
  tag(TX.drop, 540, 470, pop(t, T.gocc - .5, .45), true, 50); tag(TX.pool, 540, 1330, pop(t, T.pisc - .2, .45), false, 42); }
function shClimate(t) { bgPaper(t, .1); const lk = pop(t, S.climate + .1, .45), rk = pop(t, T.sole - .35, .45);
  [[290, lk, 'rgba(190,210,220,.45)'], [790, rk, 'rgba(248,222,150,.45)']].forEach(([x, k, col]) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = col; rr(x - 220, 360, 440, 1050, 40); c.fill(); c.restore(); });
  if (lk > 0) cloud(290, 580, .9 * Math.min(1, lk), t); if (rk > 0) sun(790, 580, 66 * Math.min(1, rk), t);
  tag(TX.cool, 290, 430, lk, true, 40); tag(TX.warm, 790, 430, rk, true, 40);
  aromaDisc('grass', 290, 860, pop(t, T.erba - .3, .45), TX.grass, { r: 92 }); aromaDisc('pepper', 290, 1170, pop(t, T.erba, .45), TX.pepper, { r: 92 });
  aromaDisc('passion', 790, 860, pop(t, T.pass - .3, .45), TX.passion, { r: 92, size: 30 }); aromaDisc('grapefruit', 790, 1170, pop(t, T.pom - .3, .45), TX.grapefruit, { r: 92 }); }
function shLoire(t) { sea(false); if (!SM) return; const M = SM.fr, [fx, fy] = M.pt.fc, [sx0, sy0] = M.pt.sancerre;
  const [cx, cy, s] = camEase([[0, fx, fy - 60, 1.62], [S.loire + .25, sx0 - 10, sy0 + 25, 6.5]], t), zk = seg(s, 2.5, 5.5);
  drawMap(M, s, cx, cy, [...['ESP', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'GBR', 'AND', 'MCO', 'NLD'].map((k) => [k, K.land2, '#b49a6c', 2]), ['FRA', K.land, '#8a6a3a', 4]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Loire, 1, s, 9); c.restore();
  [['sancerre', TX.sancerre, T.san, -1], ['pouilly', TX.pouilly, T.pou, 1]].forEach(([p, n, a, side]) => { const [px, py] = mapAt(M, p, s, cx, cy), k = pop(t, a - .3, .45); pin(px, py, k); if (zk > 0) tag(n, px + side * 170, py + (side < 0 ? -60 : 70), k, true, 42); });
  tag(TX.loire, 540, 420, pop(t, S.loire + .1, .45), true, 52); tag(TX.fresh, 540, 1380, pop(t, T.tesi - .3, .45), false, 42); vignette(); }
function shNz(t) { topShade(.55); bottomShade(.55);   // footage: the New Zealand coast from a drone
  flagNZ(540, 430, 210, pop(t, S.nz + .1, .45)); tag(TX.nz, 540, 590, pop(t, T.nz - .2, .45), true, 54); tag(TX.y80, 540, 1300, pop(t, T.y80 - .2, .45), true, 50); }
function shShare(t) { bgPaper(t, .15); const on = io(seg(t, T.tre - .4, T.tre + .2));
  [270, 540, 810].forEach((x, i) => vinePlant(x, 900, 1.1, pop(t, S.share + .1 + i * .2, .45), i < 2 ? on : 0, t));
  flagNZ(540, 430, 160, pop(t, S.share + .2, .45)); tag(TX.share, 540, 1290, pop(t, T.tre - .1, .45), true, 56); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: sunrise over the sea
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.who - .05, shWho, 0, 1], [S.home - .05, shHome, 0, 1], [S.parent - .05, shParent, 0, 1], [S.pyr - .05, shPyr, 0, 1], [S.drop - .05, shDrop, 0, 1],
  [S.climate - .05, shClimate, 0, 1], [S.loire - .05, shLoire, 0, 1], [S.nz - .05, shNz, 1, 0], [S.share - .05, shShare, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
