/* Reel "cork or screw cap: which is better?" (Dec 2026) — uses kit.js. Cork is the bark of the cork oak, mostly from Portugal, stripped
   by hand every nine years without felling the tree; elastic, lets in very little air, the closure of great wines for centuries; TCA
   gives "corked" wines a smell of wet cardboard and mould; the screw cap removes that risk and keeps aromas fresh; most wines in New
   Zealand and Australia, fine ones too; wines age under screw cap as well, usually more slowly; technical, synthetic and glass closures.
   Facts: WSET Level 3 (closures, faults), APCOR (Portuguese cork association), AWRI closure trials.
   Footage: red wine poured into a glass (the last words); the rest is drawn; maps from Natural Earth (corkmap.js). */
'use strict';
kitScenes(['hook', 'cork', 'harvest', 'pro', 'tca', 'screw', 'nz', 'aging', 'other', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['pay'];   // the last words are already the title, over the red wine
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/corkmap.js']]);
let CM = null; KIT.after = () => { const M = window.CORKMAP, P = (b) => ({ ...b, P: Object.fromEntries(Object.entries(b.p).map(([k, d]) => [k, new Path2D(d)])) }); CM = { ib: P(M.ib), oz: P(M.oz) }; };
const T = {
  h2: LNt('hook', 1), cheap: wordT(LI('hook', 1), 'economico', .9),
  bark: wordT(LI('cork'), 'corteccia', .3), oak: wordT(LI('cork'), 'sughera', .55), pt: wordT(LI('cork'), 'portogallo', .95),
  hand: wordT(LI('harvest'), 'mano', .2), nine: wordT(LI('harvest'), 'nove', .4), tree: wordT(LI('harvest'), 'lalbero', .6), felled: wordT(LI('harvest'), 'abbattuto', .95),
  elastic: wordT(LI('pro'), 'elastico', .1), air: wordT(LI('pro'), 'aria', .4), centuries: wordT(LI('pro'), 'secoli', .55), great: wordT(LI('pro'), 'grandi', .9),
  tca: wordT(LI('tca'), 'tca', .25), card: wordT(LI('tca'), 'cartone', .55), mould: wordT(LI('tca'), 'muffa', .7), corked: wordT(LI('tca'), 'tappo', .95),
  risk: wordT(LI('screw'), 'rischio', .45), fresh: wordT(LI('screw'), 'freschi', .75),
  nzl: wordT(LI('nz'), 'zelanda', .15), aus: wordT(LI('nz'), 'australia', .3), most: wordT(LI('nz'), 'maggioranza', .55), fine: wordT(LI('nz'), 'pregio', .95),
  ages: wordT(LI('aging'), 'invecchiano', .1), under: wordT(LI('aging'), 'vite', .45), slow: wordT(LI('aging'), 'lentamente', .95),
  tech: wordT(LI('other'), 'tecnici', .35), synth: wordT(LI('other'), 'sintetici', .6), glassc: wordT(LI('other'), 'vetro', .95),
  p2: wordT(LI('pay'), 'tappo', .9),
};
const CORK = '#c8955a', CORKD = '#a8743e', STEEL = ['#e9edf0', '#9aa3ab'];
/* ---------- pictures ---------- */
function bottleC(x, y, s, kind, k = 1, rot = 0) {   // a wine bottle, closed with a cork or a screw cap
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05));
  const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#1e3a24'); g.addColorStop(.5, '#2f5a38'); g.addColorStop(1, '#16301c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-60, 200); c.lineTo(-60, -60); c.bezierCurveTo(-60, -120, -24, -130, -22, -180); c.lineTo(-22, -250); c.lineTo(22, -250); c.lineTo(22, -180); c.bezierCurveTo(24, -130, 60, -120, 60, -60); c.lineTo(60, 200); c.quadraticCurveTo(60, 214, 46, 214); c.lineTo(-46, 214); c.quadraticCurveTo(-60, 214, -60, 200); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; rr(-46, -60, 14, 250, 7); c.fill(); c.fillStyle = '#efe2c2'; rr(-50, 20, 100, 110, 8); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
  if (kind === 'cork') { c.fillStyle = CORK; rr(-20, -282, 40, 44, 6); c.fill(); c.fillStyle = 'rgba(120,70,30,.4)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(-14 + rnd(i) * 28, -276 + rnd(i + 4) * 34, 2.5, 0, 7); c.fill(); } }
  else { const sg = c.createLinearGradient(-26, 0, 26, 0); sg.addColorStop(0, STEEL[1]); sg.addColorStop(.45, STEEL[0]); sg.addColorStop(1, STEEL[1]); c.fillStyle = sg; rr(-26, -300, 52, 120, 8); c.fill();
    c.strokeStyle = 'rgba(80,90,100,.45)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-22 + i * 5.5, -296); c.lineTo(-22 + i * 5.5, -262); c.stroke(); } c.beginPath(); c.moveTo(-26, -250); c.lineTo(26, -250); c.stroke(); }
  c.restore(); }
function corkOak(x, y, s, strip, t) { c.save(); c.translate(x, y); c.scale(s, s);   // the cork oak: the trunk stripped up to strip (0..1) shows the red-brown wood
  const trunk = () => { c.beginPath(); c.moveTo(-70, 0); c.bezierCurveTo(-60, -120, -80, -260, -50, -360); c.lineTo(50, -360); c.bezierCurveTo(80, -260, 60, -120, 70, 0); c.closePath(); };
  c.fillStyle = '#8a7a66'; trunk(); c.fill(); c.save(); trunk(); c.clip(); c.strokeStyle = 'rgba(50,40,30,.5)'; c.lineWidth = 4; for (let i = 0; i < 26; i++) { const yy = -rnd(i) * 360, xx = -60 + rnd(i + 3) * 120; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 8, yy - 30); c.lineTo(xx - 4, yy - 60); c.stroke(); }
  if (strip > 0) { const h = 300 * strip; const g = c.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, '#8a3a1a'); g.addColorStop(.5, '#c8642e'); g.addColorStop(1, '#8a3a1a'); c.fillStyle = g; c.fillRect(-90, -h, 180, h); c.strokeStyle = '#6a5a46'; c.lineWidth = 10; c.beginPath(); c.moveTo(-90, -h); c.lineTo(90, -h); c.stroke(); }
  c.restore();
  c.strokeStyle = '#6a5a46'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -340); c.quadraticCurveTo(-120, -420, -230, -440); c.moveTo(30, -340); c.quadraticCurveTo(130, -430, 240, -430); c.moveTo(0, -350); c.lineTo(10, -470); c.stroke();
  [[-260, -470, 130], [-120, -520, 150], [40, -560, 160], [190, -500, 150], [290, -450, 110], [-30, -440, 120]].forEach(([cx, cy, r], i) => { const g2 = c.createRadialGradient(cx - r * .3, cy - r * .3, 10, cx, cy, r); g2.addColorStop(0, '#6f9a4c'); g2.addColorStop(1, '#3a5a26');
    c.fillStyle = g2; c.beginPath(); c.arc(cx + Math.sin(t + i) * 3, cy, r, 0, 7); c.fill(); });
  c.restore(); }
