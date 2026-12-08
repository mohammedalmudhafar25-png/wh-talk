# id -> (speaker, text). M = Mia (female host / items), N = Noah (male host / questions)
L = {}
def add(i,s,t): L[i]=(s,t)
DIAL = {
 'hub':[('A',"Hi everyone! I'm Mia, and welcome to Review Day!"),('B',"And I'm Noah. Today we have three stops: a listening warm-up, a big speaking review, and a sneak peek at the next lesson."),('A',"Go in order: one, two, three. Talk a lot, and have fun!")],
 'w':[('B',"Warm-up time! Tune in to MYALM FM."),('A',"Three people talk about their weekends: Tanya, Pete, and Shirley."),('B',"Listen two times. Then answer, fill the gaps, and tell us about your weekend!")],
 'r':[('A',"This is the Review Show! Everything from Lesson Six and Lectures Eleven and Twelve."),('B',"Seven rounds: right now, now or next, sounds and looks, word twins, prefixes, fast speech, and the hot seat."),('A',"In every round, listen, choose, and then speak. Tap the mic and say it out loud!")],
 'p':[('B',"Sneak peek! Next lesson is about modal verbs: can, should, must, might, and more."),('A',"No stress today. We just warm up with easy, everyday sentences."),('B',"Try the modal cards first, then polite requests, size words, and a few warm-up questions.")],
}
for k,d in DIAL.items():
    for j,(r,t) in enumerate(d): add(f'{k}_{j}','M' if r=='A' else 'N',t)
REACT_OK=["Great job!","Yes! That's right!","Perfect!","Nice one!","Excellent!"]
REACT_NO=["Oops! Not quite.","Almost! Look at the answer.","Hmm, listen again!"]
for i,t in enumerate(REACT_OK): add(f'ok{i}','M' if i%2==0 else 'N',t)
for i,t in enumerate(REACT_NO): add(f'no{i}','N' if i%2==0 else 'M',t)
add('timeup','N',"Time's up! Well done.")
add('found','M',"You found it!")
add('fin','M',"Amazing! You finished all three stops. See you in Lesson Seven!")
# --- review: future remix (L11-12)
FUT=[("Say it with gonna.","I am going to call my mom.","I'm gonna call my mom."),
     ("Say it with gonna.","We are going to watch a movie tonight.","We're gonna watch a movie tonight."),
     ("Make a plan with planning to.","go on vacation next month","I'm planning to go on vacation next month."),
     ("Make a prediction with will.","rain tomorrow","I think it will rain tomorrow."),
     ("Make a plan with going to.","visit my grandmother on Friday","I'm going to visit my grandmother on Friday.")]
for i,(a,b,c) in enumerate(FUT): add(f'fu{i}','M',c)
# word twins (L11-12 + L6 especially/specially)
TW=[('A ___ of cake, please.',['piece','peace'],0),('We want ___ in our country.',['piece','peace'],1),
    ('I am very ___ today. I need to sleep.',['tired','tiring'],0),('My job is very ___.',['tired','tiring'],1),
    ('I bought this gift ___ for Ali.',['especially','specially'],1),('I love soup, ___ with chicken.',['especially','specially'],0),
    ('I ___ my salary every month.',['earn','learn'],0),('I ___ English every day.',['earn','learn'],1),
    ('I am in a good ___ today.',['mood','mode'],0),('He ___ asleep in class.',['falls','feels'],0)]
for i,(s,o,a) in enumerate(TW): add(f'tw{i}','M',s.replace('___',o[a]))
# fast speech lab (board spellings)
FAST=[('Is there something I can do for you?',"iz 'air sumthin eken do furyo?","Is there somethin' I can do fer ya?"),
      ('What are you doing?','watchyo doing?',"Whatcha doin'?"),
      ('What are we doing now?','wadowe doing now?',"What're we doin' now?"),
      ("I'm in love.",'Emin luv',"I'm in love."),
      ("I don't know.",'I dunno / IDK',"I dunno."),
      ('I am going to go.',"I'm gonna go.","I'm gonna go.")]
for i,(f,b,fs) in enumerate(FAST): add(f'fs{i}','M',f); add(f'ff{i}','M',fs)
# hot seat (L11-12) questions by Noah
HQ=["What are you doing these days?","What are you gonna do this weekend?","What do you spend your money on? Rent, fees, car fare?","What puts you in a good mood?","What is tiring for you? When do you feel tired?"]
for i,t in enumerate(HQ): add(f'hq{i}','N',t)
# prep: polite situations (display text reworded; answers = L7 sa audio)
PS=["You want to sit down, but a bag is on the chair.","You need to call your boss. Ask your friend for his phone.","You don't understand the teacher's instructions.","You want to leave work early today."]
for i,t in enumerate(PS): add(f'ps{i}','N',t)
PQ=["What can you do very well?","What should a good student do every day?","What do you have to do at home?","What might you do this weekend?","What should you do when you have a headache?"]
for i,t in enumerate(PQ): add(f'pq_{i}','N',t)
add('rnow','M',"Look at the busy street. What is happening right now?")
add('wk_q','N',"How do you spend your weekends?")
