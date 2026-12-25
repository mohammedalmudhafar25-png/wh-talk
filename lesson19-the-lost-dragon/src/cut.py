import sys,json,numpy as np,soundfile as sf,subprocess; sys.path.insert(0,'.')
import content as C
from tts import say,clean
from sfx_lib import verb,resamp
V={'US':dict(Narrator=('am_michael',1,.94),**{'Yellow Dragon':('af_heart',1,1),'Purple Dragon':('am_puck',1,1),'Bow':('am_fenrir',.87,1.02),'Horse':('am_echo',.97,.95),'Monkey':('am_liam',1.1,1.08),'Rabbit':('af_nova',1.1,1.05),'Ox':('am_adam',.88,1.02),'Tiger':('am_onyx',1,.98),'Snake':('am_eric',.97,.9)}),
   'UK':dict(Narrator=('bm_george',1,.94),**{'Yellow Dragon':('bf_emma',1,1),'Purple Dragon':('bm_fable',1,1),'Bow':('bm_daniel',.87,1.05),'Horse':('bm_lewis',1,.95),'Monkey':('bm_fable',1.13,1.05),'Rabbit':('bf_lily',1.1,1.05),'Ox':('bm_lewis',.85,1.05),'Tiger':('bm_daniel',.94,.98),'Snake':('bm_fable',.93,.85)})}
SR=44100; BED={'storm':'bed_storm','cave':'bed_cave','forest':'bed_forest','swamp':'bed_swamp','rain':'bed_rain'}
G={'thunder':.42,'thunder_far':.4,'roar':.5,'growl':.38,'wings':.4,'drip':.35,'crow':.28,'horse':.35,'steps':.3,'monkey':.3,'heart':.6,'frog':.32,'cow':.3,'hiss':.28,'fire':.5,'birds':.35}
def rd(n): x,_=sf.read(f'sfx/{n}.wav',dtype='float32'); return x
T=json.load(open('cut.json'))
for a in ('US','UK'):
    lang='en-us' if a=='US' else 'en-gb'
    for si,s in enumerate(C.CUT):
        if len(sys.argv)>1 and str(si) not in sys.argv[1]: continue
        parts=[];t=1.6 if si==0 else 1.0;tm=[];fx=[]
        for who,_,line,cue in s['lines']:
            v,p,sp=V[a][who]; x=say(line,(v,lang),sp,(0,0)); x=resamp(x,24000*p,SR)   # pitch shift by resampling
            x=x/(np.sqrt((x[abs(x)>.02]**2).mean())+1e-9)*.11
            if who=='Bow': x=x*1.15
            if s['bed']=='cave' or who=='Bow': x=verb(x,1.3,.16)[:len(x)+int(.8*SR)]
            d=len(x)/SR-(.8 if (s['bed']=='cave' or who=='Bow') else 0)
            parts.append((t,x)); tm.append([round(t,2),round(t+d,2)]); t+=d
            if cue: fx.append((t+.05,rd('fx_'+cue)*G[cue])); t+=1.7 if cue=='thunder' else .95 if cue in('roar','fire','growl') else .7
            else: t+=.5
        n=int((t+2.2)*SR); b=np.zeros(n); bed=rd(BED[s['bed']]); bed=np.tile(bed,n//len(bed)+1)[:n]
        env=np.ones(n)*.5; k=int(.25*SR)
        for t0,t1 in tm: env[max(0,int(t0*SR)-k):int(t1*SR)+k]=.27
        env=np.convolve(env[::441],np.ones(40)/40,'same').repeat(441)[:n]; env=np.pad(env,(0,n-len(env)),'edge')
        b+=bed*env
        for t0,x in parts+fx: i=int(t0*SR); e=min(n,i+len(x)); b[i:e]+=x[:e-i]
        m=int(1.2*SR); b[:m]*=np.linspace(0,1,m); q=int(1.8*SR); b[-q:]*=np.linspace(1,0,q); b=np.tanh(b*1.5)/1.1
        sf.write('/tmp/c.wav',b,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/c.wav','-ac','1','-ar','32000','-b:a','64k',f'aud/cut_{si}_{a}.mp3'],check=True)
        T[f'{si}_{a}']=dict(lines=tm,dur=round(n/SR,2)); print(a,si,round(n/SR,1),flush=True)
json.dump(T,open('cut.json','w'))
