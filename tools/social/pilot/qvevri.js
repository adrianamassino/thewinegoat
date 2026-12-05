/* Reel "Georgia: 8,000 years of wine, and the qvevri" (Dec 2026) — uses kit.js, uses art.js. The oldest known traces of grape wine,
   about 6000 BC, come from Neolithic villages (Gadachrili Gora, Shulaveris Gora) south of Tbilisi: tartaric acid in pottery jars
   (McGovern et al., PNAS 2017; National Geographic). The qvevri is an egg-shaped earthenware vessel, sealed and buried in the
   ground; the juice goes in with skins, stalks and pips, and the wine can ferment for five to six months (UNESCO, inscribed in 2013
   on the Representative List of the Intangible Cultural Heritage of Humanity). White grapes made this way give amber wine, the
   "orange wine" of today (WSET Level 3). Saperavi is a teinturier: its pulp is red (Wein-Plus). Footage: Caucasus mountains in
   Georgia (hook, last words), the flag of Georgia; the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'jars', 'qvevri', 'egg', 'skins', 'months', 'amber', 'unesco', 'sap', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/qvevrimap.js']]);
let QM = null; KIT.after = () => { QM = mapP(window.QVEVRIMAP); };
const T = {
  h2: LNt('hook', 1), fra: wordT(LI('hook'), 'francia', .75), ita: wordT(LI('hook'), 'dallitalia', .95), geo: wordT(LI('hook', 1), 'georgia', .3), ott: wordT(LI('hook', 1), 'ottomila', .8),
  arc: wordT(LI('jars'), 'archeologi', .1), vas: wordT(LI('jars'), 'vasi', .5), tbi: wordT(LI('jars'), 'tbilisi', .95),
  geo2: wordT(LI('qvevri'), 'georgia', .2), ter: wordT(LI('qvevri'), 'terracotta', .8), qv: wordT(LI('qvevri'), 'qvevri', .95),
  uov: wordT(LI('egg'), 'uovo', .25), int: wordT(LI('egg'), 'interrati', .45), fre: wordT(LI('egg'), 'fresco', .95),
  suc: wordT(LI('skins'), 'succo', .3), buc: wordT(LI('skins'), 'bucce', .6), ras: wordT(LI('skins'), 'raspi', .75), vin: wordT(LI('skins'), 'vinaccioli', .95),
  mes: wordT(LI('months'), 'mesi', .75), sig: wordT(LI('months'), 'sigillato', .95),
  bia: wordT(LI('amber'), 'bianche', .25), amb: wordT(LI('amber'), 'ambra', .45), ora: wordT(LI('amber'), 'orange', .9),
  y13: wordT(LI('unesco'), '2013', .1), une: wordT(LI('unesco'), 'dellunesco', .95),
  sap: wordT(LI('sap'), 'saperavi', .4), pol: wordT(LI('sap'), 'polpa', .85),
  p2: wordT(LI('pay'), 'qvevri', .6),
};
const AMB = ['#e8a440', '#b8661c'];
/* ---------- drawings ---------- */
function soil(yTop, k) { if (k <= 0) return; const y = lerp(H + 20, yTop, io(Math.min(1, k))); const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#8e6c44'); g.addColorStop(1, '#4a3420'); c.fillStyle = g; c.fillRect(0, y, W, H - y);
  c.fillStyle = 'rgba(255,240,210,.08)'; for (let i = 0; i < 50; i++) { const yy = y + 30 + rnd(i + 9) * (H - y); c.beginPath(); c.arc(rnd(i) * W, yy, 5 + rnd(i + 4) * 8, 0, 7); c.fill(); } c.fillStyle = '#6f8f3c'; c.fillRect(0, y - 14, W, 18); }
function berryHalf(x, y, r, k, flesh, skin) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = skin; c.beginPath(); c.ellipse(0, 0, r, r * 1.12, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r * .9); g.addColorStop(0, flesh[0]); g.addColorStop(1, flesh[1]);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r * .86, r * .98, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(120,90,40,.75)'; [[-r * .22, -r * .1], [r * .2, r * .05], [0, r * .32]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, r * .07, r * .12, .3, 0, 7); c.fill(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.55); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 92);   // footage: Caucasus mountains in Georgia, then the flag of Georgia
  const fade = 1 - seg(t, T.h2 - .3, T.h2); if (fade > 0) { c.save(); c.globalAlpha = fade; flagFR(330, 1120, 220, pop(t, T.fra - .4, .45)); crossX(330, 1120, 130, pop(t, T.fra + .1, .4)); flagIT(750, 1120, 220, pop(t, T.ita - .4, .45)); crossX(750, 1120, 130, pop(t, T.ita + .05, .4)); c.restore(); }
  tag(TX.geo, 540, 1000, pop(t, T.geo - .2, .45), true, 64); tag(TX.y8000, 540, 1160, pop(t, T.ott - .3, .45), false, 70); }
function shJars(t) { sea(false); if (!QM) return; const M = QM.ge, [gx, gy] = M.pt.gc, [tx, ty] = M.pt.tbilisi; const [cx, cy, s] = camEase([[0, gx, gy, 1.1], [T.vas - .6, tx - 40, ty + 60, 2.3]], t);
  drawMap(M, s, cx, cy, [...['RUS', 'TUR', 'ARM', 'AZE', 'IRN', 'SYR', 'IRQ', 'UKR', 'KAZ', 'TKM', 'LBN', 'JOR', 'ISR'].map((k) => [k, K.land2, '#b49a6c', 2]), ['GEO', 'rgba(232,17,45,.12)', '#8a6a3a', 3]]);
  const [px, py] = mapAt(M, 'tbilisi', s, cx, cy); pin(px, py, pop(t, T.tbi - .3, .4)); tag(TX.tbilisi, px, py - 110, pop(t, T.tbi - .2, .4), true, 46);
  flagGE(540, 400, 150, pop(t, S.jars + .1, .45)); qvevri(540, 1290, .5, pop(t, T.vas - .4, .45), {}); tag(TX.jars, 540, 1480, pop(t, T.vas - .2, .45), false, 40); vignette(); }
