import sys,os,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from lines import L
acc=sys.argv[1]
V={'US':{'M':('af_heart','en-us'),'N':('am_michael','en-us')},'UK':{'M':('bf_emma','en-gb'),'N':('bm_george','en-gb')}}[acc]
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs(acc,exist_ok=True)
for i,(s,t) in L.items():
    out=f'{acc}/{i}.mp3'
    if os.path.exists(out):continue
    v,lg=V[s];sp=1.12 if i.startswith('ff') else 0.95
    a,sr=k.create(t,voice=v,speed=sp,lang=lg);a=np.concatenate([np.zeros(int(sr*.08)),a,np.zeros(int(sr*.12))]).astype(np.float32)
    sf.write(f'/tmp/{acc}_{i}.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/{acc}_{i}.wav','-af','loudnorm=I=-17:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',out],check=True);os.remove(f'/tmp/{acc}_{i}.wav')
print(acc,'done',len(L))
