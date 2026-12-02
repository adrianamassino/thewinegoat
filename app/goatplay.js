/* The Wine Goat — Goat Play (v134).
   Two doors at the entrance: "I'm preparing an exam" (the study path, unchanged) or "I want to learn wine by playing".
   Goat Play lives in the Play tab for everyone: a daily challenge and four self-contained games
   (Guess the grape, WineWord, Two truths and a lie, Perfect pairing), a player level ladder and a bridge to exam prep.
   The facts here are general wine knowledge at beginner level; no exam body is named in this mode.
   Runs after the main inline script and uses its globals (render, renderPlay, renderStart, GEXT, GNAME, gAward, esc, t, L, …). */
(function(){
"use strict";
if(typeof render!=="function"||typeof GEXT==="undefined") return;
const W=a=>a[Math.min(2,(typeof L==="function"?L():2))]||a[2];
const E=s=>esc(s);
const KEY="twg-play";
let S=(()=>{ try{ const x=JSON.parse(lsGet(KEY)||"null"); if(x&&typeof x==="object") return x; }catch(e){} return {xp:0,daily:"",n:{},ww:{}}; })();
const save=()=>{ try{ lsSet(KEY,JSON.stringify(S)); }catch(e){} };
const today=()=>dayKey(Date.now());
const mode=()=>lsGet("twg-mode")||"";

/* ---------- texts ---------- */
const TX={
 title:["Goat Play","Goat Play","Goat Play"],
 kick:["Impara il vino giocando","Apprenez le vin en jouant","Learn wine by playing"],
 intro:["Pochi minuti al giorno. Nessun esame, solo curiosità.","Quelques minutes par jour. Pas d'examen, juste de la curiosité.","A few minutes a day. No exam, just curiosity."],
 daily:["Sfida del giorno","Défi du jour","Daily challenge"],
 dailyD:["5 domande · 2 minuti · +50 XP","5 questions · 2 minutes · +50 XP","5 questions · 2 minutes · +50 XP"],
 dailyDone:["Fatta! Torna domani per la prossima.","C'est fait ! Revenez demain pour la suivante.","Done! Come back tomorrow for the next one."],
 playNow:["Gioca ora","Jouer","Play now"],
 choose:["Scegli il tuo gioco","Choisissez votre jeu","Choose your game"],
 more:["Altri giochi","Autres jeux","More games"],
 soon:["In arrivo","Bientôt","Coming soon"],
 gGrape:["Indovina il vitigno","Devinez le cépage","Guess the grape"],
 gGrapeD:["Meno indizi usi, più XP prendi","Moins d'indices, plus d'XP","Fewer clues, more XP"],
 gWord:["WineWord","WineWord","WineWord"],
 gWordD:["La parola del vino di oggi","Le mot du vin du jour","Today's wine word"],
 gLie:["Due verità e una bugia","Deux vérités et un mensonge","Two truths and a lie"],
 gLieD:["Trova l'affermazione falsa","Trouvez l'affirmation fausse","Spot the false statement"],
 gPair:["Abbinamento perfetto","L'accord parfait","Perfect pairing"],
 gPairD:["Un piatto, tre vini: quale scegli?","Un plat, trois vins : lequel ?","One dish, three wines: which one?"],
 clue:["Indizio","Indice","Clue"],
 another:["Mostra un altro indizio","Voir un autre indice","Show another clue"],
 whoAmI:["Chi sono?","Qui suis-je ?","Who am I?"],
 right:["Giusto!","Exact !","Correct!"],
 wrong:["Non proprio.","Pas tout à fait.","Not quite."],
 itWas:["Era","C'était","It was"],
 next:["Continua","Continuer","Continue"],
 lieQ:["Quale di queste è falsa?","Laquelle est fausse ?","Which one is false?"],
 pairQ:["Quale vino scegli?","Quel vin choisissez-vous ?","Which wine do you pick?"],
 over:["Partita finita!","Partie terminée !","Game over!"],
 score:["risposte giuste","bonnes réponses","correct"],
 again:["Gioca ancora","Rejouer","Play again"],
 back:["Torna a Goat Play","Retour à Goat Play","Back to Goat Play"],
 wwQ:["Indovina la parola in 6 tentativi","Devinez le mot en 6 essais","Guess the word in 6 tries"],
 wwLen:["{n} lettere","{n} lettres","{n} letters"],
 wwWin:["Trovata!","Trouvé !","Got it!"],
 wwLose:["La parola era","Le mot était","The word was"],
 wwMore:["Un'altra parola","Un autre mot","Another word"],
 enter:["Invio","Entrée","Enter"],
 lvl:["Livello","Niveau","Level"],
 toNext:["{n} XP al prossimo livello","{n} XP avant le niveau suivant","{n} XP to the next level"],
 bridgeT:["Vuoi prepararti a un esame di vino?","Vous voulez préparer un examen de vin ?","Want to prepare for a wine exam?"],
 bridgeD:["Goat Academy è la parte dedicata agli esami: percorso di studio, simulazioni a tempo e risposte corrette.","Goat Academy est la partie dédiée aux examens : parcours d'étude, examens blancs et corrigés.","Goat Academy is the part made for exams: a study path, timed mock exams and model answers."],
 bridgeGo:["Vai alla preparazione esami","Voir la préparation aux examens","Go to exam prep"],
 obExam:["Preparo un esame di vino","Je prépare un examen de vin","I'm preparing a wine exam"],
 obExamD:["Percorso su misura, simulazioni, piano di studio","Parcours sur mesure, examens blancs, plan d'étude","Tailor-made path, mock exams, study plan"],
 obPlay:["Voglio capire il vino giocando","Je veux comprendre le vin en jouant","I want to learn wine by playing"],
 obPlayD:["Giochi brevi ogni giorno, nessun esame","Des jeux courts chaque jour, sans examen","Short games every day, no exam"],
 obAsk:["Cosa ti porta qui?","Qu'est-ce qui vous amène ?","What brings you here?"],
 obHello:["Ti accompagno nel mondo del vino, un passo alla volta.","Je vous accompagne dans le monde du vin, pas à pas.","I'll guide you through the world of wine, one step at a time."],
 soon1:["WineGuessr: trova la regione sulla mappa","WineGuessr : trouvez la région sur la carte","WineGuessr: find the region on the map"],
 soon2:["Label Detective: decifra l'etichetta","Label Detective : déchiffrez l'étiquette","Label Detective: decode the label"],
 soon3:["Goat Party: gioca a tavola con gli amici","Goat Party : jouez à table entre amis","Goat Party: play at the table with friends"],
 soon4:["Passaporto del vino: conquista le regioni","Passeport du vin : conquérez les régions","Wine passport: conquer the regions"]
};
const tx=k=>W(TX[k]);

/* ---------- player ladder (activity, not a qualification) ---------- */
const LAD=[[0,"Wine Curious"],[500,"Grape Explorer"],[1500,"Wine Enthusiast"],[3500,"Terroir Hunter"],[7000,"Cellar Master"],[12000,"Wine Scholar"],[20000,"Grand Cru Master"],[35000,"The Wine GOAT"]];
function ladder(){ const xp=S.xp||0; let i=0; LAD.forEach((x,j)=>{ if(xp>=x[0]) i=j; }); const nx=LAD[i+1]; return {i,name:LAD[i][1],xp,next:nx?nx[0]-xp:0,p:nx?(xp-LAD[i][0])/(nx[0]-LAD[i][0]):1}; }
function award(game,score,xp){ S.xp=(S.xp||0)+xp; S.n[game]=(S.n[game]||0)+1; save(); try{ gAward("gp_"+game,score,xp); }catch(e){} }

/* ---------- content ---------- */
/* grapes: name, colour (w/r), four clues from vague to obvious */
const GR=[
 ["Riesling","w",[["Sono un'uva bianca aromatica con acidità alta.","Je suis un cépage blanc aromatique à l'acidité élevée.","I'm an aromatic white grape with high acidity."],["Posso dare vini da secchi a molto dolci.","Je donne des vins du sec au très doux.","I can make wines from dry to very sweet."],["Con gli anni prendo note di miele e idrocarburi.","Avec l'âge, je prends des notes de miel et de pétrole.","With age I develop honey and petrol notes."],["Sono di casa sulla Mosella e in Alsazia.","Je suis chez moi en Moselle et en Alsace.","I'm at home in the Mosel and in Alsace."]]],
 ["Sauvignon Blanc","w",[["Sono un'uva bianca, acidità alta, di solito senza legno.","Je suis un cépage blanc, acidité élevée, le plus souvent sans bois.","I'm a white grape, high in acidity, usually unoaked."],["Profumo di erba tagliata e agrumi.","Je sens l'herbe coupée et les agrumes.","I smell of cut grass and citrus."],["Sono l'uva del Sancerre.","Je suis le cépage du Sancerre.","I'm the grape of Sancerre."],["A Marlborough, in Nuova Zelanda, sono una star.","À Marlborough, en Nouvelle-Zélande, je suis une star.","In Marlborough, New Zealand, I'm a star."]]],
 ["Chardonnay","w",[["Sono un'uva bianca che cresce in climi freschi e caldi.","Je suis un cépage blanc qui pousse en climat frais comme chaud.","I'm a white grape that grows in cool and warm climates."],["Spesso mi affinano in legno: vaniglia, burro.","On m'élève souvent en fût : vanille, beurre.","I'm often matured in oak: vanilla, butter."],["Sono una delle uve dello Champagne.","Je suis l'un des cépages du Champagne.","I'm one of the grapes of Champagne."],["Lo Chablis sono io.","Le Chablis, c'est moi.","Chablis is me."]]],
 ["Gewurztraminer","w",[["Sono un'uva bianca molto profumata.","Je suis un cépage blanc très parfumé.","I'm a very perfumed white grape."],["La mia acidità è piuttosto bassa.","Mon acidité est plutôt basse.","My acidity is rather low."],["Profumo di litchi e rosa.","Je sens le litchi et la rose.","I smell of lychee and rose."],["Sono famosa in Alsazia.","Je suis célèbre en Alsace.","I'm famous in Alsace."]]],
 ["Chenin Blanc","w",[["Sono un'uva bianca con acidità alta.","Je suis un cépage blanc à l'acidité élevée.","I'm a white grape with high acidity."],["Do vini secchi, dolci e anche spumanti.","Je donne des vins secs, doux et aussi effervescents.","I make dry, sweet and sparkling wines too."],["Sono molto coltivata in Sudafrica.","Je suis très plantée en Afrique du Sud.","I'm widely planted in South Africa."],["Il Vouvray, nella Loira, sono io.","Le Vouvray, dans la Loire, c'est moi.","Vouvray, in the Loire, is me."]]],
 ["Glera","w",[["Sono un'uva bianca dal profumo delicato.","Je suis un cépage blanc au parfum délicat.","I'm a white grape with a delicate scent."],["Con me si fanno soprattutto bollicine.","Avec moi, on fait surtout des bulles.","I'm mostly used for sparkling wine."],["Le mie bollicine nascono in autoclave, non in bottiglia.","Mes bulles naissent en cuve close, pas en bouteille.","My bubbles are made in a tank, not in the bottle."],["Sono l'uva del Prosecco.","Je suis le cépage du Prosecco.","I'm the grape of Prosecco."]]],
 ["Cabernet Sauvignon","r",[["Sono un'uva a bacca nera con la buccia spessa.","Je suis un cépage noir à la peau épaisse.","I'm a black grape with thick skins."],["Do vini con tannini e acidità alti.","Je donne des vins aux tanins et à l'acidité élevés.","I make wines high in tannin and acidity."],["Profumo di ribes nero.","Je sens le cassis.","I smell of blackcurrant."],["A Bordeaux mi assemblano spesso con il Merlot.","À Bordeaux, on m'assemble souvent au Merlot.","In Bordeaux I'm often blended with Merlot."]]],
 ["Merlot","r",[["Sono un'uva a bacca nera.","Je suis un cépage noir.","I'm a black grape."],["I miei tannini sono più morbidi di quelli del mio compagno di assemblaggio.","Mes tanins sont plus souples que ceux de mon partenaire d'assemblage.","My tannins are softer than my blending partner's."],["Profumo di prugna.","Je sens la prune.","I smell of plum."],["Domino a Saint-Émilion e Pomerol.","Je domine à Saint-Émilion et Pomerol.","I dominate in Saint-Émilion and Pomerol."]]],
 ["Pinot Noir","r",[["Sono un'uva a bacca nera con la buccia sottile.","Je suis un cépage noir à la peau fine.","I'm a black grape with thin skins."],["Do vini dal colore chiaro e dai tannini leggeri.","Je donne des vins peu colorés aux tanins légers.","I make pale wines with light tannins."],["Profumo di fragola e ciliegia.","Je sens la fraise et la cerise.","I smell of strawberry and cherry."],["Sono l'uva rossa della Borgogna.","Je suis le cépage rouge de la Bourgogne.","I'm the red grape of Burgundy."]]],
 ["Syrah","r",[["Sono un'uva a bacca nera dal colore intenso.","Je suis un cépage noir très coloré.","I'm a deeply coloured black grape."],["Profumo di mora e pepe nero.","Je sens la mûre et le poivre noir.","I smell of blackberry and black pepper."],["Sono di casa nel Rodano settentrionale.","Je suis chez moi dans le Rhône septentrional.","I'm at home in the Northern Rhône."],["In Australia mi chiamano Shiraz.","En Australie, on m'appelle Shiraz.","In Australia they call me Shiraz."]]],
 ["Nebbiolo","r",[["Sono un'uva a bacca nera, ma il mio vino è di colore chiaro.","Je suis un cépage noir, mais mon vin est peu coloré.","I'm a black grape, yet my wine is pale."],["Ho tannini e acidità molto alti.","J'ai des tanins et une acidité très élevés.","I have very high tannin and acidity."],["Sono di casa in Piemonte.","Je suis chez moi dans le Piémont.","I'm at home in Piedmont."],["Barolo e Barbaresco sono io.","Barolo et Barbaresco, c'est moi.","Barolo and Barbaresco are me."]]],
 ["Sangiovese","r",[["Sono un'uva a bacca nera con acidità alta.","Je suis un cépage noir à l'acidité élevée.","I'm a black grape with high acidity."],["Profumo di amarena.","Je sens la griotte.","I smell of sour cherry."],["Sono l'uva più coltivata della Toscana.","Je suis le cépage le plus planté de Toscane.","I'm the most planted grape in Tuscany."],["Il Chianti è fatto soprattutto con me.","Le Chianti est surtout fait avec moi.","Chianti is made mostly from me."]]],
 ["Tempranillo","r",[["Sono un'uva a bacca nera.","Je suis un cépage noir.","I'm a black grape."],["Profumo di fragola; spesso mi affinano in legno.","Je sens la fraise ; on m'élève souvent en fût.","I smell of strawberry and I'm often oak-aged."],["Sono l'uva rossa più famosa della Spagna.","Je suis le cépage rouge le plus célèbre d'Espagne.","I'm Spain's most famous red grape."],["Sono il cuore dei rossi della Rioja.","Je suis le cœur des rouges de la Rioja.","I'm the heart of red Rioja."]]],
 ["Malbec","r",[["Sono un'uva a bacca nera dal colore molto intenso.","Je suis un cépage noir très coloré.","I'm a very deeply coloured black grape."],["Profumo di prugna e mora.","Je sens la prune et la mûre.","I smell of plum and blackberry."],["Vengo dal sud-ovest della Francia.","Je viens du sud-ouest de la France.","I come from south-west France."],["Oggi sono l'uva simbolo di Mendoza, in Argentina.","Aujourd'hui, je suis le cépage emblématique de Mendoza, en Argentine.","Today I'm the signature grape of Mendoza, Argentina."]]],
 ["Grenache","r",[["Sono un'uva a bacca nera che ama il caldo.","Je suis un cépage noir qui aime la chaleur.","I'm a black grape that loves heat."],["Do vini con alcol alto e acidità bassa.","Je donne des vins riches en alcool et peu acides.","I make wines high in alcohol and low in acidity."],["Con me si fanno anche molti rosati.","On fait aussi beaucoup de rosés avec moi.","Lots of rosé is made from me too."],["Sono l'uva principale dello Châteauneuf-du-Pape.","Je suis le cépage principal du Châteauneuf-du-Pape.","I'm the main grape of Châteauneuf-du-Pape."]]]
];
/* two truths and a lie: [a,b,c], index of the lie, explanation */
const LIE=[
 [[["Il rosato si fa con uve nere.","Le rosé se fait avec des raisins noirs.","Rosé is made from black grapes."],["Il vino rosso prende il colore dalle bucce.","Le vin rouge tire sa couleur des peaux.","Red wine gets its colour from the skins."],["Il succo delle uve nere è quasi sempre rosso.","Le jus des raisins noirs est presque toujours rouge.","The juice of black grapes is nearly always red."]],2,["Il succo della maggior parte delle uve nere è chiaro: il colore sta nelle bucce.","Le jus de la plupart des raisins noirs est clair : la couleur est dans les peaux.","The juice of most black grapes is clear: the colour is in the skins."]],
 [[["Le lacrime nel bicchiere indicano un vino di qualità.","Les larmes dans le verre indiquent un vin de qualité.","Tears in the glass mean a quality wine."],["Le lacrime sono un effetto dell'alcol.","Les larmes sont un effet de l'alcool.","Tears are an effect of alcohol."],["Più alcol e più zucchero danno più lacrime.","Plus d'alcool et plus de sucre donnent plus de larmes.","More alcohol and more sugar give more tears."]],0,["Le lacrime dicono qualcosa su alcol e zucchero, non sulla qualità.","Les larmes renseignent sur l'alcool et le sucre, pas sur la qualité.","Tears tell you about alcohol and sugar, not about quality."]],
 [[["Le bollicine dello Champagne nascono da una seconda fermentazione in bottiglia.","Les bulles du Champagne naissent d'une seconde fermentation en bouteille.","Champagne's bubbles come from a second fermentation in the bottle."],["Il Prosecco fa di solito la seconda fermentazione in autoclave.","Le Prosecco fait en général sa seconde fermentation en cuve close.","Prosecco usually has its second fermentation in a tank."],["«Brut» significa dolce.","« Brut » veut dire doux.","“Brut” means sweet."]],2,["«Brut» indica uno spumante secco.","« Brut » désigne un effervescent sec.","“Brut” means a dry sparkling wine."]],
 [[["Lo Chablis è fatto con Chardonnay.","Le Chablis est fait de Chardonnay.","Chablis is made from Chardonnay."],["Il Sancerre è fatto con Sauvignon Blanc.","Le Sancerre est fait de Sauvignon Blanc.","Sancerre is made from Sauvignon Blanc."],["Il Beaujolais è fatto con Pinot Noir.","Le Beaujolais est fait de Pinot Noir.","Beaujolais is made from Pinot Noir."]],2,["Il Beaujolais è fatto con Gamay.","Le Beaujolais est fait de Gamay.","Beaujolais is made from Gamay."]],
 [[["Il Porto è un vino fortificato portoghese.","Le Porto est un vin muté portugais.","Port is a fortified wine from Portugal."],["Lo Sherry viene dalla zona di Jerez, in Spagna.","Le Xérès vient de la région de Jerez, en Espagne.","Sherry comes from the Jerez area in Spain."],["Il sake è un distillato di riso.","Le saké est un distillat de riz.","Sake is distilled from rice."]],2,["Il sake è fermentato, non distillato.","Le saké est fermenté, pas distillé.","Sake is brewed, not distilled."]],
 [[["Tutti i vini migliorano invecchiando.","Tous les vins s'améliorent en vieillissant.","All wines improve with age."],["La maggior parte dei vini è fatta per essere bevuta giovane.","La plupart des vins sont faits pour être bus jeunes.","Most wines are made to be drunk young."],["Il vino va conservato al fresco e al buio.","Le vin se conserve au frais et à l'abri de la lumière.","Wine should be stored cool and away from light."]],0,["Solo una minoranza di vini guadagna con gli anni.","Seule une minorité de vins gagne avec les années.","Only a minority of wines get better with years."]],
 [[["Le bottiglie con tappo di sughero si tengono coricate.","Les bouteilles à bouchon de liège se couchent.","Bottles with a cork are stored lying down."],["Coricata, la bottiglia tiene il sughero umido.","Couchée, la bouteille garde le liège humide.","Lying down, the bottle keeps the cork moist."],["Il tappo a vite indica sempre un vino scadente.","La capsule à vis indique toujours un vin médiocre.","A screwcap always means a poor wine."]],2,["Il tappo a vite si usa anche su vini di alta qualità.","La capsule à vis s'utilise aussi sur des vins de grande qualité.","Screwcaps are used on high-quality wines too."]],
 [[["Il Riesling è sempre dolce.","Le Riesling est toujours doux.","Riesling is always sweet."],["Il Sauternes è un vino bianco dolce.","Le Sauternes est un vin blanc doux.","Sauternes is a sweet white wine."],["Il vino dolce può nascere da uve colpite da muffa nobile.","Un vin doux peut naître de raisins touchés par la pourriture noble.","Sweet wine can come from grapes affected by noble rot."]],0,["Il Riesling va dal secco al molto dolce.","Le Riesling va du sec au très doux.","Riesling ranges from dry to very sweet."]],
 [[["I tannini vengono soprattutto dalle bucce.","Les tanins viennent surtout des peaux.","Tannins come mainly from the skins."],["I tannini danno una sensazione di secchezza in bocca.","Les tanins donnent une sensation de sécheresse en bouche.","Tannins give a drying feeling in the mouth."],["I vini bianchi hanno di solito più tannini dei rossi.","Les vins blancs ont en général plus de tanins que les rouges.","White wines usually have more tannin than reds."]],2,["I rossi fermentano con le bucce, quindi hanno più tannini.","Les rouges fermentent avec les peaux, donc ils ont plus de tanins.","Reds ferment with their skins, so they have more tannin."]],
 [[["Il Barolo è fatto con Nebbiolo.","Le Barolo est fait de Nebbiolo.","Barolo is made from Nebbiolo."],["Il Chianti è fatto soprattutto con Sangiovese.","Le Chianti est surtout fait de Sangiovese.","Chianti is made mainly from Sangiovese."],["Il Prosecco è fatto con Pinot Grigio.","Le Prosecco est fait de Pinot Grigio.","Prosecco is made from Pinot Grigio."]],2,["L'uva del Prosecco è la Glera.","Le cépage du Prosecco est la Glera.","Prosecco's grape is Glera."]],
 [[["Lo Champagne si può fare con uve nere.","Le Champagne peut se faire avec des raisins noirs.","Champagne can be made from black grapes."],["Lo Champagne viene da una regione della Francia.","Le Champagne vient d'une région de France.","Champagne comes from a region of France."],["Qualsiasi spumante francese si può chiamare Champagne.","Tout effervescent français peut s'appeler Champagne.","Any French sparkling wine can be called Champagne."]],2,["Solo gli spumanti prodotti nella regione della Champagne portano quel nome.","Seuls les effervescents produits en Champagne portent ce nom.","Only sparkling wines made in the Champagne region carry the name."]],
 [[["Il Cognac è distillato dal vino.","Le Cognac est distillé à partir de vin.","Cognac is distilled from wine."],["Il clima fresco tende a dare vini con più acidità.","Un climat frais tend à donner des vins plus acides.","A cool climate tends to give wines with more acidity."],["Un clima caldo tende a dare vini con meno alcol.","Un climat chaud tend à donner des vins moins alcoolisés.","A warm climate tends to give wines with less alcohol."]],2,["Al caldo l'uva accumula più zucchero, quindi più alcol.","À la chaleur, le raisin accumule plus de sucre, donc plus d'alcool.","In the heat grapes build more sugar, so more alcohol."]]
];
/* pairing: dish, three wines (first is the best), principle */
const PAIR=[
 [["Ostriche con limone","Huîtres au citron","Oysters with lemon"],[["Bianco secco con acidità alta","Blanc sec à l'acidité élevée","Dry white with high acidity"],["Rosso giovane molto tannico","Rouge jeune très tannique","Young, very tannic red"],["Rosso dolce fortificato","Rouge doux muté","Sweet fortified red"]],["Con un cibo acido serve un vino con acidità alta, altrimenti sembra piatto.","Avec un plat acide, il faut un vin à l'acidité élevée, sinon il paraît plat.","Acidic food needs a wine with high acidity, or the wine tastes flat."]],
 [["Curry piccante","Curry épicé","Hot chilli curry"],[["Bianco fruttato, leggermente dolce, poco alcolico","Blanc fruité, légèrement doux, peu alcoolisé","Fruity, slightly sweet, low-alcohol white"],["Rosso alcolico e tannico","Rouge alcoolisé et tannique","High-alcohol, tannic red"],["Bianco secco molto affinato in legno","Blanc sec très boisé","Dry, heavily oaked white"]],["Il piccante fa sentire di più alcol e amaro: frutto e un po' di dolcezza lo calmano.","Le piment accentue l'alcool et l'amertume : le fruit et un peu de sucre l'apaisent.","Chilli heat makes alcohol and bitterness stand out: fruit and a little sweetness soothe it."]],
 [["Torta al cioccolato","Gâteau au chocolat","Chocolate cake"],[["Vino dolce, più dolce del dessert","Vin doux, plus doux que le dessert","Sweet wine, sweeter than the dessert"],["Spumante brut","Effervescent brut","Brut sparkling wine"],["Bianco secco leggero","Blanc sec léger","Light dry white"]],["Il dolce nel piatto fa sembrare un vino secco più amaro e acido.","Le sucre du plat fait paraître un vin sec plus amer et plus acide.","Sweetness in food makes a dry wine taste more bitter and acidic."]],
 [["Bistecca alla griglia, ben salata","Steak grillé, bien salé","Grilled steak, well salted"],[["Rosso strutturato e tannico","Rouge charpenté et tannique","Full-bodied, tannic red"],["Bianco dolce","Blanc doux","Sweet white"],["Bianco leggero e neutro","Blanc léger et neutre","Light, neutral white"]],["Il sale ammorbidisce tannini e amaro: un rosso strutturato sembra più rotondo.","Le sel adoucit les tanins et l'amertume : un rouge charpenté paraît plus rond.","Salt softens tannin and bitterness: a structured red tastes rounder."]],
 [["Insalata con formaggio di capra e vinaigrette","Salade de chèvre à la vinaigrette","Goat's cheese salad with vinaigrette"],[["Sauvignon Blanc fresco","Sauvignon Blanc vif","Crisp Sauvignon Blanc"],["Rosso morbido con acidità bassa","Rouge souple à l'acidité basse","Soft red with low acidity"],["Bianco ricco con molto legno","Blanc riche très boisé","Rich, heavily oaked white"]],["La vinaigrette è acida: serve un vino con almeno la stessa acidità.","La vinaigrette est acide : il faut un vin au moins aussi acide.","Vinaigrette is acidic: the wine needs at least as much acidity."]],
 [["Formaggio erborinato","Fromage bleu","Blue cheese"],[["Vino bianco dolce","Vin blanc doux","Sweet white wine"],["Rosso leggero e secco","Rouge léger et sec","Light dry red"],["Spumante brut","Effervescent brut","Brut sparkling wine"]],["Salato e dolce si esaltano a vicenda: un classico.","Le salé et le sucré se mettent en valeur : un classique.","Salty and sweet flatter each other: a classic."]],
 [["Risotto ai funghi con parmigiano","Risotto aux champignons et parmesan","Mushroom risotto with parmesan"],[["Rosso fruttato con tannini leggeri","Rouge fruité aux tanins légers","Fruity red with light tannins"],["Rosso giovane molto tannico","Rouge jeune très tannique","Young, very tannic red"],["Rosso tannico molto affinato in legno","Rouge tannique très boisé","Tannic, heavily oaked red"]],["L'umami fa sembrare il vino più amaro e astringente: meglio pochi tannini.","L'umami rend le vin plus amer et astringent : mieux vaut peu de tanins.","Umami makes wine seem more bitter and astringent: low tannin works best."]],
 [["Pasta al pomodoro","Pâtes à la tomate","Pasta with tomato sauce"],[["Rosso con acidità alta","Rouge à l'acidité élevée","Red with high acidity"],["Rosso morbido con acidità bassa","Rouge souple à l'acidité basse","Soft red with low acidity"],["Bianco dolce","Blanc doux","Sweet white"]],["Il pomodoro è acido: un rosso con acidità alta regge il confronto.","La tomate est acide : un rouge à l'acidité élevée tient tête.","Tomato is acidic: a red with high acidity keeps up."]],
 [["Crostata di frutta","Tarte aux fruits","Fruit tart"],[["Spumante dolce e aromatico","Effervescent doux et aromatique","Sweet, aromatic sparkling wine"],["Spumante brut","Effervescent brut","Brut sparkling wine"],["Rosso tannico","Rouge tannique","Tannic red"]],["Con un dessert il vino deve essere almeno altrettanto dolce.","Avec un dessert, le vin doit être au moins aussi doux.","With dessert the wine should be at least as sweet."]],
 [["Salmone affumicato","Saumon fumé","Smoked salmon"],[["Spumante secco","Effervescent sec","Dry sparkling wine"],["Rosso molto tannico","Rouge très tannique","Very tannic red"],["Rosso dolce fortificato","Rouge doux muté","Sweet fortified red"]],["Il pesce salato e grasso ama acidità e freschezza; i tannini forti stonano.","Le poisson salé et gras aime l'acidité et la fraîcheur ; les tanins marqués détonnent.","Salty, oily fish loves acidity and freshness; strong tannins clash."]]
];
/* WineWord: word, card */
const WW=[
 ["MERLOT",["Uva a bacca nera di Bordeaux: tannini morbidi, prugna.","Cépage noir de Bordeaux : tanins souples, prune.","Black grape from Bordeaux: soft tannins, plum."]],
 ["SYRAH",["Uva del Rodano settentrionale; in Australia si chiama Shiraz.","Cépage du Rhône septentrional ; Shiraz en Australie.","Grape of the Northern Rhône; called Shiraz in Australia."]],
 ["RIOJA",["Regione spagnola famosa per i rossi a base di Tempranillo.","Région espagnole célèbre pour ses rouges de Tempranillo.","Spanish region famous for Tempranillo-based reds."]],
 ["BAROLO",["Rosso del Piemonte fatto con Nebbiolo: tannini e acidità alti.","Rouge du Piémont issu du Nebbiolo : tanins et acidité élevés.","Red from Piedmont made from Nebbiolo: high tannin and acidity."]],
 ["MALBEC",["Uva simbolo di Mendoza, in Argentina; colore molto intenso.","Cépage emblématique de Mendoza, en Argentine ; très coloré.","Signature grape of Mendoza, Argentina; very deep colour."]],
 ["GAMAY",["L'uva del Beaujolais: rossi leggeri e fruttati.","Le cépage du Beaujolais : des rouges légers et fruités.","The grape of Beaujolais: light, fruity reds."]],
 ["CHABLIS",["Bianco della Borgogna fatto con Chardonnay, di solito senza legno.","Blanc de Bourgogne issu du Chardonnay, le plus souvent sans bois.","White Burgundy made from Chardonnay, usually unoaked."]],
 ["MOSEL",["Regione tedesca famosa per i Riesling leggeri.","Région allemande célèbre pour ses Rieslings légers.","German region famous for light Rieslings."]],
 ["SHIRAZ",["Il nome australiano della Syrah.","Le nom australien de la Syrah.","The Australian name for Syrah."]],
 ["GLERA",["L'uva del Prosecco.","Le cépage du Prosecco.","The grape of Prosecco."]],
 ["DOURO",["Valle portoghese dove nasce il Porto.","Vallée portugaise où naît le Porto.","Portuguese valley where Port is made."]],
 ["JEREZ",["Città andalusa da cui prende il nome lo Sherry.","Ville andalouse qui a donné son nom au Xérès.","Andalusian town that gave Sherry its name."]],
 ["CHIANTI",["Rosso toscano fatto soprattutto con Sangiovese.","Rouge toscan surtout issu du Sangiovese.","Tuscan red made mainly from Sangiovese."]],
 ["LOIRE",["Valle francese di Sancerre, Vouvray e Muscadet.","Vallée française de Sancerre, Vouvray et Muscadet.","French valley of Sancerre, Vouvray and Muscadet."]],
 ["ALSACE",["Regione francese di Riesling e Gewurztraminer.","Région française du Riesling et du Gewurztraminer.","French region of Riesling and Gewurztraminer."]],
 ["TANNIN",["Viene soprattutto dalle bucce e asciuga la bocca.","Il vient surtout des peaux et assèche la bouche.","It comes mainly from skins and dries the mouth."]],
 ["BRUT",["Indica uno spumante secco.","Désigne un effervescent sec.","It means a dry sparkling wine."]],
 ["CAVA",["Spumante spagnolo rifermentato in bottiglia.","Effervescent espagnol refermenté en bouteille.","Spanish sparkling wine with second fermentation in the bottle."]],
 ["MEDOC",["Zona di Bordeaux dove domina il Cabernet Sauvignon.","Zone de Bordeaux où domine le Cabernet Sauvignon.","Bordeaux area where Cabernet Sauvignon dominates."]],
 ["SOAVE",["Bianco secco del Veneto.","Blanc sec de Vénétie.","Dry white from the Veneto."]],
 ["PINOT",["Famiglia di uve: Noir, Gris, Blanc.","Famille de cépages : Noir, Gris, Blanc.","A family of grapes: Noir, Gris, Blanc."]],
 ["NAPA",["Valle californiana famosa per il Cabernet Sauvignon.","Vallée californienne célèbre pour son Cabernet Sauvignon.","Californian valley famous for Cabernet Sauvignon."]]
];

/* ---------- game shell ---------- */
const pick=(a,n)=>shuffle(a).slice(0,n);
function topBar(p,right){ return `<div class="mthead"><button type="button" class="btn ghost mtq" data-gp="quit" aria-label="✕">✕</button><div class="mtprog"><i style="width:${Math.round(p*100)}%"></i></div>${right||""}</div>`; }
function start(g,daily){ let R=[];
  if(g==="grape") R=pick(GR,6).map(x=>({t:"grape",x}));
  if(g==="lie") R=pick(LIE,6).map(x=>({t:"lie",x}));
  if(g==="pair") R=pick(PAIR,6).map(x=>({t:"pair",x}));
  if(g==="daily") R=shuffle([...pick(GR,2).map(x=>({t:"grape",x})),...pick(LIE,2).map(x=>({t:"lie",x})),...pick(PAIR,1).map(x=>({t:"pair",x}))]);
  if(g==="word"){ startWord(false); return; }
  R.forEach(prep);
  GM={k:"g_gp",g,R,i:0,score:0,xp:0,fin:false}; view="g_gp"; render(); window.scrollTo(0,0); }
function prep(r){ r.done=false; r.ok=null; r.pickd=null;
  if(r.t==="grape"){ r.clues=1; const others=pick(GR.filter(z=>z!==r.x&&z[1]===r.x[1]),3); r.opts=shuffle([r.x,...others]).map(z=>z[0]); }
  if(r.t==="lie"){ r.ord=shuffle([0,1,2]); }
  if(r.t==="pair"){ r.ord=shuffle([0,1,2]); } }
function roundHTML(G){ const r=G.R[G.i], p=(G.i+(r.done?1:0))/G.R.length; let h=`<section class="view gpv">${topBar(p,`<span class="gpxp">⚡ ${G.xp}</span>`)}`;
  if(r.t==="grape"){
    h+=`<h2 class="gph">${E(tx("whoAmI"))}</h2><ol class="gpclues">${r.x[2].slice(0,r.clues).map(c=>`<li>${E(W(c))}</li>`).join("")}</ol>`;
    if(!r.done&&r.clues<4) h+=`<button type="button" class="btn ghost gpmore" data-gp="clue">💡 ${E(tx("another"))}</button>`;
    h+=`<div class="oblist">${r.opts.map(o=>`<button type="button" class="obopt gpopt${r.done?(o===r.x[0]?" ok":o===r.pickd?" no":""):""}" data-gp="ans" data-v="${E(o)}"${r.done?" disabled":""}><span class="obtx"><b>${E(o)}</b></span></button>`).join("")}</div>`;
    if(r.done) h+=fb(r.ok,r.ok?"":tx("itWas")+" "+r.x[0]+".");
  }
  if(r.t==="lie"){
    h+=`<h2 class="gph">${E(tx("lieQ"))}</h2><div class="oblist">${r.ord.map(j=>`<button type="button" class="obopt gpopt${r.done?(j===r.x[1]?" ok":j===r.pickd?" no":""):""}" data-gp="ans" data-v="${j}"${r.done?" disabled":""}><span class="obtx"><b>${E(W(r.x[0][j]))}</b></span></button>`).join("")}</div>`;
    if(r.done) h+=fb(r.ok,W(r.x[2]));
  }
  if(r.t==="pair"){
    h+=`<p class="gpdishk">🍽️</p><h2 class="gph">${E(W(r.x[0]))}</h2><p class="gpsub">${E(tx("pairQ"))}</p><div class="oblist">${r.ord.map(j=>`<button type="button" class="obopt gpopt${r.done?(j===0?" ok":j===r.pickd?" no":""):""}" data-gp="ans" data-v="${j}"${r.done?" disabled":""}><span class="obic">🍷</span><span class="obtx"><b>${E(W(r.x[1][j]))}</b></span></button>`).join("")}</div>`;
    if(r.done) h+=fb(r.ok,W(r.x[2]));
  }
  if(r.done) h+=`<div class="obfoot gpfoot"><button type="button" class="obgo" data-gp="next">${E(tx("next"))}</button></div>`;
  return h+`</section>`; }
function fb(ok,txt){ return `<div class="gpfb ${ok?"ok":"no"}"><b>${E(ok?tx("right"):tx("wrong"))}</b>${txt?` <span>${E(txt)}</span>`:""}</div>`; }
function answer(v){ const G=GM, r=G.R[G.i]; if(r.done) return; let ok=false, xp=0;
  if(r.t==="grape"){ ok=v===r.x[0]; r.pickd=v; xp=ok?[0,20,15,10,5][r.clues]:0; }
  else if(r.t==="lie"){ ok=+v===r.x[1]; r.pickd=+v; xp=ok?10:0; }
  else { ok=+v===0; r.pickd=+v; xp=ok?10:0; }
  r.done=true; r.ok=ok; if(ok){ G.score++; G.xp+=xp; } render(); }
function nextRound(){ const G=GM; if(G.i<G.R.length-1){ G.i++; render(); window.scrollTo(0,0); return; }
  let bonus=0; if(G.g==="daily"&&S.daily!==today()){ S.daily=today(); bonus=50; }
  G.xp+=bonus+5; G.fin=true; award(G.g,G.score,G.xp); render(); window.scrollTo(0,0); }
function endHTML(G){ const lad=ladder();
  return `<section class="view"><div class="card mtend">${gfree(G.score>=G.R.length/2?"n14":"n03",150)}<h2>${E(tx("over"))}</h2>
   <div class="mtstats"><div><b>${G.score}/${G.R.length}</b><span>${E(tx("score"))}</span></div><div><b>+${G.xp}</b><span>XP</span></div><div><b>${lad.i+1}</b><span>${E(tx("lvl"))}</span></div></div>
   <p class="gplad">${E(lad.name)}${lad.next?` · ${E(tx("toNext").replace("{n}",lad.next))}`:""}</p>
   <div class="row">${G.g==="daily"?"":`<button type="button" class="btn primary" data-gp="start" data-v="${G.g}">${E(tx("again"))}</button>`}<button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></div></section>`; }

/* ---------- WineWord ---------- */
const dayN=()=>Math.floor(Date.now()/864e5);
function startWord(extra){ const idx=extra?Math.floor(Math.random()*WW.length):dayN()%WW.length, d=today();
  let st=!extra&&S.ww&&S.ww.d===d?S.ww:null;
  GM={k:"g_gp",g:"word",w:WW[idx],extra:!!extra,rows:st?st.rows.slice():[],cur:"",fin:st?st.fin:0,paid:!!st&&!!st.fin}; view="g_gp"; render(); window.scrollTo(0,0); }
function wwMarks(guess,word){ const n=word.length, m=Array(n).fill("x"), left={}; for(let i=0;i<n;i++){ if(guess[i]===word[i]) m[i]="g"; else left[word[i]]=(left[word[i]]||0)+1; }
  for(let i=0;i<n;i++){ if(m[i]==="g") continue; if(left[guess[i]]){ m[i]="y"; left[guess[i]]--; } } return m; }
function wordHTML(G){ const w=G.w[0], n=w.length, keys={};
  G.rows.forEach(g=>{ const m=wwMarks(g,w); g.split("").forEach((c,i)=>{ const o=keys[c]; if(m[i]==="g"||(m[i]==="y"&&o!=="g")||(!o)) keys[c]=m[i]; }); });
  let grid=""; for(let r=0;r<6;r++){ const g=G.rows[r], m=g?wwMarks(g,w):null, s=g||(r===G.rows.length&&!G.fin?G.cur:"");
    grid+=`<div class="wwrow" style="--n:${n}">${Array.from({length:n},(_,i)=>`<span class="wwc ${m?m[i]:""}">${E(s[i]||"")}</span>`).join("")}</div>`; }
  const kb=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map((row,ri)=>`<div class="wwkr">${ri===2?`<button type="button" class="wwk wide" data-gp="wk" data-v="ENTER">${E(tx("enter"))}</button>`:""}${row.split("").map(c=>`<button type="button" class="wwk ${keys[c]||""}" data-gp="wk" data-v="${c}">${c}</button>`).join("")}${ri===2?`<button type="button" class="wwk wide" data-gp="wk" data-v="DEL" aria-label="⌫">⌫</button>`:""}</div>`).join("");
  let end=""; if(G.fin){ end=`<div class="gpfb ${G.fin===1?"ok":"no"}"><b>${E(G.fin===1?tx("wwWin"):tx("wwLose")+" "+w+".")}</b> <span>${E(W(G.w[1]))}</span></div>
    <div class="row"><button type="button" class="btn primary" data-gp="wmore">${E(tx("wwMore"))}</button><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div>`; }
  return `<section class="view gpv wwv">${topBar(G.rows.length/6,"")}<h2 class="gph">${E(tx("gWord"))}</h2><p class="gpsub">${E(tx("wwQ"))} · ${E(tx("wwLen").replace("{n}",n))}</p><div class="wwgrid">${grid}</div>${end||`<div class="wwkb">${kb}</div>`}</section>`; }
function wwKey(k){ const G=GM; if(!G||G.g!=="word"||G.fin) return; const n=G.w[0].length;
  if(k==="DEL"){ G.cur=G.cur.slice(0,-1); }
  else if(k==="ENTER"){ if(G.cur.length!==n) return; G.rows.push(G.cur); const won=G.cur===G.w[0]; G.cur="";
    if(won||G.rows.length>=6){ G.fin=won?1:2; if(!G.paid){ G.paid=true; award("word",won?1:0,won?Math.max(10,40-(G.rows.length-1)*6):5); } }
    if(!G.extra){ S.ww={d:today(),rows:G.rows.slice(),fin:G.fin}; save(); } }
  else if(/^[A-Z]$/.test(k)&&G.cur.length<n){ G.cur+=k; }
  render(); }
document.addEventListener("keydown",e=>{ if(typeof GM==="undefined"||!GM||GM.k!=="g_gp"||GM.g!=="word"||view!=="g_gp") return; if(e.metaKey||e.ctrlKey||e.altKey) return;
  const k=e.key==="Backspace"?"DEL":e.key==="Enter"?"ENTER":e.key.length===1?e.key.toUpperCase():""; if(k){ e.preventDefault(); wwKey(k); } });

/* ---------- registry ---------- */
try{ GNAME.g_gp="gpTitleKey"; ["it","fr","en"].forEach((l,i)=>{ T[l].gpTitleKey=TX.title[i]; }); TABG.g_gp="play"; SUBV.g_gp="play"; SUBT.g_gp="gpTitleKey";
  GEXT.g_gp={n:()=>({}),ic:"guess",gk:"n13",r:()=>{ const G=GM; if(!G||!G.g) return homeHTML(""); if(G.g==="word") return wordHTML(G); return G.fin?endHTML(G):roundHTML(G); }}; }catch(e){}

/* ---------- Goat Play home (the Play tab) ---------- */
function homeHTML(rest){ const lad=ladder(), done=S.daily===today();
  const card=(g,ic,k)=>`<button type="button" class="gpgame" data-gp="start" data-v="${g}"><span class="gpgi">${ic}</span><b>${E(tx(k))}</b><small>${E(tx(k+"D"))}</small></button>`;
  const pm=mode()==="play";
  let extra=""; if(!pm) try{ const m=/<div class="(?:gamegrid|hublist)">[\s\S]*<\/div>(?=\s*<\/section>)/.exec(rest||""); if(m) extra=`<h2 class="hsec">${E(tx("more"))}</h2>${m[0]}`; }catch(e){}
  return `<section class="view hub area-play gphome">
   <div class="gphero"><div><small>${E(tx("kick"))}</small><h1>${E(tx("title"))}</h1><p>${E(tx("intro"))}</p></div>${gfree("n33",110)}</div>
   <div class="gplv"><div class="gplvt"><b>${E(tx("lvl"))} ${lad.i+1} · ${E(lad.name)}</b><span>⚡ ${lad.xp} XP</span></div><div class="gplvb"><i style="width:${Math.round(lad.p*100)}%"></i></div>${lad.next?`<small>${E(tx("toNext").replace("{n}",lad.next))}</small>`:""}</div>
   <div class="gpdaily${done?" done":""}"><div><small>${E(tx("daily"))}</small><b>${E(done?tx("dailyDone"):tx("dailyD"))}</b></div>${done?`<span class="gpchk">✓</span>`:`<button type="button" class="obgo gpdgo" data-gp="start" data-v="daily">${E(tx("playNow"))}</button>`}</div>
   <h2 class="hsec">${E(tx("choose"))}</h2>
   <div class="gpgrid">${card("grape","🍇","gGrape")}${card("word","🔤","gWord")}${card("lie","🤥","gLie")}${card("pair","🍽️","gPair")}</div>
   ${extra}
   <h2 class="hsec">${E(tx("soon"))}</h2><ul class="gpsoon">${["soon1","soon2","soon3","soon4"].map(k=>`<li>${E(tx(k))}</li>`).join("")}</ul>
   <div class="gpbridge"><small>Goat Academy</small><b>${E(tx("bridgeT"))}</b><p>${E(tx("bridgeD"))}</p><button type="button" class="btn" data-gp="academy">🎓 Goat Academy</button></div>
   ${pm?`<button type="button" class="gpset" data-go="settings">⚙️ ${E(t("meSet"))}</button>`:""}
  </section>`; }
/* Play mode is its own world: only Goat Play, its games and the settings; nothing from exam prep */
const playOK=v=>v==="play"||v==="g_gp"||v==="settings"||v==="start";
{ const _rg=render; render=function(){ try{ const pm=mode()==="play"; if(pm&&!playOK(view)){ view="play"; if(typeof quiz!=="undefined") quiz=null; }
    document.body.classList.toggle("gpmode",pm&&view!=="start"); document.body.classList.toggle("gpon",view==="g_gp"); }catch(e){} return _rg.apply(this,arguments); }; }
{ const _rp=renderPlay; renderPlay=function(){ let rest=""; try{ rest=_rp.apply(this,arguments); }catch(e){} return homeHTML(rest); }; }

/* ---------- entrance: two doors ---------- */
if(typeof renderStart==="function"){ const _rs=renderStart; renderStart=function(){ let h=_rs.apply(this,arguments);
  try{ if(typeof OB!=="undefined"&&OB&&OB.s===0){
    const doors=`<p class="gpask">${E(tx("obAsk"))}</p><div class="oblist gpdoors">
      <button type="button" class="obopt" data-ob="next"><span class="obic">🎓</span><span class="obtx"><b>${E(tx("obExam"))}</b><small>${E(tx("obExamD"))}</small></span></button>
      <button type="button" class="obopt" data-gp="door"><span class="obic">🎲</span><span class="obtx"><b>${E(tx("obPlay"))}</b><small>${E(tx("obPlayD"))}</small></span></button></div>`;
    h=h.replace(/<div class="obfoot">[\s\S]*?<\/div><\/section>\s*$/,`<div class="obfoot gpdoorf">${doors}</div></section>`);
    h=h.replace(/(<div class="obhero">[\s\S]*?<\/h1>)<p>[\s\S]*?<\/p>/,`$1<p>${E(tx("obHello"))}</p>`); } }catch(e){}
  return h; }; }

document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-gp]"); if(!b) return; e.preventDefault(); e.stopPropagation();
  const a=b.dataset.gp, v=b.dataset.v;
  if(a==="start"){ start(v); return; }
  if(a==="quit"){ GM=null; go("play"); return; }
  if(a==="clue"){ const r=GM.R[GM.i]; if(r.clues<4){ r.clues++; render(); } return; }
  if(a==="ans"){ answer(v); return; }
  if(a==="next"){ nextRound(); return; }
  if(a==="wk"){ wwKey(v); return; }
  if(a==="wmore"){ startWord(true); return; }
  if(a==="academy"){ try{ lsSet("twg-mode","exam"); localStorage.removeItem("wset3-onb"); }catch(x){} if(typeof OB!=="undefined") OB=null; go("start"); if(typeof OB!=="undefined"&&OB){ OB.s=1; render(); } window.scrollTo(0,0); return; }
  if(a==="door"){ try{ lsSet("twg-mode","play"); lsSet("wset3-onb","1"); }catch(x){}
    const lv=lsGet("twg-level"); if(lv!=="1"){ try{ lsSet("twg-level","1"); }catch(x){} location.hash="#go=play"; location.reload(); return; }
    if(typeof OB!=="undefined") OB=null; go("play"); window.scrollTo(0,0); return; }
},true);

