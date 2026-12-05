/* Reel "Viognier: the grape that nearly vanished" (Dec 2026) — uses kit.js, uses art.js. In the 1960s Viognier was close to extinction:
   less than 15 ha were left, nearly all in Condrieu (northern Rhône) — Jancis Robinson gives 14 ha; it is prone to coulure (many flowers
   fail to set), so yields are low; apricot, peach and floral aromas, full body, low acidity; in Côte-Rôtie up to 20% Viognier may be
   co-fermented with Syrah; since then it has spread around the world (California, Australia...) (Jancis Robinson, "Condrieu in 2016 –
   a success story"; WSET Level 3, "Viognier"; AOC Côte-Rôtie rules). Everything is drawn; the Rhône is schematic. */
'use strict';
kitScenes(['hook', 'few', 'hard', 'aroma', 'body', 'cote', 'world', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp']]);
const T = {
  ses: wordT(LI('hook'), 'sessanta', .3), vio: wordT(LI('hook'), 'viognier', .5), sco: wordT(LI('hook'), 'scomparire', .95),
  qui: wordT(LI('few'), 'quindici', .3), con: wordT(LI('few'), 'condrieu', .65), rod: wordT(LI('few'), 'rodano', .97),
  fio: wordT(LI('hard'), 'fiori', .35), aci: wordT(LI('hard'), 'acini', .6), sca: wordT(LI('hard'), 'scarso', .97),
  alb: wordT(LI('aroma'), 'albicocca', .55), pes: wordT(LI('aroma'), 'pesca', .75), fi2: wordT(LI('aroma'), 'fiori', .97),
  pie: wordT(LI('body'), 'pieno', .3), aci2: wordT(LI('body'), 'acidità', .95),
  cr: wordT(LI('cote'), 'côterôtie', .15), syr: wordT(LI('cote'), 'syrah', .45), p20: wordT(LI('cote'), '20', .55), bia: wordT(LI('cote'), 'bianca', .75), ros: wordT(LI('cote'), 'rosso', .97),
  mod: wordT(LI('world'), 'moda', .2), mon: wordT(LI('world'), 'mondo', .6),
  p2: wordT(LI('pay'), 'profumo', .9),
};
const WH = ['#f3e39a', '#d9b84a'], RED = ['#6a1a34', '#2e0816'];
/* ---------- drawings ---------- */
function vineP(x, y, s, k, a = 1, t = 0) {   // a small vine with a white bunch; a < 1 draws it as a faint ghost
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = a; c.strokeStyle = '#6b4a22'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 160); c.quadraticCurveTo(-10, 40, 0, -60); c.stroke(); c.lineWidth = 10; c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(-60, -70, -110, -60); c.moveTo(0, -40); c.quadraticCurveTo(60, -70, 110, -60); c.stroke();
  vineLeaf(-90, -100, .55, 0, -.5 + Math.sin(t + x) * .05); vineLeaf(90, -100, .55, 0, .5 - Math.sin(t + x) * .05); vineLeaf(0, -130, .6, 0, 0); grapes(0, 0, .55, GR.gold, 0, 3); c.restore(); }
function fruit(x, y, r, k, kind) {   // apricot, peach or a flower, drawn in a disc
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r);
  if (kind === 'flower') { c.fillStyle = '#e9d4f0'; c.strokeStyle = '#b48ac8'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const an = i / 5 * 6.28 - Math.PI / 2; c.beginPath(); c.ellipse(Math.cos(an) * 34, Math.sin(an) * 34, 30, 18, an, 0, 7); c.fill(); c.stroke(); } c.fillStyle = '#e8b830'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); }
  else { const g = c.createRadialGradient(-18, -18, 6, 0, 0, 60); g.addColorStop(0, kind === 'peach' ? '#ffd0a8' : '#ffc060'); g.addColorStop(1, kind === 'peach' ? '#e8705a' : '#e88a20'); c.fillStyle = g; c.beginPath(); c.arc(0, 6, 56, 0, 7); c.fill();
    c.strokeStyle = 'rgba(160,70,20,.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(-16, 6, 0, 58); c.stroke(); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(20, -52, 22, 10, -.5, 0, 7); c.fill(); }
  c.restore(); }
function meter(x, y, w, v, k, col, lab) {   // a horizontal level bar with its label above
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - w / 2, y - 22, w, 44, 22); c.fill(); c.fillStyle = col; rr(x - w / 2, y - 22, Math.max(44, w * v * Math.min(1, k)), 44, 22); c.fill(); c.restore();
  txt(lab, x, y - 62, 38, { w: 800, col: K.bronze }); }
