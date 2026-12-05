/* Reel "Contains sulphites: why?" (Dec 2026) — uses kit.js, uses art.js. Sulphites are inorganic salts used as preservatives; in wine
   they protect against oxidation and spoilage bacteria; some are produced naturally by yeasts during fermentation, so all wines contain
   some; in the EU "contains sulphites" is mandatory above 10 mg/l; limits 150 mg/l for (dry) red wine, 200 mg/l for (dry) white and
   rosé, higher for sweet wines; dried apricots can contain up to 2000 mg/kg; a small share of asthmatics react; headaches: in most cases
   sulphites are not the cause (EUFIC "What are sulphites in wine and are they bad for you?"; EU Regulation 2019/934). Everything is drawn. */
'use strict';
kitScenes(['hook', 'what', 'why', 'yeast', 'all', 'label', 'limits', 'sweet', 'apricot', 'who', 'head', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp']]);
const T = {
  sol: wordT(LI('hook'), 'solfiti»:', .2), bot: wordT(LI('hook'), 'bottiglia', .8),
  zol: wordT(LI('what'), 'zolfo', .55), con: wordT(LI('what'), 'conservanti', .95),
  oss: wordT(LI('why'), 'dall’ossigeno', .35), bat: wordT(LI('why'), 'batteri', .7),
  lie: wordT(LI('yeast'), 'lieviti', .6), fer: wordT(LI('yeast'), 'fermentazione', .95),
  tut: wordT(LI('all'), 'tutti', .3), agg: wordT(LI('all'), 'aggiunti', .95),
  eur: wordT(LI('label'), 'europa,', .1), die: wordT(LI('label'), 'dieci', .45), obb: wordT(LI('label'), 'obbligatoria', .95),
  ros: wordT(LI('limits'), 'rossi', .5), due: wordT(LI('limits'), 'duecento', .7), bia: wordT(LI('limits'), 'bianchi', .85),
  dol: wordT(LI('sweet'), 'dolci', .4), alt: wordT(LI('sweet'), 'alto', .9),
  alb: wordT(LI('apricot'), 'un’albicocca', .1), dum: wordT(LI('apricot'), 'duemila', .7),
  sen: wordT(LI('who'), 'sensibile,', .5), asm: wordT(LI('who'), 'l’asma', .95),
  mal: wordT(LI('head'), 'testa?', .25), euf: wordT(LI('head'), 'l’eufic,', .45), cen: wordT(LI('head'), 'c’entrano', .95),
  p2: wordT(LI('pay'), 'proteggere', .7),
};
const RD = ['#9a2a3a', '#4a0814'], WH = ['#f4ecb8', '#e4d488'], RO = ['#f2b0b8', '#dc8090'];
/* ---------- drawings ---------- */
function backLabel(x, y, s, k, hi) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#fbf6ea'; rr(-300, -380, 600, 760, 26); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#d8ccb0'; for (let i = 0; i < 11; i++) { if (i === 7) continue; rr(-240, -300 + i * 56, 480 - (i % 3) * 70, 18, 9); c.fill(); }
  c.fillStyle = hi > 0 ? `rgba(242,200,74,${.85 * Math.min(1, hi)})` : 'transparent'; rr(-262, 70, 524, 60, 14); c.fill(); fitTxt(TX.back, 0, 112, 40, 480, { w: 800, col: K.ink }); c.restore(); }
function so2(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .08); c.strokeStyle = '#8a7a6a'; c.lineWidth = 16;
  [[-150, 70], [150, 70]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(a, b); c.stroke(); });
  const ball = (a, b, r, c1, c2, l) => { const g = c.createRadialGradient(a - r * .35, b - r * .35, r * .1, a, b, r); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); txt(l, a, b + 4, r * .8, { w: 800, col: '#fff' }); };
  ball(0, 0, 110, '#ffe680', '#d4a51a', 'S'); ball(-150, 70, 80, '#ff8a80', '#c0302a', 'O'); ball(150, 70, 80, '#ff8a80', '#c0302a', 'O'); c.restore(); }
function shield(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = .9; const g = c.createLinearGradient(0, -260, 0, 260); g.addColorStop(0, 'rgba(242,200,74,.45)'); g.addColorStop(1, 'rgba(242,200,74,.12)');
  c.fillStyle = g; c.strokeStyle = '#d4a51a'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -270); c.quadraticCurveTo(200, -230, 230, -200); c.quadraticCurveTo(240, 120, 0, 280); c.quadraticCurveTo(-240, 120, -230, -200); c.quadraticCurveTo(-200, -230, 0, -270); c.closePath(); c.fill(); c.stroke(); c.restore(); }
