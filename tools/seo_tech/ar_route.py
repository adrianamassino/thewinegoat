# -*- coding: utf-8 -*-
"""thewinegoat.com/ar belongs to Argentina (owner's decision, Dec 2026); the Arabic site lives at /ar-ae/.

In the REPOSITORY nothing changes: every page builder and every check still knows Arabic as the language 'ar' in the
folder ar/. The move happens only on the copy that is PUBLISHED: .github/workflows/pages-deploy.yml runs

    python3 tools/seo_tech/ar_route.py --apply     # on the checkout of the deploy job, never committed
    python3 tools/seo_tech/sitemaps.py --quiet
    python3 tools/seo_tech/ar_route.py --check     # the deploy stops if the published layout is not in place

Never run --apply in a working copy you commit from (if you did: --restore, or git checkout).

--apply:  ar/ (Arabic pages) -> ar-ae/ ; every link and URL to /ar/… in the site -> /ar-ae/… ;
          ar/index.html becomes a redirect to the Argentine home /es-ar/ ; every old Arabic address ar/<page>/ keeps
          working as a redirect to /ar-ae/<page>/ (links already known to Google and to people are not lost).
--restore: the exact reverse. Both are safe to run twice.
The pages keep lang="ar" and hreflang="ar": only the folder changes."""
import os, re, shutil, sys

SRC, DST, TARGET = 'ar', 'ar-ae', '/es-ar/'
SKIP = {'.git', 'node_modules', 'tools', 'social', 'supabase', 'mobile', '.github'}
EXT = ('.html', '.xml', '.txt', '.webmanifest')
FWD = [('thewinegoat.com/%s/' % SRC, 'thewinegoat.com/%s/' % DST), ('"/%s/' % SRC, '"/%s/' % DST), ("'/%s/" % SRC, "'/%s/" % DST),
       ('url=/%s/' % SRC, 'url=/%s/' % DST)]
MARK = '<!-- ar-route -->'


def stub(url, lang, label):
    return ('<!DOCTYPE html><html lang="%s"><head><meta charset="utf-8"><title>The Wine Goat</title>%s\n'
            '<link rel="icon" href="/favicon.ico" sizes="any"><link rel="canonical" href="https://thewinegoat.com%s">'
            '<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=%s">'
            '<script>location.replace("%s"+location.hash)</script></head><body><a href="%s">%s</a></body></html>\n'
            % (lang, MARK, url, url, url, url, label))


def is_stub(path):
    return os.path.isfile(path) and MARK in open(path, encoding='utf8').read(2000)


def site_files():
    for top in sorted(os.listdir('.')):
        if top in SKIP or top.startswith('.'):
            continue
        if os.path.isfile(top):
            if top.endswith(EXT):
                yield top
            continue
        for d, dirs, files in os.walk(top):
            dirs[:] = [x for x in dirs if x not in SKIP]
            for f in files:
                if f.endswith(EXT):
                    yield os.path.join(d, f)


def rewrite(pairs):
    n = 0
    for p in site_files():
        try:
            s = open(p, encoding='utf8').read()
        except UnicodeDecodeError:
            continue
        t = s
        for a, b in pairs:
            t = t.replace(a, b)
        if t != s:
            open(p, 'w', encoding='utf8').write(t); n += 1
    return n


def arabic_pages(root):
    return sorted(os.path.relpath(os.path.join(d, f), root) for d, _, fs in os.walk(root) for f in fs if f == 'index.html')


def remove_stubs():
    if not os.path.isdir(SRC):
        return
    for d, _, fs in os.walk(SRC, topdown=False):
        for f in fs:
            p = os.path.join(d, f)
            if is_stub(p):
                os.remove(p)
        if not os.listdir(d):
            os.rmdir(d)


def apply():
    home = os.path.join(SRC, 'index.html')
    if os.path.isfile(home) and not is_stub(home):          # builders have (re)written Arabic into ar/
        if os.path.isdir(DST):
            shutil.rmtree(DST)
        os.rename(SRC, DST)
    if not os.path.isdir(DST):
        sys.exit('ar_route: no Arabic site found in %s/ or %s/' % (SRC, DST))
    n = rewrite(FWD)
    mem = os.path.join('tools', 'seo_tech', 'sitemap_lastmod.json')          # keep the sitemap dates of the Arabic pages
    if os.path.isfile(mem):
        t = open(mem, encoding='utf8').read(); open(mem, 'w', encoding='utf8').write(t.replace('thewinegoat.com/%s/' % SRC, 'thewinegoat.com/%s/' % DST).replace('"/%s/' % SRC, '"/%s/' % DST))
    remove_stubs()
    pages = arabic_pages(DST)
    for rel in pages:
        out = os.path.join(SRC, rel); os.makedirs(os.path.dirname(out), exist_ok=True)
        sub = os.path.dirname(rel)
        if sub in ('', '.'):
            open(out, 'w', encoding='utf8').write(stub(TARGET, 'es-AR', 'The Wine Goat Argentina'))
        else:
            open(out, 'w', encoding='utf8').write(stub('/%s/%s/' % (DST, sub.replace(os.sep, '/')), 'ar', 'The Wine Goat'))
    print('ar_route --apply: %d Arabic pages at /%s/, %d files relinked, /%s/ -> %s' % (len(pages), DST, n, SRC, TARGET))


def restore():
    remove_stubs()
    if os.path.isdir(DST):
        if os.path.isdir(SRC):
            sys.exit('ar_route: %s/ still holds files that are not redirects; refusing to overwrite' % SRC)
        os.rename(DST, SRC)
    n = rewrite([(b, a) for a, b in FWD])
    print('ar_route --restore: Arabic back in /%s/, %d files relinked' % (SRC, n))


def check():
    bad = []
    home = os.path.join(SRC, 'index.html')
    if not is_stub(home) or ('url=%s"' % TARGET) not in open(home, encoding='utf8').read():
        bad.append('/%s/ is not the redirect to %s' % (SRC, TARGET))
    if not os.path.isfile(os.path.join(DST, 'index.html')):
        bad.append('no Arabic home at /%s/' % DST)
    left = 0
    for p in site_files():
        if p.startswith(SRC + os.sep):
            continue
        try:
            s = open(p, encoding='utf8').read()
        except UnicodeDecodeError:
            continue
        if any(a in s for a, _ in FWD):
            left += 1
            if left <= 5:
                bad.append('still links to /%s/…: %s' % (SRC, p))
    for b in bad:
        print('ar_route: ' + b)
    print('ar_route --check: ' + ('OK' if not bad else 'FAILED (run tools/seo_tech/ar_route.py --apply)'))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
    a = sys.argv[1] if len(sys.argv) > 1 else ''
    {'--apply': apply, '--restore': restore, '--check': check}.get(a, lambda: sys.exit(__doc__))()
