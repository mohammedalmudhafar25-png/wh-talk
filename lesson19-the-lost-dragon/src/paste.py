import re,runpy,random,json,collections,io,contextlib
with contextlib.redirect_stdout(io.StringIO()): E=runpy.run_path('engine.py')
C=E['C']; tabs=E['tabs']; ST=E['ST']; words=E['words']; sub=E['sub']
cast=E['cast']; out=[]; W=out.append; order={}; n=0
AC={'US':'a native American accent','UK':'a native British accent'}
BASE=' Natural and alive, with real pauses. Clean studio sound, no music. Say "Bow" to rhyme with "now". Do not read the words in brackets.'
def block(title,voice,style,items,age=True):
    global n; n+=1; k=f'{n:02d}'; order[k]=[i for i,_ in items]
    W(f"\n\n{'='*70}\nVOICE {k} · {title}\nGemini voice: {voice}   |   Save as: {k}_US and {k}_UK\n{'='*70}")
    for a in('US','UK'): W(f"\nSTYLE {a}:\nSpeak with {AC[a]}{', young, 18 to 26' if age else ''}. {style}{BASE}")
    W('\nTEXT:'); W('\n\n[long pause]\n\n'.join(t for _,t in items))
W('''LESSON 19 · THE LOST DRAGON
TEXT TO COPY AND PASTE IN GEMINI

VOICES (Google AI Studio, Generate speech, single speaker)
1. Choose the Gemini voice.   2. Paste STYLE US.   3. Paste TEXT.   4. Run and save.
5. Change the style to STYLE UK, run again and save.
Keep every [long pause]. I use them to cut the lines.

PICTURES: copy one prompt at a time. They start after the voices.''')
W('\n\n'+'#'*70+'\nPART 1 · VOICES\n'+'#'*70)
def lines(who): return [(f'scene{i+1}_{j}',f'[{l[1]}] {l[2]}') for i,c in enumerate(C.CUT) for j,l in enumerate(c['lines']) if l[0]==who]
two=[(f'two_{i+1}_her','[calm, clear] '+t['t']) for i,t in enumerate(C.TWO)]; him=lambda w:[(f'two_{i+1}_him','[loud, busy, not stopping] '+t['o']) for i,t in enumerate(C.TWO) if t['who']==w]
nar=lines('Narrator'); mid=[i for i,(k,_) in enumerate(nar) if k.startswith('scene4')][0]
sty=lambda w:cast[w][2]
block('NARRATOR, scenes 1 to 3','Puck (or Arlo)',sty('Narrator'),nar[:mid]); block('NARRATOR, scenes 4 to 6','Puck (or Arlo)',sty('Narrator'),nar[mid:])
OLD=('Ox',)
for w,v in(('Yellow Dragon','Kore'),('Purple Dragon','Orus'),('Bow','Fenrir'),('Horse','Iapetus'),('Monkey','Puck'),('Rabbit','Leda'),('Ox','Charon'),('Tiger','Orus'),('Snake','Enceladus')):
    block(w.upper(),v,sty(w),lines(w)+(two if w=='Yellow Dragon' else him(w)),w not in OLD and w!='Bow')
