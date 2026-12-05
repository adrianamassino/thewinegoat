/* Reel "Primitivo and Zinfandel: one grape, born in Croatia" (Dec 2026) — uses kit.js, uses art.js. In the 1990s DNA confirmed that Primitivo
   and Zinfandel are identical; in 2001 the same grape was found in Croatia near Split, called Crljenak Kaštelanski; 15th-century documents
   already name it Tribidrag; in Puglia it is called Primitivo because it ripens early (one of the first grapes picked); Primitivo di Manduria,
   Gioia del Colle; it reached America in the 19th century and spread through California with the Gold Rush; White Zinfandel, a sweet rosé,
   was born in the 1970s from a stuck fermentation; warm and generous: blackberry, prune, spice, high alcohol; bunches ripen unevenly.
   Facts: WSET Level 3 (Zinfandel/Primitivo), Maletić et al. (2004), UC Davis.
   Footage: a vineyard at golden hour (hook), the Croatian coast (Croatia line), olive groves (Puglia line), the coast of Puglia (the last
   words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'dna', 'croatia', 'tribidrag', 'early', 'puglia', 'america', 'white', 'taste', 'uneven', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/zinfandelmap.js']]);
let ZM = null; KIT.after = () => { ZM = mapP(window.ZINFANDELMAP); };
const T = {
  pr: wordT(LI('hook'), 'primitivo', .05), zi: wordT(LI('hook'), 'zinfandel', .2), h2: LNt('hook', 1), same: wordT(LI('hook', 1), 'stessa', .25), it: wordT(LI('hook', 1), 'italia', .7), am: wordT(LI('hook', 1), 'america', .95),
  nov: wordT(LI('dna'), 'novanta', .1), dna: wordT(LI('dna'), 'dna', .2), id: wordT(LI('dna'), 'identici', .95),
  y01: wordT(LI('croatia'), '2001', .05), cro: wordT(LI('croatia'), 'croazia', .45), spa: wordT(LI('croatia'), 'spalato', .55), crl: wordT(LI('croatia'), 'crljenak', .85),
  q15: wordT(LI('tribidrag'), 'quattrocento', .3), tri: wordT(LI('tribidrag'), 'tribidrag', .95),
  pug: wordT(LI('early'), 'puglia', .1), pri: wordT(LI('early'), 'primitivo', .3), pre: wordT(LI('early'), 'presto', .5), first: wordT(LI('early'), 'prime', .75),
  man: wordT(LI('puglia'), 'manduria', .5), gio: wordT(LI('puglia'), 'gioia', .8),
  ame: wordT(LI('america'), 'america', .1), c19: wordT(LI('america'), 'nellottocento', .3), oro: wordT(LI('america'), 'alloro', .6), cal: wordT(LI('america'), 'california', .95),
  y70: wordT(LI('white'), 'settanta', .1), wz: wordT(LI('white'), 'white', .3), ros: wordT(LI('white'), 'rosato', .55), err: wordT(LI('white'), 'errore', .8),
  mora: wordT(LI('taste'), 'mora', .45), pru: wordT(LI('taste'), 'prugna', .6), spe: wordT(LI('taste'), 'spezie', .75), alc: wordT(LI('taste'), 'alcol', .95),
  irr: wordT(LI('uneven'), 'irregolare', .35), app: wordT(LI('uneven'), 'appassiscono', .65), ver: wordT(LI('uneven'), 'verdi', .95),
  p2: wordT(LI('pay'), 'sola', .7),
};
const ZF = ['#5e1030', '#260410'];
/* ---------- pictures ---------- */
function redX(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#d0262e'; c.lineWidth = r * .22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r, -r * .7); c.lineTo(r, r * .7); c.moveTo(r, -r * .7); c.lineTo(-r, r * .7); c.stroke(); c.restore(); }
function parchment(x, y, w, h, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.rotate(-.04); c.shadowColor = 'rgba(60,35,5,.4)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createRadialGradient(0, 0, 40, 0, 0, w * .7); g.addColorStop(0, '#f4e2b8'); g.addColorStop(1, '#d2b47a'); c.fillStyle = g; c.beginPath(); c.moveTo(-w / 2, -h / 2 + 10); for (let i = 0; i <= 10; i++) c.lineTo(-w / 2 + i * w / 10, -h / 2 + (i % 2 ? -6 : 8));
  c.lineTo(w / 2, h / 2); for (let i = 10; i >= 0; i--) c.lineTo(-w / 2 + i * w / 10, h / 2 + (i % 2 ? 6 : -8)); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { if (i === 4) continue; const yy = -h / 2 + 60 + i * (h - 120) / 8; c.beginPath(); let xx = -w / 2 + 50; while (xx < w / 2 - 60) { const l = 30 + rnd(i * 13 + xx) * 70; c.moveTo(xx, yy); c.lineTo(Math.min(xx + l, w / 2 - 50), yy + (rnd(xx) - .5) * 4); xx += l + 18; } c.stroke(); }
  c.restore(); }
function mixedBunch(x, y, s, rk, gk, t) {   // berries turn to raisins (rk) and some stay green (gk)
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(10, -122, 30, -132); c.stroke();
  const rows = [5, 6, 5, 5, 4, 3, 2, 1]; let yy = -78, n = 0; rows.forEach((m, r) => { for (let i = 0; i < m; i++, n++) { const xx = (i - (m - 1) / 2) * 30, st = rnd(n * 7 + 3), raisin = st < .3 ? rk : 0, green = st > .72 ? gk : 0;
    const rad = 16 * (1 - .3 * raisin), c0 = green > 0 ? `rgb(${lerp(139, 200, green)},${lerp(91, 214, green)},${lerp(176, 112, green)})` : raisin > 0 ? `rgb(${lerp(139, 120, raisin)},${lerp(91, 70, raisin)},${lerp(176, 50, raisin)})` : '#8b5bb0';
    const c1 = green > 0 ? `rgb(${lerp(46, 106, green)},${lerp(15, 138, green)},${lerp(60, 42, green)})` : raisin > 0 ? `rgb(${lerp(46, 58, raisin)},${lerp(15, 28, raisin)},${lerp(60, 14, raisin)})` : '#2e0f3c';
    const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, rad + 1); g.addColorStop(0, c0); g.addColorStop(1, c1); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, rad, 0, 7); c.fill();
    if (raisin > .3) { c.strokeStyle = `rgba(20,8,4,${.5 * raisin})`; c.lineWidth = 2; c.beginPath(); c.arc(xx - 3, yy, rad * .6, .5, 2.4); c.stroke(); c.beginPath(); c.arc(xx + 4, yy - 2, rad * .5, 3.6, 5.2); c.stroke(); }
    else { c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } } yy += 24; });
  c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.55);   // footage: a vineyard at golden hour
  const q = 1 - seg(t, T.h2 - .55, T.h2 - .2);
  if (q > 0) title2(TX.q1, TX.q2, 420, pop(t, .15, .5) * q, true, 108); else title2(TX.a1, TX.a2, 420, pop(t, T.h2 - .15, .5), true, 104);
  [[300, T.pr, TX.primitivo, flagIT, T.it], [780, T.zi, TX.zinfandel, flagUS, T.am]].forEach(([x, at, n, fl, xo]) => { const k = pop(t, at - .2, .45); fl(x, 900, 200, k); tag(n, x, 1080, k, true, 50); redX(x, 900, 110, pop(t, xo - .25, .4)); });
  const ek = pop(t, T.same - .25, .45); if (ek > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); disc(0, 0, 66); txt('=', 0, 4, 96, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shDna(t) { bgPaper(t, .1);
  const hk = pop(t, T.dna - .25, .45); if (hk > 0) { c.save(); c.translate(540, 640); c.scale(Math.min(hk, 1.05) * 1.3, Math.min(hk, 1.05) * 1.3); helix(0, 0, 1, t); c.restore(); }
  tag(TX.y90, 540, 450, pop(t, T.nov - .2, .45), true, 48);
  [[270, TX.primitivo, flagIT], [810, TX.zinfandel, flagUS]].forEach(([x, n, fl], i) => { const k = pop(t, S.dna + .2 + i * .25, .45); if (k <= 0) return; c.save(); c.translate(x, 960); c.scale(Math.min(k, 1.05) * 1.05, Math.min(k, 1.05) * 1.05); grapes(0, 0, 1, GR.black, Math.sin(t * 1.3 + i) * .04, 2); c.restore();
    tag(n, x, 1160, k, true, 42); fl(x, 1250, 90, k); });
  const ek = pop(t, T.id - .3, .45); if (ek > 0) { c.save(); c.translate(540, 960); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); disc(0, 0, 70); txt('=', 0, 4, 100, { serif: true, w: 800, col: K.wine }); c.restore(); sparkle(540, 960, seg(t, T.id - .1, T.id + .6), 12, 90); } }
