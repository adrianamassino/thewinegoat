/* The Wine Goat — Goat Play (v134).
   Two doors at the entrance: "I'm preparing an exam" (the study path, unchanged) or "I want to learn wine by playing".
   Goat Play lives in the Play tab for everyone: a daily challenge and four self-contained games
   (Guess the grape, WineWord, Two truths and a lie, Perfect pairing), a player level ladder and a bridge to exam prep.
   The facts here are general wine knowledge at beginner level; no exam body is named in this mode.
   Runs after the main inline script and uses its globals (render, renderPlay, renderStart, GEXT, GNAME, gAward, esc, t, L, …). */
(function(){
"use strict";
if(typeof render!=="function"||typeof GEXT==="undefined") return;
const GPL=()=>{ let c=""; try{ if(typeof lang==="string") c=lang; }catch(e){} if(!c){ try{ c=lsGet("wset3-lang")||lsGet("twg-lang")||""; }catch(e){} } return c; };   /* Polish is a full app language now: games follow the app language */
const GPD=()=>{ const c=GPL(); return (window.GPX&&window.GPX[c])||null; };
const W=a=>{ const c=GPL(); if(c==="it") return a[0]; if(c==="fr") return a[1]; const d=GPD(); return (d&&d[a[2]])||a[2]; };
(function(){ const c=GPL(); if(["es","es-ar","de","pt","pl","ja","ko","el","th","nl","tr","zh-hant"].indexOf(c)<0) return; window.GPXready=function(){ try{ if(typeof view!=="undefined"&&(view==="play"||view==="g_gp")) render(); }catch(e){} }; const sc=document.createElement("script"); sc.src="gp-i18n/"+c+".js?v=10"; document.head.appendChild(sc); })();
const E=s=>esc(s);
const KEY="twg-play";
let S=(()=>{ try{ const x=JSON.parse(lsGet(KEY)||"null"); if(x&&typeof x==="object") return x; }catch(e){} return {xp:0,daily:"",n:{},ww:{}}; })();
const save=()=>{ try{ lsSet(KEY,JSON.stringify(S)); }catch(e){} };
const today=()=>dayKey(Date.now());
const mode=()=>lsGet("twg-mode")||"";

/* ---------- texts ---------- */
const TX={
  plvT:["Il tuo livello di gioco","Votre niveau de jeu","Your game level"],
 title:["Goat Play","Goat Play","Goat Play"],
 kick:["Impara il vino giocando","Apprenez le vin en jouant","Learn wine by playing"],
 intro:["Gratis. Pochi minuti al giorno, nessun esame.","Gratuit. Quelques minutes par jour, sans examen.","Free. A few minutes a day, no exam."],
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
 free:["Gratis","Gratuit","Free"],
 strk:["giorni di fila","jours d'affilée","day streak"],
 strk0:["Gioca oggi e inizia la tua serie","Jouez aujourd'hui et lancez votre série","Play today and start your streak"],
 strkKeep:["Gioca oggi per non perdere la serie","Jouez aujourd'hui pour garder votre série","Play today to keep your streak"],
 strkDone:["Serie salva per oggi. A domani!","Série sauvée pour aujourd'hui. À demain !","Streak safe for today. See you tomorrow!"],
 remind:["Ricordamelo la sera","Me le rappeler le soir","Remind me in the evening"],
 remindOn:["Promemoria serale attivo","Rappel du soir activé","Evening reminder on"],
 remindNo:["Le notifiche sono bloccate nel browser","Les notifications sont bloquées dans le navigateur","Notifications are blocked in the browser"],
 lgT:["Classifica della settimana","Classement de la semaine","This week's ranking"],
 lgD:["Si riparte da zero ogni lunedì","On repart de zéro chaque lundi","It starts again from zero every Monday"],
 lgSee:["Vedi la classifica","Voir le classement","See the ranking"],
 lgJoin:["Crea il tuo profilo per entrare in classifica","Créez votre profil pour entrer au classement","Create your profile to join the ranking"],
 lgJoinGo:["Crea il profilo","Créer le profil","Create profile"],
 lgEmpty:["Nessuno ha ancora giocato questa settimana. Il primo posto è libero.","Personne n'a encore joué cette semaine. La première place est libre.","Nobody has played yet this week. First place is open."],
 lgLoad:["Carico la classifica…","Chargement du classement…","Loading the ranking…"],
 lgErr:["Classifica non disponibile in questo momento.","Classement indisponible pour le moment.","The ranking is not available right now."],
 lgYou:["tu","vous","you"],
 share:["Condividi il risultato","Partager le résultat","Share your result"],
 shGot:["Ho fatto {s}/{n} a «{g}»","J'ai fait {s}/{n} à « {g} »","I scored {s}/{n} at “{g}”"],
 shWord:["Ho trovato la parola del vino di oggi in {n} tentativi","J'ai trouvé le mot du vin du jour en {n} essais","I got today's wine word in {n} tries"],
 shStreak:["{n} giorni di fila","{n} jours d'affilée","{n}-day streak"],
 shAsk:["E tu, batti la capra?","Et vous, vous battez la chèvre ?","Can you beat the goat?"],
 shSaved:["Immagine salvata: condividila dove vuoi","Image enregistrée : partagez-la où vous voulez","Image saved: share it anywhere"],
 soon1:["WineGuessr: trova la regione sulla mappa","WineGuessr : trouvez la région sur la carte","WineGuessr: find the region on the map"],
 soon2:["Label Detective: decifra l'etichetta","Label Detective : déchiffrez l'étiquette","Label Detective: decode the label"],
 soon3:["Goat Party: gioca a tavola con gli amici","Goat Party : jouez à table entre amis","Goat Party: play at the table with friends"],
 soon4:["Passaporto del vino: conquista le regioni","Passeport du vin : conquérez les régions","Wine passport: conquer the regions"]
};
try{ if(window.GP2&&GP2.UI) Object.assign(TX,GP2.UI); }catch(e){}
const tx=k=>W(TX[k]);

/* ---------- player ladder (activity, not a qualification) ---------- */
const LAD=[[0,"Wine Curious"],[500,"Grape Explorer"],[1500,"Wine Enthusiast"],[3500,"Terroir Hunter"],[7000,"Cellar Master"],[12000,"Wine Scholar"],[20000,"Grand Cru Master"],[35000,"The Wine GOAT"]];
/* the ladder names in the player's language (the last, "The Wine GOAT", is the brand's pun and stays) */
const LADN={"Wine Curious": ["Curioso del vino", "Curieux du vin", "Wine Curious"], "Grape Explorer": ["Esploratore di vitigni", "Explorateur de cépages", "Grape Explorer"], "Wine Enthusiast": ["Appassionato di vino", "Passionné de vin", "Wine Enthusiast"], "Terroir Hunter": ["Cacciatore di terroir", "Chasseur de terroirs", "Terroir Hunter"], "Cellar Master": ["Maestro di cantina", "Maître de chai", "Cellar Master"], "Wine Scholar": ["Studioso del vino", "Érudit du vin", "Wine Scholar"], "Grand Cru Master": ["Maestro Grand Cru", "Maître Grand Cru", "Grand Cru Master"], "The Wine GOAT": ["The Wine GOAT", "The Wine GOAT", "The Wine GOAT"]};
function ladder(){ const xp=S.xp||0; let i=0; LAD.forEach((x,j)=>{ if(xp>=x[0]) i=j; }); const nx=LAD[i+1]; return {i,name:W(LADN[LAD[i][1]]||[LAD[i][1],LAD[i][1],LAD[i][1]]),xp,next:nx?nx[0]-xp:0,p:nx?(xp-LAD[i][0])/(nx[0]-LAD[i][0]):1}; }
const weekId=()=>{ try{ return prISOWeek(); }catch(e){ return ""; } };
function award(game,score,xp){ S.xp=(S.xp||0)+xp; S.n[game]=(S.n[game]||0)+1; const w=weekId(); S.wk=(S.wk&&S.wk.w===w)?{w,xp:S.wk.xp+xp}:{w,xp}; save();
  try{ gAward("gp_"+game,score,xp); }catch(e){} LG.t=0; try{ prSync(); }catch(e){} clearTimeout(award.t); award.t=setTimeout(playSync,2500); }
/* the Goat Play progress (XP, stamps, badges, missions) is kept in the account too ("user_docs", doc "play"): merged both ways at sign-in */
async function playSync(){ const A=window.twgAccount; if(!A||!A.signedIn||!A.signedIn()) return; let sb=null, uid=""; try{ sb=A.client(); uid=A.uid(); }catch(e){} if(!sb||!uid) return;
  try{ const r=await sb.from("user_docs").select("data").eq("user_id",uid).eq("doc_id","play").maybeSingle(); const R=r&&r.data&&r.data.data;
    if(R&&typeof R==="object"){ const mx=(a,b)=>Math.max(+a||0,+b||0), early=(a,b)=>!a?b:!b?a:(a<b?a:b);
      S.xp=mx(S.xp,R.xp); S.n=S.n||{}; Object.keys(R.n||{}).forEach(k=>{ S.n[k]=mx(S.n[k],R.n[k]); });
      ["pass","badge"].forEach(f=>{ if(R[f]){ S[f]=S[f]||{}; Object.keys(R[f]).forEach(k=>{ S[f][k]=early(S[f][k],R[f][k]); }); } });
      if(R.wd){ S.wd=S.wd||{}; Object.keys(R.wd).forEach(k=>{ const a=S.wd[k], b=R.wd[k]; S.wd[k]=!a?b:{d:early(a.d,b.d),xp:mx(a.xp,b.xp),n:mx(a.n,b.n)}; }); }
      if(R.st){ S.st=S.st||{}; Object.keys(R.st).forEach(k=>{ S.st[k]=mx(S.st[k],R.st[k]); }); }
      if(R.bt){ S.bt=S.bt||{}; ["w","r","g"].forEach(f=>{ if(R.bt[f]){ S.bt[f]=S.bt[f]||{}; Object.keys(R.bt[f]).forEach(k=>{ S.bt[f][k]=early(S.bt[f][k],R.bt[f][k]); }); } });
        if(R.bt.d){ S.bt.d=S.bt.d||{}; Object.keys(R.bt.d).forEach(k=>{ const a=S.bt.d[k], b=R.bt.d[k]; S.bt.d[k]=!a?b:!b?a:(a>b?a:b); }); } }
      if(R.wk&&S.wk&&R.wk.w===S.wk.w) S.wk.xp=mx(S.wk.xp,R.wk.xp); else if(R.wk&&!S.wk) S.wk=R.wk;
      save(); }
    await sb.from("user_docs").upsert({user_id:uid,doc_id:"play",data:S,updated_at:new Date().toISOString()},{onConflict:"user_id,doc_id"}); }catch(e){} }
window.addEventListener("twg-account",()=>{ setTimeout(playSync,900); });
window.twgGP={award,ladder,save,goPlay:()=>{ if(!setPlay()){ go("play"); window.scrollTo(0,0); } },state:()=>S,level:()=>plv(),setLevel:n=>setPlv(n),
  stamp(id){ S.pass=S.pass||{}; const fresh=!S.pass[id]; if(fresh) S.pass[id]=today(); save(); return fresh; },
  badge(k){ S.badge=S.badge||{}; if(!S.badge[k]){ S.badge[k]=today(); save(); return true; } return false; },
  mission(id,xp,secs){ S.wd=S.wd||{}; const p=S.wd[id]; S.wd[id]={d:(p&&p.d)||today(),xp:Math.max(xp,(p&&p.xp)||0),n:((p&&p.n)||0)+1,s:secs||0}; save(); }};
/* the weekly points sent to the ranking include the Goat Play games */
try{ const _pw=prWeekXP; prWeekXP=function(){ let x=0; try{ x=_pw.apply(this,arguments)||0; }catch(e){} return x+((S.wk&&S.wk.w===weekId())?S.wk.xp:0); }; }catch(e){}
const streakN=()=>{ try{ return duoStreak(); }catch(e){ return 0; } };
const playedToday=()=>{ try{ return duoDays().has(today()); }catch(e){ return false; } };

/* ---------- weekly ranking (signed-in players; nickname, goat, country and weekly points only) ---------- */
const LG={t:0,rows:null,err:false,busy:false};
const signed=()=>{ try{ return !!(window.twgAccount&&window.twgAccount.signedIn()); }catch(e){ return false; } };
async function lgLoad(){ if(LG.busy||!signed()||Date.now()-LG.t<60000) return; LG.busy=true;
  try{ const sb=window.twgAccount.client(); const r=await sb.rpc("twg_league",{p_week:weekId()}); if(r.error) throw r.error; LG.rows=r.data||[]; LG.err=false; }catch(e){ LG.err=true; }
  LG.t=Date.now(); LG.busy=false; try{ if(view==="play"||(view==="g_gp"&&GM&&GM.g==="league")) render(); }catch(e){} }
function lgRows(max){ const rows=LG.rows||[]; let list=rows.slice(0,max); const me=rows.find(r=>r.me); if(me&&!list.includes(me)) list=[...list.slice(0,max-1),me];
  return list.map(r=>`<li class="${r.me?"me":""}"><span class="lgr">${r.rank<=3?["🥇","🥈","🥉"][r.rank-1]:r.rank}</span><span class="lgn">${E(r.nickname)}${r.me?` <em>(${E(tx("lgYou"))})</em>`:""}</span>${r.streak>1?`<span class="lgs">🔥 ${+r.streak}</span>`:""}<b>${+r.xp_week} XP</b></li>`).join(""); }
function lgCard(){ let body;
  if(!signed()) body=`<p>${E(tx("lgJoin"))}</p><button type="button" class="btn" data-gp="signin">${E(tx("lgJoinGo"))}</button>`;
  else { lgLoad(); body=LG.rows===null?`<p>${E(tx(LG.err?"lgErr":"lgLoad"))}</p>`:LG.rows.length?`<ol class="lglist">${lgRows(3)}</ol><button type="button" class="btn" data-gp="league">${E(tx("lgSee"))}</button>`:`<p>${E(tx("lgEmpty"))}</p>`; }
  return `<div class="gplg"><div class="gplgh"><b>🏆 ${E(tx("lgT"))}</b><small>${E(tx("lgD"))}</small></div>${body}</div>`; }
function leagueHTML(){ lgLoad(); return `<section class="view gpv">${topBar(1,"")}<h2 class="gph">🏆 ${E(tx("lgT"))}</h2><p class="gpsub">${E(tx("lgD"))}</p>
  ${LG.rows===null?`<p>${E(tx(LG.err?"lgErr":"lgLoad"))}</p>`:LG.rows.length?`<ol class="lglist full">${lgRows(31)}</ol>`:`<p>${E(tx("lgEmpty"))}</p>`}
  <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }

/* ---------- share card: a picture of the result, ready for stories or a chat ---------- */
function shareText(G){ const st=streakN(); let head, sub="";
  if(G.g==="word") head=tx("shWord").replace("{n}",G.rows.length);
  else head=tx("shGot").replace("{s}",G.score).replace("{n}",G.R.length).replace("{g}",tx({grape:"gGrape",lie:"gLie",pair:"gPair",daily:"daily",bluff:"gBluff",aroma:"gAroma",label:"gLabel",blind:"gBlind",pass:"gPass"}[G.g]||"title"));
  if(st>1) sub="🔥 "+tx("shStreak").replace("{n}",st); return {head,sub}; }
function wrapText(c,text,x,y,maxW,lh){ const ws=String(text).split(/\s+/); let line="", yy=y; ws.forEach(w=>{ const tl=line?line+" "+w:w; if(c.measureText(tl).width>maxW&&line){ c.fillText(line,x,yy); line=w; yy+=lh; } else line=tl; }); if(line) c.fillText(line,x,yy); return yy; }
async function shareCard(){ const G=GM; if(!G) return; const {head,sub}=shareText(G);
  const cv=document.createElement("canvas"); cv.width=1080; cv.height=1350; const c=cv.getContext("2d");
  const g=c.createLinearGradient(0,0,1080,1350); g.addColorStop(0,"#8c1d40"); g.addColorStop(.6,"#5c1f4f"); g.addColorStop(1,"#3d2152"); c.fillStyle=g; c.fillRect(0,0,1080,1350);
  c.fillStyle="rgba(255,255,255,.06)"; for(let i=0;i<7;i++){ c.beginPath(); c.arc(140+i*150,1180+((i%2)*60),90,0,7); c.fill(); }
  c.textAlign="center"; c.fillStyle="#f3cf7a"; c.font="800 44px Inter,system-ui,sans-serif"; c.fillText("GOAT PLAY",540,150);
  try{ const m=/src="([^"]+)"/.exec(gfree("n33",300)||""); if(m){ const im=new Image(); im.crossOrigin="anonymous"; await new Promise((ok,no)=>{ im.onload=ok; im.onerror=no; im.src=m[1]; }); const h=380, w=h*im.naturalWidth/im.naturalHeight; c.drawImage(im,540-w/2,210,w,h); } }catch(e){}
  c.fillStyle="#fff"; c.font="800 78px Fraunces,Georgia,serif"; let y=wrapText(c,head,540,720,900,92);
  if(sub){ c.fillStyle="#f3cf7a"; c.font="800 56px Inter,system-ui,sans-serif"; c.fillText(sub,540,y+110); y+=110; }
  c.fillStyle="#f6e6ec"; c.font="600 50px Inter,system-ui,sans-serif"; c.fillText(tx("shAsk"),540,y+120);
  c.fillStyle="#fff"; c.font="800 52px Inter,system-ui,sans-serif"; c.fillText("thewinegoat.com",540,1230); c.fillStyle="#f3cf7a"; c.font="700 38px Inter,system-ui,sans-serif"; c.fillText(tx("free"),540,1290);
  const blob=await new Promise(r=>cv.toBlob(r,"image/png")); if(!blob) return; const file=new File([blob],"the-wine-goat.png",{type:"image/png"}), text=head+". "+tx("shAsk")+" thewinegoat.com";
  try{ if(navigator.canShare&&navigator.canShare({files:[file]})){ await navigator.share({files:[file],text}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
  try{ const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="the-wine-goat.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    const tst=document.createElement("div"); tst.className="chtoast"; tst.textContent=tx("shSaved"); document.body.appendChild(tst); setTimeout(()=>tst.remove(),2600); }catch(e){} }
window.twgShareCard=shareCard;
window.addEventListener("twg-account",()=>{ LG.t=0; LG.rows=null; setTimeout(()=>{ try{ if(view==="play") render(); }catch(e){} },600); });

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
/* difficulty levels: 1 easy, 2 medium, 3 hard (hard content in gp2-data.js) */
const LVG=["grape","lie","pair","bluff","aroma","label","blind"], LVX=[1,1,1.5,2];
/* the player's game level (Easy, Medium, Hard): the default for every game, the daily challenge and the Wine Detective; experienced players move up */
const plv=()=>(S.plv>=1&&S.plv<=3?S.plv:1);
function setPlv(n){ n=Math.max(1,Math.min(3,+n||1)); S.plv=n; S.lv=S.lv||{}; LVG.forEach(g=>{ S.lv[g]=n; }); save(); try{ if(window.twgTrack) window.twgTrack("onb","plv"+n); }catch(e){} render(); }
function lvPool(g,lv){ const H=(window.GP2&&GP2.HARD)||{}, M=(window.GP2&&GP2.MED)||{grape:[],lie:[],pair:[]};
  const base={grape:GR,lie:LIE,pair:PAIR}[g]; if(base){ if(lv===3&&H[g]&&H[g].length) return H[g];
    const med=(x,i)=>g==="grape"?M.grape.indexOf(x[0])>=0:M[g].indexOf(i)>=0; return base.filter((x,i)=>lv===2?med(x,i):!med(x,i)); }
  const arr=GP2[{bluff:"BLUFF",aroma:"AROMA",label:"LABEL",blind:"BLIND"}[g]]; return arr.filter(x=>(x.d||1)===lv); }
function lvPick(g,lv,n){ let a=pick(lvPool(g,lv),n); if(a.length<n){ const near=lv===1?[2]:lv===2?[1,3]:[2]; near.forEach(l=>{ if(a.length<n) a=a.concat(pick(lvPool(g,l),n-a.length)); }); } return a; }
const stars=n=>"★".repeat(n)+(n<3?`<span class="gpst0">${"★".repeat(3-n)}</span>`:"");
function egRev(G){ const bad=(G.R||[]).filter(r=>r.done&&!r.ok); if(!bad.length) return "";
  const row=r=>{ let q="",a=""; const x=r.x;
    if(r.t==="grape"){ q=W(x[2][0]); a=x[0]; } else if(r.t==="lie"){ q=tx("lieQ"); a=W(x[0][x[1]]); } else if(r.t==="pair"){ q=W(x[0]); a=W(x[1][0]); }
    else if(r.t==="mc"){ q=(x.lab?x.lab[1]+" · ":"")+W(x.p); a=W(x.o[0]); } else return "";
    return `<li><span>${E(q)}</span><b>${E(tx("egRight"))} ${E(a)}</b></li>`; };
  return `<details class="gprev"><summary>📝 ${E(tx("egReview"))} (${bad.length})</summary><ol>${bad.map(row).join("")}</ol></details>`; }
function egEnd(G){ if(G.stars===undefined) return ""; let h=`<div class="gpstars s${G.stars}">${[1,2,3].map(i=>`<span class="${i<=G.stars?"on":""}" style="animation-delay:${i*0.18}s">★</span>`).join("")}</div>`;
  if(G.stars===3) h+=`<p class="gprec">🏆 ${E(tx("egPerfect"))}</p>`; else if(G.newRec) h+=`<p class="gprec">🎉 ${E(tx("egNew"))}</p>`;
  if(G.maxc>=3) h+=`<p class="gpsub">🔥 ${G.maxc} ${E(tx("egCombo"))}</p>`;
  const ch=S.ch||{n:0}; h+=`<div class="gpchest${G.chest?" open":""}"><span>${G.chest?"🎁":"📦"}</span><div><b>${E(tx("egChest"))}</b><small>${G.chest?E(fill(tx("egChestOpen"),{n:G.chest})):ch.open?E(tx("egChestDone")):E(fill(tx("egChestN"),{n:Math.max(0,3-ch.n)}))}</small>${!ch.open?`<i style="--p:${Math.min(1,ch.n/3)}"></i>`:""}</div></div>`;
  return h+egRev(G); }
function lvlHTML(g){ const k={grape:"gGrape",lie:"gLie",pair:"gPair",bluff:"gBluff",aroma:"gAroma",label:"gLabel",blind:"gBlind"}[g]; const cur=(S.lv&&S.lv[g])||plv();
  return `<section class="view gpv">${topBar(0,"")}<h2 class="gph">${E(tx(k))}</h2><p class="gpsub">${E(tx("lvT"))}</p><div class="gplvl">${[1,2,3].map(l=>`<button type="button" class="gplvb l${l}${l===cur?" cur":""}" data-gp="start" data-v="${g}:${l}"><span>${["","🌱","🍇","🏆"][l]}</span><b>${E(tx("lv"+l))} <em class="gpst">${stars((S.st||{})[g+":"+l]||0)}</em></b><small>${E(tx("lv"+l+"D"))}</small></button>`).join("")}</div>
   <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }
function start(g,daily){ let R=[], lv=0;
  if(g.indexOf(":")>0&&g.indexOf("reg:")!==0){ lv=+g.split(":")[1]||1; g=g.split(":")[0]; }
  if(LVG.indexOf(g)>=0&&window.GP2&&!lv){ GM={k:"g_gp",g:"lvl",game:g}; view="g_gp"; render(); window.scrollTo(0,0); return; }
  if(lv){ S.lv=S.lv||{}; S.lv[g]=lv; save(); }
  if(g==="grape") R=(lv?lvPick("grape",lv,6):pick(GR,6)).map(x=>({t:"grape",x,lv}));
  if(g==="lie") R=(lv?lvPick("lie",lv,6):pick(LIE,6)).map(x=>({t:"lie",x}));
  if(g==="pair") R=(lv?lvPick("pair",lv,6):pick(PAIR,6)).map(x=>({t:"pair",x}));
  if(g==="daily"){ const dl=window.GP2&&plv()>1?plv():0; R=shuffle([...(dl?lvPick("grape",dl,2):pick(GR,2)).map(x=>({t:"grape",x,lv:dl})),...(dl?lvPick("lie",dl,2):pick(LIE,2)).map(x=>({t:"lie",x})),...(dl?lvPick("pair",dl,1):pick(PAIR,1)).map(x=>({t:"pair",x}))]); }
  if(g==="word"){ startWord(false); return; }
  const GK={bluff:"BLUFF",aroma:"AROMA",label:"LABEL",blind:"BLIND"};
  if(GK[g]){ if(!window.GP2) return; R=lvPick(g,lv||1,6).map(x=>({t:"mc",gm:g,x})); }
  if(g==="party"){ ptOpen(); return; }
  if(g==="bottle"){ btOpen(); return; }
  if(g==="pass"){ GM={k:"g_gp",g:"pass"}; view="g_gp"; render(); window.scrollTo(0,0); return; }
  if(g.indexOf("reg:")===0){ const reg=(window.GP2?GP2.PASS:[]).find(z=>z.id===g.slice(4)); if(!reg) return; R=reg.q.map(x=>({t:"mc",gm:"pass",x,reg})); g="pass"; R.forEach(prep); GM={k:"g_gp",g,R,i:0,score:0,xp:0,fin:false,reg:reg.id}; view="g_gp"; render(); window.scrollTo(0,0); return; }
  R.forEach(prep);
  GM={k:"g_gp",g,R,i:0,score:0,xp:0,fin:false,lv}; view="g_gp"; render(); window.scrollTo(0,0); }
function prep(r){ r.done=false; r.ok=null; r.pickd=null;
  if(r.t==="grape"){ const all=GR.concat((window.GP2&&GP2.HARD&&GP2.HARD.grape)||[]), pool=r.lv===3?all:r.lv?GR:GR; r.clues=r.lv===1?2:1;
    const others=pick(pool.filter(z=>z[0]!==r.x[0]&&z[1]===r.x[1]),r.lv===3?5:3); r.opts=shuffle([r.x,...others]).map(z=>z[0]); }
  if(r.t==="lie"){ r.ord=shuffle([0,1,2]); }
  if(r.t==="pair"){ r.ord=shuffle([0,1,2]); }
  if(r.t==="mc"){ r.ord=shuffle(r.x.o.map((_,i)=>i)); } }
function roundHTML(G){ const r=G.R[G.i], p=(G.i+(r.done?1:0))/G.R.length; if(!r.t0) r.t0=Date.now(); let h=`<section class="view gpv">${topBar(p,`${G.combo>=2?`<span class="gpcombo${G.combo>=5?" hot":""}">🔥${G.combo}</span>`:""}${G.lv?`<span class="gplvc">${["","🌱","🍇","🏆"][G.lv]}</span>`:""}<span class="gpxp">⚡ ${G.xp}</span>`)}`;
  if(r.done&&r.ok&&r.xpg) h+=`<p class="gpxpg">+${r.xpg} XP${r.fast?` · ⚡ ${E(tx("egFast").replace(/\s*\+5 XP/,""))}`:""}${G.combo>=3?` · 🔥 ${G.combo} ${E(tx("egCombo"))}${G.combo>=5?" ×2":" ×1,5"}`:""}</p>`;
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
  if(r.t==="mc"){ const x=r.x;
    if(r.gm==="bluff") h+=`<p class="gpdishk">🎭</p><h2 class="gph">${E(W(x.p))}</h2><p class="gpsub">${E(tx("bluffQ"))}</p>`;
    else if(r.gm==="aroma") h+=`<p class="gpdishk">👃</p><h2 class="gph">${E(W(x.p))}</h2>`;
    else if(r.gm==="label") h+=`<div class="gplab">${(x.lab||[]).map((l,i)=>`<span class="l${i}">${E(l)}</span>`).join("")}</div><h2 class="gph">${E(W(x.p))}</h2><p class="gpsub gpsm">${E(tx("labelNote"))}</p>`;
    else if(r.gm==="blind") h+=`<div class="gpnote"><span>🥂</span><p>${E(W(x.p))}</p></div><h2 class="gph">${E(tx("blindQ"))}</h2>`;
    else if(r.gm==="bottle") h+=`<p class="btqn">${E(bt("title"))} · ${G.i+1}/${G.R.length}</p><p class="gpdishk">${E(x.ic)}</p><h2 class="gph">${E(W(x.p))}</h2>`;
    else h+=`<p class="gpsub gpreg">${E(r.reg.flag)} ${E(W(r.reg.n))}</p><h2 class="gph">${E(W(x.p))}</h2>`;
    h+=`<div class="oblist">${r.ord.map(j=>`<button type="button" class="obopt gpopt${r.done?(j===0?" ok":j===r.pickd?" no":""):""}" data-gp="ans" data-v="${j}"${r.done?" disabled":""}><span class="obtx"><b>${E(W(x.o[j]))}</b></span></button>`).join("")}</div>`;
    if(r.done) h+=fb(r.ok,W(x.w));
  }
  if(r.done) h+=`<div class="obfoot gpfoot"><button type="button" class="obgo" data-gp="next">${E(tx("next"))}</button></div>`;
  return h+`</section>`; }
function fb(ok,txt){ return `<div class="gpfb ${ok?"ok":"no"}"><b>${E(ok?tx("right"):tx("wrong"))}</b>${txt?` <span>${E(txt)}</span>`:""}</div>`; }
function answer(v){ const G=GM, r=G.R[G.i]; if(r.done) return; let ok=false, xp=0;
  if(r.t==="grape"){ ok=v===r.x[0]; r.pickd=v; xp=ok?[0,20,15,10,5][r.clues]:0; }
  else if(r.t==="lie"){ ok=+v===r.x[1]; r.pickd=+v; xp=ok?10:0; }
  else { ok=+v===0; r.pickd=+v; xp=ok?10:0; }
  if(G.lv) xp=Math.round(xp*LVX[G.lv]);
  /* engagement: combo (3 right in a row ×1.5, 5 ×2), quick answer +5, sound and a small vibration */
  G.combo=ok?(G.combo||0)+1:0; G.maxc=Math.max(G.maxc||0,G.combo); r.fast=ok&&r.t!=="grape"&&r.t0&&Date.now()-r.t0<8000;
  if(ok){ if(G.combo>=5) xp*=2; else if(G.combo>=3) xp=Math.round(xp*1.5); if(r.fast) xp+=5; } r.xpg=xp;
  try{ const sf=window.TWG_SFX; if(sf) sf.play(ok?(G.combo>=3&&G.combo%2===1?"streak":"correct"):"wrong"); }catch(e){}
  try{ if(navigator.vibrate) navigator.vibrate(ok?15:[30,40,30]); }catch(e){}
  r.done=true; r.ok=ok; if(ok){ G.score++; G.xp+=xp; } render(); }
function nextRound(){ const G=GM; if(G.i<G.R.length-1){ G.i++; render(); window.scrollTo(0,0); return; }
  let bonus=0; if(G.g==="daily"&&S.daily!==today()){ S.daily=today(); bonus=50; }
  if(G.g==="bottle"&&G.bk){ const B=btS(); if(B.d[G.bk]===today()) G.noxp=true; else { B.d[G.bk]=today(); bonus+=15; } save(); }
  if(G.g==="pass"&&G.reg){ S.pass=S.pass||{}; G.stamp=G.score>=2; if(G.stamp&&!S.pass[G.reg]){ S.pass[G.reg]=today(); bonus+=30; } save(); }
  if(G.R&&G.R.length&&G.g!=="duel"){ const ratio=G.score/G.R.length; G.stars=ratio>=1?3:ratio>=.8?2:ratio>=.5?1:0;
    if(G.lv){ S.st=S.st||{}; const k=G.g+":"+G.lv, prev=S.st[k]||0; G.newRec=G.stars>prev&&G.stars>0; if(G.newRec) S.st[k]=G.stars; }
    const td=today(); if(!S.ch||S.ch.d!==td) S.ch={d:td,n:0,open:false}; S.ch.n++;
    if(S.ch.n>=3&&!S.ch.open){ S.ch.open=true; G.chest=20+Math.floor(Math.random()*5)*10; bonus+=G.chest; } save();
    try{ const sf=window.TWG_SFX; if(sf) sf.play(G.stars===3?"fanfare":"complete"); }catch(e){} }
  G.xp+=bonus+5; if(G.noxp) G.xp=0; G.fin=true; award(G.g,G.score,G.xp); if(G.g==="duel"&&G.ch) duelSave(G); render(); window.scrollTo(0,0); }
function endHTML(G){ if(G.g==="bottle") return btEndHTML(G); const lad=ladder();
  if(G.g==="pass"&&G.reg){ const reg=GP2.PASS.find(z=>z.id===G.reg);
    return `<section class="view"><div class="card mtend">${gfree(G.stamp?"n14":"n03",150)}<h2>${E(G.stamp?tx("passGot"):tx("over"))}</h2>
     ${G.stamp?`<div class="gpstamp big"><span>${E(reg.flag)}</span><b>${E(W(reg.n))}</b></div>`:`<p>${E(tx("passMiss"))}</p>`}
     <div class="mtstats"><div><b>${G.score}/${G.R.length}</b><span>${E(tx("score"))}</span></div><div><b>+${G.xp}</b><span>XP</span></div><div><b>${lad.i+1}</b><span>${E(tx("lvl"))}</span></div></div>
     <div class="row"><button type="button" class="btn primary" data-gp="start" data-v="${G.stamp?"pass":"reg:"+G.reg}">${E(G.stamp?tx("passAll"):tx("again"))}</button><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></div></section>`; }
  return `<section class="view"><div class="card mtend">${gfree(G.score>=G.R.length/2?"n14":"n03",150)}<h2>${E(tx("over"))}</h2>
   <div class="mtstats"><div><b>${G.score}/${G.R.length}</b><span>${E(tx("score"))}</span></div><div><b>+${G.xp}</b><span>XP</span></div><div><b>${lad.i+1}</b><span>${E(tx("lvl"))}</span></div></div>
   <p class="gplad">${E(lad.name)}${lad.next?` · ${E(tx("toNext").replace("{n}",lad.next))}`:""}</p>
   <button type="button" class="obgo gpshare" data-gp="share">📣 ${E(tx("share"))}</button>
   ${egEnd(G)}
   ${G.lv?`<p class="gplvtag">${["","🌱","🍇","🏆"][G.lv]} ${E(tx("lv"+G.lv))}</p>`:""}
   <div class="row">${G.g==="daily"?"":`<button type="button" class="btn primary" data-gp="start" data-v="${G.lv?G.g+":"+G.lv:G.g}">${E(tx(G.lv?"lvAgain":"again"))}</button>`}${G.lv&&G.lv<3&&G.score>=G.R.length/2?`<button type="button" class="btn primary" data-gp="start" data-v="${G.g}:${G.lv+1}">${E(tx("lvUp"))}</button>`:""}<button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></div></section>`; }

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
    ${G.fin===1?`<button type="button" class="obgo gpshare" data-gp="share">📣 ${E(tx("share"))}</button>`:""}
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

/* ---------- Wine passport: a stamp per region, won with 2 of 3 right answers ---------- */
function passHTML(){ const P=(window.GP2&&GP2.PASS)||[], got=S.pass||{}, n=P.filter(z=>got[z.id]).length;
  return `<section class="view gpv">${topBar(P.length?n/P.length:0,"")}<h2 class="gph">🛂 ${E(tx("gPass"))}</h2><p class="gpsub">${E(tx("passPick"))}</p>
   <p class="gppn">${E(tx("passN").replace("{n}",n).replace("{t}",P.length))}</p>
   <div class="gppass">${P.map(z=>`<button type="button" class="gpstamp${got[z.id]?" on":""}" data-gp="start" data-v="reg:${z.id}"><span>${E(z.flag)}</span><b>${E(W(z.n))}</b>${got[z.id]?"<i>✓</i>":""}</button>`).join("")}</div>
   <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }

/* ---------- registry ---------- */
try{ GNAME.g_gp="gpTitleKey"; ["it","fr","en"].forEach((l,i)=>{ T[l].gpTitleKey=TX.title[i]; }); TABG.g_gp="play"; SUBV.g_gp="play"; SUBT.g_gp="gpTitleKey";
  GEXT.g_gp={n:()=>({}),ic:"guess",gk:"n13",r:()=>{ const G=GM; if(!G||!G.g) return homeHTML(""); if(G.g==="word") return wordHTML(G); if(G.g==="league") return leagueHTML(); if(G.g==="pass"&&!G.R) return passHTML(); if(G.g==="lvl") return lvlHTML(G.game); if(G.g==="party") return partyHTML(); if(G.g==="players") return playersHTML(); if(G.g==="player") return playerHTML(); if(G.g==="duels") return duelsHTML(); if(G.g==="invite") return inviteHTML(); if(G.g==="duel"&&G.fin) return duelEndHTML(G); if(G.g==="bottle"&&!G.R) return btHTML(G); return G.fin?endHTML(G):roundHTML(G); }}; }catch(e){}

/* ---------- Goat Play home (the Play tab) ---------- */
function streakHTML(){ const n=streakN(), pt=playedToday(); let dots=""; try{ const ds=duoDays(); for(let i=6;i>=0;i--){ const d=new Date(Date.now()-i*864e5), on=ds.has(dayKey(d.getTime())); dots+=`<span class="${on?"on":""}${i===0?" td":""}">${E((c=>c==="it"?"DLMMGVS":c==="fr"?"DLMMJVS":((GPD()||{}).__days||"SMTWTFS"))(GPL())[d.getDay()])}</span>`; } }catch(e){}
  let np=""; try{ np=typeof Notification==="undefined"?"":Notification.permission; }catch(e){}
  const rem=np==="granted"?`<small class="gprem on">🔔 ${E(tx("remindOn"))}</small>`:np==="denied"?`<small class="gprem">${E(tx("remindNo"))}</small>`:np==="default"?`<button type="button" class="gprem btnl" data-gp="remind">🔔 ${E(tx("remind"))}</button>`:"";
  return `<div class="gpstreak${pt?" done":""}"><div class="gpsn"><span class="gpfire">🔥</span><b>${n}</b><small>${E(tx("strk"))}</small></div><div class="gpsr"><div class="gpdots">${dots}</div><p>${E(tx(pt?"strkDone":n?"strkKeep":"strk0"))}</p>${rem}</div></div>`; }
function homeHTML(rest){ const lad=ladder(), done=S.daily===today();
  const card=(g,ic,k)=>`<button type="button" class="gpgame" data-gp="start" data-v="${g}"><span class="gpgi">${ic}</span><b>${E(tx(k))}</b><small>${E(tx(k+"D"))}</small></button>`;
  const pm=mode()==="play";
  let extra=""; if(!pm) try{ const m=/<div class="(?:gamegrid|hublist)">[\s\S]*<\/div>(?=\s*<\/section>)/.exec(rest||""); if(m) extra=`<h2 class="hsec">${E(tx("more"))}</h2>${m[0]}`; }catch(e){}
  return `<section class="view hub area-play gphome">
   <div class="gphero"><div><small>${E(tx("kick"))}</small><h1>${E(tx("title"))}</h1><p>${E(tx("intro"))}</p></div>${gfree("n33",110)}</div>
   <div class="gplv"><div class="gplvt"><b>${E(tx("lvl"))} ${lad.i+1} · ${E(lad.name)}</b><span>⚡ ${lad.xp} XP</span></div><div class="gplvb"><i style="width:${Math.round(lad.p*100)}%"></i></div>${lad.next?`<small>${E(tx("toNext").replace("{n}",lad.next))}</small>`:""}</div>
   <div class="gpdiff"><span class="gpdl">${E(tx("plvT"))}</span><div class="gpdseg" role="radiogroup" aria-label="${E(tx("plvT"))}">${[1,2,3].map(l=>`<button type="button" role="radio" aria-checked="${plv()===l}" class="gpdb${plv()===l?" on":""}" data-gp="plv" data-v="${l}"><span aria-hidden="true">${["","🌱","🍇","🏆"][l]}</span>${E(tx("lv"+l))}</button>`).join("")}</div><small>${E(tx("lv"+plv()+"D"))}</small></div>
   <div class="bthome"><div><small>🍾 ${E(bt("title"))}</small><h2>${E(bt("hook"))}</h2><p>${E(bt("hookD"))}</p></div><button type="button" class="obgo btgo" data-gp="start" data-v="bottle">📷 ${E(bt("scan"))}</button></div>
   ${streakHTML()}
   ${window.twgWD?window.twgWD.card():""}
   <div class="gpdaily${done?" done":""}"><div><small>${E(tx("daily"))}</small><b>${E(done?tx("dailyDone"):tx("dailyD"))}</b></div>${done?`<span class="gpchk">✓</span>`:`<button type="button" class="obgo gpdgo" data-gp="start" data-v="daily">${E(tx("playNow"))}</button>`}</div>
   <h2 class="hsec">${E(tx("choose"))}</h2>
   <div class="gpgrid">${card("grape","🍇","gGrape")}${card("word","🔤","gWord")}${card("lie","🤥","gLie")}${card("pair","🍽️","gPair")}${window.GP2?card("bluff","🎭","gBluff")+card("aroma","👃","gAroma")+card("label","🏷️","gLabel")+card("blind","🥂","gBlind")+card("pass","🛂","gPass")+card("party","🎉","gParty"):""}</div>
   ${extra}
   ${socialCard()}
   ${lgCard()}
   <h2 class="hsec">${E(tx("soon"))}</h2><ul class="gpsoon">${(window.GP2?["soonGeo","soonSomm","soonVine"]:["soon1","soon2","soon3","soon4"]).map(k=>`<li>${E(tx(k))}</li>`).join("")}</ul>
   <div class="gpbridge"><small>Goat Academy</small><b>${E(tx("bridgeT"))}</b><p>${E(tx("bridgeD"))}</p><button type="button" class="btn" data-gp="academy">🎓 Goat Academy</button></div>
   ${pm?`<button type="button" class="gpset" data-go="settings">⚙️ ${E(t("meSet"))}</button>`:""}
  </section>`; }
/* Play mode is its own world: only Goat Play, its games and the settings; nothing from exam prep */
const playOK=v=>v==="play"||v==="g_gp"||v==="settings"||v==="start"||v==="wd"||v==="goal"||v==="acad"||v==="ptopic"||v==="cellar";   // "cellar": the wine scanner and My wines work in Goat Play too
{ const _rg=render; render=function(){ try{ const pm=mode()==="play"; if(pm&&!playOK(view)){ view="play"; if(typeof quiz!=="undefined") quiz=null; }
    document.body.classList.toggle("gpmode",pm&&view!=="start"); document.body.classList.toggle("gpon",view==="g_gp"); }catch(e){} return _rg.apply(this,arguments); }; }
{ const _rp=renderPlay; renderPlay=function(){ let rest=""; try{ rest=_rp.apply(this,arguments); }catch(e){} return homeHTML(rest); }; }

/* ---------- entrance: the choice is made on the site home (Goat Academy / Goat Play cards).
   The link carries #mode=play or #mode=exam; the app keeps it, so each visitor opens on their own screen. ---------- */
function setPlay(){ try{ const cur=lsGet("twg-level"); if(cur&&lsGet("twg-mode")!=="play") lsSet("twg-acad-lvl",cur); lsSet("twg-mode","play"); lsSet("wset3-onb","1"); }catch(x){}
  if(lsGet("twg-level")!=="1"){ try{ lsSet("twg-level","1"); }catch(x){} const dm=/[#&](duel=[0-9a-f-]{36}|party=[A-Z0-9]{5}|bottle=[a-z0-9-]{2,52})/i.exec(location.hash||""); location.hash="#go=play"+(dm?"&"+dm[1]:""); location.reload(); return true; } return false; }
try{ const mm=/[#&]mode=(play|exam)/.exec(location.hash||"");
  if(mm){ const clean=(location.hash||"").replace(/[#&]mode=(?:play|exam)/,"").replace(/^&/,"#"); try{ history.replaceState(null,"",location.pathname+location.search+clean); }catch(x){}
    if(mm[1]==="play"){ if(setPlay()) return; }
    else { try{ lsSet("twg-mode","exam"); }catch(x){} } } }catch(e){}

document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-gp]"); if(!b) return; e.preventDefault(); e.stopPropagation();
  const a=b.dataset.gp, v=b.dataset.v;
  if(a==="plv"){ setPlv(+v); return; }
  if(a==="start"){ start(v); return; }
  if(a==="quit"){ GM=null; go("play"); return; }
  if(a==="clue"){ const r=GM.R[GM.i]; if(r.clues<4){ r.clues++; render(); } return; }
  if(a==="ans"){ answer(v); return; }
  if(a==="next"){ nextRound(); return; }
  if(a==="wk"){ wwKey(v); return; }
  if(a==="wmore"){ startWord(true); return; }
  if(a==="share"){ shareCard(); return; }
  if(a==="league"){ GM={k:"g_gp",g:"league"}; view="g_gp"; render(); window.scrollTo(0,0); return; }
  if(a==="signin"){ try{ window.twgAccount.open(); }catch(x){} return; }
  if(a==="remind"){ try{ Notification.requestPermission().then(()=>render()); }catch(x){} return; }
  if(a==="goplay"){ if(!setPlay()){ go("play"); window.scrollTo(0,0); } return; }
  if(a==="academy"&&window.twgOnb){ try{ lsSet("twg-mode","exam"); }catch(x){} window.twgOnb.acad(); return; }
  if(a==="academy"){ try{ lsSet("twg-mode","exam"); localStorage.removeItem("wset3-onb"); }catch(x){} if(typeof OB!=="undefined") OB=null; go("start"); if(typeof OB!=="undefined"&&OB){ OB.s=1; render(); } window.scrollTo(0,0); return; }
},true);

/* ---------- players and challenges: see other players and their points, open a player, challenge them on the same 6 questions ---------- */
Object.assign(TX,{
 plT:["Giocatori","Joueurs","Players"], plD:["Guarda i punti degli altri giocatori e sfidali.","Voyez les points des autres joueurs et défiez-les.","See other players' points and challenge them."],
 plWeek:["Questa settimana","Cette semaine","This week"], plAll:["Di sempre","Depuis toujours","All time"], plSearch:["Cerca un nickname","Chercher un pseudo","Search a nickname"],
 plNone:["Nessun giocatore trovato.","Aucun joueur trouvé.","No players found."], plStreak:["giorni di fila","jours d'affilée","day streak"], plTot:["punti totali","points au total","total points"], plWk:["punti questa settimana","points cette semaine","points this week"],
 plVs:["Tu contro {n}","Vous contre {n}","You vs {n}"], plW:["vinte","gagnées","won"], plL:["perse","perdues","lost"], plD2:["pari","nulles","drawn"],
 chGo:["⚔️ Sfida","⚔️ Défier","⚔️ Challenge"], chT:["Sfide","Défis","Challenges"], chD:["Stesse 6 domande per tutti e due: vince chi ne indovina di più.","Les 6 mêmes questions pour vous deux : celui qui en réussit le plus gagne.","The same 6 questions for both of you: whoever gets more right wins."],
 chFriend:["Sfida un amico","Défier un ami","Challenge a friend"], chFriendD:["Gioca 6 domande, poi mandagli il link.","Jouez 6 questions, puis envoyez-lui le lien.","Play 6 questions, then send them the link."],
 chPlayers:["Trova giocatori","Trouver des joueurs","Find players"], chMine:["Le mie sfide","Mes défis","My challenges"],
 chWait:["In attesa di {n}","En attente de {n}","Waiting for {n}"], chOpen:["Link non ancora aperto","Lien pas encore ouvert","Link not opened yet"], chYourTurn:["{n} ti sfida: tocca a te","{n} vous défie : à vous de jouer","{n} challenged you: your turn"],
 chPlay:["Gioca","Jouer","Play"], chWon:["Hai vinto","Vous avez gagné","You won"], chLost:["Hai perso","Vous avez perdu","You lost"], chDraw:["Pareggio","Égalité","Draw"],
 chSent:["Sfida inviata a {n}. Vedrai il risultato quando avrà giocato.","Défi envoyé à {n}. Vous verrez le résultat quand il aura joué.","Challenge sent to {n}. You'll see the result once they have played."],
 chLink:["Manda questo link: chi lo apre gioca le tue stesse 6 domande.","Envoyez ce lien : la personne qui l'ouvre joue vos 6 mêmes questions.","Send this link: whoever opens it plays your same 6 questions."],
 chShare:["📨 Manda la sfida","📨 Envoyer le défi","📨 Send the challenge"], chCopied:["Link copiato","Lien copié","Link copied"],
 chInv:["{n} ti sfida!","{n} vous défie !","{n} challenges you!"], chInvD:["Ha fatto {s}/{t}. Riesci a fare meglio con le stesse domande?","A fait {s}/{t}. Ferez-vous mieux avec les mêmes questions ?","Scored {s}/{t}. Can you beat it with the same questions?"],
 chAccept:["Accetta la sfida","Relever le défi","Accept the challenge"], chGone:["Questa sfida non è più disponibile.","Ce défi n'est plus disponible.","This challenge is no longer available."],
 chSign:["Crea il tuo profilo gratuito per sfidare gli altri giocatori.","Créez votre profil gratuit pour défier les autres joueurs.","Create your free profile to challenge other players."],
 chErr:["Non riesco a salvare la sfida. Controlla la connessione e riprova.","Impossible d'enregistrer le défi. Vérifiez la connexion et réessayez.","Couldn't save the challenge. Check your connection and try again."],
 chSaving:["Salvo il risultato…","J'enregistre le résultat…","Saving the result…"], chNone:["Ancora nessuna sfida.","Aucun défi pour l'instant.","No challenges yet."], chRes:["{a} – {b}","{a} – {b}","{a} – {b}"]
});
const fill=(s,o)=>String(s).replace(/\{(\w)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
const sbc=()=>{ try{ return window.twgAccount.client(); }catch(e){ return null; } };
async function rpc(fn,args){ const sb=sbc(); if(!sb) throw new Error("no client"); const r=await sb.rpc(fn,args||{}); if(r.error) throw r.error; return r.data; }
const AVK=new Set(["n05","n09","n13","g07","n04","dance","g01","n11","n01","n17"]);
const av=(k,s)=>{ try{ return gfree(AVK.has(k)?k:"n05",s); }catch(e){ return "🐐"; } };
function seeded(seed,fn){ const o=Math.random; let a=seed>>>0; Math.random=()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; };
  try{ return fn(); }finally{ Math.random=o; } }
function startDuel(ch){ const seed=ch.seed||Math.floor(Math.random()*2e9);
  const R=seeded(seed,()=>{ const r=shuffle([...pick(GR,2).map(x=>({t:"grape",x})),...pick(LIE,2).map(x=>({t:"lie",x})),...pick(PAIR,2).map(x=>({t:"pair",x}))]); r.forEach(prep); return r; });
  GM={k:"g_gp",g:"duel",R,i:0,score:0,xp:0,fin:false,ch:Object.assign({},ch,{seed})}; view="g_gp"; render(); window.scrollTo(0,0); }
async function duelSave(G){ const c=G.ch; c.busy=true; c.err=false;
  try{ if(c.id){ const d=await rpc("gp_challenge_play",{p_id:c.id,p_score:G.score}); c.res=d&&d[0]; }
    else { c.id=await rpc("gp_challenge_create",{p_to:c.to||null,p_seed:c.seed,p_n:G.R.length,p_score:G.score}); }
    PL.mine=null; }catch(e){ c.err=true; }
  c.busy=false; if(GM===G) render(); }
const dLink=id=>location.origin+"/app/"+(GPL()==="pl"?"?lang=pl":"")+"#go=play&mode=play&duel="+id;
function verdict(me,them){ return me>them?tx("chWon"):me<them?tx("chLost"):tx("chDraw"); }
function duelEndHTML(G){ const c=G.ch; let box;
  if(c.busy) box=`<p>${E(tx("chSaving"))}</p>`;
  else if(c.err) box=`<p>${E(tx("chErr"))}</p><button type="button" class="btn primary" data-gp="dretry">↻</button>`;
  else if(c.res){ const r=c.res; box=`<div class="gpvs">${av(r.from_avatar,64)}<b>${E(fill(tx("chRes"),{a:r.to_score,b:r.from_score}))}</b>${av(r.from_avatar===r.to_avatar?"n13":r.from_avatar,64)}</div><h3>${E(verdict(r.to_score,r.from_score))}</h3><p>${E(fill(tx("plVs"),{n:r.from_nick}))}</p>`; }
  else if(c.to) box=`<p>${E(fill(tx("chSent"),{n:c.toNick||""}))}</p>`;
  else box=`<p>${E(tx("chLink"))}</p><button type="button" class="obgo gpshare" data-gp="dshare" data-v="${E(c.id||"")}">${E(tx("chShare"))}</button>`;
  return `<section class="view"><div class="card mtend">${gfree(G.score>=G.R.length/2?"n14":"n03",120)}<h2>⚔️ ${G.score}/${G.R.length}</h2>${box}
   <div class="row"><button type="button" class="btn" data-gp="duels">${E(tx("chMine"))}</button><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></div></section>`; }
async function dShare(id){ const url=dLink(id), text=fill(tx("chInv"),{n:"🐐"})+" "+url;
  try{ if(navigator.share){ await navigator.share({title:"The Wine Goat",text:tx("chFriendD"),url}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
  try{ await navigator.clipboard.writeText(url); }catch(e){ prompt("",url); return; } try{ (window.toast||alert)(tx("chCopied")); }catch(e){} }
/* players list, player card, my challenges, invitation */
const PL={tab:"w",q:"",rows:null,t:0,busy:false,err:false,card:null,mine:null,inv:null};
async function plLoad(force){ if(PL.busy||!signed()) return; if(!force&&PL.rows&&Date.now()-PL.t<30000) return; PL.busy=true;
  try{ PL.rows=await rpc("twg_players",{p_week:weekId(),p_q:PL.q,p_all:PL.tab==="a"})||[]; PL.err=false; }catch(e){ PL.err=true; PL.rows=PL.rows||[]; }
  PL.t=Date.now(); PL.busy=false; if(GM&&GM.g==="players") render(); }
async function mineLoad(){ if(!signed()||PL.mineBusy) return; PL.mineBusy=true; try{ PL.mine=await rpc("gp_challenges_mine")||[]; }catch(e){ PL.mine=PL.mine||[]; } PL.mineBusy=false; try{ if(view==="play"||(GM&&GM.g==="duels")) render(); }catch(e){} }
const head=(t,d)=>`<section class="view gpv">${topBar(1,"")}<h2 class="gph">${t}</h2>${d?`<p class="gpsub">${E(d)}</p>`:""}`;
const signBox=()=>`<div class="gplg"><p>${E(tx("chSign"))}</p><button type="button" class="btn primary" data-gp="signin">${E(tx("lgJoinGo"))}</button></div>`;
function playersHTML(){ if(!signed()) return head("👥 "+E(tx("plT")),tx("plD"))+signBox()+`</section>`; plLoad(false);
  const rows=(PL.rows||[]).slice().sort((a,b)=>PL.tab==="a"?b.xp_total-a.xp_total:b.xp_week-a.xp_week);
  return head("👥 "+E(tx("plT")),tx("plD"))+`<div class="gptabs"><button type="button" data-gp="ptab" data-v="w" aria-pressed="${PL.tab==="w"}">${E(tx("plWeek"))}</button><button type="button" data-gp="ptab" data-v="a" aria-pressed="${PL.tab==="a"}">${E(tx("plAll"))}</button></div>
   <input id="gp-q" class="gpq" type="search" placeholder="${E(tx("plSearch"))}" value="${E(PL.q)}" autocomplete="off">
   ${PL.rows===null?`<p>${E(tx("lgLoad"))}</p>`:rows.length?`<ol class="gppl">${rows.map((r,i)=>`<li class="${r.me?"me":""}"><button type="button" data-gp="player" data-v="${E(r.pid)}"><span class="gpr">${i<3&&!PL.q?["🥇","🥈","🥉"][i]:i+1}</span>${av(r.avatar,40)}<span class="gpn"><b>${E(r.nickname)}${r.me?` <em>(${E(tx("lgYou"))})</em>`:""}</b><small>${r.streak>1?`🔥 ${+r.streak} · `:""}${E(r.country||"")}</small></span><b class="gpx">${+(PL.tab==="a"?r.xp_total:r.xp_week)} XP</b></button></li>`).join("")}</ol>`:`<p>${E(tx(PL.err?"lgErr":"plNone"))}</p>`}
   <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }
async function cardLoad(pid){ PL.card={pid,row:null}; try{ const d=await rpc("twg_player",{p_pid:pid}); if(PL.card&&PL.card.pid===pid) PL.card.row=(d&&d[0])||false; }catch(e){ if(PL.card) PL.card.row=false; } if(GM&&GM.g==="player") render(); }
function playerHTML(){ const c=PL.card; if(!c||c.row===null) return head("👤","")+`<p>${E(tx("lgLoad"))}</p></section>`; if(!c.row) return head("👤","")+`<p>${E(tx("lgErr"))}</p></section>`;
  const r=c.row, lv=(()=>{ let i=0; LAD.forEach((x,j)=>{ if(r.xp_total>=x[0]) i=j; }); return i; })(), wk=r.week===weekId()?r.xp_week:0;
  return `<section class="view gpv">${topBar(1,"")}<div class="gppc">${av(r.avatar,110)}<h2>${E(r.nickname)}</h2><p class="gplad">${E(tx("lvl"))} ${lv+1} · ${E(LAD[lv][1])}${r.country?` · ${E(r.country)}`:""}</p>
   <div class="mtstats"><div><b>${+r.xp_total}</b><span>${E(tx("plTot"))}</span></div><div><b>${+wk}</b><span>${E(tx("plWk"))}</span></div><div><b>${+r.streak}</b><span>${E(tx("plStreak"))}</span></div></div>
   ${r.me?"":`<p class="gph2h">${E(fill(tx("plVs"),{n:r.nickname}))}: <b>${+r.wins}</b> ${E(tx("plW"))} · <b>${+r.losses}</b> ${E(tx("plL"))} · <b>${+r.draws}</b> ${E(tx("plD2"))}</p>
   <button type="button" class="obgo" data-gp="duel" data-v="${E(r.pid)}" data-n="${E(r.nickname)}">${E(tx("chGo"))} ${E(r.nickname)}</button>`}</div>
   <div class="row"><button type="button" class="btn" data-gp="players">${E(tx("plT"))}</button><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }
function chRow(c){ const me=c.role==="from"?c.from_score:c.to_score, th=c.role==="from"?c.to_score:c.from_score, other=c.role==="from"?(c.to_nick||""):c.from_nick, oav=c.role==="from"?c.to_avatar:c.from_avatar;
  let st, btn="";
  if(c.to_score===null||c.to_score===undefined){ if(c.role==="to"){ st=fill(tx("chYourTurn"),{n:other}); btn=`<button type="button" class="btn primary" data-gp="dplay" data-v="${E(c.id)}" data-s="${+c.seed}">${E(tx("chPlay"))}</button>`; }
    else { st=c.to_nick?fill(tx("chWait"),{n:other}):tx("chOpen"); if(!c.to_nick) btn=`<button type="button" class="btn" data-gp="dshare" data-v="${E(c.id)}">📨</button>`; } }
  else st=`${verdict(me,th)} · ${me}–${th}`;
  return `<li>${av(oav,36)}<span class="gpn"><b>${E(other||"?")}</b><small>${E(st)}</small></span>${btn}</li>`; }
function duelsHTML(){ if(!signed()) return head("⚔️ "+E(tx("chT")),tx("chD"))+signBox()+`</section>`; if(PL.mine===null) mineLoad();
  return head("⚔️ "+E(tx("chT")),tx("chD"))+`<div class="row"><button type="button" class="btn primary" data-gp="duel" data-v="">${E(tx("chFriend"))}</button><button type="button" class="btn" data-gp="players">👥 ${E(tx("chPlayers"))}</button></div>
   ${PL.mine===null?`<p>${E(tx("lgLoad"))}</p>`:PL.mine.length?`<ul class="gpch">${PL.mine.map(chRow).join("")}</ul>`:`<p>${E(tx("chNone"))}</p>`}
   <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }
async function invLoad(id){ PL.inv={id,row:null}; try{ const d=await rpc("gp_challenge_get",{p_id:id}); PL.inv.row=(d&&d[0])||false; }catch(e){ PL.inv.row=false; } if(GM&&GM.g==="invite") render(); }
function inviteHTML(){ const v=PL.inv; if(!signed()){ PL.invTry=(PL.invTry||0)+1; if(PL.invTry<8) setTimeout(()=>{ if(signed()&&GM&&GM.g==="invite") render(); },1500); return head("⚔️","")+signBox()+`</section>`; } if(!v||v.row===null){ if(v&&v.row===null&&!v.asked){ v.asked=1; invLoad(v.id); } return head("⚔️","")+`<p>${E(tx("lgLoad"))}</p></section>`; }
  const r=v.row; if(!r||r.role==="from"||(r.to_score!==null&&r.to_score!==undefined&&r.role!=="to")) return head("⚔️","")+`<p>${E(tx("chGone"))}</p><div class="row"><button type="button" class="btn" data-gp="duels">${E(tx("chMine"))}</button></div></section>`;
  if(r.to_score!==null&&r.to_score!==undefined) return head("⚔️","")+`<div class="gppc"><div class="gpvs">${av(r.to_avatar,64)}<b>${r.to_score} – ${r.from_score}</b>${av(r.from_avatar,64)}</div><h3>${E(verdict(r.to_score,r.from_score))}</h3></div><div class="row"><button type="button" class="btn" data-gp="duels">${E(tx("chMine"))}</button></div></section>`;
  return `<section class="view gpv">${topBar(0,"")}<div class="gppc">${av(r.from_avatar,110)}<h2>${E(fill(tx("chInv"),{n:r.from_nick}))}</h2><p>${E(fill(tx("chInvD"),{s:r.from_score,t:r.n}))}</p>
   <button type="button" class="obgo" data-gp="dplay" data-v="${E(r.id)}" data-s="${+r.seed}">${E(tx("chAccept"))}</button></div></section>`; }
function socialCard(){ const pend=(PL.mine||[]).filter(c=>c.role==="to"&&(c.to_score===null||c.to_score===undefined)).length; if(signed()&&PL.mine===null) mineLoad();
  return `<div class="gpsoc"><div class="gplgh"><b>⚔️ ${E(tx("chT"))}${pend?` <span class="gpbadge">${pend}</span>`:""}</b><small>${E(tx("chD"))}</small></div>
   <div class="gpsocb"><button type="button" class="gpgame" data-gp="duel" data-v=""><span class="gpgi">🤝</span><b>${E(tx("chFriend"))}</b><small>${E(tx("chFriendD"))}</small></button>
   <button type="button" class="gpgame" data-gp="players"><span class="gpgi">👥</span><b>${E(tx("chPlayers"))}</b><small>${E(tx("plD"))}</small></button></div>
   <button type="button" class="btn gpsocm" data-gp="duels">${E(tx("chMine"))}${pend?` · ${pend}`:""}</button></div>`; }
/* a challenge link opens the invitation (#duel=<id>) */
try{ const m=/[#&]duel=([0-9a-f-]{36})/i.exec(location.hash||""); if(m){ PL.inv={id:m[1],row:null}; PL.invPending=true;
  try{ history.replaceState(null,"",location.pathname+location.search+(location.hash||"").replace(/[#&]duel=[0-9a-f-]{36}/i,"").replace(/^&/,"#")); }catch(x){} } }catch(e){}
{ const _r2=render; render=function(){ try{ if(PL.invPending&&view!=="start"){ PL.invPending=false; GM={k:"g_gp",g:"invite"}; view="g_gp"; } }catch(e){} return _r2.apply(this,arguments); }; }
document.addEventListener("input",e=>{ if(e.target&&e.target.id==="gp-q"){ clearTimeout(PL.qt); PL.qt=setTimeout(()=>{ PL.q=e.target.value.trim(); plLoad(true); },400); } });
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-gp]"); if(!b) return; const a=b.dataset.gp, v=b.dataset.v;
  const open=g=>{ GM={k:"g_gp",g}; view="g_gp"; render(); window.scrollTo(0,0); };
  if(a==="players"){ e.preventDefault(); e.stopImmediatePropagation(); PL.rows=null; open("players"); plLoad(true); }
  else if(a==="ptab"){ e.preventDefault(); e.stopImmediatePropagation(); PL.tab=v; PL.rows=null; render(); plLoad(true); }
  else if(a==="player"){ e.preventDefault(); e.stopImmediatePropagation(); open("player"); cardLoad(v); }
  else if(a==="duels"){ e.preventDefault(); e.stopImmediatePropagation(); PL.mine=null; open("duels"); }
  else if(a==="duel"){ e.preventDefault(); e.stopImmediatePropagation(); if(!signed()){ open("duels"); return; } startDuel({to:v||null,toNick:b.dataset.n||""}); }
  else if(a==="dplay"){ e.preventDefault(); e.stopImmediatePropagation(); startDuel({id:v,seed:+b.dataset.s}); }
  else if(a==="dshare"){ e.preventDefault(); e.stopImmediatePropagation(); if(v) dShare(v); }
  else if(a==="dretry"){ e.preventDefault(); e.stopImmediatePropagation(); if(GM&&GM.ch) duelSave(GM); render(); }
  else if(a==="league"){ e.preventDefault(); e.stopImmediatePropagation(); PL.tab="w"; PL.rows=null; open("players"); plLoad(true); }
},true);

/* ---------- Goat Party: a room code (and QR), everyone at the table plays on their own phone, no account needed.
   The server keeps only the room, names and points (party_* functions); every phone builds the same questions from the room seed. ---------- */
const PT={st:null,me:null,code:"",err:"",ans:{},mode:"mix",lv:1,nq:8,timer:null,last:"",busy:false,pending:false,qs:null,qsk:"",paid:false};
try{ PT.me=JSON.parse(sessionStorage.getItem("twg-party")||"null"); }catch(e){}
const ptSave=()=>{ try{ if(PT.me) sessionStorage.setItem("twg-party",JSON.stringify(PT.me)); else sessionStorage.removeItem("twg-party"); }catch(e){} };
const ptLink=c=>location.origin+"/app/"+(GPL()==="pl"?"?lang=pl":"")+"#go=play&mode=play&party="+c;
const PTM=[["mix","🎉","mMix"],["blind","🥂","gBlind"],["pair","🍽️","gPair"],["label","🏷️","gLabel"],["bluff","🎭","gBluff"],["grape","🍇","gGrape"],["lie","🤥","gLie"],["aroma","👃","gAroma"]];
function ptBuild(st){ const k=st.code+":"+st.seed; if(PT.qsk===k) return PT.qs;
  if(String(st.mode||"").indexOf("bottle:")===0){ const e=BT()&&BT().byKey(st.mode.slice(7)); PT.qs=e?seeded(st.seed,()=>BT().build(e,st.lv,st.nq)):[]; PT.qsk=k; return PT.qs; }
  const kinds=st.mode==="mix"?["blind","pair","label","bluff","grape","lie","aroma"]:[st.mode];
  const qs=seeded(st.seed,()=>{ const per={}; kinds.forEach(kd=>{ per[kd]=lvPick(kd,st.lv,Math.ceil(st.nq/kinds.length)+1); });
    const out=[]; const ks=shuffle(kinds.slice()); let i=0;
    while(out.length<st.nq&&i<st.nq*kinds.length+5){ const kd=ks[i%ks.length]; i++; const x=per[kd].shift(); if(!x) continue; let q;
      if(kd==="pair") q={kind:kd,p:x[0],o:x[1],w:x[2]};
      else if(kd==="lie") q={kind:kd,p:null,o:[x[0][x[1]],...x[0].filter((_,j)=>j!==x[1])],w:x[2]};
      else if(kd==="grape"){ const all=GR.concat((GP2.HARD&&GP2.HARD.grape)||[]); const oth=pick(all.filter(z=>z[0]!==x[0]&&z[1]===x[1]),3).map(z=>[z[0],z[0],z[0]]);
        q={kind:kd,clues:x[2].slice(0,st.lv===3?1:2),o:[[x[0],x[0],x[0]],...oth],w:null}; }
      else q={kind:kd,p:x.p,o:x.o,w:x.w,lab:x.lab};
      q.ord=shuffle(q.o.map((_,j)=>j)); out.push(q); }
    return out; });
  PT.qs=qs; PT.qsk=k; return qs; }
async function ptCall(fn,args){ try{ PT.err=""; const d=await rpc(fn,args); return d; }catch(e){ const m=String(e&&e.message||e);
  PT.err=/nocode|started/.test(m)?"ptErrCode":/full/.test(m)?"ptErrFull":"ptErrNet"; render(); return null; } }
function ptApply(d){ if(!d) return; const s=JSON.stringify(d); if(s===PT.last) return; PT.last=s; PT.st=d;
  if(d.state==="done"&&!PT.paid&&PT.me){ PT.paid=true; const me=(d.players||[]).find(p=>p.pid===PT.me.pid), be=btOf(d);
    if(me){ const ok=Math.round(me.score/120); let xp=Math.min(200,Math.round(me.score/10)); PT.wonB=!!(be&&(d.players||[]).length>=3); if(PT.wonB) xp=Math.round(xp*1.5); PT.won=xp; award(be?"bottle":"party",ok,xp); }
    if(be){ try{ btDiscover(be); }catch(e){} } }
  if(view==="g_gp"&&GM&&GM.g==="party") render(); }
function ptPoll(){ clearInterval(PT.timer); PT.timer=setInterval(async()=>{
    if(!(view==="g_gp"&&GM&&GM.g==="party"&&PT.me)){ clearInterval(PT.timer); PT.timer=null; return; }
    if(PT.busy||document.hidden) return; PT.busy=true; try{ ptApply(await rpc("party_state",{p_code:PT.me.code})); }catch(e){} PT.busy=false; },1500); }
function ptOpen(){ GM={k:"g_gp",g:"party"}; view="g_gp"; render(); window.scrollTo(0,0);
  if(PT.me){ rpc("party_state",{p_code:PT.me.code}).then(ptApply).catch(()=>{ PT.me=null; ptSave(); render(); }); ptPoll(); } }
function ptQR(){ const el=document.querySelector(".ptv .ptqr"); if(!el||!PT.me) return;
  const draw=()=>{ try{ const q=window.qrcode(0,"M"); q.addData(ptLink(PT.me.code)); q.make(); el.innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true}); }catch(e){} };
  if(window.qrcode) draw(); else { const s=document.createElement("script"); s.src="vendor/qrcode-1.4.4.js"; s.onload=draw; document.head.appendChild(s); } }
function ptPlayers(st,showAns){ const me=PT.me&&PT.me.pid;
  return `<ol class="ptpl">${(st.players||[]).map((p,i)=>`<li class="${p.pid===me?"me":""}"><span class="ptr">${st.state==="lobby"?"🐐":i<3&&st.state==="done"?["🥇","🥈","🥉"][i]:i+1}</span><span class="ptn">${E(p.name)}${p.pid===1?` <em>(${E(tx("ptHost"))})</em>`:""}${p.pid===me?` <em>(${E(tx("ptYou"))})</em>`:""}</span>${showAns?`<span class="pta">${p.ans?(p.ans.ok?`✓ +${+p.ans.pts}`:"✗"):"…"}</span>`:""}${st.state!=="lobby"?`<b>${+p.score}</b>`:""}</li>`).join("")}</ol>`; }
function ptQHTML(st,q,showRes){ let h="";
  if(q.kind==="bottle") h+=`<p class="gpdishk">${E(q.ic)}</p><h2 class="gph">${E(W(q.p))}</h2>`;
  else if(q.kind==="grape") h+=`<p class="gpdishk">🍇</p><h2 class="gph">${E(tx("gGrape"))}</h2><ol class="ptclues">${q.clues.map(c=>`<li>${E(W(c))}</li>`).join("")}</ol>`;
  else if(q.kind==="lie") h+=`<p class="gpdishk">🤥</p><h2 class="gph">${E(tx("lieQ"))}</h2>`;
  else if(q.kind==="pair") h+=`<p class="gpdishk">🍽️</p><h2 class="gph">${E(W(q.p))}</h2><p class="gpsub">${E(tx("pairQ"))}</p>`;
  else if(q.kind==="label") h+=`<div class="gplab">${(q.lab||[]).map((l,i)=>`<span class="l${i}">${E(l)}</span>`).join("")}</div><h2 class="gph">${E(W(q.p))}</h2>`;
  else if(q.kind==="blind") h+=`<div class="gpnote"><span>🥂</span><p>${E(W(q.p))}</p></div><h2 class="gph">${E(tx("blindQ"))}</h2>`;
  else if(q.kind==="bluff") h+=`<p class="gpdishk">🎭</p><h2 class="gph">${E(W(q.p))}</h2><p class="gpsub">${E(tx("bluffQ"))}</p>`;
  else h+=`<p class="gpdishk">👃</p><h2 class="gph">${E(W(q.p))}</h2>`;
  const mine=PT.ans[st.code+":"+st.q], locked=showRes||mine!==undefined;
  h+=`<div class="oblist">${q.ord.map(j=>`<button type="button" class="obopt gpopt${showRes?(j===0?" ok":j===mine?" no":""):j===mine?" pick":""}" data-pt="ans" data-v="${j}"${locked?" disabled":""}><span class="obtx"><b>${E(W(q.o[j]))}</b></span></button>`).join("")}</div>`;
  if(showRes&&q.w) h+=`<div class="gpfb"><p>${E(W(q.w))}</p></div>`;
  return h; }
function partyHTML(){ const st=PT.st, me=PT.me, host=me&&me.host;
  const err=PT.err?`<p class="pterr">${E(tx(PT.err))}</p>`:"";
  const head=`<section class="view gpv ptv">${topBar(st&&st.nq&&st.state!=="lobby"?Math.min(1,(st.q+(st.state==="reveal"||st.state==="done"?1:0))/st.nq):0,"")}`;
  if(!me||!st){ const nm=E(lsGet("twg-party-name")||"");
    return head+`<div class="pthero"><span>🎉🐐🍷</span><h2>${E(tx("gParty"))}</h2><p>${E(tx("ptTag"))}</p></div>${err}
     <div class="card ptcard"><h3>${E(tx("ptJoin"))}</h3><label>${E(tx("ptCode"))}<input id="pt-code" class="ptin ptcode" maxlength="5" autocomplete="off" autocapitalize="characters" value="${E(PT.code||"")}"></label>
      <label>${E(tx("ptName"))}<input id="pt-name2" class="ptin" maxlength="24" value="${nm}"></label><button type="button" class="btn primary" data-pt="join">${E(tx("ptEnter"))}</button></div>
     <div class="card ptcard"><h3>${E(tx("ptCreate"))}</h3><label>${E(tx("ptName"))}<input id="pt-name" class="ptin" maxlength="24" value="${nm}"></label>
      <p class="ptlab">${E(tx("ptMode"))}</p><div class="ptchips">${PTM.map(m=>`<button type="button" class="ptchip${PT.mode===m[0]?" on":""}" data-pt="mode" data-v="${m[0]}">${m[1]} ${E(tx(m[2]))}</button>`).join("")}</div>
      <p class="ptlab">${E(tx("lvT"))}</p><div class="ptchips">${[1,2,3].map(l=>`<button type="button" class="ptchip${PT.lv===l?" on":""}" data-pt="lv" data-v="${l}">${["","🌱","🍇","🏆"][l]} ${E(tx("lv"+l))}</button>`).join("")}</div>
      <p class="ptlab">${E(tx("ptQ"))}</p><div class="ptchips">${[6,8,10].map(n=>`<button type="button" class="ptchip${PT.nq===n?" on":""}" data-pt="nq" data-v="${n}">${n}</button>`).join("")}</div>
      <button type="button" class="btn primary" data-pt="create">${E(tx("ptGo"))}</button></div>
     <p class="ptsober">${E(tx("ptSober"))} ${E(tx("ptFast"))}</p>
     <div class="row"><button type="button" class="btn" data-go="play">${E(tx("back"))}</button></div></section>`; }
  const btE=btOf(st);
  if(st.state==="lobby"){ return head+(btE?`<div class="btlobby"><small>🍾 ${E(bt("title"))}</small><h2>${E(bt("lobbyT"))}</h2><p>${E(bt("lobbyS",{w:btE.name}))}</p></div>`:"")+`<div class="card ptlobby"><p class="ptlab">${E(tx("ptCode"))}</p><p class="ptbig">${E(st.code)}</p>
     <div class="ptqr" aria-hidden="true"><span>▦</span></div><p class="ptinv">${E(tx("ptInvite"))}</p><button type="button" class="btn" data-pt="share">🔗 ${E(tx("ptShare"))}</button></div>
     <h3 class="ptlab">${E(tx("ptPlayers"))} · ${(st.players||[]).length}</h3>${ptPlayers(st,false)}${btE?`<p class="btbonus">⚡ ${E(bt("bonus"))}</p>`:""}${err}
     ${host?((st.players||[]).length<2?`<p class="gpsub">${E(tx("ptNeed2"))}</p>`:"")+`<button type="button" class="btn primary ptgo" data-pt="start"${(st.players||[]).length<2?" disabled":""}>🎉 ${E(tx("ptStart"))}</button>`:`<p class="ptwait">${E(tx("ptWaitHost"))}</p>`}
     <p class="ptsober">${E(tx("ptSober"))}</p><div class="row"><button type="button" class="btn" data-pt="leave">${E(tx("ptLeave"))}</button></div></section>`; }
  const qs=ptBuild(st);
  if(st.state==="done"){ const w=(st.players||[])[0]; return head+`<div class="card mtend">${gfree("n14",140)}${btE?`<p class="btqn">🍾 ${E(bt("title"))} · ${E(btE.name)}</p>`:""}<h2>${E(tx("ptFinal"))}</h2>${w?`<p class="ptwin">${E(fill(tx("ptWins"),{n:w.name}))}</p>`:""}${btE&&PT.paid&&PT.won?`<p class="btbig">+${PT.won} XP</p>${PT.wonB?`<p class="btbonus">⚡ ${E(bt("bonusOn"))}</p>`:""}`:""}</div>
     ${ptPlayers(st,false)}<div class="row">${host?`<button type="button" class="btn primary" data-pt="again">${E(tx("ptNew"))}</button>`:""}<button type="button" class="btn" data-pt="leave">${E(tx("ptLeave"))}</button></div></section>`; }
  const q=qs[st.q]; if(!q) return head+`<p>${E(tx("ptWaitNext"))}</p></section>`;
  const n=(st.players||[]).filter(p=>p.ans).length, t=(st.players||[]).length, rev=st.state==="reveal", mine=PT.ans[st.code+":"+st.q];
  let h=head+`<p class="ptqn">${E(fill(tx("ptQn"),{i:st.q+1,n:st.nq}))}</p>`+ptQHTML(st,q,rev);
  if(!rev) h+=`<p class="ptwait">${mine!==undefined?E(tx("ptWaitAns"))+" · ":""}${E(fill(tx("ptAnswered"),{n,t}))}</p>`+(host?`<button type="button" class="btn primary ptgo" data-pt="reveal">${E(tx("ptReveal"))}</button>`:"");
  else h+=ptPlayers(st,true)+(host?`<button type="button" class="btn primary ptgo" data-pt="next">${E(tx(st.q+1>=st.nq?"ptEnd":"ptNext"))}</button>`:`<p class="ptwait">${E(tx("ptWaitNext"))}</p>`);
  return h+`</section>`; }
document.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("[data-pt]"); if(!b) return; e.preventDefault(); e.stopPropagation();
  const a=b.dataset.pt, v=b.dataset.v, val=id=>{ const x=document.getElementById(id); return x?x.value.trim():""; };
  if(a==="mode"){ PT.mode=v; render(); return; } if(a==="lv"){ PT.lv=+v; render(); return; } if(a==="nq"){ PT.nq=+v; render(); return; }
  if(a==="create"){ const nm=val("pt-name"); if(!nm){ document.getElementById("pt-name").focus(); return; } try{ lsSet("twg-party-name",nm); }catch(x){}
    const d=await ptCall("party_create",{p_name:nm,p_mode:PT.mode,p_lv:PT.lv,p_nq:PT.nq}); if(!d) return;
    PT.me={code:d.code,token:d.token,pid:d.pid,host:d.host}; ptSave(); PT.last=""; PT.paid=false; ptApply(await ptCall("party_state",{p_code:d.code})); ptPoll(); return; }
  if(a==="join"){ const c=val("pt-code").toUpperCase(), nm=val("pt-name2"); if(c.length<5){ document.getElementById("pt-code").focus(); return; } if(!nm){ document.getElementById("pt-name2").focus(); return; }
    try{ lsSet("twg-party-name",nm); }catch(x){} const d=await ptCall("party_join",{p_code:c,p_name:nm}); if(!d) return;
    PT.me={code:d.code,token:d.token,pid:d.pid}; ptSave(); PT.last=""; PT.paid=false; ptApply(await ptCall("party_state",{p_code:d.code})); ptPoll(); return; }
  if(a==="share"){ const u=ptLink(PT.me.code), t=tx("ptShareT")+" "+PT.me.code; try{ if(navigator.share){ await navigator.share({title:"Goat Party",text:t,url:u}); return; } }catch(x){ return; }
    try{ await navigator.clipboard.writeText(t+" "+u); b.textContent="✓ "+tx("chCopied"); }catch(x){} return; }
  if(a==="start"||a==="reveal"||a==="next"){ if(!PT.me||!PT.me.host) return; b.disabled=true; ptApply(await ptCall("party_host",{p_code:PT.me.code,p_host:PT.me.host,p_act:a})); return; }
  if(a==="ans"){ const st=PT.st; if(!st||st.state!=="q") return; const k=st.code+":"+st.q; if(PT.ans[k]!==undefined) return; PT.ans[k]=+v; render();
    ptApply(await ptCall("party_answer",{p_code:st.code,p_token:PT.me.token,p_q:st.q,p_ok:+v===0})); return; }
  if(a==="again"){ const keep={mode:PT.st.mode,lv:PT.st.lv,nq:PT.st.nq}; const nm=((PT.st.players||[]).find(p=>p.pid===PT.me.pid)||{}).name||lsGet("twg-party-name")||"Host";
    const d=await ptCall("party_create",{p_name:nm,p_mode:keep.mode,p_lv:keep.lv,p_nq:keep.nq}); if(!d) return;
    PT.me={code:d.code,token:d.token,pid:d.pid,host:d.host}; ptSave(); PT.last=""; PT.paid=false; ptApply(await ptCall("party_state",{p_code:d.code})); return; }
  if(a==="leave"){ PT.me=null; PT.st=null; PT.last=""; ptSave(); clearInterval(PT.timer); render(); return; }
},true);
/* the invitation link (#party=CODE) opens the join form with the code filled in */
try{ const m=/[#&]party=([A-Z0-9]{5})/i.exec(location.hash||""); if(m){ PT.code=m[1].toUpperCase(); PT.pending=true; if(PT.me&&PT.me.code!==PT.code){ PT.me=null; ptSave(); }
  try{ history.replaceState(null,"",location.pathname+location.search+(location.hash||"").replace(/[#&]party=[A-Z0-9]{5}/i,"").replace(/^&/,"#")); }catch(x){} } }catch(e){}
{ const _r3=render; render=function(){ try{ if(PT.pending&&(view!=="start"||mode()==="play")){ PT.pending=false; GM={k:"g_gp",g:"party"}; view="g_gp"; setTimeout(ptOpen,0); } }catch(e){} const out=_r3.apply(this,arguments);
  try{ if(view==="g_gp"&&GM&&GM.g==="party"&&PT.st&&PT.st.state==="lobby"){ ptQR(); setTimeout(ptQR,60); } }catch(e){} return out; }; }

/* ---------- Bottle Challenge (Scan & Play): bottle.js builds the challenges from the wine knowledge base (winedb.js);
   here the screens, the discoveries (S.bt: wines, regions and grapes found, the day each wine was last played) and the table.
   XP: first discovery of a wine 10, a new region 20, a new grape 20 (two at most); a solo game 10 per right answer and 15 when
   finished, nothing more for the same wine on the same day; a table as the other tables, ×1.5 with 3 players or more. ---------- */
const BT=()=>window.TWG_BOTTLE;
const bt=(k,o)=>BT()?BT().t(k,o):k;
const btTrack=(a,x)=>{ try{ if(window.twgTrack) window.twgTrack("bottle",a+(x?"_"+x:"")); }catch(e){} };   /* extra: step_wine-key (24 characters at most) */
function btS(){ S.bt=S.bt||{}; ["w","r","g","d"].forEach(k=>{ S.bt[k]=S.bt[k]||{}; }); return S.bt; }
function btOf(st){ const m=String(st&&st.mode||""); return m.indexOf("bottle:")===0&&BT()?BT().byKey(m.slice(7)):null; }
function btOpen(){ GM={k:"g_gp",g:"bottle",step:"scan",c:[],q:"",year:"",photo:""}; view="g_gp"; render(); window.scrollTo(0,0); btTrack("open"); }
function btDiscover(e){ const B=btS(), k=BT().key(e); if(B.w[k]) return 0; B.w[k]=today(); let xp=10;
  if(e.k==="a"&&e.region&&!B.r[e.region]){ B.r[e.region]=today(); xp+=20; }
  let ng=0; (e.grapes||[]).forEach(g=>{ if(!B.g[g]){ B.g[g]=today(); ng++; } }); xp+=20*Math.min(2,ng);
  save(); award("bottle",0,xp); return xp; }
function btFound(e){ const keep=GM&&GM.g==="bottle"?GM:{}; const xp=btDiscover(e);
  GM={k:"g_gp",g:"bottle",step:"found",bk:BT().key(e),year:keep.year||"",photo:keep.photo||"",xp,newd:xp>0}; view="g_gp"; render(); window.scrollTo(0,0); btTrack("found",GM.bk); }
function btNQ(e){ try{ return BT().build(e,plv(),6).length; }catch(x){ return 6; } }
function btRow(e){ return `<button type="button" class="btrow" data-bt="pick" data-v="${E(BT().key(e))}"><span class="btri">${e.k==="g"?"🍇":E(BT().flag(e.c))}</span><span class="btrt"><b>${E(e.name)}</b><small>${E(e.k==="g"?BT().st(e.col):BT().region(e))}</small></span></button>`; }
/* an empty box would be swept away by the level-mode cleanup (it removes empty divs), so it keeps a hidden child */
const BTKEEP='<span hidden></span>';
function btRes(q){ q=String(q||""); if(q.trim().length<2) return ""; const r=BT().search(q); return r.length?r.map(btRow).join(""):`<p class="btnone">${E(bt("noHits"))}</p>`; }
function btHTML(G){ const head=`<section class="view gpv btv">${topBar(0,"")}`;
  if(!BT()||!window.TWG_WINEDB) return head+`<p class="gpsub">…</p></section>`;
  if(G.step==="read") return head+`<div class="bthero"><span class="btspin" aria-hidden="true">🍾</span><h2>${E(bt("reading"))}</h2></div>${G.photo?`<img class="btph" src="${G.photo}" alt="">`:""}</section>`;
  if(G.step==="found"){ const e=BT().byKey(G.bk); if(!e) return head+`</section>`;
    const where=e.k==="g"?BT().st(e.col):`${BT().flag(e.c)} ${BT().region(e)} · ${BT().ctry(e.c)}`, n=btNQ(e), mx=Math.round(n*10*LVX[plv()])+20;
    return head+`<div class="card btfound">${G.photo?`<img class="btph" src="${G.photo}" alt="">`:`<div class="btglass" aria-hidden="true">${e.k==="g"?"🍇":"🍷"}</div>`}
      <p class="btnew${G.newd?"":" old"}">${E(G.newd?bt("newDisc"):bt("again"))}</p><h2 class="btname">${E(e.name)}</h2><p class="btwhere">${E(where)}</p>
      ${e.k==="a"?`<p class="btgr">🍇 ${E(BT().list(e.grapes))} · ${E(BT().st(e.col))}</p>`:""}${G.year?`<p class="btyr">${E(bt("readV",{y:G.year}))}</p>`:""}
      ${G.newd?`<p class="btxp">⚡ ${E(bt("discXP",{n:G.xp}))}</p>`:""}</div>
      <h3 class="bthow">${E(bt("how"))}</h3><p class="gpsub">${E(bt("howD",{n}))}</p>
      <button type="button" class="btcta" data-bt="solo"><span class="btci" aria-hidden="true">👤</span><span class="btct"><b>${E(bt("solo"))}</b><small>${E(bt("soloD",{n:mx}))}</small></span><span class="btcg" aria-hidden="true">›</span></button>
      <div class="bttog"><b>👥 ${E(bt("together"))}</b><p>${E(bt("togetherD"))}</p><label class="btlab">${E(bt("yourName"))}<input id="bt-name" class="ptin" maxlength="24" autocomplete="nickname" value="${E(lsGet("twg-party-name")||"")}"></label>
       <button type="button" class="obgo btgo" data-bt="table">${E(bt("table"))}</button><small>${E(bt("shared"))}</small>${G.err?`<p class="pterr">${E(G.err)}</p>`:""}</div>
      <p class="btnote">${E(bt("typical"))} ${E(bt("noDrink"))}</p><div class="row"><button type="button" class="btn" data-bt="other">📷 ${E(bt("other"))}</button></div></section>`; }
  const B=btS(), mine=Object.keys(B.w).sort((a,b)=>B.w[a]<B.w[b]?1:-1).map(k=>BT().byKey(k)).filter(Boolean);
  const pickH=G.step==="pick"?(G.c.length?`<h3 class="bthow">${E(bt("isIt"))}</h3><div class="btlist">${G.c.map(btRow).join("")}</div>`:`<p class="btnone">${E(bt("noneRead"))}</p>`):"";
  return head+`<div class="bthero"><small>🍾 ${E(bt("title"))}</small><h2>${E(bt("hook"))}</h2><p>${E(bt("hookD"))}</p>
     <button type="button" class="obgo btgo" data-bt="shoot">📷 ${E(G.step==="pick"?bt("retake"):bt("shoot"))}</button><input id="bt-file" type="file" accept="image/*" capture="environment" hidden></div>
    ${G.photo&&G.step==="pick"?`<img class="btph sm" src="${G.photo}" alt="">`:""}${pickH}
    <label class="btsearch">${E(bt("orSearch"))}<input id="bt-q" type="search" class="ptin" autocomplete="off" placeholder="${E(bt("ph"))}" value="${E(G.q||"")}"></label><div id="bt-res" class="btlist" aria-live="polite">${btRes(G.q)||BTKEEP}</div>
    ${mine.length?`<h3 class="bthow">${E(bt("myDisc"))}</h3><p class="gpsub">${E(bt("discN",{n:mine.length,r:Object.keys(B.r).length,g:Object.keys(B.g).length}))}</p><div class="btlist">${mine.slice(0,12).map(btRow).join("")}</div>`:""}
    <p class="btnote">${E(bt("noDrink"))}</p></section>`; }
function btEndHTML(G){ const e=BT().byKey(G.bk), n=G.R.length;
  return `<section class="view gpv"><div class="card mtend btend">${gfree(G.score>=n-1?"n14":"n03",140)}<p class="btqn">🍾 ${E(bt("title"))} · ${E(e?e.name:"")}</p><h2>${E(bt(G.score>=n-1?"doneT":G.score*2>=n?"doneT2":"doneT3"))}</h2>
    ${G.noxp?`<p class="gpsub">${E(bt("noXP"))}</p>`:`<p class="btbig">+${G.xp} XP</p>`}<p>${E(bt(G.score===1?"doneN1":"doneN",{c:G.score,n}))}</p></div>
   <div class="card btbeat"><h3>${E(bt("beat"))}</h3><p>${E(bt("beatD"))}</p><div class="row"><button type="button" class="btn primary" data-bt="table2">👥 ${E(bt("table"))}</button><button type="button" class="btn" data-bt="share">🔗 ${E(bt("share"))}</button></div></div>
   <div class="row"><button type="button" class="btn" data-bt="other">📷 ${E(bt("other"))}</button><button type="button" class="btn" data-gp="quit">${E(tx("back"))}</button></div></section>`; }
function btSolo(){ const e=BT().byKey(GM&&GM.bk); if(!e) return; const lv=plv(), R=BT().build(e,lv,6).map(x=>({t:"mc",gm:"bottle",x})); R.forEach(prep);
  GM={k:"g_gp",g:"bottle",R,i:0,score:0,xp:0,fin:false,lv,bk:BT().key(e)}; view="g_gp"; render(); window.scrollTo(0,0); btTrack("solo",GM.bk); }
function btResize(file,max){ return new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>{ const im=new Image(); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)), cv=document.createElement("canvas");
  cv.width=Math.round(im.width*k); cv.height=Math.round(im.height*k); cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height); ok(cv.toDataURL("image/jpeg",.86)); }; im.onerror=no; im.src=r.result; }; r.onerror=no; r.readAsDataURL(file); }); }
async function btShot(file){ if(!file) return; let big="", small="";
  try{ big=await btResize(file,1600); small=await btResize(file,560); }catch(e){ return; }
  GM={k:"g_gp",g:"bottle",step:"read",c:[],q:"",photo:small,year:""}; render(); window.scrollTo(0,0);
  const rd=async o=>{ try{ const x=window.twgReadLabel?await window.twgReadLabel(big,o):null; return {r:x,c:x?BT().cands([x.name,x.raw,(x.lines||[]).join(" ")].join(" ")):[]}; }catch(e){ return {r:null,c:[]}; } };
  let a=await rd({sparse:true}); if(!a.c.length){ const b=await rd(); if(b.c.length||!a.r) a=b; else if(b.r&&b.r.year&&!(a.r&&a.r.year)) a.r.year=b.r.year; }
  const r=a.r, c=a.c; btTrack("scan",c.length?"hit":"miss");
  if(!(GM&&GM.g==="bottle"&&GM.step==="read")) return; GM={k:"g_gp",g:"bottle",step:"pick",c,q:"",photo:small,year:(r&&r.year)||""}; render(); window.scrollTo(0,0); }
async function btTable(){ const k=GM&&GM.bk, e=BT().byKey(k); if(!e) return; const el=document.getElementById("bt-name"); const nm=((el&&el.value)||lsGet("twg-party-name")||"").trim();
  if(!nm){ if(el) el.focus(); else btFound(e); return; } try{ lsSet("twg-party-name",nm); }catch(x){}
  const d=await ptCall("party_create",{p_name:nm,p_mode:"bottle:"+k,p_lv:plv(),p_nq:Math.max(4,btNQ(e))});
  if(!d){ view="g_gp"; GM={k:"g_gp",g:"bottle",step:"found",bk:k,year:"",photo:"",xp:0,newd:false,err:bt("netErr")}; render(); return; }
  PT.me={code:d.code,token:d.token,pid:d.pid,host:d.host}; ptSave(); PT.last=""; PT.paid=false; PT.st=null; GM={k:"g_gp",g:"party"}; view="g_gp";
  ptApply(await ptCall("party_state",{p_code:d.code})); ptPoll(); render(); window.scrollTo(0,0); btTrack("table",k); }
document.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("[data-bt]"); if(!b) return; e.preventDefault(); e.stopPropagation();
  const a=b.dataset.bt, v=b.dataset.v;
  if(a==="shoot"){ const f=document.getElementById("bt-file"); if(f){ f.value=""; f.click(); } return; }
  if(a==="pick"){ const w=BT()&&BT().byKey(v); if(w) btFound(w); return; }
  if(a==="solo"){ btSolo(); return; }
  if(a==="table"){ btTable(); return; }
  if(a==="table2"){ const k=GM&&GM.bk, w=BT().byKey(k); if(!w) return; if(lsGet("twg-party-name")){ GM={k:"g_gp",g:"bottle",step:"found",bk:k}; btTable(); } else btFound(w); return; }
  if(a==="share"){ const G=GM||{}, w=BT().byKey(G.bk), txt=bt("shareT",{c:G.score||0,n:G.R?G.R.length:0,w:w?w.name:""}), u=location.origin+"/app/"+(GPL()==="pl"?"?lang=pl":"")+"#go=play&mode=play&bottle="+(G.bk||"");
    btTrack("share",G.bk); try{ if(navigator.share){ await navigator.share({title:"The Wine Goat",text:txt,url:u}); return; } }catch(x){ return; }
    try{ await navigator.clipboard.writeText(txt+" "+u); b.textContent="✓ "+tx("chCopied"); }catch(x){} return; }
  if(a==="other"){ btOpen(); return; }
},true);
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="bt-file"){ btShot(e.target.files&&e.target.files[0]); } },true);
document.addEventListener("input",e=>{ if(e.target&&e.target.id==="bt-q"&&GM&&GM.g==="bottle"){ GM.q=e.target.value; const r=document.getElementById("bt-res"); if(r) r.innerHTML=btRes(GM.q)||BTKEEP; } },true);
/* a shared result (#bottle=KEY) opens that wine's challenge */
let BTP=""; try{ const m=/[#&]bottle=([a-z0-9-]{2,52})/i.exec(location.hash||""); if(m){ BTP=m[1].toLowerCase();
  /* go=play goes too: the router reads it a moment later and would cover the wine with the Goat Play home */
  try{ history.replaceState(null,"",location.pathname+location.search+(location.hash||"").replace(/[#&]bottle=[a-z0-9-]{2,52}/i,"").replace(/[#&]go=play\b/,"").replace(/^&/,"#")); }catch(x){}
  setTimeout(()=>{ try{ if(BTP) render(); }catch(x){} },120); } }catch(e){}
{ const _r4=render; render=function(){ try{ if(BTP&&BT()&&(view!=="start"||mode()==="play")){ const w=BT().byKey(BTP); BTP=""; if(w){ GM={k:"g_gp",g:"bottle",step:"scan",c:[],q:""}; view="g_gp"; setTimeout(()=>btFound(w),0); } } }catch(e){} return _r4.apply(this,arguments); }; }

/* ---------- Wine Goat Index: the level test (site: "Take the Wine Challenge") ends with one number out of 1000,
   a title, and the question "what is your wine ambition?" that sends the visitor to Goat Play or Goat Academy ---------- */
const IXT={k:["Il tuo Wine Goat Index","Votre Wine Goat Index","Your Wine Goat Index"],q:["Qual è il tuo obiettivo?","Quel est votre objectif ?","What is your wine ambition?"],
  p:["Imparare il vino giocando","Apprendre le vin en jouant","Learn wine through play"],a:["Preparare un esame WSET®","Préparer un examen WSET®","Prepare for a WSET® exam"],
  n:["Calcolato sulle tue risposte a questo test.","Calculé à partir de vos réponses à ce test.","Worked out from your answers in this test."]};
const IXL=[[0,"Wine Curious"],[150,"Grape Explorer"],[300,"Wine Enthusiast"],[450,"Terroir Hunter"],[600,"Cellar Master"],[750,"Wine Scholar"],[870,"Grand Cru Master"],[950,"The Wine GOAT"]];
function ixBox(r){ try{ if(!r) return ""; const p=r.k==="mix"?(r.n?r.c/r.n:0):(r.m?r.s/r.m:0), ix=Math.max(0,Math.min(1000,Math.round(p*1000)));
  let nm=IXL[0][1]; IXL.forEach(x=>{ if(ix>=x[0]) nm=x[1]; }); try{ lsSet("twg-index",String(ix)); }catch(x){}
  return `<div class="gpix"><small>${E(W(IXT.k))}</small><b>${ix}<i> / 1000</i></b><strong>${E(nm)}</strong><span>${E(W(IXT.n))}</span>
    <p>${E(W(IXT.q))}</p><div class="gpixb"><button type="button" class="btn" data-gp="goplay">🎮 ${E(W(IXT.p))}</button><button type="button" class="btn primary" data-gp="academy">🎓 ${E(W(IXT.a))}</button></div></div>`; }catch(e){ return ""; } }
try{ if(typeof lvResHTML==="function"){ const _r=lvResHTML; lvResHTML=function(r){ let h=_r.apply(this,arguments); if(!h) return h; const b=ixBox(r); if(!b) return h;
  return h.indexOf('<div class="fcbox">')>=0?h.replace('<div class="fcbox">',b+'<div class="fcbox">'):h.replace(/<p class="aslvlp">/,b+'<p class="aslvlp">'); }; } }catch(e){}

/* ---------- styles ---------- */
try{ const st=document.createElement("style"); st.textContent=`
[data-theme="dark"] #q-next,[data-theme="dark"] #m-next,[data-theme="dark"] #mk-next{background:#b52d5b!important;border-color:#b52d5b!important;color:#fff!important;box-shadow:0 10px 22px -10px rgba(181,45,91,.9)!important;opacity:1!important}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #q-next,:root:not([data-theme="light"]) #m-next,:root:not([data-theme="light"]) #mk-next{background:#b52d5b!important;border-color:#b52d5b!important;color:#fff!important;box-shadow:0 10px 22px -10px rgba(181,45,91,.9)!important;opacity:1!important}}
.gpsoc{margin:18px 0;padding:16px;border-radius:20px;background:var(--card,#fff);border:1px solid var(--line,#eadfd3)}.gpsocb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.gpsocm{width:100%}
.gpbadge{display:inline-block;min-width:20px;padding:1px 7px;border-radius:999px;background:#b52d5b;color:#fff;font-size:12px;vertical-align:middle}
.gptabs{display:flex;gap:6px;margin:6px 0 10px}.gptabs button{flex:1;padding:9px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:inherit;font-weight:700}.gptabs button[aria-pressed=true]{background:#8c1d40;color:#fff;border-color:#8c1d40}
.gpq{width:100%;box-sizing:border-box;padding:11px 14px;border-radius:12px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:inherit;font:inherit;margin-bottom:10px}
.gppl,.gpch{list-style:none;margin:0;padding:0;display:grid;gap:8px}.gppl button{display:flex;align-items:center;gap:10px;width:100%;padding:8px 12px;border-radius:14px;border:1px solid var(--line,#eadfd3);background:var(--card,#fff);color:inherit;text-align:start;font:inherit}
.gppl li.me button{border-color:#d4a23a;box-shadow:0 0 0 2px rgba(212,162,58,.25)}.gpr{width:26px;text-align:center;font-weight:800}.gpn{flex:1;min-width:0;display:flex;flex-direction:column}.gpn b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gpn small{opacity:.7}.gpx{white-space:nowrap}
.gpch li{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;border:1px solid var(--line,#eadfd3);background:var(--card,#fff)}
.gppc{text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 0}.gph2h{margin:6px 0}.gpvs{display:flex;align-items:center;justify-content:center;gap:14px}.gpvs b{font:800 36px/1 Fraunces,Georgia,serif}
.gpix{margin:16px 0;padding:20px 18px;border-radius:22px;background:linear-gradient(180deg,#8f2146,#6c1532);color:#fff;text-align:center;display:flex;flex-direction:column;gap:4px}
.gpix small{font:800 12px/1.2 inherit;letter-spacing:.1em;text-transform:uppercase;color:#f3d58c}
.gpix b{font:800 58px/1 Fraunces,Georgia,serif}.gpix b i{font:600 18px/1 inherit;font-style:normal;opacity:.75}
.gpix strong{font:800 20px/1.2 Fraunces,Georgia,serif;color:#f3d58c}.gpix span{font-size:13px;opacity:.8}
.gpix p{margin:14px 0 8px;font:800 19px/1.2 Fraunces,Georgia,serif}
.gpixb{display:grid;gap:8px}.gpixb .btn{width:100%;background:#fff;color:#6c1532;border:0}.gpixb .btn.primary{background:#f3d58c;color:#3e0f22}
body.gpmode .tabs,body.gpmode .bellb,body.gpmode .dkWalk,body.gpmode .appwalk,body.gpmode .lvsw{display:none!important}
body.gpmode #main{padding-bottom:24px}
.gpbridge small{display:block;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:#8c1d40;margin-bottom:4px}
.gpset{font:inherit;display:block;margin:6px auto 18px;background:none;border:0;color:var(--muted,#6b5a5e);font-weight:700;cursor:pointer;padding:10px}
body.gpon .scanfab,body.gpon .dkWalk,body.gpon .appwalk{display:none!important}
.gpdiff{display:flex;flex-direction:column;gap:6px;margin:-2px 0 2px}.gpdl{font-weight:800;font-size:.86rem;color:var(--muted,#7d6a70)}
.gpdseg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:4px;border-radius:16px;background:var(--sunk,#f4ece3);border:1px solid var(--line,#e8dccf)}
.gpdb{font:inherit;font-weight:800;font-size:.92rem;border:0;border-radius:12px;padding:9px 6px;background:transparent;color:var(--fg,#3a2a2f);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:background .15s,box-shadow .15s}
.gpdb.on{background:linear-gradient(160deg,#8c1d40,#5f1129);color:#fff3e6;box-shadow:0 6px 14px -8px rgba(95,17,41,.7)}
.gpdb:focus-visible{outline:3px solid #d4a23a;outline-offset:2px}.gpdiff small{color:var(--muted,#7d6a70);font-weight:600;font-size:.82rem}
.gpstreak{margin:14px 0 0;display:flex;gap:14px;align-items:center;padding:14px 16px;border-radius:22px;background:linear-gradient(135deg,#fff3d6,#ffe1c2);color:#5a2a00}
.gpstreak.done{background:linear-gradient(135deg,#e6f4e7,#d6efd9);color:#174a1d}
.gpsn{display:flex;flex-direction:column;align-items:center;min-width:78px}.gpfire{font-size:1.6rem;line-height:1}.gpsn b{font-size:2.3rem;line-height:1;font-weight:900}.gpsn small{font-size:.7rem;font-weight:800;text-align:center;line-height:1.15}
.gpsr{flex:1;min-width:0}.gpsr p{margin:6px 0 4px;font-weight:700;font-size:.95rem;line-height:1.3}
.gpdots{display:flex;gap:5px}.gpdots span{flex:1;max-width:34px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-size:.7rem;font-weight:800;background:rgba(255,255,255,.65);color:inherit;text-transform:uppercase}
.gpdots span.on{background:#e8590c;color:#fff}.gpstreak.done .gpdots span.on{background:#2e7d32}.gpdots span.td{outline:2px solid currentColor;outline-offset:1px}
.gprem{font-size:.82rem;font-weight:700}.gprem.btnl{font:inherit;font-size:.85rem;font-weight:800;background:none;border:0;padding:4px 0;color:inherit;text-decoration:underline;cursor:pointer}
.gplg{margin:18px 0 4px;padding:16px 18px;border-radius:22px;background:var(--surface,#fff);border:2px solid var(--line,#eadfd4)}.gplgh{display:flex;flex-direction:column;gap:2px;margin-bottom:8px}.gplgh b{font-size:1.05rem}.gplgh small{color:var(--muted,#6b5a5e)}.gplg p{margin:6px 0 10px;color:var(--muted,#6b5a5e)}
.lglist{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:6px}.lglist li{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--sunk,#f4ebe1)}
.lglist li.me{outline:2px solid #8c1d40}.lgr{min-width:28px;text-align:center;font-weight:800}.lgn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}.lgn em{font-style:normal;color:var(--muted,#6b5a5e);font-weight:600}.lgs{font-size:.85rem;white-space:nowrap}.lglist b{white-space:nowrap}
html body .gpshare{margin:4px 0 10px}
:root[data-theme="dark"] .gpstreak{background:linear-gradient(135deg,#4a3410,#51290f);color:#ffe2b8}:root[data-theme="dark"] .gpstreak.done{background:linear-gradient(135deg,#1d3a22,#17401f);color:#cdeed1}:root[data-theme="dark"] .gpdots span{background:rgba(255,255,255,.14)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .gpstreak{background:linear-gradient(135deg,#4a3410,#51290f);color:#ffe2b8}:root:not([data-theme="light"]) .gpstreak.done{background:linear-gradient(135deg,#1d3a22,#17401f);color:#cdeed1}:root:not([data-theme="light"]) .gpdots span{background:rgba(255,255,255,.14)}}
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
 .ptv .pthero{text-align:center;margin:6px 0 14px}.pthero span{font-size:2.2rem}.pthero h2{margin:.2em 0;font-family:Fraunces,Georgia,serif}.pthero p{margin:0;opacity:.8;font-style:italic}
.ptcard{display:flex;flex-direction:column;gap:10px;margin:0 0 14px;padding:18px}.ptcard h3{margin:0}.ptcard label{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:.9rem}
.ptin{font:inherit;font-size:1.05rem;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line,#e2d6cb);background:var(--bg,#fff);color:inherit}.ptcode{text-transform:uppercase;letter-spacing:.3em;font-weight:800;font-size:1.4rem;text-align:center}
.ptlab{margin:6px 0 0;font-weight:700;font-size:.85rem;opacity:.8}.ptchips{display:flex;flex-wrap:wrap;gap:8px}
.ptchip{font:inherit;font-size:.88rem;padding:8px 12px;border-radius:999px;border:1.5px solid var(--line,#e2d6cb);background:transparent;color:inherit;cursor:pointer}.ptchip.on{border-color:#8c1d40;background:rgba(140,29,64,.1);font-weight:700}
.ptsober{font-size:.8rem;opacity:.75;text-align:center;margin:6px 0 14px}.pterr{color:#b3261e;font-weight:600}
.ptlobby{text-align:center;padding:18px;margin:0 0 14px}.ptbig{font:800 2.6rem/1 Fraunces,Georgia,serif;letter-spacing:.18em;margin:4px 0 10px;color:#8c1d40}
.ptqr{width:190px;height:190px;margin:0 auto 10px;background:#fff;border-radius:12px;padding:6px}.ptqr svg{width:100%;height:100%}.ptinv{font-size:.88rem;opacity:.85}
.ptpl{list-style:none;margin:6px 0 14px;padding:0;display:flex;flex-direction:column;gap:6px}.ptpl li{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:var(--card,#fff);border:1.5px solid var(--line,#eadfd4)}
.ptpl li.me{border-color:#8c1d40}.ptr{width:26px;text-align:center}.ptn{flex:1}.ptn em{font-style:normal;opacity:.6;font-size:.85em}.pta{font-weight:700;font-size:.9rem}.ptpl b{min-width:40px;text-align:right}
.ptgo{width:100%;margin:6px 0 12px}.ptwait{text-align:center;opacity:.85;margin:10px 0}.ptqn{margin:0 0 6px;font-weight:700;opacity:.75}.ptwin{font-weight:700;font-size:1.1rem}
.ptclues{margin:6px 0 14px;padding-left:1.2em;display:flex;flex-direction:column;gap:6px}.gpopt.pick{border-color:#8c1d40;background:rgba(140,29,64,.08)}
.gpcombo{font-weight:800;margin-right:6px;color:#c2410c;animation:gppop .35s ease}.gpcombo.hot{color:#dc2626;text-shadow:0 0 8px rgba(255,120,0,.45)}
.gpxpg{margin:8px 0 0;text-align:center;font-weight:800;color:#8c1d40;animation:gppop .35s ease}
@keyframes gppop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
.gpstars{display:flex;justify-content:center;gap:8px;margin:6px 0 4px;font-size:2.4rem;line-height:1}.gpstars span{color:#d9cfc5;transform:scale(.6);animation:gpstar .45s forwards}.gpstars span.on{color:#e0a526}
@keyframes gpstar{to{transform:scale(1)}}.gplvb .gpst0{display:inline;font-size:inherit;grid-row:auto;color:#d9cfc5}.gplvb .gpst{display:inline;background:none;height:auto;width:auto;font-style:normal;color:#e0a526;font-size:.9rem;letter-spacing:1px}
.gprec{margin:4px 0 8px;font-weight:800;font-size:1.05rem;text-align:center}
.gpchest{display:flex;gap:12px;align-items:center;margin:10px 0;padding:12px 14px;border-radius:16px;background:rgba(224,165,38,.12);text-align:left}.gpchest span{font-size:1.8rem}.gpchest div{flex:1;display:flex;flex-direction:column;gap:3px}
.gpchest small{opacity:.85}.gpchest i{display:block;height:6px;border-radius:9px;background:rgba(0,0,0,.08);position:relative;overflow:hidden}.gpchest i:after{content:"";position:absolute;inset:0;width:calc(var(--p)*100%);background:#e0a526;border-radius:9px}
.gpchest.open{background:rgba(140,29,64,.1);animation:gppop .5s ease}
.gprev{margin:10px 0;text-align:left}.gprev summary{cursor:pointer;font-weight:700}.gprev ol{margin:8px 0 0;padding-left:1.2em;display:flex;flex-direction:column;gap:8px}.gprev li span{display:block;font-size:.9rem;opacity:.85}.gprev li b{font-size:.9rem;color:#1f7a3a}
.gplvl{display:flex;flex-direction:column;gap:10px;margin:6px 0 16px}
button.gplvb{display:grid!important;grid-template-columns:44px 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;height:auto!important;min-height:84px;max-height:none!important;overflow:visible!important;white-space:normal;line-height:1.3;padding:16px 18px;border-radius:20px;border:2px solid var(--line,#eadfd4);background:var(--card,#fff);color:inherit;font:inherit;cursor:pointer}
button.gplvb span{grid-row:1/3;font-size:1.9rem;text-align:center}button.gplvb b{font-size:1.1rem}button.gplvb small{opacity:.75}
.gplvb.l1{border-color:#9cc59a}.gplvb.l2{border-color:#c99aa9}.gplvb.l3{border-color:#d9b25a}.gplvb.cur{box-shadow:0 0 0 3px rgba(140,29,64,.18)}
.gplvc{font-size:1.05rem;margin-right:6px}.gplvtag{margin:4px 0 10px;font-weight:700;text-align:center}
.gplab{margin:6px auto 16px;max-width:320px;padding:22px 18px;border-radius:6px;background:#fbf6ec;color:#2b1a14;border:1px solid #d9c9a8;box-shadow:0 14px 30px -18px rgba(40,20,10,.55);text-align:center;font-family:Fraunces,Georgia,serif;display:flex;flex-direction:column;gap:6px}
.gplab span{display:block;font-size:.86rem;letter-spacing:.02em}.gplab .l0{font-style:italic;font-size:.95rem}.gplab .l1{font-weight:800;font-size:1.45rem;letter-spacing:.06em;color:#6d1530}
.gpsm{font-size:.78rem!important;opacity:.75}
.gpnote{display:flex;gap:12px;align-items:flex-start;margin:4px 0 14px;padding:16px 18px;border-radius:18px;background:var(--card,#fff);border:1.5px solid var(--line,#eadfd4)}.gpnote span{font-size:1.6rem;line-height:1}.gpnote p{margin:0;font-size:1.05rem;line-height:1.45;font-style:italic}
.gpreg{font-weight:700}.gppn{margin:0 0 12px;font-weight:700;color:var(--accent,#8c1d40)}
.gppass{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:16px}
.gpstamp{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:16px 10px;border-radius:18px;border:2px dashed var(--line,#d8c8bb);background:transparent;color:inherit;font:inherit;cursor:pointer}
.gpstamp span{font-size:1.7rem}.gpstamp b{font-size:.95rem}.gpstamp.on{border-style:solid;border-color:#8c1d40;background:rgba(140,29,64,.07)}.gpstamp i{position:absolute;top:6px;right:10px;font-style:normal;color:#8c1d40;font-weight:800}
.gpstamp.big{margin:8px auto 12px;max-width:200px;border-style:solid;border-color:#8c1d40;transform:rotate(-4deg);cursor:default}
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

.bthome{margin:14px 0 4px;display:flex;flex-direction:column;gap:12px;padding:18px 18px 16px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#7a1534 0%,#5c1f4f 70%,#3d2152 100%);box-shadow:0 16px 32px -22px rgba(60,10,40,.85)}
.bthome small{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:#f3cf7a}.bthome h2{margin:4px 0 4px;color:#fff;font-size:clamp(1.35rem,5.6vw,1.7rem);line-height:1.1}.bthome p{margin:0;color:#f6e6ec;font-size:.95rem}
html body .obgo.btgo{width:100%!important;min-height:52px!important;font-size:1.05rem!important;background:linear-gradient(180deg,#f6dc95,#e9c46a)!important;color:#5a1430!important;border:0!important}
.btv .bthero{text-align:center;padding:20px 18px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#7a1534 0%,#5c1f4f 70%,#3d2152 100%);margin:0 0 14px}
.btv .bthero small{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:#f3cf7a}.btv .bthero h2{color:#fff;margin:6px 0 6px;font-size:clamp(1.4rem,6vw,1.8rem)}.btv .bthero p{color:#f6e6ec;margin:0 0 14px}
.btspin{display:inline-block;font-size:2.6rem;animation:btw 1.1s ease-in-out infinite}@keyframes btw{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@media (prefers-reduced-motion:reduce){.btspin{animation:none}}
.btph{display:block;max-width:100%;max-height:300px;margin:0 auto 12px;border-radius:16px;object-fit:contain;box-shadow:0 10px 24px -16px rgba(40,10,20,.6)}.btph.sm{max-height:150px}
.btsearch{display:flex;flex-direction:column;gap:6px;margin:14px 0 8px;font-weight:700;font-size:.95rem}
.btlist{display:flex;flex-direction:column;gap:8px;margin:6px 0 12px}
.btrow{font:inherit;color:inherit;text-align:left;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:var(--card,#fff);border:1.5px solid var(--line,#eadfd4);cursor:pointer}
.btrow:focus-visible{outline:3px solid #d9a441;outline-offset:2px}.btri{font-size:1.4rem;width:1.8rem;text-align:center}.btrt{display:flex;flex-direction:column;gap:2px}.btrt small{color:var(--muted,#6b5a5e)}
.btnone{margin:8px 2px;color:var(--muted,#6b5a5e)}.btnote{margin:14px 2px;font-size:.85rem;color:var(--muted,#6b5a5e)}
.btfound{text-align:center;padding:18px 16px}.btglass{font-size:3.2rem;margin:4px 0 6px}.btnew{margin:4px 0 2px;font-weight:800;color:#2e7d32}.btnew.old{color:var(--muted,#6b5a5e)}
.btname{margin:2px 0 4px;font:800 clamp(1.6rem,7vw,2.1rem)/1.1 Fraunces,Georgia,serif;color:#8c1d40}.btwhere{margin:0;font-size:1.02rem}.btgr{margin:6px 0 0;color:var(--muted,#6b5a5e)}.btyr{margin:6px 0 0;font-size:.88rem;color:var(--muted,#6b5a5e)}
.btxp{margin:10px 0 0;font-weight:800;color:var(--gold-d,#a67c1b);font-size:1.1rem}.bthow{margin:16px 2px 2px;font-size:1.2rem}
.btcta{font:inherit;color:inherit;width:100%;display:flex;align-items:center;gap:12px;text-align:left;padding:14px 16px;margin:12px 0;border-radius:18px;background:var(--card,#fff);border:2px solid #e7c873;cursor:pointer}
.btcta:focus-visible{outline:3px solid #d9a441;outline-offset:2px}.btci{font-size:1.5rem}.btct{display:flex;flex-direction:column;flex:1}.btct b{font-size:1.1rem;color:#8c1d40}.btct small{color:var(--muted,#6b5a5e)}.btcg{font-size:1.6rem;color:#8c1d40}
.bttog{padding:16px;margin:0 0 12px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#7a1534,#4a1f45);display:flex;flex-direction:column;gap:8px;box-shadow:0 14px 28px -20px rgba(60,10,40,.8)}.bttog b{font-size:1.15rem}.bttog p{margin:0;color:#f6e6ec}.bttog small{color:#f3cf7a;text-align:center}
.btlab{display:flex;flex-direction:column;gap:4px;font-size:.88rem;color:#f6e6ec}.bttog .ptin{color:#2a1a1f}
.btqn{margin:0 0 4px;font-weight:800;letter-spacing:.04em;font-size:.8rem;text-transform:uppercase;color:var(--gold-d,#a67c1b)}
.btlobby{text-align:center;margin:4px 0 12px}.btlobby small{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem;color:var(--gold-d,#a67c1b)}.btlobby h2{margin:4px 0;font:800 clamp(1.5rem,6.4vw,1.9rem)/1.1 Fraunces,Georgia,serif;color:#8c1d40}.btlobby p{margin:0;color:var(--muted,#6b5a5e)}
.btbonus{margin:-4px 2px 12px;padding:10px 14px;border-radius:14px;background:#f8edd2;color:#6a4a12;font-weight:700;font-size:.92rem}
.btbig{font:800 2.2rem/1 Fraunces,Georgia,serif;color:#8c1d40;margin:6px 0}.btbeat{padding:16px}.btbeat h3{margin:0 0 4px;color:#8c1d40}.btbeat p{margin:0 0 10px}
`; document.head.appendChild(st); }catch(e){}

/* a play-mode visitor who lands on Today for the first time in a session goes to Goat Play */
try{ if(mode()==="play"){ setTimeout(()=>{ try{ if(!playOK(view)) go("play"); }catch(e){} },150); } }catch(e){}
try{ render(); }catch(e){}
})();
