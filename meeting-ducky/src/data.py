# Lesson 1 · Level 2 (A2) · The Land Before Time: Meeting Ducky
import json
LINES = json.load(open('/home/claude/l1/lines.json', encoding='utf-8'))
# sub-clips of the long line 7
SUBS = {"7a": [55.75, 57.8, "All right."], "7b": [58.9, 65.1, "I'm not a long neck. I'm a big mouth. But I am all alone. I am."], "7c": [67.8, 70.25, "I lost my family in the big earth shake."]}

HOSTS = {"A": "Zoe", "B": "Sam"}
DIAL = {
 "hub": [["A", "Hi everyone! I'm Zoe."], ["B", "And I'm Sam. Welcome to Lesson one!"], ["A", "Today we watch a scene from The Land Before Time."], ["B", "Little dinosaurs, a long journey, and lots of new words!"], ["A", "Follow the footprints. Let's go!"]],
 "s1": [["B", "First stop: the Picture Puzzle."], ["A", "Look at four pictures from the video. Say what you see."], ["B", "Then put them in order. What happened first?"]],
 "s2": [["A", "Catch the Leaf!"], ["B", "Watch the scene. Words fall like leaves."], ["A", "Tap a leaf only when you hear it. Careful! Some leaves are not in the scene."]],
 "s3": [["B", "Welcome to the nest. Twenty eggs, twenty words."], ["A", "Listen, say the word, and the egg hatches!"], ["B", "Then pick the right form. For example: lose, lost, or loss."]],
 "s4": [["A", "Footprints in the sand! Some words are missing."], ["B", "Listen, and type the missing word. Then say the whole sentence."], ["A", "The audio is fast. Use Slow if you need it!"]],
 "s5": [["B", "Cross the river on the stones."], ["A", "Tap the words in the right order. Don't step on a crack!"], ["B", "When the sentence is ready, say it out loud."]],
 "s6": [["A", "This is the Voice Cave. These are the real voices from the film."], ["B", "Repeat after them. Then be Littlefoot, Ducky, or Petrie!"]],
 "s7": [["B", "Time to talk! Roll the dino dice."], ["A", "Answer the question for thirty to sixty seconds. Use the sentence helpers."]],
 "s8": [["A", "Last stop! Write your summary on the stone."], ["B", "Then read it out loud, and say thank you in your own way."]],
 "hw": [["B", "Homework time. Translate the sentences into English."], ["A", "Use the glossary to help you. Then check with the key."]],
 "fin": [["A", "You made it to the Great Valley!"], ["B", "Well done, explorer. See you next lesson!"]],
}
DIAL_AR = {
 "hub": "مرحباً! اليوم نشاهد مشهداً من فيلم The Land Before Time: ديناصورات صغيرة ورحلة طويلة وكلمات جديدة. اتبع آثار الأقدام!",
 "s1": "انظر إلى أربع صور من الفيديو وصِف ما تراه، ثم رتّبها: ماذا حدث أولاً؟",
 "s2": "شاهد المشهد. الكلمات تسقط مثل الأوراق. اضغط الورقة فقط عندما تسمعها. انتبه: بعض الأوراق ليست في المشهد!",
 "s3": "عشرون بيضة وعشرون كلمة: استمع، قل الكلمة لتفقس البيضة، ثم اختر الصيغة الصحيحة.",
 "s4": "استمع واكتب الكلمة الناقصة، ثم قل الجملة كاملة. الصوت سريع؛ استخدم Slow إذا احتجت.",
 "s5": "اعبر النهر على الحجارة: اضغط الكلمات بالترتيب الصحيح. لا تدُس على الحجر المتشقق! ثم قل الجملة.",
 "s6": "هذه أصوات الفيلم الحقيقية: ردّد بعدهم، ثم مثّل دور ليتل فوت أو داكي أو بيتري.",
 "s7": "ارمِ النرد وأجب عن السؤال لمدة ٣٠-٦٠ ثانية باستخدام مساعدات الجمل.",
 "s8": "اكتب ملخصك على الحجر ثم اقرأه بصوت عالٍ، وقل شكراً بطريقتك.",
 "hw": "الواجب: ترجم الجمل إلى الإنجليزية مستعيناً بالقاموس، ثم قارن بالإجابة.",
}
REACT = {"ok": [["A", "Great job!"], ["B", "Yes! That's right!"], ["A", "Wow, well done!"], ["B", "Perfect!"]],
         "no": [["B", "Oops! Try again."], ["A", "Not quite. Look at the answer."], ["B", "Almost! Listen again."]]}
