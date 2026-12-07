# Lesson 3 · Level 2 (A2) · LIGHTYEAR: rookies, help and teamwork
HOSTS = {"A": "Nova", "B": "Max", "C": "Emily", "D": "Jack"}

# real movie lines (cut from the clip): speaker, text, t0, t1 (seconds inside media/v.mp4, which starts at 7.6 s)
SCENE = [["Buzz", "Commander Hawthorne, you know how I feel about rookies.", 0.15, 3.71],
         ["Buzz", "It's the same way I feel about autopilots.", 3.71, 5.59],
         ["Buzz", "“How may I assist you? Is there anything I can do, sir?”", 5.59, 7.99],
         ["Buzz", "They don't help; they just overcomplicate things.", 7.99, 10.28],
         ["Buzz", "I'm better off just doing the job myself.", 10.28, 12.16],
         ["Hawthorne", "Which is why I brought the rookie.", 12.16, 14.7],
         ["Rookie", "Uh, hello.", 14.7, 16.36]]

# warm-up: question, expected keyword groups, model answer
WARM = [
 ["What is a synonym of the words beginner or starter?", [["rookie", ["rookie", "rookies"]]], "A rookie. A rookie is a beginner or a new worker."],
 ["Paraphrase this: “It is better if I do it.”", [["better off", ["better off"]], ["myself", ["myself", "by myself", "on my own", "alone"]]], "I'm better off just doing the job myself."],
 ["Do you think it is OK if people with no experience make mistakes at work?", [["Yes / No", ["yes", "no", "i think", "of course"]], ["because", ["because", "so", "learn"]]], "Yes, because rookies usually make mistakes when they are learning. It's part of gaining experience."],
 ["Have you ever made a mistake and learned from it?", [["I + past", ["i made", "i learned", "i learnt", "i was", "i did", "yes", "no"]]], "Yes. When I started a new job, I made mistakes, but I learned to do it better."],
 ["What are some synonyms of the phrase “it shows”?", [["synonym", ["it is clear", "it's clear", "obvious", "it appears", "it reveals", "clear"]]], "It is clear, it is obvious, it appears, or it reveals."],
 ["How do we say وحدة in English? Give an example.", [["unity / solidarity", ["unity", "solidarity"]]], "Unity, or solidarity. In the short film Timber, the logs need unity to survive."],
 ["How do we say دعني أخبرك عن شيء ما in English? Give an example.", [["let me tell you something", ["let me tell you"]]], "Let me tell you something: rookies always need guidance."],
 ["How do we say تعاون in English? Give an example.", [["cooperation / collaboration", ["cooperation", "co operation", "collaboration", "teamwork"]]], "Cooperation, or collaboration. Cooperation between team members makes the work easier."],
 ["How do we say يدرك in English? Give an example.", [["realize / understand", ["realize", "realise", "realizes", "understand"]]], "Realize, or understand. Buzz realizes that rookies can sometimes help."],
 ["Say these in English: فروع، يتغلب، وأما بعد، موقف، بشر.", [["branches", ["branches", "branch"]], ["overcome", ["overcome"]], ["moreover / furthermore", ["moreover", "furthermore", "yet"]], ["situation", ["situation"]], ["humans", ["humans", "human beings", "human"]]], "Branches, overcome, moreover or furthermore, situation, and humans."]]

# tick what you hear (Listening One version): text, heard?
TICK = [["You know how I feel about rookies.", True], ["I like working with rookies.", False], ["The same way I feel about autopilot.", True],
        ["How may I assist you?", True], ["Is there anything I can do, sir?", True], ["Rookies are very helpful.", False],
        ["They don't help; they just overcomplicate things.", True], ["I'm better off just doing the job myself.", True],
        ["That's why I brought the rookie.", True], ["Hello!", True]]

