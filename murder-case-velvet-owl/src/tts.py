import os, sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0,'/home/claude/mc')
from gloss import merged
from kokoro_onnx import Kokoro
M="/home/claude/models/"; k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin")
V={"US":("af_heart","en-us"),"UK":("bf_emma","en-gb")}
out="/home/claude/mc/audio"
def slug(s): return s.replace(' ','_').lower()
for case in ("palm","raven","owl"):
    for key,(forms,pos,d) in merged(case).items():
        for acc,(voice,lang) in V.items():
            f=f"{out}/{slug(key)}_{acc}.mp3"
            if os.path.exists(f): continue
            text=f"{key}. ... {d[0].upper()+d[1:]}."
            s,sr=k.create(text,voice=voice,speed=0.9,lang=lang)
            nz=np.where(np.abs(s)>0.01)[0]
            if len(nz): s=s[max(0,nz[0]-1200):nz[-1]+2400]
            s=np.concatenate([np.zeros(int(sr*.05)),s,np.zeros(int(sr*.1))])
            sf.write("/tmp/g.wav",s,sr)
            subprocess.run(["ffmpeg","-y","-loglevel","error","-i","/tmp/g.wav","-ac","1","-ar","24000","-b:a","40k",f],check=True)
        print(case,key,flush=True)
print("DONE")
