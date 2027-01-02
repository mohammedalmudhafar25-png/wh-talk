import os,json,subprocess,re,numpy as np,shutil
from aud import *
OUT='audio/';shutil.rmtree('audio',ignore_errors=True);os.makedirs('audio')
def enc(y,n,br='48k'):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a',br,f'{OUT}{n}.mp3'],input=y.astype(np.float32).tobytes(),check=True)
CL={k:clip(k) for k in C['cut']}
STORY=[[('V05',1)],[('V05',2)],[('V05',3),('V08',0)],[('V06',0),('V05',4),('V08',1)],[('V05',5)],[('V07',0),('V06',1),('V05',6)],[('V05',7)],[('V06',2),('V05',8),('V07',1)]]
TMS={}
def sents(k,y):
    """sentence start times inside one clip"""
    t=re.sub(r'<[^>]*>','',LN[k.split('_')[0]][int(k.split('_')[1])]);ss=re.split(r'(?<=[.!?]) ',t)
    if len(ss)==1: return [(ss[0],0,len(y)/SR)]
    _,w=wt(y);n=[len(s.split()) for s in ss];tot=sum(n);o=[];p=0
    for i,s in enumerate(ss):
        o.append([s,w[min(p,len(w)-1)][1] if p else 0,0]);p+=n[i]
    if len(w)!=tot: print('count?',k,len(w),tot,[x[0] for x in w])
    for i in range(len(o)):o[i][2]=o[i+1][1] if i+1<len(o) else len(y)/SR
    return [tuple(x) for x in o]
LV={k:norm(y) for k,y in CL.items()}
for k,y in LV.items():
    b=k.split('_')[0]
    if b in('V05','V06','V07','V08') and k!='V05_0_US' and k!='V05_0_UK': continue
    enc(y,k)
for acc in('US','UK'):
    for i,p in enumerate(STORY):
        y=np.zeros(int(.05*SR));tm=[]
        for j,(b,n) in enumerate(p):
            c=LV[f'{b}_{n}_{acc}']
            if j:y=np.concatenate([y,np.zeros(int(.28*SR))])
            o=len(y)/SR
            for s,a0,a1 in sents(f'{b}_{n}',c) if False else [(s,a0,a1) for s,a0,a1 in sents(f'{b}_{n}',c)]: tm.append([round(o+a0,2),round(o+a1,2),s,b])
            y=np.concatenate([y,c])
        enc(y,f'story_{i}_{acc}');TMS[f'story_{i}_{acc}']=tm
    # how-to models: one file each with step times
    for h in range(4):
        b='V11' if h<2 else 'V12';y=np.zeros(0);tm=[]
        for s in range(4):
            c=LV[f'{b}_{(h%2)*4+s}_{acc}'];o=len(y)/SR;tm.append([round(o,2),round(o+len(c)/SR,2)]);y=np.concatenate([y,c,np.zeros(int(.3*SR))])
        enc(y,f'how_{h}_{acc}');TMS[f'how_{h}_{acc}']=tm
json.dump(TMS,open('times.json','w'),ensure_ascii=False,indent=0)
# real lines
VID='/mnt/user-data/uploads/860b8998-11.mp4'
RL=[(3.62,5.19),(9.17,10.96),(11.0,13.06),(16.1,17.62),(21.40,22.94),(33.1,34.42)]
for i,(a,b) in enumerate(RL):
    y=rd(VID)[int(a*SR):int(b*SR)];print(i,tok(y)[0]);enc(norm(fade(y,.01,.03)),f'real_{i}','64k')
# sounds
for n in 'tape_stick tape_rip float_off tape_three jar_open spread wind_gust bread_splash pull_stuck alarm_soft hatch_open'.split():
    y=rd(f'/home/claude/l11s/in/{n}.mp3');m=np.abs(y).max();i=np.where(np.abs(y)>m*.02)[0];y=y[max(0,i[0]-200):i[-1]+1200];print(n,round(len(y)/SR,2),round(float(m),2));enc(fade(y*(.8/m),.002,.03),'fx_'+n,'56k')
R='/home/claude/wh-talk/review-a1-a2-mixed-up-copybook/audio/'
for n in 'record_on record_off pencil_tap page_turn pen_write eraser stamp scribble'.split(): shutil.copy(R+f'fx_{n}.mp3',OUT)
IN='/home/claude/l11s/in/'
def ff(*a): subprocess.run(['ffmpeg','-v','error','-y',*a],check=True)
for n in('river','station'): ff('-i',IN+f'amb_{n}.mp3','-ac','1','-b:a','48k',OUT+f'mus_{n}.mp3')
ff('-i',IN+'music_home.mp3','-b:a','80k','-ac','2','-ar','44100',OUT+'mus_home.mp3')
ff('-i',IN+'music_home.mp3','-af','asetrate=44100*1.06,aresample=44100,atempo=1.2','-b:a','72k','-ac','1',OUT+'mus_kitchen.mp3')
ff('-i',IN+'music_home.mp3','-t','26','-af','atempo=.94,lowpass=f=5200,afade=t=out:st=20:d=6','-b:a','72k','-ac','1',OUT+'mus_end.mp3')
# video: our part only
for acc in ['']:
    ff('-ss','3.15','-to','36.15','-i',VID,'-vf','scale=854:480,setsar=1,fade=t=in:st=0:d=0.15','-c:v','libx264','-preset','slow','-crf','25','-g','15','-profile:v','high','-level','3.1','-pix_fmt','yuv420p','-af','highpass=f=80,loudnorm=I=-17:TP=-1.5:LRA=9','-c:a','aac','-b:a','96k','-ar','44100','-ac','1','-movflags','+faststart','audio/space.mp4')
ff('-ss','15','-i','audio/space.mp4','-frames:v','1','-q:v','4','tmp/poster.jpg')
