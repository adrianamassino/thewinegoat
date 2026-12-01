#!/usr/bin/env python3
"""Pilot reel: music + voice mix, then mux with the rendered picture. usage: audio.py <workdir> <music style> <out.mp4>"""
import json, os, subprocess, sys
wd, style, out = sys.argv[1:4]; lib = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')
tl = json.load(open(wd + '/timeline.json')); dur = tl['dur']
subprocess.run(['python3', lib + '/music.py', style, str(dur + .5), wd + '/music-raw.wav'], check=True)
cfg = {'dur': dur, 'music': wd + '/music-raw.wav', 'clips': [{'wav': l['wav'], 't': l['t']} for l in tl['lines']], 'out': wd + '/mix.wav',
       'voice_lufs': -16, 'duck_db': 14, 'bed_lufs': -22, 'target_lufs': -15, 'tp': -1.5}
json.dump(cfg, open(wd + '/mix.json', 'w'))
print(subprocess.run(['python3', lib + '/voice.py', 'mix', wd + '/mix.json'], check=True, capture_output=True, text=True).stdout.strip().split('\n')[-1])
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wd + '/video.mp4', '-i', wd + '/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-af', f'afade=t=out:st={dur - 1.2}:d=1.2', '-shortest', '-movflags', '+faststart', out], check=True)
