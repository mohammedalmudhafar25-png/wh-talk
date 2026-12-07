set -e; cd /home/claude/l3; R=/home/claude/wh-talk; F=$R/lightyear; mkdir -p $F/media $F/src
python3 build.py web $F/index.html; cp media/v.mp4 media/t.mp4 $F/media/
python3 $R/tools/myalm_pwa.py web $F | tail -1
python3 build.py offline out/_raw_offline.html
python3 $R/tools/myalm_pwa.py offline out/_raw_offline.html out/L3_Lightyear_Rookies_and_Teamwork_A2.html --web https://mohammedalmudhafar25-png.github.io/wh-talk/lightyear/ | tail -1
cp out/_raw_offline.html out/test.html; cp data.py shell.html style_base.css l3.css engine.js apps.js events.js build.py tts.py make.sh $F/src/
