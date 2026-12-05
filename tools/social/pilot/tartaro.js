/* Reel "Crystals in your wine?" (Dec 2026) — uses kit.js, uses art.js. Tartrate crystals (potassium bitartrate) come from tartaric acid, the
   grape's typical acid; they separate out when the wine gets very cold; harmless — the same compound as cream of tartar used in cooking;
   many wineries cold-stabilise the wine (chilled to around freezing) before bottling; white in whites, stained by the colour in reds;
   pour gently or decant; often called "wine diamonds" (WSET Level 3, "Tartrate crystals"; Jancis Robinson, The Oxford Companion to Wine,
   "tartrates", "cold stabilization"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'not', 'what', 'cold', 'harmless', 'stab', 'colour', 'pour', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp']]);
const T = {
  cri: wordT(LI('hook'), 'cristalli', .3), tap: wordT(LI('hook'), 'tappo', .8), pau: wordT(LI('hook'), 'paura', .97),
  vet: wordT(LI('not'), 'vetro', .4), zuc: wordT(LI('not'), 'zucchero', .95),
  tar: wordT(LI('what'), 'tartaro', .3), tac: wordT(LI('what'), 'tartarico', .6), uva: wordT(LI('what'), 'delluva', .95),
  fre: wordT(LI('cold'), 'freddo', .3), fri: wordT(LI('cold'), 'frigorifero', .5), sep: wordT(LI('cold'), 'separa', .75), cr2: wordT(LI('cold'), 'cristalli', .97),
  inn: wordT(LI('harmless'), 'innocui', .25), cre: wordT(LI('harmless'), 'cremor', .6), cuc: wordT(LI('harmless'), 'cucina', .95),
  raf: wordT(LI('stab'), 'raffreddano', .4), zer: wordT(LI('stab'), 'zero', .65), imb: wordT(LI('stab'), 'imbottigliarlo', .95),
  bia: wordT(LI('colour'), 'bianchi', .2), zu2: wordT(LI('colour'), 'zucchero', .4), ros: wordT(LI('colour'), 'rossi', .6), col: wordT(LI('colour'), 'colore', .85),
  ver: wordT(LI('pour'), 'versare', .55), dec: wordT(LI('pour'), 'decanter', .95),
  dif: wordT(LI('pay'), 'difetto', .3), p2: wordT(LI('pay'), 'diamanti', .8),
};
const WH = ['#f1edb8', '#ddd38a'], RED = ['#7a1a3a', '#3a0a1a'], XW = ['#f7f4ec', '#b9c6d0'], XR = ['#8a3a5a', '#4a1a2e'];
/* ---------- drawings ---------- */
function xtal(x, y, s, rot, col, edge) {   // one crystal: a little hexagonal prism, with a bright facet
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.strokeStyle = edge; c.lineWidth = 3; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(0, -30); c.lineTo(14, -12); c.lineTo(14, 16); c.lineTo(0, 30); c.lineTo(-14, 16); c.lineTo(-14, -12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(0, -30); c.lineTo(14, -12); c.lineTo(0, -4); c.lineTo(-14, -12); c.closePath(); c.fill(); c.restore(); }
function crystals(x, y, w, n, k, t, o = {}) {   // a little heap of crystals on a line, growing in one by one, with glints
  if (k <= 0) return; const [col, edge] = o.col || XW, sc = o.s || 1;
  for (let i = 0; i < n; i++) { const kk = Math.min(1, Math.max(0, k * 1.6 - i / n * .6)); if (kk <= 0) continue; const xx = x - w / 2 + rnd(i * 7 + 1 + (o.seed || 0)) * w, s = sc * (.55 + .7 * rnd(i * 3 + 2)) * kk;
    xtal(xx, y - 20 * s, s, (rnd(i * 5 + 9) - .5) * 1.3, col, edge); }
  for (let i = 0; i < 4; i++) { const ph = (t * .8 + i / 4) % 1; if (ph < .25) { const a = Math.sin(ph / .25 * Math.PI), xx = x - w / 2 + rnd(i * 11 + 4) * w; c.save(); c.globalAlpha = a * Math.min(1, k); c.strokeStyle = '#fff'; c.lineWidth = 4 * sc; c.lineCap = 'round';
    c.beginPath(); c.moveTo(xx - 14 * sc, y - 30 * sc); c.lineTo(xx + 14 * sc, y - 30 * sc); c.moveTo(xx, y - 44 * sc); c.lineTo(xx, y - 16 * sc); c.stroke(); c.restore(); } } }
function cork(x, y, s, k, t) {   // a cork standing up, its wine-stained end at the bottom, with crystals stuck on it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#d3a565'; rr(-70, -190, 140, 360, 26); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(120,80,30,.35)'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(-55 + rnd(i) * 110, -170 + rnd(i + 40) * 320, 3 + rnd(i + 80) * 5, 0, 7); c.fill(); }
  c.fillStyle = '#7a2a44'; c.beginPath(); c.ellipse(0, 166, 70, 18, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(122,42,68,.45)'; c.fillRect(-70, 130, 140, 36); c.restore();
  crystals(x, y + 176 * z, 120 * z, 7, 1, t, { s: .8 * z, seed: 3 }); }
function shard(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(190,220,235,.85)'; c.strokeStyle = '#7aa0b8'; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-60, 50); c.lineTo(-20, -70); c.lineTo(10, -30); c.lineTo(50, -80); c.lineTo(70, 40); c.lineTo(10, 70); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-14, -40); c.lineTo(-30, 20); c.stroke(); c.restore(); }
function acidDisc(x, y, k, name, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 130, { bg: col }); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 10; c.lineJoin = 'round';
  c.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.28 + .52; c.lineTo(Math.cos(an) * 56, Math.sin(an) * 56 - 14); } c.closePath(); c.stroke(); c.beginPath(); c.moveTo(56 * Math.cos(.52), 56 * Math.sin(.52) - 14); c.lineTo(96, 36); c.moveTo(-56 * Math.cos(.52), 56 * Math.sin(.52) - 14); c.lineTo(-96, 36); c.stroke();
  c.restore(); tag(name, x, y + 180, k, true, 40); }
function fridge(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,40,50,.3)'; c.shadowBlur = 26; c.fillStyle = '#f4f6f8'; rr(-170, -320, 340, 640, 34); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#c3ccd4'; c.lineWidth = 6; rr(-170, -320, 340, 640, 34); c.stroke(); c.beginPath(); c.moveTo(-170, -90); c.lineTo(170, -90); c.stroke(); c.fillStyle = '#aab4bc'; rr(120, -250, 18, 110, 9); c.fill(); rr(120, -40, 18, 150, 9); c.fill();
  snowflake(0, 120, 70, .9, '#6aa6d6'); c.restore(); }
