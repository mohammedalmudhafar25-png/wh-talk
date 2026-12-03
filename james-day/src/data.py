# Lesson 4 · Level 2 (A2) · A Day in James's Life
HOSTS = {"A": "Ava", "B": "James"}
STORY = [  # [time label, [sentences]]
 ["Meet James", ["James is a 25-year-old man who lives in Chicago.", "He works as a graphic designer at a small company downtown.", "His days are usually busy, but he enjoys having a routine that keeps him organized."]],
 ["6:30 a.m.", ["James wakes up every day at 6:30 a.m.", "He usually gets up right away, but sometimes he hits the snooze button and stays in bed for a few extra minutes.", "After he gets out of bed, he takes a quick shower and gets dressed.", "He always eats breakfast, usually eggs and toast, and drinks a cup of coffee before leaving for work."]],
 ["8:30 a.m.", ["He takes the train to work and listens to podcasts during the ride.", "James arrives at the office at 8:30 a.m. and starts his day by checking emails.", "He designs websites, creates logos, and sometimes meets with clients to talk about their ideas.", "He loves his job because it's creative and interesting."]],
 ["12:30 p.m.", ["James usually eats lunch around 12:30 p.m.", "He often goes to a café near the office with his coworkers.", "Sometimes, if he's busy, he eats at his desk while working."]],
 ["5:00 p.m.", ["His workday ends at 5:00 p.m., but he doesn't go straight home.", "Two or three times a week, James goes to the gym to exercise.", "He usually runs on the treadmill and lifts weights.", "After his workout, he goes home, takes a shower, and cooks dinner.", "He enjoys cooking and tries new recipes every week.", "His favorite dish to make is spicy chicken pasta."]],
 ["Evening", ["In the evening, James relaxes by watching a movie, reading a book, or calling his parents.", "He rarely stays up late during the week because he needs to wake up early.", "He usually goes to bed at 10:30 p.m."]],
 ["Weekend", ["Even though James does many of the same things every day, he sometimes spends weekends doing fun things like going to concerts, visiting friends, or exploring the city.", "For him, a good routine keeps life simple and stress-free."]],
]
# James's podcast (first person) — "Enjoyable" is NOT in it
POD = ["Hi, I'm James. I'm twenty-five and I live in Chicago.", "I'm a graphic designer, and my routine keeps me organized.",
 "I wake up every day at six thirty.", "Sometimes I hit the snooze button and stay in bed for a few extra minutes.",
 "Then I take a quick shower, get dressed, and eat eggs and toast.", "I take the train to work and listen to podcasts.",
 "At work, I design websites and I create logos for our clients.", "At lunchtime, I go to a café with my coworkers.",
 "After work, I go to the gym. I run on the treadmill and lift weights.", "In the evening, I cook dinner. I love trying new recipes.",
 "Even though my days are busy, my weekends are fun.", "I go to concerts and explore the city. That's my life!"]
STATIONS = [["Enjoyable", None, "ممتع"], ["Keep", 1, "يستمر في / يحتفظ بـ"], ["Wake up", 2, "يستيقظ"], ["Hit", 3, "يضغط / يضرب"], ["Button", 3, "زر"],
 ["Extra", 3, "إضافي / زيادة / أكثر"], ["Create", 6, "يبدع / يخلق"], ["Coworkers", 7, "زملاء العمل"], ["Recipes", 9, "وصفات طعام"], ["Even though", 10, "رغم أن / مع أن"]]
# Snooze quiz (reading): [statement, true?, correct sentence]
TF = [["James lives in New York.", False, "James lives in Chicago."], ["James is a graphic designer.", True, ""],
 ["He always gets up right away.", False, "He usually gets up right away, but sometimes he hits the snooze button."],
 ["He usually eats eggs and toast for breakfast.", True, ""], ["He drives to work.", False, "He takes the train to work."],
 ["He starts his day at the office by checking emails.", True, ""], ["He always eats lunch at his desk.", False, "He often goes to a café with his coworkers."],
 ["He goes to the gym every day.", False, "He goes to the gym two or three times a week."], ["His favorite dish to make is spicy chicken pasta.", True, ""],
 ["He often stays up late during the week.", False, "He rarely stays up late during the week."]]
