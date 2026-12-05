/* Reel "Dom Pérignon did not invent the bubbles" (Dec 2026) — uses kit.js, uses art.js. Dom Pierre Pérignon (1638–1715), Benedictine
   monk, cellarer of the abbey of Hautvillers from 1668; he did not invent sparkling Champagne: refermentation in the bottle was then a
   hazard (bottles burst) and he tried to avoid it; in 1662 Christopher Merret described to the Royal Society in London how coopers
   added sugar to wines to make them sparkle; his real merits: blending grapes from several vineyards, making clear white wine from
   black grapes with careful pressing; the myth began in the 1820s (Dom Grossard), and the line "Come quickly, I am drinking/tasting
   the stars!" first appeared in a late 19th-century advertisement. Facts: National Geographic (History), The Conversation (2023),
   History Hit, Wikipedia. The monk, the abbey and the bottles are our own drawings (no brand, no label). */
'use strict';
kitScenes(['hook', 'who', 'notinv', 'boom', 'avoid', 'merret', 'merits', 'myth', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp']]);
const T = {
  h2: LNt('hook', 1), det: wordT(LI('hook', 1), 'detta', .4), pub: wordT(LI('hook', 1), 'pubblicità', .8),
  mon: wordT(LI('who'), 'monaco', .25), y68: wordT(LI('who'), '1668', .5), can: wordT(LI('who'), 'cantine', .65), hau: wordT(LI('who'), 'hautvillers', .95),
  inv: wordT(LI('notinv'), 'inventato', .3), bol: wordT(LI('notinv'), 'bollicine', .9),
  pro: wordT(LI('boom'), 'problema', .45), esp: wordT(LI('boom'), 'esplodere', .8),
  evi: wordT(LI('avoid'), 'evitarle', .8),
  y62: wordT(LI('merret'), '1662', .15), lon: wordT(LI('merret'), 'londra', .25), mer: wordT(LI('merret'), 'merret', .4), fri: wordT(LI('merret'), 'frizzante', .7), zuc: wordT(LI('merret'), 'zucchero', .95),
  vig: wordT(LI('merits'), 'vigneti', .35), bia: wordT(LI('merits'), 'bianco', .6), ner: wordT(LI('merits'), 'nere', .75), pre: wordT(LI('merits'), 'pressatura', .9),
  mit: wordT(LI('myth'), 'mito', .15), cen: wordT(LI('myth'), 'centanni', .55),
  p2: wordT(LI('pay'), 'bollicine', .8),
};
const PALE = '#f2e6b0';
/* ---------- drawings ---------- */
function starSky(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1230'); g.addColorStop(.6, '#2a2450'); g.addColorStop(1, '#4a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { const a = .3 + .7 * Math.abs(Math.sin(t * (.5 + rnd(i + 3)) + i)); c.fillStyle = `rgba(255,248,220,${a})`; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 40) * 1500, 1.5 + rnd(i + 8) * 2.5, 0, 7); c.fill(); } }
function monk(x, y, s, k, t, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a Benedictine monk (our cartoon): black habit, rope belt
  c.fillStyle = '#1e1a1e'; c.beginPath(); c.moveTo(-70, -60); c.quadraticCurveTo(0, -90, 70, -60); c.lineTo(110, 230); c.quadraticCurveTo(0, 250, -110, 230); c.closePath(); c.fill();
  c.fillStyle = '#2e282e'; c.beginPath(); c.ellipse(0, -70, 78, 34, 0, 0, 7); c.fill(); c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(0, -125, 52, 0, 7); c.fill();
  c.fillStyle = '#7a5a3a'; c.beginPath(); c.arc(0, -150, 46, Math.PI * 1.05, Math.PI * 1.95, true); c.fill(); c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(0, -160, 26, 0, 7); c.fill();
  c.fillStyle = '#3a2a1e'; [[-18, -128], [18, -128]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 5, 0, 7); c.fill(); }); c.strokeStyle = '#3a2a1e'; c.lineWidth = 4; c.beginPath(); c.arc(0, -112, 14, .2, Math.PI - .2); c.stroke();
  c.strokeStyle = '#c8a46a'; c.lineWidth = 8; c.beginPath(); c.moveTo(-82, 60); c.quadraticCurveTo(0, 80, 82, 60); c.stroke(); c.beginPath(); c.moveTo(30, 70); c.lineTo(40, 160); c.stroke();
  if (o.glass) { c.fillStyle = '#1e1a1e'; c.beginPath(); c.ellipse(78, 10, 26, 60, -.6, 0, 7); c.fill(); flute(118, -30, .32, 1, t, o.glass); } c.restore(); }
function abbey(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const st = c.createLinearGradient(0, -300, 0, 100); st.addColorStop(0, '#f2e6cc'); st.addColorStop(1, '#cdb890'); c.fillStyle = st;
  c.fillRect(-300, -100, 420, 200); c.beginPath(); c.moveTo(-320, -100); c.lineTo(-90, -230); c.lineTo(140, -100); c.closePath(); c.fill(); c.fillRect(140, -260, 120, 360); c.beginPath(); c.moveTo(130, -260); c.lineTo(200, -380); c.lineTo(270, -260); c.closePath(); c.fill();
  c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(-330, -100); c.lineTo(-90, -238); c.lineTo(150, -100); c.lineTo(130, -100); c.lineTo(-90, -222); c.lineTo(-310, -100); c.closePath(); c.fill(); c.beginPath(); c.moveTo(126, -262); c.lineTo(200, -392); c.lineTo(274, -262); c.lineTo(256, -262); c.lineTo(200, -366); c.lineTo(144, -262); c.closePath(); c.fill();
  c.fillStyle = '#5a4630'; c.beginPath(); c.arc(-90, -150, 26, 0, 7); c.fill(); [[-220, 0], [-90, 0], [40, 0]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 22, b + 60); c.lineTo(a - 22, b); c.arc(a, b, 22, Math.PI, 0); c.lineTo(a + 22, b + 60); c.closePath(); c.fill(); });
  c.beginPath(); c.moveTo(178, -150); c.lineTo(178, -190); c.arc(200, -190, 22, Math.PI, 0); c.lineTo(222, -150); c.closePath(); c.fill(); c.restore(); }