function lensDisc(x, y, r, k, t, col, n, seed) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r, { bg: col[0] }); c.save(); c.beginPath(); c.arc(0, 0, r - 18, 0, 7); c.clip();
  c.fillStyle = col[1]; c.fillRect(-r, r * .25, 2 * r, r); c.restore(); c.restore(); }
function jar(x, y, s, k, lab) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.fillStyle = 'rgba(225,238,245,.9)'; rr(-120, -150, 240, 320, 34); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#fbfbf6'; rr(-104, -40, 208, 196, 26); c.fill(); c.fillStyle = '#b7832f'; rr(-132, -200, 264, 64, 18); c.fill(); c.fillStyle = '#f3e6c6'; rr(-104, -110, 208, 110, 14); c.fill(); c.strokeStyle = '#d0b27a'; c.lineWidth = 4; rr(-104, -110, 208, 110, 14); c.stroke(); c.restore();
  c.save(); c.translate(x, y); c.scale(z, z); const ws = lab.split(' '); if (ws.length > 1) { fitTxt(ws[0], 0, -76, 40, 190, { w: 800, col: K.wine }); fitTxt(ws.slice(1).join(' '), 0, -32, 40, 190, { w: 800, col: K.wine }); } else fitTxt(lab, 0, -54, 40, 190, { w: 800, col: K.wine }); c.restore(); }