# Day planner: comic panels (from the cover) in time order
PANELS = [["6:30 a.m.", "He wakes up and gets up."], ["7:00 a.m.", "He eats breakfast and drinks coffee."], ["7:45 a.m.", "He takes the train and listens to podcasts."],
 ["8:30 a.m.", "He arrives at the office and checks his emails."], ["12:30 p.m.", "He eats lunch with his coworkers."], ["5:00 p.m.", "He goes to the gym and lifts weights."],
 ["7:00 p.m.", "He cooks dinner and tries a new recipe."], ["9:00 p.m.", "He relaxes and watches a movie."], ["10:30 p.m.", "He goes to bed."]]
# Inbox: fill the blanks (sheet) — answers from the key
BANK = ["exercise", "creativity", "exploring", "arrived", "hit", "treadmill", "enjoyment", "waking", "organizer", "snooze"]
FILL = [["I really enjoy ___ in the morning; it helps me stay fit.", "exercise"], ["Her ___ is amazing—she always has great ideas.", "creativity"],
 ["They were tired after ___ the mountain all day.", "exploring"], ["Please don't ___ the red button!", "hit"], ["The baby cried right after ___ up.", "waking"],
 ["I pressed the ___ button and slept for five more minutes.", "snooze"], ["The event ___ was very friendly and helpful.", "organizer"],
 ["I run on the ___ every evening.", "treadmill"], ["We felt a lot of ___ at the party.", "enjoyment"], ["They ___ late, so they missed the beginning.", "arrived"]]
# Choose the correct option (questions written to match the key: exercise, got up, organize, explore, creative)
CHOOSE = [["James goes to the gym three times a week to ___.", ["exercise", "exercising", "exercises"]],
 ["Yesterday, Sami ___ right away when the alarm rang.", ["got up", "gets up", "get up"]],
 ["Please ___ your desk before the meeting.", ["organize", "organized", "organization"]],
 ["On weekends, James likes to ___ the city.", ["explore", "explorer", "exploration"]],
 ["James loves his job because it is ___.", ["creative", "create", "creation"]]]
# Word families table: [base, past/adj, noun, arabic] ; None = student fills; lists = accepted answers
FAM = [[["enjoy"], ["enjoyable", "enjoyed"], ["enjoyment"], "يستمتع / ممتع / المتعة", [0, 1, 2]],
 [["create"], ["created", "creative"], ["creation", "creativity"], "يبدع / مبدع / إبداع", [1, 2]],
 [["organize", "organise"], ["organized"], ["organization", "organisation"], "ينظم / منظم / منظمة", [0, 2]],
 [["wake up"], ["woke up"], ["waking"], "يستيقظ / استيقظ / الاستيقاظ", [1, 3]],
 [["explore"], ["explored"], ["exploration"], "يستكشف / الاستكشاف", [1, 2]]]
FAM_AR_OPTS = ["يستيقظ / استيقظ / الاستيقاظ", "ينهض / نهض / النهوض", "يغفو / غفوة / الغفوة"]
# Recipes: as if it is / was
ASIF = [["I study every day", "P", "the last day of my life", ["a holiday", "a cold drink"]],
 ["James runs on the treadmill", "P", "a race", ["a recipe", "a dream"]],
 ["She cleans her room", "P", "a hotel", ["a concert", "a podcast"]],
 ["He drinks his coffee", "P", "medicine", ["a button", "a train"]],
 ["I woke up from my dream extremely scared", "X", "a horror movie", ["a birthday party", "a funny joke"]],
 ["He ate the pasta", "X", "his last meal", ["a book", "a snooze button"]],
 ["She hit the snooze button", "X", "her worst enemy", ["a nice gift", "a quiet song"]],
 ["They cleaned the house", "X", "a palace", ["a podcast", "a treadmill"]]]
