/* Reel "Gewürztraminer: roses and lychee in a glass" (Dec 2026) — uses kit.js, uses art.js. "Gewürz" is German for spice; "Traminer"
   comes from Tramin (Termeno), a village in South Tyrol; pink-skinned berries, deep yellow wine; lychee, rose, ginger; it shares a molecule
   with lychee, cis-rose oxide; at its best in Alsace, often soft and off-dry; low acidity, high alcohol and body, an almost oily texture;
   good with spicy food such as Thai. Facts: WSET Level 3 (Alsace, Gewurztraminer), Wine Grapes (Robinson, Harding, Vouillamoz).
   Footage: roses (hook and the last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'name', 'pink', 'nose', 'rose', 'alsace', 'body', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/gewurzmap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GEWURZMAP); };
const T = {
  h2: LNt('hook', 1), uva: wordT(LI('hook', 1), 'nelluva', .95),
  gw: wordT(LI('who'), 'gewürztraminer', .15), spe: wordT(LI('who'), 'spezia', .95),
  tra: wordT(LI('name'), 'traminer', .1), ter: wordT(LI('name'), 'termeno', .4), aa: wordT(LI('name'), 'adige', .95),
  ros: wordT(LI('pink'), 'rosa', .35), gia: wordT(LI('pink'), 'giallo', .85),
  lit: wordT(LI('nose'), 'litchi', .55), rosa: wordT(LI('nose'), 'rosa', .75), zen: wordT(LI('nose'), 'zenzero', .95),
  mol: wordT(LI('rose'), 'molecola', .55), oss: wordT(LI('rose'), 'ossido', .85),
  als: wordT(LI('alsace'), 'alsazia', .3), mor: wordT(LI('alsace'), 'morbido', .7), dol: wordT(LI('alsace'), 'dolce', .95),
  aci: wordT(LI('body'), 'acidità', .2), cor: wordT(LI('body'), 'corpo', .5), ole: wordT(LI('body'), 'oleoso', .95),
  spz: wordT(LI('food'), 'speziata', .45), tha: wordT(LI('food'), 'thailandese', .95),
  p2: wordT(LI('pay'), 'riconosci', .6),
};
const GOLDW = ['#f2cf52', '#c99a1e'];
/* ---------- drawings ---------- */
function roseOxide(x, y, s, t, k) {   // cis-rose oxide, drawn as chemists do: a six-membered ring with an oxygen, a methyl, and a 2-methylpropenyl chain
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03); disc(0, 0, 190); c.translate(-30, 10);
  c.strokeStyle = K.ink; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; const P = [[0, -64], [55, -32], [55, 32], [0, 64], [-55, 32], [-55, -32]];
  c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(-55, 32); c.lineTo(-108, 64); c.moveTo(55, -32); c.lineTo(108, -64); c.lineTo(160, -32); c.moveTo(114, -54); c.lineTo(164, -24); c.moveTo(160, -32); c.lineTo(212, -64); c.moveTo(160, -32); c.lineTo(160, 28); c.stroke();
  c.fillStyle = 'rgba(251,246,232,1)'; c.beginPath(); c.arc(0, -64, 22, 0, 7); c.fill(); txt('O', 0, -62, 38, { w: 800, col: '#b3262e' }); c.restore(); }
function thaiBowl(x, y, s, k, t) {   // a bowl of Thai curry, with herbs and a chilli, steam rising
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = '#fbfbf6'; c.beginPath(); c.moveTo(-210, -10); c.quadraticCurveTo(-190, 150, 0, 160); c.quadraticCurveTo(190, 150, 210, -10); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#3a6ab0'; c.lineWidth = 6; c.beginPath(); c.moveTo(-200, 30); c.quadraticCurveTo(0, 70, 200, 30); c.stroke();
  const g = c.createRadialGradient(-40, -20, 10, 0, -10, 210); g.addColorStop(0, '#f6a24a'); g.addColorStop(1, '#d8641e'); c.fillStyle = g; c.beginPath(); c.ellipse(0, -10, 210, 46, 0, 0, 7); c.fill();
  [[-90, -20], [-20, -30], [60, -14], [120, -28], [10, 0]].forEach(([a, b], i) => { c.fillStyle = i % 2 ? '#4f9a2a' : '#6fbe3a'; c.beginPath(); c.ellipse(a, b, 20, 9, i * .8, 0, 7); c.fill(); });
  c.fillStyle = '#fff4dc'; [[-50, -6], [90, -2], [-130, -8]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 16, 8, .3, 0, 7); c.fill(); });
  c.save(); c.translate(150, 120); c.rotate(-.5); c.fillStyle = '#d0262e'; c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(0, -26, 60, -6); c.quadraticCurveTo(70, 4, 56, 10); c.quadraticCurveTo(0, 20, -70, 0); c.fill(); c.fillStyle = '#4f8a2a'; rr(56, -14, 26, 22, 8); c.fill(); c.restore();
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const p = (t * .4 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI); c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -70 - j * 12 - p * 50, xx = -60 + i * 60 + Math.sin(j * .7 + t * 2 + i) * 12; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); }
  c.restore(); }
