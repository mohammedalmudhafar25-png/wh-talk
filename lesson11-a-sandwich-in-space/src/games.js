/* ---------- this lesson's pieces: Zaid, tape, the window ---------- */
const ZM={wave:0,joy:1,listen:2,think:2,oops:3,pull:4,clap:5};
const dot=(p,html='',btn='')=>{const a=$('#act');if(!a)return;a.className=(btn.match(/<button/g)||[]).length>1?'w2':'';a.innerHTML=`<img class="dot hop" alt="" src="${IMG('z'+ZM[p])}"><div class="bub">${html}</div>${btn}`};
const tape=(c='')=>`<img class="tp ${c}" alt="" src="${IMG('tp'+rnd(8))}">`;
const stick=(el,c='')=>{el.insertAdjacentHTML('beforeend',tape(c));fx('tape_stick')};
const flyOff=el=>{el.classList.add('fly');fx('float_off')};
const im=(n,alt='')=>`<img class="mu" alt="${esc(alt)}" src="${IMG(n)}">`;
const sb=(id,t='')=>`<button class="pb sm" data-a="say" data-id="${id}" aria-label="Listen">${ic('play')}</button>${t}`;
const pl3=(n,a,b)=>n===1?a:b;

/* the video: one player for the whole lesson, so phones only need one tap to allow its sound */
const VD=document.createElement('video');VD.playsInline=true;VD.setAttribute('playsinline','');VD.setAttribute('webkit-playsinline','');VD.preload='auto';VD.disablePictureInPicture=true;VD.src=VURL();let VU=0;
/* online: keep the whole clip in memory, so every jump to a moment is instant */
if(!EMB)fetch(VURL()).then(r=>r.ok?r.blob():0).then(b=>{if(!b)return;const u=URL.createObjectURL(b.type.startsWith('video')?b:new Blob([b],{type:'video/mp4'})),f=()=>{if(VD.dataset.on)return setTimeout(f,400);const t=VD.currentTime;VD.src=u;if(t)VD.currentTime=t};f()}).catch(()=>{});
function vunlock(){if(VU)return;VU=1;try{if(VD.paused){VD.muted=true;const p=VD.play();p&&p.then(()=>{if(!VD.dataset.on)VD.pause()}).catch(()=>{VU=0})}}catch(e){}}
function vid(a,b,{mute=false,rate=1,onT=null}={}){stop();return new Promise(r=>{let e=false;const end=ok=>{if(e)return;e=true;clearInterval(iv);delete VD.dataset.on;if(curRes===f)curRes=null;try{VD.pause()}catch(x){}$('.win')?.classList.remove('vrun');r(ok)},f=ok=>end(ok);curRes=f;VD.dataset.on=1;
 VD.muted=mute;VD.volume=S.vol;VD.playbackRate=rate;VD.preservesPitch=VD.webkitPreservesPitch=true;$('.win')?.classList.add('vrun');
 const iv=setInterval(()=>{if(curRes!==f)return;const t=VD.currentTime;onT&&onT(t);const w=$('.win .vb i');if(w)w.style.width=Math.max(0,Math.min(100,100*(t-a)/(b-a)))+'%';if(t>=b||VD.ended)end(true)},40);
 try{VD.currentTime=a}catch(x){}const p=VD.play();p&&p.catch(()=>end(false))})}
const win=(open=true,btn='wp')=>`<figure class="vf"><div class="win ${open?'':'shut'}"><div class="gl"><div class="hatch">${im('z2')}<b>The window is closed.</b></div></div><img class="fr" alt="" src="${IMG('window')}"><button class="wpb" data-a="${btn}" aria-label="Play the video">${ic('play')}</button><div class="vb"><i></i></div></div><figcaption>${CREDIT}</figcaption></figure>`;
const mountV=(at)=>{const g=$('.win .gl');g.prepend(VD);if(at!==undefined)try{VD.currentTime=at}catch(e){}};
const shut=v=>{const w=$('.win');if(w&&w.classList.contains('shut')!==v){w.classList.toggle('shut',v);fx('hatch_open')}};

/* things that float behind the pages */
(()=>{const d=document.createElement('div');d.id='fl';d.setAttribute('aria-hidden','true');d.innerHTML=[[2,95,24,46],[3,96,60,58],[1,90,84,52],[7,1,76,60],[5,1,34,66]].map(([n,x,y,t],i)=>`<img alt="" src="${IMG('fl'+n)}" style="left:${x}%;top:${y}%;--t:${t}s;--d:-${i*9}s">`).join('');document.body.prepend(d)})();

/* ---------- home ---------- */
G.home=()=>home();
const g_=i=>CLS?TG[i]:i===7?{...HOMEG}:{...GM[i],m:'s'+i,h:'V01_'+GM[i].h};
const NG=()=>CLS?8:7;
function home(){
 const done=Object.keys(S.g).length,row=i=>{const g=g_(i),b=S.g[i];return `<button class="row ${b?'dn':''}" data-a="game" data-i="${i}"><span class="rp">${im(g.m)}${b?tape('t'+i%3):''}</span><span><b>${g.n}</b><span class="k">${g.k}</span></span><span class="dots"></span>${b?`${CLS?'':`<span class="sc">${b.best} / ${b.of}</span>`}<img class="stp" alt="Finished" src="${IMG('st'+(i>6?3:STP[i]))}">`:''}</button>`};
 const last=[7];
 screen('home',`<section class="hero"><img alt="Zaid floats in space beside a picnic table and holds a roll of tape" src="${IMG('home_space')}"><div class="ht">${swHTML()}<h1><span>A Sandwich</span><span>in Space</span></h1><p><span class="lv">Lesson 11, A1 to A2.</span> In space, everything floats away. Keep your English in its place.${arb('في الفضاء كل شيء يطفو. ثبّت إنجليزيتك في مكانها.')}</p><div class="cl"><button class="btn" data-a="start">${done?'Go on':'Start'}${ic('next')}</button><button class="btn l" data-a="words">The words</button></div></div></section>
 <div class="cont c3">${SECS.map(([t,a,l])=>`<section class="sec"><h2>${t} <small class="ar">${a}</small></h2>${l.map(row).join('')}</section>`).join('')}<section class="sec wide"><h2>${CLS?'The big game <small class="ar">اللعبة الكبيرة</small>':'At home <small class="ar">في البيت</small>'}</h2>${last.map(row).join('')}${CLS?`<p class="cl" style="margin-top:14px"><button class="btn l s" data-a="guide">Print the class guide</button><button class="btn l s" data-a="hand">The student handout</button><button class="btn l s" data-a="pfood">Print the paper food</button><button class="btn l s" data-a="ptorn">Print the torn messages</button><button class="btn l s" data-a="psteps">Print the step pictures</button></p>`:`<p class="cl" style="margin-top:14px"><button class="btn l s" data-a="hand">My handout (PDF)</button><span class="ar">أوراق الدرس: الكلمات والقصة والواجب</span></p>`}</section></div>
 ${done?`<p style="margin-top:16px" class="cl"><button class="btn l" data-a="last">Open the last page</button><span>${[0,1,2,3,4,5,6].filter(i=>S.g[i]).length} of 7 parts are taped down.</span></p>`:''}
 <footer class="foot">MR. MOHAMMED YAHYA AL-MUDHAFAR | <b>MYALM EDUCATION</b></footer>`);
 if(HAS.t)music('home');
 L.start=async()=>{fx('hatch_open');HAS.t=1;music('home');const o=CLS?[0,1,2,3,4,5,6,7]:[0,1,2,3,4,5,6],nx=o.find(i=>!S.g[i]),n=NAV;if(CLS)return classUp(nx??7);$('[data-a=start]').disabled=true;if(!done){await play('V01_0');if(!live(n))return}modes(nx??0)}
}
/* ---------- the words ---------- */
G.words=()=>{HAS.t=1;fx('jar_open');screen('words',`<div class="gh"><h2>The words</h2><div class="in"><span>Tap a word to hear it in a sentence.</span>${arb('اضغط على الكلمة لتسمعها في جملة.')}</div></div><div class="wg">${WD.map((w,i)=>`<button class="wc" data-a="wd" data-i="${i}">${im('w'+i)}<b>${esc(w[0])}</b><small>${esc(w[1])} · ${esc(w[2])}</small>${arb(w[3])}</button>`).join('')}</div><div id="act"></div>`);
 dot('wave','<b>16 words from the video and the story.</b>'+arb('١٦ كلمة من الفيديو والقصة.'),`<button class="btn" data-a="home">Back</button>`);
 L.wd=async b=>{const i=+b.dataset.i,n=NAV;$$('.wc').forEach(x=>x.classList.toggle('on',x===b));if(!$('.tp',b))stick(b,'c');dot('listen',`<b>${esc(WD[i][4])}</b>`,`<button class="lk" data-a="ws">Again</button><button class="btn" data-a="home">Back</button>`);const go=async()=>{if(await play('V17_'+2*i)&&live(n)){await sleep(200);live(n)&&await play('V17_'+(2*i+1))}};L.ws=go;go()}};