# Gym: translation game (Arabic audio parts + model English)
TRANS = [
 [[[0.66, 9.3], [9.94, 13.8]], "In the morning, Sami woke up late, but he got up right away when he hit the alarm button, because he decided not to use the snooze button this time.", ["woke up", "got up", "hit", "button", "snooze"]],
 [[[14.72, 20.79], [21.4, 26.98]], "While he was feeling a little tired, he started his day by drinking water to wake up his body, then he went to exercise, because he knows that activity is important for the rest of his day.", ["tired", "water", "exercise", "because"]],
 [[[29.24, 35.08], [35.67, 39.53]], "When he arrived at the gym, he started running on the treadmill for ten minutes, then he lifted weights, because he wants to keep fit.", ["arrived", "treadmill", "lifted weights", "ten minutes"]],
 [[[40.45, 48.94]], "Even though the workout was tiring, Sami kept going, because he knows it gives him a feeling of comfort and energy.", ["even though", "kept", "energy"]],
 [[[50.24, 57.82]], "After he finished the workout, he got dressed quickly while he was thinking about the busy day waiting for him at work.", ["got dressed", "quickly", "busy day", "work"]],
 [[[58.63, 63.18], [63.8, 67.5]], "Since he is an organized person, he planned everything in advance, so he didn't feel confused when he started his working day.", ["organized", "planned", "everything"]],
 [[[68.33, 72.78], [73.31, 77.69]], "When he arrived at the office, he enjoyed talking with his coworker Ahmad, then he started to organize the files so he could finish his tasks well.", ["arrived at", "office", "enjoyed", "coworker", "organize", "files"]],
 [[[79.37, 81.86], [82.39, 85.68], [86.3, 88.95]], "While he was organizing the files, he remembered the other tasks he had to finish, so he tried to manage his time well.", ["files", "remembered", "tasks", "time"]],
 [[[89.72, 91.1], [91.65, 98.44]], "During the afternoon, Sami decided to be creative, so he sat with the team while they were discussing new ideas for their project.", ["during", "creative", "team", "ideas"]],
 [[[99.75, 104.97], [105.48, 108.49]], "While everyone was sharing their ideas, Sami gave some great suggestions, which made the discussion more lively and productive.", ["ideas", "suggestions", "discussion"]],
 [[[109.24, 119.27]], "Even though teamwork needed a lot of focus, the team kept working, because they wanted to get the best results.", ["even though", "team", "kept", "results"]],
 [[[120.69, 122.37], [122.92, 129.68]], "When they finished the session, Sami felt proud, because he was part of this team that came up with extraordinary ideas.", ["finished", "proud", "team", "extraordinary"]],
 [[[130.51, 135.03], [135.54, 142.31]], "In the evening, Sami went back home, and after he rested a little, he sat down to watch videos about new recipes, because he loves exploring different things.", ["evening", "home", "videos", "recipes", "exploring"]],
 [[[143.68, 146.43], [147.07, 154.79]], "Even though he was tired after a long day, he kept watching, because he was excited to try new recipes on the weekend.", ["even though", "tired", "kept", "recipes", "weekend"]],
 [[[155.61, 159.01], [159.55, 164.95]], "At the end of the day, while he was getting ready for bed, Sami felt enjoyment and achievement, because his day was full of activity and creativity.", ["end of the day", "enjoyment", "creativity"]]]
