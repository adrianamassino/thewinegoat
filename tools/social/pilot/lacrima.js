/* Reel "Lacrima di Morro d'Alba: the grape that cries" (Dec 2026) — uses kit.js, uses art.js. When ripe the skin tends to split and drops of
   juice come out like tears (the most widely accepted origin of the name); DOC since 1985; six communes in the province of Ancona around
   Morro d'Alba; at least 85% Lacrima; very aromatic, rose and violet first, then wild strawberry and raspberry; by local tradition its
   history goes back at least to 1167; also Superiore and passito (Wikipedia, "Lacrima di Morro d'Alba"). Map from Natural Earth (public
   domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'doc', 'zone', 'grape', 'aroma', 'fruit', 'y1167', 'types', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp'], ['map', 'tools/social/pilot/lacrimamap.js']]);
let LM = null; KIT.after = () => { LM = mapP(window.LACRIMAMAP); };
const T = {
  pia: wordT(LI('hook'), 'piangere', .6), lac: wordT(LI('hook'), 'lacrima', .75),
  mat: wordT(LI('name'), 'matura', .15), buc: wordT(LI('name'), 'buccia', .3), rom: wordT(LI('name'), 'rompersi', .45), goc: wordT(LI('name'), 'gocce', .7), lcr: wordT(LI('name'), 'lacrime', .97),
  y85: wordT(LI('doc'), '1985', .8),
  sei: wordT(LI('zone'), 'sei', .2), anc: wordT(LI('zone'), 'ancona', .6), mor: wordT(LI('zone'), 'morro', .85),
  p85: wordT(LI('grape'), 'l85', .55),
  aro: wordT(LI('aroma'), 'aromatica', .25), ros: wordT(LI('aroma'), 'rosa', .75), vio: wordT(LI('aroma'), 'viola', .97),
  fru: wordT(LI('fruit'), 'frutti', .3), fra: wordT(LI('fruit'), 'fragolina', .7), lam: wordT(LI('fruit'), 'lampone', .97),
  tra: wordT(LI('y1167'), 'tradizione', .25), y67: wordT(LI('y1167'), '1167', .95),
  sup: wordT(LI('types'), 'superiore', .55), pas: wordT(LI('types'), 'passito', .95),
  p2: wordT(LI('pay'), 'piange', .55),
};
const RUBY = ['#a01a40', '#40061a'], LAC = ['#4a1438', '#16040e'], SWEET = ['#9a2030', '#4a0a14'];
/* ---------- drawings ---------- */
function lbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, LAC, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function cryingBerry(x, y, r, k, t, crack, drops) {   // one big grape: a crack in the skin, drops of juice running down like tears
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#7a3a6a'); g.addColorStop(1, '#1e0618'); c.fillStyle = g;
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(-r * .38, -r * .42, r * .16, r * .26, -.5, 0, 7); c.fill(); c.strokeStyle = '#6a8a3a'; c.lineWidth = r * .08; c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(10, -r * 1.3, 30, -r * 1.45); c.stroke();
  if (crack > 0) { c.strokeStyle = '#e8a0b0'; c.lineWidth = 5; c.beginPath(); c.moveTo(r * .2, r * .3); c.lineTo(r * .32, r * (.3 + .35 * crack)); c.lineTo(r * .24, r * (.3 + .55 * crack)); c.stroke(); }
  if (drops > 0) for (let i = 0; i < 3; i++) { const p = (t * .55 + i / 3) % 1, yy = r * .9 + p * r * 1.3; c.globalAlpha = drops * (1 - p * .6); c.fillStyle = '#c8406a'; c.beginPath(); c.moveTo(r * .28, yy - 18); c.quadraticCurveTo(r * .28 + 14, yy + 4, r * .28, yy + 10); c.quadraticCurveTo(r * .28 - 14, yy + 4, r * .28, yy - 18); c.fill(); }
  c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), RUBY[0], RUBY[1], .55, t);
  cryingBerry(770, 1000, 170, pop(t, .5, .5), t, seg(t, T.pia - .4, T.pia), seg(t, T.pia - .1, T.pia + .4)); }
