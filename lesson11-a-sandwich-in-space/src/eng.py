"""takes the tested parts of the Mixed-Up Copybook engine and fits them to this lesson"""
L=open('/tmp/rv.js').read().split('\n')
def at(p,f=0):
    for i in range(f,len(L)):
        if L[i].startswith(p):return i
    raise SystemExit('no '+p)
def ch(a,b):
    i=at(a);return '\n'.join(L[i:at(b,i+1)])
def rep(s,*prs):
    for a,b in prs:
        assert a in s,a[:80];s=s.replace(a,b)
    return s
out=[]
# grammar
g=ch('const PASTV','/* The Mixed-Up Copybook')
g=g.replace("const VB=","Object.assign(PASTV,{stick:'stuck',break:'broke',fix:'fixed',put:'put',go:'went',spread:'spread',fly:'flew',cut:'cut'});Object.assign(BASEV,{stuck:'stick',broke:'break',fixed:'fix',flew:'fly',used:'use',cooked:'cook',stayed:'stay'});delete PASTV.put;delete PASTV.cut;delete PASTV.spread;\nconst VB=",1)
i=g.index('\n];');g=g[:i]+""",
 [/\\b(i|we|they|he|she) didn'?t (to) (\\w+)/,m=>m[1]+" didn't "+m[3],'didn’t + go. No “to”.','بعد didn’t يأتي الفعل بدون to.'],
 [/\\bfor (make|cook|eat|hold|fix|buy|get|see|keep|help|find)\\b/,m=>'to '+m[1],'Why? To + verb. Not “for”.','للغرض نقول to + الفعل.'],
 [/\\ba (tape|bread|rice|water|sugar|salt|cheese|jelly|oil|tea)\\b(?! (bag|box|cup|glass|sandwich|bottle|pot))/,m=>'some '+m[1],'We don’t count it: some.','اسم غير معدود: some.'],
 [/\\bin the (friday|saturday|sunday|monday|tuesday|wednesday|thursday)\\b/,m=>'on '+m[1],'Days take “on”.','مع الأيام نقول on.'],
 [/\\bi (am )?(always |usually )?(losing|forgeting) my\\b/,m=>'I '+(m[2]||'always ')+'lose my','A habit: I always lose.','للعادة نستخدم المضارع البسيط.']"""+g[i:]
out.append(g)
s=ch('const $=','/* ---------- sound')
s=rep(s,("'mixcopy1'","'l11space'"),("'mixcopy1_m'","'l11space_m'"),("g:{},pg:{},","g:{},"),("play('V01_15')","play('V01_29')"))
out.append(s)
s=ch('/* ---------- sound','/* ink line */')
s=rep(s,("try{AU.pause()}catch(e){}","try{AU.pause()}catch(e){}try{VD.pause()}catch(e){}"),
 ("['ink_drop','ink_spread','scribble','eraser','pencil_tap','page_turn','page_wind','pen_write','stamp','book_close','phone_ring','phone_end','record_on','record_off']","['tape_stick','tape_rip','float_off','tape_three','jar_open','spread','wind_gust','bread_splash','pull_stuck','alarm_soft','hatch_open','scribble','eraser','pencil_tap','page_turn','pen_write','stamp','record_on','record_off']"),
 ("const VOL={pencil_tap:.35,page_turn:.45,page_wind:.4,ink_drop:.5,ink_spread:.4,scribble:.4,eraser:.4,pen_write:.35,stamp:.6,book_close:.6,phone_ring:.3,phone_end:.3,record_on:.6,record_off:.8}","const VOL={pencil_tap:.35,page_turn:.45,scribble:.4,eraser:.4,pen_write:.35,stamp:.6,record_on:.6,record_off:.8,tape_stick:.55,tape_rip:.45,float_off:.4,tape_three:.5,jar_open:.5,spread:.4,wind_gust:.42,bread_splash:.5,pull_stuck:.45,alarm_soft:.5,hatch_open:.4}"),
 ("MU.loop=n==='home';MU.volume=.35*S.vol","MU.loop=n!=='end';MV={home:.3,river:.16,station:.12,kitchen:.3,end:.34}[n]||.3;MU.volume=MV*S.vol"),
 ("const PRL=['V01_16','V01_17','V01_18','V01_20'],PRS=['V01_16','V01_17','V01_19','V01_20'];","const PRL=['V01_19','V01_20','V01_21'],PRS=['V01_20','V01_22','V01_20'];let MV=.3;"))
