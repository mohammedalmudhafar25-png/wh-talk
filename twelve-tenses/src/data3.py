# Lesson 15 v3: 5 stops x 2 integrated activities, hosted by Ms. Sara (A) and Mr. Adam (B).
import sys
sys.path.insert(0, '/home/claude/l15')
import data as d1
from data import TIMES, ASPECTS, ORDER, PRINTS, FRAMES, STARTERS

HOSTS = {'A': 'Ms. Sara', 'B': 'Mr. Adam'}
T = {c: list(v) for c, v in d1.T.items()}

STOPS = [
 ['s1', '#7C5CFF', 'The Time Map', 'Two questions unlock all twelve tenses.', 'سؤالان فقط يفتحان لك الأزمنة الاثني عشر.',
  [['a', 'Discover & Say', ['LISTEN', 'SPEAK'], 'Pick WHEN and HOW. Ms. Sara explains the tense, Mr. Adam gives an example, then you say it.', 'اختر الزمن وطريقة رؤية الحدث، استمع للشرح والمثال، ثم قل الجملة.'],
   ['b', 'Clue · Tense · Write', ['THINK', 'LISTEN', 'WRITE'], 'Read the time clue, choose the tense, listen to the model, then write the sentence.', 'اقرأ الدليل الزمني، اختر الزمن، استمع للجملة، ثم اكتبها.']]],
 ['s2', '#2E86FF', 'Time Detective', 'Train your ears: hear the tense, write it, fix it.', 'درّب أذنك: اسمع الزمن، اكتبه، وصحّح الأخطاء.',
  [['a', 'Catch the Tense', ['LISTEN', 'WRITE', 'SPEAK'], 'Listen to a hidden sentence. Tap the tense, type the verb you heard, then say the sentence.', 'استمع لجملة مخفية، حدّد الزمن، اكتب الفعل الذي سمعته، ثم قل الجملة.'],
   ['b', 'Fix It', ['LISTEN', 'SPEAK'], 'A learner made a mistake. Find it, then say the correct sentence.', 'متعلّم أخطأ في جملته: اعثر على الخطأ ثم قل الجملة الصحيحة.']]],
 ['s3', '#0FB5A6', 'The Mirror', 'Big questions about you, answered with the right tenses.', 'أسئلة كبيرة عنك، تجيب عنها بالأزمنة الصحيحة.',
  [['a', 'Listen & Answer', ['LISTEN', 'THINK', 'SPEAK'], 'Listen to a model answer, plan with the starters, then answer aloud.', 'استمع لإجابة نموذجية، خطّط، ثم أجب بصوتك.'],
   ['b', 'Write & Read', ['WRITE', 'SPEAK'], 'Write your answer, watch your tenses light up, then read it aloud smoothly.', 'اكتب إجابتك وشاهد أزمنتك تضيء، ثم اقرأها بصوت واضح وسلس.']]],
 ['s4', '#FF5A5F', 'What If Story Machine', 'Tell a story through time, alone or with your class.', 'احكِ قصة عبر الزمن، وحدك أو مع صفّك.',
  [['a', 'Story Chain', ['LISTEN', 'SPEAK'], 'Listen to the opening, spin a tense and an idea, and add your lines by voice.', 'استمع لبداية القصة، أدر الآلة، وأضف جملك بصوتك.'],
   ['b', 'Write the Ending', ['WRITE', 'LISTEN'], 'Write the ending with your world\'s four tenses, then enjoy the story premiere.', 'اكتب نهاية القصة بأزمنة عالمك الأربعة، ثم استمع للعرض الأول.']]],
 ['s5', '#E0A100', 'Tense Arena', 'The final challenge: think fast, speak longer.', 'التحدي الأخير: فكّر بسرعة وتكلّم أطول.',
  [['a', 'Time Jump', ['LISTEN', 'SPEAK'], 'Twelve tenses against the clock. Hear the tense, read the clue, and say a full sentence in time.', 'اثنا عشر زمنًا ضد الوقت: اسمع الزمن واقرأ الدليل وقل جملة كاملة قبل انتهاء الوقت.'],
   ['b', 'The Big Debate', ['THINK', 'SPEAK', 'WRITE'], 'Spin a big question, speak to light up the board, then write your final opinion.', 'اختر سؤالًا كبيرًا، تكلّم لتضيء اللوحة، ثم اكتب رأيك النهائي.']]],
]

