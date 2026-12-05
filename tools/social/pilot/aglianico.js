/* Reel "Aglianico: the Barolo of the South" (Dec 2026) — uses kit.js, uses art.js. Taurasi (Avellino, Campania), DOC in 1970 and DOCG
   since 1993, nicknamed the 'Barolo del Sud'; in Basilicata Aglianico grows on Monte Vulture, an extinct volcano; one of the last grapes
   picked in Italy, sometimes in November; powerful tannins and high acidity; black cherry and plum, with age leather and tobacco;
   Taurasi must age at least 3 years, one in wood; the name may come from 'ellenico' (Greek), an unproven theory (Wikipedia, "Taurasi
   (wine)"; Wine Scholar Guild, "The renaissance of Taurasi"; greenMe, "Taurasi, il Barolo del Sud"; WSET Level 3). Maps from Natural
   Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'vulture', 'late', 'struct', 'aroma', 'aging', 'name', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-pressing-grapes-in-basket-press.webp'], ['map', 'tools/social/pilot/aglianicomap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.AGLIANICOMAP); };
const T = {
  bar: wordT(LI('hook'), 'barolo', .4), seg2: wordT(LI('hook'), 'segreto', .65), agl: wordT(LI('hook'), 'laglianico', .97),
  cam: wordT(LI('where'), 'campania', .1), ave: wordT(LI('where'), 'avellino', .3), tau: wordT(LI('where'), 'taurasi', .6), docg: wordT(LI('where'), 'docg', .75),
  bas: wordT(LI('vulture'), 'basilicata', .15), vul: wordT(LI('vulture'), 'vulture', .55), spe: wordT(LI('vulture'), 'spento', .97),
  ult: wordT(LI('late'), 'ultime', .2), nov: wordT(LI('late'), 'novembre', .97),
  tan: wordT(LI('struct'), 'tannini', .35), aci: wordT(LI('struct'), 'acidità', .97),
  cil: wordT(LI('aroma'), 'ciliegia', .2), pru: wordT(LI('aroma'), 'prugna', .45), cuo: wordT(LI('aroma'), 'cuoio', .8), tab: wordT(LI('aroma'), 'tabacco', .97),
  inv: wordT(LI('aging'), 'invecchiare', .3), tre: wordT(LI('aging'), 'tre', .5), leg: wordT(LI('aging'), 'legno', .97),
  ell: wordT(LI('name'), 'ellenico', .5), ipo: wordT(LI('name'), 'unipotesi', .97),
  p2: wordT(LI('pay'), 'aspettare', .9),
};
const RED = ['#5a1030', '#24040e'];
/* ---------- drawings ---------- */
function italyMap(t, hl, cam) {   // southern Italy; hl: {region: k} highlighted
  sea(false); if (!AM) return null; const M = AM.it, [cx, cy, s] = cam; const layers = [['ITA', K.land, '#8a6a3a', 2.5]];
  ['Lazio', 'Molise', 'Apulia', 'Calabria', 'Campania', 'Basilicata'].forEach((r) => { const k = hl[r] || 0; layers.push(['ITA:' + r, k > 0 ? `rgba(217,178,122,${Math.min(1, k)})` : null, 'rgba(138,106,58,.6)', 1.5]); });
  drawMap(M, s, cx, cy, layers); return { M, cx, cy, s }; }
function volcano(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a7a6a'; c.beginPath(); c.moveTo(-170, 60); c.lineTo(-50, -100); c.lineTo(50, -100); c.lineTo(170, 60); c.closePath(); c.fill();
  c.fillStyle = '#6a5a4a'; c.beginPath(); c.ellipse(0, -100, 52, 14, 0, 0, 7); c.fill(); c.fillStyle = '#7ab04a'; c.beginPath(); c.moveTo(-170, 60); c.lineTo(-110, -20); c.lineTo(110, -20); c.lineTo(170, 60); c.closePath(); c.fill();
  c.fillStyle = '#4f7a2a'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-120 + i * 40, 30, 7, 0, 7); c.fill(); } c.restore(); }
