#!/usr/bin/env python3
"""Daily Instagram reel for thewinegoat.it (owner, Dec 2026: "mostly reels, far more reels than posts").

The ~260 Italian lesson reels of tools/social/pilot are rendered silent on GitHub (branches reel-renders-<id>-it).
This script takes the next one not yet published, mixes the recorded Azure voice (repo clips) with original music,
and writes the final MP4 + caption + a contact sheet for the visual check:

  python3 tools/social/publish/daily_reel.py build <YYYY-MM-DD> [--id <id>]   -> social/instagram/video/<date>/<id>-it.mp4 (+ .txt)
  python3 tools/social/publish/daily_reel.py mark <id> <media_id> <music>       -> records it in ig-ledger.json after publishing
  python3 tools/social/publish/daily_reel.py status                             -> how many are left

The MP4 must be served from thewinegoat.com (GitHub Pages, video/mp4): commit + push, wait for the Pages deploy,
then publish with Windsor create_video_post. Instagram rejected the 28 MB files on 7 Dec; these are 6-9 MB.
"""
import json, os, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PILOT = os.path.join(ROOT, 'tools/social/pilot')
LEDGER = os.path.join(ROOT, 'tools/social/publish/ig-ledger.json')
ORDER = os.path.join(ROOT, 'tools/social/publish/it-reel-order.txt')
# promos, and topics already published on thewinegoat.it in another video (Brut/Extra Dry, Champagne price)
SKIP = {'academy', 'gplay', 'champcost', 'champcost-a', 'champcost-b', 'dosaggio', 'bollicine-metodi', 'champagne-perche'}
HOLD = {   # defects seen in the visual check: re-render (or re-encode) before publishing
    'koshu',       # 24 Dec: file 18.4 MB (limit ~12), 63.7 s
    'lacrima',     # 24 Dec: gold sparkles touching the subtitle (closing scene)
    'lacryma',     # 24 Dec: rain cloud over the logo (soil scene); gold sparkles touching the subtitle (closing scene)
    'acidita',     # 13 Dec: subtitle over the glass foot (closing scene)
    'ahr',         # 13 Dec: Rhine line across the logo (maps)
    'alsazia',     # 15 Dec: "Germania" label cut off during the zoom; Switzerland drawn as sea (Grand Cru map)
    'altoadige',   # 15 Dec: wind arrows across the logo
    'amarone',     # 15 Dec: file 15.5 MB (limit ~12), tasting label touches the glass
    'ambiente',    # 15 Dec: label over the glass foot (22 degrees); closing title across the arch
    'annata',      # 15 Dec: title touches the logo; subtitle over the flute foot (blend scene)
    'areni',       # 15 Dec: land south of Armenia drawn as sea; empty subtitle box
    'assyrtiko',   # 15 Dec: file 18.4 MB (limit ~12)
    'bairrada',    # 15 Dec: coastline across the logo; "Atlantico" label at the screen edge
    'banyuls',     # 15 Dec: border line across the logo
    'barbaresco',  # 15 Dec: "Barolo" label cut off at the left edge (map)
    'barbera',     # 15 Dec: border lines across the logo (maps)
    'barolo',      # 15 Dec: river line runs through the subtitle and label (map)
    'barossa',     # 15 Dec: "metà Ottocento" label over the sun; last vine cut off at the right edge
    'beaujolais',  # 15 Dec: file 16.2 MB (limit ~12)
    'bekaa',       # 15 Dec: subtitle hard to read on the dark sea
    'bicchiere',   # 15 Dec: subtitle over the glass foot and stem
    'bierzo',      # 15 Dec: map data ends with a straight edge under the title
    'bikaver',     # 15 Dec: subtitle over the glass foot
    'biodinamica', # 15 Dec: label over the sun; the sprayer points at the horn, not at the leaves
    'bocksbeutel', # 15 Dec: coastline across the logo (map)
    'brachetto',   # 15 Dec: border lines across the logo (map)
    'caudalie',    # 15 Dec: scale numbers 0 and 12 spill over the round icon (length)
    'cibo',        # 15 Dec: subtitle over the glass stem (closing scene)
    'cork',        # 15 Dec: file 12.3 MB (limit ~12)
    'corpo',       # 15 Dec: cream glass drawn without its right side
    'decantare',   # 15 Dec: wine pours out of the bottom of the bottle
    'formati',     # 15 Dec: label covers the top of the big bottle (oxygen scene)
    'luce',        # 15 Dec: sun and rays across the logo
    'brindisi',    # 19 Dec: gold sparkles over the subtitle (closing scene); tiny illegible "brindis" label
    'brunello',    # 19 Dec: province border across the logo (map)
    'butter',      # 19 Dec: file 16.1 MB (limit ~12)
    'cabernet',    # 19 Dec: file 19.8 MB (limit ~12)
    'cabfranc',    # 19 Dec: gold sparkles over the subtitle (closing scene); "climi freschi" label over the cloud
    'cannonau',    # 19 Dec: gold sparkles over the subtitle (closing scene)
    'chardonnay',  # 19 Dec: file 13.0 MB (limit ~12); coastline across the logo (map)
    'fillossera',  # 19 Dec: file 14.4 MB; dark subtitles unreadable on the soil (roots, grafting); map lines across the logo
    'etna',        # 19 Dec: file 16.0 MB (limit ~12)
    'gallonero',   # 19 Dec: file 16.6 MB (limit ~12)
    'gewurz',      # 19 Dec: file 21.6 MB (limit ~12)
    'icewine',     # 19 Dec: file 22.7 MB (limit ~12)
    'chateauneuf', # 19 Dec: pale subtitle unreadable on the light day sky (galets scene); closing subtitle touches the hill
    'grappoli',    # 19 Dec: label covers the glass foot ("più di 100 acini")
    'bolgheri',    # 19 Dec: coastline and border lines across the logo (map)
    'invaiatura',  # 19 Dec: gold sparkles drawn over the subtitle ("che", closing scene)
    'carema',      # 20 Dec: border lines across the logo (map); gold sparkles over the subtitle (closing scene)
    'carignano',   # 20 Dec: Sardinia coastline across the logo (map)
    'carmenere',   # 20 Dec: file 27.1 MB (limit ~12)
    'carmignano',  # 20 Dec: map lines across the logo; gold sparkles over the subtitle (closing scene)
    'carso',       # 20 Dec: Karst coastline across the logo (map)
    'casablanca',  # 20 Dec: Humboldt arrow drawn through the subtitle; map labels over 'Cile' in the title
    'classificazione',# 20 Dec: gold sparkles over the subtitle (closing scene)
    'clima',       # 20 Dec: closing subtitle over the glass stems
    'cava',        # 20 Dec: gold sparkles over the subtitle (closing scene)
    'chenin',      # 20 Dec: gold sparkles over the subtitle (closing scene)
    'chiaretto',   # 20 Dec: gold sparkles over the subtitle (closing scene)
    'cinqueterre', # 20 Dec: gold sparkles over the subtitle (closing scene)
    'ciro',        # 20 Dec: gold sparkles over the subtitle (closing scene)
    'cognac',      # 20 Dec: gold sparkles over the subtitle (closing scene)
    'colares',     # 20 Dec: gold sparkles over the subtitle (closing scene)
    'commandaria', # 20 Dec: gold sparkles over the subtitle (closing scene)
    'cerasuolo',   # 20 Dec: gold sparkles over the subtitle (closing scene)
    'cesanese',    # 20 Dec: gold sparkles over the subtitle (closing scene)
    'chablis',     # 20 Dec: river line through the subtitles; map data ends with a straight edge under the subtitle (map)
    'coonawarra',  # 21 Dec: coastline across the logo (map); duplicate tiny "Cabernet Sauvignon" label
    'cremant',     # 21 Dec: map data ends with a straight edge under the subtitle; tiny illegible labels ("al massimo", "lieviti")
    'dao',         # 21 Dec: Portugal map cut with a straight edge (title scene); empty label box over the mountain
    'dingac',      # 21 Dec: Dalmatian coastline across the logo (map)
    'dolcetto',    # 21 Dec: "dalle colline?" label overlapping another label; map borders across the logo
    'durello',     # 21 Dec: gold sparkles touching the subtitle (closing scene)
    'elqui',       # 21 Dec: Chile map across the logo and title
    'erbaluce',    # 21 Dec: map border across the logo
    'estest',      # 21 Dec: gold sparkles over the subtitle and title (closing scene); tiny illegible bottle label
    'falanghina',  # 21 Dec: map lines across the logo; tiny illegible "Campi Flegrei" label
    'fiano',       # 21 Dec: Campania map lines across the logo
    'fingerlakes', # 21 Dec: map lines across the logo and title
    'frascati',    # 21 Dec: Tiber line across the title (map)
    'friulano',    # 21 Dec: map borders across the logo; gold sparkles at the closing subtitle
    'fondillon',   # 21 Dec: Spanish coastline across the title and logo (map); tiny illegible labels
    'gavi',        # 21 Dec: map borders across the logo
    'greco',       # 21 Dec: gold sparkles and roots at the closing subtitle
    'grignolino',  # 21 Dec: river/border lines across the logo (map)
    'franciacorta', # 22 Dec: gold sparkles over the closing subtitles
    'friularo',    # 22 Dec: gold sparkles over the closing subtitle; map behind the logo
    'grillo',      # 22 Dec: fact error: says Marsala role ended with phylloxera (~1880), but it was widely replanted after it (1897)
    'gattinara',   # 22 Dec: gold sparkles over the closing subtitle; map behind the logo
    'guadalupe',   # 23 Dec: subtitles over the vineyard edge and rows, hard to read (climate scene)
    'hawkesbay',   # 23 Dec: North Island coastline across the logo and title (map)
    'hunter',      # 23 Dec: map data ends with straight edges (top/bottom), subtitle across the map edge; logo faint on the storm sky
    'inghilterra', # 23 Dec: English coastline across the logo and title (maps); map data ends with a straight edge under the subtitle (Kent scene)
    'jumilla',     # 23 Dec: French/Spanish coastline across the logo and title; map data ends with a straight edge (title scene)
}
LATE = ['rosato', 'lacrime']   # close to reels already published (rosé, tears): keep for the end
MUSIC = ['folk', 'bossa', 'lofi', 'ukulele', 'cinematic', 'swing', 'pop', 'funk', 'house', 'synthwave']


