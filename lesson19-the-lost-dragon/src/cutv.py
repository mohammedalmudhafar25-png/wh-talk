import json,re,glob,difflib,runpy,io,contextlib,numpy as np,soundfile as sf,os,sherpa_onnx
from seg2 import rd,sil
O=json.load(open('voice_order.json'))
# expected text per id, taken from the paste file
t=open('19 - The Lost Dragon - Gemini Copy and Paste.txt',encoding='utf-8-sig').read()
TX={}
for k,b in re.findall(r'\nVOICE (\d\d) .*?\nTEXT:\n+(.*?)(?=\n+={70}\nVOICE|\n+#{70}\nPART 2)',t,re.S):
    L=[re.sub(r'\[.*?\]','',x).strip() for x in b.split('[long pause]')]; assert len(L)==len(O[k]),(k,len(L),len(O[k])); TX[k]=L
d=glob.glob('/home/claude/models/sherpa-onnx-nemo*/')[0]; m=sorted(glob.glob(d+'*.onnx'),key=lambda f:'int8' not in f)[0]
r=sherpa_onnx.OfflineRecognizer.from_nemo_ctc(model=m,tokens=d+'tokens.txt',num_threads=2)
n=lambda s:re.sub('[^a-z]','',s.lower())
def words(x16,T):
    W=[]; step,win=12,16; t0=0
    while t0<T:
        s=r.create_stream(); s.accept_waveform(16000,x16[int(t0*16000):int((t0+win)*16000)]); r.decode_stream(s); cur=[]
        for tk,tm in zip(s.result.tokens,s.result.timestamps):
            q=t0+tm
            if tk[0] in ' \u2581': cur.append([tk.strip(' \u2581'),q,q])
            elif cur: cur[-1][0]+=tk; cur[-1][2]=q
        lo=t0+(2 if t0 else 0); hi=t0+win-2 if t0+win<T else 1e9; W+=[w for w in cur if lo<=w[1]<hi]; t0+=step
    return W
os.makedirs('vo',exist_ok=True); rep=[]
for k,ids in O.items():
    for a in('US','UK'):
        f=f'in/{k}_{a}.wav'
        if not os.path.exists(f): continue
        x=rd(f); T=len(x)/24000; x16=np.interp(np.arange(int(T*16000))/16000,np.arange(len(x))/24000,x).astype('float32'); W=words(x16,T)
        exp=[(i,n(w)) for i,l in enumerate(TX[k]) for w in re.findall(r"[A-Za-z'’\-]+",l) if n(w)]
        sm=difflib.SequenceMatcher(None,[w for _,w in exp],[n(w[0]) for w in W],autojunk=False); at={}
        for i,j,c in sm.get_matching_blocks():
            for q in range(c): at.setdefault(exp[i+q][0],[]).append(W[j+q])
        S,_=sil(x); N=len(ids); edge=[None]*(N+1); edge[0]=0; edge[N]=T
        # monotone DP over silences: prefer long gaps that agree with the words
        inner=[(c,b) for c,b in S if c>.05 and b<T-.05]
        lt=[max((w[2] for w in at[i]),default=None) if i in at else None for i in range(N)]; ft=[min((w[1] for w in at[i]),default=None) if i in at else None for i in range(N)]
        if N>1:
            M=len(inner); D=np.full((N,M+1),-1e9); P=np.zeros((N,M+1),int); 
            def sc(i,j): # cut between line i-1 and i at silence j
                c,b=inner[j]; g=min(b-c,2.5)*1.0; mid=(c+b)/2; z=g
                if lt[i-1] is not None: z-=6*max(0,lt[i-1]-mid)+ .15*max(0,c-lt[i-1]-1.2)
                if ft[i] is not None: z-=6*max(0,mid-ft[i])+.15*max(0,ft[i]-b-1.2)
                return z
            for j in range(M): D[1][j]=sc(1,j)
            for i in range(2,N):
                best=-1e9;bi=0
                for j in range(M):
                    if j and D[i-1][j-1]>best: best=D[i-1][j-1];bi=j-1
                    D[i][j]=best+sc(i,j) if best>-1e8 else -1e9; P[i][j]=bi
            j=int(D[N-1][:M].argmax())
            for i in range(N-1,0,-1): edge[i]=inner[j]; j=P[i][j]
        for i,id in enumerate(ids):
            s=0 if i==0 else edge[i][1]; e=T if i==N-1 else edge[i+1][0]
            if i==0 and S and S[0][0]<.05: s=S[0][1]
            if i==N-1 and S and S[-1][1]>T-.06: e=S[-1][0]
            y=x[int(max(0,s-.06)*24000):int(min(T,e+.12)*24000)].copy(); q=min(240,len(y)//4); y[:q]*=np.linspace(0,1,q); y[-q*3:]*=np.linspace(1,0,q*3)
            y=y/(np.sqrt((y[abs(y)>.02]**2).mean())+1e-6)*.13; pk=abs(y).max(); y=np.tanh(y/ max(1,pk/.95)*1.0) if pk>.95 else y
            sf.write(f'vo/{id}_{a}.wav',y,24000); rep.append((k,a,id,round(len(y)/24000,2),TX[k][i]))
json.dump(rep,open('vo.json','w')); print(len(rep))
