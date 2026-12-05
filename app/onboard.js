/* The Wine Goat — "Take the Challenge" (v1, Dec 2026).
   What follows the site's main button (#go=lvquick): one question, "What's your wine goal?", two cards.
   · Goat Play ("I'm curious about wine"): straight into the first Wine Detective mission (detective.js): no questionnaire,
     no account, no level to declare; the account is offered only on the reward screen.
   · Goat Academy ("I'm preparing for a WSET® exam"): which exam (Level 1, 2, 3, Diploma unit, Spirits level) → 20 questions
     from that qualification only (the existing banks, spread over its chapters) → free results (score, competence by topic,
     strengths, topics to improve, recommendations, a preview of the plan, never a promise or an official prediction) →
     "Create my personalised study plan" → account → the plan builder (the existing onboarding) → the Academy Premium offer.
   A link that already names the level (#go=lvquick&lvl=3, the level pages of the site) opens that level's assessment directly.
   Analytics (anonymous, supabase/stats.sql): "onb" events for every screen and choice, "return" at day 1 / 7 / 30,
   "buy_click" and "buy_paid" in the app. Runs after the main script, goatplay.js and onboard-i18n.js. */
(function(){
"use strict";
if(typeof render!=="function") return;
const D=window.TWG_ONB||{en:{}};
const OL=()=>(typeof lang==="string"&&D[lang])?lang:"en";
const o=k=>{ const v=(D[OL()]||{})[k]; return v!=null?v:(D.en[k]!=null?D.en[k]:k); };
const E=s=>esc(String(s));
const track=(e,x)=>{ try{ if(window.twgTrack) window.twgTrack(e,x); }catch(_){} };
const hold=on=>{ try{ document.documentElement.classList.toggle("twg-hold",!!on); }catch(e){} };
const RM=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };

/* ---------- analytics: first experience, returns, Premium ---------- */
function markFirst(path){ try{ if(!lsGet("twg-first")) lsSet("twg-first",String(Date.now())); lsSet("twg-path",path); }catch(e){} }
(function(){ try{ const f=+(lsGet("twg-first")||0); if(!f) return; const day=ms=>{ const d=new Date(ms); d.setHours(0,0,0,0); return d.getTime(); };
  const n=Math.round((day(Date.now())-day(f))/864e5); let seen={}; try{ seen=JSON.parse(lsGet("twg-ret")||"{}")||{}; }catch(e){}
  const p=lsGet("twg-path")||"x"; [[1,"d1"],[7,"d7"],[30,"d30"]].forEach(([d,x])=>{ if(n===d&&!seen[x]){ seen[x]=1; track("return",x+"_"+p); } }); lsSet("twg-ret",JSON.stringify(seen)); }catch(e){} })();
try{ if(/[#&]paid/.test(location.hash||"")) track("buy_paid",lsGet("twg-path")||"app"); }catch(e){}
window.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-buy]"); if(b) track("buy_click",(typeof OB!=="undefined"&&OB&&OB.fromDiag)?"onb":"app"); },true);

/* ---------- levels ---------- */
const LV=()=>lsGet("twg-level")||"3";
const LVL=[["1","1","l1"],["2","2","l2"],["3","3","l3"],["4","D","l4"],["s","S","ls"]];
const UNITS=["D1","D2","D3","D4","D5","D6"];
const written=lv=>lv==="3"||lv==="4";
function lvName(d){ if(!d) return ""; if(d.lv==="4") return o("l4")+(d.unit?" · "+d.unit:""); if(d.lv==="s1") return o("sp1"); if(d.lv==="s2") return o("sp2"); return o("l"+d.lv); }
function lvShort(d){ if(!d) return ""; if(d.lv==="4") return "Diploma"+(d.unit?" "+d.unit:""); if(/^s[12]$/.test(d.lv)) return o(d.lv==="s1"?"sp1":"sp2").replace(" — "," "); return o("l"+d.lv).split(" — ")[0]; }
const acadLv=()=>{ const a=lsGet("twg-acad-lvl"); if(a) return a; return lsGet("twg-mode")==="exam"||Object.keys((typeof P!=="undefined"&&P&&P.q)||{}).length?LV():""; };

/* ---------- the screens ---------- */
const AC={s:"lvl"};
const ICP=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="22" rx="11" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 20v10M10 25h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="22" r="2.4" fill="currentColor"/><circle cx="36" cy="27" r="2.4" fill="currentColor"/></svg>`;
const ICA=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 18 24 9l20 9-20 9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M12 22v9c0 3 5.5 6 12 6s12-3 12-6v-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M44 18v11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
const CHEV=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHK=`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor" opacity=".16"/><path d="M6 10.4l2.6 2.6L14.2 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* the goal screen in motion (owner: "goats, bubbles, glasses that clink, effects on the cards"): champagne bubbles rise
   behind the page, two goats clink their glasses above the title, bubbles fizz inside Goat Play, sparkles twinkle on Goat
   Academy. Pure CSS (transform and opacity only); "reduce motion" keeps a still picture. */
const CINW={it:"Cin cin!",en:"Cheers!",fr:"Santé !",es:"¡Salud!","es-ar":"¡Salud!",de:"Prost!",nl:"Proost!",el:"Γεια μας!",ja:"乾杯！",ko:"건배!","zh-hant":"乾杯！",pt:"Saúde!",tr:"Şerefe!",th:"ชนแก้ว!",pl:"Na zdrowie!"};
function cinHTML(){ const w=CINW[OL()]||CINW.en, sp=[0,45,90,135,180,225,270,315].map(r=>`<u style="--r:${r}deg"></u>`).join("");
  return `<div class="ocin" aria-hidden="true"><span class="ocg l"><img src="${gsrc("dance")}" alt=""></span><span class="ocg r"><img src="${gsrc("g01")}" alt=""></span><span class="ocx"><i class="ocs">${sp}</i><b>${E(w)}</b></span></div>`; }
function bubHTML(n,cls,top){ let h="";
  for(let i=0;i<n;i++){ const r=k=>(((i+1)*9301+k*49297)%233280)/233280, d=(top?3.2:7)+r(3)*(top?2.6:8);
    h+=`<i style="--x:${((i*37)%96+r(1)*4).toFixed(1)}%;--s:${3+Math.round(r(2)*(top?6:7))}px;--d:${d.toFixed(1)}s;--dl:${(-r(4)*d).toFixed(1)}s;--w:${(5+r(5)*(top?6:16)).toFixed(0)}px"><b></b></i>`; }
  return `<span class="${cls}" aria-hidden="true">${h}</span>`; }
function goalHTML(){ const aL=o("aL"), cut=aL.indexOf(" · "), aB=cut>0?aL.slice(0,cut):aL, aV=cut>0?aL.slice(cut+3):"";
  return `<section class="view onb ogoal">${bubHTML(18,"obubs")}<div class="ogh">${cinHTML()}<h1>${E(o("gT"))}</h1><p>${E(o("gS"))}</p></div>
   <div class="ocards">
   <button type="button" class="ocard oplay" data-onb="play">${bubHTML(8,"ocb",1)}<span class="oic">${ICP}</span><span class="otx"><b>${E(o("pT"))}</b><span class="od">${E(o("pD"))}</span><span class="otag"><i>${E(o("pL"))}</i></span></span><span class="och">${CHEV}</span></button>
   <button type="button" class="ocard oacad" data-onb="acad"><span class="osp" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="oic">${ICA}</span><span class="otx"><b>${E(o("aT"))}</b><span class="od">${E(o("aD"))}</span><span class="otag"><i>${E(aB)}</i>${aV?`<em>${E(aV)}</em>`:""}</span></span><span class="och">${CHEV}</span></button>
   </div>
   <ul class="ofoot">${o("foot").split(" · ").map(f=>`<li>${CHK}<span>${E(f)}</span></li>`).join("")}</ul></section>`; }
function acadHTML(){ const cur=acadLv(), step=AC.s==="lvl"?1:2;
  const row=(attr,badge,label,on)=>`<button type="button" class="orow${on?" on":""}" ${attr}><span class="obadge">${E(badge)}</span><span class="ort"><b>${E(label)}</b>${on?`<small>${E(o("cur"))}</small>`:""}</span><span class="och">${CHEV}</span></button>`;
  let q, list;
  if(AC.s==="d4"){ q=o("unitQ"); const have=window.TWG_D4?UNITS.filter(u=>window.TWG_D4[u]&&(window.TWG_D4[u].bank||[]).length):UNITS;
    list=have.map(u=>row(`data-onblv="4" data-onbu="${u}"`,u,o(u).replace(/^D\d\s*·\s*/,""),cur==="4"&&lsGet("twg-d4-unit")===u)).join(""); }
  else if(AC.s==="sp"){ q=o("spQ"); list=[["s1","1","sp1"],["s2","2","sp2"]].map(([v,b,k])=>row(`data-onblv="${v}"`,b,o(k),cur===v)).join(""); }
  else { q=o("lvQ"); list=LVL.map(([v,b,k])=>row(v==="4"?`data-onbs="d4"`:v==="s"?`data-onbs="sp"`:`data-onblv="${v}"`,b,o(k),v==="s"?/^s[12]$/.test(cur):cur===v)).join(""); }
  return `<section class="view onb oacadv"><div class="otop"><button type="button" class="oback" data-onb="back" aria-label="${E(o("back"))}">←</button><div class="obar" role="progressbar" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${step}"><i style="width:${step*25}%"></i></div></div>
   <div class="osay">${gfree("n07",84)}<div class="obub">${E(q)}</div></div><p class="onote">${E(o("lvN"))}</p><div class="olist">${list}</div></section>`; }

/* ---------- after the Goat Play card: "what are you most curious about?" (owner: wine, spirits, sake, beer or all of
   them; changeable later in Settings). One tap answers and opens that world's first mission. ---------- */
const TPS=[["wine","🍷","tW","tWd"],["spirits","🥃","tS","tSd"],["sake","🍶","tK","tKd"],["beer","🍺","tB","tBd"],["all","✨","tA","tAd"]];
const ALLT=["wine","spirits","sake","beer"];
function myTopics(){ try{ const a=JSON.parse(lsGet("twg-topics")||"null"); if(Array.isArray(a)){ const b=a.filter(t=>ALLT.indexOf(t)>=0); if(b.length) return b; } }catch(e){} return ["wine"]; }
function setTopics(a){ try{ lsSet("twg-topics",JSON.stringify(a)); }catch(e){} try{ if(window.twgGP&&window.twgGP.save) window.twgGP.save(); }catch(e){} }
function topicHTML(){
  return `<section class="view onb oacadv otopic">${bubHTML(12,"obubs")}<div class="otop"><button type="button" class="oback" data-onb="back" aria-label="${E(o("back"))}">←</button><div class="obar" role="progressbar" aria-valuemin="0" aria-valuemax="2" aria-valuenow="1"><i style="width:50%"></i></div></div>
   <div class="osay">${gfree("n04",84)}<div class="obub">${E(o("tpQ"))}</div></div><p class="onote">${E(o("tpN"))}</p>
   <div class="olist">${TPS.map(([v,ic,t,d],i)=>`<button type="button" class="orow otp" data-onbt="${v}" style="--i:${i}"><span class="obadge otpi" aria-hidden="true">${ic}</span><span class="ort"><b>${E(o(t))}</b><span class="otpd">${E(o(d))}</span></span><span class="och">${CHEV}</span></button>`).join("")}</div></section>`; }
function pickTopic(v){ setTopics(v==="all"?ALLT.slice():[v]); track("onb","topic_"+v);
  try{ const cur=lsGet("twg-level"); if(cur&&lsGet("twg-mode")!=="play") lsSet("twg-acad-lvl",cur); lsSet("twg-mode","play"); lsSet("wset3-onb","1"); }catch(e){}
  if(window.twgWD) window.twgWD.start(window.twgWD.firstFor?window.twgWD.firstFor(v):1,true); else go("play"); }

/* ---------- Settings: the path (Goat Play, Goat Academy or both) and the interests, changeable any time ---------- */
const pathNow=()=>lsGet("twg-mode")==="play"?"play":(lsGet("twg-route")==="acad"?"acad":"both");
function prefHTML(){ const cur=pathNow(), my=myTopics();
  const P=[["play","🎮","pPlay","pPlayD"],["acad","🎓","pAcad","pAcadD"],["both","✨","pBoth","pBothD"]];
  return `<div class="setrow oprefs"><b>${E(o("sPath"))}</b><div class="opath" role="radiogroup" aria-label="${E(o("sPath"))}">${P.map(([v,ic,t,d])=>`<button type="button" role="radio" aria-checked="${cur===v}" class="opb${cur===v?" on":""}" data-onbp="${v}"><span class="opi" aria-hidden="true">${ic}</span><b>${E(o(t))}</b><small>${E(o(d))}</small></button>`).join("")}</div><span class="muted">${E(o("sPathD"))}</span></div>
   <div class="setrow oprefs"><b>${E(o("sInt"))}</b><div class="otps">${TPS.slice(0,4).map(([v,ic,t])=>{ const on=my.indexOf(v)>=0; return `<button type="button" class="otpc${on?" on":""}" aria-pressed="${on}" data-onbi="${v}"><span aria-hidden="true">${ic}</span>${E(o(t))}</button>`; }).join("")}</div><span class="muted">${E(o("sIntD"))}</span></div>`; }
{ const _rset=renderSettings; renderSettings=function(){ let h=_rset.apply(this,arguments); try{ const i=h.indexOf('<div class="setrow">'); if(i>0) h=h.slice(0,i)+prefHTML()+h.slice(i); }catch(e){} return h; }; }
function setPath(v){ const cur=pathNow(); if(v===cur) return; track("onb","path_"+v);
  if(v==="play"){ try{ lsSet("twg-route","play"); }catch(e){} if(window.twgGP&&window.twgGP.goPlay) window.twgGP.goPlay(); else go("play"); return; }
  try{ lsSet("twg-route",v); }catch(e){}
  if(cur!=="play"){ render(); return; }   // Academy ↔ both: only the Games tab changes
  const lv=lsGet("twg-acad-lvl");
  if(!lv){ AC.s="lvl"; show("acad"); return; }   // never set up: choose the exam first
  try{ lsSet("twg-mode","exam"); }catch(e){}
  if(lsGet("twg-level")!==lv){ try{ lsSet("twg-level",lv); }catch(e){} location.hash="#go=home"; location.reload(); return; }
  go("home"); window.scrollTo(0,0); }
const acadOnly=()=>lsGet("twg-mode")!=="play"&&lsGet("twg-route")==="acad";

/* ---------- the assessment ---------- */
const DG=()=>!!(typeof LVS!=="undefined"&&LVS&&LVS.diag&&typeof quiz!=="undefined"&&quiz);
function runDiag(lv,unit){ let pool=BANK.slice();
  if(lv==="4"&&unit){ const g=GROUPS.find(G=>G.k===unit); if(g) pool=BANK.filter(b=>g.c.indexOf(b.c)>=0); }
  const ids=lvSpread(pool.map(b=>b.id),Math.min(20,pool.length),id=>{ const b=BY[id]; return b?b.c:""; }).sort((a,b)=>(BY[a]&&BY[a].h?1:0)-(BY[b]&&BY[b].h?1:0));   // base questions first, advanced ones last
  hold(false); if(!ids.length){ go("home"); return; }
  try{ OB=null; GM=null; }catch(e){}
  LVS={k:"mix",quick:true,diag:{lv,unit:unit||"",t0:Date.now(),seen:{}}}; view="home";
  track("onb","diag_start"); startQuiz(ids,"practice",[]); }
function wantDiag(lv,unit){ track("onb","lvl_"+(lv==="4"?(unit||"d").toLowerCase():lv));
  try{ lsSet("twg-mode","exam"); lsSet("wset3-onb","1"); lsSet("twg-acad-lvl",lv); if(unit) lsSet("twg-d4-unit",unit); }catch(e){}
  if(LV()!==lv){ try{ lsSet("twg-level",lv); lsSet("twg-diag",JSON.stringify({lv,unit:unit||"",t:Date.now()})); }catch(e){}
    hold(true); try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){} location.reload(); return; }
  runDiag(lv,unit); }
function diagRes(){ const d=LVS.diag; if(d.r) return d.r;
  const it=quiz.items.filter(x=>x.pick!==null), n=it.length, c=it.filter(x=>x.pick===0).length, by={}, d4=d.lv==="4";
  it.forEach(x=>{ const b=BY[x.id]; if(!b) return; let k, name;
    if(d4){ k=b.c; name=chName(b.c); } else { const g=lvGroupOf(b.c); if(!g) return; k=g.k; name=TES.tr(lvGName(g)); }
    (by[k]=by[k]||{k,name,n:0,c:0}); by[k].n++; if(x.pick===0) by[k].c++; });
  const topics=Object.values(by).sort((a,b)=>(b.c/b.n-a.c/a.n)||(b.n-a.n));
  d.r={lv:d.lv,unit:d.unit,n,c,p:n?c/n:0,topics,ts:Date.now(),secs:Math.round((Date.now()-d.t0)/1000)};
  try{ lsSet("twg-diag-res",JSON.stringify(d.r)); }catch(e){}
  track("onb","diag_done"); track("onb","diag_p"+(n?Math.min(9,Math.floor(c/n*10)):0)); return d.r; }
function resHTML(){ const d=LVS.diag, r=diagRes(), P_=Math.round(r.p*100), band=r.p<.4?"b":r.p<.7?"i":"a";
  const strong=r.topics.filter(x=>x.n>=2&&x.c/x.n>=.75).slice(0,3), weak=r.topics.filter(x=>x.c/x.n<.6).slice().sort((a,b)=>(a.c/a.n-b.c/b.n)||(b.n-a.n)).slice(0,3);
  const bars=r.topics.slice(0,8).map(x=>{ const v=Math.round(x.c/x.n*100); return `<li><span>${E(x.name)}</span><i><b style="width:${Math.max(3,v)}%" class="${v>=75?"hi":v<60?"lo":""}"></b></i><em>${v}%</em></li>`; }).join("");
  const chips=a=>a.length?`<ul class="odchips">${a.map(x=>`<li>${E(x.name)}</li>`).join("")}</ul>`:`<p class="odnone">${E(o("none"))}</p>`;
  const rec=[...weak.slice(0,2).map(x=>o("recW").replace("{g}",x.name).replace("{p}",Math.round(x.c/x.n*100))), written(d.lv)?o("recOpen"):"", o("recMock"), o("recDaily").replace("{m}",30)].filter(Boolean);
  const first=weak.length?weak.slice(0,2).map(x=>x.name).join(", "):o("pvAll");
  if(!d.shown){ d.shown=1; track("onb","res_view"); }
  return `<section class="view onb odres"><div class="odhead">${gfree(band==="a"?"dance":band==="i"?"n04":"n13",116)}
    <p class="odk">${E(o("resK"))} · ${E(lvName(d))}</p><div class="odpct">${P_}<span>%</span></div><p class="odcor">${E(o("cor").replace("{c}",r.c).replace("{n}",r.n))}</p>
    <p class="odband">${E(o(band==="b"?"rB":band==="i"?"rI":written(d.lv)?"rA":"rA2"))}</p></div>
   <div class="odcard"><h2>${E(o("topK"))}</h2><ul class="odbars">${bars}</ul></div>
   <div class="odsw"><div class="odst"><h3>${E(o("strong"))}</h3>${chips(strong)}</div><div class="odwk"><h3>${E(o("weak"))}</h3>${chips(weak)}</div></div>
   <div class="odcard"><h2>${E(o("recK"))}</h2><ol class="odrec">${rec.map(x=>`<li>${E(x)}</li>`).join("")}</ol></div>
   <div class="odcard odplan"><h2>${E(o("pvK"))}</h2><ol class="odtl"><li>${E(o("pv1").replace("{g}",first))}</li><li>${E(o("pv2"))}</li><li>${E(o("pv3"))}</li></ol><p class="odmore">${E(o("pvMore"))}</p></div>
   <p class="oddisc">${E(o("disc").replace("{n}",r.n))}</p>
   <div class="odcta"><button type="button" class="obgo" data-onb="plan">${E(o("planCta"))}</button><button type="button" class="oblater" data-onb="again">${E(o("again"))}</button></div>
   <button type="button" id="r-again" hidden></button><button type="button" id="r-back" hidden></button></section>`; }
{ const _rq=renderQ; renderQ=function(){ let h=_rq.apply(this,arguments); try{ if(!DG()) return h; const n=quiz.items.length, i=quiz.i;
    h=h.replace(/<div class="qhead">[\s\S]*?<\/div>/,`<div class="qhead odqh"><span class="label">${E(lvShort(LVS.diag))} · <span class="mono">${i+1}/${n}</span></span><button type="button" class="odskip" data-onb="skip">${E(o("skip"))}</button><button type="button" id="q-quit" hidden></button></div>`);
    const done=quiz.items.filter(x=>x.pick!==null).length; [5,10,15].forEach(m=>{ if(done>=m&&!LVS.diag.seen[m]){ LVS.diag.seen[m]=1; track("onb","diag_"+m); } }); }catch(e){} return h; }; }
{ const _rr=renderResult; renderResult=function(){ if(!DG()||!quiz.done) return _rr.apply(this,arguments); try{ return resHTML(); }catch(e){ return _rr.apply(this,arguments); } }; }

/* ---------- the plan: account first, then the plan builder, then the Premium offer ---------- */
function openPlan(){ let nx=null; try{ nx=JSON.parse(lsGet("twg-onb-next")||"null"); localStorage.removeItem("twg-onb-next"); }catch(e){}
  try{ quiz=null; LVS=null; OB=null; obInit(); OB.s=1; OB.asDone=true; OB.as=0; OB.fromDiag=1; if(nx&&nx.lvl) OB.asLvl=nx.lvl; }catch(e){}
  track("onb","plan_open"); view="start"; render(); window.scrollTo(0,0); }
function goPlan(){ track("onb","plan_cta"); const r=LVS&&LVS.diag&&LVS.diag.r;
  try{ lsSet("twg-onb-next",JSON.stringify({k:"plan",lvl:r?(r.p<.4?"b":r.p<.7?"i":"a"):"",t:Date.now()})); }catch(e){}
  const A=window.twgAccount; if(A&&A.enabled&&A.enabled()&&!A.signedIn()){ track("onb","plan_acct"); A.open(); return; }
  openPlan(); }
window.addEventListener("twg-account",()=>{ const A=window.twgAccount; if(!A||!A.signedIn()) return; let nx=null; try{ nx=JSON.parse(lsGet("twg-onb-next")||"null"); }catch(e){}
  if(!nx||nx.k!=="plan"||Date.now()-nx.t>36e5) return; setTimeout(openPlan,120); });
{ const _rs=renderStart; renderStart=function(){ let h=_rs.apply(this,arguments); try{ if(OB&&OB.fromDiag&&OB.s===6&&!proActive()){
      if(!OB.premT){ OB.premT=1; track("onb","prem_view"); }
      h=h.replace('<div class="obfoot">',`<div class="oprem"><p>${E(o("premK"))}</p>${buyCard()}</div><div class="obfoot">`); } }catch(e){} return h; }; }

/* ---------- views and clicks ---------- */
const VIEWS={goal:goalHTML,acad:acadHTML,ptopic:topicHTML};
try{ TABG.goal="home"; TABG.acad="home"; TABG.ptopic="home"; }catch(e){}
{ const _r=render; render=function(){ const mine=VIEWS[view]&&!(typeof quiz!=="undefined"&&quiz);
    document.body.classList.toggle("onbon",!!mine); document.body.classList.toggle("ongoal",!!mine&&(view==="goal"||view==="ptopic")); document.body.classList.toggle("onbdiag",DG()); document.body.classList.toggle("acadonly",acadOnly());
    if(mine){ try{ TES.sync(); }catch(e){} try{ chrome(); }catch(e){} ["obon","gpon","gpmode","wdon"].forEach(c=>document.body.classList.remove(c));
      const m=document.getElementById("main"); if(m) m.innerHTML=VIEWS[view](); hold(false); return; }
    return _r.apply(this,arguments); }; }
function show(v){ try{ quiz=null; GM=null; }catch(e){} view=v; render(); window.scrollTo(0,0); }
function showGoal(){ AC.s="lvl"; track("onb","goal"); show("goal"); }
function showAcad(){ AC.s="lvl"; track("onb","acad"); show("acad"); }
function toPlay(){ markFirst("play"); track("onb","pick_play"); show("ptopic"); }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-onb],[data-onblv],[data-onbs],[data-onbt],[data-onbp],[data-onbi]"); if(!b) return; e.preventDefault(); e.stopPropagation();
  const d=b.dataset, k=d.onb;
  if(d.onbt){ pickTopic(d.onbt); return; }
  if(d.onbp){ setPath(d.onbp); return; }
  if(d.onbi){ const my=myTopics(), i=my.indexOf(d.onbi); if(i>=0){ if(my.length>1) my.splice(i,1); } else my.push(d.onbi); setTopics(ALLT.filter(t=>my.indexOf(t)>=0)); track("onb","int_"+d.onbi+(i>=0?"_off":"_on")); render(); return; }
  if(d.onbs){ AC.s=d.onbs; track("onb","lvl_"+(d.onbs==="d4"?"4":"s")); render(); window.scrollTo(0,0); return; }
  if(d.onblv){ wantDiag(d.onblv,d.onbu||""); return; }
  if(k==="play"){ toPlay(); return; }
  if(k==="acad"){ markFirst("acad"); track("onb","pick_acad"); AC.s="lvl"; show("acad"); return; }
  if(k==="back"){ if(view==="acad"&&AC.s!=="lvl"){ AC.s="lvl"; render(); return; } showGoal(); return; }
  if(k==="skip"){ const n=quiz?quiz.items.filter(x=>x.pick!==null).length:0; track("onb","diag_skip"); try{ if(n){ P.s.push({t:Date.now(),m:"practice",n,c:quiz.items.filter(x=>x.pick===0).length,ch:[]}); save(); } }catch(x){} quiz=null; LVS=null; go("home"); return; }
  if(k==="plan"){ goPlan(); return; }
  if(k==="again"){ const dd=LVS&&LVS.diag; track("onb","diag_again"); quiz=null; if(dd) runDiag(dd.lv,dd.unit); else showAcad(); return; }
},true);

