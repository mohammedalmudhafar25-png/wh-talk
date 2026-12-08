# Lesson 7 · A1 · Alex Visiting the Doctor — built from Mohammed's "7- ..." files
HOSTS = {"A": "Mia", "B": "Noah"}
ROOMS = [  # id, room no., room name, subtitle, c1, c2, skills
 ["r1", "101", "Reception", "Guess the clinic words", "#0EA5E9", "#38BDF8", ["VOCABULARY", "SPEAKING"]],
 ["r2", "102", "Waiting Room", "Alex & Dr. Oliver", "#2E6BE6", "#4DA3FF", ["LISTENING", "READING"]],
 ["r3", "103", "Doctor's Office", "Shadow & act the visit", "#E2457A", "#FF7B8F", ["SPEAKING", "PRONUNCIATION"]],
 ["r4", "104", "Future Lab", "will: decide, promise, offer", "#7B5CF0", "#B06CF2", ["GRAMMAR", "SPEAKING"]],
 ["r5", "105", "Pharmacy", "Modal verbs", "#21A366", "#5ED16F", ["GRAMMAR", "LISTENING"]],
 ["r6", "106", "Front Desk", "Polite requests", "#E9A800", "#FFD13D", ["SPEAKING", "LISTENING"]],
 ["r7", "107", "Hearing Test", "10 movie clips", "#13233F", "#3A4E7A", ["LISTENING", "SPELLING"]],
 ["r8", "108", "X-ray Room", "over- under- super- mega- mini- micro-", "#0891B2", "#22D3EE", ["VOCABULARY", "SPELLING"]],
 ["r9", "109", "Dr. You — LIVE", "Your own advice show", "#E2343E", "#FF8A3D", ["FREE SPEAKING", "CREATIVE"]],
 ["r10", "110", "Consultation", "Talk to Mr. Mohammed", "#7A5CC8", "#A98BEA", ["SPEAKING", "FLUENCY"]],
 ["r11", "111", "Emergency!", "Whole-class game", "#B91C1C", "#F05252", ["SPEAKING", "TEAMS"]],
 ["r12", "112", "Discharge", "Diary, I can… & chart", "#14B8A6", "#2BD9A8", ["WRITING", "REVIEW"]],
]
DIAL = {
 "hub": [["A", "Hello and welcome to City Clinic! I'm Nurse Mia."], ["B", "And I'm Noah from reception. Today, Alex is visiting the doctor."], ["A", "First, choose how you practise: alone, with a partner, or in groups."], ["B", "Then pick a room. Every room is an activity. Let's go!"]],
 "r1": [["B", "Welcome to Reception! Look at the picture. What is it called?"], ["A", "Say the word. Then say a sentence with it, like a real doctor!"], ["B", "In the second game, you hear the word and find the picture."]],
 "r2": [["A", "This is the waiting room. Listen to Alex and Doctor Oliver."], ["B", "You control the player: play, pause, go back, or repeat a line."], ["A", "Then guess what comes next, and take the check-up quiz!"]],
 "r3": [["B", "You are in the doctor's office now."], ["A", "Shadow the lines: listen, then say them the same way."], ["B", "Then act the visit. Alone, the app is your partner. In pairs, you are both actors!"]],
 "r4": [["A", "Welcome to the Future Lab! We use will for the future."], ["B", "Decisions, promises, offers, questions, and guesses."], ["A", "In the Promise Machine, you hear a situation and answer with will!"]],
 "r5": [["B", "This is the pharmacy. Every bottle is a modal verb."], ["A", "Can, could, should, must, have to, may, might, would, shall, and ought to."], ["B", "Open the bottles, watch Mr. Mohammed's videos, then treat the patient!"]],
 "r6": [["A", "Front desk! Let's be polite."], ["B", "Can you, could you, would you mind, and I wonder if I could."], ["A", "Watch the movie moment and say the lines like the actor!"]],
 "r7": [["B", "Hearing test time! Listen to ten real movie clips."], ["A", "Write the missing words, then say the line like the actor."], ["B", "Would you becomes wouldja. Could you becomes couldja!"]],
 "r8": [["A", "The X-ray room! Look inside the words."], ["B", "Over means too much. Under means too little."], ["A", "Super, mega, mini, and micro tell us the size. Build new words!"]],
 "r9": [["B", "Welcome to Doctor You, live! Today, you are the doctor on a radio show."], ["A", "A caller has a problem. Listen, ask questions, and give your best advice."], ["B", "Use should, must, might, and will. Your words become a real prescription!"]],
 "r10": [["A", "Consultation time! Mr. Mohammed has eight questions for you."], ["B", "Listen, start the timer, and answer."], ["A", "Your answers are saved. Send them to him!"]],
 "r11": [["B", "Emergency! A game for the whole class."], ["A", "Next patient, please! The app picks a student and a card."], ["B", "Answer before the time ends and win points for your team!"]],
 "r12": [["A", "You are ready to leave the clinic!"], ["B", "Write your health diary, tick what you can do, and see your medical chart."], ["A", "Fully recovered! Great job, and get well soon!"]],
}
DIAL_AR = {
 "hub": "أهلاً بك في عيادة المدينة! اختر طريقة التدريب: وحدك، مع زميل، أو مجموعات. ثم اختر غرفة: كل غرفة نشاط.",
 "r1": "انظر إلى الصورة وقل اسمها، ثم قل جملة بها. في اللعبة الثانية تسمع الكلمة وتختار الصورة.",
 "r2": "استمع إلى أليكس والدكتور أوليفر. تحكّم بالمشغّل: تشغيل، إيقاف، رجوع، تكرار. ثم خمّن الجملة التالية وحلّ اختبار الفحص.",
 "r3": "استمع وقلّد الجمل (الظل)، ثم مثّل الزيارة: وحدك والتطبيق شريكك، أو مع زميلك وكلاكما ممثّل.",
 "r4": "نستخدم will للمستقبل: قرار، وعد، عرض مساعدة، طلب، رفض، توقّع. في آلة الوعود تسمع موقفاً وتجيب بـ will.",
 "r5": "كل زجاجة دواء فعل مساعد (modal). افتحها، شاهد الفيديو، ثم عالج المريض بالإجابات الصحيحة.",
 "r6": "الطلبات المهذبة: Can you / Could you / Would you mind + ing / I wonder if I could. شاهد المقطع وقلّد الممثّل.",
 "r7": "استمع إلى عشرة مقاطع حقيقية، اكتب الكلمات الناقصة، ثم قل الجملة مثل الممثّل.",
 "r8": "بادئات الدرجة والحجم: over كثير جداً، under قليل جداً، super / mega كبير، mini / micro صغير.",
 "r9": "أنت الطبيب في برنامج إذاعي مباشر! استمع للمتصل، اسأله، ثم أعطه نصيحتك بـ should / must / might / will. كلامك يصبح وصفة طبية حقيقية.",
 "r10": "استمع لأسئلة الأستاذ محمد، شغّل المؤقت وأجب. إجاباتك محفوظة ويمكنك إرسالها.",
 "r11": "لعبة للصف كله: التطبيق يختار طالباً وبطاقة. أجب قبل انتهاء الوقت.",
 "r12": "اكتب يومياتك الصحية، ضع علامة على ما تستطيع فعله، وشاهد ملفك الطبي. تعافيت تماماً!",
 "fin": "",
}
DIAL["fin"] = [["A", "Wow! You visited every room in the clinic!"], ["B", "You are fully recovered. See you next lesson!"]]
REACT = {"ok": [["A", "Great job!"], ["B", "Yes! That's right!"], ["A", "Perfect!"], ["B", "Nice one!"], ["A", "Excellent!"]],
         "no": [["B", "Oops! Not quite."], ["A", "Almost! Look at the answer."], ["B", "Hmm, listen again!"]]}
