import base64, json, os, sys, glob, re
sys.path.insert(0,'/home/claude/joy'); from data import lesson_json
H='/home/claude/joy'; b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
old=open(H+'/out/index.html',encoding='utf-8').read()
i=old.index('const AUD=')+10; j=old.index(';\nconst AR=',i); A=json.loads(old[i:j])
for f in sorted(glob.glob(H+'/daudio/*.mp3')): A[os.path.basename(f)[:-4]]='data:audio/mpeg;base64,'+b64(f)
s=open(H+'/template.html',encoding='utf-8').read()
s=s.replace('/*DATA*/',json.dumps(lesson_json(),ensure_ascii=False)).replace('/*AUD*/',json.dumps(A))
s=s.replace('LOGO_SRC','data:image/png;base64,'+b64('/home/claude/wh-talk/tools/myalm-logo.png'))
s=s.replace('FONT700','data:font/woff2;base64,'+b64('/tmp/package/files/poppins-latin-700-normal.woff2')).replace('FONT800','data:font/woff2;base64,'+b64('/tmp/package/files/poppins-latin-800-normal.woff2'))
open(H+'/out/v2.html','w',encoding='utf-8').write(s); print(len(A),'clips',round(len(s)/1e6,2),'MB')