DIAL = {
 'hub': [['A', "Hello everyone, and welcome to Lesson fifteen! I'm Ms. Sara."],
         ['B', "And I'm Mr. Adam. Today, we're going to travel through time… with grammar!"],
         ['A', "Twelve tenses can feel like a lot. But here's the secret: you only need two questions. When is it? And how do you see the action?"],
         ['B', "Five stops, two activities in each. You'll listen, speak and write. Let's start with the Time Map!"]],
 's1': [['A', 'Welcome to the Time Map. This is where everything starts to make sense.'],
        ['B', "First, you'll discover each tense and say it. Then you'll read a time clue, choose the tense, and write the sentence."]],
 's2': [['B', 'Welcome, detectives! Here, your ears do the work.'],
        ['A', "You'll hear sentences without seeing them, catch the tense, and type the verb. Then you'll fix some real learner mistakes."]],
 's3': [['A', 'This is the Mirror. Here, every question is about you.'],
        ['B', 'First, listen to our answer, and give your own answer out loud. Then write it, and read it back smoothly.']],
 's4': [['B', 'Welcome to the What If Story Machine!'],
        ['A', 'Pick a world: the past, the present, or the future. Build a story together, one line at a time, and then write the ending yourself.']],
 's5': [['A', 'Welcome to the Tense Arena, the final challenge!'],
        ['B', 'First, a race through all twelve tenses against the clock. Then a big debate: speak, light up the board, and defend your opinion.']],
 'fin': [['A', "You did it! You've traveled through all twelve tenses."],
         ['B', "Past, present and future: they're all yours now. We're proud of you. See you next lesson!"]],
}
DIAL_AR = {
 'hub': 'مرحبًا بكم في الدرس 15. سؤالان فقط يفتحان الأزمنة الاثني عشر: متى؟ وكيف ترى الحدث؟ خمس محطات، في كل محطة نشاطان.',
 's1': 'اكتشف كل زمن وقله بصوتك، ثم اقرأ الدليل الزمني واختر الزمن واكتب الجملة.',
 's2': 'استمع لجمل لا تراها: حدّد الزمن واكتب الفعل، ثم صحّح أخطاء حقيقية لمتعلّمين.',
 's3': 'أسئلة عنك: استمع لإجابتنا، أجب بصوتك، ثم اكتب إجابتك واقرأها.',
 's4': 'اختر عالمًا: الماضي أو الحاضر أو المستقبل، وابنِ قصة مع صفّك ثم اكتب نهايتها.',
 's5': 'سباق عبر الأزمنة الاثني عشر ضد الوقت، ثم نقاش كبير تدافع فيه عن رأيك.',
 'fin': 'أحسنت! أصبحت الأزمنة الاثنا عشر لك.',
}
AI = {  # activity instructions (one voiced line each)
 's1a': ['A', "Choose a time, then choose how you see the action. I'll explain the tense, Mr. Adam will give you an example, and then it's your turn to say it."],
 's1b': ['B', 'Read the time clue and choose the right tense. Listen to the model sentence, then write it. Every word counts!'],
 's2a': ['A', 'Listen carefully. Which tense do you hear? Tap it, type the verb you heard, and then say the sentence just like us.'],
 's2b': ['B', 'These sentences come from real learners, and each one has a mistake. Listen, tap the wrong part, then say the correct sentence.'],
 's3a': ['B', 'Choose a question. Listen to our answer first and notice the tenses. Then take thirty seconds to plan, and answer in your own words.'],
 's3b': ['A', 'Now write your answer. Your tenses light up as you type. When you finish, read it aloud, nice and smoothly.'],
 's4a': ['A', 'Listen to how the story begins. Then spin the machine. It gives you a tense and an idea. Add one or two sentences to the story.'],
 's4b': ['B', 'Now write the ending of the story, using the four tenses of your world. Then enjoy the premiere!'],
 's5a': ['B', 'Twelve tenses, twelve clues, one clock. Listen to the tense, read the clue, and say a full sentence before time runs out. Ready?'],
 's5b': ['A', 'Spin a big question and plan for thirty seconds. Then speak for one minute and light up the board. Watch out for surprise tenses! Finally, write your opinion.'],
}
TX = {
 'ps': 'The present simple. We use it for habits, routines, and facts that are always true.',
 'pc': 'The present continuous. We use it for actions happening now, or around now, these days.',
 'pp': 'The present perfect. We use it for life experiences, and for past actions with a result now.',
 'ppc': 'The present perfect continuous. We use it for an action that started in the past and is still going on. It tells us how long.',
 'as': 'The past simple. We use it for a finished action at a finished time in the past.',
 'ac': 'The past continuous. We use it for an action in progress at a moment in the past, often interrupted by another action.',
 'ap': "The past perfect. We use it for the earlier of two past actions. It's the past before the past.",
 'apc': 'The past perfect continuous. We use it for how long an action had been going on before another moment in the past.',
 'fs': 'The future simple. We use will for predictions, promises, and quick decisions.',
 'fc': 'The future continuous. We use it for an action that will be in progress at a moment in the future.',
 'fp': 'The future perfect. We use it for an action that will be finished before a moment in the future.',
 'fpc': 'The future perfect continuous. We use it for how long an action will have been going on at a moment in the future.',
}
# Clue -> Tense -> Write (sentences differ from the Discover examples)
SHIFT = [
 ['ps', 'the shop / open at nine', 'every day', 'The shop opens at nine every day.'],
 ['pc', 'my brother / learn to drive', 'these days', 'These days, my brother is learning to drive.'],
 ['pp', 'I / never / lie to my best friend', 'never (in my life)', "I've never lied to my best friend."],
 ['ppc', 'we / wait for the bus', 'for twenty minutes (and still waiting)', "We've been waiting for the bus for twenty minutes."],
 ['as', 'I / make a big decision', 'last year', 'I made a big decision last year.'],
 ['ac', 'I / cook dinner', '… when the lights went out', 'I was cooking dinner when the lights went out.'],
 ['ap', 'the film / already / start', '… by the time we arrived', 'The film had already started by the time we arrived.'],
 ['apc', 'she / pretend to be happy', 'for months, before she told the truth', 'She had been pretending to be happy for months before she told the truth.'],
 ['fs', 'I / tell you the truth', 'I promise…', "I promise I'll tell you the truth."],
 ['fc', 'we / take our final exam', 'at ten o\'clock tomorrow', "At ten o'clock tomorrow, we'll be taking our final exam."],
 ['fp', 'the team / finish the project', 'by Friday', 'The team will have finished the project by Friday.'],
 ['fpc', 'she / teach at this school', 'by next year, for ten years', "By next year, she'll have been teaching at this school for ten years."],
]
# Detective: [tense, sentence, gap phrase (exactly as in the sentence), clue, accepted alternatives]
DETECT = [
 ['ps', 'My brother never tells lies, not even small ones.', 'never tells', 'never (a habit)', []],
 ['pc', 'Right now, millions of people are pretending to be happy online.', 'are pretending', 'Right now', []],
 ['pp', "I've never told anyone my biggest secret.", "I've never told", 'never (in my life)', []],
 ['ppc', "I've been trying to break this habit for months.", "I've been trying", 'for months', []],
 ['as', 'Last night, I dreamed about a different version of myself.', 'dreamed', 'Last night', ['dreamt']],
 ['ac', 'At midnight, I was still scrolling through my phone.', 'was still scrolling', 'At midnight', []],
 ['ap', 'I had never felt so free before that day.', 'had never felt', 'before that day', []],
 ['apc', 'She had been feeling lonely for a long time before she moved here.', 'had been feeling', 'for a long time before…', []],
 ['fs', "Don't worry, I'll keep your secret.", "I'll keep", 'a promise', []],
 ['fc', "This time tomorrow, I'll be flying to Istanbul.", "I'll be flying", 'This time tomorrow', []],
 ['fp', "By next summer, I'll have saved enough money to travel.", "I'll have saved", 'By next summer', []],
 ['fpc', "By the end of the year, I'll have been living here for a decade.", "I'll have been living", 'By… for…', []],
]
ERRORS = [e for i, e in enumerate(d1.ERRORS) if i in (0, 1, 2, 3, 4, 5, 6, 8, 10, 11)]
MIRROR = d1.MIRROR
MROLE = ['A', 'B', 'A', 'B', 'A', 'B']
WORLDS = d1.WORLDS
WROLE = {'past': 'B', 'present': 'A', 'future': 'B'}
ARENA = [
 ['What if…?', '#7C5CFF', ['What if life is actually a simulation? Would you want to know?', 'What if you could erase one memory? What would you choose?',
                           'What if you could become invisible for a day? What would you do first?', "What if you could read people's minds? Would you use that power?",
                           'What if you could live forever? Would it be a gift or a curse?', 'What if you met another version of yourself? What would you ask?']],
 ['Would you…?', '#FF5A5F', ["Would you lie to protect someone's feelings?", 'Would you choose happiness over success?']],
 ['Discuss & defend', '#0FB5A6', ['Is being too honest a good or a bad thing?', "Is privacy really dead in today's world?", 'Does fear help people grow, or hold them back?']],
 ['Real life', '#C2410C', ['Your friend asks you to lie for them. What do you say?']],
]
JUMP = d1.JUMP
REACT = {'ok': [['A', 'Yes! Spot on!'], ['B', 'Perfect timing!'], ['A', 'Beautiful. Well done!'], ['B', "That's exactly right!"], ['A', 'Excellent, keep going!'], ['B', 'Great job!']],
         'no': [['B', 'Not quite. Listen again.'], ['A', 'Close! Check the time clue.'], ['B', 'Hmm, think about the tense.'], ['A', 'Almost! Look at the model.']]}
