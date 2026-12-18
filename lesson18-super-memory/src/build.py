import re, json, os, sys, base64, shutil, html
sys.path.insert(0, '/home/claude/sm/build')
from text import P
from gloss import G
from content import SCENES, AMB, FACTS, ROUNDS, TIPS, FRAMES, TARGETS, WARMUP, TALK
B = '/home/claude/sm/build'; RAW = '/home/claude/sm/raw'; AUD = '/home/claude/sm/audio'
MIME = {'.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg'}
WRX = r"[A-Za-z0-9\u2019'/\-\.]+"
def words(s): return [m for m in re.finditer(WRX, s) if re.search(r"[A-Za-z0-9]", m.group())]
def gslug(k): return 'g_' + re.sub(r'[^a-z0-9]+', '_', k.lower()).strip('_')

def sent_html(s, base, pid, si):
    ws = words(s)
    # glossary ranges
    rng = []
    for k, (forms, _, _) in G.items():
        for f in forms:
            for m in re.finditer(r'(?<![A-Za-z])' + re.escape(f) + r'(?![A-Za-z])', s, re.I):
                rng.append((m.start(), m.end(), k))
    rng.sort(key=lambda x: (x[0], -(x[1] - x[0]))); gl = []
    for r in rng:
        if all(r[1] <= g[0] or r[0] >= g[1] for g in gl): gl.append(r)
    fr = []
    for (fp, fs, ph, fid) in FACTS:
        if fp == pid and fs == si:
            i = s.find(ph); assert i >= 0, (pid, si, ph); fr.append((i, i + len(ph), fid))
    # tokens
    toks, pos = [], 0
    for n, m in enumerate(ws):
        # trailing dot belongs to word only for "U.S."
        txt, st, en = m.group(), m.start(), m.end()
        if txt.endswith('.') and not txt.endswith('U.S.'): txt, en = txt[:-1], en - 1
        if st > pos: toks.append((s[pos:st], None, pos, st))
        toks.append((txt, base + n, st, en)); pos = en
    if pos < len(s): toks.append((s[pos:], None, pos, len(s)))
    def cover(rr, a, b):
        for x in rr:
            if a >= x[0] and b <= x[1]: return x[2]
        return None
    out, cf, cg = [], None, None
    for txt, wi, a, b in toks:
        f, g = cover(fr, a, b), cover(gl, a, b)
        if g != cg or f != cf:
            if cg is not None: out.append('</button>')
            if f != cf:
                if cf is not None: out.append('</span>')
                if f is not None: out.append(f'<span class="fact" data-f="{f}">')
            if g is not None: out.append(f'<button class="gw" data-g="{html.escape(g)}">')
            cf, cg = f, g
        e = html.escape(txt, quote=False)
        out.append(f'<span class="w" data-w="{wi}">{e}</span>' if wi is not None else e)
    if cg is not None: out.append('</button>')
    if cf is not None: out.append('</span>')
    return ''.join(out), len(ws)

def data(mode, outdir):
    al = json.load(open(f'{B}/align.json'))
    paras = {}
    for pid, sents in P.items():
        if pid.startswith('alex'): continue
        base, ss = 0, []
        for si, s in enumerate(sents):
            h, n = sent_html(s, base, pid, si); ss.append({'html': h, 'len': len(s)}); base += n
        for acc in ('US', 'UK'):
            assert len(al[f'{pid}_{acc}']['words']) == base, (pid, acc, len(al[f'{pid}_{acc}']['words']), base)
        paras[pid] = {'sents': ss, 'scene': list(SCENES[pid]), 'al': {acc: {'words': [{'t0': w['t0'], 't1': w['t1']} for w in al[f'{pid}_{acc}']['words']], 'sents': al[f'{pid}_{acc}']['sents']} for acc in ('US', 'UK')}}
    imgs = sorted(f for f in os.listdir(RAW) if f.endswith(('.webp', '.jpg')))
    files = [(f'{RAW}/{f}', f) for f in imgs] + [('/home/claude/wh-talk/tools/myalm-logo.png', 'logo.png')]
    fonts = [('/home/claude/fonts/Fredoka.woff2', 'Fredoka.woff2'), ('/home/claude/fonts/Nunito.woff2', 'Nunito.woff2')]
    auds = sorted(os.listdir(AUD))
    assets, audio = {}, {}
    def put(src, name, d, sub):
        if mode == 'offline': d[name] = 'data:%s;base64,%s' % (MIME[os.path.splitext(name)[1]], base64.b64encode(open(src, 'rb').read()).decode())
        else:
            os.makedirs(f'{outdir}/{sub}', exist_ok=True); shutil.copy(src, f'{outdir}/{sub}/{name}'); d[name] = f'{sub}/{name}'
    for src, n in files + fonts: put(src, n, assets, 'assets')
    for n in auds: put(f'{AUD}/{n}', n, audio, 'audio')
    D = {'assets': assets, 'audio': audio, 'paras': paras, 'amb': AMB, 'rounds': ROUNDS, 'tips': TIPS, 'frames': FRAMES, 'targets': TARGETS, 'warmup': WARMUP, 'talk': TALK,
         'gloss': {k: [v[0], v[1], v[2]] for k, v in G.items()}}
    return D

def build(mode, out_html, outdir=None):
    D = data(mode, outdir)
    css = open(f'{B}/app.css').read()
    ff = ''.join(f"@font-face{{font-family:'{fam}';src:url('{D['assets'][fn]}') format('woff2');font-weight:{w};font-display:swap}}\n" for fam, fn, w in [('Fredoka', 'Fredoka.woff2', '300 700'), ('Nunito', 'Nunito.woff2', '200 1000')])
    page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Lesson 18 · Super Memory · MYALM Education</title>
<meta name="theme-color" content="#1E2A5A">
<style>{ff}{css}</style></head>
<body>
<script>window.DATA={json.dumps(D, ensure_ascii=False)};</script>
<script>{open(f"{B}/sfx.js").read()}</script>
<script>{open(f"{B}/app.js").read()}</script>
</body></html>'''
    open(out_html, 'w', encoding='utf-8').write(page)
    print(mode, round(len(page) / 1e6, 2), 'MB')

if __name__ == '__main__':
    mode, out = sys.argv[1], sys.argv[2]
    if mode == 'web': os.makedirs(out, exist_ok=True); build('web', out + '/index.html', out)
    else: build('offline', out)
