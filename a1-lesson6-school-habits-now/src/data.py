# Lesson 6 · A1 · School, Habits, and Now — v2 (school-day timetable)
import json, sys
O = json.load(open('/home/claude/l6/content.json'))  # v1 content (from Mohammed's 6- files)

HOSTS = {"A": "Mia", "B": "Noah"}
# periods: id, bell time, class name, subtitle, c1, c2, skills
PERIODS = [
 ["s1", "8:00", "Homeroom", "Heat up!", "#FF7A3D", "#FFB13D", ["SPEAKING", "FLUENCY"]],
 ["s2", "8:20", "Story Time", "Rory & Cherry", "#7B5CF0", "#B06CF2", ["LISTENING", "READING"]],
 ["s3", "8:50", "Drama Club", "Shadow & act", "#E2457A", "#FF7B8F", ["SPEAKING", "PRONUNCIATION"]],
 ["s4", "9:20", "Word Lockers", "27 story words", "#14B8A6", "#2BD9A8", ["VOCABULARY", "SPELLING"]],
 ["s5", "9:50", "Grammar Lab", "Happening NOW", "#2E6BE6", "#4DA3FF", ["GRAMMAR", "SPEAKING"]],
 ["s6", "10:20", "Movie Club", "Real movie lines", "#13233F", "#3A4E7A", ["LISTENING", "SPEAKING"]],
 ["s7", "10:50", "Senses Class", "Sounds · looks · seems", "#E9A800", "#FFD13D", ["GRAMMAR", "LISTENING"]],
 ["s8", "11:20", "Art Class", "What's happening?", "#21A366", "#5ED16F", ["SPEAKING", "WRITING"]],
 ["s9", "11:50", "Word Workshop", "Prefixes of negation", "#0EA5E9", "#38BDF8", ["VOCABULARY", "SPELLING"]],
 ["s10", "12:20", "Lunch Radio", "Weekend listening", "#FF5A5F", "#FF9A6B", ["LISTENING", "VOCABULARY"]],
 ["s11", "12:50", "Office Hours", "Talk to Mr. Mohammed", "#7A5CC8", "#A98BEA", ["SPEAKING", "FLUENCY"]],
 ["s12", "1:20", "Recess Rush", "Whole-class game", "#C2410C", "#F97316", ["SPEAKING", "TEAMS"]],
 ["s13", "1:50", "Homework", "Write & report card", "#334155", "#64748B", ["WRITING", "REVIEW"]],
]

