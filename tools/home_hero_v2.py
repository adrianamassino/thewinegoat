#!/usr/bin/env python3
"""Home hero v2: "What's your wine level?" + Wine Challenge button, then the two
doors (Goat Play / Goat Academy) as cards, three benefits and a phone tab bar.
Replaces the hero grid of the homes that already carry the two doors. Idempotent."""
import re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent

T = {
 'en': dict(h=["What’s your", "Wine Level?"], sub="Take the Wine Challenge, discover your Wine Goat Index and get a personalised learning path.",
   cta="Take the Wine Challenge", chips=["10 min", "Your level", "A personalised journey"],
   play="Learn wine by playing: quizzes, games and daily challenges.", playb="Play for free",
   acad="Prepare for your WSET® exam with structured, interactive study tools.", acadb="Study for WSET®",
   ben=["Track your progress", "Focus on your goals", "Climb the weekly ranking"], nav=["Home", "Play", "Academy", "My progress"],
   alt="The Wine Goat mascot winking with a glass of red wine, next to a bunch of black grapes"),
 'it': dict(h=["Qual è il tuo", "livello di vino?"], sub="Accetta la Wine Challenge, scopri il tuo Wine Goat Index e ricevi un percorso su misura.",
   cta="Accetta la Wine Challenge", chips=["10 min", "Il tuo livello", "Un percorso su misura"],
   play="Impara il vino giocando: quiz, giochi e sfide del giorno.", playb="Gioca gratis",
   acad="Preparati all’esame WSET® con strumenti di studio strutturati e interattivi.", acadb="Studia per il WSET®",
   ben=["Segui i tuoi progressi", "Punta ai tuoi obiettivi", "Scala la classifica della settimana"], nav=["Home", "Play", "Academy", "Progressi"],
   alt="La capra di The Wine Goat fa l’occhiolino con un calice di vino rosso, accanto a un grappolo d’uva nera"),
 'fr': dict(h=["Quel est votre", "niveau en vin ?"], sub="Relevez le Wine Challenge, découvrez votre Wine Goat Index et recevez un parcours sur mesure.",
   cta="Relever le Wine Challenge", chips=["10 min", "Votre niveau", "Un parcours sur mesure"],
   play="Apprenez le vin en jouant : quiz, jeux et défis du jour.", playb="Jouer gratuitement",
   acad="Préparez votre examen WSET® avec des outils d’étude structurés et interactifs.", acadb="Réviser le WSET®",
   ben=["Suivez vos progrès", "Visez vos objectifs", "Grimpez au classement de la semaine"], nav=["Accueil", "Play", "Academy", "Progrès"],
   alt="La chèvre de The Wine Goat fait un clin d’œil, un verre de vin rouge à la main, près d’une grappe de raisin noir"),
 'es': dict(h=["¿Cuál es tu", "nivel de vino?"], sub="Acepta el Wine Challenge, descubre tu Wine Goat Index y recibe un itinerario a tu medida.",
   cta="Aceptar el Wine Challenge", chips=["10 min", "Tu nivel", "Un itinerario a tu medida"],
   play="Aprende de vino jugando: quiz, juegos y retos del día.", playb="Jugar gratis",
   acad="Prepara tu examen WSET® con herramientas de estudio estructuradas e interactivas.", acadb="Estudiar para el WSET®",
   ben=["Sigue tu progreso", "Céntrate en tus objetivos", "Sube en la clasificación semanal"], nav=["Inicio", "Play", "Academy", "Progreso"],
   alt="La cabra de The Wine Goat guiña un ojo con una copa de vino tinto, junto a un racimo de uva tinta"),
 'es-ar': dict(h=["¿Cuál es tu", "nivel de vino?"], sub="Aceptá el Wine Challenge, descubrí tu Wine Goat Index y recibí un recorrido a tu medida.",
   cta="Aceptar el Wine Challenge", chips=["10 min", "Tu nivel", "Un recorrido a tu medida"],
   play="Aprendé de vino jugando: quiz, juegos y desafíos del día.", playb="Jugar gratis",
   acad="Prepará tu examen WSET® con herramientas de estudio estructuradas e interactivas.", acadb="Estudiar para el WSET®",
   ben=["Seguí tu progreso", "Enfocate en tus objetivos", "Subí en el ranking de la semana"], nav=["Inicio", "Play", "Academy", "Progreso"],
   alt="La cabra de The Wine Goat guiña un ojo con una copa de vino tinto, junto a un racimo de uva tinta"),
 'de': dict(h=["Was weißt du", "über Wein?"], sub="Mach die Wine Challenge, entdecke deinen Wine Goat Index und erhalte einen Lernpfad nach Maß.",
   cta="Wine Challenge starten", chips=["10 Min.", "Dein Niveau", "Ein Lernpfad nach Maß"],
   play="Wein spielend lernen: Quiz, Spiele und Tagesaufgaben.", playb="Kostenlos spielen",
   acad="Bereite dich mit strukturierten, interaktiven Lernwerkzeugen auf deine WSET®-Prüfung vor.", acadb="Für WSET® lernen",
   ben=["Verfolge deinen Fortschritt", "Konzentriere dich auf deine Ziele", "Steig in der Wochenrangliste auf"], nav=["Start", "Play", "Academy", "Fortschritt"],
   alt="Die Ziege von The Wine Goat zwinkert mit einem Glas Rotwein, neben einer roten Traube"),
 'pt-br': dict(h=["Qual é o seu", "nível de vinho?"], sub="Aceite o Wine Challenge, descubra seu Wine Goat Index e receba uma trilha sob medida.",
   cta="Aceitar o Wine Challenge", chips=["10 min", "Seu nível", "Uma trilha sob medida"],
   play="Aprenda vinho jogando: quizzes, jogos e desafios do dia.", playb="Jogar grátis",
   acad="Prepare-se para a prova WSET® com ferramentas de estudo estruturadas e interativas.", acadb="Estudar para o WSET®",
   ben=["Acompanhe seu progresso", "Foque nos seus objetivos", "Suba no ranking da semana"], nav=["Início", "Play", "Academy", "Progresso"],
   alt="A cabra do The Wine Goat pisca o olho com uma taça de vinho tinto, ao lado de um cacho de uva tinta"),
 'pt': dict(h=["Qual é o teu", "nível de vinho?"], sub="Aceita o Wine Challenge, descobre o teu Wine Goat Index e recebe um percurso à tua medida.",
   cta="Aceitar o Wine Challenge", chips=["10 min", "O teu nível", "Um percurso à tua medida"],
   play="Aprende vinho a jogar: quizzes, jogos e desafios do dia.", playb="Jogar grátis",
   acad="Prepara o teu exame WSET® com ferramentas de estudo estruturadas e interativas.", acadb="Estudar para o WSET®",
   ben=["Acompanha o teu progresso", "Foca-te nos teus objetivos", "Sobe na classificação da semana"], nav=["Início", "Play", "Academy", "Progresso"],
   alt="A cabra do The Wine Goat pisca o olho com um copo de vinho tinto, ao lado de um cacho de uva tinta"),
 'pl': dict(h=["Ile wiesz", "o winie?"], sub="Podejmij Wine Challenge, poznaj swój Wine Goat Index i otrzymaj ścieżkę nauki dopasowaną do siebie.",
   cta="Podejmij Wine Challenge", chips=["10 min", "Twój poziom", "Ścieżka dopasowana do ciebie"],
   play="Poznawaj wino przez zabawę: quizy, gry i codzienne wyzwania.", playb="Graj za darmo",
   acad="Przygotuj się do egzaminu WSET® dzięki uporządkowanym, interaktywnym narzędziom do nauki.", acadb="Ucz się do WSET®",
   ben=["Śledź swoje postępy", "Skup się na swoich celach", "Pnij się w rankingu tygodnia"], nav=["Start", "Play", "Academy", "Postępy"],
   alt="Koza The Wine Goat puszcza oko, trzymając kieliszek czerwonego wina, obok kiści ciemnych winogron"),
}
# 35 more languages: lang|h1a|h1b|sub|chip2|chip3|play|playb|acad|acadb|ben1|ben2|ben3|home|progress|cta|chip1|alt
for _l in (pathlib.Path(__file__).resolve().parent / 'site_i18n' / 'home_hero_v2.txt').read_text(encoding='utf-8').strip().split('\n'):
    _f = _l.split('|')
    T[_f[0]] = dict(h=[_f[1], _f[2]], sub=_f[3], cta=_f[15], chips=[_f[16], _f[4], _f[5]], play=_f[6], playb=_f[7], acad=_f[8], acadb=_f[9],
                    ben=_f[10:13], nav=[_f[13], 'Play', 'Academy', _f[14]], alt=html.unescape(_f[17]))