function shCroatia(t) { topShade(.6); bottomShade(.6);   // footage: the Croatian coast
  tag(TX.y2001, 540, 450, pop(t, T.y01 - .2, .45), true, 56); flagHR(540, 640, 170, pop(t, T.cro - .2, .45)); tag(TX.croatia, 540, 780, pop(t, T.cro - .1, .45), false, 44);
  tag(TX.split, 540, 880, pop(t, T.spa - .2, .45), false, 34);
  const k = pop(t, T.crl - .5, .5); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(540, 1110); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.crljenak, 0, 0, 84, 960, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shTribidrag(t) { bgPaper(t, .2); parchment(540, 900, 820, 640, pop(t, S.tribidrag + .05, .5));
  const k = pop(t, T.tri - .35, .5); if (k > 0) { c.save(); c.translate(540, 900); c.rotate(-.04); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt(TX.tribidrag, 0, 0, 120, { serif: true, w: 800, col: '#5a2a12' }); c.restore(); }
  stamp(TX.c15, 760, 580, pop(t, T.q15 - .2, .45), .1, '#9a2a1a'); }
function shEarly(t) { sea(false); if (!ZM) return; const M = ZM.adr, s = 1.0, cx = 560, cy = 640, pk = io(seg(t, T.pug - .3, T.pug + .4));
  drawMap(M, s, cx, cy, [['HRV', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['BIH', K.land2, '#b49a6c', 2], ['MNE', K.land2, '#b49a6c', 2], ['SRB', K.land2, '#b49a6c', 2], ['ALB', K.land2, '#b49a6c', 2], ['KOS', K.land2, '#b49a6c', 2], ['MKD', K.land2, '#b49a6c', 2], ['GRC', K.land2, '#b49a6c', 2],
    ['AUT', K.land2, '#b49a6c', 2], ['HUN', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 3], ['ITA:Apulia', `rgba(140,42,79,${.15 + .4 * pk})`, K.wine, 4]]);
  const [sx, sy] = mapAt(M, 'split', s, cx, cy); pin(sx, sy, 1, K.gold); txt(TX.split, sx + 26, sy - 8, 30, { al: 'left', w: 800, col: K.ink });
  tag(TX.puglia, 760, 1000, pop(t, T.pug - .1, .45), true, 44);
  const M2 = [7, 8, 9]; M2.forEach((m, i) => { const x = 330 + i * 210, y = 1330, k = pop(t, T.pre - .2 + i * .08, .35); if (k <= 0) return; const hot = i === 0 && t >= T.first - .3;
    c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); rr(-80, -38, 160, 76, 38); c.fillStyle = hot ? K.wine : K.foam; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); fitTxt(monthName(m), 0, 3, 40, 130, { w: 800, col: hot ? K.foam : K.bronze }); c.restore(); });
  tag(TX.early, 540, 450, pop(t, T.pre - .25, .45), true, 50); vignette(); }
