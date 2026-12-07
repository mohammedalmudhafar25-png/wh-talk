# Lesson 15 · What If…? The 12-Tense Time Machine · B2+ · Level 4
# Content source: Mohammed's "15 - What If games grammar game" (speaking questions), built into a 12-tenses speaking lesson.
# Voice roles: A = Zoe (host), B = Kai (host), C = female model voice, D = male model voice

HOSTS = {'A': 'Zoe', 'B': 'Kai'}

# grid order: rows = time (past, present, future), cols = aspect
TIMES = [['a', 'Past', 'الماضي'], ['p', 'Present', 'الحاضر'], ['f', 'Future', 'المستقبل']]
ASPECTS = [
    ['s', 'Simple', 'the whole action: a fact, a habit, a complete event', 'الحدث كاملًا: حقيقة أو عادة أو حدث مكتمل'],
    ['c', 'Continuous', 'in the middle of the action at a moment', 'في منتصف الحدث عند لحظة معيّنة'],
    ['p', 'Perfect', 'finished before a point, and connected to it', 'اكتمل قبل نقطة زمنية ومرتبط بها'],
    ['pc', 'Perfect Continuous', 'how long, up to a point', 'مدة الحدث حتى نقطة زمنية'],
]

# code: [name, arabic name, formula, use, signal words, ex1, ex2, arabic note]
T = {
 'ps':  ['Present Simple', 'المضارع البسيط', 'V1 / V1+s · do/does + V1', 'facts, habits, routines, states',
         ['always', 'usually', 'every day', 'never', 'often'],
         'I check my phone the moment I wake up.', "She doesn't trust people easily.",
         'للحقائق والعادات والروتين. مع he/she/it نضيف s.'],
 'pc':  ['Present Continuous', 'المضارع المستمر', 'am/is/are + V-ing', 'happening now, or around now; temporary',
         ['now', 'right now', 'at the moment', 'these days', 'Look!'],
         "These days, I'm trying to be more honest with myself.", 'Look! Everyone is staring at their screens.',
         'لحدث يجري الآن أو في هذه الفترة المؤقتة.'],
 'pp':  ['Present Perfect', 'المضارع التام', 'have/has + V3', 'past action with a result or link to now; experience',
         ['ever', 'never', 'already', 'yet', 'just', 'since', 'so far'],
         "I've changed a lot since school.", 'Have you ever wished you were invisible?',
         'حدث في الماضي وأثره أو صلته مستمرة حتى الآن، أو تجربة في الحياة.'],
 'ppc': ['Present Perfect Continuous', 'المضارع التام المستمر', 'have/has + been + V-ing', 'how long an action has continued up to now',
         ['for', 'since', 'all day', 'lately', 'how long'],
         "I've been thinking about this question all week.", "She's been working on her confidence since January.",
         'للمدة: حدث بدأ في الماضي وما زال مستمرًا حتى الآن.'],
 'as':  ['Past Simple', 'الماضي البسيط', 'V2 · did + V1', 'a finished action at a finished time',
         ['yesterday', 'last night', 'ago', 'in 2020', 'when I was a child'],
         'Five years ago, I wanted a completely different life.', 'Did you tell her the truth yesterday?',
         'حدث انتهى في وقت منتهٍ في الماضي.'],
 'ac':  ['Past Continuous', 'الماضي المستمر', 'was/were + V-ing', 'in progress at a past moment; background of a story',
         ['while', 'when', 'at midnight', 'at that moment', 'all evening'],
         'I was walking home when I heard a strange voice.', 'At midnight, we were still talking about free will.',
         'حدث كان مستمرًا في لحظة في الماضي، وخلفية للقصة.'],
 'ap':  ['Past Perfect', 'الماضي التام', 'had + V3', 'the earlier past: before another past point',
         ['before', 'by the time', 'already', 'never… before', 'when… already'],
         'When I woke up, the dream had already disappeared.', 'I had never felt so free before that day.',
         'الماضي الأسبق: حدث وقع قبل حدث آخر في الماضي.'],
 'apc': ['Past Perfect Continuous', 'الماضي التام المستمر', 'had + been + V-ing', 'how long an action continued up to a past point',
         ['for', 'since', 'how long', 'all day', 'before'],
         'He had been pretending to be someone else for years before anyone noticed.', 'We had been waiting for an hour when the bus finally came.',
         'مدة حدث استمر حتى نقطة في الماضي.'],
 'fs':  ['Future Simple', 'المستقبل البسيط', 'will + V1 (also: be going to + V1)', 'predictions, promises, quick decisions',
         ['tomorrow', 'next year', 'one day', 'I think', 'I promise'],
         "I'll tell you the truth, even if it hurts.", 'I think machines will read our minds one day.',
         'للتنبؤ والوعد والقرار السريع.'],
 'fc':  ['Future Continuous', 'المستقبل المستمر', 'will + be + V-ing', 'in progress at a future moment',
         ['this time tomorrow', 'this time next year', 'at nine tonight', 'in ten years'],
         "This time next year, I'll be living in a different city.", "Don't call at nine. I'll be studying.",
         'حدث سيكون مستمرًا في لحظة محددة في المستقبل.'],
 'fp':  ['Future Perfect', 'المستقبل التام', 'will + have + V3', 'finished before a future point',
         ['by 2030', 'by the time', 'by then', 'by next summer'],
         "By 2035, I'll have finished my degree.", "By the time you arrive, we'll have eaten everything.",
         'حدث سيكتمل قبل نقطة زمنية في المستقبل.'],
 'fpc': ['Future Perfect Continuous', 'المستقبل التام المستمر', 'will + have + been + V-ing', 'how long an action will have continued at a future point',
         ['by June… for', 'by then… for', 'for ten years', 'next month… for'],
         "By June, I'll have been studying English for three years.", "Next month, they'll have been working here for a decade.",
         'مدة حدث سيستمر حتى نقطة في المستقبل.'],
}
ORDER = ['as', 'ac', 'ap', 'apc', 'ps', 'pc', 'pp', 'ppc', 'fs', 'fc', 'fp', 'fpc']

