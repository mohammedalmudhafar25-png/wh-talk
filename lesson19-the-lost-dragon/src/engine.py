import re,runpy,collections
K=runpy.run_path('kit.py'); C=K['C']; LOG=K['LOG']; ST=K['ST']; CUE=K['CUE']
sl=lambda s:re.sub('[^a-z0-9]+','_',s.lower()).strip('_'); cl=lambda s:s.replace('**','')
tabs={}; h=None
for x in LOG:
    if x[0]!='t': h=x[1]
    else: tabs.setdefault(h,[]).append(x[2])
out=[]; files=collections.OrderedDict(); W=out.append
def reg(g,n): assert n not in files,n; files[n]=g
def bar(t): W('\n'+'='*78); W(t); W('='*78)
def item(folder,n,ext): reg(folder,n+ext); W(f'\n[{len(files):03d}] {folder}/{n}'+('_US and _UK' if folder=='voices' else '')+ext)
W('''THE LOST DRAGON · ENGINE SCRIPT
MYALM Education · Lesson 19 · B2 English · by Mr. Mohammed Yahya Al-Mudhafar

BRIEF FOR THE ENGINE (read this first)
--------------------------------------
You are making the voices, sounds, music and pictures for an interactive English
lesson. Adult learners in Iraq follow a story about two dragons through a storm.
The lesson trains focus, memory, storytelling and confidence. The app is already
built. It only needs the files below.

THE STORY IN SHORT
A storm throws the purple dragon into a mountain cave. Bow, half wolf and half
lion, Lord of the storm, wants the secret of fire and keeps him prisoner. The
golden dragon searches for him. A horse gives her a red cloth, a monkey ranger, a
rabbit and an old ox show her the way, a tiger sends her to a snake, and the
snake gives her a magic red pepper. Now her fire burns in the rain. She frees the
purple dragon, and Bow learns what love is.

RULES
1. Make every numbered file. Use the exact file name. Do not change any words.
2. Folders: voices, sounds, music, pictures, clips. Send everything as one ZIP.
3. VOICES
   - Make every voice file TWICE: name_US (American) and name_UK (British).
     Same words, native accents, young voices (18 to 26) unless the cast list
     says old.
   - WAV, or MP3 at 128 kbps or more. Mono. One voice in each file.
   - Dry and clean: no music, no effects, no room noise. 0.1 second of silence at
     the start and the end.
   - Lively and natural. Real reactions, real pauses. Never robotic.
   - "Bow" rhymes with "now", never with "go".
   - Words in [square brackets] are directions. Never read them aloud.
   - Short lines (parts 1B to 1M): if separate files are difficult, make ONE long
     file for each part, lines in the same order, with 2 seconds of silence
     between them. Name it part_1C_US, part_1C_UK, and so on. I will cut it.
4. SOUNDS: WAV or MP3, 44.1 kHz. No voices and no music inside. Files marked LOOP
   must repeat with no click and no gap.
5. MUSIC: instrumental only. LOOP where marked.
6. PICTURES: PNG. No text, letters, numbers or watermark. Make the characters
   first, then use them as references so they look the same in every picture.
   Create original characters. Do not copy any existing cartoon or film.
7. If one item is not possible, skip it and list it in a file called missing.txt.
''')
bar('PART 1 · VOICES')
W('\nCAST FOR THE STORY'); W('(voice names are Gemini suggestions; use the closest voice you have)')
cast={r[0].split(' (')[0]:r for r in tabs['Cast'][0]}
for r in cast.values(): W(f'- {r[0]}: {r[1]}. {r[2]}')
W('\nOTHER VOICES\n- Host: Arlo, or the closest lively young man. A coach who is already smiling.\n- Reader: young woman, calm, clear, friendly. Like a young news reader.\n- Storyteller: the same voice as the Narrator.')
W('\n--- 1A. THE STORM SCRIPT (6 scenes) ---\nOne file for one character in one scene. Leave 1 second of silence between lines.')
for i,c in enumerate(C.CUT):
    W(f"\n~~ SCENE {i+1}: {c['t'].upper()} ~~  (full scene, to understand the moment)")
    for w,dr,l,q in c['lines']: W(f"   {w}: {l}"+(f"   <{CUE[q]}>" if q else ''))
    by=collections.OrderedDict()
    for w,dr,l,q in c['lines']: by.setdefault(w,[]).append((dr,l))
    for w,ls in by.items():
        item('voices',f"scene{i+1}_{sl(w)}",'.wav'); W(f'Voice: {w}')
        for dr,l in ls: W(f'  [{dr}] {l}')