function germ(x, y, s, t, i) { c.save(); c.translate(x, y); c.rotate(i + Math.sin(t * 2 + i) * .3); c.scale(s, s); c.fillStyle = '#7ab84a'; rr(-40, -18, 80, 36, 18); c.fill(); c.strokeStyle = '#4f8a2a'; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#4f8a2a'; [[-14, -2], [10, 4]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 5, 0, 7); c.fill(); }); c.restore(); }
function o2(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#d8ecf8'; c.strokeStyle = '#6aa6d6'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt('O₂', x, y + 4, r * .8, { w: 800, col: '#3a6a9a' }); c.restore(); }
function bar(x, base, w, h, k, col, lab, val) { if (k <= 0) return; const hh = h * io(Math.min(1, k)); c.fillStyle = col; rr(x - w / 2, base - hh, w, hh, 14); c.fill(); if (val) tag(val, x, base - hh - 46, Math.min(1, k * 1.2), true, 38); if (lab) tag(lab, x, base + 52, Math.min(1, k * 1.2), false, 32); }
function apricot(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,30,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  const g = c.createRadialGradient(-30, -30, 10, 0, 0, 120); g.addColorStop(0, '#f8a848'); g.addColorStop(1, '#c86a1a'); c.fillStyle = g; c.beginPath(); for (let i = 0; i < 28; i++) { const an = i / 28 * Math.PI * 2, r = 110 + Math.sin(i * 2.3) * 8; c.lineTo(Math.cos(an) * r, Math.sin(an) * r * .86); } c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(140,60,10,.45)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-70 + i * 26, -40 + (i % 2) * 20); c.quadraticCurveTo(-50 + i * 26, 0, -66 + i * 26, 50 - (i % 2) * 10); c.stroke(); } c.restore(); }
function person(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a6a8a'; c.beginPath(); c.arc(0, -150, 70, 0, 7); c.fill(); c.beginPath(); c.moveTo(-120, 120); c.quadraticCurveTo(-120, -60, 0, -60); c.quadraticCurveTo(120, -60, 120, 120); c.closePath(); c.fill(); c.restore(); }
function infoDot(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#3f7fbf'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fff'; rr(-r * .12, -r * .2, r * .24, r * .7, r * .1); c.fill(); c.beginPath(); c.arc(0, -r * .45, r * .14, 0, 7); c.fill(); c.restore(); }
function headSide(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8b8a8'; c.beginPath(); c.moveTo(-60, 200); c.lineTo(-60, 120); c.quadraticCurveTo(-170, 40, -150, -80); c.quadraticCurveTo(-120, -220, 20, -220);
  c.quadraticCurveTo(160, -210, 160, -80); c.lineTo(190, -10); c.lineTo(160, 10); c.lineTo(165, 60); c.quadraticCurveTo(160, 100, 100, 100); c.lineTo(100, 200); c.closePath(); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 380, pop(t, .15, .5), false, 104); backLabel(540, 1060, 1, pop(t, .3, .5), seg(t, T.sol - .2, T.sol + .4)); magnifier(700, 1160, 130, pop(t, T.bot - .6, .45)); }
function shWhat(t) { bgPaper(t, .1); so2(540, 880, 1.1, pop(t, S.what + .05, .5), t); tag(TX.sulfur, 540, 620, pop(t, T.zol - .3, .45), true, 48); tag(TX.cons, 540, 1200, pop(t, T.con - .4, .45), false, 46); }
function shWhy(t) { bgPaper(t, .1); glass(540, 1000, 1.05, RD[0], RD[1], .8, t); shield(540, 900, 1.25, pop(t, S.why + .1, .5), t); const ok = seg(t, T.oss - .5, T.oss + .3), bk = seg(t, T.bat - .5, T.bat + .3);
  [[160, 560], [920, 640], [140, 1150]].forEach(([x, y], i) => { const b = Math.sin(t * 3 + i) * 16; o2(x + b, y, 52, ok); }); [[900, 1120], [200, 860], [880, 420]].forEach(([x, y], i) => { if (bk > 0) { c.save(); c.globalAlpha = bk; germ(x, y + Math.sin(t * 2 + i) * 14, 1.1, t, i); c.restore(); } });
  tag(TX.o2, 540, 400, pop(t, T.oss - .2, .45), false, 40); tag(TX.bact, 540, 1400, pop(t, T.bat - .2, .45), false, 40); }
function shYeast(t) { bgPaper(t, .1); tankS(540, 900, 1.1, pop(t, S.yeast + .05, .5), t, { fill: '#e8d890', level: 70, bubbles: 1 });
  for (let i = 0; i < 5; i++) { const x = 380 + i * 80, y = 980 + Math.sin(t * 2 + i) * 20; if (pop(t, T.lie - .5 + i * .1, .4) > 0) yeast(x, y, 30, { rot: Math.sin(t + i) * .3 }); const ph = (t * .5 + i / 5) % 1; if (t > T.fer - .5) { c.save(); c.globalAlpha = (1 - ph) * seg(t, T.fer - .5, T.fer); txt('SO₂', x + 20, y - 60 - ph * 160, 30, { w: 800, col: '#b8862b' }); c.restore(); } }
  tag(TX.yeast, 540, 400, pop(t, T.lie - .3, .45), true, 46); }
function shAll(t) { bgPaper(t, .1); const cols = [['#2a3a2a', '#7a1428'], ['#9fb87a', '#5f8a3a'], ['#3a2a1a', '#b8862b'], ['#1f2e22', '#3a5a8a']];
  cols.forEach(([g, cap], i) => { const x = 180 + i * 240, k = pop(t, T.tut - .5 + i * .12, .45); bottleB(x, 900, .7, k, { glass: g, capsule: cap }); if (k > 0) { c.save(); c.translate(x, 640); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, i === 3 ? 38 : 50, { bg: '#fbe9a8' }); txt('SO₂', 0, 4, i === 3 ? 24 : 30, { w: 800, col: K.ink }); c.restore(); } });
  tag(TX.all, 540, 420, pop(t, T.tut - .3, .45), true, 48); tag(TX.nosulf, 720, 1200, pop(t, T.agg - .5, .45), false, 34); arrowLine(860, 1150, 900, 1060, seg(t, T.agg - .4, T.agg), K.wine, 6); }
