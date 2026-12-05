/* The Wine Goat — Bottle Challenge (Scan & Play) engine (Dec 2026).
   From a wine of the knowledge base (winedb.js: appellations and classic wines, plus grapes) it builds up to six
   challenges: grapes, area, style, structure, aromas, pairing, service temperature, drinking window.
   Only the typical style of the appellation is used, never producer or vintage claims (the screen says so).
   It draws with Math.random, so a seeded run (seeded() in goatplay.js) gives every phone at a table the same set.
   Texts: T below, one entry per key and language; a language without its own text falls back to English. */
window.TWG_BOTTLE=(function(){
"use strict";
const DB=()=>window.TWG_WINEDB;
const cur=()=>{ let c=""; try{ if(typeof lang==="string") c=lang; }catch(e){} if(!c){ try{ c=localStorage.getItem("wset3-lang")||localStorage.getItem("twg-lang")||""; }catch(e){} } return c||"en"; };
const LG=()=>{ const c=cur(); return c==="es-ar"?"es":c; };
const LB=()=>{ const c=LG(); return c==="it"||c==="fr"||c==="es"?c:"en"; };   /* languages of the wine database labels */
const fill=(s,o)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
const nrm=s=>" "+String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’`]/g,"'").replace(/[^a-z0-9' -]+/g," ").replace(/\s+/g," ")+" ";
const slug=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48);
const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const take=(a,n)=>shuf(a).slice(0,n);
const uniq=a=>[...new Set(a)];

/* ---------- texts ---------- */
const T={
 qGrape:{it:"{w}: con quale uva si fa?",fr:"{w} : avec quel cépage est-il élaboré ?",en:"{w}: which grape is it made from?",es:"{w}: ¿con qué uva se elabora?"},
 qBlend:{it:"{w}: quale di queste uve entra nel vino?",fr:"{w} : lequel de ces cépages entre dans le vin ?",en:"{w}: which of these grapes goes into the wine?",es:"{w}: ¿cuál de estas uvas entra en el vino?"},
 qCountry:{it:"{w}: in quale paese nasce?",fr:"{w} : dans quel pays est-il produit ?",en:"{w}: which country is it from?",es:"{w}: ¿de qué país es?"},
 qRegion:{it:"{w}: in quale zona nasce?",fr:"{w} : de quelle région vient-il ?",en:"{w}: which region is it from?",es:"{w}: ¿de qué región es?"},
 qStyle:{it:"{w}: che vino è, di solito?",fr:"{w} : quel type de vin est-ce, en général ?",en:"{w}: what kind of wine is it, usually?",es:"{w}: ¿qué tipo de vino es, normalmente?"},
 qGStyle:{it:"{w}: che vini dà, di solito?",fr:"{w} : quels vins donne-t-il, en général ?",en:"{w}: what wines does it usually make?",es:"{w}: ¿qué vinos suele dar?"},
 qTan:{it:"{w}: quanto tannino ha, di solito?",fr:"{w} : quel niveau de tanins, en général ?",en:"{w}: how much tannin does it usually have?",es:"{w}: ¿cuánto tanino suele tener?"},
 qAcid:{it:"{w}: quanta acidità ha, di solito?",fr:"{w} : quelle acidité, en général ?",en:"{w}: how much acidity does it usually have?",es:"{w}: ¿cuánta acidez suele tener?"},
 qBody:{it:"{w}: che corpo ha, di solito?",fr:"{w} : quel corps, en général ?",en:"{w}: what body does it usually have?",es:"{w}: ¿qué cuerpo suele tener?"},
 qSweet:{it:"{w}: quanto è dolce, di solito?",fr:"{w} : quel niveau de sucre, en général ?",en:"{w}: how sweet is it, usually?",es:"{w}: ¿qué tan dulce suele ser?"},
 qAroma:{it:"{w}: quale di questi aromi è tipico?",fr:"{w} : lequel de ces arômes est typique ?",en:"{w}: which of these aromas is typical?",es:"{w}: ¿cuál de estos aromas es típico?"},
 qFood:{it:"{w}: con quale piatto sta meglio?",fr:"{w} : avec quel plat s’accorde-t-il le mieux ?",en:"{w}: which dish suits it best?",es:"{w}: ¿con qué plato combina mejor?"},
 qTemp:{it:"{w}: a che temperatura si serve?",fr:"{w} : à quelle température le servir ?",en:"{w}: at what temperature is it served?",es:"{w}: ¿a qué temperatura se sirve?"},
 qAge:{it:"{w}: quando dà il meglio?",fr:"{w} : quand est-il à son meilleur ?",en:"{w}: when is it at its best?",es:"{w}: ¿cuándo está en su mejor momento?"},
 young:{it:"Giovane, entro {b} anni",fr:"Jeune, dans les {b} ans",en:"Young, within {b} years",es:"Joven, en {b} años"},
 young1:{it:"Giovane, entro un anno",fr:"Jeune, dans l’année",en:"Young, within a year",es:"Joven, en un año"},
 range:{it:"Tra {a} e {b} anni dalla vendemmia",fr:"Entre {a} et {b} ans après la vendange",en:"{a} to {b} years after the vintage",es:"Entre {a} y {b} años tras la vendimia"},
 wGrape:{it:"{w} si fa con {g}.",fr:"{w} est élaboré avec {g}.",en:"{w} is made with {g}.",es:"{w} se elabora con {g}."},
 wArea:{it:"{w} nasce qui: {r}, {c}.",fr:"{w} vient d’ici : {r}, {c}.",en:"{w} comes from {r}, {c}.",es:"{w} viene de {r}, {c}."},
 wStyle:{it:"Stile tipico: {s}.",fr:"Style typique : {s}.",en:"Typical style: {s}.",es:"Estilo típico: {s}."},
 wProf:{it:"Profilo tipico: {p}.",fr:"Profil typique : {p}.",en:"Typical profile: {p}.",es:"Perfil típico: {p}."},
 wAroma:{it:"Aromi tipici: {a}.",fr:"Arômes typiques : {a}.",en:"Typical aromas: {a}.",es:"Aromas típicos: {a}."},
 wFood:{it:"Abbinamenti tipici: {f}.",fr:"Accords typiques : {f}.",en:"Typical pairings: {f}.",es:"Maridajes típicos: {f}."},
 wTemp:{it:"Si serve a {t}.",fr:"Il se sert à {t}.",en:"Serve it at {t}.",es:"Se sirve a {t}."},
 wAge:{it:"Finestra tipica: {r}.",fr:"Fenêtre typique : {r}.",en:"Typical drinking window: {r}.",es:"Ventana típica: {r}."},
 aBody:{it:"corpo",fr:"corps",en:"body",es:"cuerpo"},aTan:{it:"tannino",fr:"tanins",en:"tannin",es:"tanino"},aAcid:{it:"acidità",fr:"acidité",en:"acidity",es:"acidez"},aSweet:{it:"dolcezza",fr:"sucre",en:"sweetness",es:"dulzor"},
 and:{it:" e ",fr:" et ",en:" and ",es:" y "},
 /* screens */
 hook:{it:"Ogni bottiglia è una sfida.",fr:"Chaque bouteille est un défi.",en:"Every bottle is a challenge.",es:"Cada botella es un reto."},
 hookD:{it:"Fotografa un’etichetta, scopri il vino e sfida i tuoi amici.",fr:"Photographiez une étiquette, découvrez le vin et défiez vos amis.",en:"Snap a label, discover the wine and challenge your friends.",es:"Fotografía una etiqueta, descubre el vino y reta a tus amigos."},
 scan:{it:"Scan & Play",fr:"Scan & Play",en:"Scan & Play",es:"Scan & Play"},
 title:{it:"Bottle Challenge",fr:"Bottle Challenge",en:"Bottle Challenge",es:"Bottle Challenge"},
 shoot:{it:"Fotografa l’etichetta",fr:"Photographier l’étiquette",en:"Snap the label",es:"Fotografiar la etiqueta"},
 orSearch:{it:"oppure cercalo per nome",fr:"ou cherchez-le par son nom",en:"or search it by name",es:"o búscalo por su nombre"},
 ph:{it:"Barolo, Chablis, Rioja, Malbec…",fr:"Barolo, Chablis, Rioja, Malbec…",en:"Barolo, Chablis, Rioja, Malbec…",es:"Barolo, Chablis, Rioja, Malbec…"},
 reading:{it:"Leggo l’etichetta…",fr:"Je lis l’étiquette…",en:"Reading the label…",es:"Leyendo la etiqueta…"},
 isIt:{it:"È uno di questi?",fr:"Est-ce l’un de ceux-ci ?",en:"Is it one of these?",es:"¿Es uno de estos?"},
 noneRead:{it:"Non l’ho riconosciuto. Cercalo per nome:",fr:"Je ne l’ai pas reconnu. Cherchez-le par son nom :",en:"I couldn’t recognise it. Search it by name:",es:"No lo he reconocido. Búscalo por su nombre:"},
 noHits:{it:"Nessun vino trovato: prova con la denominazione o il vitigno.",fr:"Aucun vin trouvé : essayez l’appellation ou le cépage.",en:"No wine found: try the appellation or the grape.",es:"Ningún vino encontrado: prueba con la denominación o la uva."},
 newDisc:{it:"Nuova scoperta!",fr:"Nouvelle découverte !",en:"New discovery!",es:"¡Nuevo descubrimiento!"},
 again:{it:"Già nel tuo passaporto",fr:"Déjà dans votre passeport",en:"Already in your passport",es:"Ya está en tu pasaporte"},
 discXP:{it:"+{n} XP scoperta",fr:"+{n} XP découverte",en:"+{n} discovery XP",es:"+{n} XP de descubrimiento"},
 readV:{it:"Annata letta sull’etichetta: {y}",fr:"Millésime lu sur l’étiquette : {y}",en:"Vintage read on the label: {y}",es:"Añada leída en la etiqueta: {y}"},
 how:{it:"Quanto conosci questo vino?",fr:"Connaissez-vous bien ce vin ?",en:"How well do you know this wine?",es:"¿Cuánto conoces este vino?"},
 howD:{it:"Scoprilo con {n} sfide.",fr:"Découvrez-le en {n} défis.",en:"Find out in {n} challenges.",es:"Descúbrelo con {n} retos."},
 solo:{it:"Gioca da solo",fr:"Jouer seul",en:"Play solo",es:"Jugar solo"},
 soloD:{it:"Fino a {n} XP",fr:"Jusqu’à {n} XP",en:"Up to {n} XP",es:"Hasta {n} XP"},
 together:{it:"Gioca al tavolo",fr:"Jouer à table",en:"Play together",es:"Jugar en la mesa"},
 togetherD:{it:"Invita gli amici: con 3 giocatori o più, XP ×1,5.",fr:"Invitez vos amis : à 3 joueurs ou plus, XP ×1,5.",en:"Invite your friends: with 3 players or more, XP ×1.5.",es:"Invita a tus amigos: con 3 jugadores o más, XP ×1,5."},
 table:{it:"Crea un tavolo",fr:"Créer une table",en:"Create a table",es:"Crear una mesa"},
 shared:{it:"Una bottiglia, una scoperta da condividere.",fr:"Une bouteille, une découverte à partager.",en:"One bottle, a shared discovery.",es:"Una botella, un descubrimiento para compartir."},
 typical:{it:"Sfide sullo stile tipico della denominazione, non sul singolo produttore.",fr:"Défis sur le style typique de l’appellation, pas sur un producteur précis.",en:"Challenges on the typical style of the appellation, not on a single producer.",es:"Retos sobre el estilo típico de la denominación, no sobre un productor concreto."},
 noDrink:{it:"Si gioca anche senza aprire la bottiglia.",fr:"On peut jouer sans ouvrir la bouteille.",en:"You can play without opening the bottle.",es:"Se puede jugar sin abrir la botella."},
 yourName:{it:"Il tuo nome al tavolo",fr:"Votre nom à table",en:"Your name at the table",es:"Tu nombre en la mesa"},
 myDisc:{it:"Le mie scoperte",fr:"Mes découvertes",en:"My discoveries",es:"Mis descubrimientos"},
 discN:{it:"{n} vini · {r} zone · {g} vitigni",fr:"{n} vins · {r} régions · {g} cépages",en:"{n} wines · {r} regions · {g} grapes",es:"{n} vinos · {r} zonas · {g} uvas"},
 lobbyT:{it:"La tua bottiglia. Il tuo tavolo.",fr:"Votre bouteille. Votre table.",en:"Your bottle. Your table.",es:"Tu botella. Tu mesa."},
 lobbyS:{it:"{w} · al tavolo",fr:"{w} · à table",en:"{w} · at the table",es:"{w} · en la mesa"},
 bonus:{it:"Bonus tavolo ×1,5 con 3 giocatori o più",fr:"Bonus table ×1,5 à 3 joueurs ou plus",en:"Table bonus ×1.5 with 3 players or more",es:"Bonus mesa ×1,5 con 3 jugadores o más"},
 doneT:{it:"Da vero intenditore!",fr:"Digne d’un vrai connaisseur !",en:"A true connoisseur!",es:"¡De auténtico entendido!"},
 doneT2:{it:"Ottimo lavoro!",fr:"Excellent travail !",en:"Excellent work!",es:"¡Excelente trabajo!"},
 doneT3:{it:"Ogni bottiglia insegna qualcosa.",fr:"Chaque bouteille apprend quelque chose.",en:"Every bottle teaches you something.",es:"Cada botella enseña algo."},
 doneN:{it:"{c} risposte giuste su {n}",fr:"{c} bonnes réponses sur {n}",en:"{c} of {n} correct",es:"{c} respuestas correctas de {n}"},
 bonusOn:{it:"Bonus tavolo ×1,5 incluso",fr:"Bonus de table ×1,5 inclus",en:"Table bonus ×1.5 included",es:"Bonus de mesa ×1,5 incluido"},
 doneN1:{it:"1 risposta giusta su {n}",fr:"1 bonne réponse sur {n}",en:"1 of {n} correct",es:"1 respuesta correcta de {n}"},
 beat:{it:"I tuoi amici ti battono?",fr:"Vos amis peuvent-ils vous battre ?",en:"Can your friends beat you?",es:"¿Te ganan tus amigos?"},
 beatD:{it:"Sfidali sullo stesso vino, al tavolo o con un link.",fr:"Défiez-les sur le même vin, à table ou avec un lien.",en:"Challenge them on the same wine, at the table or with a link.",es:"Rétalos con el mismo vino, en la mesa o con un enlace."},
 share:{it:"Condividi",fr:"Partager",en:"Share",es:"Compartir"},
 shareT:{it:"Ho fatto {c}/{n} al Bottle Challenge su {w} 🐐🍷 Ci provi?",fr:"J’ai fait {c}/{n} au Bottle Challenge sur {w} 🐐🍷 À toi !",en:"I scored {c}/{n} in the Bottle Challenge on {w} 🐐🍷 Your turn?",es:"Hice {c}/{n} en el Bottle Challenge de {w} 🐐🍷 ¿Te atreves?"},
 other:{it:"Un altro vino",fr:"Un autre vin",en:"Another wine",es:"Otro vino"},
 noXP:{it:"Hai già giocato con questo vino oggi: niente XP fino a domani.",fr:"Déjà joué avec ce vin aujourd’hui : pas d’XP avant demain.",en:"You already played this wine today: no XP until tomorrow.",es:"Ya jugaste con este vino hoy: sin XP hasta mañana."},
 back:{it:"Indietro",fr:"Retour",en:"Back",es:"Volver"},
 retake:{it:"Rifai la foto",fr:"Reprendre la photo",en:"Retake the photo",es:"Repetir la foto"},
 netErr:{it:"Connessione assente: il tavolo ha bisogno di internet.",fr:"Pas de connexion : la table a besoin d’internet.",en:"No connection: the table needs the internet.",es:"Sin conexión: la mesa necesita internet."},
};
/* other app languages: bottle-i18n/<lang>.js fills TWG_BTX[lang] = {t, st, lv, aroma, food, rg, ct}; anything missing stays in English */
const BX=()=>{ try{ return (window.TWG_BTX||{})[cur()]||null; }catch(e){ return null; } };
(function(){ const c=cur(); if(["de","nl","el","ja","ko","zh-hant","pt","tr","th","pl"].indexOf(c)<0) return;
  window.TWG_BTXready=function(){ try{ if(typeof view!=="undefined"&&(view==="g_gp"||view==="play")&&typeof render==="function") render(); }catch(e){} };
  try{ const sc=document.createElement("script"); sc.src="bottle-i18n/"+c+".js?v=1"; document.head.appendChild(sc); }catch(e){} })();
const t=(k,o)=>{ const e=T[k]; if(!e) return k; const x=BX(); const s=e[LG()]||(x&&x.t&&x.t[k])||e.en; return o?fill(s,o):s; };
/* the style of a wine, the levels of a structural component */
const ST={r:{it:"Rosso",fr:"Rouge",en:"Red",es:"Tinto"},w:{it:"Bianco",fr:"Blanc",en:"White",es:"Blanco"},p:{it:"Rosato",fr:"Rosé",en:"Rosé",es:"Rosado"},
 s:{it:"Spumante",fr:"Effervescent",en:"Sparkling",es:"Espumoso"},f:{it:"Fortificato",fr:"Vin muté (fortifié)",en:"Fortified",es:"Generoso (fortificado)"},d:{it:"Dolce",fr:"Liquoreux",en:"Sweet",es:"Dulce"}};
const LV={tan:{it:["Basso","Medio","Alto"],fr:["Faibles","Moyens","Élevés"],en:["Low","Medium","High"],es:["Bajo","Medio","Alto"]},
 acid:{it:["Bassa","Media","Alta"],fr:["Faible","Moyenne","Élevée"],en:["Low","Medium","High"],es:["Baja","Media","Alta"]},
 body:{it:["Leggero","Medio","Pieno"],fr:["Léger","Moyen","Corsé"],en:["Light","Medium","Full"],es:["Ligero","Medio","Con cuerpo"]},
 sweet:{it:["Secco","Abboccato","Dolce"],fr:["Sec","Demi-sec","Doux"],en:["Dry","Off-dry","Sweet"],es:["Seco","Semiseco","Dulce"]}};
const lv=(a,i)=>{ const e=LV[a], x=BX(); return (e[LG()]||(x&&x.lv&&x.lv[a])||e.en)[i]; };
const st=c=>{ const e=ST[c], x=BX(); return e?(e[LG()]||(x&&x.st&&x.st[c])||e.en):""; };
/* region names, kept as the wine world writes them where they are proper names */
const RG={"Burgundy":["Borgogna","Bourgogne","Borgoña"],"Left Bank":["riva sinistra","rive gauche","margen izquierda"],"Right Bank":["riva destra","rive droite","margen derecha"],
 "Northern Rhône":["Rodano settentrionale","Rhône septentrional","Ródano norte"],"Southern Rhône":["Rodano meridionale","Rhône méridional","Ródano sur"],"South-West France":["Sud-Ovest della Francia","Sud-Ouest","Suroeste de Francia"],
 "Piedmont":["Piemonte","Piémont","Piamonte"],"Lombardy / Trentino":["Lombardia / Trentino","Lombardie / Trentin","Lombardía / Trentino"],"North-East Italy":["Nord-Est d’Italia","Nord-Est de l’Italie","noreste de Italia"],
 "Tuscany":["Toscana","Toscane","Toscana"],"Marche":["Marche","Marches","Las Marcas"],"Puglia":["Puglia","Pouilles","Apulia"],"Sicily":["Sicilia","Sicile","Sicilia"],"Sardinia / Tuscany":["Sardegna / Toscana","Sardaigne / Toscane","Cerdeña / Toscana"],
 "Campania / Basilicata":["Campania / Basilicata","Campanie / Basilicate","Campania / Basilicata"],"Campania":["Campania","Campanie","Campania"],"Umbria":["Umbria","Ombrie","Umbría"],"Emilia-Romagna":["Emilia-Romagna","Émilie-Romagne","Emilia-Romaña"],
 "Catalonia":["Catalogna","Catalogne","Cataluña"],"Penedès / Spain":["Penedès / Spagna","Penedès / Espagne","Penedès / España"],"North-West Spain":["Nord-Ovest della Spagna","Nord-Ouest de l’Espagne","noroeste de España"],"Navarra":["Navarra","Navarre","Navarra"],
 "Castilla y León":["Castiglia e León","Castille-et-León","Castilla y León"],"Minho":["Minho","Minho","Miño"],"Mosel":["Mosella","Moselle","Mosela"],"Germany":["Germania","Allemagne","Alemania"],"Austria":["Austria","Autriche","Austria"],
 "Portugal":["Portogallo","Portugal","Portugal"],"Madeira":["Madeira","Madère","Madeira"],"Macedonia (Greece)":["Macedonia greca","Macédoine grecque","Macedonia griega"],"California":["California","Californie","California"],
 "Washington":["Stato di Washington","État de Washington","estado de Washington"],"Patagonia":["Patagonia","Patagonie","Patagonia"],"Central Valley":["Valle Centrale","Vallée centrale","Valle Central"],"Coastal Chile":["Cile costiero","Chili côtier","Chile costero"],
 "South Australia":["Australia Meridionale","Australie-Méridionale","Australia Meridional"],"Australia":["Australia","Australie","Australia"],"New South Wales":["Nuovo Galles del Sud","Nouvelle-Galles du Sud","Nueva Gales del Sur"],
 "Cool-climate Australia":["Australia dal clima fresco","Australie au climat frais","Australia de clima fresco"],"New Zealand":["Nuova Zelanda","Nouvelle-Zélande","Nueva Zelanda"],"Western Cape":["Capo Occidentale","Cap-Occidental","Cabo Occidental"],
 "France":["Francia","France","Francia"],"Alsace":["Alsazia","Alsace","Alsacia"],"Loire":["Loira","Loire","Loira"],"Provence":["Provenza","Provence","Provenza"],"Jerez / Montilla":["Jerez / Montilla","Jerez / Montilla","Jerez / Montilla"]};
const RGI={it:0,fr:1,es:2};
const reg1=r=>{ const x=RG[r], i=RGI[LG()]; if(x&&i!==undefined) return x[i]; const b=BX(); return (b&&b.rg&&b.rg[r])||r; };
const region=e=>String(e.region||"").split(" · ").map(reg1).join(" · ");
const CI={it:1,fr:2,en:3,es:4};
const ctry=c=>{ const L=DB().L.country[c]; if(!L) return ""; const i=CI[LG()]; if(i) return L[i]; const b=BX(); return (b&&b.ct&&b.ct[c])||L[3]; };
const flag=c=>{ const L=DB().L.country[c]; return L?L[0]:"🍷"; };
const lab=(kind,code)=>{ const L=DB().L[kind], x=BX(); if(L&&!L[LG()]&&x&&x[kind]&&x[kind][code]) return x[kind][code]; return ((L&&(L[LB()]||L.en))||{})[code]||code; };
const list=a=>{ const x=a.filter(Boolean); return x.length<2?(x[0]||""):x.slice(0,-1).join(", ")+t("and")+x[x.length-1]; };
const COUNTRY_LIKE=["France","Portugal","Germany","Austria","Australia","New Zealand","Penedès / Spain"];

/* ---------- identification ---------- */
const key=e=>(e.k==="g"?"g-":"")+slug(e.name);
function byKey(k){ const d=DB(); if(!d||!k) return null; if(k.indexOf("g-")===0) return d.grapes.find(g=>"g-"+slug(g.name)===k)||null; return d.all.find(e=>slug(e.name)===k)||null; }
function cands(text){ const d=DB(); if(!d) return []; const n=nrm(text), sc=[];
  d.all.forEach(e=>{ let b=0; e.kw.forEach(k=>{ const kk=nrm(k).trim(); if(kk.length>2&&n.includes(" "+kk+" ")) b=Math.max(b,kk.length); }); if(b) sc.push({e,b}); });
  sc.sort((a,b)=>b.b-a.b); const out=sc.slice(0,3).map(z=>z.e);
  d.grapes.forEach(g=>{ if(out.length<3&&n.includes(" "+nrm(g.name).trim()+" ")) out.push(g); });
  return out; }
function search(q){ const d=DB(); return d?d.search(q).slice(0,8):[]; }

/* ---------- the challenges ---------- */
const AGEW=[[0,1],[0,2],[0,3],[1,4],[2,6],[4,10],[6,15],[10,25],[15,40]];
const ageLab=y=>y[0]===0?(y[1]<=1?t("young1"):t("young",{b:y[1]})):t("range",{a:y[0],b:y[1]});
const lvl=v=>v<=2?0:v===3?1:2;            /* profile 1–5 → low / medium / high */
const sweetL=v=>v<=1?0:v<=3?1:2;
function grapeCol(){ const d=DB(), m={}; d.grapes.forEach(g=>{ m[g.name]=g.col; }); d.all.forEach(e=>e.grapes.forEach(g=>{ if(!m[g]) m[g]=e.col==="r"||e.col==="p"?"r":"w"; })); return m; }
const fam=c=>c==="r"||c==="p"?"r":"w";
function mk(ic,kind,p,right,wrong,why){ const s=x=>[x,x,x]; return {kind:"bottle",ic,bk:kind,p:s(p),o:[right,...wrong].map(s),w:s(why)}; }
function build(e,level,n){
  const d=DB(); if(!d||!e) return []; const L=Math.max(1,Math.min(3,level||1)), w=e.name, out={}, GC=grapeCol();
  const others=d.all.filter(x=>x!==e);
  /* grapes */
  if(e.k==="a"&&e.grapes.length){ const pool=uniq(Object.keys(GC)).filter(g=>e.grapes.indexOf(g)<0);
    const same=pool.filter(g=>fam(GC[g])===fam(e.col)), diff=pool.filter(g=>fam(GC[g])!==fam(e.col));
    const wrong=take(L===1&&diff.length>=3?diff:same.length>=3?same:pool,3);
    const right=e.grapes.length>1&&L>1?e.grapes[Math.floor(Math.random()*e.grapes.length)]:e.grapes[0];
    out.grape=mk("🍇","grape",t(e.grapes.length>1?"qBlend":"qGrape",{w}),right,wrong,t("wGrape",{w,g:list(e.grapes)})); }
  /* area: the country at level 1 (or when the area is a whole country), the region above */
  if(e.k==="a"&&e.c){ const cname=ctry(e.c), rname=region(e);
    if(L===1||COUNTRY_LIKE.indexOf(e.region)>=0){ const cs=uniq(others.map(x=>x.c)).filter(c=>c&&c!==e.c);
      out.area=mk(flag(e.c),"area",t("qCountry",{w}),cname,take(cs,3).map(ctry),t("wArea",{w,r:rname,c:cname})); }
    else { let rs=uniq(others.filter(x=>x.c===e.c).map(region)).filter(r=>r&&r!==rname&&COUNTRY_LIKE.indexOf(r)<0);
      if(rs.length<3) rs=uniq(rs.concat(others.map(region))).filter(r=>r&&r!==rname);
      out.area=mk(flag(e.c),"area",t("qRegion",{w}),rname,take(rs,3),t("wArea",{w,r:rname,c:cname})); } }
  /* style */
  { const cols=["r","w","p","s","f","d"].filter(c=>c!==e.col);
    if(L===1||["s","f","d","p"].indexOf(e.col)>=0||e.k==="g") out.style=mk("🍷","style",t(e.k==="g"?"qGStyle":"qStyle",{w}),st(e.col),take(cols,3).map(st),t("wStyle",{s:st(e.col)})); }
  /* structure: the component that says most about this wine */
  { const P=e.prof||[3,3,3,1], parts=[[lv("body",lvl(P[0])),"aBody"],...(e.col==="r"||e.col==="f"?[[lv("tan",lvl(P[1])),"aTan"]]:[]),[lv("acid",lvl(P[2])),"aAcid"],...(P[3]>1?[[lv("sweet",sweetL(P[3])),"aSweet"]]:[])];
    const why=t("wProf",{p:parts.map(x=>t(x[1])+": "+x[0].toLowerCase()).join(" · ")});
    let a, v; if(P[3]>=4){ a="sweet"; v=sweetL(P[3]); } else if((e.col==="r"||e.col==="f")&&(P[1]<=2||P[1]>=4)){ a="tan"; v=lvl(P[1]); } else if(P[2]>=4||P[2]<=2){ a="acid"; v=lvl(P[2]); } else { a="body"; v=lvl(P[0]); }
    const q={tan:"qTan",acid:"qAcid",body:"qBody",sweet:"qSweet"}[a]; out.struct=mk("⚖️","struct",t(q,{w}),lv(a,v),[0,1,2].filter(i=>i!==v).map(i=>lv(a,i)),why); }
  /* aromas: wrong answers from the other colour family at level 1, from wines of the same colour above */
  if(e.aro&&e.aro.length){ const all=uniq(d.all.concat(d.grapes).flatMap(x=>x.aro||[])).filter(a=>e.aro.indexOf(a)<0);
    const fromFam=f=>uniq(d.all.concat(d.grapes).filter(x=>fam(x.col)===f).flatMap(x=>x.aro||[])).filter(a=>e.aro.indexOf(a)<0);
    let pool=L===1?fromFam(fam(e.col)==="r"?"w":"r"):fromFam(fam(e.col)); if(pool.length<3) pool=all;
    const right=L===1?e.aro[0]:e.aro[Math.floor(Math.random()*Math.min(3,e.aro.length))];
    out.aroma=mk("👃","aroma",t("qAroma",{w}),lab("aroma",right),take(pool,3).map(a=>lab("aroma",a)),t("wAroma",{a:list(e.aro.slice(0,4).map(a=>lab("aroma",a).toLowerCase()))})); }
  /* food */
  if(e.food&&e.food.length){ const opp=uniq(d.all.filter(x=>fam(x.col)!==fam(e.col)||(e.col==="d")!==(x.col==="d")).flatMap(x=>x.food||[])).filter(f=>e.food.indexOf(f)<0);
    const pool=opp.length>=3?opp:uniq(d.all.flatMap(x=>x.food||[])).filter(f=>e.food.indexOf(f)<0);
    out.food=mk("🍽️","food",t("qFood",{w}),lab("food",e.food[0]),take(pool,3).map(f=>lab("food",f)),t("wFood",{f:list(e.food.slice(0,3).map(f=>lab("food",f).replace(/^\S+\s/,"").toLowerCase()))})); }
  /* service temperature: no overlapping ranges among the answers */
  if(e.t){ const TT=d.L.temp, clash={s:["d","w"],w:["d","s"],d:["s","w"],rl:[],r:[]}, codes=Object.keys(TT).filter(c=>c!==e.t&&(clash[e.t]||[]).indexOf(c)<0);
    const wrong=take(codes.map(c=>TT[c]).concat(["20–22 °C"]),3); out.temp=mk("🌡️","temp",t("qTemp",{w}),TT[e.t],wrong,t("wTemp",{t:TT[e.t]})); }
  /* drinking window, from level 2 */
  if(L>1&&e.y){ const free=AGEW.filter(a=>a[1]<e.y[0]||a[0]>e.y[1]);
    if(free.length>=3) out.age=mk("⏳","age",t("qAge",{w}),ageLab(e.y),take(free,3).map(ageLab),t("wAge",{r:ageLab(e.y).toLowerCase()})); }
  const order=L===1?["grape","area","style","aroma","food","temp","struct"]:L===2?["grape","area","struct","aroma","food","style","age","temp"]:["grape","area","struct","age","aroma","food","temp","style"];
  const picked=order.filter(k=>out[k]).slice(0,n||6);
  return picked.map(k=>{ const q=out[k]; q.ord=shuf(q.o.map((_,j)=>j)); return q; }); }

return {T,t,key,byKey,cands,search,build,region,ctry,flag,st,lab,list,slug,nrm};
})();
