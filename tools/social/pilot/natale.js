/* Reel "Wine at Christmas", without words (Dec 2026, for every account and country: only drawings, numbers and music) — uses kit.js, uses art.js.
   Facts shown: sugar in a dessert makes a wine taste more acidic and less fruity, so a dry sparkling wine with panettone is not the
   best match; the wine should be at least as sweet as the dessert (WSET Level 2/3 food and wine principles); Moscato d'Asti is sweet,
   lightly sparkling, about 5% vol, with peach and orange-blossom aromas (Consorzio Asti DOCG); mulled wine (vin brulé, Glühwein,
   vin chaud…) is red wine heated with sugar, cinnamon, cloves and orange peel; heating drives off part of the alcohol, not all of
   it (USDA nutrient retention data); dry sparkling wine suits the toast and the starters. No text except "% vol" and the URL. */
'use strict';
kitScenes(['hook', 'sugar', 'rule', 'sweet', 'brule', 'alcohol', 'toast', 'pay', 'end']);
KIT.noCaps = ['hook', 'sugar', 'rule', 'sweet', 'brule', 'alcohol', 'toast', 'pay', 'end'];
S.ask = S.end;   // the corner logo leaves with the ending
kitLoad([['gPay', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp']]);
const DRY = '#f4ecc0', SWEET = '#f0d070', MULL = '#7a1424';

/* ---------- drawings ---------- */
function nightBg(t, snow = 1) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1630'); g.addColorStop(.65, '#24204a'); g.addColorStop(1, '#3a1e3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (snow > 0) for (let i = 0; i < 60; i++) { const sp = 40 + rnd(i) * 70, y = ((t * sp + rnd(i * 3) * H) % (H + 40)) - 20, x = rnd(i * 7) * W + Math.sin(t * .8 + i) * 24; c.fillStyle = `rgba(255,255,255,${(.35 + .5 * rnd(i * 5)) * snow})`; c.beginPath(); c.arc(x, y, 3 + rnd(i * 11) * 5, 0, 7); c.fill(); } }
function lights(t, y, a = 1) {   // a string of warm market lights across the top
  c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(40,30,30,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, y); c.quadraticCurveTo(540, y + 140, 1100, y); c.stroke();
  for (let i = 0; i < 13; i++) { const u = i / 12, x = lerp(-20, 1100, u), yy = y + 4 * u * (1 - u) * 140 * .5 * 2 * .5 + 4 * u * (1 - u) * 70; const on = .6 + .4 * Math.sin(t * 3 + i * 1.3);
    const cols = ['#ffcf5a', '#ff7a5a', '#8ad0ff', '#9ae08a']; const col = cols[i % 4]; const gl = c.createRadialGradient(x, yy + 18, 2, x, yy + 18, 46); gl.addColorStop(0, col); gl.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a * on * .5; c.fillStyle = gl; c.beginPath(); c.arc(x, yy + 18, 46, 0, 7); c.fill();
    c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.ellipse(x, yy + 18, 10, 15, 0, 0, 7); c.fill(); } c.restore(); }
function panettone(x, y, s, k, cut = 0) {   // centre at the base; cut 0..1 shows a slice taken out (the crumb with raisins and candied peel)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  const dome = c.createRadialGradient(-40, -330, 20, 0, -280, 220); dome.addColorStop(0, '#d98a3a'); dome.addColorStop(.7, '#a85a1e'); dome.addColorStop(1, '#7a3c12');
  c.fillStyle = dome; c.beginPath(); c.moveTo(-170, -200); c.bezierCurveTo(-190, -330, -110, -420, 0, -420); c.bezierCurveTo(110, -420, 190, -330, 170, -200); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(80,35,10,.55)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, -330); c.lineTo(70, -350); c.moveTo(-20, -395); c.lineTo(20, -300); c.stroke();
  c.fillStyle = '#f2e8d0'; rr(-172, -215, 344, 215, 10); c.fill(); c.strokeStyle = '#c8a86a'; c.lineWidth = 4; for (let i = 0; i < 12; i++) { const xx = -160 + i * 29; c.beginPath(); c.moveTo(xx, -212); c.lineTo(xx, -4); c.stroke(); }
  c.fillStyle = '#8c1c2c'; rr(-172, -140, 344, 30, 4); c.fill(); c.fillStyle = '#d4a23a'; rr(-172, -132, 344, 8, 2); c.fill();
  if (cut > 0) { const a = io(cut); c.fillStyle = '#f3d27a'; c.beginPath(); c.moveTo(40, -2); c.lineTo(40 + 130 * a, -2); c.lineTo(40 + 120 * a, -300 + 40 * (1 - a)); c.quadraticCurveTo(60, -410, 40, -330); c.closePath(); c.fill();
    c.fillStyle = '#5a2a1a'; [[70, -60], [100, -150], [65, -220], [120, -90], [85, -280]].forEach(([p, q]) => { if (p < 40 + 120 * a) { c.beginPath(); c.ellipse(p, q, 8, 6, 0, 0, 7); c.fill(); } });
    c.fillStyle = '#e8862a'; [[90, -110], [60, -170], [110, -210]].forEach(([p, q]) => { if (p < 40 + 120 * a) { rr(p - 8, q - 8, 16, 16, 3); c.fill(); } }); }
  c.restore(); }
function checkM(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2f8a4a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .2; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .35); c.lineTo(r * .5, -r * .35); c.stroke(); c.restore(); }
function noM(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8303a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-r * .38, -r * .38); c.lineTo(r * .38, r * .38); c.moveTo(r * .38, -r * .38); c.lineTo(-r * .38, r * .38); c.stroke(); c.restore(); }
function lemon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2d23a'; c.beginPath(); c.ellipse(0, 0, r, r * .72, -.3, 0, 7); c.fill(); c.beginPath(); c.ellipse(r * .88, -r * .3, r * .2, r * .13, -.3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-r * .3, -r * .25, r * .28, r * .12, -.5, 0, 7); c.fill(); c.restore(); }
function peach(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 2, 0, 0, r); g.addColorStop(0, '#ffd08a'); g.addColorStop(.6, '#f59a5a'); g.addColorStop(1, '#d8603a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = 'rgba(160,60,30,.5)'; c.lineWidth = r * .06; c.beginPath(); c.moveTo(0, -r * .9); c.quadraticCurveTo(r * .3, 0, 0, r * .9); c.stroke(); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(r * .3, -r * 1.02, r * .35, r * .15, -.4, 0, 7); c.fill(); c.restore(); }
function blossom(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#fffdf6'; c.strokeStyle = '#e6dcc0'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.save(); c.rotate(i / 5 * Math.PI * 2); c.beginPath(); c.ellipse(0, -r * .55, r * .3, r * .5, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle = '#f2c23a'; c.beginPath(); c.arc(0, 0, r * .2, 0, 7); c.fill(); c.strokeStyle = '#d8a020'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i / 8 * 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * .35, Math.sin(a) * r * .35); c.stroke(); } c.restore(); }
function arrowUD(x, y, up, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, up ? z : -z); c.fillStyle = col; c.beginPath(); c.moveTo(0, -70); c.lineTo(50, -10); c.lineTo(20, -10); c.lineTo(20, 60); c.lineTo(-20, 60); c.lineTo(-20, -10); c.lineTo(-50, -10); c.closePath(); c.fill(); c.restore(); }
function sweetFlute(x, y, s, k, t, col) { flute(x, y, s, k, t, col); }
function pot(x, y, s, k, t, fill) {   // a pot of mulled wine on a small fire, with steam
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  for (let i = 0; i < 5; i++) { const f = 1 + .15 * Math.sin(t * 10 + i * 2); c.fillStyle = '#f08a2a'; c.beginPath(); c.moveTo(-120 + i * 60 - 22, 230); c.quadraticCurveTo(-120 + i * 60 - 20, 230 - 50 * f, -120 + i * 60, 230 - 80 * f); c.quadraticCurveTo(-120 + i * 60 + 20, 230 - 50 * f, -120 + i * 60 + 22, 230); c.closePath(); c.fill();
    c.fillStyle = '#ffd860'; c.beginPath(); c.moveTo(-120 + i * 60 - 10, 230); c.quadraticCurveTo(-120 + i * 60 - 10, 230 - 26 * f, -120 + i * 60, 230 - 44 * f); c.quadraticCurveTo(-120 + i * 60 + 10, 230 - 26 * f, -120 + i * 60 + 10, 230); c.closePath(); c.fill(); }
  c.fillStyle = '#3a3a44'; rr(-200, 226, 400, 26, 8); c.fill();
  c.fillStyle = '#5a5e66'; c.beginPath(); c.moveTo(-230, -60); c.lineTo(230, -60); c.lineTo(200, 170); c.quadraticCurveTo(190, 200, 160, 200); c.lineTo(-160, 200); c.quadraticCurveTo(-190, 200, -200, 170); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; rr(-180, -30, 26, 190, 12); c.fill(); c.fillStyle = '#44484f'; rr(-250, -80, 500, 34, 17); c.fill(); rr(-300, -40, 70, 22, 11); c.fill(); rr(230, -40, 70, 22, 11); c.fill();
  if (fill > 0) { c.save(); c.globalAlpha = Math.min(1, fill); c.fillStyle = MULL; c.beginPath(); c.ellipse(0, -63, 236, 30, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,120,120,.25)'; c.beginPath(); c.ellipse(-60, -68, 90, 10, 0, 0, 7); c.fill(); c.restore(); }
  c.restore(); }
function steam(x, y, s, a, t) { if (a <= 0) return; c.save(); c.globalAlpha = a * .55; c.strokeStyle = '#ffffff'; c.lineWidth = 16 * s; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1, xx = x + (i - 1) * 110 * s; c.globalAlpha = a * .55 * Math.sin(ph * Math.PI);
  c.beginPath(); c.moveTo(xx, y - ph * 260 * s); for (let j = 1; j <= 6; j++) c.lineTo(xx + Math.sin(j * 1.3 + t * 2 + i) * 22 * s, y - ph * 260 * s - j * 32 * s); c.stroke(); } c.restore(); }
function cinnamon(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#9a5428'; rr(-90, -18, 180, 36, 10); c.fill(); c.fillStyle = '#7a3c18'; rr(-90, -18, 180, 10, 6); c.fill(); c.fillStyle = '#c07a42'; c.beginPath(); c.ellipse(-90, 0, 10, 18, 0, 0, 7); c.fill(); c.strokeStyle = '#7a3c18'; c.lineWidth = 3; c.beginPath(); c.arc(-90, 0, 9, 0, 5); c.stroke(); c.restore(); }
function clove(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#4a2614'; rr(-6, -10, 12, 60, 5); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(Math.cos(i * 1.57) * 10, -16 + Math.sin(i * 1.57) * 10, 9, 0, 7); c.fill(); } c.fillStyle = '#6a3a1e'; c.beginPath(); c.arc(0, -16, 8, 0, 7); c.fill(); c.restore(); }
function orangeSlice(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#f08a1e'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fff4dc'; c.beginPath(); c.arc(0, 0, r * .86, 0, 7); c.fill(); c.fillStyle = '#ffa63a';
  for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * .78, i / 8 * 7 + .06, (i + 1) / 8 * 7 - .06); c.closePath(); c.fill(); } c.restore(); }
function sugarCube(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); cubes(0, 0, s, 1); c.restore(); }
function mug(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2ead8'; rr(-90, -120, 180, 220, 26); c.fill(); c.strokeStyle = '#f2ead8'; c.lineWidth = 26; c.beginPath(); c.arc(100, -10, 52, -1.3, 1.3); c.stroke();
  c.fillStyle = '#c8303a'; rr(-90, -40, 180, 30, 4); c.fill(); c.fillStyle = MULL; c.beginPath(); c.ellipse(0, -118, 82, 16, 0, 0, 7); c.fill(); orangeSlice(30, -126, 30, .3); cinnamon(-26, -150, .5, -1.1); c.restore(); steam(x, y - 160 * s, s * .7, Math.min(1, k), t); }