function rhone(k, t) {   // a schematic stretch of the northern Rhône: the river, steep terraced hills on its right bank
  if (k <= 0) return; const X0 = 80, Y0 = 600, Wc = 920, Hc = 780; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#efe4c4'; rr(X0, Y0, Wc, Hc, 40); c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); rr(X0, Y0, Wc, Hc, 40); c.clip(); c.fillStyle = '#c9b48a'; c.beginPath(); c.moveTo(X0, Y0 + Hc); c.lineTo(X0, Y0 + 80); c.bezierCurveTo(300, Y0 + 60, 430, Y0 + 200, 470, Y0 + 380); c.bezierCurveTo(500, Y0 + 520, 470, Y0 + 660, 430, Y0 + Hc); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(95,143,46,.65)'; c.lineWidth = 8; for (let i = 0; i < 9; i++) { const yy = Y0 + 120 + i * 70; c.beginPath(); c.moveTo(X0 + 20, yy); c.lineTo(360 + Math.sin(i) * 40, yy + 10); c.stroke(); }
  c.strokeStyle = '#7fb0d8'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(560, Y0 - 30); c.bezierCurveTo(620, Y0 + 200, 520, Y0 + 420, 600, Y0 + 560); c.bezierCurveTo(650, Y0 + 650, 640, Y0 + 720, 620, Y0 + Hc + 30); c.stroke(); c.restore(); }
function tank(x, y, s, k, fillA, t) { tankS(x, y, s, k, t, { fill: fillA, level: 60, bubbles: true }); }
function earth(x, y, r, k, t, pins) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,50,70,.3)'; c.shadowBlur = 30; c.fillStyle = '#bcdcec'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#c8d8a0'; [[-.55, -.45, .35, .25], [.15, -.25, .4, .3], [.4, .35, .3, .35], [-.45, .45, .25, .25]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a * r, b * r, w * r, h * r, .4, 0, 7); c.fill(); }); c.restore();
  c.strokeStyle = '#6a8aa6'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); pins.forEach(([a, b, kk]) => { if (kk <= 0) return; c.save(); c.translate(a * r, b * r); c.scale(.32 * Math.min(kk, 1.05), .32 * Math.min(kk, 1.05)); grapes(0, 0, 1, GR.gold, 0, 2); c.restore(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); const gone = seg(t, T.sco - .6, T.sco + .4);
  [180, 360, 540, 720, 900].forEach((x, i) => { const keep = i === 2; vineP(x, 1150, .85, pop(t, .35 + i * .08, .45), keep ? 1 : 1 - .82 * gone, t); }); tag(TX.y60, 540, 640, pop(t, T.ses - .3, .45), true, 46); }
function shFew(t) { bgPaper(t, .1); rhone(pop(t, S.few + .05, .5), t); pin(300, 900, pop(t, T.con - .3, .45)); tag(TX.condrieu, 300, 800, pop(t, T.con - .2, .45), true, 40);
  const pk = pop(t, T.qui - .3, .45); if (pk > 0) { c.save(); c.globalAlpha = Math.min(1, pk); c.strokeStyle = K.gold; c.lineWidth = 8; c.setLineDash([16, 12]); rr(170, 960, 260, 150, 18); c.stroke(); c.restore(); } tag(TX.ha, 540, 480, pk, true, 46); }
function shHard(t) { bgPaper(t, .1); tag(TX.hard, 540, 480, pop(t, T.sca - .4, .45), true, 48); const fk = pop(t, S.hard + .05, .45), drop = seg(t, T.aci - .7, T.aci + .5);   // a flowering cluster: most flowers fall, a few berries are left
  if (fk <= 0) return; c.save(); c.globalAlpha = Math.min(1, fk); c.strokeStyle = '#6b4a22'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(540, 600); c.lineTo(540, 1300); c.stroke();
  c.lineWidth = 8; for (let r = 0; r < 9; r++) { const yy = 660 + r * 72, w = 150 - r * 12; c.beginPath(); c.moveTo(540, yy); c.lineTo(540 - w, yy + 30); c.moveTo(540, yy); c.lineTo(540 + w, yy + 30); c.stroke(); } vineLeaf(700, 620, .8, 0, .4); c.restore();
  for (let r = 0; r < 9; r++) for (let j = 0; j < 6; j++) { const w = 150 - r * 12, side = j < 3 ? -1 : 1, u = (j % 3 + 1) / 3, xx = 540 + side * w * u, yy = 660 + r * 72 + 30 * u, i = r * 6 + j, keep = (i * 7) % 11 === 0, fall = keep ? 0 : drop * (1 + rnd(i) * .5);
    if (keep && drop > .4) { const g = seg(drop, .4, 1); c.save(); c.translate(xx, yy); const gr = c.createRadialGradient(-6, -6, 2, 0, 0, 30); gr.addColorStop(0, WH[0]); gr.addColorStop(1, WH[1]); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 14 + 18 * g, 0, 7); c.fill(); c.restore(); continue; }
    c.save(); c.globalAlpha = Math.min(1, fk) * (1 - Math.min(1, fall)); c.fillStyle = '#e8eec0'; c.strokeStyle = '#b8c070'; c.lineWidth = 3; c.beginPath(); c.arc(xx + fall * 50 * (rnd(i + 3) - .5), yy + fall * 700, 13, 0, 7); c.fill(); c.stroke(); c.restore(); } }
