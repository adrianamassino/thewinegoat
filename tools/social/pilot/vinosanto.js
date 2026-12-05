/* Reel "Vino Santo Trentino: the sweet wine of dried grapes" (Dec 2026) — uses kit.js, uses art.js. DOC "Trentino" Vino Santo: at least
   85% Nosiola; communes Arco, Calavino, Cavedine, Drena, Dro, Lasino, Nago-Torbole, Padergnone, Riva del Garda, Tenno, Vezzano; grapes dried
   on racks ('arele') and pressed from 1 February after the harvest; wine yield at most 30%; at least 16% vol total alcohol; on sale from
   the third year after the harvest (disciplinare DOC "Trentino", Titolo I art. 2, 3, 5, 6, 9). Map and lakes from Natural Earth (public
   domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'grape', 'zone', 'arele', 'feb', 'yield', 'alcohol', 'release', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/vinosantomap.js']]);
let SM = null; KIT.after = () => { SM = mapP(window.VINOSANTOMAP); };
const T = {
  app: wordT(LI('hook'), 'appassire', .6), mes: wordT(LI('hook'), 'mesi', .75), san: wordT(LI('hook'), 'santo', .97),
  p85: wordT(LI('grape'), 'l85', .4), nos: wordT(LI('grape'), 'nosiola', .6),
  gar: wordT(LI('zone'), 'garda', .35), arc: wordT(LI('zone'), 'arco', .55), riv: wordT(LI('zone'), 'riva', .7), dro: wordT(LI('zone'), 'dro', .82), vez: wordT(LI('zone'), 'vezzano', .97),
  gra: wordT(LI('arele'), 'graticci', .65), are: wordT(LI('arele'), 'arele', .97),
  pig: wordT(LI('feb'), 'pigiare', .45), feb: wordT(LI('feb'), 'febbraio', .97),
  cen: wordT(LI('yield'), 'chili', .2), tre: wordT(LI('yield'), 'trenta', .75),
  g16: wordT(LI('alcohol'), '16', .3), zuc: wordT(LI('alcohol'), 'zucchero', .97),
  ter: wordT(LI('release'), 'terzo', .6), ven: wordT(LI('release'), 'vendemmia', .97),
  p2: wordT(LI('pay'), 'aspettare', .95),
};
const NOS = ['#eef0b0', '#b4ae52'], DRY = ['#e2b45a', '#8a5a1a'], AMB = ['#e0a040', '#8a4a10'];
/* ---------- drawings ---------- */
function lerpCol(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function rack(x, y, s, k, t, dry, n = 5) {   // a drying rack ('arele'): slats on a wooden frame, bunches laid on it; dry 0..1 shrivels and darkens them
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a8804a'; c.fillRect(-320, 0, 640, 22); c.fillRect(-300, 22, 18, 140); c.fillRect(282, 22, 18, 140);
  c.fillStyle = '#c89a5a'; for (let i = 0; i < 10; i++) c.fillRect(-312 + i * 64, -6, 44, 10); const cols = [lerpCol(NOS[0], DRY[0], dry), lerpCol(NOS[1], DRY[1], dry)];
  for (let i = 0; i < n; i++) grapes(-250 + i * 125, -58 + dry * 6, .5 * (1 - .18 * dry), cols, (i % 2 ? .2 : -.2), i); c.restore(); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function press(x, y, s, k, t, down) {   // a basket press: wooden staves held by iron hoops, a screw and a plate that comes down
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a44'; c.fillRect(-200, 120, 400, 40); c.fillStyle = '#b08a5a';
  for (let i = -5; i <= 4; i++) c.fillRect(i * 36 + 2, -100, 30, 220); c.fillStyle = '#5a5a60'; [-80, 0, 80].forEach((yy) => c.fillRect(-182, yy, 364, 12)); c.fillStyle = '#7d8790'; c.fillRect(-10, -330, 20, 240);
  c.fillStyle = '#8a6a44'; rr(-170, -110 + down * 70, 340, 26, 8); c.fill(); c.fillStyle = '#5a5a60'; c.save(); c.translate(0, -300); c.rotate(t * 1.5 * (down > 0 && down < 1 ? 1 : 0)); c.fillRect(-120, -8, 240, 16); c.restore();
  if (down > .3) { c.fillStyle = AMB[0]; c.beginPath(); c.ellipse(0, 166, 140 * Math.min(1, (down - .3) * 2), 12, 0, 0, 7); c.fill(); } c.restore(); }
function crates(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-90, 0], [90, 0], [0, -110]].forEach(([cx0, cy0], i) => { grapes(cx0 - 30, cy0 - 70, .3, DRY, .2, i); grapes(cx0 + 30, cy0 - 66, .3, DRY, -.2, i + 1);
    c.fillStyle = '#c89a5a'; c.fillRect(cx0 - 85, cy0 - 50, 170, 100); c.strokeStyle = '#9a6a32'; c.lineWidth = 5; [0, 34].forEach((yy) => { c.beginPath(); c.moveTo(cx0 - 85, cy0 - 16 + yy); c.lineTo(cx0 + 85, cy0 - 16 + yy); c.stroke(); }); }); c.restore(); }
