import sys; sys.path.insert(0,'.')
import content as C
from docx import Document
from docx.shared import Pt,Cm,RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL,WD_TAB_ALIGNMENT as TA
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement as OE
HF,BF='Palatino Linotype','Calibri'; INK=RGBColor(0x2a,0x20,0x13); PUR=RGBColor(0x4a,0x3a,0x78); EMB=RGBColor(0xa8,0x3a,0x18); GOLD=RGBColor(0xb0,0x82,0x12); GREY=RGBColor(0x6b,0x6b,0x6b)
d=Document(); s=d.sections[0]; s.page_width,s.page_height=Cm(21),Cm(29.7); s.left_margin=s.right_margin=Cm(1.8); s.top_margin=Cm(2.9); s.bottom_margin=Cm(1.9); s.header_distance=Cm(.7); s.footer_distance=Cm(.7)
W=17.4
def font(r,f=BF,z=11,c=None,b=None,i=None):
    r.font.name=f; r._element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:eastAsia'),f); r.font.size=Pt(z)
    if c is not None: r.font.color.rgb=c
    if b is not None: r.bold=b
    if i is not None: r.italic=i
    return r
st=d.styles['Normal']; st.font.name=BF; st.font.size=Pt(11); st.paragraph_format.space_after=Pt(4); st.paragraph_format.space_before=Pt(0)
for n,z,c,bf,af in (('Title',26,INK,0,2),('Heading 1',17,EMB,14,4),('Heading 2',13,PUR,9,3)):
    h=d.styles[n]; h.font.name=HF; h.element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:ascii'),HF); h.element.rPr.rFonts.set(qn('w:hAnsi'),HF)
    for a in ('asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme'):
        k=qn('w:'+a)
        if k in h.element.rPr.rFonts.attrib: del h.element.rPr.rFonts.attrib[k]
    h.font.size=Pt(z); h.font.bold=True; h.font.color.rgb=c; h.paragraph_format.space_before=Pt(bf); h.paragraph_format.space_after=Pt(af); h.paragraph_format.keep_with_next=True
    b=h.element.pPr.find(qn('w:pBdr'))
    if b is not None: h.element.pPr.remove(b)
def shade(c,hx): p=c._element.get_or_add_tcPr(); e=OE('w:shd'); e.set(qn('w:val'),'clear'); e.set(qn('w:color'),'auto'); e.set(qn('w:fill'),hx); p.append(e)
def field(r,code):
    for t,v in (('begin',None),(None,code),('end',None)):
        if t: e=OE('w:fldChar'); e.set(qn('w:fldCharType'),t)
        else: e=OE('w:instrText'); e.set(qn('xml:space'),'preserve'); e.text=v
        r._element.append(e)
def rule(p,where,color,sz):
    b=OE('w:pBdr'); e=OE('w:'+where)
    for k,v in (('val','single'),('sz',str(sz)),('space','4'),('color',color)): e.set(qn('w:'+k),v)
    b.append(e); p._element.get_or_add_pPr().append(b)
# header: page tab | title | logo ; footer: grey rule, spaced capitals
p=s.header.paragraphs[0]; p.paragraph_format.tab_stops.add_tab_stop(Cm(W/2),TA.CENTER); p.paragraph_format.tab_stops.add_tab_stop(Cm(W),TA.RIGHT)
r=font(p.add_run(' '),HF,11,INK,True); field(r,'PAGE'); r2=font(p.add_run('  \t'),HF,10)
r=font(p.add_run('  Lesson 19 · The Lost Dragon · Script Kit  '),HF,10.5,INK,True); e=OE('w:shd'); e.set(qn('w:val'),'clear'); e.set(qn('w:fill'),'F3DA95'); r._element.get_or_add_rPr().append(e)
p.add_run('\t').add_picture('/home/claude/wh-talk/tools/myalm-logo.png',height=Cm(1.45)); rule(p,'bottom','C9971F',6)
p=s.footer.paragraphs[0]; p.alignment=AL.CENTER; rule(p,'top','BFBFBF',4)
def sp(t,c):
    r=font(p.add_run(t),'Stencil',9,c); e=OE('w:spacing'); e.set(qn('w:val'),'30'); r._element.get_or_add_rPr().append(e)