/* ---------- one part of the lesson ---------- */
let R=null,FULL=true;
G.game=b=>{HAS.t=1;fx('page_turn');cover(+b.dataset.i)};
async function cover(i){GI=i;const g=g_(i),big=CLS&&i===7;screen('cover',`<div class="cov"><span class="cp">${im(big?'class_kitchen':i===7?'page':g.m)}</span><h2>${g.n}</h2><p>${g.i}</p>${arb(g.ar)}${big?`<div class="cl" style="justify-content:center"><button class="btn l" data-a="gs">Short, 10 minutes</button><button class="btn" data-a="gf">Full, 20 minutes</button></div><button class="lk" data-a="pfood">Print the paper food first</button>`:`<button class="btn" data-a="go">${CLS?'Play':'Start'}${ic('next')}</button>`}</div>`);$('.cov').classList.toggle('bigc',big);
 L.gs=()=>{FULL=false;L.go()};L.gf=()=>{FULL=true;L.go()};L.go=()=>{fx('page_turn');begin(i)};const n=NAV;await sleep(350);if(live(n)&&g.h)play(g.h)}
function begin(i){GI=i;const it=(CLS?PICKT:PICK)[i]();R={g:i,it,full:FULL,i:-1,ok:0,st:0,miss:[],res:[]};
 screen('game',`<div class="gh"><h2>${g_(i).n}</h2><button class="tb" data-a="ins" aria-label="Hear the instruction">${ic('speaker')}</button><div class="drops">${it.map(x=>`<i class="${x.free?'f':''}"></i>`).join('')}</div><div class="in"><span>${g_(i).i}</span>${S.ar?`<span class="ar">${g_(i).ar}</span>`:''}</div></div><div id="stage"></div><div id="act"></div>`);step()}
G.ins=()=>{const h=g_(R.g).h;if(h)play(h)};
function dots(){$$('.drops i').forEach((d,j)=>{const f=R.it[j].free?'f ':'';d.className=f+(j<R.i?(R.res[j]?'ok':'half'):j===R.i?'now':'')})}
function step(){if(!R)return;stop();tclock.off();capStop(true);L={};R.i++;R.f=true;R.dn=false;if(R.i>=R.it.length)return finish();dots();NAV++;tagUp();document.body.classList.remove('hot');$('#stage').className='g'+R.g;L.next=()=>{if(!R.dn){R.res[R.i]=false;if(!R.it[R.i].free)passTurn(false)}fx('tape_rip');step()};bar();music(R.it[R.i].amb||null);(CLS?SHOWT:SHOW)[R.g](R.it[R.i],NAV)}
/* finish one item. miss = [line, text] to practise again if it was hard */
function good(miss,pts=1){if(R.dn)return;R.dn=true;$('#stage').classList.add('dn');R.res[R.i]=R.f;if(R.it[R.i].free){R.res[R.i]=true;dots();return}if(R.f){R.ok++;R.st++;addPt(pts)}else{R.st=0;if(miss){R.miss.push(miss);S.miss=[miss,...S.miss.filter(m=>m[0]!==miss[0])].slice(0,24)}}if(R.f&&miss)S.miss=S.miss.filter(m=>m[0]!==miss[0]);save();const d=$$('.drops i')[R.i];d&&(d.className=R.f?'ok':'half')}
async function praise(speak){const l=speak?PRS:PRL;if(R.st===3){fx('tape_three');await sleep(700);return play('V01_28')}return play(l[rnd(l.length)])}
function passNext(){if(players().length){const f=L.next;L.next=async()=>{passTurn(false);f()}}}
function finish(){const i=R.g;if(CLS)return finT(i);const of=R.it.filter(x=>!x.free).length,b=S.g[i];S.g[i]={best:Math.max(b?b.best:0,R.ok),of};save();const nx=GM.findIndex((_,k)=>!S.g[k]),pl=players(),top=R.ok>=of*.8,st=i>6?3:STP[i];
 screen('fin',`<div class="cov" style="align-items:stretch"><div class="fin"><img class="stamp" alt="" src="${IMG('st'+st)}"><div style="width:100%"><h2>${top?'Nothing floated away!':R.ok>=of*.5?'Good work!':'Good start!'}</h2><p style="font-size:1.25rem;margin:4px 0 12px"><b>${R.ok} of ${of}</b> ${i===6?'long answers.':'right the first time.'}</p>${pl.length?`<ul class="ls" style="margin-bottom:12px">${pl.map((p,k)=>[p,S.pts[k]||0]).sort((a,b)=>b[1]-a[1]).map(([p,s])=>`<li>${esc(p)}<span class="g">${s}</span></li>`).join('')}</ul>`:''}${R.miss.length?`<h3>Hear these again</h3>${missList(R.miss)}`:''}<div class="cl" style="margin-top:16px">${nx>=0?`<button class="btn" data-a="nx">${g_(nx).n}${ic('next')}</button>`:`<button class="btn" data-a="last">The last page${ic('next')}</button>`}<button class="btn l" data-a="ag">${ic('again')}Again</button><button class="lk" data-a="home">All parts</button></div></div></div></div>`);
 L.nx=()=>{fx('page_turn');cover(nx)};L.ag=()=>begin(i);setTimeout(()=>fx('stamp'),420)}