NARR = {"next": ["B", "Next patient, please!"], "go": ["A", "Your turn! Go!"], "timeup": ["B", "Time's up!"], "premiere": ["A", "Lights, camera, action! Here is your scene."],
 "healed": ["A", "The patient feels much better. Great work, doctor!"], "worse": ["B", "Oh no, the patient feels worse!"], "found": ["B", "You found it!"], "lock": ["A", "Great! Saved to the chart."]}

# ---------- the dialogue ----------
DLG = [
 ["A", "Uh, good morning, doctor."], ["O", "Good morning. Come in, please. What's your name?"], ["A", "I am Alex."],
 ["O", "Ahh, OK, Alex. My name is Doctor Oliver. Have a seat so we can talk comfortably."],
 ["A", "Thanks, Doctor Oliver. I'm glad I can sit down because I feel a bit weak."],
 ["O", "You're welcome. How can I help you today?"],
 ["A", "Well, I don't feel very well, and I came here because I have a sore throat and a small headache."],
 ["O", "I'm sorry to hear that. How long have you felt like this, and did the pain start suddenly or slowly?"],
 ["A", "Since yesterday evening, and I think it started because I under-slept last night, so I feel extremely tired today."],
 ["O", "I see. When you don't sleep well, your body gets weak, so you should try to sleep more tonight."],
 ["A", "Yeah, I know, and I will go to bed early tonight so I can feel better tomorrow."],
 ["O", "Do you have a cough or a fever, or do you only feel tired and weak?"],
 ["A", "I might have a slight fever because I feel hot sometimes when I move around."],
 ["O", "OK. May I check your temperature now so I can be sure?"],
 ["A", "Sure, you may check it now because I want to know if I have a fever."],
 ["O", "Thank you… alright, it's a little high, but it's nothing serious, so you don't need to worry."],
 ["A", "That's good to hear because I was worried when I felt hot this morning."],
 ["O", "You just have a cold, and it can get better if you rest and drink enough water."],
 ["A", "Oh, OK. Can I still go to work today, or should I stay at home and rest?"],
 ["O", "You can go to work if you really need to, but you shouldn't work too much because your body needs rest."],
 ["A", "Ah, I see. Then, could I take today off so I can sleep and feel better later?"],
 ["O", "Yes, you could take today off, and that would help you recover faster."],
 ["A", "Great, I will stay at home today to rest and take my medicine."],
 ["O", "Alex, could you open your mouth, please, so I can look at your throat?"],
 ["A", "Sure. Ahh…"],
 ["O", "Thank you. Your throat is a bit red, which is normal when you have a cold."],
 ["A", "Is that bad, or will it get better soon if I rest?"],
 ["O", "It will get better soon if you rest and drink warm water, so you should avoid cold drinks today."],
 ["A", "Alright, I will drink warm water and tea because cold drinks make my throat worse."],
 ["O", "You must take this medicine two times a day because it will help your body fight the cold."],
 ["A", "OK. Morning and evening, so I don't forget to take it?"], ["O", "Yes."], ["A", "Got it."],
 ["O", "And you must not drink cold drinks today because they can make your throat hurt more."],
 ["A", "I won't drink anything cold today because I want to feel better soon."],
 ["A", "Shall I take this medicine before or after food so I don't feel sick?"],
 ["O", "Good question. You should take it after food because it is better for your stomach."],
 ["A", "OK, I will take it after food so my stomach feels fine."],
 ["O", "You should also eat light food today, because heavy food makes you feel worse."],
 ["A", "Like soup, because it's easy to eat when my throat hurts?"],
 ["O", "Yes, soup is good, and try not to overeat because that might make you feel uncomfortable."],
 ["A", "Yeah, I overeat when I'm stressed, so I will try to eat small meals today."],
 ["O", "That's a good plan because small meals are easier for your body when you're sick."],
 ["O", "And you must not smoke when you're sick because it slows your recovery."],
 ["A", "No, I don't smoke, and I try to stay away from smoke because it makes my throat hurt. I am going to avoid smoke so I get better faster."],
 ["A", "This clinic is nice, and it feels calm. I feel more relaxed here."],
 ["O", "Thank you. It's a small clinic, but we try to keep it clean and quiet so patients feel comfortable."],
 ["A", "I like that because quiet places help me feel less stressed when I'm sick."],
 ["O", "You may feel better in two or three days if you rest and take your medicine on time."],
 ["A", "And if I don't feel better after that time, what should I do?"],
 ["O", "You can come back, because you might need more medicine if your symptoms don't improve."],
 ["A", "Could I come back on Friday if I still feel bad?"],
 ["O", "Yeah, sure, you can come back on Friday, and I will check you again."],
 ["A", "Thanks, doctor."], ["O", "Not at all. I will write the instructions here so you can follow them easily at home."],
 ["A", "That helps me a lot when I'm tired."], ["O", "No problem. That's normal when people are sick and drained."],
 ["O", "Please wait here for a minute while I get your paper and medicine ready."], ["A", "Sure, I'll wait."],
 ["O", "Here you go. This is everything you need."], ["A", "Thanks a lot."],
 ["O", "One last thing: you should drink water often, rest well, and take your medicine on time so you can recover faster."],
 ["A", "OK, I will do all that because I really want to feel better soon."],
 ["O", "You'll be fine if you follow these steps. Take care."], ["A", "Thanks, doctor. See you."], ["O", "Get well soon."]]