# Tense Builder: subject, verb forms [V1, V1s, V2, V3, ing], object
BUILD = [
    ['I', ['work', 'work', 'worked', 'worked', 'working'], 'here'],
    ['She', ['learn', 'learns', 'learned', 'learned', 'learning'], 'English'],
    ['They', ['talk', 'talk', 'talked', 'talked', 'talking'], 'about the future'],
]


def build_sentence(i, code):
    subj, v, obj = BUILD[i]
    t, a = code[0], code[1:]
    perf = a in ('p', 'pc')
    cont = a in ('c', 'pc')
    third = subj in ('She', 'He', 'It')
    plural = subj in ('They', 'We', 'You')
    w = []
    if perf:
        w.append({'a': 'had', 'p': 'has' if third else 'have', 'f': 'will have'}[t])
        w.append('been ' + v[4] if cont else v[3])
    elif cont:
        be = {'a': 'were' if plural else 'was', 'p': 'am' if subj == 'I' else ('are' if plural else 'is'), 'f': 'will be'}[t]
        w += [be, v[4]]
    else:
        w.append({'a': v[2], 'p': v[1] if third else v[0], 'f': 'will ' + v[0]}[t])
    return ' '.join([subj] + w + [obj]) + '.'


# Stop 2 · Time Detective: [tense, sentence, verb phrase to highlight, clue word]
DETECT = [
    ['pp',  "I've never told anyone my biggest secret.", "'ve never told", 'never'],
    ['ac',  'At midnight, I was still scrolling through my phone.', 'was still scrolling', 'At midnight'],
    ['fpc', "By the end of the year, I'll have been living here for a decade.", "'ll have been living", 'By… for'],
    ['ps',  'My brother never tells lies, not even small ones.', 'tells', 'never'],
    ['ap',  'I had never felt so free before that day.', 'had never felt', 'before that day'],
    ['fc',  "This time tomorrow, I'll be flying to Istanbul.", "'ll be flying", 'This time tomorrow'],
    ['ppc', "I've been trying to break this habit for months.", "'ve been trying", 'for months'],
    ['as',  'Last night, I dreamed about a different version of myself.', 'dreamed', 'Last night'],
    ['pc',  'Right now, millions of people are pretending to be happy online.', 'are pretending', 'Right now'],
    ['fp',  "By next summer, I'll have saved enough money to travel.", "'ll have saved", 'By next summer'],
    ['apc', 'She had been feeling lonely for a long time before she moved here.', 'had been feeling', 'for a long time before…'],
    ['fs',  "Don't worry, I'll keep your secret.", "'ll keep", "I'll (a promise)"],
    ['ac',  'What were you doing at midnight?', 'were… doing', 'at midnight'],
    ['pp',  'Has your phone ever surprised you?', 'Has… ever surprised', 'ever'],
    ['ps',  'Do you really control your habits?', 'Do… control', 'Do… (a habit)'],
    ['as',  'I lost my keys two days ago.', 'lost', 'two days ago'],
    ['fp',  'By 2050, scientists will have solved this mystery.', 'will have solved', 'By 2050'],
]