function oilDrop(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-14, 0, 4, 0, 10, 60); g.addColorStop(0, '#fff1a8'); g.addColorStop(1, '#d9a21e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -70); c.bezierCurveTo(40, -16, 52, 10, 52, 26); c.arc(0, 26, 52, 0, Math.PI); c.bezierCurveTo(-52, 10, -40, -16, 0, -70); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-18, 20, 9, 17, .3, 0, 7); c.fill(); c.restore(); }
function euMap(t, keys, hl) { const M = GM.eu, [cx, cy, s] = camEase(keys, t);
  drawMap(M, s, cx, cy, [...['FRA', 'CHE', 'AUT', 'DEU', 'SVN', 'HRV', 'LIE', 'MCO', 'SMR', 'LUX', 'BEL', 'NLD', 'CZE', 'ESP', 'AND', 'HUN', 'SVK', 'POL', 'BIH', 'GBR', 'ITA'].map((k) => [k, hl.land.includes(k) ? K.land : K.land2, hl.land.includes(k) ? '#8a6a3a' : '#b49a6c', hl.land.includes(k) ? 3.5 : 2]),
    ...hl.prov.map(([p, a]) => [p, `rgba(140,42,79,${.1 + .42 * a})`, `rgba(94,18,48,${.3 + .6 * a})`, 3])]); return [M, cx, cy, s]; }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.55);   // footage: pink roses in bloom
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 100);
  const bk = pop(t, T.h2 - .1, .5); if (bk > 0) { c.save(); c.translate(540, 1030); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); disc(0, 0, 150); c.translate(0, 10); c.scale(.85, .85); grapes(0, 0, 1, GR.pink, Math.sin(t * 1.3) * .04, 3); c.restore(); }
  tag(TX.nothing, 540, 1270, pop(t, T.h2 + .25, .45), true, 46); }
function shWho(t) { bgPaper(t, .15); const bk = pop(t, S.who + .1, .5);
  if (bk > 0) { c.save(); c.translate(500, 830); c.scale(Math.min(bk, 1.05) * 1.85, Math.min(bk, 1.05) * 1.85); grapes(0, 0, 1, GR.pink, Math.sin(t * 1.2) * .04, 4); c.restore(); }
  aromaDisc('spice', 850, 560, pop(t, T.spe - .35, .45), null, { r: 96 });
  tag(TX.gw, 540, 1160, pop(t, T.gw - .2, .45), true, 56); tag(TX.spice, 540, 1270, pop(t, T.spe - .2, .45), false, 42); }
function shName(t) { sea(false); if (!GM) return; const [ix, iy] = GM.eu.pt.ic, [tx0, ty0] = GM.eu.pt.termeno, gk = io(seg(t, T.aa - .5, T.aa + .2));
  const [M, cx, cy, s] = euMap(t, [[0, ix, iy - 30, 1.2], [T.ter - .45, tx0, ty0 + 25, 4.2]], { land: ['ITA'], prov: [['ITA/Bozen', gk]] });
  const [px, py] = mapAt(M, 'termeno', s, cx, cy); pin(px, py, pop(t, T.ter - .25, .4)); tag(TX.termeno, px, py + 80, pop(t, T.ter - .15, .4), true, 44);
  tag(TX.aa, 540, 560, pop(t, T.aa - .25, .45), true, 46); tag('Traminer', 540, 430, pop(t, S.name + .1, .45), true, 58); flagIT(880, 430, 110, pop(t, S.name + .2, .45)); vignette(); }