# bonus: question, options (first = correct as in the key)
BONUS = [["What does Buzz think about rookies?", ["He thinks they make things complicated.", "He thinks they are very helpful.", "He admires working with rookies."]],
         ["Who brought the rookie?", ["Commander Hawthorne", "Buzz", "The autopilot"]],
         ["What does Buzz prefer to do?", ["Do the job himself", "Let the rookie help", "Ask for help"]],
         ["What does Buzz say about rookies?", ["They just overcomplicate things.", "They just overcomplain about things.", "They just overcomplete things."]],
         ["What does Commander Hawthorne do?", ["She brought a rookie.", "She fixes the autopilot.", "She leaves Buzz alone."]],
         ["How does Buzz feel about autopilot?", ["The same way he feels about rookies", "The opposite way he feels about rookies", "He loves it"]]]

# glossary: phrase, Arabic, example, forms (for spotting in writing)
GLOSS = [["You know how I feel about…", "أنت تعرف كيف أشعر حيال…", "You know how I feel about this project. It's very important to me.", ["you know how i feel about"]],
         ["autopilot", "الطيار الآلي", "Sometimes I feel like I'm on autopilot during my daily routine.", ["autopilot", "autopilots"]],
         ["How may I assist you?", "كيف يمكنني مساعدتك؟", "Welcome to our service center. How may I assist you?", ["how may i assist you", "assist"]],
         ["Is there anything I can do?", "هل هناك أي شيء يمكنني القيام به؟", "Is there anything I can do to help you with your work?", ["is there anything i can do"]],
         ["overcomplicate", "يبالغ في التعقيد", "Let's not overcomplicate the process. We should keep it simple.", ["overcomplicate", "overcomplicates", "overcomplicated", "overcomplicating", "overcomplication"]],
         ["I'm better off just…", "من الأفضل أن…", "I'm better off just doing the job myself.", ["better off"]],
         ["bring / brought", "يُحضر / أحضر", "She brought the documents yesterday.", ["brought", "bring", "brings", "bringing"]],
         ["rookie", "مبتدئ", "As a rookie, he still has a lot to learn about the job.", ["rookie", "rookies"]]]
# launch-pad clues: clue text (definition or Arabic), answer index
CLUES = [["A new worker with little experience.", 7], ["مبتدئ", 7], ["A machine that flies a plane with no pilot. Also: doing things without thinking.", 1], ["الطيار الآلي", 1],
         ["A polite way to offer help in a shop or office.", 2], ["كيف يمكنني مساعدتك؟", 2], ["Make something more difficult than it needs to be.", 4], ["يبالغ في التعقيد", 4],
         ["It is a better idea for me to…", 5], ["من الأفضل أن…", 5], ["The past of bring.", 6], ["أحضر", 6],
         ["You already know my opinion about…", 0], ["أنت تعرف كيف أشعر حيال…", 0], ["Another way to offer help: is there something I can do?", 3], ["هل هناك أي شيء يمكنني القيام به؟", 3]]

# word forms: sentence with ___, answer, options
FORMS = [["Let's not ___ the process. Keep it simple.", "overcomplicate", ["overcomplicate", "overcomplicated", "overcomplication"]],
         ["The plan was so ___ that nobody understood it.", "overcomplicated", ["overcomplicated", "overcomplicate", "overcomplication"]],
         ["Too much ___ makes teamwork slow.", "overcomplication", ["overcomplication", "overcomplicate", "overcomplicated"]],
         ["Commander Hawthorne ___ the rookie yesterday.", "brought", ["brought", "bought", "bring"]],
         ["Please ___ your notebook to class tomorrow.", "bring", ["bring", "brought", "bringed"]],
         ["Have you ___ your homework today?", "brought", ["brought", "bought", "bringed"]]]
# exercise 2 synonyms: word, accepted synonyms
SYNX = [["think", ["believe", "consider", "suppose", "guess", "reckon", "feel", "imagine", "realize", "understand"]],
        ["bad", ["terrible", "awful", "poor", "horrible", "wrong", "negative", "unpleasant", "dreadful", "harmful", "evil"]],
        ["better", ["superior", "finer", "preferable", "greater", "improved", "nicer", "healthier"]]]