# Stop 3 · Tense Shifter: [tense, idea, clue, model]
SHIFT = [
    ['ps',  'I / check my phone', 'every morning', 'I check my phone every morning.'],
    ['pc',  'I / try to be more honest', 'these days', "These days, I'm trying to be more honest."],
    ['pp',  'I / never / lie to my best friend', 'never (in my life)', "I've never lied to my best friend."],
    ['ppc', 'I / think about my future', 'all week', "I've been thinking about my future all week."],
    ['as',  'I / make a big decision', 'last year', 'I made a big decision last year.'],
    ['ac',  'I / walk home', '… when I heard a strange voice', 'I was walking home when I heard a strange voice.'],
    ['ap',  'the film / already / start', '… by the time we arrived', 'The film had already started by the time we arrived.'],
    ['apc', 'she / pretend to be happy', 'for months, before she told the truth', 'She had been pretending to be happy for months before she told the truth.'],
    ['fs',  'I / tell you the truth', 'I promise…', "I promise I'll tell you the truth."],
    ['fc',  'I / live in another city', 'this time next year', "This time next year, I'll be living in another city."],
    ['fp',  'I / finish my degree', 'by 2030', "By 2030, I'll have finished my degree."],
    ['fpc', 'I / study English', 'by June, for three years', "By June, I'll have been studying English for three years."],
]
# Time Jump: one idea through 12 tenses: [tense, clue, model]
JUMP_IDEA = 'I / ask myself big questions'
JUMP = [
    ['ps',  'every day', 'I ask myself big questions every day.'],
    ['pc',  'right now', "I'm asking myself big questions right now."],
    ['pp',  'many times', "I've asked myself big questions many times."],
    ['ppc', 'all morning', "I've been asking myself big questions all morning."],
    ['as',  'yesterday', 'I asked myself big questions yesterday.'],
    ['ac',  '… when you called', 'I was asking myself big questions when you called.'],
    ['ap',  '… before I met you', 'I had asked myself big questions before I met you.'],
    ['apc', 'for hours, before I fell asleep', 'I had been asking myself big questions for hours before I fell asleep.'],
    ['fs',  'tomorrow', "I'll ask myself big questions tomorrow."],
    ['fc',  'this time tomorrow', "This time tomorrow, I'll be asking myself big questions."],
    ['fp',  'by the end of this lesson', "By the end of this lesson, I'll have asked myself ten big questions."],
    ['fpc', 'by nine o\'clock, for an hour', "By nine o'clock, I'll have been asking myself big questions for an hour."],
]

