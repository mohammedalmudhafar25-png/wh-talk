import sys,re,random,json,asyncio,io,base64,os
sys.path.insert(0,'/home/claude/l11b')
from content import WD
import segno
from playwright.async_api import async_playwright
H='/home/claude/l11h/';I='/home/claude/l11b/img/'
random.seed(11)
from PIL import Image
os.makedirs(H+'j',exist_ok=True)
def jp(n):
    a=Image.open(I+n+'.webp')
    if a.mode=='RGBA':
        a.thumbnail((420,420));o=H+f'j/{n}.png';a.quantize(200,method=2).save(o);return o
    a=a.convert('RGB');a.thumbnail((760,760) if n[:5]=='story' else (420,420));o=H+f'j/{n}.jpg';a.save(o,quality=86);return o
im=lambda n,c='',s='':f'<img class="{c}" style="{s}" src="file://{jp(n)}" alt="">'
ar=lambda t:f'<span class="ar" lang="ar">{t}</span>'
URL='https://mohammedalmudhafar25-png.github.io/wh-talk/lesson11-a-sandwich-in-space/?plan=student'
segno.make(URL,error='m').save('qr.svg',scale=1,border=0,dark='#1B2A6B',light=None)
def pen(w=100,seed=None):
    """one quick red pen line, never the same twice"""
    y=10+random.uniform(-1,1);d=f'M{random.uniform(0,3):.1f} {y+random.uniform(-1,2):.1f}'
    for k in range(1,5):d+=f' Q{w*(k-.5)/4:.1f} {10+random.uniform(-4,4):.1f} {w*k/4+random.uniform(-2,2):.1f} {10+random.uniform(-2,2):.1f}'
    return f'<svg class="st" viewBox="0 0 {w} 20" preserveAspectRatio="none"><path d="{d}"/></svg>'
def fix(t):
    def r(m):
        b,g=m[1],m[2]
        if not b:return f'<span class="cr"><i style="rotate:{random.uniform(-5,1):.1f}deg">{g}</i><svg class="ca" viewBox="0 0 20 12"><path d="M2 11C6 7 8 4 10 1C12 5 14 8 18 11"/></svg></span>'
        return f'<span class="wr">{b}{pen()}{f"""<i style="rotate:{random.uniform(-6,1):.1f}deg">{g}</i>""" if g else ""}</span>'
    return re.sub(r'\[(.*?)>(.*?)\]',r,t)
def page(n,title,body,cls='',foot=''):
    return f'''<section class="pg {cls}"><header><b class="no">{n}</b><span class="tt"><img src="file://{jp("tp"+str([0,4,0,4][n-1]))}" alt=""><b>{title}</b></span><img class="logo" src="file://{I}myalm-logo.png" alt="MYALM Education"></header>{body}<footer>{foot}MR. MOHAMMED YAHYA AL-MUDHAFAR<i>|</i><b>MYALM EDUCATION</b></footer></section>'''
CR='<small>Video: NASA. NASA does not endorse this lesson.</small>'
# ---------- 1 · the words
W={w[0]:(i,w) for i,w in enumerate(WD)}
G=[('On the table',['a piece of bread','tortilla','peanut butter','jelly','spread','ready','enjoy']),('Hold it!',['tape','stick','float','fly away','manage','a bunch of']),('Outside',['picnic','windy','Earth'])]
NT={'a piece of bread':'not “a bread”','tape':'some tape','stick':'past: stuck','fly away':'past: flew','spread':'past: spread','a bunch of':'with friends','tortilla':'ll = y','jelly':'UK: jam','picnic':'p is only air','Earth':'the Earth'}
POS={'verb (past: stuck)':'verb','verb (past: flew away)':'verb','verb (past: spread)':'verb','phrase (informal)':'phrase'}
rows=''
for g,l in G:
    rows+=f'<h2>{g}</h2>'
    for k in l:
        i,w=W[k];rows+=f'<div class="w">{im(f"w{i}","d",f"rotate:{random.uniform(-7,7):.1f}deg")}<p class="a"><b>{k}</b><small>{w[2]} · {POS.get(w[1],w[1])}</small></p><p class="e">{w[4].replace("’","’")}</p><p class="n">{NT.get(k,"")}</p>{ar(w[3])}</div>'
