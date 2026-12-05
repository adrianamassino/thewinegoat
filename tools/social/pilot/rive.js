/* Reel "Bordeaux: left bank or right bank?" (Dec 2026) — uses kit.js, uses art.js. The Gironde is born where the Garonne meets the Dordogne;
   on the left bank (Médoc, Graves) gravel soils, well drained and warm, where Cabernet Sauvignon (a late ripener) rules; on the right bank
   (Saint-Émilion, Pomerol) clay and limestone, where Merlot rules; Cabernet gives more structured, tannic wines, Merlot softer, rounder
   ones; nearly always blends; the left bank's classification of 1855 has barely changed: only one château has been promoted, Mouton
   Rothschild, in 1973; Pomerol has no official classification. Facts: WSET Level 3 (Bordeaux), Conseil Interprofessionnel du Vin de
   Bordeaux. The château at the end is drawn, not a real one. Everything is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'river', 'left', 'gravel', 'right', 'style', 'blend', 'y1855', 'mouton', 'pomerol', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/rivemap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RIVEMAP); };
const T = {
  h2: LNt('hook', 1), sx: wordT(LI('hook', 1), 'sinistra', .3), dx: wordT(LI('hook', 1), 'destra', .9),
  gir: wordT(LI('river'), 'gironda', .1), gar: wordT(LI('river'), 'garonna', .75), dor: wordT(LI('river'), 'dordogna', .95),
  med: wordT(LI('left'), 'médoc', .25), ghi: wordT(LI('left'), 'ghiaia', .5), cs: wordT(LI('left'), 'sauvignon', .95),
  dre: wordT(LI('gravel'), 'drena', .3), cal: wordT(LI('gravel'), 'calore', .6), mat: wordT(LI('gravel'), 'maturare', .95),
  sem: wordT(LI('right'), 'saintémilion', .25), pom: wordT(LI('right'), 'pomerol', .35), arg: wordT(LI('right'), 'argilla', .55), mer: wordT(LI('right'), 'merlot', .95),
  tan: wordT(LI('style'), 'tannici', .4), rot: wordT(LI('style'), 'rotondi', .95),
  ass: wordT(LI('blend'), 'assemblaggi', .4), dos: wordT(LI('blend'), 'dosa', .8),
  y55: wordT(LI('y1855'), '1855', .5), imm: wordT(LI('y1855'), 'immutata', .8),
  sal: wordT(LI('mouton'), 'salito', .35), mou: wordT(LI('mouton'), 'mouton', .7), y73: wordT(LI('mouton'), '1973', .95),
  nes: wordT(LI('pomerol'), 'nessuna', .5),
  p2: wordT(LI('pay'), 'nome', .7),
};
const CS = ['#5a2a5a', '#1e0a20'], ME = ['#a8324a', '#4a0a1a'];
/* ---------- drawings ---------- */
function bxMap(t, keys, o = {}) { if (!RM) return null; const M = RM.bx, [cx, cy, s] = camEase(keys, t);
  drawMap(M, s, cx, cy, [['FRA', K.land, '#8a6a3a', 3], ['estuary', '#cfe0e0', '#8ab4c8', 2.5], ['left', `rgba(94,18,48,${.08 + .3 * (o.lk || 0)})`, o.lk ? K.wine : null, 3, 12], ['right', `rgba(201,154,30,${.1 + .35 * (o.rk || 0)})`, o.rk ? K.gold : null, 3, 12]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Garonne || [], o.gk ?? 1, s, 7); riverLine(M.riv.Dordogne || [], o.dk ?? 1, s, 7); c.restore(); return { M, cx, cy, s, P: (n) => mapAt(M, n, s, cx, cy) }; }
function pyramid(x, y, s, k, hi, t) {   // the five growths of 1855, a stepped pyramid; hi: the level that glows
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.04); c.scale(z, z);
  for (let i = 0; i < 5; i++) { const w = 220 + i * 120, yy = -240 + i * 100, on = hi === i; c.fillStyle = on ? K.gold : (i % 2 ? '#7a1a3a' : '#5e1230'); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 12; rr(-w / 2, yy, w, 86, 14); c.fill(); c.shadowColor = 'transparent';
    fitTxt(`${i + 1}°`, 0, yy + 46, 46, 120, { serif: true, w: 800, col: on ? K.ink : '#f6e6c8' }); } c.restore(); }
