/* A Sandwich in Space. Content that is not a recorded line. Recorded lines live in T. */
const GM=[
 {n:'In the Window',i:'Watch, listen, and remember.',ar:'شاهد واسمع وتذكّر.',h:1,sec:0,k:'keep your focus',ka:'التركيز'},
 {n:'Real Talk',i:'He talks fast. What does he mean?',ar:'يتكلم بسرعة. ماذا يقصد؟',h:5,sec:0,k:'understand fast English',ka:'فهم الكلام السريع'},
 {n:'The Flying Picnic',i:'Read, listen, and find the proof.',ar:'اقرأ واسمع، ثم ابحث عن الدليل.',h:7,sec:1,k:'true, false, or not given',ka:'صح، خطأ، أو غير مذكور'},
 {n:'Almost the Same',i:'Listen. Which one did you hear?',ar:'اسمع. أي جملة سمعت؟',h:10,sec:1,k:'small sounds',ka:'الأصوات المتشابهة'},
 {n:'Show Me How',i:'Put the steps in order. Then explain them.',ar:'رتّب الخطوات، ثم اشرحها.',h:11,sec:2,k:'explain in order',ka:'الشرح بالترتيب'},
 {n:'Tape It Together',i:'There is a mistake in every message. Say it the right way.',ar:'في كل رسالة خطأ. قلها بالشكل الصحيح.',h:13,sec:2,k:'common mistakes',ka:'أخطاء شائعة'},
 {n:'Your Turn',i:'Talk about you. Four parts in every answer.',ar:'تكلّم عن نفسك. أربعة أجزاء في كل جواب.',h:14,sec:2,k:'a long answer',ka:'جواب طويل'}
];
const SECS=[['Watch','شاهد',[0,1]],['Read','اقرأ',[2,3]],['Speak','تكلّم',[4,5,6]]];
const STP=[0,0,1,1,2,2,2];

/* ---------- 1 · the video (all times are seconds in space.mp4). To change the video, change this block and the file. ---------- */
const VEND=33,CREDIT='Video: NASA. NASA does not endorse this lesson.';
const GUESS=['a sandwich','a pizza','a cup of tea'];
const TAP=[['everyone',1.09],['fun',7.33],['tape',10.45,29.5],['table',12.13],['Velcro',13.81],['first',15.57],['Earth',20.37],['tortillas',20.93,22.7]];
const VQ=[
 ['On a space station',['On a plane','In a hotel'],3.8,5.8,'في محطة فضاء'],
 ['A peanut butter and jelly sandwich',['A pizza','A salad'],1.45,3.85,'ساندويتش بزبدة الفول السوداني والمربى'],
 ["So things don't float away",['To fix the table','To close a box'],7.85,12.7,'حتى لا تطفو الأشياء بعيداً'],
 ['Bread like ours',['Peanut butter','Tape'],18.25,20.85,'خبز مثل خبزنا'],
 ['A tortilla',['Rice','Two pieces of bread'],20.6,27.9,'خبز التورتيلا'],
 ['He sticks it down with tape',['He eats it','He washes it'],28.15,31.25,'يثبّته بالشريط اللاصق']
];
const CAPS=[[.4,1.4,'Hello, everyone.'],[1.4,5.9,'I’m gonna show you how to make a peanut butter and jelly sandwich from the International Space Station.'],[5.9,7.85,'Every time we eat, it’s kinda fun.'],[7.85,9.9,'Everything will float around if you don’t manage it,'],[9.9,12.9,'so we have some tape to stick things on, on our table here,'],[12.9,14.7,'as well as a bunch of Velcro.'],[14.7,18.2,'All right, so the first thing we need for our sandwich is a piece of bread.'],[18.2,20.6,'Well, up here we don’t have bread like you do on Earth,'],[20.6,22.05,'but we have tortillas.'],[22.05,25.25,'So we use tortillas a lot for sandwiches,'],[25.25,28.1,'so that’s what I’m gonna use for my peanut butter and jelly.'],[28.1,29.9,'I’m gonna stick that down to some tape here'],[29.9,31.2,'so it doesn’t go floating away'],[31.2,33,'while I’m getting everything else ready.']];

