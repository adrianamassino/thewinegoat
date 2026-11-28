// Wine L1 · Why red wine is red: skins, colour and tannin (red, rosé and white winemaking compared).
// Facts: app/l1 (juice colourless, colour in the skins; red: crush, ferment juice+skins, drain, press; rosé: a few hours;
// white: crushed and pressed before fermentation; tannin drying).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 1, bg: 'cream', music: 'ukulele',
  imagery: 'Drawings: bunch of black grapes, glasses of pale juice, ruby, pink and pale white wine, fermenting tank with a cap of skins, basket press, clock',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 132, gap: 40, reelHint: true,
    items: [{ svg: D.grapes(230, 'red'), h: 400 }, { svg: D.glassPhoto(160, 'pale'), h: 400 }, { svg: D.glassPhoto(160, 'ruby'), h: 400 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 120, vis: K.figure({ art: scene(760, 380, [[D.grapes(240, 'red'), 40, 10, 280, 360], [D.glassPhoto(160, 'pale'), 470, 10, 230, 360, 's1+0.8']], [[340, 200, 450, 's1+0.6']]),
          chips: [{ text: L(0).juice, at: 's1+1' }, { text: L(0).skins, at: 's3' }] }) },
      { titleSize: 104, vis: K.steps([{ art: D.grapes(160, 'red'), label: L(1).crush, at: 's1', n: 1 }, { art: K.I.tank('#7a1430', true), label: L(1).ferment, at: 's1+1.4', n: 2 }, { art: D.glassPhoto(140, 'ruby'), label: L(1).extract, at: 's2', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 380, [[D.glassPhoto(170, 'ruby'), 120, 10, 240, 360], [K.I.mouth(), 430, 110, 260, 180, 's2']]),
          chips: [{ text: L(2).skins, at: 's1' }, { text: L(2).drying, at: 's2' }] }) },
      { titleSize: 104, vis: K.steps([{ art: K.I.tank('#7a1430', false), label: L(3).drain, at: 's1', n: 1 }, { art: K.I.press(), label: L(3).press, at: 's2', n: 2 }], { artH: 340 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 380, [[K.I.clock(), 70, 90, 220, 220], [D.glassPhoto(170, 'pink'), 440, 10, 240, 360, 's2']]),
          chips: [{ text: L(4).hours, at: 's1+1' }, { text: L(4).without, at: 's2' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.press(), label: L(5).press, at: 's1', n: 1 }, { art: K.I.tank('#e8d890', false), label: L(5).juice, at: 's1+1.4', n: 2 }, { art: D.glassPhoto(140, 'white'), label: L(5).pale, at: 's2', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 380, [[D.glassPhoto(150, 'white'), 60, 10, 200, 360], [D.glassPhoto(150, 'pink'), 280, 10, 200, 360], [D.glassPhoto(150, 'ruby'), 500, 10, 200, 360]]),
          chips: [{ text: L(6).white, at: 's1' }, { text: L(6).rose, at: 's1+1' }, { text: L(6).red, at: 's1+2' }] }) },
    ];
  },
};