/* ---------- entrances: the challenge link, a level link, a reload into a level ---------- */
let handled=false;
const LVRE=/[#&]lvl=([1234]|s[12])\b/;
function entry(e){ const h=e&&e.newURL?(new URL(e.newURL).hash||""):(location.hash||"");
  const lvH=window.TWG_LVLH||((LVRE.exec(h)||[])[1])||"";
  try{ history.replaceState(null,"",location.pathname+location.search+(location.hash||"").replace(/[#&]go=lvquick/,"").replace(LVRE,"").replace(/^&/,"#").replace(/^#$/,"")); }catch(x){}
  window.TWG_LVLH="";
  if(lvH&&/^(1|2|3|4|s1|s2)$/.test(lvH)){ markFirst("acad"); track("onb","goal_lvl"); wantDiag(lvH,lvH==="4"?(lsGet("twg-d4-unit")||"D1"):""); return; }
  showGoal(); }
window.twgGoal=function(e){ if(handled&&!(e&&e.newURL)) return; handled=true; entry(e); };
window.twgOnb={goal:showGoal,acad:showAcad,diag:wantDiag};
(function boot(){ let dg=null; try{ dg=JSON.parse(lsGet("twg-diag")||"null"); if(dg) localStorage.removeItem("twg-diag"); }catch(e){}
  if(dg&&Date.now()-dg.t<6e5&&LV()===dg.lv){ setTimeout(()=>runDiag(dg.lv,dg.unit),20); return; }
  if(/[#&]go=lvquick/.test(location.hash||"")){ handled=true; entry(); return; }
  if(/[#&]go=goal\b/.test(location.hash||"")){ try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){} showGoal(); return; }
  setTimeout(()=>hold(false),400); })();

/* ---------- styles ---------- */
try{ const st=document.createElement("style"); st.textContent=`
body.onbon .tabs,body.onbon header.top .top-row ~ *,body.onbon .gfoot,body.onbon #rail,body.onbon #acct-btn,body.onbon #pills,body.onbon .bellb,body.onbon .sync,body.onbon .langs,
body.onbdiag header.top,body.onbdiag .twgm-b,body.onbdiag .tabs,body.onbdiag .gfoot,body.onbdiag #rail,body.onbon .scanfab,body.onbdiag .scanfab,body.onbon #pqpill,body.onbdiag #pqpill{display:none!important}
body.onbdiag #main{padding-top:8px}
body.onbon .scanhero,body.onbdiag .scanhero{display:none!important}
body.onbdiag .pk{--ph:64px!important}
.odqh{flex-wrap:nowrap!important}.odqh .label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odqh .odskip{flex:none}
body.onbon #main,body.onbdiag #main{padding-bottom:0}
.onb{max-width:560px;margin:0 auto;padding:4px 2px 18px;display:flex;flex-direction:column;gap:14px}
/* the goal screen (v2, owner: "more professional, with a gradient, more refined"): champagne light over cream, or a
   cellar glow at night; a serif title in a wine (or gold) gradient; Goat Play as a champagne card, Goat Academy as the
   richer wine-and-gold card, the WSET path the eye lands on */
body.ongoal{background:radial-gradient(120% 52% at 50% 0%,rgba(255,240,206,.95) 0%,rgba(255,240,206,0) 64%),radial-gradient(75% 45% at 100% 100%,rgba(140,29,64,.12) 0%,rgba(140,29,64,0) 70%),radial-gradient(60% 40% at 0% 88%,rgba(212,162,58,.12) 0%,rgba(212,162,58,0) 70%),linear-gradient(180deg,#fbf6ee 0%,#f4e7df 100%)!important;min-height:100vh}
body.ongoal header.top.top{background:transparent!important;background-image:none!important;border-bottom-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.ogh{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 6px 2px}
.ogh .gfree{margin-bottom:-2px;filter:drop-shadow(0 10px 18px rgba(110,26,51,.18))}
.ogh h1{margin:0;font:600 clamp(2rem,8.8vw,2.7rem)/1.06 "Fraunces",Georgia,serif!important;letter-spacing:-.018em;color:#5a1229;background:linear-gradient(165deg,#3e0b1c 0%,#7a1838 55%,#a3315a 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-wrap:balance;word-break:auto-phrase;padding-bottom:.06em}
html[lang^="ja"] .ogh h1,html[lang^="ko"] .ogh h1,html[lang^="zh"] .ogh h1,html[lang^="th"] .ogh h1{font-family:"DM Sans",system-ui,sans-serif!important;font-weight:800!important;letter-spacing:0}
.ogh p{margin:2px 0 0;font-size:1.08rem;line-height:1.45;color:#6e5b47;text-wrap:balance;word-break:auto-phrase}
.ocards{display:flex;flex-direction:column;gap:14px}
.ocard{position:relative;overflow:hidden;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:15px;width:100%;text-align:left;font:inherit;cursor:pointer;border:1px solid transparent;border-radius:26px;padding:20px 16px 20px 18px;transition:transform .2s ease,box-shadow .25s ease;-webkit-tap-highlight-color:transparent;animation:oin .55s cubic-bezier(.2,.7,.2,1) both}
.ocard:active{transform:scale(.985)}
.ocard:focus-visible{outline:3px solid #d4a23a;outline-offset:3px}
@media (hover:hover){.ocard:hover{transform:translateY(-2px)}}
.oplay{background:linear-gradient(150deg,#fffdf8 0%,#fbf1dc 55%,#f2e0b9 100%);border-color:rgba(196,152,70,.42);color:#4a0e22;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 18px 40px -26px rgba(110,26,51,.45),0 2px 6px -3px rgba(110,26,51,.14)}
.oacad{background:radial-gradient(110% 85% at 100% 0%,rgba(233,203,134,.30) 0%,rgba(233,203,134,0) 48%),linear-gradient(155deg,#a12c55 0%,#721b36 46%,#3c0a1b 100%);border-color:rgba(226,194,122,.58);color:#fff6ec;box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 24px 46px -24px rgba(62,11,28,.85),0 3px 8px -4px rgba(62,11,28,.4);animation-delay:.09s}
.oacad::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(112deg,transparent 38%,rgba(255,232,180,.22) 50%,transparent 62%);background-size:260% 100%;background-position:130% 0;animation:osheen 1.7s .75s cubic-bezier(.3,.6,.3,1) both}
@keyframes osheen{from{background-position:130% 0}to{background-position:-70% 0}}
.oic{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;flex:none}.oic svg{width:32px;height:32px}
.oplay .oic{background:radial-gradient(circle at 32% 26%,#fff 0%,#fbf0d8 46%,#ecd4a0 100%);box-shadow:inset 0 0 0 1px rgba(184,134,43,.5),0 8px 16px -8px rgba(110,26,51,.4);color:#6e1a33}
.oacad .oic{background:radial-gradient(circle at 32% 26%,#fdebbb 0%,#e3c06e 46%,#b4822a 100%);box-shadow:inset 0 0 0 1px rgba(255,243,210,.7),0 10px 20px -8px rgba(0,0,0,.55);color:#4a0e22}
.otx{display:flex;flex-direction:column;gap:5px;min-width:0}
.otx b{font:800 1.34rem/1.16 "DM Sans",system-ui,sans-serif;letter-spacing:-.012em;word-break:auto-phrase;text-wrap:balance}
.otx .od{font-size:.99rem;line-height:1.42;word-break:auto-phrase}
.oplay .od{color:#6b5544}.oacad .od{color:rgba(255,238,228,.88)}
.otag{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-top:7px}
.otag i{font-style:normal;font-weight:700;font-size:.8rem;letter-spacing:.02em;padding:4px 11px;border-radius:999px;line-height:1.3}
.otag em{font-style:normal;font-weight:600;font-size:.84rem;line-height:1.3}
.oplay .otag i{background:rgba(184,134,43,.12);color:#8a6420;box-shadow:inset 0 0 0 1px rgba(184,134,43,.38)}
.oacad .otag i{background:rgba(233,203,134,.16);color:#f3d692;box-shadow:inset 0 0 0 1px rgba(233,203,134,.5)}
.oacad .otag em{color:#ecca84}
.och{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex:none;transition:transform .2s}.och svg{width:20px;height:20px}
.oplay .och{background:rgba(110,26,51,.08);color:#6e1a33}.oacad .och{background:rgba(255,255,255,.14);color:#fff3e6}
@media (hover:hover){.ocard:hover .och{transform:translateX(3px)}}
.ofoot{list-style:none;margin:6px 0 0;padding:0;display:flex;justify-content:center;flex-wrap:wrap;gap:8px 18px}
.ofoot li{display:flex;align-items:center;gap:6px;font-weight:600;font-size:.93rem;color:#6e5b47}.ofoot svg{width:18px;height:18px;color:#a87b22;flex:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) body.ongoal{background:radial-gradient(120% 52% at 50% 0%,rgba(226,194,122,.17) 0%,rgba(226,194,122,0) 62%),radial-gradient(80% 50% at 100% 100%,rgba(156,40,82,.40) 0%,rgba(156,40,82,0) 70%),radial-gradient(60% 40% at 0% 85%,rgba(226,194,122,.07) 0%,rgba(226,194,122,0) 70%),linear-gradient(180deg,#24121b 0%,#140a0f 100%)!important}
 :root:not([data-theme="light"]) .ogh h1{color:#f3dca4;background:linear-gradient(165deg,#fff6e2 0%,#f3dca4 55%,#d9b25e 100%);-webkit-background-clip:text;background-clip:text}
 :root:not([data-theme="light"]) .ogh p,:root:not([data-theme="light"]) .ofoot li{color:#cdb8a5}
 :root:not([data-theme="light"]) .ofoot svg{color:#e2c27a}
 :root:not([data-theme="light"]) .oplay{background:linear-gradient(150deg,rgba(255,244,222,.13) 0%,rgba(255,244,222,.05) 100%);border-color:rgba(226,194,122,.34);color:#fff4e4;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px -26px rgba(0,0,0,.8)}
 :root:not([data-theme="light"]) .oplay .od{color:#dccab8}
 :root:not([data-theme="light"]) .oplay .otag i{background:rgba(233,203,134,.12);color:#ecca84;box-shadow:inset 0 0 0 1px rgba(233,203,134,.4)}
 :root:not([data-theme="light"]) .oplay .och{background:rgba(255,255,255,.1);color:#f4e4cf}
 :root:not([data-theme="light"]) .oacad{border-color:rgba(226,194,122,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 24px 50px -22px rgba(0,0,0,.9)}}
:root[data-theme="dark"] body.ongoal{background:radial-gradient(120% 52% at 50% 0%,rgba(226,194,122,.17) 0%,rgba(226,194,122,0) 62%),radial-gradient(80% 50% at 100% 100%,rgba(156,40,82,.40) 0%,rgba(156,40,82,0) 70%),radial-gradient(60% 40% at 0% 85%,rgba(226,194,122,.07) 0%,rgba(226,194,122,0) 70%),linear-gradient(180deg,#24121b 0%,#140a0f 100%)!important}
:root[data-theme="dark"] .ogh h1{color:#f3dca4;background:linear-gradient(165deg,#fff6e2 0%,#f3dca4 55%,#d9b25e 100%);-webkit-background-clip:text;background-clip:text}
:root[data-theme="dark"] .ogh p,:root[data-theme="dark"] .ofoot li{color:#cdb8a5}
:root[data-theme="dark"] .ofoot svg{color:#e2c27a}
:root[data-theme="dark"] .oplay{background:linear-gradient(150deg,rgba(255,244,222,.13) 0%,rgba(255,244,222,.05) 100%);border-color:rgba(226,194,122,.34);color:#fff4e4;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px -26px rgba(0,0,0,.8)}
:root[data-theme="dark"] .oplay .od{color:#dccab8}
:root[data-theme="dark"] .oplay .otag i{background:rgba(233,203,134,.12);color:#ecca84;box-shadow:inset 0 0 0 1px rgba(233,203,134,.4)}
:root[data-theme="dark"] .oplay .och{background:rgba(255,255,255,.1);color:#f4e4cf}
:root[data-theme="dark"] .oacad{border-color:rgba(226,194,122,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 24px 50px -22px rgba(0,0,0,.9)}
/* motion: bubbles behind the page and inside Goat Play, the goats' toast, sparkles on Goat Academy */
.ogoal{position:relative}.ogoal>.ogh,.ogoal>.ocards,.ogoal>.ofoot{position:relative;z-index:1}
.obubs{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}
.obubs i,.ocb i{position:absolute;left:var(--x);bottom:-24px;width:var(--s);height:var(--s);animation:obrise var(--d) linear var(--dl) infinite;will-change:transform}
.obubs b,.ocb b{display:block;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 11%,rgba(255,255,255,0) 24%),radial-gradient(circle,rgba(255,236,186,0) 52%,rgba(214,168,72,.32) 74%,rgba(214,168,72,.08) 100%);box-shadow:inset 0 0 0 1px rgba(190,140,50,.42);animation:obsway calc(var(--d) / 3.2) ease-in-out var(--dl) infinite alternate}
@keyframes obrise{0%{transform:translate3d(0,0,0);opacity:0}10%{opacity:.85}80%{opacity:.7}100%{transform:translate3d(0,-108vh,0);opacity:0}}
@keyframes obsway{from{transform:translateX(calc(var(--w) * -1))}to{transform:translateX(var(--w))}}
.ocb{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:0}
.ocb i{bottom:-12px;animation-name:obfizz}
@keyframes obfizz{0%{transform:translate3d(0,0,0);opacity:0}12%{opacity:.95}70%{opacity:.7}100%{transform:translate3d(0,-210px,0);opacity:0}}
.ocard>.oic,.ocard>.otx,.ocard>.och{position:relative;z-index:1}
.ocin{position:relative;width:210px;height:112px;margin:0 auto -4px}
.ocg{position:absolute;bottom:0;width:88px;height:108px;transform-origin:50% 100%}
.ocg.l{left:14px;animation:ocinL 4.4s cubic-bezier(.45,.05,.3,1) infinite}.ocg.r{right:14px;animation:ocinR 4.4s cubic-bezier(.45,.05,.3,1) infinite}
.ocg img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 9px 12px rgba(80,20,40,.22))}
.ocg.r img{transform:scaleX(-1)}
@keyframes ocinL{0%,16%{transform:translateX(0) rotate(0)}36%{transform:translateX(9px) rotate(8deg)}40%{transform:translateX(7px) rotate(5.5deg)}44%{transform:translateX(9px) rotate(8deg)}64%,100%{transform:translateX(0) rotate(0)}}
@keyframes ocinR{0%,16%{transform:translateX(0) rotate(0)}36%{transform:translateX(-9px) rotate(-8deg)}40%{transform:translateX(-7px) rotate(-5.5deg)}44%{transform:translateX(-9px) rotate(-8deg)}64%,100%{transform:translateX(0) rotate(0)}}
.ocx{position:absolute;left:50%;top:14px;width:0;height:0}
.ocs u{position:absolute;left:-1.5px;bottom:0;width:3px;height:11px;border-radius:2px;background:linear-gradient(#fff3c6,#d4a23a);transform-origin:50% 100%;opacity:0;animation:ocspark 4.4s ease-out infinite}
@keyframes ocspark{0%,35%{opacity:0;transform:rotate(var(--r)) translateY(-3px) scaleY(.3)}39%{opacity:1;transform:rotate(var(--r)) translateY(-12px) scaleY(1)}52%{opacity:0;transform:rotate(var(--r)) translateY(-24px) scaleY(.4)}100%{opacity:0}}
.ocx b{position:absolute;left:0;top:-12px;white-space:nowrap;font:800 .92rem/1 "DM Sans",system-ui,sans-serif;letter-spacing:.01em;color:#7a1838;background:#fff8e8;border:1.5px solid #e2c27a;border-radius:999px;padding:5px 11px;box-shadow:0 6px 14px -6px rgba(110,26,51,.4);opacity:0;transform:translate(-50%,-30%) scale(.4);animation:ocword 4.4s ease-out infinite}
@keyframes ocword{0%,36%{opacity:0;transform:translate(-50%,-30%) scale(.4)}41%{opacity:1;transform:translate(-50%,-75%) scale(1.08)}46%{transform:translate(-50%,-75%) scale(1)}68%{opacity:1;transform:translate(-50%,-85%) scale(1)}78%,100%{opacity:0;transform:translate(-50%,-95%) scale(.92)}}
.osp{position:absolute;inset:0;pointer-events:none;z-index:0}
.osp i{position:absolute;width:11px;height:11px;background:#f6dd9b;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);opacity:0;animation:otwk 3.8s ease-in-out infinite}
.osp i:nth-child(1){top:11%;right:15%;animation-delay:.5s}.osp i:nth-child(2){top:30%;right:6%;width:7px;height:7px;animation-delay:1.7s}
.osp i:nth-child(3){bottom:16%;right:20%;width:8px;height:8px;animation-delay:2.6s}.osp i:nth-child(4){top:7%;left:44%;width:6px;height:6px;animation-delay:3.2s}
.osp i:nth-child(5){bottom:10%;left:30%;width:7px;height:7px;animation-delay:1.1s}
@keyframes otwk{0%,100%{opacity:0;transform:scale(.3) rotate(0)}16%{opacity:1;transform:scale(1) rotate(45deg)}36%{opacity:0;transform:scale(.4) rotate(90deg)}}
.oacad::after{animation:osheen2 7s .75s ease-in-out infinite}
@keyframes osheen2{0%{background-position:130% 0}22%,100%{background-position:-70% 0}}
.oplay .oic svg{animation:owig 5s ease-in-out 1.4s infinite}
@keyframes owig{0%,70%,100%{transform:rotate(0)}74%{transform:rotate(-12deg)}78%{transform:rotate(10deg)}82%{transform:rotate(-6deg)}86%{transform:rotate(0)}}
.oacad .oic svg{animation:ocap 5s ease-in-out 2.6s infinite}
@keyframes ocap{0%,62%,100%{transform:translateY(0) rotate(0)}70%{transform:translateY(-6px) rotate(-9deg)}78%{transform:translateY(0) rotate(0)}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ocx b{background:#3b1f2a;color:#f6dea0;border-color:rgba(226,194,122,.7)}
 :root:not([data-theme="light"]) :is(.obubs,.ocb) b{background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 11%,rgba(255,255,255,0) 24%),radial-gradient(circle,rgba(255,236,186,0) 50%,rgba(255,226,160,.28) 74%,rgba(255,226,160,.06) 100%);box-shadow:inset 0 0 0 1px rgba(255,228,168,.55),0 0 6px rgba(255,214,140,.22)}}
:root[data-theme="dark"] .ocx b{background:#3b1f2a;color:#f6dea0;border-color:rgba(226,194,122,.7)}
:root[data-theme="dark"] :is(.obubs,.ocb) b{background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 11%,rgba(255,255,255,0) 24%),radial-gradient(circle,rgba(255,236,186,0) 50%,rgba(255,226,160,.28) 74%,rgba(255,226,160,.06) 100%);box-shadow:inset 0 0 0 1px rgba(255,228,168,.55),0 0 6px rgba(255,214,140,.22)}
@media (prefers-reduced-motion:reduce){.obubs,.ocb,.osp,.ocx{display:none}.ocg,.oic svg,.oacad::after{animation:none!important}.ocg.l{transform:translateX(7px) rotate(5deg)}.ocg.r{transform:translateX(-7px) rotate(-5deg)}}
@media (prefers-reduced-motion:reduce){.ocard,.oacad::after{animation:none}.ocard{transition:none}}
@media (max-height:720px){.ocin{width:180px;height:88px}.ocg{width:70px;height:86px}.ocg.l{left:12px}.ocg.r{right:12px}.ocx{top:10px}}
@media (max-height:720px){.ogh .gfree{display:none}.ocard{padding:16px 14px 16px 15px}.oic{width:50px;height:50px}.oic svg{width:28px;height:28px}.otx b{font-size:1.2rem}.otx .od{font-size:.93rem}.ogh h1{font-size:1.85rem}}
.otop{display:flex;align-items:center;gap:12px}
.otopic{position:relative}.otopic>:not(.obubs){position:relative;z-index:1}
.otp{animation:oin .45s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i) * 60ms)}
.orow .otpi{background:linear-gradient(150deg,#fffdf8,#f2e0b9);box-shadow:inset 0 0 0 1px rgba(196,152,70,.5);font-size:1.45rem;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}
.otpd{font-size:.9rem;line-height:1.3;color:var(--muted,#7b6a5c);font-weight:500}
.oprefs .opath{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.opb{font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:12px 6px 11px;border-radius:16px;border:2px solid var(--line,#eadfd4);background:var(--surface,#fff);color:var(--fg,#2b1a1f);transition:border-color .2s,background .2s}
.opb .opi{font-size:1.45rem;line-height:1}.opb b{font-size:.92rem;line-height:1.2}.opb small{font-size:.74rem;line-height:1.25;color:var(--muted,#7b6a5c)}
.opb.on{border-color:#7a1838;background:linear-gradient(160deg,rgba(122,24,56,.08),rgba(212,162,58,.12));box-shadow:0 0 0 3px rgba(122,24,56,.12)}
.otps{display:flex;flex-wrap:wrap;gap:8px}
.otpc{font:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:2px solid var(--line,#eadfd4);background:var(--surface,#fff);color:var(--fg,#2b1a1f)}
.otpc.on{border-color:#a87b22;background:rgba(212,162,58,.16);color:#6e4a0e}
:root[data-theme="dark"] .otpc.on{color:#f3d692}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .otpc.on{color:#f3d692}}
body.acadonly #tab-play{display:none!important}body.acadonly .tabs{grid-template-columns:repeat(4,1fr)}
.oback{font:inherit;font-size:1.35rem;font-weight:900;width:44px;height:44px;border-radius:50%;border:0;background:var(--sunk,#f1e7dc);color:inherit;cursor:pointer;flex:none}
.obar{flex:1;height:14px;border-radius:999px;background:var(--sunk,#efe4d8);overflow:hidden}.obar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#c2185b,#7a1d3a);transition:width .35s}
.osay{display:flex;align-items:flex-end;gap:10px}.osay .gfree{flex:none}
.obub{background:var(--surface,#fff);border:2px solid var(--line,#eadfd4);border-radius:18px 18px 18px 6px;padding:12px 15px;font-weight:800;font-size:1.18rem;line-height:1.3;color:var(--fg,#2b1a1f)}
.onote{margin:-4px 0 0;color:var(--muted,#7b6a5c);font-weight:600;font-size:.95rem}
.olist{display:flex;flex-direction:column;gap:10px}
.orow{display:flex;align-items:center;gap:14px;width:100%;text-align:left;font:inherit;cursor:pointer;padding:14px 14px;border-radius:20px;border:2px solid var(--line,#eadfd4);background:var(--surface,#fff);color:var(--fg,#2b1a1f);box-shadow:0 4px 0 var(--line,#eadfd4);transition:transform .12s,box-shadow .12s}
.orow:active{transform:translateY(3px);box-shadow:0 1px 0 var(--line,#eadfd4)}
.orow.on{border-color:#d4a23a;box-shadow:0 4px 0 #d4a23a}
.obadge{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;font:800 1.15rem/1 var(--f-display,"Fraunces",Georgia,serif);background:#6e1a33;color:#f3d48a}
.ort{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.ort b{font-size:1.06rem;line-height:1.25}.ort small{font-weight:800;color:#a87b22;font-size:.8rem}
.orow .och{color:#b0a090}
.odqh .label{font-weight:800}
.odskip{font:inherit;font-weight:800;font-size:.92rem;border:0;background:none;color:#7a1838;cursor:pointer;text-decoration:underline;text-underline-offset:3px;padding:8px 4px}
.odres{padding-bottom:0}
.odhead{text-align:center;display:flex;flex-direction:column;align-items:center}
.odk{margin:4px 0 0;font-weight:800;color:var(--muted,#7b6a5c);font-size:.92rem}
.odpct{font:800 4.4rem/1 var(--f-display,"Fraunces",Georgia,serif);color:#7a1838;margin-top:6px;animation:oin .6s both}.odpct span{font-size:2.2rem;margin-left:2px}
.odcor{margin:4px 0 0;font-weight:800;color:#a87b22}
.odband{margin:8px auto 0;max-width:440px;line-height:1.45}
.odcard{background:var(--surface,#fff);border:1px solid var(--line,#eadfd4);border-radius:22px;padding:16px}
.odcard h2,.odsw h3{margin:0 0 12px;font:800 1.08rem/1.25 var(--f-body,"DM Sans",system-ui,sans-serif);color:var(--fg,#2b1a1f)}
.odbars{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.odbars li{display:grid;grid-template-columns:minmax(0,1fr) 34% 44px;gap:10px;align-items:center;font-weight:700;font-size:.93rem}
.odbars li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.odbars i{height:10px;border-radius:999px;background:var(--sunk,#f1e7df);overflow:hidden}.odbars i b{display:block;height:100%;border-radius:999px;background:#c9a456;animation:ogrow .8s both}
.odbars i b.hi{background:#3f8a4f}.odbars i b.lo{background:#c0563e}
.odbars em{font-style:normal;text-align:right;color:var(--muted,#7b6a5c);font-variant-numeric:tabular-nums}
.odsw{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.odst,.odwk{border-radius:20px;padding:14px}.odst{background:#e9f6ec;color:#1d4d2a}.odwk{background:#fbeee6;color:#6e2a14}
.odsw h3{color:inherit;margin-bottom:8px}
.odchips{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}.odchips li{font-weight:700;font-size:.92rem;line-height:1.3}
.odnone{margin:0;font-size:.9rem;opacity:.8}
.odrec{margin:0;padding-left:20px;display:grid;gap:8px}.odrec li{line-height:1.4}
.odtl{list-style:none;margin:0;padding:0 0 0 18px;border-left:3px solid #e6cf97;display:grid;gap:10px}
.odtl li{position:relative;line-height:1.4;font-weight:600}.odtl li:before{content:"";position:absolute;left:-26px;top:5px;width:13px;height:13px;border-radius:50%;background:#d4a23a;box-shadow:0 0 0 3px var(--surface,#fff)}
.odtl li+li{opacity:.75}.odtl li+li+li{opacity:.55}
.odmore{margin:12px 0 0;font-size:.9rem;color:var(--muted,#7b6a5c)}
.oddisc{margin:0;font-size:.82rem;line-height:1.45;color:var(--muted,#7b6a5c);text-align:center}
.odcta{position:sticky;bottom:0;display:flex;flex-direction:column;gap:8px;padding:12px 0 12px;background:linear-gradient(transparent,var(--bg,#fbf7f1) 24%)}
.odcta .obgo,.odcta .oblater{width:100%}
.oprem{margin:6px 0 0}.oprem p{margin:0 0 -4px;font-weight:800;text-align:center;color:#7a1838}
:root[data-theme="dark"] .ogh h1{color:#f3e3c3}:root[data-theme="dark"] .ogh p,:root[data-theme="dark"] .ofoot{color:#cbb894}
:root[data-theme="dark"] .odst{background:#1f3a27;color:#cfeed8}:root[data-theme="dark"] .odwk{background:#3a2419;color:#f3d2c2}
@keyframes oin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes ogrow{from{width:0}}
@media (prefers-reduced-motion:reduce){.onb *,.onb{animation:none!important;transition:none!important}}
`; document.head.appendChild(st); }catch(e){}
})();
