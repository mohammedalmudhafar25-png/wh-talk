import json, re, os, pickle, base64, subprocess, sys
sys.path.insert(0, '/home/claude/rev/tts')
from lines import L as TL, DIAL as TDIAL
W = '/home/claude/rev'
o = pickle.load(open(f'{W}/src.pkl', 'rb'))
D6, A6, U6 = o['L6']['D'], o['L6']['AUD'], o['L6']['DUR']
D7, A7, U7 = o['L7']['D'], o['L7']['AUD'], o['L7']['DUR']
full7 = open('/mnt/user-data/uploads/L1 (MIXED-UPDATED)/7- A1_L7_Visiting_the_Doctor_v2_OFFLINE.html', encoding='utf-8').read()
src = open(f'{W}/l7_rest.js').read().split('\n')
Ls = lambda a, b: '\n'.join(src[a - 1:b])   # 1-based inclusive lines of l7_rest.js

# ---------------- data ----------------
AUD, DUR = {}, {}
def take(A, U, base):
    n = 0
    for k in (base, base + '_US', base + '_UK'):
        if k in A:
            AUD[k] = A[k]; DUR[k] = U.get(k, 0); n += 1
    assert n, base
for acc in ('US', 'UK'):
    for f in os.listdir(f'{W}/tts/{acc}'):
        k = f[:-4]; p = f'{W}/tts/{acc}/{f}'
        AUD[f'{k}_{acc}'] = 'data:audio/mpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
        DUR[f'{k}_{acc}'] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode()), 2)
for b in ['wk'] + [f'wa{i}' for i in range(9)] + [f'wb{i}' for i in range(4)] + [f'ht{i}' for i in range(14)] + [f'np{i}' for i in range(10)] \
        + [f'op{i}' for i in range(5)] + [f'oa{i}' for i in range(5)] + [f'se{i}_0' for i in range(3)] + ['mv_here', 'mv_pizza'] \
        + ['s1q1', 's1q2', 's1q6', 's2q4', 's2q6', 's2q8', 's2q9', 's2q10']:
    take(A6, U6, b)
NEG = [0, 7, 10, 18, 20, 24, 28, 39, 40, 49]
for k in NEG: take(A6, U6, f'px{k}')
EXS = [2, 3, 4, 5, 6, 8, 12, 15, 17, 18]
for b in [f'md{i}_0' for i in range(10)] + [f'em{k}' for k in EXS] + [f'ld{s}_{n}' for s in range(3) for n in range(4)] \
        + [f'sa{i}' for i in (0, 2, 3, 5)] + [f'pq{i}' for i in range(6)] + [f'cw{i}' for i in (12, 13, 14, 17)] + [f'ce{i}' for i in (12, 13, 14, 17)]:
    take(A7, U7, b)

IMG = {'c6': D6['IMG']['cover'], 'c7': D7['IMG']['cover'], 'city': D6['IMG']['city']}
for k in ['p_over', 'p_under', 'p_super', 'p_mega', 'p_mini', 'p_micro', 'w_headache', 'w_cold', 'w_fever', 'w_medicine']:
    IMG[k] = D7['IMG'][k]

ST = [['w', 'Warm-up: MYALM FM', 'Listening · How do you spend your weekends?', '#FF5A5F', '#FF9A6B', '1', ['LISTENING', 'WARM-UP'], '10 min'],
      ['r', 'The Review Show', 'Speaking · Lesson 6 + Lectures 11 & 12', '#7B5CF0', '#2E6BE6', '2', ['SPEAKING', 'REVIEW'], '25–30 min'],
      ['p', 'Sneak Peek: Lesson 7', 'Speaking · modal verbs & polite requests', '#0EA5E9', '#14B8A6', '3', ['SPEAKING', 'PREVIEW'], '15 min']]