function shPuglia(t) { topShade(.6); bottomShade(.6);   // footage: olive groves
  flagIT(540, 470, 130, pop(t, S.puglia + .05, .45)); tag(TX.manduria, 540, 820, pop(t, T.man - .3, .45), true, 50); tag(TX.gioia, 540, 960, pop(t, T.gio - .3, .45), true, 50); }
function shAmerica(t) { sea(false); if (!ZM) return; const M = ZM.us, s = 1.02, cx = 480, cy = 280;
  drawMap(M, s, cx, cy, [['CAN', K.land2, '#b49a6c', 2], ['MEX', K.land2, '#b49a6c', 2], ['USA', K.land, '#8a6a3a', 3]]);
  const ny = M.pt.newyork, lo = M.pt.lodi, R = [ny, [ny[0] - 160, ny[1] - 60], [ny[0] - 420, ny[1] - 40], [lo[0] + 300, lo[1] - 60], [lo[0] + 60, lo[1] - 10], lo], rk = io(seg(t, T.c19 - .2, T.cal));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 8); c.restore(); const [nx, nyy] = mapAt(M, 'newyork', s, cx, cy); pin(nx, nyy, pop(t, T.ame - .2, .45));
  const [lx, ly] = mapAt(M, 'lodi', s, cx, cy); pin(lx, ly, pop(t, T.cal - .3, .45)); tag(TX.california, lx + 160, ly + 110, pop(t, T.cal - .25, .45), true, 44);
  flagUS(540, 470, 130, pop(t, T.ame - .1, .45)); tag(TX.c19, 540, 600, pop(t, T.c19 - .2, .45), false, 42);
  nugget(760, 1290, .9, pop(t, T.oro - .3, .5), t); tag(TX.gold, 440, 1290, pop(t, T.oro - .2, .45), true, 44); vignette(); }
