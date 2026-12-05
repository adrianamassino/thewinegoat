/* Reel "Châteauneuf-du-Pape: popes, stones and flying saucers" (Dec 2026) — uses kit.js, uses art.js. In 1954 the mayor of
   Châteauneuf-du-Pape banned flying saucers from flying over, landing or taking off in the commune (The Local, Connexion France).
   The name means "the Pope's new castle": the popes lived in Avignon in the 14th century, and John XXII began a castle above the
   village in 1317; in 1923 the growers formed their union, chaired by Baron Le Roy; AOC by the decree of 15 May 1936, among the
   first in France; thirteen grape varieties allowed, Grenache the main one; on part of the vineyards, large rounded pebbles
   ("galets") store the day's heat and give it back to the vines at night; whites are about 8% of the wine (Fédération des
   syndicats de producteurs de Châteauneuf-du-Pape; WSET Level 3, Southern Rhône). Everything is drawn: the castle, the saucer and the
   stones are our own pictures (no logo, no coat of arms); the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'name', 'avignon', 'union', 'aoc', 'grapes', 'galets', 'heat', 'style', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/chateauneufmap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CHATEAUNEUFMAP); };
const T = {
  h2: LNt('hook', 1), y54: wordT(LI('hook'), '1954', .1), vie: wordT(LI('hook'), 'vietò', .4), atr: wordT(LI('hook'), 'atterrare', .9), cdp: wordT(LI('hook', 1), 'châteauneufdupape', .1), ros: wordT(LI('hook', 1), 'rosso', .9),
  cas: wordT(LI('name'), 'castello', .45), nuo: wordT(LI('name'), 'nuovo', .65), pap: wordT(LI('name'), 'papa', .85),
  pap2: wordT(LI('avignon'), 'papi', .2), avi: wordT(LI('avignon'), 'avignone', .4), cas2: wordT(LI('avignon'), 'castello', .95),
  vig: wordT(LI('union'), 'vignaioli', .2), uni: wordT(LI('union'), 'unirono', .35), pro: wordT(LI('union'), 'proteggere', .5), bar: wordT(LI('union'), 'barone', .85),
  y36: wordT(LI('aoc'), '1936', .15), pri: wordT(LI('aoc'), 'prime', .5), fra: wordT(LI('aoc'), 'francia', .95),
  tre: wordT(LI('grapes'), 'tredici', .3), gre: wordT(LI('grapes'), 'grenache', .9),
  cio: wordT(LI('galets'), 'ciottoli', .6), gal: wordT(LI('galets'), 'galets', .95),
  gio: wordT(LI('heat'), 'giorno', .1), sol: wordT(LI('heat'), 'sole', .4), ser: wordT(LI('heat'), 'sera', .55), cal: wordT(LI('heat'), 'calore', .75), vit: wordT(LI('heat'), 'viti', .95),
  ros2: wordT(LI('style'), 'rosso', .2), cal2: wordT(LI('style'), 'caldo', .3), spe: wordT(LI('style'), 'speziato', .45), bia: wordT(LI('style'), 'bianco', .6), die: wordT(LI('style'), 'dieci', .95),
  p2: wordT(LI('pay'), 'dischi', .5),
};
const CDP = ['#9a2a3a', '#4a0814'];
/* ---------- drawings ---------- */
function nightSky(t, k = 1) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1430'); g.addColorStop(.55, '#2a2a5a'); g.addColorStop(.8, '#6a4a6a'); g.addColorStop(1, '#3a2a3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const x = rnd(i) * W, y = rnd(i + 31) * 1250, a = .35 + .65 * Math.abs(Math.sin(t * (.6 + rnd(i + 5)) + i)); c.fillStyle = `rgba(255,250,230,${a * k})`; c.beginPath(); c.arc(x, y, 1.5 + rnd(i + 9) * 2.5, 0, 7); c.fill(); } }
function duskSky(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1f4a'); g.addColorStop(.45, '#8a3f5a'); g.addColorStop(.72, '#e08a4a'); g.addColorStop(1, '#5a2a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sg = c.createRadialGradient(780, 1180, 20, 780, 1180, 420); sg.addColorStop(0, 'rgba(255,214,140,.9)'); sg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = sg; c.fillRect(0, 700, W, 900); }
function wordCard(x, y, k, k2, fr, it) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.04); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = 'rgba(251,246,232,.98)'; rr(-430, -90, 860, 180, 40); c.fill(); c.shadowColor = 'transparent'; fitTxt(fr, -215, 4, 74, 360, { serif: true, w: 800, col: K.wine });
  if (k2 > 0) { c.globalAlpha = Math.min(1, k2); arrowLine(-40, 0, 40, 0, Math.min(1, k2), K.gold, 7); fitTxt(it, 230, 4, 66, 340, { w: 800, col: K.ink }); } c.restore(); }
