import json, re, os, pickle, base64, subprocess, sys
sys.path.insert(0, '/home/claude/rev/tts')
W = '/home/claude/rev'
o = pickle.load(open(f'{W}/src.pkl', 'rb'))
D6, A6, U6 = o['L6']['D'], o['L6']['AUD'], o['L6']['DUR']
D7, A7, U7 = o['L7']['D'], o['L7']['AUD'], o['L7']['DUR']
full7 = open('/mnt/user-data/uploads/L1 (MIXED-UPDATED)/7- A1_L7_Visiting_the_Doctor_v2_OFFLINE.html', encoding='utf-8').read()
src = open(f'{W}/l7_rest.js').read().split('\n')
Ls = lambda a, b: '\n'.join(src[a - 1:b])   # 1-based inclusive lines of l7_rest.js

# ---------------- data (v2) ----------------
sys.path.insert(0, W)
from data2 import CALL, LV, DQ, FOLLOW, LU, TOOLS, DIAL as DIAL2
AUD, DUR = {}, {}
MARKS = {}
for acc in ('US', 'UK'):
    d = f'{W}/tts2/{acc}'
    MARKS[acc] = [float(x) for x in open(f'{d}/marks.txt').read().split(',')]
    for f in os.listdir(d):
        if not f.endswith('.mp3'): continue
        k = f[:-4]; p = f'{d}/{f}'
        AUD[f'{k}_{acc}'] = 'data:audio/mpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
        DUR[f'{k}_{acc}'] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode()), 2)
IMG = {'c6': D6['IMG']['cover'], 'c7': D7['IMG']['cover']}
for k in ['p_over', 'p_under', 'p_super', 'p_mega', 'p_mini', 'p_micro', 'w_headache', 'w_cold']:
    IMG[k] = D7['IMG'][k]
ST = [['w', 'Warm-up: The Friday Call', 'Listening · 5 levels of questions that grow', '#FF5A5F', '#FF9A6B', '1', ['LISTENING', 'WARM-UP'], '15 min'],
      ['r', 'Discussion Arena', '3–4 groups · Lesson 6 + Lectures 11 & 12', '#7B5CF0', '#2E6BE6', '2', ['DISCUSSION', 'GROUPS'], '25 min'],
      ['p', 'Level Up! Lesson 7 preview', 'Speaking challenge · modals, polite requests, prefixes', '#0EA5E9', '#14B8A6', '3', ['SPEAKING', 'PREVIEW'], '20 min']]
ROOMS = [[f'w{i+1}', f'1·{i+1}', l['name'], '', '#FF5A5F', '#FF9A6B', []] for i, l in enumerate(LV)] + [['r1', '2', 'Discussion Arena', '', '#7B5CF0', '#2E6BE6', []], ['p1', '3', 'Level Up', '', '#0EA5E9', '#14B8A6', []]]
GLOSS = [[w, '', [w]] for w in ['always', 'usually', 'often', 'sometimes', 'especially', 'sounds', 'looks', 'seems', 'gonna', 'planning to', 'will', 'tired', 'tiring', 'salary', 'earn', 'mood', 'unfair', 'impossible',
         'can', 'could', 'should', 'must', 'have to', 'might', 'may', 'shall', 'ought to', 'would you mind', 'overeat', 'megastore', 'minibus', 'superstrong', 'underpaid', 'microscopic', 'headache', 'medicine', 'cold', 'fever']]
DIAL = {k: [[r, t] for r, t in v] for k, v in DIAL2.items()}
DIAL_AR = {'hub': 'مرحباً! ثلاث محطات اليوم: تحدّي استماع، ساحة نقاش للمجموعات، ولعبة تطوير الجمل للدرس القادم.',
           'w': 'جاك يتصل بصديقته لوسي. استمع للمكالمة: الأسئلة تبدأ سهلة ثم تصعب: أثبت، اشرح لماذا، أعطِ مثالاً، وفكّر أعمق. أنهِ المستوى لتفتح التالي.',
           'r': 'ساحة النقاش: ٣ أو ٤ مجموعات. كل مجموعة تأخذ موضوعاً، تحضّر، يتكلم المتحدث، ثم تسأل مجموعة أخرى سؤال تحدٍّ.',
           'p': 'طوّر جملتك: برونزية بسيطة، ثم فضية بكلمة جديدة، ثم ذهبية مع سبب. كل كلمة جديدة تدخل صندوق أدواتك.'}
REACT = {'ok': [['A' if i % 2 == 0 else 'B', t] for i, t in enumerate(["Great job!", "Yes! That's right!", "Perfect!", "Nice one!", "Excellent!"])],
         'no': [['B' if i % 2 == 0 else 'A', t] for i, t in enumerate(["Oops! Not quite.", "Almost! Look at the answer.", "Hmm, listen again!"])]}