sp('MR. MOHAMMED YAHYA AL-MUDHAFAR',GREY); sp(' | ',GREY); sp('MYALM EDUCATION',GOLD)
q=s.footer.add_paragraph(); q.alignment=AL.CENTER; font(q.add_run('Original story and sound track: Adisebaba (YouTube)'),BF,8.5,GREY)
def para(t,**k):
    p=d.add_paragraph(); parts=t.split('**')
    for i,x in enumerate(parts):
        if x: font(p.add_run(x),BF,k.get('z',11),k.get('c'),i%2==1)
    if k.get('keep'): p.paragraph_format.keep_with_next=True
    return p
def bul(t): p=para(t); p.style=d.styles['List Bullet']; p.paragraph_format.space_after=Pt(2); return p
def table(head,rows,w,mono=None,z=10.5,hx='4A3A78'):
    t=d.add_table(rows=1,cols=len(head)); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False; t.style='Table Grid'
    b=t._element.tblPr; e=OE('w:tblBorders')
    for k in ('top','left','bottom','right','insideH','insideV'): x=OE('w:'+k); [x.set(qn('w:'+a),v) for a,v in (('val','single'),('sz','4'),('space','0'),('color','D9C897'))]; e.append(x)
    b.append(e); m=OE('w:tblCellMar')
    for k,v in (('top',45),('left',90),('bottom',45),('right',90)): x=OE('w:'+k); x.set(qn('w:w'),str(v)); x.set(qn('w:type'),'dxa'); m.append(x)
    b.append(m)
    def cell(cl,t,**k):
        p=cl.paragraphs[0]; p.paragraph_format.space_after=Pt(0)
        for i,x in enumerate(str(t).split('**')):
            if x: font(p.add_run(x),k.get('f',BF),k.get('z',z),k.get('c'),k.get('b') or i%2==1,k.get('i'))
    for c,h in zip(t.rows[0].cells,head): cell(c,h,b=True,c=RGBColor(255,255,255)); shade(c,hx)
    x=OE('w:tblHeader'); t.rows[0]._tr.get_or_add_trPr().append(x)
    for n,r in enumerate(rows):
        cs=t.add_row(); x=OE('w:cantSplit'); cs._tr.get_or_add_trPr().append(x)
        for j,(c,v) in enumerate(zip(cs.cells,r)):
            cell(c,v,f='Consolas' if j in (mono or []) else BF,z=9.5 if j in (mono or []) else z)
            if n%2: shade(c,'FBF6E9')
    for row in t.rows:
        for c,x in zip(row.cells,w): c.width=Cm(x)
    g=t._element.tblGrid
    for c,x in zip(g.findall(qn('w:gridCol')),w): c.set(qn('w:w'),str(int(x*567)))
    d.add_paragraph().paragraph_format.space_after=Pt(2); return t
H1=lambda t:d.add_heading(t,1); H2=lambda t:d.add_heading(t,2)

d.add_paragraph('The Lost Dragon: Script Kit',style='Title')
para('B2 · Listening, focus, memory and storytelling. Every script the lesson needs, ready to copy.',c=GREY)
H1('How to use this kit')
para('The HTML already works with free voices and real recorded sounds. Each file you make from this kit replaces a temporary one. Send back what you have, in any order.')
table(['Do','Part','Why'],[['**1**','A. The storm script, your characters’ voices','The biggest change students will hear'],['**2**','B. Sound effects marked ★','The storm trains focus. Better sounds, better training'],['**3**','F. Pictures','A new look for every screen'],['**4**','C, D, E. Short voice lines','Fresh, young UK and US voices']],[1.4,8,8])
bul('**Voices:** Gemini AI Studio, text to speech. Make every line twice: American, then British. Ages 18 to 26.')
bul('**Bow** rhymes with **now**, as in the original sound track. Write “Bow (rhymes with now)” in the style box.')
bul('**Names:** use the file names in the tables, with _US or _UK at the end. WAV or MP3.')
bul('**Takes:** one character per file. Leave one second of silence between lines. I cut and mix them.')