TRANS_AR = ["في الصباح، استيقظ سامي متأخرًا، لكنه نهض من السرير فورًا عندما ضغط على زر إيقاف المنبه، لأنه قرر ألا يستخدم زر الغفوة هذه المرة.",
 "بينما كان يشعر ببعض التعب، بدأ يومه بشرب الماء حتى ينشّط جسده، ثم توجه إلى التمرين لأنه يعلم أن النشاط مهم لبقية يومه.",
 "عندما وصل إلى غرفة التمارين، بدأ بالجري على جهاز المشي لمدة عشر دقائق، ثم رفع الأثقال، لأنه يريد الحفاظ على لياقته.",
 "على الرغم من أن التمرين كان متعبًا، إلا أن سامي استمر فيه لأنه يعرف أنه يمنحه شعورًا بالراحة والطاقة.",
 "بعد أن أنهى التمرين، ارتدى ملابسه بسرعة بينما كان يفكر في يومه المزدحم الذي ينتظره في العمل.",
 "وبما أنه شخص منظم، فقد خطط لكل شيء مسبقًا، لذلك لم يشعر بالارتباك عندما بدأ يومه المهني.",
 "عندما وصل إلى المكتب، استمتع بالحديث مع زميله أحمد، ثم بدأ ينظم الملفات حتى ينجز مهامه بكفاءة.",
 "وبينما كان يعمل على ترتيب الملفات، تذكر المهام الأخرى التي عليه إنجازها، فحاول أن يوزع وقته بشكل جيد.",
 "خلال فترة الظهيرة، قرر سامي أن يكون مبدعًا، فجلس مع الفريق بينما كانوا يناقشون أفكارًا جديدة لمشروعهم.",
 "وبينما كان الجميع يشارك أفكاره، ساهم سامي باقتراحات مميزة، والتي جعلت النقاش أكثر حيوية وإنتاجية.",
 "على الرغم من أن العمل الجماعي كان يتطلب تركيزًا كبيرًا، إلا أن الفريق استمر في العمل لأنهم أرادوا تحقيق أفضل النتائج.",
 "وعندما انتهوا من الجلسة، شعر سامي بالفخر لأنه كان جزءًا من هذا الفريق الذي قدّم أفكارًا استثنائية.",
 "في المساء، عاد سامي إلى البيت، وبعد أن استراح قليلًا، جلس يشاهد فيديوهات عن وصفات طعام جديدة لأنه يحب استكشاف أشياء مختلفة.",
 "ورغم أنه كان متعبًا بعد يوم طويل، إلا أنه استمر في المشاهدة لأنه كان متحمسًا لتجربة وصفات جديدة في عطلة نهاية الأسبوع.",
 "وفي نهاية اليوم، وبينما كان يستعد للنوم، شعر سامي بالمتعة والإنجاز لأن يومه كان مليئًا بالنشاط والإبداع."]
# Chat: Let us check (quick answers) + Let us chat (with follow-ups)
CHECK = [["What time does James usually wake up?", [["6:30", ["six thirty", "6:30", "half past six", "thirty"]]], "He usually wakes up at 6:30 a.m."],
 ["What does James eat for breakfast?", [["eggs", ["egg", "eggs"]], ["toast", ["toast"]]], "He usually eats eggs and toast."],
 ["How does James get to work?", [["train", ["train"]]], "He takes the train to work."],
 ["What does James do at the gym?", [["treadmill", ["treadmill", "runs", "run"]], ["weights", ["weights", "lifts", "lift"]]], "He runs on the treadmill and lifts weights."],
 ["What are some things James does on the weekend?", [["concerts", ["concert", "concerts"]], ["friends", ["friends", "visits", "visiting"]], ["the city", ["explore", "explores", "exploring", "city"]]], "He goes to concerts, visits friends, and explores the city."]]
