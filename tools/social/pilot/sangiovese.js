/* Reel "Sangiovese: one grape, many names" (Dec 2026) — uses kit.js, uses art.js. Brunello di Montalcino, Chianti Classico, Vino Nobile di
   Montepulciano and Morellino di Scansano are all made from Sangiovese; it is Italy's most planted grape (67,634 ha, ISMEA 2021 data); the
   traditional story of its name is "sanguis Jovis", the blood of Jupiter; DNA shows it is a cross of Ciliegiolo and Calabrese di Montenuovo
   (Vouillamoz et al., Vitis 2007); Chianti Classico DOCG at least 80% Sangiovese; Brunello 100% (Brunello was the local name);
   Vino Nobile at least 70% (local name Prugnolo Gentile) — not the Montepulciano grape, which grows above all in Abruzzo; Morellino
   di Scansano at least 85%; high acidity, firm tannins, cherry, plum, dried herbs; with age leather, earth, tobacco.
   Footage: Tuscan vineyard from a drone (hook), a Tuscan vineyard at sunset (the last words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'most', 'name', 'dna', 'tuscany', 'chianti', 'brunello', 'nobile', 'trap', 'morellino', 'taste', 'age', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp'], ['map', 'tools/social/pilot/sangiovesemap.js']]);
let SM = null; KIT.after = () => { SM = mapP(window.SANGIOVESEMAP); };
const T = {
  w1: wordT(LI('hook'), 'brunello', .05), w2: wordT(LI('hook'), 'chianti', .2), w3: wordT(LI('hook'), 'nobile', .45), w4: wordT(LI('hook'), 'morellino', .65),
  h2: LNt('hook', 1), sang: wordT(LI('hook', 1), 'sangiovese', .7),
  most: wordT(LI('most'), 'coltivata', .35), ha: wordT(LI('most'), 'ettari', .9),
  trad: wordT(LI('name'), 'tradizione', .2), lat: wordT(LI('name'), 'sanguis', .6), giove: wordT(LI('name'), 'giove', .95),
  dna: wordT(LI('dna'), 'dna', .1), son: wordT(LI('dna'), 'figlio', .35), cil: wordT(LI('dna'), 'ciliegiolo', .5), cal: wordT(LI('dna'), 'calabrese', .85),
  tos: wordT(LI('tuscany'), 'toscana', .1), names: wordT(LI('tuscany'), 'nome', .5),
  ch: wordT(LI('chianti'), 'chianti', .2), c80: wordT(LI('chianti'), 'lottanta', .7),
  mtl: wordT(LI('brunello'), 'montalcino', .1), bru: wordT(LI('brunello'), 'brunello', .45), only: wordT(LI('brunello'), 'solo', .85),
  mtp: wordT(LI('nobile'), 'montepulciano', .15), pru: wordT(LI('nobile'), 'prugnolo', .45), nob: wordT(LI('nobile'), 'nobile', .95),
  att: wordT(LI('trap'), 'attenzione', .05), grM: wordT(LI('trap'), 'montepulciano', .3), abr: wordT(LI('trap'), 'abruzzo', .95),
  mar: wordT(LI('morellino'), 'maremma', .2), sca: wordT(LI('morellino'), 'scansano', .5), mor: wordT(LI('morellino'), 'morellino', .95),
  cher: wordT(LI('taste'), 'ciliegia', .15), plum: wordT(LI('taste'), 'prugna', .25), herb: wordT(LI('taste'), 'erbe', .4), acid: wordT(LI('taste'), 'acidità', .65), tan: wordT(LI('taste'), 'tannini', .9),
  leat: wordT(LI('age'), 'cuoio', .55), earth: wordT(LI('age'), 'terra', .75), tob: wordT(LI('age'), 'tabacco', .95),
  p2: wordT(LI('pay'), 'nomi', .35),
};
const SG = ['#b02a44', '#5a0f22'];   // a young Sangiovese: bright ruby
/* ---------- pictures ---------- */
function tablet(x, y, w, h, k) {   // a Roman stone tablet with a carved inscription
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#d9d2c2'); g.addColorStop(1, '#b3aa96'); c.fillStyle = g; rr(-w / 2, -h / 2, w, h, 18); c.fill(); c.shadowColor = 'transparent';
  for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? '90,80,64' : '255,250,240'},${.08 + rnd(i + 5) * .12})`; c.beginPath(); c.arc(-w / 2 + rnd(i + 1) * w, -h / 2 + rnd(i + 2) * h, 1.5 + rnd(i + 3) * 4, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(90,80,64,.5)'; c.lineWidth = 4; rr(-w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 10); c.stroke();
  c.font = '800 104px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; const m = c.measureText(TX.latin).width, sz = m > w - 110 ? 104 * (w - 110) / m : 104;
  txt(TX.latin, 2, 6, sz, { serif: true, w: 800, col: 'rgba(255,252,245,.75)' }); txt(TX.latin, 0, 2, sz, { serif: true, w: 800, col: '#5a4e3c' }); c.restore(); }
function bolt(x0, y0, x1, y1, k, t) { if (k <= 0 || k >= 1) return; c.save(); c.globalAlpha = 1 - k; c.strokeStyle = '#fff3b0'; c.lineWidth = 12; c.lineJoin = 'round'; c.shadowColor = '#ffe680'; c.shadowBlur = 40;
  c.beginPath(); c.moveTo(x0, y0); const n = 6; for (let i = 1; i <= n; i++) { const f = i / n; c.lineTo(lerp(x0, x1, f) + (i < n ? (i % 2 ? 55 : -45) : 0), lerp(y0, y1, f)); } c.stroke(); c.restore(); }
function zone(M, key, s, cx, cy, k, on) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); drawMap(M, s, cx, cy, [[key, on ? 'rgba(140,42,79,.42)' : 'rgba(140,42,79,.2)', on ? K.wine : 'rgba(94,18,48,.5)', on ? 5 : 3, on ? 16 : 0]]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.55);   // footage: a Tuscan vineyard from a drone
  const f = io(seg(t, T.h2 - .2, T.sang - .1)), q = 1 - seg(t, T.h2 - .55, T.h2 - .2);
  if (q > 0) title2(TX.q1, TX.q2, 400, pop(t, .15, .5) * q, true, 96);
  if (q <= 0) title2(TX.a1, TX.a2, 400, pop(t, T.h2 - .15, .5), true, 96);
  const B = [[TX.brunello, T.w1, 300, 740, '#1a1a1a', '#b8862b'], [TX.chianti, T.w2, 780, 740, '#7a1428', '#7a1428'], [TX.nobile, T.w3, 300, 1280, '#b8862b', '#5e1230'], [TX.morellino, T.w4, 780, 1280, '#2b4a9b', '#2b4a9b']];
  B.forEach(([n, at, x, y, cap, band], i) => { const k = pop(t, at - .25, .45); if (k <= 0) return; const xx = lerp(x, 540, f), yy = lerp(y, 1000, f), s = lerp(.86, .25, f);   // the four bottles fly into the bunch
    if (f < 1) { c.save(); c.globalAlpha = 1 - f; bottleB(xx, yy, s, k, { capsule: cap, band }); c.restore(); }
    if (f < .66) { c.save(); c.globalAlpha = 1 - f * 1.5; tag(n, xx, yy + 210 * s + 30, k, true, 34); c.restore(); } });
  const gk = pop(t, T.sang - .35, .5); if (gk > 0) { c.save(); c.translate(540, 1000); const z = Math.min(gk, 1.05); c.scale(z, z); grapes(0, 0, 2.1, GR.black, Math.sin(t * 1.4) * .03); c.restore(); tag(TX.sangiovese, 540, 1330, gk, false, 52, '#fff3c9'); sparkle(540, 1000, seg(t, T.sang - .2, T.sang + .6), 12, 120); } }
function shMost(t) { bgPaper(t, .1); const a = S.most;
  tag(TX.most, 540, 450, pop(t, T.most - .3, .45), true, 44);
  const hk = pop(t, T.ha - .3, .5); if (hk > 0) { c.save(); c.globalAlpha = Math.min(1, hk); c.translate(540, 640); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05)); fitTxt(TX.ha, 0, 0, 124, 900, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const R = [[TX.sangiovese, 67634, TX.v1, K.wine], [TX.glera, 38892, TX.v2, 'rgba(94,18,48,.35)'], [TX.pgrigio, 32335, TX.v3, 'rgba(94,18,48,.35)']];
  R.forEach(([n, v, lab, col], i) => { const y = 860 + i * 165, k = io(seg(t, a + .25 + i * .2, a + 1.6 + i * .2)), w = 760 * v / 67634 * k; if (k <= 0) return;
    txt(n, 160, y - 52, 40, { al: 'left', w: 800, col: i ? K.bronze : K.ink }); c.fillStyle = col; rr(160, y - 22, Math.max(44, w), 56, 28); c.fill();
    txt(lab, 160 + Math.max(44, w) + 18, y + 6, 36, { al: 'left', w: 800, col: i ? K.bronze : K.wine }); });
  txt(TX.source, 540, 1390, 30, { w: 600, col: 'rgba(51,36,15,.55)' }); }
function shName(t) { const g = c.createRadialGradient(540, 860, 80, 540, 900, 1150); g.addColorStop(0, '#4a4034'); g.addColorStop(1, '#14100c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const fl = seg(t, T.giove - .15, T.giove + .7); if (fl > 0 && fl < 1) { c.fillStyle = `rgba(255,248,210,${.35 * (1 - fl)})`; c.fillRect(0, 0, W, H); }
  bolt(560, 300, 520, 650, fl, t);
  tablet(540, 860, 880, 330, pop(t, T.lat - .45, .55));
  tag(TX.blood, 540, 1150, pop(t, T.giove - .35, .45), true, 50);
  stamp(TX.legend, 800, 560, pop(t, T.trad - .2, .45), .12, '#e0a040'); }
function shDna(t) { bgPaper(t, .1);
  const hk = pop(t, T.dna - .2, .45); if (hk > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(hk, 1.05) * 1.3, Math.min(hk, 1.05) * 1.3); helix(0, 0, 1, t); c.restore(); tag(TX.dna, 700, 560, hk, false, 40); }
  const sq = pop(t, S.dna + .4, .45); [[260, 850, T.cil - .3], [820, 850, T.cal - .3], [540, 1250, T.son - .2]].forEach(([x, y, at]) => slotQ(x, y, 115, sq * (1 - seg(t, at, at + .25))));   // the family tree waits, empty
  const P = [[TX.p1, T.cil, 260, GR.cherry], [TX.p2, T.cal, 820, GR.black]];
  P.forEach(([n, at, x, cols], i) => { const k = pop(t, at - .3, .45); if (k <= 0) return; c.save(); c.translate(x, 850); c.scale(Math.min(k, 1.05) * 1.15, Math.min(k, 1.05) * 1.15); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 3); c.restore();
    tag(n, x, 1040, k, true, i ? 30 : 36); const lk = seg(t, at, at + .6); if (lk > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); const x2 = lerp(x, 540, lk), y2 = lerp(1080, 1170, lk); c.moveTo(x, 1080); c.quadraticCurveTo(x, 1170, x2, y2); c.stroke(); c.restore(); } });
  tag(TX.south, 820, 1110, pop(t, T.cal + .25, .4), false, 28);
  const ck = pop(t, T.son - .2, .5); if (ck > 0) { c.save(); c.translate(540, 1250); c.scale(Math.min(ck, 1.05) * 1.1, Math.min(ck, 1.05) * 1.1); grapes(0, 0, 1, GR.black, 0, 7); c.restore(); tag(TX.sangiovese, 540, 1440, ck, false, 42, '#fff3c9'); } }
function shTos(t) { sea(false); if (!SM) return; const M = SM.tos;
  const [cx, cy, s] = camEase([[S.tuscany, 520, 560, 1.0], [S.chianti, 575, 470, 1.9], [S.brunello, 630, 665, 2.1], [S.nobile, 705, 650, 2.1], [S.morellino, 560, 800, 1.8]], t);
  drawMap(M, s, cx, cy, [['FRA', '#dfcfaa', '#b49a6c', 2], ['ITA', '#dfcfaa', '#b49a6c', 2], ['ITA:Liguria', null, 'rgba(138,106,58,.45)', 2], ['ITA:Emilia-Romagna', null, 'rgba(138,106,58,.45)', 2], ['ITA:Umbria', null, 'rgba(138,106,58,.45)', 2],
    ['ITA:Lazio', null, 'rgba(138,106,58,.45)', 2], ['ITA:Marche', null, 'rgba(138,106,58,.45)', 2], ['ITA:Toscana', '#f8edd2', '#8a6a3a', 5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Arno, 1, s, 5); c.restore();
  const now = (a) => t >= a;
  zone(M, 'chianti', s, cx, cy, pop(t, T.ch - .2, .45), now(S.chianti) && !now(S.brunello)); zone(M, 'montalcino', s, cx, cy, pop(t, T.mtl - .2, .45), now(S.brunello) && !now(S.nobile));
  zone(M, 'montepulciano', s, cx, cy, pop(t, T.mtp - .2, .45), now(S.nobile) && !now(S.trap)); zone(M, 'scansano', s, cx, cy, pop(t, T.sca - .2, .45), now(S.morellino));
  const at = (n) => mapAt(M, n, s, cx, cy);
  [['firenze', TX.firenze], ['siena', TX.siena]].forEach(([n, lab]) => { const [x, y] = at(n); c.fillStyle = K.ink; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); txt(lab, x + 18, y - 4, 34, { al: 'left', w: 800, col: K.ink }); });
  [['montalcino', T.mtl], ['montepulciano', T.mtp], ['scansano', T.sca]].forEach(([n, a]) => { const [x, y] = at(n); pin(x, y, pop(t, a - .15, .4)); });
  tag(TX.toscana, 540, 450, pop(t, T.tos - .2, .45) * (1 - seg(t, S.chianti - .2, S.chianti + .2)), true, 50);
  if (now(S.chianti) && !now(S.brunello)) { tag(TX.chianti, 540, 450, pop(t, T.ch - .2, .45), true, 50); tag(TX.min80, 540, 1340, pop(t, T.c80 - .2, .45), false, 46); }
  if (now(S.brunello) && !now(S.nobile)) { const [x, y] = at('montalcino'); txt('Montalcino', x, y + 60, 34, { w: 800, col: K.ink }); tag(TX.brunello, 540, 450, pop(t, T.bru - .25, .45), true, 54); tag(TX.only, 540, 1340, pop(t, T.only - .25, .45), false, 46); }
  if (now(S.nobile) && !now(S.trap)) { const [x, y] = at('montepulciano'); txt('Montepulciano', x, y + 60, 34, { w: 800, col: K.ink }); tag(TX.prugnolo, 540, 450, pop(t, T.pru - .25, .45), true, 54); tag(TX.nobile, 540, 1340, pop(t, T.nob - .3, .45), false, 46); }
  if (now(S.morellino)) { const [x, y] = at('scansano'); txt('Scansano', x, y + 60, 34, { w: 800, col: K.ink }); tag(TX.maremma, 540, 450, pop(t, T.mar - .2, .45), false, 46); tag(TX.morellino, 540, 1340, pop(t, T.mor - .3, .45), true, 54); }
  vignette(); }
function shTrap(t) { sea(false); if (!SM) return; const M = SM.it, cx = 520, cy = 470, s = 1.9, ak = io(seg(t, T.abr - .5, T.abr + .2));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['SVN', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['BIH', K.land2, '#b49a6c', 2], ['MNE', K.land2, '#b49a6c', 2],
    ['ITA', K.land, '#8a6a3a', 3], ['ITA:Toscana', 'rgba(184,134,43,.22)', '#8a6a3a', 3], ['ITA:Abruzzo', `rgba(140,42,79,${.15 + .45 * ak})`, K.wine, 3 + 3 * ak]]);
  const [mx, my] = mapAt(M, 'montepulciano', s, cx, cy), [px, py] = mapAt(M, 'pescara', s, cx, cy), [lx, ly] = mapAt(M, 'laquila', s, cx, cy), ax = (px + lx) / 2, ay = (py + ly) / 2;
  pin(mx, my, 1); tag(TX.townM, mx, my - 95, 1, false, 32); tag(TX.nobile, mx, my - 165, 1, true, 32);
  tag(TX.abruzzo, ax + 40, ay + 95, pop(t, T.abr - .2, .45), true, 40); tag(TX.grapeM, ax + 40, ay + 175, pop(t, T.grM - .2, .45), false, 36);
  neq((mx + ax) / 2 + 10, (my + ay) / 2 + 10, 62, pop(t, T.grM + .2, .45));
  warn(540, 470, 70, pop(t, T.att - .2, .45)); vignette(); }
function shTaste(t) { bgPaper(t, .15);
  [['cherry', TX.cherry, T.cher, 200], ['plum', TX.plum, T.plum, 540], ['herbs', TX.herbs, T.herb, 880]].forEach(([f, n, a, x]) => aromaDisc(f, x, 600, pop(t, a - .2, .45), n, { r: 92 }));
  const gk = pop(t, S.taste + .05, .45); if (gk > 0) { c.save(); c.translate(540, 1000); c.scale(Math.min(gk, 1.05) * .82, Math.min(gk, 1.05) * .82); glass(0, 0, 1, SG[0], SG[1], .8, t); c.restore(); }
  rate(560, 1300, 4, pop(t, T.acid - .25, .4), TX.acid); rate(560, 1390, 4, pop(t, T.tan - .25, .4), TX.tannin); }
function shAge(t) { bgPaper(t, .25); const a = S.age;
  hourglass(540, 620, .9, seg(t, a, CE.age)); tag(TX.years, 540, 440, pop(t, a + .05, .45), true, 46);
  [['leather', TX.leather, T.leat, 200], ['earth', TX.earth, T.earth, 540], ['tobacco', TX.tobacco, T.tob, 880]].forEach(([f, n, at, x]) => aromaDisc(f, x, 1010, pop(t, at - .2, .45), n, { r: 100 }));
  const gk = io(seg(t, a + .2, CE.age)); if (gk > 0) { c.save(); c.globalAlpha = .9; const g = c.createLinearGradient(240, 0, 840, 0); g.addColorStop(0, SG[0]); g.addColorStop(1, '#8a3a2a'); c.fillStyle = g; rr(240, 1260, 600 * gk, 26, 13); c.fill(); c.restore(); } }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a Tuscan vineyard at sunset
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.most - .05, shMost, 0, 1], [S.name - .05, shName, 1, 1], [S.dna - .05, shDna, 0, 1], [S.tuscany - .05, shTos, 0, 1], [S.chianti - .05, shTos, 0, 1],
  [S.brunello - .05, shTos, 0, 1], [S.nobile - .05, shTos, 0, 1], [S.trap - .05, shTrap, 0, 1], [S.morellino - .05, shTos, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.age - .05, shAge, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
