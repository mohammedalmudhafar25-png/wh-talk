"""Content for B2 lesson 'The Joy Gap' (based on Engoo Daily News, 25 Nov 2026, by Katie Pask)."""
import json

ARTICLE = [  # (paragraph, sentence) — original B2 rewrite of the facts
 (0, "What actually makes people happy at work?"),
 (0, "For some, it is doing something they find genuinely interesting."),
 (0, "For others, it is working alongside friendly colleagues, or simply knowing that their manager values what they do."),
 (1, "A recent international survey set out to measure exactly this."),
 (1, "Edenred, a French company that provides employee benefits, questioned around twenty-six thousand workers in twenty-seven countries about their experiences at work."),
 (1, "It looked at their relationships with colleagues, how they felt about their jobs, and whether they felt valued for their efforts."),
 (1, "From their answers, it calculated a “joy score” for each country."),
 (2, "The average joy score across all twenty-seven countries was sixty-three out of a hundred."),
 (2, "India came top with seventy-three points, followed closely by Mexico and Peru, which scored seventy-two each."),
 (2, "Japan, however, finished in last place with just forty-seven points."),
 (2, "In fact, more than half of the Japanese workers who took part were placed in the “low joy” group."),
 (3, "The survey also revealed a striking gap between managers and staff in Japan."),
 (3, "Forty percent of human resources managers believed that worker engagement had improved over the past year."),
 (3, "Yet only ten percent of workers said they actually felt more engaged."),
 (4, "Happiness also seems to be linked to loyalty."),
 (4, "Worldwide, ninety-four percent of workers in the “high joy” group expected to stay with their company for another year, compared with sixty-three percent in the “low joy” group."),
 (4, "This does not prove that happiness keeps people in their jobs, but the two clearly appear to be connected."),
 (5, "So what can employers do?"),
 (5, "According to the survey, workers who received recognition or praise from their managers were more likely to want to stay."),
 (5, "For companies hoping to hold on to their staff, a simple “thank you” for a job well done may be the best place to start."),
]
# display text uses digits where the voice reads words
DISPLAY = {
 "twenty-six thousand": "26,000", "twenty-seven": "27", "sixty-three out of a hundred": "63 out of 100",
 "seventy-three": "73", "seventy-two": "72", "forty-seven": "47", "Forty percent": "40%",
 "ten percent": "10%", "ninety-four percent": "94%", "sixty-three percent": "63%",
}
GLOSS = {  # tap-to-learn words in the article
 "values": ["verb", "considers someone or something important", "يُقدِّر"],
 "valued": ["adj", "made to feel important and appreciated", "مُقدَّر"],
 "survey": ["noun", "a set of questions asked to many people to learn their opinions", "استطلاع"],
 "benefits": ["noun", "extra things a job gives you, such as health insurance", "مزايا"],
 "experiences": ["noun", "events or situations that influence someone", "تجارب"],
 "relationships": ["noun", "the way people get on with each other", "علاقات"],
 "colleagues": ["noun", "people you work with", "زملاء العمل"],
 "joy": ["noun", "a feeling of great happiness", "بهجة / سعادة"],
 "average": ["adj", "the typical amount, found by dividing the total by the number of items", "المتوسط"],
 "striking": ["adj", "very noticeable or surprising", "لافت للنظر"],
 "engagement": ["noun", "feeling involved and interested in your work", "الانخراط / التفاعل"],
 "engaged": ["adj", "involved and interested", "منخرط / متفاعل"],
 "loyalty": ["noun", "staying faithful to a company or person", "الولاء"],
 "linked": ["adj", "connected", "مرتبط"],
 "connected": ["adj", "related to each other", "مرتبطان"],
 "recognition": ["noun", "praise or appreciation for what someone has achieved", "تقدير"],
 "praise": ["noun", "words that show approval or admiration", "مديح / ثناء"],
 "hold on to": ["phrasal verb", "keep someone or something; not lose it", "يحتفظ بـ"],
 "genuinely": ["adv", "really; truly", "حقاً"],
 "revealed": ["verb", "showed something that was not known", "كشف"],
}
CHART = [["India", 73], ["Mexico", 72], ["Peru", 72], ["Average", 63], ["Japan", 47]]