CHAT = [["What time do you usually wake up in the morning?", "Do you wake up at the same time every day, even on weekends? What's the first thing you do after you wake up?", [["Time", ["o'clock", "thirty", "am", "a.m.", "half past", "quarter", "six", "seven", "eight", "five", "nine"]], ["First thing", ["first", "then", "after"]]]],
 ["Do you like eating breakfast? What do you usually eat in the morning?", "Is breakfast an important meal for you? Do you prefer something light like fruit, or something heavier like eggs and bread?", [["Food", ["eggs", "bread", "tea", "coffee", "fruit", "cheese", "milk", "toast", "cereal"]], ["Reason", ["because", "since", "so"]]]],
 ["How do you go to school or work?", "Do you walk, drive, or take public transport? How long does it take you to get there? Do you enjoy the journey?", [["How", ["walk", "drive", "car", "bus", "taxi", "train", "bike", "take"]], ["How long", ["minutes", "hour", "takes"]]]],
 ["Do you exercise? What do you do to stay healthy?", "How often do you exercise during the week? Do you go to the gym, play sports, or do something at home like yoga or walking?", [["Exercise", ["gym", "walk", "run", "football", "swim", "exercise", "yoga", "sports"]], ["How often", ["times a week", "every", "once", "twice", "sometimes", "usually", "never", "often"]]]],
 ["What do you like to do on the weekend?", "Do you usually relax at home, go out with friends, or travel somewhere? What's your favorite weekend activity and why?", [["Activity", ["relax", "friends", "travel", "visit", "family", "watch", "play", "go out"]], ["Why", ["because", "since", "so"]]]]]
SYNS = {"good": "great / nice / amazing", "like": "enjoy / love / am into", "go": "head to / walk to / drive to", "very": "really / so / extremely",
 "eat": "have / grab", "then": "after that / next / later", "do": "practise / play / make", "get": "reach / arrive at / become", "nice": "lovely / pleasant / great",
 "happy": "glad / cheerful / pleased", "tired": "exhausted / sleepy", "big": "huge / large", "also": "too / as well", "time": "moment / period", "usually": "normally / generally / most days", "every": "each"}
# Notes (writing HW): model text (Sami) from the sheet
MODEL = ["Sami wakes up early, but he sometimes hits the snooze button before he gets up. After that, he gets dressed and starts to exercise because he enjoys it. He runs on the treadmill and lifts weights, which makes him feel relaxed.",
 "After the workout, he arrives at work and meets his coworkers. He is very organized, so he likes to create new ideas and keep his tasks in order. During the day, he works with his team and sometimes adds something extra to make the project better.",
 "Even though the day is busy, Sami enjoys his work because it is enjoyable. After work, he goes home and starts exploring new recipes. Sometimes he listens to music and thinks about going to concerts.",
 "At the end of the day, he feels happy because he enjoys his routine and keeps planning for the next day."]
GLOSS = [["enjoy", "يستمتع بـ", ["enjoy", "enjoys", "enjoying", "enjoyable", "enjoyment"]], ["keep", "يستمر في", ["keep", "keeps", "keeping"]], ["organized", "منظم", ["organized", "organize", "organizes", "organization", "organizer"]],
 ["wake up", "يستيقظ", ["wake up", "wakes up", "waking"]], ["get up", "ينهض", ["get up", "gets up"]], ["snooze", "غفوة", ["snooze"]], ["button", "زر", ["button"]], ["extra", "إضافي", ["extra"]],
 ["get dressed", "يرتدي الملابس", ["get dressed", "gets dressed"]], ["during", "خلال", ["during"]], ["arrive at", "يصل إلى", ["arrive at", "arrives at"]], ["create", "يبدع", ["create", "creates", "creative", "creativity", "creation"]],
 ["coworkers", "زملاء العمل", ["coworker", "coworkers"]], ["exercise", "يتمرن", ["exercise", "exercises", "exercising"]], ["run on the treadmill", "يجري على جهاز المشي", ["treadmill"]],
 ["lift weights", "يرفع الأثقال", ["lift weights", "lifts weights", "weights"]], ["recipes", "وصفات طعام", ["recipe", "recipes"]], ["even though", "رغم أن", ["even though"]], ["concerts", "حفلات موسيقية", ["concert", "concerts"]],
 ["explore", "يستكشف", ["explore", "explores", "exploring", "exploration"]]]
