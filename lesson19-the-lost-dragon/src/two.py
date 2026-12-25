import sys,subprocess,numpy as np,soundfile as sf; sys.path.insert(0,'.')
import content as C
from tts import say,out,do,HV
from sfx_lib import resamp
do('h_two',C.HOST['h_two'],HV,1.05)
HER={'US':('af_heart','en-us'),'UK':('bf_emma','en-gb')}
HIM={'US':{'Monkey':('am_puck',1.05),'Snake':('am_eric',1),'Bow':('am_fenrir',.88)},'UK':{'Monkey':('bm_fable',1.06),'Snake':('bm_lewis',1),'Bow':('bm_daniel',.88)}}
nr=lambda x:x/np.sqrt((x[abs(x)>.02]**2).mean())
for i,t in enumerate(C.TWO):
    for a in('US','UK'):
        v,p=HIM[a][t['who']]; l=HER[a][1]; h=nr(say(t['t'],HER[a],.93,(0,0))); m=nr(resamp(say(t['o'],(v,l),.98,(0,0)),24000*p,24000))
        n=max(len(h)+19200,len(m)+7200); b=np.zeros(n); b[7200+4800:7200+4800+len(h)][:]+=h[:n-12000]; m=m[:n]; b[3600:3600+len(m)]+=m[:n-3600]*10**(t['db']/20); out(f'two_{i}_{a}',b*.1,'56k'); print(i,a,round(n/24000,1))
