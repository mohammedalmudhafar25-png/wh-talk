import json, os, sys, base64, shutil, subprocess
sys.path.insert(0, '/home/claude/l10/build')
import content10 as C
B = '/home/claude/l10/build'; RAW = '/home/claude/l10/raw'; AUD = '/home/claude/l10/audio'; VID = '/home/claude/l10/video'
MIME = {'.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4'}
def cu(x):
    if isinstance(x, str): return x.replace("'", '\u2019')
    if isinstance(x, (list, tuple)): return [cu(i) for i in x]
    return x
def data(mode, outdir):
    files = [(f'{RAW}/{f}', f) for f in sorted(os.listdir(RAW))] + [('/home/claude/wh-talk/tools/myalm-logo.png', 'logo.png')] + [('/home/claude/fonts/' + f, f) for f in ('Lora.woff2', 'LoraIt.woff2', 'DMSans.woff2')]
    assets, audio, video = {}, {}, {}
    b64 = lambda src: 'data:%s;base64,%s' % (MIME[os.path.splitext(src)[1]], base64.b64encode(open(src, 'rb').read()).decode())
    def put(src, name, d, sub):
        if mode == 'offline': d[name] = b64(src)
        else: os.makedirs(f'{outdir}/{sub}', exist_ok=True); shutil.copy(src, f'{outdir}/{sub}/{name}'); d[name] = f'{sub}/{name}'
    for s, n in files: put(s, n, assets, 'assets')
    for n in sorted(os.listdir(AUD)): put(f'{AUD}/{n}', n, audio, 'audio')
    V = {'A': (C.YT['A'], 0, 189.8), 'B': (C.YT['B'], 0, 222)}; V.update({f'v{i+1:02d}': (C.YT['D'], a, b) for i, (a, b) in enumerate(C.CLIPS)})
    for k, (y, a, b) in V.items():
        video[k] = {'yt': y, 'a': a, 'b': b}
        if mode == 'offline': video[k]['src'] = b64(f'{VID}/{"v" + k if k in "AB" else k}.mp4')
    talks = [dict(t=s[0], ar=s[1], bg=s[2], a=s[3], b=s[4], w=s[5], n=s[6], na=s[7], x=s[8], q=s[9], o=s[10], k=s[11]) for s in C.S]
    talks = [{k: cu(v) for k, v in t.items()} for t in talks]
    return {'assets': assets, 'audio': audio, 'video': video, 'full': C.YT['D'], 'names': C.NAMES, 'titles': C.TITLES, 'sets': C.SETS,
        'words': [dict(k=w[0], w=w[1], g=w[2], note=w[3], c=cu(w[4]), ar=w[5], e=C.SENT_A.get(w[0], '')) for w in C.L], 'vidA': C.VID_A, 'vidB': C.VID_B, 'talks': talks, 'build': cu(C.B), 'conn': C.CONN,
        'questions': C.QUESTIONS, 'models': [[(g[n], x) for n, x in enumerate(m)] for g, m in C.MODELS], 'challenges': C.CHALLENGES, 'ladder': C.LADDER, 'phrases': C.PHRASES, 'targets': C.TARGETS, 'ptips': C.PTIPS, 'twists': cu(C.TWISTS), 'places': cu(C.PLACES)}
def build(mode, out_html, outdir=None):
    D = data(mode, outdir); css = open(f'{B}/app.css').read()
    ff = ''.join(f"@font-face{{font-family:'{fam}';src:url('{D['assets'][fn]}') format('woff2');font-weight:{w};font-style:{st};font-display:swap}}\n" for fam, fn, w, st in [('Lora', 'Lora.woff2', '400 700', 'normal'), ('DM Sans', 'DMSans.woff2', '100 1000', 'normal'), ('Lora', 'LoraIt.woff2', '400 700', 'italic')])
    page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Lesson 10 · English For Your 9-5 · MYALM Education</title>
<meta name="theme-color" content="#F7F3EA">
<style>{ff}{css}</style></head>
<body>
<script>window.DATA={json.dumps(D, ensure_ascii=False)};</script>
<script>{open(f"{B}/sfx.js").read()}</script>
<script>{open(f"{B}/app.js").read()}</script>
</body></html>'''
    open(out_html, 'w', encoding='utf-8').write(page); print(mode, round(len(page) / 1e6, 2), 'MB')
mode, out = sys.argv[1], sys.argv[2]
if mode == 'web': shutil.rmtree(out, ignore_errors=True); os.makedirs(out); build('web', out + '/index.html', out)
else: build('offline', out)
