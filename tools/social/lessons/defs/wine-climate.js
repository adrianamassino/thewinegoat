// Wine L1 · How climate shapes a wine. Facts: app/l1 (cooler: less sugar, more acidity, fresher lighter, green fruit and
// citrus; warmer: more sugar, less acidity, riper, sugar becomes alcohol so stronger and fuller; Chardonnay cool: high
// acidity, light-medium body, apple/lemon; warm: medium acidity, medium-full body, peach/pineapple).
'use strict';
const { D, K, X, scene } = require('./_kit');
const berries = (a, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 290" width="760"><g>${X.berry(230, 145, 95, 'fresh')}</g><g data-at="${b}">${X.berry(530, 145, 105, 'ripe')}</g></svg>`;
module.exports = {
  course: 'wine', level: 1, bg: 'course', music: 'synthwave',
  imagery: 'Drawings: cloud and sun, a green grape berry and a riper golden one, sugar cubes, yeast, glasses of pale and golden wine, apple, lemon, peach, pineapple',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 124, gap: 60, reelHint: true,
    items: [{ svg: D.glassPhoto(160, 'pale'), h: 400 }, { svg: D.glassPhoto(160, 'gold'), h: 400 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 116, vis: K.versus({ art: K.I.cloud(), title: L(0).cool, rows: [] }, { art: K.I.sun(), title: L(0).warm, rows: [] }, { colAt: [null, 's1+1'] }) },
      { titleSize: 110, vis: K.figure({ art: berries('s1', 's3'), chips: [{ text: L(1).cool, at: 's2' }, { text: L(1).warm, at: 's3' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.sugar(), label: L(2).sugar, at: 's1', n: 1 }, { art: K.I.yeast(), label: L(2).yeast, at: 's1+1.2', n: 2 }, { art: D.glassPhoto(140, 'gold'), label: L(2).full, at: 's2', n: 3 }]) },
      { titleSize: 110, vis: K.versus({ art: scene(340, 230, [[K.I.apple(), 10, 30, 160, 170], [K.I.lemonI(), 170, 60, 170, 130]]), title: L(3).leftT, rows: [L(3).left1, L(3).left2] },
        { art: scene(340, 230, [[K.I.peach(), 10, 30, 160, 170], [K.I.pineapple(), 190, 0, 140, 220]]), title: L(3).rightT, rows: [L(3).right1, L(3).right2] }, { colAt: ['s2', 's3'], rowAt: [['s2', 's2+0.8'], ['s3', 's3+0.8']] }) },
      { titleSize: 110, vis: K.list([{ icon: K.I.cloud(), title: L(4).cool, sub: L(4).coolSub, at: 's1' }, { icon: K.I.sun(), title: L(4).warm, sub: L(4).warmSub, at: 's2' }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(160, 'pale'), 150, 0, 220, 370], [D.glassPhoto(160, 'gold'), 390, 0, 220, 370]]), chips: [{ text: L(5).cool, at: 's1' }, { text: L(5).warm, at: 's1+1.2' }] }) },
    ];
  },
};
