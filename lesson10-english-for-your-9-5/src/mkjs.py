# makes a10/coach/rec/sfx from the Lesson 18 engine
import re
L='/home/claude/l18/build/'
def R(s,a,b,n=1):
    assert s.count(a)>=1,(a[:80]); return s.replace(a,b) if n==0 else s.replace(a,b,n)
a=open(L+'a18.js').read()
a=a.replace('sm18_','en10_').replace('en10_state2','en10_state')
# state
i=a.index('const blank = ()'); j=a.index('let S;'); a=a[:i]+'''const blank = () => ({ view: 'home', accent: 'US', pace: 'normal', ar: true, mode: 'solo', players: [{ n: 'You', p: 0 }], turn: 0, streak: 0, best: 0, heard: {},
  pts: { s1: 0, s2: 0, s3: 0, g: 0 }, lv: 0, s1: { tab: 'learn', set: 0, seen: {}, stars: [0, 0, 0, 0], van: 0, vtop: 0, draw: {}, di: 0, watch: { n: 0, got: [[], [], []] }, bi: 0, built: {} },
  s2: { i: 0, step: 0, done: {}, q: null, neww: [] }, s3: { q: 0, done: {}, card: {}, sc: {} }, g: { n: 0 } });
'''+a[j:]
a=R(a,"if (!S.rounds || S.rounds.length !== D.rounds.length || !S.s2 || !S.s3 || !S.g || !S.players) S = blank();","if (!S.s1 || !S.s1.watch || !S.s2 || !S.s2.done || !S.s3 || !S.g || !S.players) S = blank();")
# header
a=R(a,'<b>Super Memory</b><span>LESSON 18 · LISTENING + SPEAKING · A2–B1</span>','<b><span class="dk1">English For </span>Your 9-5</b><span>LESSON 10 · OFFICE ENGLISH · A1–A2</span>')
a=R(a,'title="Story voice: American or British"','title="Word clues: American or British voice"')
i=a.index('<footer class="credit">'); j=a.index('</footer>',i); a=a[:i]+'''<footer class="credit"><span class="nm"><span class="a">MR. MOHAMMED YAHYA AL-MUDHAFAR</span> | <span class="b">MYALM EDUCATION</span></span><br>Videos: BBC Learning English, “10 Easy English Words”; 7ESL, “List of Office Supplies”; Learn English with Jessica, workplace dialogues.'''+a[j:]
a=R(a,"const BULBY = m => IMG('char_bulby_' + m, 'sage bulby', 'Bulby');","const BULBY = () => '';\nconst CHR = (n, p, cls = '', flip = false) => IMG('c_' + n + '_' + p, 'chr ' + cls + (flip ? ' fl' : ''), D.names[n][0]);\nconst W = Object.fromEntries(D.words.map(w => [w.k, w]));\nconst WI = (k, c = '') => IMG('w_' + k, c, W[k] ? W[k].w : k);")
a=R(a,"let PL","let PL") if 'let PL' in a else a
# reactions
i=a.index('function react(ok)'); j=a.index('\n',i); a=a[:i]+"function react(ok) { rk++; if (!voice.paused || !narr.paused || REC.active) return; if (ok && rk % 4 === 0) vo('b_03'); else if (!ok && rk % 3 === 0) vo('b_05'); }"+a[j:]
a=a.replace("if (S.view === 's1') tabsR();","").replace("Teacher mode on: all rounds are open.","Teacher mode on.")
a=a.replace("vo(S.mode === 'groups' ? 'h_20' : 'h_19')","vo(S.mode === 'groups' ? 'h_14' : 'h_13')").replace("if (audio.paused) vo('b_06');","")
a=R(a,"save(); scoreBar(); floatPts(g, why); if (g > 0) SFX.play('coin');","save(); scoreBar(); floatPts(g, why); if (g > 0) { SFX.play('coin'); promo(); }")
# levels
a=R(a,"// ---------------- score / turns ----------------","""// ---------------- job title: points move you up the ladder ----------------
const total = () => S.pts.s1 + S.pts.s2 + S.pts.s3 + S.pts.g, jobAt = p => { let k = 0; D.titles.forEach((t, i) => { if (p >= t[0]) k = i; }); return k; };
function promo() { const k = jobAt(total()); if (k > S.lv) { S.lv = k; save(); setTimeout(() => { SFX.play('power'); toast(`Promotion! ${team() ? 'Your class is' : 'You are'} now: ${D.titles[k][1]}`, 2600); scoreBar(); }, 900); } }
// ---------------- score / turns ----------------""")
a=R(a,"""<button class="modechip" data-a="setup">""","""<span class="job" title="Your job title">${IMG('w_id_card')}<b>${D.titles[jobAt(total())][1]}</b></span><button class="modechip" data-a="setup">""")
# steps + views
i=a.index('const s1Done = ()'); j=a.index('function go(v)'); a=a[:i]+'''const s1Done = () => S.s1.stars.filter(Boolean).length >= 4, s2N = () => Object.keys(S.s2.done).length, s2Done = () => s2N() >= 16, s3N = () => Object.keys(S.s3.done).length;
function steps() {
  const v = S.view;
  const st = (on, done, a, lab, ic) => `<button class="step ${on ? 'on' : ''} ${done ? 'done' : ''}" data-a="go" data-v="${a}"><i>${done ? ICS('check', '✓') : ic}</i>${lab}</button>`;
  $('#steps').innerHTML = st(v === 'home', false, 'home', 'Start', ICS('home', '·')) +
    `<span class="sec">1</span>` + st(v === 's1', s1Done(), 's1', 'Your Desk', ICS('desk', '1')) +
    `<span class="sec">2</span>` + st(v === 's2', s2Done(), 's2', 'Office Day', ICS('office', '2')) +
    `<span class="sec">3</span>` + st(v === 's3', s3N() >= 5, 's3', 'Talk Time', ICS('chat', '3')) +
    `<span class="sec">+</span>` + st(v === 'game', false, 'game', 'Office Shuffle', ICS('cards', '4')) +
    st(v === 'end', false, 'end', 'Results', ICS('trophy', '5'));
  const on = $('#steps .step.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const VIEWS = () => ({ home, s1: s1View, s2: s2View, s3: s3View, game: gView, end: endView });
'''+a[j:]
a=R(a,"function stopAll() { stopAudio(); PL = null; hush();","function stopAll() { VP.stop(); noLater(); hush();")
# home
i=a.index('function home() {'); j=a.index('function setupHTML()'); a=a[:i]+'''function home() {
  SFX.setAmb('office');
  $('#main').innerHTML = `<section class="home">
    <div class="hero h3d light h10" style="${BG('bg_home_3d', '')}">
      <div class="in"><span class="lvl">LESSON 10 · A1–A2</span><h1>English For Your 9-5</h1><p>Learn your desk. Live one day at the office. Then talk about work.</p>${ar('تعلّم أدوات مكتبك، وعِش يوم عمل كاملًا، ثم تحدّث عن العمل.')}</div>
      <div class="hcast">${CHR('rana', 'stand')}${CHR('yousif', 'happy')}${CHR('hassan', 'stand')}${CHR('noor', 'happy')}</div></div>
    <div class="cards four">
      ${[['s1', 'bg_desk_3d', 'Section 1', 'Your Desk', '39 office words: tap, remember, draw, write.', ['stapler', 'notebook', 'pencil']], ['s2', 'bg_openoffice', 'Section 2', 'Office Day', '16 short talks, from 9 to 5. Take a role.', []], ['s3', 'bg_talk_3d', 'Section 3', 'Talk Time', '19 questions, with a speaking coach.', []], ['game', 'bg_tea', 'Whole class', 'Office Shuffle', 'Three cards. No script. Just talk!', []]]
        .map(([v, bg, sec, t, d, o]) => `<button class="card pc" data-a="go" data-v="${v}"><span class="cimgw" style="${BG(bg)}">${o.map(k => WI(k)).join('')}</span><span class="ctx"><small>${sec}</small><b>${t}</b><em>${d}</em></span></button>`).join('')}
    </div>
    <div class="panel setup" id="setupBox">${setupHTML()}</div>
  </section>`;
  CUR = { repeat: () => vo('h_01'), skip: () => go('s1') }; hostOnce(1);
}
'''+a[j:]
a=R(a,"${S.rounds.some(r => r.visited) ? 'Continue the lesson' : 'Start the lesson'}","${total() ? 'Continue' : 'Start work'}")
# gloss off
i=a.index('// ---------------- gloss'); a=a[:i]+"const gl = t => t, closePop = () => { const p = $('#gpop'); if (p) p.remove(); };\n"
a=R(a,"function vo(...fs) { voQ","function vo(...fs) { if (SQ && !narr.paused) return; voQ")
open('a10.js','w').write(a)
c=open(L+'coach.part.js').read(); c=c.replace('try to use two memory words','try to use two office words')
c=R(c,"const GR = [","""const GR = [
  [/\\bI am work\\b/gi, 'I work', 'Say “I work” (every day) or “I’m working” (now).'],
  [/\\bI working\\b/gi, 'I am working', 'Add “am”: I am working.'],
  [/\\b(they|we|you) working\\b/gi, '$1 are working', 'Add “are”: they are working.'],
  [/\\b(he|she) working\\b/gi, '$1 is working', 'Add “is”: she is working.'],
  [/\\bmake (a|the) meeting\\b/gi, 'have $1 meeting', 'We HAVE a meeting.'],
  [/\\b(a lot of|many|much) works\\b/gi, 'a lot of work', '“Work” has no plural: a lot of work.'],
  [/\\bin (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\\b/gi, 'on $1', 'Use ON with days: on Friday.'],
  [/\\b(at|on) the (morning|afternoon|evening)\\b/gi, 'in the $2', 'Say “in the morning / afternoon / evening”.'],
  [/\\bI (start|finish|wake up|work) in (\\d+|seven|eight|nine|ten|five|six)\\b/gi, 'I $1 at $2', 'Use AT with clock times: at eight.'],
  [/\\bwork like (a|an) (\\w+)\\b/gi, 'work as $1 $2', 'For a job, say “work AS a teacher”.'],
  [/\\bresponsible of\\b/gi, 'responsible for', 'Responsible FOR something.'],
  [/\\binterested (about|for)\\b/gi, 'interested in', 'Interested IN something.'],
  [/\\bgood in\\b/gi, 'good at', 'Good AT something.'],
  [/\\bprefer (\\w+ing) than\\b/gi, 'prefer $1 to', 'Prefer something TO something else.'],
  [/\\bwork from the home\\b/gi, 'work from home', 'Say “work from home”, without “the”.'],
  [/\\bhelp to me\\b/gi, 'help me', 'Say “help me”, without “to”.'],""")
open('coach.part.js','w').write(c)
r=open(L+'rec.part.js').read(); r=r.replace('myalm-sm18','myalm-en10').replace('Super Memory - ','English For Your 9-5 - '); open('rec.part.js','w').write(r)
s=open(L+'sfx.js').read(); s=s.replace('sm18_','en10_'); s=R(s,"const FILES = {","const FILES = { stapler: 'sfx_stapler', paper: 'sfx_paper', keys: 'sfx_keys', drawer: 'sfx_drawer', stamp: 'sfx_stamp', phone: 'sfx_phone', tea: 'sfx_tea', clock: 'sfx_clock',"); open('sfx.js','w').write(s)