function burst(x, y, r, k, col = '#f2c84a') { if (k <= 0 || k >= 1.4) return; c.save(); c.translate(x, y); c.globalAlpha = Math.max(0, 1 - Math.max(0, k - .6) * 1.5); c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, rr0 = (i % 2 ? .45 : 1) * r * Math.min(1, k * 1.4); c.lineTo(Math.cos(an) * rr0, Math.sin(an) * rr0); } c.closePath(); c.fill(); c.restore(); }
function crackedBottle(x, y, s, k, t, b) { if (k <= 0) return; bottleB(x, y, s, k, { glass: '#3f5a3a', capsule: '#c8a46a', label: '#f6ecd4', band: K.gold }); if (b <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, -140); c.lineTo(14, -90); c.lineTo(-20, -40); c.lineTo(10, 10); c.moveTo(14, -90); c.lineTo(50, -70); c.stroke(); c.restore();
  burst(x, y - 270 * s, 160 * s, b * 1.6); for (let i = 0; i < 8; i++) { const an = -Math.PI / 2 + (i - 3.5) * .3, d = 60 + b * 260; c.save(); c.translate(x + Math.cos(an) * d * s, y - 270 * s + Math.sin(an) * d * s); c.rotate(i + b * 6); c.fillStyle = 'rgba(80,120,80,.8)'; c.beginPath(); c.moveTo(0, -12); c.lineTo(10, 8); c.lineTo(-8, 6); c.closePath(); c.fill(); c.restore(); } }