function volBar(x, y, w, frac, k) {   // the alcohol in the wine: a full bar, part of it leaving as vapour
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(255,255,255,.18)'; rr(x - w / 2, y - 40, w, 80, 40); c.fill(); c.setLineDash([14, 10]); c.strokeStyle = 'rgba(243,212,136,.7)'; c.lineWidth = 4; rr(x - w / 2, y - 40, w, 80, 40); c.stroke(); c.setLineDash([]); c.fillStyle = '#f3d488'; rr(x - w / 2, y - 40, Math.max(80, w * frac), 80, 40); c.fill();
  c.restore(); txt('% vol', x, y + 100, 70, { w: 800, col: '#fff4dc' }); }
function canape(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8c27a'; rr(-60, -16, 120, 32, 8); c.fill(); c.fillStyle = '#f6ecd4'; rr(-52, -30, 104, 18, 8); c.fill(); c.fillStyle = '#e8603a'; c.beginPath(); c.ellipse(-16, -34, 22, 12, 0, 0, 7); c.fill(); c.fillStyle = '#4a7a2e'; c.beginPath(); c.arc(22, -34, 12, 0, 7); c.fill(); c.restore(); }
function plate(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 18, 250, 60, 0, 0, 7); c.fill(); c.fillStyle = '#fbf7ef'; c.beginPath(); c.ellipse(0, 0, 250, 60, 0, 0, 7); c.fill(); c.strokeStyle = '#d8ccb0'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 200, 44, 0, 0, 7); c.stroke();
  canape(-120, -6, 1); canape(0, 12, 1); canape(120, -6, 1); c.fillStyle = '#5a6a2a'; [[-60, -30], [60, -32], [0, -40]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 16, 12, 0, 0, 7); c.fill(); }); c.restore(); }