# Stop 4 · Error Clinic: [wrong, mistake part, [right answers], target tenses, why, why_ar]
ERRORS = [
    ['I am living in Basra since I was born.', 'am living', ['I have been living in Basra since I was born.', 'I have lived in Basra since I was born.'], ['ppc', 'pp'],
     'With "since", connect the past to now: present perfect (continuous).', 'مع since نستخدم المضارع التام (المستمر): الحدث بدأ في الماضي ومستمر حتى الآن.'],
    ['I have seen that film last week.', 'have seen', ['I saw that film last week.'], ['as'],
     '"Last week" is a finished time, so use the past simple.', 'مع زمن منتهٍ مثل last week نستخدم الماضي البسيط وليس المضارع التام.'],
    ['By the time I arrived, the class already started.', 'already started', ['By the time I arrived, the class had already started.', 'By the time I arrived, the class had started already.', 'By the time I arrived, the class had already begun.'], ['ap'],
     'The class started before I arrived: the earlier past needs the past perfect.', 'الحدث الأسبق في الماضي يأخذ الماضي التام: had + V3.'],
    ['I will call you when I will finish.', 'will finish', ['I will call you when I finish.', 'I will call you as soon as I finish.', 'I will call you once I finish.', 'I will call you when I have finished.'], ['fs'],
     'After "when" about the future, use the present simple, not "will".', 'بعد when عن المستقبل نستخدم المضارع البسيط وليس will.'],
    ['She is knowing the answer.', 'is knowing', ['She knows the answer.'], ['ps'],
     '"Know" is a state verb, so it does not take -ing.', 'أفعال الحالة مثل know لا تأتي عادةً بصيغة ing.'],
    ['How long do you know him?', 'do you know', ['How long have you known him?'], ['pp'],
     '"How long" up to now needs the present perfect.', 'السؤال عن المدة حتى الآن بـ How long يحتاج المضارع التام.'],
    ['I was study when you called.', 'was study', ['I was studying when you called.'], ['ac'],
     'Past continuous = was/were + verb-ing.', 'الماضي المستمر = was/were + الفعل مع ing.'],
    ['This time tomorrow, I will lie on the beach.', 'will lie', ['This time tomorrow, I will be lying on the beach.'], ['fc'],
     '"Will lie" is grammatical, but "this time tomorrow" means in progress at that moment: will be + verb-ing.', 'will lie صحيحة نحويًا، لكن This time tomorrow تعني حدثًا مستمرًا في تلك اللحظة، فنستخدم will be + ing.'],
    ['By the time you arrive, I will finish cooking.', 'will finish', ['By the time you arrive, I will have finished cooking.'], ['fp'],
     '"By the time…" in the future means finished before that point: will have + V3.', 'By the time مع المستقبل تعني أن الحدث سيكتمل قبل تلك النقطة: will have + V3.'],
    ['I was cooking when the phone has rung.', 'has rung', ['I was cooking when the phone rang.'], ['as', 'ac'],
     'The short action that interrupts a longer past action is in the past simple.', 'الحدث القصير الذي قاطع حدثًا أطول في الماضي يأتي بالماضي البسيط.'],
    ['I have been waiting here since two hours.', 'since', ['I have been waiting here for two hours.'], ['ppc'],
     'Use "for" with a length of time and "since" with a starting point.', 'نستخدم for مع مقدار المدة، وsince مع نقطة البداية.'],
    ['By next June, I will be working here for five years.', 'will be working', ['By next June, I will have been working here for five years.'], ['fpc'],
     '"By + future point" with "for + duration" needs the future perfect continuous: will have been + verb-ing.', 'By مع نقطة مستقبلية وfor مع مدة يحتاجان المستقبل التام المستمر: will have been + ing.'],
    ["I didn't went to the party.", 'went', ["I didn't go to the party."], ['as'],
     'After "didn\'t", use the base verb.', "بعد didn't نستخدم الفعل في صيغته الأساسية."],
    ['By the time she called, I had been finished my work.', 'been', ['By the time she called, I had finished my work.'], ['ap'],
     'A finished action before a past point: had + V3, with no "been".', 'حدث مكتمل قبل نقطة في الماضي: had + V3 بدون been.'],
]

