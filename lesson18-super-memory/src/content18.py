# Lesson 18 · Super Memory — new content (story, rounds and glossary come from Mohammed's original lesson files)
QUESTIONS = [
 ('Do you know anyone who has a very good memory for past events? What can they remember?', 'What is the oldest story you know about your family?', 'maya', 'Warm-up'),
 ('Would you like to have Rebecca’s ability? Why or why not?', 'What would you be happy to remember forever?', 'leo', 'Easy'),
 ('What things do you find easy to remember?', 'What do you always forget?', 'maya', 'Easy'),
 ('What do you think people can do to improve their memory?', 'Which of these do you do every week?', 'leo', 'Easy'),
 ('What is your earliest memory? How old were you at that time?', 'Who was with you?', 'maya', 'Easy'),
 ('What would it be like to remember everything from your life, even as a baby?', 'What baby toy or object would you like to remember?', 'leo', 'Medium'),
 ('How can having a very strong memory be helpful in daily life?', 'Which job needs a very strong memory?', 'maya', 'Medium'),
 ('What problems might someone face if they remember every small detail of their life?', 'What small thing would you like to forget?', 'leo', 'Medium'),
 ('Would you enjoy being able to remember every word of a book? Why or why not?', 'Which book would you choose?', 'maya', 'Medium'),
 ('If you had a super memory, how would you use it in your life?', 'What would you learn first?', 'leo', 'Medium'),
 ('Do you think people should study special abilities like this? Why or why not?', 'Would you take part in a study like this?', 'maya', 'Deep'),
 ('What are the emotional effects of remembering painful or sad events clearly?', 'What helps you feel better after a bad day?', 'leo', 'Deep'),
 ('How can personal stories help scientists understand the human brain?', 'Would you write a blog about your memories?', 'maya', 'Deep'),
 ('Is it better to forget some things, or remember everything? Explain your answer.', 'What is one good memory you want to keep?', 'leo', 'Deep'),
]
CHALLENGES = [
 ('Use the word “remember” two times or more.', 'remember.*remember'), ('Give a real example from your life.', None), ('Speak for 45 seconds without stopping.', 45),
 ('Use three memory words.', 3), ('Start with “In my opinion…”.', 'in my opinion'), ('Use “could” or “would”.', 'could|would'),
 ('Talk about Rebecca or Alexandra in your answer.', 'rebecca|alexandra|sharrock|wolff'), ('Finish with a question for your listener.', None),
 ('Say what age you were in your story.', 'years old|when i was'), ('Use “because” in your answer.', 'because'),
]
LADDER = [('A', 'Answer', 'Say your answer or opinion.'), ('R', 'Reason', 'Say why.'), ('E', 'Example', 'Give an example from your life.'), ('W', 'Wrap-up', 'Finish your idea.')]
PHRASES = {
 'A': ['Honestly, I’d say…', 'In my opinion…', 'I totally agree.', 'I’m not so sure about that.'],
 'R': ['The main reason is…', 'That’s because…', 'The thing is…'],
 'E': ['For example…', 'Let me give you an example.', 'In my case…'],
 'W': ['So, all in all…', 'That’s why I think…', 'At the end of the day…'],
 'T': ['That’s a good question.', 'Let me think for a second…', 'Well, it depends.'],
}
PTIPS = {
 'memory': 'MEM-ree. Many speakers say only two parts.', 'memories': 'MEM-reez. Stress the first part.', 'remember': 'ri-MEM-ber. Stress the middle.',
 'powerful': 'POW-er-ful. P, not B: feel a puff of air.', 'detail': 'DEE-tayl. In British English, stress the first part.', 'ability': 'uh-BIL-i-tee. Stress “BIL”.',
 'brain': 'BRAYN. One part.', 'information': 'in-fer-MAY-shun. Stress “MAY”. No “s” at the end.', 'experience': 'ik-SPEER-ee-ens. Stress “SPEER”.',
 'scientists': 'SY-en-tists. Stress the first part.', 'visualize': 'VIZH-oo-uh-lyz. V: top teeth on your bottom lip.', 'photographic': 'foh-tuh-GRAF-ik. Stress “GRAF”.',
 'exercise': 'EK-ser-syz. Stress the first part.', 'example': 'ig-ZAM-pul. Stress the middle.', 'because': 'bi-KUZ. Stress the second part.', 'opinion': 'uh-PIN-yun. Stress the middle.',
 'things': 'THINGZ. Tongue between your teeth, not “sings”.', 'think': 'THINK. Tongue between your teeth, not “sink”.', 'months': 'MUNTHS. Tongue between your teeth, then “s”.', 'months ago': 'MUNTHS uh-GOH.',
 'important': 'im-POR-tunt. Stress “POR”.', 'interesting': 'IN-tres-ting. Three parts. Stress the first.', 'comfortable': 'KUMF-ter-bul. Three parts only.', 'improve': 'im-PROOV. P, not B.', 'people': 'PEE-pul. P, not B, two times.',
}
del PTIPS['months ago']
TASKVO = {'catch': 7, 'match': 8, 'mcq': 9, 'type': 10, 'tf': 11, 'memphrase': 12, 'findword': 13, 'phrasal': 14, 'chain': 15, 'forms': 16}
# Memory Flash game: picture, word, glossary key (for the spoken meaning)
FLASH = [('obj_crib', 'crib', 'crib'), ('obj_fan', 'fan', 'fan'), ('obj_steering_wheel', 'steering wheel', 'steering wheel'), ('obj_seat_cover', 'seat cover', 'seat cover'),
 ('obj_stuffed_mouse', 'stuffed toy', 'stuffed toy'), ('obj_birthday_dress', 'dress', None), ('obj_presents', 'presents', None), ('obj_camera', 'camera', None),
 ('obj_blog_laptop', 'laptop', None), ('obj_fantasy_books', 'books', None), ('obj_radio_mic', 'microphone', None), ('obj_brain', 'brain', 'brain'), ('obj_headache', 'headache', 'headache')]