# exercise 3 context: sentence, target word, correct meaning, distractors, Arabic
CTX = [["I have always wanted to go to space and find out about the moon and stars.", "space", "the area outside the Earth where the planets and stars are", ["a small room to keep things in", "a big empty field"], "الفضاء"],
       ["I have always wanted to go to space and find out about the moon and stars.", "find out about", "learn or discover information about", ["lose or forget", "go out with"], "يكتشف / يعرف عن"],
       ["The universe is something we barely understand because it has a lot of galaxies.", "universe", "everything that exists: all space, stars and planets", ["one big country", "a large university"], "الكون"],
       ["The universe has a lot of galaxies, and the galaxies have a lot of stars.", "galaxies", "very large groups of stars", ["very big rockets", "space stations"], "مجرّات"]]

# space collocations: first, second, Arabic, example, connected-speech hint
COLLOC = [["outer", "space", "الفضاء الخارجي", "Astronauts travel in outer space.", "ow-der speys"],
          ["space", "shuttle", "مكوك فضائي", "The space shuttle reached orbit.", "speys shud-l"],
          ["rocket", "launch", "إطلاق صاروخ", "The rocket launch was successful.", "rok-i lawnch"],
          ["space", "station", "محطة فضاء", "Scientists live in the space station.", "speys stay-shun"],
          ["solar", "system", "النظام الشمسي", "Earth is part of the solar system.", "soh-ler sis-tem"],
          ["black", "hole", "ثقب أسود", "A black hole pulls everything in.", "blak hohl"],
          ["Milky", "Way", "مجرة درب التبانة", "We live in the Milky Way galaxy.", "mil-kee way"],
          ["space", "travel", "السفر إلى الفضاء", "Space travel is expensive.", "speys traa-vl"]]
SPACEW = [["astronomy", "علم الفلك", "Astronomy studies stars and planets.", "uh-STRON-uh-mee"],
          ["astronomers", "علماء الفلك", "Astronomers study the universe.", "uh-STRON-uh-merz"],
          ["telescope", "تلسكوب", "We use a telescope to see stars.", "TEL-uh-skohp"],
          ["orbit", "مدار", "The Earth orbits the sun.", "OR-bit"],
          ["satellite", "قمر صناعي", "A satellite moves around Earth.", "SAT-uh-lyte"],
          ["universe", "الكون", "The universe is very large.", "YOO-nuh-vurs"]]

# Emily & Jack dialogue: role C=Emily D=Jack, text, glossary blank (phrase to hide in gap mode or None)
DLG = [["C", "Hey Jack, how may I assist you? You look confused.", "how may I assist you"],
       ["D", "Thanks, Emily. I usually finish my homework on time, but today I forgot my notebook at home. It's our space homework, where we learn about planets, stars, and how the universe works.", "universe"],
       ["C", "Oh no! Is there anything I can do to help? Maybe we can work together on it.", "Is there anything I can do"],
       ["D", "Maybe… but I think I'm better off just telling the teacher myself.", "better off"],
       ["C", "You don't have to worry. Sometimes the teacher is kind when we make mistakes, and working together can really help.", None],
       ["D", "Even though I try to be careful, I still forget things before school starts.", None],
       ["C", "I understand. Before I leave home, I always check my bag two or three times to make sure everything is inside.", None],
       ["D", "That's smart. For me, mornings are always crazy because I wake up late.", None],
       ["C", "After breakfast, I prepare my bag. In the evening, I also check my books so I'm ready.", None],
       ["D", "I should do the same. My brother says I overcomplicate things, but I just want to be ready.", "overcomplicate"],
       ["C", "No need to overcomplicate it! Just use a checklist and stay organized.", None],
       ["D", "Good idea. Like you said, teamwork helps, especially with our space homework about the universe. Thanks, Emily!", "teamwork"],
       ["C", "Anytime, Jack!", None]]