RTL = {'ar', 'he', 'dv'}
import json
WS = json.loads((pathlib.Path(__file__).resolve().parent / 'site_i18n' / 'home_wset_block.json').read_text(encoding='utf-8'))  # previous hero texts on WSET levels 1-4 (already HTML-escaped)
FILES = {'en': 'index.html', **{k: f'{k}/index.html' for k in T if k != 'en'}}

I = {  # line icons, 24px grid
 'target': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="M11 13l8-8M16 4.5l3.500.5.5 3.500"/></svg>'.replace('3.500.5.5 3.500', '3 .5.5 3'),
 'bolt': '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="M13 2 5 14h6l-1 8 8-12h-6z"/></svg>',
 'bars': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-6M12 20V9M19 20V4"/></svg>',
 'path': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="6" r="2.500"/><path d="M7.500 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5.500"/></svg>'.replace('.500', '.5'),
 'pad': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 5 5v2.500a3.500 3.500 0 0 1-6.300 2.100L14.500 15h-5l-1.200 1.600A3.500 3.500 0 0 1 2 14.500V12a5 5 0 0 1 5-5z"/><path d="M7 10v4M5 12h4M16 11h.01M18.500 13h.01"/></svg>'.replace('.500', '.5'),
 'cap': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 1.500 9 12 14l10.500-5z"/><path d="M6 11.500V16c0 1.400 2.700 2.500 6 2.500s6-1.100 6-2.500v-4.500M22 9v6"/></svg>'.replace('.500', '.5'),
 'cup': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/></svg>',
 'home': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>',
 'rank': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 20V9h6v11M3 20v-7h6M15 20v-5h6v5M2 20h20"/></svg>',
}

