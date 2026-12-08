import base64, json, os, sys, subprocess, io, glob
sys.path.insert(0, '/home/claude/l15')
import data3, data as d1
from PIL import Image
H = '/home/claude/l15'
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
clips = data3.clips(); aud = {}; DU = {}; src = {'gemini': 0, 'uk_for_us': 0, 'kokoro': 0, 'none': 0}
for k in clips:
    for a in ('US', 'UK'):
        f = f'{H}/gem3/{k}_{a}.mp3'; s = 'gemini'
        if not os.path.exists(f) and a == 'US' and os.path.exists(f'{H}/gem3/{k}_UK.mp3'): f = f'{H}/gem3/{k}_UK.mp3'; s = 'uk_for_us'
        if not os.path.exists(f): f = f'{H}/audio3/{k}_{a}.mp3'; s = 'kokoro'
        if not os.path.exists(f): src['none'] += 1; continue
        src[s] += 1; aud[f'{k}_{a}'] = 'data:audio/mpeg;base64,' + b64(f); DU[f'{k}_{a}'] = round(dur(f), 2)
dat = {k: getattr(data3, k) for k in data3.KEYS}
dat['JUMP_IDEA'] = d1.JUMP_IDEA; dat['MROLE'] = data3.MROLE; dat['WROLE'] = data3.WROLE; dat['ROLE'] = {k: r for k, (r, t) in clips.items()}
himg = {os.path.basename(p)[:-5]: 'data:image/webp;base64,' + b64(p) for p in glob.glob(H + '/hosts/*.webp')}
s = open(H + '/shell.html', encoding='utf-8').read()
s = s.replace('/*CSS*/', '\n'.join(open(f'{H}/{c}', encoding='utf-8').read() for c in ('style.css', 'style2.css', 'style3.css')))
s = s.replace('/*DETECTOR*/', open(H + '/detector.js', encoding='utf-8').read().replace("if(typeof module!=='undefined')module.exports=TZ;", ''))
eng = (open(H + '/engine.js', encoding='utf-8').read() + '\n' + open(H + '/engine2.js', encoding='utf-8').read() + '\n' + open(H + '/engine_cap.js', encoding='utf-8').read()).replace('myalm_l15_tenses_v1', 'myalm_l15_v3')
s = s.replace('/*ENGINE*/', eng)
s = s.replace('/*STOPS*/', open(H + '/stops_lib.js', encoding='utf-8').read() + '\n' + open(H + '/stops3.js', encoding='utf-8').read().replace('/*HIMG*/{}', json.dumps(himg)))
s = s.replace('/*DATA*/', json.dumps(dat, ensure_ascii=False)).replace('/*AUD*/', json.dumps(aud)).replace('/*DUR*/', json.dumps(DU))
s = s.replace('Grammar through speaking: the 12 English tenses', 'Grammar through listening, speaking and writing: the 12 English tenses · with Ms. Sara &amp; Mr. Adam')
logo = '/home/claude/wh-talk/tools/myalm-logo.png'
s = s.replace('LOGO_SRC', 'data:image/png;base64,' + b64(logo))
im = Image.open(logo).convert('RGBA'); bg = Image.new('RGBA', (180, 180), (255, 255, 255, 255)); im.thumbnail((150, 150)); bg.paste(im, ((180 - im.width) // 2, (180 - im.height) // 2), im); bio = io.BytesIO(); bg.convert('RGB').save(bio, 'PNG', optimize=True)
s = s.replace('ICON_SRC', 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode())
s = s.replace('FONT600', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-600-normal.woff2')).replace('FONT800', 'data:font/woff2;base64,' + b64('/tmp/package/files/poppins-latin-800-normal.woff2'))
out = sys.argv[1]; os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
open(out, 'w', encoding='utf-8').write(s)
print(out, len(aud), 'clips', src, round(len(s) / 1e6, 2), 'MB')