# Stop 5 · The Mirror: [question, targets, starters, model answer, role]
# v2 step paths (icon, label, skill) and step voice lines
STEPS = {
    'm1': [['ear', 'The secret', 'LISTEN'], ['grid', '12 cards', 'LISTEN'], ['blocks', 'Build it', 'LEARN'], ['mic', 'Say them', 'SPEAK'], ['pen', 'Dictation', 'WRITE']],
    'm2': [['bulb', 'Fingerprints', 'LEARN'], ['ear', 'Solve cases', 'LISTEN · SPEAK · WRITE'], ['trophy', 'Report', 'REVIEW']],
    'm3': [['bulb', 'Clue lab', 'LEARN'], ['mic', 'Shift it', 'SPEAK'], ['pen', 'Write it', 'WRITE'], ['clock', 'Time Jump', 'CHALLENGE']],
    'm4': [['ear', 'Diagnose', 'LISTEN'], ['mic', 'Cure it', 'SPEAK'], ['pen', 'Prescription', 'WRITE']],
    'm5': [['ear', 'Listen', 'LISTEN'], ['bulb', 'Plan', 'THINK'], ['mic', 'Speak', 'SPEAK'], ['pen', 'Write', 'WRITE']],
    'm6': [['ear', 'The story', 'LISTEN'], ['dice', 'Tell it', 'SPEAK'], ['pen', 'The ending', 'WRITE']],
    'm7': [['dice', 'Question', 'LISTEN'], ['bulb', 'Plan', 'THINK'], ['mic', 'Debate', 'SPEAK'], ['pen', 'Write', 'WRITE']],
}
SP = {
    'm1': [['A', 'Step one. Choose a time, then choose how you see the action, and watch the tense appear.'], ['B', 'Step two. Open the twelve cards and listen to every example.'], ['A', 'Step three. Build the tenses yourself, block by block. Remember: the first verb shows the time!'], ['B', 'Step four. Your turn to speak! Say one example for every tense.'], ['A', 'Step five. Dictation time! Listen carefully and write exactly what you hear.']],
    'm2': [['B', 'Step one. Every tense leaves fingerprints: the helper verbs. Listen for them!'], ['A', 'Step two. Solve the cases: catch the tense, echo the sentence, then write it.'], ['B', "Case closed! Here's your detective report."]],
    'm3': [['A', 'Step one. Time clues tell you which tense to use. Match each clue to its tense.'], ['B', 'Step two. Shift it! Say the full sentence in the right tense.'], ['A', 'Step three. Now write it. Every word, every ending.'], ['B', 'Final step: Time Jump! Twelve tenses against the clock. Ready?']],
    'm4': [['A', "Step one. Listen to the patient and find what's wrong."], ['B', 'Step two. Say the healthy sentence out loud.'], ['A', 'Step three. Write the prescription: the correct sentence.']],
    'm5': [['B', 'Step one. Listen to the question, then hear how a friend answers it.'], ['A', 'Step two. Plan your answer. Pick your starters and think for thirty seconds.'], ['B', 'Step three. Speak! Try to light up all four target tenses.'], ['A', 'Step four. Write your answer. The coach checks your tenses as you type.']],
    'm6': [['A', 'Step one. Listen to how the story begins, and notice the tenses.'], ['B', 'Step two. Spin the machine and add your lines to the story.'], ['A', 'Step three. Write the ending of the story in four sentences.']],
    'm7': [['B', 'Step one. Spin a big question and listen carefully.'], ['A', 'Step two. Plan for thirty seconds. Choose your time frames.'], ['B', 'Step three. Speak and defend your opinion. Light up the board!'], ['A', 'Step four. Now write your opinion. Every tense you type lights up too.']],
}
# Detective fingerprints: the helper-verb pattern you hear, and contractions
PRINTS = {'ps': 'V1 / V1-s · do/does', 'pc': "am/is/are + -ing · I'm, she's", 'pp': "have/has + V3 · I've, she's", 'ppc': "have/has been + -ing · I've been",
          'as': 'V2 (-ed) · did', 'ac': 'was/were + -ing', 'ap': "had + V3 · I'd (had)", 'apc': "had been + -ing · I'd been",
          'fs': "will + V1 · I'll", 'fc': "will be + -ing · I'll be", 'fp': "will have + V3 · I'll have", 'fpc': "will have been + -ing · I'll have been"}
# Arena plan frames
FRAMES = [['a', ['When I was younger, I believed…', 'Before I…, I had never…']], ['p', ["These days, I'm…", "Lately, I've been…"]], ['f', ["In ten years, we'll be…", "By 2040, we'll have…"]]]

MIRROR = [
    ['Are you still the same person you were five years ago?', ['as', 'pp', 'ppc', 'ps'],
     ['Five years ago, I was…', "Since then, I've…", "Lately, I've been…", 'Now I…'],
     "Honestly, no. Five years ago, I was shy, and I hated speaking in public. Since then, I've changed a lot. Lately, I've been working on my confidence, and now I enjoy meeting new people.", 'C'],
    ['Are your habits controlling your life, or are you in control?', ['ps', 'pc', 'pp', 'ppc'],
     ['Every day, I…', "At the moment, I'm trying to…", "I've already…", "For a month, I've been…"],
     "I think my habits control me a little. Every morning, I check my phone before I even get up. At the moment, I'm trying to stop that. I've already deleted two apps, and for a month, I've been reading before bed instead.", 'D'],
    ['What kind of habits have shaped who you are today?', ['pp', 'as', 'ac', 'ap'],
     ['… has shaped who I am.', 'When I was growing up, I…', 'I was …ing when I realized…', 'Before I turned eighteen, I had…'],
     'Reading has shaped who I am today. When I was growing up, my father read to me every night. I was reading a novel when I realized I wanted to become a teacher. Before I turned eighteen, I had read over a hundred books.', 'C'],
    ['Are you honest with yourself when you talk to yourself?', ['ps', 'pc', 'as', 'pp'],
     ['I usually tell myself…', "This year, I'm learning to…", 'Last month, I…', "I've … ever since."],
     "Not always. I usually tell myself that everything is fine. But this year, I'm learning to be more honest. Last month, I admitted a mistake to myself, and I've felt lighter ever since.", 'D'],
    ['How do you want to be remembered?', ['fs', 'fc', 'fp', 'fpc'],
     ['People will remember me as…', "In twenty years, I'll be…", "By then, I'll have…", "By 2050, I'll have been … for…"],
     "I hope people will remember me as someone kind. In twenty years, I'll be teaching young people. By then, I'll have helped thousands of students. And by 2050, I'll have been working with young people for almost thirty years.", 'C'],
    ['Are you trying to be "normal", or something different?', ['pc', 'as', 'ps', 'fs'],
     ["I'm trying to…", 'In school, I…', 'Now I…', "I'm sure I'll…"],
     "I'm trying to be myself, not normal. In school, I copied my friends all the time. Now I wear what I like, and I say what I think. I'm sure I'll keep growing in my own way.", 'D'],
]

