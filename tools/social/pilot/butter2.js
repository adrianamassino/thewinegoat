/* Reel "why do some white wines taste of butter?" in the "Goat explains" look (Dec 2026) — uses gx.js.
   Malolactic conversion (facts: app/l2, plus the names of the two acids and of diacetyl): after the alcoholic fermentation,
   bacteria turn sharp malic acid (green apples) into softer lactic acid (milk) and make diacetyl, the molecule that gives
   butter its smell; it nearly always happens in reds, where it is barely noticed; in whites it is a choice: classic for
   Chardonnay, from Burgundy to California, usually avoided for Riesling and Sauvignon Blanc, to keep them fresh and fruity.
   The goats host it: the detective (hook), the reader (the science), the taster with a red and with a white glass, the
   traveller (Chardonnay), the one on the barrel (the cellar). On this white-wine topic their glasses and grapes are the
   white-wine versions (tools/social/assets/goats-hd/*-white.webp).
   Footage (cut in GitHub Actions, never committed): butter melting in a pan (hook), white grapes on the vine (Chardonnay). */
'use strict';
const { P, TAU, ez, st, spr, T, TW, fit, rise, slam, pill, ringDisc, sparks, star, sprite, idle, hopIn, hop } = GX;
const CO = ['hook', 'hook2', 'malo', 'name', 'diac', 'reds', 'whites', 'chard', 'fresh', 'pay', 'ask', 'end'];
CO.forEach((s) => { if (!(s in S)) S[s] = 1e5; }); GX.CO = CO; GX.noCaps = ['hook', 'hook2', 'name', 'pay', 'ask:0', 'end'];   // there the words are the picture itself
const HD = 'tools/social/assets/goats-hd/';
gxLoad([['logo', 'img/logo-emblem.webp']].concat(TL.dbg ? Object.entries(TL.dbg).map(([k, v]) => ['dbg_' + k, v]) : []),
  [['det', HD + 'detective-white.webp'], ['winkR', HD + 'winking-red.webp'], ['winkW', HD + 'winking-white.webp'], ['read', HD + 'reader-white.webp'], ['trav', HD + 'traveller.webp'],
    ['barrel', HD + 'barrel-white.webp'], ['cool', HD + 'cool-white.webp'], ['party', HD + 'party.webp'], ['laptop', HD + 'laptop.webp'], ['trophy', HD + 'trophy.webp']]);
/* when the words are said */
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
function wordT(scene, word, n = 0, frac = .5) { const l = LN(scene, n); if (!l) return 1e5; const words = l.text.split(' '), nw = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), i = words.findIndex((w) => nw(w) === word);
  if (i < 0) return l.t + frac * l.d; const wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0); return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const W_ = {
  white: wordT('hook', 'white'), taste: wordT('hook', 'taste'), butter: wordT('hook', 'butter'),
  nobody: S.hook2, work: wordT('hook2', 'work'), bact: wordT('hook2', 'bacteria'),
  after: S.malo, sharp: wordT('malo', 'sharp'), malic: wordT('malo', 'malic'), apples: wordT('malo', 'green'), into: wordT('malo', 'into'), lactic: wordT('malo', 'lactic'), milk: wordT('malo', 'milk'),
  mlf: wordT('name', 'malolactic'), conv: wordT('name', 'conversion'),
  diac: wordT('diac', 'diacetyl'), mol: wordT('diac', 'molecule'), smell: wordT('diac', 'butter'),
  almost: wordT('reds', 'nearly'), barely: wordT('reds', 'barely'), choice: wordT('whites', 'choice'),
  chard: wordT('chard', 'chardonnay'), burg: wordT('chard', 'burgundy'), cal: wordT('chard', 'california'),
  ries: S.fresh, sauv: wordT('fresh', 'sauvignon'), skip: wordT('fresh', 'skip'), fresh: wordT('fresh', 'fresh'),
  grape: wordT('pay', 'grape'), its: wordT('pay', 'choice'), cellar: wordT('pay', 'cellar'),
};

