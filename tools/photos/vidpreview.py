"""Contact sheets for chosen stock-video candidates (Mixkit, Pixabay), to pick shots for a reel. Runs in GitHub Actions.
Only small JPEG frames are committed, never the videos themselves (the stock licences do not allow redistributing the
clips): the clips are downloaded again by the render workflow when the reel is made.
Input:  tools/social/assets/videos/preview.json  {"name": "champcost", "clips": [{"src": "mixkit", "id": 51562}, {"src": "pixabay", "id": 337476}]}
Output: tools/social/assets/videos/preview/<name>-<n>.jpg (4 clips per sheet, 6 frames each) and <name>.json
        (per clip: source, id, duration, best available size and url)."""
import json, os, subprocess, tempfile
import requests
from PIL import Image, ImageDraw, ImageFont

D = 'tools/social/assets/videos'
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (TheWineGoat reels; https://thewinegoat.com)'
cfg = json.load(open(f'{D}/preview.json', encoding='utf-8'))
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except OSError:
    FONT = ImageFont.load_default()
pix = {}
for f in os.listdir(f'{D}/cand') if os.path.isdir(f'{D}/cand') else []:
    if f.endswith('.json'):
        for it in json.load(open(f'{D}/cand/{f}', encoding='utf-8')): pix[it['id']] = it

def probe(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:format=duration', '-of', 'json', p], capture_output=True, text=True)
    j = json.loads(r.stdout or '{}'); s = (j.get('streams') or [{}])[0]
    return s.get('width'), s.get('height'), float((j.get('format') or {}).get('duration') or 0), s.get('r_frame_rate')

def best_mixkit(i):
    for q in ('2160', '1080', '720'):
        u = f'https://assets.mixkit.co/videos/{i}/{i}-{q}.mp4'
        try:
            r = S.head(u, timeout=30, allow_redirects=True)
            if r.ok: return u, q
        except requests.RequestException:
            pass
    return None, None

out, rows = [], []
for c in cfg['clips']:
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'v.mp4')
        if c['src'] == 'mixkit':
            prev = f"https://assets.mixkit.co/videos/{c['id']}/{c['id']}-720.mp4"; best, q = best_mixkit(c['id'])
            info = {'source': 'mixkit', 'id': f"mixkit-{c['id']}", 'licence': 'Mixkit Stock Video Free License', 'url': best, 'quality': q}
        else:
            it = pix.get(f"pixabay-{c['id']}") or {}; prev = it.get('preview')
            info = {'source': 'pixabay', 'id': f"pixabay-{c['id']}", 'licence': 'Pixabay Content License', 'url': it.get('url'), 'quality': f"{it.get('w')}x{it.get('h')}"}
        if not prev:
            print('no preview', c); continue
        try:
            r = S.get(prev, timeout=120); r.raise_for_status(); open(p, 'wb').write(r.content)
        except requests.RequestException as e:
            print('skip', c, e); continue
        w, h, dur, fps = probe(p); info.update(dur=round(dur, 2), fps=fps, note=c.get('note', ''))
        frames = []
        for k in range(6):
            j = os.path.join(td, f'{k}.jpg'); t = dur * (k + .5) / 6
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', p, '-frames:v', '1', '-vf', 'scale=300:300:force_original_aspect_ratio=decrease', j])
            if os.path.exists(j): frames.append((round(t, 1), Image.open(j).convert('RGB')))
        out.append(info); rows.append((info, frames)); print(info['id'], info['quality'], info['dur'])
os.makedirs(f'{D}/preview', exist_ok=True)
json.dump(out, open(f"{D}/preview/{cfg['name']}.json", 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for s in range(0, len(rows), 4):
    part = rows[s:s + 4]; RH = 340
    sheet = Image.new('RGB', (6 * 310 + 10, RH * len(part)), (24, 24, 24)); d = ImageDraw.Draw(sheet)
    for i, (info, fr) in enumerate(part):
        d.text((10, i * RH + 4), f"{info['id']}  best {info['quality']}  {info['dur']}s  {info['note']}", fill=(255, 220, 120), font=FONT)
        for j, (t, im) in enumerate(fr):
            sheet.paste(im, (10 + j * 310, i * RH + 30)); d.text((14 + j * 310, i * RH + 34), f'{t}s', fill=(255, 255, 255), font=FONT)
    sheet.save(f"{D}/preview/{cfg['name']}-{s // 4 + 1}.jpg", quality=84)
