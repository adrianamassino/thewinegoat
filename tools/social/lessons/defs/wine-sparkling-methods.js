// Wine L2 · Sparkling wine: traditional vs tank method. Facts: app/l2 (sugar+yeast added to base wine, second
// fermentation ~1.5% more alcohol and CO2, closed vessel: bottle or tank; traditional: in the bottle sold, lees autolysis
// bread/biscuit/toast; riddling, frozen neck, disgorgement, dosage; Champagne, Cava, Cap Classique; tank: sealed tank,
// filtered, bottled under pressure, much cheaper, keeps aromas; Prosecco usually tank, Glera, pear/melon/blossom).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 2, bg: 'burgundy', music: 'pop',
  imagery: 'Drawings: flutes of pale sparkling wine, rising bubbles, sugar cubes, yeast, bottles with yeast sediment, riddling rack, steel tank',
  tile: (t) => ({ variant: 'solid', tone: 'burgundy', arc: t.cover.arc, arcSize: 54, arcR: 1000, art: `<div style="display:flex;gap:30px;align-items:flex-end">${D.flute(150)}${D.flute(150)}</div>`, artTop: 600, sub: t.cover.sub }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 104, vis: K.figure({ art: scene(760, 370, [[D.flute(160), 250, 0, 200, 370], [K.I.bubbles(), 440, 40, 200, 300, 's2']]), chips: [{ text: L(0).second, at: 's2' }] }) },
      { titleSize: 110, vis: K.steps([{ art: D.glassPhoto(130, 'pale'), label: L(1).base, at: 's1', n: 1 }, { art: scene(300, 220, [[K.I.sugar(), 0, 30, 150, 160], [K.I.yeast(), 150, 30, 150, 160]]), label: L(1).add, at: 's1+1.4', n: 2 }, { art: K.I.bubbles(), label: L(1).co2, at: 's2', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.bottle(150, { glassCol: 'green', lees: true, crown: true, label: false, rot: 0 }), 300, 0, 160, 370]]), chips: [{ text: L(2).bottle, at: 's1+0.8' }, { text: L(2).lees, at: 's2' }] }) },
      { titleSize: 104, vis: K.steps([{ art: D.pupitre(300), label: L(3).riddle, at: 's1', n: 1 }, { art: D.bottle(120, { glassCol: 'green', crown: true, label: false, rot: 180 }), label: L(3).disgorge, at: 's2', n: 2 }, { art: D.flute(120), label: L(3).dosage, at: 's3', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.flute(130), 200, 0, 160, 290], [D.flute(130), 400, 0, 160, 290]]), chips: [{ text: L(4).champagne, at: 's1' }, { text: L(4).cava, at: 's1+0.8' }, { text: L(4).cap, at: 's2' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.tank('#e8d890', false), label: L(5).tank, at: 's1', n: 1 }, { art: K.I.press(), label: L(5).filter, at: 's2', n: 2 }, { art: D.bottle(120, { glassCol: 'green', label: false }), label: L(5).bottle, at: 's2+1.4', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.flute(160), 280, 0, 200, 370]]), chips: [{ text: L(6).glera, at: 's1+0.8' }, { text: L(6).aromas, at: 's2' }] }) },
      { titleSize: 110, vis: K.versus({ art: D.bottle(110, { glassCol: 'green', lees: true, label: false }), title: L(7).leftT, rows: [L(7).left1, L(7).left2] }, { art: K.I.tank('#e8d890', false), title: L(7).rightT, rows: [L(7).right1, L(7).right2] },
        { colAt: ['s1', 's1+1.4'], rowAt: [['s1', 's1+0.5'], ['s1+1.4', 's1+1.9']] }) },
    ];
  },
};
