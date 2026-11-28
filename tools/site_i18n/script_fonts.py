# -*- coding: utf-8 -*-
"""Glyph coverage for the languages whose letters the brand fonts (DM Sans, Fraunces: basic Latin only) do not have.

For every page of those languages, one <style id="twg-sfonts"> before </head> (idempotent, rebuilt from the page's own CSS):
  - @font-face rules for self-hosted subsets in /fonts/ (built by tools/site_i18n/make_script_fonts.py, licences in
    /fonts/LICENSES.txt). Nothing is loaded from a third party: no visitor IP goes to a font CDN, and a subset is only
    downloaded by a browser that needs it (a device with its own font for the script uses that first);
  - the page's font stacks, rewritten for that language: every CSS rule of the page that names "DM Sans" or Fraunces gets
    a twin `html:lang(xx) <selector>{font-family:…}` with the script's families inserted after the brand font, so Latin
    words keep the brand fonts and the script uses one consistent font (system font first, then the subset).

    lt lv et sr   DM Sans Latin Extended letters (č ė ą ļ ž đ …) as part of the DM Sans family (unicode-range), so words
                  never mix two fonts; headings in Lora instead of Fraunces, which lacks those letters (et: Fraunces has
                  õ ä ö ü, Lora only for š ž)
    vi            body in the system UI font (complete Vietnamese in Segoe UI, SF, Roboto: no mixed glyphs inside a
                  word), headings in Lora (Vietnamese) instead of Fraunces
    hi ka hy he dv  Noto (Android, recent macOS) or the platform font first, then the subset (Poppins Devanagari,
                  DejaVu Georgian / Armenian / Hebrew, FreeSerif Thaana)
    uk bg mk      nothing: Cyrillic comes from the system fonts, as on the Russian pages

    python3 tools/site_i18n/script_fonts.py [--check] [--quiet] [lang …]     (run by tools/site_i18n/build.py, sync step)"""
import os, re, sys, glob, json

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RANGES = json.load(open(os.path.join(ROOT, 'tools/site_i18n/script_fonts.json'), encoding='utf8'))   # file → exact unicode-range


def face(family, weight, f):
    return (f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;src:url(/fonts/{f}) format("woff2");'
            f'unicode-range:{RANGES[f]}}}')


EXT = [face('DM Sans', w, f'dmsans-ext-{w}.woff2') for w in (400, 500, 700, 800)]
LORA = face('TWG Serif', '400 700', 'serif-lora.woff2')
SERIF = ('=', ['"TWG Serif"', '"Noto Serif"', 'Georgia', 'serif'])
SYS_SANS = ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif']
L = {   # lang: (font faces, sans families inserted after "DM Sans" | ('=', full stack), serif families after Fraunces | ('=', …))
 'lt': (EXT + [LORA], None, SERIF), 'lv': (EXT + [LORA], None, SERIF), 'sr': (EXT + [LORA], None, SERIF),
 'et': (EXT + [LORA], None, ['"TWG Serif"']),   # Fraunces has õ ä ö ü; Lora only for the occasional š ž
 'vi': ([LORA], ('=', SYS_SANS), SERIF),
 'hi': ([face('TWG Devanagari', w, f'deva-{w}.woff2') for w in (400, 500, 700)],
        ['"Noto Sans Devanagari"', '"TWG Devanagari"', '"Nirmala UI"', '"Kohinoor Devanagari"', 'Mangal'],
        ['"TWG Devanagari"', '"Noto Sans Devanagari"', '"Nirmala UI"', '"Kohinoor Devanagari"']),
 'ka': ([face('TWG Georgian', w, f'geor-{w}.woff2') for w in (400, 700)],
        ['"Noto Sans Georgian"', '"TWG Georgian"', 'Sylfaen'], ['"Noto Serif Georgian"', '"Noto Sans Georgian"', '"TWG Georgian"', 'Sylfaen']),
 'hy': ([face('TWG Armenian', w, f'armn-{w}.woff2') for w in (400, 700)],
        ['"Noto Sans Armenian"', '"TWG Armenian"', 'Mshtakan', 'Sylfaen'], ['"Noto Serif Armenian"', '"Noto Sans Armenian"', '"TWG Armenian"', 'Mshtakan', 'Sylfaen']),
 'he': ([face('TWG Hebrew', w, f'hebr-{w}.woff2') for w in (400, 700)],
        ['"Noto Sans Hebrew"', '"Arial Hebrew"', '"Segoe UI"', '"TWG Hebrew"'], ['"Noto Sans Hebrew"', '"Arial Hebrew"', '"Segoe UI"', '"TWG Hebrew"']),
 'dv': ([face('TWG Thaana', w, f'thaa-{w}.woff2') for w in (400, 700)],
        ['"Noto Sans Thaana"', 'Faruma', '"MV Waheed"', '"TWG Thaana"', '"MV Boli"'], ['"Noto Sans Thaana"', 'Faruma', '"MV Waheed"', '"TWG Thaana"', '"MV Boli"']),
}
BLOCK = re.compile(r'<style id="twg-sfonts">.*?</style>', re.S)
SIZE = re.compile(r'^(.*?\b\d[\d.]*(?:px|em|rem|%|pt|vw|vh)(?:/\S+)?)\s+(.+)$')   # font: [style weight] size[/lh] families