CSS = r'''<style id="hv2css">
.hero3 .hv2{padding-top:8px}
.hv2top{display:grid;grid-template-columns:minmax(0,560px) 300px;gap:40px;align-items:center;max-width:900px}
.hero3 .hv2 h1{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(38px,5.4vw,68px)!important;line-height:1.04;color:var(--plum);letter-spacing:-.015em;margin:0}
.hv2 h1 span{display:block;text-wrap:balance}.hero3 .hv2 h1::after,.hero3 .hv2 h1::before{display:none!important;content:none!important}.hero3 .stats3 .g3{display:none}
.hv2ul{display:block;width:min(300px,62%);height:9px;margin:14px 0 18px;background:no-repeat left center/100% 100% url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 9' preserveAspectRatio='none'%3E%3Cpath d='M2 6.500C60 2 190 1.500 298 4' fill='none' stroke='%23d4a23a' stroke-width='3.500' stroke-linecap='round'/%3E%3C/svg%3E")}
.hv2sub{font:400 clamp(17px,1.5vw,20px)/1.5 Fraunces,Georgia,serif;color:var(--ink);max-width:30em;margin:0}
.hv2goat{width:100%;max-width:300px;height:auto;justify-self:center;filter:drop-shadow(0 22px 26px rgba(62,15,34,.18))}
.hv2cta{display:flex;align-items:center;justify-content:center;gap:14px;margin:18px 0 0;max-width:760px;min-height:68px;padding:14px 26px;border-radius:999px;background:linear-gradient(180deg,#a3264f,#7d1838);color:#fff;font:700 clamp(19px,2vw,25px)/1.15 Fraunces,Georgia,serif;text-decoration:none;box-shadow:0 16px 30px -14px rgba(125,24,56,.75);transition:transform .15s}
.hv2cta:hover{transform:translateY(-2px)}.hv2cta:focus-visible,.hv2c:focus-visible,.hv2nav a:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.hv2 svg{width:1.25em;height:1.25em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
.hv2 svg .f{fill:currentColor;stroke:none}
.hv2cta svg{width:1.45em;height:1.45em}
.hv2chips{list-style:none;display:flex;flex-wrap:wrap;gap:6px 0;margin:16px 0 0;padding:0;max-width:760px;justify-content:center;color:var(--ink);font-size:15.5px}
.hv2chips li{display:flex;align-items:center;gap:8px;padding:2px 18px}
.hv2chips li+li{border-left:1px solid var(--line)}
.hv2chips svg{color:#b8862b}
.hv2cards{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:30px 0 0;max-width:900px}
.hv2c{position:relative;display:flex;flex-direction:column;min-height:330px;padding:26px 26px 22px;border-radius:24px;text-decoration:none;overflow:hidden;isolation:isolate;transition:transform .15s,box-shadow .15s}
.hv2c:hover{transform:translateY(-3px)}
.hv2c::after{content:"";position:absolute;left:0;right:0;bottom:0;height:46%;z-index:-1;background:no-repeat bottom/100% 100%}
.hv2c.play{background:linear-gradient(180deg,#fbf1dc,#f4e2bd);color:var(--plum);box-shadow:0 14px 30px -20px rgba(150,110,40,.6)}
.hv2c.play::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 180' preserveAspectRatio='none'%3E%3Cpath d='M0 90C70 50 130 70 200 60s140-40 200-10v140H0z' fill='%23ecd49c' opacity='.7'/%3E%3Cpath d='M0 125c80-40 150-10 230-28s120-20 170-8v91H0z' fill='%23e2c27c' opacity='.75'/%3E%3Cpath d='M0 150c90-26 190-10 270-24s90-10 130-6v60H0z' fill='%23d6ae5c' opacity='.55'/%3E%3C/svg%3E")}
.hv2c.acad{background:linear-gradient(180deg,#8f2146,#6c1532);color:#fff;box-shadow:0 16px 32px -20px rgba(62,15,34,.9)}
.hv2c.acad::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 180' preserveAspectRatio='none'%3E%3Cpath d='M0 95C80 60 140 85 210 70s130-35 190-12v122H0z' fill='%235a0f28' opacity='.55'/%3E%3Cpath d='M0 135c90-34 170-8 250-24s100-16 150-6v75H0z' fill='%234a0b20' opacity='.6'/%3E%3C/svg%3E")}
.hv2c>svg{width:54px;height:54px;stroke-width:1.6}
.hv2c.play>svg{color:#8c1d40}.hv2c.acad>svg{color:#f3d58c}
.hv2c b{font:800 clamp(27px,2.6vw,36px)/1.1 Fraunces,Georgia,serif;margin:14px 0 8px}
.hv2c>span{font-size:17.5px;line-height:1.45;max-width:19em}
.hv2c.play>span{color:#5b4a3a}.hv2c.acad>span{color:#f6e3e9}
.hv2c i{font-style:normal;margin-top:auto;align-self:stretch;text-align:center;border-radius:999px;padding:13px 16px;font:700 18px/1.2 "DM Sans",system-ui,sans-serif}
.hv2c.play i{border:2px solid #8c1d40;color:#7d1838;background:rgba(255,250,240,.55)}
.hv2c.acad i{background:#fff;color:#7d1838}
.hv2ws{max-width:900px;margin:34px 0 0}.hv2ws .kick3{margin:0 0 8px}.hero3 .hv2ws h2{text-align:start;font:800 clamp(25px,3vw,36px)/1.12 Fraunces,Georgia,serif;color:var(--plum);margin:0 0 10px;letter-spacing:-.01em}.hv2ws .knowq{margin:6px 0 8px;text-align:start}.hv2wsp{margin:0;color:var(--mut);font-size:17px;line-height:1.6;max-width:46em}
.hv2ben{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);margin:30px 0 4px;padding:0;max-width:900px;text-align:center;font-weight:600;color:var(--ink);font-size:16px;line-height:1.3}
.hv2ben li{display:flex;flex-direction:column;align-items:center;gap:10px;padding:4px 14px}
.hv2ben li+li{border-left:1px solid var(--line)}
.hv2ben svg{width:38px;height:38px;color:#b8862b;stroke-width:1.5}.hv2ben li:nth-child(2) svg{color:#8c1d40}
.hv2nav{display:none}
@media (max-width:860px){
 .hv2top{grid-template-columns:1.25fr .75fr;gap:8px}
 .hv2goat{max-width:230px}
 .hv2sub{font-size:16.5px}
}
@media (max-width:640px){
 .hero3 .hv2 h1{font-size:clamp(27px,8.3vw,36px)!important}
 .hv2top{grid-template-columns:1fr 30%;align-items:start;gap:4px}.hv2sub{grid-column:1/-1}.hv2tx{display:contents}.hv2tx h1{grid-column:1;align-self:center}.hv2ul{grid-column:1/-1;margin:10px 0 12px}.hv2goat{grid-column:2;grid-row:1}
 .hv2goat{margin-top:6px}
 .hv2cta{min-height:60px;font-size:19px;gap:10px;padding:12px 18px}
 .hv2chips{font-size:12.5px;row-gap:4px}.hv2chips li{padding:2px 7px;gap:5px;white-space:nowrap}.hv2chips svg{width:1.1em;height:1.1em}
 .hv2cards{gap:10px}
 .hv2c{min-height:280px;padding:16px 12px 12px;border-radius:20px}
 .hv2c>svg{width:42px;height:42px}
 .hv2c b{font-size:clamp(17px,5.1vw,21px);margin:10px 0 6px;letter-spacing:-.02em;white-space:nowrap}.hero3{padding-top:8px!important}
 .hv2c>span{font-size:13.5px;margin-bottom:14px}
 .hv2c i{font-size:14.5px;padding:11px 6px}
 .hv2ws{margin-top:26px}.hv2wsp{font-size:15.5px}
 .hv2ben{font-size:13.5px}.hv2ben li{padding:4px 6px}.hv2ben svg{width:32px;height:32px}
 .hv2nav{display:grid;grid-template-columns:repeat(4,1fr);position:fixed;left:0;right:0;bottom:0;z-index:60;background:rgba(253,248,243,.96);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
 .hv2nav a{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;color:#6b4a3a;text-decoration:none;font:600 12px/1.2 "DM Sans",system-ui,sans-serif;border-top:3px solid transparent;margin-top:-7px}
 .hv2nav a[aria-current]{color:#8c1d40;border-top-color:#8c1d40}
 .hv2nav svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .hv2nav a[aria-current] svg{fill:currentColor}
 body.h3{padding-bottom:calc(66px + env(safe-area-inset-bottom))}
}
@media (max-width:360px){.hv2chips li:nth-child(1){display:none}.hv2chips li:nth-child(2){border-left:0}}
@media (prefers-reduced-motion:reduce){.hv2cta,.hv2c{transition:none}}
</style>'''.replace('.500', '.5')