function neckCut(x, y, s, t, kind) { c.save(); c.translate(x, y); c.scale(s, s);   // the neck of a bottle, cut open
  c.fillStyle = 'rgba(47,90,56,.35)'; c.strokeStyle = '#2f5a38'; c.lineWidth = 10; c.beginPath(); c.moveTo(-70, -260); c.lineTo(-70, 260); c.moveTo(70, -260); c.lineTo(70, 260); c.stroke();
  c.fillStyle = '#7a1430'; c.fillRect(-64, 120, 128, 140); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-64, 60, 128, 60);
  if (kind === 'cork') { c.fillStyle = CORK; rr(-64, -230, 128, 280, 10); c.fill(); c.fillStyle = 'rgba(120,70,30,.45)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(-56 + rnd(i) * 112, -220 + rnd(i + 4) * 260, 3 + rnd(i + 2) * 3, 0, 7); c.fill(); } }
  c.restore(); }
function tcaMolecule(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * .7) * .06); const R = 120, P = [...Array(6)].map((_, i) => [Math.cos(-Math.PI / 2 + i * Math.PI / 3) * R, Math.sin(-Math.PI / 2 + i * Math.PI / 3) * R]);
  c.strokeStyle = '#5a5a5a'; c.lineWidth = 12; c.lineJoin = 'round'; c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke();
  c.lineWidth = 7; [[0, 1], [2, 3], [4, 5]].forEach(([i, j]) => { const [a, b] = P[i], [d, e] = P[j]; c.beginPath(); c.moveTo(a * .78, b * .78); c.lineTo(d * .78, e * .78); c.stroke(); });
  const sub = (i, col, r, lab, ext = 1.75) => { const [a, b] = P[i]; c.strokeStyle = '#5a5a5a'; c.lineWidth = 10; c.beginPath(); c.moveTo(a, b); c.lineTo(a * ext, b * ext); c.stroke(); const g = c.createRadialGradient(a * ext - r * .3, b * ext - r * .3, 3, a * ext, b * ext, r); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); c.fillStyle = g; c.beginPath(); c.arc(a * ext, b * ext, r, 0, 7); c.fill(); txt(lab, a * ext, b * ext + 2, r * .8, { w: 800, col: '#fff' }); };
  sub(0, ['#f06a5a', '#a8231a'], 40, 'O'); [1, 3, 5].forEach((i) => sub(i, ['#8ad06a', '#3a8a2a'], 42, 'Cl', 1.8));
  const [a, b] = P[0]; c.strokeStyle = '#5a5a5a'; c.lineWidth = 10; c.beginPath(); c.moveTo(a * 1.75, b * 1.75); c.lineTo(a * 1.75 + 90, b * 1.75 - 50); c.stroke(); c.fillStyle = '#4a4a4a'; c.beginPath(); c.arc(a * 1.75 + 90, b * 1.75 - 50, 32, 0, 7); c.fill(); txt('CH₃', a * 1.75 + 90, b * 1.75 - 48, 22, { w: 800, col: '#fff' });
  c.restore(); }
