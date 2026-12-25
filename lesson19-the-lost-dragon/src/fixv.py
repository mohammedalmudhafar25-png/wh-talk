import json,re,difflib,numpy as np,soundfile as sf
src=open('cutv.py').read().split("os.makedirs('vo'")[0]; exec(src)
# 12_UK read many lines twice: keep the last clean, complete take of every line
x=rd('in/12_UK.wav'); T=len(x)/24000; x16=np.interp(np.arange(int(T*16000))/16000,np.arange(len(x))/24000,x).astype('float32'); W=words(x16,T); S,_=sil(x)
H=[n(w[0]) for w in W]; print(' '.join(w[0] for w in W)); pos=0
for id,l in zip(O['12'],TX['12']):
    e=[n(w) for w in re.findall(r"[A-Za-z'’\-]+",l) if n(w)]; best=None
    for i in range(max(0,pos-1),min(len(H),pos+45)):
        q=difflib.SequenceMatcher(None,''.join(e),''.join(H[i:i+len(e)])).ratio()-(i-pos)*.0005
        if best is None or q>best[0]+.03: best=(q,i)
    q,i=best; j=min(len(W)-1,i+len(e)-1); j+={'h_cut':1,'h_big':-1}.get(id,0); a,b=W[i][1],W[j][2]; pos=j+1
    s=max((r[1] for r in S if r[1]<=a+.12),default=0); nx=W[j+1][1] if j+1<len(W) else T; en=min((r[0] for r in S if r[0]>=b+.02 and r[0]<nx+.1),default=min(T,b+.45))
    y=x[int(max(0,s-.06)*24000):int((en+.1)*24000)].copy(); y[:240]*=np.linspace(0,1,240); y[-720:]*=np.linspace(1,0,720); y=y/(np.sqrt((y[abs(y)>.02]**2).mean())+1e-6)*.13; y=np.tanh(y) if abs(y).max()>.95 else y
    sf.write(f'vo/{id}_UK.wav',y,24000); print(id,round(q,2),round(len(y)/24000,2),'|',' '.join(w[0] for w in W[i:j+1]))
