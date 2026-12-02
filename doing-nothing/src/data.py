# Lesson 14 content — The Benefits of Doing Nothing (B2+, Level 4, Mixed Skills)
import json
LINES = json.load(open('/home/claude/l14/lines.json', encoding='utf-8'))

# Two hosts: A = Maya (US af_heart / UK bf_emma), B = Leo (US am_michael / UK bm_george)
HOSTS = {"A": "Maya", "B": "Leo"}
DIAL = {
 "hub": [["A", "Hey everyone, and welcome to Lesson fourteen! I'm Maya."], ["B", "And I'm Leo. Today's topic is… doing nothing!"], ["A", "Sounds easy, right? Well, not today. You're going to listen hard, and talk a lot."], ["B", "Seven stops. Let's kick off with Watch and Catch!"]],
 "m1": [["B", "Stop one: Watch and Catch!"], ["A", "The video stops at eight checkpoints. Answer out loud, or just tap."], ["B", "Feeling brave? Turn the lights off, and listen without the words."]],
 "m2": [["A", "Welcome to the Word Hive!"], ["B", "Maya reads a meaning. You name the phrase."], ["A", "Then Leo asks you a real question, and you answer with that phrase. Twelve cells. Lots of honey!"]],
 "m3": [["A", "This is the Shadow Booth. These are the real voices from the programme."], ["B", "Echo them first. Then try Ghost mode, and speak at the same time as them."], ["A", "And the Bee Challenge? Be as fast as the speaker, but stay clear!"]],
 "m4": [["B", "Lights, camera… action! Welcome to the Dub Studio."], ["A", "Pick a scene, and pick Beth or Neil."], ["B", "When your line turns red, say it. Then sit back, and enjoy your premiere!"]],
 "m5": [["A", "Time for the Ant Line! This one's for the whole class, on one screen."], ["B", "The wheel picks a student. You repeat the whole chain, from the very beginning…"], ["A", "…and then you add one new thing. Miss something, and the chain breaks!"], ["B", "So listen to everyone. You could be next!"]],
 "m6": [["B", "Welcome to the Boredom Lab!"], ["A", "Boredom is the mother of invention. So spin the machine, and invent something!"], ["B", "Then come and debate with me. I've got some pretty strong opinions!"]],
 "m7": [["A", "Okay, the big one. You spent one hour a day doing absolutely nothing."], ["B", "So… what happened? We want the full report!"], ["A", "We'll interview you, look at the class results, and then… the big debate!"]],
 "fin": [["A", "And that's a wrap! You worked so hard, on a lesson about doing nothing."], ["B", "Now go home, and kick back. You've earned it!"]],
}
REACT = {"ok": [["A", "Spot on!"], ["B", "Yes! Nicely caught."], ["A", "Wow, that's it!"], ["B", "Exactly right. Great listening!"]],
         "no": [["B", "Ooh, not quite. Here's the answer."], ["A", "Close! Check the right answer."], ["B", "Hmm, nearly. Listen again."]]}
