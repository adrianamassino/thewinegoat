/* Reel "Moscato: the wine that smells of grapes" (Dec 2026) — uses kit.js, uses art.js. Most grapes keep their aromas bound (as glycosides):
   they are freed in fermentation; Muscat grapes are rich in free terpenes (linalool, geraniol), so the berry itself is fragrant: fresh
   grapes, orange blossom, peach, sage. The Muscat family counts over 200 varieties. Moscato d'Asti: sweet, lightly sparkling, about 5% abv,
   made by stopping the fermentation with cold (the sugar and the CO2 stay in the wine). On Pantelleria dried grapes make a passito; in
   Alsace Muscat is made dry. Facts: WSET Level 3 (Muscat, Piedmont, Alsace), Wine Grapes (Robinson, Harding, Vouillamoz).
   Footage: grapes in the sun (hook), grapes and leaves (the last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'why', 'terp', 'aromas', 'family', 'asti', 'how', 'pant', 'dry', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp'], ['map', 'tools/social/pilot/moscatomap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MOSCATOMAP); };
const T = {
  h2: LNt('hook', 1),
  nas: wordT(LI('why'), 'nascosti', .4), fer: wordT(LI('why'), 'fermentazione', .95),
  ter: wordT(LI('terp'), 'terpeni', .3), lin: wordT(LI('terp'), 'linalolo', .45), ger: wordT(LI('terp'), 'geraniolo', .55),
  uva: wordT(LI('aromas'), 'uva', .3), ara: wordT(LI('aromas'), 'darancio', .55), pes: wordT(LI('aromas'), 'pesca', .75), sal: wordT(LI('aromas'), 'salvia', .95),
  ant: wordT(LI('family'), 'antichissima', .3), due: wordT(LI('family'), 'duecento', .7),
  ast: wordT(LI('asti'), 'dasti', .35), dol: wordT(LI('asti'), 'dolce', .5), fri: wordT(LI('asti'), 'frizzante', .7), cin: wordT(LI('asti'), 'cinque', .9),
  met: wordT(LI('how'), 'metà', .45), fre: wordT(LI('how'), 'freddo', .6), zuc: wordT(LI('how'), 'zucchero', .8), bol: wordT(LI('how'), 'bollicine', .95),
  pan: wordT(LI('pant'), 'pantelleria', .15), app: wordT(LI('pant'), 'appassite', .45), pas: wordT(LI('pant'), 'passito', .85),
  als: wordT(LI('dry'), 'alsazia', .4), sec: wordT(LI('dry'), 'secco', .95),
  p2: wordT(LI('pay'), 'eccezione', .6),
};
const PALE = ['#f6efc0', '#e2d27e'], AMBER = ['#d8922a', '#9a5410'];
/* ---------- drawings ---------- */
function berry(x, y, r, gold = false) { c.save(); c.translate(x, y); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, gold ? '#fbefa8' : '#eef4b8'); g.addColorStop(1, gold ? '#c9a038' : '#9fb046'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-r * .4, -r * .42, r * .16, r * .26, .6, 0, 7); c.fill(); c.strokeStyle = '#6a8a2a'; c.lineWidth = r * .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .96); c.quadraticCurveTo(r * .06, -r * 1.2, r * .2, -r * 1.3); c.stroke(); c.restore(); }
function padlock(x, y, s, open) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#8a6a2a'; c.lineWidth = 6; c.lineCap = 'round';
  c.save(); c.translate(11, -6); c.rotate(-open * .9); c.translate(-11, -open * 12); c.beginPath(); c.moveTo(-11, -6 + 6); c.lineTo(-11, -14); c.arc(0, -14, 11, Math.PI, 0); c.lineTo(11, 0); c.stroke(); c.restore();
  c.fillStyle = '#d9a93a'; rr(-18, -6, 36, 30, 6); c.fill(); c.fillStyle = '#7a5a1a'; c.beginPath(); c.arc(0, 6, 4, 0, 7); c.fill(); rr(-2, 6, 4, 9, 2); c.fill(); c.restore(); }
