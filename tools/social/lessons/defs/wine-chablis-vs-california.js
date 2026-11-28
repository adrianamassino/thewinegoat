// Wine L2 · Why Chablis and Californian Chardonnay taste different. Facts: app/l1 + app/l2 (Chablis coolest part of
// Burgundy, high acidity, light-medium body, apple, lemon, wet stones, inert vessels, almost no detectable oak; warmer
// Napa Valley: full-bodied, pronounced tropical fruit, vanilla and spice from new oak; Los Carneros and Sonoma cooler
// thanks to fog and breezes). White-wine visuals only (pale/golden glasses).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 2, bg: 'cream', music: 'funk',
  imagery: 'Drawings: glasses of pale and golden white wine, cloud, sun, steel tank, oak barrel, apple, lemon, pineapple',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 112, gap: 70, reelHint: true,
    items: [{ svg: D.glassPhoto(170, 'pale'), h: 400, label: 'Chablis', w: true }, { svg: D.glassPhoto(170, 'gold'), h: 400, label: 'California', w: true }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 104, vis: K.versus({ art: D.glassPhoto(140, 'pale'), title: L(0).left, rows: [] }, { art: D.glassPhoto(140, 'gold'), title: L(0).right, rows: [] }, { colAt: [null, 's1+1'] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.cloud(), 60, 80, 240, 160], [D.glassPhoto(140, 'pale'), 330, 0, 160, 290], [K.I.apple(), 520, 120, 110, 110, 's3'], [K.I.lemonI(), 620, 150, 130, 90, 's3']]),
        chips: [{ text: L(1).cool, at: 's1' }, { text: L(1).acid, at: 's2' }, { text: L(1).fruit, at: 's3' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.tank('#efe09a', false), 180, 20, 220, 340], [D.glassPhoto(150, 'pale'), 440, 0, 200, 370, 's2']]), chips: [{ text: L(2).inert, at: 's1' }, { text: L(2).pure, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.sun(), 80, 40, 220, 220], [D.glassPhoto(140, 'gold'), 330, 0, 160, 290], [K.I.pineapple(), 560, 40, 140, 230, 's2']]), chips: [{ text: L(3).warm, at: 's1' }, { text: L(3).body, at: 's2' }, { text: L(3).fruit, at: 's2+1' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.barrel(300), 120, 40, 320, 320], [D.glassPhoto(150, 'gold'), 480, 0, 200, 370]]), chips: [{ text: L(4).oak, at: 's1' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.cloud(), 140, 60, 280, 190], [K.I.cloud(), 380, 140, 240, 160, 's2']]), chips: [{ text: L(5).cool, at: 's2' }] }) },
      { titleSize: 110, vis: K.versus({ art: D.glassPhoto(120, 'pale'), title: L(6).leftT, rows: [L(6).l1, L(6).l2, L(6).l3] }, { art: D.glassPhoto(120, 'gold'), title: L(6).rightT, rows: [L(6).r1, L(6).r2, L(6).r3] },
        { artH: 220, rowAt: [['s1', 's1+0.3', 's1+0.6'], ['s1+0.9', 's1+1.2', 's1+1.5']] }) },
    ];
  },
};
