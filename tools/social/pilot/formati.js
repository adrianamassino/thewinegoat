/* Reel "Bottle sizes" (Dec 2026) — uses kit.js, uses art.js. Standard bottle 75 cl; Magnum 1.5 L; Jeroboam 3 L (in Champagne, 5 L in
   Bordeaux), Rehoboam 4.5 L, Methuselah 6 L, Salmanazar 9 L, Balthazar 12 L, Nebuchadnezzar 15 L; from three litres up the names mostly
   follow kings and figures of the Bible, why is unclear; in large formats the wine evolves more slowly, mainly because of the greater
   ratio of wine to oxygen (Decanter, "Wine bottle sizes"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'std', 'magnum', 'mid', 'big', 'bible', 'bdx', 'age', 'why', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp']]);
const T = {
  q15: wordT(LI('hook'), 'quindici', .8), h2: LNt('hook', 1), bab: wordT(LI('hook', 1), 'babilonia:', .55), nab: wordT(LI('hook', 1), 'nabuchodonosor.', .9),
  set: wordT(LI('std'), 'settantacinque', .7),
  mag: wordT(LI('magnum'), 'magnum,', .15), dop: wordT(LI('magnum'), 'doppio:', .4), lit: wordT(LI('magnum'), 'mezzo.', .9),
  jer: wordT(LI('mid'), 'jéroboam,', .25), reh: wordT(LI('mid'), 'réhoboam,', .55), mat: wordT(LI('mid'), 'mathusalem,', .85),
  sal: wordT(LI('big'), 'salmanazar,', .05), bal: wordT(LI('big'), 'balthazar,', .4), nb2: wordT(LI('big'), 'nabuchodonosor,', .75),
  re: wordT(LI('bible'), 're', .3), bib: wordT(LI('bible'), 'bibbia.', .45), per: wordT(LI('bible'), 'perché?', .6), nes: wordT(LI('bible'), 'certezza.', .95),
  bor: wordT(LI('bdx'), 'bordeaux', .45), cin: wordT(LI('bdx'), 'cinque', .85),
  len: wordT(LI('age'), 'lentamente.', .9),
  oss: wordT(LI('why'), 'ossigeno,', .4), pro: wordT(LI('why'), 'proporzione', .75),
  p2: wordT(LI('pay'), 'tempo.', .85),
};
const GL = '#24402c';
/* ---------- drawings ---------- */
function champB(x, base, h, k, o = {}) {   // a Champagne bottle standing on base, h tall (px)
  if (k <= 0) return; const s = h / 1040 * (o.ghost ? 1 : Math.min(k, 1.05)); c.save(); c.translate(x, base); c.scale(s, s); if (o.ghost) c.globalAlpha *= .16 * Math.min(1, k); else { c.shadowColor = 'rgba(20,10,5,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10; }
  c.fillStyle = o.glass || GL; c.beginPath(); c.moveTo(-150, 0); c.lineTo(-150, -500); c.bezierCurveTo(-150, -640, -52, -665, -52, -790); c.lineTo(-50, -985); c.lineTo(50, -985); c.lineTo(52, -790); c.bezierCurveTo(52, -665, 150, -640, 150, -500); c.lineTo(150, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = o.foil || '#d8b860'; c.beginPath(); c.moveTo(-54, -990); c.lineTo(54, -990); c.lineTo(56, -760); c.lineTo(-56, -760); c.closePath(); c.fill();
  c.fillStyle = '#f4ead0'; rr(-120, -420, 240, 220, 14); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; rr(-120, -520, 36, 480, 18); c.fill();
  if (o.label) fitTxt(o.label, 0, -300, 64, 220, { serif: true, w: 800, col: K.wine }); if (o.sub) fitTxt(o.sub, 0, -235, 44, 220, { w: 800, col: K.ink }); c.restore(); }
function crownI(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,5,.35)'; c.shadowBlur = 14; c.fillStyle = '#e2b23a';
  c.beginPath(); c.moveTo(-80, 40); c.lineTo(-90, -40); c.lineTo(-45, 0); c.lineTo(0, -60); c.lineTo(45, 0); c.lineTo(90, -40); c.lineTo(80, 40); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#c0302a'; [[-45, 18], [0, 14], [45, 18]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 9, 0, 7); c.fill(); }); c.restore(); }
function clockF(x, y, r, k, speed, t, t0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r, { bg: '#fffaf0' }); c.strokeStyle = K.ink; c.lineWidth = 7; c.lineCap = 'round';
  const an = -Math.PI / 2 + Math.max(0, t - t0) * speed; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .72, Math.sin(an) * r * .72); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 380, pop(t, .15, .5), false, 104); champB(360, 1480, 820, pop(t, .3, .55), { label: '15 L' }); champB(800, 1480, 320, pop(t, .5, .45), { label: '75 cl' });
  crownI(360, 610, 1, pop(t, T.bab - .4, .45)); tag(TX.nab, 360, 1560, pop(t, T.nab - .5, .45), true, 46); tag(TX.babylon, 360, 1650, pop(t, T.bab - .2, .45), false, 34); }