function shQvevri(t) { bgPaper(t, .1); flagGE(540, 430, 140, pop(t, S.qvevri + .1, .45)); qvevri(540, 930, 1.3, pop(t, S.qvevri + .2, .5), {}); tag(TX.qv, 540, 1380, pop(t, T.qv - .3, .45), true, 64); }
function shEgg(t) { bgPaper(t, .1); qvevri(540, 960, 1.2, 1, {}); const ek = pop(t, T.uov - .3, .45); if (ek > 0) { c.save(); c.translate(860, 560); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#fbf6ea'; c.beginPath(); c.ellipse(0, 0, 62, 80, 0, 0, 7); c.fill(); c.restore(); }
  tag(TX.egg, 840, 700, pop(t, T.uov - .2, .45), false, 34); const sk = seg(t, T.int - .3, T.int + .6); soil(960 - 252 * 1.2 + 30, sk); if (sk > .6) { c.save(); c.globalAlpha = .3 * seg(sk, .6, 1); qvevri(540, 960, 1.2, 1, {}); c.restore(); } if (sk > 0) { c.save(); c.globalAlpha = .88 * Math.min(1, sk * 2); c.fillStyle = 'rgba(250,244,228,1)'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); } tag(TX.under, 540, 1250, pop(t, T.int + .2, .45), true, 50);
  thermoM(180, 760, .7, pop(t, T.fre - .6, .45), .3, '#3f8fd0'); tag(TX.cool, 180, 990, pop(t, T.fre - .3, .45), false, 36); }
function shSkins(t) { bgPaper(t, .1); const u = seg(t, S.skins + .2, CE.skins - .3); qvevri(540, 900, 1.2, 1, { cut: true, level: lerp(260, -140, io(u)), fill: '#c9a04a', skins: Math.round(u * 46) });
  tag(TX.juice, 540, 470, pop(t, T.suc - .2, .45), true, 46); tag(TX.skins, 220, 1300, pop(t, T.buc - .2, .45), false, 36); tag(TX.stems, 540, 1360, pop(t, T.ras - .2, .45), false, 36); tag(TX.pips, 860, 1300, pop(t, T.vin - .3, .45), false, 36); }
function shMonths(t) { bgPaper(t, .1); qvevri(380, 960, 1.05, 1, { cut: true, level: -140, fill: '#c9922e', skins: 46, lid: seg(t, T.sig - .5, T.sig + .1) });
  const m = Math.min(6, 1 + Math.floor(seg(t, S.months + .2, T.mes + .3) * 6)); calendarPage(820, 760, .62, pop(t, S.months + .15, .45), String(m), TX.months);
  tag(TX.sealed, 380, 1380, pop(t, T.sig - .2, .45), true, 46); }
function shAmber(t) { bgPaper(t, .15); const bk = pop(t, S.amber + .1, .45); if (bk > 0) { c.save(); c.translate(270, 860); c.scale(Math.min(bk, 1.05) * 1.1, Math.min(bk, 1.05) * 1.1); grapes(0, 0, 1, GR.white, Math.sin(t) * .04, 2); c.restore(); }
  tag(TX.white, 270, 1110, pop(t, T.bia - .2, .45), false, 36); arrowLine(420, 880, 560, 880, seg(t, T.amb - .6, T.amb - .1), K.gold, 9);
  glass(780, 900, Math.min(1, pop(t, T.amb - .4, .45)), AMB[0], AMB[1], .8, t); tag(TX.amber, 780, 1170, pop(t, T.amb - .1, .45), true, 44); tag(TX.orange, 540, 470, pop(t, T.ora - .3, .45), true, 56); }
function shUnesco(t) { bgPaper(t, .1); const lk = pop(t, S.unesco + .1, .5); laurel(540, 860, 1.05, lk); qvevri(540, 900, .5, lk, {}); tag(TX.y2013, 540, 560, pop(t, T.y13 - .2, .45), true, 60); tag(TX.unesco, 540, 1300, pop(t, T.une - .4, .45), false, 46); }
function shSap(t) { bgPaper(t, .1); berryHalf(300, 880, 170, pop(t, S.sap + .1, .45), ['#eef4c8', '#cfe0a0'], '#3a1a3a'); tag(TX.usual, 300, 1150, pop(t, S.sap + .2, .45), false, 38);
  berryHalf(780, 880, 170, pop(t, T.sap - .3, .45), ['#c8203a', '#7a0a1e'], '#2a0a20'); tag(TX.sap, 780, 1150, pop(t, T.sap - .2, .45), true, 46); tag(TX.redflesh, 780, 1270, pop(t, T.pol - .3, .45), false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: mountains in Georgia
SH = [[0, shHook, 1, 0], [S.jars - .05, shJars, 0, 1], [S.qvevri - .05, shQvevri, 0, 1], [S.egg - .05, shEgg, 0, 1], [S.skins - .05, shSkins, 0, 1], [S.months - .05, shMonths, 0, 1],
  [S.amber - .05, shAmber, 0, 1], [S.unesco - .05, shUnesco, 0, 1], [S.sap - .05, shSap, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
