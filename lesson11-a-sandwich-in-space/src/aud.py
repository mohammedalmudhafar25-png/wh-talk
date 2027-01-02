import json,subprocess,sys,re,numpy as np,os
sys.path.insert(0,'/home/claude/l11s')
from asr import asr
import soundfile as sf
SR=24000
C=json.load(open('cut.json'));LN=json.load(open('lines.json'))
def rd(f,sr=SR,extra=[]):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,*extra,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).copy()
FILES={}
def full(f):
    if f not in FILES: FILES[f]=rd(f)
    return FILES[f]
def rms(y):
    h=480;n=len(y)//h;e=np.sqrt((y[:n*h].reshape(n,h)**2).mean(1));e=e[e>e.max()*.1];return np.sqrt((e**2).mean())
def norm(y,t=.105):
    y=y*(t/rms(y));p=np.abs(y).max()
    if p>.89: y=np.tanh(y/ .89*1.0)*.89 if p<1.5 else y*(.89/p)
    return y
def fade(y,a=.008,b=.03):
    y=y.copy();n=int(a*SR);m=int(b*SR);y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
def clip(k):
    f,s,t=C['cut'][k];return fade(full(f)[int(s*SR):int(t*SR)])
# repair: "I wanted to ATE the sandwich" (US)
def tok(y):
    import scipy.signal as ss
    z=ss.resample_poly(y,2,3).astype(np.float32);return asr(np.pad(z,(4800,4800)))
def wt(y):
    t,tk=tok(y);w=[]
    for s,ts in tk:
        if s.startswith(' ') or not w:w.append([s.strip(),ts-.3])
        else:w[-1][0]+=s
    return t,w
if __name__=='__main__' and 'probe' in sys.argv:
    for acc in('US','UK'):
        y=clip('V13_5_'+acc);t,w=wt(y);print(acc,w)
        i=[k for k,x in enumerate(w) if x[0].lower().startswith('stuck')][0]
        z=y[int((w[i][1]-.05)*SR):int((w[i+1][1]+.02)*SR)];print(acc,'isolated:',tok(z)[0], len(z)/SR)
        y=clip('V14_5_'+acc);t,w=wt(y);i=[k for k,x in enumerate(w) if x[0].lower().startswith('stuck')][0];z=y[int((w[i][1]-.05)*SR):int((w[i+1][1]+.02)*SR)];print(acc,'right one:',tok(z)[0],len(z)/SR)
