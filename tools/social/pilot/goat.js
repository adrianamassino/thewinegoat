/* The animated goat. It is drawn in parts (legs, body, arms, head, ears, horns, eyes, mouth) so that each part can move,
   and it follows the look of the brand illustrations in img/goat-*.webp: fluffy cream coat, long ridged horns swept back,
   big drooping ears lined in pink, large amber eyes with lashes, small pink nose, dark hooves, vine leaves and grapes.
   drawGoat(c, t, p): c = canvas 2d context, t = seconds, p = {
     x, y        feet position        s      scale (1 = about 660 px tall)
     walk 0..1   legs and arms swing  talk 0..1  mouth opens and closes, head nods
     wave 0..1   left arm waves       point 0..1 left arm points up and out
     cheer 0..1  glass raised         jump  px   body lifted (the shadow stays)
     look -1..1  eyes left/right      tilt  rad  head tilt   happy 0..1 eyes smile shut   wink 0..1 one eye shut
     flip        true = mirrored } */
'use strict';
(function () {
  const G = { coat: '#fff4e3', shade: '#f3dcc0', line: '#8a5a3a', pink: '#f29a90', pinkD: '#e27f78', horn: '#6b3f22', hornL: '#a8733f', hoof: '#3f2a1d', wine: '#7a1230', leaf: '#5d8a3a', leafD: '#3f6a28', grape: '#7a2248', grapeL: '#a83a6a' };
  const L = (a, b, k) => a + (b - a) * k, cl = (x) => Math.max(0, Math.min(1, x));
  function fluff(c, cx, cy, rx, ry, n, amp, rot = 0) {     // closed outline with soft tufts of fur
    c.beginPath(); for (let i = 0; i <= n; i++) { const a0 = rot + (i / n) * 6.2832, a1 = rot + ((i + .5) / n) * 6.2832, x = cx + Math.cos(a0) * rx, y = cy + Math.sin(a0) * ry;
      if (!i) { c.moveTo(x, y); continue; } const pa = rot + ((i - .5) / n) * 6.2832; c.quadraticCurveTo(cx + Math.cos(pa) * (rx + amp), cy + Math.sin(pa) * (ry + amp), x, y); void a1; } c.closePath(); }
  function limb(c, x, y, a1, l1, a2, l2, w) {              // two-segment limb ending in a dark hoof
    const ex = x + Math.sin(a1) * l1, ey = y + Math.cos(a1) * l1, hx = ex + Math.sin(a2) * l2, hy = ey + Math.cos(a2) * l2, dx = Math.sin(a2), dy = Math.cos(a2);
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = G.line; c.lineWidth = w + 9; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(hx + dx * 22, hy + dy * 22); c.stroke();
    c.strokeStyle = G.coat; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = G.hoof; c.lineWidth = w; c.beginPath(); c.moveTo(hx + dx * 4, hy + dy * 4); c.lineTo(hx + dx * 22, hy + dy * 22); c.stroke();
    c.strokeStyle = G.coat; c.lineWidth = w * .5; c.beginPath(); c.moveTo(hx - dx * 6, hy - dy * 6); c.lineTo(hx - dx * 2, hy - dy * 2); c.stroke();      // fur falling over the hoof
    return [hx, hy];
  }
  function glass(c, x, y, rot, slosh) {
    c.save(); c.translate(x, y); c.rotate(rot); c.lineJoin = 'round';
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -52); c.stroke(); c.beginPath(); c.moveTo(-24, 8); c.lineTo(24, 8); c.stroke();
    c.beginPath(); c.moveTo(-40, -150); c.bezierCurveTo(-48, -86, -22, -54, 0, -52); c.bezierCurveTo(22, -54, 48, -86, 40, -150); c.closePath(); c.fillStyle = 'rgba(255,255,255,.22)'; c.fill();
    c.save(); c.clip(); c.fillStyle = G.wine; c.beginPath(); c.moveTo(-60, -108 + slosh * 10); c.quadraticCurveTo(0, -116 - slosh * 6, 60, -108 - slosh * 10); c.lineTo(60, -40); c.lineTo(-60, -40); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-30, -100, 9, 34); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-40, -150); c.bezierCurveTo(-48, -86, -22, -54, 0, -52); c.bezierCurveTo(22, -54, 48, -86, 40, -150); c.stroke(); c.restore();
  }
  function horn(c, sd) {                                   // long, ridged, swept back in one curve
    c.save(); c.scale(sd, 1); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(14, -74); c.bezierCurveTo(30, -200, 150, -286, 262, -214); c.bezierCurveTo(170, -236, 96, -180, 70, -62); c.closePath();
    const g = c.createLinearGradient(20, -80, 250, -230); g.addColorStop(0, G.hornL); g.addColorStop(.5, G.horn); g.addColorStop(1, '#4a2a16'); c.fillStyle = g; c.fill(); c.strokeStyle = '#4a2a16'; c.lineWidth = 4; c.stroke();
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(40,20,8,.5)';
    for (const [a, b, d, e] of [[26, -112, 66, -96], [36, -150, 78, -128], [56, -186, 96, -158], [84, -216, 118, -184], [118, -238, 144, -204], [156, -250, 172, -218], [196, -248, 204, -222]]) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d) / 2 + 6, (b + e) / 2 - 8, d, e); c.stroke(); }
    c.restore();
  }
  function ear(c, sd, wig) {                               // big, soft, drooping to the side
    c.save(); c.scale(sd, 1); c.translate(84, -22); c.rotate(.12 + wig); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(70, -66, 168, -40, 196, 30); c.bezierCurveTo(140, 70, 50, 62, 0, 22); c.closePath(); c.fillStyle = G.coat; c.fill(); c.strokeStyle = G.line; c.lineWidth = 4.5; c.stroke();
    c.beginPath(); c.moveTo(22, -4); c.bezierCurveTo(74, -38, 140, -22, 168, 26); c.bezierCurveTo(124, 48, 62, 42, 22, 14); c.closePath(); const g = c.createLinearGradient(20, 0, 170, 30); g.addColorStop(0, G.pinkD); g.addColorStop(1, G.pink); c.fillStyle = g; c.fill();
    c.restore();
  }
  function leaf(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(0, 26);
    for (const [a, b, d, e] of [[-16, 20, -34, 8], [-24, -2, -40, -16], [-18, -20, -18, -36], [-6, -26, 0, -44], [6, -26, 18, -36], [18, -20, 40, -16], [24, -2, 34, 8], [16, 20, 0, 26]]) c.quadraticCurveTo(a, b, d, e);
    c.closePath(); c.fillStyle = G.leaf; c.fill(); c.strokeStyle = G.leafD; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(0, 24); c.lineTo(0, -30); c.moveTo(0, 6); c.lineTo(-22, -8); c.moveTo(0, 6); c.lineTo(22, -8); c.stroke(); c.restore(); }
  function grapes(c, x, y, s, sway) { c.save(); c.translate(x, y); c.rotate(sway); c.scale(s, s);
    for (const [gx, gy] of [[-14, 0], [14, 0], [0, 4], [-8, 22], [8, 22], [0, 42], [-22, 18], [22, 18]]) { c.beginPath(); c.arc(gx, gy, 13, 0, 7); c.fillStyle = G.grape; c.fill(); c.strokeStyle = '#4d1230'; c.lineWidth = 2.5; c.stroke(); c.beginPath(); c.arc(gx - 4, gy - 4, 4, 0, 7); c.fillStyle = G.grapeL; c.fill(); }
    c.restore(); }
  window.drawGoat = function (c, t, p) {
    const s = p.s || 1, walk = p.walk || 0, talk = p.talk || 0, wave = p.wave || 0, point = p.point || 0, cheer = p.cheer || 0, happy = p.happy || 0;
    const ph = t * 9, sw = Math.sin(ph) * .55 * walk, bob = Math.abs(Math.sin(ph)) * 10 * walk, br = Math.sin(t * 2.4) * .012;
    c.save(); c.translate(p.x, p.y); c.scale((p.flip ? -1 : 1) * s, s);
    c.save(); c.globalAlpha = .28 * (1 - cl((p.jump || 0) / 260) * .6); c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 8, 140 - (p.jump || 0) * .25, 20, 0, 0, 7); c.fill(); c.restore();
    c.translate(0, -(p.jump || 0) - bob);
    const sq = 1 + br; c.scale(1 / Math.sqrt(sq), sq);
    // fluffy tail
    c.save(); c.translate(-96, -196); c.rotate(-.5 + Math.sin(t * 7) * .22); fluff(c, -26, 0, 34, 22, 7, 10); c.fillStyle = G.coat; c.fill(); c.strokeStyle = G.line; c.lineWidth = 4.5; c.stroke(); c.restore();
    // legs
    const tuck = cl((p.jump || 0) / 120) * .5;
    limb(c, -44, -150, sw - tuck, 72, sw * .4 + (sw < 0 ? -.5 * walk : 0) + tuck * 1.6, 62, 42);
    limb(c, 44, -150, -sw + tuck, 72, -sw * .4 + (sw > 0 ? -.5 * walk : 0) - tuck * 1.6, 62, 42);
    // body: a soft pear of fur
    c.lineJoin = 'round'; fluff(c, 0, -236, 104, 132, 18, 9, t * 0); const bg = c.createLinearGradient(-110, -360, 110, -110); bg.addColorStop(0, G.coat); bg.addColorStop(1, G.shade); c.fillStyle = bg; c.fill(); c.strokeStyle = G.line; c.lineWidth = 4.5; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(4, -214, 60, 84, 0, 0, 7); c.fill();
    // arms: right one holds the glass, left one is free to wave and point
    const wv = Math.sin(t * 11) * .35 * wave;
    const la1 = L(L(.5 + sw * .5, 2.5, wave), 2.2, point), la2 = L(L(.2 + sw * .4, 2.9 + wv, wave), 2.15, point);
    const ra1 = L(-.6 - sw * .3, -2.35, cheer), ra2 = L(-1.75, -2.9, cheer);
    const [gx, gy] = limb(c, -88, -310, ra1, 72, ra2, 62, 34);
    glass(c, gx - 6, gy - 10, L(-.18, .05, cheer) + Math.sin(t * 3) * .04, Math.sin(t * 6) * (walk + cheer));
    limb(c, 88, -310, la1, 72, la2, 64, 34);
    // chest fluff, vine leaves and a bunch of grapes on the shoulder
    c.fillStyle = G.coat; c.strokeStyle = G.line; c.lineWidth = 4; c.beginPath(); c.moveTo(-58, -356); c.quadraticCurveTo(-40, -318, -24, -340); c.quadraticCurveTo(-8, -306, 6, -338); c.quadraticCurveTo(24, -310, 36, -342); c.quadraticCurveTo(52, -322, 60, -356); c.closePath(); c.fill(); c.stroke();
    const sway = Math.sin(t * 3 + walk * ph) * (.06 + walk * .12);
    leaf(c, 62, -350, .95, .5 + sway); leaf(c, 30, -362, .8, -.2 + sway); grapes(c, 80, -330, .82, sway * 2);
    // head
    c.save(); c.translate(0, -384); c.rotate((p.tilt || 0) + Math.sin(t * 10) * .035 * talk + Math.sin(t * 1.7) * .02); c.translate(0, -84 - Math.abs(Math.sin(t * 10)) * 5 * talk);
    horn(c, -1); horn(c, 1);
    const wig = Math.sin(t * 3.1) * .05 + (Math.sin(t * 0.9) > .96 ? Math.sin(t * 40) * .18 : 0) + walk * Math.sin(ph) * .1;
    ear(c, -1, wig); ear(c, 1, -wig);
    fluff(c, 0, 0, 112, 98, 16, 9, .2); const hg = c.createLinearGradient(-100, -90, 100, 100); hg.addColorStop(0, '#fffaf2'); hg.addColorStop(1, G.shade); c.fillStyle = hg; c.fill(); c.strokeStyle = G.line; c.lineWidth = 4.5; c.stroke();
    // forelock: three soft curls
    c.fillStyle = '#fffaf2'; c.strokeStyle = G.line; c.lineWidth = 4; c.beginPath(); c.moveTo(-46, -86); c.quadraticCurveTo(-44, -132, -14, -112); c.quadraticCurveTo(-4, -146, 20, -112); c.quadraticCurveTo(46, -132, 44, -84); c.quadraticCurveTo(0, -70, -46, -86); c.fill(); c.stroke();
    // cheeks and little muzzle
    c.fillStyle = 'rgba(242,154,144,.5)'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 80, 30, 24, 15, 0, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(0, 46, 46, 34, 0, 0, 7); c.fillStyle = '#fffdf9'; c.fill();
    c.beginPath(); c.moveTo(-13, 26); c.quadraticCurveTo(0, 20, 13, 26); c.quadraticCurveTo(8, 40, 0, 41); c.quadraticCurveTo(-8, 40, -13, 26); c.fillStyle = G.pink; c.fill(); c.strokeStyle = '#b8605a'; c.lineWidth = 3; c.stroke();
    const open = Math.max(talk * (.25 + .75 * Math.abs(Math.sin(t * 10 + Math.sin(t * 3.3)))), cheer * .9, happy * .5);
    c.strokeStyle = G.line; c.lineWidth = 4.5; c.lineCap = 'round';
    if (open > .12) { c.beginPath(); c.moveTo(-20, 54); c.quadraticCurveTo(0, 54 + open * 44, 20, 54); c.quadraticCurveTo(0, 60, -20, 54); c.fillStyle = '#7a2f3a'; c.fill(); c.stroke(); c.fillStyle = '#f28e9c'; c.beginPath(); c.ellipse(0, 56 + open * 18, 9, open * 8, 0, 0, 7); c.fill(); }
    else { c.beginPath(); c.moveTo(0, 41); c.lineTo(0, 52); c.moveTo(-20, 50); c.quadraticCurveTo(-10, 62, 0, 52); c.quadraticCurveTo(10, 62, 20, 50); c.stroke(); }
    // eyes: large, amber, with lashes; they blink, follow p.look, wink, and smile shut when happy
    const bl = (t % 3.4) < .13 || ((t + 1.2) % 5.3) < .1 ? 1 : 0, lk = (p.look || 0) * 8;
    for (const sd of [-1, 1]) { const ex = sd * 48, ey = -12, shut = bl || happy > .6 || (sd < 0 && (p.wink || 0) > .5);
      c.strokeStyle = '#3a2416'; c.lineCap = 'round';
      if (shut) { c.lineWidth = 6; c.beginPath(); if (happy > .6) c.arc(ex, ey + 10, 22, Math.PI * 1.15, Math.PI * 1.85); else c.arc(ex, ey - 14, 24, Math.PI * .2, Math.PI * .8); c.stroke(); }
      else { c.beginPath(); c.ellipse(ex, ey, 27, 31, 0, 0, 7); c.fillStyle = '#fff'; c.fill();
        const ig = c.createRadialGradient(ex + lk, ey + 6, 3, ex + lk, ey + 2, 22); ig.addColorStop(0, '#e0993f'); ig.addColorStop(1, '#8a4f1e'); c.beginPath(); c.ellipse(ex + lk, ey + 3, 19, 23, 0, 0, 7); c.fillStyle = ig; c.fill();
        c.beginPath(); c.ellipse(ex + lk, ey + 4, 10, 13, 0, 0, 7); c.fillStyle = '#24130a'; c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + lk - 7, ey - 7, 6.5, 0, 7); c.fill(); c.beginPath(); c.arc(ex + lk + 7, ey + 11, 3.2, 0, 7); c.fill();
        c.lineWidth = 6.5; c.beginPath(); c.ellipse(ex, ey, 27, 31, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
      c.lineWidth = 4.5; const oy = shut && !(happy > .6) ? 10 : -20; for (const [a, b] of [[30, -10], [36, 0], [38, 12]]) { c.beginPath(); c.moveTo(ex + sd * 22, ey + oy + (b + 10) * .5); c.lineTo(ex + sd * a, ey + oy + b * .9 - 4); c.stroke(); } }
    c.strokeStyle = G.line; c.lineWidth = 4; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 28, -56 - talk * 4); c.quadraticCurveTo(sd * 48, -66 - talk * 6 - cheer * 8, sd * 70, -54 - talk * 2); c.stroke(); }
    // vine leaves and grapes in the hair, as in the brand drawings
    leaf(c, -58, -92, .9, -.7); leaf(c, 54, -96, .85, .6); grapes(c, 84, -74, .62, Math.sin(t * 3) * .08);
    c.restore();
    c.restore();
  };
})();
