/* Reel "Madeira: the wine that is heated on purpose" (Dec 2026) — uses kit.js, uses art.js. Madeira, a Portuguese island in the
   Atlantic, was a supply port: ships took its wine on board for long voyages, with grape spirit added so it would keep; the heat in
   the holds was found to improve it. Today the voyage is imitated on land: estufagem, the wine held at 45–50 °C for three months, or
   canteiro, years in cask in the island's warm lodges. Styles from driest to sweetest: Sercial, Verdelho, Boal (Bual), Malvasia
   (Malmsey). Already oxidised and heated, it is almost indestructible: open bottles keep for months, vintage wines for a century or
   more. It is said that the Declaration of Independence (1776) was toasted with Madeira: a story often told, never documented, so the
   reel says "si racconta". Facts: The Wine Society (Madeira guide), Decanter, WSET Level 3 (fortified wines).
   Footage: the bay of Câmara de Lobos under Cabo Girão (hook), a tall sailing ship in port (ships), the harbour of Câmara de Lobos
   with its terraces (last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'island', 'ships', 'heat', 'estufa', 'cant', 'grapes', 'old', 'usa', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/madeiramap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MADEIRAMAP); };
const T = {
  sca: wordT(LI('hook'), 'scaldato', .5), h2: LNt('hook', 1), ape: wordT(LI('hook', 1), 'aperto', .35), mes: wordT(LI('hook', 1), 'mesi', .95),
  mad: wordT(LI('island'), 'madeira', .2), por: wordT(LI('island'), 'portoghese', .5), atl: wordT(LI('island'), 'allatlantico', .95),
  nav: wordT(LI('ships'), 'navi', .2), via: wordT(LI('ships'), 'viaggi', .55), acq: wordT(LI('ships'), 'acquavite', .95),
  sti: wordT(LI('heat'), 'stive', .1), cal: wordT(LI('heat'), 'caldissimo', .35), buo: wordT(LI('heat'), 'buono', .95),
  ter: wordT(LI('estufa'), 'terra', .35), gra: wordT(LI('estufa'), 'gradi', .75), mes2: wordT(LI('estufa'), 'mesi', .95),
  ann: wordT(LI('cant'), 'anni', .3), bot: wordT(LI('cant'), 'botte', .5), mag: wordT(LI('cant'), 'magazzini', .75),
  sec: wordT(LI('grapes'), 'secco', .2), dol: wordT(LI('grapes'), 'dolce', .35), ser: wordT(LI('grapes'), 'sercial', .55), ver: wordT(LI('grapes'), 'verdelho', .7), boa: wordT(LI('grapes'), 'boal', .82), mal: wordT(LI('grapes'), 'malvasia', .95),
  oss: wordT(LI('old'), 'ossidato', .2), ind: wordT(LI('old'), 'indistruttibile', .55), cen: wordT(LI('old'), 'centanni', .95),
  rac: wordT(LI('usa'), 'racconta', .1), y76: wordT(LI('usa'), '1776', .35), pad: wordT(LI('usa'), 'padri', .5), bri: wordT(LI('usa'), 'brindarono', .85),
  p2: wordT(LI('pay'), 'immortale', .8),
};
const MAD = ['#c9822e', '#7a3a10'];
/* ---------- drawings ---------- */
function heatWaves(x0, x1, y, t, a, col = '#ff9a4a') { if (a <= 0) return; for (let i = 0; i < 6; i++) { const x = lerp(x0, x1, i / 5), ph = (t * .7 + i * .29) % 1; c.save(); c.globalAlpha = a * (1 - ph); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); for (let j = 0; j <= 12; j++) { const yy = y - ph * 240 - j * 10; j ? c.lineTo(x + Math.sin(j * .9 + t * 4 + i) * 10, yy) : c.moveTo(x, yy); } c.stroke(); c.restore(); } }
function holdBg(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2414'); g.addColorStop(.6, '#6a4224'); g.addColorStop(1, '#2a180c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = 300 + i * 100; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(540, y + 40, W, y); c.stroke(); }
  c.strokeStyle = 'rgba(30,15,5,.6)'; c.lineWidth = 30; [[90, 0], [990, 0]].forEach(([x]) => { c.beginPath(); c.moveTo(x, 260); c.lineTo(x, H); c.stroke(); }); }