/* ---------- 2 · Real Talk: from, to, the line, the part to understand, meaning, wrong meanings, what to say, tip, Arabic ---------- */
const RT=[
 [.47,2.04,'Hello, everyone. I’m gonna show you…','I’m gonna show you',"I'm going to show you.",['I have to show you.','I showed you.'],"I'm gonna show you",'Say “gonna” with friends. Write “going to”.','سأريكم'],
 [6.02,7.81,'Every time we eat, it’s kinda fun.','it’s kinda fun',"It's fun, in a way.",["It's not fun.","It's too easy."],"It's kinda fun",'Say “kinda”. Write “kind of”.','ممتع نوعاً ما'],
 [7.85,9.91,'Everything will float around if you don’t manage it.','if you don’t manage it',"if you aren't careful with it",["if you don't like it","if you don't buy it"],"if you don't manage it",'manage = keep something under control.','إذا لم تنتبه وتسيطر عليه'],
 [12.95,14.47,'…as well as a bunch of Velcro.','a bunch of Velcro','a lot of Velcro',['a little Velcro','no Velcro'],'as well as a bunch of Velcro','“A bunch of” is for friends. It means “a lot of”.','الكثير من الفيلكرو'],
 [18.25,19.79,'Well, up here we don’t have bread…','up here','here in space',['on the roof','on the table'],"up here we don't have bread",'He is above us, so he says “up here”.','هنا في الفضاء'],
 [29.95,31.27,'…so it doesn’t go floating away.','so it doesn’t go floating away','so it stays in its place',['so it can fly','so it gets warm'],"so it doesn't go floating away",'go + -ing: go floating, go swimming, go shopping.','حتى يبقى في مكانه']
];

/* ---------- 3 · the story: one text piece for every timed sentence ---------- */
const ST=[
 ['Zaid loved space.','One night, he watched a video of an astronaut.','The man made a sandwich, and everything floated around him.'],
 ['The next day, Zaid had a picnic by the river with his friends, Sara and Sami.','The sun was warm, but it was very windy.'],
 ['Sara put the bread on the table.','Whoosh!','The bread flew away and landed in the river.','The ducks were very happy.','“Hey!','Our lunch is flying away!” said Sami.'],
 ['“Don’t worry!','I know what to do,” said Zaid.','“First, we need some tape.”','Sami laughed.','“Tape?','For lunch?”'],
 ['Zaid stuck the plates to the table.','Then he stuck the cups, the cheese, and the jelly.','Now nothing moved.'],
 ['“But we don’t have bread now!” said Sara.','“That’s okay,” said Zaid.','“We have tortillas!”','He spread some jelly on a tortilla, and then he closed it.'],
 ['The sandwich was ready, but Zaid didn’t want to lose it.','So he stuck it to the table too, with a lot of tape.'],
 ['“Enjoy!” he said.','But nobody could eat it.','They pulled and pulled, and the sandwich didn’t move!','In the end, they ate the jelly with a spoon.','“Next time, let’s eat inside!” said Sara.']
];
/* sound effects in the story: [part, sentence, sound] */
const SFXS=[[1,1,'wind_gust'],[2,1,'wind_gust'],[2,3,'bread_splash'],[3,2,'tape_rip'],[4,0,'tape_stick'],[4,2,'tape_three'],[5,3,'spread'],[6,1,'tape_three'],[7,2,'pull_stuck']];
const SWHO=['','','','Zaid','','','',''];
/* words you can tap in the story: text in the story -> word number */
const TIPW={'floated':2,'picnic':12,'windy':11,'bread':4,'flew away':13,'tape':0,'stuck':1,'jelly':7,'tortillas':5,'tortilla':5,'spread':14,'ready':10,'Enjoy':15,'space':-1,'flying away':13};
const TFX=[
 ['F','One night, he watched a video of an astronaut.','It was at night.','كان ذلك في الليل.'],
 ['T','The next day, Zaid had a picnic by the river with his friends, Sara and Sami.','By the river.','بجانب النهر.'],
 ['F','The sun was warm, but it was very windy.','The sun was warm.','كانت الشمس دافئة.'],
 ['N','','They were happy, but the story doesn’t say they ate it.','كانت البطات سعيدة، لكن القصة لا تقول إنها أكلت الخبز.'],
 ['T','Then he stuck the cups, the cheese, and the jelly.','He stuck the cups too.','ثبّت الأكواب أيضاً.'],
 ['N','','The story doesn’t say who bought it.','القصة لا تقول من اشترى المربى.'],
 ['T','“But we don’t have bread now!” said Sara.','No bread, so they used tortillas.','لم يكن عندهم خبز، فاستخدموا التورتيلا.'],
 ['F','In the end, they ate the jelly with a spoon.','They ate the jelly, not the sandwich.','أكلوا المربى وليس الساندويتش.']
];
const TFO=['The bread flew away and landed in the river.','Now nothing moved.','Sara put the bread on the table.','The sandwich was ready, but Zaid didn’t want to lose it.','He spread some jelly on a tortilla, and then he closed it.','The man made a sandwich, and everything floated around him.'];

