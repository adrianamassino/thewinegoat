/* Reel "Rutherglen: the Muscat of Australia" (Dec 2026) — uses kit.js, uses art.js. Rutherglen, a town in Victoria, Australia, famous for a sweet,
   dark wine: Rutherglen Muscat, made from Muscat à Petits Grains Rouge, locally called Brown Muscat; the grapes stay on the vine until partly raisined;
   grape spirit is added to stop the fermentation, leaving a lot of sugar; aged for years in oak in a system resembling the Sherry solera; since 1995 four
   classes: Rutherglen, Classic, Grand and Rare (Rare: on average more than twenty years old); Topaque, from Muscadelle, was once called Tokay
   (Wikipedia: Liqueur Muscat, Muscadelle; Explore Rutherglen; Wine with Seth: Rutherglen Muscat and Topaque classification; Dec 2026). Maps from
   Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'muscat', 'raisin', 'fortify', 'solera', 'classes', 'topaque', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/rutherglenmap.js']]);
let RG = null; KIT.after = () => { RG = mapP(window.RUTHERGLENMAP); };
const T = {
  aus: wordT(LI('hook'), 'australia', .05), vic: wordT(LI('hook'), 'victoria', .3), dol: wordT(LI('hook'), 'dolce', .7), rut: wordT(LI('hook'), 'rutherglen', .97),
  mus: wordT(LI('muscat'), 'muscat', .2), aci: wordT(LI('muscat'), 'acini', .55), bro: wordT(LI('muscat'), 'brown', .9),
  vit: wordT(LI('raisin'), 'vite', .35), app: wordT(LI('raisin'), 'appassisce', .8),
  alc: wordT(LI('fortify'), 'alcol', .2), fer: wordT(LI('fortify'), 'ferma', .4), zuc: wordT(LI('fortify'), 'zucchero', .95),
  inv: wordT(LI('solera'), 'invecchia', .05), bot: wordT(LI('solera'), 'botti', .3), she: wordT(LI('solera'), 'sherry', .95),
  y95: wordT(LI('classes'), '1995', .1), r1: wordT(LI('classes'), 'rutherglen', .35), cla: wordT(LI('classes'), 'classic', .45), gra: wordT(LI('classes'), 'grand', .55), rar: wordT(LI('classes'), 'rare', .65), ven: wordT(LI('classes'), 'ventanni', .95),
  top: wordT(LI('topaque'), 'topaque', .25), mde: wordT(LI('topaque'), 'muscadelle', .5), tok: wordT(LI('topaque'), 'tokay', .95),
  p2: wordT(LI('pay'), 'e', .45),
};
const BM = ['#b05a6a', '#4a1426'], MD = ['#e8c878', '#a8802a'], AMB = ['#7a3a10', '#2a0e04'], TOP = ['#a8641a', '#4a2408'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, k) { c.save(); cam(cx, cy, s); const p = M.riv.Murray; if (p && p.length > 1) riverLine(p, k, s, 8); c.restore(); }
function shrivel(x, y, s, k, u) {   // a bunch drying on the vine: berries smaller and darker as u goes from 0 to 1
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-200, -170); c.lineTo(200, -170); c.stroke(); c.beginPath(); c.moveTo(0, -170); c.lineTo(0, -120); c.stroke();
  const pos = []; for (let r = 0; r < 6; r++) for (let i = 0; i <= 5 - r; i++) pos.push([(i - (5 - r) / 2) * 44, -100 + r * 40]); pos.forEach(([a, b], i) => { const rr2 = lerp(24, 15, u) * (1 - rnd(i) * .15); c.fillStyle = u > .5 ? '#5a2a20' : BM[0]; c.beginPath(); c.arc(a, b, rr2, 0, 7); c.fill();
    if (u > .3) { c.strokeStyle = 'rgba(30,10,5,.45)'; c.lineWidth = 2; c.beginPath(); c.arc(a - 4, b - 2, rr2 * .6, .5, 2.4); c.stroke(); } }); vineLeaf(-150, -210, .4, 0, -.6); c.restore(); }
function tank(x, y, s, k, t, bub) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = 'rgba(255,250,240,.9)'; rr(-130, -260, 260, 360, 30); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = BM[1]; rr(-116, -180, 232, 266, 20); c.fill(); if (bub > 0) { c.fillStyle = 'rgba(255,230,230,.7)'; for (let i = 0; i < 18; i++) { const yy = 80 - ((t * 120 + i * 37) % 250), xx = -90 + rnd(i) * 180; c.globalAlpha = bub; c.beginPath(); c.arc(xx, yy, 5 + rnd(i + 3) * 5, 0, 7); c.fill(); } c.globalAlpha = 1; } c.restore(); }
function spiritBottle(x, y, s, k, pour) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-pour * 1.6); c.fillStyle = '#e8eef2'; rr(-50, -120, 100, 200, 20); c.fill(); c.fillStyle = '#c8d2da'; rr(-18, -190, 36, 80, 10); c.fill();
  c.fillStyle = '#5a7a8a'; rr(-40, -50, 80, 60, 8); c.fill(); c.restore(); if (pour > .6) { c.save(); c.strokeStyle = 'rgba(230,240,250,.9)'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 160 * s, y - 60 * s); c.lineTo(x - 200 * s, y + 160 * s); c.stroke(); c.restore(); } }
function barrelStack(x, y, k) { for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) barrelS(x + (i - (3 - r) / 2) * 190, y - r * 150, .62, pop(k, (r * 4 + i) * .06, .4)); }
function steps(x, y, k, hi) { const names = ['Rutherglen', 'Classic', 'Grand', 'Rare']; names.forEach((n, i) => { const kk = k[i]; if (kk <= 0) return; const h = 120 + i * 110, xx = x + i * 205; c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = i === 3 ? K.wine : ['#d8b8a0', '#c09078', '#a86a58'][i]; rr(xx - 90, y - h * Math.min(1, kk), 180, h * Math.min(1, kk), [16, 16, 0, 0]); c.fill(); c.restore(); tag(n, xx, y + 46, kk, i === 3, 28); }); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!RG) return; const M = RG.au, [rx, ry] = M.pt.rut, [cx, cy, s] = camEase([[0, 520, 470, .95], [T.vic - .5, rx - 20, ry + 20, 4.2]], t), kv = io(seg(t, T.vic - .3, T.vic + .4));
  drawMap(M, s, cx, cy, [['PNG', K.land2, '#8a6a3a', 2], ['IDN', K.land2, '#8a6a3a', 2], ['AUS', K.land, '#8a6a3a', 2.5], ['AUS/New South Wales', K.land2, 'rgba(122,83,32,.5)', 2], ['AUS/Victoria', `rgba(184,134,43,${.1 + .4 * kv})`, `rgba(122,83,32,${.35 + .5 * kv})`, 2.5]]);
  riverMap(M, s, cx, cy, 1); let [x, y] = mapAt(M, 'auc', s, cx, cy); tag('Australia', x, y, pop(t, T.aus - .2, .45) * (1 - io(seg(t, T.vic - .5, T.vic - .1))), true, 40); [x, y] = mapAt(M, 'vic', s, cx, cy); tag('Victoria', x, y + 40, pop(t, T.vic - .2, .45), false, 34);
  [x, y] = mapAt(M, 'rut', s, cx, cy); const kg = pop(t, T.dol - .4, .45); if (kg > 0) { c.save(); c.translate(x + 220, y - 30); const z = Math.min(kg, 1.05) * .6; c.scale(z, z); glass(0, 0, 1, AMB[0], AMB[1], .55, t); c.restore(); }
  pin(x, y, pop(t, T.rut - .45, .45)); tag('Rutherglen', x, y + 190, pop(t, T.rut - .35, .45), true, 46); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shMuscat(t) { bgPaper(t, .12); grapes(540, 800, 1.3 * Math.min(1.05, pop(t, S.muscat + .1, .45)), BM, -.02, 3); tag('Muscat di Rutherglen', 540, 420, pop(t, T.mus - .2, .45), true, 36); tag('acini rossi', 540, 1090, pop(t, T.aci - .2, .45), false, 32);
  tag('Brown Muscat', 540, 1170, pop(t, T.bro - .2, .45), true, 40); }
function shRaisin(t) { bgPaper(t, .12); shrivel(540, 900, 1.6, pop(t, S.raisin + .05, .45), io(seg(t, T.vit, T.app + .6))); tag('sulla vite', 540, 420, pop(t, T.vit - .2, .45), false, 32); tag('appassisce in parte', 540, 1300, pop(t, T.app - .3, .45), true, 34); }
function shFortify(t) { bgPaper(t, .12); const ks = io(seg(t, T.fer - .3, T.fer + .2)); tank(330, 960, 1.2, pop(t, S.fortify + .05, .45), t, 1 - ks); spiritBottle(720, 640, .9, pop(t, T.alc - .4, .45), io(seg(t, T.alc - .1, T.alc + .5)));
  tag('alcol di vino', 760, 860, pop(t, T.alc, .45), true, 32); tag('stop alla fermentazione', 330, 1200, pop(t, T.fer - .1, .45), true, 30); const kz = pop(t, T.zuc - .5, .45); if (kz > 0) { c.save(); c.translate(780, 1180); const z = Math.min(kz, 1.05); c.scale(z, z); cubes(0, 0, 1, 3); c.restore(); }
  tag('molto zucchero', 780, 1320, pop(t, T.zuc - .3, .45), false, 30); }
function shSolera(t) { bgPaper(t, .12); barrelStack(540, 1180, .25 + .75 * io(seg(t, S.solera - .05, T.bot + .5))); const ka = io(seg(t, T.bot, T.she)); if (ka > 0) { c.save(); c.globalAlpha = ka; arrowLine(860, 700, 860, 1100, 1, K.wine, 12); arrowLine(220, 700, 220, 1100, 1, K.wine, 12); c.restore(); }
  tag('anni in botti di rovere', 540, 420, pop(t, T.bot - .2, .45), true, 34); tag('come lo Sherry', 540, 1340, pop(t, T.she - .3, .45), false, 32); }
function shClasses(t) { bgPaper(t, .12); calendarPage(540, 500, .4, pop(t, T.y95 - .35, .45), '1995', ''); steps(232, 1240, [pop(t, T.r1 - .2, .45), pop(t, T.cla - .2, .45), pop(t, T.gra - .2, .45), pop(t, T.rar - .2, .45)]);
  tag('in media più di 20 anni', 847, 760, pop(t, T.ven - .4, .45), true, 28); }
function shTopaque(t) { bgPaper(t, .12); grapes(320, 800, 1.1 * Math.min(1.05, pop(t, S.topaque + .1, .45)), MD, -.03, 4); tag('Muscadelle', 320, 1060, pop(t, T.mde - .2, .45), true, 36);
  const kg = pop(t, T.top - .4, .45); if (kg > 0) { c.save(); c.translate(780, 860); const z = Math.min(kg, 1.05) * .9; c.scale(z, z); glass(0, 0, 1, TOP[0], TOP[1], .55, t); c.restore(); } tag('Topaque', 780, 1080, pop(t, T.top - .2, .45), true, 40);
  tag('un tempo: Tokay', 780, 1160, pop(t, T.tok - .3, .45), false, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0e08'); g.addColorStop(1, '#3a2010'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = .45; barrelS(90 + i * 180, 1500 - r * 150, .55, 1); c.restore(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1260, .8, AMB[0], AMB[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.muscat - .05, shMuscat, 0, 1], [S.raisin - .05, shRaisin, 0, 1], [S.fortify - .05, shFortify, 0, 1], [S.solera - .05, shSolera, 0, 1], [S.classes - .05, shClasses, 0, 1],
  [S.topaque - .05, shTopaque, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