function shAroma(t) { bgPaper(t, .1); glass(300, 1250, 1.05, WH[0], WH[1], .62, t); [['apricot', 780, 640, T.alb, TX.apricot], ['peach', 780, 940, T.pes, TX.peach], ['flower', 780, 1240, T.fi2, TX.flowers]].forEach(([k, x, y, a, lab]) => { const kk = pop(t, a - .4, .45); fruit(x, y, 105, kk, k); tag(lab, x, y + 140, kk, false, 34); }); }
function shBody(t) { bgPaper(t, .1); glass(540, 1010, .95, WH[0], WH[1], .62, t); meter(540, 1420, 560, .85, pop(t, T.pie - .3, .45), '#d9a23a', TX.full); meter(540, 600, 560, .22, pop(t, T.aci2 - .4, .45), '#5aa84a', TX.lowacid); }
function shCote(t) { bgPaper(t, .1); tag(TX.cr, 540, 470, pop(t, T.cr - .3, .45), true, 48); const sk = pop(t, T.syr - .4, .45), vk = pop(t, T.bia - .5, .45);
  if (sk > 0) { c.save(); c.translate(280, 760); c.scale(.85 * Math.min(sk, 1.05), .85 * Math.min(sk, 1.05)); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); } tag('Syrah', 280, 920, sk, false, 36);
  if (vk > 0) { c.save(); c.translate(800, 760); c.scale(.85 * Math.min(vk, 1.05), .85 * Math.min(vk, 1.05)); grapes(0, 0, 1, GR.gold, 0, 3); c.restore(); } tag('Viognier', 800, 920, vk, false, 36);
  const bar = pop(t, T.p20 - .3, .45); if (bar > 0) { c.save(); c.globalAlpha = Math.min(1, bar); c.fillStyle = RED[0]; rr(190, 1010, 560, 70, 20); c.fill(); c.fillStyle = WH[1]; rr(750, 1010, 140, 70, 20); c.fill(); c.restore(); txt('20%', 820, 1047, 34, { w: 800, col: K.ink }); txt('80%', 470, 1047, 34, { w: 800, col: '#fff' }); }
  tag(TX.pct, 540, 1150, bar, true, 40); glass(540, 1330, .62, RED[0], RED[1], .65, t * Math.min(1, pop(t, T.ros - .5, .45))); }
function shWorld(t) { bgPaper(t, .1); const P = [[-.55, -.45], [-.4, -.35], [.2, -.3], [.05, -.2], [.45, .3], [.35, .45], [-.45, .45], [.3, -.15]].map(([a, b], i) => [a, b, pop(t, T.mod + i * .2, .4)]);
  earth(540, 960, 380, pop(t, S.world + .05, .5), t, P); tag(TX.world, 540, 1440, pop(t, T.mon - .3, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1a10'); g.addColorStop(1, '#3a2c14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1240, .95, WH[0], WH[1], .62, t); fruit(250, 1150, 80, 1, 'apricot'); fruit(830, 1150, 80, 1, 'flower');
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.few - .05, shFew, 0, 1], [S.hard - .05, shHard, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.body - .05, shBody, 0, 1], [S.cote - .05, shCote, 0, 1],
  [S.world - .05, shWorld, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