function finT(i){S.g[i]={best:1,of:1};save();const nx=[0,1,2,3,4,5,6,7].find(k=>!S.g[k]),rk=Array.from({length:S.ng},(_,k)=>[TN(k),S.pts[k]||0]).sort((a,b)=>b[1]-a[1]),n0=NAV;screen('fin',`<div class="cov" style="align-items:stretch"><div class="fin"><img class="stamp" alt="" src="${IMG('st'+(i>6?3:STP[i]))}"><div style="width:100%"><h2 id="wn">${esc(rk[0][1]===rk[1][1]?'A tie!':rk[0][0]+(i===7?' is the best kitchen in space!':' is first!'))}</h2><ul class="ls big2">${rk.map(([p,s])=>`<li>${esc(p)}<span class="g">${s}</span></li>`).join('')}</ul><div class="cl" style="margin-top:16px">${nx!==undefined?`<button class="btn" data-a="nx">${g_(nx).n}${ic('next')}</button>`:`<button class="btn" data-a="last">The last page${ic('next')}</button>`}<button class="btn l" data-a="ag">${ic('again')}Again</button><button class="lk" data-a="home">All parts</button></div></div></div></div>`);if(nx!==undefined)L.nx=()=>{fx('page_turn');cover(nx)};L.ag=()=>begin(i);const n=NAV;
 (async()=>{if(i===7){const w=$('#wn'),t=w.textContent;w.textContent='And the best kitchen in space is…';await play('V02_13');if(!live(n))return;await sleep(700);if(!live(n))return;w.textContent=t;fx('tape_three')}else await sleep(420);fx('stamp');if(i===7){await sleep(600);live(n)&&play('V02_14')}})();bar()}
const missList=m=>`<ul class="ls">${m.slice(0,6).map(([id,t])=>`<li>${sb(id)}<span>${esc(t)}</span></li>`).join('')}</ul>`;

/* answers: the right one is taped to the page, a wrong one floats away */
const opts=(l,abc=true)=>`<ol class="opts ${abc?'':'na'}">${l.map((o,i)=>`<li><button class="op" data-a="op" data-i="${i}">${abc?`<i>${'abcd'[i]}</i>`:''}<span>${esc(o)}</span></button></li>`).join('')}</ol>`;
function ask(list,right,o={}){return new Promise(res=>{L.op=b=>{if(list[+b.dataset.i]===right){$$('.op').forEach(x=>x.classList.add('off'));b.classList.add('ok');stick(b);res(true)}else{R.f=false;flyOff(b);dot('oops','<b>Not this one.</b>'+arb('ليست هذه.'),skip);if(!o.quiet)play(rnd(2)?'V01_23':'V01_24')}}})}

/* say it: shows which words were clear. res(true) when it is good enough or the student moves on */
const sayBox=t=>`<div class="say"><p class="sl">${esc(t)}</p>${micBox()}</div>`;
const shown=(t,al)=>t.split(' ').map((w,k)=>al.ok[k]?esc(w):`<span class="bad">${esc(w)}</span>`).join(' ');
function sayIt({key,text,hear,ex,th=.62,n,ok,max=12000}){let tries=0;L.re=hear;
 L.mic=()=>talk({key,label:text,max},c=>{if(!live(n))return;
  if(c.none){dot('think','<b>Is it the same?</b> Listen to both.'+arb('هل هي نفسها؟ اسمع الاثنين.'),`<button class="btn l s" data-a="ag1">${ic('again')}Again</button>`+nextBtn());compare(c,null);addEx(ex);L.ag1=()=>{$('.mic .cmp').innerHTML='';hear()};return}
  const al=align(text,c.text);$('.sl').innerHTML=shown(text,al);compare(c,null);addEx(ex);
  if(al.score>=th){fx('tape_stick');ok&&ok();dot('clap',al.score>.95?'<b>Every word was clear.</b>'+arb('كل الكلمات واضحة.'):'<b>Good!</b> Say the red words once more.'+arb('جيد! كرّر الكلمات الحمراء مرة أخرى.'),`<button class="btn l s" data-a="ag1">${ic('again')}Again</button>`+nextBtn());play(PRS[rnd(2)])}
  else{tries++;dot('think','<b>Almost.</b> Look at the red words.'+arb('قريب جداً. انظر إلى الكلمات الحمراء.'),`<button class="btn l s" data-a="re">Hear it</button>`+nextBtn(tries>1?'Next':'Next'));play(tries>1?'V01_18':'V01_24')}
  L.ag1=()=>{$('.mic .cmp').innerHTML='';L.mic()}})}
const addEx=ex=>{const e=$('.mic .cmp');if(!e||!ex)return;e.insertAdjacentHTML('beforeend',`<span><button class="pb sm" data-a="exm" aria-label="${esc(ex[1])}">${ic('play')}</button>${esc(ex[1])}</span>`);L.exm=b=>b.classList.contains('on')?stop():play(ex[0],{btn:b,raw:!!ex[2]})};

const PICK=[
 ()=>[{k:'guess',amb:'station'},{k:'tap'},...VQ.map((_,i)=>({k:'q',i,amb:'station'})),{k:'read',free:1}],
 ()=>RT.map((_,i)=>({i})),
 ()=>[{k:'story',free:1,amb:'river'},...TF.map((_,i)=>({k:'tf',i}))],
 ()=>shuf(PR.map((_,i)=>({i,k:rnd(2)}))),
 ()=>HW.map((_,i)=>({i})),
 ()=>MS.map((_,i)=>({i})),
 ()=>YT.map((_,i)=>({i})),
 ()=>{const m=S.miss.filter(x=>typeof T[x[0]]==='string').map(x=>x[0]),r=shuf([...MS.map((_,i)=>'V14_'+i),...WD.map((_,i)=>'V17_'+(2*i+1))]).filter(x=>!m.includes(x));return [...m,...r].slice(0,8).map(id=>({id}))}
];
/* the story reader, used by both modes */
function reader(n,after){let p=0,on=true,one=0;const draw=()=>{const s=ST[p];$('#stage').innerHTML=`<div class="rd"><div class="ph">${im('story'+p)}</div><div class="side"><div class="pn">${ST.map((_,i)=>`<button data-a="pp" data-p="${i}" class="${i===p?'on':''}" aria-label="Part ${i+1}">${i+1}</button>`).join('')}</div><p class="tx">${s.map((t,i)=>`<span data-s="${i}">${tipw(t)}</span>`).join(' ')}</p><div class="tipx" aria-live="polite"></div></div></div>`;$('.ph').insertAdjacentHTML('beforeend',tape('l')+tape('r'))};
 const run=async(i,keep=true)=>{const my=++one;p=i;draw();const id='story_'+p,tm=TMS[id+'_'+S.acc];let c=-1,ok=await play(id,{onT:t=>{const k=tm.findIndex(([a,b])=>t>=a-.05&&t<b);if(k>=0&&k!==c){c=k;$$('.tx span[data-s]').forEach(e=>e.classList.toggle('on',+e.dataset.s===k));const f=SFXS.find(x=>x[0]===p&&x[1]===k);f&&fx(f[2])}}});
  if(!live(n)||my!==one)return;$$('.tx .on').forEach(e=>e.classList.remove('on'));if(!ok)return;if(p<7&&keep){await sleep(500/S.rate);if(live(n)&&my===one)run(p+1)}else if(p===7){one++;after&&after(true)}};
 L.pp=b=>run(+b.dataset.p);L.rep=()=>run(p,false);L.w=b=>{const w=+b.dataset.w;one++;if(w<0)return;$('.tipx').innerHTML=`<b>${esc(WD[w][0])}</b> <small>${esc(WD[w][2])}</small> ${S.ar?`<span class="ar">${WD[w][3]}</span>`:''}`;play('V17_'+2*w)};L.pa=()=>{if(curRes){one++;stop();return false}run(p);return true};return{run,draw,get p(){return p}}}
