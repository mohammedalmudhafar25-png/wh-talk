import json,re,sys; sys.path.insert(0,'.')
import content as C
W=json.load(open('/home/claude/words.json')); n=lambda s:re.sub('[^a-z]','',s.lower().replace('’',"'"))
K=[n(w) for w,_ in W]
# interpolate missing
T=[t for _,t in W]
for i,t in enumerate(T):
    if t is None:
        a=next((j for j in range(i-1,-1,-1) if W[j][1]),None); b=next((j for j in range(i+1,len(T)) if W[j][1]),None)
        if a is None: T[i]=[T[b][0]-.3]*2
        elif b is None: T[i]=[T[a][1]+.3]*2
        else:
            f=(i-a)/(b-a); x=W[a][1][1]*(1-f)+W[b][1][0]*f; T[i]=[x,x+.15]
def find(p,frm=0):
    p=[n(x) for x in re.findall(r"[A-Za-z'’\-]+",p)]; p=[x for x in p if x]
    for i in range(frm,len(K)-len(p)+1):
        if K[i:i+len(p)]==p: return i,i+len(p)-1
    raise Exception('nf '+' '.join(p))
def rng(p):
    a,b=p.split('..'); i,_=find(a); _,j=find(b,i); assert j-i<75,(p,i,j)
    nxt=T[j+1][0] if j+1<len(T) else T[j][1]+1
    prv=T[i-1][1] if i else 0
    return [round(max(T[i][0]-.25,prv+.02),2),round(min(T[j][1]+.55,max(nxt-.06,T[j][1]+.25)),2)]
out={'ch':[],'rf':{},'gap':[]}
raw=open('/home/claude/story.txt').read()
raw=re.sub(r'\s+',' ',raw).replace('tiedto','tied to').replace('reunitedwith','reunited with').replace('existenceof','existence of').strip()
pos=[m for m in re.finditer(r"[A-Za-z'’\-]+",open('/home/claude/story.txt').read())]
for c in C.CH:
    i,_=find(c['start']); _,j=find(c['end'],i)
    t0=max(0,T[i][0]-.5); t1=T[j][1]+.7
    occ={}
    for w in c['words']+[c['decoy']]:
        occ[w]=[round(T[k][0],2) for k in range(i,j+1) if K[k] in (n(w),n(w)+'s')]
    assert all(len(occ[w]) for w in c['words']),occ; assert not occ[c['decoy']]
    out['ch'].append(dict(t0=round(t0,2),t1=round(t1,2),occ=occ,i=i,j=j)); print(c['t'],t0,t1,occ)
for r in C.RF: out['rf'][r[0]]=rng(r[4]); print(r[0],out['rf'][r[0]])
for g in C.GAP: out['gap'].append(rng(g[0])); print(g[0],out['gap'][-1])
# chapter text w/ word times
import difflib
txtw=[(m.group(),m.start(),m.end()) for m in re.finditer(r"[A-Za-z'’\-]+",raw)]
# map by index: joined words differ → realign
sm=difflib.SequenceMatcher(None,[n(x[0]) for x in txtw],K,autojunk=False); mp={}
for a,b,k in sm.get_matching_blocks():
    for q in range(k): mp[a+q]=b+q
for x,c in zip(out['ch'],C.CH):
    ids=[a for a,b in mp.items() if x['i']<=b<=x['j']]; a,b=min(ids),max(ids)
    s=txtw[a][1]; e=txtw[b][2]
    if raw[s-1] in '"“': s-=1
    while e<len(raw) and raw[e] in '.!?"”': e+=1
    x['text']=raw[s:e].strip(); x['w']=[round(T[mp[k]][0],2) if k in mp else None for k in range(a,b+1)]
    print(len(x['w']),x['text'][:50],'…',x['text'][-40:]); del x['i'],x['j']
json.dump(out,open('times.json','w'))