function tree(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a4a2a'; rr(-30, -10, 60, 80, 6); c.fill();
  [[0, -10, 300, 220], [0, -190, 240, 200], [0, -350, 170, 180]].forEach(([a, b, w, h]) => { c.fillStyle = '#2f6b3f'; c.beginPath(); c.moveTo(a - w, b); c.lineTo(a, b - h); c.lineTo(a + w, b); c.closePath(); c.fill(); c.fillStyle = '#245a32'; c.beginPath(); c.moveTo(a, b - h); c.lineTo(a + w, b); c.lineTo(a + w * .2, b); c.closePath(); c.fill(); });
  const balls = [[-150, -40, '#c8303a'], [120, -60, '#d4a23a'], [-40, -120, '#8ad0ff'], [60, -220, '#c8303a'], [-90, -250, '#d4a23a'], [20, -370, '#8ad0ff'], [180, -30, '#9ae08a'], [-20, -40, '#d4a23a']];
  balls.forEach(([a, b, col], i) => { c.fillStyle = col; c.beginPath(); c.arc(a, b, 20, 0, 7); c.fill(); c.globalAlpha = .4 + .4 * Math.sin(t * 3 + i); c.fillStyle = '#fff'; c.beginPath(); c.arc(a - 6, b - 6, 6, 0, 7); c.fill(); c.globalAlpha = 1; });
  c.fillStyle = '#f3c83a'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 54, an = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(Math.cos(an) * r, -540 + Math.sin(an) * r); } c.closePath(); c.fill(); c.restore(); }
