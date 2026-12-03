import base64, json, os, sys, glob, subprocess, io
sys.path.insert(0,'/home/claude/l4');import data
from PIL import Image
H='/home/claude/l4';b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip() or 0)
keep=set(data.clips());aud={};D={}
def gem(k):
    for ext in ('mp3','wav'):
        p=f'{H}/gemini/{k}.{ext}'
        if os.path.exists(p):
            if ext=='wav':o=f'/tmp/gem_{k}.mp3';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-ar','24000','-b:a','48k',o],check=True);return o
            return p
files=[f for f in sorted(glob.glob(H+'/audio/*.mp3')) if os.path.basename(f)[:-4].rsplit('_',1)[0] in keep]+sorted(glob.glob(H+'/real/*.mp3'))
for f in files:
    k=os.path.basename(f)[:-4];f=gem(k) or f;aud[k]='data:audio/mpeg;base64,'+b64(f);D[k]=round(dur(f),2)
img={'cover':'media/cover.jpg',**{f'p{i}':f'media/p{i}.jpg' for i in range(9)}}
names=['HOSTS','DIAL','DIAL_AR','REACT','NARR','STORY','POD','STATIONS','TF','PANELS','BANK','FILL','CHOOSE','FAM','FAM_AR_OPTS','ASIF','TRANS','TRANS_AR','CHECK','CHAT','SYNS','MODEL','GLOSS','MISSPELL','CLOCK']
dat={k:getattr(data,k) for k in names};dat['IMG']={k:'data:image/jpeg;base64,'+b64(H+'/'+v) for k,v in img.items()}
s=open(H+'/shell.html',encoding='utf-8').read()
s=s.replace('/*CSS*/',open(H+'/style_base.css',encoding='utf-8').read()+open(H+'/l4.css',encoding='utf-8').read()).replace('/*ENGINE*/',open(H+'/engine.js',encoding='utf-8').read()).replace('/*APPS*/',open(H+'/apps.js',encoding='utf-8').read()).replace('/*EVENTS*/',open(H+'/events.js',encoding='utf-8').read())
s=s.replace('/*DATA*/',json.dumps(dat,ensure_ascii=False)).replace('/*AUD*/',json.dumps(aud)).replace('/*DUR*/',json.dumps(D)).replace(',VSRC="VSRC"','')
logo='/home/claude/wh-talk/tools/myalm-logo.png';s=s.replace('LOGO_SRC','data:image/png;base64,'+b64(logo))
im=Image.open(logo).convert('RGBA');bg=Image.new('RGBA',(180,180),(255,255,255,255));im.thumbnail((150,150));bg.paste(im,((180-im.width)//2,(180-im.height)//2),im);bio=io.BytesIO();bg.convert('RGB').save(bio,'PNG',optimize=True)
s=s.replace('ICON_SRC','data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode())
s=s.replace('FONT600','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-600-normal.woff2')).replace('FONT800','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-800-normal.woff2'))
out=sys.argv[1];os.makedirs(os.path.dirname(out),exist_ok=True);open(out,'w',encoding='utf-8').write(s)
missing=[f'{k}_{a}' for k in keep for a in ('US','UK') if f'{k}_{a}' not in aud]
print(out,len(aud),'clips',round(len(s)/1e6,2),'MB','missing',len(missing))
