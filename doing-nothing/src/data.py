# Lesson 14 content — The Benefits of Doing Nothing (B2+, Level 4, Mixed Skills)
import json
LINES = json.load(open('/home/claude/l14/lines.json', encoding='utf-8'))

NARR = {
 "hub": "Welcome to Lesson fourteen: the benefits of doing nothing. The topic is relaxing, but today you will listen hard and speak a lot! Start with Watch and Catch, then work your way through the seven stops.",
 "m1": "Stop one: Watch and Catch. Play the video. It pauses at eight checkpoints. Answer each question out loud, or tap your answer. Want a real challenge? Turn the lights off and listen without the words.",
 "m2": "Stop two: the Word Hive. Listen to each meaning and say the word or phrase. Then reply to a real situation using it. Fill all twelve cells with honey.",
 "m3": "Stop three: the Shadow Booth. These are the real voices from the programme. Echo them, speak together with them in Ghost mode, then beat the clock in the Bee Challenge.",
 "m4": "Stop four: the Dub Studio. Choose a scene and a role, Beth or Neil. Say your lines when your turn comes, then enjoy your premiere.",
 "m5": "Stop five: Colony Whisper. Ants pass messages down the colony. Hear the message only once, say it, and pass the phone. Will the message survive to the end?",
 "m6": "Stop six: the Boredom Lab. Boredom is the mother of invention. Spin the machine, invent something new and pitch it. Then play ping pong debate: hear an opinion and fire back.",
 "m7": "Final stop: the Nothing Minute. First, do absolutely nothing for one minute. No phone, no talking. Just sit. Then tell me what happened in your mind.",
 "ok1": "Spot on!", "ok2": "Nicely caught!", "ok3": "That's it. Well done!",
 "no1": "Not quite. Listen again.", "no2": "Close! Here's the answer.",
 "inv": "What on earth would happen if we mixed these two things? Take twenty seconds to think. Then pitch your invention.",
 "dbi": "Listen to my opinion. Do you agree or disagree? Give a reason and an example. You have thirty seconds.",
 "dbr": "Now I'm hitting back. Listen, then answer me. Start with: I see your point, but.",
 "nm1": "Get comfortable. Relax your shoulders, put your phone down, and do nothing. I'll tell you when the minute is over.",
 "nm2": "Time's up. Welcome back! So, what happened in your mind? Did you feel bored, calm, or restless? Speak for about one minute.",
 "nmw": "Last thing. Write your own do-nothing rule for next week, using one phrase from today.",
 "fin": "Congratulations! You worked very hard on a lesson about doing nothing. Now, it really is time to sit down, close your eyes and kick back.",
 "dubgo": "Your turn!",
 "wh1": "Listen carefully. You will hear the message only once.",
 "wh2": "Pass the phone to the next ant.",
}
NARR_AR = {
 "hub": "مرحباً بك في الدرس ١٤: فوائد عدم فعل أي شيء. الموضوع عن الاسترخاء، لكنك اليوم ستستمع بتركيز وتتكلّم كثيراً! ابدأ بـ Watch & Catch ثم تابع المحطات السبع.",
 "m1": "شغّل الفيديو؛ سيتوقف عند ٨ نقاط. أجب بصوتك أو اضغط الجواب. للتحدي: أطفئ الأضواء واستمع بدون نص.",
 "m2": "استمع للمعنى وقل الكلمة أو العبارة، ثم ردّ على موقف حقيقي باستخدامها. املأ الخلايا الـ١٢ بالعسل.",
 "m3": "هذه هي الأصوات الحقيقية من البرنامج: ردّدها بعدهم، ثم تكلّم معهم في نفس الوقت (Ghost)، ثم تحدَّ الوقت (Bee).",
 "m4": "اختر مشهداً ودوراً (بيث أو نيل). قل جملك عندما يأتي دورك، ثم شاهد العرض الأول بصوتك.",
 "m5": "النمل ينقل الرسائل. اسمع الرسالة مرة واحدة فقط، قلها، ومرّر الهاتف. هل ستصل الرسالة سليمة؟",
 "m6": "الملل أم الاختراع: أدِر الآلة واخترع شيئاً جديداً واعرضه. ثم مناظرة كرة الطاولة: اسمع رأياً وردّ عليه بسرعة.",
 "m7": "المحطة الأخيرة: لا تفعل شيئاً لمدة دقيقة كاملة؛ بلا هاتف وبلا كلام. ثم أخبرنا ماذا حدث في ذهنك.",
}