function shName(t) { bgPaper(t, .1); cryingBerry(540, 860, 260, pop(t, S.name + .05, .45), t, seg(t, T.rom - .3, T.rom + .3), seg(t, T.goc - .3, T.goc + .3)); tag(TX.name, 540, 1450, pop(t, T.goc - .3, .45), true, 38); }
function shDoc(t) { bgPaper(t, .12); bottleB(360, 1130, 1.1, pop(t, S.doc + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp(TX.doc, 760, 900, pop(t, T.y85 - .35, .4), -.08); lbunch(760, 1200, .55, pop(t, S.doc + .2, .45), t, 3); }
function shZone(t) { sea(false); if (!LM) return; const M = LM.mr, [cx, cy, s] = camEase([[0, 520, 900, 1.1], [S.zone + .2, 520, 860, 1.6]], t), ka = seg(t, T.anc - .4, T.anc);
  drawMap(M, s, cx, cy, [['SMR', K.land2, '#b49a6c', 1], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Marche', K.land, '#8a6a3a', 2], ['ITA/Pesaro e Urbino', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Macerata', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Ancona', `rgba(140,42,79,${.06 + .3 * ka})`, K.wine, 2]]);
  [['ancona', 'Ancona', 46], ['senigallia', 'Senigallia', -46], ['jesi', 'Jesi', 46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'morro', s, cx, cy), k = pop(t, T.mor - .35, .45); if (k > 0) { pin(x, y, k); tag('Morro d’Alba', x - 30, y - 92, k, true, 34); }
  const kb = pop(t, T.sei - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('6', 0, 24, 70, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.zone, 540, 1470, pop(t, T.sei - .2, .45), true, 38); vignette(); }
function shGrape(t) { bgPaper(t, .1); lbunch(540, 760, .9, pop(t, S.grape + .05, .45), t, 4); meterH(140, 1120, 800, .85 * io(seg(t, S.grape + .15, T.p85 + .3)), pop(t, S.grape + .1, .45), K.wine, [[.85, '85%']]); tag(TX.min85, 540, 1330, pop(t, T.p85 - .3, .45), true, 44); }
function shAroma(t) { bgPaper(t, .12); glass(290, 1160, 1.0 * Math.min(1.05, pop(t, S.aroma + .05, .45)), RUBY[0], RUBY[1], .55, t); const L = TX.aroma.split(' · ');
  aromaDisc('rose', 780, 760, pop(t, T.ros - .4, .45), L[0], { r: 110 }); aromaDisc('violet', 780, 1130, pop(t, T.vio - .4, .45), L[1], { r: 110 }); }
function shFruit(t) { bgPaper(t, .12); glass(290, 1160, 1.0 * Math.min(1.05, pop(t, S.fruit + .05, .45)), RUBY[0], RUBY[1], .55, t); const L = TX.fruit.split(' · ');
  aromaDisc('strawberry', 780, 760, pop(t, T.fra - .4, .45), L[0], { r: 110 }); aromaDisc('raspberry', 780, 1130, pop(t, T.lam - .4, .45), L[1], { r: 110 }); }
function shY1167(t) { bgPaper(t, .1); castleRuin(540, 1150, 1.2, pop(t, S.y1167 + .05, .45)); calendarPage(860, 560, .42, pop(t, T.y67 - .45, .45), '1167', ''); tag(TX.y1167, 430, 470, pop(t, T.tra - .3, .45), true, 36); }
function shTypes(t) { bgPaper(t, .12); const L = TX.types.split(' · '); bottleB(330, 1130, 1.05, pop(t, T.sup - .45, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); dessertGlass(780, 1170, 1.4, pop(t, T.pas - .45, .45), t, SWEET);
  tag(L[0], 330, 1420, pop(t, T.sup - .3, .45), true, 38); tag(L[1], 780, 1420, pop(t, T.pas - .3, .45), false, 38); lbunch(540, 640, .55, pop(t, S.types + .05, .45), t, 3); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); cryingBerry(770, 1150, 120, 1, t, 1, 1); glass(380, 1260, .95, RUBY[0], RUBY[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.zone - .05, shZone, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.aroma - .05, shAroma, 0, 1],
  [S.fruit - .05, shFruit, 0, 1], [S.y1167 - .05, shY1167, 0, 1], [S.types - .05, shTypes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