NARR = {
 "inv": ["A", "So… what on earth would happen if we mixed these two things? Take twenty seconds to think. Then pitch your invention!"],
 "dbi": ["B", "Okay, here's my opinion. Do you agree, or disagree? Give me a reason, and an example. You've got thirty seconds!"],
 "dbr": ["B", "Ha! Now I'm hitting back. Listen, then answer me. Start with: I see your point, but…"],
 "nm1": ["A", "Close your eyes for thirty seconds. Go back to your hour of nothing. Where were you? What could you hear?"],
 # Ant Line
 "al_spin": ["B", "Who's next? Let's spin!"],
 "al_go": ["A", "Your turn! From the very beginning, then add one new thing."],
 "al_ok": ["A", "Brilliant memory! The chain lives on!"],
 "al_fix": ["B", "Ooh, something's missing! Class, help out. Say the missing part together!"],
 "al_broke": ["B", "Oh no! The chain is broken! Don't worry, we'll start a new one."],
 "al_alarm": ["A", "Ant alarm! Listen to the programme, just once. Then everybody, say it together!"],
 "tw_back": ["B", "Twist! Say the chain backwards, from the last thing to the first!"],
 "tw_whisper": ["A", "Twist! Whisper it. Everybody else, listen very carefully."],
 "tw_bee": ["B", "Bee speed! Say it fast, and beat the timer!"],
 "tw_sloth": ["A", "Sloth speed. Slowly, and super clearly. Stress every key word."],
 "tw_because": ["B", "Twist! When you add your new thing, give a reason with because."],
 "tw_chorus": ["A", "Chorus time! Everybody says the whole chain, together!"],
 # Do-Nothing Report
 "rp_poll": ["A", "Let's see the class results. Hands up, and I'll count!"],
 "rp_talk": ["B", "Interesting! So, why do you think most people felt that way?"],
 "rp_deb": ["B", "Debate time! The wheel picks a speaker. Answer the last speaker first, then add your own reason."],
 "rp_write": ["A", "Last thing. Write your findings: what you did, how you felt, and what you learned."],
}
NARR_AR = {
 "hub": "مرحباً بك في الدرس ١٤: فوائد عدم فعل أي شيء. الموضوع عن الاسترخاء، لكنك اليوم ستستمع بتركيز وتتكلّم كثيراً! ابدأ بـ Watch & Catch ثم تابع المحطات السبع.",
 "m1": "شغّل الفيديو؛ سيتوقف عند ٨ نقاط. أجب بصوتك أو اضغط الجواب. للتحدي: أطفئ الأضواء واستمع بدون نص.",
 "m2": "استمع للمعنى وقل الكلمة أو العبارة، ثم ردّ على موقف حقيقي باستخدامها. املأ الخلايا الـ١٢ بالعسل.",
 "m3": "هذه هي الأصوات الحقيقية من البرنامج: ردّدها بعدهم، ثم تكلّم معهم في نفس الوقت (Ghost)، ثم تحدَّ الوقت (Bee).",
 "m4": "اختر مشهداً ودوراً (بيث أو نيل). قل جملك عندما يأتي دورك، ثم شاهد العرض الأول بصوتك.",
 "m5": "لعبة للصف كله على جهاز واحد: العجلة تختار طالباً، يعيد السلسلة كلها من البداية ثم يضيف شيئاً جديداً. انتبهوا جميعاً، قد يأتي دورك!",
 "m6": "الملل أم الاختراع: أدِر الآلة واخترع شيئاً جديداً واعرضه. ثم مناظرة كرة الطاولة: اسمع رأياً وردّ عليه بسرعة.",
 "m7": "قضيتم ساعة يومياً دون فعل أي شيء. الآن: مقابلة، نتائج الصف، مناظرة كبيرة، ثم اكتب نتائجك.",
}