function check(x, y, r, k, col = '#3a8a4a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .22; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .35); c.lineTo(r * .5, -r * .35); c.stroke(); c.restore(); }
function conveyor(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9aa6b0'; rr(x - 220, y, 440, 26, 10); c.fill(); c.fillStyle = '#6a747c'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x - 180 + i * 90, y + 40, 16, 0, 7); c.fill(); } c.restore();
  for (let i = 0; i < 3; i++) bottleB(x - 140 + i * 140, y - 128, .62, pop(t, S.stab + 1 + i * .25, .4) * Math.min(1, k), { glass: '#2c4a32', capsule: '#c9a24a' }); }
function decanter(x, y, s, k, lv) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-28, -270); c.lineTo(28, -270); c.lineTo(28, -130); c.bezierCurveTo(210, -50, 230, 130, 160, 170); c.lineTo(-160, 170); c.bezierCurveTo(-230, 130, -210, -50, -28, -130); c.closePath(); };
  c.fillStyle = 'rgba(40,20,10,.15)'; c.beginPath(); c.ellipse(0, 182, 170, 18, 0, 0, 7); c.fill(); c.save(); P(); c.clip(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-240, -280, 480, 460);
  const top = lerp(170, -30, Math.max(0, Math.min(1, lv))); c.fillStyle = RED[0]; c.fillRect(-240, top, 480, 200); c.restore(); c.strokeStyle = 'rgba(120,130,140,.8)'; c.lineWidth = 7; P(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-130, 20); c.quadraticCurveTo(-140, 90, -110, 130); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const bk = pop(t, .35, .5);
  bottleB(330, 1090, 1.25, bk, { glass: '#2a4030', capsule: '#7a1428' }); crystals(330, 1318, 130, 9, pop(t, T.cri - .4, .6), t, { seed: 1 });
  cork(770, 1000, 1.05, pop(t, T.tap - .45, .45), t); check(880, 760, 52, pop(t, T.pau - .25, .45)); }
function shNot(t) { bgPaper(t, .1); [[300, T.vet, TX.glass, 0], [780, T.zuc, TX.sugar, 1]].forEach(([x, a, lab, i]) => { const k = pop(t, S.not + .05 + i * .15, .45); if (k <= 0) return;
    c.save(); c.translate(x, 800); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 160); if (i === 0) shard(0, 0, 1.15); else cubes(0, 30, 1.3, 3); c.restore(); crossX(x, 800, 120, pop(t, a - .25, .45)); tag(lab, x, 1035, pop(t, a - .2, .45), true, 42); });
  crystals(540, 1380, 480, 16, pop(t, S.not + .3, .6), t, { s: 1.7, seed: 5 }); }
function shWhat(t) { bgPaper(t, .1); tag(TX.crystals, 540, 470, pop(t, T.tar - .3, .45), true, 48); const gk = pop(t, T.uva - .9, .45);
  if (gk > 0) { c.save(); c.translate(190, 880); c.scale(.85 * Math.min(gk, 1.05), .85 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.red, Math.sin(t) * .04, 3); c.restore(); }
  arrowLine(300, 880, 380, 880, seg(t, T.uva - .6, T.uva - .2)); acidDisc(540, 880, pop(t, T.tac - .4, .45), TX.tart, '#b07ac0'); arrowLine(700, 880, 780, 880, seg(t, T.tac - .1, T.tac + .3));
  crystals(895, 960, 190, 9, pop(t, S.what + .05, .5), t, { s: 1.8, seed: 2 }); const ck = pop(t, S.what + .05, .5); if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck) * .6; c.fillStyle = '#c9b08a'; rr(780, 960, 230, 14, 7); c.fill(); c.restore(); } }
function shCold(t) { bgPaper(t, .1); fridge(300, 1000, 1, pop(t, S.cold + .1, .45), t); const lv = .6 - .48 * io(seg(t, T.fre - .4, T.fre + .9)); thermoM(760, 760, .85, pop(t, S.cold + .05, .45), lv, '#6aa6d6');
  tag(TX.cold, 760, 470, pop(t, T.fre - .2, .45), true, 46); const lk = pop(t, T.sep - .5, .45); if (lk > 0) { c.save(); c.translate(760, 1230); const z = Math.min(lk, 1.05); c.scale(z, z); disc(0, 0, 170, { bg: '#f6f1d4' });
    c.save(); c.beginPath(); c.arc(0, 0, 152, 0, 7); c.clip(); c.fillStyle = 'rgba(241,237,184,.85)'; c.fillRect(-170, -170, 340, 340); crystals(0, 110, 230, 12, seg(t, T.sep - .3, T.cr2 + .3), t, { s: 1.2, seed: 8 }); c.restore(); c.restore(); } }
