# Lesson 19 · The Lost Dragon — one source for the HTML, the voices and the script kit

# ---------- chapters of the ORIGINAL sound track (first/last words are matched to word timings) ----------
CH = [
 dict(t='The Storm', img='storm', start='Long ago, two dragons', end="trapped in Bow's cave.",
  words=['cave', 'wolf', 'secrets'], decoy='river',
  qs=[('Why did the yellow dragon stay where she was?', ['Her wings were wet.', 'Her wings were broken.', 'She was afraid of Bow.']),
      ('What does Bow want?', ['The secrets of fire.', 'A bigger, warmer cave.', 'The yellow dragon.']),
      ('What does Bow say he will do?', ['Make it rain forever.', 'Burn down the forest.', 'Throw him off the mountain.'])]),
 dict(t='The Search', img='forest', start='At that time, the yellow dragon', end='no sign of her lover.',
  words=['garden', 'horse', 'fabric'], decoy='bridge',
  qs=[('Which place did she NOT search?', ["A lion's den.", "A bear's nest.", 'A rabbit hole.']),
      ('What did the horse give her?', ['Some red fabric.', 'A purple flake.', 'A map of the forest.']),
      ('How did the monkey know about the purple dragon?', ['He saw him in the sky.', 'He heard him crying.', 'The horse told him.'])]),
 dict(t='The Swamp', img='swamp', start='At that moment, a rabbit', end='caught the purple dragon.',
  words=['swamp', 'willow', 'arrogant'], decoy='island',
  qs=[('Where was the ox?', ['Under a willow tree.', 'Behind a pine tree.', 'Inside a small cave.']),
      ('Which word did the ox NOT use about Bow?', ['Lonely.', 'Arrogant.', 'Unloving.']),
      ('What did she finally understand?', ['Why the rain never stops.', 'Why the ox was hiding.', 'Why the rabbit helped her.'])]),
 dict(t='The Magic Pepper', img='pepper', start='You can stop Bow with', end='towards the steep mountain.',
  words=['tiger', 'soil', 'courage'], decoy='apple',
  qs=[('Who told her about the snake?', ['The tiger.', 'The ox.', 'The rabbit.']),
      ('Where did the pepper come from?', ['Under the soil.', 'The top of a tree.', "The tiger's bag."]),
      ('How did she feel after she ate it?', ['She wasn’t cold any more.', 'She was cold but brave.', 'She was too hot to fly.'])]),
 dict(t='The Fight', img='fight', start='Ha, come on, tell me', end='purple dragon was freed.',
  words=['boulder', 'fireball', 'melted'], decoy='sword',
  qs=[('Why can’t the purple dragon fly?', ['A rock is tied to his feet.', 'His wings are too wet.', 'The cave door is locked.']),
      ('What surprised Bow?', ['Fire in the rain.', 'A dragon that talks.', 'A second storm.']),
      ('How did she stop the rain?', ['She spewed fire at the clouds.', 'She closed the cave.', 'She begged Bow to stop.'])]),
 dict(t='The Power of Love', img='sky', start='Bow was stunned by', end='by spewing fire.',
  words=['stronger', 'chirpy', 'trace'], decoy='winter',
  qs=[('What made her stronger than Bow?', ['Love.', 'The pepper.', 'The storm.']),
      ('What did Bow do in the end?', ['He joined life in the forest.', 'He left the mountain forever.', 'He learned to make fire.']),
      ('What can dragons do now?', ['Fly in the rain.', 'Live without wings.', 'Control the storms.'])]),
]