GLOSS = [["glad", "سعيد / مسرور", ["glad"]], ["weak", "ضعيف", ["weak"]], ["sore throat", "التهاب الحلق", ["sore throat"]], ["headache", "صداع", ["headache"]],
 ["pain", "ألم", ["pain"]], ["suddenly", "فجأة", ["suddenly"]], ["under-slept", "نام أقل من اللازم", ["under-slept"]], ["extremely", "جداً / للغاية", ["extremely"]],
 ["cough", "سعال", ["cough"]], ["fever", "حمّى", ["fever"]], ["slight", "خفيف / بسيط", ["slight"]], ["temperature", "درجة الحرارة", ["temperature"]],
 ["serious", "خطير", ["serious"]], ["worry", "يقلق", ["worry", "worried"]], ["a cold", "زكام / برد", ["a cold"]], ["enough", "كافٍ", ["enough"]],
 ["take today off", "يأخذ إجازة اليوم", ["take today off"]], ["recover", "يتعافى", ["recover"]], ["a bit", "قليلاً", ["a bit"]], ["normal", "طبيعي", ["normal"]],
 ["warm", "دافئ", ["warm"]], ["avoid", "يتجنّب", ["avoid"]], ["worse", "أسوأ", ["worse"]], ["medicine", "دواء", ["medicine"]],
 ["fight", "يقاوم / يحارب", ["fight"]], ["forget", "ينسى", ["forget"]], ["hurt", "يؤلم", ["hurt", "hurts"]], ["stomach", "معدة", ["stomach"]],
 ["light food", "طعام خفيف", ["light food"]], ["heavy food", "طعام ثقيل", ["heavy food"]], ["overeat", "يأكل أكثر من اللازم", ["overeat"]], ["stressed", "متوتّر", ["stressed"]],
 ["meals", "وجبات", ["meals"]], ["recovery", "التعافي", ["recovery"]], ["stay away from", "يبتعد عن", ["stay away from"]], ["get better", "يتحسّن", ["get better"]],
 ["calm", "هادئ", ["calm"]], ["patients", "المرضى", ["patients"]], ["on time", "في الوقت المحدّد", ["on time"]], ["symptoms", "الأعراض", ["symptoms"]],
 ["improve", "يتحسّن", ["improve"]], ["Not at all", "عفواً / لا شكر على واجب", ["Not at all"]], ["drained", "منهَك تماماً", ["drained"]], ["follow", "يتّبع", ["follow"]],
 ["Get well soon", "أتمنى لك الشفاء العاجل", ["Get well soon"]]]
GLOSSEX = ["I'm glad you are here.", "I feel weak today.", "I have a sore throat.", "I have a small headache.", "The pain started yesterday.", "It started suddenly.", "I under-slept last night.", "I feel extremely tired.",
 "Do you have a cough?", "I might have a fever.", "I have a slight fever.", "May I check your temperature?", "It's nothing serious.", "Don't worry.", "You just have a cold.", "Drink enough water.",
 "Could I take today off?", "Rest, and you will recover faster.", "My throat is a bit red.", "That's normal.", "Drink warm water.", "Avoid cold drinks.", "Cold drinks make it worse.", "Take this medicine two times a day.",
 "It helps your body fight the cold.", "Don't forget your medicine.", "My throat hurts.", "Take it after food. It's better for your stomach.", "Eat light food today.", "Heavy food makes you feel worse.", "Try not to overeat.", "I overeat when I'm stressed.",
 "Eat small meals.", "Smoking slows your recovery.", "Stay away from smoke.", "You will get better soon.", "The clinic feels calm.", "The patients feel comfortable.", "Take your medicine on time.", "Tell me your symptoms.",
 "Come back if you don't improve.", "Thanks! — Not at all.", "I feel drained.", "Follow these steps.", "Get well soon!"]
NEXT = [5, 7, 11, 13, 18, 20, 26, 29, 35, 39, 49, 51, 53, 64]
QUIZ = [  # question, options, correct index(es)
 ["Where did Alex go?", ["To school", "To the clinic", "To the market", "To the gym"], 1],
 ["Why did Alex feel weak?", ["Because he ate too much", "Because he didn't sleep well", "Because he worked too hard", "Because he ran fast"], 1],
 ["How long has Alex felt sick?", ["Since last week", "Since yesterday evening", "Since this morning", "For one month"], 1],
 ["What problems does Alex have? (Choose two)", ["Sore throat", "Back pain", "Small headache", "Broken leg"], [0, 2]],
 ["What did the doctor want to check?", ["His blood pressure", "His temperature", "His eyes", "His ears"], 1],
 ["What did Alex say about having a fever?", ["He is sure he has a fever", "He might have a slight fever", "He never has a fever", "He had a fever last month"], 1],
 ["What did the doctor say about Alex's temperature?", ["It is very dangerous", "It is a little high", "It is very low", "It is normal and cold"], 1],
 ["What advice did the doctor give about work?", ["Alex must work all day", "Alex should not go to work at all", "Alex can go to work but shouldn't work too much", "Alex must change his job"], 2],
 ["What should Alex drink?", ["Cold drinks", "Only soda", "Warm water and tea", "Iced juice"], 2],
 ["How often should Alex take the medicine?", ["One time a day", "Two times a day", "Three times a day", "Only when he feels pain"], 1],
 ["When should Alex take the medicine?", ["Before food", "After food", "Only at night", "On an empty stomach"], 1],
 ["What kind of food did the doctor advise?", ["Heavy food", "Fast food", "Light food", "Fried food"], 2],
 ["What example of light food did they mention?", ["Rice", "Soup", "Bread", "Cake"], 1],
 ["What habit does Alex have when he is stressed?", ["He sleeps more", "He overeats", "He drinks coffee", "He smokes"], 1],
 ["What does the doctor say about smoking?", ["It helps you relax", "It is fine when you are sick", "It slows recovery", "It helps your throat"], 2],
 ["How does Alex feel about the clinic?", ["It is noisy and busy", "It is boring", "It is calm and relaxing", "It is too big"], 2],
 ["What does the doctor say about the clinic?", ["It is large and crowded", "It is small but clean and quiet", "It is old and dirty", "It is far away"], 1],
 ["When might Alex feel better if he rests and takes his medicine?", ["In one week", "In two or three days", "Next month", "After many weeks"], 1],
 ["What can Alex do if he doesn't feel better?", ["Go to another city", "Come back to the clinic", "Stop taking medicine", "Ignore the symptoms"], 1],
 ["When can Alex come back to the clinic?", ["On Monday", "On Tuesday", "On Friday", "Next month"], 2],
 ["What will the doctor write for Alex?", ["A letter to his boss", "Instructions to follow at home", "A school report", "A contract"], 1],
 ["What does the doctor say about Alex's throat?", ["It is broken", "It is very serious", "It is a bit red", "It is completely fine"], 2],
 ["What should Alex do to recover faster?", ["Drink water often and rest", "Work more hours", "Drink cold drinks", "Eat heavy food"], 0],
]
QFULL = ["Alex went to the clinic.", "He felt weak because he didn't sleep well.", "He has felt sick since yesterday evening.", "He has a sore throat and a small headache.", "The doctor wanted to check his temperature.",
 "He might have a slight fever.", "His temperature is a little high.", "He can go to work, but he shouldn't work too much.", "He should drink warm water and tea.", "He should take it two times a day.",
 "He should take it after food.", "The doctor advised light food.", "They mentioned soup.", "He overeats when he is stressed.", "Smoking slows recovery.", "He feels the clinic is calm and relaxing.",
 "It is small, but clean and quiet.", "He might feel better in two or three days.", "He can come back to the clinic.", "He can come back on Friday.", "The doctor will write instructions to follow at home.",
 "His throat is a bit red.", "He should drink water often and rest."]

