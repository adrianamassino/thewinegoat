/* App reel "Goat Play: wine as a game" (Dec 2026) — uses kit.js, uses art.js. Every screen is a real screen of The Wine Goat app
   (thewinegoat.com/app, Play tab), captured with Playwright on a local copy of the site, with the language of the reel, and played with
   the right answers (tools/social/pilot/appshots/gplay-<lang>/, meta.js gives the points tapped). What the voice says is what the
   screens show: the difficulty levels, the daily challenge (5 questions, 2 minutes), Guess the grape (fewer clues, more XP), Wine
   Bluff, Aroma Hunter, Label Detective, the Wine Passport (a stamp per region) and Challenge a friend (the same 6 questions). */
'use strict';
kitScenes(['hook', 'levels', 'daily', 'grape', 'bluff', 'aroma', 'label', 'pass', 'duel', 'pay', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
const AD = `tools/social/pilot/appshots/gplay-${TL.lang}/`, SHOTS = ['p_top', 'p_full', 'd_lvl', 'd_ok', 'd_ok2', 'g_q', 'g_clue', 'g_ok', 'g_ok2', 'b_q', 'b_ok', 'b_ok2', 'a_q', 'a_ok', 'a_ok2', 'l_q', 'l_ok', 'l_ok2', 'ps', 'du_pre', 'du'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['meta', AD + 'meta.js'], ...SHOTS.map((k) => [k, AD + k + '.jpg'])]);
const T = {
  dif: wordT(LI('hook'), 'difficile', .55), gio: wordT(LI('hook'), 'giocaci', .95),
  gp: wordT(LI('levels'), 'play', .2), min: wordT(LI('levels'), 'minuti', .45), fac: wordT(LI('levels'), 'facile', .75), dff: wordT(LI('levels'), 'difficile', .97),
  sfi: wordT(LI('daily'), 'sfida', .35), cin: wordT(LI('daily'), 'cinque', .6), mi2: wordT(LI('daily'), 'minuti', .97),
  ind: wordT(LI('grape'), 'indizi', .45), pun: wordT(LI('grape'), 'punti', .8),
  def: wordT(LI('bluff'), 'definizione', .3), blu: wordT(LI('bluff'), 'bluff', .97),
  uva: wordT(LI('aroma'), 'uva', .4), pro: wordT(LI('aroma'), 'profumo', .97),
  eti: wordT(LI('label'), 'unetichetta', .5), pfs: wordT(LI('label'), 'professionista', .97),
  reg: wordT(LI('pass'), 'regione', .2), tim: wordT(LI('pass'), 'timbro', .55), pas: wordT(LI('pass'), 'passaporto', .8),
  ami: wordT(LI('duel'), 'amico', .3), sei: wordT(LI('duel'), 'sei', .5), vin: wordT(LI('duel'), 'vince', .7),
  p2: wordT(LI('pay'), 'finalmente', .4),
};
const AM = () => window.APPMETA || {}, TAP = (k) => (AM()[k] && AM()[k].tap) || [195, 422], BOX = (k) => ((AM().p_full || {}).boxes || {})[k];
/* ---------- the phone ---------- */
const SW = 390, SHH = 844;   // CSS size of the captured screens (DPR 2)
function geom(s, cx, cy) { const w = 540 * s, h = w * SHH / SW, b = 22 * s; return { x: cx - w / 2, y: cy - h / 2, w, h, b, r: 64 * s }; }
function screenImg(g, key, a = 1, scroll = 0, dx = 0) { const im = IMG[key]; if (!im || a <= 0) return; const sc = im.width / SW; c.save(); c.globalAlpha *= a; rr(g.x, g.y, g.w, g.h, g.r); c.clip(); c.translate(dx, 0);
  const sy = Math.max(0, Math.min(im.height - SHH * sc, scroll * sc)); c.drawImage(im, 0, sy, im.width, SHH * sc, g.x, g.y, g.w, g.h);
  if (key === 'p_full' && IMG.p_top) { const t = IMG.p_top, ts = t.width / SW, part = (x, y, w, h) => c.drawImage(t, x * ts, y * ts, w * ts, h * ts, g.x + x * g.w / SW, g.y + y * g.h / SHH, w * g.w / SW, h * g.h / SHH);
    part(0, 771, 390, 73); part(246, 708, 130, 54); part(332, 8, 48, 48); }   // the bars that stay fixed while the page scrolls
  c.restore(); }
function phone(t, F, g, k = 1) {   // F: [[time, key, scroll0, scroll1, t0, t1]] — the screens in order, cross-fading
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,20,10,.38)'; c.shadowBlur = 70; c.shadowOffsetY = 26; c.fillStyle = '#18121a'; rr(g.x - g.b, g.y - g.b, g.w + 2 * g.b, g.h + 2 * g.b, g.r + g.b); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#2a2230'; rr(g.x - g.b * .45, g.y - g.b * .45, g.w + g.b * .9, g.h + g.b * .9, g.r + g.b * .5); c.fill();
  let i = 0; F.forEach((f, j) => { if (t >= f[0]) i = j; }); const sc = (f) => f[2] == null ? 0 : (f[3] == null ? f[2] : lerp(f[2], f[3], io(seg(t, f[4], f[5]))));
  const slide = F[i][6] === 'slide', kf = i ? seg(t, F[i][0], F[i][0] + (slide ? .34 : .14)) : 1;
  if (kf < 1 && slide) { const e = io(kf); screenImg(g, F[i - 1][1], 1, sc(F[i - 1]), -e * g.w * .35); c.save(); c.globalAlpha = .25 * e; c.fillStyle = '#000'; rr(g.x, g.y, g.w, g.h, g.r); c.fill(); c.restore(); screenImg(g, F[i][1], 1, sc(F[i]), (1 - e) * g.w); }
  else { if (kf < 1) screenImg(g, F[i - 1][1], 1, sc(F[i - 1])); screenImg(g, F[i][1], kf, sc(F[i])); } c.restore(); }