# ---------- REAL OR FAKE ----------
# (id, statement, wrong phrase or None, correct phrase, proof = first..last words in the original)
RF = [
 # real: his exact lines
 ('t01', 'Their flakes would be damaged, and they would never be able to spit fire.', None, None, 'their flakes would be .. spit fire'),
 ('t02', 'She remained where she was because her wings were wet, and she was very sad.', None, None, 'she remained where .. very sad'),
 ('t03', 'The purple dragon was so frightened that as soon as he wanted to fly away, Bow flashed lightning in the sky.', None, None, 'The purple dragon was so .. lightning in the sky'),
 ('t04', 'Then I will make it rain forever and imprison you here.', None, None, 'Then I will make .. imprison you here'),
 ('t05', 'Seeing the yellow dragon crying, a horse approached her.', None, None, 'Seeing the yellow .. approached her'),
 ('t06', 'It’s going to rain again soon, and I won’t be able to look for him because my scales will be damaged.', None, None, "It's going to rain again .. will be damaged"),
 ('t07', 'Take this red fabric and cover yourself. It will protect you from the rain for a while.', None, None, 'take this red .. for a while'),
 ('t08', 'I saw him drifting towards that swamp.', None, None, 'I saw him drifting .. that swamp'),
 ('t09', 'I saw him swaying over that steep mountain, but you have to be careful. Bow lives on that hillside.', None, None, 'I saw him swaying .. that hillside'),
 ('t10', 'He is very arrogant and unloving. He is also a mean-hearted person who wants to have everything.', None, None, 'He is very arrogant .. have everything'),
 ('t11', 'A little further, you will see a snake. He will give you a crimson magic pepper.', None, None, 'a little further .. magic pepper'),
 ('t12', 'The snake plunged his head into the bottom of the soil and pulled out a magical red pepper.', None, None, 'The snake plunged .. red pepper'),
 ('t13', 'Tell me how you spew fire, or I’ll not untie the boulder tied to your feet, and you’ll never be able to fly again.', None, None, 'tell me how you spew .. to fly again'),
 ('t14', 'Fire is peculiar to us dragons. You can never learn it.', None, None, 'fire is peculiar .. never learn it'),
 ('t15', 'Thus, the purple dragon was freed.', None, None, 'Thus, the purple .. was freed'),
 ('t16', 'Bow was stunned by the power he saw.', None, None, 'Bow was stunned .. he saw'),
 ('t17', 'The yellow and purple dragon were very happy to finally be reunited with each other.', None, None, 'The yellow and purple .. each other'),
 ('t18', 'Thanks to the two dragons, he accepted the existence of love in his heart and joined the chirpy life in the forest.', None, None, 'thanks to the two .. in the forest'),
 # real: same meaning, new words
 ('p01', 'The storm tore the two dragons apart.', None, None, 'There was such a strong .. the yellow dragon'),
 ('p02', 'Rain was the only weather dragons couldn’t stand.', None, None, "The only thing dragons .. rainy weather"),
 ('p03', 'She looked everywhere, but he was nowhere to be found.', None, None, 'She looked for him .. find him anywhere'),
 ('p04', 'Bow won’t set him free until he shares the secret of fire.', None, None, "I won't let him go .. secrets of fire"),
 ('p05', 'She ate the whole pepper in one go, and the storm came back.', None, None, 'The moment the yellow .. storm again'),
 ('p06', 'Out of the flames came the yellow dragon.', None, None, 'Out of the giant .. showed up'),
 # fake: his six
 ('f01', 'The purple dragon escaped Bow’s cave by himself.', 'by himself', 'with the yellow dragon’s help', 'Then she melted .. was freed'),
 ('f02', 'There she saw a camel waiting under a willow tree to shelter from the rain.', 'camel', 'ox', 'There she saw an .. from the rain'),
 ('f03', 'The yellow dragon carried a blue fabric to protect herself from the rain.', 'blue', 'red', 'take this red .. for a while'),
 ('f04', 'The snake gave her a golden apple.', 'golden apple', 'red pepper', 'The snake plunged .. red pepper'),
 ('f05', 'Bow was described as kind and generous.', 'kind and generous', 'arrogant and unloving', 'He is very arrogant .. have everything'),
 ('f06', 'The purple dragon promised to reveal the secret of fire breathing.', 'promised', 'refused', 'You will tell all .. never do that'),
 # fake: new
 ('f07', 'The purple dragon drifted into a cave at the bottom of a deep valley.', 'at the bottom of a deep valley', 'at the top of a high mountain', 'The purple dragon drifted .. high mountain'),
 ('f08', 'The voice belonged to evil Bow, who is half wolf and half bear.', 'bear', 'lion', 'That voice belonged .. half lion'),
 ('f09', 'Did you ask the forest ranger, the parrot? Maybe he knows.', 'parrot', 'monkey', 'Did you ask the .. Maybe he knows'),
 ('f10', 'He was drifting towards those palm trees.', 'palm', 'pine', 'He was drifting .. pine trees'),
 ('f11', 'If you want to know why it rains all the time, find the fox.', 'fox', 'ox', 'If you want to know .. find the ox'),
 ('f12', 'Go to the lion and get help from him.', 'lion', 'tiger', 'go to the tiger .. help from him'),
 ('f13', 'Then she cut the rope that the purple dragon was tied to.', 'cut the rope', 'melted the rock', 'Then she melted .. tied to'),
 ('f14', 'You need fire to be strong.', 'need', 'don’t need', "you don't need fire .. be strong"),
 ('f15', 'Then I will make it snow forever and imprison you here.', 'snow', 'rain', 'Then I will make .. imprison you here'),
 ('f16', 'It will protect you from the rain forever.', 'forever', 'for a while', 'It will protect .. for a while'),
 ('f17', 'The sky was again covered with white clouds.', 'white', 'black', 'the sky was again .. black clouds'),
 ('f18', 'With great fear, she spread her wings and flew towards the steep mountain.', 'fear', 'courage', 'With great courage .. steep mountain'),
]

