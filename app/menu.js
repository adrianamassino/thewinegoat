/* The Wine Goat app: menu button, top right (account, about us, website). */
(function(){
  var T={it:["Menu","Crea un account","Accedi","Il mio account","Chi siamo","Guide e sito"],
         en:["Menu","Create an account","Log in","My account","About us","Guides and website"],
         fr:["Menu","Créer un compte","Se connecter","Mon compte","Qui sommes-nous","Guides et site"],
         es:["Menú","Crear una cuenta","Entrar","Mi cuenta","Quiénes somos","Guías y web"],
         pl:["Menu","Utwórz konto","Zaloguj się","Moje konto","O nas","Poradniki i strona"],
         de:["Menü","Konto erstellen","Anmelden","Mein Konto","Über uns","Ratgeber und Website"],
         nl:["Menu","Account aanmaken","Inloggen","Mijn account","Over ons","Gidsen en website"],
         el:["Μενού","Δημιουργία λογαριασμού","Σύνδεση","Ο λογαριασμός μου","Ποιοι είμαστε","Οδηγοί και ιστότοπος"],
         ja:["メニュー","アカウント作成","ログイン","マイアカウント","私たちについて","ガイドとサイト"],
         ko:["메뉴","계정 만들기","로그인","내 계정","소개","가이드와 웹사이트"],
         zh:["選單","建立帳號","登入","我的帳號","關於我們","指南與網站"],
         pt:["Menu","Criar conta","Entrar","Minha conta","Quem somos","Guias e site"],
         tr:["Menü","Hesap oluştur","Giriş yap","Hesabım","Hakkımızda","Rehberler ve site"],
         th:["เมนู","สร้างบัญชี","เข้าสู่ระบบ","บัญชีของฉัน","เกี่ยวกับเรา","คู่มือและเว็บไซต์"]};
  var ABOUT={it:"/it/perche-the-wine-goat/",fr:"/fr/a-propos/",es:"/es/sobre-nosotros/"}, HOME={it:"/it/",fr:"/fr/",es:"/es/",pl:"/pl/",de:"/de/",nl:"/nl/",el:"/el/",ja:"/ja/",ko:"/ko/",zh:"/zh-hant/",pt:"/pt/",tr:"/tr/",th:"/th/"};
  function lang(){ try{ return (localStorage.getItem("wset3-lang")||"en").slice(0,2).toLowerCase(); }catch(e){ return "en"; } }
  var css=".twgm-b{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:12px;z-index:40;width:44px;height:44px;border-radius:50%;border:1.5px solid #e5d7cf;background:#fff;color:#8c1d40;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 6px 16px -8px rgba(90,16,41,.45)}"
    +".twgm-p{position:fixed;top:calc(60px + env(safe-area-inset-top,0px));right:12px;z-index:41;min-width:220px;background:#fff;border:1px solid #e5d7cf;border-radius:14px;box-shadow:0 18px 40px -18px rgba(42,27,32,.5);padding:6px;display:flex;flex-direction:column}"
    +".twgm-p a,.twgm-p button{display:block;text-align:left;font:inherit;font-weight:600;font-size:15px;color:#2a1b20;background:none;border:0;border-radius:10px;padding:12px 14px;text-decoration:none;cursor:pointer}"
    +".twgm-p a:hover,.twgm-p button:hover{background:#f6e3e8}.twgm-p .pri{color:#8c1d40}.twgm-p hr{border:0;border-top:1px solid #eee3dc;margin:4px 8px}";
  var st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);
  var b=document.createElement("button"); b.type="button"; b.className="twgm-b"; b.setAttribute("aria-haspopup","true"); b.setAttribute("aria-expanded","false"); b.textContent="☰";
  var p=null;
  function close(){ if(p){ p.remove(); p=null; b.setAttribute("aria-expanded","false"); } }
  function go(mode){ close(); var A=window.twgAccount; if(mode==="my"){ if(A) A.open(); return; }
    location.hash="go="+mode; }
  function open(){ var l=lang(), t=T[l]||T.en, A=window.twgAccount, inn=A&&A.signedIn&&A.signedIn();
    b.setAttribute("aria-label",t[0]); p=document.createElement("div"); p.className="twgm-p"; p.setAttribute("role","menu");
    function btn(txt,fn,cls){ var x=document.createElement("button"); x.type="button"; x.textContent=txt; x.setAttribute("role","menuitem"); if(cls) x.className=cls; x.onclick=fn; p.appendChild(x); }
    function lnk(txt,href){ var x=document.createElement("a"); x.textContent=txt; x.href=href; x.setAttribute("role","menuitem"); p.appendChild(x); }
    if(inn) btn(t[3],function(){go("my")},"pri"); else { btn(t[1],function(){go("signup")},"pri"); btn(t[2],function(){go("login")}); }
    p.appendChild(document.createElement("hr")); lnk(t[4],ABOUT[l]||"/why-the-wine-goat/"); lnk(t[5],HOME[l]||"/");
    document.body.appendChild(p); b.setAttribute("aria-expanded","true"); }
  b.onclick=function(e){ e.stopPropagation(); p?close():open(); };
  document.addEventListener("click",function(e){ if(p&&!p.contains(e.target)) close(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") close(); });
  b.setAttribute("aria-label",(T[lang()]||T.en)[0]); document.body.appendChild(b);
  /* show the button only where the app's top bar is on screen (not during a quiz or an exam) */
  setInterval(function(){ var t=document.querySelector(".top"); var on=!t||t.getClientRects().length>0; b.style.display=on?"":"none"; if(!on) close(); },600);
})();