function grower(x, y, s, k, col, t, i) { if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 3); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a little vine-grower: hat, head, body, arms out
  c.fillStyle = col; rr(-46, -10, 92, 150, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 20); c.lineTo(-92, 70); c.moveTo(40, 20); c.lineTo(92, 70); c.stroke();
  c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(0, -54, 40, 0, 7); c.fill(); c.fillStyle = '#c9a25a'; c.beginPath(); c.ellipse(0, -84, 70, 14, 0, 0, 7); c.fill(); rr(-36, -120, 72, 40, 14); c.fill(); c.restore(); }
function shield(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, -150); c.lineTo(130, -110); c.lineTo(120, 30); c.quadraticCurveTo(90, 120, 0, 160); c.quadraticCurveTo(-90, 120, -120, 30); c.lineTo(-130, -110); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 8; c.stroke(); c.restore(); bottleB(x, y + 6 * s, .42 * s, k, { glass: '#2a1a16' }); }
function vineStock(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // an old bush vine (gobelet), trunk standing in the stones
  c.strokeStyle = '#5a3a1e'; c.lineCap = 'round'; c.lineWidth = 30; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, -60, 16, -110, 0, -170); c.stroke(); c.lineWidth = 16;
  [[-1, -170, -110, -250], [1, -170, 110, -250], [0, -170, 0, -290]].forEach(([d, y0, x1, y1]) => { c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(x1 * .4, y0 - 30, x1, y1); c.stroke(); });
  [[-150, -300, -.4], [-60, -340, -.1], [40, -350, .2], [130, -300, .5], [-100, -250, -.8], [100, -250, .8], [0, -300, 0]].forEach(([a, b, r]) => vineLeaf(a, b, .42, 0, r + Math.sin(t * 1.4 + a) * .04));
  [[-80, -200], [84, -196]].forEach(([a, b], i) => { c.save(); c.translate(a, b); c.scale(.55, .55); grapes(0, 0, 1, CDP, Math.sin(t + i) * .05, i + 2); c.restore(); }); c.restore(); }
function bottleRow(x, y, k, white, t) { for (let i = 0; i < 10; i++) { const kk = Math.min(k, pop(t, 0, 1) + 1); bottleB(x + (i - 4.5) * 92, y, .3, k, i === white ? { glass: '#c9d6a8', capsule: '#d9b84a', band: K.gold } : { glass: '#2a1418', band: K.wine }); } }
/* ---------- shots ---------- */
function shHook(t) { nightSky(t); const uk = pop(t, .5, .6), dx = lerp(380, 0, io(seg(t, .5, 2.2))), h2 = io(seg(t, T.h2 - .2, T.h2 + .4)), uy = lerp(820, 700, h2), us = lerp(1.05, .72, h2);
  castleRuin(540, 1430, 1.35, 1, { hill: '#1e3024', rows: '#16241a', light: '#7a7aa0', dark: '#3e3e5e', win: '#ffd27a' });
  ufo(570 + dx, uy - dx * .5 + Math.sin(t * 1.6) * 10, us, uk, t, io(seg(t, 1.6, 2.6)) * (1 - seg(t, T.vie, T.vie + .4) * .6)); noEntry(570, uy, lerp(250, 175, h2), pop(t, T.vie - .1, .4));
  title2(TX.a1, TX.a2, 390, pop(t, .15, .5), true, 90); tag(TX.y1954, 540, 560, pop(t, T.y54 - .2, .45), false, 54);
  tag(TX.cdp, 540, 990, pop(t, T.cdp - .2, .45), true, 54); glass(870, 1250, .55 * Math.min(1, pop(t, T.ros - .5, .45)), CDP[0], CDP[1], .8, t); }