# ---------- MEMORY CAVE ----------
SPAN = ['horse', 'monkey', 'rabbit', 'ox', 'tiger', 'snake', 'dragon', 'wolf']
GAP = [  # chunks | extra wrong chunks ; the clip is the original narrator
 ('Why are you so sad, dragon? .. What happened', ['Why are you', 'so sad, dragon?', 'What happened?'], ['What’s wrong?']),
 ('I saw him floating .. in the sky', ['I saw him', 'floating', 'in the sky.'], ['flying']),
 ('It will protect you .. for a while', ['It will', 'protect you', 'from the rain', 'for a while.'], ['for a week.']),
 ('You will tell all .. fire breathing', ['You will tell', 'all the secrets', 'of fire', 'breathing.'], ['some secrets']),
 ('the sky was again .. black clouds', ['The sky', 'was again', 'covered', 'with black clouds.'], ['with dark clouds.']),
 ('She looked around but .. her lover', ['She looked around', 'but found', 'no sign', 'of her lover.'], ['no trace']),
 ('Then she melted .. tied to', ['Then she melted', 'the rock', 'that the purple dragon', 'was tied to.'], ['the chain', 'was hiding in.']),
 ("I won't let him go .. secrets of fire", ['I won’t let him go', 'if he doesn’t', 'tell me', 'the secrets', 'of fire.'], ['until he', 'of the rain.']),
 ('With great courage .. steep mountain', ['With great courage,', 'she spread her wings', 'and began to fly', 'towards', 'the steep mountain.'], ['over', 'she opened her wings']),
 ('The snake plunged .. red pepper', ['The snake', 'plunged his head', 'into the bottom', 'of the soil', 'and pulled out', 'a magical red pepper.'], ['and picked up', 'a golden apple.']),
]
ORDER = ['The two dragons are caught in a heavy storm.', 'The purple dragon is trapped in Bow’s cave.', 'The yellow dragon asks a horse and a monkey for help.', 'A rabbit sends her towards the swamp.',
 'The ox warns her about Bow.', 'The snake gives her a magic pepper.', 'She frees the purple dragon with her fire.', 'Bow finds love and joins the forest.']

# ---------- WORDS ----------
MATCH = [('Scales', 'Hard, flat plates that cover a dragon or a fish'), ('Spit fire', 'Blow flames out of the mouth'), ('Remained', 'Stayed in the same place'), ('Fire-breathing', 'Able to blow fire'), ('Frightened', 'Scared, afraid'),
 ('Flashed', 'Shone for a very short time'), ('Imprison', 'Lock someone up'), ('Trapped in', 'Stuck in a place with no way out'), ('Ranger', 'A person who protects a forest or park'), ('Fabric', 'Material used to make clothes')]
FORMS = [('He was so ___ that he couldn’t move.', ['frightened', 'frighten', 'frightening']), ('Bow promised him a lifetime of ___.', ['imprisonment', 'imprison', 'imprisoned']), ('Lightning ___ across the sky.', ['flashed', 'flash', 'flashing']),
 ('Bow was ___ by her power.', ['stunned', 'stun', 'stunning']), ('After that day, the forest was ___ again.', ['chirpy', 'chirp', 'chirpily']), ('He disappeared without a ___.', ['trace', 'traced', 'traceable']),
 ('This time, she was neither cold nor ___.', ['flaking', 'flake', 'flakes']), ('The cave had a very ___ smell.', ['peculiar', 'peculiarity', 'peculiarly'])]