# comprehension checks after the dialogue: question, options (first correct)
DLGQ = [["What did Jack forget?", ["His notebook", "His bag", "His breakfast"]],
        ["What is the homework about?", ["Space: planets, stars and the universe", "Cooking new recipes", "A football team"]],
        ["What does Emily suggest?", ["Use a checklist and stay organized", "Tell nobody", "Do the homework alone"]],
        ["Why are Jack's mornings crazy?", ["He wakes up late.", "He has two jobs.", "His brother is late."]]]

# Timber scenes: t0, t1, prompt, word bank, model sentence
TIMBER = [[0, 32, "Who do you see? Where are they?", ["logs", "snow", "cold", "walk", "lonely"], "A family of logs walks across a cold, empty land covered in snow."],
          [32, 66, "Who do they meet? How do they feel?", ["meet", "other logs", "freezing", "together"], "They meet other logs. Everyone is freezing and they stay together."],
          [66, 100, "What do they find? Why do they sit close?", ["small fire", "warm", "sit around", "branches"], "They find a small fire, and they sit around it to keep warm."],
          [100, 140, "What happens to the fire? How do they look at each other?", ["fire", "goes out", "afraid", "angry"], "The fire is getting smaller, and they look at each other with angry, afraid eyes."],
          [140, 178, "What do they do to one log? Is it fair?", ["push", "into the fire", "burn", "selfish"], "They push one log into the fire. It burns, and the others feel warm for a moment."],
          [178, 240, "What happens next? Who helps who?", ["fight", "each other", "no cooperation", "overcomplicate"], "They fight each other. Nobody asks, “Is there anything I can do?” They just overcomplicate things."],
          [240, 282, "How does it end for the group?", ["everyone", "burns", "nobody", "alone"], "In the end, everyone burns, because nobody helps the others."],
          [282, 318, "What do you see in the sky? Who comes?", ["smoke", "sky", "many logs", "come"], "Smoke goes up into the sky, and many more logs come to the fire."]]
TIMBER_MODEL = "This silent video is about four characters trying to survive. Even though they are similar, they all think they are better off doing it their own way. They focus on small problems and ignore asking for help. It wouldn't hurt if they asked, “How may we assist each other? Is there anything I can do to help?” Unfortunately, they do not see the bigger danger and deal with their hardship like rookies. Therefore, they bring more risks to their lives."
WHATIF_MODEL = "What if they did the opposite? If the logs worked together, they could collect small branches and keep the fire alive. Nobody would need to burn. They would sit close, share the warmth and survive the winter together. Cooperation is better than fighting."

