import json,re,os,sys,base64,shutil; sys.path.insert(0,'.')
import content as C
R='/home/claude/wh-talk'; T=json.load(open('times.json')); CT=json.load(open('cut.json'))
co=open(R+'/lesson18-super-memory/src/coach.part.js').read()
gr=re.search(r"const PAST = .*?\n\];",co,re.S).group(0)
q=lambda s:s.replace("'",'’') if isinstance(s,str) else s
def curl(o):
    if isinstance(o,str): return q(o)
    if isinstance(o,(list,tuple)): return [curl(x) for x in o]
    if isinstance(o,dict): return {k:curl(v) for k,v in o.items()}
    return o
ch=[]
for c,t in zip(C.CH,T['ch']):
    ch.append(dict(t=c['t'],bed={'storm':'cave','forest':'forest','swamp':'swamp','pepper':'forest','fight':'fire','sky':'wind'}[c['img']],t0=t['t0'],t1=t['t1'],occ=t['occ'],words=c['words'],decoy=c['decoy'],qs=curl(c['qs']),text=q(t['text']),w=t['w']))
D=dict(ch=ch,rf=[dict(id=r[0],s=q(r[1]),bad=q(r[2] or ''),fix=q(r[3] or ''),p=T['rf'][r[0]]) for r in C.RF],gap=[dict(c=curl(g[1]),d=curl(g[2]),p=T['gap'][i]) for i,g in enumerate(C.GAP)],
 span=C.SPAN,two=[dict(t=q(x['t']),o=q(x['o']),qs=curl(x['qs'])) for x in C.TWO],order=curl(C.ORDER),match=curl(C.MATCH),forms=curl(C.FORMS),gloss={k:[curl(v[0]),v[1],q(v[2]),v[3]] for k,v in C.GLOSS.items()},
 cut=[dict(t=s['t'],bed=s['bed'],trick=curl(s['trick']),lines=[[l[0],q(l[2])] for l in s['lines']]) for s in C.CUT],cutT=CT,
 tricks=[dict(k=t['k'],why=q(t['why']),flat=q(t['flat']),fire=q(t['fire']),ph=curl(t['ph']),rx=t['rx'],turn=q(t['turn']),model=q(t['model'])) for t in C.TRICKS],
 warm=curl(C.WARM),big=curl(C.BIG),ladder=curl(C.LADDER),retell=[dict(t=r['t'],cues=r['cues'],sec=r['sec'],storm=r['storm']) for r in C.RETELL],retellModel=q(C.RETELL_MODEL),beats=curl(C.BEATS),twists=curl(C.TWISTS),audq=curl(C.AUD_Q),rules=curl(C.RULES))
for r in D['rf']:
    assert not r['bad'] or r['bad'] in r['s'],r
MIME={'mp3':'audio/mpeg','webp':'image/webp','png':'image/png','jpg':'image/jpeg','woff2':'font/woff2'}
FD='/home/claude/fonts/'; F={'grenze.woff2':FD+'fontsource-variable-grenze-gotisch-6.0.0/package/files/grenze-gotisch-latin-wght-normal.woff2','alegreya.woff2':FD+'fontsource-variable-alegreya-6.0.0/package/files/alegreya-latin-wght-normal.woff2','alegreya-i.woff2':FD+'fontsource-variable-alegreya-6.0.0/package/files/alegreya-latin-wght-italic.woff2','amiri.woff2':FD+'amiri-l19.woff2'}
def build(web):
    out=R+'/lesson19-the-lost-dragon' if web else None; d=dict(D,audio={},img={}); fo={}
    def put(src,n,o,sub):
        if web: os.makedirs(f'{out}/{sub}',exist_ok=True); shutil.copy(src,f'{out}/{sub}/{n}'); o[n]=f'{sub}/{n}'
        else: o[n]=f"data:{MIME[n.split('.')[-1]]};base64,"+base64.b64encode(open(src,'rb').read()).decode()
    for n in sorted(os.listdir('aud')): put('aud/'+n,n,d['audio'],'audio')
    for n in sorted(os.listdir('img')): put('img/'+n,n,d['img'],'assets')
    for n,s in F.items(): put(s,n,fo,'assets')
    ff=lambda n,f,st='normal':f"@font-face{{font-family:'{n}';src:url('{fo[f]}') format('woff2');font-weight:100 900;font-style:{st};font-display:swap}}"
    css=ff('Grenze Gotisch','grenze.woff2')+ff('Alegreya','alegreya.woff2')+ff('Alegreya','alegreya-i.woff2','italic')+ff('AmiriL','amiri.woff2')+'\n'+open('src/app.css').read()+open('src/theme.css').read()
    js=open('src/app.js').read().replace('/*GR*/',gr)
    h=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Lesson 19 · The Lost Dragon · MYALM Education</title><meta name="theme-color" content="#0b1824">
<style>{css}</style></head>
<body>
<script>window.DATA={json.dumps(d,ensure_ascii=False)};</script>
<script>{js}</script>
</body></html>'''
    p=out+'/index.html' if web else '/home/claude/l19/offline_raw.html'; open(p,'w',encoding='utf8').write(h); print(p,round(len(h)/1e6,2),'MB')
build(1); build(0)
