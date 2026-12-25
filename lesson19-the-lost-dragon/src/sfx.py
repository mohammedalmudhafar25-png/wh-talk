import numpy as np,soundfile as sf,subprocess,glob
SR=44100; E='/home/claude/esc/wav/'
rng=np.random.default_rng(7)
def L(pat,a=0,b=5):
    x,s=sf.read(glob.glob(E+pat+'*')[0]); assert s==SR; x=x[int(a*SR):int(b*SR)]; return x/ (abs(x).max()+1e-9)
def bp(x,lo=0,hi=20000):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); m=1/(1+(f/hi)**6)*(1/(1+(lo/(f+1e-3))**4) if lo else 1); return np.fft.irfft(X*m,len(x))
def pitch(x,r): n=int(len(x)/r); return np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
def fade(x,a=.01,b=.05):
    x=x.copy();n=int(a*SR);m=int(b*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x
def rms(x,db): return x*(10**(db/20)/(np.sqrt((x**2).mean())+1e-9))
def loop(clips,dur,xf=1.2):
    "seamless loop from several clips"
    n=int(dur*SR);k=int(xf*SR);out=np.zeros(n+k);p=0;i=0
    while p<n:
        c=clips[i%len(clips)].copy(); c[:k]*=np.sin(np.linspace(0,np.pi/2,k)); c[-k:]*=np.cos(np.linspace(0,np.pi/2,k))
        e=min(len(out),p+len(c)); out[p:e]+=c[:e-p]; p+=len(c)-k; i+=1
    y=out[:n].copy(); 
    # wrap the seam
    y[-k:]*=np.cos(np.linspace(0,np.pi/2,k)); head=out[:k]*1; pre=out[n:n+k]
    s=np.linspace(0,np.pi/2,k); y[-k:]+= clips[0][:k][::-1]*0
    return y
def seam(x,k=1.5):
    k=int(k*SR); a=x[:-k].copy(); s=np.linspace(0,np.pi/2,k); a[:k]=a[:k]*np.sin(s)+x[-k:]*np.cos(s); return a
def put(b,x,t,g=1): i=int(t*SR); e=min(len(b),i+len(x)); b[i:e]+=x[:e-i]*g
def save(name,x,peak=.9,br='64k'):
    m=abs(x).max(); x=x*(peak/m) if m>peak or not name.startswith('bed') else x
    sf.write('/tmp/s.wav',x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/s.wav','-ac','1','-ar','32000','-b:a',br,f'aud/{name}.mp3'],check=True); sf.write(f'sfx/{name}.wav',x,SR)
D=22
def base(cl,db): return rms(loop([L(c) for c in cl],D+2),db)
rain=base(['rain_1-17367','rain_1-21189','rain_1-29561'],-27); heavy=base(['rain_1-50060','rain_1-26222'],-24); wind=base(['wind_5-117773','wind_5-179496'],-25)
th=[fade(L('thunderstorm_4-156993'),.05,.6),fade(L('thunderstorm_5-156999'),.05,.6),fade(L('thunderstorm_4-161519'),.2,.8)]
fire=base(['crackling_fire_1-17808','crackling_fire_4-181563'],-27)
crick=base(['crickets_3-129678'],-34); birds=base(['chirping_birds_4-223125','chirping_birds_4-187769'],-33); frog=base(['frog_5-187201'],-30); ins=base(['insects_3-104761'],-38)
drip=np.zeros(int((D+2)*SR)); dd=L('water_drops_1-50623'); d2=L('water_drops_3-156907')
def verb(x,t=1.6,w=.35):
    n=int(t*SR); ir=rng.standard_normal(n)*np.exp(-np.linspace(0,7,n)); ir=bp(ir,150,3500); ir/=np.sqrt((ir**2).sum()); N=len(x)+n
    y=np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N); return np.pad(x,(0,n))*(1-w)+y*w
for t in (1,7.5,14,19): put(drip,dd,t,.25)
for t in (4,11,17): put(drip,d2,t,.2)
drip=verb(drip,2.2,.5)[:int((D+2)*SR)]
rum=rms(bp(rng.standard_normal(int((D+2)*SR)),25,110),-34)
beds={'bed_rain':rain,'bed_storm':heavy+wind*.9,'bed_cave':drip+rum+wind*.18,'bed_forest':birds+wind*.3,'bed_swamp':frog+crick+ins,'bed_fire':fire,'bed_wind':wind}
for t,k in ((3,0),(12.5,1),(18,2)): put(beds['bed_storm'],th[k],t,.28)
for k,v in beds.items(): save(k,seam(v),.95)
S={}
S['thunder']=th[1]; S['thunder_far']=bp(th[2],0,500)
c=L('cow_3-160993',0,3.2); g=pitch(c,.42)[:int(3.2*SR)]; no=rng.standard_normal(len(g)); env=np.sin(np.linspace(0,np.pi,len(g)))**.6
roar=(np.tanh(g*4)*.7+bp(no,120,1800)*.35)*env; S['roar']=verb(fade(roar,.05,.5),1.8,.3)
gr=pitch(L('pig_2-158746',0,2),.4)[:int(1.8*SR)]; S['growl']=verb(fade(bp(np.tanh(gr*3),40,900),.1,.5),1,.25)
S['cow']=fade(L('cow_2-104877'),.02,.3); S['crow']=fade(L('crow_1-56233',0,2.6),.02,.3); S['frog']=fade(L('frog_5-187201',0,2.2),.05,.4)
S['birds']=fade(L('chirping_birds_2-122616'),.1,.6); S['drip']=verb(L('water_drops_1-50623',0,1.6),2,.5)
t=np.arange(int(1.5*SR))/SR; S['hiss']=bp(rng.standard_normal(len(t)),3500,9500)*np.sin(np.pi*t/1.5)**.7*(.8+.2*np.sin(2*np.pi*11*t))
w=np.zeros(int(1.9*SR))
for i in range(3):
    n=int(.42*SR); e=np.sin(np.linspace(0,np.pi,n))**1.5; put(w,bp(rng.standard_normal(n),60,700)*e,.05+i*.55,1)
S['wings']=w
f=L('crackling_fire_4-164661',0,3); n=len(f); e=np.minimum(1,np.linspace(0,8,n))*np.exp(-np.linspace(0,3.2,n)); S['fire']=(bp(rng.standard_normal(n),60,2200)*.8+f*.5)*e
h=np.zeros(int(2.4*SR)); 
for i in range(3):
    for o,a in ((0,1),(.28,.7)):
        n=int(.16*SR); tt=np.arange(n)/SR; put(h,np.sin(2*np.pi*(62-60*tt)*tt)*np.exp(-tt*22)*a,.05+i*.78+o)
S['heart']=np.tanh(h*2)
# monkey-ish chatter and horse hooves
m=np.zeros(int(1.6*SR))
for i in range(6):
    n=int(.13*SR); tt=np.arange(n)/SR; f0=520+rng.uniform(-60,160); ph=2*np.pi*np.cumsum(f0*(1+.9*np.sin(np.pi*tt/.13)))/SR; put(m,(np.sin(ph)+.4*np.sin(2*ph))*np.sin(np.pi*tt/.13),.05+i*.21+rng.uniform(0,.04))
S['monkey']=verb(m,.6,.2)
hf=np.zeros(int(1.9*SR))
for i,tq in enumerate((0,.16,.42,.58,.84,1.0,1.26,1.42)):
    n=int(.09*SR); tt=np.arange(n)/SR; put(hf,(np.sin(2*np.pi*(820 if i%2 else 640)*tt)+bp(rng.standard_normal(n),300,3000)*.6)*np.exp(-tt*55),tq+.03,.9)
S['horse']=verb(hf,.4,.15); S['steps']=fade(L('footsteps_1-155858',0,3),.02,.3)
S['knock']=fade(L('door_wood_knock_1-103995',0,2.6),.01,.3); S['alarm']=fade(L('clock_alarm_1-14262',0,2.2),.01,.2); S['horn']=fade(L('car_horn_2-54086',0,2.4),.01,.2)
S['cough']=fade(L('coughing_1-63679',0,2.6),.01,.3); S['glass']=fade(L('glass_breaking_2-141563',0,2.2),.01,.3); S['dog']=fade(L('dog_2-114587',0,2.4),.01,.3); S['applause']=fade(L('clapping_2-25292',0,4.2),.05,1.4)
def notes(ns,d=.5,wave=1):
    b=np.zeros(int((max(t for _,t in ns)+d+.3)*SR))
    for f0,t0 in ns:
        n=int(d*SR); tt=np.arange(n)/SR; y=sum(np.sin(2*np.pi*f0*k*tt)*a for k,a in ((1,1),(2,.35),(3.01,.18)))*np.exp(-tt*7); put(b,fade(y,.004,.05),t0)
    return b
bz=np.zeros(int(1.5*SR))
for t0 in (0,.75):
    n=int(.45*SR); tt=np.arange(n)/SR; put(bz,np.sign(np.sin(2*np.pi*155*tt))*fade(np.ones(n),.02,.04)*.5,t0+.02)
S['phone']=bp(bz,80,900)+np.pad(notes([(1318,0),(1760,.12)],.4),(0,0))[:0].sum() if False else bp(bz,80,900)
S['ping']=notes([(1318,0),(1760,.12)],.5)
S['ok']=notes([(784,0),(1175,.09)],.5); S['bad']=bp(notes([(196,0),(165,.12)],.4),60,1200); S['tap']=notes([(620,0)],.08)*.5; S['streak']=notes([(523,0),(659,.08),(784,.16),(1046,.24)],.6)
S['tick']=notes([(1100,0)],.06)*.5; S['rec']=notes([(660,0),(990,.1)],.25); S['stop']=notes([(990,0),(660,.1)],.25); S['win']=notes([(523,0),(659,.14),(784,.28),(1046,.42),(1318,.42),(1568,.56)],1.1)
n=int(1.5*SR); tt=np.arange(n)/SR; S['chain']=verb(fade(sum(np.sin(2*np.pi*f0*tt)*np.exp(-tt*dq)*a for f0,dq,a in ((1730,9,.6),(2410,12,.5),(3280,16,.4),(890,7,.5)))+np.pad(S['fire'],(0,n))[:n]*.35,.002,.3),1,.25)
S['whoosh']=bp(rng.standard_normal(int(.5*SR)),300,3500)*np.sin(np.linspace(0,np.pi,int(.5*SR)))**2
for k,v in S.items(): save('fx_'+k,v,.85,'48k')
print(len(S),'fx')