D = dict(HOSTS={'A': 'Mia', 'B': 'Noah'}, DIAL=DIAL, DIAL_AR=DIAL_AR, REACT=REACT, MODETIP=D7['MODETIP'], ST=ST, ROOMS=ROOMS, GLOSS=GLOSS, WORDEX=[], IMG=IMG,
         CALL=CALL, LV=LV, MARKS=MARKS, DQ=DQ, FOLLOW=FOLLOW, LU=LU, TOOLS=TOOLS)
# ---------------- engine (from Lesson 7 v2) ----------------
RTIP = """const RTIP={
 w:{pairs:'Listen together. A answers the question, B says if it is right and why. Swap every question.',groups:'Play the call for the class. Teams answer in turns; harder levels give more points.'},
 r:{pairs:'Best with 3 or 4 groups. In pairs: choose a topic, prepare, speak, then ask your partner the challenge question.',groups:'3 or 4 groups: each group gets a topic, prepares, speaks, and answers the challenge question of another group.'},
 p:{pairs:'A says bronze, B upgrades it to silver, A makes it gold. Swap every card.',groups:'Teams take a card: bronze, silver and gold sentences win points.'}};"""
eng = '\n'.join([Ls(2, 228), Ls(230, 238), Ls(252, 252), Ls(254, 315), Ls(323, 328), RTIP, Ls(342, 350), Ls(352, 354)])
reps = [("const LS='myalm_l7_doctor_v1';", "const LS='myalm_review_day_l6_l7_v1';"),
        ("indexedDB.open('myalm_l7_recs',2)", "indexedDB.open('myalm_review67_recs',2)"),
        ("prog:{r1:{},r2:{},r3:{},r4:{},r5:{},r6:{},r7:{},r8:{},r9:{},r10:{},r11:{},r12:{}}", "prog:{" + ','.join(r[0] + ':{}' for r in ROOMS) + "}"),
        ("Try to use a word from today, e.g. \"sore throat\", \"recover\" or \"get better\".", "Try to use a word from our lessons, e.g. \"usually\", \"especially\" or \"gonna\"."),
        ("🩺 ${esc(w)}", "⭐ ${esc(w)}"),
        ("function TALK(el,items,{id,intro,outro}={}){let i=0,dur=60,", "function TALK(el,items,{id,intro,outro,dur0}={}){let i=0,dur=dur0||60,"),
        ("TDEF=['Doctors','Nurses','Paramedics','Pharmacists']", "TDEF=['Eagles','Lions','Falcons','Tigers']"),
        ("The Routine Podium", "The Review Podium")]
for a, b in reps:
    assert a in eng, a; eng = eng.replace(a, b)
ev = Ls(613, 652)
for a, b in [("<h3 class=\"hd\">Start the clinic visit again?</h3>", "<h3 class=\"hd\">Start Review Day again?</h3>")]:
    assert a in ev, a; ev = ev.replace(a, b)
rooms = open(f'{W}/rooms2.js').read()
script = 'const D=' + json.dumps(D, ensure_ascii=False) + ',AUD=' + json.dumps(AUD) + ',DUR=' + json.dumps(DUR) + ';\n' + eng + '\n' + rooms + '\n' + ev

# ---------------- page ----------------
bi = full7.find('<body')
head = full7[:bi]
WEB = 'https://mohammedalmudhafar25-png.github.io/wh-talk/a1-review-day-l6-l7/'
head = re.sub(r'<meta name="myalm-web" content="[^"]*">', f'<meta name="myalm-web" content="{WEB}">', head)
head = re.sub(r'<title>.*?</title>', '<title>Review Day · Lesson 6 + Lectures 11–12 → Lesson 7 · Level 1 (A1) · MYALM Education</title>', head)
head = re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*', r'\1Review Day', head)
si = head.rfind('</style>')
head = head[:si] + open(f'{W}/extra.css').read() + open(f'{W}/extra2.css').read() + head[si:]
logo = re.search(r'<img class="logo" alt="MYALM Education" src="([^"]+)"', full7).group(1)
body = f'''<body class="showar">
<header class="top">
 <div class="hline"><div class="ptab">R</div><div class="htitle"><span>Review Day</span> · Lesson 6 + Lectures 11–12 → Lesson 7 (Lecture 13) · Level 1 (A1)</div><img class="logo" alt="MYALM Education" src="{logo}"></div>
 <nav class="ctrl" id="ctrl"></nav>
</header>
<main id="view"></main>
<footer><div class="fname">MR. MOHAMMED YAHYA AL-MUDHAFAR <span style="color:#bbb">|</span> <b>MYALM EDUCATION</b></div>
<div class="fsrc">Review Day · MYALM curriculum · Lesson 6, Lectures 11–12 and Lesson 7</div></footer>
<div class="drawer" id="drawer"><div class="sheet" id="sheet"></div></div>
<div class="toast" id="toast"></div>
<script>
{script}
</script>
</body>
</html>
'''
out = f'{W}/A1_Review_Day_L6-L7_OFFLINE.html'
open(out, 'w', encoding='utf-8').write(head + body)
print(os.path.getsize(out) // 1024, 'KB', len(AUD), 'clips')