# ---------- clinic words (Reception) ----------
WORDS = [  # word, picture, Arabic, verbs, example
 ["a bandage", "bandage", "ضماد / لاصق طبي", "put on · change · remove", "Put on a bandage."], ["crutches", "crutches", "عكّازات", "use · walk on", "He walks on crutches."],
 ["an injection", "injection", "حقنة", "give · get", "The nurse gave me an injection."], ["a stretcher", "stretcher", "نقّالة", "carry · wheel", "Put him on a stretcher."],
 ["stitches", "stitches", "غُرَز", "stitch · remove", "The doctor stitched the cut."], ["an IV line", "iv", "محلول وريدي / كانيولا", "insert · start", "They started an IV line."],
 ["a cast", "cast", "جبس طبي", "put on · wear · remove", "He wears a cast on his leg."], ["a tourniquet", "tourniquet", "رباط ضاغط", "apply · tighten", "Apply the tourniquet."],
 ["a blood pressure cuff", "bp", "جهاز قياس الضغط", "check · take", "The nurse checks my blood pressure."], ["an oxygen tube", "oxygen", "أنبوب أكسجين", "give · connect", "Give him oxygen."],
 ["a pulse oximeter", "oximeter", "جهاز قياس الأكسجين", "measure · attach", "It measures the oxygen in your blood."], ["a wheelchair", "wheelchair", "كرسي متحرّك", "push · sit in", "She sits in a wheelchair."],
 ["a fever", "fever", "حمّى", "have · get", "I have a fever."], ["a headache", "headache", "صداع", "have · get", "I have a headache."],
 ["a cold", "cold", "زكام", "catch · get", "I caught a cold."], ["a cough", "cough", "سعال", "have · get", "He has a bad cough."],
 ["a sore throat", "sore_throat", "التهاب الحلق", "have · get", "I have a sore throat."], ["medicine", "medicine", "دواء", "take · prescribe", "Take your medicine after food."],
 ["a medical chart", "chart", "ملف طبي", "write · update", "The doctor updates the medical chart."], ["a rash", "rash", "طفح جلدي", "get · treat", "I got a rash on my arm."],
 ["an X-ray", "xray", "صورة أشعة", "take · examine", "They took an X-ray of my chest."], ["a hospital", "hospital", "مستشفى", "go to · leave", "He went to the hospital."],
 ["an ambulance", "ambulance", "سيارة إسعاف", "call · send", "Call an ambulance!"], ["a stethoscope", "stethoscope", "سمّاعة الطبيب", "listen · check", "The doctor listens to my chest with a stethoscope."],
 ["medical tape", "tape", "شريط طبي لاصق", "tape · remove", "Tape the bandage, please."], ["a thermometer", "thermometer", "ميزان حرارة", "take · check", "Take my temperature with a thermometer."],
 ["an otoscope", "otoscope", "منظار الأذن", "look in · examine", "The doctor examines my ear with an otoscope."], ["a vial", "vial", "أمبولة / قارورة صغيرة", "open · use", "The nurse opens a small vial."],
 ["a medicine bottle", "med_bottle", "زجاجة دواء سائل", "pour · measure", "Pour the medicine into the spoon."], ["pills", "pills", "حبوب", "take · swallow", "Swallow the pills with water."]]

# ---------- WILL ----------
WILLFORM = [["Positive", "Subject + will + base verb", "الإثبات", ["I will study.", "He will call you.", "They will go to the park."]],
 ["Negative", "Subject + will not (won't) + base verb", "النفي", ["I won't study.", "He won't call you.", "They won't go to the park."]],
 ["Question", "Will + subject + base verb?", "السؤال", ["Will I study? No, I won't.", "Will he call you? Yes, he will.", "Will they go to the park? No, they won't."]]]
WILLUSE = [["decision now", "قرار في اللحظة", "I'm tired. I will go home."], ["promise", "وعد", "I will help you tomorrow."], ["offer help", "عرض مساعدة", "I will carry the bag."],
 ["ask", "طلب", "Will you open the door?"], ["say no", "رفض في المستقبل", "I won't do that again."], ["guess", "توقّع برأي شخصي", "I think it will rain."], ["usual action", "عادة متوقّعة", "He will talk a lot."]]