function chateauScene(t) {   // the closing picture: a château among the vines at sunset (drawn, not a real château)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1a3a'); g.addColorStop(.45, '#c8604a'); g.addColorStop(.62, '#f2b25a'); g.addColorStop(1, '#3a2a1a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.arc(540, 1120, 120, 0, 7); c.fill();
  c.fillStyle = '#2a1a22'; c.beginPath(); c.moveTo(0, 1180); c.quadraticCurveTo(300, 1120, 540, 1150); c.quadraticCurveTo(800, 1180, 1080, 1130); c.lineTo(1080, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#1e1218'; rr(380, 1000, 320, 170, 4); c.fill(); rr(340, 930, 80, 240, 4); c.fill(); rr(660, 930, 80, 240, 4); c.fill(); c.beginPath(); c.moveTo(330, 935); c.lineTo(380, 860); c.lineTo(430, 935); c.fill(); c.beginPath(); c.moveTo(650, 935); c.lineTo(700, 860); c.lineTo(750, 935); c.fill();
  c.beginPath(); c.moveTo(370, 1005); c.lineTo(540, 930); c.lineTo(710, 1005); c.fill(); c.fillStyle = 'rgba(255,200,120,.75)'; [[430, 1060], [500, 1060], [580, 1060], [650, 1060]].forEach(([a, b]) => { rr(a - 12, b - 22, 24, 40, 6); c.fill(); });
  c.strokeStyle = 'rgba(30,20,20,.9)'; c.lineCap = 'round'; for (let r = 0; r < 9; r++) { const y0 = 1240 + r * 70, sp = 40 + r * 14; c.lineWidth = 6 + r * 1.5; for (let x = -sp + ((r * 23) % sp); x < W + sp; x += sp) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (x - 540) * .08, y0 - 30 - r * 4); c.stroke(); } } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); const m = bxMap(t, [[0, RM ? RM.bx.pt.bc[0] : 0, RM ? RM.bx.pt.bc[1] + 30 : 0, 1.05]], { lk: io(seg(t, T.sx - .3, T.sx + .3)), rk: io(seg(t, T.dx - .3, T.dx + .3)) }); if (!m) return;
  title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92); const [lx, ly] = m.P('mc'), [rx, ry] = m.P('rc'); tag(TX.left, lx, ly + 60, pop(t, T.sx - .2, .45), true, 40); tag(TX.right, rx + 40, ry + 80, pop(t, T.dx - .2, .45), true, 40); vignette(); }
function shRiver(t) { sea(false); const m = bxMap(t, [[0, RM ? RM.bx.pt.bc[0] : 0, RM ? RM.bx.pt.bc[1] + 30 : 0, 1.05]], { gk: io(seg(t, T.gar - .5, T.gar + .5)), dk: io(seg(t, T.dor - .5, T.dor + .5)) }); if (!m) return;
  const [gx, gy] = m.P('gironde'), [ax, ay] = m.P('garonne'), [dx, dy] = m.P('dordogne'); tag(TX.gironde, gx - 30, gy - 60, pop(t, T.gir - .2, .45), true, 44); tag(TX.garonne, ax - 40, ay + 70, pop(t, T.gar - .2, .45), false, 40); tag(TX.dordogne, dx + 90, dy - 70, pop(t, T.dor - .2, .45), false, 40);
  const [bx, by] = m.P('bordeaux'); pin(bx, by, pop(t, S.river + .2, .4)); vignette(); }
