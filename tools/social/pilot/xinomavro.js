/* Reel "Xinomavro: acid and black" (Dec 2026) — uses kit.js, uses art.js. Xinomavro ("xino" = sour, "mavro" = black) is the great red grape
   of northern Greece (Macedonia), above all Naoussa; often called the Greek Nebbiolo: not a deep colour, but high tannin and acidity;
   cherry, sun-dried tomato, olives, spice; austere when young, softer and more elegant with age; PDO Naoussa since 1971, 100% Xinomavro
   (Wines of Greece); in cooler Amyndeo it also makes rosé and sparkling wine. Facts: WSET Level 3 (Greece), Wines of Greece.
   Footage: the castle of Platamon below Mount Olympus (hook), a mountain road in Macedonia (the last words); the rest is drawn; the map from
   Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'where', 'nebb', 'aromas', 'age', 'pdo', 'cool', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp'], ['map', 'tools/social/pilot/greecemap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GREECEMAP); };
const T = {
  h2: LNt('hook', 1), gre0: wordT(LI('hook', 1), 'grecia', .95),
  xi: wordT(LI('who'), 'xino', .45), aci: wordT(LI('who'), 'acido', .6), mav: wordT(LI('who'), 'mavro', .75), ner: wordT(LI('who'), 'nero', .95),
  mac: wordT(LI('where'), 'macedonia', .6), nao: wordT(LI('where'), 'naoussa', .95),
  neb: wordT(LI('nebb'), 'nebbiolo', .25), col: wordT(LI('nebb'), 'colore', .45), tan: wordT(LI('nebb'), 'tannini', .7), ac2: wordT(LI('nebb'), 'acidità', .85),
  cil: wordT(LI('aromas'), 'ciliegia', .3), pom: wordT(LI('aromas'), 'pomodoro', .5), oli: wordT(LI('aromas'), 'olive', .75), spe: wordT(LI('aromas'), 'spezie', .95),
  aus: wordT(LI('age'), 'austero', .3), ann: wordT(LI('age'), 'anni', .55), ele: wordT(LI('age'), 'elegante', .95),
  den: wordT(LI('pdo'), 'denominazione', .3), y71: wordT(LI('pdo'), '1971', .6), sol: wordT(LI('pdo'), 'solo', .75),
  amy: wordT(LI('cool'), 'amyndeo', .4), ros: wordT(LI('cool'), 'rosato', .75), spu: wordT(LI('cool'), 'spumante', .95),
  p2: wordT(LI('pay'), 'nebbiolo', .7),
};
const XR = ['#a8323a', '#5a0e1c'];
/* ---------- drawings ---------- */
function nameCard(x, y, k, word, mean, fn) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.04); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = 'rgba(251,246,232,.98)'; rr(-200, -230, 400, 460, 34); c.fill(); c.shadowColor = 'transparent'; fn(0, -70, 110); fitTxt(word, 0, 90, 70, 340, { serif: true, w: 800, col: K.wine }); fitTxt(mean, 0, 168, 44, 340, { w: 800, col: K.ink }); c.restore(); }
function wineSeal(x, y, s, k, text) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,10,10,.35)'; c.shadowBlur = 18;
  c.fillStyle = '#8a1a2a'; c.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, r = i % 2 ? 132 : 144; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,215,205,.6)'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 104, 0, 7); c.stroke(); fitTxt(text, 0, 6, 74, 180, { serif: true, w: 800, col: '#ffe2d8' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: the castle of Platamon, below Mount Olympus
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96); flagGR(540, 1250, 170, pop(t, T.gre0 - .4, .45)); }
function shWho(t) { bgPaper(t, .1); tag(TX.xin, 540, 430, pop(t, S.who + .1, .45), true, 62);
  nameCard(290, 880, pop(t, T.xi - .3, .45), 'xino', '= acido', (x, y, r) => aromaDisc('lemon', x, y, 1, null, { r }));
  nameCard(790, 880, pop(t, T.mav - .3, .45), 'mavro', '= nero', (x, y, r) => { disc(x, y, r); c.save(); c.translate(x, y + 8); c.scale(.62, .62); grapes(0, 0, 1, GR.black, Math.sin(t) * .03, 3); c.restore(); }); }
function shWhere(t) { sea(false); if (!GM) return; const M = GM.gr, [gx, gy] = M.pt.gc, [nx, ny] = M.pt.naoussa;
  const [cx, cy, s] = camEase([[0, gx, gy, 1.15], [T.mac - .5, nx + 30, ny + 40, 3.4]], t);
  drawMap(M, s, cx, cy, [...['ALB', 'MKD', 'BGR', 'TUR', 'ITA', 'MNE', 'SRB', 'KOS', 'CYP'].map((k) => [k, K.land2, '#b49a6c', 2]), ['GRC', K.land, '#8a6a3a', 3]]);
  const [px, py] = mapAt(M, 'naoussa', s, cx, cy); pin(px, py, pop(t, T.nao - .3, .4)); tag(TX.naoussa, px, py + 80, pop(t, T.nao - .2, .4), true, 46);
  flagGR(540, 400, 140, pop(t, S.where + .1, .45)); tag(TX.mac, 540, 1400, pop(t, T.mac - .3, .45), true, 50); vignette(); }