function basketPress(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a wooden basket press, pale juice running out
  c.fillStyle = '#6a4a2a'; c.fillRect(-170, 120, 340, 40); c.fillStyle = '#8a6234'; for (let i = 0; i < 9; i++) c.fillRect(-140 + i * 32, -60, 22, 180); c.strokeStyle = '#3a2a1a'; c.lineWidth = 10; [-30, 70].forEach((yy) => { c.beginPath(); c.moveTo(-150, yy); c.lineTo(150, yy); c.stroke(); });
  c.fillStyle = '#4a4a4a'; c.fillRect(-12, -260, 24, 200); c.fillRect(-120, -80, 240, 26); c.fillRect(-90, -220, 180, 16);
  c.fillStyle = PALE; const f = (t * 1.5) % 1; c.beginPath(); c.moveTo(150, 140); c.quadraticCurveTo(200, 150, 205, 200 + f * 10); c.lineTo(195, 200 + f * 10); c.quadraticCurveTo(190, 160, 150, 152); c.fill(); c.restore(); }
function speechX(x, y, k, k2, text) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,250,240,.96)'; rr(-150, -60, 300, 110, 30); c.fill(); c.beginPath(); c.moveTo(-60, 46); c.lineTo(-100, 100); c.lineTo(-20, 46); c.fill();
  fitTxt(text, 0, -4, 40, 250, { serif: true, w: 800, col: K.ink }); c.restore(); crossX(x, y - 4, 70, k2); }
/* ---------- shots ---------- */
function shHook(t) { starSky(t); const fk = pop(t, .3, .5); flute(560, 1060, 1.5, fk, t, PALE); for (let i = 0; i < 9; i++) { const ph = (t * .35 + i / 9) % 1; c.save(); c.globalAlpha = fk > 0 ? Math.sin(ph * Math.PI) : 0; c.fillStyle = '#ffe9a0';
    const sx = 560 + Math.sin(i * 2.3 + t) * 140, sy = 640 - ph * 420; c.translate(sx, sy); c.beginPath(); for (let j = 0; j < 10; j++) { const an = j / 10 * Math.PI * 2 - Math.PI / 2, r = j % 2 ? 6 : 15; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.restore(); }
  title2(TX.a1, TX.a2, 390, pop(t, .15, .5), true, 104); monk(230, 1370, .8, pop(t, T.h2, .45), t); speechX(330, 1080, pop(t, T.h2 + .2, .45), pop(t, T.det - .2, .4), TX.a2); stamp(TX.ad, 640, 1500, pop(t, T.pub - .3, .4), -.07, '#f08a5a'); }
function shWho(t) { bgPaper(t, .1); abbey(600, 880, 1.05, pop(t, S.who + .05, .5)); monk(250, 1110, .75, pop(t, T.mon - .4, .45), t); tag(TX.monk, 300, 1360, pop(t, T.mon - .2, .45), false, 40);
  tag(TX.y1668, 760, 470, pop(t, T.y68 - .2, .45), true, 52); tag(TX.abbey, 680, 1180, pop(t, T.hau - .5, .45), true, 42); }
function shNotinv(t) { bgPaper(t, .1); flute(540, 980, 1.5, pop(t, S.notinv + .05, .5), t, PALE); crossX(540, 860, 220, pop(t, T.inv - .1, .4)); tag(TX.notinv, 540, 1330, pop(t, T.bol - .4, .45), true, 44); }
function shBoom(t) { bgPaper(t, .1); crackedBottle(540, 960, 1.3, pop(t, S.boom + .05, .5), t, seg(t, T.esp - .3, T.esp + .5)); tag(TX.boom, 540, 1360, pop(t, T.esp - .2, .45), true, 46); warn(840, 560, 70, pop(t, T.pro - .3, .45)); }
function shAvoid(t) { bgPaper(t, .1); monk(380, 1000, 1.1, pop(t, S.avoid + .05, .5), t, { glass: PALE });
  const bk = pop(t, S.avoid + .2, .45); if (bk > 0) { c.save(); c.globalAlpha = Math.min(1, bk); c.strokeStyle = '#c9a44a'; c.lineWidth = 6; [[0, 0, 40], [50, -30, 26], [-40, -50, 22], [20, 50, 18]].forEach(([a, b, r]) => { c.beginPath(); c.arc(800 + a, 640 + b, r, 0, 7); c.stroke(); }); c.restore(); }
  noEntry(800, 640, 130, pop(t, T.evi - .4, .4)); tag(TX.avoid, 760, 1330, pop(t, T.evi - .3, .45), true, 46); }
function shMerret(t) { bgPaper(t, .1); calendarPage(270, 700, .7, pop(t, S.merret + .05, .45), '1662', TX.london); tag(TX.merret, 700, 520, pop(t, T.mer - .3, .45), true, 44);
  bottleB(540, 1080, .65, pop(t, T.fri - .9, .45), { glass: '#3f5a3a', band: K.gold }); const ck = pop(t, T.zuc - .5, .45); if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); cubes(760, 1040, 1, 3); c.restore(); }
  sparkle(540, 830, seg(t, T.zuc, T.zuc + .7), 12, 50, '#e9c979'); tag(TX.sugar, 540, 1350, pop(t, T.zuc - .3, .45), false, 44); }