# Watch & Catch checkpoints: after line id -> question, options (first = correct), spoken key ideas
CHECK = [
 {"id": "cp1", "after": 6, "q": "Why is Neil so tired? Name the things he did today.",
  "opts": ["He had meetings, went shopping and collected the kids from school.", "He had meetings, then sat around doing nothing all afternoon.", "He went shopping, collected the kids and then watched a nature documentary.", "He spent all day in meetings about worker bees."],
  "kw": [["meetings", ["meeting", "meetings"]], ["shopping", ["shopping", "shop", "shops"]], ["the kids", ["kids", "children", "school"]]]},
 {"id": "cp2", "after": 10, "q": "Beth says she's kicking back. What does she mean?",
  "opts": ["She's relaxing completely.", "She's as busy as a bee.", "She's working up the energy to start.", "She's stepping in to help Neil."],
  "kw": [["relaxing", ["relax", "relaxing", "rest", "resting", "nothing", "chilling", "chill"]]]},
 {"id": "cp3", "after": 17, "q": "How long can lions sleep every day?",
  "opts": ["Up to twenty hours a day.", "About half of the day.", "Up to six hours a day.", "Twenty minutes, then they hunt."],
  "kw": [["twenty hours", ["twenty", "20"]]]},
 {"id": "cp4", "after": 22, "pred": True, "q": "Your turn to guess! Which is the slowest moving animal on Earth?",
  "opts": ["The giant tortoise", "The three-toed sloth", "The koala"],
  "kw": [["an animal", ["tortoise", "sloth", "koala"]]]},
 {"id": "cp5", "after": 30, "q": "How much of the ant colony is inactive at any given time?",
  "opts": ["Roughly half of it.", "Almost all of it.", "Only the reserve ants.", "About a quarter of it."],
  "kw": [["half", ["half", "fifty"]]]},
 {"id": "cp6", "after": 34, "q": "What is one possible reason why so many ants are inactive?",
  "opts": ["They're reserve ants, ready to step in if disease or disaster strikes.", "They're exhausted after finding food and shelter.", "They're switching off because of constant stimulation.", "They're too busy guarding the nest."],
  "kw": [["reserve / step in", ["reserve", "step", "ready", "disease", "disaster", "emergency"]]]},
 {"id": "cp7", "after": 45, "q": "According to Dr Mann, what might boredom have helped humans invent?",
  "opts": ["Bread, beer and fire.", "Bread, beer and phones.", "Fire, phones and documentaries.", "Beer, fire and cameras."],
  "kw": [["bread", ["bread"]], ["fire", ["fire"]]]},
 {"id": "cp8", "after": 54, "q": "How fast can a three-toed sloth move, and what grows on its coat?",
  "opts": ["30 centimeters a minute; algae grows on its coat.", "30 meters a minute; algae grows on its coat.", "30 centimeters an hour; algae grows on its coat.", "13 centimeters a minute; ants live on its coat."],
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
    """id -> (role, text). roles: A, B (hosts), char (=Leo voice for situations/opinions), A for definitions"""
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    for ch in CHECK: c[ch["id"]] = ("A", ch["q"])
    for i, h in enumerate(HIVE):
        c[f"hd{i}"] = ("A", f"{h[2][0].upper() + h[2][1:]}. {h[3][0].upper() + h[3][1:]}.")
        c[f"hs{i}"] = ("B", h[6])
        c[f"hm{i}"] = ("A", h[7])
        c[f"hw{i}"] = ("A", h[0][0].upper() + h[0][1:] + ".")
    for i, d in enumerate(DEBATE):
        c[f"ds{i}"] = ("B", d[0]); c[f"dc{i}"] = ("B", d[1])
    for t in ANTLINE: c["al_" + t["id"]] = ("A", t["lead"] + " " + t["first"][0].upper() + t["first"][1:] + ".")
    for i, q in enumerate(INTERVIEW): c[f"iq{i}"] = (q[0], q[1])
    for i, m in enumerate(MOTIONS): c[f"mo{i}"] = ("B", "Here's the motion. " + m[0])
    return c

HIVE_DIS = [['sit around', 'slow down', 'pull it together'], ['on the move', 'a thing or two', 'the next big thing'], ['get out of bed', 'get rid of', 'open up'], ['work together', 'reveal the answer', 'find food and shelter'], ['idealized', 'exhausted', 'inactive'], ['society', 'nest', 'species'], ['lazy', 'surprising', 'slowest'], ['look for', 'come from', 'strike'], ['hard-working', 'constant', 'perfect'], ['unpleasant', 'boring', 'famous'], ['boredom is the mother of invention', 'a kind of paradox', 'the surprising truth'], ['swipe and scroll', 'get bored', 'look carefully']]

# Stop 5 · The Ant Line (one device, whole class)
ANTLINE = [
 {"id": "t0", "title": "My do-nothing day", "ar": "يومي بلا عمل", "lead": "Yesterday I did absolutely nothing.", "first": "I kicked back on the sofa"},
 {"id": "t1", "title": "The lazy colony", "ar": "المستعمرة الكسولة", "lead": "In the colony today…", "first": "one lazy ant sat motionless in the nest"},
 {"id": "t2", "title": "My hour of nothing", "ar": "ساعتي بلا شيء", "lead": "During my hour of nothing…", "first": "I switched off my phone"},
 {"id": "t3", "title": "The busy bee", "ar": "النحلة المشغولة", "lead": "The busy bee woke up early…", "first": "she flew from flower to flower"},
]
TWISTS = [["tw_back", "🔁 Backwards", "Say the chain from the LAST item to the FIRST.", "قلها بالعكس", 1.2],
 ["tw_whisper", "🤫 Whisper", "Whisper it. Everybody else listens very carefully.", "همساً", 1.0],
 ["tw_bee", "🐝 Bee speed", "Fast! You have less time.", "بسرعة", 0.6],
 ["tw_sloth", "🦥 Sloth speed", "Slowly and super clearly. Stress the key words.", "ببطء ووضوح", 1.6],
 ["tw_because", "➕ Because", "Add your new item with a reason: … because …", "أضف السبب", 1.2],
 ["tw_chorus", "📣 Chorus", "EVERYONE says the whole chain together.", "الكل معاً", 1.2]]
ALARM = [6, 7, 9, 10, 16, 27, 36, 37, 38, "dan", 44, 49]
BANK = ["kick back", "lounge about", "switch off my phone", "sit around", "slow down", "work up the energy to…", "get out of bed", "swipe and scroll", "look for the next big thing", "fly from flower to flower", "sit motionless", "step in to help", "feel exhausted", "be as busy as a bee", "invent something", "open up to boredom"]

# Stop 7 · The Do-Nothing Report (after the one-hour-a-day homework)
INTERVIEW = [
 ["A", "So, tell us! Where and when did you do nothing every day?", [["Where", ["in my", "at home", "in the", "on the", "bedroom", "garden", "room", "sofa", "balcony", "roof", "park", "bed"]], ["When", ["every", "morning", "evening", "night", "after", "before", "o'clock", "pm", "am", "afternoon"]]], "I usually did it in/on… · every evening after… · from … to …"],
 ["B", "And your phone? Where was it during that hour?", [["Phone", ["phone", "mobile"]], ["Where it was", ["switched off", "turned off", "another room", "away", "drawer", "silent", "left it", "far from"]]], "I switched it off / I left it in another room · It was hard not to…"],
 ["A", "How did you feel in the first ten minutes? And how about at the end?", [["At first", ["at first", "first", "in the beginning", "start"]], ["At the end", ["at the end", "end", "finally", "later", "after"]], ["Feeling", ["felt", "bored", "calm", "restless", "relaxed", "nervous", "strange", "sleepy", "peaceful", "anxious"]]], "At first I felt… but by the end… · It got easier / harder because…"],
 ["B", "What did you notice? Sounds, thoughts, ideas… anything surprising?", [["What you noticed", ["noticed", "heard", "saw", "realized", "realised", "thought about", "remembered"]], ["Detail", ["because", "for example", "like", "such as"]]], "I noticed… · I could hear… · I realized that… · The surprising thing was…"],
 ["A", "What was the hardest part of doing nothing?", [["The hard part", ["hardest", "difficult", "hard", "the worst", "struggle"]], ["Reason", ["because", "since", "so"]]], "The hardest part was… because… · I kept wanting to…"],
 ["B", "Did you get any new ideas? Remember, boredom is the mother of invention!", [["Idea", ["idea", "ideas", "thought of", "invent", "creative", "plan", "decided"]], ["Detail", ["for example", "like", "such as", "because"]]], "I came up with… · I decided to… · Boredom made me…"],
 ["A", "Be honest. Was it a waste of time, or was it actually productive?", [["Your view", ["waste of time", "productive", "overrated", "worth it", "useful"]], ["Reason", ["because", "since", "so", "that's why"]]], "To be honest, it was… · It wasn't a waste of time because…"],
 ["B", "Last question! Will you keep doing it? Why, or why not?", [["Will / won't", ["will", "won't", "going to", "keep", "continue", "stop"]], ["Reason", ["because", "since", "so"]]], "I'm going to keep… · I don't think I'll… because…"],
]
POLL = [
 ["How did you feel during your hour?", "كيف شعرت خلال ساعتك؟", [["Bored", "😐"], ["Calm", "😌"], ["Restless", "😣"], ["Creative", "💡"], ["Sleepy", "😴"]]],
 ["Was it easy or hard?", "هل كان سهلاً أم صعباً؟", [["Very easy", "🟢"], ["Easy", "🟡"], ["Hard", "🟠"], ["Very hard", "🔴"]]],
 ["Will you keep doing it?", "هل ستستمر؟", [["Yes", "👍"], ["Maybe", "🤔"], ["No", "👎"]]],
]
MOTIONS = [
 ["Everyone should spend one hour a day doing nothing.", "على الجميع قضاء ساعة يومياً دون فعل أي شيء."],
 ["Doing nothing is harder than working.", "عدم فعل أي شيء أصعب من العمل."],
 ["Doing nothing made us more creative.", "عدم فعل أي شيء جعلنا أكثر إبداعاً."],
 ["Students are too busy to do nothing.", "الطلاب مشغولون جداً ليفعلوا لا شيء."],
 ["Boredom is a skill we need to learn.", "الملل مهارة يجب أن نتعلّمها."],
]
