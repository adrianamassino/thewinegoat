/* Reel "Nebbiolo: the grape named after the fog" (Dec 2026) — uses kit.js, uses art.js. Barolo is called the king of wines; its grape,
   Nebbiolo, takes its name from nebbia (fog): perhaps the autumn fogs over the Langhe at harvest time, perhaps the bloom (pruina) that veils
   the berries; it buds early and ripens late (often picked in October); home is Piedmont: in the Langhe near Alba, Barolo and Barbaresco;
   the vineyard landscape of Langhe-Roero and Monferrato is a UNESCO World Heritage site (2014); in northern Piedmont it is called Spanna,
   in Valtellina Chiavennasca; pale colour but very high tannin and acidity; rose, cherry, tar; Barolo ages at least 38 months before release
   and can live for decades. Facts: WSET Level 3 (Nebbiolo, Piedmont), Barolo DOCG rules, UNESCO.
   Footage: hills in a sea of fog at sunrise (hook), misty green hills (the last words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'name', 'bloom', 'late', 'where', 'unesco', 'names', 'color', 'power', 'aroma', 'age', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/nebbiolomap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.NEBBIOLOMAP); };
const T = {
  bar: wordT(LI('hook'), 'barolo', .1), king: wordT(LI('hook'), 're', .7), h2: LNt('hook', 1), fog: wordT(LI('hook', 1), 'nebbia', .95),
  neb: wordT(LI('name'), 'nebbiolo', .05), aut: wordT(LI('name'), 'nebbie', .45), lan: wordT(LI('name'), 'langhe', .7), har: wordT(LI('name'), 'vendemmia', .95),
  pru: wordT(LI('bloom'), 'pruina', .3), veil: wordT(LI('bloom'), 'velo', .5), nbl: wordT(LI('bloom'), 'nebbiolina', .95),
  bud: wordT(LI('late'), 'germoglia', .05), tardi: wordT(LI('late'), 'tardi', .35), oct: wordT(LI('late'), 'ottobre', .7),
  pie: wordT(LI('where'), 'piemonte', .2), lan2: wordT(LI('where'), 'langhe', .4), alba: wordT(LI('where'), 'alba', .55), bl: wordT(LI('where'), 'barolo', .8), bb: wordT(LI('where'), 'barbaresco', .95),
  une: wordT(LI('unesco'), 'patrimonio', .6),
  spa: wordT(LI('names'), 'spanna', .4), val: wordT(LI('names'), 'valtellina', .65), chi: wordT(LI('names'), 'chiavennasca', .95),
  pale: wordT(LI('color'), 'chiaro', .7), tr: wordT(LI('color'), 'trasparente', .95),
  tan: wordT(LI('power'), 'tannini', .25), aci: wordT(LI('power'), 'acidità', .55), hi: wordT(LI('power'), 'altissimi', .95),
  rose: wordT(LI('aroma'), 'rosa', .35), cher: wordT(LI('aroma'), 'ciliegia', .6), tar: wordT(LI('aroma'), 'catrame', .95),
  tre: wordT(LI('age'), 'tre', .45), dec: wordT(LI('age'), 'decenni', .95),
  pot: wordT(LI('pay'), 'potente', .55),
};
const NB = ['rgba(196,92,82,.62)', 'rgba(150,48,52,.7)'];   // Nebbiolo in the glass: pale, garnet
/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.55);   // footage: hills in a sea of fog at sunrise
  const q = 1 - seg(t, T.h2 - .55, T.h2 - .2), f = io(seg(t, T.h2 - .3, T.fog));
  if (q > 0) title2(TX.t1, TX.t2, 420, pop(t, .15, .5) * q, true, 112);
  if (q <= 0) title2(TX.n1, TX.n2, 420, pop(t, T.h2 - .15, .5), true, 112);
  const ck = pop(t, T.king - .35, .5); if (ck > 0) { c.save(); c.globalAlpha = 1 - f; crown(540, 880, 1.25, ck, t); c.restore(); }
  c.save(); c.globalAlpha = 1 - f; tag(TX.barolo, 540, 1110, pop(t, T.bar - .15, .45), true, 52); c.restore();
  fogBands(t, 780, 1350, f); }
function shName(t) { hills(t, { drift: 1 }); const fk = io(seg(t, T.aut - .5, T.aut + .4));
  fogBands(t, 860, 1300, .35 + .65 * fk);
  tag(TX.langhe, 540, 450, pop(t, T.lan - .2, .45), true, 54); tag(TX.autumn, 540, 560, pop(t, T.aut - .1, .45), false, 40);
  const hk = pop(t, T.har - .3, .45); if (hk > 0) { c.save(); c.translate(540, 1260); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05)); grapes(0, 0, .9, GR.black, Math.sin(t * 1.4) * .04, 5); c.restore(); tag(TX.harvest, 540, 1440, hk, true, 40); } }
function shBloom(t) { bgPaper(t, .1); const bk = io(seg(t, T.pru - .5, T.veil + .3)), mk = pop(t, T.pru - .2, .5);
  bloomBerry(540, 900, 280, bk);
  if (mk > 0) { c.save(); c.translate(700, 760); c.scale(Math.min(mk, 1.05), Math.min(mk, 1.05)); c.strokeStyle = K.ink; c.lineWidth = 18; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke(); c.strokeStyle = K.gold; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke();
    c.strokeStyle = K.ink; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(108, 108); c.lineTo(220, 220); c.stroke(); c.restore(); }
  fogBands(t, 760, 1060, .55 * seg(t, T.nbl - .6, T.nbl + .2));
  tag(TX.bloom, 540, 450, pop(t, T.pru - .15, .45), true, 54); tag(TX.veil, 540, 1300, pop(t, T.veil - .15, .45), false, 44); }
function shLate(t) { bgPaper(t, .1); const a = S.late, x0 = 150, x1 = 930, y = 1010, M = [2, 3, 4, 5, 6, 7, 8, 9], sk = io(seg(t, a + .05, a + .9));
  c.save(); c.globalAlpha = sk; c.strokeStyle = 'rgba(122,83,32,.4)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.restore();
  M.forEach((m, i) => { const x = lerp(x0, x1, i / 7), k = pop(t, a + .1 + i * .06, .35); if (k <= 0) return; const hot = m === 9 && t >= T.oct - .2;
    c.save(); c.translate(x, y + 70); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); rr(-48, -26, 96, 52, 26); c.fillStyle = hot ? K.wine : K.foam; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    fitTxt(monthName(m), 0, 2, 30, 84, { w: 800, col: hot ? K.foam : K.bronze }); c.restore(); c.fillStyle = K.bronze; c.beginPath(); c.arc(x, y, 9 * Math.min(k, 1), 0, 7); c.fill(); });
  const ak = io(seg(t, T.bud + .2, T.tardi + .2)); if (ak > 0) arrowLine(x0 + 30, y - 40, lerp(x0 + 30, x1 - 30, ak), y - 40, 1, K.gold, 8);
  const bk = pop(t, T.bud - .2, .45); if (bk > 0) { c.save(); c.translate(x0, y - 150); c.scale(Math.min(bk, 1.05) * 1.3, Math.min(bk, 1.05) * 1.3); budIcon(0, 0, 1); c.restore(); }
  const gk = pop(t, T.tardi - .25, .45); if (gk > 0) { c.save(); c.translate(x1, y - 200); c.scale(Math.min(gk, 1.05) * .85, Math.min(gk, 1.05) * .85); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); }
  tag(TX.early, 300, 640, bk, false, 40); tag(TX.late, 780, 640, gk, true, 40); tag(TX.october, x1 - 60, 1200, pop(t, T.oct - .2, .45), true, 40); }
function pieMap(t, s, cx, cy, hl) { const M = NM.pie;
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ["ITA:Valle d'Aosta", null, 'rgba(138,106,58,.45)', 2], ['ITA:Lombardia', hl === 'lom' ? '#f3e6c8' : null, 'rgba(138,106,58,.5)', 2],
    ['ITA:Liguria', null, 'rgba(138,106,58,.45)', 2], ['ITA:Emilia-Romagna', null, 'rgba(138,106,58,.45)', 2], ['ITA:Piemonte', '#f8edd2', '#8a6a3a', 5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Po, 1, s, 5); riverLine(M.riv.Tanaro, 1, s, 4); c.restore(); }
function shWhere(t) { sea(false); if (!NM) return; const sw = io(seg(t, T.alba - .45, T.alba + .1));
  if (sw < 1) { const s = 1.0, cx = 500, cy = 560; pieMap(t, s, cx, cy);
    const lk = pop(t, T.lan2 - .2, .45); if (lk > 0) { c.save(); c.globalAlpha = Math.min(1, lk); drawMap(NM.pie, s, cx, cy, [['langhe', 'rgba(140,42,79,.4)', K.wine, 4, 14]]); c.restore(); }
    const [tx, ty] = mapAt(NM.pie, 'torino', s, cx, cy); c.fillStyle = K.ink; c.beginPath(); c.arc(tx, ty, 9, 0, 7); c.fill(); txt('Torino', tx + 18, ty - 4, 32, { al: 'left', w: 800, col: K.ink });
    const [ax, ay] = mapAt(NM.pie, 'alba', s, cx, cy); tag(TX.langhe, ax + 40, ay + 120, lk, true, 40);
    tag(TX.piemonte, 540, 450, pop(t, T.pie - .2, .45), true, 54); }
  if (sw > 0) { c.save(); c.globalAlpha = sw; sea(false); const M = NM.lan, s = 1.02, cx = 500, cy = 470;
    drawMap(M, s, cx, cy, [['ITA', '#f6e9cb', '#b49a6c', 2]]); c.save(); cam(cx, cy, s); riverLine(M.riv.Tanaro, 1, s, 7); c.restore();
    [['barolo', T.bl, TX.barolo], ['barbaresco', T.bb, TX.barbaresco]].forEach(([z, at, lab]) => { const k = pop(t, at - .25, .45); if (k <= 0) return; c.save(); c.globalAlpha = sw * Math.min(1, k); drawMap(M, s, cx, cy, [[z, 'rgba(140,42,79,.45)', K.wine, 5, 16]]); c.restore();
      const [x, y] = mapAt(M, z, s, cx, cy); tag(lab, x + (z === 'barolo' ? -10 : 60), y + (z === 'barolo' ? 150 : -120), k, true, 46); });
    const [ax, ay] = mapAt(M, 'alba', s, cx, cy); c.fillStyle = K.ink; c.beginPath(); c.arc(ax, ay, 12, 0, 7); c.fill(); txt(TX.alba, ax + 22, ay + 2, 40, { al: 'left', w: 800, col: K.ink });
    tag(TX.langhe, 540, 450, 1, true, 54); c.restore(); }
  vignette(); }
function shUnesco(t) { hills(t, { sky: ['#a9cbe0', '#f3ead8'], drift: 1 }); sun(870, 330, 60, t);
  const k = pop(t, T.une - .4, .5); laurel(540, 600, .9, k); tag(TX.unesco, 540, 600, k, true, 46); }
function shNames(t) { sea(false); if (!NM) return; const M = NM.pie, s = 1.0, cx = 560, cy = 440; pieMap(t, s, cx, cy, 'lom');
  drawMap(M, s, cx, cy, [['langhe', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.6)', 3]]);
  const [ax, ay] = mapAt(M, 'alba', s, cx, cy); tag(TX.nebbiolo, ax, ay + 110, 1, false, 36);
  const sk = pop(t, T.spa - .3, .45); if (sk > 0) { c.save(); c.globalAlpha = Math.min(1, sk); drawMap(M, s, cx, cy, [['altop', 'rgba(140,42,79,.45)', K.wine, 4, 14]]); c.restore(); }
  const [gx, gy] = mapAt(M, 'gattinara', s, cx, cy); pin(gx, gy, sk); tag(TX.spanna, gx, gy - 120, sk, true, 46); tag(TX.north, gx, gy + 70, pop(t, T.spa - .1, .45), false, 30);
  const vk = pop(t, T.val - .3, .45); if (vk > 0) { c.save(); c.globalAlpha = Math.min(1, vk); drawMap(M, s, cx, cy, [['valtellina', 'rgba(140,42,79,.45)', K.wine, 4, 14]]); c.restore(); }
  const [vx, vy] = mapAt(M, 'sondrio', s, cx, cy); tag(TX.valtellina, vx - 40, vy + 80, vk, false, 34); tag(TX.chiav, vx - 70, vy - 90, pop(t, T.chi - .3, .45), true, 44);
  vignette(); }
function shGlass(t) { bgPaper(t, .1); const gk = pop(t, S.color + .05, .45);
  c.save(); c.globalAlpha = Math.min(1, gk) * .9; for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(51,36,15,.6)'; rr(320, 690 + i * 44, 440 - (i % 3) * 60, 15, 7); c.fill(); } c.restore();
  if (gk > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, 1.22, NB[0], NB[1], .82, t); c.restore(); }
  tag(TX.pale, 540, 450, pop(t, T.pale - .2, .45), true, 44);
  rate(560, 1290, 5, pop(t, T.tan - .25, .4), TX.tannin); rate(560, 1390, 5, pop(t, T.aci - .25, .4), TX.acid);
  const hk = seg(t, T.hi - .2, T.hi + .7); sparkle(790, 1290, hk, 10, 40); sparkle(790, 1390, seg(t, T.hi - .1, T.hi + .8), 10, 40); }
function shAroma(t) { bgPaper(t, .15); glass(540, 930, .95, NB[0], NB[1], .8, t);
  [['rose', TX.rose, T.rose, 210, 700, false], ['cherry', TX.cherry, T.cher, 870, 700, false], ['tar', TX.tar, T.tar, 540, 1330, true]].forEach(([f, n, a, x, y, up]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 100, above: up })); }
function shAge(t) { bgPaper(t, .2); const a = S.age;
  hourglass(300, 820, 1.05, seg(t, a, CE.age)); barrelS(770, 850, .9, pop(t, a + .1, .5));
  tag(TX.min3, 540, 1180, pop(t, T.tre - .25, .45), true, 50); tag(TX.decades, 540, 1300, pop(t, T.dec - .3, .45), false, 46); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: misty green hills
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.pot - .3); }
SH = [[0, shHook, 1, 0], [S.name - .05, shName, 0, 1], [S.bloom - .05, shBloom, 0, 1], [S.late - .05, shLate, 0, 1], [S.where - .05, shWhere, 0, 1], [S.unesco - .05, shUnesco, 0, 1],
  [S.names - .05, shNames, 0, 1], [S.color - .05, shGlass, 0, 1], [S.power - .05, shGlass, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.age - .05, shAge, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
