"""Searches free stock videos for the reels (Pixabay; Pexels too when PEXELS_API_KEY is set) and makes contact sheets
to choose from. Runs in GitHub Actions: API keys come from repository secrets, never from the repo.
Only clips sharp enough for a 1080x1920 frame are kept: portrait clips at least 1080 px wide, landscape clips at least
2160 px tall (4K), so a vertical crop never needs upscaling.
Input:  tools/social/assets/videos/search.json  {"groups": {"pour": ["champagne pouring", ...], ...}, "per_query": 6}
Output: tools/social/assets/videos/cand/<group>-<n>.jpg (6 clips per sheet, 4 frames each) and cand/<group>.json
        (one entry per clip: source, id, page, author, licence, duration, best file url/width/height).
Usage: python3 tools/photos/vidsearch.py"""
import io, json, os, subprocess, tempfile
import requests
from PIL import Image, ImageDraw, ImageFont

D = 'tools/social/assets/videos'
S = requests.Session(); S.headers['User-Agent'] = 'TheWineGoat/1.0 (https://thewinegoat.com)'
cfg = json.load(open(f'{D}/search.json', encoding='utf-8'))
PX, PE = os.environ.get('PIXABAY_API_KEY'), os.environ.get('PEXELS_API_KEY')
print('sources:', 'pixabay' if PX else '-', 'pexels' if PE else '-')
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except OSError:
    FONT = ImageFont.load_default()

def sharp_enough(w, h):
    return (h > w and w >= 1080) or (w >= h and h >= 2160)

def pixabay(q, n):
    r = S.get('https://pixabay.com/api/videos/', params={'key': PX, 'q': q, 'per_page': 50, 'safesearch': 'true', 'order': 'popular'}, timeout=40)
    if not r.ok: print('pixabay', q, r.status_code); return
    for h in r.json().get('hits', []):
        v = h.get('videos', {}); best = max((v[k] for k in ('large', 'medium') if v.get(k, {}).get('url')), key=lambda x: x.get('width', 0) * x.get('height', 0), default=None)
        if not best or not sharp_enough(best['width'], best['height']): continue
        prev = v.get('small', {}).get('url') or v.get('tiny', {}).get('url') or best['url']
        yield {'source': 'pixabay', 'id': f"pixabay-{h['id']}", 'page': h.get('pageURL', ''), 'tags': h.get('tags', ''), 'author': h.get('user', ''),
               'licence': 'Pixabay Content License', 'duration': h.get('duration'), 'url': best['url'], 'w': best['width'], 'h': best['height'], 'preview': prev}

def pexels(q, n):
    for orient in ('portrait', 'landscape'):
        r = S.get('https://api.pexels.com/videos/search', params={'query': q, 'per_page': 30, 'orientation': orient, 'size': 'large'}, headers={'Authorization': PE}, timeout=40)
        if not r.ok: print('pexels', q, r.status_code); continue
        for v in r.json().get('videos', []):
            files = [f for f in v.get('video_files', []) if f.get('link') and f.get('width') and f.get('height')]
            best = max(files, key=lambda f: f['width'] * f['height'], default=None)
            if not best or not sharp_enough(best['width'], best['height']): continue
            small = min((f for f in files if min(f['width'], f['height']) >= 360), key=lambda f: f['width'] * f['height'], default=best)
            yield {'source': 'pexels', 'id': f"pexels-{v['id']}", 'page': v.get('url', ''), 'tags': q, 'author': (v.get('user') or {}).get('name', ''),
                   'licence': 'Pexels License', 'duration': v.get('duration'), 'url': best['link'], 'w': best['width'], 'h': best['height'], 'preview': small['link']}

def frames(url, dur):
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'v.mp4'); r = S.get(url, timeout=120); r.raise_for_status(); open(p, 'wb').write(r.content); out = []
        for f in (.12, .38, .62, .88):
            j = os.path.join(td, f'{f}.jpg')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(max(0, (dur or 4) * f)), '-i', p, '-frames:v', '1', '-vf', 'scale=360:360:force_original_aspect_ratio=decrease', j], check=False)
            if os.path.exists(j): out.append(Image.open(j).convert('RGB'))
        return out

os.makedirs(f'{D}/cand', exist_ok=True)
n = cfg.get('per_query', 6)
for g, qs in cfg['groups'].items():
    seen, picked = set(), []
    for q in qs:
        k = 0
        for src in ([pexels] if PE else []) + ([pixabay] if PX else []):
            for it in src(q, n):
                if it['id'] in seen or k >= n * (2 if PE and PX else 1): continue
                seen.add(it['id']); picked.append(dict(it, query=q)); k += 1
    rows = []
    for it in picked:
        try:
            fr = frames(it['preview'], it['duration'])
        except Exception as e:
            print('skip', it['id'], e); continue
        if fr: rows.append((it, fr))
    json.dump([it for it, _ in rows], open(f'{D}/cand/{g}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for s in range(0, len(rows), 6):
        part = rows[s:s + 6]; RH = 390
        sheet = Image.new('RGB', (4 * 370 + 10, RH * len(part)), (24, 24, 24)); d = ImageDraw.Draw(sheet)
        for i, (it, fr) in enumerate(part):
            for j, im in enumerate(fr): sheet.paste(im, (10 + j * 370, i * RH + 30))
            d.text((10, i * RH + 4), f"{s + i + 1}. {it['id']}  {it['w']}x{it['h']}  {it['duration']}s  {it['tags'][:60]}", fill=(255, 220, 120), font=FONT)
        sheet.save(f'{D}/cand/{g}-{s // 6 + 1}.jpg', quality=82)
    print(g, len(rows), 'clips')