GLOSS = {  # key: (forms in the story, pos, meaning, Arabic)
 'flakes': (['flakes', 'flake'], 'n', 'small, thin pieces; here, a dragon’s scales', 'رقائق – حراشف'),
 'spit fire': (['spit fire'], 'v phrase', 'blow flames out of the mouth', 'ينفث نارًا'),
 'fire-breathing': (['fire-breathing', 'fire breathing'], 'adj', 'able to blow fire', 'نافث للنار'),
 'frightened': (['frightened'], 'adj', 'scared, afraid', 'خائف، مذعور'),
 'flashed': (['flashed'], 'v', 'shone for a very short time', 'أومض، أبرق'),
 'imprison': (['imprison'], 'v', 'lock someone up', 'يسجن، يحبس'),
 'trapped in': (['trapped in'], 'adj', 'stuck with no way out', 'عالق في'),
 'scales': (['scales'], 'n', 'hard plates that cover a dragon or a fish', 'حراشف'),
 'ranger': (['ranger'], 'n', 'a person who protects a forest', 'حارس الغابة'),
 'fabric': (['fabric'], 'n', 'cloth, material', 'قماش'),
 'floating': (['floating'], 'v', 'moving slowly in the air', 'يطفو'),
 'pine trees': (['pine trees'], 'n', 'tall trees with thin, sharp leaves', 'أشجار الصنوبر'),
 'swamp': (['swamp'], 'n', 'soft, wet land', 'مستنقع'),
 'willow tree': (['willow tree'], 'n', 'a tree with long branches that hang down', 'شجرة الصفصاف'),
 'shelter': (['shelter'], 'v', 'stay somewhere safe from the weather', 'يحتمي'),
 'I wonder': (['I wonder'], 'phrase', 'a polite way to ask', 'أتساءل'),
 'swaying over': (['swaying over'], 'v phrase', 'moving slowly from side to side above something', 'يتمايل فوق'),
 'steep': (['steep'], 'adj', 'going up very sharply', 'شديد الانحدار'),
 'unloving': (['unloving'], 'adj', 'showing no love', 'قاسي القلب'),
 'mean-hearted': (['mean-hearted'], 'adj', 'unkind, cruel', 'شرير النية'),
 'crimson': (['crimson'], 'adj', 'deep red', 'أحمر قانٍ'),
 'plunged': (['plunged'], 'v', 'pushed in fast and deep', 'غطس في، اندفع إلى'),
 'spew fire': (['spew fire', 'spewing fire'], 'v phrase', 'throw out a lot of fire', 'يقذف نارًا'),
 'boulder': (['boulder'], 'n', 'a very big rock', 'صخرة ضخمة'),
 'peculiar to': (['peculiar to'], 'adj phrase', 'belonging only to', 'خاصّ بـ'),
 'stunned by': (['stunned by'], 'adj', 'shocked by', 'مذهول من'),
 'chirpy': (['chirpy'], 'adj', 'happy and lively', 'مرح، مبتهج'),
 'trace': (['trace'], 'n', 'a sign that something was there', 'أثر'),
}

