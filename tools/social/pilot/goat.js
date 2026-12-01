/* A cartoon goat that really moves: drawn in parts (legs, body, arms, scarf, head, ears, horns, eyes, mouth) so each part can be animated.
   It is a cartoon cousin of the logo goat (cream coat, brown horns, burgundy scarf, glass of red wine), not a copy of the painted logo.
   drawGoat(c, t, p): c = canvas 2d context, t = seconds, p = {
     x, y        feet position        s      scale (1 = about 640 px tall)
     walk 0..1   legs and arms swing  talk 0..1  mouth opens and closes, head nods
     wave 0..1   left arm waves       point 0..1 left arm points up and out
     cheer 0..1  glass raised         jump  px   body lifted (the shadow stays)
     look -1..1  eyes left/right      tilt  rad  head tilt        happy 0..1  eyes smile shut
     flip        true = mirrored } */
'use strict';
(function () {
  const G = { coat: '#fff6e6', shade: '#ecd9bb', line: '#5a3a22', pink: '#f4a9a8', horn: '#9a6a34', hornL: '#d1a968', hoof: '#4a2f1c', scarf: '#8c1d40', scarfD: '#6b1f3a', wine: '#7a1230' };
  const L = (a, b, k) => a + (b - a) * k, cl = (x) => Math.max(0, Math.min(1, x));
  function limb(c, x, y, a1, l1, a2, l2, w, hoof) {       // two-segment limb from (x,y); angles from straight down
    const ex = x + Math.sin(a1) * l1, ey = y + Math.cos(a1) * l1, hx = ex + Math.sin(a2) * l2, hy = ey + Math.cos(a2) * l2;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = G.line; c.lineWidth = w + 12; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = G.coat; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    if (hoof) { const dx = Math.sin(a2), dy = Math.cos(a2); c.strokeStyle = G.line; c.lineWidth = w + 12; c.beginPath(); c.moveTo(hx - dx * 6, hy - dy * 6); c.lineTo(hx + dx * 16, hy + dy * 16); c.stroke();
      c.strokeStyle = G.hoof; c.lineWidth = w; c.beginPath(); c.moveTo(hx - dx * 4, hy - dy * 4); c.lineTo(hx + dx * 16, hy + dy * 16); c.stroke(); }
    return [hx, hy, a2];
  }
  function glass(c, x, y, rot, slosh) {                   // wine glass held at its stem, bowl up
    c.save(); c.translate(x, y); c.rotate(rot); c.lineJoin = 'round';
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -52); c.stroke(); c.beginPath(); c.moveTo(-24, 8); c.lineTo(24, 8); c.stroke();
    c.beginPath(); c.moveTo(-40, -150); c.bezierCurveTo(-48, -86, -22, -54, 0, -52); c.bezierCurveTo(22, -54, 48, -86, 40, -150); c.closePath();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fill();
    c.save(); c.clip(); c.fillStyle = G.wine; c.beginPath(); c.moveTo(-60, -108 + slosh * 10); c.quadraticCurveTo(0, -116 - slosh * 6, 60, -108 - slosh * 10); c.lineTo(60, -40); c.lineTo(-60, -40); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-30, -100, 9, 34); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, -150); c.bezierCurveTo(-48, -86, -22, -54, 0, -52); c.bezierCurveTo(22, -54, 48, -86, 40, -150); c.stroke();
    c.restore();
  }
  function horn(c, sd) {                                  // curved, ridged horn; sd = -1 left, 1 right
    c.save(); c.scale(sd, 1); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(22, -86); c.bezierCurveTo(40, -170, 120, -196, 150, -120); c.bezierCurveTo(118, -150, 84, -134, 66, -74); c.closePath();
    const g = c.createLinearGradient(20, -180, 150, -80); g.addColorStop(0, G.hornL); g.addColorStop(1, G.horn); c.fillStyle = g; c.fill(); c.strokeStyle = G.line; c.lineWidth = 6; c.stroke();
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(90,58,34,.55)';
    for (const [a, b, d, e] of [[40, -118, 72, -104], [56, -146, 88, -128], [82, -166, 106, -142], [112, -166, 126, -138]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
    c.restore();
  }
  function ear(c, sd, wig) {
    c.save(); c.scale(sd, 1); c.translate(92, -18); c.rotate(.35 + wig); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(0, -16); c.bezierCurveTo(60, -44, 118, -10, 124, 30); c.bezierCurveTo(84, 44, 30, 36, 0, 16); c.closePath(); c.fillStyle = G.coat; c.fill(); c.strokeStyle = G.line; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.moveTo(18, -4); c.bezierCurveTo(60, -20, 96, 0, 104, 22); c.bezierCurveTo(74, 28, 40, 22, 18, 10); c.closePath(); c.fillStyle = G.pink; c.fill();
    c.restore();
  }
  window.drawGoat = function (c, t, p) {
    const s = p.s || 1, walk = p.walk || 0, talk = p.talk || 0, wave = p.wave || 0, point = p.point || 0, cheer = p.cheer || 0, happy = p.happy || 0;
    const ph = t * 9, sw = Math.sin(ph) * .55 * walk, bob = Math.abs(Math.sin(ph)) * 10 * walk, br = Math.sin(t * 2.4) * .012;
    c.save(); c.translate(p.x, p.y); c.scale((p.flip ? -1 : 1) * s, s);
    // shadow stays on the floor
    c.save(); c.globalAlpha = .28 * (1 - cl((p.jump || 0) / 260) * .6); c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 6, 150 - (p.jump || 0) * .25, 22, 0, 0, 7); c.fill(); c.restore();
    c.translate(0, -(p.jump || 0) - bob);
    const sq = 1 + br + (p.squash || 0); c.scale(1 / Math.sqrt(sq), sq);
    // tail
    c.save(); c.translate(-108, -210); c.rotate(-.5 + Math.sin(t * 7) * .25); c.fillStyle = G.coat; c.strokeStyle = G.line; c.lineWidth = 6; c.beginPath(); c.ellipse(-22, 0, 32, 17, 0, 0, 7); c.fill(); c.stroke(); c.restore();
    // far arm (holds the glass) is drawn after the body; legs first
    const tuck = cl((p.jump || 0) / 120) * .5;
    limb(c, -50, -150, sw - tuck, 74, sw * .4 + (sw < 0 ? -.5 * walk : 0) + tuck * 1.6, 70, 50, true);
    limb(c, 50, -150, -sw + tuck, 74, -sw * .4 + (sw > 0 ? -.5 * walk : 0) - tuck * 1.6, 70, 50, true);
    // body
    c.lineJoin = 'round'; c.beginPath(); c.ellipse(0, -250, 122, 142, 0, 0, 7); const bg = c.createLinearGradient(-120, -380, 120, -110); bg.addColorStop(0, G.coat); bg.addColorStop(1, G.shade); c.fillStyle = bg; c.fill(); c.strokeStyle = G.line; c.lineWidth = 6; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(0, -222, 72, 92, 0, 0, 7); c.fill();
    // scarf tail, flowing behind
    c.save(); c.translate(-70, -352); const f = (k) => Math.sin(t * 5 + k) * (10 + walk * 14);
    c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(-70, -34 + f(0), -120, 8 + f(1), -196, -20 + f(2)); c.lineTo(-180, 36 + f(2.6)); c.bezierCurveTo(-120, 54 + f(1.4), -66, 26 + f(.5), 0, 30); c.closePath();
    c.fillStyle = G.scarfD; c.fill(); c.strokeStyle = '#3b0d1f'; c.lineWidth = 5; c.stroke(); c.restore();
    // left arm: idle, waving or pointing
    const wv = Math.sin(t * 11) * .35 * wave;
    const la1 = L(L(.55 + sw * .5, 2.5, wave), 2.2, point), la2 = L(L(.25 + sw * .4, 2.9 + wv, wave), 2.15, point);
    // right arm with the glass
    const ra1 = L(-.6 - sw * .3, -2.35, cheer), ra2 = L(-1.75, -2.9, cheer);
    const [gx, gy] = limb(c, -98, -318, ra1, 78, ra2, 70, 40, true);
    glass(c, gx - 4, gy - 6, L(-.18, .05, cheer) + Math.sin(t * 3) * .04, Math.sin(t * 6) * (walk + cheer));
    limb(c, 98, -318, la1, 78, la2, 72, 40, true);
    // scarf round the neck
    c.beginPath(); c.ellipse(0, -372, 96, 34, 0, 0, 7); c.fillStyle = G.scarf; c.fill(); c.strokeStyle = '#3b0d1f'; c.lineWidth = 5; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -378, 70, 16, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    // head
    c.save(); c.translate(0, -392); c.rotate((p.tilt || 0) + Math.sin(t * 10) * .035 * talk + Math.sin(t * 1.7) * .02); c.translate(0, -82 - Math.abs(Math.sin(t * 10)) * 5 * talk);
    horn(c, -1); horn(c, 1);
    const wig = Math.sin(t * 3.1) * .06 + (Math.sin(t * 0.9) > .96 ? Math.sin(t * 40) * .2 : 0) + walk * Math.sin(ph) * .12;
    ear(c, -1, wig); ear(c, 1, -wig);
    c.beginPath(); c.ellipse(0, 0, 116, 102, 0, 0, 7); const hg = c.createLinearGradient(-100, -90, 100, 100); hg.addColorStop(0, '#fffaf0'); hg.addColorStop(1, G.shade); c.fillStyle = hg; c.fill(); c.strokeStyle = G.line; c.lineWidth = 6; c.stroke();
    // tuft of hair
    c.fillStyle = G.coat; c.strokeStyle = G.line; c.lineWidth = 5; for (const [x, y, r] of [[-26, -92, 24], [22, -96, 26], [-2, -106, 26]]) { c.beginPath(); c.arc(x, y, r, Math.PI * .95, Math.PI * 2.05); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0, -84, 50, 22, 0, 0, 7); c.fillStyle = G.coat; c.fill();
    // cheeks, muzzle, beard
    c.fillStyle = 'rgba(244,169,168,.55)'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 78, 26, 24, 16, 0, 0, 7); c.fill(); }
    c.beginPath(); c.moveTo(-20, 92); c.quadraticCurveTo(0, 150 + talk * Math.abs(Math.sin(t * 10)) * 10, 20, 92); c.closePath(); c.fillStyle = G.coat; c.fill(); c.strokeStyle = G.line; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.ellipse(0, 44, 64, 46, 0, 0, 7); c.fillStyle = '#fffdf8'; c.fill(); c.strokeStyle = 'rgba(90,58,34,.35)'; c.lineWidth = 4; c.stroke();
    // nose
    c.beginPath(); c.moveTo(-17, 20); c.quadraticCurveTo(0, 12, 17, 20); c.quadraticCurveTo(10, 40, 0, 40); c.quadraticCurveTo(-10, 40, -17, 20); c.fillStyle = G.pink; c.fill(); c.strokeStyle = G.line; c.lineWidth = 4; c.stroke();
    // mouth: smile, or open when talking / cheering
    const open = Math.max(talk * (.25 + .75 * Math.abs(Math.sin(t * 10 + Math.sin(t * 3.3)))), cheer * .9, happy * .5);
    c.strokeStyle = G.line; c.lineWidth = 5; c.lineCap = 'round';
    if (open > .12) { c.beginPath(); c.moveTo(-26, 52); c.quadraticCurveTo(0, 52 + open * 52, 26, 52); c.quadraticCurveTo(0, 60, -26, 52); c.fillStyle = '#7a2f3a'; c.fill(); c.stroke();
      c.fillStyle = '#f28e9c'; c.beginPath(); c.ellipse(0, 54 + open * 22, 12, open * 10, 0, 0, 7); c.fill(); }
    else { c.beginPath(); c.moveTo(0, 40); c.lineTo(0, 52); c.moveTo(-26, 50); c.quadraticCurveTo(-13, 64, 0, 52); c.quadraticCurveTo(13, 64, 26, 50); c.stroke(); }
    // eyes: blink now and then, follow p.look, smile shut when happy
    const bl = (t % 3.4) < .13 || ((t + 1.2) % 5.3) < .1 ? 1 : 0, shut = Math.max(bl, happy > .6 ? 1 : 0), lk = (p.look || 0) * 9;
    for (const sd of [-1, 1]) { const ex = sd * 44, ey = -18;
      if (shut) { c.strokeStyle = G.line; c.lineWidth = 6; c.beginPath(); if (happy > .6) c.arc(ex, ey + 6, 18, Math.PI * 1.15, Math.PI * 1.85); else { c.moveTo(ex - 18, ey); c.quadraticCurveTo(ex, ey + 8, ex + 18, ey); } c.stroke(); continue; }
      c.beginPath(); c.ellipse(ex, ey, 23, 28, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = G.line; c.lineWidth = 5; c.stroke();
      c.beginPath(); c.ellipse(ex + lk, ey + 2, 13, 16, 0, 0, 7); c.fillStyle = '#3a2416'; c.fill();
      c.beginPath(); c.arc(ex + lk - 4, ey - 5, 5, 0, 7); c.fillStyle = '#fff'; c.fill(); }
    // eyebrows lift when talking or surprised
    c.strokeStyle = G.line; c.lineWidth = 5; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 26, -58 - talk * 4); c.quadraticCurveTo(sd * 46, -70 - talk * 6 - cheer * 8, sd * 66, -58 - talk * 2); c.stroke(); }
    c.restore();
    c.restore();
  };
})();
