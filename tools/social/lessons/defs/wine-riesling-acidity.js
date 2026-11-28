// Wine L2 · Riesling and acidity. Facts: app/l2 (aromatic, pronounced fruity/floral, high acidity, cool to moderate
// climates; inert vessels such as stainless steel, no oak flavours, protect fruit; acidity + susceptibility to noble rot
// -> outstanding wines at every sweetness level; sweetest styles balanced by high acidity; Mosel: light, medium-sweet
// style typical; Alsace: dry, floral, unoaked; Clare & Eden Valley: dry, lime, lemon; finest age for years, even decades,
// honey and petrol). White-wine visuals only: pale and golden glasses.
'use strict';
const { D, K, X, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 2, bg: 'cream', music: 'ukulele',
  imagery: 'Drawings: glasses of pale to golden white wine, white grapes, lemon, steel tank, sun',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 120, gap: 30, reelHint: true,
    items: [{ svg: D.glassPhoto(130, 'pale'), h: 360 }, { svg: D.glassPhoto(130, 'white'), h: 360 }, { svg: D.glassPhoto(130, 'gold'), h: 360 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    const bunchArt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 320" width="260">${X.bunch(130, 50, 20, 'fresh')}</svg>`;
    return [
      { titleSize: 112, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(130, 'pale'), 90, 0, 170, 370], [D.glassPhoto(130, 'white'), 300, 0, 170, 370, 's1+1'], [D.glassPhoto(130, 'gold'), 510, 0, 170, 370, 's1+2']]), chips: [{ text: L(0).secret, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[bunchArt, 120, 0, 230, 290], [K.I.lemonI(), 420, 110, 200, 140, 's1+1']]), chips: [{ text: L(1).aromatic, at: 's1' }, { text: L(1).acid, at: 's1+2' }, { text: L(1).climate, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.tank('#efe09a', false), 200, 20, 220, 340], [D.glassPhoto(150, 'pale'), 460, 0, 200, 370, 's2']]), chips: [{ text: L(2).steel, at: 's1' }, { text: L(2).fruit, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(110, 'pale'), 40, 0, 160, 290], [D.glassPhoto(110, 'white'), 220, 0, 160, 290], [D.glassPhoto(110, 'gold'), 400, 0, 160, 290], [D.glassPhoto(110, 'gold'), 580, 0, 160, 290]]),
        chips: [{ text: L(3).dry, at: 's1+1.5' }, { text: L(3).sweet, at: 's1+2.5' }, { text: L(3).botrytis, at: 's1+3.5' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(160, 'gold'), 280, 0, 210, 370]]), chips: [{ text: L(4).balance, at: 's1+1' }] }) },
      { titleSize: 110, vis: K.list([{ icon: D.glassPhoto(70, 'pale'), title: L(5).mosel, sub: L(5).moselSub, at: 's1' }, { icon: D.glassPhoto(70, 'white'), title: L(5).alsace, sub: L(5).alsaceSub, at: 's2' }, { icon: D.glassPhoto(70, 'pale'), title: L(5).clare, sub: L(5).clareSub, at: 's3' }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(150, 'pale'), 140, 0, 200, 370], [D.glassPhoto(150, 'gold'), 420, 0, 200, 370, 's2']], [[340, 190, 420, 's1+1']]), chips: [{ text: L(6).years, at: 's1' }, { text: L(6).notes, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(110, 'pale'), 160, 0, 160, 290], [D.glassPhoto(110, 'gold'), 440, 0, 160, 290]]), chips: [{ text: L(7).a, at: 's1' }, { text: L(7).b, at: 's1+1' }] }) },
    ];
  },
};
