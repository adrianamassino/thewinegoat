/* Reel "365 days in a glass" (Dec 2026, no words: for every account and country) — uses kit.js, uses art.js.
   A year in the vineyard in real footage (Pixabay, Pixabay Content License; cut in footage.py, never committed): winter frost, snow,
   spring mist, green rows, summer light, ripening bunches, autumn leaves, the pour, a cellar dressed for Christmas, a toast.
   Drawn over it: only numbers (the month, 01–12, on a ring that fills through the year) and, at the end, the one fact:
   a 75 cl bottle takes about 1.2 kg of grapes, roughly 600 berries (common industry estimate; berries weigh about 1–2 g). */
'use strict';
const ASC = TL.lines.map((l) => l.scene);
kitScenes(ASC); KIT.noCaps = ASC; S.ask = S.end;
const MO = TL.lines.map((l) => l.m || 0);   // the month each shot stands for
function shotFoot(t) {}                       // the footage shows through: nothing drawn
function snowfall(t, a) { if (a <= 0) return; c.save(); for (let i = 0; i < 70; i++) { const sp = 50 + rnd(i) * 80, y = ((t * sp + rnd(i * 3) * H) % (H + 40)) - 20, x = rnd(i * 7) * W + Math.sin(t * .7 + i) * 26;
  c.fillStyle = `rgba(255,250,235,${(.25 + .55 * rnd(i * 5)) * a})`; c.beginPath(); c.arc(x, y, 2 + rnd(i * 11) * 4, 0, 7); c.fill(); } c.restore(); }
function grapeIcon(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const P = [[0, -30], [-22, -30], [22, -30], [-11, -8], [11, -8], [0, 14], [-22, 14], [22, 14], [-11, 36], [11, 36], [0, 58]];
  c.strokeStyle = '#6b8a3a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(6, -66, 22, -72); c.stroke();
  P.forEach(([a, b]) => { const g = c.createRadialGradient(a - 4, b - 4, 1, a, b, 13); g.addColorStop(0, '#b06ad0'); g.addColorStop(1, '#4a1660'); c.fillStyle = g; c.beginPath(); c.arc(a, b, 12, 0, 7); c.fill(); }); c.restore(); }
function bottleIcon(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a3a26'; c.beginPath(); c.moveTo(-10, -80); c.lineTo(10, -80); c.lineTo(10, -40); c.quadraticCurveTo(28, -30, 28, -10); c.lineTo(28, 70); c.quadraticCurveTo(28, 80, 18, 80);
  c.lineTo(-18, 80); c.quadraticCurveTo(-28, 80, -28, 70); c.lineTo(-28, -10); c.quadraticCurveTo(-28, -30, -10, -40); c.closePath(); c.fill(); c.fillStyle = K.goldL; rr(-11, -88, 22, 16, 4); c.fill(); c.fillStyle = '#f6ecd4'; rr(-22, 10, 44, 40, 4); c.fill(); c.restore(); }
/* the year ring: bottom centre, the month number inside, the ring filling month by month */
function yearRing(t) { const fl = TL.lines.find((x) => x.scene === 'fact'), e = fl ? fl.t + .2 : S.end; if (t > e + .3) return; const a = Math.min(seg(t, .2, .8), 1 - seg(t, e - .4, e + .1)); if (a <= 0) return;
  let i = 0; TL.lines.forEach((l, j) => { if (t >= l.t - .02) i = j; }); const m = MO[i]; if (!m) return; const l = TL.lines[i], prevM = i ? MO[i - 1] : 0;
  const fill = (lerp(prevM || 0, m, io(seg(t, l.t, l.t + .7)))) / 12, x = 540, y = 1330, r = 118;
  c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 30; c.fillStyle = 'rgba(14,8,10,.42)'; c.beginPath(); c.arc(x, y, r + 22, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.lineCap = 'round'; c.strokeStyle = 'rgba(255,250,235,.22)'; c.lineWidth = 12; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.strokeStyle = '#f3d488'; c.lineWidth = 12; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(.002, fill)); c.stroke();
  for (let k = 0; k < 12; k++) { const an = -Math.PI / 2 + k / 12 * Math.PI * 2; c.fillStyle = k < Math.round(fill * 12) ? '#f3d488' : 'rgba(255,250,235,.35)'; c.beginPath(); c.arc(x + Math.cos(an) * (r + 30), y + Math.sin(an) * (r + 30), 4, 0, 7); c.fill(); }
  const pk = seg(t, l.t, l.t + .35), z = m !== prevM ? lerp(1.25, 1, out(pk)) : 1; c.translate(x, y + 6); c.scale(z, z); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 16;
  txt(String(m).padStart(2, '0'), 0, 0, 112, { serif: true, w: 800, col: '#fffaf0' }); c.restore(); }
/* the fact: ≈600 berries → 1 bottle, over the toast */
function fact(t) { const l = TL.lines.find((x) => x.scene === 'fact'); if (!l) return; const a = Math.min(seg(t, l.t + .2, l.t + .7), 1 - seg(t, l.t + l.d - .3, l.t + l.d + .1)); if (a <= 0) return;
  const n = Math.round(lerp(0, 600, out(seg(t, l.t + .3, l.t + 1.9)))); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; c.fillStyle = 'rgba(14,8,10,.62)'; rr(70, 380, 940, 380, 70); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(243,212,136,.7)'; c.lineWidth = 4; rr(84, 394, 912, 352, 60); c.stroke();
  grapeIcon(190, 570, 1.7); txt('≈' + n, 478, 585, 146, { serif: true, w: 800, col: '#fffaf0' });
  const ak = seg(t, l.t + 1.9, l.t + 2.4); if (ak > 0) { c.globalAlpha = a * ak; txt('=', 735, 580, 140, { serif: true, w: 800, col: '#f3d488' }); bottleIcon(870, 570, 1.9 * lerp(.6, 1, out(ak))); } c.restore(); }
function shEndA(t) { const a = S.end; bgPaper(t, .25);
  const lk = pop(t, a + .05, .5); if (lk > 0) { c.save(); c.translate(540, 700); c.scale(lk, lk); c.fillStyle = K.foam; c.beginPath(); c.arc(0, 11, 330, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 6; c.stroke(); const im = IMG.logo; c.drawImage(im, -260, -260 * im.height / im.width + 6, 520, 520 * im.height / im.width); c.restore(); }
  const wk = pop(t, a + .35, .4); if (wk > 0) { c.save(); c.translate(540, 1230); c.scale(wk, wk); const wm = IMG.wmd; c.drawImage(wm, -360, -360 * wm.height / wm.width, 720, 720 * wm.height / wm.width); c.restore(); }
  const uk = pop(t, a + .7, .4); if (uk > 0) { c.save(); c.translate(540, 1470); c.scale(uk, uk); rr(-380, -68, 760, 136, 68); c.fillStyle = K.ink; c.fill(); fitTxt('thewinegoat.com', 0, 5, 66, 680, { w: 800, col: K.goldL }); c.restore(); } }
KIT.overlay = (t, dark) => { const tl = TL.lines.find((x) => x.scene === 'toast'); snowfall(t, tl ? seg(t, tl.t - 2.6, tl.t - 1.6) * (1 - seg(t, S.end - .3, S.end)) : 0); yearRing(t); fact(t); };
SH = TL.lines.filter((l) => l.scene !== 'end').map((l, i) => [i ? l.t - .05 : 0, shotFoot, 1, 0]).concat([[S.end, shEndA, 0, 1]]);