NARR = {
 "c_go": ["A", "Ready? Watch, listen, and catch!"],
 "c_end": ["B", "Great listening! Let's see your leaves."],
 "e_say": ["A", "Now say the word, and hatch the egg!"],
 "st_crack": ["B", "Crack! Not that one!"],
 "dice": ["B", "Roll the dice!"],
 "sum_read": ["A", "Now read your summary out loud, slowly and clearly."],
 "sum_thanks": ["B", "And now, say thank you in your own way!"],
 "n0": ["A", "Littlefoot. He is a Longneck. An Apatosaurus."],
 "n1": ["A", "Ducky. She is a Bigmouth. A Saurolophus."],
 "n2": ["A", "Petrie. He is a Flyer. A Pteranodon."],
 "n3": ["A", "Sharptooth. He is a T-rex. A Tyrannosaurus."],
 "gb11": ["B", "Let's go up there before it's dark."],
 "gb12": ["B", "I flew to London last year."],
}

# Warm-up pictures (doc A-D) and the correct time order: D, A, B, C
PICS = [["A", "pic5", 97.0], ["B", "pic6", 154.5], ["C", "pic7", 198.5], ["D", "pic8", 73.0]]
PIC_ORDER = ["D", "A", "B", "C"]
PIC_HELP = ["In picture __, I can see…", "There is / There are…", "He / She is (walking, sitting, smiling)…", "The sky is (red, orange, dark)…", "I think he / she feels…"]

# Catch the Leaf: [phrase, clip id, Arabic]
CATCH = [["I said", "r1", "قلتُ"], ["Maybe", "r3", "ربما"], ["You cannot talk", "r3", "لا تستطيع الكلام"], ["Yet", "r3", "بعد / حتى الآن"],
 ["Don't you know", "r4", "ألا تعرف؟"], ["Whatever you are", "r5", "أياً كنت"], ["Tail", "r6", "ذيل"], ["I am all alone", "r7b", "أنا وحيد تماماً"],
 ["Lost", "r7c", "فقدتُ / أضعتُ"], ["Earth shake", "r7c", "اهتزاز الأرض"], ["All right", "r7a", "حسناً"], ["You have to keep up", "r10", "عليك أن تواكب"],
 ["Will", "r11", "سوف"], ["Mine", "r18", "لي / خاصتي"], ["Don't step on a crack", "r19", "لا تدُس على شقّ"], ["My stomach is talking", "r20", "بطني يقرقر (أنا جائع)"],
 ["I wonder", "r21", "أتساءل"], ["Tastes", "r21", "طعمه"], ["Should", "r22", "ينبغي"], ["Funny", "r25", "مضحك"]]
CATCH_X = ["I say", "Maybe not", "You can talk", "Do you know", "Whoever you are", "Head", "I am all right", "Found", "Earthquake", "Keep going", "Yours", "Don't step on a rock", "My stomach hurts", "I think", "Smells", "Could"]

