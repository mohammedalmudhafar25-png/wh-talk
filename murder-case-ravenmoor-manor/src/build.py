import re, json, os, sys, base64, shutil
sys.path.insert(0, '/home/claude/mc'); from gloss import merged
M = '/home/claude/mc'; SRC = M + '/src'
FONTS = {'raven': [('EB Garamond', 'EBGaramond', '400 800', 'normal'), ('IM Fell English SC', 'IMFellSC', '400', 'normal'), ('IM Fell English', 'IMFell', '400', 'normal'), ('Special Elite', 'SpecialElite', '400', 'normal')],
         'palm': [('Nunito', 'Nunito', '200 1000', 'normal'), ('Fredoka', 'Fredoka', '300 700', 'normal')],
         'owl': [('Josefin Sans', 'JosefinSans', '100 700', 'normal'), ('Limelight', 'Limelight', '400', 'normal'), ('Poiret One', 'PoiretOne', '400', 'normal')]}
TITLE = {'raven': 'Case File: The Ravenmoor Manor Murder', 'palm': 'Case File: Death at Palm Bay', 'owl': 'Case File: The Velvet Owl Murder'}
MIME = {'.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg'}
def uri(p): return 'data:%s;base64,%s' % (MIME[os.path.splitext(p)[1]], base64.b64encode(open(p, 'rb').read()).decode())
def slug(k): return k.replace(' ', '_').lower()

def build(case, mode, out_html, out_dir=None):
    orig = open(f'{M}/orig_{case}.html', encoding='utf-8').read()
    data = orig[orig.index('const SUS='):orig.index('let st=')]
    data = data.replace('const SUS=', 'window.SUS=').replace('const KILLER=', 'window.KILLER=').replace('const R=', 'window.R=')
    truth = re.search(r'The Truth</span><h3>.*?</h3><p>(.*?)</p>', orig, re.S).group(1)
    twist = re.search(r'The Plottwyst</span><p>(.*?)</p>', orig, re.S).group(1)
    g = {k: [v[0], v[1], v[2]] for k, v in merged(case).items()}
    imgs = sorted(os.listdir(f'{M}/web/{case}'))
    assets, audio = {}, {}
    files = [(f'{M}/web/{case}/{n}', n) for n in imgs] + [('/home/claude/wh-talk/tools/myalm-logo.png', 'logo.png')]
    fontfiles = [(f'/home/claude/fonts/{fn}.woff2', fn + '.woff2') for _, fn, _, _ in FONTS[case]]
    auds = [(f'{M}/audio/{slug(k)}_{a}.mp3', f'{slug(k)}_{a}.mp3') for k in g for a in ('US', 'UK')]
    for p, n in files + fontfiles:
        if mode == 'offline': assets[n] = uri(p)
        else:
            assets[n] = 'assets/' + n; os.makedirs(out_dir + '/assets', exist_ok=True); shutil.copy(p, out_dir + '/assets/' + n)
    for p, n in auds:
        if mode == 'offline': audio[n] = uri(p)
        else:
            audio[n] = 'audio/' + n; os.makedirs(out_dir + '/audio', exist_ok=True); shutil.copy(p, out_dir + '/audio/' + n)
    ff = ''.join(f"@font-face{{font-family:'{fam}';src:url('{assets[fn + '.woff2']}') format('woff2');font-weight:{w};font-style:{s};font-display:swap}}\n" for fam, fn, w, s in FONTS[case])
    css = open(f'{SRC}/engine.css', encoding='utf-8').read()
    css += f"\n.th-{case}{{--paperimg:url('{assets['ui_paper_texture.jpg']}')}}\n"
    js = lambda f: open(f'{SRC}/{f}', encoding='utf-8').read()
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{TITLE[case]}</title>
<meta name="theme-color" content="{ {'raven': '#1a0f0a', 'palm': '#1E2A5A', 'owl': '#0b080c'}[case]}">
<link rel="preload" as="image" href="{assets[{'raven':'bg_title_manor.jpg','palm':'bg_title_resort.jpg','owl':'bg_title_street.jpg'}[case]] if mode=='web' else ''}">
<style>{ff}{css}</style></head>
<body class="th-{case}">
<script>window.CASE_ID={json.dumps(case)};window.ASSETS={json.dumps(assets)};window.AUDIO={json.dumps(audio)};
{data}
window.TRUTH={json.dumps(truth)};window.TWIST={json.dumps(twist)};window.GLOSS={json.dumps(g)};</script>
<script>{js('cases.js')}</script>
<script>{js('sound.js')}</script>
<script>{js('engine.js')}</script>
</body></html>'''
    if mode == 'offline': html = html.replace('<link rel="preload" as="image" href="">\n', '')
    open(out_html, 'w', encoding='utf-8').write(html)
    print(case, mode, round(len(html) / 1e6, 2), 'MB')

if __name__ == '__main__':
    case, mode, out = sys.argv[1], sys.argv[2], sys.argv[3]
    if mode == 'web':
        os.makedirs(out, exist_ok=True); build(case, 'web', out + '/index.html', out)
    else: build(case, 'offline', out)