function shLabel(t) { bgPaper(t, .1); const base = 1250, k = seg(t, T.die - .5, T.obb); c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(150, base); c.lineTo(930, base); c.stroke();
  const ty = base - 300; if (k > 0) { c.save(); c.setLineDash([22, 16]); c.strokeStyle = '#c0302a'; c.lineWidth = 6; c.beginPath(); c.moveTo(150, ty); c.lineTo(930 * Math.min(1, k * 2) + 150 * (1 - Math.min(1, k * 2)), ty); c.stroke(); c.restore(); }
  tag(TX.ten, 300, ty - 50, pop(t, T.die - .3, .45), true, 40); bar(720, base, 160, 520 * seg(t, T.die, T.obb), 1, '#e8c060'); stamp(TX.must, 720, 560, pop(t, T.obb - .4, .4), -.06); tag(TX.eu, 540, 380, pop(t, T.eur - .2, .45), false, 42); }
function shLimits(t) { bgPaper(t, .1); const base = 1260; c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(120, base); c.lineTo(960, base); c.stroke();
  bar(300, base, 170, 360, seg(t, T.ros - .6, T.ros + .3), RD[0], TX.red, TX.r150); bar(560, base, 170, 480, seg(t, T.due - .6, T.due + .3), '#e8d070', TX.wr, TX.w200);
  if (t >= S.sweet - .05) bar(820, base, 170, 700, seg(t, T.dol - .4, T.alt), '#c8902a', TX.sweet, TX.more); tag(TX.max, 540, 380, pop(t, S.limits + .1, .45), true, 44); }
function shApricot(t) { bgPaper(t, .1); const base = 1260; c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(120, base); c.lineTo(960, base); c.stroke();
  bar(220, base, 120, 72, 1, RD[0], TX.red2, ''); bar(380, base, 120, 96, 1, '#e8d070', TX.white2, ''); const ak = seg(t, T.dum - .6, T.dum + .6); bar(700, base, 220, 900, ak, '#e08a2a', '', '');
  if (ak > .9) { c.fillStyle = '#e08a2a'; c.beginPath(); c.moveTo(590, 360); c.lineTo(810, 360); c.lineTo(790, 330); c.lineTo(610, 330); c.closePath(); c.fill(); } apricot(700, 1120, .8, pop(t, T.alb - .3, .45));
  tag(TX.apr2000, 700, 300, pop(t, T.dum - .2, .45), true, 44); tag(TX.apr, 700, 1330, pop(t, T.alb - .1, .45), false, 38); }
function shWho(t) { bgPaper(t, .1); person(540, 900, 1.4, pop(t, S.who + .05, .5)); infoDot(720, 640, 64, pop(t, T.sen - .4, .45)); tag(TX.who, 540, 1250, pop(t, T.asm - .5, .45), true, 40); }
function shHead(t) { bgPaper(t, .1); headSide(480, 900, 1.5, pop(t, S.head + .05, .5)); qmark(760, 560, 70, pop(t, T.mal - .3, .4));
  tag(TX.myth, 540, 1300, pop(t, T.cen - .7, .45), true, 42); tag(TX.src, 540, 1390, pop(t, T.euf - .2, .45), false, 32); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a12'); g.addColorStop(1, '#5a1424'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  shield(540, 1200, .95, 1, t); bottleB(540, 1220, .75, 1, { glass: '#2a3a2a', capsule: '#b8862b' }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.what - .05, shWhat, 0, 1], [S.why - .05, shWhy, 0, 1], [S.yeast - .05, shYeast, 0, 1], [S.all - .05, shAll, 0, 1], [S.label - .05, shLabel, 0, 1],
  [S.limits - .05, shLimits, 0, 1], [S.apricot - .05, shApricot, 0, 1], [S.who - .05, shWho, 0, 1], [S.head - .05, shHead, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
