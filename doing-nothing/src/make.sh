#!/bin/bash
# Always rebuild BOTH versions from the current template (never reuse an old offline build)
set -e
cd /home/claude/l14
R=/home/claude/wh-talk; F=$R/doing-nothing
python3 build.py web $F/index.html
cp media/v.mp4 $F/media/v.mp4
python3 $R/tools/myalm_pwa.py web $F | tail -1
python3 build.py offline out/_raw_offline.html
python3 $R/tools/myalm_pwa.py offline out/_raw_offline.html out/L14_The_Benefits_of_Doing_Nothing.html --web https://mohammedalmudhafar25-png.github.io/wh-talk/doing-nothing/ | tail -1
cp out/_raw_offline.html out/web/off.html; cp $F/index.html out/web/index.html
