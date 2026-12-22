import os,subprocess,numpy as np,soundfile as sf,sys
sys.path.insert(0,'/home/claude/l10/build'); import content10 as C
from kokoro_onnx import Kokoro
M='/home/claude/models/'; k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin'); O='/home/claude/l10/audio/'
VO={'rana':'af_bella','noor':'af_heart','yousif':'am_michael','karim':'am_fenrir','hassan':'am_onyx'}
def mk(o,t,v,l='en-us',sp=.9):
    if os.path.exists(O+o+'.mp3'): return
    s,sr=k.create(t.replace('’',"'").replace('“','').replace('”',''),voice=v,lang=l,speed=sp); s=np.concatenate([np.zeros(int(sr*.06)),s,np.zeros(int(sr*.12))]); sf.write('/tmp/p10.wav',s,sr)
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','/tmp/p10.wav','-af','volume=2dB,alimiter=limit=.9','-ac','1','-ar','24000','-b:a','48k',O+o+'.mp3'],check=True)
for w in C.L: mk(f'c_{w[0]}_US',w[4],'af_heart',sp=.88); mk(f'c_{w[0]}_UK',w[4],'bf_emma','en-gb',.88)
for i,s in enumerate(C.S):
    n=f'{i+1:02d}'; mk(f'n{n}',s[6],VO[s[4][0]])
    if s[7]: mk(f'na{n}',s[7],VO[s[3][0]])
    for j,t in enumerate(s[8][1]): mk(f'x{n}_{j}',t,VO[s[4][0]])
for i,b in enumerate(C.B): mk(f'bm_{i:02d}',b[2],'af_heart' if i%2 else 'am_michael',sp=.88)
for i,t in enumerate(C.TWISTS): mk(f'tw_{i:02d}',t[1],'am_michael' if i%2 else 'af_heart')
for w in C.VID_A: mk(f'e_{w}',C.SENT_A[w],'bf_emma','en-gb')
for w in C.PTIPS:
    p='/home/claude/l18/audio/pw_'+w+'.mp3'
    if os.path.exists(p): __import__('shutil').copy(p,O)
    else: mk('pw_'+w,w.replace('couldnt',"couldn't")+'.','af_heart',sp=.8)
print('ok',len(os.listdir(O)))
