/* Reel "Grüner Veltliner: the white with pepper" (Dec 2026) — uses kit.js, uses art.js. About one third of Austria's vineyard area is
   Grüner Veltliner (about 14,600 ha in 2021); its hallmark is a hint of white pepper, from rotundone, the same compound that gives Syrah
   its pepper; in Austria the spicy touch is called 'Pfefferl'; citrus (lime, grapefruit) and green herbal notes; high acidity, usually
   dry; best-known areas Weinviertel, Kamptal and the Wachau on the Danube; a classic with Wiener Schnitzel (Austrian Ministry of
   Agriculture, "Grüner Veltliner"; Wine Folly, "Grüner Veltliner"). Everything is drawn; the map is schematic. */
'use strict';
kitScenes(['hook', 'pepper', 'rot', 'pfefferl', 'aroma', 'acid', 'regions', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp']]);
const T = {
  aus: wordT(LI('hook'), 'austria', .05), tre: wordT(LI('hook'), 'tre', .4), vel: wordT(LI('hook'), 'veltliner', .97),
  piz: wordT(LI('pepper'), 'pizzico', .7), bia: wordT(LI('pepper'), 'bianco', .97),
  mol: wordT(LI('rot'), 'molecola', .2), rtd: wordT(LI('rot'), 'rotundone', .4), syr: wordT(LI('rot'), 'syrah', .97),
  pic: wordT(LI('pfefferl'), 'piccante', .5), pfe: wordT(LI('pfefferl'), 'pfefferl', .95),
  agr: wordT(LI('aroma'), 'agrumi', .1), lim: wordT(LI('aroma'), 'lime', .35), pom: wordT(LI('aroma'), 'pompelmo', .5), erb: wordT(LI('aroma'), 'erbe', .97),
  aci: wordT(LI('acid'), 'unacidità', .25), sec: wordT(LI('acid'), 'secco', .97),
  wei: wordT(LI('regions'), 'weinviertel', .35), kam: wordT(LI('regions'), 'kamptal', .55), wac: wordT(LI('regions'), 'wachau', .75), dan: wordT(LI('regions'), 'danubio', .97),
  cot: wordT(LI('food'), 'cotoletta', .35), cla: wordT(LI('food'), 'classico', .97),
  p2: wordT(LI('pay'), 'pizzico', .7),
};
const GV = ['#eef0a8', '#c8d070'];
/* ---------- drawings ---------- */
function pie(x, y, r, k, share, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8dcc0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = '#9ab84a'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + share * 6.283); c.closePath(); c.fill(); c.strokeStyle = '#fffaf0'; c.lineWidth = 8; for (let i = 0; i < 3; i++) { const an = -Math.PI / 2 + i * 2.094; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); } c.restore(); }
function grinder(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 3) * .05); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6b4a2a'; c.beginPath(); c.moveTo(-70, 160); c.lineTo(-90, -40); c.quadraticCurveTo(-90, -120, 0, -150); c.quadraticCurveTo(90, -120, 90, -40); c.lineTo(70, 160); c.closePath(); c.fill();
  c.fillStyle = '#8a6a4a'; rr(-60, -40, 120, 30, 8); c.fill(); c.fillStyle = '#4a3018'; c.beginPath(); c.arc(0, -170, 30, 0, 7); c.fill(); c.restore(); }
function peppercorns(x, y, n, k, t, col = '#e8dcc0') { if (k <= 0) return; for (let i = 0; i < n; i++) { const ph = (t * .7 + rnd(i)) % 1, xx = x + (rnd(i + 3) - .5) * 160, yy = y + ph * 200; c.save(); c.globalAlpha = Math.min(1, k) * (1 - ph); c.fillStyle = col; c.strokeStyle = '#a89878'; c.lineWidth = 3; c.beginPath(); c.arc(xx, yy, 11, 0, 7); c.fill(); c.stroke(); c.restore(); } }
function molecule(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.sin(t * .6) * .08); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.wine; c.lineWidth = 10; c.lineJoin = 'round'; c.lineCap = 'round';
  const ring = (cx, cy, n, r) => { c.beginPath(); for (let i = 0; i <= n; i++) { const an = i / n * 6.283 + .3; c.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } c.stroke(); }; ring(-60, 0, 5, 70); ring(70, -10, 7, 86);
  c.beginPath(); c.moveTo(150, -60); c.lineTo(210, -100); c.moveTo(-120, 40); c.lineTo(-180, 70); c.moveTo(60, 76); c.lineTo(80, 140); c.stroke(); c.fillStyle = '#b3262e'; c.beginPath(); c.arc(80, 150, 18, 0, 7); c.fill(); c.restore(); }
function citrus(x, y, r, k, col, inner) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r * .55, 0, 7); c.fill(); c.fillStyle = inner; c.beginPath(); c.arc(0, 0, r * .46, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .44, Math.sin(an) * r * .44); c.stroke(); } c.restore(); }
function meterH(x, y, w, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - w / 2, y - 26, w, 52, 26); c.fill(); c.fillStyle = col; rr(x - w / 2, y - 26, Math.max(52, w * v * Math.min(1, k)), 52, 26); c.fill(); c.restore(); tag(lab, x, y - 80, k, false, 40); }
function danube(k, t) { if (k <= 0) return; const X0 = 80, Y0 = 640, Wc = 920, Hc = 700; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#efe4c4'; rr(X0, Y0, Wc, Hc, 40); c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); rr(X0, Y0, Wc, Hc, 40); c.clip(); c.fillStyle = 'rgba(154,184,74,.25)'; c.beginPath(); c.ellipse(760, 860, 250, 160, -.1, 0, 7); c.fill(); c.strokeStyle = '#7fb0d8'; c.lineCap = 'round'; c.lineWidth = 40; c.beginPath(); c.moveTo(X0 - 20, 1120); c.bezierCurveTo(250, 1060, 330, 1160, 470, 1100); c.bezierCurveTo(620, 1040, 820, 1120, X0 + Wc + 20, 1060); c.stroke();
  c.lineWidth = 12; c.beginPath(); c.moveTo(470, 1100); c.bezierCurveTo(480, 1000, 430, 900, 460, 760); c.stroke(); c.restore(); }