# ---------- THE STORYTELLER'S CUT: an original retelling, written for this lesson ----------
# (voice, direction, line, sound cue after the line)
N, Y, PU, BO = 'Narrator', 'Yellow Dragon', 'Purple Dragon', 'Bow'
CUT = [
 dict(t='The Storm', bed='storm', trick=('Hook', 'So, picture this.', ['Hook', 'Strong ending', 'Rule of three']), lines=[
  (N, 'warm, close, like sharing a secret', 'So, picture this. Two dragons, one gold, one purple, and madly in love.', 'wings'),
  (N, 'smile, then a pause before “almost”', 'Nothing could scare them. Well, almost nothing.', 'thunder_far'),
  (N, 'slower, lower', 'Dragons hate rain. Wet wings pull in the lightning, and a burnt dragon can’t breathe fire.', ''),
  (N, 'build up', 'And that night, the sky just opened up.', 'thunder'),
  (PU, 'shouting over the wind', 'Hold on to me!', 'wings'),
  (Y, 'shouting, scared', 'I can’t! The wind’s too strong!', 'thunder'),
  (N, 'quiet, sad', 'And then he was gone. Just like that.', '')]),
 dict(t='The Cave', bed='cave', trick=('Senses', 'You could smell wet fur.', ['Senses', 'Ask the listener', 'Hook']), lines=[
  (N, 'almost a whisper', 'He woke up in the dark. Water was dripping somewhere. You could smell wet fur.', 'drip'),
  (PU, 'nervous, calling into the dark', 'Hello? Where am I?', 'growl'),
  (N, 'whisper, then sudden', 'Out of nowhere, two red eyes lit up. Half wolf. Half lion.', 'roar'),
  (BO, 'deep, slow, enjoying it', 'I’m Bow, Lord of the storm. And you, my friend, are going to tell me how you make fire.', ''),
  (PU, 'brave, short', 'No way. Never.', ''),
  (BO, 'cold laugh first', 'Fine. Then it rains forever. And you’re not going anywhere.', 'thunder')]),
 dict(t='The Search', bed='forest', trick=('Rule of three', 'In the bear’s nest. In the elephant’s garden. Even down a rabbit hole.', ['Rule of three', 'Senses', 'Strong ending']), lines=[
  (N, 'worried, a little faster', 'Meanwhile, she was looking for him everywhere. In the bear’s nest. In the elephant’s garden. Even down a rabbit hole. Nothing.', 'crow'),
  ('Horse', 'kind, slow, country', 'Hey there. Why the long face?', 'horse'),
  (Y, 'holding back tears', 'I’ve lost the love of my life. And if it rains again, I can’t go on.', ''),
  ('Horse', 'warm', 'Here, take this red cloth. It’ll keep you dry for a while. And talk to the monkey. He sees everything.', 'steps'),
  ('Monkey', 'fast, excited', 'A purple dragon? Yeah, I saw him! He went right over those pine trees. Look, he dropped this!', 'monkey'),
  (N, 'soft, hopeful', 'One purple flake. Her heart skipped a beat.', 'heart')]),
 dict(t='The Swamp', bed='swamp', trick=('Voices', '“Psst! Looking for him? He went that way.”', ['Voices', 'Hook', 'Rule of three']), lines=[
  ('Rabbit', 'whispering, quick', 'Psst! Looking for him? He went that way, over the swamp.', 'frog'),
  (N, 'steady', 'By the time she got there, it was pouring. And under a willow tree stood an old ox.', 'cow'),
  ('Ox', 'old, slow, deep', 'I saw him, all right. He was heading for the steep mountain. But be careful. That’s where Bow lives.', ''),
  (Y, 'quiet', 'Who’s Bow?', ''),
  ('Ox', 'dark', 'The one who makes the rain. He wants everything, and he loves nothing.', 'thunder_far'),
  (N, 'slow realization', 'And that’s when it hit her. The storm was no accident.', 'thunder')]),
 dict(t='The Pepper', bed='rain', trick=('Ask the listener', 'And guess what? The rain didn’t hurt anymore.', ['Ask the listener', 'Hook', 'Senses']), lines=[
  (N, 'serious', 'To beat the rain, she needed a fire that water couldn’t kill. The tiger knew where to find one.', 'growl'),
  ('Tiger', 'calm, strong', 'Go and see the snake. Ask for the red pepper. And eat it in one go.', ''),
  ('Snake', 'slow, long S sounds', 'Are you sure? It’s very, very hot.', 'hiss'),
  (Y, 'in a hurry', 'Hurry up, please! It’s starting to rain!', 'thunder_far'),
  (N, 'slow down. Count the seconds. Explode on “boom”.', 'She closed her eyes, took a deep breath, and swallowed it whole. One second. Two seconds. And then, boom!', 'fire'),
  (N, 'amazed', 'Fire, all the way to the tips of her wings. And guess what? The rain didn’t hurt anymore.', 'wings')]),
 dict(t='The Power of Love', bed='storm', trick=('Strong ending', 'So next time you see a red light in a rainy sky, well, now you know.', ['Strong ending', 'Rule of three', 'Voices']), lines=[
  (BO, 'angry, close', 'Last chance, dragon. Tell me, or you’ll never fly again.', ''),
  (N, 'whisper', 'But behind him, something began to glow.', 'fire'),
  (BO, 'shocked', 'What? That’s impossible. Fire can’t burn in the rain!', ''),
  (Y, 'calm and strong', 'Mine can. Let him go.', 'roar'),
  (N, 'fast, exciting', 'She blew the clouds apart, and she melted the rock that held him down.', 'fire'),
  (BO, 'weak, confused', 'How? How are you stronger than me?', ''),
  (Y, 'gentle', 'It’s not the fire, Bow. It’s love. And you can’t take that from anyone.', ''),
  (N, 'warm, slow, smile at the end', 'Nobody had ever told him that before. And that’s how the loneliest creature on the mountain came down to the forest. So next time you see a red light in a rainy sky, well, now you know.', 'birds')]),
]