ROOMS = [['w1', '1·1', 'Listen', '', '#FF5A5F', '#FF9A6B', []], ['w2', '1·2', 'Who is it?', '', '#FF5A5F', '#FF9A6B', []],
         ['w3', '1·3', 'How often?', '', '#E2457A', '#FF7B8F', []], ['w4', '1·4', 'Gaps', '', '#C2410C', '#F97316', []],
         ['w5', '1·5', 'My weekend', '', '#FF5A5F', '#FFB13D', []],
         ['r1', '2·1', 'Right now', '', '#21A366', '#5ED16F', []], ['r2', '2·2', 'Now & next', '', '#2E6BE6', '#4DA3FF', []],
         ['r3', '2·3', 'Sounds · looks · seems', '', '#E9A800', '#FFD13D', []], ['r4', '2·4', 'Word twins', '', '#E2457A', '#FF7B8F', []],
         ['r5', '2·5', 'Prefixes', '', '#0EA5E9', '#38BDF8', []], ['r6', '2·6', 'Fast speech lab', '', '#EC3F9A', '#F472B6', []],
         ['r7', '2·7', 'Hot seat', '', '#7B5CF0', '#B06CF2', []],
         ['p1', '3·1', 'Modal cards', '', '#21A366', '#5ED16F', []], ['p2', '3·2', 'Which modal?', '', '#2E6BE6', '#4DA3FF', []],
         ['p3', '3·3', 'Be polite', '', '#E9A800', '#FFD13D', []], ['p4', '3·4', 'Size it up', '', '#0891B2', '#22D3EE', []],
         ['p5', '3·5', 'Get ready', '', '#14B8A6', '#2BD9A8', []]]
GLOSS = [[w, '', f] for w, f in [('always', ['always']), ('usually', ['usually']), ('often', ['often']), ('sometimes', ['sometimes']),
         ('especially', ['especially']), ('specially', ['specially']), ('sounds', ['sounds', 'sound']), ('looks', ['looks', 'look']), ('seems', ['seems', 'seem']),
         ('gonna', ['gonna']), ('going to', ['going to']), ('planning to', ['planning to']), ('will', ['will', "i'll", "it'll"]),
         ('tired', ['tired']), ('tiring', ['tiring']), ('earn', ['earn', 'earns']), ('salary', ['salary']), ('mood', ['mood']), ('rent', ['rent']), ('fees', ['fees']),
         ('unhappy', ['unhappy']), ('impossible', ['impossible']), ('dislike', ['dislike']), ('can', ['can']), ('could', ['could']), ('should', ['should']),
         ('must', ['must']), ('have to', ['have to', 'has to']), ('might', ['might']), ('may', ['may']), ('would', ['would'])]]
FUT = [['Say it with gonna.', 'I am going to call my mom.', "I'm gonna call my mom.", 'gonna = going to (في الكلام السريع)', ['gonna', 'going to']],
       ['Say it with gonna.', 'We are going to watch a movie tonight.', "We're gonna watch a movie tonight.", 'سنشاهد فيلماً الليلة', ['gonna', 'going to']],
       ['Make a plan with “planning to”.', 'go on vacation · next month', "I'm planning to go on vacation next month.", 'خطة مؤكدة ١٠٠٪', ['planning to', 'planning']],
       ['Make a prediction with “will”.', 'rain · tomorrow', 'I think it will rain tomorrow.', 'توقّع (حوالي ٩٠٪)', ['will', "it'll"]],
       ['Make a plan with “going to”.', 'visit my grandmother · on Friday', "I'm going to visit my grandmother on Friday.", 'خطة للمستقبل', ['going to', 'gonna']]]
TW = [['A ___ of cake, please.', ['piece', 'peace'], 0, 'piece = قطعة'], ['We want ___ in our country.', ['piece', 'peace'], 1, 'peace = سلام'],
      ['I am very ___ today. I need to sleep.', ['tired', 'tiring'], 0, 'A person feels tired (تعبان).'], ['My job is very ___.', ['tired', 'tiring'], 1, 'A thing or a job is tiring (مُتعِب).'],
      ['I bought this gift ___ for Ali.', ['especially', 'specially'], 1, 'specially = for a special purpose (خصيصاً).'], ['I love soup, ___ with chicken.', ['especially', 'specially'], 0, 'especially = more than others (خصوصاً).'],
      ['I ___ my salary every month.', ['earn', 'learn'], 0, 'earn money = يكسب / يستلم'], ['I ___ English every day.', ['earn', 'learn'], 1, 'learn = يتعلّم'],
      ['I am in a good ___ today.', ['mood', 'mode'], 0, 'mood = مزاج · mode = نمط / وضع'], ['He ___ asleep in class.', ['falls', 'feels'], 0, 'fall asleep = يغفو · feel sleepy = يشعر بالنعاس']]
