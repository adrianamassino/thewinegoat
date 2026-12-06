/* Reel "Texas: the roots that helped France" (Dec 2026) — uses kit.js, uses art.js. Thomas Volney Munson (1843–1913) moved to Denison, Texas, in
   1876; each autumn he crossed the country to document wild grape species, and developed about 300 grape varieties (Texas Highways: how the
   grape man of Texas saved the French wine industry; Wikipedia: "hundreds of named cultivars"); his phylloxera-resistant rootstocks let
   European growers recover from the epidemic; in 1888 France made him a Chevalier du Mérite Agricole, the second American after Thomas Edison;
   Cognac became a sister city of Denison (Wikipedia: Thomas Volney Munson; Sister Cities International: Denison and Cognac). Maps from Natural
   Earth (public domain); no portraits of real people (no Munson, no Edison: a light bulb stands for Edison), no emblems, no flags, no coats of
   arms, no producer names. */
'use strict';
kitScenes(['hook', 'who', 'wild', 'phyllo', 'honor', 'sister', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'], ['map', 'tools/social/pilot/texasmap.js']]);
let TXM = null; KIT.after = () => { TXM = mapP(window.TEXASMAP); };
const T = {
  esp: wordT(LI('hook'), 'esperto', .1), tex: wordT(LI('hook'), 'texas', .4), sal: wordT(LI('hook'), 'salvare', .65), fra: wordT(LI('hook'), 'francesi', .95),
  mun: wordT(LI('who'), 'munson', .35), y76: wordT(LI('who'), '1876', .55), den: wordT(LI('who'), 'denison', .75),
  sel: wordT(LI('wild'), 'selvatiche', .45), cre: wordT(LI('wild'), 'creò', .6), v300: wordT(LI('wild'), '300', .8),
  fil: wordT(LI('phyllo'), 'fillossera', .1), dev: wordT(LI('phyllo'), 'devastò', .2), por: wordT(LI('phyllo'), 'portinnesti', .45), res: wordT(LI('phyllo'), 'resistenti', .55), rip: wordT(LI('phyllo'), 'riprendersi', .95),
  y88: wordT(LI('honor'), '1888', .1), cav: wordT(LI('honor'), 'cavaliere', .4), sec: wordT(LI('honor'), 'secondo', .7), edi: wordT(LI('honor'), 'edison', .95),
  den2: wordT(LI('sister'), 'denison', .35), gem: wordT(LI('sister'), 'gemellata', .6), cog: wordT(LI('sister'), 'cognac', .95),
  p2: wordT(LI('pay'), 'vigne', .3),
};
const WILD = ['#3a2448', '#140a1c'], RED = ['#7a0a24', '#2c0410'];
const VARC = [['#3a1840', '#14061a'], ['#5a1838', '#200614'], ['#dfe6a8', '#a8b060'], ['#8e2a46', '#3a0a1a'], ['#efd890', '#c09a3a'], ['#b04a5a', '#601a2a']];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function mapDisc(M, x, y, r, k, s, cx, cy, layers, ring) {   // a small map inside a round frame, centred on (x, y)
  if (k <= 0) return; const z = Math.min(1.05, k); disc(x, y, (r + 14) * z, { bg: '#fbf6e8', ring: ring || K.gold }); c.save(); c.beginPath(); c.arc(x, y, r * z, 0, 7); c.clip(); c.fillStyle = K.sea; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.translate(x - 540, y - 880); c.translate(540, 880); c.scale(z, z); c.translate(-540, -880); drawMap(M, s, cx, cy, layers); c.restore(); }
function wildVine(x, y, s, k, t) {   // a wild vine climbing a tree trunk, small dark berries
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a5a3a'; rr(-40, -420, 80, 520, 30); c.fill(); c.fillStyle = 'rgba(60,40,20,.35)'; for (let i = 0; i < 7; i++) { rr(-30 + (i % 2) * 20, -400 + i * 70, 8, 50, 4); c.fill(); }
  c.strokeStyle = '#5a6a2a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) { const yy = 80 - i * 12, xx = Math.sin(i * .5) * 60; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  for (let i = 0; i < 7; i++) { const yy = 40 - i * 62, xx = Math.sin((i * 62 / 12) * .5 + .2) * 60; vineLeaf(xx + (i % 2 ? 50 : -50), yy, .42, 0, (i % 2 ? .4 : -.4) + Math.sin(t + i) * .05); if (i % 2 === 0) grapes(xx + (i % 4 ? 30 : -30), yy + 50, .16, WILD, 0, i); }
  c.restore(); }
function bulb(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(0, -30, 10, 0, -30, 160); g.addColorStop(0, `rgba(255,230,140,${.5 + .2 * Math.sin(t * 3)})`); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -30, 160, 0, 7); c.fill();
  c.fillStyle = '#fff4c8'; c.strokeStyle = '#b8862b'; c.lineWidth = 6; c.beginPath(); c.arc(0, -40, 70, Math.PI * .8, Math.PI * .2); c.lineTo(28, 50); c.lineTo(-28, 50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#9a9a9a'; rr(-30, 50, 60, 44, 8); c.fill(); c.strokeStyle = '#6a6a6a'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-30, 60 + i * 12); c.lineTo(30, 60 + i * 12); c.stroke(); }
  c.strokeStyle = '#d0902a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, 40); c.lineTo(-10, -30); c.lineTo(0, -10); c.lineTo(10, -30); c.lineTo(14, 40); c.stroke(); c.restore(); }
function graftVine(x, y, s, k, dead, t) {   // a grafted vine: European top (leaves), a gold graft band, American roots below the soil line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b89870'; rr(-360, 40, 720, 300, 30); c.fill(); c.fillStyle = '#9a7a52'; rr(-360, 40, 720, 22, 10); c.fill();
  roots(0, 60, 1.1, 1); c.fillStyle = '#5a3a22'; rr(-18, -200, 36, 270, 12); c.fill(); c.fillStyle = K.gold; rr(-28, 10, 56, 26, 8); c.fill();
  [[-90, -250], [90, -260], [0, -320], [-150, -180], [150, -190]].forEach(([a, b], i) => vineLeaf(a, b, .55, 0, Math.sin(t * .8 + i) * .08)); if (dead > 0) { c.fillStyle = `rgba(150,110,60,${.75 * dead})`; c.beginPath(); c.arc(0, -230, 200, 0, 7); c.fill(); } c.restore(); }
function chainLink(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.strokeStyle = K.gold; c.lineWidth = 16; [[-34, 0], [34, 0]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 54, 30, 0, 0, 7); c.stroke(); }); c.restore(); }
function rootsNight(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#24163a'); g.addColorStop(.7, '#a8503c'); g.addColorStop(1, '#f0b060'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd880'; c.beginPath(); c.arc(820, 980, 90, 0, 7); c.fill();
  c.fillStyle = '#2a1a14'; c.fillRect(0, 1060, W, H - 1060); c.fillStyle = '#1a100c'; c.fillRect(0, 1060, W, 26); c.save(); c.globalAlpha = .6; roots(300, 1080, 1.4, 1); c.restore();
  c.fillStyle = '#0e0806'; rr(282, 880, 36, 200, 10); c.fill(); [[230, 860], [370, 850], [300, 800]].forEach(([a, b], i) => { c.save(); c.globalAlpha = .9; vineLeaf(a, b, .55, 0, Math.sin(t + i) * .06); c.restore(); }); }
/* ---------- shots ---------- */
function txLayers(k) { return [['land', K.land2, '#8a6a3a', 2], ['USA', '#ecd6a4', '#6a4518', 3], ['USA/Texas', `rgba(140,42,79,${.2 + .35 * k})`, 'rgba(94,18,48,.95)', 3 + 2 * k]]; }
function frLayers() { return [['land', K.land2, '#8a6a3a', 2], ['FRA', '#ecd6a4', '#6a4518', 3]]; }
function shHook(t) { sea(false); if (!TXM) return; const M = TXM.tx, [ax, ay] = M.pt.cam, s = 1.35; const kt = io(seg(t, T.tex - .4, T.tex + .3)); drawMap(M, s, ax, ay, txLayers(kt));
  let [x, y] = mapAt(M, 'txc', s, ax, ay); tag('Texas', x, y, pop(t, T.tex - .2, .45), true, 46); const F = TXM.fr, kf = pop(t, T.fra - .5, .45); mapDisc(F, 820, 1350, 170, kf, .36, F.pt.frc[0], F.pt.frc[1], frLayers());
  tag('Francia', 820, 1560, pop(t, T.fra - .2, .45), true, 34); [x, y] = mapAt(M, 'denison', s, ax, ay); arrowLine(x, y + 30, 700, 1250, io(seg(t, T.sal - .3, T.fra)), K.gold, 10); vineLeaf(820, 1350, .5 * Math.min(1, kf), 0, 0);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); }
