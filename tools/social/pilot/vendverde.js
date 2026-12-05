/* Reel "Green harvest" (Dec 2026) — uses kit.js, uses art.js. Green harvesting removes extra bunches from the vine, normally by hand, around
   veraison, taking the bunches that are less advanced; with fewer grapes the flavours get more concentrated; with too many grapes and not
   enough leaves the vine struggles to ripen them; it matters most for full-bodied reds and in late-ripening years; it is expensive, so it is
   found mostly in premium wines (Decanter, "What is green harvesting?"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'name', 'when', 'which', 'why', 'leaves', 'use', 'cost', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp']]);
const T = {
  est: wordT(LI('hook'), 'estate', .15), tag: wordT(LI('hook'), 'tagliano', .6), ace: wordT(LI('hook'), 'acerbi', .97),
  ven: wordT(LI('name'), 'vendemmia', .5), ver: wordT(LI('name'), 'verde', .97),
  man: wordT(LI('when'), 'mano', .2), cam: wordT(LI('when'), 'cambia', .6), inv: wordT(LI('when'), 'allinvaiatura', .97),
  tol: wordT(LI('which'), 'tolgono', .15), ind: wordT(LI('which'), 'indietro', .4), len: wordT(LI('which'), 'lentamente', .97),
  men: wordT(LI('why'), 'meno', .1), con: wordT(LI('why'), 'concentrano', .55), res: wordT(LI('why'), 'restano', .97),
  tro: wordT(LI('leaves'), 'troppi', .25), fog: wordT(LI('leaves'), 'foglie', .45), fat: wordT(LI('leaves'), 'fatica', .8),
  ros: wordT(LI('use'), 'rossi', .3), ann: wordT(LI('use'), 'annate', .65), tar: wordT(LI('use'), 'tardi', .97),
  lav: wordT(LI('cost'), 'lavoro', .15), fas: wordT(LI('cost'), 'fascia', .9),
  p2: wordT(LI('pay'), 'si', .7),
};
const GREEN = ['#a8c86a', '#5f8a2a'], RIPE = ['#6a3a7a', '#24102e'], DEEP = ['#5a0f2a', '#1c0410'];
const mixH = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
/* ---------- drawings ---------- */
function bunchC(x, y, s, k, t, u, n = 3, rot = 0) {   // a bunch between green (u=0) and ripe purple (u=1)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, [mixH(GREEN[0], RIPE[0], u), mixH(GREEN[1], RIPE[1], u)], rot + Math.sin(t * .8 + n) * .03, n); c.restore(); }
function veraison(x, y, s, k, t, u) {   // a bunch during veraison: berries turn colour one by one (u 0..1)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -95); c.stroke();
  vineLeaf(40, -150, .5, 0, .3); const rows = [5, 6, 5, 4, 3, 2, 1]; let n = 0; rows.forEach((m, r) => { for (let i = 0; i < m; i++) { const bx = (i - (m - 1) / 2) * 38, by = -90 + r * 34, on = rnd(n * 3 + 1) < u; n++;
    const g = c.createRadialGradient(bx - 6, by - 6, 3, bx, by, 20); g.addColorStop(0, on ? RIPE[0] : GREEN[0]); g.addColorStop(1, on ? RIPE[1] : GREEN[1]); c.fillStyle = g; c.beginPath(); c.arc(bx, by, 19, 0, 7); c.fill(); } }); c.restore(); }
function secateurs(x, y, s, k, open = 0, rot = 0) {   // pruning shears, blades opening by 'open'
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round';
  [[1, '#c0392b'], [-1, '#a93226']].forEach(([d, col]) => { c.save(); c.rotate(d * (.12 + open * .35)); c.fillStyle = '#c8ccd0'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(d * 18, -60, 4 * d, -120); c.quadraticCurveTo(-d * 6, -60, 0, 0); c.fill();
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(d * 30, 60, d * 22, 140); c.lineTo(d * 6, 140); c.quadraticCurveTo(d * 12, 60, -d * 4, 4); c.closePath(); c.fill(); c.restore(); });
  c.fillStyle = '#555'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.restore(); }
function vineArms(x, y, w, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#5a3a1e'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x, y - 30, x + w / 2, y); c.stroke();
  c.strokeStyle = 'rgba(120,100,80,.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - w / 2 - 40, y - 8); c.lineTo(x + w / 2 + 40, y - 8); c.stroke(); for (let i = 0; i < 6; i++) vineLeaf(x - w / 2 + 40 + i * (w - 80) / 5, y - 70 - (i % 2) * 30, .5, 0, (i % 2 ? .4 : -.4)); c.restore(); }
function scale2(x, y, k, tilt, t) {   // a balance: many bunches on the left pan, few leaves on the right
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.bronze; rr(-14, -20, 28, 330, 10); c.fill(); rr(-120, 300, 240, 30, 12); c.fill();
  c.save(); c.rotate(tilt); c.fillStyle = K.bronze; rr(-330, -34, 660, 26, 12); c.fill(); [-1, 1].forEach((d) => { const px = d * 300; c.strokeStyle = K.bronze; c.lineWidth = 5; c.beginPath(); c.moveTo(px, -22); c.lineTo(px - 110, 160); c.moveTo(px, -22); c.lineTo(px + 110, 160); c.stroke();
    c.save(); c.translate(px, 170); c.rotate(-tilt); c.fillStyle = K.gold; c.beginPath(); c.ellipse(0, 0, 130, 22, 0, 0, 7); c.fill();
    if (d < 0) { [[-60, -70], [0, -90], [60, -70], [-30, -150], [30, -150]].forEach(([a, b], i) => bunchC(a, b, .32, 1, t, .6, i % 3 + 2)); } else vineLeaf(0, -60, .5, 0, 0);
    c.restore(); }); c.restore(); c.fillStyle = K.gold; c.beginPath(); c.arc(0, -22, 18, 0, 7); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); sun(930, 650, 70, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); vineArms(540, 800, 820, pop(t, .3, .5));
  [180, 380, 700, 900].forEach((x, i) => bunchC(x, 905, .55, pop(t, .45 + i * .1, .4), t, i === 1 ? 0 : .7, i + 2)); const cut = seg(t, T.tag - .1, T.tag + .3), fall = seg(t, T.tag + .2, T.ace + .5);
  bunchC(540, lerp(905, 1700, fall * fall), .55, pop(t, .6, .4) * (1 - seg(fall, .8, 1)), t, .1, 4, fall * 1.5); secateurs(600, 810, 1, pop(t, T.tag - .6, .4) * (1 - seg(t, T.ace + .2, T.ace + .5)), Math.sin(cut * Math.PI), -.6); }
function shName(t) { bgPaper(t, .14); const k = pop(t, T.ven - .3, .45); if (k > 0) { c.save(); c.translate(540, 600); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt(TX.a1, 0, 0, 110, { serif: true, w: 800, col: '#4a7a2a' }); c.restore(); }
  bunchC(540, 1150, 1.3, pop(t, T.ver - .4, .45), t, 0, 4); }
function shWhen(t) { bgPaper(t, .16); sun(860, 420, 80, t); veraison(450, 1120, 1.7, pop(t, S.when + .05, .45), t, io(seg(t, T.cam - .4, T.inv + .3)) * .55); secateurs(840, 1020, 1.1, pop(t, T.man - .3, .45), .2, -.5);
  tag(TX.hand, 840, 1260, pop(t, T.man - .2, .45), false, 38); tag(TX.when, 540, 560, pop(t, T.inv - .5, .45), true, 50); }
function shWhich(t) { bgPaper(t, .14); vineArms(540, 800, 860, 1); const B = [[150, .75], [320, .1], [480, .8], [640, .7], [800, .05], [950, .8]], h = seg(t, T.ind - .3, T.ind), d = seg(t, T.len - .2, T.len + 1.2);
  B.forEach(([x, u], i) => { const behind = u < .2, y = behind ? lerp(905, 1800, d * d) : 905; bunchC(x, y, .5, behind ? 1 - seg(d, .85, 1) : 1, t, u, i % 3 + 2, behind ? d * 1.4 : 0);
    if (behind && h > 0 && d < .05) { c.save(); c.strokeStyle = `rgba(208,38,46,${h})`; c.lineWidth = 7; c.beginPath(); c.arc(x, 925, 110, 0, 7); c.stroke(); c.restore(); } });
  tag(TX.which, 540, 470, pop(t, T.tol - .2, .45), true, 46); }
function shWhy(t) { bgPaper(t, .14); vineArms(540, 800, 860, 1); const g = seg(t, T.con - .3, T.res + .3);
  [150, 480, 640, 950].forEach((x, i) => { bunchC(x, 905, .5 + .08 * g, 1, t, .78 + .2 * g, i % 3 + 2); if (g > 0) sparkle(x, 905, (g * 1.4 + i * .2) % 1, 8, 70); });
  tag(TX.conc, 540, 1300, pop(t, T.con - .3, .45), true, 48); }
function shLeaves(t) { bgPaper(t, .1); scale2(540, 960, pop(t, S.leaves + .05, .45), -.18 * io(seg(t, T.tro - .3, T.fog + .3)), t); tag(TX.leaves, 540, 470, pop(t, T.tro - .2, .45), true, 44); }
function shUse(t) { bgPaper(t, .1); glass(330, 1150, 1.05 * Math.min(1.05, pop(t, S.use + .05, .45)), DEEP[0], DEEP[1], .6, t); const kh = pop(t, T.ann - .4, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(790, 960, 1.2 * Math.min(kh, 1.05), seg(t, T.ann - .2, S.cost)); c.restore(); }
  tag(TX.use, 540, 470, pop(t, T.ros - .2, .45), true, 42); }
function shCost(t) { bgPaper(t, .12); const k = pop(t, T.lav - .4, .45); if (k > 0) { c.save(); c.translate(380, 1120); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#b07a42'; c.beginPath(); c.moveTo(-200, -60); c.lineTo(200, -60); c.lineTo(160, 120); c.lineTo(-160, 120); c.closePath(); c.fill();
    c.strokeStyle = '#7a5232'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-190 + i * 8, -30 + i * 34); c.lineTo(190 - i * 8, -30 + i * 34); c.stroke(); } c.restore();
    [[-120, -110], [-20, -130], [90, -110], [30, -90]].forEach(([a, b], i) => bunchC(380 + a, 1120 + b, .42, k, t, .1, i % 3 + 2)); }
  bottleB(800, 1100, 1.05, pop(t, T.fas - .5, .45), { glass: '#2a1018', label: '#f2e6c8', band: K.gold }); tag(TX.cost, 540, 470, pop(t, T.lav - .2, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, DEEP[0], DEEP[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.when - .05, shWhen, 0, 1], [S.which - .05, shWhich, 0, 1], [S.why - .05, shWhy, 0, 1], [S.leaves - .05, shLeaves, 0, 1],
  [S.use - .05, shUse, 0, 1], [S.cost - .05, shCost, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
