#!/usr/bin/env python3
"""Link preview (WhatsApp, Instagram, Facebook) and search description of the homes:
says what the app does today - learn wine by playing (Goat Play) or prepare WSET (Goat Academy).
The <title> is left as it is. Builds img/og2-<lang>.png with Playwright when --images is passed. Idempotent."""
import re, sys, html, pathlib, subprocess, json
ROOT = pathlib.Path(__file__).resolve().parent.parent
T = {
 'en': ("The Wine Goat: learn wine by playing, or prepare for WSET", "Short daily games, a daily challenge and a weekly ranking with Goat Play. Preparing WSET Level 1, 2, 3 or the Diploma? Goat Academy has explained questions, mock exams, flashcards and a study plan. Free to start.", "Learn wine by playing", "Daily games · Weekly ranking · WSET® prep"),
 'it': ("The Wine Goat: impara il vino giocando, o preparati al WSET", "Giochi brevi ogni giorno, la sfida del giorno e la classifica della settimana con Goat Play. Prepari il WSET 1, 2, 3 o il Diploma? Goat Academy ha quiz con spiegazione, simulazioni, flashcard e un piano di studio. Inizia gratis.", "Impara il vino giocando", "Giochi ogni giorno · Classifica della settimana · Preparazione WSET®"),
 'fr': ("The Wine Goat : apprenez le vin en jouant, ou préparez le WSET", "Des jeux courts chaque jour, le défi du jour et le classement de la semaine avec Goat Play. Vous préparez le WSET 1, 2, 3 ou le Diploma ? Goat Academy propose des quiz expliqués, des examens blancs, des flashcards et un plan de révision. Gratuit pour commencer.", "Apprenez le vin en jouant", "Jeux quotidiens · Classement de la semaine · Préparation WSET®"),
 'es': ("The Wine Goat: aprende de vino jugando, o prepara el WSET", "Juegos cortos cada día, el reto del día y la clasificación semanal con Goat Play. ¿Preparas el WSET 1, 2, 3 o el Diploma? Goat Academy tiene preguntas con explicación, simulacros, flashcards y un plan de estudio. Empieza gratis.", "Aprende de vino jugando", "Juegos diarios · Clasificación semanal · Preparación WSET®"),
 'es-ar': ("The Wine Goat: aprendé de vino jugando, o prepará el WSET", "Juegos cortos todos los días, el desafío del día y el ranking de la semana con Goat Play. ¿Preparás el WSET 1, 2, 3 o el Diploma? Goat Academy tiene preguntas con explicación, simulacros, flashcards y un plan de estudio. Empezá gratis.", "Aprendé de vino jugando", "Juegos diarios · Ranking de la semana · Preparación WSET®"),
 'de': ("The Wine Goat: Wein spielend lernen oder für WSET lernen", "Kurze Spiele für jeden Tag, die Tagesaufgabe und die Wochenrangliste mit Goat Play. Du bereitest WSET Level 1, 2, 3 oder das Diploma vor? Goat Academy bietet erklärte Fragen, Probeprüfungen, Lernkarten und einen Lernplan. Kostenlos starten.", "Wein spielend lernen", "Tägliche Spiele · Wochenrangliste · WSET®-Vorbereitung"),
 'pt-br': ("The Wine Goat: aprenda vinho jogando, ou prepare o WSET", "Jogos curtos todos os dias, o desafio do dia e o ranking da semana com o Goat Play. Vai fazer o WSET 1, 2, 3 ou o Diploma? O Goat Academy tem perguntas explicadas, simulados, flashcards e um plano de estudo. Comece grátis.", "Aprenda vinho jogando", "Jogos diários · Ranking da semana · Preparação WSET®"),
 'pt': ("The Wine Goat: aprende vinho a jogar, ou prepara o WSET", "Jogos curtos todos os dias, o desafio do dia e a classificação da semana com o Goat Play. Vais fazer o WSET 1, 2, 3 ou o Diploma? O Goat Academy tem perguntas explicadas, exames simulados, flashcards e um plano de estudo. Começa grátis.", "Aprende vinho a jogar", "Jogos diários · Classificação da semana · Preparação WSET®"),
 'pl': ("The Wine Goat: poznawaj wino przez zabawę albo przygotuj się do WSET", "Krótkie gry na każdy dzień, wyzwanie dnia i ranking tygodnia w Goat Play. Przygotowujesz się do WSET 1, 2, 3 lub Diploma? Goat Academy to pytania z wyjaśnieniami, egzaminy próbne, fiszki i plan nauki. Zacznij za darmo.", "Poznawaj wino przez zabawę", "Codzienne gry · Ranking tygodnia · Przygotowanie do WSET®"),
}
PAGE = '''<!doctype html><meta charset="utf8"><style>
@font-face{font-family:Fr;src:url(file://%(root)s/fonts/fraunces-800.woff2);font-weight:800}
body{margin:0;width:1200px;height:630px;background:linear-gradient(135deg,#8f2146,#5c0f2a);color:#fff;font-family:Fr,Georgia,serif;overflow:hidden;position:relative}
.wm{position:absolute;left:70px;top:56px;height:92px}
h1{position:absolute;left:70px;top:190px;width:600px;margin:0;font-size:%(fs)spx;line-height:1.04;font-weight:800;letter-spacing:-.01em}
i{position:absolute;left:70px;top:%(uy)spx;width:300px;height:8px;border-radius:8px;background:#d4a23a}
p{position:absolute;left:70px;bottom:58px;width:720px;margin:0;font:600 30px/1.3 system-ui,sans-serif;color:#f6dfe6}
.g{position:absolute;right:20px;bottom:-30px;height:620px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35))}
.d{position:absolute;right:-80px;top:-80px;width:620px;height:620px;border-radius:50%%;background:radial-gradient(circle,#f3d58c33,#f3d58c00 70%%)}
</style><div class="d"></div><img class="wm" src="file://%(root)s/img/wordmark-light.webp"><h1>%(h)s</h1><i></i><p>%(p)s</p><img class="g" src="file://%(root)s/img/goat-cheers.webp">'''