/* ---------- 4 · pairs: word a, word b, Arabic a, Arabic b ---------- */
const PR=[['can',"can't",'أستطيع فتح المرطبان','لا أستطيع فتح المرطبان'],['stick','stuck','يلصقونها (دائماً)','لصقوها (في الماضي)'],['floating','falling','الكوب يطفو','الكوب يسقط'],["I'll close",'I closed','سأغلق الصندوق','أغلقتُ الصندوق'],['bread','bed','أين الخبز؟','أين السرير؟'],['pears','bears','حبّتا كمثرى على الطاولة','دبّان على الطاولة'],['ate','hate','أكلناه','نكرهه'],["It's","isn't",'إنه جاهز','ليس جاهزاً'],['in','on','ضعه داخل الصندوق','ضعه فوق الصندوق'],['cap','cup','أحتاج قبعة','أحتاج كوباً']];

/* ---------- 5 · Show Me How: title, Arabic, four steps: [listen for, hint] ---------- */
const LK=[['First','أولاً',/\bfirst(ly)?\b/],['Next','ثم',/\b(next|then|second)\b/],['After that','بعد ذلك',/\bafter (that|this)\b|\bthen\b.*\bthen\b|\bthird\b/],['Finally','أخيراً',/\b(finally|final|lastly|at the end|in the end|last)\b/]];
const HW=[
 {t:'How do you make a sandwich?',ar:'كيف تعمل ساندويتش؟',s:[[/\b(take|get|bring|need|use|have|put)\b[^]*?\bbread|\b(pieces|slices) of/,'take · two pieces of bread'],[/cheese|spread|butter/,'spread · some cheese'],[/tomato/,'put · some tomato'],[/\b(close|cut|half)\b/,'close · and cut it in two']]},
 {t:'How do you make a glass of tea?',ar:'كيف تعمل استكان چاي؟',s:[[/\b(boil\w*|water|kettle|heat)\b/,'boil · some water'],[/tea ?pot|\b(put|add) (some |the |a little )?tea\b|\bwait\b|leaves/,'put · some tea in the teapot'],[/\b(pour\w*|glass|cup)\b/,'pour · the tea into a glass'],[/sugar/,'add · some sugar']]},
 {t:'How do you make a fried egg?',ar:'كيف تقلي بيضة؟',s:[[/\b(oil|butter)\b/,'put · a little oil in the pan'],[/\b(break|crack|brake|put (the|an|one) eggs?)\b/,'break · the egg'],[/salt/,'add · some salt'],[/\b(plate|enjoy|serve|eat|dish)\b/,'put · the egg on a plate']]},
 {t:'How do you send a photo to a friend?',ar:'كيف ترسل صورة إلى صديق؟',s:[[/\b(hold|phone|camera|look at|open)\b/,'hold up · your phone'],[/\b(tap|press|touch|push|button|take (a|the) (photo|picture))\b/,'tap · the button'],[/\b(choose|name|select|pick|find)\b/,"choose · your friend's name"],[/\b(send|share)\b/,'send · the photo']]}
];

