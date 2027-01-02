import sys,re,json,difflib,subprocess,numpy as np,os
sys.path.insert(0,'/home/claude/l11s')
from asr import asr,rd
from content import *
def nm(w): 
    w=re.sub(r"[^a-z0-9']","",w.lower().replace('’',"'"));return {'zayd':'zaid','sarah':'sara','salmi':'sami','sammy':'sami','zay':'zaid','okay':'ok','mum\'s':"mom's",'10':'ten'}.get(w,w)
LN={k:list(v[1]) for k,v in V.items()}
# finer pieces
LN['V11']=[s.strip() for a in V['V11'][1] for s in re.split(r'(?<=\.) (?=First|Next|After|Finally)',a)]
LN['V12']=[s.strip() for a in V['V12'][1] for s in re.split(r'(?<=\.) (?=First|Next|After|Finally)',a)]
LN['V17']=[x for w in WD for x in (w[0][0].upper()+w[0][1:]+'.',w[4])]
SUB={'V05':lambda t:re.split(r'(?<=[.!?]) ',t)}
def words(x):
    # recognise in windows that end in a quiet place
    h=160;n=len(x)//h;e=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1));es=np.convolve(e,np.ones(20)/20,'same')
    out=[];p=0
    while p<n-20:
        q=min(n,p+2200)
        if q<n: q=p+1200+int(np.argmin(es[p+1200:q]))
        t,tk=asr(np.pad(x[p*h:q*h],(1600,4800)))
        for s,ts in tk:
            if s.startswith(' ') or not out or out[-1][2]!=p:
                out.append([s.strip(),p*.01+ts-.1,p])
            else: out[-1][0]+=s
        p=q
    return [(a,max(0,b)) for a,b,c in out if nm(a)],e
def runs(e,a,b,th):
    i,j=int(a*100),int(b*100);best=None;k=i
    while k<j:
        if e[k]<th:
            s=k
            while k<j and e[k]<th:k+=1
            if best is None or k-s>best[1]-best[0]:best=(s,k)
        else:k+=1
    return best
RES={};T={}
only=sys.argv[1:]
for b in LN:
  for acc in ('US','UK'):
    if only and b not in only: continue
    f=f"/home/claude/l11s/in/{b}_{V[b][0]}_{acc}.wav"
    x=rd(f);W,e=words(x);th=max(.004,np.percentile(e,10)*2.2)
    th=min(th,.012)
    ex=[];own=[]
    for i,l in enumerate(LN[b]):
        for w in re.sub(r'<[^>]*>','',l).replace('-',' ').split():
            if nm(w): ex.append(nm(w));own.append(i)
    sm=difflib.SequenceMatcher(None,ex,[nm(w) for w,_ in W],autojunk=False)
    tm=[None]*len(ex)
    for op,a0,a1,b0,b1 in sm.get_opcodes():
        if op=='equal' or (op=='replace' and a1-a0==b1-b0):
            for k in range(a1-a0): tm[a0+k]=W[b0+k][1]
        elif op=='replace' and b1>b0: tm[a0]=W[b0][1]
    L=len(x)/16000;N=len(LN[b]);cuts=[]
    for i in range(N-1):
        la=[tm[k] for k in range(len(ex)) if own[k]==i and tm[k] is not None];fb=[tm[k] for k in range(len(ex)) if own[k]==i+1 and tm[k] is not None]
        a=(la[-1] if la else (cuts[-1][1] if cuts else 0));c=(fb[0]+.12 if fb else L)
        r=runs(e,a+.05,max(c,a+.15),th) or runs(e,a+.05,max(c,a+.15),th*2.5)
        if not r: k=int(a*100)+5+int(np.argmin(e[int(a*100)+5:int(c*100)+1]));r=(k,k+1);print('!! no gap',b,acc,i)
        cuts.append((r[0]*.01,r[1]*.01))
    sp=np.where(e>th*1.5)[0];st=sp[0]*.01;en=sp[-1]*.01
    seg=[]
    for i in range(N):
        s=st if i==0 else cuts[i-1][1];t=en if i==N-1 else cuts[i][0]
        seg.append((s,t))
    RES[b+'_'+acc]=[(round(s,3),round(t,3)) for s,t in seg]
    for i,(s,t) in enumerate(seg):
        gl=(s-(cuts[i-1][0] if i else 0));gr=((cuts[i][1] if i<N-1 else L)-t)
        s2=max(0,s-min(.09,gl*.45));t2=min(L,t+min(.22,gr*.5))
        y=x[int(s2*16000):int(t2*16000)]
        g=asr(np.pad(y,(4800,4800)))[0]
        A=[nm(w) for w in re.sub(r'<[^>]*>','',LN[b][i]).replace('-',' ').split() if nm(w)];B=[nm(w) for w in g.split() if nm(w)]
        r=difflib.SequenceMatcher(None,A,B).ratio()
        if r<.999: print(b,acc,i,round(r,2),'|',LN[b][i],'|',g,'|',round(t2-s2,2))
        RES.setdefault('cut',{})[f'{b}_{i}_{acc}']=(f,round(s2,3),round(t2,3))
old=json.load(open('cut.json')) if only and os.path.exists('cut.json') else {'cut':{}}
c=old['cut'];c.update(RES.pop('cut'));old.update(RES);old['cut']=c
json.dump(old,open('cut.json','w'));json.dump(LN,open('lines.json','w'),ensure_ascii=False)
print(len(c),'clips')