function swirls(x, y, w, t, k, col = 'rgba(214,120,160,.85)') { if (k <= 0) return; for (let i = 0; i < 3; i++) { const p = (t * .45 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI) * Math.min(1, k); c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); for (let j = 0; j <= 14; j++) { const yy = y - j * 16 - p * 120, xx = x - w / 2 + i * w / 2 + Math.sin(j * .7 + t * 3 + i) * 16; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); } }
function thermo(x, y, s, level, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const col = `rgb(${Math.round(lerp(80, 210, level))},${Math.round(lerp(140, 50, level))},${Math.round(lerp(220, 50, level))})`;
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 14; c.fillStyle = '#fbfbf6'; rr(-22, -170, 44, 290, 22); c.fill(); c.beginPath(); c.arc(0, 130, 40, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = col; c.beginPath(); c.arc(0, 130, 28, 0, 7); c.fill(); const h = 40 + level * 210; rr(-9, 110 - h, 18, h + 10, 9); c.fill();
  c.strokeStyle = 'rgba(80,60,30,.45)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(14, 80 - i * 40); c.lineTo(22, 80 - i * 40); c.stroke(); } c.restore(); }
function tankB(x, y, s, k, t, cold) {   // a steel tank, cut away: pale wine, bubbles rising (fewer and slower as it gets cold)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  const m = c.createLinearGradient(-150, 0, 150, 0); m.addColorStop(0, '#b8c2c8'); m.addColorStop(.5, '#eef2f4'); m.addColorStop(1, '#a8b2b8'); c.fillStyle = m; rr(-150, -260, 300, 520, 50); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-120, -200, 240, 420, 30); c.clip(); const g = c.createLinearGradient(0, -150, 0, 220); g.addColorStop(0, PALE[0]); g.addColorStop(1, PALE[1]); c.fillStyle = g; c.fillRect(-130, -150, 260, 380);
  c.fillStyle = 'rgba(255,255,255,.85)'; const sp = lerp(.6, .15, cold); for (let i = 0; i < 18; i++) { const p = (t * sp + rnd(i)) % 1; c.beginPath(); c.arc(-100 + rnd(i + 3) * 200, 210 - p * 360, 3 + rnd(i + 5) * 4, 0, 7); c.fill(); }
  c.restore(); c.restore(); }
function raisinsCard(x, y, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.03); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = 'rgba(251,246,232,.97)'; rr(-400, -170, 800, 340, 30); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#d8c08a'; rr(-330, 60, 470, 40, 12); c.fill();
  [[-250, 40], [-110, 44], [30, 40]].forEach(([a, b], i) => { c.save(); c.translate(a, b - 60); c.scale(.55, .55); grapes(0, 0, 1, ['#c8902a', '#6a3a10'], 0, i + 2); c.restore(); });
  sun(-330, -100, 48, t); glass(280, 10, .55, AMBER[0], AMBER[1], .8, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: grapes on the vine in the sun
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 100);
  const bk = pop(t, T.h2 - .1, .5); if (bk > 0) { c.save(); c.translate(540, 1040); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); disc(0, 0, 150); c.translate(0, 10); c.scale(.85, .85); grapes(0, 0, 1, GR.gold, Math.sin(t * 1.3) * .04, 3); c.restore(); }
  tag(TX.but, 540, 1280, pop(t, T.h2 + .2, .45), true, 50); }
function shWhy(t) { bgPaper(t, .1); const bk = pop(t, S.why + .1, .5), op = io(seg(t, T.fer - .35, T.fer + .2));
  if (bk > 0) { c.save(); c.translate(540, 860); const z = Math.min(bk, 1.04); c.scale(z, z); berry(0, 0, 230); [[-90, -60], [70, -90], [-40, 60], [90, 40], [0, -10]].forEach(([a, b], i) => padlock(a, b, 1.2, op)); c.restore(); }
  swirls(540, 620, 260, t, op); tag(TX.hidden, 540, 440, pop(t, T.nas - .3, .45), true, 50); tag(TX.ferm, 540, 1200, pop(t, T.fer - .25, .45), false, 44); }
function shTerp(t) { bgPaper(t, .1); const bk = pop(t, S.terp + .1, .5); if (bk > 0) { c.save(); c.translate(540, 900); const z = Math.min(bk, 1.04); c.scale(z, z); berry(0, 0, 210, true); c.restore(); }
  swirls(540, 660, 300, t, bk); tag(TX.terp, 540, 430, pop(t, T.ter - .25, .45), true, 52); tag(TX.lin, 300, 1230, pop(t, T.lin - .2, .45), false, 40); tag(TX.ger, 780, 1230, pop(t, T.ger - .2, .45), false, 40); }
function shAromas(t) { bgPaper(t, .15); glass(540, 900, Math.min(1, pop(t, S.aromas + .1, .45)), PALE[0], PALE[1], .8, t);
  [['grape', TX.grape, T.uva, 190, 650], ['blossom', TX.orange, T.ara, 890, 650], ['peach', TX.peach, T.pes, 190, 1150], ['sage', TX.sage, T.sal, 890, 1150]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .3, .45), n, { r: 96 })); }
function shFamily(t) { bgPaper(t, .1); const C = [GR.gold, GR.white, GR.pink, GR.black, GR.red];
  for (let i = 0; i < 20; i++) { const k = pop(t, S.family + .1 + i * .07, .4); if (k <= 0) continue; const x = 180 + (i % 5) * 180, y = 640 + Math.floor(i / 5) * 190; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05) * .5, Math.min(k, 1.05) * .5); grapes(0, 0, 1, C[(i * 3 + Math.floor(i / 5) * 2) % 5], Math.sin(t * 1.2 + i) * .05, i); c.restore(); }
  tag(TX.family, 540, 430, pop(t, T.ant - .3, .45), true, 50); const nk = pop(t, T.due - .35, .45); if (nk > 0) { c.save(); c.translate(540, 1420); const z = Math.min(nk, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20;
    c.fillStyle = K.wine; rr(-230, -70, 460, 140, 70); c.fill(); c.shadowColor = 'transparent'; fitTxt(TX.n200, 0, 4, 74, 400, { serif: true, w: 800, col: K.foam }); c.restore(); } }