function shLeft(t) { sea(false); const [mx, my] = RM ? RM.bx.pt.mc : [0, 0]; const m = bxMap(t, [[0, mx + 140, my, 1.05], [S.left + .2, mx + 40, my + 30, 1.6]], { lk: io(seg(t, T.med - .3, T.med + .4)) }); if (!m) return;
  tag(TX.medoc, 540, 430, pop(t, T.med - .2, .45), true, 54); aromaDisc((x, y, r) => { c.save(); c.translate(x, y); c.scale(.42, .42); pebbles(0, -r * 1.2, r * 3.6, r * 2.4, 0, t); c.restore(); }, 300, 1300, pop(t, T.ghi - .3, .45), TX.gravel, { r: 100 });
  aromaDisc((x, y, r) => { c.save(); c.translate(x, y + 6); c.scale(r / 160, r / 160); grapes(0, 0, 1, CS, 0, 3); c.restore(); }, 780, 1300, pop(t, T.cs - .4, .45), TX.cs, { r: 100, size: 30 }); vignette(); }
function shGravel(t) { bgPaper(t, .1); const k = pop(t, S.gravel + .1, .5), heat = io(seg(t, T.cal - .4, T.cal + .6)); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); pebbles(540, 760, 800, 420, heat, t); c.restore(); }
  const dk = seg(t, T.dre - .3, T.dre + 1.2); if (dk > 0) for (let i = 0; i < 4; i++) { const p = (t * .6 + i / 4) % 1; c.save(); c.globalAlpha = Math.min(1, dk) * Math.sin(p * Math.PI); c.fillStyle = '#5fa8d8'; c.beginPath(); c.arc(240 + i * 200, 760 + p * 420, 12, 0, 7); c.fill(); c.restore(); }
  tag(TX.drain, 300, 640, pop(t, T.dre - .2, .45), true, 40); tag(TX.heat, 780, 640, pop(t, T.cal - .2, .45), true, 40); const bk = pop(t, T.mat - .4, .45);
  if (bk > 0) { c.save(); c.translate(540, 1320); c.scale(Math.min(bk, 1.05) * .9, Math.min(bk, 1.05) * .9); grapes(0, 0, 1, CS, Math.sin(t) * .04, 5); c.restore(); } }
function shRight(t) { sea(false); const [rx0, ry0] = RM ? RM.bx.pt.rc : [0, 0]; const m = bxMap(t, [[0, rx0 - 120, ry0, 1.05], [S.right + .2, rx0 - 10, ry0 + 20, 2.2]], { rk: io(seg(t, T.sem - .3, T.sem + .4)) }); if (!m) return;
  const [sx, sy] = m.P('stemilion'), [px, py] = m.P('pomerol'); pin(sx, sy, pop(t, T.sem - .2, .4)); pin(px, py, pop(t, T.pom - .2, .4)); tag(TX.se, sx + 60, sy + 70, pop(t, T.sem - .1, .4), true, 38); tag(TX.pom, px - 60, py - 80, pop(t, T.pom - .1, .4), true, 38);
  aromaDisc((x, y, r) => { c.fillStyle = '#c8a878'; rr(x - r * .7, y - r * .1, r * 1.4, r * .5, 8); c.fill(); c.fillStyle = '#e8e0cc'; rr(x - r * .7, y - r * .5, r * 1.4, r * .4, 8); c.fill(); }, 300, 1300, pop(t, T.arg - .3, .45), TX.clay, { r: 100, size: 30 });
  aromaDisc((x, y, r) => { c.save(); c.translate(x, y + 6); c.scale(r / 160, r / 160); grapes(0, 0, 1, ME, 0, 6); c.restore(); }, 780, 1300, pop(t, T.mer - .4, .45), TX.merlot, { r: 100 }); vignette(); }