function loft(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z);   // a warm loft under a sunny roof: casks resting for years (canteiro)
  c.fillStyle = '#c8643a'; c.beginPath(); c.moveTo(-430, -60); c.lineTo(0, -330); c.lineTo(430, -60); c.lineTo(390, -60); c.lineTo(0, -300); c.lineTo(-390, -60); c.closePath(); c.fill();
  c.strokeStyle = '#a84a2a'; c.lineWidth = 4; for (let i = 1; i < 9; i++) { const u = i / 9; c.beginPath(); c.moveTo(lerp(-430, 0, u), lerp(-60, -330, u)); c.lineTo(lerp(-390, 0, u), lerp(-60, -300, u)); c.stroke(); c.beginPath(); c.moveTo(lerp(430, 0, u), lerp(-60, -330, u)); c.lineTo(lerp(390, 0, u), lerp(-60, -300, u)); c.stroke(); }
  c.fillStyle = 'rgba(255,214,150,.35)'; c.beginPath(); c.moveTo(-380, -56); c.lineTo(0, -292); c.lineTo(380, -56); c.lineTo(380, 300); c.lineTo(-380, 300); c.closePath(); c.fill();
  c.strokeStyle = '#7a4a22'; c.lineWidth = 14; c.beginPath(); c.moveTo(-380, 300); c.lineTo(380, 300); c.moveTo(-380, -56); c.lineTo(-380, 300); c.moveTo(380, -56); c.lineTo(380, 300); c.stroke();
  [[-200, 190], [0, 190], [200, 190], [-100, 20], [100, 20]].forEach(([a, b]) => barrelS(a, b, .5, 1)); c.restore(); }
function dustyBottle(x, y, s, k) { if (k <= 0) return; bottleB(x, y, s, k, { glass: '#3a2414', capsule: '#4a2a1a', label: '#e8d8b0', band: '#8a5a2a' }); c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = 'rgba(230,220,200,.22)'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(-66 + rnd(i) * 132, -240 + rnd(i + 5) * 430, 2 + rnd(i + 2) * 4, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(245,240,230,.7)'; c.lineWidth = 2.5; const ox = 72, oy = -60; for (let i = 0; i < 6; i++) { const an = Math.PI * .5 + i * .26; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(an) * 120, oy + Math.sin(an) * 120 - 60); c.stroke(); }
  for (let r = 1; r <= 4; r++) { c.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI * .5 + i * .26, rr0 = r * 26; const px = ox + Math.cos(an) * rr0, py = oy + Math.sin(an) * rr0 - r * 13; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.55); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96);   // footage: the bay of Câmara de Lobos, Madeira
  thermoM(880, 1060, .9, pop(t, T.sca - .4, .45), .25 + .7 * io(seg(t, T.sca - .2, T.sca + 1.2))); dustyBottle(540, 1120, .9, pop(t, T.ape - .5, .45)); const ck = io(seg(t, T.ape - .2, T.ape + .4)); if (ck > 0) { c.save(); c.translate(540 + 70 * ck, 1120 - 250 * .9 - 30 - 90 * ck); c.rotate(.9 * ck); c.fillStyle = '#c9a26a'; rr(-16, -28, 32, 56, 8); c.fill(); c.restore(); }
  tag(TX.open, 540, 1420, pop(t, T.ape - .1, .45), false, 44); }
function shIsland(t) { sea(false); if (!MM) return; const M = MM.at, [mx, my] = M.pt.mc, [ix, iy] = M.pt.madeira; const [cx, cy, s] = camEase([[0, mx, my, 1.15], [T.por - .3, ix, iy - 20, 3.2]], t);
  drawMap(M, s, cx, cy, [...['ESP', 'MAR', 'FRA', 'AND', 'GIB', 'DZA', 'SAH', 'MRT', 'MLI', 'GBR', 'IRL'].map((k) => [k, K.land2, '#b49a6c', 2]), ['PRT', K.land, '#8a6a3a', 3], ['PRT/Madeira', '#e8c088', '#8a5a2a', 3]]);
  const [px, py] = mapAt(M, 'madeira', s, cx, cy); pin(px, py - 10, pop(t, T.mad - .2, .4)); tag(TX.mad, px, py + 90, pop(t, T.mad - .1, .4), true, 52);
  flagPT(540, 400, 150, pop(t, S.island + .1, .45)); tag(TX.atl, 540, 1400, pop(t, T.atl - .4, .45), false, 44); vignette(); }
function shShips(t) { topShade(.55); bottomShade(.5);   // footage: a tall sailing ship in port
  tag(TX.ships, 540, 430, pop(t, T.nav - .2, .45), true, 50); barrelS(780, 1250, .62, pop(t, T.via - .2, .45)); tag(TX.brandy, 780, 1440, pop(t, T.acq - .3, .45), false, 44); }