function shWho(t) { sea(false); if (!TXM) return; const M = TXM.tx, [dx, dy] = M.pt.denison, [ax, ay] = M.pt.cam, [cx, cy, s] = camEase([[S.who - .05, ax, ay, 1.35], [T.mun + .2, dx, dy + 60, 2.6]], t); drawMap(M, s, cx, cy, txLayers(1));
  const [x, y] = mapAt(M, 'denison', s, cx, cy); pin(x, y, pop(t, T.den - .4, .45)); tag('Denison', x + 10, y + 60, pop(t, T.den - .25, .45), true, 40);
  bigCard(540, 430, 760, 120, pop(t, S.who + .02, .45), K.wine); bigNum('Thomas Volney Munson', 540, 430, 54, pop(t, Math.min(T.mun - .3, S.who + .1), .45), K.foam); calendarPage(860, 1250, .4, pop(t, T.y76 - .35, .45), '1876', ''); vignette(); }
function shWild(t) { bgPaper(t, .12); wildVine(300, 1050, 1.1, pop(t, S.wild + .02, .45), t); magnifier(330, 820, 110, pop(t, T.sel - .4, .45)); tag('viti selvatiche', 300, 1250, pop(t, T.sel - .2, .45), true, 34);
  const kc = io(seg(t, T.cre - .3, T.v300 + .4)); for (let i = 0; i < 12; i++) { const an = -Math.PI / 2 + i / 12 * Math.PI * 2, k = pop(t, T.cre - .3 + i * .05, .35); if (k <= 0) continue; grapes(760 + Math.cos(an) * 200, 860 + Math.sin(an) * 200, .2 * Math.min(1.05, k), VARC[i % VARC.length], 0, i); }
  bigCard(760, 860, 240, 120, pop(t, T.v300 - .35, .45), K.wine); bigNum('≈ 300', 760, 860, 64, pop(t, T.v300 - .3, .45), K.foam); tag('nuove varietà', 760, 1140, pop(t, T.v300 - .2, .45) * (kc > 0 ? 1 : 0), false, 32); }
