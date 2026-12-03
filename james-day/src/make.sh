set -e; cd /home/claude/l4; R=/home/claude/wh-talk; F=$R/james-day; mkdir -p $F/src
python3 build.py $F/index.html
python3 $R/tools/myalm_pwa.py web $F | tail -1
python3 build.py out/_raw_offline.html
python3 $R/tools/myalm_pwa.py offline out/_raw_offline.html out/L4_A_Day_in_James_Life_A2.html --web https://mohammedalmudhafar25-png.github.io/wh-talk/james-day/ | tail -1
cp out/_raw_offline.html out/test.html; cp data.py shell.html style_base.css l4.css engine.js apps.js events.js build.py tts.py make.sh $F/src/