s=s.replace("function unlock(){if(ctx){","function unlock(){vunlock();if(ctx){",1)
out.append(s)
s=ch('/* ink line */',"const pic=(p,on")
out.append(s)
out.append(L[at('function toast(')])
s=ch('let L={},SC=',"const dot=(p,html")
s=rep(s,("SC=name;L={};if(name!=='home'&&name!=='end')music(null);","SC=name;L={};document.body.dataset.sc=name;if(name!=='home'&&name!=='end')music(null);"))
out.append(s)
out.append(ch('const nextBtn=','/* ---------- home'))
out.append("G.cls=()=>{stop();$('.pv')?.remove()};")
s=ch('/* who plays? */','/* ---------- a game')
s=rep(s,("fx('page_wind')","fx('float_off')")) if "fx('page_wind')" in s else s
s=s.replace('Open the copybook','Open the kitchen')
out.append(s)
out.append("G.say=b=>{if(b.classList.contains('on'))return stop();play(b.dataset.id,{btn:b})};")
s=ch('/* ---------- speech: checks','/* ---------- the last page')
s=rep(s,("play('V01_25')","play('V01_27')"),("indexedDB.open('mixcopy1',1)","indexedDB.open('l11space',1)"),
 ("const EQ=[","const EQ=[['ate','eight','8'],['jar','jars'],['bed','bad'],['pears','pairs','pair'],['bears','bares'],['cap','cab'],['velcro','velcrow'],['mom','mum'],[\"mom's\",\"mum's\"],['stuck','stucked'],['tortilla','tortillas'],['okay','ok'],"),
 (".map(w=>NUMW[w]||w).join(' ')",".map(w=>NUMW[w]||{gonna:'going to',kinda:'kind of',wanna:'want to',alright:'all right'}[w]||w).join(' ')"))
i=s.index('function align(');j=s.index('\n',i)
s=s[:i]+"""/* one shown word can be two spoken words (gonna = going to): a shown word is right when all its parts were heard */
function align(t,s){const D=t.split(' '),A=[],W=[];D.forEach((w,k)=>norm(w).split(' ').map(wk).filter(Boolean).forEach(x=>{A.push(x);W.push(k)}));const B=norm(s).split(' ').map(wk),m=A.length,n=B.length,d=Array.from({length:m+1},()=>new Array(n+1).fill(0));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=wm(A[i],B[j])?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1]);const o=new Array(m).fill(false);let i=0,j=0;while(i<m&&j<n){if(wm(A[i],B[j])){o[i++]=true;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}return{ok:D.map((_,k)=>W.every((w,q)=>w!==k||o[q])),score:o.filter(Boolean).length/Math.max(1,m)}}"""+s[j:]
out.append(s)
s=ch('/* ---------- pencil case','/* ================= Teacher mode')
s=rep(s,('Pencil case','Toolbox'),("play('V01_16')","play('V01_20')"),("play('V01_19')","play('V01_21')"),("MU.volume=.35*S.vol","MU.volume=MV*S.vol"),('aria-label="Pencil case"','aria-label="Toolbox"') if 'aria-label="Pencil case"' in s and False else ('Your recordings will be here.','Your recordings will be here.'))
out.append(s)
s=ch('/* ---------- the class: names','/* class list */')
s=rep(s,("mixcopy1","l11space"),("ink_drop","tape_stick"),("play('V01_18')","play('V01_20')"),("fx('page_turn');tturn()","fx('page_turn');tturn()"),
 ("!(GI===8)","GI<7"),
 ("try{const s=ctx.createMediaElementSource(AU);BG=ctx.createGain();","try{const s=ctx.createMediaElementSource(AU),s2=ctx.createMediaElementSource(VD);BG=ctx.createGain();s2.connect(BG);"))
out.append(s)
s=ch('/* class list */','/* ---------- class tools')
out.append(rep(s,("fx('page_wind')","fx('float_off')")))
s=ch('/* ---------- class tools','const SHOWT=[')
s=rep(s,("fx('ink_drop')","fx('tape_stick')"))
out.append(s)
open('eng.js','w').write('\n'.join(out))
import re
print(sorted(set(re.findall(r"IMG\('([^']*)'",'\n'.join(out)))),len('\n'.join(out)))
for w in ['PORD','PG[','G8','TOP','Dot','ink_','mixcopy','page_wind','Copybook','copybook','dot_']:
    for l in '\n'.join(out).split('\n'):
        if w in l:print(w,'|',l[:160])