def build(lang, app, pre):
    t = T[lang]; e = html.escape; ar = '←' if lang in RTL else '→'
    know = f'<p class="knowq"><a href="{app}#go=lvquick">{WS[lang]["know"]}</a></p>' if WS[lang].get('know') else ''
    papp = app + '?lang=pl' if lang == 'pl' and '?' not in app else app   # Goat Play has Polish; the rest of the app does not yet
    li = lambda ic, tx: f'<li>{I[ic]}<span>{e(tx)}</span></li>'
    hero = f'''<!--hv2--><div class="w hv2">
 <div class="hv2top">
  <div class="hv2tx"><h1><span>{e(t['h'][0])}</span><span>{e(t['h'][1])}</span></h1><i class="hv2ul" aria-hidden="true"></i><p class="hv2sub">{e(t['sub'])}</p></div>
  <img class="hv2goat" src="{pre}img/goat-cheers.webp" alt="{e(t['alt'])}" width="560" height="760" fetchpriority="high" decoding="async">
 </div>
 <a class="hv2cta" href="{app}#go=lvquick">{I['target']}<span>{e(t['cta'])} {ar}</span></a>
 <ul class="hv2chips">{li('bolt', t['chips'][0])}{li('bars', t['chips'][1])}{li('path', t['chips'][2])}</ul>
 <div class="hv2cards">
  <a class="hv2c play" href="{papp}#go=play&amp;mode=play">{I['pad']}<b>Goat Play</b><span>{e(t['play'])}</span><i>{e(t['playb'])} {ar}</i></a>
  <a class="hv2c acad" href="{app}#go=start&amp;mode=exam">{I['cap']}<b>Goat Academy</b><span>{e(t['acad'])}</span><i>{e(t['acadb'])} {ar}</i></a>
 </div>
 <div class="hv2ws"><p class="kick3">{WS[lang]['kick']}</p>{know}<h2>{WS[lang]['h']}</h2><p class="hv2wsp">{WS[lang]['sub']}</p></div>
 <ul class="hv2ben">{li('cup', t['ben'][0])}{li('target', t['ben'][1])}{li('rank', t['ben'][2])}</ul>
</div><!--/hv2-->
'''
    if lang in RTL: hero = hero.replace('WSET®', '<bdi>WSET®</bdi>')
    n = t['nav']
    nav = (f'<!--hv2nav--><nav class="hv2nav" aria-label="The Wine Goat"><a href="#main" aria-current="page">{I["home"]}<span>{e(n[0])}</span></a>'
           f'<a href="{papp}#go=play&amp;mode=play">{I["pad"]}<span>{e(n[1])}</span></a>'
           f'<a href="{app}#go=start&amp;mode=exam">{I["cap"]}<span>{e(n[2])}</span></a>'
           f'<a href="{app}">{I["bars"]}<span>{e(n[3])}</span></a></nav><!--/hv2nav-->')
    return hero, nav


def main():
    for lang, rel in FILES.items():
        p = ROOT / rel; s = p.read_text(encoding='utf-8')
        m = re.search(r'href="([^"]*app/(?:\?lang=[a-zA-Z-]+)?)#go=', s)
        app = m.group(1); pre = '../' if '/' in rel else ''
        hero, nav = build(lang, app, pre)
        if '<!--hv2-->' in s:
            s = re.sub(r'<!--hv2-->.*?<!--/hv2-->\n?', lambda _: hero, s, flags=re.S)
        else:
            a = s.index('<div class="w hgrid">'); b = s.index('<div class="w stats3">', a)
            s = s[:a] + hero + s[b:]
        s = re.sub(r'<!--hv2nav-->.*?<!--/hv2nav-->', '', s, flags=re.S)
        s = re.sub(r'<style id="hv2css">.*?</style>', '', s, flags=re.S)
        s = s.replace('</head>', CSS + '</head>', 1).replace('</body>', nav + '</body>', 1)
        p.write_text(s, encoding='utf-8'); print('ok', rel)


if __name__ == '__main__':
    main()