DIAL = {
 "hub": [["A", "Hi! I'm Mia."], ["B", "And I'm Noah. Welcome to our school day!"], ["A", "Every class on the timetable is an activity."], ["B", "Listen to the bell, open a class, and speak a lot. Let's go to Homeroom!"]],
 "s1": [["B", "Good morning, class! Homeroom time."], ["A", "Answer my questions about right now. Use I am, and a verb with i n g."], ["B", "Tap the mic and talk. Say two or three sentences!"]],
 "s2": [["A", "Story time! Meet Rory and Cherry Twinkle."], ["B", "Listen and read. Tap a purple word to see its meaning."], ["A", "Then play Who said it, and the Pop Quiz. Don't be late for class!"]],
 "s3": [["B", "Welcome to Drama Club!"], ["A", "Echo the real voices, then speak together with them."], ["B", "Then choose Rory or Cherry, act the scene, and watch your premiere!"]],
 "s4": [["A", "These are the word lockers. Every locker has a word from the story."], ["B", "Open a locker, hear the word, and say it to lock it in."], ["A", "Then crack the code: listen, look, and spell!"]],
 "s5": [["B", "Grammar Lab! Today, the present continuous."], ["A", "Am, is, or are, plus a verb with i n g."], ["B", "We use it for now, and for plans. Build sentences, then test yourself!"]],
 "s6": [["A", "Movie Club! Real people, real movie lines."], ["B", "Watch the clip, find the missing word, then copy the actor."], ["A", "Then listen to ten short clips and write the missing words."]],
 "s7": [["B", "Senses Class! Sounds, looks, and seems."], ["A", "Sounds is for your ears. Looks is for your eyes. Seems is a guess."], ["B", "And especially, or specially? Let's find out!"]],
 "s8": [["A", "Art Class! Look at this busy street."], ["B", "What is happening? Listen, find the people, and describe them."], ["A", "Then describe the cafe by the river!"]],
 "s9": [["B", "Word Workshop! A prefix comes before a word."], ["A", "Happy becomes unhappy. Possible becomes impossible."], ["B", "Put the right prefix on each word in the factory!"]],
 "s10": [["A", "This is Lunch Radio!"], ["B", "Tanya, Pete, and Shirley talk about their weekends."], ["A", "Listen carefully, then answer. How often do they do things?"]],
 "s11": [["B", "Office hours! Mr. Mohammed has some questions for you."], ["A", "Listen to his question, start the timer, and answer."], ["B", "Your answers are saved. Send them to him!"]],
 "s12": [["A", "Recess Rush! A game for the whole class, on one screen."], ["B", "The bell picks a student and a card."], ["A", "Answer before the time ends, and win points for your team!"]],
 "s13": [["B", "Last class: homework!"], ["A", "Write six to eight sentences about now and about tomorrow."], ["B", "Then check your report card. Great work today!"]],
 "fin": [["A", "Wow! You finished the whole school day!"], ["B", "You are a School Day Star. See you tomorrow!"]],
}
DIAL_AR = {
 "hub": "أهلاً بك في يومنا الدراسي! كل حصة في الجدول نشاط. ابدأ بحصة الصباح.",
 "s1": "أجب عن أسئلة «الآن» باستخدام I am + فعل ing. اضغط المايكروفون وتكلّم.",
 "s2": "استمع واقرأ حوار روري وتشيري. اضغط الكلمة البنفسجية لمعناها، ثم العب «من قالها؟» والاختبار السريع.",
 "s3": "ردّد بعد الأصوات الحقيقية، ثم تكلّم معهم، ثم مثّل دور روري أو تشيري وشاهد العرض.",
 "s4": "افتح كل خزانة، استمع للكلمة وقلها، ثم العب: استمع، انظر، تهجَّ.",
 "s5": "المضارع المستمر: am / is / are + فعل ing، لما يحدث الآن وللخطط القريبة.",
 "s6": "شاهد المقطع، اكتب الكلمة الناقصة، وقلّد الممثل. ثم استمع لعشرة مقاطع واكتب.",
 "s7": "sounds لما نسمعه، looks لما نراه، seems للتخمين. وما الفرق بين especially و specially؟",
 "s8": "انظر إلى الشارع: ماذا يحدث؟ استمع، جد الأشخاص، وصِفهم. ثم صِف المقهى.",
 "s9": "البادئة تأتي قبل الكلمة وتغيّر معناها: happy ← unhappy.",
 "s10": "استمع إلى تانيا وبيت وشيرلي يتحدثون عن عطلتهم، ثم أجب.",
 "s11": "استمع لسؤال الأستاذ محمد، شغّل المؤقت وأجب. إجاباتك محفوظة ويمكنك إرسالها.",
 "s12": "لعبة للصف كله على جهاز واحد: الجرس يختار طالباً وبطاقة. أجب قبل انتهاء الوقت.",
 "s13": "اكتب ٦–٨ جمل عن الآن وعن الغد، ثم شاهد بطاقة نتائجك.",
 "fin": "أحسنت! أنهيت اليوم الدراسي كاملاً.",
}
REACT = {"ok": [["A", "Great job!"], ["B", "Yes! That's right!"], ["A", "Perfect!"], ["B", "Nice one!"], ["A", "Excellent!"]],
         "no": [["B", "Oops! Not quite."], ["A", "Almost! Look at the answer."], ["B", "Hmm, listen again!"]]}
NARR = {"late": ["B", "Ding ding! Oh no, you're late for class!"], "ontime": ["A", "Yes! You're on time for class!"],
 "go": ["A", "Your turn! Go!"], "timeup": ["B", "Time's up!"], "spin": ["A", "Who's next? Let's see!"],
 "lock": ["B", "Locked in! Great!"], "premiere": ["A", "Lights, camera, action! Here is your scene."],
 "found": ["B", "You found it!"], "allfound": ["A", "Wow! You found everyone in the picture!"]}