function shWhite(t) { bgPaper(t, .1); tag(TX.y70, 540, 450, pop(t, T.y70 - .2, .45), true, 48);
  const gk = pop(t, T.wz - .3, .45); if (gk > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, 1.1, 'rgba(240,150,170,.75)', 'rgba(220,110,140,.8)', .8, t); c.restore(); }
  tag(TX.white, 540, 1220, gk, true, 50); tag(TX.rose, 540, 1330, pop(t, T.ros - .2, .45), false, 44); stamp(TX.mistake, 800, 640, pop(t, T.err - .2, .45), .14); }
function shTaste(t) { bgPaper(t, .2); glass(540, 900, .9, ZF[0], ZF[1], .8, t);
  [['blackberry', TX.blackberry, T.mora, 200, 640], ['prune', TX.prune, T.pru, 880, 640], ['spice', TX.spice, T.spe, 200, 1160]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 92 }));
  rate(560, 1390, 5, pop(t, T.alc - .25, .4), TX.alcohol); }
function shUneven(t) { bgPaper(t, .1); const rk = io(seg(t, T.app - .5, T.app + .5)), gk = io(seg(t, T.ver - .5, T.ver + .4));
  mixedBunch(540, 920, 2.6, rk, gk, t);
  tag(TX.raisin, 250, 620, pop(t, T.app - .2, .45), true, 42); tag(TX.green, 830, 620, pop(t, T.ver - .2, .45), false, 42); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the coast of Puglia
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.dna - .05, shDna, 0, 1], [S.croatia - .05, shCroatia, 1, 0], [S.tribidrag - .05, shTribidrag, 0, 1], [S.early - .05, shEarly, 0, 1], [S.puglia - .05, shPuglia, 1, 0],
  [S.america - .05, shAmerica, 0, 1], [S.white - .05, shWhite, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.uneven - .05, shUneven, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
