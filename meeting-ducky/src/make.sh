#!/bin/bash
set -e
cd /home/claude/l1
R=/home/claude/wh-talk; F=$R/meeting-ducky
mkdir -p $F/media $F/src
python3 build.py web $F/index.html
cp media/v.mp4 $F/media/v.mp4
python3 $R/tools/myalm_pwa.py web $F | tail -1
python3 build.py offline out/_raw_offline.html
python3 $R/tools/myalm_pwa.py offline out/_raw_offline.html out/L1_Meeting_Ducky_A2.html --web https://mohammedalmudhafar25-png.github.io/wh-talk/meeting-ducky/ | tail -1
cp out/_raw_offline.html out/test.html
cp data.py shell.html style.css engine.js stops.js events.js build.py tts.py make.sh lines.json $F/src/