function shHarmless(t) { bgPaper(t, .1); const hk = pop(t, T.inn - .4, .45); tag(TX.harmless, 580, 470, hk, true, 50); check(390, 470, 46, hk);
  c.save(); c.fillStyle = 'rgba(201,176,138,.6)'; rr(150, 1060, 300, 14, 7); c.fill(); c.restore(); crystals(300, 1060, 260, 14, 1, t, { s: 1.4, seed: 4 });
  const ek = pop(t, T.cre - .45, .45); if (ek > 0) { c.save(); c.globalAlpha = Math.min(1, ek); txt('=', 540, 980, 120, { serif: true, w: 800, col: K.bronze }); c.restore(); } jar(780, 980, 1.05, pop(t, T.cre - .4, .45), TX.cream); }
function shStab(t) { bgPaper(t, .1); tankS(300, 1000, .9, pop(t, S.stab + .05, .45), t, { fill: '#e8dc8a', level: 70 }); const fk = seg(t, T.raf - .4, T.raf + .6);
  if (fk > 0) for (let i = 0; i < 9; i++) { const ph = (t * .35 + rnd(i)) % 1; snowflake(130 + rnd(i + 3) * 340, 620 + ph * 760, 16 + 10 * rnd(i + 6), fk * Math.sin(ph * Math.PI), '#6aa6d6'); }
  tag(TX.near0, 300, 560, pop(t, T.zer - .3, .45), true, 44); arrowLine(500, 1000, 600, 1000, seg(t, T.imb - .9, T.imb - .5)); conveyor(800, 1120, pop(t, T.imb - .7, .45), t); tag(TX.before, 800, 1300, pop(t, T.imb - .4, .45), false, 32); }
function shColour(t) { bgPaper(t, .1); [[300, WH, XW, T.bia, TX.white, 1], [780, ['#f0dde2', '#d8a8b8'], XR, T.ros, TX.red, 2]].forEach(([x, w, xc, a, lab, sd]) => { const k = pop(t, a - .4, .45); if (k <= 0) return;
    c.save(); c.translate(x, 740); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 170, { bg: w[0] }); c.save(); c.beginPath(); c.arc(0, 0, 152, 0, 7); c.clip(); c.fillStyle = w[1]; c.globalAlpha = .55; c.fillRect(-170, -170, 340, 340); c.globalAlpha = 1;
    crystals(0, 110, 230, 12, 1, t, { s: 1.25, col: xc, seed: sd * 7 }); c.restore(); c.restore(); tag(lab, x, 970, k, true, 42); const gw = sd === 2 ? RED : WH; glass(x, 1300, .7, gw[0], gw[1], .6, t * Math.min(1, k)); }); }
function shPour(t) { bgPaper(t, .1); tag(TX.pour, 540, 470, pop(t, T.ver - .3, .45), true, 48); const bk = pop(t, S.pour + .05, .45), tilt = io(seg(t, T.ver - .7, T.ver + .2)), A = tilt * 1.85;
  decanter(800, 1330, 1.05, pop(t, S.pour + .3, .45), .08 + .4 * seg(t, T.ver, CE.pour)); sparkle(800, 1200, seg(t, T.dec - .3, T.dec + .5), 9, 60);
  if (bk > 0) { c.save(); c.translate(330, 880); c.rotate(A); bottleB(0, 0, 1.05, bk, { glass: '#2a4030', capsule: '#7a1428' }); crystals(0, 186, 110, 8, 1, t, { s: .9, seed: 6 }); c.restore(); }
  const mx = 330 + 277 * Math.sin(A), my = 880 - 277 * Math.cos(A), pk = seg(t, T.ver - .15, T.ver + .25);   // the stream from the bottle's mouth into the decanter, thin: poured gently
  if (pk > 0 && tilt > .95 && t < CE.pour - .1) { c.save(); c.strokeStyle = RED[0]; c.lineWidth = 8; c.lineCap = 'round'; c.globalAlpha = .9; const ex = lerp(mx, 800, pk), ey = lerp(my, 1050, pk);
    c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(lerp(mx, mx + 120, pk), my, ex, ey); c.stroke(); c.restore(); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  c.save(); c.fillStyle = 'rgba(255,255,255,.08)'; rr(240, 1380, 600, 18, 9); c.fill(); c.restore(); crystals(540, 1380, 560, 22, 1, t, { s: 1.7, seed: 12 }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .4); }
SH = [[0, shHook, 0, 1], [S.not - .05, shNot, 0, 1], [S.what - .05, shWhat, 0, 1], [S.cold - .05, shCold, 0, 1], [S.harmless - .05, shHarmless, 0, 1], [S.stab - .05, shStab, 0, 1],
  [S.colour - .05, shColour, 0, 1], [S.pour - .05, shPour, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