# Word Eggs: [word, pos, Arabic, forms, family sentence (___), options (first=correct)]
GLOSS = [
 ["say", "verb", "يقول", "say · said · saying", "Yesterday she ___ hello to me.", ["said", "say", "saying"]],
 ["know", "verb", "يعرف", "know · knew · known", "I ___ the answer last week.", ["knew", "know", "known"]],
 ["whatever", "pronoun", "أي شيء / مهما", "whatever you want · whatever happens", "Take ___ you want.", ["whatever", "whoever", "wherever"]],
 ["tail", "noun", "ذيل", "tail · tailor", "The cat moved its ___.", ["tail", "tailor", "tale"]],
 ["I am all alone", "phrase", "أنا وحيد تماماً", "all alone = completely alone", "Nobody is at home. I am ___.", ["all alone", "all along", "all ready"]],
 ["lose", "verb", "يُضيّع / يخسر", "lose · lost · loss", "He ___ his phone yesterday.", ["lost", "lose", "loss"]],
 ["earth shake", "phrase", "اهتزاز الأرض", "earth shake · earthquake", "The big ___ broke many houses.", ["earthquake", "earth", "shaking"]],
 ["all right", "adj / adv (formal)", "بخير / حسناً", "Are you all right?", "Are you ___? You look tired.", ["all right", "all alone", "all ready"]],
 ["alright", "adj / adv (informal)", "بخير / حسناً", "It's alright!", "It's ___, don't worry!", ["alright", "already", "along"]],
 ["keep up with", "phrasal verb", "يواكب", "keep up · kept up · keep it up!", "Try to ___ with the lesson.", ["keep up", "keep out", "keep off"]],
 ["herd", "noun", "قطيع", "a herd of cows · move in herds", "We saw a ___ of cows.", ["herd", "heard", "hard"]],
 ["step on", "phrasal verb", "يدوس على", "step on · stepped on", "Don't ___ the flowers!", ["step on", "step in", "stop on"]],
 ["crack", "noun / verb", "شقّ / يتشقّق", "a crack · cracked · crack a joke", "There is a ___ in the wall.", ["crack", "cracked", "cracking"]],
 ["my stomach is talking", "idiom", "بطني يقرقر (أنا جائع)", "= I am hungry", "I'm hungry. My ___ is talking.", ["stomach", "mouth", "stomachs"]],
 ["taste", "verb", "يتذوّق", "taste · tasted · tasty", "This soup is very ___!", ["tasty", "taste", "tasted"]],
 ["funny", "adjective", "مضحك", "funny · fun", "That movie was very ___. We laughed a lot.", ["funny", "fun", "funniness"]],
 ["fly", "verb", "يطير", "fly · flew · flown", "The bird ___ over the tree.", ["flew", "flied", "flown"]],
 ["get way up", "phrase", "يصعد عالياً", "get up · got up", "The balloon ___ way up in the sky.", ["got", "get", "getting"]],
 ["climb", "verb", "يتسلّق", "climb · climbed · climb up / down", "He ___ the tree quickly yesterday.", ["climbed", "climb", "climbing"]],
 ["hard", "adjective", "صعب", "hard · hardly · hardship", "This test is ___ for me.", ["hard", "hardly", "hardness"]],
]

# Gap footprints (Audio 1). clip ids b0..b13; items 11 and 12 use clean native recordings (gb11, gb12)
GAPS = [["I ___ my bag again.", ["lost"]], ["Don't ___ on a crack.", ["step"]], ["He is not here ___.", ["yet"]], ["The cat moved ___ tail.", ["its"]],
 ["You ___ talk in class.", ["cannot", "can't", "can not"]], ["I ___ what is in the box.", ["wonder"]], ["This cake ___ so good!", ["tastes"]],
 ["___ we can play after lunch.", ["maybe"]], ["I ___ help you later.", ["will"]], ["That pen is ___.", ["mine"]], ["I am hungry. My stomach is ___.", ["talking"]],
 ["Let's go up ___ before it's dark.", ["there"]], ["I ___ to London last year.", ["flew"]], ["Are you ___ right?", ["all"]]]