# ---------- story ----------
DLG = [[l['s'], l['t']] for l in O['dialogue']]
GLOSS = [["up early", "مستيقظ مبكراً", ["up early"]], ["alarm", "المنبّه", ["alarm"]], ["make breakfast", "يُحضّر الفطور", ["made breakfast", "make breakfast"]],
 ["rush", "يستعجل", ["rush", "rushed", "rushing"]], ["while", "أثناء / بينما", ["while"]], ["for me", "بالنسبة لي", ["for me"]],
 ["whole", "كامل", ["whole"]], ["wonderful", "رائع", ["wonderful"]], ["by the way", "بالمناسبة", ["by the way"]],
 ["sandwich", "شطيرة / سندويش", ["sandwich"]], ["add", "يُضيف", ["added", "add", "adds"]], ["fruit", "فاكهة", ["fruit"]],
 ["light", "خفيف", ["light"]], ["nice choice", "اختيار جميل", ["nice choice"]], ["cook", "يطبخ", ["cooked", "cook", "cooking"]],
 ["filling", "مُشبِع", ["filling"]], ["still", "مع ذلك / ما زال", ["still"]], ["pay attention", "ينتبه", ["pay attention"]],
 ["during", "خلال", ["during"]], ["explain", "يشرح", ["explained", "explain", "explains"]], ["actually", "في الحقيقة / فعلاً", ["actually"]],
 ["especially", "خصوصاً", ["especially"]], ["most days", "معظم الأيام", ["most days"]], ["nowadays", "هذه الأيام", ["nowadays"]],
 ["novel", "رواية", ["novel"]], ["ages", "وقت طويل جداً", ["ages"]], ["run away", "يهرب", ["run away", "runs away"]]]
WORDEX = [w['ex'] for w in O['words']]
WHO = [0, 1, 2, 3, 9, 12, 17, 19, 21, 24]  # dialogue line indexes for "Who said it?"
QUIZ = [[q['q'], q['o'], q['a'], q['full']] for q in O['storyQ']]
QKEY = [  # spoken-answer key points
 [["alarm", ["alarm", "before"]]], [["wakes up late", ["late"]]], [["sandwich", ["sandwich"]], ["fruit", ["fruit"]]], [["window", ["window"]]],
 [["examples", ["example", "examples"]]], [["music", ["music"]]], [["Cinderella novel", ["cinderella", "novel"]]], [["late / school day", ["late", "school"]]], [["runs away / whatever", ["run", "runs", "whatever", "sleep"]]]]

# ---------- grammar ----------
PCFORMS = O['pcForms']; ING = O['ingRules']; INGUSE = O['ingUses']; BUILDER = O['builder']; NOWPLAN = O['nowPlan']
EX4 = [[q['q'], q['o'], q['a'], q['full']] for q in O['ex4']]

# ---------- movies & dictation ----------
MOVIES = O['movies']; DICT = O['dict']

# ---------- senses ----------
SENSES = O['senses']; EX1 = [[q['q'], q['o'], q['a'], q['full']] for q in O['ex1']]
ESPC = O['espCards']; ESPCL = O['espClips']; EX2 = [[q['q'], q['o'], q['a'], q['full']] for q in O['ex2']]
OPIN = [  # react with sounds / looks / seems
 ["Your friend says: “Let's play football after school.”", "That sounds fun!", "sounds"],
 ["You see a big chocolate cake.", "It looks delicious!", "looks"],
 ["Your brother is quiet today. You are not sure why.", "He seems sad.", "seems"],
 ["Your teacher says: “No homework today!”", "That sounds great!", "sounds"],
 ["Your friend has new shoes.", "They look nice!", "look"]]

# ---------- picture ----------
PICGAPS = O['picGaps']; PICBANK = O['picBank']; HOT = O['hot']; CAFE = O['cafeHelp']

# ---------- prefixes ----------
PREFIX = O['prefixes']; PW = O['pwords']; EX3 = O['ex3']

# ---------- weekend ----------
WKTEXT = O['wkText']; WKA = [[q['q'], q['o'], q['a'], q['full']] for q in O['wkA']]; WKB = O['wkB']; WKWHO = [[q['q'], q['a']] for q in O['wkWho']]

# ---------- talk ----------
TALK1 = O['talk1']; TALK2 = O['talk2']; WARM = O['warm']
WARMX = [["am / is / are", ["am", "is", "are", "i'm"]], ["a verb + ing", ["ING"]]]