EVIDENCE = [  # statement, answer T/F/NG, evidence sentence index, Arabic
 ["Edenred is a French company.", "T", 4, "إيدنريد شركة فرنسية."],
 ["The survey questioned workers in more than thirty countries.", "F", 4, "شمل الاستطلاع عمالاً في أكثر من ثلاثين دولة."],
 ["Mexico scored higher than Peru.", "F", 8, "حصلت المكسيك على نتيجة أعلى من بيرو."],
 ["Most of the Japanese workers in the survey were in the “low joy” group.", "T", 10, "معظم العمال اليابانيين كانوا في مجموعة البهجة المنخفضة."],
 ["Japanese managers and workers agreed that engagement had improved.", "F", 13, "اتفق المدراء والعمال في اليابان على تحسن التفاعل."],
 ["Workers in India work fewer hours than workers in Japan.", "NG", -1, "يعمل العمال في الهند ساعات أقل من العمال في اليابان."],
 ["The survey proves that happiness makes people stay in their jobs.", "F", 16, "يثبت الاستطلاع أن السعادة تجعل الناس يبقون في وظائفهم."],
 ["Praise from managers was linked to workers wanting to stay.", "T", 18, "ارتبط مديح المدراء برغبة العمال في البقاء."],
]

WORDS = [  # word, pos, Arabic, example, typical misspellings
 ["colleague", "noun", "زميل عمل", "My colleagues always help me when I'm busy.", ["colleage", "collegue"]],
 ["employee", "noun", "موظّف", "The company gave every employee a bonus.", ["emploee", "employe"]],
 ["survey", "noun", "استطلاع", "The survey asked thousands of people about their jobs.", ["servey", "survay"]],
 ["experience", "noun", "تجربة", "Working abroad was a valuable experience.", ["expirience", "experiance"]],
 ["relationship", "noun", "علاقة", "She has a good relationship with her manager.", ["relationshib", "relashionship"]],
 ["engagement", "noun", "التفاعل / الانخراط", "Employee engagement rose after the new training.", ["engagment", "engagemant"]],
 ["recognition", "noun", "تقدير", "He finally got recognition for his hard work.", ["recogniton", "recognision"]],
 ["praise", "noun", "مديح", "A little praise can make a big difference.", ["prase", "praize"]],
 ["valued", "adjective", "مُقدَّر", "I feel valued when my boss listens to my ideas.", ["valud", "valuedd"]],
 ["average", "noun / adj", "متوسط", "The average score was sixty-three out of a hundred.", ["averege", "avrage"]],
 ["benefits", "noun", "مزايا", "Health insurance is one of the best benefits here.", ["benifits", "benefets"]],
 ["connected", "adjective", "مرتبط", "Happiness and loyalty seem to be connected.", ["conected", "connectted"]],
]
BUILDER = [  # root, sentence with ___, answer
 ["engage", "Managers want to improve worker ___.", "engagement"],
 ["recognize", "She received ___ for her excellent work.", "recognition"],
 ["employ", "Edenred asked thousands of ___ about their jobs.", "employees"],
 ["relate", "Good ___ with colleagues make work more enjoyable.", "relationships"],
 ["happy", "Does ___ really make people stay in their jobs?", "happiness"],
 ["improve", "HR managers noticed an ___ in engagement.", "improvement"],
 ["appreciate", "A simple thank-you is a way to show ___.", "appreciation"],
 ["value", "Experienced workers are very ___ to a company.", "valuable"],
 ["loyal", "Happy workers often show more ___ to their company.", "loyalty"],
 ["enjoy", "What is the most ___ part of your job?", "enjoyable"],
]
TYPO = [  # sentence with one wrong word, wrong, right
 ["My colleage praised my report in front of the whole team.", "colleage", "colleague"],
 ["Every emploee received a small gift at the end of the year.", "emploee", "employee"],
 ["The servey looked at workers in twenty-seven countries.", "servey", "survey"],
 ["Hiking in the mountains was an unforgettable expirience.", "expirience", "experience"],
 ["Trust is the key to a strong working relationshib.", "relationshib", "relationship"],
 ["Recogniton from your boss can make you feel valued.", "Recogniton", "Recognition"],
 ["The averege joy score was sixty-three out of a hundred.", "averege", "average"],
 ["Free lunches are one of the company's best benifits.", "benifits", "benefits"],
]