/* ---------- styles ---------- */
try{ const st=document.createElement("style"); st.textContent=`
body.gpmode .tabs,body.gpmode .bellb,body.gpmode .dkWalk,body.gpmode .appwalk,body.gpmode .lvsw{display:none!important}
body.gpmode #main{padding-bottom:24px}
.gpbridge small{display:block;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:#8c1d40;margin-bottom:4px}
.gpset{font:inherit;display:block;margin:6px auto 18px;background:none;border:0;color:var(--muted,#6b5a5e);font-weight:700;cursor:pointer;padding:10px}
body.gpon .scanfab,body.gpon .dkWalk,body.gpon .appwalk{display:none!important}
.gphero{display:flex;align-items:center;justify-content:space-between;gap:10px;border-radius:26px;padding:20px 20px 18px;color:#fff;background:linear-gradient(135deg,#8c1d40 0%,#5c1f4f 60%,#3d2152 100%);box-shadow:0 18px 36px -22px rgba(60,10,40,.8)}
.gphero small{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:#f3cf7a}
.gphero h1{margin:4px 0 6px;font-size:clamp(1.8rem,7vw,2.4rem);line-height:1.05;color:#fff}.gphero p{margin:0;color:#f6e6ec;font-size:.98rem;max-width:300px}
.gplv{margin:14px 2px 0;display:flex;flex-direction:column;gap:6px}.gplvt{display:flex;justify-content:space-between;gap:8px;font-size:.95rem}.gplvt span{font-weight:800;color:var(--gold-d,#a67c1b)}
.gplvb{height:10px;border-radius:999px;background:var(--sunk,#efe4d8);overflow:hidden}.gplvb i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#d9a441,#c2185b)}
.gplv small{color:var(--muted,#6b5a5e)}
.gpdaily{margin:16px 0 4px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-radius:22px;background:var(--surface,#fff);border:2px solid #e7c873}
.gpdaily small{display:block;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.72rem;color:var(--gold-d,#a67c1b)}.gpdaily b{font-size:1.02rem}
.gpdaily.done{border-color:var(--line,#eadfd4)}.gpchk{font-size:1.5rem;color:#2e7d32;font-weight:900}
html body .gpdgo{width:auto!important;min-height:46px!important;padding:0 22px!important;font-size:1rem!important;white-space:nowrap}
.gpgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.gpgame{font:inherit;color:inherit;text-align:left;display:flex;flex-direction:column;gap:4px;padding:16px;border-radius:22px;border:2px solid var(--line,#eadfd4);border-bottom-width:5px;background:var(--surface,#fff);cursor:pointer;min-height:132px}
.gpgame:active{transform:translateY(2px);border-bottom-width:3px}.gpgi{font-size:2rem;line-height:1}.gpgame b{font-size:1.05rem;line-height:1.2}.gpgame small{color:var(--muted,#6b5a5e);font-size:.88rem;line-height:1.3}
.gpsoon{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}.gpsoon li{padding:12px 14px;border-radius:16px;border:1.5px dashed var(--line,#eadfd4);color:var(--muted,#6b5a5e);font-size:.95rem}
.gpbridge{margin:22px 0 8px;padding:18px;border-radius:22px;background:var(--sunk,#f4ebe1)}.gpbridge b{font-size:1.08rem}.gpbridge p{margin:6px 0 12px;color:var(--muted,#6b5a5e)}
.gpv{max-width:560px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
.gph{margin:6px 0 0;font-size:clamp(1.4rem,5.5vw,1.9rem);line-height:1.2}.gpsub{margin:0;color:var(--muted,#6b5a5e)}.gpdishk{margin:0;font-size:2.4rem}
.gpxp{font-weight:800;color:var(--gold-d,#a67c1b);white-space:nowrap}
.gpclues{margin:0;padding:0 0 0 0;list-style:none;display:flex;flex-direction:column;gap:8px;counter-reset:c}
.gpclues li{counter-increment:c;padding:12px 14px 12px 46px;position:relative;border-radius:16px;background:var(--surface,#fff);border:2px solid var(--line,#eadfd4);font-size:1.05rem}
.gpclues li:before{content:counter(c);position:absolute;left:12px;top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;background:#8c1d40;color:#fff;font-weight:800;font-size:.85rem;display:grid;place-items:center}
.gpmore{align-self:flex-start}
.gpopt.ok{border-color:#2e7d32!important;background:#e8f5e9!important;color:#1b5e20!important}.gpopt.no{border-color:#c62828!important;background:#fdecea!important;color:#8e1b1b!important}.gpopt[disabled]{cursor:default;opacity:1}
.gpfb{padding:14px 16px;border-radius:16px;font-size:1rem;line-height:1.4}.gpfb.ok{background:#e8f5e9;color:#1b5e20}.gpfb.no{background:#fdecea;color:#8e1b1b}
.gpfoot{position:sticky;bottom:12px}.gplad{margin:0;color:var(--muted,#6b5a5e);font-weight:700}
.gpask{margin:0 0 8px;font-weight:800;font-size:1.05rem;text-align:center}.gpdoorf{padding-bottom:14px}
.wwgrid{display:flex;flex-direction:column;gap:6px;align-items:center}.wwrow{display:grid;grid-template-columns:repeat(var(--n),minmax(0,46px));gap:6px}
.wwc{aspect-ratio:1;display:grid;place-items:center;border-radius:10px;border:2px solid var(--line,#eadfd4);font-weight:800;font-size:1.3rem;text-transform:uppercase;background:var(--surface,#fff)}
.wwc.g,.wwk.g{background:#2e7d32;border-color:#2e7d32;color:#fff}.wwc.y,.wwk.y{background:#d9a441;border-color:#d9a441;color:#fff}.wwc.x,.wwk.x{background:#8a7f84;border-color:#8a7f84;color:#fff}
.wwkb{display:flex;flex-direction:column;gap:6px;margin-top:6px}.wwkr{display:flex;justify-content:center;gap:4px}
.wwk{font:inherit;font-weight:800;min-width:0;flex:1;max-width:38px;height:48px;border-radius:8px;border:0;background:var(--sunk,#efe4d8);color:inherit;cursor:pointer;padding:0}.wwk.wide{max-width:64px;flex:1.6;font-size:.8rem}
:root[data-theme="dark"] .gpopt.ok,:root[data-theme="dark"] .gpfb.ok{background:#1f3a24!important;color:#bfe6c3!important}
:root[data-theme="dark"] .gpopt.no,:root[data-theme="dark"] .gpfb.no{background:#43201f!important;color:#f3c1bd!important}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .gpopt.ok,:root:not([data-theme="light"]) .gpfb.ok{background:#1f3a24!important;color:#bfe6c3!important}
 :root:not([data-theme="light"]) .gpopt.no,:root:not([data-theme="light"]) .gpfb.no{background:#43201f!important;color:#f3c1bd!important}}
`; document.head.appendChild(st); }catch(e){}

/* a play-mode visitor who lands on Today for the first time in a session goes to Goat Play */
try{ if(mode()==="play"){ setTimeout(()=>{ try{ if(!playOK(view)) go("play"); }catch(e){} },150); } }catch(e){}
try{ render(); }catch(e){}
})();