# translation (Arabic written for this app from the answer key's English)
TRANS = [["أنت تعرف كيف أشعر حيال التعاون؛ إنه مهم جداً في هذا الفيلم.", "You know how I feel about cooperation; it is very important in this film.", ["you know how i feel about", "cooperation", "important", "film"]],
         ["هناك عدة قطع من الخشب في الغابة، وكأنها تعمل على الطيار الآلي، لا تفكر كثيراً.", "There are several pieces of wood in the forest, as if they are on autopilot, not thinking much.", ["pieces of wood", "forest", "autopilot", "thinking"]],
         ["الطقس بارد جداً والثلج يغطي المكان، والجميع يسأل: كيف يمكنني مساعدتك؟", "The weather is very cold and snow covers the place, and everyone is asking: How may I assist you?", ["cold", "snow", "how may i assist you"]],
         ["كل قطعة خشب تريد أن تشعل ناراً لتشعر بالدفء، لكن لا أحد يعرف كيف يبدأ.", "Each piece of wood wants to make a fire to feel warm, but no one knows how to start.", ["fire", "warm", "no one", "start"]],
         ["لكن كل قطعة خشب تخاف أن تُستخدم كنار، ولا أحد يريد أن يكون المبتدئ.", "But each piece of wood is afraid of being used as fire, and no one wants to be the rookie.", ["afraid", "fire", "no one", "rookie"]],
         ["في البداية، كل قطعة خشب تفكر في نفسها فقط وتبالغ في تعقيد الموقف.", "At first, each piece of wood thinks only of itself and overcomplicates the situation.", ["at first", "itself", "overcomplicates", "situation"]],
         ["قال أحدهم: هل هناك أي شيء يمكنني القيام به لمساعدتك؟ لكن الآخرين بقوا صامتين.", "One of them said: Is there anything I can do to help you? But the others stayed silent.", ["is there anything i can do", "others", "silent"]],
         ["لاحقاً، أدركوا أنه من الأفضل أن يساعدوا بعضهم بدلاً من فعل كل شيء وحدهم.", "Later, they realized they were better off just helping each other instead of doing everything alone.", ["realized", "better off", "each other", "alone"]],
         ["التعاون يجعلهم سعداء ودافئين معاً، وأحدهم أحضر بعض الفروع الصغيرة لإشعال النار.", "Cooperation makes them happy and warm together, and one of them brought some small branches to start the fire.", ["cooperation", "warm", "brought", "branches"]],
         ["الفيلم يُظهر أهمية الوحدة والعمل الجماعي دون تعقيد.", "The film shows the importance of solidarity and teamwork without overcomplication.", ["shows", "solidarity", "teamwork", "overcomplication"]],
         ["بدون تعاون، تبقى كل قطعة خشب باردة ووحيدة، وكأنها على الطيار الآلي.", "Without cooperation, each piece of wood stays cold and lonely, as if on autopilot.", ["without cooperation", "cold", "lonely", "autopilot"]],
         ["في النهاية، يجلس الجميع حول النار ويشعرون بالراحة، وكأنهم تغلبوا على خوفهم.", "In the end, everyone sits around the fire and feels comfortable, as if they have overcome their fear.", ["in the end", "fire", "comfortable", "overcome"]],
         ["شخصيات الفيلم ليست بشراً، بل قطع من الخشب، ومع ذلك لديها مشاعر مثل الناس.", "The characters in the film are not humans, but pieces of wood, yet they have feelings like people.", ["humans", "pieces of wood", "yet", "feelings"]],
         ["الفيلم قصير لكنه يحمل رسالة كبيرة عن التعاون ومساعدة الآخرين.", "The film is short but carries a big message about cooperation and helping others.", ["short", "message", "cooperation", "helping others"]],
         ["التعاون مهم في الحياة تماماً كما في الفيلم؛ لا داعي للتعقيد.", "Cooperation is important in life just like in the film; there is no need to overcomplicate.", ["cooperation", "life", "film", "overcomplicate"]]]

# speaking questions for the class game: question, follow-up, must-use phrase options
TALK = [["Have you ever worked as part of a team?", "What did you do? Was it easy or difficult? Why?"],
        ["Do you think working together is important? Why or why not?", "Give an example from your school, work or daily life."],
        ["Do you do something on autopilot every day?", "Like making tea or brushing your teeth? Tell us!"],
        ["Do you prefer working alone or with others? Why?", "Buzz wanted to do everything alone at first. Are you like Buzz?"],
        ["What is good teamwork for you?", "What makes a good team? What happens if people don't work together?"],
        ["Can beginners make mistakes at work or school?", "Is it OK? Why or why not?"],
        ["Tell us about a time when you helped someone, or someone helped you.", "What happened? How did it feel?"],
        ["What do you know about space and astronomy?", "Have you ever made a mistake and learned something important?"]]
MUST = ["you know how I feel about", "autopilot", "how may I assist you", "is there anything I can do", "overcomplicate", "I'm better off just", "brought", "rookie", "cooperation", "let me tell you something"]

# ways to offer / ask for help (debrief answer bank)
HELPWAYS = [["how may i assist you", "How may I assist you?"], ["is there anything i can do", "Is there anything I can do?"], ["can i help", "Can I help you?"],
            ["let me help", "Let me help you."], ["do you need", "Do you need any help?"], ["could you help", "Could you help me?"], ["can you help", "Can you help me?"],
            ["work together", "Maybe we can work together on it."], ["need a hand", "Do you need a hand?"], ["what can i do", "What can I do for you?"]]