function shMerits(t) { bgPaper(t, .1); const half = io(seg(t, T.bia - .6, T.bia - .1));
  if (half < 1) { c.save(); c.globalAlpha = 1 - half; [[220, GR.black], [540, GR.red], [860, GR.white]].forEach(([x, col], i) => { const k = pop(t, S.merits + .1 + i * .12, .4); if (k <= 0) return; c.save(); c.translate(x, 700); c.scale(.7 * Math.min(k, 1.05), .7 * Math.min(k, 1.05)); grapes(0, 0, 1, col, 0, i); c.restore(); arrowLine(x, 830, 540, 1010, seg(t, T.vig - .3, T.vig + .3), K.gold, 7); });
    glass(540, 1180, .7 * Math.min(1, pop(t, T.vig, .45)), '#c0484a', '#7a1a24', .8, t); tag(TX.blend, 540, 1420, pop(t, T.vig - .2, .45), false, 40); c.restore(); }
  if (half > 0) { c.save(); c.globalAlpha = half; c.save(); c.translate(220, 860); c.scale(.8, .8); grapes(0, 0, 1, GR.black, 0, 4); c.restore(); basketPress(540, 900, .8, 1, t); flute(860, 920, .9, pop(t, T.ner - .2, .45), t, PALE);
    tag(TX.bdn, 540, 1330, pop(t, T.pre - .6, .45), true, 48); c.restore(); } }
function shMyth(t) { bgPaper(t, .1); arrowLine(230, 880, 850, 880, io(seg(t, S.myth + .3, T.cen)), K.gold, 10); tag('1715', 230, 880, pop(t, S.myth + .1, .45), false, 50); tag('anni 1820', 820, 880, pop(t, T.cen - .3, .45), true, 46); tag('100+ anni', 540, 1010, pop(t, T.cen - .1, .45), false, 44);
  scrollTale(540, 640, .7, pop(t, T.mit - .3, .45), TX.myth); }
function shPay(t) { hills(t, { sky: ['#2f2448', '#e0905a'] }); monk(820, 1300, .9, 1, t, { glass: PALE }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.who - .05, shWho, 0, 1], [S.notinv - .05, shNotinv, 0, 1], [S.boom - .05, shBoom, 0, 1], [S.avoid - .05, shAvoid, 0, 1], [S.merret - .05, shMerret, 0, 1],
  [S.merits - .05, shMerits, 0, 1], [S.myth - .05, shMyth, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
