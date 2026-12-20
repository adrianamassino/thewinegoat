# -*- coding: utf-8 -*-
"""Full-length mock exam pages for Level 1 (30 questions) and Level 2 (50 questions), in every language the app has the
questions in. Each page is built from that language's Level 3 mock exam page (same header, footer, styles and scripts),
with its own title, texts (tools/seo2/mock_txt.py), questions (tools/seo2/mock_qs.json, from node tools/seo2/mock_qs.js),
hreflang, structured data and related links. Also: adds the page to the footer directory of every page of the language,
and to the language sitemap. Idempotent; run again after any build that regenerates footers or sitemaps.
Run from the repo root:  node tools/seo2/mock_qs.js && python3 tools/seo2/mocklv.py"""
import json, os, re, html, glob, sys
sys.path.insert(0, 'tools/seo2'); from mock_txt import T
e = html.escape
SITE = 'https://thewinegoat.com'; DATE = '2026-12-13'
QS = json.load(open('tools/seo2/mock_qs.json', encoding='utf8'))
HC = {'en': 'What the {Q} questions cover', 'it': 'Che cosa coprono le {Q} domande', 'fr': 'Ce que couvrent les {Q} questions', 'es': 'Qué cubren las {Q} preguntas', 'es-ar': 'Qué cubren las {Q} preguntas', 'de': 'Was die {Q} Fragen abdecken', 'nl': 'Wat de {Q} vragen behandelen', 'pt': 'O que as {Q} perguntas abrangem', 'pt-br': 'O que as {Q} perguntas abrangem', 'el': 'Τι καλύπτουν οι {Q} ερωτήσεις', 'ja': '{Q}問の出題範囲', 'ko': '{Q}문제의 출제 범위', 'zh-hant': '{Q} 題的出題範圍', 'th': 'เนื้อหาที่ข้อสอบ {Q} ข้อครอบคลุม', 'tr': '{Q} soru neleri kapsıyor'}
SH = {'en': ('Challenge a friend', 'I scored {n}/{t} on this {LV} mock exam. Can you beat me?', 'Link copied'), 'it': ('Sfida un amico', 'Ho fatto {n}/{t} in questa simulazione {LV}. Riesci a fare meglio?', 'Link copiato'), 'fr': ('Défier un ami', 'J’ai eu {n}/{t} à cet examen blanc {LV}. Tu fais mieux ?', 'Lien copié'), 'es': ('Reta a un amigo', 'He sacado {n}/{t} en este simulacro {LV}. ¿Me superas?', 'Enlace copiado'), 'es-ar': ('Desafiá a un amigo', 'Saqué {n}/{t} en este simulacro {LV}. ¿Me superás?', 'Enlace copiado'), 'de': ('Fordere einen Freund heraus', 'Ich habe {n}/{t} in dieser {LV} Probeprüfung. Schaffst du mehr?', 'Link kopiert'), 'nl': ('Daag een vriend uit', 'Ik haalde {n}/{t} op dit {LV} proefexamen. Doe jij het beter?', 'Link gekopieerd'), 'pt': ('Desafia um amigo', 'Fiz {n}/{t} neste exame simulado {LV}. Consegues fazer melhor?', 'Ligação copiada'), 'pt-br': ('Desafie um amigo', 'Fiz {n}/{t} neste simulado {LV}. Você consegue fazer melhor?', 'Link copiado'), 'el': ('Προκάλεσε έναν φίλο', 'Έκανα {n}/{t} σε αυτή τη δοκιμαστική εξέταση {LV}. Μπορείς καλύτερα;', 'Ο σύνδεσμος αντιγράφηκε'), 'ja': ('友だちに挑戦状を送る', 'この{LV}模擬試験で{n}/{t}でした。あなたは超えられる？', 'リンクをコピーしました'), 'ko': ('친구에게 도전하기', '이 {LV} 모의고사에서 {n}/{t}점을 받았어요. 저를 이길 수 있나요?', '링크를 복사했어요'), 'zh-hant': ('挑戰朋友', '我在這份 {LV} 模擬考試拿到 {n}/{t}。你能贏過我嗎？', '已複製連結'), 'th': ('ท้าเพื่อน', 'ฉันได้ {n}/{t} ในข้อสอบจำลอง {LV} ชุดนี้ คุณทำได้ดีกว่านี้ไหม', 'คัดลอกลิงก์แล้ว'), 'tr': ('Bir arkadaşına meydan oku', 'Bu {LV} deneme sınavında {n}/{t} yaptım. Beni geçebilir misin?', 'Bağlantı kopyalandı')}
FACTS = {1: dict(Q=30, M=45, P=70, K=21), 2: dict(Q=50, M=60, P=55, K=28)}
HREF = {'zh-hant': 'zh-Hant', 'es-ar': 'es-AR', 'pt-br': 'pt-BR'}
ALSO = {'es-ar': ['es-UY']}
en3 = open('wset-level-3-mock-exam/index.html', encoding='utf8').read()
L3 = {}
for code, url in re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="https://thewinegoat\.com([^"]+)"', en3):
    L3[code.lower()] = url