MISSPELL = {"rooky": "rookie", "rookey": "rookie", "rokie": "rookie", "autopilote": "autopilot", "auto-pilot": "autopilot", "overcomplecate": "overcomplicate", "overcomplicat": "overcomplicate",
            "overcomplacate": "overcomplicate", "overcomplain": "overcomplicate", "asist": "assist", "assit": "assist", "brough": "brought", "bringed": "brought", "brougth": "brought",
            "cooparation": "cooperation", "coperation": "cooperation", "solidarety": "solidarity", "togather": "together", "togeter": "together", "survieve": "survive", "surviv": "survive",
            "burnt": "burned", "freezeing": "freezing", "branchs": "branches", "realy": "really", "becuase": "because", "becouse": "because", "beacuse": "because", "thier": "their",
            "untill": "until", "wich": "which", "whitch": "which", "freind": "friend", "frist": "first", "finaly": "finally", "everyting": "everything", "somthing": "something",
            "univers": "universe", "galaxys": "galaxies", "teamwrok": "teamwork", "beter": "better", "befor": "before", "alot": "a lot", "dont": "don't", "doesnt": "doesn't"}
SYNS = {"good": "great, helpful, useful", "bad": "terrible, awful", "very": "really, extremely", "like": "enjoy, love", "help": "assist, support", "think": "believe, feel",
        "work": "do the job, cooperate", "people": "humans, others", "thing": "situation, problem", "things": "situations, problems", "important": "essential, necessary", "team": "group, crew"}

DIAL = {
 "hub": [["A", "This is Commander Nova at Star Command. Welcome aboard, rookie!"], ["B", "Hi! I'm Max. I'm a rookie too. It's my first day!"], ["A", "Today we learn how to offer help, and why nobody should do everything alone."], ["B", "Nine missions. Earn stars and go from rookie to Space Ranger!"]],
 "m1": [["A", "Pre-flight briefing. Every good mission starts with questions."], ["B", "Answer each question out loud. I'll show you a model answer after."], ["A", "Don't overcomplicate it. Short, clear answers!"]],
 "m2": [["B", "Incoming transmission from Buzz Lightyear!"], ["A", "Watch the scene. Then tick only the sentences you really heard."], ["B", "Careful! Some sentences are fake transmissions."]],
 "m3": [["A", "Now you are the voice actor."], ["B", "Listen to each line, copy the feeling, then dub the whole scene!"], ["A", "Buzz sounds proud and a little annoyed. Can you sound like him?"]],
 "m4": [["B", "Launch pad ready! Read the clue and find the right phrase."], ["A", "Every correct answer launches a rocket. Be quick before the countdown ends!"]],
 "m5": [["A", "Welcome to the star map."], ["B", "Connect two stars to make a space collocation, like outer space."], ["A", "Then listen and say each one with smooth connected speech."]],
 "m6": [["B", "Opening the comms channel. Emily and Jack are talking about homework."], ["A", "Listen first. Then take a role and speak with them!"]],
 "m7": [["A", "This film has no words. Your job is to bring it to life."], ["B", "Watch each scene, write a sentence, then narrate the whole film!"], ["A", "Use the glossary, and check your spelling."]],
 "m8": [["B", "Interpreter mode on. Read the Arabic sentence."], ["A", "Say it in English. Use the lesson phrases, then compare with the model."]],
 "m9": [["A", "Launch Control! A game for the whole class, on one screen."], ["B", "The wheel picks a student, a question and a phrase you must use."], ["A", "Talk for thirty seconds. No stopping! Ready for launch?"]],
 "fin": [["B", "Mission complete! I'm not a rookie anymore!"], ["A", "Well done, Space Ranger. Remember: we are better off working together."]]}