function shPhyllo(t) { bgPaper(t, .12); const dead = io(seg(t, T.dev - .2, T.dev + .5)) * (1 - io(seg(t, T.rip - .5, T.rip + .3))); graftVine(540, 900, 1.15, pop(t, S.phyllo + .02, .45), dead, t);
  louse(860, 560, 1.1, t, pop(t, T.fil - .4, .45)); crossX(860, 560, 110, pop(t, T.res - .1, .4)); tag('fillossera', 860, 720, pop(t, T.fil - .2, .45), false, 30);
  tag('portinnesti resistenti', 540, 1450, pop(t, T.por - .3, .45), true, 34); tag('radici americane', 280, 1300, pop(t, T.res - .3, .45), false, 28); tag('vite europea', 260, 560, pop(t, T.dev - .1, .45), false, 28); }
function shHonor(t) { bgPaper(t, .12); calendarPage(250, 560, .4, pop(t, S.honor - .05, .4), '1888', ''); medal(700, 640, 1.2, pop(t, Math.min(T.cav - .45, S.honor - .05), .4), ''); tag('Cavaliere del Merito Agricolo', 540, 900, pop(t, T.cav - .2, .45), true, 32);
  const kb = pop(t, T.edi - .5, .45); if (kb > 0) { disc(300, 1200, 150 * Math.min(1.05, kb), { bg: '#fbf3d8', ring: K.gold }); bulb(300, 1210, .9, kb, t); } tag('1° Thomas Edison', 300, 1400, pop(t, T.edi - .3, .45), false, 30);
  const km = pop(t, T.sec - .4, .45); if (km > 0) { disc(780, 1200, 150 * Math.min(1.05, km), { bg: '#ecd3dc', ring: K.wine }); grapes(780, 1200, .55 * Math.min(1.05, km), WILD, 0, 3); } tag('2° Munson', 780, 1400, pop(t, T.sec - .2, .45), true, 32); }
function shSister(t) { bgPaper(t, .12); if (!TXM) return; const M = TXM.tx, F = TXM.fr; mapDisc(M, 290, 860, 200, pop(t, S.sister + .02, .45), .62, M.pt.txc[0], M.pt.txc[1] - 30, txLayers(1), K.wine); mapDisc(F, 790, 860, 200, pop(t, T.cog - .5, .45), .42, F.pt.frc[0], F.pt.frc[1], frLayers(), K.wine);
  tag('Denison', 290, 1120, pop(t, T.den2 - .25, .45), true, 36); tag('Cognac', 790, 1120, pop(t, T.cog - .25, .45), true, 36); chainLink(540, 860, pop(t, T.gem - .3, .45)); tag('gemellate', 540, 1300, pop(t, T.gem - .2, .45), false, 36); }
function shPay(t) { rootsNight(t); for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(780, 1300, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.who - .05, shWho, 0, 0], [S.wild - .05, shWild, 0, 1], [S.phyllo - .05, shPhyllo, 0, 1], [S.honor - .05, shHonor, 0, 1], [S.sister - .05, shSister, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
