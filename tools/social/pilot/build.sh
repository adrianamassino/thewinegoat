#!/bin/bash
# Pilot reel, one language: build.sh <lang> [music style]  ->  /home/claude/pilot/<lang>/champagne-bollicine-<lang>.mp4
set -e; L=$1; M=${2:-swing}; D=$(cd "$(dirname "$0")" && pwd); W=${TWG_PILOT_DIR:-/home/claude/pilot}/$L; mkdir -p "$W"
python3 "$D/timeline.py" "$D/champagne.$L.json" "$W" | tail -1
node "$D/render.js" "$W" video > "$W/render.log" 2>&1
python3 "$D/audio.py" "$W" "$M" "$W/champagne-bollicine-$L.mp4"
ls -la "$W/champagne-bollicine-$L.mp4"