function meterV(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 50, y - h, 100, h, 50); c.fill(); c.fillStyle = col; const hh = Math.max(100, h * v * Math.min(1, k)); rr(x - 50, y - hh, 100, hh, 50); c.fill(); c.restore(); tag(lab, x, y + 64, k, true, 36); }
function temple(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#cbb894'; c.beginPath(); c.moveTo(-280, -150); c.lineTo(0, -280); c.lineTo(280, -150); c.closePath(); c.fill(); c.fillRect(-290, -150, 580, 40);
  for (let i = 0; i < 6; i++) { const x0 = -250 + i * 100; c.fillStyle = '#e0d2b2'; c.fillRect(x0, -110, 46, 300); c.fillStyle = 'rgba(122,96,58,.45)'; for (let j = 1; j < 4; j++) c.fillRect(x0 + j * 11, -110, 3, 300); } c.fillStyle = '#bfae8a'; c.fillRect(-300, 190, 600, 40); c.fillRect(-320, 230, 640, 30); c.restore(); }
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); bunch(330, 1080, 1.4, pop(t, .35, .5), GR.black, t, 3); glass(780, 1250, 1, RED[0], RED[1], .65, t * Math.min(1, pop(t, T.agl - .6, .45))); }
function shWhere(t) { if (!AM) { sea(false); return; } const M = AM.it, [tx, ty] = M.pt.taurasi; const cm = camEase([[0, 500, 440, 1.02], [T.ave - .4, tx, ty + 30, 2.1]], t); const m = italyMap(t, { Campania: seg(t, T.cam - .3, T.cam + .3) }, cm);
  const [px, py] = mapAt(M, 'taurasi', cm[2], cm[0], cm[1]); pin(px, py, pop(t, T.tau - .3, .45)); tag('Taurasi', px, py + 60, pop(t, T.tau - .2, .45), false, 40); tag(TX.campania, 540, 470, pop(t, T.cam - .2, .45), true, 46);
  medal(860, 1250, .9, pop(t, T.docg - .3, .45), 'DOCG'); tag(TX.docg, 860, 1420, pop(t, T.docg - .1, .45), true, 36); vignette(); }
function shVulture(t) { if (!AM) { sea(false); return; } const M = AM.it, [vx, vy] = M.pt.vulture; const cm = camEase([[0, 491, 385, 2.1], [S.vulture + .3, vx, vy + 40, 2.3]], t); italyMap(t, { Campania: 1, Basilicata: seg(t, T.bas - .3, T.bas + .3) }, cm);
  const [px, py] = mapAt(M, 'vulture', cm[2], cm[0], cm[1]); volcano(px, py - 20, .7, pop(t, T.vul - .4, .45)); tag(TX.vulture, 540, 470, pop(t, T.bas - .2, .45), true, 46); tag(TX.volcano, px, py + 90, pop(t, T.spe - .4, .45), false, 40); vignette(); }
function shLate(t) { bgPaper(t, .1); calendarPage(760, 700, .6, pop(t, T.nov - .5, .45), '11', ''); tag(TX.late, 540, 470, pop(t, T.ult - .2, .45), true, 40); bunch(330, 1080, 1.2, 1, GR.black, t, 3);
  [[180, 860, .7, .4], [480, 840, .6, -.4], [300, 780, .5, .2]].forEach(([x, y, s, r]) => vineLeaf(x, y, s, seg(t, S.late, T.nov), r)); }
function shStruct(t) { bgPaper(t, .1); glass(250, 1200, .95, RED[0], RED[1], .65, t); meterV(560, 1300, 620, .9, pop(t, T.tan - .4, .45), '#7a1a3a', TX.tannin); meterV(880, 1300, 620, .85, pop(t, T.aci - .5, .45), '#5aa84a', TX.acid); }
function shAroma(t) { bgPaper(t, .1); glass(300, 1250, 1.05, RED[0], RED[1], .65, t); [['blackcherry', 780, 600, T.cil], ['plum', 780, 840, T.pru], ['leather', 780, 1080, T.cuo], ['tobacco', 780, 1320, T.tab]].forEach(([k, x, y, a]) => aromaDisc(k, x, y, pop(t, a - .4, .45), null, { r: 95 })); }
function shAging(t) { bgPaper(t, .1); barrelS(540, 1180, 1.2, pop(t, S.aging + .05, .45)); [1, 2, 3].forEach((n, i) => calendarPage(260 + i * 280, 700, .4, pop(t, T.inv - .2 + i * .2, .4), String(n), '')); tag(TX.aging, 540, 470, pop(t, T.leg - .5, .45), true, 40); }
function shName(t) { bgPaper(t, .1); temple(540, 1050, 1, pop(t, S.name + .05, .45)); tag(TX.greek, 540, 520, pop(t, T.ell - .2, .45), true, 50); qmark(860, 700, 70, pop(t, T.ipo - .6, .45)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(420, 1260, .95, RED[0], RED[1], .65, t); bunch(780, 1180, .8, 1, GR.black, t, 3); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.vulture - .05, shVulture, 0, 0], [S.late - .05, shLate, 0, 1], [S.struct - .05, shStruct, 0, 1], [S.aroma - .05, shAroma, 0, 1],
  [S.aging - .05, shAging, 0, 1], [S.name - .05, shName, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