function at(g, x, y) { return [g.x + x * g.w / SW, g.y + y * g.h / SHH]; }
function tap(t, g, t0, x, y) { const u = (t - t0) / .55; if (u < -.35 || u > 1) return; const [px, py] = at(g, x, y); c.save();
  if (u < .15) { c.fillStyle = `rgba(40,20,30,${.28 * Math.min(1, (u + .35) / .3)})`; c.beginPath(); c.arc(px, py, 34 * g.w / 540, 0, 7); c.fill(); }
  if (u > 0) { c.strokeStyle = `rgba(233,201,121,${.95 * (1 - u)})`; c.lineWidth = 8 * g.w / 540; c.beginPath(); c.arc(px, py, (26 + 60 * u) * g.w / 540, 0, 7); c.stroke(); } c.restore(); }
function glow(t, g, t0, t1, b) { const k = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1)); if (k <= 0 || !b) return; const [x0, y0] = at(g, b[0] - 6, b[1] - 6), [x1, y1] = at(g, b[0] + b[2] + 6, b[1] + b[3] + 6);
  c.save(); c.strokeStyle = `rgba(233,201,121,${k * (.75 + .25 * Math.sin(t * 6))})`; c.lineWidth = 7 * g.w / 540; c.shadowColor = 'rgba(233,201,121,.8)'; c.shadowBlur = 18; rr(x0, y0, x1 - x0, y1 - y0, 18 * g.w / 540); c.stroke(); c.restore(); }
