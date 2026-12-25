import sys,re,subprocess,os,numpy as np,soundfile as sf; sys.path.insert(0,'.')
import content as C
from kokoro_onnx import Kokoro
M='/home/claude/models/'; k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin'); SR=24000
HV={'US':('am_puck','en-us'),'UK':('bm_fable','en-gb')}; SV={'US':('af_heart','en-us'),'UK':('bf_emma','en-gb')}; NV={'US':('am_michael','en-us'),'UK':('bm_george','en-gb')}
def clean(t): return t.replace('’',"'").replace('“','"').replace('”','"').replace('…','...')
def say(t,v,sp=1.0,pad=(.06,.18)):
    if re.search(r'\bBow\b',t):   # the film says Bow like "now"
        ph=re.sub(r'\bb([ˈˌ]?)(?:oʊ|əʊ|aʊ)(z?)\b',r'bˈaʊ\2',k.tokenizer.phonemize(clean(t),v[1])); s,sr=k.create(ph,voice=v[0],lang=v[1],speed=sp,is_phonemes=True)
    else: s,sr=k.create(clean(t),voice=v[0],lang=v[1],speed=sp)
    s=s; return np.concatenate([np.zeros(int(sr*pad[0])),s,np.zeros(int(sr*pad[1]))]).astype('float32')
def out(n,s,br='48k'):
    s=s*(.8/(abs(s).max()+1e-9)); sf.write('/tmp/t.wav',s,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/t.wav','-ac','1','-ar','24000','-b:a',br,f'aud/{n}.mp3'],check=True)
def do(n,t,V,sp=1.0):
    for a in ('US','UK'):
        if not os.path.exists(f'aud/{n}_{a}.mp3'): out(f'{n}_{a}',say(t,V[a],sp))
slug=lambda s:re.sub('[^a-z0-9]+','_',s.lower()).strip('_')
if __name__=='__main__':
    for n,t in C.HOST.items(): do(n,t,HV,1.05)
    for r in C.RF: do('rf_'+r[0],r[1],SV,.95)
    for w in C.SPAN: do('sp_'+w,w+'.',SV,.9)
    for w,_ in C.MATCH: do('w_'+slug(w),w+'.',SV,.88)
    for w in C.GLOSS: do('w_'+slug(w),w+'.',SV,.88)
    for i,(s,o) in enumerate(C.FORMS): do(f'fm_{i}',s.replace('___',o[0]),SV,.95)
    for i,t in enumerate(C.TRICKS):
        do(f'tk{i}_flat',t['flat'],NV,.98); do(f'tk{i}_fire',t['fire'],NV,.93); do(f'tk{i}_model',t['model'],SV,.97)
        for j,p in enumerate(t['ph']): do(f'tk{i}_p{j}',re.sub('[“”]','',p).replace('…, …, even …','the car, the kitchen, even the fridge').replace('…, …, and …','the car, the kitchen, and the garden'),SV,.95)
    for i,b in enumerate(C.BIG): do(f'big{i}_a',b['ma'],SV,.98); do(f'big{i}_b',b['mb'],NV,.98)
    do('retell_model',C.RETELL_MODEL,NV,.97)
    for i,q in enumerate(C.AUD_Q): do(f'aq{i}',q,SV)
    print('ok')