WILLGAME = [["It's cold in here. I will close the window.", 0], ["I promise I will call you tonight.", 1], ["Your bag looks heavy. I will carry it for you.", 2], ["Will you help me, please?", 3],
 ["I won't eat cold food today.", 4], ["I think Alex will feel better soon.", 5], ["My grandpa will tell the same story every day.", 6], ["I'm hungry. I will make a sandwich.", 0],
 ["I will be on time, I promise.", 1], ["Don't worry, I will open the door for you.", 2], ["Will you close the window, please?", 3], ["I think the doctor will check my throat.", 5]]
PROMISE = [["Your friend is sick in bed, and he has no food.", "offer help", "Don't worry. I will bring you some soup."], ["The doctor says: drink more water.", "promise", "I promise I will drink more water every day."],
 ["You are very tired after work.", "decision now", "I'm so tired. I will go to bed early tonight."], ["Look at those dark clouds!", "guess", "I think it will rain soon."],
 ["You want your brother to close the window.", "ask", "Will you close the window, please?"], ["Your friend offers you a cigarette.", "say no", "No, thanks. I won't smoke."],
 ["Your teacher asks about your homework.", "promise", "I will finish it tonight, I promise."], ["It's your friend's birthday tomorrow.", "decision now", "I know! I will buy him a cake."],
 ["Your grandfather can't read the small words on his medicine.", "offer help", "Let me help. I will read it for you."], ["Your sister has a sore throat. What will happen tomorrow?", "guess", "I think she will feel better tomorrow."]]

# ---------- MODALS ----------
MODALS = [
 ["can", "ability · permission · request", [["Ability", "قدرة", "I can swim."], ["Permission", "طلب إذن", "Can I leave early?"], ["Informal request", "طلب بسيط", "Can you help me?"]]],
 ["could", "polite request · past ability · possibility", [["Polite request", "طلب مهذّب", "Could you open the door?"], ["Past ability", "قدرة في الماضي", "I could run fast as a child."], ["Possibility", "احتمال", "It could rain later."]]],
 ["should", "advice · expectation", [["Advice", "نصيحة (ينبغي / من الأفضل)", "You should study."], ["Expectation", "توقّع", "The bus should arrive soon."]]],
 ["must", "obligation · prohibition · certainty", [["Obligation", "واجب قوي", "You must wear a seatbelt."], ["Prohibition", "منع", "You must not smoke here."], ["Strong certainty", "استنتاج قوي", "He is tired. He must be busy."]]],
 ["have to", "necessity · rules from outside", [["Necessity", "ضرورة بسبب قانون أو شخص آخر", "I have to wake up early."], ["Rule", "قانون / نظام", "Students have to wear uniforms."]]],
 ["may", "formal permission · possibility · good wishes", [["Polite request", "طلب مؤدب رسمي", "May I come in?"], ["Giving permission", "إعطاء إذن", "Yes, you may leave."], ["Possibility", "احتمال", "It may snow today."], ["Good wishes", "دعاء وتمنٍّ", "May you pass the exam."]]],
 ["might", "weak possibility · soft suggestion", [["Weak possibility", "احتمال ضعيف", "I might go out later."], ["Soft suggestion", "اقتراح مؤدب غير مباشر", "You might try again."]]],
 ["would", "very polite request · imaginary · past habit", [["Polite request", "طلب مهذّب جداً", "Would you help me?"], ["Imaginary", "موقف خيالي", "I would travel if I had money."], ["Past habit", "عادة في الماضي", "When I was young, I would play outside."]]],
 ["shall", "suggestion · offer (questions, British)", [["Suggestion", "اقتراح", "Shall we start?"], ["Offer", "عرض", "Shall I help you?"], ["Rule (old-fashioned)", "قاعدة رسمية قديمة", "You shall obey the traffic rules."]]],
 ["ought to", "advice (like should, more formal)", [["Advice", "نصيحة قوية / أخلاقية", "You ought to listen to the doctor."]]]]
EXM = [  # sentence with ___, options, correct indexes
 ["I'm very tired after working all day, so I think I ___ go home now and rest.", ["can", "will", "should"], [1, 2]],
 ["You look sick and weak. You ___ see a doctor as soon as possible.", ["must", "should", "could"], [1, 0]],
 ["___ you please help me carry these heavy books to the classroom?", ["Must", "Could", "Will"], [1, 2]],
 ["When I was ten years old, I ___ ride my bike without any help.", ["can", "could", "must"], [1]],
 ["Students ___ wear their school uniform every day according to the rules.", ["might", "have to", "could"], [1]],
 ["It is very hot in this room. ___ I open the window, please?", ["Must", "Can", "Will"], [1]],
 ["I forgot my umbrella today, so it ___ rain and I will get wet.", ["must", "might", "should"], [1]],
 ["Don't worry about your homework. I ___ help you after dinner.", ["will", "could", "must"], [0, 1]],
 ["You ___ talk loudly in the library because people are studying.", ["must", "must not", "will"], [1]],
 ["He studied very hard for the exam, so he ___ pass easily.", ["should", "can", "might"], [0]],
 ["___ you like me to explain the lesson again for you?", ["Shall", "Must", "Would"], [2]],
 ["My little brother is only five, but he ___ read simple English words.", ["must", "can", "might"], [1]],
 ["I'm not sure about my plans tomorrow. I ___ visit my grandmother.", ["will", "might", "must"], [1]],
 ["When I was a child, I ___ play football in the street every evening.", ["would", "will", "must"], [0]],
 ["You are driving very fast. You ___ slow down before you have an accident.", ["could", "should", "may"], [1]],
 ["___ we start the meeting now, or should we wait for the teacher?", ["Will", "Shall", "Must"], [1]],
 ["This test is very important. You ___ study well tonight.", ["might", "must", "could"], [1]],
 ["My parents say I ___ clean my room before I go out.", ["have to", "can", "will"], [0]],
 ["___ I come in, sir? I was late because of traffic.", ["Might", "May", "Must"], [1]],
 ["She didn't sleep all night and looks very tired. She ___ be exhausted.", ["can", "must", "could"], [1]]]

# ---------- polite requests ----------
POLITE = [["Can you…?", "طلب بسيط", "Can you help me?"], ["Could you…?", "طلب مهذّب أكثر", "Could you help me?"], ["Would you mind + verb-ing…?", "طلب مهذّب جداً", "Would you mind waiting?"],
 ["I wonder if I could…", "طلب مهذّب جداً", "I wonder if I could call you later."], ["Please…", "كلمة لطف", "Please sit down."]]