# Stop 6 · What If Story Machine: three worlds
WORLDS = [
    {'id': 'past', 't': 'a', 'name': 'Body Swap', 'q': "What if you woke up in someone else's body yesterday?",
     'model': "Yesterday, I woke up in my grandfather's body. I was lying in his old bed, and the radio was playing. I had never felt so tired! He had been working in the garden all week, and now I knew why his back hurt.",
     'prompts': ['the moment you opened your eyes', 'what was happening around you', 'what this person had done the night before',
                 'how long this person had been living this life', 'the first person you met', 'what you were wearing',
                 'a secret you discovered', 'how the day ended'],
     'ar': 'العالم الماضي: احكِ القصة بأزمنة الماضي الأربعة.'},
    {'id': 'present', 't': 'p', 'name': 'Invisible Live', 'q': 'Imagine you are invisible right now. What is happening around you?',
     'model': "Hi, it's me, and I'm invisible right now! I'm standing in the middle of the market. People usually notice me, but today, nobody does. I've just taken a free falafel… just kidding, I've paid for it! And I've been following a cat for ten minutes.",
     'prompts': ['where you are right now', 'what people around you are doing', 'what you usually do on a normal day',
                 "something you've just seen", "how long you've been invisible", "a secret you've just heard",
                 'what you never do when people can see you', 'how you feel at this moment'],
     'ar': 'العالم الحاضر: تكلّم كمراسل مباشر بأزمنة الحاضر الأربعة.'},
    {'id': 'future', 't': 'f', 'name': 'Future Me', 'q': 'What if you met yourself from the year 2040?',
     'model': "Hi, I'm you, from 2040. Don't panic! Tomorrow, you'll make an important decision. This time next year, you'll be living abroad. By 2030, you'll have learned three languages. And by 2040, you'll have been teaching for fifteen years.",
     'prompts': ["tomorrow's big decision", "where you'll be living next year", "what you'll have achieved by 2040",
                 "how long you'll have been doing your job", 'a problem the world will face', "what you'll be doing on a normal Friday",
                 'a promise to your younger self', "the person you'll be with"],
     'ar': 'العالم المستقبل: تكلّم عن مستقبلك بأزمنة المستقبل الأربعة.'},
]
STARTERS = {
    'ps': 'I usually… / People always…', 'pc': "Right now, I'm… / People are…", 'pp': "I've just… / I've never…", 'ppc': "I've been …ing for…",
    'as': 'I opened… / I saw…', 'ac': 'I was …ing when… / People were…', 'ap': 'He had already… / I had never…', 'apc': 'She had been …ing for…',
    'fs': "You'll… / The world will…", 'fc': "You'll be …ing…", 'fp': "By 2040, you'll have…", 'fpc': "By then, you'll have been …ing for…",
}

