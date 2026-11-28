# -*- coding: utf-8 -*-
"""Build the self-hosted font subsets used by tools/site_i18n/script_fonts.py (run once; the .woff2 files are committed).

The brand fonts (/fonts/dmsans-*.woff2, /fonts/fraunces-*.woff2) only cover basic Latin. For the languages of the second
wave whose letters they lack, this writes small woff2 subsets of open-licence fonts into /fonts/:

    dmsans-ext-{400,500,700,800}.woff2   DM Sans (OFL, Google Fonts) Latin Extended letters only: lt lv et sr (č ė ą ļ ž đ …)
    serif-lora.woff2                     Lora (OFL, Google Fonts) variable 400–700, Latin + Latin Extended + Vietnamese:
                                         headings of vi lt lv sr (Fraunces lacks their letters), fallback for et
    deva-{400,500,700}.woff2             Poppins (OFL, Google Fonts) Devanagari: hi
    geor-{400,700}.woff2                 DejaVu Sans (Bitstream Vera licence + public domain) Georgian: ka
    armn-{400,700}.woff2                 DejaVu Sans Armenian: hy
    hebr-{400,700}.woff2                 DejaVu Sans Hebrew: he
    thaa-{400,700}.woff2                 GNU FreeSerif (GPLv3 + font exception: unaltered portions embedded in pages) Thaana: dv

Sources are the font packages of the build machine (Debian fonts-dejavu, fonts-freefont-ttf, Google Fonts OFL copies);
the licences are in /fonts/LICENSES.txt. Usage:  python3 tools/site_i18n/make_script_fonts.py"""
import os, json
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'fonts')
GF = '/usr/share/fonts/truetype/google-fonts'
DMS = f'{GF}/ofl/dmsans/DMSans[opsz,wght].ttf'
DJ = '/usr/share/fonts/truetype/dejavu'
FF = '/usr/share/fonts/truetype/freefont'


def rng(*pairs):
    s = set()
    for a, b in pairs: s |= set(range(a, b + 1))
    return s


LATIN = rng((0x20, 0x7E), (0xA0, 0xFF))
LATIN_EXT = rng((0x100, 0x24F), (0x259, 0x259), (0x1E00, 0x1EFF), (0x2C60, 0x2C7F), (0xA720, 0xA7FF))
VIET = rng((0x102, 0x103), (0x110, 0x111), (0x128, 0x129), (0x168, 0x169), (0x1A0, 0x1A1), (0x1AF, 0x1B0), (0x300, 0x309), (0x323, 0x323), (0x1EA0, 0x1EF9), (0x20AB, 0x20AB))
PUNCT = rng((0x2010, 0x2027), (0x2030, 0x203A))
SCRIPTS = {
    'deva': rng((0x900, 0x97F), (0xA8E0, 0xA8FF), (0x1CD0, 0x1CFF), (0x200C, 0x200D), (0x25CC, 0x25CC)),
    'geor': rng((0x10A0, 0x10FF), (0x1C90, 0x1CBF), (0x2D00, 0x2D2F)),
    'armn': rng((0x530, 0x58F), (0xFB13, 0xFB17)),
    'hebr': rng((0x590, 0x5FF), (0xFB1D, 0xFB4F)),
    'thaa': rng((0x780, 0x7BF), (0x60C, 0x60C), (0x61B, 0x61B), (0x61F, 0x61F)),
}


def write(font, unicodes, name):
    cmap = font.getBestCmap()
    keep = sorted(u for u in unicodes if u in cmap)
    opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['*']; opt.name_IDs = ['*']; opt.notdef_outline = True
    opt.hinting = False; opt.desubroutinize = True
    sub = subset.Subsetter(opt); sub.populate(unicodes=keep); sub.subset(font)
    p = os.path.join(OUT, name); font.flavor = 'woff2'; font.recalcTimestamp = False; font.save(p)   # same bytes on every run
    return name, keep


def ranges(cps):
    """unicode-range value for an exact set of code points"""
    out, cps = [], sorted(cps)
    i = 0
    while i < len(cps):
        j = i
        while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1: j += 1
        out.append(f'U+{cps[i]:04X}' + (f'-{cps[j]:04X}' if j > i else '')); i = j + 1
    return ', '.join(out)


def main():
    made = {}
    base = set(TTFont(os.path.join(OUT, 'dmsans-400.woff2')).getBestCmap())
    for w in (400, 500, 700, 800):
        f = instancer.instantiateVariableFont(TTFont(DMS), {'wght': w, 'opsz': 14})
        n, k = write(f, LATIN_EXT - base, f'dmsans-ext-{w}.woff2'); made[n] = ranges(k)
    f = TTFont(f'{GF}/Lora-Variable.ttf')
    n, k = write(f, LATIN | LATIN_EXT | VIET | PUNCT, 'serif-lora.woff2'); made[n] = ranges(k)
    for w, fn in ((400, 'Regular'), (500, 'Medium'), (700, 'Bold')):
        n, k = write(TTFont(f'{GF}/Poppins-{fn}.ttf'), SCRIPTS['deva'], f'deva-{w}.woff2'); made[n] = ranges(k)
    for s in ('geor', 'armn', 'hebr'):
        for w, fn in ((400, 'DejaVuSans.ttf'), (700, 'DejaVuSans-Bold.ttf')):
            n, k = write(TTFont(f'{DJ}/{fn}'), SCRIPTS[s], f'{s}-{w}.woff2'); made[n] = ranges(k)
    for w, fn in ((400, 'FreeSerif.ttf'), (700, 'FreeSerifBold.ttf')):
        n, k = write(TTFont(f'{FF}/{fn}'), SCRIPTS['thaa'], f'thaa-{w}.woff2'); made[n] = ranges(k)
    json.dump(made, open(os.path.join(ROOT, 'tools/site_i18n/script_fonts.json'), 'w', encoding='utf8'), indent=1)
    for n in sorted(made): print(f'{n:24} {os.path.getsize(os.path.join(OUT, n)):7} bytes  {made[n][:70]}')


if __name__ == '__main__':
    main()