MISSPELL = {"excercise": "exercise", "exersise": "exercise", "tredmill": "treadmill", "treadmil": "treadmill", "wieghts": "weights", "weigths": "weights", "recipies": "recipes", "receipes": "recipes",
 "cowrkers": "coworkers", "cooworkers": "coworkers", "concerst": "concerts", "concrets": "concerts", "organised": "organized", "organazed": "organized", "breakfest": "breakfast", "brekfast": "breakfast",
 "untill": "until", "freinds": "friends", "frinds": "friends", "evry": "every", "evrey": "every", "allways": "always", "usualy": "usually", "somtimes": "sometimes", "shoer": "shower", "showr": "shower",
 "dinnar": "dinner", "diner": "dinner", "weekand": "weekend", "wekend": "weekend", "buttun": "button", "botton": "button", "snoz": "snooze", "snoose": "snooze", "durring": "during", "extera": "extra",
 "explor": "explore", "creat": "create", "enjoi": "enjoy", "alarme": "alarm", "coffe": "coffee", "cofee": "coffee", "toest": "toast", "dresed": "dressed", "beacuse": "because", "becuase": "because", "becouse": "because"}
# Class Clock (one device)
CLOCK = [["6:30 a.m.", "wakes up · gets up · hits the snooze button"], ["7:00 a.m.", "takes a shower · gets dressed · eats breakfast"], ["7:45 a.m.", "takes the train · listens to podcasts"],
 ["8:30 a.m.", "arrives at the office · checks emails"], ["10:00 a.m.", "designs websites · creates logos · meets clients"], ["12:30 p.m.", "eats lunch with his coworkers"],
 ["5:00 p.m.", "goes to the gym · runs on the treadmill · lifts weights"], ["7:00 p.m.", "cooks dinner · tries new recipes"], ["9:00 p.m.", "watches a movie · reads a book · calls his parents"],
 ["10:30 p.m.", "goes to bed"], ["Weekend", "goes to concerts · visits friends · explores the city"]]

DIAL = {
 "hub": [["B", "Hey! I'm James. Welcome to my phone!"], ["A", "And I'm Ava. I work with James."], ["B", "Every app on my phone is an activity about my day."], ["A", "You'll read, listen, speak and write. Start with the Alarm!"]],
 "a1": [["A", "Beep beep! Time to wake up, James!"], ["B", "Okay, okay! First, read and listen to my day."], ["A", "Then answer: true or false? Every wrong answer is a snooze. Don't be late for the train!"]],
 "a2": [["B", "This is my podcast. I talk about my day."], ["A", "The words are train stations. Tap a station when you hear the word."], ["B", "Careful! One word is not in my podcast."]],
 "a3": [["A", "Look at James's day in pictures."], ["B", "Put the pictures in the right time. Then tell everyone what I do."]],
 "a4": [["B", "My inbox is full! Some emails have a missing word."], ["A", "Pick the right word from the bank, then read the email out loud."], ["B", "After that, choose the right form, and fill in my word table."]],
 "a5": [["A", "Let's cook some sentences!"], ["B", "Present simple, plus as if it is. Past simple, plus as if it was."], ["A", "Mix the right parts, then write your own!"]],
 "a6": [["B", "Welcome to the gym! Today we train your brain."], ["A", "You hear a sentence in Arabic. Say it in English, part by part."], ["B", "Like a real interpreter. Ready? Go!"]],
 "a7": [["A", "You've got messages! James wants to chat."], ["B", "Answer my questions with a voice note. Be quick and correct!"], ["A", "And try not to repeat the same words again and again."]],
 "a8": [["B", "Time to write. Tell us about your daily routine."], ["A", "Sixty words or more, in the present simple. Check your spelling!"]],
 "a9": [["A", "Class Clock! A game for the whole class, on one screen."], ["B", "The clock picks a time and a word. The wheel picks a student."], ["A", "Say what James does, and what you do, at that time!"]],
 "fin": [["B", "Wow, you finished my whole day!"], ["A", "Great job! See you tomorrow, same time!"]],
}
DIAL_AR = {
 "hub": "كل تطبيق في هاتف جيمس نشاط عن يومه: ستقرأ وتستمع وتتكلم وتكتب. ابدأ بالمنبّه!",
 "a1": "اقرأ واستمع إلى يوم جيمس، ثم أجب: صح أم خطأ؟ كل خطأ = غفوة! لا تتأخر عن القطار.",
 "a2": "الكلمات محطات قطار: اضغط المحطة عندما تسمع الكلمة. انتبه: كلمة واحدة ليست في البودكاست.",
 "a3": "رتّب صور يوم جيمس حسب الوقت، ثم قل ماذا يفعل.",
 "a4": "اختر الكلمة الصحيحة لكل رسالة، ثم اقرأها بصوت عالٍ. بعدها اختر الصيغة الصحيحة وأكمل جدول عائلة الكلمات.",
 "a5": "مضارع بسيط + as if it is / ماضٍ بسيط + as if it was. ركّب الجملة ثم اكتب جملتك.",
 "a6": "تسمع جملة بالعربية، قلها بالإنجليزية جزءاً جزءاً مثل المترجم الفوري.",
 "a7": "أجب عن أسئلة جيمس برسالة صوتية، بسرعة وبشكل صحيح، وحاول ألا تكرر نفس الكلمات.",
 "a8": "اكتب ٦٠ كلمة أو أكثر عن روتينك اليومي بزمن المضارع البسيط، وانتبه للإملاء.",
 "a9": "لعبة للصف كله على جهاز واحد: الساعة تختار وقتاً وكلمة، والعجلة تختار طالباً.",
}
REACT = {"ok": [["A", "Great job!"], ["B", "Yes! That's right!"], ["A", "Perfect!"], ["B", "Nice one!"]],
         "no": [["B", "Oops! Not quite."], ["A", "Almost! Look at the answer."], ["B", "Hmm, try again!"]]}
