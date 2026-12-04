# MYALM English Level Test (A0–C2) — item bank
LV = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"]
HOSTS = {"A": "Mia", "B": "Noah"}
DIAL = {
 "hub": [["A", "Hi! I'm Mia."], ["B", "And I'm Noah. Welcome to the MYALM English level test."], ["A", "It's fast, about fifteen minutes. Four parts: listening, reading, spelling, and speaking."], ["B", "The test follows your level. Right answers make it harder, mistakes make it easier. Just do your best!"]],
 "L": [["B", "Part one: listening."], ["A", "Listen and choose the best answer. You can play each recording two times."]],
 "R": [["A", "Part two: reading."], ["B", "Read the text and choose the best answer. Look for the main idea."]],
 "S": [["B", "Part three: spelling."], ["A", "Listen to the word in a sentence, then type the word."]],
 "P": [["A", "Last part: speaking!"], ["B", "Read the question, tap the mic, and talk for thirty to sixty seconds. Use full sentences!"]],
 "res": [["A", "Well done! You finished the test."], ["B", "Here is your English level. Save it, or send it to Mr. Mohammed!"]],
}
DIAL_AR = {
 "hub": "اختبار تحديد المستوى من A0 إلى C2: استماع، قراءة، إملاء، وتحدّث. الاختبار يتكيّف مع مستواك: الإجابة الصحيحة تجعله أصعب، والخطأ يجعله أسهل.",
 "L": "الاستماع: استمع واختر الإجابة الأفضل. يمكنك تشغيل التسجيل مرتين.",
 "R": "القراءة: اقرأ النص واختر الإجابة. ركّز على الفكرة الرئيسية.",
 "S": "الإملاء: استمع للكلمة في جملة ثم اكتبها.",
 "P": "التحدّث: اقرأ السؤال، اضغط المايكروفون، وتكلّم ٣٠–٦٠ ثانية بجمل كاملة.",
 "res": "أحسنت! هذا مستواك في الإنجليزية. احفظه أو أرسله للأستاذ محمد.",
}
# listening: level, [[speaker,text],...], question, options (first = correct; shuffled in app)
LISTEN = [
 [0, [["A", "Hello! My name is Sara."]], "What is her name?", ["Sara", "Sam", "Sally", "Susan"]],
 [0, [["B", "Look! It's a red car."]], "What colour is the car?", ["Red", "Blue", "Green", "Black"]],
 [0, [["A", "I have two cats and one dog."]], "How many cats does she have?", ["Two", "One", "Three", "Four"]],
 [1, [["A", "Excuse me, what time is it?"], ["B", "It's half past seven."]], "What time is it?", ["7:30", "7:00", "6:30", "8:30"]],
 [1, [["A", "My brother is a doctor. He works in a big hospital in the city centre."]], "Where does her brother work?", ["In a hospital", "In a school", "In a bank", "In a shop"]],
 [1, [["A", "Would you like tea or coffee?"], ["B", "Coffee, please. No sugar, thanks."]], "What does the man want?", ["Coffee without sugar", "Tea with sugar", "Coffee with sugar", "Tea without sugar"]],
 [2, [["B", "Last weekend I went to the beach with my family. The weather was cold, so we didn't swim, but we had a lovely picnic."]], "Why didn't they swim?", ["The weather was cold", "The beach was closed", "They didn't have time", "The sea was dirty"]],
 [2, [["A", "Excuse me, how do I get to the train station?"], ["B", "Go straight on, then take the second street on the left. It's opposite the post office."]], "Where is the train station?", ["Opposite the post office", "Next to the post office", "On the first street on the left", "Behind the bank"]],
 [2, [["B", "Hi, it's Omar. Sorry, I can't come to the meeting on Thursday. Can we move it to Friday morning?"]], "What does Omar want to do?", ["Change the day of the meeting", "Cancel the meeting", "Come to the meeting early", "Meet on Thursday afternoon"]],
 [3, [["A", "I used to work in a bank, but I found it boring, so two years ago I retrained as a teacher. The pay is lower, but I enjoy my job much more now."]], "How does she feel about her new job?", ["She is happier, although she earns less", "She is bored and wants to go back", "She earns more and is happier", "She hasn't decided yet"]],
 [3, [["B", "Have you finished the report yet?"], ["A", "Not quite. I've written the introduction, but I'm still waiting for the sales figures from Ahmed."]], "Why isn't the report finished?", ["She needs information from a colleague", "She hasn't started it", "Ahmed lost the introduction", "The computer stopped working"]],
 [3, [["A", "Passengers for flight BA two six three to London, please go to gate fourteen, where boarding will begin in ten minutes. Please have your boarding pass ready."]], "What should the passengers do now?", ["Go to gate 14", "Board the plane immediately", "Wait at the check-in desk", "Show their passports at gate 4"]],
 [4, [["B", "Although the new shopping centre has brought jobs to the area, local shop owners complain that it has taken customers away from the town centre, which now looks rather empty."]], "What is the main problem the speaker mentions?", ["Shops in the town centre are losing customers", "There are not enough jobs in the area", "The shopping centre is too crowded", "The town centre has become too expensive"]],
 [4, [["B", "If I'd known the traffic would be this bad, I'd have taken the train."], ["A", "Well, it's too late now. Let's just call them and say we'll be about twenty minutes late."]], "What does the man regret?", ["Not taking the train", "Calling them too late", "Leaving the house too early", "Taking the train"]],
 [4, [["A", "Researchers found that people who slept less than six hours a night were far more likely to catch a cold than those who slept seven hours or more."]], "What did the research show?", ["Sleeping less is linked to catching colds more often", "Sleeping more causes colds", "Colds make people sleep less", "Sleep has no effect on health"]],
 [5, [["B", "Frankly, the proposal is sound in principle, but unless we can secure additional funding, I can't see how it would be viable in the long run."]], "What is the speaker's attitude to the proposal?", ["He likes the idea but doubts it can be paid for", "He is completely against the idea", "He supports it without any doubts", "He thinks the funding is already secured"]],
 [5, [["A", "It's not that I object to working from home; it's more that I miss the informal conversations where, quite often, the best ideas come up."]], "What does the speaker miss?", ["Casual conversations with colleagues", "Formal meetings with managers", "Travelling to the office", "Working alone at home"]],
 [5, [["B", "Despite mounting evidence, the minister remained adamant that the policy had been a success, dismissing his critics as out of touch."]], "How did the minister react?", ["He insisted the policy worked and rejected the criticism", "He admitted that the policy had failed", "He asked the critics for advice", "He changed the policy quickly"]],
 [6, [["A", "Far from being a mere footnote, the treaty arguably laid the groundwork for half a century of uneasy, but ultimately enduring, peace."]], "What does the speaker suggest about the treaty?", ["It was more important than people often think", "It was a small detail in history", "It caused a long war", "It was quickly forgotten and ended"]],
 [6, [["B", "Had the committee been less preoccupied with procedural niceties, the scheme might have got off the ground before the funding dried up."]], "Why did the scheme fail?", ["The committee focused too much on formal details", "The committee started the scheme too early", "There was always plenty of money", "Nobody was interested in the scheme"]],
 [6, [["A", "His latest novel is, to put it charitably, an acquired taste: the prose is dense to the point of impenetrability, though there are flashes of real brilliance."]], "What is the speaker's opinion of the novel?", ["Mostly hard to read, with some excellent moments", "Easy and enjoyable from start to finish", "Brilliant without any problems", "Too short and too simple"]],
]
READ = [
 [0, "This is Ali. He is ten. He has a dog.", "How old is Ali?", ["Ten", "Two", "Twelve", "Twenty"]],
 [0, "SHOP\nOpen: 9:00 – 5:00", "When does the shop close?", ["At 5:00", "At 9:00", "At 12:00", "At 6:00"]],
 [0, "I like apples. I don't like bananas.", "What does the writer like?", ["Apples", "Bananas", "Apples and bananas", "Nothing"]],
 [1, "Hi Lina,\nI'm at the library. I'll be home at six. Can you buy some bread, please?\nMum", "What does Mum want Lina to do?", ["Buy some bread", "Go to the library", "Come home at six", "Call her"]],
 [1, "Omar gets up at 6:30 every day. He has breakfast and goes to work by bus. He starts work at 8:00.", "How does Omar go to work?", ["By bus", "By car", "On foot", "By train"]],
 [1, "NO PHONES IN THE CLASSROOM", "What does this sign mean?", ["You can't use your phone in class", "You can buy phones here", "Phones are free in class", "Call the teacher on your phone"]],
 [2, "Dear guests, the swimming pool will be closed on Monday for cleaning. It will open again on Tuesday at 8 a.m. We are sorry for any problems.", "When can guests swim again?", ["On Tuesday morning", "On Monday morning", "On Monday evening", "Next week"]],
 [2, "Sami wanted to buy a new phone, but it was too expensive. So he decided to save some money every month. After six months, he finally bought it.", "Why did Sami wait to buy the phone?", ["He didn't have enough money", "The shop was closed", "He wanted a different colour", "His old phone was still new"]],
 [2, "The museum is free for students on Fridays. On other days, tickets cost $5 for students and $10 for adults.", "How much does a student pay on a Wednesday?", ["$5", "Nothing", "$10", "$15"]],
 [3, "Many people believe that working from home saves time. However, a recent survey found that people who work from home often work longer hours, because it is harder to separate work from free time.", "What did the survey find?", ["People working from home often work more hours", "Working from home always saves time", "People at home take more holidays", "Most people prefer the office"]],
 [3, "We are looking for a part-time assistant. Experience is not necessary, but you must be good with computers and able to work on Saturdays.", "Who could apply for this job?", ["Someone with no experience who is good with computers and free on Saturdays", "An experienced worker who can't work at weekends", "A manager looking for full-time work", "Someone who doesn't use computers"]],
 [3, "When Nadia moved to Canada, the cold winters were a shock. At first she stayed indoors, but after a while she started skiing, and now winter is her favourite season.", "How did Nadia's feelings about winter change?", ["She disliked it at first, but now she loves it", "She always loved winter", "She loved it at first, but now she hates it", "She still stays indoors all winter"]],
 [4, "While electric cars produce no exhaust fumes, critics point out that their batteries require rare metals, the mining of which can cause serious environmental damage.", "What is the critics' main point?", ["Electric cars still have environmental costs", "Electric cars produce a lot of exhaust fumes", "Rare metals are easy to find", "Mining is good for the environment"]],
 [4, "The author argues that, rather than banning smartphones in schools, teachers should show students how to use them responsibly, since they will need these skills as adults.", "What does the author recommend?", ["Teaching students to use phones responsibly", "Banning phones completely in schools", "Letting students use phones without rules", "Giving every student a new phone"]],
 [4, "Applicants who fail to submit all the required documents by the deadline will not be considered, regardless of their qualifications.", "What happens to a very well-qualified applicant who sends the documents late?", ["They will not be considered", "They will be considered first", "They can send them next year", "Their qualifications will be checked again"]],
 [5, "The apparent decline in reading among teenagers may be overstated; what has changed is less the amount they read than the medium, with much of it now taking place on screens rather than on paper.", "What does the writer claim?", ["Teenagers may read just as much, but in a different format", "Teenagers have completely stopped reading", "Teenagers prefer paper books to screens", "Screens have improved teenagers' reading"]],
 [5, "Though ostensibly a comedy, the play grapples with themes of grief and isolation, and its laughs often leave an uncomfortable aftertaste.", "How is the play best described?", ["Funny on the surface but serious underneath", "A light comedy with no serious themes", "A sad play with no humour at all", "A play mainly about friendship and success"]],
 [5, "Critics of the scheme contend that it treats the symptoms of urban congestion rather than its causes, which lie in decades of car-centred planning.", "According to the critics, the scheme…", ["does not deal with the real cause of the problem", "has solved the traffic problem", "was planned decades ago", "focuses too much on public transport"]],
 [6, "Her reputation as a recluse was, if anything, burnished by the very interviews in which she lamented being misunderstood.", "What is ironic in this sentence?", ["Interviews where she complained about her image made that image stronger", "She refused to give any interviews", "The interviews changed her reputation completely", "She enjoyed being misunderstood"]],
 [6, "The report's conclusions, while not without merit, rest on a sample so small as to render any generalisation tenuous at best.", "What does the writer think of the conclusions?", ["They have some value but are weakly supported", "They are completely correct", "They are based on a very large study", "They have no value at all"]],
 [6, "To dismiss the movement as a passing fad would be to underestimate the depth of the disillusionment from which it sprang.", "What does the writer believe about the movement?", ["It comes from deep dissatisfaction and should be taken seriously", "It is just a short-lived fashion", "It will disappear very soon", "It was created by happy, satisfied people"]],
]
SPELL = [
 [0, "book", "I have a new book."], [0, "five", "I have five pens."], [0, "green", "The tree is green."],
 [1, "friend", "She is my best friend."], [1, "Tuesday", "The class is on Tuesday."], [1, "kitchen", "Mum is in the kitchen."],
 [2, "beautiful", "What a beautiful day!"], [2, "weather", "The weather is cold today."], [2, "restaurant", "We had dinner at a restaurant."],
 [3, "necessary", "It is necessary to sleep well."], [3, "environment", "We must protect the environment."], [3, "government", "The government made a new law."],
 [4, "accommodation", "The hotel offers cheap accommodation."], [4, "embarrassed", "I was embarrassed by my mistake."], [4, "occurrence", "Snow is a rare occurrence here."],
 [5, "conscientious", "She is a very conscientious student."], [5, "entrepreneur", "He became a successful entrepreneur."], [5, "questionnaire", "Please fill in the questionnaire."],
 [6, "idiosyncrasy", "Every writer has at least one idiosyncrasy."], [6, "connoisseur", "He is a connoisseur of fine coffee."], [6, "onomatopoeia", "Buzz is an example of onomatopoeia."],
]
SPEAK = [
 [0, "Tell me your name, how old you are, and where you live."],
 [1, "Tell me about your family. Who are they, and what do they do?"],
 [2, "Describe a normal day in your life, from the morning to the evening."],
 [2, "What did you do last weekend? Tell me about it."],
 [3, "Tell me about a time you learned something new. What happened, and how did you feel?"],
 [3, "What are your plans for next year, and why are they important to you?"],
 [4, "Some people say social media does more harm than good. Do you agree? Give reasons and examples."],
 [4, "Should students learn online or in a classroom? Compare the two and give your opinion."],
 [5, "How might artificial intelligence change the way people learn languages? Discuss the advantages and the risks."],
 [6, "Is it ever right to break a rule? Argue your position, and answer the strongest argument against it."],
]
CANDO = [
 ["A0", "You know a few words and simple phrases.", "تعرف بعض الكلمات والعبارات البسيطة."],
 ["A1", "You can understand and use everyday expressions and very basic sentences about yourself.", "تفهم وتستخدم عبارات يومية وجملاً بسيطة جداً عن نفسك."],
 ["A2", "You can talk about routines, family, shopping and past events in simple sentences.", "تتحدث عن الروتين والعائلة والتسوق والأحداث الماضية بجمل بسيطة."],
 ["B1", "You can deal with most travel and work situations and explain opinions and plans.", "تتعامل مع معظم مواقف السفر والعمل وتشرح آراءك وخططك."],
 ["B2", "You can discuss many topics fluently, follow arguments, and give clear detailed reasons.", "تناقش مواضيع كثيرة بطلاقة وتتابع الحجج وتقدّم أسباباً واضحة ومفصّلة."],
 ["C1", "You can use English flexibly for study and work, and understand implied meaning.", "تستخدم الإنجليزية بمرونة للدراسة والعمل وتفهم المعاني الضمنية."],
 ["C2", "You understand almost everything and express yourself precisely, even in complex situations.", "تفهم كل شيء تقريباً وتعبّر عن نفسك بدقة حتى في المواقف المعقدة."],
]
PLACE = ["MYALM Starter (Level 0)", "MYALM Level 1", "MYALM Level 2", "MYALM Level 3", "MYALM Level 4", "MYALM Level 5", "MYALM Level 6"]

def clips():
    c = {}
    for k, v in DIAL.items():
        for j, (r, t) in enumerate(v): c[f"{k}_{j}"] = (r, t)
    for i, it in enumerate(LISTEN):
        for j, (r, t) in enumerate(it[1]): c[f"li{i}_{j}"] = (r, t)
        c[f"lq{i}"] = ("A", it[2])
    for i, it in enumerate(SPELL): c[f"sp{i}"] = ("B", f"{it[1].capitalize()}. {it[2]} {it[1].capitalize()}.")
    for i, it in enumerate(SPEAK): c[f"pk{i}"] = ("A", it[1])
    return c
