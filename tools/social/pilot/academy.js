/* App reel "Goat Academy: the written part of the exam" (Dec 2026) — uses kit.js, uses art.js (and appkit.js). Real screens of The Wine Goat
   app (Exam tab, Written answers), captured with Playwright on a local copy of the site: Level 3 (101 open questions on all the exam
   topics; the answer is compared with the key points, marked part by part, with what was covered, what is missing and a full-marks model
   answer) and the Diploma (written answers unit by unit, D1–D6, with the rule: every answer at least 55%). The answer typed here is ours. */
'use strict';
kitScenes(['hook', 'l3', 'write', 'grade', 'points', 'model', 'diploma', 'rule', 'updated', 'pay', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
const AD = `tools/social/pilot/appshots/academy-${TL.lang}/`, SHOTS = ['l3_list', 'l3_full', 'l3_q', 'l3_w1', 'l3_w2', 'l3_w3', 'l3_w4', 'l3_pre', 'l3_resfull', 'l3_premodel', 'l3_model', 'd4_list', 'd4_full', 'd4_res'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['ak', 'tools/social/pilot/appkit.js'], ['meta', AD + 'meta.js'], ...SHOTS.map((k) => [k, AD + k + '.jpg'])]);
const T = {
  scr: wordT(LI('hook'), 'scritta', .25), all: wordT(LI('hook'), 'allenati', .75),
  cen: wordT(LI('l3'), 'cento', .4), ape: wordT(LI('l3'), 'aperte', .6), arg: wordT(LI('l3'), 'argomenti', .85),
  sc2: wordT(LI('write'), 'scrivi', .05), par: wordT(LI('write'), 'parte', .5), ese: wordT(LI('write'), 'allesame', .97),
  cor: wordT(LI('grade'), 'correggi', .15), con: wordT(LI('grade'), 'confronta', .4), pun: wordT(LI('grade'), 'punteggio', .8),
  ctr: wordT(LI('points'), 'centrato', .5), man: wordT(LI('points'), 'manca', .97),
  mod: wordT(LI('model'), 'modello', .5), pie: wordT(LI('model'), 'pieni', .8),
  dip: wordT(LI('diploma'), 'diploma', .25), sct: wordT(LI('diploma'), 'scritte', .75), uni: wordT(LI('diploma'), 'unità', .97),
  reg: wordT(LI('rule'), 'regola', .1), p55: wordT(LI('rule'), '55', .9),
  agg: wordT(LI('updated'), 'aggiornato', .35), ar2: wordT(LI('updated'), 'argomenti', .85),
  p2: wordT(LI('pay'), '~', .45),
};
const TP = (k, f = 'tap') => AK.meta(k)[f] || [195, 422], BX = (k, b) => ((AK.meta(k).boxes) || {})[b];
let FR = null;
function frames() { const w = S.write, tg = T.cor - .1, tm = T.mod - .35;
  return { F: [[0, 'l3_list'], [S.l3 + .1, 'l3_full', 0, 2200, S.l3 + .3, S.write - .15, null, 'l3_list'],
      [w, 'l3_q', null, null, 0, 0, 'slide'], [w + .8, 'l3_w1'], [w + 1.4, 'l3_w2'], [w + 2.0, 'l3_w3'], [S.grade - .55, 'l3_w4'], [S.grade - .1, 'l3_pre'],
      [tg + .25, 'l3_resfull', 1000, 1060, tg + .3, S.points, null, 'l3_pre'], [S.points, 'l3_resfull', 1060, 1880, S.points + .15, T.man + .1, null, 'l3_pre'],
      [S.model - .05, 'l3_premodel'], [tm + .25, 'l3_model'],
      [S.diploma, 'd4_list', null, null, 0, 0, 'slide'], [T.p55 - .45, 'd4_res', null, null, 0, 0, 'slide'],
      [S.updated, 'd4_full', 700, 2900, S.updated + .2, S.pay - .1, 'slide', 'd4_list']],
    taps: [[w + .5, ...TP('l3_w1')], [tg, ...TP('l3_pre', 'tap_next')], [tm, ...TP('l3_premodel', 'tap_next')]],
    wins: [tg + .35] }; }
function shApp(t) { if (!FR) FR = frames(); bgPaper(t, .2); if (!window.AK) return;
  const u = io(seg(t, S.l3 - .25, S.l3 + .55)), g = AK.geom(lerp(.78, 1.18, u), 540, lerp(1190, 935, u));
  if (t < S.l3 + .4) title2(TX.a1, TX.a2, 330, pop(t, .15, .5) * (1 - seg(t, S.l3 - .2, S.l3 + .2)), false, 100);
  AK.phone(t, FR.F, g, pop(t, .3, .55)); FR.taps.forEach(([t0, x, y]) => AK.tap(t, g, t0, x, y)); FR.wins.forEach((w0) => { const [x, y] = AK.at(g, 195, 330); AK.confetti(t, w0, x, y); });
  const rs = (y, a, b, t0, t1) => y - lerp(a, b, io(seg(t, t0, t1))), sc = BX('l3_resfull', 'score'), hit = BX('l3_resfull', 'hit'), miss = BX('l3_resfull', 'miss');
  if (sc && t > T.cor && t < S.points) AK.glow(t, g, T.pun - .5, S.points, [sc[0] - 10, rs(sc[1] - 18, 1000, 1060, T.cor + .2, S.points), 340, 64]);
  if (hit && t >= S.points) AK.glow(t, g, T.ctr - .45, T.man - .25, [hit[0] - 8, rs(hit[1] - 10, 1060, 1880, S.points + .15, T.man + .1), 320, 40]);
  if (miss && t >= S.points) AK.glow(t, g, T.man - .35, S.model - .05, [miss[0] - 8, rs(miss[1] - 10, 1060, 1880, S.points + .15, T.man + .1), 320, 40]);
  const un = BX('d4_full', 'units'), ru = BX('d4_full', 'rule'); if (un && t >= S.diploma) AK.glow(t, g, T.dip - .2, S.rule, un); if (ru && t >= S.rule) AK.glow(t, g, T.reg - .2, T.p55 - .45, ru);
  const bd = BX('d4_res', 'badge'), bb = bd ? [bd[0] - 6, bd[1] - 5, bd[2] + 12, bd[3] + 10] : [28, 414, 111, 31];   // the "below 55%" badge
  if (t >= T.p55 - .45 && t < S.updated) AK.glow(t, g, T.p55 - .1, S.updated, bb);
  AK.stickers(t, [[S.l3 + .4, S.write, TX.l3], [S.write + .05, S.grade, TX.write], [S.grade + .05, S.points, TX.grade], [S.points + .05, S.model, TX.points], [S.model + .05, S.diploma, TX.model],
    [S.diploma + .05, S.rule, TX.diploma], [S.rule + .05, S.updated, TX.rule], [S.updated + .05, S.pay, TX.updated]]);
  if (t > S.l3) AK.plate(t, S.l3); }
function shPay(t) { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1c1420'); gr.addColorStop(1, '#3a1a2a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 900, .4 + .4 * Math.sin(t * 2 + i), 6, 16); if (window.AK) { const g = AK.geom(.6, 540, 1190); AK.phone(t, [[0, 'l3_premodel']], g, 1); AK.confetti(t, S.pay + .3, 540, 900); }
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shApp, 0, 1], [S.pay - .05, shPay, 1, 0], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