FAST = [['Is there something I can do for you?', "iz 'air sumthin eken do furyo?", 'هل يوجد شيء أقدر أفعله لك؟', "Is there somethin' I can do fer ya?"],
        ['What are you doing?', 'watchyo doing?', 'ماذا تفعل؟', 'Whatcha doing?'],
        ['What are we doing now?', 'wadowe doing now?', 'ماذا نفعل الآن؟', "What're we doing now?"],
        ["I'm in love.", 'Emin luv', 'أنا واقع في الحب', "I'm in love."],
        ["I don't know.", 'I dunno / IDK', 'لا أعرف', 'I dunno.'],
        ['I am going to go.', "I'm gonna go.", 'سوف أذهب', "I'm gonna go."]]
HOT7 = [['What are you planning to do tomorrow?', 's2q10', 1], ['What are you doing these days?', 'hq0', 0], ['What sounds nice to you?', 's2q6', 1],
        ['What puts you in a good mood?', 'hq3', 0], ['What does Rory usually do in the morning?', 's1q2', 1], ['What seems difficult for you in English?', 's2q8', 1],
        ['What do you spend your money on? Rent, fees, car fare?', 'hq2', 0], ['What helps Cherry improve her mood?', 's1q6', 1],
        ['What do you enjoy, especially?', 's2q9', 1], ['What is tiring for you? When do you feel tired?', 'hq4', 0],
        ['What are you gonna do this weekend?', 'hq1', 0], ['Why was Cherry up early?', 's1q1', 1], ['Do you rush in the morning?', 's2q4', 1]]
SITU = D7['SITU']
PSIT = [[TL['ps0'][1], 'تريد الجلوس، لكن توجد حقيبة على الكرسي.', 0, SITU[0][1]], [TL['ps1'][1], 'تحتاج أن تتصل بمديرك. اطلب هاتف صديقك.', 2, SITU[2][1]],
        [TL['ps2'][1], 'لا تفهم تعليمات المعلم.', 3, SITU[3][1]], [TL['ps3'][1], 'تريد أن تغادر العمل مبكراً اليوم.', 5, SITU[5][1]]]
WD = D7['WORDS']
PEEK = [[f'w_{WD[i][1]}', WD[i][0].replace('a ', '', 1) if WD[i][0].startswith('a ') else WD[i][0], WD[i][2], f'cw{i}', f'ce{i}', WD[i][4]] for i in (13, 14, 12, 17)]
PQ = [TL[f'pq_{i}'][1] for i in range(5)]
DIAL = {k: [[r, t] for r, t in v] for k, v in TDIAL.items()}
DIAL_AR = {'hub': 'مرحباً! اليوم ثلاث محطات: إحماء بالاستماع، مراجعة كبيرة بالكلام، ونظرة خفيفة على الدرس القادم. اذهب بالترتيب: ١ ثم ٢ ثم ٣.',
           'w': 'استمع إلى ثلاثة أشخاص يتحدثون عن عطلة نهاية الأسبوع مرتين، ثم أجب، واملأ الفراغات، وتحدّث عن عطلتك.',
           'r': 'سبع جولات لمراجعة الدرس السادس والمحاضرتين ١١ و١٢: استمع، اختر، ثم تكلّم بصوت عالٍ.',
           'p': 'نظرة خفيفة على الأفعال المساعدة (can, should, must, might…) والطلبات المهذّبة، بدون ضغط.'}
