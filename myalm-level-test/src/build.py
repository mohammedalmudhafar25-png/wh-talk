import base64, json, os, sys, glob, subprocess, io
sys.path.insert(0,'/home/claude/lvltest');import data
from PIL import Image
H='/home/claude/lvltest';b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip() or 0)
keep=set(data.clips());aud={};Dd={}
for f in sorted(glob.glob(H+'/audio/*.mp3')):
    k=os.path.basename(f)[:-4]
    if k.rsplit('_',1)[0] not in keep:continue
    g=f'{H}/gemini/{k}.mp3';f=g if os.path.exists(g) else f
    aud[k]='data:audio/mpeg;base64,'+b64(f);Dd[k]=round(dur(f),2)
dat={k:getattr(data,k) for k in ['LV','HOSTS','DIAL','DIAL_AR','LISTEN','READ','SPELL','SPEAK','CANDO','PLACE']}
dat.update(GLOSS=[],REACT={'ok':[['A','Correct!']],'no':[['B','OK, next one.']]},IMG={},WORDS=open(H+'/words.txt').read())
eng=open(H+'/engine.js').read()
prog="prog:{}"
R=[("const LS='myalm_l6_school_v2';","const LS='myalm_level_test_v1';") if "myalm_l6_school_v2" in eng else ("const LS='myalm_l4_james_v1';","const LS='myalm_level_test_v1';"),
   ("prog:{a1:{},a2:{},a3:{},a4:{},a5:{},a6:{},a7:{},a8:{},a9:{}}",prog),("AUD['ok0_US']","AUD['hub_0_US']"),("const rate=()=>S.rate||.88;","const rate=()=>window.TESTRATE||S.rate||.88;"),
   ("'myalm_l4_recs'","'myalm_level_test_recs'")]
for a,b in R:
    assert a in eng,a;eng=eng.replace(a,b)
s=open(H+'/shell.html').read()
s=s.replace('/*CSS*/',open(H+'/style_base.css').read()+open(H+'/test.css').read()).replace('/*ENGINE*/',eng).replace('/*APPS*/',open(H+'/app.js').read()).replace('/*EVENTS*/',open(H+'/events.js').read()).replace('<!--MEDIA-->','')
s=s.replace('/*DATA*/',json.dumps(dat,ensure_ascii=False).replace('</','<\\/')).replace('/*AUD*/',json.dumps(aud)).replace('/*DUR*/',json.dumps(Dd))
logo='/home/claude/wh-talk/tools/myalm-logo.png';s=s.replace('LOGO_SRC','data:image/png;base64,'+b64(logo))
im=Image.open(logo).convert('RGBA');bg=Image.new('RGBA',(180,180),(255,255,255,255));im.thumbnail((150,150));bg.paste(im,((180-im.width)//2,(180-im.height)//2),im);bio=io.BytesIO();bg.convert('RGB').save(bio,'PNG',optimize=True)
s=s.replace('ICON_SRC','data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode())
s=s.replace('FONT600','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-600-normal.woff2')).replace('FONT800','data:font/woff2;base64,'+b64('/tmp/outfit/package/files/outfit-latin-800-normal.woff2'))
out=sys.argv[1];os.makedirs(os.path.dirname(out),exist_ok=True);open(out,'w').write(s)
missing=[f'{k}_{a}' for k in keep for a in ('US','UK') if f'{k}_{a}' not in aud]
print(out,len(aud),'clips',round(len(s)/1e6,2),'MB','missing',len(missing),missing[:4])