NARR = {"snooze": ["A", "Snooze! Plus ten minutes!"], "late": ["B", "Oh no! I missed my train!"], "ontime": ["B", "Yes! I'm on time for the train!"],
 "pod_end": ["A", "Which station did you not hear? Tap it!"], "go": ["A", "Your turn! Go!"]}

def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for k, v in REACT.items():
        for j, (r, t) in enumerate(v): c[f"{k}{j}"] = (r, t)
    for k, (r, t) in NARR.items(): c[k] = (r, t)
    n = 0
    for tl, ss in STORY:
        for s in ss: c[f"st{n}"] = ("A", s); n += 1
    for i, s in enumerate(POD): c[f"pd{i}"] = ("B", s)
    for i, t in enumerate(TF): c[f"tf{i}"] = ("A", t[0])
    for i, p in enumerate(PANELS): c[f"pn{i}"] = ("A", "At " + p[0].replace("a.m.", "a m").replace("p.m.", "p m") + ", " + p[1][0].lower() + p[1][1:])
    for i, f in enumerate(FILL): c[f"fl{i}"] = ("A", f[0].replace("___", f[1]))
    for i, f in enumerate(CHOOSE): c[f"ch{i}"] = ("B", f[0].replace("___", f[1][0]))
    for i, a in enumerate(ASIF): c[f"as{i}"] = ("A" if i % 2 else "B", f"{a[0]} as if it {'is' if a[1] == 'P' else 'was'} {a[2]}.")
    for i, t in enumerate(TRANS): c[f"tr{i}"] = ("A", t[1])
    for i, q in enumerate(CHECK): c[f"ck{i}"] = ("B", q[0]); c[f"ca{i}"] = ("A", q[2])
    for i, q in enumerate(CHAT): c[f"cq{i}"] = ("B", q[0]); c[f"cf{i}"] = ("B", q[1])
    for i, m in enumerate(MODEL): c[f"md{i}"] = ("A", m)
    for i, g in enumerate(GLOSS): c[f"gw{i}"] = ("A", g[0][0].upper() + g[0][1:] + ".")
    return c
