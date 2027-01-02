import json,base64,re,os,shutil,subprocess,sys,glob
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H)
sys.path.insert(0,H)
from content import *
WEB='/home/claude/wh-talk/lesson11-a-sandwich-in-space';NAME='lesson11-a-sandwich-in-space'
R='/home/claude/wh-talk/review-a1-a2-mixed-up-copybook/'
LN=json.load(open('lines.json'));T={}
for b,l in LN.items():
    for i,t in enumerate(l):
        T[f'{b}_{i}']=re.sub(r'\s*<[^>]*>','',t).strip()
TM={k:[[a,b] for a,b,*_ in v] for k,v in json.load(open('times.json')).items()}
css0=open('/tmp/rv.html').read();css0=css0[7:css0.index('</style>')]
orig=open(R+'index.html').read();oc=orig[orig.index('<style>@font-face')+7:];oc=oc[:oc.index('</style>')]
css=oc+open('extra.css').read()
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
data=f"const T={js(T)};const TMS={js(TM)};const WD={js([list(w) for w in WD])};const QV={js(QV)};const QT={js(QT)};const TF={js([[t[0]] for t in TF])};\n"
code=data+open('data.js').read()+open('eng.js').read()
body=code.replace('const IMG=','const IMG_=')
imgs=sorted(os.path.basename(f)[:-5] for f in glob.glob('img/*.webp'))
used=set()
TITLE='A Sandwich in Space · Lesson 11, A1 to A2 · MYALM Education';DESC='A listening and speaking lesson for A1 to A2, with a real video from space, a funny short story, seven activities, and class games.'
def page(offline):
    e=lambda p:base64.b64encode(open(p,'rb').read()).decode()
    if offline:
        IM={n:'data:image/webp;base64,'+e(f'img/{n}.webp') for n in imgs}
        emb={os.path.basename(f)[:-4]:e(f) for f in sorted(glob.glob('audio/*.mp3'))}
        pre=f"const IM={js(IM)};const EMB={js(emb)};const EMBP='{e('/home/claude/l11h/handout.pdf')}';const EMBV='{e('audio/space.mp4')}';const VURL=()=>{{const b=atob(EMBV),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([u],{{type:'video/mp4'}}))}};"
        logo='data:image/png;base64,'+e('img/myalm-logo.png')
        st=re.sub(r'url\((assets/[^)]+\.woff2)\)',lambda m:f"url(data:font/woff2;base64,{e(R+m[1])})",css)
        icon='data:image/png;base64,'+e('icon-192.png')
    else:
        pre=f"const IM={js({n:f'assets/{n}.webp' for n in imgs})};const EMB=null;const VURL=()=>'audio/space.mp4';"
        logo='assets/myalm-logo.png';st=css;icon='icon-192.png'
    pre+='const IMG=n=>IM[n]||"";\n'
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta name="myalm-recorder" content="inapp"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{TITLE}</title><meta name="description" content="{DESC}">
<meta name="theme-color" content="#FFFFFF"><meta name="apple-mobile-web-app-title" content="Sandwich in Space"><meta name="apple-mobile-web-app-capable" content="yes"><link rel="apple-touch-icon" href="{icon}"><link rel="icon" type="image/png" href="{icon}">
<style>{st}</style></head><body>
<header class="top"><button class="tb" data-a="home" aria-label="All parts"><span class="ic i-home"></span><span class="lb">Lesson</span></button><button class="tb" data-a="set" aria-label="Toolbox: voice, speed, players, recordings"><span class="ic i-sharpen"></span><span class="lb">Toolbox</span></button><button class="tb" id="tsw" data-a="tOn" aria-label="Teacher mode"><span class="ic i-four"></span><span>Teacher</span></button><span id="who" class="tag" hidden></span><img alt="MYALM Education" src="{logo}"></header>
<main id="v"></main>
<div id="tbar" hidden></div><div id="print"></div>
<script>
{pre}{code}
{open('games.js').read()}
{open('teach.js').read()}
{open('card.js').read()}</script></body></html>
'''
from PIL import Image
def icons():
    im=Image.open('img/cover.webp').convert('RGB');s=max(im.size);b=Image.new('RGB',(s,s),'white');b.paste(im,((s-im.size[0])//2,(s-im.size[1])//2))
    for z in(192,512):b.resize((z,z),Image.LANCZOS).save(f'icon-{z}.png')
icons()
shutil.rmtree(WEB,ignore_errors=True);os.makedirs(WEB+'/assets');os.makedirs(WEB+'/audio')
for n in imgs:shutil.copy(f'img/{n}.webp',WEB+'/assets/')
shutil.copy('img/myalm-logo.png',WEB+'/assets/')
for f in glob.glob(R+'assets/*.woff2'):shutil.copy(f,WEB+'/assets/')
for f in glob.glob('audio/*'):shutil.copy(f,WEB+'/audio/')
for z in(192,512):shutil.copy(f'icon-{z}.png',WEB)
shutil.copy('/home/claude/l11h/handout.pdf',WEB)
open(WEB+'/index.html','w').write(page(False))
open('offline.html','w').write(page(True))
print('web',os.path.getsize(WEB+'/index.html')//1024,'KB · offline',round(os.path.getsize('offline.html')/1e6,1),'MB')
