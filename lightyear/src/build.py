import base64, json, os, sys, glob, subprocess, io
sys.path.insert(0,'/home/claude/l3');import data
from PIL import Image
H='/home/claude/l3';b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip() or 0)
mode,out=sys.argv[1],sys.argv[2]
keep=set(data.clips());aud={};D={}
def gem(k):
    p=f'{H}/gemini/{k}.mp3'
    return p if os.path.exists(p) else None
files=[f for f in sorted(glob.glob(H+'/audio/*.mp3')) if os.path.basename(f)[:-4].rsplit('_',1)[0] in keep]+sorted(glob.glob(H+'/real/*.mp3'))
for f in files:
    k=os.path.basename(f)[:-4];f=gem(k) or f;aud[k]='data:audio/mpeg;base64,'+b64(f);D[k]=round(dur(f),2)
names=['HOSTS','SCENE','WARM','TICK','BONUS','GLOSS','CLUES','FORMS','SYNX','CTX','COLLOC','SPACEW','DLG','DLGQ','TIMBER','TIMBER_MODEL','WHATIF_MODEL','TRANS','TALK','MUST','HELPWAYS','MISSPELL','SYNS','DIAL','DIAL_AR','REACT','NARR']
dat={k:getattr(data,k) for k in names};dat['IMG']={k:'data:image/jpeg;base64,'+b64(f'{H}/media/{k}.jpg') for k in ['cover','s0','s1','s2','s3','s4','s5','s6','tposter','vposter']}
s=open(H+'/shell.html',encoding='utf-8').read()
s=s.replace('/*CSS*/',open(H+'/style_base.css',encoding='utf-8').read()+open(H+'/l3.css',encoding='utf-8').read()).replace('/*ENGINE*/',open(H+'/engine.js',encoding='utf-8').read()).replace('/*APPS*/',open(H+'/apps.js',encoding='utf-8').read()).replace('/*EVENTS*/',open(H+'/events.js',encoding='utf-8').read())
s=s.replace('/*DATA*/',json.dumps(dat,ensure_ascii=False)).replace('/*AUD*/',json.dumps(aud)).replace('/*DUR*/',json.dumps(D))
if mode=='web':s=s.replace('/*VID*/','{"v":"media/v.mp4","t":"media/t.mp4"}').replace('<!--V64-->','')
else:s=s.replace('/*VID*/','{}').replace('<!--V64-->',''.join(f'<script id="v64_{n}" type="application/octet-stream">'+b64(f'{H}/media/{n}.mp4')+'</script>' for n in ('v','t')))
logo='/home/claude/wh-talk/tools/myalm-logo.png';s=s.replace('LOGO_SRC','data:image/png;base64,'+b64(logo))
im=Image.open(logo).convert('RGBA');bg=Image.new('RGBA',(180,180),(255,255,255,255));im.thumbnail((150,150));bg.paste(im,((180-im.width)//2,(180-im.height)//2),im);bio=io.BytesIO();bg.convert('RGB').save(bio,'PNG',optimize=True)
s=s.replace('ICON_SRC','data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode())
s=s.replace('FONT600','data:font/woff2;base64,'+b64('/tmp/exo/package/files/exo-2-latin-600-normal.woff2')).replace('FONT800','data:font/woff2;base64,'+b64('/tmp/exo/package/files/exo-2-latin-800-normal.woff2')).replace('"Outfit"','"Exo 2"')
os.makedirs(os.path.dirname(out) or '.',exist_ok=True);open(out,'w',encoding='utf-8').write(s)
missing=[f'{k}_{a}' for k in keep for a in ('US','UK') if f'{k}_{a}' not in aud]
print(out,len(aud),'clips',round(len(s)/1e6,2),'MB','missing',len(missing))
