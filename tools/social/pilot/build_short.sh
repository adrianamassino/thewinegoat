#!/bin/bash
# One short reel: build_short.sh <topic> <lang>  ->  $OUT/<topic>-<lang>.mp4 (full), ig/<topic>-<lang>.mp4 (<10 MB), cover .jpg, post text .txt
set -e; K=$1; L=$2; D=$(cd "$(dirname "$0")" && pwd); W=${TWG_PILOT_DIR:-/home/claude/pilot}/s-$K-$L; O=${TWG_OUT:-/home/claude/reels/shorts}; mkdir -p "$W" "$O/ig"
python3 "$D/timeline.py" "$D/short.$K.$L.json" "$W" | tail -1
node "$D/render.js" "$W" video > "$W/render.log" 2>&1
python3 "$D/audio.py" "$W" swing "$W/full.mp4" > /dev/null
ffmpeg -y -loglevel error -i "$W/full.mp4" -c:v libx264 -crf 25 -maxrate 1600k -bufsize 3200k -c:a aac -b:a 128k -movflags +faststart "$O/ig/$K-$L.mp4"
T=$(python3 -c "import json;t=json.load(open('$W/timeline.json'));l=t['lines'];print(round(l[0]['t']+l[0]['d']*.86+.12,2))")
rm -f "$W"/still-*.jpg; node "$D/render.js" "$W" stills $T > /dev/null; cp "$W"/still-*.jpg "$O/ig/$K-$L.jpg"
python3 "$D/captions.py" "$L" "$O/ig/$K-$L.txt" "short.$K" > /dev/null
rm -f "$W/video.mp4" "$W/mix.wav" "$W/music-raw.wav" "$W/full.mp4" "$W"/still-*.jpg; rm -rf "$W/wav"
ls -la "$O/ig/$K-$L.mp4" | awk '{print $5, $9}'
