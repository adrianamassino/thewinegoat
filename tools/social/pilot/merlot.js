/* Reel "Merlot: the blackbird's grape?" (Dec 2026) — uses kit.js, uses art.js. The name is thought to come from merle, the French for
   blackbird, probably for the dark colour of the berries; the key grape of Bordeaux's Right Bank (Pomerol, Saint-Émilion); it ripens
   earlier than Cabernet Sauvignon and suits cooler clay soils; soft tannins; plum, black cherry and, with oak, chocolate; DNA (2008-09)
   showed its parents are Cabernet Franc and the almost unknown Magdeleine Noire des Charentes, so it is a half-sibling of Cabernet
   Sauvignon (Cabernet Franc × Sauvignon Blanc); one of the most planted red grapes in the world (Jancis Robinson "Merlot, Malbec,
   Carmenère's parentage revealed"; Wikipedia "Merlot"; WSET Level 3). Everything is drawn; the Gironde map is schematic. */
'use strict';
kitScenes(['hook', 'merle', 'bdx', 'early', 'soft', 'aromas', 'parents', 'sib', 'world', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-looking-back-with-grape-bunch.webp']]);
const T = {
  mer: wordT(LI('hook'), 'merlo', .7),
  fra: wordT(LI('merle'), 'merle', .25), col: wordT(LI('merle'), 'colore', .7), aci: wordT(LI('merle'), 'acini', .95),
  des: wordT(LI('bdx'), 'destra', .5), pom: wordT(LI('bdx'), 'pomerol', .75), sem: wordT(LI('bdx'), 'saintémilion', .95),
  pri: wordT(LI('early'), 'prima', .15), cab: wordT(LI('early'), 'sauvignon', .4), arg: wordT(LI('early'), 'argilla', .95),
  mor: wordT(LI('soft'), 'morbidi', .35), tan: wordT(LI('soft'), 'tannini', .7),
  pru: wordT(LI('aromas'), 'prugna', .2), cil: wordT(LI('aromas'), 'ciliegia', .35), cio: wordT(LI('aromas'), 'cioccolato', .95),
  dna: wordT(LI('parents'), 'dna', .1), cf: wordT(LI('parents'), 'franc', .4), mn: wordT(LI('parents'), 'charentes', .95),
  fr2: wordT(LI('sib'), 'fratellastro', .2), cs: wordT(LI('sib'), 'sauvignon', .45), com: wordT(LI('sib'), 'comune', .95),
  pia: wordT(LI('world'), 'piantate', .75),
  p2: wordT(LI('pay'), 'uccello', .95),
};
const RED = ['#7a1a3a', '#3a0a1a'];
/* ---------- drawings ---------- */
function blackbird(x, y, s, k, t, o = {}) {   // a perched blackbird, facing right; o.hop: a little bounce
  if (k <= 0) return; c.save(); c.translate(x, y - Math.abs(Math.sin(t * 3)) * (o.hop || 0)); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#1c1a22'; c.beginPath(); c.ellipse(0, 0, 110, 70, -.15, 0, 7); c.fill(); c.beginPath(); c.arc(90, -60, 48, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-90, -10); c.lineTo(-220, -40); c.lineTo(-200, 20); c.closePath(); c.fill(); c.fillStyle = '#2c2a34'; c.beginPath(); c.ellipse(-20, -10, 70, 40, -.3, 0, 7); c.fill();
  c.fillStyle = '#f2a51a'; c.beginPath(); c.moveTo(130, -66); c.lineTo(190, -52); c.lineTo(130, -42); c.closePath(); c.fill(); c.strokeStyle = '#f2a51a'; c.lineWidth = 5; c.beginPath(); c.arc(98, -68, 12, 0, 7); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(100, -68, 7, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(102, -68, 4, 0, 7); c.fill();
  c.strokeStyle = '#d89a2a'; c.lineWidth = 7; c.lineCap = 'round'; [[-10, 60], [30, 60]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(a - 6, b + 50); c.stroke(); }); c.restore(); }
function branch(x1, y1, x2, y2) { c.save(); c.strokeStyle = '#5a3d22'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 30, x2, y2); c.stroke(); c.restore(); }
function gironde(k, t) {   // a schematic Bordeaux in a card: the Gironde estuary splits into the Garonne (past the city) and the Dordogne; the right bank shaded
  if (k <= 0) return; const X0 = 80, Y0 = 560, Wc = 920, Hc = 860, CF = [560, 900]; c.save(); c.globalAlpha = Math.min(1, k);
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#efe4c4'; rr(X0, Y0, Wc, Hc, 40); c.fill(); c.shadowColor = 'transparent'; c.beginPath(); rr(X0, Y0, Wc, Hc, 40); c.clip();
  c.fillStyle = 'rgba(122,26,58,.17)'; c.beginPath(); c.moveTo(250, Y0 - 20); c.bezierCurveTo(420, 690, 500, 820, CF[0], CF[1]); c.bezierCurveTo(680, 960, 820, 1010, X0 + Wc + 20, 1050); c.lineTo(X0 + Wc + 20, Y0 - 20); c.closePath(); c.fill();
  c.strokeStyle = '#7fb0d8'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 48; c.beginPath(); c.moveTo(250, Y0 - 30); c.bezierCurveTo(420, 690, 500, 820, CF[0], CF[1]); c.stroke();
  c.lineWidth = 20; c.beginPath(); c.moveTo(CF[0], CF[1]); c.bezierCurveTo(520, 1000, 470, 1080, 480, 1180); c.bezierCurveTo(490, 1280, 560, 1360, 620, Y0 + Hc + 30); c.stroke();
  c.beginPath(); c.moveTo(CF[0], CF[1]); c.bezierCurveTo(680, 960, 820, 1010, X0 + Wc + 30, 1050); c.stroke(); c.restore();
  c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = K.bronze; c.beginPath(); c.arc(478, 1120, 16, 0, 7); c.fill(); c.restore(); txt('Bordeaux', 330, 1122, 36, { w: 800, col: K.bronze }); }
function familyBox(x, y, w, k, name, col, big) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); const two = name.length > 18, h = two ? 150 : 120;
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 16; c.fillStyle = col; rr(-w / 2, -h / 2, w, h, 26); c.fill(); c.shadowColor = 'transparent';
  if (two) { const ws = name.split(' '), m = Math.ceil(ws.length / 2); fitTxt(ws.slice(0, m).join(' '), 0, -22, 38, w - 30, { w: 800, col: '#fff' }); fitTxt(ws.slice(m).join(' '), 0, 28, 38, w - 30, { w: 800, col: '#fff' }); }
  else fitTxt(name, 0, 4, big ? 46 : 38, w - 30, { w: 800, col: '#fff' }); c.restore(); }
