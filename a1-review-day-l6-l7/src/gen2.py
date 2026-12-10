import sys,os,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from lines2 import L,CALL
acc=sys.argv[1]
V={'US':{'M':('af_heart','en-us'),'N':('am_michael','en-us'),'S':('af_bella','en-us'),'O':('am_fenrir','en-us')},
   'UK':{'M':('bf_emma','en-gb'),'N':('bm_george','en-gb'),'S':('bf_isabella','en-gb'),'O':('bm_fable','en-gb')}}[acc]
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs(acc,exist_ok=True)
def mp3(a,sr,out):
    w=f'/tmp/{acc}_{os.path.basename(out)}.wav';sf.write(w,a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-17:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',out],check=True);os.remove(w)
call=[]
for i,(s,t) in L.items():
    if os.path.exists(f'{acc}/{i}.mp3'):continue
    v,lg=V[s];sp=1.0 if i.startswith('c') else 0.95
    a,sr=k.create(t,voice=v,speed=sp,lang=lg);a=a.astype(np.float32)
    if i.startswith('c') and i[1:].isdigit(): call.append((int(i[1:]),a))
    mp3(np.concatenate([np.zeros(int(sr*.08)),a,np.zeros(int(sr*.12))]).astype(np.float32),sr,f'{acc}/{i}.mp3')
def load(p):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True,check=True);return np.frombuffer(r.stdout,dtype=np.float32)
sr=24000;parts=[np.zeros(int(sr*.3),dtype=np.float32)];marks=[];t=0.3
for n in range(len(CALL)):
    a=load(f'{acc}/c{n}.mp3');marks.append(round(t+.08,2));parts+=[a,np.zeros(int(sr*.3),dtype=np.float32)];t+=len(a)/sr+.3
mp3(np.concatenate(parts).astype(np.float32),sr,f'{acc}/call.mp3')
open(f'{acc}/marks.txt','w').write(','.join(map(str,marks)))
print(acc,'done',len(L))