function shHeat(t) { holdBg(t); const rock = Math.sin(t * 1.3) * .03; c.save(); c.translate(540, 1000); c.rotate(rock); [[-260, 80], [0, 80], [260, 80], [-130, -150], [130, -150]].forEach(([a, b], i) => barrelS(a, b, .62, pop(t, S.heat + .05 + i * .07, .4))); c.restore();
  heatWaves(200, 880, 760, t, seg(t, T.cal - .6, T.cal)); thermoM(900, 560, .75, pop(t, S.heat + .2, .45), .5 + .45 * io(seg(t, T.cal - .4, T.cal + .8)));
  tag(TX.hot, 540, 430, pop(t, T.cal - .3, .45), true, 50); tag(TX.better, 540, 1380, pop(t, T.buo - .4, .45), false, 50); sparkle(540, 1380, seg(t, T.buo - .2, T.buo + .6), 10, 60); }
function shEstufa(t) { bgPaper(t, .1); tankS(400, 860, 1.05, pop(t, S.estufa + .05, .5), t, { fill: MAD[0], level: 60, heat: io(seg(t, T.ter - .2, T.ter + .8)) });
  thermoM(860, 760, .75, pop(t, T.gra - .9, .45), .85); tag(TX.estufa, 860, 1000, pop(t, T.gra - .4, .45), true, 46); calendarPage(860, 1260, .45, pop(t, T.mes2 - .5, .45), '3', TX.months); }
function shCant(t) { bgPaper(t, .1); sun(830, 400, 64, t); loft(540, 980, 1.08, pop(t, S.cant + .05, .5), t); heatWaves(300, 780, 700, t, .7 * seg(t, S.cant + .3, S.cant + 1.2));
  tag(TX.cant, 540, 1400, pop(t, T.bot - .3, .45), true, 50); }
function shGrapes(t) { bgPaper(t, .1); arrowLine(160, 470, 920, 470, io(seg(t, S.grapes + .1, S.grapes + .9)), K.gold, 9); tag(TX.dryer, 220, 400, pop(t, T.sec - .2, .45), false, 34); tag(TX.sweeter, 860, 400, pop(t, T.dol - .2, .45), true, 34);
  [[T.ser, 0, TX.ser, GR.white], [T.ver, 1, TX.ver, GR.white], [T.boa, 2, TX.boa, GR.gold], [T.mal, 3, TX.mal, GR.gold]].forEach(([a, n, lab, col], i) => { const x = 165 + i * 250, k0 = pop(t, S.grapes + .1 + i * .1, .4), k = pop(t, a - .3, .4);
    if (k0 > 0) { c.save(); c.translate(x, 930); c.scale(.62 * Math.min(k0, 1.05), .62 * Math.min(k0, 1.05)); grapes(0, 0, 1, col, Math.sin(t + i) * .04, i); c.restore(); }
    if (k > 0 && n) { c.save(); c.globalAlpha = Math.min(1, k); cubes(x, 660, .85, n); c.restore(); } tag(lab, x, 1180, k, i === 3, 32); }); }
function shOld(t) { bgPaper(t, .1); dustyBottle(540, 900, 1.35, pop(t, S.old + .1, .5)); tag(TX.oxid, 540, 430, pop(t, T.oss - .3, .45), false, 44); stamp(TX.ind, 540, 1300, pop(t, T.ind - .3, .4), -.08, K.wine); tag(TX.y100, 820, 620, pop(t, T.cen - .4, .45), true, 50); }
function shUsa(t) { bgPaper(t, .1); scrollTale(540, 760, .9, pop(t, S.usa + .1, .5), TX.y1776); flagUS(540, 420, 150, pop(t, T.pad - .3, .45));
  const gk = pop(t, T.bri - .9, .45), cl = io(seg(t, T.bri - .5, T.bri)); glass(390 + 40 * cl, 1180, .62 * Math.min(1, gk), MAD[0], MAD[1], .8, t); glass(690 - 40 * cl, 1180, .62 * Math.min(1, gk), MAD[0], MAD[1], .8, t); sparkle(540, 1010, seg(t, T.bri, T.bri + .7), 10, 50);
  stamp(TX.legend, 820, 980, pop(t, T.rac - .1, .4), .12, '#7a5320'); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: the harbour of Câmara de Lobos and its terraces
SH = [[0, shHook, 1, 0], [S.island - .05, shIsland, 0, 1], [S.ships - .05, shShips, 1, 0], [S.heat - .05, shHeat, 1, 0], [S.estufa - .05, shEstufa, 0, 1], [S.cant - .05, shCant, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.old - .05, shOld, 0, 1], [S.usa - .05, shUsa, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
