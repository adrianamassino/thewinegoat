#!/usr/bin/env python3
"""Stillness check for a rendered video (owner rule: no shot longer than ~6 s without a visible change).

    python3 tools/video-long/check_motion.py /home/claude/yt-out/en/<id>.mp4 [--max 6]

Decodes the video at 10 fps in 192x108 grey; for consecutive frames it takes the mean absolute difference in each
12x12 block and keeps the largest block (so a new card or word counts even when it covers a small part of the frame,
while the slow Ken Burns/background drift does not).
  change : block diff >= CHANGE (a cut, a new word/box/card, a highlight) -> longest gap must be <= --max
  frozen : block diff <  FROZEN (nothing moves at all)                    -> longest frozen run is reported
Exit code 1 if the longest gap between changes is above --max.
"""
import argparse
import subprocess
import sys

import numpy as np

W, H, FPS = 192, 108, 10
CHANGE, FROZEN = 12.0, 0.2
B = 12


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--max', type=float, default=6.0)
    a = ap.parse_args()
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'fps={FPS},scale={W}:{H},format=gray',
                          '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
    df = np.abs(np.diff(fr, axis=0)).reshape(-1, H // B, B, W // B, B)
    d = df.mean(axis=(2, 4)).max(axis=(1, 2))
    t = (np.arange(len(d)) + 1) / FPS
    ch = np.concatenate([[0.0], t[d >= CHANGE], [len(fr) / FPS]])
    gaps = np.diff(ch)
    gi = int(np.argmax(gaps))
    run = best = 0
    best_at = 0.0
    for i, x in enumerate(d):
        run = run + 1 if x < FROZEN else 0
        if run > best:
            best, best_at = run, t[i]
    print(f'{a.video}: {len(fr) / FPS:.1f}s, {len(ch) - 2} visible changes, '
          f'longest gap between changes {gaps[gi]:.1f}s (from {ch[gi]:.1f}s), '
          f'longest fully frozen run {best / FPS:.1f}s (ending {best_at:.1f}s), median motion {np.median(d):.2f}')
    sys.exit(1 if gaps[gi] > a.max else 0)


if __name__ == '__main__':
    main()