def families(decl):
    """(prefix, families) of a font / font-family value, or None (inherit, no family)"""
    prop, val = decl
    if prop == 'font-family': return '', val
    m = SIZE.match(val.strip())
    return (m.group(1), m.group(2)) if m else None


def new_stack(fams, ins):
    parts = [x.strip() for x in fams.split(',')]
    low = [p.strip('"\'').lower() for p in parts]
    if 'dm sans' in low: kind, at = 'sans', low.index('dm sans')
    elif 'fraunces' in low: kind, at = 'serif', low.index('fraunces')
    else: return None
    add = ins[0 if kind == 'sans' else 1]
    if add is None: return None
    if isinstance(add, tuple): return ','.join(add[1])
    return ','.join(parts[:at + 1] + [a for a in add if a not in parts] + parts[at + 1:])


def split_sel(sel):
    out, depth, cur = [], 0, ''
    for ch in sel:
        if ch == '(': depth += 1
        elif ch == ')': depth -= 1
        if ch == ',' and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    return [s.strip() for s in out + [cur] if s.strip()]


def scope(sel, lang):
    out = []
    for s in split_sel(sel):
        if s.startswith(':root'): out.append(f'html:lang({lang})' + s[5:])
        elif re.match(r'html\b', s): out.append(f'html:lang({lang})' + s[4:])
        else: out.append(f'html:lang({lang}) ' + s)
    return ','.join(out)


def rules(css):
    """yield (media or None, selector, body) for the style rules of a stylesheet (one level of @media)"""
    i, n = 0, len(css)
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    def block(start):
        d, j = 0, start
        while j < len(css):
            if css[j] == '{': d += 1
            elif css[j] == '}':
                d -= 1
                if d == 0: return j
            j += 1
        return len(css) - 1
    while i < len(css):
        a = css.find('{', i)
        if a < 0: break
        head = css[i:a].strip(); b = block(a)
        if head.startswith('@media') or head.startswith('@supports'):
            inner = css[a + 1:b]
            for _, s, body in rules(inner): yield head, s, body
        elif not head.startswith('@'):
            yield None, head, css[a + 1:b]
        i = b + 1


def overrides(doc, lang):
    ins = (L[lang][1], L[lang][2])
    if ins == (None, None): return ''
    css = '\n'.join(re.findall(r'<style\b[^>]*>(.*?)</style>', BLOCK.sub('', doc), re.S))
    out = {}
    for media, sel, body in rules(css):
        for m in re.finditer(r'(?:^|;)\s*(font-family|font)\s*:\s*([^;]+)', body):
            prop, val = m.group(1), m.group(2).strip()
            imp = '!important' if '!important' in val else ''
            val = val.replace('!important', '').strip()
            f = families((prop, val))
            if not f: continue
            st = new_stack(f[1], ins)
            if not st: continue
            out.setdefault(media, []).append(f'{scope(sel, lang)}{{font-family:{st}{imp}}}')
    res = ''.join(out.pop(None, []))
    for media, rs in out.items(): res += media + '{' + ''.join(rs) + '}'
    return res


def apply(doc, lang):
    doc2 = BLOCK.sub('', doc)
    if lang not in L or '</head>' not in doc2: return doc2
    css = ''.join(L[lang][0]) + overrides(doc2, lang)
    block = f'<style id="twg-sfonts">{css}</style>'
    # right after the stylesheet that declares the brand fonts: the extra faces must come after those @font-face rules,
    # and a fixed place keeps this pass and the others that append their own <style> before </head> idempotent
    head = doc2[:doc2.find('</head>')]
    for m in re.finditer(r'<style\b[^>]*>.*?</style>', head, re.S):
        if '@font-face' in m.group(0): return doc2[:m.end()] + block + doc2[m.end():]
    return doc2.replace('</head>', block + '</head>', 1)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    langs = args or list(L)
    changed = 0
    for l in langs:
        for p in glob.glob(os.path.join(ROOT, l, '**', '*.html'), recursive=True):
            s = open(p, encoding='utf8').read()
            if not re.search(r'<html[^>]*\blang="' + re.escape(l) + r'(-[A-Za-z]+)?"', s[:400]): continue
            t = apply(s, l)
            if t != s:
                changed += 1
                if '--check' not in sys.argv: open(p, 'w', encoding='utf8').write(t)
    if '--quiet' not in sys.argv or '--check' in sys.argv:
        print(f'script_fonts: {changed} page(s) {"would change" if "--check" in sys.argv else "updated"}')
    if '--check' in sys.argv and changed: sys.exit(1)


if __name__ == '__main__':
    main()