GAP_AUD = ["b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "gb11", "gb12", "b13"]

# Stepping stones (Audio 2): scrambled words (from the sheet) and answers. Item 3 adds "at" (missing from the sheet's word list).
STONES = [["help / I / you / said / I / will", "I said I will help you."], ["know / Don't / how / ride / a / you / bike / to", "Don't you know how to ride a bike?"],
 ["all / home / I / am / alone / at", "I am all alone at home."], ["talk / You / teacher / cannot / the / when / speaks", "You cannot talk when the teacher speaks."],
 ["what / is / I / wonder / there", "I wonder what is there."], ["Maybe / go / can / we / park / the / to", "Maybe we can go to the park."],
 ["again / lost / I / bag / my", "I lost my bag again."], ["talking / is / stomach / My", "My stomach is talking."],
 ["class / You / keep / must / up / with / the", "You must keep up with the class."], ["help / I / will / homework / your / with / you", "I will help you with your homework."],
 ["is / book / mine / That", "That book is mine."], ["was / funny / That / very", "That was very funny."], ["crack / step / on / Don't / a", "Don't step on a crack."],
 ["every / I / summer / climb", "I climb every summer."]]

# Voice Cave: shadow lines (clip id) + simple sound tips
SHADOW = [["r4", ["Don't you know → don-chu-know", "anything → EN-ee-thing"]], ["r6", ["I'm a long neck → I-ma-long-neck", "tail like you → tay-lai-kyou"]],
 ["r7b", ["I am all alone → I-a-maw-la-lone", "big mouth → th: tongue between your teeth"]], ["r7c", ["lost my family → los-my-family", "earth shake → erth-shake (th sound)"]],
 ["r10", ["come on → cuh-mon", "keep up → kee-pup"]], ["r13", ["gonna = going to", "until I find → un-ti-lai-find"]],
 ["r18", ["Mine is Ducky → mai-nis-ducky", "that is what it is → tha-tiz-wha-di-tiz"]], ["r19", ["step on a crack → ste-po-na-crack", "break your back → brei-kyor-back"]],
 ["r21", ["wonder → WUN-der", "tastes like → tayst-like"]], ["r22", ["should → shud (the L is silent)", "talking → TAW-king (silent L)"]],
 ["r29", ["how did you → how-di-ju", "get way up → ge-tway-up"]], ["r31", ["flyer → FLY-er", "not a faller → no-da-FAW-ler"]]]
DUB = [
 {"id": "d1", "title": "Ducky wants to come", "ar": "داكي تريد المجيء", "roles": ["Littlefoot", "Ducky"], "segs": [[6], [7], [8], [9], [10], [11], [12], [13]]},
 {"id": "d2", "title": "The walk begins", "ar": "بداية الرحلة", "roles": ["Littlefoot", "Ducky"], "segs": [[14], [15], [16], [17], [18], [19], [20], [21], [22]]},
 {"id": "d3", "title": "Meeting Petrie", "ar": "لقاء بيتري", "roles": ["Littlefoot", "Ducky", "Petrie"], "segs": [[23], [24], [25], [26], [27], [28], [29], [30], [31], [32], [33], [34]]},
]

# Talk Rock (Let's Talk): [category, question, expect groups, helper]
TALK = [
 ["scene", "Describe Ducky's personality and explain why she is alone.", [["Personality", ["happy", "friendly", "funny", "kind", "talkative", "cute", "brave", "nice", "loud"]], ["Why alone", ["lost", "family", "earth shake", "earthquake"]]], "Ducky is … and … · She is alone because she lost …"],
 ["scene", "Describe how Littlefoot feels and say where he is going.", [["Feeling", ["sad", "lonely", "tired", "alone", "brave", "worried", "hungry"]], ["Where", ["great valley", "valley", "grandparents"]]], "Littlefoot feels … · He is going to …"],
 ["scene", "Describe Petrie and explain if he is strong or weak. Why?", [["Strong / weak", ["strong", "weak"]], ["Why", ["because", "cannot fly", "can't fly", "fell", "fall", "climb", "scared"]]], "Petrie is … · I think he is weak/strong because …"],
 ["scene", "Describe the journey to the Great Valley and explain why the characters travel together.", [["Journey", ["walk", "journey", "long", "travel", "go", "find"]], ["Together because", ["together", "friends", "alone", "help", "safe", "because"]]], "The journey is … · They travel together because …"],
 ["scene", "Describe the friendship between Littlefoot and Ducky and say what lesson we can learn from the story.", [["Friendship", ["friends", "friendship", "help", "kind", "together"]], ["Lesson", ["learn", "lesson", "should", "never", "always"]]], "They are good friends because … · We learn that we should …"],
 ["me", "Describe a time when you felt alone. What happened?", [["When", ["when", "last", "ago", "one day", "yesterday"]], ["Feeling", ["felt", "alone", "sad", "lonely", "scared"]]], "One day, … · I felt … because …"],
 ["me", "Describe your best friend. Why do you like them?", [["Describe", ["he is", "she is", "tall", "kind", "funny", "friendly", "clever"]], ["Why", ["because", "like", "love"]]], "My best friend is … · He/She is … · I like him/her because …"],
 ["me", "Describe a time when you helped someone.", [["Who", ["my", "friend", "mother", "father", "brother", "sister", "man", "woman", "neighbor"]], ["What you did", ["helped", "carried", "gave", "showed", "fixed", "took"]]], "Last …, I helped my … · I … (carried / gave / showed) …"],
 ["me", "Describe a place you want to go in the future.", [["Place", ["want to go", "would like", "dream", "visit", "travel"]], ["Why", ["because", "beautiful", "see", "famous"]]], "I want to go to … · because it is …"],
 ["me", "Describe how you feel when you lose something important.", [["Feeling", ["feel", "sad", "angry", "worried", "upset", "nervous"]], ["Example", ["when", "lost", "phone", "keys", "wallet", "bag"]]], "When I lose …, I feel … · Once, I lost my …"],
 ["dino", "What are the names of the three ancient creatures we saw in the scene?", [["Longneck", ["longneck", "long neck", "apatosaurus", "littlefoot"]], ["Bigmouth", ["bigmouth", "big mouth", "duck", "ducky", "saurolophus"]], ["Flyer", ["flyer", "pteranodon", "petrie"]]], "The first one is a … · The second one is … · The third one is …"],
 ["dino", "Do you know anything about dinosaurs, how they lived, and why they disappeared?", [["How they lived", ["lived", "ate", "eat", "plants", "meat", "herds", "eggs"]], ["Why they disappeared", ["meteor", "volcano", "climate", "extinct", "disappeared", "died"]]], "Dinosaurs lived … · They ate … · They disappeared because …"],
]
CHART = [["Littlefoot", "Longneck (Apatosaurus)", "ay-puh-POH-tuh-sawr-us", "neck رقبة · tree شجرة · leaf ورقة · family عائلة · journey رحلة", "search يبحث · die يموت · disappear يختفي", "kind لطيف · gentle هادئ · tall طويل · brave شجاع"],
 ["Ducky", "Bigmouth (Saurolophus)", "saw-ROL-uh-fus", "water ماء · friend صديق · voice صوت · group مجموعة", "swim يسبح · follow يتبع · smile يبتسم · change يتغيّر · destroy يدمّر", "happy سعيد · friendly ودود · loud صاخب · small صغير · cute لطيف"],
 ["Petrie", "Flyer (Pteranodon)", "tuh-RAN-uh-don", "wing جناح · rock صخرة · height ارتفاع · extinction انقراض · meteor نيزك", "fly يطير · fall يسقط · climb يتسلّق · survive ينجو", "scared خائف · weak ضعيف · light خفيف · nervous متوتر"],
 ["Sharptooth", "T-rex (Tyrannosaurus)", "tee-REX", "teeth أسنان · danger خطر · hunter صياد · forest غابة · volcano بركان · fire نار · dust غبار · climate مناخ", "chase يطارد · bite يعض · attack يهاجم · go extinct ينقرض", "dangerous خطير · sharp حاد · huge ضخم · scary مخيف · aggressive عدواني"]]

# Homework translation (sheet's Arabic + answer key)
# Homework translation: the sheet's Arabic + model answers written to match it (the sheet key fits shorter sentences)
HW = [
[
"قال المعلم شيئًا مهمًا لكن الطلاب لم يصغو جيدا. لذلك لم يعد المعلم ماقال مرة اخرى.",
"The teacher said something important, but the students didn't listen well. So the teacher didn't say it again.",
[
"said"
]
],
[
"كنت اعرف اسمه من قبل لكنني نسيت الان. لم اعد اتذكر حتى اسمي.",
"I knew his name before, but now I forgot it. I can't even remember my own name!",
[
"knew"
]
],
[
"خذ أي شيء يعجبك واعطني اي شيء يعجبني.",
"Take whatever you like, and give me whatever I like.",
[
"whatever"
]
],
[
"الذيل الطويل صفة مميزة لبعض الحيوانات في الغابة منها الاسد.",
"A long tail is a special feature of some animals in the forest, like the lion.",
[
"tail"
]
],
[
"أنا وحدي تماما في الغرفة وهذا ماجعلني ادرس براحة اكبر.",
"I am all alone in the room, and this helped me study more comfortably.",
[
"all alone"
]
],
[
"ضاعت محفظتي يوم امس ووجدتها اليوم ممتلئه بالنقود. ماتفعل لوكنت مكاني؟",
"I lost my wallet yesterday, and today I found it full of money. What would you do if you were me?",
[
"lost"
]
],
[
"شعرت باهتزاز في الأرض لكني لم احرك ساكنا.",
"I felt the earth shake, but I didn't move at all.",
[
"earth",
"shake",
"shook"
]
],
[
"هل أنت بخير؟ تبدو مرهقا بشدة وغالبك النعاس.",
"Are you all right? You look very tired and sleepy.",
[
"all right"
]
],
[
"الأمور جيدة، لا تقلق. لكنها ستسوء لاحقا. انا متاكد. لكن لايهم، لاتقلق.",
"Things are alright, don't worry. But they will get worse later, I'm sure. It doesn't matter, don't worry.",
[
"alright",
"all right"
]
],
[
"حاول أن تواكب الدرس في المرة البعد القادمة والا فشلت في الامتحان.",
"Try to keep up with the lesson next time, or you will fail the exam.",
[
"keep up"
]
],
[
"انتظر حتى تنتهي القصة ثم اذهب لبيتك لكي تستريح. لكن لاتروها لاحد.",
"Wait until the story ends, then go home and rest. But don't tell it to anyone.",
[
"until"
]
],
[
"وجدت كتابي تحت الطاولة ومملوءا بالتراب كان لم يقراء ابدا.",
"I found my book under the table, full of dust, as if nobody ever read it.",
[
"found"
]
],
[
"رأيت قطعان من الأبقار في الطريق. هل نلاحقها ياشباب.",
"I saw herds of cows on the road. Should we follow them, guys?",
[
"herd",
"herds"
]
],
[
"لا تدس على الهاتف! انتبه هل فقدت علقلك. ايها الوقح اللئيم.",
"Don't step on the phone! Be careful! Have you lost your mind? You rude, mean person!",
[
"step on"
]
],
[
"هناك شق في الزجاج. علي اصلاحه حالا والان.",
"There is a crack in the glass. I have to fix it right now.",
[
"crack"
]
],
[
"بطني يقرقر، أنا جائع! باستطاعتي ابتلاع الثلاجة باكملها.",
"My stomach is talking. I'm hungry! I could eat the whole fridge.",
[
"stomach"
]
],
[
"تذوقت الحلوى وكانت لذيذة. الان اريد ان اتذوق المزيد منها.",
"I tasted the sweets and they were delicious. Now I want to taste more of them.",
[
"tasted",
"taste"
]
],
[
"النكتة كانت مضحكة جدًا. لكننا لم نكن نضحك بسببها بل بسببك.",
"The joke was very funny, but we weren't laughing at the joke. We were laughing at you.",
[
"funny"
]
],
[
"الطائرة حلقت في السماء والكاذبون في الارض.",
"The plane flew in the sky, and the liars stayed on the ground.",
[
"flew"
]
],
[
"تسلقنا الجبل حتى وصلنا لأعلى نقطة لكي لانجد شيء يذكر.",
"We climbed the mountain until we got way up to the top, but we didn't find anything special.",
[
"climbed",
"way up"
]
],
[
"تسلق الولد السلم. لكنه صقط على الارض بعد ان تعثر.",
"The boy climbed the ladder, but he tripped and fell to the ground.",
[
"climbed",
"fell"
]
],
[
"هذا السؤال صعب عليّ. اما ان تبطئ الصوت او تعطيني المزيد من الوقت ياستاذ.",
"This question is hard for me. Please slow down the audio or give me more time, teacher.",
[
"hard"
]
]
]

def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    for i, g in enumerate(GLOSS):
        c[f"gw{i}"] = ("A", g[0][0].upper() + g[0][1:] + ".")
        c[f"ge{i}"] = ("B", g[4].replace("___", g[5][0]))
    for i, t in enumerate(TALK): c[f"tq{i}"] = ("A" if i % 2 == 0 else "B", t[1])
    for i, h in enumerate(HW): c[f"hm{i}"] = ("A" if i % 2 else "B", h[1])
    return c
