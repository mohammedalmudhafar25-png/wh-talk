import json, subprocess, os, sys
sys.path.insert(0,'/home/claude/l14')
from data import LINES, SHADOW, DUB, HIVE, DAN
W=json.load(open('/home/claude/l14/words.json'))
os.makedirs('real',exist_ok=True)
def cut(cid,a,b):
    a=max(0,a-0.09);b=b+0.16
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.2f}','-to',f'{b:.2f}','-i','a44.wav','-af','afade=t=in:d=0.03,areverse,afade=t=in:d=0.06,areverse','-ac','1','-ar','32000','-b:a','56k',f'real/{cid}.mp3'],check=True)
    return round(b-a,2)
dur={}
need=set()
for s in SHADOW:
    if s[0]!='dan':need.add(s[0])
for h in HIVE: need.add(h[5])
for sc in DUB:
    for spk,ids in sc['segs']:
        for i in ids: need.add(i)
for i in sorted(need):
    L=LINES[i];dur[f'r{i}']=cut(f'r{i}',L['t0'],L['t1'])
# dan subclip
i0=next(i for i,w in enumerate(W) if w[0]=='roughly' and w[1]>150)
i1=next(i for i in range(i0,len(W)) if W[i][0]=='time')
dur['rdan']=cut('rdan',W[i0][1],W[i1][2])
json.dump(dur,open('real/dur.json','w'))
print(len(dur),dur.get('rdan'))
for sc in DUB:
    for j,(spk,ids) in enumerate(sc['segs']):
        dur[f"dsc_{sc['id']}_{j}"]=cut(f"dsc_{sc['id']}_{j}",LINES[ids[0]]['t0'],LINES[ids[-1]]['t1'])
json.dump(dur,open('real/dur.json','w'))
print(len(dur))
