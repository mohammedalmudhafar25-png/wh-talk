/* ================= LESSON 1 · MEETING DUCKY ================= */
const L=D.LINES;const SUBS=D.SUBS;
const lineOf=id=>{const k=String(id).replace(/^r/,'');if(SUBS[k])return{t0:SUBS[k][0],t1:SUBS[k][1],text:SUBS[k][2],spk:'Ducky'};const l=L[+k];return l};
const SPK={Littlefoot:['Littlefoot','#8E5BB5'],Ducky:['Ducky','#E0A21B'],Petrie:['Petrie','#B9772E']};const spk=n=>SPK[n]||[n,'#555'];
let LEAVE=[];
const IMG=n=>D.IMG[n];
/* purpose-drawn icons */
const SIC={
s1:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="4" y="9" width="17" height="13" rx="2"/><rect x="27" y="9" width="17" height="13" rx="2"/><rect x="4" y="27" width="17" height="13" rx="2"/><rect x="27" y="27" width="17" height="13" rx="2"/><path d="M9 19l3-4 3 3 2-2 3 3M32 37l3-4 3 3 2-2 3 3" stroke-width="2"/></svg>',
s2:'<svg viewBox="0 0 48 48" fill="currentColor"><path d="M24 4C12 10 8 22 12 34c3 7 9 10 12 10s9-3 12-10C40 22 36 10 24 4z" opacity=".9"/><path d="M24 8v36M24 18l-7-5M24 26l-9-5M24 34l-8-5M24 18l7-5M24 26l9-5M24 34l8-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
s3:'<svg viewBox="0 0 48 48"><ellipse cx="24" cy="27" rx="14" ry="17" fill="currentColor"/><circle cx="18" cy="20" r="2.5" fill="#fff" opacity=".7"/><circle cx="28" cy="30" r="3" fill="#fff" opacity=".6"/><circle cx="20" cy="34" r="1.8" fill="#fff" opacity=".6"/><path d="M11 24l5 3 4-4 5 4 4-4 5 4 4-3" stroke="#fff" stroke-width="2.2" fill="none"/></svg>',
s4:'<svg viewBox="0 0 48 48" fill="currentColor"><ellipse cx="16" cy="30" rx="6" ry="8"/><circle cx="9" cy="19" r="2.6"/><circle cx="14" cy="15" r="2.6"/><circle cx="20" cy="15.5" r="2.6"/><ellipse cx="33" cy="22" rx="5" ry="7" opacity=".6"/><circle cx="27" cy="12" r="2.2" opacity=".6"/><circle cx="32" cy="9" r="2.2" opacity=".6"/><circle cx="37" cy="10" r="2.2" opacity=".6"/></svg>',
s5:'<svg viewBox="0 0 48 48"><path d="M2 34c6-3 10 3 16 0s10 3 16 0 10 3 14 0v10H2z" fill="currentColor" opacity=".35"/><ellipse cx="12" cy="30" rx="8" ry="5" fill="currentColor"/><ellipse cx="26" cy="24" rx="7" ry="4.5" fill="currentColor" opacity=".85"/><ellipse cx="38" cy="17" rx="7" ry="4.5" fill="currentColor" opacity=".7"/><path d="M24 22l3 2-2 2" stroke="#fff" stroke-width="1.6" fill="none"/></svg>',
s6:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 42C6 20 14 8 24 8s18 12 20 34z"/><path d="M17 30c2 3 4 3 6 0M25 30c2 3 4 3 6 0M21 22v3M27 22v3" stroke-width="2.5"/></svg>',
s7:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M8 34l6-16 10-6 12 4 6 14-6 8H14z"/><path d="M17 26h14M17 31h9" stroke-linecap="round"/></svg>',
s8:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M12 6h24c2 0 4 2 4 4v32H8V10c0-2 2-4 4-4z"/><path d="M15 16h18M15 23h18M15 30h12" stroke-linecap="round"/></svg>',
hw:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 12h14M15 8v4M10 22c4-2 8-6 9-10M12 15c2 4 6 7 10 8"/><path d="M26 40l7-18 7 18M28.5 34h9"/></svg>'};
const EGG=(c)=>`<svg class="eggsvg" viewBox="0 0 60 74"><g class="shell"><path class="bot" d="M6 44c0 17 11 27 24 27s24-10 24-27H6z" fill="${c}"/><path class="top" d="M6 44C6 21 17 3 30 3s24 18 24 41l-7-5-6 6-6-6-5 6-6-6-6 6-6-6z" fill="${c}"/><circle cx="20" cy="26" r="3.5" fill="#fff" opacity=".55"/><circle cx="37" cy="18" r="2.5" fill="#fff" opacity=".5"/><circle cx="40" cy="55" r="3" fill="#fff" opacity=".45"/></g>
 <g class="baby"><ellipse cx="30" cy="46" rx="14" ry="12" fill="#6CC26A"/><circle cx="25" cy="44" r="2.6" fill="#1d2b16"/><circle cx="35" cy="44" r="2.6" fill="#1d2b16"/><circle cx="26" cy="43" r=".9" fill="#fff"/><circle cx="36" cy="43" r=".9" fill="#fff"/><path d="M26 51c3 2 6 2 8 0" stroke="#1d2b16" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M20 35l3-5 3 4 4-6 4 6 3-4 3 5" fill="#4DA64B"/></g></svg>`;
const LEAF=`<svg viewBox="0 0 40 52"><path d="M20 2C7 10 3 24 6 36c3 9 9 14 14 14s11-5 14-14C37 24 33 10 20 2z"/><path d="M20 8v40" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/></svg>`;
const STONEC='<svg class="crk" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M30 0l8 14-6 8 10 18M60 0l-5 12 9 9-4 19" stroke="#2b1d14" stroke-width="3" fill="none"/></svg>';
/* trail stops */
const MIS=[['s1','#E0592A','Picture Puzzle','Describe 4 pictures from the film, put them in order, then tell the story.',['SPEAKING','THINKING']],
['s2','#3C9A4A','Catch the Leaf','Words fall like leaves while the scene plays. Tap one only when you HEAR it.',['LISTENING','FOCUS']],
['s3','#23A6A0','Word Eggs','20 eggs, 20 words: listen, say it to hatch, then pick the right form.',['VOCABULARY','SPEAKING']],
['s4','#B9772E','Gap Footprints','Audio 1: listen, type the missing word, then say the whole sentence.',['LISTENING','WRITING']],
['s5','#2F7FC1','Stepping Stones','Audio 2: cross the river by tapping words in order. Don\'t step on a crack!',['LISTENING','GRAMMAR']],
['s6','#6B4FA3','Voice Cave','Repeat the real voices from the film, then be Littlefoot, Ducky or Petrie.',['PRONUNCIATION','ROLE-PLAY']],
['s7','#5B6770','Talk Rock','Roll the dino dice and answer: the scene, your life, and dinosaurs.',['SPEAKING','FLUENCY']],
['s8','#C7442B','Stone Summary','Write your summary, read it aloud, and say thank you in your own way.',['WRITING','SPEAKING']]];
function misStars(id){const p=S.prog[id]||{};switch(id){
 case 's1':return Math.min(3,Object.keys(p.desc||{}).length>=3?1:0)+(p.order?1:0)+(p.story?1:0);
 case 's2':return p.st||0;
 case 's3':{const n=Object.values(p).filter(x=>x>=2).length;return n>=18?3:n>=12?2:n>=6?1:0}
 case 's4':{const n=Object.keys(p).length;return n>=13?3:n>=9?2:n>=5?1:0}
 case 's5':{const n=Object.keys(p).length;return n>=13?3:n>=9?2:n>=5?1:0}
 case 's6':{const e=Object.values(p.echo||{}).filter(x=>x>=60).length,d=Object.values(p.dub||{}).length;return Math.min(3,(e>=4?1:0)+(e>=9?1:0)+(d?1:0))}
 case 's7':{const n=Object.keys(p).length;return n>=8?3:n>=5?2:n>=2?1:0}
 case 's8':return p.st||0;
 case 'hw':{const n=Object.values(p).filter(Boolean).length;return n>=20?3:n>=12?2:n>=5?1:0}}return 0}
R_.hub=v=>{const tot=MIS.reduce((s,m)=>s+misStars(m[0]),0);
 v.innerHTML=`<section class="card hero"><div><a class="poster" data-act="go" data-s="s2" aria-label="Play the scene"><img src="${IMG('poster')}" alt="Meeting Ducky"><span class="pbtn">${ICON.play}</span></a></div>
 <div><div class="lvl"><span>LESSON 1</span><span>LEVEL 2 · A2</span><span>4 SKILLS</span></div><h1 class="hd">The Land Before Time: <em>Meeting Ducky</em></h1>
 <p class="sub">A little longneck is all alone. Then he meets a funny bigmouth and a flyer who can't fly! Watch, listen, speak and write your way to <b>the Great Valley</b>.</p>
 <p class="ar" style="margin:4px 0">ديناصور صغير وحيد يلتقي بأصدقاء جدد. شاهد واستمع وتكلّم واكتب في طريقك إلى الوادي العظيم!</p>
 <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px"><button class="btn red" data-act="go" data-s="s1">Start the journey ${ICON.next}</button></div></div></section>
 <div style="margin-top:14px">${dialHTML('hub')}</div>
 <div class="meterbox"><b>Footprints so far</b><div class="prog" style="max-width:360px"><i style="width:${Math.round(tot/27*100)}%"></i></div><span class="stars">${tot} / 27 ★</span></div>
 <div class="trail">${MIS.map(([id,c,t,d,tags],i)=>`<div class="tstop ${i%2?'r':'l'}"><span class="tdot" style="--c:${c}">${i+1}</span><button class="stop" style="--c:${c}" data-act="go" data-s="${id}"><span class="ic">${SIC[id]}</span><span><h3>${t}</h3><p>${d}</p><span>${tags.map(x=>`<span class="tag" style="color:${c}">${x}</span>`).join('')}</span>${starHTML(misStars(id))}</span></button></div>`).join('')}
 <div class="tstop l"><span class="tdot" style="--c:#3C2F25">✎</span><button class="stop" style="--c:#3C2F25" data-act="go" data-s="hw"><span class="ic">${SIC.hw}</span><span><h3>Homework: Translation Tracks</h3><p>22 Arabic sentences into English, with the glossary and model answers.</p>${starHTML(misStars('hw'))}</span></button></div>
 <div class="valley"><svg viewBox="0 0 600 120" preserveAspectRatio="none"><path d="M0 120V70l90-50 70 40 80-55 90 60 70-35 100 45 100-40v85z" fill="#7BAF5B"/><path d="M0 120V92c80-20 160 10 240-6s200-20 360 0v34z" fill="#4E8A3E"/><path d="M200 120c40-30 160-30 200 0" fill="#3B8FC4" opacity=".8"/></svg><div class="hd">🏞 The Great Valley</div></div></div>`;
 autoIntro('hub')};
/* ===== S1 PICTURE PUZZLE ===== */
let PZ=null;
R_.s1=v=>{const p=S.prog.s1;p.desc=p.desc||{};PZ={slots:[null,null,null,null]};
 v.innerHTML=backbar('Stop 1 · Picture Puzzle','s1')+`<div class="card" style="padding:14px"><div class="hd" style="font-size:19px">A · Describe what you see <span class="ar">صِف ما تراه</span></div>
 <div class="pics">${D.PICS.map(([k,img])=>`<button class="pic ${p.desc[k]?'done':''}" data-act="pdesc" data-k="${k}"><img src="${IMG(img)}" alt="Picture ${k}"><b>${k}</b>${p.desc[k]?'<i>✓</i>':''}</button>`).join('')}</div><div id="pdbox"></div></div>
 <div class="card" style="padding:14px;margin-top:14px"><div class="hd" style="font-size:19px">B · Put them in order. Which happened first? <span class="ar">رتّب الصور حسب الزمن</span></div>
 <div class="slots" id="slots"></div><div class="pool" id="pool"></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px"><button class="btn red" data-act="pcheck">Check my order</button><button class="btn sec" data-act="preset">${ICON.redo} Reset</button></div><div id="pres"></div></div>`;
 pzRender();autoIntro('s1')};
function pzRender(){const sl=$('#slots'),po=$('#pool');if(!sl)return;const used=PZ.slots.filter(Boolean);
 sl.innerHTML=PZ.slots.map((k,i)=>`<button class="slot ${k?'full':''}" data-act="punslot" data-i="${i}"><span class="sn">${['1st','2nd','3rd','4th'][i]}</span>${k?`<img src="${IMG(D.PICS.find(x=>x[0]===k)[1])}"><b>${k}</b>`:'<em>tap a picture</em>'}</button>`).join('');
 po.innerHTML=D.PICS.filter(x=>!used.includes(x[0])).map(([k,img])=>`<button class="pic sm" data-act="pslot" data-k="${k}"><img src="${IMG(img)}"><b>${k}</b></button>`).join('')}
function pzDesc(k){const pic=D.PICS.find(x=>x[0]===k);$$('.pic').forEach(b=>b.classList.toggle('sel',b.dataset.k===k));
 TASKS['pd'+k]={free:true,maxMs:60000,minWords:12,timer:'#pdt',label:'Describe picture '+k,expect:[['I can see / There is',['i can see','there is','there are','i see']],['Action (-ing)',['walking','sitting','standing','smiling','talking','looking','running','climbing','eating','falling','flying','playing']],['Colour / place',['red','orange','yellow','dark','green','purple','pink','sky','tree','trees','forest','rock','ground']]],
  done:R=>{if(R.silent)return;S.prog.s1.desc[k]=1;save();teamAward(R.noSR?1:Math.max(1,starsOf(R.score)));const b=$(`.pic[data-k="${k}"]`);if(b&&!b.classList.contains('done')){b.classList.add('done');b.insertAdjacentHTML('beforeend','<i>✓</i>')}}};
 $('#pdbox').innerHTML=`<div class="pdesc pop"><img src="${IMG(pic[1])}" alt=""><div><div class="hd" style="font-size:18px">Picture ${k}: what can you see?</div><div class="frame">${D.PIC_HELP.map(h=>`<div>• ${esc(h.replace('__',k))}</div>`).join('')}</div>
 <div class="ar" style="margin-top:4px">استخدم: I can see… / There is… / He is walking…</div><div style="text-align:center"><div class="timer" id="pdt">0:00</div></div>${micHTML('pd'+k,true)}</div></div>`;$('#pdbox').scrollIntoView({behavior:'smooth',block:'start'})}
function pzCheck(){if(PZ.slots.includes(null)){toast('Put all 4 pictures in the slots first');SFX.no();return}const ok=PZ.slots.map((k,i)=>k===D.PIC_ORDER[i]);$$('.slot').forEach((s,i)=>{s.classList.remove('ok','no');s.classList.add(ok[i]?'ok':'no');if(!ok[i])s.classList.add('shake')});
 const all=ok.every(Boolean);if(all){S.prog.s1.order=1;save();SFX.win();react(true);teamAward(2)}else{SFX.no();react(false)}
 $('#pres').innerHTML=`<div class="tip" style="margin-top:10px">${all?'✅ Perfect order! D → A → B → C.':'Some pictures are in the wrong place. Watch them to check!'} <button class="btn sec" style="min-height:38px;padding:6px 12px" data-act="ptime">🎬 Time machine: watch my order</button></div>
 ${all?`<div class="card" style="padding:12px;margin-top:10px;box-shadow:none;border:1.5px dashed #E9CFA3"><div class="hd" style="font-size:17px">C · Tell the story in order <span class="ar">احكِ القصة بالترتيب</span></div><div class="frame">First, … · Then, … · After that, … · Finally, …</div>${micHTML('pstory',true)}</div>`:''}`;
 TASKS.pstory={free:true,maxMs:90000,minWords:25,lessonWords:true,label:'Picture story',expect:[['First',['first']],['Then / After that',['then','after that','next']],['Finally',['finally','in the end','at the end']]],done:R=>{if(R.silent)return;S.prog.s1.story=1;save();teamAward(2)}}}
async function pzTime(){const ord=PZ.slots.filter(Boolean);if(!ord.length)return;const n=NAV;
 modal(`<div class="hd" style="font-size:20px">🎬 Time machine</div><div class="tvid"><video id="tvv" playsinline muted preload="auto"></video><b id="tvl"></b></div><div style="margin-top:10px"><button class="btn" data-act="closedrawer">Close</button></div>`);
 const vv=$('#tvv');vv.src=getVideoSrc();vv.muted=false;vv.volume=S.vol;
 for(const k of ord){if(n!==NAV||!document.body.contains(vv))return;const t=D.PICS.find(x=>x[0]===k)[2];$('#tvl').textContent='Picture '+k;vv.currentTime=Math.max(0,t-1);try{await vv.play()}catch(e){}await sleep(3200);vv.pause();await sleep(250)}}
/* ===== VIDEO SOURCE ===== */
function getVideoSrc(){if(VSRC)return VSRC;if(getVideoSrc.u)return getVideoSrc.u;const el=document.getElementById('v64');if(!el)return'';const b=atob(el.textContent.trim());const u8=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u8[i]=b.charCodeAt(i);getVideoSrc.u=URL.createObjectURL(new Blob([u8],{type:'video/mp4'}));return getVideoSrc.u}
/* ===== S2 CATCH THE LEAF ===== */
let CL=null;
R_.s2=v=>{const p=S.prog.s2;
 v.innerHTML=backbar('Stop 2 · Catch the Leaf','s2')+`<div class="card" style="padding:12px"><div class="cgrid"><div class="vbox"><video id="vid" playsinline webkit-playsinline preload="metadata" poster="${IMG('poster')}"></video><div class="vcount hidden" id="vcount"></div></div>
 <div class="field" id="field"><div class="fhint" id="fhint"><div>🍃 Tap <b>Start</b>. When you <b>hear</b> the words on a leaf, tap it!<span class="ar" style="display:block">اضغط الورقة فقط عندما تسمع كلماتها.</span></div></div></div></div>
 <div class="cbar"><button class="btn" style="background:var(--ok);box-shadow:0 3px 0 #276b31" data-act="cstart" id="cstart">${ICON.play} Start</button><span class="cscore">🍃 <b id="cgot">0</b> caught · ✗ <b id="cbad">0</b> wrong</span><span style="flex:1"></span>${p.best!=null?`<span>Best: <b>${p.best}</b>/20 ${starHTML(p.st||0)}</span>`:''}</div></div><div id="cres"></div>`;
 const vid=$('#vid');vid.src=getVideoSrc();vid.volume=S.vol;autoIntro('s2')};
function clStart(){const vid=$('#vid');if(!vid)return;stopAudio();$('#cres').innerHTML='';$$('#field .leaf').forEach(l=>l.remove());$('#fhint').classList.add('hidden');
 const items=D.CATCH.map(([ph,id,ar],i)=>{const l=lineOf(id);return{ph,ar,id,real:true,t0:l.t0,t1:l.t1,spawn:l.t0-4.2+(i%3)*.35,i}});
 const gaps=[];const X=shuf(D.CATCH_X).slice(0,12);const span=[14,212];X.forEach((ph,j)=>gaps.push({ph,real:false,spawn:span[0]+(span[1]-span[0])*(j+.5)/X.length+(Math.random()*4-2)}));
 CL={items:items.concat(gaps).sort((a,b)=>a.spawn-b.spawn),got:0,bad:0,caught:{},wrong:[],lane:0,run:1};
 $('#cgot').textContent=0;$('#cbad').textContent=0;$('#cstart').innerHTML='■ Stop';$('#cstart').dataset.act='cstop';
 vid.currentTime=14;vid.playbackRate=rate();const go=()=>{vid.play().catch(()=>{})};play('c_go').then(go);
 const loop=()=>{if(!CL||!CL.run)return;const t=vid.currentTime;for(const it of CL.items){if(!it.sp&&t>=it.spawn){it.sp=1;spawnLeaf(it)}}
  $$('#field .leaf').forEach(el=>{const it=el._it;if(it.real&&!it.done&&t>it.t1+1.6){it.done=1;el.classList.add('miss')}});
  if(vid.ended||t>=214.5){clEnd();return}requestAnimationFrame(loop)};requestAnimationFrame(loop);
 LEAVE.push(()=>{if(CL){CL.run=0;CL=null}})}
function spawnLeaf(it){const f=$('#field');if(!f)return;const el=document.createElement('button');el.className='leaf';el._it=it;const lanes=4;CL.lane=(CL.lane+1+Math.floor(Math.random()*2))%lanes;
 el.style.left=`calc((100% - 122px) * ${((CL.lane+Math.random()*.6)/(lanes-.4)).toFixed(3)})`;el.style.setProperty('--d',(8.5/rate()).toFixed(1)+'s');el.style.setProperty('--h',['#3C9A4A','#5DAE3E','#7BAF5B','#2E8B57'][Math.floor(Math.random()*4)]);
 el.innerHTML=LEAF+`<span>${esc(it.ph)}</span>`;el.dataset.act='leaf';f.appendChild(el);el.addEventListener('animationend',()=>{if(!it.done&&it.real){it.done=1}el.remove()})}
function leafTap(el){const it=el._it,vid=$('#vid');if(!it||it.done||!CL)return;const t=vid.currentTime;
 if(!it.real){it.done=1;CL.bad++;CL.wrong.push(it.ph);$('#cbad').textContent=CL.bad;el.classList.add('bad');SFX.no();toast('“'+it.ph+'” is not in the scene!');setTimeout(()=>el.remove(),500);return}
 if(t>=it.t0-0.5&&t<=it.t1+1.6){it.done=1;CL.got++;CL.caught[it.i]=1;$('#cgot').textContent=CL.got;el.classList.add('got');SFX.ok();setTimeout(()=>el.remove(),600)}
 else{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');SFX.tap();toast(t<it.t0?'Wait… listen for it!':'Too late!')}}
function clEnd(){if(!CL)return;CL.run=0;const vid=$('#vid');if(vid)vid.pause();const b=$('#cstart');if(b){b.innerHTML=ICON.play+' Play again';b.dataset.act='cstart'}$$('#field .leaf').forEach(l=>l.remove());
 const sc=Math.max(0,CL.got-CL.bad);const st=sc>=17?3:sc>=12?2:sc>=7?1:0;const p=S.prog.s2;p.best=Math.max(p.best||0,sc);p.st=Math.max(p.st||0,st);save();SFX.win();teamAward(st);play('c_end');
 $('#cres').innerHTML=`<div class="card" style="padding:14px;margin-top:14px"><div class="hd" style="font-size:22px;text-align:center">🍃 ${CL.got} / 20 caught · ${CL.bad} wrong</div><div class="stars3" style="text-align:center">${starHTML(st)}</div>
 <div class="hd" style="font-size:16px;margin-top:8px">Tick what you hear ✓ <span class="ar">ضع علامة على ما تسمعه</span></div>
 <div class="ticks">${D.CATCH.map(([ph,id,ar],i)=>`<div class="tickr ${CL.caught[i]?'ok':''}"><span class="tk">${CL.caught[i]?'✓':'○'}</span><b>${esc(ph)}</b><span class="ar" style="display:inline">${ar}</span><button class="play sm" data-act="say" data-id="${id}" style="background:var(--ok);box-shadow:0 2px 0 #276b31">${ICON.play}</button></div>`).join('')}</div>
 ${CL.wrong.length?`<div class="tip">Not in the scene (you tapped): ${CL.wrong.map(w=>`<s>${esc(w)}</s>`).join(', ')}</div>`:''}
 <div class="tip">✍️ Write: choose 3 phrases and write your own sentences with them in your notebook.</div></div>`;$('#cres').scrollIntoView({behavior:'smooth',block:'start'});CL=null}
/* ===== S3 WORD EGGS ===== */
let EG=null;const EGC=['#F4D8A6','#CFE8C9','#F7C6B5','#D6D9F2','#F9E3A3'];
R_.s3=v=>{const p=S.prog.s3;
 v.innerHTML=backbar('Stop 3 · Word Eggs','s3')+`<div class="card nest"><div class="eggs">${D.GLOSS.map((g,i)=>`<button class="egg ${p[i]>=1?'hatched':''} ${p[i]>=2?'gold':''}" data-act="egg" data-i="${i}" style="--d:${(i%5)*.2}s">${EGG(EGC[i%5])}<span>${p[i]>=1?esc(g[0]):i+1}</span></button>`).join('')}</div>
 <div style="text-align:center;font-weight:700;margin-top:6px">${Object.values(p).filter(x=>x>=2).length} / 20 words complete ${starHTML(misStars('s3'))}</div></div><div class="card" id="egp" style="padding:16px;margin-top:14px"><div style="text-align:center"><button class="btn" style="background:var(--teal);box-shadow:0 3px 0 #17716d" data-act="egg" data-i="${firstEgg()}">🥚 Start with egg ${firstEgg()+1}</button></div></div>`;autoIntro('s3')};
function firstEgg(){for(let i=0;i<20;i++)if((S.prog.s3[i]||0)<2)return i;return 0}
function eggOpen(i){EG={i};const g=D.GLOSS[i],lv=S.prog.s3[i]||0;$$('.egg').forEach(e=>e.classList.toggle('sel',+e.dataset.i===i));const box=$('#egp');
 TASKS['eg'+i]={target:g[0],label:'Word egg · '+g[0],done:R=>{if(R.silent)return;if(R.noSR||(R.text&&hasWord(R.text,g[0]))||(R.al&&R.al.score>=.6))eggHatch();else toast('Listen again and say: '+g[0])}};
 box.innerHTML=`<div class="eghead"><div class="bigegg ${lv>=1?'hatched':''}" id="bigegg">${EGG(EGC[i%5])}</div><div style="flex:1"><div style="display:flex;gap:10px;align-items:center"><button class="play" style="background:var(--teal);box-shadow:0 3px 0 #17716d" data-act="say" data-id="gw${i}">${ICON.play}</button><span class="hd" style="font-size:clamp(24px,5vw,34px)">${esc(g[0])}</span></div>
 <div><i style="color:var(--muted)">${esc(g[1])}</i> · <span class="ar" style="display:inline;font-size:17px">${esc(g[2])}</span></div><div class="tip" style="margin-top:6px">Word family: <b>${esc(g[3])}</b></div></div></div>
 <div id="egstep">${lv>=1?eggQ():`<p style="font-weight:800;text-align:center;margin:10px 0 0">🗣 Say “${esc(g[0])}” to hatch the egg!<span class="ar" style="display:block">قل الكلمة لتفقس البيضة!</span></p>${micHTML('eg'+i,true)}`}</div>`;
 const n=NAV;setTimeout(()=>{if(n===NAV)play('gw'+i,$(`#egp [data-id="gw${i}"]`))},250);box.scrollIntoView({behavior:'smooth',block:'start'})}
function eggHatch(){const i=EG.i;if((S.prog.s3[i]||0)<1){S.prog.s3[i]=1;save()}SFX.flip();setTimeout(()=>SFX.honey(),250);const be=$('#bigegg');if(be)be.classList.add('hatched');const e=$(`.egg[data-i="${i}"]`);if(e){e.classList.add('hatched');$('span',e).textContent=D.GLOSS[i][0]}
 setTimeout(()=>{const st=$('#egstep');if(st){st.innerHTML=eggQ();react(true)}},900)}
function eggQ(){const g=D.GLOSS[EG.i];const opts=shuf(g[5]);return `<div class="pop" style="margin-top:12px"><div class="hd" style="font-size:17px">Choose the right form <span class="ar">اختر الصيغة الصحيحة</span></div><div class="bubble" style="margin-top:6px;font-size:18px">${esc(g[4]).replace('___','<span class="blank">_____</span>')}</div>
 <div class="opts three">${opts.map(o=>`<button class="opt" data-act="egopt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="egres"></div></div>`}
function eggOpt(t){const g=D.GLOSS[EG.i];if(EG.done)return;if(t.dataset.v===g[5][0]){EG.done=1;$$('#egp .opt').forEach(o=>{o.disabled=true;if(o.dataset.v===g[5][0])o.classList.add('ok')});$('#egp .blank').textContent=g[5][0];$('#egp .blank').classList.add('fill');
  if((S.prog.s3[EG.i]||0)<2){S.prog.s3[EG.i]=2;save();teamAward(1)}SFX.ok();const e=$(`.egg[data-i="${EG.i}"]`);if(e)e.classList.add('gold');
  $('#egres').innerHTML=`<div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-top:10px;flex-wrap:wrap"><button class="play sm" style="background:var(--teal)" data-act="say" data-id="ge${EG.i}">${ICON.play}</button><b>Hear the sentence</b><button class="btn" style="background:var(--teal);box-shadow:0 3px 0 #17716d" data-act="egnext">Next egg ${ICON.next}</button></div>`;play('ge'+EG.i)}
 else{t.classList.add('no','shake');t.disabled=true;SFX.no();react(false)}}
/* ===== S4 GAP FOOTPRINTS ===== */
let GP=0;
R_.s4=v=>{v.innerHTML=backbar('Stop 4 · Gap Footprints','s4')+`<div class="prints" id="prints"></div><div class="card sand" id="gp"></div>`;gpRender(true)};
function gpPrints(){const el=$('#prints');if(el)el.innerHTML=D.GAPS.map((g,i)=>`<button class="fp ${S.prog.s4[i]?'ok':''} ${i===GP?'cur':''}" data-act="gpgo" data-i="${i}">${i+1}</button>`).join('')}
function gpRender(first){gpPrints();const i=GP,[s,ans]=D.GAPS[i],aud=D.GAP_AUD[i],full=s.replace('___',ans[0]==='all'?'all':ans[0]);const box=$('#gp');const parts=s.split('___');
 TASKS['gs'+i]={target:full.replace(/^maybe/,'Maybe'),modelId:aud,label:'Gap sentence '+(i+1)};
 box.innerHTML=`<div style="display:flex;gap:10px;align-items:center"><button class="play" style="background:var(--amber);box-shadow:0 3px 0 #7d4f1d" data-act="say" data-id="${aud}" id="gpplay">${ICON.play}</button><div class="hd" style="font-size:16px;flex:1">Sentence ${i+1} of 14 · listen and type the missing word</div></div>
 <div class="gsent">${esc(parts[0])}<span class="gwrap"><input id="gin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="missing word" style="width:${Math.max(4,ans[0].length+1)}ch"><span class="gl" id="gl"></span></span>${esc(parts[1]||'')}</div>
 <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn sec" data-act="ghint">💡 Hint</button><button class="btn sec" data-act="gshow">Show answer</button></div><div id="gres"></div>`;
 const inp=$('#gin');inp.addEventListener('input',()=>gpType(inp.value));inp.addEventListener('keydown',e=>{if(e.key==='Enter')gpType(inp.value,true)});
 const n=NAV;if(first){(async()=>{await sleep(300);await playDial('s4');if(n===NAV){await sleep(200);play(aud,$('#gpplay'))}})()}else setTimeout(()=>{if(n===NAV)play(aud,$('#gpplay'))},350)}
function gpType(val,enter){const [s,ans]=D.GAPS[GP];const v=val.trim().toLowerCase().replace(/[’`]/g,"'");const tgt=ans.find(a=>a.startsWith(v))||ans[0];
 $('#gl').innerHTML=[...val].map((c,k)=>`<i class="${tgt[k]&&tgt[k]===c.toLowerCase().replace(/[’`]/,"'")?'g':'r'}">${esc(c)}</i>`).join('');
 if(ans.includes(v))gpDone(true,GP.hint);else if(enter){SFX.no();$('#gin').classList.add('shake');setTimeout(()=>$('#gin').classList.remove('shake'),400)}}
function gpDone(ok,hinted){const i=GP,[s,ans]=D.GAPS[i];if($('#gin').disabled)return;$('#gin').disabled=true;$('#gin').value=ans[0];$('#gin').classList.add(ok?'okk':'shown');
 if(ok&&!hinted){S.prog.s4[i]=1;save();teamAward(1);SFX.ok();react(true)}else SFX.flip();gpPrints();
 $('#gres').innerHTML=`<div class="pop" style="margin-top:12px;text-align:center"><b style="color:${ok?'var(--ok)':'var(--amber)'}">${ok?'✓ Correct!':'The answer is: '+esc(ans[0])}</b><p style="margin:8px 0 0;font-weight:700">🗣 Now say the whole sentence like the speaker.<span class="ar" style="display:block">الآن قل الجملة كاملة مثل المتحدث.</span></p>${micHTML('gs'+i,true)}
 <button class="btn" style="background:var(--amber);box-shadow:0 3px 0 #7d4f1d" data-act="gnext">${i<13?'Next footprint':'Finish'} ${ICON.next}</button></div>`}
/* ===== S5 STEPPING STONES ===== */
let ST=null;
R_.s5=v=>{if(!ST||ST.i===undefined)ST={i:firstStone()};v.innerHTML=backbar('Stop 5 · Stepping Stones','s5')+`<div class="prints" id="sprints"></div><div class="card river" id="riv"></div>`;stRender(true)};
function firstStone(){for(let i=0;i<14;i++)if(!S.prog.s5[i])return i;return 0}
function stRender(first){const i=ST.i,[sc,ans]=D.STONES[i];ST.words=sc.split('/').map(w=>w.trim().replace(/[?.!]/g,''));ST.target=toks(ans).length?ans.replace(/[?.!]/g,'').split(' '):[];ST.pos=0;ST.err=0;ST.used=[];
 $('#sprints').innerHTML=D.STONES.map((g,k)=>`<button class="fp blue ${S.prog.s5[k]?'ok':''} ${k===i?'cur':''}" data-act="stgo" data-i="${k}">${k+1}</button>`).join('');
 $('#riv').innerHTML=`<div style="display:flex;gap:10px;align-items:center"><button class="play blue" data-act="say" data-id="c${i}" id="stplay">${ICON.play}</button><div class="hd" style="font-size:16px;flex:1;color:#fff">Sentence ${i+1} of 14 · listen, then step on the words in order</div></div>
 <div class="bank2" id="path"><span class="ph">Your path…</span></div><div class="water"><div class="stones" id="stones">${ST.words.map((w,k)=>`<button class="stone" data-act="stone" data-k="${k}" style="--r:${(k*37%7)-3}deg">${esc(w)}</button>`).join('')}</div></div><div id="stres"></div>`;
 const n=NAV;if(first){(async()=>{await sleep(300);await playDial('s5');if(n===NAV){await sleep(200);play('c'+i,$('#stplay'))}})()}else setTimeout(()=>{if(n===NAV)play('c'+i,$('#stplay'))},350)}
function stoneTap(b){const k=+b.dataset.k;if(ST.used.includes(k)||ST.done)return;const w=ST.words[k],need=ST.target[ST.pos];
 if(w.toLowerCase()===need.toLowerCase()){ST.used.push(k);ST.pos++;b.classList.add('gone');const p=$('#path');if(ST.pos===1)p.innerHTML='';p.insertAdjacentHTML('beforeend',`<span class="pw pop">${esc(ST.pos===1?w.charAt(0).toUpperCase()+w.slice(1):w)}</span>`);tone(500+ST.pos*60,.08,'triangle',.08);
  if(ST.pos===ST.target.length)stDone()}
 else{ST.err++;b.classList.add('cracked','shake');b.insertAdjacentHTML('beforeend',STONEC);SFX.no();if(ST.err===1)play('st_crack');setTimeout(()=>b.classList.remove('shake','cracked'),900)}}
function stDone(){ST.done=1;const i=ST.i,[sc,ans]=D.STONES[i];if(!S.prog.s5[i]&&ST.err<=1){S.prog.s5[i]=1;save();teamAward(1)}else if(!S.prog.s5[i]){S.prog.s5[i]=1;save()}SFX.win();
 $('#path').innerHTML=`<span class="pw full pop">${esc(ans)}</span>`;TASKS['ss'+i]={target:ans,modelId:'c'+i,label:'Stones · '+ans};
 $('#stres').innerHTML=`<div class="landed pop"><b>${ST.err?`Made it with ${ST.err} crack${ST.err>1?'s':''}!`:'🏝 Perfect crossing!'}</b><p style="margin:6px 0;font-weight:700">🗣 Now say it like the speaker.<span class="ar" style="display:block">قلها مثل المتحدث.</span></p>${micHTML('ss'+i,true)}<button class="btn" style="background:#fff;color:var(--denimd);box-shadow:0 3px 0 #9cc3e6" data-act="stnext">${i<13?'Next river':'Finish'} ${ICON.next}</button></div>`;
 play('c'+i);ST.done=1}
/* ===== S6 VOICE CAVE ===== */
let VC={tab:'sh'},DB4=null;
R_.s6=(v,arg)=>{if(arg)return dubStudio(v,arg);v.innerHTML=backbar('Stop 6 · Voice Cave','s6')+`<div class="tabs"><button class="tab cave ${VC.tab==='sh'?'on':''}" data-act="vctab" data-v="sh">🗣 Echo the film</button><button class="tab cave ${VC.tab==='dub'?'on':''}" data-act="vctab" data-v="dub">🎬 Be a character</button></div><div id="vc"></div>`;vcTab();autoIntro('s6')};
function vcTab(){const el=$('#vc');if(!el)return;S.prog.s6.echo=S.prog.s6.echo||{};S.prog.s6.dub=S.prog.s6.dub||{};
 if(VC.tab==='sh'){el.innerHTML=`<div class="tip" style="margin-bottom:10px"><b>🗣 Echo</b>: listen, then repeat right after the voice. <b>👻 Together</b>: speak at the same time as the voice, then hear both of you. Use <b>Slow</b> pace to start!<span class="ar" style="display:block">ردّد بعد الصوت، ثم جرّب الكلام معه في نفس الوقت.</span></div>
 <div class="shlist">${D.SHADOW.map(([id,tips],k)=>{const l=lineOf(id),[n,c]=spk(l.spk);const e=S.prog.s6.echo[k];return `<div class="card shc" style="--c:${c}" data-k="${k}"><div class="shtop"><button class="play sm" data-act="say" data-id="${id}" style="background:${c}">${ICON.play}</button><span class="who" style="--c:${c}">${n}</span><span style="flex:1"></span>${e>=60?`<span class="medal" style="background:#e7f6ee;color:#276b31">Echo ${e}%</span>`:''}</div>
 <div class="shtx" style="margin-top:6px">${esc(l.text)}</div><div class="shtips">${tips.map(t=>`<span>🔗 ${esc(t)}</span>`).join('')}</div>
 <div class="shbtns"><button class="mbtn" data-act="shecho" data-k="${k}">${ICON.mic} Echo</button><button class="mbtn" data-act="shghost" data-k="${k}">${ICON.ghost} Together</button></div><div class="shslot"></div></div>`}).join('')}</div>`}
 else{el.innerHTML=`<div class="scenes">${D.DUB.map(sc=>`<div class="card scn" style="border-top-color:var(--violet)"><h3>🎬 ${esc(sc.title)}</h3><div class="ar">${sc.ar}</div><p style="font-size:13.5px;color:var(--muted);margin:6px 0">${sc.segs.length} lines</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${sc.roles.map(r=>{const c=spk(r)[1];const st=S.prog.s6.dub[sc.id+r]||0;return `<button class="btn" style="background:${c};box-shadow:0 3px 0 #0004" data-act="dubgo" data-s="${sc.id}" data-r="${r}">Be ${r} ${st?starHTML(st):''}</button>`}).join('')}</div></div>`).join('')}</div>`}}
async function shEcho(k){const [id]=D.SHADOW[k],l=lineOf(id),card=$(`.shc[data-k="${k}"]`),slot=$('.shslot',card),key='she_'+k;
 TASKS[key]={target:l.text,modelId:id,label:'Echo · '+l.text.slice(0,30),done:R=>{if(R.parts.length&&R.score>(S.prog.s6.echo[k]||0)){S.prog.s6.echo[k]=R.score;save()}}};
 slot.innerHTML=`<div style="font-size:13px;color:var(--muted);margin-top:6px">Listen… then repeat right after the voice.</div>`+micHTML(key);const n=NAV;const ok=await play(id,$('[data-act=say]',card));if(!ok||n!==NAV||!document.body.contains(slot))return;const m=$('.mic',slot);if(m&&!m.classList.contains('rec'))micToggle(m)}
async function shGhost(k){const [id]=D.SHADOW[k],card=$(`.shc[data-k="${k}"]`),slot=$('.shslot',card);const n=NAV;
 slot.innerHTML=`<div class="tip">👻 Speak <b>with</b> the voice. Ready…</div><div style="color:var(--violet);font-size:46px;text-align:center;font-family:var(--hd);font-weight:800" id="gc"></div>`;
 for(const s of ['3','2','1']){if(n!==NAV)return;const g=$('#gc',slot);if(g)g.textContent=s;SFX.beep();await sleep(650)}const g=$('#gc',slot);if(g)g.textContent='Speak!';SFX.go();
 await capStart({free:true,maxMs:30000,noSR:true,autoStop:false});const okp=await playSrc(AUD[id],null,rate());if(!okp){await capStop(true);if(document.body.contains(slot))slot.innerHTML='';return}await sleep(700);const cc=await capStop(true);if(n!==NAV)return;
 const a=analyze(cc);if(cc.fail){slot.innerHTML=fbHTML({},cc);return}if(a.silent||!a.span){slot.innerHTML=fbHTML({silent:true});return}
 const ratio=a.span/(dur(id)/rate());const sc=Math.max(20,Math.round(100-Math.abs(1-ratio)*140));if(cc.blob)recPut('shg_'+k,'Together · '+lineOf(id).text.slice(0,30),cc.blob);SFX.ok();slot._blob=cc.blob;
 slot.innerHTML=`<div class="fb pop"><div class="fbtop"><div class="ring" style="--p:${sc};--rc:${sc>=80?'var(--ok)':'var(--honey)'}"><b>${sc}</b></div><div style="flex:1"><b>Together score</b><br>${ratio<.8?'You finished too early. Stay with the voice!':ratio>1.2?'You were behind. Start with the voice!':'Great! You spoke together with the film.'}</div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="mbtn" data-act="duet" data-k="${k}">${ICON.ear} Hear us together</button><button class="mbtn" data-act="shghost" data-k="${k}">${ICON.redo} Again</button></div></div>`}
async function duet(k){const [id]=D.SHADOW[k],slot=$(`.shc[data-k="${k}"] .shslot`);if(!slot._blob)return;stopAudio();AU2.src=URL.createObjectURL(slot._blob);AU2.volume=S.vol;AU2.playbackRate=1;const p=playSrc(AUD[id],null,rate());AU.volume=S.vol*.8;try{await AU2.play()}catch(e){}await p}
function dubStudio(v,arg){const sc=D.DUB.find(s=>s.id===arg.s);DB4={sc,role:arg.r,res:{}};
 v.innerHTML=`<div class="backbar"><button class="btn sec" data-act="dubback">${ICON.back} Scenes</button><div class="mtitle">🎬 ${esc(sc.title)} · You are ${arg.r}</div></div>
 <div class="film"><img src="${IMG('poster')}" alt=""><div class="recdot" id="recdot">REC</div><div class="subt hidden" id="sub"></div><div class="count hidden" id="cnt"></div></div>
 <div class="tl" id="tl">${sc.segs.map((s,j)=>{const sp=L[s[0]].spk,c=spk(sp)[1];return `<button style="--c:${c}" class="${sp===arg.r?'me':''}" data-act="dubseg" data-j="${j}">${j+1} · ${sp}</button>`}).join('')}</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn red" data-act="dubrun">🎬 Action!</button><button class="btn honey hidden" id="prem" data-act="dubprem">🍿 Watch my scene</button></div>
 <div class="ar" style="text-align:center;margin-top:6px">اضغط Action. عندما يظهر سطرك باللون البرتقالي، قله بعد العدّ ٣-٢-١.</div><div id="dubmic"></div><div id="dubsum"></div>`}
function subShow(j,mine){const s=DB4.sc.segs[j];const l=L[s[0]];const el=$('#sub');if(!el)return;el.classList.remove('hidden');el.classList.toggle('mine',!!mine);el.innerHTML=`<small>${mine?'YOUR LINE · '+l.spk.toUpperCase():l.spk.toUpperCase()}</small>${esc(l.text)}`;$$('#tl button').forEach(b=>b.classList.toggle('cur',+b.dataset.j===j))}
function dubMine(j,n){return new Promise(async res=>{const s=DB4.sc.segs[j],id='r'+s[0],text=L[s[0]].text;subShow(j,true);const cnt=$('#cnt');
 for(const x of ['3','2','1']){if(n!==NAV)return res(null);cnt.classList.remove('hidden');cnt.textContent=x;SFX.beep();await sleep(650*pace())}cnt.textContent='';cnt.classList.add('hidden');if(n!==NAV)return res(null);SFX.go();
 const key='dub_'+DB4.sc.id+DB4.role+j;TASKS[key]={target:text,modelId:id,forceRec:true,maxMs:Math.max(8000,dur(id)*3000+3000),label:`Scene · ${DB4.sc.title} · ${L[s[0]].spk} ${j+1}`,done:(R,cc)=>{$('#recdot').classList.remove('on');DB4.res[j]={blob:cc.blob,score:R.parts.length?R.score:null};
   const b=$(`#tl button[data-j="${j}"]`);if(b){$$('b',b).forEach(x=>x.remove());if(R.parts.length)b.insertAdjacentHTML('beforeend',`<b>${R.score}</b>`)}setTimeout(()=>res(R),900)}};
 $('#dubmic').innerHTML=micHTML(key,true);$('#recdot').classList.add('on');micToggle($('#dubmic .mic'))})}
async function dubRun(only){const n=NAV,sc=DB4.sc;$('#dubsum').innerHTML='';
 for(let j=0;j<sc.segs.length;j++){if(n!==NAV)return;if(only!==undefined&&j!==only)continue;const sp=L[sc.segs[j][0]].spk;
  if(sp===DB4.role){const R=await dubMine(j,n);if(!R||n!==NAV)return}else{subShow(j,false);const ok=await play('r'+sc.segs[j][0]);if(!ok||n!==NAV)return;await sleep(150)}}
 $('#sub').classList.add('hidden');$$('#tl button').forEach(b=>b.classList.remove('cur'));dubSummary()}
function dubSummary(){const mine=DB4.sc.segs.map((s,j)=>L[s[0]].spk===DB4.role?j:-1).filter(j=>j>=0);const done=mine.filter(j=>DB4.res[j]);if(done.length<mine.length)return;
 $('#prem').classList.remove('hidden');const sc=done.map(j=>DB4.res[j].score).filter(x=>x!=null);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0;const st=sc.length?starsOf(avg):1;
 const k=DB4.sc.id+DB4.role;S.prog.s6.dub[k]=Math.max(S.prog.s6.dub[k]||0,st);save();teamAward(st);SFX.clap();
 $('#dubsum').innerHTML=`<div class="card" style="padding:14px;margin-top:12px;text-align:center"><div class="hd" style="font-size:22px">That's a wrap! 🎬</div>${sc.length?`<div>Your score: <b>${avg}%</b></div>`:'<div>All your lines are recorded.</div>'}<div class="stars3">${starHTML(st)}</div><p style="margin:6px 0">Tap 🍿 to watch the scene with your voice. Tap your line above to say it again.</p></div>`}
async function dubPrem(){const n=NAV,sc=DB4.sc;SFX.clap();for(let j=0;j<sc.segs.length;j++){if(n!==NAV)return;const mine=L[sc.segs[j][0]].spk===DB4.role;subShow(j,mine);
 const ok=mine&&DB4.res[j]&&DB4.res[j].blob?await playBlob(DB4.res[j].blob):await play('r'+sc.segs[j][0]);if(!ok||n!==NAV)return;await sleep(120)}$('#sub').classList.add('hidden');$$('#tl button').forEach(b=>b.classList.remove('cur'));SFX.clap()}
/* ===== S7 TALK ROCK ===== */
let TK={cat:null,q:null};const CATS=[['scene','🎬 The scene','المشهد'],['me','🙋 About me','عنّي'],['dino','🦖 Dinosaurs','الديناصورات']];
R_.s7=v=>{const p=S.prog.s7;
 v.innerHTML=backbar('Stop 7 · Talk Rock','s7')+`<div class="card" style="padding:16px;text-align:center"><div class="dice" id="dice"><span>?</span></div>
 <button class="btn" style="background:var(--ink);font-size:17px" data-act="roll">🎲 Roll the dino dice</button><div style="margin-top:8px;font-size:13.5px;color:var(--muted)">or choose: ${CATS.map(c=>`<button class="mbtn" data-act="tcat" data-v="${c[0]}">${c[1]}</button>`).join(' ')}</div>
 <div style="margin-top:8px">${Object.keys(p).length} / 12 questions answered ${starHTML(misStars('s7'))}</div></div><div id="tq"></div>
 <div class="card" style="padding:16px;margin-top:14px"><div class="hd" style="font-size:19px">🦕 Dino chart: names & words <span class="ar">أسماء وكلمات الديناصورات</span></div><img src="${IMG('names')}" alt="Dinosaur names" style="width:100%;max-width:560px;display:block;margin:8px auto;border-radius:12px">
 <div class="tip">🔊 Listen and repeat the names (Audio 3). <span class="ar">استمع وردّد الأسماء</span></div>
 <div class="chart">${D.CHART.map((c,i)=>`<div class="crow"><div class="cname"><button class="play sm" data-act="say" data-id="n${i}">${ICON.play}</button><div><b>${c[0]}</b><br><small>${esc(c[1])}</small><br><small class="pr">🔈 ${esc(c[2])}</small></div></div><div class="cw"><b>Nouns:</b> ${esc(c[3])}</div><div class="cw"><b>Verbs:</b> ${esc(c[4])}</div><div class="cw"><b>Adjectives:</b> ${esc(c[5])}</div></div>`).join('')}</div></div>`;autoIntro('s7')};
async function tkRoll(cat){const d=$('#dice');if(!d)return;SFX.whoosh();d.classList.add('rolling');const n=NAV;for(let k=0;k<10;k++){if(n!==NAV)return;d.innerHTML=`<span>${CATS[k%3][1].split(' ')[0]}</span>`;SFX.tick();await sleep(70+k*12)}
 const c=cat||CATS[Math.floor(Math.random()*3)][0];d.classList.remove('rolling');const ci=CATS.find(x=>x[0]===c);d.innerHTML=`<span>${ci[1].split(' ')[0]}</span><small>${ci[1].slice(3)}</small>`;SFX.clap();
 const pool=D.TALK.map((t,i)=>[t,i]).filter(([t,i])=>t[0]===c);const fresh=pool.filter(([t,i])=>!S.prog.s7[i]);const pick=(fresh.length?fresh:pool)[Math.floor(Math.random()*(fresh.length||pool.length))];tkShow(pick[1])}
function tkShow(i){const t=D.TALK[i];const r=i%2?'B':'A';
 TASKS['tk'+i]={free:true,maxMs:90000,minWords:20,timer:'#tkt',lessonWords:true,label:'Talk · Q'+(i+1),expect:t[2],done:R=>{if(R.silent)return;S.prog.s7[i]=1;save();teamAward(R.noSR?1:Math.max(1,starsOf(R.score)));setTimeout(()=>react(R.noSR||R.score>=60),400)}};
 $('#tq').innerHTML=`<div class="card pop" style="padding:16px;margin-top:14px;border-top:6px solid var(--ink)"><div class="show"><span class="hav ${r} big">${D.HOSTS[r][0]}</span><div class="bubble" style="flex:1"><button class="play ${r==='B'?'blue':''}" data-act="say" data-id="tq${i}">${ICON.play}</button><span><b>${D.HOSTS[r]}:</b> ${esc(t[1])}</span></div></div>
 <div class="frame" style="margin-top:10px">💬 ${esc(t[3])}</div><div style="text-align:center;margin-top:8px"><div class="timer" id="tkt">0:00</div><small>aim: 30–60 seconds</small></div>${micHTML('tk'+i,true)}
 <div style="text-align:center"><button class="btn sec" data-act="roll">🎲 Next question</button></div></div>`;const n=NAV;setTimeout(()=>{if(n===NAV)play('tq'+i,$(`[data-id="tq${i}"]`))},300);$('#tq').scrollIntoView({behavior:'smooth',block:'start'})}
/* ===== S8 STONE SUMMARY ===== */
const PRES=/\b(talks|mentions|shows|is|are|has|have|meets|meet|lose|loses|want|wants|feels|feel|walks|walk|goes|go|says|can|cannot|believe|think|learn|learns|helps|help|travel|travels|tells|need|needs|lives|live|finds|find)\b/i;
R_.s8=v=>{const p=S.prog.s8;
 v.innerHTML=backbar('Stop 8 · Stone Summary','s8')+`<div class="card" style="padding:16px"><div class="hd" style="font-size:18px">✍️ Write a summary of the scene. Use the present simple. <span class="ar">اكتب ملخصاً بزمن المضارع البسيط</span></div>
 <div class="starters">${[['The video talks about','الفيديو يتحدث عن'],['It also mentions that','وأيضاً يشير إلى'],['I believe that','أعتقد أن'],['Therefore,','لذلك (انصح)']].map(([e,a])=>`<button class="mbtn" data-act="ins" data-v="${esc(e)}">+ ${esc(e)} <span class="ar" style="display:inline">${a}</span></button>`).join('')}</div>
 <div class="tablet"><textarea id="sumt" placeholder="The video talks about…">${esc(p.text||'')}</textarea></div><div id="sumchk"></div>
 <div style="text-align:center;margin-top:8px"><button class="btn" style="background:var(--red);box-shadow:0 3px 0 var(--redd)" data-act="sumcheck">Check my summary</button></div><div id="sumnext"></div></div><div id="cert"></div>`;
 $('#sumt').addEventListener('input',sumLive);sumLive();autoIntro('s8')};
function sumChecks(t){const w=toks(t);const used=HIVEFORMS.filter(h=>h.f.some(f=>hasWord(t,f))).map(h=>h.w);
 return [[/the video talks about/i.test(t),'The video talks about…'],[/it also mentions that/i.test(t),'It also mentions that…'],[/i believe that/i.test(t),'I believe that…'],[/therefore/i.test(t),'Therefore, (advice)'],[PRES.test(t),'Present simple verbs'],[w.length>=40,'40+ words ('+w.length+')'],[used.length>=2,used.length?'Lesson words: '+used.slice(0,4).join(', '):'2 lesson words']]}
function sumLive(){const t=$('#sumt').value;S.prog.s8.text=t;save();$('#sumchk').innerHTML=`<div style="margin-top:8px">${sumChecks(t).map(c=>`<span class="chip ${c[0]?'ok':''}">${c[0]?'✓':'○'} ${esc(c[1])}</span>`).join('')}</div>`}
function sumCheck(){const t=$('#sumt').value.trim();const ch=sumChecks(t);const ok=ch.filter(c=>c[0]).length;const g=grammar(t);
 if(ok<6){SFX.no();$('#sumnext').innerHTML=`<div class="tip">Almost! Complete the grey points above.${g.length?'<br>'+g.map(x=>`<s>${esc(x.bad)}</s> → <b>${esc(x.fix)}</b> <small>${esc(x.note)}</small>`).join('<br>'):''}</div>`;return}
 SFX.win();react(true);TASKS.sread={target:t,label:'My summary (read aloud)',maxMs:150000,free:true,done:R=>{if(R.silent)return;S.prog.s8.read=1;save();$('#sthank').classList.remove('hidden')}};
 TASKS.sthx={free:true,maxMs:40000,label:'Thank you',expect:[['Thank you',['thank','thanks','grateful','appreciate']]],done:R=>{if(R.silent)return;S.prog.s8.st=3;save();sumCert()}};
 $('#sumnext').innerHTML=`<div class="card pop" style="padding:14px;margin-top:12px;box-shadow:none;border:1.5px dashed #E9CFA3">${g.length?`<div class="tip">${g.map(x=>`<s>${esc(x.bad)}</s> → <b>${esc(x.fix)}</b> <small>${esc(x.note)}</small>`).join('<br>')}</div>`:''}
 <div class="hd" style="font-size:17px">🗣 Read your summary out loud <span class="ar">اقرأ ملخصك بصوت عالٍ</span></div><button class="play sm" data-act="say" data-id="sum_read" style="margin:6px 0">${ICON.play}</button>${micHTML('sread',true)}
 <div id="sthank" class="hidden"><div class="hd" style="font-size:17px;margin-top:10px">🙏 Say thank you in your own way, and sit! <span class="ar">قل شكراً بطريقتك ثم اجلس</span></div><div class="frame">Thank you for listening! · Thanks a lot, everyone! · I really appreciate your time.</div>${micHTML('sthx',true)}</div></div>`;
 S.prog.s8.st=Math.max(S.prog.s8.st||0,2);save();setTimeout(()=>play('sum_read'),600)}
function sumCert(){SFX.win();confetti();const tot=MIS.map(m=>misStars(m[0]));
 $('#cert').innerHTML=`<div class="card diploma" style="margin-top:16px"><div class="hd" style="font-size:14px;letter-spacing:.2em;color:var(--muted)">MYALM EDUCATION · LESSON 1 · LEVEL 2</div><div class="hd" style="font-size:clamp(24px,5vw,36px);margin:6px 0">🏞 Great Valley Explorer</div><div class="dstamp">YOU MADE IT!</div>
 <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px">${MIS.map(([id,c,t],i)=>`<span class="chip" style="border-color:${c}">${t} ${starHTML(tot[i])}</span>`).join('')}</div>
 <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn sec" data-act="recs">${ICON.tape} My recordings</button><button class="btn sec" data-act="go" data-s="hw">✎ Homework</button><button class="btn" data-act="home">${ICON.home} The trail</button></div></div>`;
 playDial('fin');$('#cert').scrollIntoView({behavior:'smooth',block:'start'})}
/* ===== HW TRANSLATION TRACKS ===== */
R_.hw=v=>{const p=S.prog.hw;p.ans=p.ans||{};
 v.innerHTML=backbar('Homework · Translation Tracks','hw')+`<div class="tip" style="margin-bottom:12px">📝 Focus on the main idea: read the Arabic, explain it in your mind, then write it in simple English. Use the glossary words. <span class="ar" style="display:block">ركّز على الفكرة الرئيسية، ثم اكتبها بإنجليزية بسيطة مستخدماً كلمات القاموس.</span></div>
 <div class="hwlist">${D.HW.map((h,i)=>`<div class="card hwc" data-i="${i}"><div class="hwq"><span class="hwn">${i+1}</span><span class="ar" style="display:block;font-size:17px;color:#3C2F25">${esc(h[0])}</span></div>
 <textarea class="hwin" data-i="${i}" placeholder="Write it in English…">${esc(p.ans[i]||'')}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="mbtn" data-act="hwchk" data-i="${i}">✓ Check</button>${p[i]?'<span class="chip ok">✓ done</span>':''}</div><div class="hwres"></div></div>`).join('')}</div>
 <div style="text-align:center;margin-top:14px"><button class="btn" data-act="hwcopy">📋 Copy all my answers</button></div>`;
 $$('.hwin').forEach(t=>t.addEventListener('input',()=>{S.prog.hw.ans[t.dataset.i]=t.value;save()}));autoIntro('hw')};
function hwChk(i){const h=D.HW[i],t=$(`.hwin[data-i="${i}"]`).value.trim(),box=$(`.hwc[data-i="${i}"] .hwres`);if(toks(t).length<3){toast('Write your translation first');return}
 const used=h[2].filter(k=>hasWord(t,k));const g=grammar(t);
 box.innerHTML=`<div class="fb pop"><span class="chip ${used.length?'ok':'no'}">${used.length?'✓ You used: '+used.join(', '):'✗ Try to use: '+h[2].join(' / ')}</span>${g.map(x=>`<div class="gfix"><s>${esc(x.bad)}</s> → <b>${esc(x.fix)}</b> <small>${esc(x.note)}</small></div>`).join('')}
 <div class="said" style="display:flex;gap:8px;align-items:center"><button class="play sm" data-act="say" data-id="hm${i}">${ICON.play}</button><span><b>Model answer:</b> ${esc(h[1])}</span></div>
 <div style="margin-top:6px;font-size:13.5px"><b>Same idea as the model?</b> <button class="mbtn" data-act="hwself" data-i="${i}" data-v="1">✓ Yes</button> <button class="mbtn" data-act="hwself" data-i="${i}" data-v="0">✗ Not yet</button></div></div>`}
