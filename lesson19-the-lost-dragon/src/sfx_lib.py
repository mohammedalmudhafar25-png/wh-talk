import numpy as np
rng=np.random.default_rng(3)
def verb(x,t=1.6,w=.35,SR=44100):
    n=int(t*SR); ir=rng.standard_normal(n)*np.exp(-np.linspace(0,7,n)); X=np.fft.rfft(ir); f=np.fft.rfftfreq(n,1/SR); X*=1/(1+(f/3000)**4)/(1+(150/(f+1e-3))**4); ir=np.fft.irfft(X,n); ir/=np.sqrt((ir**2).sum()); N=len(x)+n
    return np.pad(x,(0,n))*(1-w)+np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:N]*w
def resamp(x,a,b): n=int(len(x)*b/a); return np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