LADDER = [["Open the window.", "Can you open the window?", "Could you open the window, please?", "Would you mind opening the window?"],
 ["Give me some water.", "Can you give me some water?", "Could you give me some water, please?", "I wonder if you could give me some water."],
 ["Wait here.", "Can you wait here?", "Could you wait here, please?", "Would you mind waiting here?"]]
MIND = [["Would you mind ___ the window? (open)", "opening"], ["Would you mind ___ the door? (close)", "closing"], ["Would you mind ___ a minute? (wait)", "waiting"], ["Would you mind ___ me with this bag? (help)", "helping"],
 ["Would you mind ___ the music down? (turn)", "turning"], ["Would you mind ___ out your cigar? (put)", "putting"], ["Would you mind ___ your name here? (write)", "writing"], ["Would you mind ___ again tomorrow? (come)", "coming"]]
CLIP9 = [["c9a", 0.0, 2.95, "Man", "Gentlemen, would you mind putting out your cigars, please?"], ["c9b", 2.95, 3.95, "Gentleman", "Come again?"],
 ["c9c", 3.95, 6.85, "Man", "I ask, would you mind putting out your cigars, please?"], ["c9d", 6.85, 8.5, "Gentleman", "As a matter of fact, I would mind."],
 ["c9e", 8.5, 10.6, "Man", "Please put out the cigars, okay?"], ["c9f", 19.3, 20.52, "Man", "Thank you."]]
CLIP9Q = [["What does the man want the gentlemen to do?", ["Put out their cigars", "Leave the room", "Pay the bill", "Talk more quietly"], 0],
 ["Which polite form does he use?", ["Would you mind putting out…?", "Can you put out…?", "You must put out…", "May I put out…?"], 0],
 ["“Come again?” means…", ["Please say that again.", "Please come back later.", "Come here again.", "Goodbye."], 0],
 ["“As a matter of fact, I would mind.” means…", ["No, I won't do it.", "Yes, no problem.", "I don't understand.", "Maybe later."], 0],
 ["The man's last request, “Please put out the cigars, okay?”, is…", ["more direct", "more polite", "a question about time", "a promise"], 0]]
SITU = [["You want to sit down in the waiting room, but a bag is on the chair.", "Could you move your bag, please?"], ["The room is too cold for the patient.", "Would you mind closing the window?"],
 ["You need to call your boss from the clinic.", "May I use your phone, please?"], ["You don't understand the doctor's instructions.", "Could you say that again, please?"],
 ["You want the nurse to bring you some warm water.", "Could you bring me some warm water, please?"], ["You want to leave work early to see a doctor.", "I wonder if I could leave early today."]]

# ---------- hearing test (10 clips) ----------
CLIPS = [["clip1", "[Would] [you] [mind] telling me exactly how you…", "Would you → wouldja (US) / wud-yoo (UK)"],
 ["clip2", "[Can] [you] tell me what this is about?", "Can you → canya · what this is → wha-this-iz"],
 ["clip3", "[Would] [you] [mind] [telling] me what this is about?", "telling me → tellin' me"],
 ["clip4", "[Could] [you] tell me where I could [find] him?", "Could you → couldja · find him → findim"],
 ["clip5", "I [wonder] [if] you could tell me how to get to …", "wonder if → wunderif · could tell → coultell"],
 ["clip6", "[Could] [you] [please] tell me where I am?", "where I am → wherayam"],
 ["clip7", "[Would] [you] [mind] telling me how I did?", "how I did → howaydid"],
 ["clip8", "[Could] [you] please tell me when Casey will [be] [back]?", "will be back → l-be-back"],
 ["clip9", "Gentlemen, [would] [you] [mind] [putting] out your cigars, please?", "putting out → puddin' out (US) / puttin' out (UK)"],
 ["clip10", "Listen, I [wonder] [if] you can do me a [favor].", "do me a favor → dome-a-favor"]]
CLIPFULL = [c[1].replace('[', '').replace(']', '') for c in CLIPS]

# ---------- prefixes of degree & size ----------
PREF = [["over-", "أكثر من اللازم", "too much", "overeat", "يأكل كثيراً", "p_over"], ["under-", "أقل من اللازم", "too little", "underpaid", "راتبه قليل", "p_under"],
 ["super-", "كبير / قوي جداً", "very big, very strong", "superfast", "سريع جداً", "p_super"], ["mega-", "ضخم", "huge", "megastore", "متجر ضخم", "p_mega"],
 ["mini-", "صغير", "small", "minibus", "حافلة صغيرة", "p_mini"], ["micro-", "صغير جداً", "very, very small", "microchip", "شريحة صغيرة جداً", "p_micro"]]
PICQ = [["p_over", 0, "This ice cream is too much. Don't overeat!"], ["p_under", 1, "There is little money in the jar. He is underpaid."], ["p_super", 2, "Look at that arm! He is superstrong."],
 ["p_mega", 3, "This building is huge. It is a megastore."], ["p_mini", 4, "The small car is a minicar."], ["p_micro", 5, "You need a microscope to see it. It is microscopic."]]
BUILD = [["eat", ["over"], "overeat", "يأكل أكثر من اللازم"], ["sleep", ["over", "under"], "oversleep / undersleep", "ينام أكثر / أقل من اللازم"], ["paid", ["under", "over"], "underpaid / overpaid", "راتبه أقل / أكثر من اللازم"],
 ["cooked", ["over", "under"], "overcooked / undercooked", "مطبوخ أكثر / أقل من اللازم"], ["weight", ["over", "under"], "overweight / underweight", "وزن زائد / ناقص"], ["hero", ["super"], "superhero", "بطل خارق"],
 ["market", ["super", "mini"], "supermarket / minimarket", "سوبرماركت / ماركت صغير"], ["star", ["super", "mega"], "superstar / megastar", "نجم كبير جداً"], ["store", ["mega"], "megastore", "متجر ضخم"],
 ["phone", ["mega", "micro"], "megaphone / microphone", "مكبّر صوت / ميكروفون"], ["bus", ["mini"], "minibus", "حافلة صغيرة"], ["van", ["mini"], "minivan", "شاحنة صغيرة"],
 ["chip", ["micro"], "microchip", "شريحة صغيرة جداً"], ["wave", ["micro"], "microwave", "ميكروويف"], ["scope", ["micro"], "microscope", "مجهر"], ["fast", ["super"], "superfast", "سريع جداً"]]