def sh(*a, **k):
    return subprocess.run(a, check=True, capture_output=True, text=True, cwd=ROOT, **k).stdout


def ledger():
    try:
        return json.load(open(LEDGER))
    except FileNotFoundError:
        return {'it': {}, 'music': []}


def queue(L):
    ids = [l.strip() for l in open(ORDER) if l.strip()]
    ids = [i for i in ids if i not in SKIP and i not in HOLD and i not in LATE] + LATE
    return [i for i in ids if i not in L['it'] and os.path.exists(f'{PILOT}/{i}.it.json')]


def build(date, want=None):
    L = ledger(); q = queue(L)
    for rid in ([want] if want else q):
        out_dir = os.path.join(ROOT, 'social/instagram/video', date); os.makedirs(out_dir, exist_ok=True)
        wd = tempfile.mkdtemp(prefix=f'reel-{rid}-')
        try:
            subprocess.run(['git', 'fetch', '-q', '--depth', '1', 'origin', f'reel-renders-{rid}-it'], check=True, cwd=ROOT, timeout=180)
            with open(f'{wd}/video.mp4', 'wb') as f:
                f.write(subprocess.run(['git', 'show', f'FETCH_HEAD:{rid}-it.mp4'], check=True, capture_output=True, cwd=ROOT).stdout)
        except Exception as e:
            print(f'skip {rid}: no render ({e})', file=sys.stderr); continue
        sh('python3', f'{PILOT}/timeline.py', f'{PILOT}/{rid}.it.json', wd)
        a, b = json.load(open(f'{wd}/timeline.json')), json.load(open(f'{PILOT}/timelines/{rid}.it.json'))
        drift = max(abs(x['t'] - y['t']) for x, y in zip(a['lines'], b['lines'])) if len(a['lines']) == len(b['lines']) else 99
        if drift > 0.05 or abs(a['dur'] - b['dur']) > 0.05:
            print(f'skip {rid}: voice does not match the render (drift {drift})', file=sys.stderr); continue
        style = next(m for m in MUSIC if m not in L['music'][-3:])
        mp4 = f'{out_dir}/{rid}-it.mp4'
        print(sh('python3', f'{PILOT}/audio.py', wd, style, mp4).strip().split('\n')[-1])
        cap = f'{out_dir}/{rid}-it.txt'
        sh('python3', f'{PILOT}/captions.py', 'it', cap, rid)
        txt = open(cap).read().replace('#wine #wset #thewinegoat', '#vino #wine #imparailvino #wset #thewinegoat')
        open(cap, 'w').write(txt)
        dur = a['dur']; ts = [round(dur * k / 9, 1) for k in range(1, 9)]
        sheet = f'{wd}/sheet.jpg'
        for i, t in enumerate(ts):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', mp4, '-frames:v', '1', '-vf', 'scale=270:480', f'{wd}/f{i}.jpg'], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum([['-i', f'{wd}/f{i}.jpg'] for i in range(8)], []) +
                       ['-filter_complex', 'hstack=inputs=8', sheet], check=True)
        print(json.dumps({'id': rid, 'mp4': os.path.relpath(mp4, ROOT), 'caption': os.path.relpath(cap, ROOT), 'music': style,
                          'mb': round(os.path.getsize(mp4) / 2**20, 1), 'dur': dur, 'contact_sheet': sheet,
                          'url': f'https://thewinegoat.com/{os.path.relpath(mp4, ROOT)}', 'left_after_this': len(q) - 1}, ensure_ascii=False))
        return
    sys.exit('no reel left to build')


def mark(rid, media_id, music):
    L = ledger(); L['it'][rid] = media_id; L['music'].append(music)
    json.dump(L, open(LEDGER, 'w'), ensure_ascii=False, indent=1); print('marked', rid, media_id, music)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'status'
    if cmd == 'build':
        build(sys.argv[2], sys.argv[sys.argv.index('--id') + 1] if '--id' in sys.argv else None)
    elif cmd == 'mark':
        mark(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        L = ledger(); print(len(L['it']), 'published,', len(queue(L)), 'left; next:', queue(L)[:5])