def slug(l, n):
    u = L3[HREF.get(l, l).lower()]; i = u.rstrip('/').rfind('/') + 1
    return u[:i] + u[i:].replace('3', str(n), 1)

def fill(s, l, n):
    F = FACTS[n]; lv = T[l]['lv'].replace('{N}', str(n))
    return s.replace('{LV}', lv).replace('{Q}', str(F['Q'])).replace('{M}', str(F['M'])).replace('{P}', str(F['P'])).replace('{K}', str(F['K'])).replace('{G}', T[l]['g%d' % n])

def build(l, n, langs):
    X = T[l]; f = lambda s: fill(s, l, n); url = slug(l, n); src = L3[HREF.get(l, l).lower()]
    s = open('.' + src + 'index.html', encoding='utf8').read()
    title, desc, h1 = f(X['title']), f(X['desc']), f(X['h1'])
    home = open(('.' if l == 'en' else './' + l) + '/index.html', encoding='utf8').read()
    og = re.search(r'<meta property="og:image" content="([^"]+)"', home).group(1)
    # ---- head
    s = re.sub(r'<title>.*?</title>', '<title>' + e(title) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + e(desc) + '">', s, count=1)
    s = re.sub(r'<meta name="keywords" content="[^"]*">', '', s, count=1)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="' + SITE + url + '">', s, count=1)
    s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]+">)+', '\x00', s, count=1)
    alts = ''.join(f'<link rel="alternate" hreflang="{c}" href="{SITE}{slug(x, n)}">' for x in langs for c in [HREF.get(x, x)] + ALSO.get(x, []))
    s = s.replace('\x00', alts + f'<link rel="alternate" hreflang="x-default" href="{SITE}{slug("en", n)}">')
    for prop, val in (('og:title', title), ('og:description', desc), ('og:url', SITE + url), ('og:image', og), ('twitter:title', title), ('twitter:description', desc), ('twitter:image', og)):
        s = re.sub(r'<meta (property|name)="' + prop + r'" content="[^"]*">', lambda m: f'<meta {m.group(1)}="{prop}" content="{e(val)}">', s)
    s = re.sub(r'<meta property="og:image:(alt|width|height)" content="[^"]*">', '', s)
    s = re.sub(r'<script type="application/ld\+json" id="twg-image-ld">.*?</script>', '', s, flags=re.S)
    qs = QS['w%d' % n]['langs'][l]; faq = [[f(q), f(a)] for q, a in X['faq']]
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': SITE + url, 'url': SITE + url, 'name': title, 'description': desc, 'inLanguage': HREF.get(l, l), 'dateModified': DATE,
         'isPartOf': {'@type': 'WebSite', 'name': 'The Wine Goat', 'url': SITE + '/'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'The Wine Goat', 'item': SITE + ('/' if l == 'en' else f'/{l}/')}, {'@type': 'ListItem', 'position': 2, 'name': h1, 'item': SITE + url}]},
        {'@type': 'Quiz', 'name': h1, 'inLanguage': HREF.get(l, l), 'educationalLevel': 'beginner' if n == 1 else 'intermediate', 'about': {'@type': 'Thing', 'name': 'Wine'},
         'hasPart': [{'@type': 'Question', 'eduQuestionType': 'Multiple choice', 'text': q[2], 'acceptedAnswer': {'@type': 'Answer', 'text': q[3][q[4]], 'answerExplanation': {'@type': 'Comment', 'text': q[5]}},
                      'suggestedAnswer': [{'@type': 'Answer', 'text': o} for i, o in enumerate(q[3]) if i != q[4]]} for q in qs[:10]]},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}]}
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>', s, count=1, flags=re.S)
    # ---- body: the words the template already has (show the answer, answer, why, score, FAQ heading, checked note)
    show = re.search(r'<details class="sq-a"><summary>(.*?)</summary><p><strong>(.*?)</strong>.*?</p><p><strong>(.*?)</strong>', s, re.S).groups()
    tpl = re.search(r'<p class="sq-score" hidden data-tpl="([^"]*)">', s).group(1)
    verif = re.search(r'<p class="tverif">.*?</p>', s, re.S); verif = verif.group(0) if verif else ''
    gcta = re.search(r'<!--gcta-->.*?<!--/gcta-->', s, re.S); gcta = gcta.group(0).replace('lvl=3', f'lvl={n}') if gcta else ''
    cta = re.search(r'<section class="seocta">.*?</section>', s, re.S)
    if not cta:   # a language whose Level 3 mock page has no closing call to action (es-ar): the one of its exam-format page
        alt = [p for p in sorted(glob.glob(f'{l}/*/index.html')) if '<section class="seocta">' in open(p, encoding='utf8').read() and 'lvl=3' in open(p, encoding='utf8').read()]
        cta = re.search(r'<section class="seocta">.*?</section>', open(alt[0], encoding='utf8').read(), re.S)
    cta = re.sub(r'lvl=(3|s1|s2|4)\b', f'lvl={n}', cta.group(0))
    faqh = re.search(r'</section><section class="seosec"><h2>([^<]*)</h2><details class="faqi">', s).group(1)
    foot = s[s.index('</main>'):]
    # related: every guide of this level (from the footer directory of the language) + the other mock exams
    fg = re.search(r'<details class="fg fg-l%d"[^>]*><summary>(.*?)</summary><ul>(.*?)</ul>' % n, foot, re.S)
    rel = [(h, t) for h, t in re.findall(r'<li><a href="([^"]+)">(.*?)</a></li>', fg.group(2)) if h != url]
    other = 2 if n == 1 else 1
    rel += [(slug(l, other), fill(X['h1'], l, other))] if l in QS['w%d' % other]['langs'] else []
    rel += [(src, re.search(r'<h1>(.*?)</h1>', s, re.S).group(1))]
    Q = lambda i, q: (f'<article class="sq" data-id="{q[0]}"><h3><span class="sqn">{i}</span> {e(q[2])}</h3><ol class="sq-os" type="A">' +
        ''.join(f'<li><button type="button" class="sq-o" data-ok="{1 if k == q[4] else 0}">{e(o)}</button></li>' for k, o in enumerate(q[3])) +
        f'</ol><details class="sq-a"><summary>{show[0]}</summary><p><strong>{show[1]}</strong> {e(q[3][q[4]])}</p><p><strong>{show[2]}</strong> {e(q[5])}</p></details></article>')
    art = (f'<h1>{e(h1)}</h1>{verif}<p class="lead">{e(f(X["lead"]))}</p><p class="lead">{e(f(X["lead2"]))}</p>{gcta}'
           f'<section class="seosec"><ul class="tips">' + ''.join(f'<li>{e(f(t))}</li>' for t in X['tips']) + '</ul></section>'
           f'<section class="seosec"><h2>{e(f(X["hq"]))}</h2><div class="sqs mock">' + ''.join(Q(i + 1, q) for i, q in enumerate(qs)) +
           f'</div><p class="sq-score" hidden data-tpl="{tpl}" data-sbtn="{e(SH[l][0])}" data-smsg="{e(f(SH[l][1]))}" data-scop="{e(SH[l][2])}" data-surl="{SITE}{url}"></p></section>'
           + f'<section class="seosec"><h2>{e(f(HC[l]))}</h2><table class="lvtab"><tbody>' + ''.join(f'<tr><td>{e(QS["w%d" % n]["tn"][l][g])}</td><td>{k}</td></tr>' for g, k in QS['w%d' % n]['groups']) + '</tbody></table></section>'
           + ''.join(f'<section class="seosec"><h2>{e(f(X[a]))}</h2><p>{e(f(X[b]))}</p></section>' for a, b in (('hf', 'pf'), ('hu', 'pu'), ('hs', 'ps')))
           + cta + f'<section class="seosec"><h2>{faqh}</h2>' + ''.join(f'<details class="faqi"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in faq) + '</section>'
           + f'<section class="seosec rel"><h2>{fg.group(1)}</h2><ul class="rel-l">' + ''.join(f'<li><a href="{h}">{t}</a></li>' for h, t in rel) + '</ul></section>')
    a0 = s.index('<h1>'); a1 = s.index('</article></main>') if '</article></main>' in s else s.index('</article>', s.rindex('<section class="seosec rel"'))
    s = s[:a0] + art + s[a1:]
    s = re.sub(r'(<nav class="crumbs"[^>]*><ol>.*?<li aria-current="page">).*?(</li>)', lambda m: m.group(1) + e(h1) + m.group(2), s, count=1, flags=re.S)
    s = s.replace('<article class="wrap seo-a">', '<article class="wrap seo-a" data-noquiz>', 1)
    os.makedirs('.' + url, exist_ok=True); open('.' + url + 'index.html', 'w', encoding='utf8').write(s)
    return url, h1, len(re.sub(r'<[^>]+>', ' ', art).split())

def footer_and_sitemap(l, n, url, h1):
    """the new page in the level's list of the footer directory, on every page of the language; and in its sitemap"""
    pages = glob.glob('index.html' if l == 'en' else f'{l}/index.html') + (glob.glob('*/index.html') + glob.glob('wset-3-questions/*/index.html') if l == 'en' else glob.glob(f'{l}/**/index.html', recursive=True))
    k = 0; li = f'<li><a href="{url}">{e(h1)}</a></li>'
    for p in set(pages):
        if l == 'en' and (p.split('/')[0] in ('app', 'admin', 'tools', 'social', 'mobile', 'scratchpad') or re.match(r'^[a-z]{2}(-[a-z]{2,4})?/', p) and not p.startswith('wset')): continue
        s = open(p, encoding='utf8').read()
        if f'href="{url}"' in s[s.find('<!--fguides-->') if '<!--fguides-->' in s else len(s):]: continue
        m = re.search(r'(<details class="fg fg-l%d"[^>]*><summary>.*?</summary><ul>.*?)(</ul>)' % n, s, re.S)
        if not m or 'lang="%s"' % HREF.get(l, l) not in s[:300] and 'lang="%s"' % l not in s[:300]: continue
        s = s[:m.end(1)] + li + s[m.end(1):]; open(p, 'w', encoding='utf8').write(s); k += 1
    sm = 'sitemap-%s.xml' % ({'es': 'es-es'}.get(l, l)); x = open(sm, encoding='utf8').read()
    if SITE + url + '<' not in x:
        x = x.replace('</urlset>', f'<url><loc>{SITE}{url}</loc><lastmod>{DATE}</lastmod></url>\n</urlset>'); open(sm, 'w', encoding='utf8').write(x)
    return k

if __name__ == '__main__':
    for n in (1, 2):
        langs = [l for l in QS['w%d' % n]['langs'] if l in T]
        for l in langs:
            url, h1, w = build(l, n, langs)
            k = footer_and_sitemap(l, n, url, h1)
            print(f'L{n} {l:8s} {url:45s} words {w:5d}  footer links +{k}')