function schnitzel(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbfbf6'; c.beginPath(); c.ellipse(0, 0, 230, 90, 0, 0, 7); c.fill(); c.strokeStyle = '#d8d0c0'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 170, 64, 0, 0, 7); c.stroke();
  c.fillStyle = '#d8a048'; c.beginPath(); c.moveTo(-150, -10); c.bezierCurveTo(-120, -70, 80, -80, 140, -30); c.bezierCurveTo(170, 10, 90, 50, -40, 46); c.bezierCurveTo(-130, 40, -170, 20, -150, -10); c.fill(); c.fillStyle = 'rgba(150,90,30,.35)'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(-120 + rnd(i) * 240, -50 + rnd(i + 4) * 80, 5, 0, 7); c.fill(); }
  c.fillStyle = '#f2d84a'; c.beginPath(); c.moveTo(150, 20); c.arc(150, 20, 46, -1.2, 1.2); c.closePath(); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); pie(380, 1120, 230, pop(t, T.aus - .2, .45), 1 / 3 * io(seg(t, T.tre - .5, T.tre + .4)), t); glass(820, 1260, .9, GV[0], GV[1], .6, t * Math.min(1, pop(t, T.vel - .5, .45))); tag(TX.third, 380, 1420, pop(t, T.tre - .2, .45), true, 42); }
function shPepper(t) { bgPaper(t, .1); glass(330, 1250, 1.05, GV[0], GV[1], .6, t); grinder(780, 860, 1.1, pop(t, T.piz - .5, .45), t); peppercorns(780, 1060, 10, seg(t, T.piz - .2, CE.pepper), t); tag(TX.pepper, 780, 1420 - 20, pop(t, T.bia - .4, .45), true, 46); }
function shRot(t) { bgPaper(t, .1); molecule(540, 820, 1.4, pop(t, Math.min(T.mol - .3, S.rot + .05), .45), t); tag(TX.rot, 540, 1060, pop(t, T.rtd - .3, .45), true, 50); const sk = pop(t, T.syr - .6, .45); if (sk > 0) { c.save(); c.translate(320, 1300); c.scale(.6 * Math.min(sk, 1.05), .6 * Math.min(sk, 1.05)); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); }
  tag(TX.syrah, 680, 1300, sk, false, 40); }
function shPfefferl(t) { bgPaper(t, .12); const k = pop(t, T.pfe - .5, .45); if (k > 0) { c.save(); c.translate(540, 760); const z = Math.min(k, 1.05); c.scale(z, z); txt(TX.pfefferl, 0, 0, 150, { serif: true, w: 800, col: K.wine }); c.restore(); }
  grinder(540, 1220, .9, pop(t, S.pfefferl + .05, .45), t); peppercorns(540, 1380, 8, pop(t, T.pic - .2, .45), t); }
function shAroma(t) { bgPaper(t, .1); glass(300, 1250, 1.05, GV[0], GV[1], .6, t); citrus(780, 640, 105, pop(t, T.lim - .4, .45), '#7ab040', '#c8e070'); citrus(780, 940, 105, pop(t, T.pom - .4, .45), '#f0a070', '#f8c8a8');
  aromaDisc('herbs', 780, 1240, pop(t, T.erb - .4, .45), null, { r: 105 }); tag(TX.citrus, 300, 560, pop(t, T.pom - .2, .45), true, 40); tag(TX.herbs, 780, 1390, pop(t, T.erb - .2, .45), false, 36); }
function shAcid(t) { bgPaper(t, .1); glass(540, 980, .95, GV[0], GV[1], .6, t); meterH(540, 1400, 620, .9, pop(t, T.aci - .3, .45), '#5aa84a', TX.acid); tag(TX.dry, 540, 520, pop(t, T.sec - .4, .45), true, 50); }
function shRegions(t) { bgPaper(t, .1); danube(pop(t, S.regions + .05, .5), t); const N = TX.regions.split(' · ');
  [[760, 860, T.wei, N[0], 760, 770], [470, 820, T.kam, N[1], 470, 730], [250, 1080, T.wac, N[2], 250, 990]].forEach(([x, y, a, n, lx, ly]) => { pin(x, y, pop(t, a - .3, .45)); tag(n, lx, ly, pop(t, a - .2, .45), false, 36); });
  tag(TX.danube, 700, 1200, pop(t, T.dan - .3, .45), true, 40); }
function shFood(t) { bgPaper(t, .1); schnitzel(540, 1180, 1.3, pop(t, T.cot - .4, .45)); glass(840, 960, .7, GV[0], GV[1], .6, t); tag(TX.schnitzel, 540, 520, pop(t, T.cot - .2, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1a10'); g.addColorStop(1, '#2e2a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(420, 1260, .95, GV[0], GV[1], .6, t); grinder(780, 1220, .8, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.pepper - .05, shPepper, 0, 1], [S.rot - .05, shRot, 0, 1], [S.pfefferl - .05, shPfefferl, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.acid - .05, shAcid, 0, 1],
  [S.regions - .05, shRegions, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