/* ---------- the goat speaks: the words being said, in a bubble next to it ---------- */
function say(t, x, y, o = {}) {            // (x, y) = left end of the bubble at mid height (its centre with o.center); o.tail: 'left' (default), 'up', 'none'
  const l = TL.lines.find((q) => t >= q.t - .04 && t < q.t + q.d + .2); if (!l) return; const nth = TL.lines.filter((q) => q.scene === l.scene).indexOf(l);
  if (GX.noCaps.includes(l.scene) || GX.noCaps.includes(l.scene + ':' + nth)) return;
  const words = l.text.split(' '), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0); let acc = 0; const stt = wt.map((q) => { const s = acc; acc += q; return l.t + s / tot * l.d; });
  const chunks = []; let cur = []; words.forEach((w, i) => { const len = cur.reduce((a, j) => a + words[j].length + 1, 0); if (cur.length && (len + w.length > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?!]$/.test(w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let act = 0; stt.forEach((s, i) => { if (t >= s) act = i; }); const ch = chunks.find((g) => g.includes(act)), k = spr(t, stt[ch[0]], .32), maxW = o.max || 480, tail = o.tail || 'left';
  let size = o.size || 58; GX.font(size, { sans: true, w: 800 }); let ws = ch.map((i) => c.measureText(words[i]).width), gap = size * .28, tw = ws.reduce((a, b) => a + b, 0) + gap * (ch.length - 1);
  if (tw > maxW) { size *= maxW / tw; GX.font(size, { sans: true, w: 800 }); ws = ch.map((i) => c.measureText(words[i]).width); gap = size * .28; tw = ws.reduce((a, b) => a + b, 0) + gap * (ch.length - 1); }
  const pw = tw + 80, ph = 120, bx = o.center ? -pw / 2 : 0; c.save(); c.translate(x, y); const z = .86 + .14 * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = Math.min(1, k * 2.5);
  c.shadowColor = 'rgba(20,6,10,.42)'; c.shadowBlur = 34; c.shadowOffsetY = 12; c.fillStyle = '#fffdf9'; rr(bx, -ph / 2, pw, ph, 46); c.fill(); c.beginPath();
  if (tail === 'left') { c.moveTo(bx + 8, -22); c.lineTo(bx - 42, 12); c.lineTo(bx + 12, 24); } else if (tail === 'up') { c.moveTo(bx + 54, -ph / 2 + 6); c.lineTo(bx + 62, -ph / 2 - 46); c.lineTo(bx + 112, -ph / 2 + 6); } c.closePath(); c.fill(); c.shadowColor = 'transparent';
  let xx = bx + 40; ch.forEach((i, n) => { const on = i === act; if (on) { c.fillStyle = P.gold2; rr(xx - 8, 16, ws[n] + 16, 16, 8); c.fill(); }
    T(words[i], xx, size * .34, size, { sans: true, w: 800, al: 'left', col: on ? P.wine : i < act ? P.plum : 'rgba(62,15,34,.42)' }); xx += ws[n] + gap; }); c.restore();
}
/* the footage of a scene shows through the transparent page; in a local preview a still stands in for it */
function footage(key) { const im = IMG['dbg_' + key]; if (im) { const s = Math.max(W / im.width, H / im.height); c.drawImage(im, (W - im.width * s) / 2, (H - im.height * s) / 2, im.width * s, im.height * s); } }
const LIGHT = { col: '#fff8ee', sh: 'rgba(10,3,6,.7)' };

/* ---------- 1. the hook: butter melting in a pan, the question, the detective ---------- */
const DET = { x: 470, y: 1650, h: 780 };
const lensAt = () => { const sp = GX.SPR.det, w = sp ? sp.w * DET.h / sp.h : 690; return [DET.x - w / 2 + w * .738, DET.y - DET.h + DET.h * .338]; };   // the centre of the magnifying glass on screen
function sHook(t) {
  footage('hook'); GX.shade(0, 1000, .9, 0); GX.shade(1080, H, 0, .9);
  const two = t >= S.hook2 - .12, kOut = st(t, S.hook2 - .12, .3);
  if (kOut < 1) { c.save(); c.globalAlpha = 1 - kOut; c.translate(0, -kOut * 90);       // the question, line by line as it is said
    rise(TX.q1, 540, 400, 88, st(t, .12, .4), LIGHT); rise(TX.q2, 540, 522, 130, st(t, W_.white - .1, .4), LIGHT); rise(TX.q3, 540, 622, 88, st(t, W_.taste - .1, .4), LIGHT);
    slam(TX.q4, 540, 822, 226, st(t, W_.butter - .06, .5), { it: true, col: P.gold2, rot: -.045, sh: 'rgba(10,3,6,.75)', sb: 34 }); sparks(540, 740, st(t, W_.butter + .1, .7), 12, 250); c.restore(); }
  if (two) {
    const kb = st(t, W_.work - .1, .3), ks = spr(t, W_.nobody - .02, .5) * (1 - kb);
    if (ks > .02) { c.save(); c.translate(540, 510); c.rotate(-.1 + (1 - Math.min(1, ks)) * .5); c.scale(ks, ks); ringDisc(0, 0, 215, 1, { ring: P.wine, lw: 16 }); GA.butter(-18, 8, .74, { shadow: false });     // "nobody adds butter": the stamp
      c.strokeStyle = P.wine; c.lineWidth = 28; c.lineCap = 'round'; c.beginPath(); c.moveTo(-138, -138); c.lineTo(138, 138); c.stroke(); c.restore(); pill(TX.no, 540, 782, ks, { size: 54, rot: -.03 }); }
    if (kb > 0) {                                                                         // "the work of bacteria": they swim in around the word
      rise(TX.work, 540, 470, 84, st(t, W_.work - .05, .35), LIGHT); slam(TX.bact, 540, 672, 208, st(t, W_.bact - .08, .5), { it: true, col: P.gold2, rot: -.03, sh: 'rgba(10,3,6,.75)', sb: 34 });
      [[190, 330, 1], [900, 345, -1], [120, 800, 1], [470, 836, 1], [760, 790, -1], [985, 560, -1], [575, 322, 1]].forEach(([x, y, dir], i) => { const kk = spr(t, W_.bact + .02 + i * .07, .55); if (kk <= 0) return;
        const from = (1 - Math.min(1, kk)) * 260 * -dir; GA.bact(x + from + Math.sin(t * 2 + i) * 14, y + Math.cos(t * 2.4 + i) * 10, 1.15 * Math.min(1, kk * 1.5), t, { n: 3 + (i % 2), dir, ph: i, rot: Math.sin(t * 1.5 + i) * .22 }); }); }
  }
  const g = hopIn(t, .18, 0, { from: 860 }); g.lift = (g.lift || 0) + hop(t, W_.butter, 40, .45) + hop(t, W_.bact, 46, .45); sprite('det', DET.x, DET.y, DET.h, g);
  const lens = lensAt(), pk = st(t, W_.bact + .15, 1.1); if (pk > 0 && pk < 1) { c.strokeStyle = `rgba(243,213,140,${(1 - pk) * .95})`; c.lineWidth = 12; c.beginPath(); c.arc(lens[0], lens[1], 80 + pk * 110, 0, TAU); c.stroke(); }
}

/* ---------- 2. under the magnifying glass: sharp malic acid becomes softer lactic acid ---------- */
function sMalo(t) {
  GX.bgCream(t); const a = S.malo;
  pill(TX.after, 540, 344, spr(t, a - .05, .5), { size: 46, kind: 'cream' });
  const ka = spr(t, W_.sharp - .15, .55), km = spr(t, W_.into + .25, .55);
  if (ringDisc(262, 640, 205, ka, { rot: -.04 })) { c.save(); c.translate(262, 640); c.scale(ka, ka); GA.apple(0, -8, 1.5, { rot: Math.sin(t * 2) * .05, shadow: false }); c.restore(); }
  pill(TX.malic, 262, 898, spr(t, W_.malic - .1, .45), { size: 48 }); pill(TX.sharp, 262, 982, spr(t, W_.sharp, .45), { size: 38, kind: 'cream' });
  if (ringDisc(818, 640, 205, km, { rot: .04 })) { c.save(); c.translate(818, 640); c.scale(km, km); GA.milk(0, 158, 1.04, { shadow: false }); c.restore(); }
  pill(TX.lactic, 818, 898, spr(t, W_.lactic - .1, .45), { size: 48 }); pill(TX.soft, 818, 982, spr(t, W_.lactic + .25, .45), { size: 38, kind: 'cream' });
  GA.arrow(478, 560, 606, 560, ez.outQ(st(t, W_.into - .1, .6)), { bend: -34, lw: 14 });
  for (let i = 0; i < 3; i++) { const kk = spr(t, a + .3 + i * .16, .5); if (kk <= 0) continue; const go = io(st(t, W_.into - .3 + i * .12, 1.3)), x = lerp(500 + i * 10, 610 - i * 26, go) + Math.sin(t * 3 + i * 2) * 6, y = 640 + i * 62 + Math.sin(t * 2.2 + i) * 8;
    GA.bact(x, y, kk, t, { n: 3, ph: i * 2, munch: t > W_.malic && t < W_.into ? .5 + .5 * Math.sin(t * 14 + i) : 0 }); }
  const kl = st(t, W_.sharp - .05, 1.1); if (kl > 0) { c.save(); c.beginPath(); c.rect(90, 1020, 900 * lerp(.48, 1, st(t, W_.into, .9)) * Math.min(1, kl * 2.2), 130); c.clip(); GA.acidLine(110, 970, 1084, 540, t, { amp: 40, lw: 15 }); c.restore(); }   // the taste as a line
  sprite('read', 205, 1560, 410, hopIn(t, a - .1, 2, { from: 520 })); GX.bands(false, true); say(t, 424, 1330);
}

/* ---------- 3. its name ---------- */
function sName(t) {
  GX.bgPlum(t, { glow: [540, 700, 900, .36], seed: 3 }); const a = S.name; rise(TX.called, 540, 452, 78, st(t, a - .12, .4), LIGHT);
  const sz = fit('malolactic', 180, 950), wAll = TW('malolactic', sz), wM = TW('malo', sz), x0 = 540 - wAll / 2, k = ez.spring(st(t, W_.mlf - .3, .55)), hit = W_.mlf + .1;
  c.save(); c.globalAlpha = Math.min(1, st(t, W_.mlf - .3, .2) * 2); T('malo', lerp(-700, x0, k), 680, sz, { al: 'left', col: '#d3e98c', sh: 'rgba(10,3,6,.6)' }); T('lactic', lerp(W + 200, x0 + wM, k), 680, sz, { al: 'left', col: '#fff8ee', sh: 'rgba(10,3,6,.6)' }); c.restore();
  sparks(x0 + wM, 620, st(t, hit, .6), 12, 70); const ul = ez.outQ(st(t, hit, .45)); if (ul > 0) { c.fillStyle = P.gold; rr(x0, 716, wAll * ul, 14, 7); c.fill(); }
  slam(TX.mlf2, 540, 892, 150, st(t, W_.conv - .05, .5), { it: true, col: P.gold2, rot: -.03, sh: 'rgba(10,3,6,.7)', sb: 30 });
  const ki = spr(t, W_.conv + .15, .5); if (ki > 0) { c.save(); c.translate(540, 1075); c.scale(ki, ki); GA.apple(-150, 0, .62); GA.arrow(-70, 0, 60, 0, 1, { col: P.gold2, bend: -22, lw: 10 }); GA.milk(150, 78, .52); c.restore(); }
  const g = idle(t, 2); g.lift = hop(t, hit, 44, .45); sprite('read', 205, 1620, 410, g);
}

/* ---------- 4. the molecule ---------- */
function wisps(x, y, t, a) { if (a <= 0) return; c.save(); c.lineCap = 'round'; c.lineWidth = 9; for (let i = 0; i < 3; i++) { const ph = t * 1.6 + i * 2.1; c.strokeStyle = `rgba(243,213,140,${a * .75})`; c.beginPath(); for (let u = 0; u <= 1.001; u += .05) { const yy = y - u * 190 - ((t * 40 + i * 30) % 30), xx = x + (i - 1) * 60 + Math.sin(ph + u * 5) * 20 * (0.4 + u); if (u === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke(); } c.restore(); }
function sDiac(t) {
  GX.bgPlum(t, { c0: '#6a2c62', c1: '#3a1238', c2: '#160514', glow: [540, 560, 760, .3], seed: 9 }); const a = S.diac;
  GA.molecule(540, 560, .8, t, spr(t, W_.diac - .25, .6)); pill(TX.diac, 540, 868, spr(t, W_.diac, .45), { size: 66, kind: 'gold' }); sparks(540, 560, st(t, W_.diac - .05, .7), 12, 280);
  const kb = spr(t, W_.smell - .2, .55); if (kb > 0) { wisps(770, 950, t, Math.min(1, kb)); c.save(); c.translate(770, 1040); c.scale(kb, kb); GA.butter(0, 0, .72, { rot: -.06 }); c.restore(); }
  pill(TX.smell, 690, 1186, spr(t, W_.smell + .1, .45), { size: 42, kind: 'cream' });
  sprite('det', 215, 1620, 440, Object.assign(idle(t, 4), { lift: hop(t, W_.diac, 40, .45) })); say(t, 440, 1345);
}

/* ---------- 5. reds: nearly always; whites: a choice ---------- */
function sReds(t) {
  const a = S.reds, kW = io(st(t, S.whites - .3, .55)), gold = kW > 0;
  GX.bgPlum(t, { c0: '#b02a55', c1: '#7a1736', c2: '#2b0613', glow: [300, 1060, 820, .26], seed: 5 });
  if (gold) { const xe = lerp(W + 320, -320, kW); c.save(); c.beginPath(); c.moveTo(xe + 220, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(xe - 220, H); c.closePath(); c.clip(); GX.bgGold(t, { sx: 300, sy: 900 }); c.restore();
    if (kW < 1) { c.strokeStyle = P.gold2; c.lineWidth = 14; c.beginPath(); c.moveTo(xe + 220, 0); c.lineTo(xe - 220, H); c.stroke(); } }
  if (kW < 1) { c.save(); c.globalAlpha = 1 - kW; rise(TX.reds, 540, 440, 124, st(t, a - .05, .4), LIGHT); c.restore(); }
  if (gold) rise(TX.whites, 540, 440, 124, st(t, S.whites - .1, .4), { col: P.plum });
  /* the switch: on for reds; for whites it goes back and forth */
  let kn = ez.spring(st(t, W_.almost - .12, .5)); if (t >= W_.choice - .1) { const u = (t - (W_.choice - .1)) / .52, n = Math.floor(u), e = ez.spring(Math.min(1, (u - n) / .6)); kn = n % 2 ? lerp(0, 1, e) : lerp(1, 0, e); }
  GA.toggle(775, 650, .84 * spr(t, a + .15, .5), kn);
  if (kW < 1) { c.save(); c.globalAlpha = 1 - kW; pill(TX.almost, 775, 786, spr(t, W_.almost, .45), { size: 46, kind: 'gold' });
    const kg = spr(t, W_.barely - .1, .5); if (kg > 0) { c.save(); c.globalAlpha = (1 - kW) * .34 * Math.min(1, kg); GA.butter(775, 960, .6 * kg, { shadow: false, rot: -.05 }); c.restore(); pill(TX.barely, 775, 1090, kg, { size: 40, kind: 'cream' }); } c.restore(); }
  if (gold) pill(TX.choice, 775, 786, spr(t, W_.choice - .05, .45), { size: 58 });
  const g = hopIn(t, a - .1, 1, { from: 800 }), flip = Math.abs(Math.cos(Math.PI * kW)); g.lift = (g.lift || 0) + hop(t, W_.choice, 40, .4);
  c.save(); c.translate(330, 0); c.scale(Math.max(.02, flip), 1); sprite(kW < .5 ? 'winkR' : 'winkW', 0, 1560, 720, g); c.restore(); if (gold && kW >= 1) GX.bands(false, true);
  say(t, 300, 1448, { tail: 'up', max: 520 });
}

/* ---------- 6. Chardonnay, from Burgundy to California ---------- */
function sChard(t) {
  footage('chard'); GX.shade(0, 860, .88, 0); GX.shade(900, H, 0, .86); const a = S.chard;
  rise(TX.classic, 540, 404, 84, st(t, a - .08, .4), { it: true, col: P.gold2, sh: 'rgba(10,3,6,.7)' }); slam(TX.chard, 540, 560, fit(TX.chard, 158, 960), st(t, W_.chard - .08, .5), { col: '#fff8ee', sh: 'rgba(10,3,6,.75)', sb: 34 });
  const A = [190, 1250], B = [700, 1250], Cc = [445, 960], pt = (u) => [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * Cc[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * Cc[1] + u * u * B[1]];
  const go = io(st(t, W_.burg + .25, Math.max(.9, W_.cal - W_.burg + .35))), kA = spr(t, W_.burg - .15, .45), kB = spr(t, W_.cal - .1, .45);
  c.save(); c.setLineDash([4, 26]); c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = '#fff8ee'; c.shadowColor = 'rgba(10,3,6,.6)'; c.shadowBlur = 12; c.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(i / 40 * go); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } if (go > 0) c.stroke(); c.restore();
  GA.pin(A[0], A[1], 1, kA); pill(TX.burg, A[0] + 10, A[1] + 66, kA, { size: 40, kind: 'cream' }); GA.pin(B[0], B[1], 1, kB, { cols: [P.gold2, P.gold], dot: P.wine }); pill(TX.cal, B[0], B[1] + 66, kB, { size: 40, kind: 'cream' });
  const p = pt(go), g = hopIn(t, a - .05, 3, { from: 700, amp: .6 }); g.lift = (g.lift || 0) + (go > 0 && go < 1 ? Math.abs(Math.sin(t * 9)) * 16 : 0); sprite('trav', p[0] + 6, p[1] - 6, 330, g);
  say(t, 540, 1448, { center: true, tail: 'none', max: 560 });
}

/* ---------- 7. Riesling and Sauvignon Blanc usually skip it ---------- */
function sFresh(t) {
  GX.bgGreen(t); const a = S.fresh; rise(TX.ries, 540, 446, 136, st(t, a - .08, .4), { col: P.wine2 }); rise(TX.and, 540, 556, 84, st(t, W_.sauv - .12, .4), { col: P.plum });
  const kn = 1 - ez.spring(st(t, W_.skip - .08, .5)); GA.toggle(790, 720, .82 * spr(t, a + .2, .5), kn); pill(TX.skip, 772, 852, spr(t, W_.skip + .08, .45), { size: 42 });
  const k1 = spr(t, W_.fresh - .05, .5), k2 = spr(t, W_.fresh + .12, .5); if (k1 > 0) GA.lemon(850, 1010, .95 * k1, { rot: t * .5 }); if (k2 > 0) { c.save(); c.translate(712, 1034); c.scale(k2, k2); GA.apple(0, 0, .62, { rot: -.15 }); c.restore(); }
  pill(TX.fresh, 775, 1172, spr(t, W_.fresh + .25, .45), { size: 42, kind: 'cream' });
  const g = hopIn(t, a - .1, 5, { from: 800 }); g.lift = (g.lift || 0) + hop(t, W_.fresh, 36, .45); sprite('cool', 345, 1562, 700, g); GX.bands(false, true); say(t, 300, 1448, { tail: 'up', max: 520 });
}

/* ---------- 8. the point: not the grape, a choice made in the cellar ---------- */
function sPay(t) {
  GX.bgCellar(t); const a = S.pay; rise(TX.pay1, 540, 424, 104, st(t, a - .05, .4), LIGHT); rise(TX.pay2, 540, 540, 104, st(t, W_.grape - .25, .4), LIGHT);
  slam(TX.pay3, 540, 716, 138, st(t, W_.its - .25, .5), { it: true, col: P.gold2, rot: -.025, sh: 'rgba(10,3,6,.75)', sb: 30 }); rise(TX.pay4, 540, 836, 96, st(t, W_.cellar - .3, .4), { it: true, col: P.gold2, sh: 'rgba(10,3,6,.7)' });
  const g = hopIn(t, a - .1, 6, { from: 760 }); g.lift = (g.lift || 0) + hop(t, W_.cellar, 50, .5); sprite('barrel', 540, 1600, 650, g); sparks(540, 1180, st(t, W_.cellar + .05, .8), 14, 330);
}

/* ---------- 9. did you know? send it to that friend ---------- */
function sAsk(t) {
  GX.bgCream(t, { blobs: [[840, 1060, 640, P.blush], [150, 640, 380, '#fdeedd']] }); const a = S.ask, l2 = LN('ask', 1), t2 = l2 ? l2.t : 1e5;
  rise(TX.know1, 540, 478, 176, st(t, a - .1, .4), { col: P.wine2 }); const kk = st(t, a + .22, .5); if (kk > 0) { const w = TW(TX.know2, 214, { it: true }); c.fillStyle = P.gold2; rr(540 - w / 2 - 10, 684, (w + 20) * ez.outQ(kk), 26, 13); c.fill(); }
  slam(TX.know2, 540, 676, 214, kk, { it: true, col: P.wine, rot: -.03 });
  const g = hopIn(t, a - .05, 7, { from: 800 }); g.lift = (g.lift || 0) + hop(t, t2, 40, .45); sprite('winkW', 400, 1560, 720, g);
  if (t >= t2) for (let i = 0; i < 3; i++) { const u = ((t - t2) * .8 + i / 3) % 1, x = lerp(650, 1010, u), y = lerp(1180, 880, u) - Math.sin(u * 3.14) * 90; c.save(); c.globalAlpha = Math.sin(u * 3.14); GA.plane(x, y, .9 + u * .5, -.62 - Math.cos(u * 3.14) * .25, P.wine); c.restore(); }
  GX.bands(false, true); say(t, 300, 1448, { tail: 'up', max: 520 });
}

/* ---------- 10. the ending: four calm screens, one idea each ---------- */
function storeBadge(x, y, k, small, big, play) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); rr(-215, -62, 430, 124, 24); c.fillStyle = '#12060c'; c.fill(); c.strokeStyle = 'rgba(243,213,140,.6)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#fff8ee'; if (play) { c.beginPath(); c.moveTo(-170, -34); c.lineTo(-116, 0); c.lineTo(-170, 34); c.closePath(); c.fill(); } else { rr(-172, -40, 50, 80, 10); c.fill(); c.fillStyle = '#12060c'; rr(-165, -30, 36, 54, 4); c.fill(); }
  T(small, -92, -14, 27, { sans: true, w: 500, al: 'left', col: '#fff8ee' }); T(big, -92, 34, 44, { sans: true, w: 700, al: 'left', col: '#fff8ee' }); c.restore(); }
function sEnd(t) {
  const a = S.end, l = LN('end'), T1 = l.t + l.d * .2, T2 = l.t + l.d * .58, T3 = l.t + l.d + .15, u = t - a; GX.bgPlum(t, { glow: [540, 760, 900, .3], seed: 11 });
  const logo = (x, y, r, k) => { if (k <= 0) return; ringDisc(x, y, r, k, { lw: Math.max(6, r * .04) }); const im = IMG.logo, w = r * 1.5 * k; c.drawImage(im, x - w / 2, y - w / 2 * im.height / im.width + r * .02, w, w * im.height / im.width); };
  const word = (y, ww, k) => { if (k <= 0) return; const wm = IMG.wm; c.save(); c.translate(540, y); c.scale(k, k); c.drawImage(wm, -ww / 2, -ww / 2 * wm.height / wm.width, ww, ww * wm.height / wm.width); c.restore(); };
  if (t < T1) { logo(540, 700, 280, spr(t, a + .02, .6)); word(1150, 700, spr(t, a + .3, .5)); return; }
  if (t < T3) { const n = t < T2 ? 0 : 1, t0 = n ? T2 : T1; logo(540, 420, 120, 1);
    rise(n ? TX.end2a : TX.end1a, 540, 700, 112, st(t, t0, .4), LIGHT); slam(n ? TX.end2b : TX.end1b, 540, 850, 140, st(t, t0 + .12, .5), { it: true, col: P.gold2, rot: -.02, sh: 'rgba(10,3,6,.7)' });
    pill(n ? TX.end2s : TX.end1s, 540, 980, spr(t, t0 + .3, .45), { size: 44, kind: 'cream' }); sprite(n ? 'party' : 'trophy', 540, 1640, 560, hopIn(t, t0 + .05, n * 3, { from: 700 }));
    for (let d = 0; d < 2; d++) { c.fillStyle = d === n ? P.gold2 : 'rgba(255,248,238,.3)'; c.beginPath(); c.arc(520 + d * 40, 1056, 9, 0, TAU); c.fill(); } return; }
  word(420, 620, spr(t, T3, .5)); const uk = spr(t, T3 + .15, .5), pu = 1 + .02 * Math.sin(u * 5); c.save(); c.translate(540, 700); c.scale(uk * pu, uk * pu); c.shadowColor = 'rgba(10,3,6,.45)'; c.shadowBlur = 40; c.shadowOffsetY = 14; rr(-440, -78, 880, 156, 78); c.fillStyle = '#fffdf9'; c.fill(); c.shadowColor = 'transparent';
  T(TX.url, 0, 26, fit(TX.url, 78, 780, { sans: true, w: 800 }), { sans: true, w: 800, col: P.wine2 }); c.restore();
  storeBadge(310, 930, spr(t, T3 + .4, .45), TX.soon, 'App Store', false); storeBadge(770, 930, spr(t, T3 + .52, .45), TX.soon, 'Google Play', true);
  sprite('laptop', 540, 1660, 600, hopIn(t, T3 + .25, 8, { from: 760 }));
}

/* ---------- the frame ---------- */
const SCN = { hook: sHook, malo: sMalo, name: sName, diac: sDiac, reds: sReds, chard: sChard, fresh: sFresh, pay: sPay, ask: sAsk, end: sEnd };
/* the pictures in order: [scene, when it starts, how it arrives] ('hook2' and 'whites' continue the picture before them) */
const LEAD = .2, VIS = [['hook', 0, 'cut'], ['malo', S.malo - .34, 'iris'], ['name', S.name - LEAD, 'wave'], ['diac', S.diac - LEAD, 'wave'], ['reds', S.reds - LEAD, 'wave'], ['chard', S.chard - LEAD, 'wave'], ['fresh', S.fresh - LEAD, 'wave'], ['pay', S.pay - LEAD, 'wave'], ['ask', S.ask - LEAD, 'wave'], ['end', S.end - LEAD, 'wave']];
const WAVE = { name: P.wine2, diac: '#3a1238', reds: '#7a1736', chard: P.gold, fresh: '#cfe3a4', pay: P.plum, ask: '#fbe9ee', end: P.wine };
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H);
  let i = 0; VIS.forEach((v, n) => { if (t >= v[1]) i = n; }); const [name, at, how] = VIS[i];
  if (how === 'iris' && t < at + .55) { SCN[VIS[i - 1][0]](t); const lens = lensAt(); GX.iris(t, at, .55, lens[0], lens[1], () => SCN[name](t)); } else SCN[name](t);
  if (name !== 'end') { GX.topBar(t, true); GX.progress(t, true); }
  const nx = VIS[i + 1]; if (nx && nx[2] === 'wave') GX.wave(t, nx[1], { col: WAVE[nx[0]] || P.wine }); if (how === 'wave') GX.wave(t, at, { col: WAVE[name] || P.wine });
  const fin = seg(t, 0, .3); if (fin < 1) { c.fillStyle = `rgba(29,6,19,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