# Watch & Catch checkpoints: after line id -> question, options (first = correct), spoken key ideas
CHECK = [
 {"id": "cp1", "after": 6, "q": "Why is Neil so tired? Name the things he did today.",
  "opts": ["He had meetings, went shopping and collected the kids.", "He worked late and missed his lunch.", "He went to the gym and cleaned the house.", "He drove his kids to a birthday party."],
  "kw": [["meetings", ["meeting", "meetings"]], ["shopping", ["shopping", "shop", "shops"]], ["the kids", ["kids", "children", "school"]]]},
 {"id": "cp2", "after": 10, "q": "Beth says she's kicking back. What does she mean?",
  "opts": ["She's relaxing completely.", "She's doing some exercise.", "She's working very hard.", "She's going back to work."],
  "kw": [["relaxing", ["relax", "relaxing", "rest", "resting", "nothing", "chilling", "chill"]]]},
 {"id": "cp3", "after": 17, "q": "How long can lions sleep every day?",
  "opts": ["Up to twenty hours.", "About ten hours.", "Up to twelve hours.", "Only twenty minutes."],
  "kw": [["twenty hours", ["twenty", "20"]]]},
 {"id": "cp4", "after": 22, "pred": True, "q": "Your turn to guess! Which is the slowest moving animal on Earth?",
  "opts": ["The giant tortoise", "The three-toed sloth", "The koala"],
  "kw": [["an animal", ["tortoise", "sloth", "koala"]]]},
 {"id": "cp5", "after": 30, "q": "How much of the ant colony is inactive at any given time?",
  "opts": ["Roughly half of it.", "About a quarter of it.", "Almost all of it.", "Only the queen."],
  "kw": [["half", ["half", "fifty"]]]},
 {"id": "cp6", "after": 34, "q": "What is one possible reason why so many ants are inactive?",
  "opts": ["They are reserve ants, ready to step in if disaster strikes.", "They are too old and sick to work.", "They are resting after working all night.", "They are guarding the queen."],
  "kw": [["reserve / step in", ["reserve", "step", "ready", "disease", "disaster", "emergency"]]]},
 {"id": "cp7", "after": 45, "q": "According to Dr Mann, what might boredom have helped humans invent?",
  "opts": ["Bread, beer and fire.", "Phones and computers.", "The wheel and boats.", "Books and music."],
  "kw": [["bread", ["bread"]], ["fire", ["fire"]]]},
 {"id": "cp8", "after": 54, "q": "How fast can a three-toed sloth move, and what grows on its coat?",
  "opts": ["Thirty centimeters a minute, and algae grows on it.", "Thirty meters a minute, and grass grows on it.", "Three centimeters an hour, and mushrooms grow on it.", "Thirteen centimeters a minute, and nothing grows on it."],
  "kw": [["thirty", ["thirty", "30"]], ["algae", ["algae", "alga", "algy", "algie"]]]},
]

