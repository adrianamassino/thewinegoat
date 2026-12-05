/* Reel "Malvasia: one name, many grapes" (Dec 2026) — uses kit.js, uses art.js. The name comes from the Italian name for Monemvasia, a Byzantine
   fortress on the coast of Laconia (Peloponnese); in the Middle Ages Venetian merchants traded it heavily, and wine shops in Venice were
   called "malvasie"; many varieties carry the name without being closely related; grown in Italy (Friuli to Sicily and Sardinia), Spain,
   Croatia, Greece and more; mostly white, but Malvasia nera is red; table, dessert and fortified wines; the sweet Madeira style is called
   Malmsey (Wikipedia, "Malvasia"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'venice', 'dna', 'where', 'nera', 'styles', 'madeira', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/malvasiamap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MALVASIAMAP); };
const T = {
  sol: wordT(LI('hook'), 'sola', .35), nom: wordT(LI('hook'), 'nome', .55), div: wordT(LI('hook'), 'diverse', .97),
  mon: wordT(LI('name'), 'monemvasia', .3), frt: wordT(LI('name'), 'fortezza', .5), pel: wordT(LI('name'), 'peloponneso', .97),
  med: wordT(LI('venice'), 'medioevo', .1), mer: wordT(LI('venice'), 'mercanti', .35), ven: wordT(LI('venice'), 'venezia', .55), bot: wordT(LI('venice'), 'botteghe', .7), mlv: wordT(LI('venice'), 'malvasie', .97),
  par: wordT(LI('dna'), 'parenti', .97),
  ita: wordT(LI('where'), 'italia', .15), spa: wordT(LI('where'), 'spagna', .7), cro: wordT(LI('where'), 'croazia', .85), gre: wordT(LI('where'), 'grecia', .97),
  bia: wordT(LI('nera'), 'bianche', .35), ner: wordT(LI('nera'), 'nera', .97),
  sec: wordT(LI('styles'), 'secchi', .45), dol: wordT(LI('styles'), 'dolci', .65), frt2: wordT(LI('styles'), 'fortificati', .97),
  mad: wordT(LI('madeira'), 'madeira', .1), mlm: wordT(LI('madeira'), 'malmsey', .45),
  p2: wordT(LI('pay'), 'tante', .55),
};
const COLS = [['#e8dc8a', '#a8983a'], ['#d8e08a', '#8aa03a'], ['#f0c870', '#b07a20'], ['#e0b8a0', '#9a6a50'], ['#4a1a3a', '#14040e']], PALE = ['#f2eab8', '#d8cc74'], SWEET = ['#e8a838', '#9a5a10'], AMB = ['#b8641a', '#5a2a06'];
/* ---------- drawings ---------- */
function mbunch(x, y, s, k, t, n = 3, cols = COLS[0]) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function sign(x, y, s, k, t, text) {   // a hanging shop sign
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3a1a'; c.lineWidth = 10; c.beginPath(); c.moveTo(-200, -170); c.lineTo(200, -170); c.moveTo(-200, -190); c.lineTo(-200, -150); c.stroke();
  c.rotate(Math.sin(t * 1.6) * .04); c.lineWidth = 4; c.beginPath(); c.moveTo(-130, -170); c.lineTo(-130, -90); c.moveTo(130, -170); c.lineTo(130, -90); c.stroke(); c.fillStyle = '#7a3a1a'; rr(-190, -90, 380, 150, 16); c.fill();
  c.strokeStyle = K.gold; c.lineWidth = 5; rr(-176, -76, 352, 122, 12); c.stroke(); fitTxt(text, 0, 0, 56, 320, { serif: true, w: 800, col: '#f6e6b8' }); c.restore(); }