AR = {'rare': 'نادر', 'illness': 'مرض', 'detail': 'تفصيل', 'memory': 'ذاكرة / ذكرى', 'newborn': 'مولود جديد', 'powerful': 'قويّ', 'information': 'معلومات', 'brain': 'دماغ', 'ability': 'قدرة',
 'experience': 'يمرّ بتجربة', 'painful': 'مؤلم', 'break-up': 'انفصال', 'earliest': 'الأقدم / الأبكر', 'blog': 'مدوّنة', 'curious': 'فضوليّ', 'seat cover': 'غطاء المقعد', 'steering wheel': 'عجلة القيادة',
 'object': 'شيء / غرض', 'crib': 'سرير أطفال', 'fan': 'مروحة', 'uncomfortable': 'غير مريح', 'stuffed toy': 'دمية محشوّة', 'scared': 'أخاف (جعله خائفًا)', 'dream': 'يحلم', 'human': 'بشريّ', 'study': 'دراسة علمية',
 'scientist': 'عالِم', 'take part in': 'يشارك في', 'interview': 'مقابلة', 'interviewer': 'المُحاوِر (من يطرح الأسئلة)', 'time travel': 'السفر عبر الزمن', 'headache': 'صداع', 'worried': 'قلِق', 'clearly': 'بوضوح', 'moment': 'لحظة',
 'alone': 'وحيدًا', 'stuff': 'أشياء / أمور', '24/7': 'طوال الوقت', 'put down': 'يضع / يُنزل', 'get up': 'ينهض', 'look at': 'ينظر إلى', 'boost': 'يعزّز', 'booster': 'مُعزِّز', 'review': 'يراجع', 'repeat': 'يكرّر',
 'visualize': 'يتخيّل', 'resemble': 'يشبه', 'connect': 'يربط', 'subconscious': 'العقل الباطن (لاواعٍ)', 'spaced repetition': 'التكرار المتباعد', 'photographic memory': 'ذاكرة فوتوغرافية', 'nervous system': 'الجهاز العصبي'}
ROUND_AR = {'r1': 'استمع واقرأ معًا.', 'r2': 'بعض المعلومات مخفيّة. استمع لتجدها.', 'r3': 'ترى جملة واحدة في كل مرة. تابعها حتى النهاية.', 'r4': 'النص مخفيّ. استمع وتذكّر.'}