function stink(x, y, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#7a8a3a'; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - j * 10, xx = x - 50 + i * 50 + Math.sin(j * .8 + t * 4 + i) * 12; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function citrus(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2cf3a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fcefa4'; c.beginPath(); c.arc(0, 0, r * .84, 0, 7); c.fill(); c.strokeStyle = '#f2cf3a'; c.lineWidth = r * .09;
  for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .84, Math.sin(an) * r * .84); c.stroke(); } c.restore(); }
function berries(x, y, r) { c.save(); c.translate(x, y); [[-r * .4, 0], [r * .4, 0], [0, -r * .45], [0, r * .4]].forEach(([a, b], i) => { const g = c.createRadialGradient(a - 4, b - 4, 2, a, b, r * .45); g.addColorStop(0, '#e2464f'); g.addColorStop(1, '#8e0f1f'); c.fillStyle = g; c.beginPath(); c.arc(a, b, r * .42, 0, 7); c.fill(); }); c.restore(); }
function techCork(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#d6b07a'; rr(-40, -90, 80, 180, 8); c.fill(); c.fillStyle = 'rgba(120,80,40,.5)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(-34 + rnd(i) * 68, -60 + rnd(i + 5) * 120, 2, 0, 7); c.fill(); }
  c.fillStyle = CORK; rr(-40, -90, 80, 26, 6); c.fill(); rr(-40, 64, 80, 26, 6); c.fill(); c.restore(); }
function synthCork(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#5a2a7a'); g.addColorStop(.5, '#8a5ab0'); g.addColorStop(1, '#4a1a6a'); c.fillStyle = g; rr(-40, -90, 80, 180, 14); c.fill();
  c.fillStyle = 'rgba(255,255,255,.25)'; rr(-28, -80, 10, 160, 5); c.fill(); c.restore(); }
function glassStopper(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(200,230,240,.75)'; c.strokeStyle = '#7fa8b8'; c.lineWidth = 4; rr(-60, -90, 120, 40, 14); c.fill(); c.stroke(); rr(-34, -50, 68, 140, 10); c.fill(); c.stroke();
  c.fillStyle = '#2a2a2a'; rr(-36, 40, 72, 14, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; rr(-24, -40, 10, 110, 5); c.fill(); c.restore(); }
function drawMap(M, s, cx, cy, layers) { c.save(); cam(cx, cy, s); for (const [k, fill, stroke, lw] of layers) { const p = M.P[k]; if (!p) continue; if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw / s; c.stroke(p); } } c.restore(); }