# Word Hive: chunk, accepted spoken forms, part of speech, meaning, Arabic, real line id, situation, model reply, sound tip
HIVE = [
 ["kick back", ["kick back", "kicking back", "kicked back"], "phrasal verb", "to stop doing things and relax completely", "يسترخي تماماً", 7,
  "Finally, it's Friday night! No emails, no homework. What are your plans for the weekend?", "I'm going to kick back and watch a film with my family.", "kick back → ki-back (the two k sounds join)"],
 ["as busy as a bee", ["busy as a bee", "as busy as a bee"], "idiom", "extremely busy, working all the time", "مشغول جداً (كالنحلة)", 10,
  "You look tired. Did you have a relaxing week?", "Not at all! I was as busy as a bee from Sunday to Thursday.", "as busy as a → uz-BIZ-ee-uz-uh"],
 ["lounge about", ["lounge about", "lounging about", "lounge around", "lounging around"], "phrasal verb", "to relax in a lazy way, doing very little", "يتكاسل ويسترخي بلا عمل", 17,
  "What do you usually do on a lazy Sunday afternoon?", "I just lounge about on the sofa and watch TV.", "lounge about → loun-juh-bout"],
 ["work up the energy", ["work up the energy", "working up the energy", "work up energy"], "phrase", "to make yourself find enough energy to do something", "يستجمع طاقته", 16,
  "It's six in the morning and it's cold outside. Are you going to the gym?", "I'm still trying to work up the energy to get out of bed.", "work up the → wor-kup-thuh"],
 ["industrious", ["industrious"], "adjective", "hard-working", "مجتهد، كادح", 31,
  "Your new colleague arrives early, never stops, and finishes everything on time. How would you describe her?", "She's really industrious. She works harder than anyone.", "in-DUS-tree-us (stress on DUS)"],
 ["colony", ["colony", "colonies"], "noun", "a group of certain animals, like ants or some seabirds, that live together", "مستعمرة", 32,
  "I found hundreds of ants living together under a stone in my garden!", "That's an ant colony. They live and work together.", "KOL-uh-nee"],
 ["motionless", ["motionless"], "adjective", "not moving at all", "ساكن، بلا حركة", 27,
  "Was your cat asleep when you came home?", "Yes, it was lying on the sofa, completely motionless.", "MOH-shun-liss"],
 ["step in", ["step in", "stepped in", "stepping in", "steps in"], "phrasal verb", "to get involved and help when there is a problem", "يتدخّل للمساعدة", 34,
  "Our manager got sick on the day of the big presentation. What happened?", "Luckily, my colleague stepped in and gave the presentation.", "step in → ste-pin"],
 ["productive", ["productive"], "adjective", "producing a lot for the time or resources you use", "منتِج، مثمر", 40,
  "How was your study session this morning?", "It was really productive. I finished three chapters.", "pruh-DUK-tiv (stress on DUK)"],
 ["overrated", ["overrated", "over rated"], "adjective", "thought to be better or more important than it really is", "مُبالغ في تقديره", 40,
  "Everyone says this new phone is amazing. Do you agree?", "Honestly, I think it's overrated. My old phone does the same things.", "oh-ver-RAY-did (the t sounds like a soft d in American English)"],
 ["necessity is the mother of invention", ["necessity is the mother of invention", "mother of invention"], "proverb", "if you really need to do something, you will think of a way of doing it", "الحاجة أم الاختراع", 47,
  "The power went off, so my brother made a lamp from his phone and a water bottle!", "Necessity is the mother of invention!", "mother of invention → muh-thruv-in-VEN-shun"],
 ["switch off", ["switch off", "switching off", "switched off"], "phrasal verb", "to stop worrying or thinking about something and relax", "يريح ذهنه وينفصل عن التفكير", 44,
  "You've been working all day. How do you relax in the evening?", "I leave my phone in another room. It's the only way I can switch off.", "switch off → swi-choff"],
]

# Shadow Booth: real lines (line id or custom), sound tips in plain letters
SHADOW = [
 [6, ["What have you → wot-uv-yuh", "been doing → bin-doo-in"]],
 [7, ["sitting around → sitt-in-guh-round", "kicking back → kick-in-back"]],
 [9, ["Don't you → don-chuh", "to do → tuh-doo"]],
 [10, ["look it → loo-kit", "as busy as a bee → uz-BIZ-ee-uz-uh-BEE"]],
 [16, ["let me → lemme", "ask you a → ask-yuh-wuh"]],
 [27, ["into an ant's → in-tuh-wun-ants", "half of them → hahf-uv-um"]],
 [36, ["Would you → wood-juh", "get out of → ge-tow-tuv", "have to → haf-tuh"]],
 [37, ["teach us a → tee-chuh-suh", "thing or two → thing-uh-too"]],
 [38, ["wouldn't it → wood-ni-tit", "sitting around all day → sitt-in-guh-round-awl-day"]],
 ["dan", ["half the → hahf-thuh", "at any given time → uh-teh-nee-giv-un-time"]],
 [44, ["switching off → switch-in-goff", "than it's ever been → thun-its-ever-bin"]],
 [49, ["we can → wee-kun", "from our → frum-are"]],
]
DAN = {"text": "roughly about half the colony is inactive at any given time.", "spk": "Dan Charbonneau", "from": "roughly", "to": "time"}