# Stop 7 · Tense Arena: the source questions (Mohammed's doc), by category
ARENA = [
    ['What if…?', '#7C5CFF', [
        'What if life is actually a simulation? Would you want to know?',
        'What if you could erase one memory? What would you choose?',
        'What if you woke up in someone else’s body tomorrow?',
        'What if you could become invisible for a day? What would you do first?',
        'What if you could read people’s minds? Would you use that power?',
        'What if you could live forever? Would it be a gift or a curse?',
        'What if you met another version of yourself? What would you ask them?',
        'What if your phone knew everything about you? Would that scare you?',
        'What if free will is just an illusion? Does anything really matter?']],
    ['Would you…?', '#FF5A5F', [
        'Would you lie to protect someone’s feelings?',
        'Would you break the law to help a close friend?',
        'Would you always tell the truth, even if it hurts people?',
        'Would you pretend to be someone else to fit in?',
        'Would you choose happiness over success?',
        'Would you rather regret something you did or something you didn’t do?']],
    ['Are you…?', '#0FB5A6', [
        'Are you still the same person you were five years ago?',
        'Are your habits controlling your life, or are you in control?',
        'Are you honest with yourself when you talk to yourself?',
        'Are you trying to be “normal”, or something different?']],
    ['Discuss & defend', '#E0A100', [
        'Is being too honest a good or a bad thing?',
        'Is privacy really dead in today’s world?',
        'Do small things really have a big impact on your mood?',
        'Does fear help people grow, or hold them back?',
        'Is being “normal” useless in today’s society?']],
    ['Choose & explain', '#1E2A5A', [
        'How do you want to be remembered?',
        'What matters more in life: happiness or success?',
        'Which is worse: regret from action, or from inaction?',
        'What kind of habits have shaped who you are today?']],
    ['Real-life role-play', '#C2410C', [
        'Your friend asks you to lie for them. What do you say?',
        'You discover a way to erase painful memories. Do you tell others?',
        'You realize someone is pretending to fit in. Do you confront them?',
        'You accidentally hear someone’s thoughts. What do you do next?']],
]

# Host dialogues (intros)
DIAL = {
    'hub': [['A', "Hey everyone, welcome to Lesson fifteen! I'm Zoe."],
            ['B', "And I'm Kai. Today, we're building a time machine… out of grammar!"],
            ['A', "Twelve tenses sound scary, right? Here's the secret: you only need two questions. When? And how do you see the action?"],
            ['B', "Seven stops. You'll listen, speak, fix, tell stories and debate. Ready? Let's start with the Time Map!"]],
    'm1': [['B', 'Stop one: the Time Map!'],
           ['A', 'First, pick the time: past, present or future. Then pick how you see the action: the whole thing, the middle of it, finished before a point, or how long up to a point.'],
           ['B', 'Open all twelve cards and say every example. Then build tenses yourself, block by block!']],
    'm2': [['A', 'Stop two: Time Detective!'],
           ['B', "You'll hear a sentence, but you won't see it."],
           ['A', 'Catch the tense. Tap it on the map, or just say its name. Then repeat the sentence with natural rhythm!']],
    'm3': [['B', 'Stop three: the Tense Shifter!'],
           ['A', 'You get an idea and a time clue. Say the full sentence in the right tense.'],
           ['B', 'Then try Time Jump: one idea, twelve tenses, against the clock!']],
    'm4': [['A', 'Stop four: the Error Clinic. Our patients are sick sentences!'],
           ['B', 'Listen, find the mistake, and say the healthy sentence out loud.'],
           ['A', 'Every cure brings a heartbeat back. No pressure, doctor!']],
    'm5': [['B', 'This is the Mirror. Big questions, all about you.'],
           ['A', 'Answer out loud, and try to hit the four target tenses.'],
           ['B', 'Your coach is listening, and every tense you use lights up!']],
    'm6': [['A', 'Welcome to the What If Story Machine!'],
           ['B', 'Three worlds: the past, the present and the future.'],
           ['A', 'Each turn, the machine gives you a tense. Add a sentence to the story, alone or with your whole class!']],
    'm7': [['B', 'Final stop: the Tense Arena!'],
           ['A', 'Spin a big question, then speak and defend your opinion.'],
           ['B', "Every tense you use lights up the board. Can you light up eight? And watch out: we'll call out surprise tenses!"]],
    'fin': [['A', 'You did it! You traveled through all twelve tenses.'],
            ['B', "Past, present, future: they're all yours now. See you next lesson, time traveler!"]],
}
DIAL_AR = {
    'hub': 'السر: سؤالان فقط يصنعان 12 زمنًا: متى؟ (ماضٍ/حاضر/مستقبل) وكيف ترى الحدث؟ (كاملًا/مستمرًا/مكتملًا قبل نقطة/مدته حتى نقطة).',
    'm1': 'اختر الزمن ثم طريقة رؤية الحدث، افتح البطاقات الـ12 وانطق الأمثلة، ثم ركّب الأزمنة بنفسك.',
    'm2': 'استمع للجملة دون أن تراها، واختر زمنها أو قل اسمه بصوتك، ثم كرّرها.',
    'm3': 'لديك فكرة ودليل زمني: قل الجملة كاملة بالزمن الصحيح، ثم جرّب تحدّي القفز الزمني: فكرة واحدة عبر 12 زمنًا ضد الساعة.',
    'm4': 'استمع للجملة الخاطئة، اكتشف الخطأ، وقل الجملة الصحيحة بصوتك.',
    'm5': 'أجب بصوتك عن أسئلة شخصية، وحاول استخدام الأزمنة الأربعة المطلوبة.',
    'm6': 'ثلاثة عوالم: الماضي والحاضر والمستقبل. في كل دور تحصل على زمن وتضيف جملة للقصة.',
    'm7': 'اختر سؤالًا كبيرًا وتكلّم ودافع عن رأيك. كل زمن تستخدمه يضيء على اللوحة.',
}
REACT = {'ok': [['A', 'Yes! Spot on!'], ['B', 'Perfect timing!'], ['A', 'Nailed it!'], ['B', "That's exactly right!"], ['A', 'Brilliant, keep going!'], ['B', 'Time master!']],
         'no': [['B', 'Not quite. Listen again.'], ['A', 'Close! Check the time clue.'], ['B', 'Hmm, think about the tense.'], ['A', 'Almost! Look at the model.']]}