H1('A. The storm script')
para('An original retelling, written for this lesson in natural storyteller English. Same plot, shorter sentences, and a storytelling trick inside every scene. Students hear it in the Storyteller section.')
H2('Cast')
table(['Character','Gemini voice to try','Style to paste'],[
 ['Narrator','Arlo or Puck','A young storyteller by a campfire. Close to the microphone. Plays with silence. Goes quiet before every surprise.'],
 ['Yellow Dragon (she)','Kore or Leda','Young woman, brave and warm. Small shake in the voice when she is afraid. Never a cartoon voice.'],
 ['Purple Dragon (he)','Orus','Young man, proud, a little funny under pressure. Echo of a cave around him.'],
 ['Bow','Fenrir or Charon','Deep, slow, enjoys his power. Half growl. In scene 6 he sounds small for the first time.'],
 ['Horse','Iapetus','Kind country voice. Slow. A smile in it.'],['Monkey','Puck','Very fast, excited, talks with his hands.'],['Rabbit','Leda','Whispering quickly, looking over the shoulder.'],
 ['Ox','Charon','Very old, very calm. Long breaths.'],['Tiger','Orus','Strong and short. No wasted words.'],['Snake','Enceladus','Soft and slippery. Long S sounds.']],[3.6,3.8,10])
CUE=dict(wings='big wings, passing',thunder_far='thunder, far',thunder='thunder crack, close',drip='one water drop, long echo',growl='low growl in the dark',roar='dragon or Bow roar',crow='crow, twice',horse='hooves and a soft snort',steps='footsteps in wet leaves',monkey='monkey chatter',heart='heartbeat, three times',frog='frog, close',cow='ox, low and long',hiss='snake hiss',fire='fire whoosh, then crackle',birds='birds after the rain')
BED=dict(storm='heavy rain, wind, thunder every 8 to 12 seconds',cave='water drops, long echo, low rumble',forest='birds, light wind, leaves',swamp='frogs, crickets, thick air, bubbles',rain='steady rain on leaves')
for i,c in enumerate(C.CUT):
    H2(f"Scene {i+1} · {c['t']}"); para(f"**Under the voices:** {BED[c['bed']]}. **Trick to notice:** {c['trick'][0]} (“{c['trick'][1].strip('“”')}”).",keep=True)
    table(['Voice','Say it like this','Line','Sound after'],[[f'**{w}**',dr,l,CUE.get(q,'–')] for w,dr,l,q in c['lines']],[2.6,3.7,8,3.1],z=10.5,hx='7A2A19')