const tipw=t=>{let h=esc(t);for(const k of Object.keys(TIPW).sort((a,b)=>b.length-a.length)){if(TIPW[k]<0)continue;const r=new RegExp('\\b'+k+'\\b');if(r.test(h)&&!new RegExp('>[^<]*\\b'+k+'\\b[^<]*</button>').test(h)){h=h.replace(r,m=>`<button class="tw" data-a="w" data-w="${TIPW[k]}">${m}</button>`);break}}return h};

const SHOW=[
/* 1 · In the Window */
async(q,n)=>{const stg=$('#stage');stg.innerHTML=`<div class="vw">${win(q.k!=='q')}<div class="side" id="rt"></div></div>`;mountV(q.k==='guess'?.4:undefined);const rt=$('#rt');
 if(q.k==='guess'){const l=shuf(GUESS);rt.innerHTML=`<div class="qn">What is he making?</div>${opts(l)}`;const go=()=>vid(0,VEND,{mute:true});L.wp=go;
  dot('listen','<b>No sound yet.</b> Watch and guess.'+arb('بدون صوت الآن. شاهد وخمّن.'),skip);
  ask(l,GUESS[0]).then(async()=>{good();dot('joy','<b>Yes, a sandwich!</b> Now let’s hear him.'+arb('نعم، ساندويتش! الآن نسمعه.'),nextBtn());await praise()});
  await sleep(250);if(live(n)&&await play('V01_2')&&live(n)&&!R.dn)go();return}
 if(q.k==='tap'){let got=new Set(),seen=0;const o=shuf(TAP.map((_,i)=>i));rt.innerHTML=`<div class="qn">Tap each word when you hear it.</div><div class="chs">${o.map(i=>`<button class="chp" data-a="tp" data-i="${i}">${esc(TAP[i][0])}</button>`).join('')}</div>`;
  const go=async()=>{seen++;dot('listen','<b>Listen…</b> Tap the word at the same moment.'+arb('اسمع، واضغط على الكلمة في نفس اللحظة.'),skip);const ok=await vid(0,VEND);if(!live(n)||!ok||R.dn)return;if(got.size===8)return;
   if(seen<2)dot('think',`<b>${got.size} of 8.</b> Watch again for the other words.`+arb('شاهد مرة أخرى لباقي الكلمات.'),`<button class="lk" data-a="next">Skip</button><button class="btn" data-a="wp">${ic('again')}Again</button>`);
   else{R.f=got.size>=6;$$('.chp').forEach(c=>c.classList.contains('ok')||c.classList.add('sh'));good();dot('think',`<b>${got.size} of 8.</b> The others are on the page now.`+arb('باقي الكلمات على الصفحة الآن.'),nextBtn())}};
  L.wp=()=>{if(!R.dn)go()};L.tp=b=>{const w=TAP[+b.dataset.i],t=VD.currentTime;if(b.classList.contains('ok'))return;if(!VD.dataset.on){dot('think','<b>Play the video first.</b>'+arb('شغّل الفيديو أولاً.'),`<button class="btn" data-a="wp">${ic('play')}Play</button>`);return}
   if(w.slice(1).some(x=>t>x-.25&&t<x+2.6)){b.classList.add('ok');stick(b);got.add(w[0]);if(got.size===8){R.f=seen<3;good();dot('joy','<b>All eight!</b> You heard every word.'+arb('ثمانية من ثمانية!'),nextBtn());setTimeout(()=>{if(live(n)){stop();praise()}},1400)}}else{b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');fx('scribble')}};
  await sleep(250);if(live(n)&&await play('V01_3')&&live(n))go();else if(live(n))dot('wave','<b>Ready?</b>',`<button class="btn" data-a="wp">${ic('play')}Play</button>`);return}
 if(q.k==='read'){rt.innerHTML=`<div class="qn">Now with the words</div><div class="cpx">${CAPS.map(([a,b,t],i)=>`<button data-a="cp" data-i="${i}">${esc(t).replace(/(gonna|kinda|a bunch of)/g,'<em>$1</em>')}</button>`).join('')}</div>`;const hi=t=>{const k=CAPS.findIndex(c=>t>=c[0]&&t<c[1]);$$('.cpx button').forEach((b,i)=>{const o=i===k;if(o&&!b.classList.contains('on')){const p=$('.cpx');p.scrollTo({top:b.offsetTop-p.clientHeight/2+b.clientHeight/2,behavior:'smooth'})}b.classList.toggle('on',o)})};
  L.wp=()=>vid(0,VEND,{onT:hi});L.cp=b=>{const c=CAPS[+b.dataset.i];vid(Math.max(0,c[0]-.05),c[1]+.05,{onT:hi})};good();dot('wave','<b>Tap a line to hear it again.</b>'+arb('اضغط على أي سطر لتسمعه مرة أخرى.'),nextBtn('Finish'));await sleep(400);live(n)&&L.wp();return}
 const [right,bad,a,b,ar]=VQ[q.i],l=shuf([right,...bad]);rt.innerHTML=`<div class="qn">${esc(QV[q.i])} ${sb('V03_'+q.i)}</div>${opts(l)}`;dot('think','<b>The window is closed.</b> What do you remember?'+arb('النافذة مغلقة. ماذا تتذكر؟'),skip);L.hear=()=>play('V03_'+q.i);
 ask(l,right).then(async()=>{good(['V03_'+q.i,QV[q.i]]);passNext();dot('joy','<b>Look, here it is.</b>'+arb('انظر، هذا هو الدليل.'),nextBtn());$('.op.ok span').insertAdjacentHTML('beforeend',arb(ar));await sleep(500);if(!live(n))return;L.wp=()=>vid(a,b);shut(false);await sleep(650);if(live(n)&&await vid(a,b)&&live(n)&&R.st===3)praise()});
 await sleep(300);if(live(n)){if(q.i===0){await play('V01_4');if(!live(n))return}play('V03_'+q.i)}},
/* 2 · Real Talk */
async(q,n)=>{const [a,b,line,key,mean,bad,say,tip,ar]=RT[q.i],l=shuf([mean,...bad]);let slow=false;$('#stage').innerHTML=`<div class="vw">${win()}<div class="side" id="rt"><p class="ln hid">${esc(line).replace(esc(key),`<em>${esc(key)}</em>`)}</p><div class="qn">What does he mean?</div>${opts(l)}</div></div>`;mountV(a);
 const go=(r=1)=>vid(a,b,{rate:r});L.wp=()=>go();L.hear=()=>go();L.sl=()=>go(.7);L.see=()=>{$('.ln').classList.remove('hid');$('[data-a=see]')?.remove()};
 const base=()=>dot('listen','<b>Listen to the real line.</b>'+arb('اسمع الجملة الحقيقية.'),`<button class="lk" data-a="see">See the words</button><button class="btn l s" data-a="sl">${ic('snail')}Slow</button>`);base();
 ask(l,mean).then(async()=>{good(['V04_'+q.i,T['V04_'+q.i]]);passNext();const ok=R.f;$('#rt').innerHTML=`<p class="ln">${esc(line).replace(esc(key),`<em>${esc(key)}</em>`)}</p><p class="mn">= ${esc(mean)} ${sb('V04_'+q.i)}</p>${arb(ar)}<p class="tipl">${esc(tip)}</p>${sayBox(say)}`;
  const foot=()=>dot('wave','<b>Now say it just like him.</b>'+arb('الآن قلها مثله تماماً.'),`<button class="btn l s" data-a="re">Hear him</button>`+nextBtn());foot();
  sayIt({key:'real_'+q.i,text:say,hear:()=>go(),ex:['real_'+q.i,'Him',1],n});mic(false);if(R.st===3)await praise();if(live(n)&&await play('V04_'+q.i)&&live(n)){await sleep(200);if(live(n)&&await play('V01_6')&&live(n))await go()}live(n)&&mic(true)});
 await sleep(350);if(live(n))await go()},
/* 3 · The Flying Picnic */
async(q,n)=>{if(q.k==='story'){const end=()=>{if(R.dn)return;good();dot('joy','<b>Did you like it?</b> Now find the proof.'+arb('هل أعجبتك؟ الآن ابحث عن الدليل.'),`<button class="btn l s" data-a="ag1">${ic('again')}Again</button>`+nextBtn('Questions'))},r=reader(n,end);L.ag1=()=>{R.dn=false;r.run(0);foot()};
  const foot=()=>dot('listen','<b>Listen and read.</b> Tap a gold word for help.'+arb('اسمع واقرأ. اضغط على الكلمة الذهبية للمساعدة.'),`<button class="btn l s" data-a="ps">${ic('pause')}Pause</button><button class="lk" data-a="qs">Questions</button>`);L.ps=b=>{const on=L.pa();b.innerHTML=on?ic('pause')+'Pause':ic('play')+'Play'};L.qs=()=>{good();L.next()};r.draw();foot();await sleep(300);if(live(n))r.run(0);return}
 const [an,pf,why,ar]=TFX[q.i],id='V09_'+q.i;$('#stage').innerHTML=`<div class="tf"><div class="note">${tape('tl')}${tape('tr')}<p>${esc(TF[q.i][0])}</p>${sb(id)}</div><div class="tb3">${[['T','True','صح'],['F','False','خطأ'],['N','Not given','غير مذكور']].map(([v,t,a])=>`<button class="tfb" data-a="tv" data-v="${v}">${t}<span class="ar">${a}</span></button>`).join('')}</div><div id="bx" class="side"></div></div>`;
 dot('think','<b>True, false, or not given?</b>'+arb('صح أم خطأ أم غير مذكور؟'),`<button class="lk" data-a="st">The story</button>`+skip);L.hear=()=>play(id);
 L.st=()=>{stop();const d=document.createElement('div');d.className='pv';d.innerHTML=`<div class="stx"><h2>The Flying Picnic</h2>${ST.map(s=>`<p>${s.map(esc).join(' ')}</p>`).join('')}<button class="btn s" data-a="cls">Close</button></div>`;document.body.appendChild(d);d.onclick=e=>{if(e.target===d)G.cls()}};
 L.tv=async b=>{if(b.dataset.v!==an){R.f=false;flyOff(b);dot('oops','<b>Not this one.</b> Think about the story.'+arb('ليست هذه. فكّر بالقصة.'),`<button class="lk" data-a="st">The story</button>`+skip);play(rnd(2)?'V01_23':'V01_24');return}
  $$('.tfb').forEach(x=>{x.classList.add('off');x!==b&&!x.classList.contains('fly')&&x.classList.add('dim')});b.classList.add('ok');stick(b);const end=async()=>{good([id,TF[q.i][0]]);passNext();dot('joy',`<b>${esc(why)}</b>${arb(ar)}`,nextBtn());await praise()};
  if(an==='N')return end();const l=[pf,...shuf(TFO.filter(x=>x!==pf)).slice(0,2)].sort((x,y)=>ST.flat().indexOf(x)-ST.flat().indexOf(y));$('#bx').innerHTML=opts(l,false);dot('think','<b>Show me where the story says it.</b>'+arb('أين تقول القصة ذلك؟'),skip);ask(l,pf).then(end);play('V01_9')};
 await sleep(300);live(n)&&play(id)},
/* 4 · Almost the Same */
async(q,n)=>{const [wa,wb,aa,ab]=PR[q.i],a='V10_'+2*q.i,b='V10_'+(2*q.i+1),id=q.k?b:a,h=(t,w)=>esc(t).replace(esc(w),`<em>${esc(w)}</em>`);$('#stage').innerHTML=`${player()}<div class="two">${[[a,wa,aa],[b,wb,ab]].map(([x,w,r],i)=>`<button class="big" data-a="pk" data-i="${i}"><span>${h(T[x],w)}</span><span class="ar">${r}</span></button>`).join('')}</div><div id="bx" class="side"></div>`;
 const hear=()=>play(id,{btn:$('#stage .pb'),wave:$('#stage .wv')});L.hear=x=>x&&x.classList.contains('on')?stop():hear();dot('listen','<b>Listen for one small sound.</b>'+arb('ركّز على صوت واحد صغير.'),skip);
 L.pk=async x=>{if(R.dn)return;const i=+x.dataset.i,ok=i===q.k,r=$$('.big')[q.k];R.f=ok;good([id,T[id]]);passNext();$$('.big').forEach(e=>e.classList.add('off'));r.classList.add('ok');stick(r);if(!ok)flyOff(x);else $$('.big')[1-q.k].classList.add('dim');
  $('#bx').innerHTML=`<div class="cmp hr">${[[a,wa],[b,wb]].map(([y,w])=>`<span>${sb(y,esc(w))}</span>`).join('')}</div>${sayBox(T[id])}`;$('#stage .pl').hidden=true;sayIt({key:'pair_'+id,text:T[id],hear:()=>play(id),ex:[id,'Example'],n,th:.75});
  dot(ok?'joy':'oops',ok?'<b>Yes!</b> Now you say it.'+arb('نعم! الآن قلها أنت.'):'<b>It was the other one.</b> Hear both, then say it.'+arb('كانت الأخرى. اسمع الاثنين ثم قلها.'),`<button class="btn l s" data-a="re">Hear it</button>`+nextBtn());
  mic(false);if(ok)await(R.st===3?praise():play(rnd(2)?'V01_21':'V01_20'));else{await play('V01_25');if(live(n)){await sleep(200);live(n)&&await play(id)}}live(n)&&mic(true)};
 await sleep(400);live(n)&&hear()},
/* 5 · Show Me How */
async(q,n)=>{const w=HW[q.i];let k=0,got=[0,0,0,0],lk=[0,0,0,0],txt='';const o=shuf([0,1,2,3]);if(o.every((x,i)=>x===i))o.reverse();
 $('#stage').innerHTML=`<div class="qn">${esc(w.t)}</div>${arb(w.ar)}<div class="hw">${o.map(i=>`<button class="hp" data-a="hp" data-i="${i}">${im(`how${q.i}_${i}`,w.s[i][1])}<span class="lb">&nbsp;</span></button>`).join('')}</div><div id="bx" class="side"></div>`;const P=i=>$(`.hp[data-i="${i}"]`);
 dot('think','<b>What comes first?</b> Tap the pictures in order.'+arb('ماذا يأتي أولاً؟ اضغط على الصور بالترتيب.'),skip);
 L.hp=b=>{const i=+b.dataset.i;if(k<4){if(i!==k){if(i>k){R.f=false;b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');fx('scribble')}return}$('.lb',b).textContent=LK[k][0];b.classList.add('ok');stick(b,'tp1');k++;if(k===4)setTimeout(()=>live(n)&&talkNow(),500);return}L.hp2&&L.hp2(i,b)};
 const light=()=>{[0,1,2,3].forEach(i=>{P(i).classList.toggle('said',!!got[i]);$('.lb',P(i)).classList.toggle('lk1',!!lk[i])})};
 const scan=t=>{const s=norm(t);w.s.forEach((x,i)=>{if(x[0].test(s)&&!got[i]){got[i]=1;fx('tape_stick')}});LK.forEach((x,i)=>{if(x[2].test(s))lk[i]=1});light()};
 const talkNow=async()=>{const b=$('.hw');[0,1,2,3].forEach(i=>b.appendChild(P(i)));b.classList.add('ord');$('#bx').innerHTML=micBox();let sec=0;
  const base=()=>dot('wave','<b>Now tell me how.</b> First, next, after that, finally.'+arb('الآن اشرح لي: أولاً، ثم، بعد ذلك، أخيراً.'),`<button class="lk" data-a="hl">Help</button>`+skip);base();L.hl=()=>{[0,1,2,3].forEach(i=>{if(!$('.hi',P(i)))P(i).insertAdjacentHTML('beforeend',`<small class="hi">${esc(w.s[i][1])}</small>`)})};L.rep=()=>play('how_'+q.i);
  const model=async()=>{const tm=TMS[`how_${q.i}_${S.acc}`];await play('how_'+q.i,{onT:t=>[0,1,2,3].forEach(i=>P(i).classList.toggle('now',t>=tm[i][0]&&t<tm[i][1]))});$$('.hp.now').forEach(e=>e.classList.remove('now'))};
  const end=async c=>{const ks=got.filter(Boolean).length,ls=lk.filter(Boolean).length,miss=got.findIndex(x=>!x);if(ks<4){R.f=false;P(miss).classList.add('lost');fx('float_off');$('.live').textContent=txt?'“'+txt+'”':'';dot('oops',`<b>You forgot a step.</b> Say this one: ${esc(w.s[miss][1])}.`+arb('نسيت خطوة. قلها الآن.'),`<button class="btn l s" data-a="mdl">Show me</button>`+skip);L.mdl=()=>{R.f=false;fin(c)};await play('V01_26');return}fin(c)};
  const fin=async c=>{const ls=lk.filter(Boolean).length,ks=got.filter(Boolean).length;$$('.hp.lost').forEach(e=>e.classList.remove('lost'));if(ls<3&&txt)R.f=false;good(['how_'+q.i,w.t]);passNext();mic(true);const fxs=txt?fixes(txt).slice(0,1):[],nl=LK.filter((_,i)=>!lk[i]).map(x=>x[0].toLowerCase());
   $('#bx').innerHTML=`${txt?`<p class="heard">“${esc(cap1(txt))}”</p><p class="tm">${ks} of 4 steps · ${ls} of 4 linking words</p>`:''}${fxHTML(fxs)}${micBox()}`;compare(c||{},null);addEx(['how_'+q.i,'Example']);
   dot('clap',!txt||ls>=3?'<b>Clear steps.</b> Here is one more way.'+arb('خطوات واضحة. وهذه طريقة أخرى.'):`<b>All the steps are there.</b> Next time, add: ${esc(nl.slice(0,2).join(', '))}.`+arb('كل الخطوات موجودة. أضف كلمات الربط.'),`<button class="btn l s" data-a="ag1">${ic('again')}Again</button>`+nextBtn());L.ag1=()=>{R.dn=false;if(R.res[R.i]){R.ok--;R.st=0}R.f=true;got=[0,0,0,0];lk=[0,0,0,0];txt='';light();talkNow()};
   if(ks===4)await play(R.st===3?'V01_28':'V01_22');if(live(n)&&await play('V01_16')&&live(n))model()};
  L.mic=()=>talk({key:'how_'+q.i,label:w.t,max:60000,free:true,onText:t=>{$('.live').textContent=t;scan(txt+' '+t)},onRec:()=>dot('listen','<b>I’m listening.</b> Tap the red button when you finish.'+arb('أنا أسمعك. اضغط الزر الأحمر عند الانتهاء.'),'')},c=>{if(!live(n))return;
   if(c.none){dot('think','<b>Which steps did you say?</b> Tap them.'+arb('أي خطوات قلت؟ اضغط عليها.'),`<button class="btn s" data-a="yes">Done</button>`);compare(c,null);L.hp2=(i)=>{got[i]=1;lk[i]=1;fx('tape_stick');light()};L.yes=()=>{L.hp2=null;got.every(Boolean)?fin(c):end(c)};return}
   txt=(txt+' '+c.text).trim();scan(txt);end(c)});
  mic(false);if(await play('V01_12')&&live(n)){}live(n)&&mic(true)};
 await sleep(200);if(live(n)&&q.i>0)return;},
/* 6 · Tape It Together */
async(q,n)=>{const w='V13_'+q.i,r='V14_'+q.i,[bad,must,not,tip,tar]=MS[q.i];let help=0;$('#stage').innerHTML=`<div class="mg">${torn(T[w])}<div class="side">${micBox()}<div id="fb" class="side"></div></div></div>`;
 const show=()=>{$$('.torn .tt p').forEach(e=>e.innerHTML=markBad(T[w],bad))},say=()=>play(w);L.rep=say;L.re=say;
 L.hp=()=>{help++;if(help===1){show();foot()}else{R.f=false;$('#fb').innerHTML=`<div class="fx">${esc(tip)}${arb(tar)}</div>`;dot('listen','<b>Listen, then say it.</b>'+arb('اسمع، ثم قلها.'),skip);play(r)}};
 const foot=()=>dot(help?'think':'wave',help?'<b>Look at the red words.</b>'+arb('انظر إلى الكلمات الحمراء.'):'<b>Zaid made one mistake.</b> Say it the right way.'+arb('زيد أخطأ مرة واحدة. قلها بالشكل الصحيح.'),`<button class="lk" data-a="re">Hear Zaid</button><button class="btn l s" data-a="hp">Help</button>`);
 const win2=async c=>{good([r,T[r]]);passNext();mend(T[r]);$('.mg .live').textContent='';$('#fb').innerHTML=`<div class="fx ok1"><b>${esc(tip)}</b>${arb(tar)}</div>`;dot('joy','<b>Taped!</b> That message is fine now.'+arb('ثبّتناها! الرسالة صحيحة الآن.'),nextBtn());compare(c,r);await sleep(900);if(live(n)){await praise(true);if(live(n)){await sleep(150);live(n)&&play(r)}}};
 L.mic=()=>talk({key:'fix_'+q.i,label:T[r],max:12000},c=>{if(!live(n))return;
  if(c.none){show();$('#fb').innerHTML=`<p class="sl">${esc(T[r])}</p>`;dot('think','<b>Did you say this?</b>'+arb('هل قلت هذه الجملة؟'),`<button class="btn l s" data-a="no">Not yet</button><button class="btn s" data-a="yes">Yes</button>`);compare(c,r);L.yes=()=>win2(c);L.no=()=>{R.f=false;$('#fb').innerHTML='';foot();play(r)};play(r);return}
  const s=norm(c.text),al=align(T[r],c.text);if(has(s,norm(must))&&!not.test(s)&&al.score>=.6)return win2(c);
  R.f=false;const same=not.test(s);$('.torn').classList.remove('nope');void $('.torn').offsetWidth;$('.torn').classList.add('nope');fx('scribble');show();help=Math.max(help,1);dot('oops',same?'<b>That is Zaid’s mistake.</b> Change the red words.'+arb('هذا خطأ زيد. غيّر الكلمات الحمراء.'):'<b>Almost.</b> Say the whole sentence.'+arb('قريب. قل الجملة كاملة.'),`<button class="lk" data-a="next">Skip</button><button class="btn l s" data-a="hp">Help</button>`);play(same?'V01_25':'V01_18')});
 mic(false);await sleep(350);if(live(n)){await say();if(live(n)){mic(true);foot()}}},
/* 7 · Your Turn */
(q,n)=>yours(q.i,n),
/* Practice Again */
async(q,n)=>{const t=T[q.id];$('#stage').innerHTML=`<div class="mg pa"><div class="note big1">${tape('tl')}${tape('tr')}${sayBox(t)}</div></div>`;const hear=()=>play(q.id);sayIt({key:'again_'+q.id,text:t,hear,ex:[q.id,'Example'],n,ok:()=>{good([q.id,t]);passNext()}});dot('listen','<b>Listen. Then say it.</b>'+arb('اسمع، ثم قلها.'),`<button class="btn l s" data-a="re">Hear it</button>`+skip);mic(false);await sleep(300);if(live(n)){await hear();live(n)&&mic(true)}}
];
const markBad=(t,b)=>{const i=b==='it'?t.indexOf(' it ')+1:b==='he'?t.indexOf(' he ')+1:t.indexOf(b);return i<0?esc(t):esc(t.slice(0,i))+`<span class="bad">${esc(b)}</span>`+esc(t.slice(i+b.length))};
const torn=t=>`<div class="torn"><div class="hf a"><div class="tt"><p>${esc(t)}</p></div></div><div class="hf b" aria-hidden="true"><div class="tt"><p>${esc(t)}</p></div></div></div>`;
function mend(t){const e=$('.torn');$$('.tt p',e).forEach(x=>x.innerHTML=`<b>${esc(t)}</b>`);e.classList.add('mend');fx('tape_rip');setTimeout(()=>{if(e.isConnected){e.insertAdjacentHTML('beforeend',tape('x1')+tape('x2'));fx('tape_stick')}},520)}

/* ---------- 7 · Your Turn: four parts ---------- */
function yours(i,n){const Y=YT[i],ids=[0,1,2,3].map(k=>(i<3?'V15_':'V16_')+((i%3)*4+k)),pair=players().length>0;let got=[0,0,0,0],last=0,iv=0,cu=-1;
 $('#stage').innerHTML=`<div class="yt"><div class="ph">${im('talk'+i)}</div><div class="side"><div class="qn">${esc(QT[i])} ${sb('V03_'+(6+i))}</div>${arb(Y.ar)}<ol class="p4">${Y.p.map((p,k)=>`<li data-k="${k}"><b>${esc(p[0])}</b><span class="ar">${p[1]}</span><small>${esc(p[2])}</small></li>`).join('')}</ol>${micBox()}<div id="fb" class="side"></div></div></div>`;
 const E=k=>$(`.p4 [data-k="${k}"]`),give=k=>{if(got[k])return;got[k]=1;E(k).classList.add('ok');stick(E(k));E(k).classList.remove('ask')},scan=t=>{const s=norm(t);if(s.split(' ').length>=4)Y.p.forEach((p,k)=>{if(p[3].test(s)&&(k===0||s.split(' ').length>=5+k*3))give(k)})};
 const base=()=>dot('wave',pair?'<b>Tell your partner.</b> Use all four parts.'+arb('أخبر زميلك. استخدم الأجزاء الأربعة.'):'<b>Talk for about 30 seconds.</b> Use all four parts.'+arb('تكلّم حوالي ٣٠ ثانية. استخدم الأجزاء الأربعة.'),`<button class="lk" data-a="ex4">Example</button>`+skip);
 L.ex4=async()=>{for(let k=0;k<4;k++){if(!live(n)||CAP)return;const e=E(k);$('small',e).textContent=T[ids[k]];e.classList.add('now');const ok=await play(ids[k]);e.classList.remove('now');if(!ok)return;await sleep(180)}};L.hear=()=>play('V03_'+(6+i));
 L.mic=()=>{if(CAP)return capStop();got=[0,0,0,0];cu=-1;$$('.p4 li').forEach((e,k)=>{e.className='';$('.tp',e)?.remove();$('small',e).textContent=Y.p[k][2]});$('#fb').innerHTML='';last=performance.now()+2500;
  talk({key:'talk_'+i,label:Y.t+(me()?' · '+me():''),max:120000,free:true,onText:t=>{$('.live').textContent=t.split(' ').slice(-14).join(' ');last=performance.now();$$('.ask').forEach(e=>e.classList.remove('ask'));scan(t)},onLevel:v=>{if(v>.05)last=Math.max(last,performance.now()-600)},onRec:()=>{dot('listen','<b>I’m listening.</b> Tap the red button when you finish.'+arb('أنا أسمعك. اضغط الزر الأحمر عند الانتهاء.'),'');clearInterval(iv);iv=setInterval(()=>{if(!live(n)||!CAP){clearInterval(iv);return}if(performance.now()-last>3200){const k=got.findIndex((g,j)=>!g&&j>cu);if(k>=0){cu=k;$$('.ask').forEach(e=>e.classList.remove('ask'));E(k).classList.add('ask');last=performance.now()+2500}}},400)}},c=>{clearInterval(iv);if(!live(n))return;stop();$$('.ask').forEach(e=>e.classList.remove('ask'));
   if(c.none){dot('think','<b>Which parts did you say?</b> Tap them.'+arb('أي أجزاء قلت؟ اضغط عليها.'),`<button class="btn s" data-a="yes">Done</button>`);$$('.p4 li').forEach(e=>e.dataset.a='p4');L.p4=b=>give(+b.dataset.k);compare(c,null);L.yes=()=>{$$('.p4 li').forEach(e=>delete e.dataset.a);end(c)};return}
   scan(c.text);end(c)})};
 const end=async c=>{const k=got.filter(Boolean).length,t=c.text||'',s=norm(t),w=t?t.split(' ').length:0,ms=got.findIndex(x=>!x),fxs=t?fixes(t).slice(0,1):[],up=UPW.find(u=>u[0].test(s)),pr=shuf(PRON.filter(p=>new RegExp('\\b'+p[0]+'\\b').test(s)))[0];R.f=k>=3&&(w===0||w>=12);good(null,k);(S.said=S.said||[]).unshift({i,w,k,who:me()});S.said=S.said.slice(0,8);save();$('#stage').classList.add('said');$('.live').textContent='';
  const gp=got[3]&&k===4?'Your answer has a real ending.':got[1]&&/because/.test(s)?'You gave a reason.':k>=3?'You kept going.':w>=12?'You said a lot.':'';
  const rows=[];if(gp)rows.push(`<div class="fb g"><b>Good</b><span>${gp}</span></div>`);if(fxs.length)rows.push(`<div class="fb"><b>Grammar</b><span><s>${esc(cap1(fxs[0][0]))}</s> → <b>${esc(cap1(fxs[0][1]))}</b><small>${esc(fxs[0][2])}</small></span></div>`);if(up)rows.push(`<div class="fb"><b>Word</b><span>${esc(s.match(up[0])[0])} → <b>${up[1]}</b></span></div>`);if(pr){const wi=WD.findIndex(x=>x[0]===pr[0]||x[0]==='a piece of '+pr[0]);rows.push(`<div class="fb"><b>Sound</b><span><b>${pr[0]}</b> = ${pr[1]}<small>${esc(pr[2])}</small>${arb(pr[3])}</span></div>`)}if(!rows.length&&ms>=0)rows.push(`<div class="fb"><b>Add</b><span>${esc(Y.p[ms][0])}: ${esc(Y.p[ms][2])}</span></div>`);
  $('#fb').innerHTML=`<p class="tm">${c.sec?pl3(Math.round(c.sec),'1 second',Math.round(c.sec)+' seconds')+' · ':''}${w?w+' words · ':''}${k} of 4 parts</p>${rows.join('')}`;compare(c,null);addEx(null);
  dot(k>=3?'clap':'think',k===4?'<b>A full answer!</b> Nothing is missing.'+arb('جواب كامل، لا ينقصه شيء!'):`<b>One more part:</b> ${esc(Y.p[ms][0])}.`+arb('أضف هذا الجزء: '+Y.p[ms][1]),`<button class="btn l s" data-a="tr">${ic('again')}Again</button>`+nextBtn());passNext();L.tr=()=>{R.dn=false;if(R.res[R.i]){R.ok--;R.st=0;addPt(-k)}$('#stage').className='g6';yours(i,n)};
  if(await play(k>=3?(k===4?'V01_22':'V01_20'):'V01_18')&&live(n)){if(k===4&&R.st===3)await praise();if(live(n)&&pair)await play('V01_30');else if(live(n)&&k<3&&await play('V01_16')&&live(n))L.ex4()}};
 mic(false);base();play('V03_'+(6+i)).then(()=>{if(live(n))mic(true)})}

/* ---------- the last page ---------- */
G.last=()=>lastPage();
async function lastPage(){GI=0;const all=[0,1,2,3,4,5,6].every(i=>S.g[i]),rec=CLS?[]:(await recAll()).filter(r=>/^(talk|how)_/.test(r.key)).slice(0,5),pl=players();
 screen('end',`<section class="hero end"><img alt="Zaid, Sara and Sami eat by the river. Every plate has a piece of tape" src="${IMG('end_table')}"></section><div class="ends"><h1>${all?'Everything is in its place.':'Your lesson so far'}</h1><p>${all?'And nothing flew away.':'Finish the other parts to tape down the lesson.'}</p>${arb(all?'كل شيء في مكانه، ولم يطر أي شيء بعيداً.':'أكمل باقي الأجزاء.')}</div>
 <div class="cont"><section><h3 style="margin:14px 0 6px">${CLS?'The teams':'Your work'}</h3><ul class="ls">${CLS?'':GM.map((g,i)=>S.g[i]?`<li>${g.n}<span class="g">${S.g[i].best} / ${S.g[i].of}</span></li>`:'').join('')}${pl.length?pl.map((p,k)=>[CLS?TN(k):p,S.pts[k]||0]).sort((a,b)=>b[1]-a[1]).map(([p,s])=>`<li><b>${esc(p)}</b><span class="g">${s}</span></li>`).join(''):''}</ul></section>
 <section>${rec.length?`<h3 style="margin:14px 0 6px">Your voice</h3><ul class="ls">${rec.map((r,i)=>`<li><button class="pb sm" data-a="rp" data-i="${i}">${ic('play')}</button>${esc(r.label)}</li>`).join('')}</ul>`:''}${S.miss.length&&!CLS?`<h3 style="margin:14px 0 6px">Practice these again <span class="ar">تدرّب على هذه</span></h3>${missList(S.miss)}`:''}</section></div>
 <div class="cl" style="margin:18px 0">${CLS?'':'<button class="btn" data-a="card">Make my recipe card</button>'}${CLS?'':`<button class="btn l" data-a="game" data-i="7">Practice Again</button><button class="btn l" data-a="hand">My handout</button>`}<button class="btn l" data-a="home">All parts</button></div><p class="crd">${CREDIT}</p>`);
 L.rp=b=>b.classList.contains('on')?stop():stopTo(URL.createObjectURL(rec[+b.dataset.i].blob),b);
 const n=NAV;if(all){music('end');await sleep(900);if(live(n)){await play('V01_31');live(n)&&play('V01_32')}}}