function link(x1, y1, x2, y2, k, col = K.bronze) { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.globalAlpha = Math.min(1, k); const my = (y1 + y2) / 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1, my); c.lineTo(x2, my); c.lineTo(x2, lerp(my, y2, Math.min(1, k))); c.stroke(); c.restore(); }
function pillow(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05) * (1 + .03 * Math.sin(t * 3)); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-150, -70); c.quadraticCurveTo(0, -110, 150, -70); c.quadraticCurveTo(190, 0, 150, 70); c.quadraticCurveTo(0, 110, -150, 70); c.quadraticCurveTo(-190, 0, -150, -70); };
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; c.fillStyle = '#f3dde8'; P(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#c792aa'; c.lineWidth = 7; P(); c.stroke();
  c.strokeStyle = 'rgba(199,146,170,.7)'; c.lineWidth = 5; c.lineCap = 'round'; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a * 140, b * 62); c.quadraticCurveTo(a * 90, b * 30, a * 40, b * 8); c.stroke(); }); c.restore(); }
function check(x, y, r, k, col = '#3a8a4a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .22; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .35); c.lineTo(r * .5, -r * .35); c.stroke(); c.restore(); }
function soilBand(y, h, k, col, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = col; rr(80, y, 920, h, 30); c.fill(); c.strokeStyle = 'rgba(70,35,15,.35)'; c.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const x = 130 + rnd(i) * 820, yy = y + 24 + rnd(i + 5) * (h - 48); c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 50, yy + 8); c.stroke(); } c.restore(); }
function earth(x, y, r, k, t, pins) {   // a small globe with grape bunches popping on the land
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,50,70,.3)'; c.shadowBlur = 30; c.fillStyle = '#bcdcec'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#c8d8a0'; [[-.55, -.45, .35, .25], [.15, -.25, .4, .3], [.4, .35, .3, .35], [-.45, .45, .25, .25]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a * r, b * r, w * r, h * r, .4, 0, 7); c.fill(); }); c.restore();
  c.strokeStyle = '#6a8aa6'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  pins.forEach(([a, b, kk]) => { if (kk <= 0) return; c.save(); c.translate(a * r, b * r); c.scale(.32 * Math.min(kk, 1.05), .32 * Math.min(kk, 1.05)); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); }); c.restore(); }