H1('B. Sound effects')
para('Paste each prompt into ElevenLabs Sound Effects, or search the same words on Pixabay or Freesound (choose CC0). Beds must loop without a click. ★ = make these first.')
H2('Beds: the world of the story (22 seconds, loop)')
table(['File','Prompt'],[['★ bed_storm','Violent storm at night on a mountain, heavy rain, howling wind, deep thunder rolling every few seconds, no music, seamless loop'],['bed_rain','Steady rain falling on large forest leaves, soft and close, no thunder, no music, seamless loop'],['★ bed_cave','Huge dark cave, single water drops with long echo, low rumble, faint wind at the entrance, seamless loop'],['bed_forest','Bright morning forest, small birds, light wind in leaves, a woodpecker far away, seamless loop'],['★ bed_swamp','Night swamp, frogs croaking, crickets, slow bubbles in mud, a far owl, seamless loop'],['★ bed_fire','Large fire burning close, deep roar and sharp crackles, seamless loop'],['bed_wind','High mountain wind, open sky, soft whistling, seamless loop']],[3.4,14],mono=[0])
H2('Animals and dragons (1 to 4 seconds)')
table(['File','Prompt'],[['★ fx_roar','Giant dragon roar in a cave, deep, powerful, breathy, long echo, 3 seconds'],['★ fx_growl','Low threatening growl of a creature half wolf, half lion, very close, 2 seconds'],['★ fx_wings','Huge leather dragon wings, three slow heavy flaps passing overhead, 2 seconds'],['fx_horse','Horse hooves on soft ground stopping, then one gentle snort, 2 seconds'],['fx_monkey','Excited monkey chatter in the trees, 1.5 seconds'],['fx_cow','Old ox, one long deep moo, 2.5 seconds'],['fx_hiss','Large snake, slow long hiss, 1.5 seconds'],['fx_frog','One loud frog, three croaks, 2 seconds'],['fx_crow','Crow calling twice from a dead tree, 2 seconds'],['fx_birds','Birds singing happily after rain, 4 seconds'],['fx_heart','Slow human heartbeat, three beats, close, 2.4 seconds'],['fx_steps','Careful footsteps in wet leaves, four steps, 3 seconds']],[3.4,14],mono=[0])
H2('Storm and magic')
table(['File','Prompt'],[['★ fx_thunder','One lightning crack very close, then rolling thunder, 5 seconds'],['fx_thunder_far','Thunder far away, soft low rumble, 4 seconds'],['★ fx_fire','Dragon breathes fire: deep whoosh, then crackling, 3 seconds'],['★ fx_chain','Hot iron chain link breaks and falls on stone, bright metal ring, small echo, 1.5 seconds'],['fx_drip','One water drop in a big cave, long echo, 2 seconds'],['fx_whoosh','Fast magical wind passing, 0.5 seconds']],[3.4,14],mono=[0])
H2('Everyday distractions (only in Chaos)')
table(['File','Prompt'],[['★ fx_phone','Mobile phone vibrating on a wooden table, two buzzes, 1.5 seconds'],['fx_ping','New message sound, short, two soft notes, 0.5 seconds'],['fx_knock','Someone knocks on a wooden door, three knocks, 2 seconds'],['fx_horn','Car horn outside a classroom window, one press, 1.5 seconds'],['fx_cough','A student coughs twice in a classroom, 2 seconds'],['fx_alarm','Phone alarm ringing in another room, 2 seconds'],['fx_glass','A glass falls and breaks in the next room, 2 seconds'],['fx_dog','A dog barks twice in the street, 2 seconds']],[3.4,14],mono=[0])
H2('Game sounds (under 1 second, warm, no melody)')
table(['File','Prompt'],[['fx_ok','Two rising wooden marimba notes, warm, correct answer'],['fx_bad','Two low soft notes, gentle, not harsh'],['fx_streak','Four quick rising magical notes with a small fire spark'],['fx_win','Short heroic fantasy fanfare, horns and drums, 3 seconds'],['fx_applause','Small class clapping and cheering, 4 seconds']],[3.4,14],mono=[0])

H1('C. Focus and memory scripts')
H2('How the storm grows')
para('A student who passes a chapter gets a harder storm next. A student who misses it gets an easier one.',keep=True)
table(['Level','What they hear behind the story','Loudness against the voice'],[['Calm','Nothing. The story only.','–'],['Rain','bed_rain','About 11 dB lower'],['Storm','bed_storm, thunder every 7 to 14 seconds, the place of the chapter','About 7 dB lower'],['Wild','Storm, plus an animal every 3 to 7 seconds, left or right','About 5 dB lower'],['Chaos','Wild, plus a phone, a knock, a horn or a cough every 3 to 6 seconds','About 4 dB lower']],[2.2,10.6,4.6])
H2('Tap the word (one never comes)')
table(['Chapter','Words in the story','The one that never comes'],[[f"{i+1}. {c['t']}",', '.join(c['words']),c['decoy']] for i,c in enumerate(C.CH)],[5,7.4,5])
H2('Two voices: follow her, ignore him')
para('Record each voice alone. I mix them so he gets louder every round. Files: two_1_her, two_1_him, and so on.',keep=True)
table(['Round','Her (Yellow Dragon)','Him','Questions → answers'],[[str(i+1),t['t'],f"**{t['who']}:** {t['o']}",'  '.join(f"{q} → **{a[0]}**" for q,a in t['qs'])] for i,t in enumerate(C.TWO)],[1.4,5.4,5.2,5.4])
H2('Chain (one voice, one second between words)')
para('Say each word alone, clear and flat, no story feeling: '+', '.join(C.SPAN)+'. Files: sp_horse, sp_monkey, and so on.')
H2('Hold it (original narrator, already in the lesson)')
para('Students hear a line once, wait 3 to 10 seconds in the storm, then rebuild it. There is always at least one wrong piece.',keep=True)
table(['#','Line','Wrong pieces'],[[str(i+1),' '.join(g[1]),', '.join(g[2])] for i,g in enumerate(C.GAP)],[1,11,5.4])