/* ---------- shots ---------- */
function shHook(t) { const g = c.createRadialGradient(540, 980, 60, 540, 980, 1100); g.addColorStop(0, '#2a3a2a'); g.addColorStop(.6, '#142014'); g.addColorStop(1, '#080c08'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  bottleC(330, 1130, 1.5, 'cork', pop(t, .1, .5), -.05); bottleC(750, 1130, 1.5, 'screw', pop(t, .3, .5), .05);
  txt('VS', 540, 1080, 70, { w: 800, col: '#f3d488' });
  title2(TX.q1, null, 430, pop(t, .3, .5), true, 120); const k2 = pop(t, T.h2 - .5, .45); if (k2 > 0) { c.save(); c.translate(540, 580); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 84, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore(); }
  const ck = pop(t, T.cheap - .4, .45); if (ck > 0) { tag(TX.cheap, 750, 1470, ck, false, 40); c.save(); c.translate(870, 780); c.scale(Math.min(ck, 1.05), Math.min(ck, 1.05)); c.fillStyle = K.gold; c.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 26 : 60; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.restore(); } }
function shCork(t) { bgPaper(t, .1); const a = S.cork, ok = pop(t, a + .05, .5);
  if (ok > 0) { c.save(); c.translate(470, 1330); c.scale(Math.min(ok, 1.05) * 1.02, Math.min(ok, 1.05) * 1.02); corkOak(0, 0, 1, .6, t); c.restore(); }
  tag(TX.bark, 470, 1130, pop(t, T.bark - .1, .4), false, 42); tag(TX.oak, 470, 470, pop(t, T.oak - .1, .4), true, 50);
  const pk = pop(t, T.pt - .5, .45); if (pk > 0) { const I = CM.ib, sc = .3; c.save(); c.translate(860, 1080); c.scale(Math.min(pk, 1.05), Math.min(pk, 1.05)); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(-160, -125, 320, 250, 24); c.fillStyle = 'rgba(232,240,240,.96)'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    c.save(); rr(-160, -125, 320, 250, 24); c.clip(); c.translate(-I.w * sc / 2, -I.h * sc / 2); c.scale(sc, sc); for (const k of ['ESP', 'FRA', 'AND', 'MAR', 'DZA']) if (I.P[k]) { c.fillStyle = K.land2; c.fill(I.P[k]); } c.fillStyle = '#3a8a3a'; c.fill(I.P.PRT); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3 / sc; c.stroke(I.P.PRT); c.restore(); c.restore();
    tag(TX.portugal, 860, 1240, pk, true, 40); } }
function shHarvest(t) { bgPaper(t, .1); const a = S.harvest, st = io(seg(t, a + .2, T.nine + .3)), pe = io(seg(t, T.hand - .2, T.tree));
  c.save(); c.translate(440, 1380); c.scale(1.05, 1.05); corkOak(0, 0, 1, .2 + .55 * st, t); c.restore();
  if (pe > 0 && pe < 1) { c.save(); c.translate(530, 1220 - 300 * st); c.rotate(.6 * pe); c.translate(40 * pe, 0); c.fillStyle = '#8a7a66'; c.beginPath(); c.moveTo(0, -80); c.quadraticCurveTo(40, 0, 0, 80); c.lineTo(20, 80); c.quadraticCurveTo(60, 0, 20, -80); c.closePath(); c.fill(); c.restore(); }
  tag(TX.hand, 820, 760, pop(t, T.hand - .1, .4), true, 42); const nk = pop(t, T.nine - .2, .45); if (nk > 0) { c.save(); c.translate(820, 960); c.scale(Math.min(nk, 1.05), Math.min(nk, 1.05)); disc(0, 0, 100); txt('9', 0, 6, 120, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.years9, 820, 1110, pop(t, T.nine, .4), false, 38); tag(TX.standing, 540, 470, pop(t, T.felled - .4, .45), true, 44); }
function shPro(t) { bgPaper(t, .1); const ek = pop(t, S.pro + .05, .45);
  if (ek > 0) { c.save(); c.translate(330, 900); c.scale(Math.min(ek, 1.05) * 1.3, Math.min(ek, 1.05) * 1.3); neckCut(0, 0, 1, t, 'cork'); c.restore(); }
  const squeeze = 1 - .12 * Math.max(0, Math.sin(t * 3)) * seg(t, T.elastic - .3, T.elastic + .3) * (1 - seg(t, T.air, T.air + .5));
  const ak = seg(t, T.air - .3, T.air + .3); if (ak > 0) for (let i = 0; i < 3; i++) { const p = ((t * .12 + i / 3) % 1); c.fillStyle = `rgba(127,176,200,${.9 * ak})`; c.beginPath(); c.arc(330 + (i - 1) * 40, 560 + p * 400, 9, 0, 7); c.fill(); }
  tag(TX.elastic, 330, 470, pop(t, T.elastic - .1, .4), true, 42); tag(TX.air, 330, 1340, pop(t, T.air - .1, .4), false, 38, '#e6f2fa');
  const gk = pop(t, T.centuries - .2, .45); if (gk > 0) { bottleC(780, 1020, 1.2 * squeeze, 'cork', gk); } tag(TX.classic, 760, 1400, pop(t, T.great - .3, .45), false, 36); }
function shTca(t) { bgPaper(t, .1); const mk = pop(t, T.tca - .3, .45), gk = pop(t, T.card - .4, .45);
  const nk = pop(t, S.tca + .05, .45) * (1 - seg(t, T.tca - .5, T.tca - .2)); if (nk > 0) { c.save(); c.globalAlpha = Math.min(1, nk); c.translate(540, 820); c.scale(Math.min(nk, 1.05) * 1.2, Math.min(nk, 1.05) * 1.2); neckCut(0, 0, 1, t, 'cork'); c.restore(); }   // the cork first: the molecule is in it
  if (mk > 0) { c.save(); c.translate(520, 760); c.scale(Math.min(mk, 1.05) * 1.15, Math.min(mk, 1.05) * 1.15); tcaMolecule(0, 0, 1, t); c.restore(); } tag(TX.tca, 540, 420, pop(t, T.tca - .1, .4), true, 52);
  if (gk > 0) { c.save(); c.translate(540, 1290); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, .55, '#6a1a2a', '#3a0a14', .7, t); c.restore(); stink(540, 1160, t, Math.min(1, gk)); }
  tag(TX.cardboard, 250, 1250, pop(t, T.card, .4), false, 38); tag(TX.mould, 830, 1250, pop(t, T.mould - .1, .4), false, 38); tag(TX.corked, 540, 1490, pop(t, T.corked - .3, .45), true, 50); }
function shScrew(t) { bgPaper(t, .1); const bk = pop(t, S.screw + .05, .45), nk = pop(t, T.risk - .2, .4), fk = pop(t, T.fresh - .3, .45);
  bottleC(540, 1060, 1.5, 'screw', bk);
  if (nk > 0) { tag(TX.norisk, 540, 470, nk, true, 46); }
  if (fk > 0) { for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI) * Math.min(1, fk); c.strokeStyle = '#7fb06a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); for (let j = 0; j <= 12; j++) { const yy = 560 - j * 12 - p * 60, xx = 500 + i * 40 + Math.sin(j * .8 + t * 3 + i) * 12; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); }
    c.save(); c.translate(250, 760); c.scale(Math.min(fk, 1.05), Math.min(fk, 1.05)); disc(0, 0, 90); citrus(0, 0, 56); c.restore(); c.save(); c.translate(830, 760); c.scale(Math.min(fk, 1.05), Math.min(fk, 1.05)); disc(0, 0, 90); berries(0, 4, 70); c.restore(); }
  tag(TX.fresh, 540, 1440, fk, false, 44); }
