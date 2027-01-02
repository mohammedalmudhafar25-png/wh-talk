src=open('/home/claude/l11s/gen.py').read().split('# FILE 1')[0]
ns={};exec(src,ns)
V={f'V{i+1:02d}':(v[0],v[4]) for i,v in enumerate(ns['V'])}
V['V16'][1][11]="It's simple, but it's better than going to bed hungry."
WD,TF,PA,HOW,FX,M,QV,QT,REAL=[ns[k] for k in 'WD TF PA HOW FX M QV QT REAL'.split()]