# ---------- STORYTELLER'S FIRE: 8 tricks ----------
# name, why, flat line, fire line, phrases, regex for the lamp, your-turn flat line, model
TRICKS = [
 dict(k='Hook', why='Pull them in with the first line.', flat='This is a story about two dragons.', fire='So, picture this. Two dragons, madly in love, and the worst storm you’ve ever seen.',
  ph=['So, picture this…', 'You won’t believe what happened…', 'It all started when…'], rx=r"picture this|you won'?t believe|you will not believe|it all started|did i ever tell you|imagine", turn='I lost my phone.', model='You won’t believe what happened to me yesterday. I lost my phone in a taxi, and the driver called my mother.'),
 dict(k='Senses', why='Let them see it, hear it, smell it.', flat='It was raining.', fire='The rain was pouring down, and you could smell the storm in the air.',
  ph=['You could hear…', 'You could smell…', 'It felt like…'], rx=r"you could (hear|smell|see|feel|taste)|it (felt|smelled|smelt|sounded|looked) like|i could (hear|smell|see|feel)", turn='The market was busy.', model='You could hear people shouting, and you could smell fresh bread on every corner.'),
 dict(k='Suspense', why='Go quiet. Then surprise them.', flat='A wolf came.', fire='Everything went quiet. And then, out of nowhere, two red eyes lit up in the dark.',
  ph=['Out of nowhere,', 'All of a sudden,', 'Before I knew it,'], rx=r"out of nowhere|all of a sudden|suddenly|before (i|he|she|we|they) knew|just then|and then", turn='Someone knocked on the door.', model='It was two in the morning, and the house was silent. All of a sudden, someone knocked on the door.'),
 dict(k='Feelings', why='Don’t say the feeling. Show it.', flat='He was very scared.', fire='His heart was pounding. He wanted to run, but his legs wouldn’t move.',
  ph=['My heart was pounding.', 'My heart sank.', 'I couldn’t believe my eyes.'], rx=r"heart (was pounding|sank|skipped|stopped|was racing)|believe (my|his|her) (eyes|ears)|froze|hands were shaking|couldn'?t (move|speak|breathe)", turn='I was nervous before my exam.', model='My hands were shaking and my heart was pounding. I read the first question three times.'),
 dict(k='Voices', why='Let people talk. Change your voice.', flat='Bow asked him about fire, and he refused.', fire='And Bow goes, “Tell me your secret.” And he’s like, “No way. Never.”',
  ph=['And he goes, “…”', 'And I’m like, “…”', 'And she said, “…”'], rx=r"\b(he|she|they) (goes|go|said|says|was like|is like|were like)|(he|she)'s like|i'?m like|i was like|and i said|and i go", turn='My friend asked me for money.', model='So he goes, “Can you lend me some money?” And I’m like, “Again?”'),
 dict(k='Rule of three', why='Three examples sound complete.', flat='She looked everywhere.', fire='She looked in the bear’s nest, in the elephant’s garden, even down a rabbit hole. Nothing.',
  ph=['…, …, even …', '…, …, and …', 'Nothing.'], rx=r"\beven\b|first\b.*\bthen\b|nothing\b", turn='I looked for my keys.', model='I looked under the bed, in the car, even in the fridge. Nothing.'),
 dict(k='Ask the listener', why='Wake them up with a question.', flat='She ate the pepper.', fire='And guess what she did? She ate the whole thing in one go.',
  ph=['And guess what?', 'Can you imagine?', 'Now, here’s the best part.'], rx=r"guess what|can you imagine|can you believe|here'?s the best part|here is the best part|you know what|know what", turn='I opened the box.', model='So I opened the box. And guess what? It was empty.'),
 dict(k='Strong ending', why='Finish with one line they remember.', flat='They were happy. The end.', fire='And that’s how Bow learned it. You can’t take love. You can only give it.',
  ph=['And that’s how…', 'In the end, it turned out that…', 'Looking back,…'], rx=r"that'?s how|that is how|in the end|it turned out|turns out|looking back|and that was that|to this day|now you know", turn='We got home safely.', model='In the end, we got home at sunrise, tired and laughing. And to this day, nobody drives without a map.'),
]