def voc(title,voice,style,items):
    W(f'\n--- {title} ---\nVoice: {voice}\nStyle: {style}')
    for n,l in items: reg('voices',n+'.wav'); W(f'[{len(files):03d}] voices/{n}_US and _UK.wav  |  {l}')
voc('1B. INSTRUCTIONS AND REACTIONS','Host','lively, quick, warm. Short and to the point.',C.HOST.items())
voc('1C. REAL OR FAKE','Reader','calm and neutral. IMPORTANT: the same voice, speed and mood in all 42 files. Students must not hear which lines are false.',[('rf_'+r[0],r[1]) for r in sorted(C.RF,key=lambda r:hash(r[1])%97)])
words=[]
for w in [w for w,_ in C.MATCH]+list(C.GLOSS):
    if ('w_'+sl(w)) not in dict(words): words.append(('w_'+sl(w),w if w.startswith('I ') else w.lower()))
voc('1D. WORDS','Reader','one word or phrase, slow and very clear, falling tone at the end.',words)
voc('1E. WORDS IN SENTENCES','Reader','natural, a little slower than normal.',[(f'fm_{i}',a.replace('___',o[0])) for i,(a,o) in enumerate(C.FORMS)])
voc('1F. MEMORY CHAIN','Reader','each word alone, same volume and same tone, no story feeling.',[('sp_'+w,w) for w in C.SPAN])
W('\n--- 1G. TWO VOICES ---\nTwo people speak at the same time in the app. Record each one ALONE.')
for i,t in enumerate(C.TWO):
    item('voices',f'two_{i+1}_her','.wav'); W(f"Voice: Yellow Dragon, close and calm\n  {t['t']}")
    item('voices',f'two_{i+1}_him','.wav'); W(f"Voice: {t['who']}, loud and busy, about the same length as her take\n  {t['o']}")
W('\n--- 1H. EIGHT STORYTELLING TRICKS ---\nflat = Storyteller, bored, no feeling at all. fire = Storyteller, full drama.\nmodel = Reader, telling a friend a true story. p0, p1, p2 = Storyteller, as if the story is about to begin.')
sub={'…, …, even …':'the car, the kitchen, even the fridge','…, …, and …':'the car, the kitchen, and the garden'}
for i,t in enumerate(C.TRICKS):
    W(f"\n{t['k'].upper()}")
    for n,l in [('why',t['why']),('flat',t['flat']),('fire',t['fire']),('model',t['model'])]+[(f'p{j}',sub.get(p,re.sub('[“”]','',p).replace(', …',''))) for j,p in enumerate(t['ph'])]:
        n=f'why{i}' if n=='why' else f'tk{i}_{n}'; reg('voices',n+'.wav'); W(f'[{len(files):03d}] voices/{n}_US and _UK.wav  |  '+('(Host) ' if n[:3]=='why' else '')+l)