function shName(t) { bgPaper(t, .1); castleRuin(540, 520, .62, pop(t, S.name + .05, .45), {});
  [[T.cas, TX.fr1, TX.it1, 0], [T.nuo, TX.fr2, TX.it2, 1], [T.pap, TX.fr3, TX.it3, 2]].forEach(([a, fr, it, i]) => wordCard(540, 860 + i * 210, pop(t, S.name + .1 + i * .15, .45), pop(t, a - .25, .4), fr, it)); }
function shAvignon(t) { sea(false); if (!CM) return; const M = CM.rh, [mx, my] = M.pt.mc, [rx, ry] = M.pt.rc; const [cx, cy, s] = camEase([[0, mx, my, 1.2], [T.avi - .5, rx, ry, 4.6]], t);
  drawMap(M, s, cx, cy, [...['ITA', 'CHE', 'MCO'].map((k) => [k, K.land2, '#b49a6c', 2]), ['FRA', K.land, '#8a6a3a', 3], ['FRA/Vaucluse', 'rgba(140,42,79,.16)', 'rgba(94,18,48,.45)', 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv['Rhône'] || [], io(seg(t, S.avignon, S.avignon + 1.6)), s, 7); c.restore();
  const [ax, ay] = mapAt(M, 'avignon', s, cx, cy), [qx, qy] = mapAt(M, 'cdp', s, cx, cy);
  pin(ax, ay, pop(t, T.avi - .3, .4)); tag(TX.avignon, ax + 10, ay + 80, pop(t, T.avi - .2, .4), true, 44);
  castleRuin(qx, qy - 40, .26, pop(t, T.cas2 - .5, .45), { noHill: true }); tag(TX.cdp, qx, qy - 150, pop(t, T.cas2 - .3, .45), false, 36);
  tag(TX.papi, 540, 400, pop(t, T.pap2 - .2, .45), true, 50); tag(TX.y1300, 540, 1400, pop(t, S.avignon + .1, .45), false, 46); vignette(); }
function shUnion(t) { bgPaper(t, .1); scrollTale(330, 700, .66, pop(t, S.union + .1, .5), TX.y1923); shield(790, 700, 1, pop(t, T.pro - .3, .45));
  ['#7a2a3a', '#3a5a2a', '#8a5a2a', '#2a4a6a', '#6a3a6a'].forEach((col, i) => grower(540 + (i - 2) * 175, 1060, .9, pop(t, T.vig - .2 + i * .08, .4), col, t, i));
  tag(TX.union, 540, 430, pop(t, T.uni - .2, .45), true, 50); tag(TX.leroy, 540, 1300, pop(t, T.bar - .2, .45), false, 44); }
function shAoc(t) { bgPaper(t, .1); flagFR(540, 470, 160, pop(t, S.aoc + .1, .45)); medal(540, 820, 1.55, pop(t, S.aoc + .2, .5), 'AOC');
  tag(TX.y1936, 540, 1160, pop(t, T.y36 - .2, .45), true, 64); tag(TX.aoc, 540, 1300, pop(t, T.pri - .3, .45), false, 44); }
function shGrapes(t) { bgPaper(t, .1); const gk = io(seg(t, T.gre - .5, T.gre + .3)), cols = [GR.black, GR.red, GR.white, GR.cherry, GR.pink, GR.gold];
  const P = []; [5, 4, 4].forEach((n, r) => { for (let i = 0; i < n; i++) P.push([540 + (i - (n - 1) / 2) * 190, 700 + r * 250]); });
  P.forEach(([x, y], i) => { const k = pop(t, S.grapes + .05 + i * .07, .35); if (k <= 0) return; const big = i === 0, z = big ? lerp(.62, 1.5, gk) : .62 * (1 - .5 * gk); const px = big ? lerp(x, 540, gk) : x, py = big ? lerp(y, 860, gk) : y;
    c.save(); c.globalAlpha = big ? 1 : 1 - .75 * gk; c.translate(px, py); c.scale(z * Math.min(k, 1.05), z * Math.min(k, 1.05)); grapes(0, 0, 1, big ? CDP : cols[i % cols.length], Math.sin(t + i) * .04, i); c.restore(); });
  tag(TX.v13, 540, 430, pop(t, T.tre - .2, .45), true, 56); tag(TX.grenache, 540, 1250, pop(t, T.gre - .2, .45), true, 60); }
function shGalets(t) { bgPaper(t, .1); vineStock(540, 960, 1.1, pop(t, S.galets + .1, .5), t); pebbles(540, 940, 1000, 500, 0, t);
  tag(TX.galets, 540, 430, pop(t, T.gal - .3, .45), true, 60); }
function shHeat(t) { const u = seg(t, S.heat, CE.heat - .2), night = io(seg(t, T.ser - .4, T.ser + .5));
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, `rgb(${lerp(126, 22, night) | 0},${lerp(184, 30, night) | 0},${lerp(222, 70, night) | 0})`); g.addColorStop(1, `rgb(${lerp(236, 110, night) | 0},${lerp(226, 70, night) | 0},${lerp(190, 110, night) | 0})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (night < 1) { c.save(); c.globalAlpha = 1 - night; sun(250, lerp(420, 900, night), 70, t); c.restore(); } if (night > 0) { c.save(); c.globalAlpha = night; const mg = c.createRadialGradient(820, 430, 20, 820, 430, 160); mg.addColorStop(0, 'rgba(255,245,210,.35)'); mg.addColorStop(1, 'rgba(255,245,210,0)'); c.fillStyle = mg; c.fillRect(620, 230, 400, 400); c.fillStyle = '#f4ecc8'; c.beginPath(); c.arc(820, 430, 58, 0, 7); c.fill(); c.restore(); }
  vineStock(540, 960, 1.1, 1, t); const heat = Math.min(1, seg(t, T.sol - .6, T.sol + .6)) * (1 - .3 * night); pebbles(540, 940, 1000, 500, heat, t);
  if (night > 0) for (let i = 0; i < 5; i++) { const x = 300 + i * 120, ph = (t * .8 + i * .3) % 1; c.save(); c.globalAlpha = night * (1 - ph); c.strokeStyle = '#ff9a4a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
    for (let j = 0; j <= 12; j++) { const yy = 940 - ph * 260 - j * 10; j ? c.lineTo(x + Math.sin(j * .9 + t * 4) * 10, yy) : c.moveTo(x, yy); } c.stroke(); c.restore(); }
  tag(TX.day, 300, 560, pop(t, T.gio - .2, .45) * (1 - night), false, 44); tag(TX.night, 760, 560, pop(t, T.ser - .2, .45), true, 44); }
function shStyle(t) { bgPaper(t, .15); glass(300, 830, Math.min(1, pop(t, S.style + .1, .45)), CDP[0], CDP[1], .8, t);
  const sk = pop(t, T.cal2 - .3, .45); if (sk > 0) { c.save(); c.translate(790, 640); c.scale(Math.min(sk, 1.05), Math.min(sk, 1.05)); disc(0, 0, 96); sun(0, 0, 40, t); c.restore(); tag(TX.warm, 790, 770, sk, false, 34); }
  aromaDisc('spice', 790, 960, pop(t, T.spe - .3, .45), TX.spicy, { r: 96 }); tag(TX.red, 300, 1110, pop(t, T.ros2 - .2, .45), true, 40);
  const bk = pop(t, T.bia - .4, .45); if (bk > 0) bottleRow(540, 1310, bk, 9, t); tag(TX.under10, 540, 1480, pop(t, T.die - .3, .45), false, 40); }
function shPay(t) { duskSky(t); castleRuin(540, 1380, 1.5, 1, { hill: '#3a2a3a', rows: '#2a1e2e', light: '#e0a070', dark: '#8a4a4a', win: '#ffd27a' }); ufo(880, 300, .32, pop(t, S.pay + .6, .6), t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.name - .05, shName, 0, 1], [S.avignon - .05, shAvignon, 0, 1], [S.union - .05, shUnion, 0, 1], [S.aoc - .05, shAoc, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.galets - .05, shGalets, 0, 1], [S.heat - .05, shHeat, 1, 0], [S.style - .05, shStyle, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
