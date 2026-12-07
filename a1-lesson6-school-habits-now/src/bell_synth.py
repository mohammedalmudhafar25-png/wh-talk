import numpy as np, subprocess
sr=44100; rng=np.random.default_rng(7)
ring=3.4; tail=1.6; N=int(sr*(ring+tail)); t=np.arange(N)/sr
# modal impulse response of a steel gong (inharmonic partials, slight detuned pairs -> beating)
f0=1235.0
modes=[(1.00,1.0,.9),(1.004,.5,.85),(2.32,.62,.5),(2.326,.3,.45),(2.92,.45,.4),(4.16,.35,.25),(5.43,.25,.18),(6.79,.17,.14),(8.6,.1,.1),(10.9,.06,.08)]
L=int(sr*2.2); tt=np.arange(L)/sr; ir=np.zeros(L)
for r,a,d in modes:
    ph=rng.uniform(0,2*np.pi); ir+=a*np.sin(2*np.pi*f0*r*tt+ph)*np.exp(-tt/d)
ir/=np.abs(ir).max()
# clapper strikes ~21 Hz with jitter while the bell is powered
x=np.zeros(N); k=0.0
while k<ring:
    i=int(k*sr); amp=1-0.18*rng.random()
    # attack envelope: motor spin-up for first 0.15s
    amp*=min(1,0.35+k/0.15)
    x[i]+=amp
    k+=1/21.0*(1+0.05*rng.standard_normal())
y=np.convolve(x,ir)[:N]*0.35
# clapper rests on the gong briefly after each strike -> the classic rrrring chatter
ph=(t*21)%1;y*=np.where(t<ring,0.62+0.38*np.clip(ph*3,0,1),1)
# strike transients: short bright metallic clicks
click=np.zeros(N)
for i in np.nonzero(x)[0]:
    n=int(sr*.004); click[i:i+n]+=x[i]*rng.standard_normal(min(n,N-i))*np.exp(-np.arange(min(n,N-i))/(sr*.0008))
from numpy.fft import rfft,irfft
def hp(s,fc):
    S=rfft(s);f=np.fft.rfftfreq(len(s),1/sr);S[f<fc]*=(f[f<fc]/fc)**2;return irfft(S,len(s))
def bp(s,lo,hi):
    S=rfft(s);f=np.fft.rfftfreq(len(s),1/sr);S[(f<lo)|(f>hi)]*=0.05;return irfft(S,len(s))
y+=hp(click,2500)*0.45
# armature buzz (low mechanical rattle) during ring
buzz=bp(rng.standard_normal(N),90,600)*(0.5+0.5*np.sign(np.sin(2*np.pi*21*t)))*(t<ring)
y+=buzz/np.abs(buzz).max()*0.06
y=np.tanh(1.6*y)/np.tanh(1.6)
# room: hallway reverb (exp-decaying noise IR, stereo decorrelated)
def rev(seed):
    r=np.random.default_rng(seed);n=int(sr*1.1);e=r.standard_normal(n)*np.exp(-np.arange(n)/(sr*.28));e[:int(sr*.012)]=0;return e/np.sqrt((e**2).sum())
from scipy.signal import fftconvolve
L_=y+0.28*fftconvolve(y,rev(1))[:N];R_=y+0.28*fftconvolve(y,rev(2))[:N]
st=np.stack([L_,R_],1);st/=np.abs(st).max()*1.12
# fade
fi=int(sr*.01);st[:fi]*=np.linspace(0,1,fi)[:,None];st[-int(sr*.3):]*=np.linspace(1,0,int(sr*.3))[:,None]
pcm=(st*32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k','bell.mp3'],input=pcm,check=True)
print('ok',N/sr)