D = dict(HOSTS={'A': 'Mia', 'B': 'Noah'}, DIAL=DIAL, DIAL_AR=DIAL_AR,
         REACT={'ok': [['A' if i % 2 == 0 else 'B', TL[f'ok{i}'][1]] for i in range(5)], 'no': [['B' if i % 2 == 0 else 'A', TL[f'no{i}'][1]] for i in range(3)]},
         MODETIP=D7['MODETIP'], ST=ST, ROOMS=ROOMS, GLOSS=GLOSS, WORDEX=[], IMG=IMG,
         WKTEXT=D6['WKTEXT'], WKA=D6['WKA'], WKB=D6['WKB'], WKWHO=D6['WKWHO'],
         WKP=[['Tanya', 'shopping · cleaning · friends', '#E2457A'], ['Pete', 'exercise · soccer · swimming', '#2E6BE6'], ['Shirley', 'books · cooking · movies', '#21A366']],
         HOT=D6['HOT'], NOWPLAN=D6['NOWPLAN'], FUT=FUT, SENSES=D6['SENSES'], OPIN=D6['OPIN'], TW=TW, PW=D6['PW'], NEG=NEG, FAST=FAST,
         MV=[['mv_here', 'So what are you doing here?'], ['mv_pizza', "I'm having a relationship with my pizza."]], HOT7=HOT7,
         MODALS=D7['MODALS'], EXM=D7['EXM'], EXS=EXS, LADDER=D7['LADDER'], PSIT=PSIT, PREF=D7['PREF'], PICQ=D7['PICQ'], PEEK=PEEK, PQ=PQ)
for k in ['tw', 'fu', 'fs', 'ff', 'hq', 'ps', 'pq_']:
    pass

# ---------------- engine (from Lesson 7 v2) ----------------
RTIP = """const RTIP={
 w:{pairs:'A plays the radio and reads the question; B answers. Swap every question.',groups:'Play the radio for the class. Teams answer in turns: a correct answer = 1 point.'},
 r:{pairs:'Take turns: A answers, B checks with the model. In the Hot seat, B reads the question and A answers. Swap.',groups:'Teams take turns in every round. In the Hot seat, one student from each team answers for 30 seconds.'},
 p:{pairs:'A reads the card, B makes a new sentence with the modal. Swap.',groups:'Teams race to make the most polite request and the best modal sentence.'}};"""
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
rooms = open(f'{W}/rooms.js').read()
script = 'const D=' + json.dumps(D, ensure_ascii=False) + ',AUD=' + json.dumps(AUD) + ',DUR=' + json.dumps(DUR) + ';\n' + eng + '\n' + rooms + '\n' + ev

# ---------------- page ----------------
bi = full7.find('<body')
head = full7[:bi]
WEB = 'https://mohammedalmudhafar25-png.github.io/wh-talk/a1-review-day-l6-l7/'
head = re.sub(r'<meta name="myalm-web" content="[^"]*">', f'<meta name="myalm-web" content="{WEB}">', head)
head = re.sub(r'<title>.*?</title>', '<title>Review Day · Lesson 6 + Lectures 11–12 → Lesson 7 · Level 1 (A1) · MYALM Education</title>', head)
head = re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*', r'\1Review Day', head)
si = head.rfind('</style>')
head = head[:si] + open(f'{W}/extra.css').read() + head[si:]
logo = re.search(r'<img class="logo" alt="MYALM Education" src="([^"]+)"', full7).group(1)
body = f'''<body class="showar">
<header class="top">
 <div class="hline"><div class="ptab">R</div><div class="htitle"><span>Review Day</span> · Lesson 6 + Lectures 11–12 → Lesson 7 (Lecture 13) · Level 1 (A1)</div><img class="logo" alt="MYALM Education" src="{logo}"></div>
 <nav class="ctrl" id="ctrl"></nav>
</header>
<main id="view"></main>
<footer><div class="fname">MR. MOHAMMED YAHYA AL-MUDHAFAR <span style="color:#bbb">|</span> <b>MYALM EDUCATION</b></div>
<div class="fsrc">Review Day · MYALM curriculum · Listening: Linguahouse · movie lines used for classroom practice</div></footer>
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