def images():
    tmp = ROOT / 'tools' / '_og2.html'; jobs = []
    for l, (_, _, h, p) in T.items():
        fs = 78 if len(h) <= 22 else 70 if len(h) <= 25 else 62
        lines = 2 if len(h) > 13 else 1
        f = ROOT / 'tools' / f'_og2-{l}.html'
        f.write_text(PAGE % dict(root=ROOT, h=html.escape(h), p=html.escape(p), fs=fs, uy=190 + int(fs * 1.04 * (2 if len(h) > 11 else 1)) + 26), encoding='utf-8')
        jobs.append((str(f), str(ROOT / 'img' / f'og2-{l}.png')))  # converted to .jpg below
    js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});for(const [f,o] of %s){await p.goto('file://'+f);await p.waitForTimeout(400);await p.screenshot({path:o});}await b.close();})();" % json.dumps(jobs)
    subprocess.run(['node', '-e', js], check=True)
    from PIL import Image
    for f, o in jobs:
        pathlib.Path(f).unlink(); Image.open(o).convert('RGB').save(o[:-4] + '.jpg', quality=86, optimize=True); pathlib.Path(o).unlink()

def meta(s, pat, val):
    return re.sub(pat, lambda m: m.group(1) + html.escape(val, quote=True) + m.group(2), s, count=1)

def main():
    if '--images' in sys.argv: images()
    for l, (title, desc, _, _) in T.items():
        p = ROOT / ('index.html' if l == 'en' else f'{l}/index.html'); s = p.read_text(encoding='utf-8')
        s = meta(s, r'(<meta name="description" content=")[^"]*(")', desc)
        s = meta(s, r'(<meta property="og:title" content=")[^"]*(")', title)
        s = meta(s, r'(<meta property="og:description" content=")[^"]*(")', desc)
        s = meta(s, r'(<meta name="twitter:title" content=")[^"]*(")', title)
        s = meta(s, r'(<meta name="twitter:description" content=")[^"]*(")', desc)
        s = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")', lambda m: m.group(1) + f'https://thewinegoat.com/img/og2-{l}.jpg' + m.group(2), s)
        p.write_text(s, encoding='utf-8'); print('ok', l)

if __name__ == '__main__':
    main()
