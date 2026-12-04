#!/usr/bin/env python3
"""Reel footage track: cuts free stock clips (Mixkit, Pixabay) into a 1080x1920 background video that render.js lays
its drawings over (runs in GitHub Actions; the clips are downloaded there and never committed, as their licences ask).
usage: footage.py <edit.json> <workdir>  ->  <workdir>/bg.mp4 and, for previews, small JPEG frames in
       tools/social/assets/videos/proxy/<edit name>/<t>.jpg
edit.json: {"name": "champcost", "dur": 62.26, "proxies": [1.0, 3.5],
            "shots": [{"at": 0, "end": 2.9, "src": "mixkit", "id": 51571, "q": "1080", "in": 5.5,
                       "fx": .5, "fy": .5, "zoom": 1.0, "fade": .25, "speed": 1.0}]}
A shot covers the frame (scale up to cover, then crop at fx/fy); "fade" dissolves it in over the shot before it.
Outside the shots the track is black: there the reel shows its drawn scenes."""
import json, os, subprocess, sys
import requests

ed = json.load(open(sys.argv[1])); wd = sys.argv[2]; os.makedirs(wd, exist_ok=True)
W, H, FPS, DUR = 1080, 1920, 30, ed['dur']
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (TheWineGoat reels; https://thewinegoat.com)'
pix = {}
cand = 'tools/social/assets/videos/cand'
for f in os.listdir(cand) if os.path.isdir(cand) else []:
    if f.endswith('.json'):
        for it in json.load(open(os.path.join(cand, f), encoding='utf-8')): pix[it['id']] = it

def url(sh):
    if sh.get('url'): return sh['url']
    if sh['src'] == 'mixkit': return f"https://assets.mixkit.co/videos/{sh['id']}/{sh['id']}-{sh.get('q', '1080')}.mp4"
    return pix[f"pixabay-{sh['id']}"]['url']

inputs, chains = ['-f', 'lavfi', '-i', f'color=c=black:s={W}x{H}:r={FPS}:d={DUR}'], []
for k, sh in enumerate(ed['shots']):
    p = os.path.join(wd, f"clip-{sh['src']}-{sh['id']}.mp4")
    if not os.path.exists(p):
        r = S.get(url(sh), timeout=300); r.raise_for_status(); open(p, 'wb').write(r.content)
    d = sh['end'] - sh['at']; sp = sh.get('speed', 1.0)
    inputs += ['-ss', str(sh.get('in', 0)), '-t', f'{d * sp + .1:.3f}', '-i', p]
    z, fx, fy = sh.get('zoom', 1.0), sh.get('fx', .5), sh.get('fy', .5)
    f = (f"[{k + 1}:v]setpts=(PTS-STARTPTS)/{sp},fps={FPS},"
         f"scale=w='ceil(max({W}/iw,{H}/ih)*{z}*iw/2)*2':h='ceil(max({W}/iw,{H}/ih)*{z}*ih/2)*2':flags=lanczos,"
         f"crop={W}:{H}:'(iw-{W})*{fx}':'(ih-{H})*{fy}',"
         f"eq=contrast={sh.get('contrast', 1.04)}:saturation={sh.get('sat', 1.04)}:gamma={sh.get('gamma', 1.0)},"
         f"colorbalance=rh={sh.get('warm', .03)}:bh={-sh.get('warm', .03)},format=yuva420p")
    if sh.get('fade'): f += f",fade=t=in:st=0:d={sh['fade']}:alpha=1"
    f += f",trim=duration={d:.3f},setpts=PTS+{sh['at']}/TB[s{k}]"
    chains.append(f)
prev = '0:v'
for k, sh in enumerate(ed['shots']):
    chains.append(f"[{prev}][s{k}]overlay=eof_action=pass:format=auto[o{k}]"); prev = f'o{k}'
chains.append(f'[{prev}]format=yuv420p[out]')
cmd = ['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex', ';'.join(chains), '-map', '[out]', '-t', str(DUR), '-r', str(FPS),
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', os.path.join(wd, 'bg.mp4')]
subprocess.run(cmd, check=True)
pd = f"tools/social/assets/videos/proxy/{ed['name']}"; os.makedirs(pd, exist_ok=True)
for t in ed.get('proxies', []):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(t), '-i', os.path.join(wd, 'bg.mp4'), '-frames:v', '1', '-vf', 'scale=540:960', '-q:v', '4', f'{pd}/{t:.2f}.jpg'], check=True)
print('bg.mp4 ready,', len(ed['shots']), 'shots')