function shStyle(t) { bgPaper(t, .1); glass(290, 820, .85 * Math.min(1, pop(t, S.style + .1, .45)), CS[0], CS[1], .8, t); glass(790, 820, .85 * Math.min(1, pop(t, S.style + .3, .45)), ME[0], ME[1], .8, t);
  tag(TX.cs, 290, 1110, pop(t, S.style + .2, .45), true, 36); tag(TX.merlot, 790, 1110, pop(t, S.style + .4, .45), true, 40); tag(TX.struct, 290, 1210, pop(t, T.tan - .3, .45), false, 34); tag(TX.soft, 790, 1210, pop(t, T.rot - .3, .45), false, 34); }
function shBlend(t) { bgPaper(t, .1); const B = [[200, CS, 'Cabernet Sauvignon'], [540, ME, 'Merlot'], [880, GR.black, 'Cabernet Franc']];
  B.forEach(([x, cols], i) => { const k = pop(t, S.blend + .1 + i * .15, .45); if (k <= 0) return; c.save(); c.translate(x, 600); c.scale(Math.min(k, 1.05) * .85, Math.min(k, 1.05) * .85); grapes(0, 0, 1, cols, Math.sin(t + i) * .04, i + 2); c.restore();
    const lk = seg(t, T.ass - .4 + i * .15, T.ass + .4 + i * .15); if (lk > 0) arrowLine(x, 760, lerp(x, 540, .7), 960, lk, K.gold); });
  glass(540, 1130, .75 * Math.min(1, pop(t, T.ass - .1, .45)), '#7a2a4a', '#2a0818', .8, t); tag(TX.blend, 540, 430, pop(t, T.ass - .2, .45), true, 52); }
function shY1855(t) { bgPaper(t, .1); pyramid(540, 1000, 1.0, pop(t, S.y1855 + .1, .5), -1, t); const yk = pop(t, T.y55 - .35, .5);
  if (yk > 0) { c.save(); c.globalAlpha = Math.min(1, yk); c.translate(540, 520); const z = Math.min(yk, 1.05); c.scale(z, z); fitTxt(TX.y1855, 0, 0, 160, 600, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shMouton(t) { bgPaper(t, .1); const up = io(seg(t, T.sal - .2, T.sal + .7)); pyramid(540, 1000, 1.0, 1, up > .5 ? 0 : 1, t);
  const mk = pop(t, S.mouton + .1, .45); if (mk > 0) { const y = lerp(960 - 140, 960 - 240, up), x = 540 + 380 - up * 80; c.save(); c.translate(x, y); c.scale(Math.min(mk, 1.05), Math.min(mk, 1.05)); disc(0, 0, 50); txt('↑', 0, 4, 60, { w: 800, col: K.wine }); c.restore(); }
  tag(TX.mouton, 540, 430, pop(t, T.mou - .3, .45), true, 48); stamp(TX.y1973, 540, 1420, pop(t, T.y73 - .2, .45), -.08, '#b3262e'); }
function shPomerol(t) { sea(false); const [rx0, ry0] = RM ? RM.bx.pt.rc : [0, 0]; const m = bxMap(t, [[0, rx0 - 10, ry0 + 20, 2.2]], { rk: .6 }); if (!m) return; const [px, py] = m.P('pomerol'); pin(px, py, 1); tag(TX.pom, px - 60, py - 80, 1, true, 40);
  const pk = pop(t, T.nes - .5, .45); if (pk > 0) { c.save(); c.globalAlpha = Math.min(1, pk); pyramid(540, 1320, .5, 1, -1, t); c.restore(); crossX(540, 1260, 170, pop(t, T.nes - .2, .4)); } tag(TX.noclass, 540, 430, pop(t, T.nes - .3, .45), true, 46); vignette(); }
function shPay(t) { chateauScene(t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.river - .05, shRiver, 0, 1], [S.left - .05, shLeft, 0, 1], [S.gravel - .05, shGravel, 0, 1], [S.right - .05, shRight, 0, 1], [S.style - .05, shStyle, 0, 1], [S.blend - .05, shBlend, 0, 1],
  [S.y1855 - .05, shY1855, 0, 1], [S.mouton - .05, shMouton, 0, 1], [S.pomerol - .05, shPomerol, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