function warmRoom(t) { const g = c.createRadialGradient(540, 900, 100, 540, 1000, 1300); g.addColorStop(0, '#5a2236'); g.addColorStop(1, '#22081a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(0,0,0,.25)'; rr(-40, 1380, W + 80, 600, 0); c.fill(); c.fillStyle = '#6b3a24'; rr(-40, 1360, W + 80, 40, 0); c.fill(); }
function eq(x, y, k, ch, col = '#fff4dc') { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); txt(ch, 0, 0, 170, { serif: true, w: 800, col }); c.restore(); }

/* ---------- shots ---------- */
const sc = (n) => S[n];
function shHook(t) { nightBg(t); lights(t, 330, 1); warmTable(); panettone(400, 1330, 1.15, pop(t, sc('hook') + .2, .55), 0); flute(790, 1340, 1.35, pop(t, sc('hook') + .9, .5), t, DRY); }
function warmTable() { c.fillStyle = '#4a2a20'; c.beginPath(); c.ellipse(540, 1380, 700, 120, 0, 0, 7); c.fill(); c.fillStyle = '#5e3628'; c.beginPath(); c.ellipse(540, 1366, 660, 100, 0, 0, 7); c.fill(); }
function shSugar(t) { const a = sc('sugar'); bgPaper(t, .15); panettone(250, 820, .9, 1, seg(t, a + .2, a + 1)); flute(780, 860, 1.3, 1, t, DRY);
  const flyK = io(seg(t, a + .6, a + 1.6)); if (flyK > 0 && flyK < 1) sugarCube(lerp(330, 760, flyK), lerp(560, 560, flyK) - Math.sin(flyK * Math.PI) * 160, .9, flyK * 4);
  const r1 = pop(t, a + 1.7, .45), r2 = pop(t, a + 2.6, .45);
  if (r1 > 0) { c.save(); c.translate(330, 1300); c.scale(Math.min(r1, 1.05), Math.min(r1, 1.05)); disc(0, 0, 130); lemon(0, 4, 80); c.restore(); arrowUD(560, 1300, true, r1, '#c8303a'); }
  if (r2 > 0) { c.save(); c.translate(770, 1300); c.scale(Math.min(r2, 1.05), Math.min(r2, 1.05)); disc(0, 0, 130); ARO.cherry(0, 6, 82); c.restore(); arrowUD(560 + 0, 1300, false, 0, '#c8303a'); arrowUD(960, 1300, false, r2, '#c8303a'); }
  noM(540, 1640, 90, pop(t, a + 3.6, .45)); }