function shPink(t) { bgPaper(t, .1); const bk = pop(t, S.pink + .1, .5), gk = pop(t, T.gia - .5, .45);
  if (bk > 0) { c.save(); c.translate(280, 860); c.scale(Math.min(bk, 1.05) * 1.3, Math.min(bk, 1.05) * 1.3); grapes(0, 0, 1, GR.pink, Math.sin(t * 1.2) * .04, 6); c.restore(); }
  const lk = seg(t, T.ros + .2, T.gia - .4); if (lk > 0) arrowLine(450, 880, 620, 880, lk, K.gold);
  glass(800, 900, .9 * Math.min(1, gk), GOLDW[0], GOLDW[1], .8, t); tag(TX.pink, 280, 1150, pop(t, T.ros - .2, .45), true, 42); tag(TX.gold, 800, 1210, pop(t, T.gia - .2, .45), true, 42); }
function shNose(t) { bgPaper(t, .15); glass(540, 930, Math.min(1, pop(t, S.nose + .1, .45)), GOLDW[0], GOLDW[1], .8, t);
  [['lychee', TX.lychee, T.lit, 200, 640], ['rose', TX.rose, T.rosa, 880, 640], ['ginger', TX.ginger, T.zen, 540, 1350]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .3, .45), n, { r: 100 })); }
function shRose(t) { bgPaper(t, .1); aromaDisc('lychee', 230, 620, pop(t, S.rose + .1, .45), TX.lychee, { r: 110 }); aromaDisc('rose', 850, 620, pop(t, S.rose + .3, .45), TX.rose, { r: 110 });
  const mk = pop(t, T.mol - .3, .5); if (mk > 0) { const lk = Math.min(1, seg(t, T.mol - .1, T.mol + .6)); c.save(); c.globalAlpha = Math.min(1, mk); c.setLineDash([12, 10]); c.strokeStyle = K.gold; c.lineWidth = 6;
    c.beginPath(); c.moveTo(300, 720); c.lineTo(lerp(300, 450, lk), lerp(720, 900, lk)); c.moveTo(780, 720); c.lineTo(lerp(780, 630, lk), lerp(720, 900, lk)); c.stroke(); c.restore(); }
  roseOxide(540, 1020, .95, t, mk); tag(TX.rox, 540, 1300, pop(t, T.oss - .3, .45), true, 50); }
function shAlsace(t) { sea(false); if (!GM) return; const [fx, fy] = GM.eu.pt.fc, [ax, ay] = GM.eu.pt.colmar, gk = io(seg(t, T.als - .5, T.als + .2));
  const [M, cx, cy, s] = euMap(t, [[0, fx, fy - 20, 1.2], [T.als - .5, ax + 20, ay + 30, 3.6]], { land: ['FRA'], prov: [['FRA/Bas-Rhin', gk], ['FRA/Haute-Rhin', gk]] });
  tag(TX.alsace, 540, 430, pop(t, T.als - .2, .45), true, 56); flagFR(880, 430, 110, pop(t, S.alsace + .15, .45));
  const ck = pop(t, T.mor - .35, .45); if (ck > 0) { c.save(); c.translate(540, 1310); const z = Math.min(ck, 1.03); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.fillStyle = 'rgba(251,246,232,.97)'; rr(-330, -80, 660, 160, 30); c.fill(); c.restore();
    cubes(330, 1318, .55 * Math.min(1, ck), 1); tag(TX.offdry, 600, 1310, ck, false, 40); } vignette(); }
function shBody(t) { bgPaper(t, .1); rate(470, 560, 1, pop(t, S.body + .1, .45), TX.acid); rate(470, 700, 5, pop(t, T.cor - .3, .45), TX.body);
  glass(330, 1110, .75 * Math.min(1, pop(t, S.body + .2, .45)), GOLDW[0], GOLDW[1], .8, t); oilDrop(760, 1080, 1.4, pop(t, T.ole - .5, .45)); tag(TX.oily, 760, 1290, pop(t, T.ole - .25, .45), true, 44); }
function shFood(t) { bgPaper(t, .15); thaiBowl(540, 860, 1.25, pop(t, S.food + .1, .5), t); glass(880, 1180, .55 * Math.min(1, pop(t, T.spz - .2, .45)), GOLDW[0], GOLDW[1], .8, t);
  tag(TX.thai, 540, 1360, pop(t, T.tha - .3, .45), true, 48); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: roses
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.who - .05, shWho, 0, 1], [S.name - .05, shName, 0, 1], [S.pink - .05, shPink, 0, 1], [S.nose - .05, shNose, 0, 1], [S.rose - .05, shRose, 0, 1],
  [S.alsace - .05, shAlsace, 0, 1], [S.body - .05, shBody, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
