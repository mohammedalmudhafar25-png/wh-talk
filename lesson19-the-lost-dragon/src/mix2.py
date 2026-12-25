import sys,os,json,subprocess,shutil,numpy as np,soundfile as sf; sys.path.insert(0,'.')
import content as C
from sfx_lib import verb,resamp
O=json.load(open('voice_order.json')); SR=44100
def enc(x,sr,o,br='48k',ar='24000'): sf.write('/tmp/e.wav',x,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/e.wav','-ac','1','-ar',ar,'-b:a',br,f'aud/{o}.mp3'],check=True)
got=set(f[:-7] for f in os.listdir('vo')); k=0
for id in sorted(got):
    if id.startswith(('scene','two_')): continue
    for a in('US','UK'): x,sr=sf.read(f'vo/{id}_{a}.wav'); enc(x/max(1,abs(x).max()/.95),sr,f'{id}_{a}'); k+=1
print('lines',k)
nr=lambda x:x/np.sqrt((x[abs(x)>.02]**2).mean())
for i,t in enumerate(C.TWO):
    for a in('US','UK'):
        h,_=sf.read(f'vo/two_{i+1}_her_{a}.wav'); m,_=sf.read(f'vo/two_{i+1}_him_{a}.wav'); h,m=nr(h),nr(m); n=len(h)+24000
        if len(m)<n-9000: m=np.concatenate([m,np.zeros(6000),m])      # he keeps talking until she stops
        m=m[:n-3600]; m[-12000:]*=np.linspace(1,0,12000); b=np.zeros(n); b[12000:12000+len(h)]+=h; b[3600:3600+len(m)]+=m*10**(t['db']/20); b*=.1; enc(b/max(1,abs(b).max()/.95),24000,f'two_{i}_{a}','56k'); print('two',i,a,round(n/24000,1))
BED={'storm':'bed_storm','cave':'bed_cave','forest':'bed_forest','swamp':'bed_swamp','rain':'bed_rain'}
G={'thunder':.42,'thunder_far':.4,'roar':.5,'growl':.38,'wings':.4,'drip':.35,'crow':.28,'horse':.35,'steps':.3,'monkey':.3,'heart':.6,'frog':.32,'cow':.3,'hiss':.28,'fire':.5,'birds':.35}
rd=lambda n:sf.read(f'sfx/{n}.wav',dtype='float32')[0]; T={}
for a in('US','UK'):
    for si,s in enumerate(C.CUT):
        parts=[];t=1.6 if si==0 else 1.0;tm=[];fx=[]
        for j,(who,_,line,cue) in enumerate(s['lines']):
            x,_=sf.read(f'vo/scene{si+1}_{j}_{a}.wav'); x=resamp(nr(x)*.11,24000,SR); d=len(x)/SR
            if s['bed']=='cave' or who=='Bow': x=verb(x,1.3,.13)[:len(x)+int(.8*SR)]
            parts.append((t,x)); tm.append([round(t,2),round(t+d,2)]); t+=d
            if cue: fx.append((t+.02,rd('fx_'+cue)*G[cue])); t+=1.6 if cue=='thunder' else .95 if cue in('roar','fire','growl') else .65
            else: t+=.4
        n=int((t+2.2)*SR); b=np.zeros(n); bed=rd(BED[s['bed']]); bed=np.tile(bed,n//len(bed)+1)[:n]; env=np.ones(n)*.5; q=int(.25*SR)
        for t0,t1 in tm: env[max(0,int(t0*SR)-q):int(t1*SR)+q]=.25
        env=np.convolve(env[::441],np.ones(40)/40,'same').repeat(441)[:n]; env=np.pad(env,(0,n-len(env)),'edge'); b+=bed*env
        for t0,x in parts+fx: i=int(t0*SR); e=min(n,i+len(x)); b[i:e]+=x[:e-i]
        m=int(1.2*SR); b[:m]*=np.linspace(0,1,m); m=int(1.8*SR); b[-m:]*=np.linspace(1,0,m); b=np.tanh(b*1.5)/1.1; enc(b,SR,f'cut_{si}_{a}','64k','32000'); T[f'{si}_{a}']=dict(lines=tm,dur=round(n/SR,2)); print('cut',si,a,round(n/SR,1),flush=True)
json.dump(T,open('cut.json','w'))
for f in os.listdir('in'):
    if f.startswith('fx_'): subprocess.run(['ffmpeg','-y','-loglevel','error','-i','in/'+f,'-af','loudnorm=I=-18:TP=-2' if f in('fx_win.mp3','fx_unlock.mp3','fx_timeup.mp3') else 'anull','-ac','1','-ar','32000','-b:a','56k','aud/'+f],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','in/music_home.mp3','-af','loudnorm=I=-20:TP=-2','-ac','1','-ar','32000','-b:a','56k','aud/bed_music.mp3'],check=True)