DIAL_AR = {"hub": "مرحباً بك في قيادة النجوم! اليوم نتعلم كيف نعرض المساعدة، ولماذا العمل معاً أفضل.",
           "m1": "أجب عن كل سؤال بصوتك، ثم استمع إلى الإجابة النموذجية.", "m2": "شاهد المشهد، ثم ضع علامة على الجمل التي سمعتها فقط.",
           "m3": "استمع إلى كل جملة وقلّدها، ثم قم بدبلجة المشهد كاملاً.", "m4": "اقرأ الدليل واختر العبارة الصحيحة قبل انتهاء العد التنازلي.",
           "m5": "صِل نجمتين لتكوين تعبير فضائي، ثم انطقه بشكل متصل.", "m6": "استمع إلى إيميلي وجاك، ثم خذ دوراً وتحدث معهما.",
           "m7": "الفيلم بلا كلام. شاهد كل مشهد، اكتب جملة، ثم احكِ الفيلم كاملاً.", "m8": "اقرأ الجملة العربية وقلها بالإنجليزية.",
           "m9": "لعبة للصف كله: العجلة تختار طالباً وسؤالاً وعبارة يجب استخدامها.", "fin": "أحسنت! تذكّر: من الأفضل أن نعمل معاً."}
REACT = {"ok": [["A", "Great job, rookie!"], ["B", "Yes! Perfect!"], ["A", "Mission success!"], ["B", "Nice one!"]],
         "no": [["B", "Oops! Not quite."], ["A", "Almost. Check the answer."], ["B", "Hmm, try again!"]]}
NARR = {"launch": ["B", "Three, two, one, launch!"], "abort": ["A", "Mission abort! Try again."], "tick_end": ["A", "Transmission check complete."], "go": ["A", "Your turn! Go!"],
        "ranger": ["A", "Congratulations! You are now a Space Ranger!"]}


def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    for i, w in enumerate(WARM): c[f"wq{i}"] = ("A", w[0] if i not in (5, 6, 7, 8, 9) else ["How do we say this Arabic word in English? Give an example.", "How do we say this Arabic sentence in English? Give an example.", "How do we say this Arabic word in English? Give an example.", "How do we describe this Arabic word in English? Give an example.", "Say these five Arabic words in English."][i - 5]); c[f"wa{i}"] = ("B", w[2])
    for i, t in enumerate(TICK): c[f"tk{i}"] = ("A", t[0])
    for i, b in enumerate(BONUS): c[f"bq{i}"] = ("B", b[0])
    for i, g in enumerate(GLOSS):
        p = g[0].replace("…", "...").replace(" / ", ", ").strip(); p = p[0].upper() + p[1:]
        c[f"gl{i}"] = ("A", p + ("" if p.endswith(("?", ".")) else ".") + " " + g[2])
    for i, f in enumerate(FORMS): c[f"fm{i}"] = ("B", f[0].replace("___", f[1]))
    for i, x in enumerate(CTX): c[f"cx{i}"] = ("A", x[0])
    for i, x in enumerate(COLLOC): c[f"co{i}"] = ("A", f"{x[0][0].upper() + x[0][1:]} {x[1]}. {x[3]}")
    for i, x in enumerate(SPACEW): c[f"sw{i}"] = ("A", f"{x[0][0].upper() + x[0][1:]}. {x[2]}")
    for i, (r, t, g) in enumerate(DLG): c[f"dl{i}"] = (r, t)
    for i, q in enumerate(DLGQ): c[f"dq{i}"] = ("B", q[0])
    c["tm"] = ("A", TIMBER_MODEL); c["wi"] = ("B", WHATIF_MODEL)
    for i, s in enumerate(TIMBER): c[f"ts{i}"] = ("A", s[4])
    for i, t in enumerate(TRANS): c[f"tr{i}"] = ("A", t[1])
    for i, t in enumerate(TALK): c[f"tq{i}"] = ("B", t[0]); c[f"tf{i}"] = ("B", t[1])
    return c
