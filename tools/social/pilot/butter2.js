/* Reel "why do some white wines taste of butter?" in the "Goat explains" look (Dec 2026) — uses gx.js.
   Malolactic conversion (facts: app/l2, plus the names of the two acids and of diacetyl): after the alcoholic fermentation,
   bacteria turn sharp malic acid (green apples) into softer lactic acid (milk) and make diacetyl, the molecule that gives
   butter its smell; it nearly always happens in reds, where it is barely noticed; in whites it is a choice: classic for
   Chardonnay, from Burgundy to California, usually avoided for Riesling and Sauvignon Blanc, to keep them fresh and fruity.
   The goats host it: the detective (hook, the molecule), the reader (the science and its name), the taster with a red and
   with a white glass, the traveller (Chardonnay), the one lounging in a glass (the fresh whites), the one on the barrel
   (the cellar). On this white-wine topic their glasses and grapes are the white-wine versions (assets/goats-hd/*-white.webp).
   Footage (cut in GitHub Actions, never committed): butter melting in a pan (hook), white grapes on the vine (Chardonnay).
   The first frame already shows the whole question (no fade from black: Instagram takes it as the cover when none is sent);
   draw(-1) is the cover picture. Words light up as they are said: tools/social/pilot/wordtimes.py puts their times in the timeline. */