/* ---------- shots ---------- */
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const bk = pop(t, .35, .5); if (bk > 0) { branch(120, 1180, 980, 1120); bunch(300, 1290, .85, bk, GR.black, t, 3); bunch(720, 1262, .85, bk, GR.black, t, 5); vineLeaf(880, 1080, .75, 0, .5); }
  blackbird(520, 1040, 1.05, pop(t, T.mer - .5, .45), t, { hop: 10 }); }
function shMerle(t) { bgPaper(t, .1); branch(80, 1050, 1000, 990); blackbird(380, 920, 1.15, 1, t); bunch(790, 1125, .95, pop(t, T.aci - .6, .45), GR.black, t, 3);
  tag(TX.merle, 540, 470, pop(t, T.fra - .2, .45), true, 54); const ck = seg(t, T.col - .3, T.col + .5); if (ck > 0) { c.save(); c.globalAlpha = ck; c.strokeStyle = K.wine; c.lineWidth = 8; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(500, 860); c.quadraticCurveTo(640, 720, 760, 960); c.stroke(); c.restore(); } }
function shBdx(t) { bgPaper(t, .1); gironde(pop(t, S.bdx + .05, .5), t); tag(TX.bdx, 540, 450, pop(t, T.des - .3, .45), true, 46); bunch(860, 720, .5, pop(t, T.des, .45), GR.black, t, 2);
  [[700, 885, T.pom, 'Pomerol', 640, 795], [880, 968, T.sem, 'Saint-Émilion', 870, 880]].forEach(([x, y, a, n, lx, ly]) => { pin(x, y, pop(t, a - .3, .45)); tag(n, lx, ly, pop(t, a - .2, .45), false, 34); }); }
function shEarly(t) { bgPaper(t, .1); tag(TX.early, 540, 470, pop(t, T.pri - .2, .45), true, 50); arrowLine(150, 600, 930, 600, seg(t, S.early + .05, T.cab), K.goldL, 8);
  const m = pop(t, T.pri - .4, .45), cs = pop(t, T.cab - .4, .45); bunch(300, 900, 1.05, m, GR.black, t, 3); tag('Merlot', 300, 1110, m, true, 40); check(410, 760, 46, pop(t, T.pri, .45));
  bunch(780, 900, 1.05, cs, ['#a8a070', '#4a3a4a'], t, 4); tag(TX.cab, 780, 1110, cs, false, 34); soilBand(1260, 200, pop(t, T.arg - .5, .45), '#a8704a', t); tag(TX.clay, 540, 1360, pop(t, T.arg - .3, .45), true, 42); }