HOST='Lively, quick and warm, like a coach who is already smiling.'
block('INSTRUCTIONS','Arlo (or Puck)',HOST,list(C.HOST.items()))
q=[(r[0],r[1]) for r in tabs['Questions to hear'][0]]
block('QUESTIONS, part 1','Arlo (or Puck)','Curious and friendly, with real question intonation.',q[:18]); block('QUESTIONS, part 2','Arlo (or Puck)','Curious and friendly, with real question intonation.',q[18:]+[(f'aq{i}',x) for i,x in enumerate(C.AUD_Q)])
rf=[('rf_'+r[0],r[1]) for r in C.RF]; random.Random(19).shuffle(rf)
R='Calm, clear and neutral, like a young news reader. Keep exactly the same speed and mood in every line.'
for i in range(3): block(f'REAL OR FAKE LINES, part {i+1}','Leda',R,rf[i*14:i*14+14])
R2='Slow, clear and friendly. Falling tone at the end of each word.'
block('WORDS','Leda',R2,words+[('sp_'+w,w) for w in C.SPAN]); block('SENTENCES AND TRUE STORIES','Leda','Natural and friendly, like telling a friend a true story.',[(f'fm_{i}',a.replace('___',o[0])) for i,(a,o) in enumerate(C.FORMS)]+[(f'tk{i}_model',t['model']) for i,t in enumerate(C.TRICKS)])
S='The same storyteller by the campfire.'
block('FLAT LINES','Puck (or Arlo)','Completely bored and flat. No feeling at all.',[(f'tk{i}_flat',t['flat']) for i,t in enumerate(C.TRICKS)])
block('THE SAME LINES ON FIRE','Puck (or Arlo)',S+' Full drama, big feelings, surprise the listener.',[(f'tk{i}_fire',t['fire']) for i,t in enumerate(C.TRICKS)])
block('STARTER PHRASES','Puck (or Arlo)',S+' Each phrase sounds as if a story is about to begin.',[(f'tk{i}_p{j}',sub.get(p,re.sub('[“”]','',p).replace(', …',''))) for i,t in enumerate(C.TRICKS) for j,p in enumerate(t['ph'])])
block('WHY IT WORKS, AND TWIST CARDS','Puck (or Arlo)','The first eight lines are friendly tips. The other lines are mysterious, almost a whisper.',[(f'why{i}',t['why']) for i,t in enumerate(C.TRICKS)]+[(f'twist{i}',t) for i,t in enumerate(C.TWISTS)])
block('BIG TALK, SIDE A','Leda','A friend who believes this and enjoys the debate.',[(f'big{i}_a',b['ma']) for i,b in enumerate(C.BIG)]); block('BIG TALK, SIDE B','Orus','A friend who disagrees, relaxed, with a smile.',[(f'big{i}_b',b['mb']) for i,b in enumerate(C.BIG)])
block('THE WHOLE STORY, short','Puck (or Arlo)','Lively, like telling friends a story at a cafe.',[('retell_model',C.RETELL_MODEL)])
nv=n
# pictures / clips / music / sounds : complete prompts taken from the engine script
txt='\n'.join(E['out']); P=re.findall(r'\[\d{3}\] pictures/(\S+)\n(.+)',txt); CL=re.findall(r'\[\d{3}\] clips/(\S+)\nFirst frame: pictures/(\S+)\n(.+)',txt); M=re.findall(r'\[\d{3}\] music/(\S+)\.wav\n(.+)',txt); SO=re.findall(r'\[\d{3}\] sounds/(\S+)\.wav\n(.+)',txt)
W('\n\n'+'#'*70+'\nPART 2 · PICTURES (one prompt at a time; upload P01, P02 and P03 as references)\n'+'#'*70)
for i,(f,p) in enumerate(P): W(f'\nP{i+1:02d} · {f}\n{p}')
W('\n\n'+'#'*70+'\nPART 3 · MUSIC\n'+'#'*70)
for i,(f,p) in enumerate(M): W(f'\nM{i+1} · {f}\n{p}')
W('\n\n'+'#'*70+'\nPART 4 · SHORT CLIPS (optional; upload the picture first)\n'+'#'*70)
for i,(f,a,p) in enumerate(CL): W(f'\nC{i+1} · {f} · upload {a}\n{p} 5 seconds, no cuts, no sound.')
W('\n\n'+'#'*70+'\nPART 5 · SOUND EFFECTS (optional; the lesson already has working sounds)\nGemini speech cannot make these. Use a sound effects tool.\n'+'#'*70)
for i,(f,p) in enumerate(SO): W(f'\nS{i+1:02d} · {f}\n{p}')
open('19 - The Lost Dragon - Gemini Copy and Paste.txt','w',encoding='utf-8-sig').write('\n'.join(out)+'\n'); json.dump(order,open('voice_order.json','w'),indent=0)
got={x for v in order.values() for x in v}; print(nv,'voice blocks',len(got),'lines; pictures',len(P),'music',len(M),'clips',len(CL),'sounds',len(SO))
need={re.sub(r'_US and _UK|\.wav','',x) for x in re.findall(r'voices/(\S+?)(?:_US and _UK)?\.wav',txt)}; need={x for x in need if not x.startswith('scene')}
print('missing',need-got)
for k,v in order.items(): print(k,len(v),end=' ; ')