function sticker(s, y, k, rot = -.03) { if (k <= 0 || !s) return; c.save(); c.translate(540, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.font = '800 50px "DM Sans"'; const w = Math.min(860, c.measureText(s).width + 80), h = 92;
  c.shadowColor = 'rgba(60,20,30,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = K.wine; rr(-w / 2, -h / 2, w, h, h / 2); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 4; rr(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, h / 2 - 6); c.stroke();
  fitTxt(s, 0, 4, 50, w - 70, { w: 800, col: K.foam }); c.restore(); }
function confetti(t, t0, x, y) { const u = t - t0; if (u < 0 || u > 1.4) return; const C = [K.goldL, '#7ab04a', K.wineL, '#5aa0c0']; c.save();
  for (let i = 0; i < 26; i++) { const a = rnd(i) * 6.28, v = 260 + rnd(i + 3) * 380, xx = x + Math.cos(a) * v * u, yy = y + Math.sin(a) * v * u + 420 * u * u; c.globalAlpha = Math.max(0, 1 - u / 1.4); c.fillStyle = C[i % 4]; c.save(); c.translate(xx, yy); c.rotate(u * 8 + i); c.fillRect(-9, -5, 18, 10); c.restore(); } c.restore(); }
/* ---------- the timeline of screens ---------- */
function frames() { const tD = S.daily + .95, tg = T.pun - .55, tb = T.blu - .7, ta = T.pro - .7, tl = T.pfs - .7, tdu = T.ami - .1;
  return { F: [[0, 'p_top'], [S.levels + .05, 'p_full', 0, 130, T.fac + .2, S.daily - .1], [S.daily, 'p_full', 130, 555, S.daily, S.daily + .7], [tD + .2, 'd_lvl', null, null, 0, 0, 'slide'], [T.mi2 - .45, 'd_ok'], [T.mi2 + .25, 'd_ok2'],
      [S.grape, 'g_q', null, null, 0, 0, 'slide'], [T.ind + .1, 'g_clue'], [tg + .2, 'g_ok'], [tg + .9, 'g_ok2'], [S.bluff, 'b_q', null, null, 0, 0, 'slide'], [tb + .2, 'b_ok'], [tb + .9, 'b_ok2'], [S.aroma, 'a_q', null, null, 0, 0, 'slide'], [ta + .2, 'a_ok'], [ta + .9, 'a_ok2'],
      [S.label, 'l_q', null, null, 0, 0, 'slide'], [tl + .2, 'l_ok'], [tl + .9, 'l_ok2'], [S.pass, 'ps', null, null, 0, 0, 'slide'], [S.duel, 'du_pre', null, null, 0, 0, 'slide'], [tdu + .2, 'du', null, null, 0, 0, 'slide']],
    taps: [[tD, ...TAP('d_lvl')], [T.mi2 - .65, ...TAP('d_ok')], [T.ind - .1, ...TAP('g_clue')], [tg, ...TAP('g_ok')], [tb, ...TAP('b_ok')], [ta, ...TAP('a_ok')], [tl, ...TAP('l_ok')], [tdu, ...TAP('du')]],
    wins: [T.mi2 - .45, tg + .2, tb + .2, ta + .2, tl + .2] }; }
let FR = null;
function shApp(t) { if (!FR) FR = frames(); bgPaper(t, .2);
  const u = io(seg(t, S.levels - .25, S.levels + .55)), s = lerp(.78, 1.18, u), cy = lerp(1190, 935, u), g = geom(s, 540, cy);
  if (t < S.levels + .4) title2(TX.a1, TX.a2, 330, pop(t, .15, .5) * (1 - seg(t, S.levels - .2, S.levels + .2)), false, 104);
  phone(t, FR.F, g, pop(t, .3, .55));
  const sc = (y) => y - (t < S.daily ? lerp(0, 130, io(seg(t, T.fac + .2, S.daily - .1))) : lerp(130, 555, io(seg(t, S.daily, S.daily + .7))));
  const chips = BOX('chips'); if (chips && t < S.daily) glow(t, g, T.fac - .2, S.daily, [chips[0], sc(chips[1]), chips[2], chips[3]]);
  FR.taps.forEach(([t0, x, y]) => tap(t, g, t0, x, y)); FR.wins.forEach((w) => { const [x, y] = at(g, 195, 300); confetti(t, w, x, y); });
  if (t >= S.pass) glow(t, g, T.tim - .3, S.duel - .05, [16, 250, 358, 520]);
  const st = [[S.levels + .4, S.daily, TX.lv], [S.daily + .1, S.grape, TX.daily], [S.grape + .05, S.bluff, TX.grape], [S.bluff + .05, S.aroma, TX.bluff], [S.aroma + .05, S.label, TX.aroma], [S.label + .05, S.pass, TX.label], [S.pass + .05, S.duel, TX.pass], [S.duel + .05, S.pay, TX.duel]];
  st.forEach(([a, b, s2]) => { if (t >= a - .05 && t < b) sticker(s2, 250, pop(t, a, .45) * (1 - seg(t, b - .25, b))); });
  if (t > S.levels) { c.save(); c.globalAlpha = .9 * seg(t, S.levels, S.levels + .4); c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); } }
function shPay(t) { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1c1420'); gr.addColorStop(1, '#3a1a2a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 900, .4 + .4 * Math.sin(t * 2 + i), 6, 16); const g = geom(.6, 540, 1190); phone(t, [[0, 'g_ok2']], g, 1); confetti(t, S.pay + .3, 540, 900);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shApp, 0, 1], [S.pay - .05, shPay, 1, 0], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