CALLS = {c: ('B' if i % 2 else 'A', 'Now, use the ' + T[c][0].lower() + '!') for i, c in enumerate(ORDER)}
MISC = {'wok0': ['A', 'Perfect writing!'], 'wok1': ['B', 'Spelled like a pro!'], 'wno0': ['B', 'Almost! Check the red words.'],
        'tleft': ['A', 'Ten seconds left!'], 'tup': ['B', "Time's up! Great effort."], 'go': ['A', 'Three, two, one… go!'],
        'gold': ['B', 'Eight tenses! That is gold, time traveler!']}


def clips():
    c = {}
    for k, d in DIAL.items():
        for j, (r, t) in enumerate(d):
            c[f'{k}_{j}'] = (r, t)
    for k in ('ok', 'no'):
        for j, (r, t) in enumerate(REACT[k]):
            c[f'{k}{j}'] = (r, t)
    for i, code in enumerate(ORDER):
        x = T[code]
        c['tn_' + code] = ('A', x[0] + '.')
        c['te_' + code + '_0'] = ('C', x[5])
        c['te_' + code + '_1'] = ('D', x[6])
        for b in range(len(BUILD)):
            c[f'b{b}_{code}'] = ('C' if b != 1 else 'D', build_sentence(b, code))
        c['call_' + code] = CALLS[code]
    for i, d in enumerate(DETECT):
        c[f'dt{i}'] = ('C' if i % 2 == 0 else 'D', d[1])
    for i, s in enumerate(SHIFT):
        c[f'sh{i}'] = ('D' if i % 2 == 0 else 'C', s[3])
    for i, s in enumerate(JUMP):
        c[f'jp{i}'] = ('B', s[2])
    for i, e in enumerate(ERRORS):
        c[f'er{i}'] = ('D', e[0])
        c[f'ef{i}'] = ('C', e[2][0])
    for i, m in enumerate(MIRROR):
        c[f'mq{i}'] = ('B', m[0].replace('"', ''))
        c[f'ma{i}'] = (m[4], m[3])
    for w in WORLDS:
        c['wq_' + w['id']] = ('A', w['q'])
        c['wm_' + w['id']] = ('B' if w['id'] != 'present' else 'A', w['model'])
    for gi, g in enumerate(ARENA):
        for qi, q in enumerate(g[2]):
            c[f'aq{gi}_{qi}'] = ('A' if (gi + qi) % 2 == 0 else 'B', q.replace('“', '').replace('”', '').replace('’', "'"))
    for k, d in SP.items():
        for j, (r, t) in enumerate(d):
            c[f'sp_{k}_{j}'] = (r, t)
    for k, (r, t) in MISC.items():
        c[k] = (r, t)
    return c


if __name__ == '__main__':
    cs = clips()
    print(len(cs), 'clips')
    for b in range(3):
        print([build_sentence(b, k) for k in ORDER])
