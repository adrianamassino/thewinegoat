/* Per-grape visual identity for the daily grape-profile posts (owner, Dec 2026: every post must have its own identity,
   never two posts that look alike). Each grape gets its own colours, the colour of its wine in the glass, three drawn
   aroma icons taken from its own aroma text (grapes.js), and one of three layouts (consecutive days never share a layout).
   Everything is drawn here in SVG: no photo is reused from post to post. */
const I = {   // aroma icons, viewBox 0 0 100 100
  blackberry: `<path d="M50 14 q-6 6 -2 12" stroke="#4f7a2a" stroke-width="5" fill="none"/><path d="M38 24 l12 6 12-6 -6 10 -12 2 -12-2z" fill="#5e8a32"/>${[[38,42],[52,40],[64,46],[34,56],[48,56],[62,60],[40,70],[54,72],[47,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#2a0e2e"/><circle cx="${x-3}" cy="${y-3}" r="2.5" fill="#8a5a9a"/>`).join('')}`,
  plum: `<path d="M52 18 q4 -8 14 -8" stroke="#5a3a20" stroke-width="4" fill="none"/><ellipse cx="66" cy="16" rx="12" ry="6" fill="#5e8a32" transform="rotate(-20 66 16)"/><ellipse cx="50" cy="58" rx="32" ry="36" fill="#5a1e5a"/><path d="M50 24 q-10 34 0 70" stroke="#3a0e3a" stroke-width="3" fill="none"/><ellipse cx="38" cy="44" rx="7" ry="12" fill="#9a6aa8" opacity=".6"/>`,
  violet: `${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="28" rx="13" ry="20" fill="#6a3aa0" transform="rotate(${a} 50 52)"/>`).join('')}<circle cx="50" cy="52" r="8" fill="#f0c840"/>`,
  lime: `<circle cx="50" cy="50" r="38" fill="#6aa82a"/><circle cx="50" cy="50" r="32" fill="#d8f0a0"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M50 50 L50 20" stroke="#6aa82a" stroke-width="3" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="4" fill="#f4fbe0"/>`,
  apple: `<path d="M50 28 q-6 -14 4 -20" stroke="#5a3a20" stroke-width="4" fill="none"/><ellipse cx="66" cy="16" rx="11" ry="6" fill="#4f7a2a" transform="rotate(-25 66 16)"/><path d="M50 30 C20 14 6 50 22 76 C32 92 44 90 50 86 C56 90 68 92 78 76 C94 50 80 14 50 30z" fill="#9ccc4a"/><ellipse cx="34" cy="48" rx="7" ry="11" fill="#d8f0a0" opacity=".7"/>`,
  flower: `${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="26" rx="14" ry="22" fill="#fffdf4" stroke="#d8d0b0" stroke-width="2" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="10" fill="#f0c030"/>`,
  grass: `${[[30,'-12'],[42,'-4'],[54,'4'],[66,'12'],[78,'18'],[22,'-20']].map(([x,r])=>`<path d="M${x} 94 q4 -40 ${r} -78 q-2 40 10 78z" fill="#5ea838"/>`).join('')}`,
  pepper: `<path d="M50 22 q2 -12 12 -14" stroke="#4f7a2a" stroke-width="6" fill="none"/><path d="M50 24 C20 22 18 60 30 80 C38 94 46 90 50 84 C54 90 62 94 70 80 C82 60 80 22 50 24z" fill="#3f8a28"/><path d="M50 26 q-4 30 0 56" stroke="#2a6a1a" stroke-width="3" fill="none"/><ellipse cx="36" cy="46" rx="5" ry="12" fill="#8ac860" opacity=".6"/>`,
  gooseberry: `<circle cx="50" cy="54" r="34" fill="#c8e07a" opacity=".95"/>${[-24,-12,0,12,24].map(d=>`<path d="M50 20 Q${50+d*1.6} 54 50 88" stroke="#8aa840" stroke-width="2" fill="none"/>`).join('')}<path d="M50 20 q-2 -8 4 -12" stroke="#6a5a30" stroke-width="3" fill="none"/>`,
  cherry: `<path d="M50 10 Q40 30 32 52 M50 10 Q62 34 68 56" stroke="#4f7a2a" stroke-width="4" fill="none"/><ellipse cx="58" cy="12" rx="12" ry="6" fill="#5e8a32"/><circle cx="32" cy="66" r="18" fill="#b81c2e"/><circle cx="68" cy="70" r="18" fill="#c42234"/><circle cx="26" cy="60" r="5" fill="#f08a8a" opacity=".7"/><circle cx="62" cy="64" r="5" fill="#f08a8a" opacity=".7"/>`,
  raspberry: `<path d="M36 22 l14 8 14-8 -4 10 -10 4 -10-4z" fill="#5e8a32"/>${[[40,40],[52,38],[62,44],[34,54],[46,52],[58,54],[68,58],[40,66],[52,66],[62,70],[46,78],[56,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#e0405a"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#ffb0c0"/>`).join('')}`,
  strawberry: `<path d="M30 26 l20 8 20-8 -8 10 -12 2 -12-2z" fill="#4f9a2a"/><path d="M50 34 C14 30 18 60 36 80 C44 90 50 94 50 94 C50 94 56 90 64 80 C82 60 86 30 50 34z" fill="#e0283a"/>${[[38,48],[52,46],[64,50],[42,62],[56,62],[48,76],[60,72],[36,58]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="3" fill="#f6e08a"/>`).join('')}`,
  mushroom: `<path d="M14 50 C14 20 86 20 86 50 C86 58 14 58 14 50z" fill="#8a5a3a"/><rect x="40" y="52" width="20" height="36" rx="8" fill="#efe4cc"/><circle cx="36" cy="38" r="5" fill="#c8a880"/><circle cx="60" cy="34" r="4" fill="#c8a880"/>`,
  rose: `<circle cx="50" cy="48" r="30" fill="#c8243e"/><path d="M50 48 m-6 0 a6 6 0 1 1 12 0 a12 12 0 1 1 -24 0 a18 18 0 1 1 36 0 a24 24 0 1 1 -48 0" stroke="#8a1028" stroke-width="3" fill="none"/><path d="M50 78 q-4 10 -2 18" stroke="#4f7a2a" stroke-width="5" fill="none"/><ellipse cx="38" cy="88" rx="10" ry="5" fill="#5e8a32" transform="rotate(-20 38 88)"/>`,
  tar: `<path d="M50 10 C50 10 20 50 20 66 a30 30 0 0 0 60 0 C80 50 50 10 50 10z" fill="#1a1414"/><ellipse cx="40" cy="62" rx="6" ry="12" fill="#5a5050" opacity=".6"/>`,
  vanilla: `<path d="M24 86 C34 60 56 34 80 14" stroke="#3a2214" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M30 88 C40 62 62 36 84 18" stroke="#5a3a20" stroke-width="4" stroke-linecap="round" fill="none"/>${[[22,40],[30,26],[40,34]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#fff6d8" stroke="#e0c890" stroke-width="2" transform="rotate(${i*60} ${x} ${y})"/>`).join('')}`,
  lemon: `<path d="M14 50 C14 28 40 18 60 22 C78 26 92 40 88 54 C84 72 62 82 42 78 C24 74 14 64 14 50z" fill="#f4d43a"/><ellipse cx="38" cy="40" rx="10" ry="6" fill="#fff4a0" opacity=".7"/><circle cx="90" cy="50" r="4" fill="#d8b420"/>`,
  peach: `<circle cx="50" cy="56" r="34" fill="#f8a060"/><path d="M50 22 q-12 34 0 68" stroke="#e0784a" stroke-width="3" fill="none"/><circle cx="38" cy="48" r="12" fill="#f86a5a" opacity=".45"/><ellipse cx="62" cy="18" rx="12" ry="6" fill="#5e8a32" transform="rotate(-20 62 18)"/>`,
  blackpepper: `${[[30,30],[56,24],[72,42],[40,52],[62,62],[28,72],[50,80],[76,74],[20,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#2a2420"/><path d="M${x-4} ${y-2} q4 -4 8 0" stroke="#5a5048" stroke-width="2" fill="none"/>`).join('')}`,
  liquorice: `<rect x="18" y="40" width="70" height="20" rx="10" fill="#1a1012" transform="rotate(-25 50 50)"/><rect x="14" y="58" width="70" height="20" rx="10" fill="#2a1a1c" transform="rotate(-25 50 50)"/>`,
  herbs: `<path d="M50 94 L50 14" stroke="#5a7a3a" stroke-width="4"/>${[[22,-1],[34,1],[46,-1],[58,1],[70,-1]].map(([y,s])=>`<ellipse cx="${50+s*14}" cy="${y}" rx="14" ry="6" fill="#7a9a5a" transform="rotate(${s*-30} ${50+s*14} ${y})"/>`).join('')}`,
  blackcurrant: `<path d="M50 8 Q40 40 30 86" stroke="#4f7a2a" stroke-width="3" fill="none"/>${[[40,30],[36,44],[32,58],[30,72],[28,86],[46,40],[44,56],[40,70]].map(([x,y])=>`<circle cx="${x+10}" cy="${y}" r="8" fill="#16081c"/><circle cx="${x+8}" cy="${y-2}" r="2" fill="#6a4a7a"/>`).join('')}`,
  mint: `<path d="M50 94 L50 30" stroke="#3f7a3a" stroke-width="4"/>${[[34,44,-35],[66,44,35],[36,66,-35],[64,66,35],[50,22,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="18" fill="#3fae5a" transform="rotate(${r} ${x} ${y})"/>`).join('')}`,
  cedar: `<rect x="16" y="30" width="68" height="42" rx="6" fill="#b87a4a"/>${[38,46,54,62].map(y=>`<path d="M18 ${y} q30 -6 64 0" stroke="#8a5430" stroke-width="2" fill="none"/>`).join('')}<ellipse cx="50" cy="51" rx="6" ry="4" fill="#7a4420"/>`,
  chocolate: `<rect x="18" y="20" width="64" height="62" rx="6" fill="#4a2414"/>${[0,1,2].map(i=>[0,1].map(j=>`<rect x="${23+j*30}" y="${25+i*19}" width="24" height="14" rx="3" fill="#6a3a22"/>`).join('')).join('')}`,
  lychee: `<circle cx="50" cy="54" r="32" fill="#e8708a"/>${[[38,42],[54,38],[66,52],[44,58],[58,66],[36,70],[52,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#c84a6a"/>`).join('')}<path d="M50 22 q2 -10 10 -12" stroke="#6a4a2a" stroke-width="3" fill="none"/>`,
  ginger: `<path d="M18 62 C18 46 34 44 40 50 C44 34 60 32 64 44 C76 38 88 48 82 60 C78 74 60 74 52 70 C44 80 26 78 18 62z" fill="#d8b47a"/><path d="M30 60 q8 -4 16 0 M58 58 q8 -4 14 2" stroke="#b08a50" stroke-width="2" fill="none"/>`,
  quince: `<path d="M50 14 q-2 -6 2 -8" stroke="#5a3a20" stroke-width="4" fill="none"/><path d="M50 16 C34 16 34 34 38 42 C20 52 22 86 50 90 C78 86 80 52 62 42 C66 34 66 16 50 16z" fill="#e8c83a"/><ellipse cx="40" cy="60" rx="7" ry="12" fill="#f8e8a0" opacity=".6"/>`,
  honey: `<path d="M50 10 C50 10 22 50 22 64 a28 28 0 0 0 56 0 C78 50 50 10 50 10z" fill="#e8a020"/><ellipse cx="40" cy="62" rx="7" ry="12" fill="#f8d070" opacity=".7"/>`,
  pear: `<path d="M50 12 q2 -6 8 -6" stroke="#5a3a20" stroke-width="4" fill="none"/><path d="M50 14 C40 14 40 32 40 40 C24 52 22 88 50 90 C78 88 76 52 60 40 C60 32 60 14 50 14z" fill="#c8d860"/><ellipse cx="40" cy="64" rx="6" ry="12" fill="#eef4b0" opacity=".6"/>`,
  bubbles: `${[[30,70,10],[54,80,7],[66,54,12],[40,40,8],[60,26,6],[28,22,5],[76,80,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#9ac0a0" stroke-width="3"/>`).join('')}`,
};
/* bg: slide-1 background, dark: whether it is dark, ink: text colour on light, acc: accent, wine: [rim, core] colour in the glass, icons: from the aroma text */
const TH = {
 'Malbec':            { bg: ['#4a1a56', '#24082c'], dark: 1, acc: '#d8a8f0', wine: ['#5a1040', '#1a0414'], icons: ['blackberry', 'plum', 'violet'] },
 'Riesling':          { bg: ['#f2f6cc', '#dfe8a8'], dark: 0, ink: '#2f4416', acc: '#6a8a1a', wine: ['#f6f2a8', '#e2d870'], icons: ['lime', 'apple', 'flower'] },
 'Sauvignon Blanc':   { bg: ['#d4ecc0', '#a8d490'], dark: 0, ink: '#163a18', acc: '#2f7a2a', wine: ['#eef2b0', '#d4dc80'], icons: ['grass', 'pepper', 'gooseberry'] },
 'Pinot Noir':        { bg: ['#f8dcdc', '#f0bcc0'], dark: 0, ink: '#6a0e24', acc: '#b02a40', wine: ['#c8384e', '#7a1028'], icons: ['raspberry', 'strawberry', 'mushroom'] },
 'Nebbiolo':          { bg: ['#8a3a26', '#4a1810'], dark: 1, acc: '#f6c08a', wine: ['#a8503a', '#5a1a14'], icons: ['cherry', 'rose', 'tar'] },
 'Tempranillo':       { bg: ['#f0d2b0', '#e0b088'], dark: 0, ink: '#5a2210', acc: '#a8501e', wine: ['#9a2a34', '#4a0a18'], icons: ['cherry', 'plum', 'vanilla'] },
 'Chardonnay':        { bg: ['#faeaa8', '#f2d270'], dark: 0, ink: '#5a3e08', acc: '#a8781a', wine: ['#f6dc78', '#e0b440'], icons: ['apple', 'lemon', 'peach'] },
 'Syrah':             { bg: ['#262044', '#100c22'], dark: 1, acc: '#a8b8f0', wine: ['#4a1040', '#160416'], icons: ['blackberry', 'blackpepper', 'liquorice'] },
 'Sangiovese':        { bg: ['#c8483a', '#8a2418'], dark: 1, acc: '#ffd890', wine: ['#a82030', '#5a0a16'], icons: ['cherry', 'plum', 'herbs'] },
 'Cabernet Sauvignon':{ bg: ['#2c1a2c', '#120812'], dark: 1, acc: '#8ae0a8', wine: ['#4a0a24', '#14020a'], icons: ['blackcurrant', 'mint', 'cedar'] },
 'Merlot':            { bg: ['#7a2a50', '#40102a'], dark: 1, acc: '#f8c0d8', wine: ['#7a1838', '#300614'], icons: ['plum', 'cherry', 'chocolate'] },
 'Gewurztraminer':    { bg: ['#fadae2', '#f2b4c4'], dark: 0, ink: '#6a1838', acc: '#c03a6a', wine: ['#f4cc60', '#d89a28'], icons: ['lychee', 'rose', 'ginger'] },
 'Chenin Blanc':      { bg: ['#f6dc8e', '#e8b84e'], dark: 0, ink: '#5a3608', acc: '#a8641a', wine: ['#f4dc84', '#d8b048'], icons: ['apple', 'quince', 'honey'] },
 'Glera':             { bg: ['#e4f2e8', '#c4e2cc'], dark: 0, ink: '#1e4a30', acc: '#3a8a5a', wine: ['#f6f4c0', '#e0dc90'], icons: ['pear', 'flower', 'bubbles'] },
 'Grenache':          { bg: ['#f07a62', '#c8463e'], dark: 1, acc: '#fff0b0', wine: ['#d84a4a', '#8a1a24'], icons: ['strawberry', 'raspberry', 'herbs'] },
};
/* a wine glass filled with the grape's own wine colour, SVG 300x460 */
const glassSVG = (w) => `<svg viewBox="0 0 300 460" width="300" height="460"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w[0]}"/><stop offset="1" stop-color="${w[1]}"/></linearGradient></defs>
<path d="M40 20 C30 120 60 230 150 240 C240 230 270 120 260 20 Z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.85)" stroke-width="6"/>
<path d="M50 110 C56 190 90 230 150 232 C210 230 244 190 250 110 Z" fill="url(#wg)"/><ellipse cx="150" cy="110" rx="100" ry="14" fill="${w[0]}" opacity=".9"/>
<path d="M150 240 L150 410" stroke="rgba(255,255,255,.9)" stroke-width="10"/><ellipse cx="150" cy="420" rx="90" ry="18" fill="rgba(255,255,255,.85)"/><path d="M70 40 C66 100 80 150 104 180" stroke="rgba(255,255,255,.7)" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
const icon = (n, s) => `<svg viewBox="0 0 100 100" width="${s}" height="${s}">${I[n] || ''}</svg>`;
/* the hero: glass + three aroma icons, in one of three arrangements */
function hero(name, variant, big) {
  const t = TH[name], k = big ? 1.25 : 1, disc = (n, s, x, y) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:rgba(255,255,255,${t.dark ? .14 : .7});display:flex;align-items:center;justify-content:center;box-shadow:0 18px 34px -22px rgba(0,0,0,.45)">${icon(n, s * .72)}</div>`;
  const P = [ [[0, 40, 170], [300, 0, 150], [330, 330, 170]], [[20, 300, 170], [340, 260, 150], [180, 0, 160]], [[0, 120, 160], [330, 60, 170], [320, 360, 150]] ][variant];
  const G = [[140, 120], [130, 180], [90, 190]][variant];
  return `<div style="position:relative;width:${500 * k}px;height:${560 * k}px;transform-origin:0 0"><div style="position:absolute;left:${G[0] * k}px;top:${G[1] * k}px;transform:scale(${.8 * k});transform-origin:0 0">${glassSVG(t.wine)}</div>${t.icons.map((n, i) => disc(n, P[i][2] * k, P[i][0] * k, P[i][1] * k)).join('')}</div>`;
}
module.exports = { TH, hero, icon };