function shNz(t) { sea(false); const M = CM.oz, s = 1.02, cx = 520, cy = 330;
  drawMap(M, s, cx, cy, [['IDN', K.land2, '#b49a6c', 2], ['PNG', K.land2, '#b49a6c', 2], ['TLS', K.land2, '#b49a6c', 2], ['AUS', K.land, '#8a6a3a', 3], ['NZL', K.land, '#8a6a3a', 3]]);
  const P = (p) => atMap(p[0], p[1], s, cx, cy); ['marlborough', 'otago'].forEach((k, i) => { const [x, y] = P(M.pt[k]); pin(x, y, pop(t, T.nzl - .1 + i * .1, .4)); }); ['barossa', 'margaret', 'yarra'].forEach((k, i) => { const [x, y] = P(M.pt[k]); pin(x, y, pop(t, T.aus - .1 + i * .1, .4)); });
  tag(TX.nz, 880, 990, pop(t, T.nzl - .1, .4), true, 40); tag(TX.au, 420, 560, pop(t, T.aus - .1, .4), true, 44); vignette();
  const mk = seg(t, T.most - .3, T.most + .9); if (mk > 0) for (let i = 0; i < 10; i++) { const k = pop(t, T.most - .3 + i * .07, .35); bottleC(150 + i * 87, 1300, .36, i < 9 ? 'screw' : 'cork', k); }
  tag(TX.majority, 540, 1470, pop(t, T.most, .4), true, 42); tag(TX.premium, 540, 440, pop(t, T.fine - .35, .45), false, 40, '#fff3c9'); }