# Dub Studio scenes: list of segments [speaker, [line ids]]
DUB = [
 {"id": "s1", "title": "Busy Neil, lazy Beth", "ar": "نيل المشغول وبيث الكسولة", "segs": [["Beth", [0, 1, 2]], ["Neil", [3, 4]], ["Neil", [5]], ["Neil", [6]], ["Beth", [7]], ["Neil", [8, 9]], ["Beth", [10]]]},
 {"id": "s2", "title": "The lazy ants", "ar": "النمل الكسول", "segs": [["Beth", [33]], ["Beth", [34]], ["Beth", [35]], ["Beth", [36]], ["Neil", [37]], ["Neil", [38]], ["Beth", [39]]]},
 {"id": "s3", "title": "The sloth answer", "ar": "إجابة الكسلان", "segs": [["Beth", [50]], ["Neil", [51]], ["Neil", [52]], ["Beth", [53]], ["Beth", [54]]]},
]

# Colony Whisper messages (3 levels)
WHISPER = [
 [1, "Lions can sleep up to twenty hours a day."],
 [1, "Half the colony is inactive at any time."],
 [1, "I'm exhausted. I've been in meetings all day."],
 [1, "Sloths move so slowly that algae grows on them."],
 [2, "Some ants are reserve workers, ready to step in if disaster strikes."],
 [2, "Boredom might be the reason humans invented bread, beer and fire."],
 [2, "Switching off is harder than ever because we're always swiping and scrolling."],
 [2, "If you watch nature documentaries, you probably think animals never stop moving."],
 [3, "The surprising truth is that, away from the cameras, most animals spend most of their time doing absolutely nothing."],
 [3, "A three-toed sloth has a top speed of thirty centimeters per minute, so it's the slowest animal on Earth."],
 [3, "To get rid of boredom, the psychologist suggests a paradox: allow a little more boredom into your life."],
 [3, "Would you get out of bed on Monday morning if you didn't have to, or would you stay under the covers?"],
]

# Ping-pong debate
DEBATE = [
 ["Being productive is overrated.", "But without hard work, nothing would ever get done. Ants are successful because they're industrious.", "الإنتاجية مُبالغ في تقديرها."],
 ["Boredom is good for children.", "But bored children don't invent things. They just reach for their phones and start scrolling.", "الملل مفيد للأطفال."],
 ["Companies should give workers one hour a day to do absolutely nothing.", "That sounds nice, but customers won't wait while the staff are switching off.", "على الشركات أن تمنح الموظفين ساعة يومياً لعدم فعل أي شيء."],
 ["Phones have made it impossible to switch off.", "Actually, phones help many people relax. Think about music, meditation apps, or calling a friend.", "الهواتف جعلت الانفصال عن التفكير مستحيلاً."],
 ["Weekends should be for kicking back, not for chores.", "If you kick back all weekend, Monday becomes a nightmare of unfinished jobs.", "عطلة نهاية الأسبوع للاسترخاء وليست للأعمال المنزلية."],
 ["Humans should learn from animals and slow down.", "Animals don't pay rent. People have bills, so we can't be as lazy as lions.", "على البشر أن يتعلّموا من الحيوانات ويبطئوا."],
]

# Invention machine objects (svg key, name)
OBJ = ["spoon", "umbrella", "sock", "phone", "pillow", "wheel", "teapot", "rope", "mirror", "bottle", "lamp", "backpack"]

def clips():
    """id -> (role, text) for TTS (role: host | char | msg)"""
    c = {}
    for k, v in NARR.items(): c[k] = ("host", v)
    for ch in CHECK: c[ch["id"]] = ("host", ch["q"])
    for i, h in enumerate(HIVE):
        c[f"hd{i}"] = ("host", f"{h[2][0].upper() + h[2][1:]}. {h[3][0].upper() + h[3][1:]}.")
        c[f"hs{i}"] = ("char", h[6])
        c[f"hm{i}"] = ("host", h[7])
        c[f"hw{i}"] = ("host", h[0][0].upper() + h[0][1:] + ".")
    for i, w in enumerate(WHISPER): c[f"w{i}"] = ("msg", w[1])
    for i, d in enumerate(DEBATE):
        c[f"ds{i}"] = ("char", d[0]); c[f"dc{i}"] = ("char", d[1])
    return c
