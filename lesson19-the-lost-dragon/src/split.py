import re,os,shutil
t=open('19 - The Lost Dragon - Gemini Copy and Paste.txt',encoding='utf-8-sig').read()
V=re.findall(r'={70}\nVOICE (\d\d)(.*?)(?=\n+={70}\nVOICE|\n+#{70}\nPART 2)',t,re.S); V={int(a):f'{"="*50}\nVOICE {a}{b}'.replace('='*70,'='*50).strip() for a,b in V}
def it(p): return re.findall(rf'(?:^|\n)({p}\d+ · .+?)(?=\n\n|\Z)',t,re.S)
P,M,CL,S=it('P'),it('M'),it('C'),it('S'); assert (len(V),len(P),len(M),len(CL),len(S))==(26,53,4,5,46),(len(V),len(P),len(M),len(CL),len(S))
HV='Google AI Studio, Generate speech, single speaker.\nChoose the voice. Paste STYLE US, then TEXT. Run and save.\nThen change to STYLE UK, run and save again.\nKeep every [long pause].'
HP='Copy one prompt at a time.'; HR=HP+' Upload P01, P02 and P03 as references.'
v=lambda a,b:[V[i] for i in range(a,b+1)]
F=[('Voices - Narrator',HV,v(1,2)),('Voices - Characters',HV,v(3,11)),('Voices - Instructions and Questions',HV,v(12,14)),('Voices - Real or Fake',HV,v(15,17)),('Voices - Words and Sentences',HV,v(18,19)),('Voices - Storytelling Tricks',HV,v(20,23)),('Voices - Big Talk and Whole Story',HV,v(24,26)),
 ('Pictures - Characters','Copy one prompt at a time. Make P01, P02 and P03 first.',P[:14]),('Pictures - Scenes and Backgrounds',HR,P[14:28]),('Pictures - Words',HP,P[28:43]),('Pictures - Symbols and Faces',HR,P[43:]),
 ('Music and Clips','Music: copy one prompt at a time.\nClips (C1 to C5) are optional. Upload the picture first.',M+CL),('Sound Effects (optional)','The lesson already has working sounds.\nGemini speech cannot make these. Use a sound effects tool.',S)]
assert sum(len(x[2]) for x in F)==134
shutil.rmtree('txt',ignore_errors=True); os.makedirs('txt')
for i,(n,h,b) in enumerate(F,1):
    s=f'THE LOST DRAGON · {i:02d} · {n.upper()}\n{h}\n\n\n'+('\n\n\n' if n[0]=='V' else '\n\n').join(b)+'\n'
    open(f'txt/{i:02d} {n}.txt','w',encoding='utf-8-sig').write(s); print(f'{i:02d} {n}',len(b),b[0].split(chr(10))[1 if n[0]=='V' else 0],'→',b[-1].split(chr(10))[1 if n[0]=='V' else 0],len(s))