DIALOG = [  # speaker M=Maya B=Ben
 ["M", "Hey Ben, did you see that survey about happiness at work? It's all over the news."],
 ["B", "The one from Edenred? Yeah, I skimmed it this morning. Japan came last, right?"],
 ["M", "Dead last. Forty-seven out of a hundred. The average was sixty-three."],
 ["B", "Wow, that's quite a gap. Who came top?"],
 ["M", "India, with seventy-three. Mexico and Peru were right behind, on seventy-two each."],
 ["B", "Huh. How many people did they actually ask?"],
 ["M", "About twenty-six thousand, in twenty-seven countries. So it's not exactly a tiny sample."],
 ["B", "Fair enough. But what does “joy” even mean in a survey like that?"],
 ["M", "They looked at stuff like your relationship with colleagues, how you feel about the job itself, and whether you feel valued."],
 ["B", "Okay, that makes sense. Honestly, the feeling valued part is the big one for me."],
 ["M", "Same here. And get this: forty percent of HR managers in Japan thought engagement had gone up."],
 ["B", "Let me guess... the workers didn't agree?"],
 ["M", "Only ten percent said they felt more engaged. Ten!"],
 ["B", "Ouch. So the managers are kind of living in a different world."],
 ["M", "Pretty much. Oh, and there was something about people staying in their jobs, too."],
 ["B", "Go on."],
 ["M", "Ninety-four percent of the happy workers planned to stay another year. For the unhappy ones, it was sixty-three."],
 ["B", "I mean, that doesn't prove happiness keeps people around, but it's hard to ignore."],
 ["M", "Exactly. And the workers who got praise from their bosses were more likely to stay."],
 ["B", "So the secret is just... saying thank you?"],
 ["M", "It's a good place to start! Speaking of which, thanks for covering my shift yesterday."],
 ["B", "Ha! Anytime. See? I feel valued already."],
]
GIST = [
 ["What is the conversation mainly about?", ["Two colleagues comparing their salaries", "Two colleagues discussing a survey on happiness at work", "Two colleagues planning a business trip to Japan"], 1],
 ["How does Ben feel about “feeling valued”?", ["It is the most important part for him", "He thinks it doesn't matter", "He has never thought about it"], 0],
 ["How does the conversation end?", ["Ben complains about his boss", "They both decide to look for new jobs", "Maya thanks Ben, and he jokes that he feels valued"], 2],
]
NUMBERS = [  # question, options, correct idx, dialog line
 ["How many workers took part?", ["2,600", "26,000", "16,000"], 1, 6],
 ["How many countries were in the survey?", ["27", "37", "17"], 0, 6],
 ["What was Japan's joy score?", ["74", "57", "47"], 2, 2],
 ["What was the average score?", ["63", "36", "73"], 0, 2],
 ["What was India's score?", ["63", "73", "37"], 1, 4],
 ["How many HR managers in Japan saw an improvement?", ["14%", "4%", "40%"], 2, 10],
 ["How many Japanese workers felt more engaged?", ["10%", "15%", "20%"], 0, 12],
 ["How many “high joy” workers planned to stay?", ["49%", "94%", "84%"], 1, 16],
 ["How many “low joy” workers planned to stay?", ["36%", "73%", "63%"], 2, 16],
]
GAPS = [  # line, before, answer, after, connected-speech tip
 [1, "The one from Edenred? Yeah, I", "skimmed it", "this morning.", "skimmed it → “skim-dit”: the d links to it"],
 [3, "Wow, that's", "quite a gap", ". Who came top?", "quite a → “quy-ta”: t + a join"],
 [6, "So it's not exactly a", "tiny sample", ".", "stress falls on TI-ny and SAM-ple"],
 [8, "...how you feel about the job itself, and whether you feel", "valued", ".", "valued → “VAL-yood”, two syllables"],
 [10, "...forty percent of HR managers in Japan thought engagement had", "gone up", ".", "gone up → “go-nup”: n moves to up"],
 [13, "Ouch. So the managers are", "kind of", "living in a different world.", "kind of → “kinda” in fast speech"],
 [17, "I mean, that doesn't prove happiness keeps people around, but it's", "hard to ignore", ".", "hard to → “har-tuh”: d drops, to is weak"],
 [20, "Speaking of which, thanks for", "covering my shift", "yesterday.", "covering my → “CUV-ring-my”"],
]

INTERVIEW = [
 "How interesting do you find the work or studies you do every day? Give one example.",
 "How would you describe your relationship with the people you work or study with?",
 "When was the last time someone thanked you or praised you for something you did?",
 "How well does your manager or teacher listen to your ideas?",
 "Do you see yourself in the same job or place a year from now? Why, or why not?",
]
OPINIONS = [
 "Praise from a boss matters more than a pay rise.",
 "Friendly colleagues are more important than an interesting job.",
 "Most managers know how their staff really feel.",
 "A happy worker is always a productive worker.",
 "A survey like this can tell us a lot about a whole country.",
 "If you love your job, you never work a day in your life.",
]
PHRASES = [["I'd argue that", ["argue"]], ["to some extent", ["extent"]], ["on the other hand", ["other hand"]],
           ["that's a fair point", ["fair point"]], ["in my experience", ["my experience"]], ["what's more", ["what's more", "what is more"]]]
WHEEL = [
 "What's the most enjoyable part of your job or your studies?",
 "Which task do you enjoy least, and how do you get through it?",
 "If you were a manager, how would you keep your team engaged?",
 "Describe someone you know who absolutely loves their job.",
 "If you could get paid for doing anything, what would it be?",
 "Would you accept a lower salary for a happier workplace? Why?",
 "Why do you think Japan scored so low? Could the result be misleading?",
 "How do people usually show appreciation at work in Iraq?",
]
ROLES = {
 "A": ["HR Manager", "You are the HR manager. You believe engagement has improved this year: you started a new training program and a monthly team lunch. Listen to the employee, defend your ideas politely, and agree on two real changes.",
       ["From our point of view,...", "I hear what you're saying, but...", "What would make you feel more valued?", "How about if we...?"]],
 "B": ["Employee", "You are an employee. You work hard, but nobody ever thanks you, and you are thinking about leaving. Explain how you feel without being rude, give examples, and suggest two changes.",
       ["To be honest,...", "I don't feel that my work is noticed.", "It would really help if...", "I'd be more likely to stay if..."]],
}

