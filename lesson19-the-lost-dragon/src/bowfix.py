import re,json,numpy as np,soundfile as sf,parselmouth,sherpa_onnx
exec(open('cutv.py').read().split("os.makedirs('vo'")[0])
w=runpy_d='/home/claude/models/sherpa-onnx-whisper-base.en/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w+'base.en-encoder.int8.onnx',decoder=w+'base.en-decoder.int8.onnx',tokens=w+'base.en-tokens.txt',num_threads=2)
def hear(y): z=np.interp(np.arange(int(len(y)/1.5))*1.5,np.arange(len(y)),y).astype('float32'); s=R.create_stream(); s.accept_waveform(16000,np.concatenate([z,np.zeros(8000,'float32')])[:29*16000]); R.decode_stream(s); return s.result.text.strip()
def trim(y): y=y.copy(); y[:240]*=np.linspace(0,1,240); y[-720:]*=np.linspace(1,0,720); y=y/(np.sqrt((y[abs(y)>.02]**2).mean())+1e-6)*.13; return np.tanh(y) if abs(y).max()>.95 else y
def formants(y):
    s=parselmouth.Sound(y.astype('float64'),24000); f=s.to_formant_burg(time_step=.005,maximum_formant=5200); p=s.to_pitch(time_step=.005); v=[f.get_value_at_time(1,t) for t in np.arange(.01,s.duration-.01,.005) if p.get_value_at_time(t)==p.get_value_at_time(t)]; v=[q for q in v if q==q]; return round(float(np.percentile(v,80))) if len(v)>5 else 0
def name(y):   # the vowel in the name only: high = now, low = go
    z=np.concatenate([np.zeros(4800),y,np.zeros(4800)]); W=words(np.interp(np.arange(int(len(z)/1.5))*1.5,np.arange(len(z)),z).astype('float32'),len(z)/24000); c=[i for i,q in enumerate(W) if re.fullmatch(r'b[aeou]+w?h?|bough|bao|bou[gt]?h?|bau|bow|beau',n(q[0]))]
    if not c: return [q[0] for q in W]
    i=c[0]; e=W[i+1][1]-.03 if i+1<len(W) else W[i][1]+.42; return W[i][0],formants(z[int((W[i][1]-.04)*24000):int(min(e,W[i][1]+.4)*24000)])
ids=['q_s1_2','q_s1_3','q_s3_2','q_s5_2','q_s6_1','q_s6_2']
for a in('US','UK'):
    x=rd(f'in/27_{a}.wav'); T=len(x)/24000; S,_=sil(x); g=sorted([r for r in S if r[0]>.05 and r[1]<T-.05],key=lambda r:r[0]-r[1]); print(a,round(T,1),'gaps',[round(r[1]-r[0],2) for r in g[:8]]); c=sorted(g[:5]); st=[S[0][1] if S and S[0][0]<.05 else 0]+[r[1] for r in c]; en=[r[0] for r in c]+[S[-1][0] if S and S[-1][1]>T-.06 else T]
    for id,s,e in zip(ids,st,en): y=trim(x[int(max(0,s-.06)*24000):int(min(T,e+.12)*24000)]); old,_=sf.read(f'vo/{id}_{a}.wav',dtype='float32'); print(' ',id,round(len(y)/24000,2),hear(y),'| new',name(y),'old',name(old)); sf.write(f'vo/{id}_{a}.new.wav',y,24000)
for f,id in(('28_UK','scene2_3'),('29_UK','scene4_2')):
    x=rd(f'in/{f}.wav'); T=len(x)/24000; S,_=sil(x); s=S[0][1] if S and S[0][0]<.05 else 0; e=S[-1][0] if S and S[-1][1]>T-.06 else T; y=trim(x[int(max(0,s-.06)*24000):int(min(T,e+.12)*24000)]); old,_=sf.read(f'vo/{id}_UK.wav',dtype='float32'); print(f,round(T,1),round(len(y)/24000,2),'(old',round(len(old)/24000,2),')',hear(y),'| new',name(y),'old',name(old)); sf.write(f'vo/{id}_UK.new.wav',y,24000)
