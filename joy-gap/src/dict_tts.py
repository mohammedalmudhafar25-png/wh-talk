import os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M="/home/claude/models/"; k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin")
D=[l.split('|') for l in open('dict.txt',encoding='utf-8').read().strip().split('\n')]
PN={'edenred':'Edenred','india':'India','japan':'Japan','japanese':'Japanese','mexico':'Mexico','peru':'Peru','french':'French'}
os.makedirs('daudio',exist_ok=True)
jobs=[]
for i,(w,pos,de,ar,ex) in enumerate(D):
    for acc,v in (('us','af_bella'),('uk','bf_isabella'),('uk2','bm_george')): jobs.append((f'x{i}_{acc}',PN.get(w,w)+'.',v,acc))
    for acc,v in (('us','af_bella'),('uk','bf_isabella')): jobs.append((f'xe{i}_{acc}',ex,v,acc))
for cid,text,v,acc in jobs:
    f=f'daudio/{cid}.mp3'
    if os.path.exists(f): continue
    s,sr=k.create(text,voice=v,speed=0.95 if cid[1]!='e' else 1.0,lang='en-us' if acc=='us' else 'en-gb')
    nz=np.where(np.abs(s)>0.01)[0]
    if len(nz): s=s[max(0,nz[0]-1000):nz[-1]+2000]
    sf.write('/tmp/d.wav',np.concatenate([np.zeros(1200),s,np.zeros(2400)]),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/d.wav','-ac','1','-ar','16000','-b:a','24k',f],check=True)
print('DONE',len(jobs))