function shStd(t) { bgPaper(t, .1); champB(540, 1300, 760, pop(t, S.std + .05, .5), { label: '75 cl' }); tag(TX.std, 540, 420, pop(t, T.set - .3, .45), true, 50); }
function shMagnum(t) { bgPaper(t, .1); const m = io(seg(t, T.dop - .2, T.dop + .7)); champB(lerp(220, 400, m), 1300, 520, 1 - m * .999, { label: '75 cl' }); champB(lerp(500, 400, m), 1300, 520, 1 - m * .999, { label: '75 cl' });
  champB(560, 1300, 760, pop(t, T.dop + .3, .5), { label: TX.magnum, sub: '1,5 L', foil: '#e8c060' }); if (m < .9) txt('+', 360, 1000, 90, { w: 800, col: K.ink }); }
function row(t, items, base, hs, s0) { items.forEach(([x], i) => champB(x, base, hs[i], seg(t, s0, s0 + .5), { ghost: 1 })); items.forEach(([x, name, vol, a], i) => champB(x, base, hs[i], pop(t, a - .35, .45), { label: vol })); items.forEach(([x, name, vol, a]) => tag(name, x, base + 70, pop(t, a - .2, .45), true, 34)); }
function shMid(t) { bgPaper(t, .1); row(t, [[200, TX.jer, '3 L', T.jer], [520, TX.reh, '4,5 L', T.reh], [860, TX.mat, '6 L', T.mat]], 1300, [560, 680, 800], S.mid); }
function shBig(t) { bgPaper(t, .1); row(t, [[200, TX.sal, '9 L', T.sal], [520, TX.bal, '12 L', T.bal], [860, TX.nab, '15 L', T.nb2]], 1300, [700, 820, 940], S.big); }
function shBible(t) { bgPaper(t, .15); scrollTale(540, 860, 1.1, pop(t, S.bible + .05, .5), TX.bible); [[260, 560], [540, 520], [820, 560]].forEach(([x, y], i) => crownI(x, y, .8, pop(t, T.re - .3 + i * .12, .45))); qmark(540, 1240, 80, pop(t, T.per - .3, .4)); }
function shBdx(t) { bgPaper(t, .1); flagFR(540, 470, 170, pop(t, S.bdx + .05, .45)); tag(TX.bdx, 540, 620, pop(t, T.bor - .3, .45), true, 50); bottleB(540, 1020, 1.05, pop(t, T.cin - .7, .45), { glass: '#2a1a1a', capsule: '#7a1428' }); tag(TX.jer5, 540, 1360, pop(t, T.cin - .3, .45), true, 46); }
function shAge(t) { bgPaper(t, .1); champB(300, 1250, 460, pop(t, S.age + .05, .45), { label: '75 cl' }); champB(760, 1250, 760, pop(t, S.age + .2, .45), { label: TX.magnum });
  clockF(300, 640, 90, pop(t, S.age + .3, .45), 2.4, t, S.age + .3); clockF(760, 360, 90, pop(t, S.age + .45, .45), .8, t, S.age + .45); tag(TX.slow, 760, 1320, pop(t, T.len - .5, .45), true, 40); }
function shWhy(t) { bgPaper(t, .1); const k = pop(t, S.why + .05, .45); [[300, 560], [760, 900]].forEach(([x, h]) => { champB(x, 1250, h, k, {}); if (k > 0) { const s = h / 1040, ny = 1250 - 800 * s; c.fillStyle = 'rgba(214,236,248,.95)'; c.beginPath(); c.ellipse(x, ny, 34, 30, 0, 0, 7); c.fill(); txt('O₂', x, ny + 4, 26, { w: 800, col: '#3a6a9a' }); } });
  tag(TX.ratio, 540, 420, pop(t, T.oss - .3, .45), true, 46); tag(TX.more, 300, 1320, pop(t, T.pro - .4, .45), false, 32); tag(TX.less, 760, 1320, pop(t, T.pro - .2, .45), false, 32); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#14202a'); g.addColorStop(1, '#2a3a4a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) sparkle(80 + rnd(i) * 920, 720 + rnd(i + 3) * 900, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  champB(400, 1560, 760, 1, { label: '15 L' }); champB(760, 1560, 300, 1, { label: '75 cl' }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.std - .05, shStd, 0, 1], [S.magnum - .05, shMagnum, 0, 1], [S.mid - .05, shMid, 0, 1], [S.big - .05, shBig, 0, 1], [S.bible - .05, shBible, 0, 1],
  [S.bdx - .05, shBdx, 0, 1], [S.age - .05, shAge, 0, 1], [S.why - .05, shWhy, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