/* ---------- 6 · messages: wrong part, must be said, must not be said, rule, Arabic ---------- */
const MS=[
 ['go','went',/\bi go\b/,'Yesterday is finished: went.','مع yesterday نستخدم الماضي: went.'],
 ['was','were',/\bwas\b/,'We, they, you: were.','مع we نقول were.'],
 ["didn't had","didn't have",/didn'?t had\b/,'didn’t + have. Only one past.','بعد didn’t يأتي الفعل بدون ماضٍ: have.'],
 ['it','bread flew',/bread it\b/,'The bread = it. Say it one time.','لا نكرر الفاعل: the bread أو it.'],
 ['a tape','some tape',/\ba tape\b/,'We don’t count tape: some tape.','كلمة tape هنا لا تُعد: some tape.'],
 ['stucked','stuck',/\b(stucked|sticked)\b/,'stick, stuck. No “-ed”.','الماضي من stick هو stuck بدون ed.'],
 ['for hold','to hold',/for (hold|holding)\b/,'Why? To hold. Not “for hold”.','للغرض نقول to + الفعل.'],
 ['he','she',/\band he ate/,'Sara = she.','سارة مؤنث: she.'],
 ['to ate','to eat',/to (ate|eight)\b/,'to + eat. Never “to ate”.','بعد to يأتي الفعل بدون ماضٍ: to eat.'],
 ['fun day','a fun day',/\bwas fun day\b/,'One day: a fun day.','يوم واحد: a fun day.']
];

/* ---------- 7 · Your Turn: four parts for each question: [name, Arabic, how to start, what counts] ---------- */
const YT=[
 {t:'Easy food',ar:'ما أسهل أكلة تعملها؟ احكِ لي كيف.',p:[['The food','الأكلة','The easiest food for me is…',/\b(easiest|food|make|cook|eggs?|rice|salad|sandwich|noodles|soup|pasta|chicken|potato(es)?)\b/],['First','أولاً','First, I…',/\bfirst\b/],['Then','ثم','Then I…',/\b(then|next|after that)\b/],['How is it?','كيف طعمها؟','It takes ten minutes, and it’s…',/\b(it takes|minutes|delicious|tasty|yummy|healthy|easy|enjoy|finally|because|love it)\b/]]},
 {t:'A picnic or a trip',ar:'احكِ لي عن نزهة أو سفرة. ماذا حدث؟',p:[['When, and who','متى ومع من','Last spring, I went with…',/\b(last|ago|yesterday|with my|in (the )?(spring|summer|winter|autumn|fall)|on (friday|saturday|sunday|monday))\b/],['Where, and why','أين ولماذا','We chose … because…',/\b(because|river|park|garden|farm|sea|beach|lake|mountains?|marsh(es)?|village|place|near|went to)\b/],['What happened','ماذا حدث','But we forgot…',/\b(but|forgot|lost|suddenly|rain(ed)?|so we|played|ate|found|broke|cooked|swam)\b/],['In the end','في النهاية','In the end, it was…',/\b(in the end|finally|best|fun|great|amazing|happy|beautiful|enjoyed|never forget)\b/]]},
 {t:'Something you fixed',ar:'احكِ لي عن شيء أصلحته بطريقة بسيطة.',p:[['What was wrong','ما المشكلة','My … broke…',/\b(broke|broken|didn'?t work|stopped|problem|fell|old|lost)\b/],['What you used','ماذا استخدمت','So I used…',/\b(used|use|tape|glue|rope|string|paper|wire|screwdriver|a piece of)\b/],['What happened next','ماذا حدث بعدها','I wore / took it to…',/\b(then|after that|nobody|everybody|everyone|next|for (a|one|two) (day|days|week|weeks|month|months|year)|my (mother|father|friend|boss|brother|sister|wife|son|dad|mom)|wore|took)\b/],['The result','النتيجة','It looked…, but it worked.',/\b(worked|works|looked|in the end|finally|happy|now|still|better|perfect)\b/]]},
 {t:'A week in space',ar:'هل تحب أن تعيش في الفضاء أسبوعاً؟ لماذا؟',p:[['Yes or no','نعم أم لا','Yes, I’d love to… / No, I wouldn’t…',/\b(yes|no|yeah|i'?d|i would|wouldn'?t)\b/],['Why','لماذا','…because…',/\b(because|want to see|so beautiful|dream)\b/],['But…','لكن','But I can’t…, and I’d miss…',/\b(but|can'?t|cannot|miss|without|afraid|difficult|hard|dangerous)\b/],['So…','إذن','So, one week is…',/\b(so|that'?s why|enough|in the end|for me)\b/]]},
 {t:'Things you lose',ar:'ما الشيء الذي تضيّعه دائماً؟ كيف تحافظ عليه؟',p:[['What you lose','ماذا تضيّع','I always lose my…',/\b(lose|lost|losing)\b/],['Why','لماذا','It happens because…',/\b(because|happens|busy|forget)\b/],['An example','مثال','For example, last week…',/\b(for example|last (week|month|year|night|time)|yesterday|once|one day)\b/],['Your plan','خطتك','Now I have…, and I put them there.',/\b(now|keep|i put|put (them|it)|box|should|same place|i can|i will|i'?ll)\b/]]},
 {t:'A hungry night',ar:'الوقت ليل وأنت جائع ولا يوجد خبز. ماذا تعمل؟',p:[['Your idea','فكرتك','I’d make…, because…',/\b(i'?d|i would|i can|i could|make|cook|eat)\b/],['How','كيف','First, I’d…, and then I’d…',/\b(first|then|after that|next|add)\b/],['Another idea','فكرة ثانية','On a lazy night, I’d just…',/\b(or|lazy|if|maybe|sometimes|another|just)\b/],['How good is it?','ما رأيك؟','It’s simple, but…',/\b(simple|better|easy|quick|tasty|delicious|hungry|good|enough)\b/]]}
];
/* stronger words, and words Arabic speakers often find hard to say */
const UPW=[[/\bvery (good|nice)\b/,'great'],[/\bvery tasty\b/,'delicious'],[/\bvery happy\b/,'really happy'],[/\bvery tired\b/,'exhausted'],[/\bvery hungry\b/,'starving'],[/\bvery big\b/,'huge'],[/\bvery beautiful\b/,'gorgeous'],[/\bvery cold\b/,'freezing'],[/\bvery bad\b/,'terrible'],[/\bvery easy\b/,'really simple']];
const PRON=[['bread','bred','Start with your lips closed, and use your voice: b.','أغلق شفتيك واستخدم صوتك: b'],['because','bih-KUZ','Say the end strong: KUZ.','اضغط على المقطع الأخير'],['picnic','PIK-nik','p is only air. Feel it on your hand.','حرف p هواء فقط. اشعر به على يدك.'],['people','PEE-pul','p is only air. Feel it on your hand.','حرف p هواء فقط. اشعر به على يدك.'],['space','spays','No extra sound before the s.','بدون صوت قبل حرف s'],['spoon','spoon','No extra sound before the s.','بدون صوت قبل حرف s'],['delicious','dih-LISH-us','Three parts. The middle is strong.','ثلاثة مقاطع، والأوسط أقوى'],['vegetables','VEJ-tuh-bulz','Three parts, not four.','ثلاثة مقاطع وليس أربعة'],['minutes','MIN-its','The second part is short: its.','المقطع الثاني قصير'],['ate','ayt','It sounds like the number 8.','مثل الرقم 8'],['eggs','egz','Finish with z.','انتهِ بصوت z'],['river','RIV-er','v: your top teeth touch your lip.','الأسنان العليا تلمس الشفة'],['family','FAM-lee','Two parts, fast: FAM-lee.','مقطعان بسرعة'],['kitchen','KICH-in','The t is quiet.','حرف t لا يُسمع'],['friends','frenz','The d is almost quiet.','حرف d يكاد لا يُسمع'],['water','WAH-der','In American English, the t is a soft d.','في الأمريكية t تصبح d خفيفة'],['tomatoes','tuh-MAY-tohz','The middle is strong: MAY.','المقطع الأوسط أقوى'],['always','AWL-wayz','Start strong: AWL.','ابدأ بقوة'],['pan','pan','p is only air. Feel it on your hand.','حرف p هواء فقط'],['put','put','p is only air. Feel it on your hand.','حرف p هواء فقط']];

/* ---------- Teacher mode ---------- */
const TG=[
 {n:'Silent Kitchen',i:'Watch with no sound. What is he saying?',ar:'شاهدوا بدون صوت. ماذا يقول؟',h:'V02_0',k:'invent, then listen',m:'s0'},
 {n:'Like a Native',i:'Say it like him, all together.',ar:'قولوها مثله، كلكم معاً.',h:'V01_5',k:'fast, natural English',m:'s1'},
 {n:'Papers Up',i:'Write T, F, or NG. Then show your paper.',ar:'اكتبوا T أو F أو NG، ثم ارفعوا الورقة.',h:'V01_8',k:'the story, and the proof',m:'s2'},
 {n:'Left or Right',i:'Left for the first one. Right for the second one.',ar:'اليسار للجملة الأولى، واليمين للثانية.',h:'V02_3',k:'small sounds',m:'s3'},
 {n:'Human Steps',i:'Four students, four pictures. Stand in the right order.',ar:'أربعة طلاب وأربع صور. قفوا بالترتيب الصحيح.',h:'V01_12',k:'explain in order',m:'s4'},
 {n:'Tape Team',i:'Find the two halves, tape them, and fix the message.',ar:'ابحثوا عن النصفين، الصقوهما، ثم صحّحوا الرسالة.',h:'V01_13',k:'common mistakes',m:'s5'},
 {n:'Pass the Tape',i:'The music stops, and you have the tape. Talk!',ar:'تتوقف الموسيقى والشريط معك؟ تكلّم!',h:'V01_14',k:'long answers',m:'s6'},
 {n:'The Space Kitchen',i:'One boss on Earth. Two hands in space.',ar:'مدير على الأرض، ويدان في الفضاء.',h:'V02_4',k:'the big class game',m:'s7'}
];
const HOMEG={n:'Practice Again',i:'Listen, and say it. These come from your mistakes.',ar:'اسمع وكرّر. هذه الجمل من أخطائك.',h:'V01_17',k:'your own list',m:'page'};
/* class recipes: picture, key verb, full step */
const KR=[
 {t:'A space jelly sandwich',ar:'ساندويتش مربى في الفضاء',s:[['fl2','take','Take a tortilla.'],['fl7','stick','Stick it to the table with tape.'],['fl0','open','Open the peanut butter.'],['w14','spread','Spread the peanut butter on the tortilla.'],['w7','open · spread','Open the jelly and spread it on top.'],['cover','close · hold','Close the tortilla and hold it.']]},
 {t:'A cheese roll and a cup of tea',ar:'لفة جبن مع كوب شاي',s:[['fl6','put · stick','Put the napkin on the table and stick it down.'],['fl2','put … on','Put the tortilla on the napkin.'],['fl5','put … in','Put the cheese in the middle of the tortilla.'],['cover','close','Close the tortilla.'],['fl3','move','Move the spoon away from the food.'],['fl4','put … next to','Put the cup next to the sandwich.']]}
];
