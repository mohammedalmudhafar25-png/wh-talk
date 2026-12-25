import json,numpy as np,subprocess
O=json.load(open('voice_order.json'))
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','24000','-f','f32le','-'],capture_output=True).stdout,'float32')
def sil(x,sr=24000):
    h=sr//100; e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]); pk=np.percentile(e,95); q=e<max(pk*.035,10**(-52/20)); runs=[];s=None
    for i,v in enumerate(q):
        if v and s is None:s=i
        if not v and s is not None:
            runs.append((s/100,i/100)); s=None
    if s is not None: runs.append((s/100,len(q)/100))
    return runs,len(x)/sr
if __name__=='__main__':
    import os
    for k,v in O.items():
        for a in('US','UK'):
            f=f'in/{k}_{a}.wav'
            if not os.path.exists(f): continue
            r,T=sil(rd(f)); g=sorted((round(b-c,2) for c,b in r if c>.05 and b<T-.05),reverse=True); n=len(v)-1
            print(k,a,'lines',len(v),f'{T:.0f}s','cut gaps',g[max(0,n-3):n],'| next',g[n:n+3])
