import base64, json, os, sys, glob, subprocess, io
sys.path.insert(0, '/home/claude/l15')
import data
from PIL import Image
H = '/home/claude/l15'
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
def gem(k):  # optional Gemini AI Studio overrides: gemini/<id>_<US|UK>.(mp3|wav)
    for ext in ('mp3', 'wav'):
        p = f'{H}/gemini/{k}.{ext}'
        if os.path.exists(p):
            if ext == 'wav':
                o = f'/tmp/gem_{k}.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '24000', '-b:a', '48k', o], check=True); return o
            return p
keep = set(data.clips()); aud = {}; D = {}
for f in sorted(glob.glob(H + '/audio/*.mp3')):
    k = os.path.basename(f)[:-4]
    if k.rsplit('_', 1)[0] not in keep: continue
    f = gem(k) or f; aud[k] = 'data:audio/mpeg;base64,' + b64(f); D[k] = round(dur(f), 2)
dat = {k: getattr(data, k) for k in ['HOSTS', 'TIMES', 'ASPECTS', 'T', 'ORDER', 'BUILD', 'DETECT', 'SHIFT', 'JUMP_IDEA', 'JUMP', 'ERRORS', 'MIRROR', 'WORLDS', 'STARTERS', 'ARENA', 'DIAL', 'DIAL_AR', 'REACT', 'STEPS', 'SP', 'PRINTS', 'FRAMES']}
s = open(H + '/shell.html', encoding='utf-8').read()
s = s.replace('/*CSS*/', open(H + '/style.css', encoding='utf-8').read() + '\n' + open(H + '/style2.css', encoding='utf-8').read())
s = s.replace('/*DETECTOR*/', open(H + '/detector.js', encoding='utf-8').read().replace("if(typeof module!=='undefined')module.exports=TZ;", ''))
s = s.replace('/*ENGINE*/', open(H + '/engine.js', encoding='utf-8').read() + '\n' + open(H + '/engine2.js', encoding='utf-8').read()).replace('/*STOPS*/', open(H + '/stops_lib.js', encoding='utf-8').read() + '\n' + open(H + '/stops2.js', encoding='utf-8').read())
s = s.replace('/*DATA*/', json.dumps(dat, ensure_ascii=False)).replace('/*AUD*/', json.dumps(aud)).replace('/*DUR*/', json.dumps(D))
logo = '/home/claude/wh-talk/tools/myalm-logo.png'
s = s.replace('LOGO_SRC', 'data:image/png;base64,' + b64(logo))
im = Image.open(logo).convert('RGBA'); bg = Image.new('RGBA', (180, 180), (255, 255, 255, 255)); im.thumbnail((150, 150)); bg.paste(im, ((180 - im.width) // 2, (180 - im.height) // 2), im); bio = io.BytesIO(); bg.convert('RGB').save(bio, 'PNG', optimize=True)
s = s.replace('ICON_SRC', 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode())
s = s.replace('FONT600', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-600-normal.woff2')).replace('FONT800', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-800-normal.woff2'))
out = sys.argv[1]; os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
open(out, 'w', encoding='utf-8').write(s)
missing = [k for k in data.clips() for a in ('US', 'UK') if f'{k}_{a}' not in aud]
print(out, len(aud), 'clips', round(len(s) / 1e6, 2), 'MB', 'missing', len(missing))