function shSoft(t) { bgPaper(t, .1); glass(330, 1250, 1.15, RED[0], RED[1], .7, t); pillow(770, 900, 1.35, pop(t, T.mor - .4, .45), t); tag(TX.soft, 770, 1120, pop(t, T.tan - .3, .45), true, 42); }
function shAromas(t) { bgPaper(t, .1); glass(300, 1250, 1.05, RED[0], RED[1], .7, t); [['plum', 780, 640, T.pru, TX.plum], ['blackcherry', 780, 940, T.cil, TX.cherry], ['chocolate', 780, 1240, T.cio, TX.choc]].forEach(([k, x, y, a, lab]) => aromaDisc(k, x, y, pop(t, a - .4, .45), lab, { r: 105 })); }
function shParents(t) { bgPaper(t, .1); tag('DNA', 540, 450, pop(t, T.dna - .2, .45), true, 50); const hk = pop(t, S.parents + .05, .45) * (1 - seg(t, T.cf - .6, T.cf - .2)); if (hk > 0) { c.save(); c.globalAlpha = Math.min(1, hk); helix(540, 900, 2.2, t); c.restore(); } familyBox(290, 720, 420, pop(t, T.cf - .4, .45), TX.cf, '#7a1a3a'); familyBox(790, 720, 420, pop(t, T.mn - .9, .45), TX.mn, '#5a4a7a');
  link(290, 795, 540, 1050, seg(t, T.mn - .4, T.mn + .2)); link(790, 795, 540, 1050, seg(t, T.mn - .4, T.mn + .2)); familyBox(540, 1110, 380, pop(t, T.mn, .45), 'Merlot', K.wine, true); }
function shSib(t) { bgPaper(t, .1); familyBox(540, 600, 320, 1, TX.cf, '#7a1a3a'); familyBox(190, 600, 320, pop(t, T.cs - .5, .45), 'Sauvignon Blanc', '#8a9a3a'); familyBox(890, 600, 320, 1, 'Magdeleine', '#5a4a7a');
  link(540, 660, 330, 980, seg(t, T.cs - .4, T.cs + .2)); link(190, 660, 330, 980, seg(t, T.cs - .4, T.cs + .2)); link(540, 660, 760, 980, 1); link(890, 660, 760, 980, 1);
  familyBox(330, 1040, 400, pop(t, T.cs - .1, .45), TX.cab, '#4a1a2a'); familyBox(760, 1040, 320, 1, 'Merlot', K.wine, true); tag(TX.sib, 540, 1260, pop(t, T.fr2 - .3, .45), true, 50);
  const hk = seg(t, T.com - .5, T.com + .3); if (hk > 0) { c.save(); c.globalAlpha = hk; c.strokeStyle = K.gold; c.lineWidth = 10; rr(368, 528, 344, 144, 34); c.stroke(); c.restore(); } }
function shWorld(t) { bgPaper(t, .1); const P = [[-.55, -.45], [-.4, -.35], [.2, -.3], [.05, -.2], [.45, .3], [.35, .45], [-.45, .45], [.3, -.15]].map(([a, b], i) => [a, b, pop(t, S.world + .3 + i * .18, .4)]);
  earth(540, 960, 380, pop(t, S.world + .05, .5), t, P); medal(860, 640, 1, pop(t, T.pia - .3, .45), '★'); tag(TX.world, 540, 1440, pop(t, T.pia - .2, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1220'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); branch(80, 1380, 1000, 1330); blackbird(420, 1240, .95, 1, t, { hop: 8 });
  bunch(800, 1470, .75, 1, GR.black, t, 3); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.merle - .05, shMerle, 0, 1], [S.bdx - .05, shBdx, 0, 1], [S.early - .05, shEarly, 0, 1], [S.soft - .05, shSoft, 0, 1], [S.aromas - .05, shAromas, 0, 1],
  [S.parents - .05, shParents, 0, 1], [S.sib - .05, shSib, 0, 1], [S.world - .05, shWorld, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