function shRule(t) { const a = sc('rule'); bgPaper(t, .1);
  const row = (y, n, ok, t0) => { flute(250, y + 150, .95, pop(t, t0, .45), t, ok ? SWEET : DRY); cubes(250, y + 260, .9, 0); if (n > 0) cubes(250, y - 170, 1.05 * Math.min(1, pop(t, t0 + .4, .45)), n);
    panettone(780, y + 260, .62, pop(t, t0 + .15, .45)); cubes(780, y - 170, 1.05 * Math.min(1, pop(t, t0 + .5, .45)), 3);
    eq(515, y + 40, pop(t, t0 + 1, .45), ok ? '≥' : '<', K.ink); if (ok) checkM(515, y + 230, 70, pop(t, t0 + 1.4, .4)); else noM(515, y + 230, 70, pop(t, t0 + 1.4, .4)); };
  row(560, 0, false, a + .1); row(1290, 4, true, a + 2.3); }
function shSweet(t) { const a = sc('sweet'); bgPaper(t, .1); panettone(330, 1260, 1.05, 1, 1); flute(800, 1270, 1.45, 1, t, SWEET); checkM(560, 1480, 80, pop(t, a + .4, .4));
  aromaDisc((x, y, r) => peach(x, y, r * .95), 290, 560, pop(t, a + 1.2, .45), '', { r: 120 }); aromaDisc((x, y, r) => blossom(x, y, r * 1.1), 560, 470, pop(t, a + 1.6, .45), '', { r: 120 });
  const vk = pop(t, a + 2.4, .45); if (vk > 0) { c.save(); c.translate(820, 560); c.scale(Math.min(vk, 1.05), Math.min(vk, 1.05)); disc(0, 0, 150); txt('≈5%', 0, -12, 82, { serif: true, w: 800, col: K.wine }); txt('vol', 0, 60, 48, { w: 800, col: K.bronze }); c.restore(); } }
function shBrule(t) { const a = sc('brule'); nightBg(t); lights(t, 330, 1); const pk = pop(t, a + .1, .5); pot(540, 1050, 1.25, pk, t, seg(t, a + .5, a + 1.2)); steam(540, 920, 1.3, seg(t, a + 1, a + 2), t);
  const drops = [[(x, y, r) => sugarCube(x, y, .9, r * 3), 180], [(x, y, r) => cinnamon(x, y, .9, r * 2), 900], [(x, y, r) => clove(x, y, 1.1, r * 2), 300], [(x, y, r) => orangeSlice(x, y, 64, r), 780], [(x, y, r) => clove(x, y, 1.1, -r * 2), 640], [(x, y, r) => cinnamon(x, y, .9, -r * 2), 420]];
  drops.forEach(([fn, x0], i) => { const t0 = a + 1.3 + i * .55, k = seg(t, t0, t0 + .9); if (k <= 0) { return; } if (k < 1) { fn(lerp(x0, 540 + (i - 2.5) * 50, io(k)), lerp(560, 960, k * k), k); }
    else { const r = .3 + i * .7; { c.save(); c.globalAlpha = .9; fn(540 + (i - 2.5) * 60 + Math.sin(t * 2 + i) * 6, 975 + Math.sin(t * 3 + i) * 4, r); c.restore(); } } });
  thermoM(900, 660, .7, pop(t, a + 4.6, .45), .75, '#e05a3a'); mug(860, 1620, .85, pop(t, a + 5.4, .45), t); }