'use strict';
(() => {
const { P, TAU, ez, st, spr, T, TW, fit, rise, slam, pill, ringDisc, sparks, star, sprite, idle, hopIn, hop } = GX, sin = Math.sin;
const CO = ['hook', 'hook2', 'malo', 'name', 'diac', 'reds', 'whites', 'chard', 'fresh', 'pay', 'ask', 'end'];
CO.forEach((s) => { if (!(s in S)) S[s] = 1e5; }); GX.CO = CO; GX.noCaps = ['hook', 'hook2', 'name', 'pay', 'ask:0', 'end'];   // there the words are the picture itself
const HD = 'tools/social/assets/goats-hd/';
gxLoad([['logo', 'img/logo-emblem.webp']].concat(TL.dbg ? Object.entries(TL.dbg).map(([k, v]) => ['dbg_' + k, v]) : []),
  [['det', HD + 'detective-white.webp'], ['winkR', HD + 'winking-red.webp'], ['winkW', HD + 'winking-white.webp'], ['read', HD + 'reader-white.webp'], ['trav', HD + 'traveller.webp'],
    ['barrel', HD + 'barrel-white.webp'], ['cool', HD + 'cool-white.webp'], ['leap', HD + 'leaping.webp'], ['laptop', HD + 'laptop.webp'], ['trophy', HD + 'trophy.webp']]);

/* ---------- when the words are said ---------- */
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
const wtimes = (l) => l.w || (l.w = (() => { const wt = l.text.split(' ').map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0); let acc = 0; return wt.map((q) => { const s = acc; acc += q; return l.t + s / tot * l.d; }); })());
function wordT(scene, word, n = 0) { const l = LN(scene, n); if (!l) return 1e5; const i = l.text.split(' ').findIndex((w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === word); return i < 0 ? l.t + .5 * l.d : wtimes(l)[i]; }
const W_ = {
  white: wordT('hook', 'white'), taste: wordT('hook', 'taste'), butter: wordT('hook', 'butter'),
  nobody: S.hook2, its: wordT('hook2', 'its'), bact: wordT('hook2', 'bacteria'),
  sharp: wordT('malo', 'sharp'), malic: wordT('malo', 'malic'), into: wordT('malo', 'into'), soft: wordT('malo', 'softer'), lactic: wordT('malo', 'lactic'),
  mlf: wordT('name', 'malolactic'), conv: wordT('name', 'conversion'),
  diac: wordT('diac', 'diacetyl'), smell: wordT('diac', 'butter'),
  almost: wordT('reds', 'nearly'), barely: wordT('reds', 'barely'), choice: wordT('whites', 'choice'),
  chard: wordT('chard', 'chardonnay'), burg: wordT('chard', 'burgundy'), cal: wordT('chard', 'california'),
  and: wordT('fresh', 'and'), skip: wordT('fresh', 'skip'), fresh: wordT('fresh', 'fresh'), fruity: wordT('fresh', 'fruity'),
  grape: wordT('pay', 'grape'), its2: wordT('pay', 'its'), made: wordT('pay', 'made'), cellar: wordT('pay', 'cellar'), know: wordT('ask', 'know'),
};

/* ---------- small helpers ---------- */
const LIGHT = { col: '#fff8ee', sh: 'rgba(10,3,6,.7)' };
const beat = (t, t0, amt = .06, d = .42) => { const k = st(t, t0, d); return k <= 0 || k >= 1 ? 1 : 1 + sin(k * 3.1416) * amt; };   // a line swells once when it is said
function tLine(s, x, y, size, o = {}, z = 1) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(z, z); T(s, 0, 0, fit(s, size, o.max || 960, o), o); c.restore(); }
const pillW = (s, size) => { GX.font(size, { sans: true, w: 800 }); return c.measureText(s).width + size * 1.3; };
const pillL = (s, x, y, k, o) => { const w = pillW(s, o.size); pill(s, x + w / 2, y, k, o); return x + w + 18; };   // a pill that starts at x; returns where the next one starts
/* the footage of a scene shows through the transparent page; in a local preview a still stands in for it */
function footage(key) { const im = IMG['dbg_' + key]; if (im) { const s = Math.max(W / im.width, H / im.height); c.drawImage(im, (W - im.width * s) / 2, (H - im.height * s) / 2, im.width * s, im.height * s); } }

/* ---------- the goat speaks: the words being said, in its speech bubble ----------
   (x, y) = where the bubble is pinned: o.ax 'l' | 'c' | 'r', o.ay 'm' | 'b' | 't'; o.w = widest line; o.tail 'left' | 'down' | 'none'.
   A bubble holds up to two lines and ends at a comma or a full stop; the word being said is wine red on a gold stroke. */
const SAY = {};
function sayLayout(l, li, wMax, size, maxLines) { const key = [li, wMax, size, maxLines].join('/'); if (SAY[key]) return SAY[key];
  GX.font(size, { sans: true, w: 800 }); const words = l.text.split(' '), ws = words.map((w) => c.measureText(w).width), gap = size * .27, chunks = [];
  const wrap = (ix) => { const lines = [[]]; let lw = 0; ix.forEach((i) => { const cur = lines[lines.length - 1]; if (cur.length && lw + gap + ws[i] > wMax) { lines.push([i]); lw = ws[i]; } else { lw += (cur.length ? gap : 0) + ws[i]; cur.push(i); } }); return lines; };
  const even = (ix) => { const n = Math.ceil(wrap(ix).length / maxLines);                     // a run of words too long for one bubble is cut into parts of about the same length
    if (n <= 1) { chunks.push(wrap(ix)); return; } const tot = ix.reduce((a, i) => a + ws[i], 0); let part = [], acc = 0, k = 1;
    ix.forEach((i, j) => { part.push(i); acc += ws[i]; if (k < n && j < ix.length - 1 && acc + ws[ix[j + 1]] / 2 > tot * k / n) { chunks.push(wrap(part)); part = []; k++; } }); if (part.length) chunks.push(wrap(part)); };
  if (l.br) { let i0 = 0; l.br.concat([words.length]).forEach((n) => { const ix = words.slice(i0, i0 + n).map((_, j) => i0 + j); if (ix.length) even(ix); i0 += n; }); }   // bubbles cut by hand in the script (line.br = words per bubble)
  else { let ph = []; const phrases = []; words.forEach((w, i) => { ph.push(i); if (/[,:.?!]$/.test(w)) { phrases.push(ph); ph = []; } }); if (ph.length) phrases.push(ph); phrases.forEach(even); }   // otherwise at commas and full stops
  return (SAY[key] = { words, ws, gap, chunks }); }
function say(t, x, y, o = {}) {
  const li = TL.lines.findIndex((q) => t >= q.t - .04 && t < q.t + q.d + .22); if (li < 0) return; const l = TL.lines[li], nth = TL.lines.filter((q) => q.scene === l.scene).indexOf(l);
  if (GX.noCaps.includes(l.scene) || GX.noCaps.includes(l.scene + ':' + nth)) return;
  const size = o.size || 54, L = sayLayout(l, li, o.w || 420, size, o.lines || 2), stt = wtimes(l); let act = 0; stt.forEach((s, i) => { if (t >= s) act = i; });
  const ch = L.chunks.find((g) => g.some((ln) => ln.includes(act))), k = spr(t, stt[ch[0][0]] - .05, .3), lh = size * 1.26;
  const lws = ch.map((ln) => ln.reduce((a, i) => a + L.ws[i], 0) + L.gap * (ln.length - 1)), pw = Math.max(...lws) + 84, ph = ch.length * lh + 54;
  const bx = o.ax === 'c' ? -pw / 2 : o.ax === 'r' ? -pw : 0, by = o.ay === 'b' ? -ph : o.ay === 't' ? 0 : -ph / 2, tail = o.tail || 'left';
  c.save(); c.translate(x, y); const z = .88 + .12 * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = Math.min(1, k * 2.5);
  c.shadowColor = 'rgba(20,6,10,.4)'; c.shadowBlur = 34; c.shadowOffsetY = 12; c.fillStyle = '#fffdf9'; rr(bx, by, pw, ph, Math.min(46, ph / 2)); c.fill(); c.beginPath();
  if (tail === 'left') { const ty = by + ph / 2; c.moveTo(bx + 8, ty - 24); c.lineTo(bx - 44, ty + 4); c.lineTo(bx + 8, ty + 24); c.closePath(); c.fill(); }
  else if (tail === 'down') { const tx = bx + pw / 2; c.moveTo(tx - 30, by + ph - 8); c.lineTo(tx + 6, by + ph + 46); c.lineTo(tx + 30, by + ph - 8); c.closePath(); c.fill(); }
  c.shadowColor = 'transparent';
  ch.forEach((ln, r) => { let xx = bx + (pw - lws[r]) / 2; const yy = by + 27 + lh * r + size * .9;
    ln.forEach((i) => { const on = i === act; if (on) { c.fillStyle = P.gold2; rr(xx - 8, yy + 9, L.ws[i] + 16, 14, 7); c.fill(); }
      T(L.words[i], xx, yy, size, { sans: true, w: 800, al: 'left', col: on ? P.wine : i < act ? P.plum : 'rgba(62,15,34,.4)' }); xx += L.ws[i] + L.gap; }); });
  c.restore();
}

/* ---------- 1. the hook: butter melting in a pan, the question, the detective ---------- */
const DET = { x: 470, y: 1650, h: 780 };
const lensAt = (g) => { const sp = GX.SPR.det, w = sp ? sp.w * g.h / sp.h : g.h * .884; return [g.x - w / 2 + w * .738, g.y - g.h * .662]; };   // the centre of the magnifying glass on screen
const BACT = [[214, 348, 1, 4], [884, 356, -1, 3], [150, 838, 1, 3], [936, 846, -1, 4], [566, 322, 1, 3]];
function sHook(t) {
  footage('hook'); GX.shade(0, 1000, .9, 0); GX.shade(1080, H, 0, .9);
  const kOut = st(t, S.hook2 - .36, .26);
  if (kOut < 1) { const z0 = lerp(1.06, 1, ez.outQ(st(t, 0, .7)));                          // the whole question from the first frame; each line swells as it is said
    c.save(); c.globalAlpha = 1 - kOut; c.translate(540, 620 - kOut * 90); c.scale(z0, z0); c.translate(-540, -620);
    tLine(TX.q1, 540, 400, 88, LIGHT, beat(t, S.hook + .03)); tLine(TX.q2, 540, 522, 130, LIGHT, beat(t, W_.white)); tLine(TX.q3, 540, 622, 88, LIGHT, beat(t, W_.taste));
    tLine(TX.q4, 540, 822, 226, { it: true, col: P.gold2, sh: 'rgba(10,3,6,.75)', sb: 34, rot: -.045 }, beat(t, W_.butter, .13, .5)); c.restore();
    sparks(540, 740, st(t, W_.butter + .08, .7), 12, 250); }
  if (t >= S.hook2 - .1) {
    const kb = st(t, W_.its - .22, .2), ks = spr(t, W_.nobody - .06, .5) * (1 - kb);
    if (ks > .02) { c.save(); c.translate(540, 510); c.rotate(-.1 + (1 - Math.min(1, ks)) * .5); c.scale(ks, ks); ringDisc(0, 0, 215, 1, { ring: P.wine, lw: 16 }); GA.butter(-18, 8, .74, { shadow: false });     // "nobody adds butter": the stamp
      c.strokeStyle = P.wine; c.lineWidth = 28; c.lineCap = 'round'; c.beginPath(); c.moveTo(-138, -138); c.lineTo(138, 138); c.stroke(); c.restore(); pill(TX.no, 540, 782, ks, { size: 54, rot: -.03 }); }
    if (kb > 0) {                                                                         // "the work of bacteria": they swim in around the word
      rise(TX.work, 540, 470, 84, st(t, W_.its - .06, .35), LIGHT); slam(TX.bact, 540, 672, 208, st(t, W_.bact - .08, .5), { it: true, col: P.gold2, rot: -.03, sh: 'rgba(10,3,6,.75)', sb: 34 });
      BACT.forEach(([x, y, dir, n], i) => { const kk = spr(t, W_.bact - .02 + i * .07, .55); if (kk <= 0) return; const from = (1 - Math.min(1, kk)) * 300 * -dir;
        GA.bact(x + from + sin(t * 2 + i) * 14, y + Math.cos(t * 2.4 + i) * 10, 1.15 * Math.min(1, kk * 1.5), t, { n, dir, ph: i, rot: sin(t * 1.5 + i) * .2 }); }); }
  }
  const g = idle(t, 0); g.lift = hop(t, W_.butter, 40, .45) + hop(t, W_.bact, 46, .45); sprite('det', DET.x, DET.y, DET.h * lerp(1.05, 1, ez.outQ(st(t, 0, .6))), g);
  const lens = lensAt(DET), pk = st(t, W_.bact + .1, .8); if (pk > 0 && pk < 1) { c.strokeStyle = `rgba(243,213,140,${(1 - pk) * .95})`; c.lineWidth = 12; c.beginPath(); c.arc(lens[0], lens[1], 80 + pk * 110, 0, TAU); c.stroke(); }
}

/* ---------- 2. under the magnifying glass: sharp malic acid becomes softer lactic acid ---------- */
function sMalo(t) {
  GX.bgCream(t); const a = S.malo, Y = 592;
  pill(TX.after, 540, 330, spr(t, a - .05, .5), { size: 46, kind: 'cream' });
  const kd = spr(t, a + .1, .55), kd2 = spr(t, a + .22, .55), ap = spr(t, a + .2, .5), mk = spr(t, W_.lactic - .3, .5);
  if (ringDisc(262, Y, 192, kd, { rot: -.04 }) && ap > 0) { c.save(); c.translate(262, Y); c.scale(ap, ap); GA.apple(0, -6, 1.42, { rot: sin(t * 2) * .05, shadow: false }); c.restore(); }
  if (ringDisc(818, Y, 192, kd2, { rot: .04 })) { if (mk < 1 && kd2 >= 1) T('?', 818, Y + 64, 190, { it: true, col: `rgba(212,162,58,${(1 - mk) * .5})` });    // what will it become?
    if (mk > 0) { c.save(); c.translate(818, Y); c.scale(mk, mk); GA.milk(0, 150, .98, { shadow: false }); c.restore(); } }
  pill(TX.malic, 262, 832, spr(t, W_.malic - .1, .45), { size: 46 }); pill(TX.lactic, 818, 832, spr(t, W_.lactic - .1, .45), { size: 46 });
  GA.arrow(472, 462, 608, 462, ez.outQ(st(t, W_.into - .12, .6)), { bend: -34, lw: 14 });
  for (let i = 0; i < 3; i++) { const kk = st(t, a + .1 + i * .13, .8); if (kk <= 0) continue;                    // the bacteria march in, eat, and carry it across
    const go = io(st(t, W_.into - .25 + i * .1, 1.1)), x = lerp(-80, 556 + (i === 1 ? 14 : 0), ez.outQ(kk)) + go * 46 + sin(t * 3 + i * 2) * 5, y = Y - 62 + i * 62 + sin(t * 2.2 + i) * 7;
    GA.bact(x, y, 1.16, t, { n: 3, ph: i * 2, munch: t > W_.malic - .1 && t < W_.into ? .5 + .5 * sin(t * 14 + i) : 0 }); }
  const kl = st(t, W_.sharp - .05, .5), kr = st(t, W_.into, .9);                                                // the taste as a line: jagged, then soft
  if (kl > 0) { c.save(); c.beginPath(); c.rect(90, 890, kr > 0 ? 438 + 452 * kr : 438 * Math.min(1, kl * 1.2), 140); c.clip(); GA.acidLine(110, 970, 958, 540, t, { amp: 36, lw: 15 }); c.restore(); }
  pill(TX.sharp, 262, 1050, spr(t, W_.sharp + .1, .45), { size: 38, kind: 'cream' }); pill(TX.soft, 818, 1050, spr(t, W_.soft, .45), { size: 38, kind: 'cream' });
  sprite('read', 235, 1556, 450, hopIn(t, a - .1, 2, { from: 520 })); GX.bands(false, true); say(t, 455, 1335, { w: 384, size: 50 });
}

/* ---------- 3. its name ---------- */
function sName(t) {
  GX.bgPlum(t, { glow: [540, 620, 900, .34], seed: 3 }); const a = S.name; rise(TX.called, 540, 404, 76, st(t, a - .12, .4), LIGHT);
  const sz = fit('malolactic', 176, 950), wAll = TW('malolactic', sz), wM = TW('malo', sz), x0 = 540 - wAll / 2, k = ez.spring(st(t, W_.mlf - .28, .55)), hit = W_.mlf + .1;
  c.save(); c.globalAlpha = Math.min(1, st(t, W_.mlf - .28, .2) * 2); T('malo', lerp(-700, x0, k), 606, sz, { al: 'left', col: '#d3e98c', sh: 'rgba(10,3,6,.6)' }); T('lactic', lerp(W + 200, x0 + wM, k), 606, sz, { al: 'left', col: '#fff8ee', sh: 'rgba(10,3,6,.6)' }); c.restore();
  sparks(x0 + wM, 550, st(t, hit, .6), 12, 70); const ul = ez.outQ(st(t, hit, .45)); if (ul > 0) { c.fillStyle = P.gold; rr(x0, 640, wAll * ul, 14, 7); c.fill(); }
  slam(TX.mlf2, 540, 796, 146, st(t, W_.conv - .05, .5), { it: true, col: P.gold2, rot: -.03, sh: 'rgba(10,3,6,.7)', sb: 30 });
  const ka = spr(t, hit + .05, .5); if (ka > 0) { c.save(); c.translate(172, 1262); c.scale(ka, ka); GA.apple(0, 0, .8); c.restore(); c.save(); c.translate(884, 1336); c.scale(ka, ka); GA.milk(0, 0, .64); c.restore(); }
  GA.arrow(182, 1150, 880, 1108, ez.outQ(st(t, hit + .2, .7)), { col: P.gold2, bend: -430, lw: 12 });               // from the apple to the milk, over the reader's head
  const g = hopIn(t, a - .1, 2, { from: 720 }); g.lift = (g.lift || 0) + hop(t, hit, 44, .45); sprite('read', 540, 1596, 560, g);
}

/* ---------- 4. the molecule the detective finds ---------- */
const DET2 = { x: 232, y: 1572, h: 450 };
function wisps(x, y, t, a) { if (a <= 0) return; c.save(); c.lineCap = 'round'; c.lineWidth = 9; for (let i = 0; i < 3; i++) { const ph = t * 1.6 + i * 2.1; c.strokeStyle = `rgba(243,213,140,${a * .75})`; c.beginPath();
  for (let u = 0; u <= 1.001; u += .05) { const yy = y - u * 150 - ((t * 40 + i * 30) % 30), xx = x + (i - 1) * 56 + sin(ph + u * 5) * 18 * (.4 + u); if (u === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke(); } c.restore(); }
function sDiac(t) {
  GX.bgPlum(t, { c0: '#6a2c62', c1: '#3a1238', c2: '#160514', glow: [566, 600, 760, .3], seed: 9 }); const a = S.diac, CX = 566, CY = 600, R = 246;
  const kc = spr(t, a + .2, .6), lens = lensAt(DET2), mol = spr(t, W_.diac - .3, .6);
  if (kc > 0) { const r = R * Math.min(1, kc), d = Math.hypot(lens[0] - CX, lens[1] - CY), phi = Math.atan2(lens[1] - CY, lens[0] - CX), be = Math.acos(Math.min(1, r / d));      // what the magnifying glass shows, enlarged
    const g = c.createLinearGradient(lens[0], lens[1], CX, CY); g.addColorStop(0, 'rgba(243,213,140,.55)'); g.addColorStop(1, 'rgba(243,213,140,.1)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(lens[0], lens[1]); c.lineTo(CX + r * Math.cos(phi + be), CY + r * Math.sin(phi + be)); c.lineTo(CX + r * Math.cos(phi - be), CY + r * Math.sin(phi - be)); c.closePath(); c.fill(); }
  if (ringDisc(CX, CY, R, kc)) { if (mol < 1 && kc >= 1) T('?', CX, CY + 80, 240, { it: true, col: `rgba(212,162,58,${(1 - mol) * .5})` }); GA.molecule(CX, CY - 4, .66, t, mol); }
  pill(TX.diac, CX, CY + R + 12, spr(t, W_.diac, .45), { size: 64, kind: 'gold' }); sparks(CX, CY, st(t, W_.diac - .05, .7), 12, 270);
  const kb = spr(t, W_.smell - .25, .55); if (kb > 0) { wisps(800, 1044, t, Math.min(1, kb)); c.save(); c.translate(790, 1110); c.scale(kb, kb); GA.butter(0, 0, .58, { rot: -.06 }); c.restore(); }
  sprite('det', DET2.x, DET2.y, DET2.h, hopIn(t, a - .12, 4, { from: 560 })); say(t, 455, 1350, { w: 384, size: 50 });
}

/* ---------- 5. reds: nearly always; whites: a choice. A row like a setting: the wines on the left, the switch on the right ---------- */
const ROW = { ty: 428, sx: 862, sy: 392, py: 570 }, HOST = { x: 540, y: 1556, h: 670 }, BUB = { x: 540, y: 842 };
const hostSay = (t) => say(t, BUB.x, BUB.y, { ax: 'c', ay: 'b', tail: 'down', w: 500 });
function sReds(t) {
  const a = S.reds, kW = io(st(t, S.whites - .3, .55)), gold = kW > 0;
  GX.bgPlum(t, { c0: '#b02a55', c1: '#7a1736', c2: '#2b0613', glow: [540, 1120, 820, .26], seed: 5 });
  rise(TX.reds, 64, ROW.ty, 108, st(t, a - .05, .4), Object.assign({ al: 'left', max: 620 }, LIGHT));
  const x1 = pillL(TX.almost, 64, ROW.py, spr(t, W_.almost, .45), { size: 44, kind: 'gold' }); pillL(TX.barely, x1, ROW.py, spr(t, W_.barely, .45), { size: 44, kind: 'cream' });
  if (gold) { const xe = lerp(W + 320, -320, kW); c.save(); c.beginPath(); c.moveTo(xe + 220, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(xe - 220, H); c.closePath(); c.clip();   // the white-wine world wipes in, with its own words
    GX.bgGold(t, { sx: 540, sy: 1150 }); T(TX.whites, 64, ROW.ty, fit(TX.whites, 108, 620), { al: 'left', col: P.plum }); pillL(TX.choice, 64, ROW.py, spr(t, W_.choice - .05, .45), { size: 52 }); c.restore();
    if (kW < 1) { c.strokeStyle = P.gold2; c.lineWidth = 14; c.beginPath(); c.moveTo(xe + 220, 0); c.lineTo(xe - 220, H); c.stroke(); } }
  let kn = ez.spring(st(t, W_.almost - .12, .5)); if (t >= W_.choice - .1) { const u = (t - (W_.choice - .1)) / .5, n = Math.floor(u), e = ez.spring(Math.min(1, (u - n) / .6)); kn = n % 2 ? e : 1 - e; }   // on for reds; for whites it goes back and forth
  GA.toggle(ROW.sx, ROW.sy, .8 * spr(t, a + .12, .5), kn);
  const g = hopIn(t, a - .1, 1, { from: 800 }), flip = Math.abs(Math.cos(Math.PI * kW)); g.lift = (g.lift || 0) + hop(t, W_.choice, 40, .4);
  c.save(); c.translate(HOST.x, 0); c.scale(Math.max(.02, flip), 1); sprite(kW < .5 ? 'winkR' : 'winkW', 0, HOST.y, HOST.h, g); c.restore(); if (gold && kW >= 1) GX.bands(false, true);
  hostSay(t);
}

/* ---------- 6. Chardonnay, from Burgundy to California ---------- */
function sChard(t) {
  footage('chard'); GX.shade(0, 1040, .9, .3); GX.shade(1040, H, .3, .9); const a = S.chard;
  rise(TX.classic, 540, 404, 84, st(t, a - .08, .4), { it: true, col: P.gold2, sh: 'rgba(10,3,6,.7)' }); slam(TX.chard, 540, 566, fit(TX.chard, 160, 960), st(t, W_.chard - .08, .5), { col: '#fff8ee', sh: 'rgba(10,3,6,.75)', sb: 34 });
  const A = [222, 906], B = [858, 906], Cc = [540, 560], pt = (u) => [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * Cc[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * Cc[1] + u * u * B[1]];
  const go = io(st(t, W_.burg + .25, Math.max(.7, W_.cal - W_.burg + .2))), kA = spr(t, W_.burg - .12, .45), kB = spr(t, W_.cal - .1, .45);
  if (go > 0) { c.save(); c.setLineDash([4, 26]); c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = '#fff8ee'; c.shadowColor = 'rgba(10,3,6,.6)'; c.shadowBlur = 12; c.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(.04 + i / 40 * (go * .92)); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke(); c.restore(); }
  GA.pin(A[0], A[1], 1.25, kA); pill(TX.burg, A[0] + 4, A[1] + 58, kA, { size: 42, kind: 'cream' }); GA.pin(B[0], B[1], 1.25, kB, { cols: [P.gold2, P.gold], dot: P.wine }); pill(TX.cal, B[0] - 4, B[1] + 58, kB, { size: 42, kind: 'cream' });
  if (go > 0 && go < 1) { const u = .04 + go * .92, p = pt(u), q = pt(u + .02); GA.plane(p[0], p[1] - 34, 1.1, Math.atan2(q[1] - p[1], q[0] - p[0])); }
  sprite('trav', 250, 1572, 500, hopIn(t, a - .05, 3, { from: 700 })); say(t, 476, 1318, { w: 380, size: 50 });
}

/* ---------- 7. Riesling and Sauvignon Blanc usually skip it ---------- */
function sFresh(t) {
  GX.bgGreen(t); const a = S.fresh;
  rise(TX.ries, 64, 414, 104, st(t, a - .08, .4), { al: 'left', max: 620, col: P.wine2 }); rise(TX.and, 66, 488, 56, st(t, W_.and - .08, .4), { al: 'left', max: 640, col: P.plum });
  GA.toggle(ROW.sx, 402, .8 * spr(t, a + .15, .5), 1 - ez.spring(st(t, W_.skip - .08, .5)));
  const x1 = pillL(TX.skip, 64, 584, spr(t, W_.skip + .1, .45), { size: 44 }); pillL(TX.fresh, x1, 584, spr(t, W_.fresh + .05, .45), { size: 44, kind: 'cream' });
  const k1 = spr(t, W_.fresh, .5), k2 = spr(t, W_.fruity - .1, .5), k3 = spr(t, W_.fruity + .08, .5);                    // fresh and fruity, around the goat
  if (k1 > 0) GA.lemon(876, 1066, .85 * k1, { rot: t * .5 }); if (k2 > 0) { c.save(); c.translate(178, 1100 + sin(t * 2.2) * 8); c.scale(k2, k2); GA.apple(0, 0, .74, { rot: -.15 + sin(t * 1.7) * .05 }); c.restore(); }
  if (k3 > 0) GA.wgrapes(876, 1216, .62 * k3, { rot: sin(t * 1.8) * .06 });
  const g = hopIn(t, a - .1, 5, { from: 800 }); g.lift = (g.lift || 0) + hop(t, W_.fresh, 36, .45); sprite('cool', HOST.x, HOST.y, HOST.h, g); GX.bands(false, true); hostSay(t);
}

/* ---------- 8. the point: not the grape, a choice made in the cellar ---------- */
function sPay(t) {
  GX.bgCellar(t); const a = S.pay; rise(TX.pay1, 540, 424, 104, st(t, a - .05, .4), LIGHT); rise(TX.pay2, 540, 540, 104, st(t, W_.grape - .22, .4), LIGHT);
  slam(TX.pay3, 540, 716, 138, st(t, W_.its2 - .06, .5), { it: true, col: P.gold2, rot: -.025, sh: 'rgba(10,3,6,.75)', sb: 30 }); rise(TX.pay4, 540, 836, 96, st(t, W_.made - .06, .4), { it: true, col: P.gold2, sh: 'rgba(10,3,6,.7)' });
  const g = hopIn(t, a - .1, 6, { from: 760 }); g.lift = (g.lift || 0) + hop(t, W_.cellar, 50, .5); sprite('barrel', 540, 1600, 650, g); sparks(540, 1180, st(t, W_.cellar + .05, .8), 14, 330);
}

/* ---------- 9. did you know? send it to that friend ---------- */
function sAsk(t) {
  GX.bgCream(t, { blobs: [[840, 1060, 640, P.blush], [150, 640, 380, '#fdeedd']] }); const a = S.ask, l2 = LN('ask', 1), t2 = l2 ? l2.t : 1e5;
  rise(TX.know1, 540, 410, 124, st(t, a - .1, .4), { col: P.wine2 }); const kk = st(t, W_.know - .08, .5);
  if (kk > 0) { const w = TW(TX.know2, 168, { it: true }); c.fillStyle = P.gold2; rr(540 - w / 2 - 10, 568, (w + 20) * ez.outQ(kk), 24, 12); c.fill(); }
  slam(TX.know2, 540, 560, 168, kk, { it: true, col: P.wine, rot: -.03 });
  const g = hopIn(t, a - .05, 7, { from: 800 }); g.lift = (g.lift || 0) + hop(t, t2, 40, .45); sprite('winkW', HOST.x, HOST.y, HOST.h, g);
  if (t >= t2) for (let i = 0; i < 3; i++) { const u = ((t - t2) * .8 + i / 3) % 1, x = lerp(770, 1040, u), y = lerp(1190, 900, u) - sin(u * 3.14) * 90; c.save(); c.globalAlpha = sin(u * 3.14); GA.plane(x, y, .9 + u * .5, -.62 - Math.cos(u * 3.14) * .25, P.wine); c.restore(); }   // it flies off to the friend
  GX.bands(false, true); hostSay(t);
}

/* ---------- 10. the ending: four calm screens, one idea each ---------- */
function storeBadge(x, y, k, small, big, play) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); rr(-215, -62, 430, 124, 24); c.fillStyle = '#12060c'; c.fill(); c.strokeStyle = 'rgba(243,213,140,.6)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#fff8ee'; if (play) { c.beginPath(); c.moveTo(-170, -34); c.lineTo(-116, 0); c.lineTo(-170, 34); c.closePath(); c.fill(); } else { rr(-172, -40, 50, 80, 10); c.fill(); c.fillStyle = '#12060c'; rr(-165, -30, 36, 54, 4); c.fill(); }
  T(small, -92, -14, 27, { sans: true, w: 500, al: 'left', col: '#fff8ee' }); T(big, -92, 34, 44, { sans: true, w: 700, al: 'left', col: '#fff8ee' }); c.restore(); }
function sEnd(t) {
  const a = S.end, l = LN('end'), T1 = wordT('end', 'train') - .4, T2 = wordT('end', 'or') - .12, T3 = l.t + l.d + .15; GX.bgPlum(t, { glow: [540, 760, 900, .3], seed: 11 });
  const leave = (tb) => 1 - st(t, tb - .16, .16);                                               // what is on screen fades just before the next screen
  const logo = (x, y, r, k) => { if (k <= 0) return; ringDisc(x, y, r, k, { lw: Math.max(6, r * .04) }); const im = IMG.logo, w = r * 1.5 * k; c.drawImage(im, x - w / 2, y - w / 2 * im.height / im.width + r * .02, w, w * im.height / im.width); };
  const word = (y, ww, k) => { if (k <= 0) return; const wm = IMG.wm; c.save(); c.translate(540, y); c.scale(k, k); c.drawImage(wm, -ww / 2, -ww / 2 * wm.height / wm.width, ww, ww * wm.height / wm.width); c.restore(); };
  if (t < T1) { c.save(); c.globalAlpha = leave(T1); logo(540, 700, 280, spr(t, a - .1, .6)); word(1150, 700, spr(t, a + .18, .5)); c.restore(); return; }
  if (t < T3) { const n = t < T2 ? 0 : 1, t0 = n ? T2 : T1; logo(540, 410, 112, 1); c.save(); c.globalAlpha = leave(n ? T3 : T2);
    rise(n ? TX.end2a : TX.end1a, 540, 660, 104, st(t, t0, .4), LIGHT); slam(n ? TX.end2b : TX.end1b, 540, 822, 152, st(t, t0 + .12, .5), { it: true, col: P.gold2, rot: -.02, sh: 'rgba(10,3,6,.7)' });
    for (let d = 0; d < 2; d++) { c.fillStyle = d === n ? P.gold2 : 'rgba(255,248,238,.3)'; c.beginPath(); c.arc(520 + d * 40, 916, 9, 0, TAU); c.fill(); }
    const gg = hopIn(t, t0 + .05, n * 3, { from: 760 }); gg.a = Math.min(gg.a == null ? 1 : gg.a, leave(n ? T3 : T2)); sprite(n ? 'leap' : 'trophy', 540, n ? 1640 : 1650, n ? 620 : 640, gg); c.restore(); return; }
  word(404, 620, spr(t, T3, .5)); const uk = spr(t, T3 + .15, .5), pu = 1 + .02 * sin((t - a) * 5); c.save(); c.translate(540, 668); c.scale(uk * pu, uk * pu); c.shadowColor = 'rgba(10,3,6,.45)'; c.shadowBlur = 40; c.shadowOffsetY = 14; rr(-440, -78, 880, 156, 78); c.fillStyle = '#fffdf9'; c.fill(); c.shadowColor = 'transparent';
  T(TX.url, 0, 26, fit(TX.url, 78, 780, { sans: true, w: 800 }), { sans: true, w: 800, col: P.wine2 }); c.restore();
  sprite('laptop', 540, 1660, 590, hopIn(t, T3 + .25, 8, { from: 760 }));
  storeBadge(310, 884, spr(t, T3 + .4, .45), TX.soon, 'App Store', false); storeBadge(770, 884, spr(t, T3 + .52, .45), TX.soon, 'Google Play', true);
}

/* ---------- the cover (draw(-1)): what the grid and the Reels tab show; the main things stay inside the middle 3:4 ---------- */
function sCover() {
  GX.bgGold(0, { sx: 560, sy: 1240, bands: false }); const wm = IMG.wmd, ww = 300, wh = ww * wm.height / wm.width; c.drawImage(wm, 540 - ww / 2, 334, ww, wh); pill(TX.level, 540, 334 + wh + 46, 1, { size: 34 });
  T(TX.q1, 540, 632, 80, { col: P.plum }); T(TX.q2, 540, 736, 118, { col: P.plum }); T(TX.q3, 540, 816, 80, { col: P.plum });
  c.save(); c.translate(540, 986); c.rotate(-.04); const w = TW(TX.q4, 212, { it: true }); c.fillStyle = 'rgba(255,253,246,.85)'; rr(-w / 2 - 6, 14, w + 12, 26, 13); c.fill(); T(TX.q4, 0, 0, 212, { it: true, col: P.wine }); c.restore();
  GA.butter(872, 1250, .6, { rot: .1 }); [[770, 1120, 20], [968, 1140, 14], [930, 1356, 16]].forEach(([x, y, s]) => star(x, y, s, .95, '#fffdf6'));
  sprite('det', 500, 1642, 626, {});
}

/* ---------- the frame ---------- */
const SCN = { hook: sHook, malo: sMalo, name: sName, diac: sDiac, reds: sReds, chard: sChard, fresh: sFresh, pay: sPay, ask: sAsk, end: sEnd };
/* the pictures in order: [scene, when it starts, how it arrives] ('hook2' and 'whites' continue the picture before them) */
const LEAD = .2, IRIS = .5, VIS = [['hook', 0, 'cut'], ['malo', S.malo - .22, 'iris'], ['name', S.name - LEAD, 'wave'], ['diac', S.diac - LEAD, 'wave'], ['reds', S.reds - LEAD, 'wave'], ['chard', S.chard - LEAD, 'wave'], ['fresh', S.fresh - LEAD, 'wave'], ['pay', S.pay - LEAD, 'wave'], ['ask', S.ask - LEAD, 'wave'], ['end', S.end - LEAD, 'wave']];
const WAVE = { name: P.wine2, diac: '#3a1238', reds: '#7a1736', chard: P.gold, fresh: '#cfe3a4', pay: P.plum, ask: '#fbe9ee', end: P.wine };
const pale = (name, t) => name === 'malo' || name === 'fresh' || name === 'ask' || (name === 'reds' && t >= S.whites - .02);   // worlds with the wine band on top: the progress line goes under it, in wine red
function bars(name, t) { if (name === 'end') return; GX.topBar(t, true); if (pale(name, t)) GX.progress(t, false, 1, 280); else GX.progress(t, true); }
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); if (t < 0) return sCover();
  let i = 0; VIS.forEach((v, n) => { if (t >= v[1]) i = n; }); const [name, at, how] = VIS[i];
  if (how === 'iris' && t < at + IRIS) { const prev = VIS[i - 1][0], lens = lensAt(DET); SCN[prev](t); bars(prev, t); GX.iris(t, at, IRIS, lens[0], lens[1], () => { SCN[name](t); bars(name, t); }); } else { SCN[name](t); bars(name, t); }
  const nx = VIS[i + 1]; if (nx && nx[2] === 'wave') GX.wave(t, nx[1], { col: WAVE[nx[0]] || P.wine }); if (how === 'wave') GX.wave(t, at, { col: WAVE[name] || P.wine });
};
})();