# ---------- TALK ----------
WARM = [('Have you ever felt trapped or stuck somewhere? What happened?', ['It all started when…', 'I couldn’t…', 'In the end,…']),
 ('What would you do if someone you love suddenly disappeared?', ['The first thing I’d do is…', 'If that didn’t work, I’d…', 'I wouldn’t stop until…']),
 ('Do you think love can be more powerful than fear or anger?', ['If you ask me,…', 'Take … for example.', 'That’s why I believe…'])]
BIG = [
 dict(q='Is patience a strength, or does it sometimes allow injustice to continue?', a='It’s a strength', b='It can allow injustice',
  ma='If you ask me, patience is a real strength. Anyone can shout, but it takes courage to wait for the right moment. The yellow dragon didn’t fight Bow on day one. She got ready first.',
  mb='I see it differently. If everyone stays quiet, nothing changes. Imagine a boss who treats people badly for years. At some point, patience becomes permission.'),
 dict(q='Should people endure difficult circumstances, or leave and search for a better future?', a='Stay and endure', b='Leave and search',
  ma='I’d say stay, at least at first. Hard times pass, and running away doesn’t always solve the problem. My roots, my family and my language are here. That matters.',
  mb='Personally, I’d leave. Life is short, and some places simply don’t give you a chance. Leaving isn’t giving up. Sometimes it’s the bravest thing you can do.'),
 dict(q='Does power corrupt everyone, or only those with bad intentions?', a='It corrupts everyone', b='Only bad intentions',
  ma='I think it changes everyone, little by little. When nobody says no to you, you stop listening. Look at Bow. He had everything, and he still wanted more.',
  mb='I don’t think so. Power just shows who you already are. Give power to a kind person, and they’ll use it to help. The problem isn’t the power. It’s the person.'),
]
LADDER = [('Say it', ['If you ask me,…', 'I see it differently.', 'Personally, I’d say…']), ('Why', ['That’s because…', 'The thing is,…', 'Here’s why.']), ('Example', ['Take … for example.', 'Imagine…', 'I remember when…']), ('Close it', ['That’s why…', 'At the end of the day,…', 'So yes,…'])]
RETELL = [dict(t='With help', cues=['storm', 'cave', 'horse', 'monkey', 'ox', 'pepper', 'fire', 'love'], sec=120, storm=0), dict(t='Less help', cues=['storm', 'cave', 'pepper', 'love'], sec=105, storm=1), dict(t='No help, full storm', cues=[], sec=90, storm=2)]
RETELL_MODEL = 'So, picture this. Two dragons are flying through a terrible storm, and suddenly one of them is gone. He wakes up in a cave, and guess who’s there? Bow, the Lord of the storm. Bow wants the secret of fire, but the dragon says, “No way.” Meanwhile, his love is looking for him everywhere. She asks a horse, a monkey, even an old ox. In the end, she eats a magic pepper, flies through the rain, and sets him free. And that’s how love beat the storm.'
BEATS = [('Beginning', 'Who? Where? When?', ['So, picture this…', 'It all started when…']), ('Development', 'What goes wrong?', ['But there was a problem.', 'Before they knew it,…']), ('Climax', 'The biggest moment!', ['Out of nowhere,…', 'It was now or never.']), ('Resolution', 'How is it solved?', ['In the end,…', 'It turned out that…']), ('Message', 'What did we learn?', ['And that’s how…', 'Looking back,…'])]
TWISTS = ['The hero is lying.', 'It’s all happening on a phone call.', 'Somebody can’t speak.', 'The storm knows your name.', 'The villain is right.', 'There is only one minute left.', 'The magic stops working.', 'A stranger smiles at you.', 'The door was never locked.', 'It’s really about a friend.']
AUD_Q = ['What was the most exciting moment?', 'Which character are you most like?', 'What does your story teach us?', 'What would you change?', 'What surprised you?', 'How did you choose your ending?']
RULES = ['Two people, equal time', '10 minutes in total', 'Beginning → Development → Climax → Resolution → Message', 'Rich words, long and short sentences', 'Voice up, voice down, pause. Don’t read.', 'Eyes on the audience', 'One surprise', 'Then 2–3 audience questions']

