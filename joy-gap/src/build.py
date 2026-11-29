import base64, json, os, sys, glob
sys.path.insert(0, os.path.dirname(__file__))
from data import lesson_json
H = os.path.dirname(os.path.abspath(__file__))
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
s = open(H + '/template.html', encoding='utf-8').read()
aud = {os.path.basename(f)[:-4]: 'data:audio/mpeg;base64,' + b64(f) for f in sorted(glob.glob(H + '/audio/*.mp3'))}
s = s.replace('/*DATA*/', json.dumps(lesson_json(), ensure_ascii=False)).replace('/*AUD*/', json.dumps(aud))
s = s.replace('LOGO_SRC', 'data:image/png;base64,' + b64('/home/claude/wh-talk/tools/myalm-logo.png'))
s = s.replace('FONT700', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-700-normal.woff2'))
s = s.replace('FONT800', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-800-normal.woff2'))
out = sys.argv[1] if len(sys.argv) > 1 else H + '/out/index.html'
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(s)
print(out, len(aud), 'clips', round(len(s) / 1e6, 2), 'MB')