function shNebb(t) { bgPaper(t, .1); glass(300, 930, .95 * Math.min(1, pop(t, S.nebb + .1, .45)), '#c0484a', '#7a1a24', .8, t);
  rate(700, 760, 2, pop(t, T.col - .3, .45), TX.color); rate(700, 900, 5, pop(t, T.tan - .3, .45), TX.tannin); rate(700, 1040, 5, pop(t, T.ac2 - .3, .45), TX.acid);
  tag(TX.nebb, 540, 430, pop(t, T.neb - .3, .45), true, 52); }
function shAromas(t) { bgPaper(t, .15); glass(540, 930, Math.min(1, pop(t, S.aromas + .1, .45)), XR[0], XR[1], .8, t);
  [['cherry', TX.cherry, T.cil, 190, 650], ['tomato', TX.tomato, T.pom, 890, 650], ['olive', TX.olive, T.oli, 190, 1160], ['spice', TX.spice, T.spe, 890, 1160]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .3, .45), n, { r: 96 })); }
function shAge(t) { bgPaper(t, .1); const yk = pop(t, S.age + .1, .45), ok = pop(t, T.ann - .2, .45), sm = io(seg(t, T.ann, T.ele));
  glass(260, 880, .8 * Math.min(1, yk), '#b02a3a', '#5a0a1a', .8, t); if (yk > 0) { c.save(); c.globalAlpha = Math.min(1, yk) * .9; c.strokeStyle = K.ink; c.lineWidth = 6; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 8; j++) { const xx = 160 + j * 25, yy = 540 + i * 26 + (j % 2 ? -10 : 10); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
  const hk = pop(t, T.ann - .4, .45); if (hk > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(hk, 1.05) * .6, Math.min(hk, 1.05) * .6); hourglass(0, 0, 1, seg(t, T.ann - .2, T.ele + .3)); c.restore(); }
  glass(820, 880, .8 * Math.min(1, ok), '#9a3a3a', '#4a121a', .8, t); if (ok > 0) { c.save(); c.globalAlpha = Math.min(1, ok) * .9; c.strokeStyle = K.gold; c.lineWidth = 6; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 40; j++) { const xx = 720 + j * 5, yy = 540 + i * 26 + Math.sin(j * .3 + t * 2) * 8 * sm; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
  tag(TX.young, 260, 1180, pop(t, T.aus - .2, .45), false, 38); tag(TX.old, 820, 1180, pop(t, T.ele - .3, .45), true, 38); }
function shPdo(t) { bgPaper(t, .1); scrollTale(540, 940, 1.05, pop(t, S.pdo + .1, .5), TX.pdo); wineSeal(820, 1110, .9, pop(t, T.y71 - .3, .45), TX.y1971);
  flagGR(540, 430, 140, pop(t, S.pdo + .2, .45)); tag(TX.naoussa, 540, 600, pop(t, S.pdo + .3, .45), true, 50); tag(TX.xin, 380, 1300, pop(t, T.sol - .2, .45), false, 42); }
function shCool(t) { bgPaper(t, .1); const sk = pop(t, S.cool + .1, .45); if (sk > 0) [[300, 560], [480, 520], [760, 580]].forEach(([a, b], i) => snowflake(a, b, 28, Math.min(1, sk) * (.6 + .4 * Math.sin(t * 2 + i) ** 2), '#7fb7e0'));
  if (sk > 0) { c.save(); c.globalAlpha = .55 * Math.min(1, sk); mountains(470, 720, 2.1, true); c.restore(); }
  glass(330, 950, .9 * Math.min(1, pop(t, S.cool + .3, .45)), '#f0a0a8', '#d86a7a', .8, t); flute(780, 960, 1.05, pop(t, S.cool + .55, .45), t, '#f4e2b0');
  tag(TX.amyndeo, 540, 430, pop(t, T.amy - .3, .45), true, 52); tag(TX.rose, 330, 1260, pop(t, T.ros - .2, .45), false, 40); tag(TX.sparkling, 780, 1260, pop(t, T.spu - .2, .45), false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a mountain road in Macedonia
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.who - .05, shWho, 0, 1], [S.where - .05, shWhere, 0, 1], [S.nebb - .05, shNebb, 0, 1], [S.aromas - .05, shAromas, 0, 1], [S.age - .05, shAge, 0, 1],
  [S.pdo - .05, shPdo, 0, 1], [S.cool - .05, shCool, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