# ---------- INSTRUCTIONS (host) ----------
HOST = {
 'h_home': 'Seven links hold the purple dragon. Break them all.',
 'h_spark': 'Warm up. Pick a question, and talk.',
 'h_match': 'Tap a word. Then tap its meaning.',
 'h_forms': 'Choose the right form.',
 'h_storm': 'Listen through the storm. Tap a word the moment you hear it. One word never comes.',
 'h_rf': 'Real, or fake? Same meaning counts as real.',
 'h_wrong': 'Now tap the wrong part.',
 'h_span': 'Listen. Then tap them in the same order.',
 'h_back': 'This time, tap them backwards.',
 'h_gap': 'Listen. Hold it in your head. Then build the line.',
 'h_order': 'Tap the story in order.',
 'h_cut': 'Listen to a storyteller. Then name the trick.',
 'h_trick': 'First, a flat line. Then, the same line on fire. Now, your turn.',
 'h_retell': 'Tell the whole story. Each time, you get less help.',
 'h_pair': 'Your story now. Two voices, ten minutes.',
 'h_big': 'Pick a side, and defend it.',
 'r_good1': 'Nice!', 'r_good2': 'You got it.', 'r_good3': 'Sharp ears!', 'r_bad1': 'Not quite.', 'r_bad2': 'So close!', 'r_free': 'You did it! The dragon is free!', 'r_focus': 'That’s real focus.', 'r_turn': 'Next player!',
}

# ---------- TWO VOICES: follow her, ignore him (selective listening) ----------
TWO = [
 dict(t='I flew past two waterfalls before sunrise. There was an old bridge, but it was broken in the middle. So I slept in a hollow tree until the rain stopped.', who='Monkey', o='Listen, everyone! Monday is banana day. Not Tuesday, Monday! My cousin never listens, and now we have forty coconuts and no bananas.', db=-10,
  qs=[('How many waterfalls did she pass?', ['Two.', 'Four.', 'Forty.']), ('What was wrong with the bridge?', ['It was broken.', 'It was too wet.', 'It was too old.']), ('Where did she sleep?', ['In a hollow tree.', 'Under the bridge.', 'Behind a waterfall.'])]),
 dict(t='The ox gave me three rules. Never land near the cave. Never answer the thunder. And never look Bow in the eyes. I’ve already broken the second one.', who='Snake', o='Red, green, yellow, orange. I grow seven kinds of pepper, and the smallest one is the worst. Once, I ate five of them before breakfast.', db=-6,
  qs=[('How many rules did she get?', ['Three.', 'Five.', 'Seven.']), ('Which rule did she break?', ['She answered the thunder.', 'She landed near the cave.', 'She looked Bow in the eyes.']), ('Who gave her the rules?', ['The ox.', 'The snake.', 'The tiger.'])]),
 dict(t='If I don’t come back by the fourth night, tell the horse to take the north path. It’s longer, but it’s dry. And give him back his red cloth. It saved my life twice.', who='Bow', o='On the second night, close the south path. Nobody leaves! I want rain on the hills, wind in the valley, and a black cloud over every tree.', db=-3,
  qs=[('How long should they wait?', ['Until the fourth night.', 'Until the second night.', 'Until the rain stops.']), ('Which path should the horse take?', ['The north path.', 'The south path.', 'The hill path.']), ('Why that path?', ['It’s dry.', 'It’s short.', 'It’s hidden.'])]),
]
HOST['h_two'] = 'Two voices at once. Follow her. Ignore him.'