MISC = {'wok0': ['A', 'Perfect writing!'], 'wno0': ['B', 'Almost! Check the red words.'], 'tleft': ['A', 'Ten seconds left!'],
        'tup': ['B', "Time's up! Great effort."], 'go': ['A', 'Three, two, one… go!'], 'gold': ['B', 'Eight tenses! That is gold!']}


def clips():
    c = {}
    for k, dd in DIAL.items():
        for j, (r, t) in enumerate(dd): c[f'{k}_{j}'] = (r, t)
    for k, (r, t) in AI.items(): c['ai_' + k] = (r, t)
    for k in ('ok', 'no'):
        for j, (r, t) in enumerate(REACT[k]): c[f'{k}{j}'] = (r, t)
    for code in ORDER:
        c['tn_' + code] = ('A', T[code][0] + '.')
        c['tx_' + code] = ('A', TX[code])
        c['te_' + code] = ('B', T[code][5])
    for i, s in enumerate(SHIFT): c[f'sh{i}'] = ('B' if i % 2 == 0 else 'A', s[3])
    for i, s in enumerate(DETECT): c[f'dt{i}'] = ('A' if i % 2 == 0 else 'B', s[1])
    for i, e in enumerate(ERRORS):
        c[f'er{i}'] = ('B', e[0]); c[f'ef{i}'] = ('A', e[2][0])
    for i, m in enumerate(MIRROR):
        c[f'mq{i}'] = ('B' if MROLE[i] == 'A' else 'A', m[0].replace('"', ''))
        c[f'ma{i}'] = (MROLE[i], m[3])
    for w in WORLDS:
        c['wq_' + w['id']] = ('A' if WROLE[w['id']] == 'B' else 'B', w['q'])
        c['wm_' + w['id']] = (WROLE[w['id']], w['model'])
    for gi, g in enumerate(ARENA):
        for qi, q in enumerate(g[2]): c[f'aq{gi}_{qi}'] = ('A' if (gi + qi) % 2 == 0 else 'B', q)
    for i, s in enumerate(JUMP): c[f'jp{i}'] = ('B' if i % 2 else 'A', s[2])
    for k, (r, t) in MISC.items(): c[k] = (r, t)
    return c


KEYS = ['HOSTS', 'TIMES', 'ASPECTS', 'T', 'ORDER', 'STOPS', 'DIAL', 'DIAL_AR', 'AI', 'SHIFT', 'DETECT', 'ERRORS', 'MIRROR', 'WORLDS', 'ARENA', 'JUMP', 'REACT', 'PRINTS', 'FRAMES', 'STARTERS']

if __name__ == '__main__':
    c = clips(); w = sum(len(t.split()) for r, t in c.values())
    print(len(c), 'clips', w, 'words', round(w / 2.5 / 60, 1), 'min per accent')
    for e in ERRORS: print(e[0])