function shAsti(t) { bgPaper(t, .1); flute(380, 920, 1.15, pop(t, S.asti + .1, .5), t, PALE[1]); bottleB(790, 880, 1.0, pop(t, S.asti + .3, .45), { glass: '#9fb57a', capsule: '#d9a93a' });
  tag(TX.asti, 540, 430, pop(t, T.ast - .3, .45), true, 56); tag(TX.fizz, 380, 1250, pop(t, T.fri - .2, .45), false, 40); tag(TX.sweet, 790, 1170, pop(t, T.dol - .2, .45), false, 40);
  const bk = pop(t, T.cin - .3, .45); if (bk > 0) { c.save(); c.translate(790, 1300); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); disc(0, 0, 80); fitTxt(TX.abv, 0, 4, 40, 130, { w: 800, col: K.wine }); c.restore(); } }
function shHow(t) { bgPaper(t, .1); const cold = io(seg(t, T.fre - .4, T.fre + .5)); tankB(330, 880, .95, pop(t, S.how + .1, .5), t, cold); thermo(620, 860, 1.0, 1 - cold, pop(t, S.how + .25, .45));
  if (cold > 0) [[560, 600], [700, 660], [540, 1060], [720, 1000]].forEach(([a, b], i) => snowflake(a, b, 26, cold * (.6 + .4 * Math.sin(t * 2 + i) ** 2), '#7fb7e0'));
  const sk = pop(t, T.zuc - .3, .45); if (sk > 0) cubes(860, 900, .9 * Math.min(1, sk), 3);
  tag(TX.stop, 540, 430, pop(t, T.met - .3, .45), true, 46); tag(TX.cold, 620, 1160, pop(t, T.fre - .2, .45), false, 40); tag(TX.sugar, 860, 1040, sk, false, 40); tag(TX.bubbles, 330, 1250, pop(t, T.bol - .2, .45), false, 40); }
function shPant(t) { sea(false); if (!MM) return; const M = MM.it, [ix, iy] = M.pt.ic, [px0, py0] = M.pt.pantelleria;
  const [cx, cy, s] = camEase([[0, ix, iy, 1.25], [T.pan - .45, px0 + 60, py0 - 40, 3.0]], t), gk = io(seg(t, T.pan - .3, T.pan + .4));
  drawMap(M, s, cx, cy, [...['FRA', 'CHE', 'AUT', 'SVN', 'HRV', 'TUN', 'DZA', 'LBY', 'MLT', 'MCO', 'BIH', 'MNE', 'ALB', 'GRC', 'DEU', 'LIE', 'SRB', 'HUN'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ITA', K.land, '#8a6a3a', 3.5], ['ITA:Sicily', `rgba(140,42,79,${.08 + .3 * gk})`, `rgba(94,18,48,${.3 + .5 * gk})`, 2.5]]);
  const [px, py] = mapAt(M, 'pantelleria', s, cx, cy); pin(px, py, pop(t, T.pan - .2, .4)); tag(TX.pant, px, py - 110, pop(t, T.pan - .1, .4), true, 48);
  raisinsCard(540, 1290, pop(t, T.app - .4, .45), t); tag(TX.passito, 540, 1080, pop(t, T.pas - .3, .45), true, 50); vignette(); }
function shDry(t) { bgPaper(t, .15); flagFR(540, 420, 140, pop(t, S.dry + .1, .45)); glass(400, 900, Math.min(1, pop(t, S.dry + .2, .45)), PALE[0], PALE[1], .8, t);
  tag(TX.alsace, 540, 580, pop(t, T.als - .25, .45), true, 50); const dk = pop(t, T.sec - .4, .45); if (dk > 0) { aromaDisc((x, y, r) => cubes(x, y + 6, r / 70, 3), 760, 880, dk, null, { r: 110 }); crossX(760, 880, 95, pop(t, T.sec - .15, .4)); }
  tag(TX.dry, 760, 1060, pop(t, T.sec - .2, .45), true, 46); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.why - .05, shWhy, 0, 1], [S.terp - .05, shTerp, 0, 1], [S.aromas - .05, shAromas, 0, 1], [S.family - .05, shFamily, 0, 1], [S.asti - .05, shAsti, 0, 1],
  [S.how - .05, shHow, 0, 1], [S.pant - .05, shPant, 0, 1], [S.dry - .05, shDry, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
