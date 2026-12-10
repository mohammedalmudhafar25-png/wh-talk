import sys;sys.path.insert(0,'/home/claude/rev')
from data2 import *
L={}
def add(i,s,t):L[i]=(s,t)
for i,(s,t) in enumerate(CALL): add(f'c{i}',s,t)
for li,lv in enumerate(LV):
    for qi,q in enumerate(lv['qs']):
        t=q['q'] if q['t']!='tf' else 'True or false? '+q['q']
        add(f'lq{li}_{qi}','N',t)
        if q.get('m'): add(f'lm{li}_{qi}','M',q['m'])
        if q.get('say'): add(f'lw{li}_{qi}','M',q['say'])
for k,d in enumerate(DQ): add(f'dq{k}','M',d['q'])
for k,t in enumerate(FOLLOW): add(f'fo{k}','N',t)
for k,c in enumerate(LU):
    add(f'ls{k}','N',c['sit']);add(f'lb{k}','M',c['b']);add(f'lv{k}','M',c['s']);add(f'lg{k}','M',c['g']);add(f'lt{k}','N',c['talk'])
for k,d in DIAL.items():
    for j,(r,t) in enumerate(d): add(f'{k}_{j}','M' if r=='A' else 'N',t)
for i,t in enumerate(["Great job!","Yes! That's right!","Perfect!","Nice one!","Excellent!"]): add(f'ok{i}','M' if i%2==0 else 'N',t)
for i,t in enumerate(["Oops! Not quite.","Almost! Look at the answer.","Hmm, listen again!"]): add(f'no{i}','N' if i%2==0 else 'M',t)
add('timeup','N',"Time's up!");add('unlock','M',"Level unlocked! The questions get harder now.");add('prep','N',"Prepare together. One minute.");add('speak','M',"Speaker, it's your turn. Go!")
add('chal','N',"Challenge time! Next group, ask your question.");add('lvlwin','M',"Gold! Amazing sentence!")
