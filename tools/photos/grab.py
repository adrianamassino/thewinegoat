"""Downloads the photos listed in tools/social/assets/photos/fetch.json for the videos (runs in GitHub Actions,
because the machine that renders the videos cannot reach image CDNs).
Only the Unsplash CDN is allowed. Unsplash License: free use, no attribution required (we still keep the credits).
The download was already registered with Unsplash (download endpoint) before the photo was added to the list.
Each entry: {"name": "...", "url": "https://images.unsplash.com/photo-...?...", "id": "...", "author": "...",
             "orient": "portrait"|"landscape"}
Output: tools/social/assets/photos/<name>.jpg (portrait 1600 px wide, landscape 2000 px tall, or the entry's "w") + credits.json.
Usage: python3 tools/photos/grab.py"""
import io, json, os, urllib.parse
import requests
from PIL import Image

D = 'tools/social/assets/photos'
ALLOWED = {'images.unsplash.com'}
items = json.load(open(f'{D}/fetch.json', encoding='utf-8'))
credits = {}
cf = f'{D}/credits.json'
if os.path.exists(cf):
    credits = json.load(open(cf, encoding='utf-8'))
for it in items:
    out = f"{D}/{it['name']}.jpg"
    credits[it['name']] = {k: it.get(k) for k in ('id', 'author') if it.get(k)}
    credits[it['name']]['licence'] = 'Unsplash License'
    credits[it['name']]['page'] = f"https://unsplash.com/photos/{it.get('id', '')}"
    if os.path.exists(out):
        continue
    u = it['url']
    if urllib.parse.urlparse(u).hostname not in ALLOWED:
        print('skipped (host not allowed):', it['name']); continue
    size = f"w={it['w']}" if it.get('w') else ('w=1600' if it.get('orient', 'portrait') == 'portrait' else 'h=2000')
    r = requests.get(u + ('&' if '?' in u else '?') + size, timeout=90)
    r.raise_for_status()
    im = Image.open(io.BytesIO(r.content)).convert('RGB')
    im.save(out, 'JPEG', quality=86, optimize=True, progressive=True)
    print('saved', out, im.size)
json.dump(credits, open(cf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