function bigNum(s, x, y, size, k, sub) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); txt(s, x, y, size, { serif: true, w: 800, col: K.wine }); if (sub) txt(sub, x, y + size * .62, size * .3, { w: 800, col: K.bronze }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); rack(540, 900, 1.25, pop(t, .3, .5), t, io(seg(t, T.app - .2, T.mes + .6))); dessertGlass(540, 1260, 1.35, pop(t, T.san - .45, .45), t, AMB); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), NOS, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .85 * io(seg(t, S.grape + .15, T.p85 + .4)), pop(t, S.grape + .1, .45), K.gold, [[.85, '85%']]);
  tag(TX.grape, 540, 1300, pop(t, T.nos - .3, .45), true, 42); }
function shZone(t) { sea(false); if (!SM) return; const M = SM.vs, [cx, cy, s] = camEase([[0, 470, 560, 1.15], [S.zone + .2, 450, 520, 1.7]], t);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Trentino-Alto Adige', K.land, '#8a6a3a', 2], ['ITA/Trento', 'rgba(140,42,79,.08)', 'rgba(138,106,58,.6)', 2], ...lakes]);
  let [x, y] = atMap(250, 1000, s, cx, cy); tag('Lago di Garda', x, y, pop(t, T.gar - .3, .45), false, 28); [x, y] = mapAt(M, 'trento', s, cx, cy); disc(x, y, 10); tag('Trento', x + 30, y + 48, 1, false, 30);
  [['arco', 'Arco', T.arc, -110, 0], ['riva', 'Riva', T.riv, -90, 30], ['dro', 'Dro', T.dro, 80, 0], ['vezzano', 'Vezzano', T.vez, -40, -54]].forEach(([p, n, tt, dx, dy]) => { const [px, py] = mapAt(M, p, s, cx, cy), k = pop(t, tt - .35, .45);
    if (k > 0) { disc(px, py, 12 * Math.min(1, k), { bg: K.wine }); tag(n, px + dx, py + dy, k, true, 30); } });
  tag(TX.zone, 540, 1470, pop(t, T.gar - .2, .45), true, 34); vignette(); }
function shArele(t) { bgPaper(t, .12); rack(540, 760, 1.4, pop(t, S.arele + .05, .45), t, io(seg(t, S.arele + .2, S.feb))); rack(540, 1120, 1.4, pop(t, S.arele + .25, .45), t, io(seg(t, S.arele + .4, S.feb)));
  tag(TX.arele, 540, 1420, pop(t, T.are - .4, .45), true, 40); }
function shFeb(t) { bgPaper(t, .12); press(330, 1080, 1.0, pop(t, S.feb + .05, .45), t, io(seg(t, T.feb - .2, T.feb + .8))); calendarPage(780, 820, .62, pop(t, T.feb - .55, .45), '1', 'febbraio'); tag(TX.feb, 540, 1420, pop(t, T.pig - .3, .45), true, 38); }
function shYield(t) { bgPaper(t, .12); crates(300, 1000, 1.0, pop(t, S.yield + .05, .45)); bigNum('100 kg', 300, 700, 90, pop(t, T.cen - .4, .45)); arrowLine(470, 960, 640, 960, pop(t, T.tre - .9, .45), K.gold, 10);
  bottleB(820, 1040, .9, pop(t, T.tre - .6, .45), { glass: '#6a3a14', label: '#f4ecd6', band: K.gold }); bigNum('30 l', 820, 700, 90, pop(t, T.tre - .4, .45)); tag(TX.yield, 540, 1420, pop(t, T.tre - .2, .45), true, 30); }
function shAlcohol(t) { bgPaper(t, .12); bigNum(String(Math.round(16 * io(seg(t, S.alcohol + .1, T.g16 + .2)))) + '°', 330, 800, 230, pop(t, S.alcohol + .05, .45), 'in tutto'); dessertGlass(780, 1050, 1.5, pop(t, S.alcohol + .2, .45), t, AMB);
  cubes(330, 1180, 1.0, Math.min(5, Math.floor(seg(t, T.zuc - .8, T.zuc) * 6))); tag(TX.alcohol, 540, 1420, pop(t, T.g16 - .2, .45), true, 38); }
function shRelease(t) { bgPaper(t, .12); ['1°', '2°', '3°'].forEach((n, i) => { const k = pop(t, S.release + .1 + i * .25, .45); calendarPage(220 + i * 320, 760, .48, k, n, 'anno'); });
  const k3 = pop(t, T.ter - .3, .45); if (k3 > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 10; c.globalAlpha = Math.min(1, k3); rr(860 - 120, 760 - 130, 240, 260, 28); c.stroke(); c.restore(); }
  bottleB(860, 1180, .7, pop(t, T.ter - .2, .45), { glass: '#6a3a14', label: '#f4ecd6', band: K.gold }); tag(TX.release, 540, 1420, pop(t, T.ter - .3, .45), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); rack(540, 1050, 1.0, 1, t, 1); dessertGlass(540, 1330, 1.1, 1, t, AMB);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.zone - .05, shZone, 0, 0], [S.arele - .05, shArele, 0, 1], [S.feb - .05, shFeb, 0, 1], [S.yield - .05, shYield, 0, 1],
  [S.alcohol - .05, shAlcohol, 0, 1], [S.release - .05, shRelease, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
