import os, sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0,'/home/claude/l18/build'); import content18 as C
from kokoro_onnx import Kokoro
M="/home/claude/models/"; k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin")
for w in C.PTIPS:
    f=f'/home/claude/l18/audio/pw_{w}.mp3'
    if os.path.exists(f): continue
    s,sr=k.create(w+'.',voice='af_heart',lang='en-us',speed=.8); s=np.concatenate([np.zeros(int(sr*.08)),s,np.zeros(int(sr*.12))]); sf.write('/tmp/p18.wav',s,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/p18.wav','-ac','1','-ar','24000','-b:a','48k',f],check=True)
print('ok')