function shipS(x, y, s, an) { c.save(); c.translate(x, y); c.rotate(an); c.scale(s, s); c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.lineTo(40, 26); c.lineTo(-44, 26); c.closePath(); c.fill(); c.fillStyle = '#f4ead0'; c.beginPath(); c.moveTo(0, -90); c.lineTo(46, -10); c.lineTo(0, -10); c.closePath(); c.fill(); c.strokeStyle = '#5a3a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -96); c.stroke(); c.restore(); }
function card(x, y, lab, k, t, cols, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = K.foam; rr(-115, -110, 230, 220, 22); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -26, .28, cols, 0, n); fitTxt(lab, 0, 74, 30, 200, { serif: true, w: 800, col: K.wine }); c.restore(); }
function meMap(t, cam0, layers) { sea(false); if (!MM) return null; const M = MM.me, [cx, cy, s] = cam0;
  drawMap(M, s, cx, cy, [...['PRT', 'FRA', 'SVN', 'ALB', 'MNE', 'BIH', 'SRB', 'MKD', 'BGR', 'TUR', 'MAR', 'DZA', 'TUN', 'LBY', 'EGY', 'CHE', 'AUT', 'DEU', 'HUN', 'ROU', 'CYP', 'MLT'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ...layers]); return { M, cx, cy, s }; }
const BASE4 = (a) => [['ITA', a.ITA || K.land2, '#8a6a3a', 2], ['ESP', a.ESP || K.land2, '#8a6a3a', 2], ['HRV', a.HRV || K.land2, '#8a6a3a', 2], ['GRC', a.GRC || K.land2, '#8a6a3a', 2]];
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const kc = seg(t, T.nom - .2, T.div);
  tag(TX.a1, 540, 760, pop(t, .4, .45), true, 60); COLS.forEach((cl, i) => mbunch(540 + (i - 2) * 190 * io(kc), 1120 + Math.abs(i - 2) * 50, .55, pop(t, T.nom + i * .12, .45), t, i + 2, cl)); }   // one name fans out into five different grapes
function shName(t) { const m = meMap(t, camEase([[0, 520, 225, 1.0], [S.name + .2, 830, 270, 3.2]], t), BASE4({ GRC: K.land })); if (!m) return; const { M, cx, cy, s } = m;
  const [x, y] = mapAt(M, 'monemvasia', s, cx, cy), k = pop(t, T.mon - .35, .45); if (k > 0) { pin(x, y, k); tag('Monemvasia', x + 20, y - 92, k, true, 34); }
  castleRuin(x - 210, y + 210, .55, pop(t, T.frt - .35, .45)); tag(TX.mon, 540, 1470, pop(t, T.pel - .4, .45), true, 42); vignette(); }
function shVenice(t) { const m = meMap(t, camEase([[0, 830, 270, 3.2], [S.venice + .3, 740, 170, 2.2]], t), BASE4({ ITA: K.land, GRC: K.land })); if (!m) return; const { M, cx, cy, s } = m;
  const a = M.pt.monemvasia, b = M.pt.venezia, kr = seg(t, T.med, T.ven); if (kr > 0) { c.save(); cam(cx, cy, s); goldRoute([a, [a[0] - 60, a[1] - 40], [b[0] + 120, b[1] + 120], [b[0] + 30, b[1] + 20]], kr, s); c.restore(); }
  const [vx, vy] = mapAt(M, 'venezia', s, cx, cy), kv = pop(t, T.ven - .35, .45); if (kv > 0) { pin(vx, vy, kv); tag('Venezia', vx - 120, vy - 40, kv, true, 34); }
  if (kr > 0 && kr < 1) { const p = along([[a[0], a[1]], [a[0] - 60, a[1] - 40], [b[0] + 120, b[1] + 120], [b[0] + 30, b[1] + 20]], kr), [sx, sy] = atMap(p.x, p.y, s, cx, cy); shipS(sx, sy - 20, .5, 0); }
  sign(540, 1250, .85, pop(t, T.bot - .4, .45), t, 'malvasia'); tag(TX.ven, 540, 1470, pop(t, T.mlv - .35, .45), true, 42); vignette(); }
