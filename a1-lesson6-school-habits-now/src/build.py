import base64, json, os, sys, glob, subprocess, io
sys.path.insert(0,'/home/claude/l6v2');import data
from PIL import Image
H='/home/claude/l6v2';b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip() or 0)
keep=set(data.clips());aud={};Dd={}
def gem(k):
    for ext in ('mp3','wav'):
        p=f'{H}/gemini/{k}.{ext}'
        if os.path.exists(p):
            if ext=='wav':o=f'/tmp/gem_{k}.mp3';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-ar','24000','-b:a','48k',o],check=True);return o
            return p
files=[f for f in sorted(glob.glob(H+'/audio/*.mp3')) if os.path.basename(f)[:-4].rsplit('_',1)[0] in keep]+[f for f in sorted(glob.glob(H+'/real/*.mp3')) if not f.endswith('/rc.mp3')]
for f in files:
    k=os.path.basename(f)[:-4];f=gem(k) or f;aud[k]='data:audio/mpeg;base64,'+b64(f);Dd[k]=round(dur(f),2)
names=['HOSTS','PERIODS','DIAL','DIAL_AR','REACT','NARR','DLG','GLOSS','WORDEX','WHO','QUIZ','QKEY','PCFORMS','ING','INGUSE','BUILDER','NOWPLAN','EX4','MOVIES','DICT','SENSES','EX1','ESPC','ESPCL','EX2','OPIN','PICGAPS','PICBANK','HOT','CAFE','PREFIX','PW','EX3','WKTEXT','WKA','WKB','WKWHO','TALK1','TALK2','WARM','RECESS','RECESS_KEY','STARTER','CANDO']
dat={k:getattr(data,k) for k in names}
dat['IMG']={k:'data:image/webp;base64,'+b64(f'/home/claude/l6/media/i/{k}.webp') for k in ['cover','class','phone','city','cafe','bye','rory','cherry']}
eng=open(H+'/engine.js',encoding='utf-8').read()
prog='{'+','.join(f'{p[0]}:{{}}' for p in data.PERIODS)+'}'
R=[("const LS='myalm_l4_james_v1';","const LS='myalm_l6_school_v2';"),("prog:{a1:{},a2:{},a3:{},a4:{},a5:{},a6:{},a7:{},a8:{},a9:{}}","prog:"+prog),
   ("TDEF=['Early Birds','Night Owls','Coffee Club','Gym Squad']","TDEF=['Early Birds','Bookworms','Night Owls','Fast Runners']"),
   ("'myalm_l4_recs'","'myalm_l6_recs'"),('🥚','✏️'),('e.g. "even though", "get dressed" or "coworkers".','e.g. "especially", "pay attention" or "nowadays".')]
for a,b in R:
    assert a in eng,a;eng=eng.replace(a,b)
s=open(H+'/shell.html',encoding='utf-8').read()
s=s.replace('/*CSS*/',open(H+'/style_base.css',encoding='utf-8').read()+open(H+'/school.css',encoding='utf-8').read()).replace('/*ENGINE*/',eng).replace('/*APPS*/',open(H+'/apps.js',encoding='utf-8').read()).replace('/*EVENTS*/',open(H+'/events.js',encoding='utf-8').read())
vt='\n'.join(f'<script type="text/plain" id="v-{os.path.basename(p)[:-4]}">{b64(p)}</script>' for p in sorted(glob.glob(H+'/vid/*.mp4')))
s=s.replace('<!--MEDIA-->',vt)
s=s.replace('/*DATA*/',json.dumps(dat,ensure_ascii=False).replace('</','<\\/')).replace('/*AUD*/',json.dumps(aud)).replace('/*DUR*/',json.dumps(Dd))
logo='/home/claude/wh-talk/tools/myalm-logo.png';s=s.replace('LOGO_SRC','data:image/png;base64,'+b64(logo))
im=Image.open(logo).convert('RGBA');bg=Image.new('RGBA',(180,180),(255,255,255,255));im.thumbnail((150,150));bg.paste(im,((180-im.width)//2,(180-im.height)//2),im);bio=io.BytesIO();bg.convert('RGB').save(bio,'PNG',optimize=True)
s=s.replace('ICON_SRC','data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode())
s=s.replace('FONT600','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-600-normal.woff2')).replace('FONT800','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-800-normal.woff2')).replace('FONTCHALK','data:font/woff2;base64,'+b64('/tmp/caveat/package/files/caveat-latin-700-normal.woff2'))
out=sys.argv[1];os.makedirs(os.path.dirname(out),exist_ok=True);open(out,'w',encoding='utf-8').write(s)
missing=[f'{k}_{a}' for k in keep for a in ('US','UK') if f'{k}_{a}' not in aud]
print(out,len(aud),'clips',round(len(s)/1e6,2),'MB','missing',len(missing),missing[:5])