H1('D. Real or Fake')
para('**What changed.** Before, 18 of the 24 lines were real and the last four were all fake, so students could guess. Now there are 24 real and 18 fake lines. Each round deals six of each, mixed again every time, with never more than two of the same in a row.')
para('**Record all of them with the same voice and the same mood.** If fake lines sound different, students will hear the answer. Style: a calm young news reader. Files: rf_ and the code.')
table(['Code','Real lines'],[[r[0],r[1]+('  (same meaning, new words)' if r[0][0]=='p' else '')] for r in C.RF if not r[2]],[1.7,15.7],mono=[0],hx='23855A')
table(['Code','Fake lines','Wrong part → the story says'],[[r[0],r[1],f"{r[2]} → **{r[3]}**"] for r in C.RF if r[2]],[1.7,9.4,6.3],mono=[0],hx='A83A18')

H1('E. Storyteller lines and instructions')
H2('Eight tricks: flat line, then the line on fire')
para('Read the flat line with no feeling at all. Then let the second one burn. Files: tk0_flat, tk0_fire, tk0_model, up to tk7.',keep=True)
table(['Trick','Flat','On fire','Model answer (student’s own life)'],[[f"**{t['k']}**",t['flat'],t['fire'],t['model']] for t in C.TRICKS],[2.4,3.7,5.6,5.7],hx='7A2A19')
H2('Model answers for Big Talk')
para('Two friends who disagree and enjoy it. Files: big0_a, big0_b, up to big2.',keep=True)
table(['Question','Side A','Side B'],[[b['q'],b['ma'],b['mb']] for b in C.BIG],[4,6.7,6.7])
H2('Model retelling · retell_model')
para(C.RETELL_MODEL)
H2('Instructions: your own voice or Arlo')
para('Lively, quick, friendly. Like a coach who is already smiling.',keep=True)
table(['File','Line'],[[k,v] for k,v in C.HOST.items()],[2.8,14.6],mono=[0])
H2('Audience questions · aq0 to aq5')
para(' '.join(C.AUD_Q))

H2('Words and right forms')
para('**One word per file, clear and friendly:** '+', '.join(dict.fromkeys([w.lower() for w,_ in C.MATCH]+list(C.GLOSS)))+'. Files: w_ and the word, for example w_swamp or w_spit_fire.')
table(['File','Sentence'],[[f'fm_{i}',a.replace('___',o[0])] for i,(a,o) in enumerate(C.FORMS)],[2.8,14.6],mono=[0])
H2('Starter phrases')
para('Say each one as if the story is about to begin. Files: tk0_p0, tk0_p1, tk0_p2, up to tk7_p2. For Rule of three, say: “the car, the kitchen, even the fridge”, then “the car, the kitchen, and the garden”, then “Nothing.”',keep=True)
table(['Trick','Phrases'],[[f"**{t['k']}**",'   ·   '.join(t['ph'])] for t in C.TRICKS],[3.6,13.8])