# ---------- consultation (Mr. Mohammed's questions) ----------
TALKQ = ["When was the last time you visited a doctor? Why?", "What do you usually do when you feel sick?", "Do you go to work or school when you have a cold? Why or why not?", "What food do you eat when you have a sore throat?",
 "What advice does the doctor give in the dialogue?", "What should people avoid when they are sick?", "Do you like quiet places when you are tired or sick? Why?", "What might happen if you don't rest when you are sick?"]
ROLE = {"doctor": ["Ask about symptoms: “How do you feel? How long have you felt like this?”", "Give advice with should / must / may: “You should drink warm water.”", "Say when to come back: “You can come back on…”"],
        "patient": ["Say how you feel: “I have a … and a …”", "Ask polite questions with may / could: “May I take this medicine after food?”", "Thank the doctor: “Thanks, doctor. See you.”"]}

# ---------- records ----------
CANDO = ["use will to talk about the future (positive, negative, questions)", "use can, could, should, must, have to, may, might, would, shall and ought to", "make words with over-, under-, super-, mega-, mini-, micro-",
 "make polite requests: could you, would you mind, I wonder if I could", "act a visit to the doctor: symptoms, advice and polite questions", "use medical words and new expressions"]
STARTER = "Today, I visited the clinic in my English class. Alex had a sore throat, and the doctor said he should drink warm water. I learned that I must take my medicine on time. Tomorrow, I will practise polite requests: could you help me, please?"

# ---------- Dr. You LIVE (creative free speaking) ----------
DRQ = ["How long have you felt like this?", "Do you sleep well?", "What do you usually eat and drink?", "Do you exercise?"]
DRQ_AR = ["منذ متى تشعر بهذا؟", "هل تنام جيداً؟", "ماذا تأكل وتشرب عادةً؟", "هل تمارس الرياضة؟"]
CALLERS = [  # name, age, who, gender, colour, complaint, [answers to DRQ], thanks, symptoms
 ["Sara", 19, "university student", "F", "#E2457A", "Hi, doctor! I'm Sara. I check my phone all the time, maybe two hundred times a day. I can't sleep before two in the morning, and my eyes hurt.",
  ["Since the summer, and it's getting worse.", "No. I go to bed at midnight, but I watch videos until two.", "I drink a lot of energy drinks to stay awake.", "Not really. I sit on my bed with my phone."], "Thank you, doctor! I will put my phone away tonight. I promise!", ["phone all day", "can't sleep", "eyes hurt"]],
 ["Omar", 25, "office worker", "M", "#2E6BE6", "Hello, doctor. I'm Omar. I drink six cups of coffee every day. My hands shake, and my heart beats really fast.",
  ["For about two months, since I started my new job.", "Not really. I wake up three times every night.", "Coffee in the morning, coffee at lunch, and more coffee in the afternoon.", "No, I'm always too busy."], "Thanks, doctor! I will drink more water and only one coffee a day.", ["6 coffees a day", "hands shake", "fast heart"]],
 ["Lina", 16, "high-school student", "F", "#7B5CF0", "Hi, doctor. I'm Lina. My exams start next week. I feel stressed, I can't focus, and I forget everything!",
  ["For two weeks, since my teacher gave us the exam dates.", "No. I study until one in the morning.", "I'm too busy for real meals. I just eat chips and chocolate.", "I played basketball, but I stopped because of the exams."], "Thank you! I will make a study plan and sleep more.", ["exam stress", "can't focus", "forgets things"]],
 ["Mr. Karim", 45, "accountant", "M", "#0E7C66", "Good morning, doctor. I'm Karim. I sit at my desk for ten hours a day. My back hurts, and my neck is stiff.",
  ["For about a year, but it's worse now.", "Not well. My back hurts at night.", "I eat a big lunch at my desk, and I drink tea all day.", "No. I drive to work, and I sit all day."], "Thank you, doctor. I will stand up and walk every hour.", ["back pain", "stiff neck", "sits 10 hours"]],
 ["Zaid", 21, "gamer", "M", "#F97316", "Hey, doctor. I'm Zaid. I play video games all night. Now I'm always late for class, and I have headaches.",
  ["Since the new game came out, about a month ago.", "I sleep in the morning, from six to twelve.", "Pizza and soda, usually at three in the morning.", "Only in the game! My character exercises a lot."], "OK, doctor. I will stop playing at eleven. Well, maybe at midnight!", ["games all night", "late for class", "headaches"]],
 ["Noor", 30, "shop owner", "F", "#E9A800", "Hello, doctor. I'm Noor. I'm very busy, so I eat fast food every day. I feel tired and slow all the time.",
  ["For six months, since I opened my shop.", "I sleep okay, but I still feel tired in the morning.", "Burgers, fries, and sweet drinks. I don't have time to cook.", "No. I don't have time."], "Thank you, doctor. I will cook light food at the weekend for the whole week.", ["fast food", "always tired", "no time"]],
 ["Ali", 18, "student", "M", "#0EA5E9", "Hi, doctor. I'm Ali. I want to speak English, but I'm very shy. When I speak, my heart beats fast and my face goes red.",
  ["Since I was a child, I think.", "Yes, I sleep well, but not before English class!", "I'm never hungry before class. I only drink water.", "Yes, I play football with my friends."], "Thank you, doctor! I will speak English for five minutes every day.", ["very shy", "fast heart", "red face"]],
 ["Huda", 27, "flight attendant", "F", "#14B8A6", "Hello, doctor. I'm Huda. I travel a lot for my job. I can't sleep on planes, and I feel drained all the time.",
  ["For three months. I fly every week.", "No. I sleep four or five hours a night.", "Airport food, and a lot of coffee.", "Sometimes I walk around the airport. Does that count?"], "Thanks, doctor! I will try to sleep at the same time every day.", ["travels a lot", "can't sleep", "drained"]],
 ["Yousif", 35, "teacher", "M", "#334155", "Hi, doctor. I'm Yousif. I always say yes to everyone, at work and at home. I have no time for myself, and I feel stressed.",
  ["For a long time, maybe two years.", "Not really. I think about work in bed.", "I eat very fast, standing up. I don't enjoy my meals.", "I want to, but I have no time."], "Thank you, doctor. I will learn to say no, politely!", ["says yes to everyone", "no free time", "stressed"]],
 ["Maryam", 22, "designer", "F", "#21A366", "Hi, doctor. I'm Maryam. I drink very little water, maybe one glass a day. In the afternoon, I get a headache, and I feel weak.",
  ["For about three weeks.", "Yes, I sleep seven hours.", "Lots of tea and juice, but not much water.", "Yes, I go to the gym three times a week."], "Thank you, doctor. I will carry a water bottle everywhere!", ["little water", "headache", "feels weak"]]]