function shAging(t) { bgPaper(t, .15); const a = S.aging, u = io(seg(t, a + .3, CE.aging - .3));
  const row = (y, kind, speed, lab) => { bottleC(150, y, .62, kind, 1); for (let i = 0; i < 3; i++) { const x = 400 + i * 230, k = pop(t, a + .4 + i * .35, .4); if (k <= 0) continue; const ev = cl(u * speed * (i + 1) / 3);
      const col1 = ev > .5 ? '#9a4a2a' : '#8a1a3a', col2 = ev > .5 ? '#5a2a14' : '#4a0818'; c.save(); c.translate(x, y + 40); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); glass(0, 0, .48, col1, col2, .7, t); c.restore(); } tag(lab, 150, y + 150, 1, kind === 'cork', 32); };
  row(800, 'cork', 1, TX.cork); row(1210, 'screw', .45, TX.screw);
  c.save(); c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.moveTo(330, 1420); c.lineTo(330 + 600 * u, 1420); c.stroke(); c.restore(); tag(TX.years, 930, 1420, pop(t, a + .5, .4), false, 32);
  tag(TX.ages, 540, 440, pop(t, T.ages - .1, .4), true, 46); tag(TX.slower, 760, 1050, pop(t, T.slow - .3, .45), true, 40); }
function shOther(t) { bgPaper(t, .1); const I = [[TX.technical, T.tech, 230, techCork], [TX.synthetic, T.synth, 540, synthCork], [TX.glass, T.glassc, 850, glassStopper]];
  const sq = pop(t, S.other + .1, .45); I.forEach(([n, at, x]) => slotQ(x, 900, 135, sq * (1 - seg(t, at - .3, at - .05)), ''));   // three empty places, filled one by one
  I.forEach(([n, at, x, fn]) => { const k = pop(t, at - .3, .45); if (k <= 0) return; c.save(); c.translate(x, 900); c.scale(Math.min(k, 1.05) * 1.6, Math.min(k, 1.05) * 1.6); fn(0, 0, 1); c.restore(); tag(n, x, 1150, k, true, 40); }); }
function shPay(t) { const vg = c.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, 'rgba(255,255,255,.85)'); vg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = vg; c.fillRect(0, 0, W, 700);   // footage: red wine poured into a glass, on white
  const k1 = pop(t, S.pay - .1, .45), k2 = pop(t, T.p2 - .4, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 400); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 26; fitTxt(TX.pay1, 0, 0, 108, 920, { serif: true, w: 800, col: K.ink }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 540); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 26; fitTxt(TX.pay2, 0, 0, 108, 920, { serif: true, w: 800, col: K.wine }); c.restore(); } }
SH = [[0, shHook, 1, 1], [S.cork - .05, shCork, 0, 1], [S.harvest - .05, shHarvest, 0, 1], [S.pro - .05, shPro, 0, 1], [S.tca - .05, shTca, 0, 1], [S.screw - .05, shScrew, 0, 1],
  [S.nz - .05, shNz, 0, 1], [S.aging - .05, shAging, 0, 1], [S.other - .05, shOther, 0, 1], [S.pay - .05, shPay, 0, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