voc('1I. BIG TALK, SIDE A','Reader','a friend who believes this and enjoys the debate.',[(f'big{i}_a',b['ma']) for i,b in enumerate(C.BIG)])
voc('1J. BIG TALK, SIDE B','Storyteller','a friend who disagrees, relaxed, with a smile.',[(f'big{i}_b',b['mb']) for i,b in enumerate(C.BIG)])
voc('1K. MODEL RETELLING','Storyteller','lively, natural, like telling friends at a cafe.',[('retell_model',C.RETELL_MODEL)])
voc('1L. QUESTIONS','Host','curious and friendly. Real question intonation.',[(r[0],r[1]) for r in tabs['Questions to hear'][0]]+[(f'aq{i}',q) for i,q in enumerate(C.AUD_Q)])
voc('1M. TWIST CARDS','Storyteller','mysterious, almost a whisper, a small pause at the end.',[(f'twist{i}',t) for i,t in enumerate(C.TWISTS)])
bar('PART 2 · SOUNDS')
for k,x in tabs.items():
    if k.startswith(('Beds','Animals','Storm and','Everyday','Game sounds','Buttons')):
        W(f'\n--- {k.upper()} ---')
        for r in x[0]: item('sounds',r[0].replace('★ ',''),'.wav'); W(('LOOP, 22 seconds. ' if k.startswith('Beds') else '')+r[1]+'.')
bar('PART 3 · MUSIC')
for r in next(v for k,v in tabs.items() if k.startswith('Music'))[0]: item('music',r[0],'.wav'); W(r[1]+'. Instrumental, no voices.')
bar('PART 4 · PICTURES'); W('\nEvery prompt below is complete. Paste it as it is.')
for k,x in tabs.items():
    if k.startswith(('Characters','Cue pictures','Scenes','Backgrounds','Word pictures','Symbols','Reactions')):
        W(f'\n--- {k.upper()} ---')
        sheet=k.startswith(('Symbols','Reactions')); sc=k.startswith(('Scenes','Backgrounds'))
        tail=' Everything in one row or an even grid, equal squares, wide space between items, plain white background, same line weight.' if sheet else ' 16:9 landscape.' if sc else ' One subject, centered, transparent background, square 1:1.'
        if k.startswith('Backgrounds'): tail+=' No characters. Calm, darker center so white cards stay readable.'
        for r in x[0]:
            n=r[0].replace('★ ',''); item('pictures',n,'.png'); p=r[1]
            W((('Sheet of ' if sheet and p[0].isdigit() else '')+p).rstrip('.')+'.'+tail+' '+ST)
bar('PART 5 · CLIPS (OPTIONAL)'); W('\nImage to video. 5 seconds, 16:9, MP4, no sound, no cuts. Start from the picture named.')
for r in next(v for k,v in tabs.items() if k.startswith('G.'))[1]: item('clips',r[0],'.mp4'); W(f'First frame: pictures/{r[1]}.png\n{r[2]}. Keep the characters and the style of the picture unchanged.')
ct=collections.Counter(files.values()); 
bar('FINAL CHECK BEFORE YOU SEND THE ZIP')
W(f"\nvoices   {ct['voices']} files x 2 accents = {ct['voices']*2}\nsounds   {ct['sounds']}\nmusic    {ct['music']}\npictures {ct['pictures']}\nclips    {ct['clips']} (optional)\n\n[ ] Every name matches this script exactly, with _US or _UK on every voice file.\n[ ] Bow rhymes with now.\n[ ] All rf_ files sound like one person on one day.\n[ ] No text inside any picture.\n[ ] LOOP sounds repeat with no click.\n[ ] missing.txt lists anything you could not make.\n\nSHORT ON TIME? Make these first: scene1 to scene6 voices, rf_ voices, bed_ sounds,\nfx_roar, fx_thunder, fx_fire, fx_chain, all c_ pictures, home_hero, sheet_stops,\nsheet_stamps.")
open('19 - The Lost Dragon - Engine Script.txt','w',encoding='utf-8-sig').write('\n'.join(out))
print(ct,len(files))
import os
app={re.sub(r'_(US|UK)$','',f[:-4]) for f in os.listdir('aud')}-{'story'}; have={f.rsplit('.',1)[0] for f in files}
print('app files not in script:',sorted(x for x in app-have if not re.match(r'cut_|two_',x)))