HOST = {  # instructions / reactions read by the host voice
 "hub": "Hey, welcome to The Joy Gap! Today we're reading, spelling, listening and talking about one big question: what makes people happy at work? Pick a station and let's go!",
 "s1": "Station one: Read! Hit play to hear the article, or tap any sentence to hear just that one. See a blue word? Tap it to learn it.",
 "s1e": "Evidence Hunt! Is each statement true, false, or not given? And if it's true or false, prove it: tap the sentence that gives it away.",
 "s1n": "Newsreader Challenge! Pick a paragraph, listen to the model, then read it out like you're on the evening news. Lean on the bold words, record yourself, and compare.",
 "s2": "Station two: Spell! Listen to the word, then type it. Green means right, red means try again.",
 "s2b": "Word Builder! Change the word in the box so it fits the sentence. Watch that ending!",
 "s2t": "Typo Trap! One word in each sentence is spelled wrong. Spot it, tap it, fix it.",
 "s2s": "Spelling Bee! Grab a partner. Hear the word, then spell it out loud, letter by letter. Your partner reveals the letters and keeps the score.",
 "s3": "Station three: Listen! Maya and Ben are chatting in the break room. The words are hidden, so just listen for the big ideas, then answer the questions.",
 "s3n": "Number Catcher! Numbers are sneaky. Fourteen or forty? Listen closely and catch the right one.",
 "s3g": "Gap Dictation! Listen and type the missing words. And check the tips: that's how real people link their words together.",
 "s3y": "Your Turn! You're Ben now. Listen to Maya, answer her out loud, then hear what Ben really said, and shadow him.",
 "s4": "Station four: Talk! Interview your partner with five questions and find out their joy score.",
 "s4o": "Where do you stand? Slide the marker to show your opinion, then argue your point for one minute. Every time you use a key phrase, your partner lights a lamp!",
 "s4r": "Role-play time: the Thank-You Meeting! One of you is the HR manager, the other is the employee. Read your card, and agree on two changes in three minutes.",
 "s4w": "The Talk Wheel! Spin it, and talk for one minute. Bonus points if you use two words from today's lesson!",
 "ok1": "Nice one!", "ok2": "Spot on!", "ok3": "Brilliant!", "no1": "Ooh, not quite. Listen again.",
 "win": "Great job! You nailed that round!",
}

def clips():
    """id -> (role, text). role: art=article reader, M, B, host."""
    c = {}
    for i, (_, s) in enumerate(ARTICLE): c["a%d" % i] = ("art", s)
    for i, w in enumerate(WORDS): c["w%d" % i] = ("host", w[0] + "."); c["we%d" % i] = ("art", w[3])
    for i, b in enumerate(BUILDER): c["b%d" % i] = ("art", b[1].replace("___", b[2]))
    for i, t in enumerate(TYPO): c["t%d" % i] = ("art", t[0].replace(t[1], t[2]))
    for i, (sp, s) in enumerate(DIALOG): c["d%d" % i] = (sp, s)
    for i, q in enumerate(INTERVIEW): c["q%d" % i] = ("M", q)
    for i, q in enumerate(OPINIONS): c["o%d" % i] = ("B", q)
    for i, q in enumerate(WHEEL): c["h%d" % i] = ("M", q)
    for k, s in HOST.items(): c["n_" + k] = ("host", s)
    for i, g in enumerate(GLOSS): c["g%d" % i] = ("host", g + ".")
    return c

def disp(s):
    for k, v in DISPLAY.items(): s = s.replace(k, v)
    return s

DICT = [l.split('|') for l in open(__import__('os').path.join(__import__('os').path.dirname(__file__),'dict.txt'),encoding='utf-8').read().strip().split('\n')]

def lesson_json():
    return dict(dict=DICT, article=[[p, disp(s)] for p, s in ARTICLE], gloss=GLOSS, chart=CHART, evidence=EVIDENCE,
                words=WORDS, builder=BUILDER, typo=TYPO, dialog=DIALOG, gist=GIST, numbers=NUMBERS, gaps=GAPS,
                interview=INTERVIEW, opinions=OPINIONS, phrases=PHRASES, wheel=WHEEL, roles=ROLES, host=HOST)

if __name__ == "__main__":
    print(len(clips()), "clips"); json.dumps(lesson_json())