DR_CHECK = [["should / shouldn't", ["should", "shouldn't", "should not"]], ["must / mustn't", ["must", "mustn't", "must not", "have to"]], ["might / may", ["might", "may"]], ["will", ["will", "won't", "i'll", "you'll", "it'll"]], ["because", ["because", "so"]]]
DR_WHO = ["a taxi driver", "a chef", "a footballer", "a grandmother", "a YouTuber", "a pilot", "a barber", "a nurse", "a student", "a farmer"]
DR_PROB = ["can't sleep", "has a headache every day", "has a sore throat", "has back pain", "feels stressed", "is always tired", "has a stomach ache", "has a bad cold", "has a cough", "feels weak"]
DR_HABIT = ["plays games all night", "drinks five energy drinks a day", "eats sweets for breakfast", "works twelve hours a day", "never drinks water", "sits all day", "sleeps only four hours", "eats fast food every day", "never takes a break", "drinks cold drinks in winter"]
MODETIP = {
 "solo": "Solo: work at your own speed. Speak to the 🎤 to check, or tap ⏺ Rec to save your voice.",
 "pairs": "Pairs: take turns. The banner shows whose turn it is. Help your partner, then swap!",
 "groups": "Groups / class: teams take turns. Correct answers give points to the team whose turn it is."}

# ---------- Emergency! class game ----------
ER = {
 "advice": ["Your friend says: “I have a headache.” Give advice with should.", "Your brother has a fever. What must he do? What must he not do?", "A classmate feels tired every morning. Give two pieces of advice.", "Your mum has a sore throat. What should she eat and drink?", "A friend overeats when he is stressed. What should he try?"],
 "polite": ["Ask the nurse for a glass of water, very politely.", "Ask your teacher to explain the lesson again, using could.", "Ask the doctor if you can go to work, using may.", "Ask someone to wait for one minute, using would you mind.", "Ask your boss to leave early to see a doctor, using I wonder if I could."],
 "will": ["Make a promise to stay healthy this week, using will.", "Say three things you will do tonight.", "Guess: what will the weather be like tomorrow?", "Offer help to a sick friend, using I will.", "Say two things you won't do when you are sick."],
 "prefix": ["Say a word with over- and use it in a sentence.", "Say a word with super- and use it in a sentence.", "Say a word with micro- and use it in a sentence.", "Say a word with mini- and use it in a sentence.", "Say a word with under- and use it in a sentence."],
 "health": ["What do you do to stay healthy every day?", "Tell us about a time you or someone in your family went to hospital.", "Which is better when you are sick: soup or rice? Why?", "Do you prefer to see a doctor or to rest at home? Why?", "What healthy habit do you want to start this month?"]}
ER_TIP = {"advice": "You should … / You must not …", "polite": "Could you … please? / Would you mind …-ing?", "will": "I will … / I won't …", "prefix": "over-, under-, super-, mega-, mini-, micro-", "health": "I usually … because …"}

def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    for i, (s, t) in enumerate(DLG): c[f"dl{i}"] = ("X" if s == "A" else "O", t.replace("…", "..."))
    for i, g in enumerate(GLOSS): c[f"gw{i}"] = ("A", g[0][0].upper() + g[0][1:] + "."); c[f"wx{i}"] = ("B", GLOSSEX[i])
    for i, q in enumerate(QUIZ): c[f"qq{i}"] = ("B", q[0].replace(" (Choose two)", "")); c[f"qa{i}"] = ("B", QFULL[i])
    for i, w in enumerate(WORDS): c[f"cw{i}"] = ("A", w[0][0].upper() + w[0][1:] + "."); c[f"ce{i}"] = ("B", w[4])
    for i, f in enumerate(WILLFORM):
        for j, x in enumerate(f[3]): c[f"wf{i}_{j}"] = ("B", x)
    for i, u in enumerate(WILLUSE): c[f"wu{i}"] = ("B", u[2])
    for i, g in enumerate(WILLGAME): c[f"wg{i}"] = ("B", g[0])
    for i, m in enumerate(MODALS):
        for j, u in enumerate(m[2]): c[f"md{i}_{j}"] = ("B", u[2])
    for i, q in enumerate(EXM): c[f"em{i}"] = ("B", q[0].replace("___", q[1][q[2][0]]).replace(" .", "."))
    for i, p in enumerate(POLITE): c[f"pr{i}"] = ("B", p[2])
    for i, L in enumerate(LADDER):
        for j, x in enumerate(L): c[f"ld{i}_{j}"] = ("B", x)
    for i, m in enumerate(MIND): c[f"mi{i}"] = ("B", m[0].split(" (")[0].replace("___", m[1]))
    for i, s in enumerate(SITU): c[f"st{i}"] = ("A", s[0]); c[f"sa{i}"] = ("B", s[1])
    for i, p in enumerate(PREF): c[f"pf{i}"] = ("B", p[3][0].upper() + p[3][1:] + ".")
    for i, p in enumerate(PICQ): c[f"pq{i}"] = ("B", p[2])
    for i, b in enumerate(BUILD): c[f"bw{i}"] = ("B", b[2].split(" / ")[0][0].upper() + b[2].split(" / ")[0][1:] + ".")
    for k, L in ER.items():
        for i, q in enumerate(L): c[f"er_{k}{i}"] = ("A", q.replace("“", "").replace("”", ""))
    for i, c_ in enumerate(CALLERS):
        c[f"c{i}c"] = (f"C{i}", c_[5]); c[f"c{i}t"] = (f"C{i}", c_[7])
        for k, a in enumerate(c_[6]): c[f"c{i}a{k}"] = (f"C{i}", a)
    for k, q in enumerate(DRQ): c[f"dq{k}"] = ("B", q)
    for i, pm in enumerate(PROMISE): c[f"pm{i}"] = ("A", pm[0]); c[f"pa{i}"] = ("B", pm[2])
    c["starter"] = ("B", STARTER)
    return c

if __name__ == '__main__':
    print(len(clips()))