function shAlcohol(t) { const a = sc('alcohol'); nightBg(t, .6); pot(540, 1250, 1.05, 1, t, 1); const fr = lerp(1, .68, io(seg(t, a + .9, a + 3))); volBar(540, 560, 760, fr, pop(t, a + .2, .45));
  steam(540, 1110, 1.0, 1, t); const vk = seg(t, a + .9, a + 3.6); if (vk > 0) { c.save(); for (let i = 0; i < 18; i++) { const ph = (vk * 1.6 + rnd(i)) % 1, x = 300 + rnd(i * 3) * 480 + Math.sin(t * 2 + i) * 20, y = 1080 - ph * 420; c.globalAlpha = Math.sin(ph * Math.PI) * .8; c.fillStyle = '#f3d488'; c.beginPath(); c.arc(x, y, 9 + rnd(i * 5) * 8, 0, 7); c.fill(); } c.restore(); } }
function shToast(t) { const a = sc('toast'); warmRoom(t); lights(t, 330, .8); const k = io(seg(t, a + .5, a + 1.3)), clink = seg(t, a + 1.25, a + 1.7);
  c.save(); c.translate(lerp(250, 450, k), 1000); c.rotate(lerp(0, .22, k)); flute(0, 0, 1.25, pop(t, a + .05, .45), t, DRY); c.restore();
  c.save(); c.translate(lerp(830, 630, k), 1000); c.rotate(lerp(0, -.22, k)); flute(0, 0, 1.25, pop(t, a + .15, .45), t, DRY); c.restore();
  if (clink > 0 && clink < 1) { c.save(); c.globalAlpha = 1 - clink; c.strokeStyle = '#f3d488'; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .35, r1 = 60 + clink * 60, r2 = 110 + clink * 90; c.beginPath(); c.moveTo(540 + Math.cos(an) * r1, 700 + Math.sin(an) * r1); c.lineTo(540 + Math.cos(an) * r2, 700 + Math.sin(an) * r2); c.stroke(); } c.restore(); }
  plate(540, 1520, 1.2, pop(t, a + 1.9, .45)); checkM(870, 1380, 70, pop(t, a + 2.5, .4)); }
function shPay(t) { const a = sc('pay'); warmRoom(t); lights(t, 330, .8); tree(300, 1330, 1.05, pop(t, a + .05, .5), t); img(IMG.gPay, 740, 1100, 520, pop(t, a + .5, .5), Math.sin(t * 2.2) * .03); }
function shEndM(t) { const a = sc('end'); bgPaper(t, .25);
  const lk = pop(t, a + .05, .5); if (lk > 0) { c.save(); c.translate(540, 660); c.scale(lk, lk); c.fillStyle = K.foam; c.beginPath(); c.arc(0, 11, 358, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 6; c.stroke(); const im = IMG.logo; c.drawImage(im, -280, -280 * im.height / im.width + 6, 560, 560 * im.height / im.width); c.restore(); }
  const wk = pop(t, a + .35, .4); if (wk > 0) { c.save(); c.translate(540, 1210); c.scale(wk, wk); const wm = IMG.wmd; c.drawImage(wm, -380, -380 * wm.height / wm.width, 760, 760 * wm.height / wm.width); c.restore(); }
  const uk = pop(t, a + .7, .4), pu = 1 + .025 * Math.sin(t * 5); if (uk > 0) { c.save(); c.translate(540, 1460); c.scale(uk * pu, uk * pu); rr(-400, -72, 800, 144, 72); c.fillStyle = K.ink; c.fill(); fitTxt('thewinegoat.com', 0, 5, 70, 720, { w: 800, col: K.goldL }); c.restore(); } }
SH = [[0, shHook, 1, 0], [S.sugar - .05, shSugar, 0, 1], [S.rule - .05, shRule, 0, 1], [S.sweet - .05, shSweet, 0, 1], [S.brule - .05, shBrule, 1, 0], [S.alcohol - .05, shAlcohol, 1, 0],
  [S.toast - .05, shToast, 1, 0], [S.pay - .05, shPay, 1, 0], [S.end, shEndM, 0, 1]].filter((s) => s[0] < BIG / 2);