H1('F. Pictures')
para('Original characters in a painted fantasy style that matches your cover: deep blue night, gold, purple and fire orange. Make the character sheet first and use it as the reference for every other picture. No text inside any picture.')
ST='Painted fantasy storybook style, rich brush texture, deep blue-green night colors with gold, purple and ember orange light, clean readable shapes, no text, no watermark.'
para('**Add this ending to every prompt:** '+ST,z=11)
H2('Characters (transparent background, 1:1)')
table(['File','Prompt'],[['★ c_dragon','Portrait of a graceful golden-yellow female dragon, slim neck, large kind amber eyes, two curved horns, small fire glow in her throat'],['★ c_purple','Portrait of a young male dragon, violet scales with silver edges, short horns, proud but worried eyes'],['★ c_wolf','Bow: head of a creature half wolf, half lion, dark grey wolf face, storm-grey mane with small blue lightning in it, red eyes, arrogant smile'],['c_horse','Kind brown horse with a dark mane and a red cloth over its neck'],['c_monkey','Smart brown monkey, forest ranger, small green hat and a leather bag'],['c_rabbit','Small nervous white rabbit, tall ears, looking to the side'],['c_ox','Very old ox with long horns, wet hair over one eye, calm look'],['c_tiger','Strong quiet tiger, half in shadow, wise green eyes'],['c_snake','Emerald snake coming out of dark soil, holding a glowing red pepper in its tail']],[3,14.4],mono=[0])
H2('Cue pictures for retelling (transparent background, 1:1)')
table(['File','Prompt'],[['c_storm','One dark cloud, a gold lightning bolt and heavy rain'],['c_cave','A cave mouth at night with two red eyes inside'],['c_pepper','One glowing crimson magic pepper with a green stem'],['c_fire','A single tall flame, orange to white'],['c_love','Two dragon tails, gold and purple, making a heart shape']],[3,14.4],mono=[0])
H2('Scenes (16:9)')
table(['File','Prompt'],[['★ home_hero','The golden dragon flies through a violent storm towards a steep mountain, breathing fire that lights the rain. On the mountain, a purple dragon is held by seven glowing iron links. Bow watches from the rocks. Empty dark sky on the left third for the title'],['scene_1','Two dragons, gold and purple, holding each other in a wild storm while the wind pulls them apart'],['scene_2','Inside a dark cave, the purple dragon wakes up on wet stone, two red eyes shine behind him'],['scene_3','The golden dragon in a sunny forest meets the kind horse, who offers a red cloth. The monkey points at the pine trees'],['scene_4','A misty night swamp, the golden dragon talks to an old ox under a willow tree in the rain'],['scene_5','Close view: the golden dragon swallows a glowing red pepper, fire runs along her wings, the snake looks amazed'],['scene_6','The golden dragon breaks the clouds with fire, the iron links melt, the purple dragon spreads his wings, Bow stands small and surprised'],['end_free','Two dragons fly together over a green forest after rain, a line of fire in the sky, all the animals and Bow look up and smile']],[3,14.4],mono=[0])
H2('Backgrounds (16:9, calm center, no characters)')
table(['File','Prompt'],[['bg_cave','Dark cave wall with soft blue light and wet stone, center empty and dark'],['bg_forest','Deep green forest at dawn, light between the trees, soft focus'],['bg_swamp','Purple-green swamp at night, fog, fireflies near the edges'],['bg_peak','Steep mountain top, storm clouds turning around it, distant lightning'],['bg_fire','Dark stone hall lit by warm fire from below, sparks near the edges'],['bg_stage','A storyteller’s circle in a forest at night, campfire at the bottom, empty dark sky above']],[3,14.4],mono=[0])

H1('G. New order for your worksheet')
para('The printed list has the same problem as the old HTML. Use this order in your Word lesson. Same 24 sentences, fakes spread out.')
f=[i for i,r in enumerate(C.RF) if r[0][0]=='t']; F=[r for r in C.RF if r[0] in ('f01','f02','f03','f04','f05','f06')]; T=[r for r in C.RF if r[0][0]=='t']
perm=[7,2,14,0,10,5,16,3,12,8,1,15,6,11,4,17,9,13]; T=[T[i] for i in perm]; slots={2:F[4],6:F[1],7:F[3],13:F[5],18:F[0],21:F[2]}; L=[]
for i in range(24): L.append(slots[i] if i in slots else T.pop(0))
assert not T and len({r[0] for r in L})==24
table(['#','Sentence','✓ / ✗'],[[str(i+1),r[1],'✗  '+r[3] if r[2] else '✓'] for i,r in enumerate(L)],[1,12.2,4.2])
para('**Two fixes in the lesson and the answer key.** In the matching task, “Spit fire” is matched with “a strong dislike or hatred”, which is wrong. Use “to blow flames out of the mouth”. In the glossary, “peculiar” is “strange”, but in the story “peculiar **to** us dragons” means “belonging only to us”.')
d.core_properties.title='Lesson 19 · The Lost Dragon · Script Kit'; d.core_properties.author='Mohammed Yahya Al-Mudhafar'
d.save('/home/claude/l19/19 - The Lost Dragon - Script Kit.docx')