# ---------- recess game cards ----------
RECESS = {
 "habits": ["What is the first thing you do when you wake up? Why?", "Are you a morning person or a night person? Tell us why.", "What is one good habit you have, and one bad habit you want to stop?", "How do you get to school or work every day? How long does it take?", "What time do you usually go to bed, and what do you do before you sleep?"],
 "school": ["Which school subject do you like most, and why?", "Tell us about your favorite teacher. What makes him or her special?", "What do you usually eat at break time or for lunch?", "Do you prefer studying alone or with friends? Why?", "What do you do when a lesson feels boring?"],
 "free": ["What was the last movie you watched? Was it good? Tell us about it.", "What do you do to relax when you are very tired?", "Which app or game takes most of your time? Is that good or bad?", "What do you usually do on the weekend with your family?", "Do you read stories or books? What was the last one?"],
 "now": ["What is your family doing right now, do you think?", "What are you learning these days, outside school?", "What are you saving money for nowadays?", "Where are you going for your next holiday? Who are you going with?", "What is something you are trying to change in your life these days?"],
 "feel": ["What makes you unhappy at school or at work? What can you do about it?", "Tell us about something that looked impossible, but you did it.", "When do you feel uncomfortable? Give us one example.", "What food do you dislike? Why?", "Tell us about a time you misunderstood someone. What happened?"],
}
RECESS_TIP = {"habits": "Every day, I usually … because …", "school": "My favorite … is … because …", "free": "Last week, I … It was …", "now": "These days, I am … -ing …", "feel": "I feel unhappy when … / It looked impossible, but …"}

STARTER = O['starter']
CANDO = [c for c in O['cando'] if 'ever' not in c]

def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    for i, g in enumerate(GLOSS): c[f"gw{i}"] = ("A", g[0][0].upper() + g[0][1:] + ".")
    for i, e in enumerate(WORDEX): c[f"wx{i}"] = ("B", e)
    for i, q in enumerate(QUIZ): c[f"qq{i}"] = ("B", q[0]); c[f"qa{i}"] = ("B", q[3])
    for i, f in enumerate(PCFORMS):
        for j, x in enumerate(f['ex']): c[f"pf{i}_{j}"] = ("B", x)
    for i, u in enumerate(INGUSE): c[f"iu{i}"] = ("B", u[2])
    subj, verbs, obj = BUILDER['subj'], BUILDER['verbs'], BUILDER['obj']
    for si, (s, b) in enumerate(subj):
        for vi, (v, ing) in enumerate(verbs):
            o = obj[v]
            c[f"bd{si}_{vi}_0"] = ("B", f"{s} {b} {ing} {o}.")
            c[f"bd{si}_{vi}_1"] = ("B", f"{s} {b} not {ing} {o}.")
            c[f"bd{si}_{vi}_2"] = ("B", f"{b.capitalize()} {s if s == 'I' else s.lower()} {ing} {o}?")
    for i, (t, a) in enumerate(NOWPLAN): c[f"np{i}"] = ("B", t)
    for i, q in enumerate(EX4): c[f"e4_{i}"] = ("B", q[3])
    for i, m in enumerate(MOVIES): c[f"mvt{i}"] = ("B", m['full'])
    for i, s in enumerate(SENSES):
        for j, x in enumerate(s['ex']): c[f"se{i}_{j}"] = ("B", x)
    for i, q in enumerate(EX1): c[f"e1_{i}"] = ("B", q[3])
    for i, s in enumerate(ESPC):
        for j, x in enumerate(s['ex']): c[f"es{i}_{j}"] = ("B", x)
    c["esp_ok"] = ("B", "I like movies, especially action movies.")
    for i, q in enumerate(EX2): c[f"e2_{i}"] = ("B", q[3])
    for i, o in enumerate(OPIN): c[f"op{i}"] = ("A", o[0].replace("“", "").replace("”", "")); c[f"oa{i}"] = ("B", o[1])
    for i, h in enumerate(HOT): c[f"ht{i}"] = ("B", h[2])
    for i, x in enumerate(CAFE): c[f"cf{i}"] = ("B", x)
    for i, w in enumerate(PW): c[f"pw{i}"] = ("B", w['w']); c[f"px{i}"] = ("B", w['ex'])
    for i, e in enumerate(EX3): c[f"e3_{i}"] = ("B", e['full'])
    for i, q in enumerate(WKA): c[f"wa{i}"] = ("B", q[3])
    for i, b in enumerate(WKB): c[f"wb{i}"] = ("B", (b[1] + ' ' + b[2] + ' ' + b[3]).strip())
    for i, q in enumerate(WKWHO): c[f"ww{i}"] = ("B", q[0])
    for i, q in enumerate(WARM): c[f"wm{i}"] = ("B", q)
    for k, L in RECESS.items():
        for i, q in enumerate(L): c[f"rc_{k}{i}"] = ("A", q.replace("“", "").replace("”", "").replace(" … ", " ... "))
    c["starter"] = ("B", STARTER)
    return c

if __name__ == '__main__':
    print(len(clips()))