function shDna(t) { bgPaper(t, .1); const kh = pop(t, S.dna + .05, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); helix(540, 620, 1.6, t); c.restore(); }
  [[200, 0], [440, 1], [680, 2], [920, 3]].forEach(([x, i]) => card(x - 20, 1040, 'Malvasia', pop(t, S.dna + .1 + i * .12, .45), t, COLS[i], i + 2));
  [320, 560, 800].forEach((x, i) => neq(x - 20, 1040, 34, pop(t, T.par - .5 + i * .1, .4))); tag(TX.dna, 540, 1330, pop(t, T.par - .35, .45), true, 44); }
function shWhere(t) { const sg = (w) => `rgba(201,166,70,${.25 + .5 * seg(t, w - .4, w)})`;
  const m = meMap(t, [490, 230, 1.35], BASE4({ ITA: sg(T.ita), ESP: sg(T.spa), HRV: sg(T.cro), GRC: sg(T.gre) }));   // closer, so the four countries read well
  if (!m) return; tag(TX.where, 540, 1470, pop(t, T.ita - .3, .45), true, 40); vignette(); }
function shNera(t) { bgPaper(t, .1); mbunch(330, 1000, 1.05, pop(t, S.nera + .05, .45), t, 4, COLS[0]); mbunch(760, 1000, 1.05, pop(t, T.ner - .5, .45), t, 3, COLS[4]);
  tag('bianca', 330, 1330, pop(t, T.bia - .3, .45), false, 38); tag(TX.nera, 760, 1330, pop(t, T.ner - .35, .45), true, 38); }
function shStyles(t) { bgPaper(t, .12); glass(250, 1150, .8 * Math.min(1.05, pop(t, T.sec - .45, .45)), PALE[0], PALE[1], .5, t); glass(540, 1170, .7 * Math.min(1.05, pop(t, T.dol - .45, .45)), SWEET[0], SWEET[1], .45, t);
  glass(830, 1190, .6 * Math.min(1.05, pop(t, T.frt2 - .45, .45)), AMB[0], AMB[1], .45, t); [['secco', 250, T.sec], ['dolce', 540, T.dol], ['fortificato', 830, T.frt2]].forEach(([n, x, a]) => tag(n, x, 1440, pop(t, a - .3, .45), false, 34));
  mbunch(540, 650, .6, pop(t, S.styles + .05, .45), t, 3); }
function shMadeira(t) { const m = meMap(t, camEase([[0, 470, 225, 1.0], [S.madeira + .2, 120, 360, 2.4]], t), BASE4({})); if (!m) return; const { M, cx, cy, s } = m;
  c.save(); cam(cx, cy, s); c.fillStyle = K.land; c.beginPath(); c.ellipse(M.pt.madeira[0], M.pt.madeira[1], 9, 4, -.2, 0, 7); c.fill(); c.restore();   // Madeira is tiny at this scale: a small island mark
  const [x, y] = mapAt(M, 'madeira', s, cx, cy), k = pop(t, T.mad - .3, .45); if (k > 0) { pin(x, y, k); tag('Madeira', x, y - 92, k, true, 34); }
  bottleB(800, 1180, .8, pop(t, T.mlm - .45, .45), { glass: '#6a3a14', label: '#f2e6c8', band: K.gold }); tag(TX.madeira, 540, 1470, pop(t, T.mlm - .3, .45), true, 42); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(300, 1260, .7, PALE[0], PALE[1], .5, t); glass(540, 1260, .7, SWEET[0], SWEET[1], .45, t + 1); glass(780, 1260, .7, AMB[0], AMB[1], .45, t + 2);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 0], [S.venice - .05, shVenice, 0, 0], [S.dna - .05, shDna, 0, 1], [S.where - .05, shWhere, 0, 0], [S.nera - .05, shNera, 0, 1],
  [S.styles - .05, shStyles, 0, 1], [S.madeira - .05, shMadeira, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