P1=page(1,'A Sandwich in Space: the words',f'<div class="in"><h1>16 words that float</h1><p class="ld">Hide the Arabic. Say the word, then the sentence. {ar("غطِّ العربي، وقل الكلمة ثم الجملة.")}</p>{rows}</div>{im("fl3","fl",  "right:-5mm;top:21mm;width:16mm;rotate:20deg")}','p1')
# ---------- 2 · the story
S=['Zaid loved space. One night, he watched a video of an astronaut. The man made a sandwich, and everything <u>floated</u> around him.',
'The next day, Zaid had a <u>picnic</u> by the river with his friends, Sara and Sami. The sun was warm, but it was very <u>windy</u>.',
'Sara put the <u>bread</u> on the table. Whoosh! The bread <u>flew away</u> and landed in the river. The ducks were very happy. “Hey! Our lunch is flying away!” said Sami.',
'“Don’t worry! I know what to do,” said Zaid. “First, we need some <u>tape</u>.” Sami laughed. “Tape? For lunch?”',
'Zaid <u>stuck</u> the plates to the table. Then he stuck the cups, the cheese, and the <u>jelly</u>. Now nothing moved.',
'“But we don’t have bread now!” said Sara. “That’s okay,” said Zaid. “We have <u>tortillas</u>!” He <u>spread</u> some jelly on a tortilla, and then he closed it.',
'The sandwich was <u>ready</u>, but Zaid didn’t want to lose it. So he stuck it to the table too, with a lot of tape.',
'“<u>Enjoy</u>!” he said. But nobody could eat it. They pulled and pulled, and the sandwich didn’t move! In the end, they ate the jelly with a spoon. “Next time,” said Sara, “let’s eat inside!”']
ph=lambda n,c,t,r:f'<figure class="{c}" style="rotate:{r}deg">{im(n)}{im(t,"tp")}</figure>'
RT=[('I’m <u>gonna</u> show you.','I’m going to show you.','سأريكم'),('It’s <u>kinda</u> fun.','It’s fun, in a way.','ممتع نوعاً ما'),('if you don’t <u>manage</u> it','if you aren’t careful with it','إذا لم تنتبه له'),('<u>a bunch of</u> Velcro','a lot of Velcro','الكثير من الفيلكرو'),('<u>up here</u>','here in space','هنا في الفضاء'),('so it doesn’t <u>go floating away</u>','so it stays in its place','حتى يبقى في مكانه')]
P2=page(2,'A Sandwich in Space: the story',f'''<div class="in"><h1>The Flying Picnic</h1><div class="s">{ph("story2","r","tp1",2)}<p>{S[0]}</p><p>{S[1]}</p><p>{S[2]}</p>{ph("story4","l","tp5",-2.4)}<p>{S[3]}</p><p>{S[4]}</p><p>{S[5]}</p>{ph("story7","r b","tp3",1.6)}<p>{S[6]}</p><p>{S[7]}</p></div>
<h2 class="rt">What he says, and what he means</h2><p class="ld">Say the first one with friends. Write the second one. {ar("الأولى للكلام، والثانية للكتابة.")}</p><div class="q">{"".join(f"<div><b>{a}</b><span>{b}</span>{ar(c)}</div>" for a,b,c in RT)}</div></div>''','p2',CR)
# ---------- 3 · steps and mistakes
ST=[('First','boil some water.','أولاً'),('Next','put some tea in the teapot and wait a few minutes.','ثم'),('After that','pour the tea into a small glass.','بعد ذلك'),('Finally','add some sugar. Not too much!','أخيراً')]
MK=[('Yesterday, I [go>went] to the river.','مع yesterday نستخدم الماضي'),('We [was>were] very hungry.','مع we نقول were'),('We didn’t [had>have] any bread.','بعد didn’t يأتي الفعل بدون ماضٍ'),('The bread [it>] flew away.','لا نكرر الفاعل'),('I needed [a>some] tape.','كلمة tape هنا لا تُعد'),('I [stucked>stuck] the plates to the table.','الماضي stuck بدون ed'),('I used tape [for>to] hold the cups.','للغرض نقول to + الفعل'),('Sara laughed, and [he>she] ate the jelly.','سارة مؤنث: she'),('I wanted to [ate>eat] the sandwich.','بعد to يأتي الفعل بدون ماضٍ'),('It was [>a] fun day.','يوم واحد: a fun day')]
P3=page(3,'A Sandwich in Space: say it and fix it',f'''<div class="in"><h1>How do you make a glass of tea?</h1><div class="tea">{im("tp0","t1")}{im("tp7","t2")}{"".join(f'<div>{im(f"how1_{i}")}<p><b>{a}{"" if 0 else ","}</b> {b} {ar(c)}</p></div>' for i,(a,b,c) in enumerate(ST))}</div>
<p class="sw"><b>Something is missing?</b> Say what you use: “We <u>don’t have</u> bread, <u>but we have</u> tortillas.” {ar("ليس عندنا … لكن عندنا …")}</p>
<h1 class="m">Zaid’s ten mistakes</h1><p class="ld">Read each sentence out loud, the right way. {ar("اقرأها بصوت عالٍ بالشكل الصحيح.")}</p><ol class="mk">{"".join(f"<li><p>{fix(a)}</p>{ar(b)}</li>" for a,b in MK)}</ol></div>{im("z3","zz")}''','p3')
# ---------- 4 · homework
ln=lambda n=1:'<div class="wl"></div>'*n
GP=['Hold your hat, or it’ll ________ away.','It’s too ________ for a picnic.','Zaid ________ the plates to the table.','In space, everything ________.','We don’t ________ bread, but we have tortillas.','They ate the jelly ________ a spoon.']
FX=['Last night, I eat rice with my family.','She didn’t went to the picnic.','I need a water.','We used a knife for cut the bread.']
P4=page(4,'A Sandwich in Space: at home',f'''<div class="in"><p class="nm">Name <span></span> Date <span class="sh"></span></p>
<h2>1. Put the words back</h2><p class="ld">One word is extra. {ar("هناك كلمة زائدة.")}</p><p class="bx">windy · fly · with · stuck · for · have · floats</p><ol class="gp">{"".join(f"<li>{re.sub('_+','<span></span>',g)}</li>" for g in GP)}</ol>
<h2>2. Fix it with a red pen</h2><ol class="gp f">{"".join(f"<li>{x}</li>" for x in FX)}</ol>
<h2>3. Write four steps</h2><p class="ld">Choose one: breakfast, an Iraqi dish, or how to wash a car. {ar("اختر واحداً، واكتب أربع خطوات.")}</p><div class="ws">{"".join(f"<div><b>{a},</b><span></span></div><div class='x'><span></span></div>" for a,_,_ in ST)}</div>
<div class="end"><div><h2>4. Say it for 30 seconds</h2><p>What do you always lose at home? How can you keep it safe?</p><p class="pt"><span><b>What</b> I always lose my…</span><span><b>Why</b> It happens because…</span><span><b>Example</b> Last week…</span><span><b>Plan</b> Now I…</span></p><p class="ld">Record your voice, listen, and send it to your teacher. </p><p class="ld one">{ar("سجّل صوتك، اسمعه، ثم أرسله إلى أستاذك.")}</p></div><figure class="qr"><img src="file://{H}qr.svg" alt="QR code of the lesson">{im("tp5","tp")}<figcaption>Open the lesson</figcaption></figure></div></div>''','p4')
CSS='''@font-face{font-family:A;font-weight:400;src:url(andika-latin-400-normal.woff2)}@font-face{font-family:A;font-weight:700;src:url(andika-latin-700-normal.woff2)}@font-face{font-family:N;font-weight:400;src:url(scheherazade-new-arabic-400-normal.woff2);size-adjust:128%;ascent-override:92%;descent-override:44%;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}@font-face{font-family:N;font-weight:700;src:url(scheherazade-new-arabic-700-normal.woff2);size-adjust:128%;ascent-override:92%;descent-override:44%;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}@font-face{font-family:K;src:url(kalam-latin-400-normal.woff2)}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}:root{--ink:#1B2A6B;--ink2:#4a5689;--red:#C8324A;--gold:#C9971C;--gi:#86620A;--rule:#CBD5E6;--l:8mm}
body{font:400 11.6pt/var(--l) A,N;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{position:relative;width:210mm;height:297mm;overflow:hidden;break-after:page;background:repeating-linear-gradient(#fff 0 calc(var(--l) - .28mm),var(--rule) calc(var(--l) - .28mm) var(--l)) 0 22.6mm/100% 256mm no-repeat,#fff}
.pg::before{content:'';position:absolute;left:31mm;top:0;bottom:0;width:.5mm;background:var(--red);opacity:.6;z-index:2}
header{position:absolute;left:0;right:0;top:0;height:22mm;background:#fff;border-bottom:.4mm solid var(--rule);z-index:3}header::after{content:'';position:absolute;left:31mm;top:0;height:22.4mm;width:.5mm;background:var(--red);opacity:.6}
.no{position:absolute;left:14mm;top:8.5mm;width:8mm;height:8mm;line-height:8mm;text-align:center;background:var(--ink);color:#fff;border-radius:1.4mm 1.8mm 1.3mm 1.7mm;font-size:12pt}
.tt{position:absolute;left:50%;top:6.5mm;transform:translateX(-50%);padding:0 9mm;height:12mm;line-height:12mm;white-space:nowrap}.tt img{position:absolute;inset:0;width:100%;height:100%;rotate:1.6deg}.tt b{position:relative;font-size:11.5pt}
.logo{position:absolute;right:13mm;top:3.5mm;height:16mm}
footer{position:absolute;left:0;right:0;bottom:0;height:18mm;padding-top:3.4mm;background:#fff;border-top:.3mm solid #c3c8d2;text-align:center;font-size:8.6pt;line-height:4.6mm;letter-spacing:.16em;color:#6b7280;z-index:3}footer i{font-style:normal;margin:0 .6em;color:#1B2A6B}footer b{color:#a67c10}footer small{display:block;letter-spacing:0;font-size:8.4pt}
.in{position:absolute;left:36mm;right:13mm;top:24mm}
h1{font-size:21pt;line-height:calc(var(--l)*2);letter-spacing:-.02em;padding-top:1mm;height:calc(var(--l)*2)}h2{font-size:14pt;line-height:var(--l);color:var(--red)}
.ar{font-family:N,A;direction:rtl;unicode-bidi:isolate;font-size:11.2pt;line-height:1;color:var(--ink2)}.ld{color:var(--ink2);font-size:10.8pt;display:flex;justify-content:space-between;align-items:baseline;white-space:nowrap}.ld .ar{font-size:10.6pt}.ld.one{justify-content:flex-end}
u{text-decoration:none;font-weight:700;color:var(--gi)}b{font-weight:700}
img.d,.s img,.tea img,.fl,.zz{mix-blend-mode:multiply}
/* words */
.p1 h2{padding-top:0;height:var(--l)}.p1 .w{position:relative;display:grid;grid-template-columns:43mm 1fr auto 35mm;column-gap:2.5mm;height:calc(var(--l)*1.5);align-items:end;line-height:5.4mm}
.p1{--k:12.8mm}.p1 .in{top:23mm;right:11mm}.w .e{letter-spacing:-.01em}.p1{background:#fff}.p1 .w{height:var(--k);border-bottom:.28mm solid var(--rule);padding-bottom:1.1mm}.p1 h1{height:13mm;line-height:13mm}.p1 .ld{line-height:6.5mm;margin-bottom:1mm}.p1 h2{height:9.6mm;line-height:9.6mm;border-bottom:.28mm solid var(--rule)}
.w .d{position:absolute;left:-25mm;bottom:.4mm;height:11.4mm;width:17mm;object-fit:contain}.w .a b{display:block;font-size:13pt;line-height:5.4mm}.w .a small{font-size:9.4pt;color:var(--ink2);line-height:4.2mm;display:block;white-space:nowrap}.w .e{font-size:11.3pt}.w .n{font:400 12pt/5mm K;color:var(--red);white-space:nowrap;rotate:-2.5deg}.w>.ar{white-space:nowrap;font-size:11.8pt;line-height:6mm;color:var(--ink);text-align:right;position:relative;top:-.7mm}
.fl{position:absolute}
/* story */
.s{font-size:11.5pt}.s p{text-indent:0}.s figure{position:relative;width:58mm}.s figure img:first-child{width:100%;display:block}.s .tp,.qr .tp{position:absolute;width:17mm;left:calc(50% - 8mm);top:-4mm;rotate:-3deg;mix-blend-mode:normal}.s .r{float:right;margin:calc(var(--l)*.35) -4mm 1mm 5mm}.s .l{float:left;margin:2mm 6mm 1mm -30mm;width:62mm}.s .b{width:56mm;clear:right}
.rt{clear:both}.q div{display:grid;grid-template-columns:1fr 1fr 40mm;height:var(--l)}.q .ar{text-align:right;line-height:var(--l)}.q b u{color:var(--ink);border-bottom:.6mm solid var(--gold)}.q b{font-weight:400}.q b u{font-weight:700}
/* steps */
.tea{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:1mm 0 2mm -26mm;position:relative;background:#fff;border:.3mm solid var(--rule);padding:3mm 4mm 0;rotate:-.5deg;height:64mm;z-index:3}.s .l{z-index:3;background:#fff}.tea .ar{padding-top:.8mm}.tea .t1,.tea .t2{position:absolute;width:24mm;height:auto;mix-blend-mode:normal;background:none}.tea .t1{left:-6mm;top:-4mm;rotate:-24deg}.tea .t2{right:-7mm;top:-3mm;rotate:30deg}.tea div img{width:100%;height:36mm;object-fit:contain;display:block;background:#fff}.tea p{line-height:5.8mm;font-size:11pt;padding:0 1mm}.tea b{color:var(--red)}.tea .ar{display:block;text-align:left;font-size:10.6pt}
.sw{line-height:var(--l)}
.mk{list-style:none;counter-reset:m}.mk li{display:grid;grid-template-columns:1fr auto;align-items:end;height:12mm;border-bottom:.28mm solid var(--rule);background:#fff;counter-increment:m;position:relative;padding:0 13mm 1mm 36mm;margin:0 -13mm 0 -36mm}.mk li::before{content:counter(m);position:absolute;left:22mm;bottom:1mm;font-weight:700;line-height:6mm;width:6mm;text-align:right}.mk p{font-size:12.6pt;line-height:6mm}.mk .ar{line-height:6mm}
.wr,.cr{position:relative;display:inline-block}.wr{margin:0 .2mm}.st{position:absolute;left:-.4mm;width:calc(100% + .8mm);top:0;height:6.4mm}.st path,.ca path{fill:none;stroke:var(--red);stroke-width:1.9;stroke-linecap:round;vector-effect:non-scaling-stroke}.wr i,.cr i{position:absolute;left:50%;top:-4.9mm;transform:translateX(-50%);font:400 14pt/6mm K;color:var(--red);white-space:nowrap}.cr{width:3mm;height:5mm}.cr i{top:-5.6mm}.ca{position:absolute;left:0;bottom:-2.4mm;width:3.4mm;height:2.4mm}
.zz{position:absolute;right:15mm;top:107mm;height:33mm}.sw{padding-right:27mm}.p3 .mk{margin-top:1mm}.p3 .ld{justify-content:flex-start;gap:6mm}
/* homework */
.nm{height:var(--l);font-weight:700}.nm span,.gp span{display:inline-block;border-bottom:.35mm solid var(--ink);width:70mm;height:5.5mm;margin:0 5mm 0 2mm;vertical-align:baseline}.nm .sh{width:34mm;margin-right:0}.gp span{width:24mm;margin:0 1mm}
.bx{font-weight:700;color:var(--gi);font-size:12.5pt;word-spacing:.12em}.gp{list-style:none;counter-reset:g}.gp li{counter-increment:g;position:relative;font-size:12pt}.gp li::before{content:'abcdef';content:counter(g,lower-alpha);position:absolute;left:-10mm;font-weight:700}
.ws div{display:flex;height:var(--l)}.ws b{width:27mm;color:var(--red)}.ws span{flex:1}
.end{display:grid;grid-template-columns:1fr 36mm;gap:7mm}.pt{font-size:11pt;display:grid;grid-template-columns:1fr 1.25fr}.pt b{color:var(--red);margin-left:.2em}.qr{position:relative;text-align:center;padding-top:8mm}.qr>img:first-child{width:30mm;background:#fff;outline:2.4mm solid #fff;display:block;margin:0 auto}.qr figcaption{line-height:9mm;font-size:10.5pt;font-weight:700;background:#fff}.qr .tp{top:-3.5mm}.end .ld{font-size:10.8pt}
'''

open('handout.html','w').write(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Lesson 11, A Sandwich in Space: student handout · MYALM Education</title><style>{CSS}</style></head><body>{P1}{P2}{P3}{P4}</body></html>')
async def pdf(src,out):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);pg=await b.new_page();await pg.goto('file://'+H+src);await pg.wait_for_timeout(700)
        print(await pg.evaluate("""[...document.querySelectorAll('.pg')].map((p,i)=>{const r=p.getBoundingClientRect(),f=p.querySelector('footer').getBoundingClientRect().top;const e=[...p.querySelectorAll('.in *')].map(x=>x.getBoundingClientRect());return [i+1,'space mm',((f-Math.max(...e.map(x=>x.bottom)))/3.7795).toFixed(1),'right',((r.right-Math.max(...e.map(x=>x.right)))/3.7795).toFixed(1)].join(' ')})"""))
        await pg.pdf(path=out,prefer_css_page_size=True,print_background=True,tagged=True);await b.close()
if __name__=='__main__':
    asyncio.run(pdf('handout.html','handout.pdf'))
