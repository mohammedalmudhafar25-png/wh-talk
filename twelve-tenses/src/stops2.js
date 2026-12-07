/* ================= v2: step-by-step stops (Listen → Learn → Speak → Write) ================= */
MIS[0][3]='Two questions unlock all 12 tenses. Discover them, build them, say them, then write them from dictation.';
MIS[1][3]='Learn the helper-verb fingerprints, then solve 17 audio cases: catch the tense, echo it, write it.';
MIS[2][3]='Match time clues to tenses, shift ideas into the right tense aloud and in writing, then beat the clock.';
MIS[3][3]='14 sick sentences with real B2 mistakes. Hear it, find the error, say the cure, write the prescription.';
MIS[4][3]='“Are you the same person?” Listen to a model, plan, speak with a live coach, then write your answer.';
MIS[5][3]='Past, present and future worlds. Listen to the start, add lines by voice, then write the ending.';
MIS[6][3]='Big What-if questions. Plan, speak to light up the 12-tense board, then write your opinion.';
const MACHINE2=MACHINE.replace('translate(95 250)','translate(95 292)').replace('viewBox="0 0 450 300"','viewBox="0 0 450 304"');
const cnt=o=>Object.keys(o||{}).length;
function misStars(id){const p=S.prog[id]||{};switch(id){
 case 'm1':{const c=cnt(p.said),b=p.bc||0,d=cnt(p.dict);return (c>=6?1:0)+(c>=12&&b>=3?1:0)+(d>=6?1:0)}
 case 'm2':{const f=cnt(p.ft),N=D.DETECT.length;return f>=N-3?3:f>=10?2:f>=5?1:0}
 case 'm3':{const o=cnt(p.ok),w=cnt(p.wr),j=p.jump||0;return (o>=8?1:0)+(w>=8?1:0)+(j>=8?1:0)}
 case 'm4':{const c=cnt(p.cured),w=cnt(p.wr);return (c>=7?1:0)+(c>=13?1:0)+(w>=10?1:0)}
 case 'm5':{const q=Object.values(p.q||{}).filter(x=>x>=60).length,w=cnt(p.w);return (q>=1?1:0)+(q>=3?1:0)+(w>=2?1:0)}
 case 'm6':return Math.min(3,new Set([...Object.keys(p.w||{}),...Object.keys(p.end||{})]).size)
 case 'm7':{const b=Math.max(p.best||0,p.bestW||0);return b>=8?3:b>=6?2:b>=4?1:0}}return 0}
const SKILLROW=`<div class="skillrow">${[['ear','Listen','LISTEN'],['bulb','Learn','LEARN'],['mic','Speak','SPEAK'],['pen','Write','WRITE']].map(([i,l,k],n)=>`<div class="sk" style="--k:${SKILL[k]}"><span>${SKI[i]}</span><b>${l}</b></div>${n<3?'<i class="skarr">→</i>':''}`).join('')}</div>`;
/* ================= HUB ================= */
R_.hub=v=>{const tot=MIS.reduce((s,m)=>s+misStars(m[0]),0);
 v.innerHTML=`<section class="hero2"><div class="h2text"><div class="lvl"><span>LESSON 15</span><span>B2+</span><span>LEVEL 4</span><span>GRAMMAR × SPEAKING</span></div>
 <h1>What If…?<br><em>The 12-Tense Time Machine</em></h1>
 <p class="sub">Two questions unlock all twelve English tenses. Then you listen, speak and write with them, one clear step at a time.</p><div class="ar" style="color:#e4dcff">سؤالان فقط يفتحان لك الأزمنة الاثني عشر، ثم تستمع وتتكلم وتكتب بها خطوة بخطوة.</div>
 ${dialHTML('hub')}<div class="row" style="margin-top:14px"><button class="btn sun big" data-act="go" data-s="${MIS.find(m=>misStars(m[0])<3)?.[0]||'m1'}">${tot?'Continue the journey':'Start the Time Map'} ${ICON.next}</button><span class="jstars">${tot} / 21 ★</span></div></div>${MACHINE2}</section>
 <div class="howto"><div class="hd" style="font-size:15px">Every stop follows the same path</div>${SKILLROW}</div>
 <div class="secret"><div class="q"><b>1 · WHEN?</b><div class="row" style="margin-top:6px">${D.TIMES.map(([t,n,ar])=>`<span class="tp ${({a:'P',p:'N',f:'F'})[t]} lit">${n} <span class="ar" style="color:#fff;font-size:12px">${ar}</span></span>`).join('')}</div></div>
 <div class="q"><b>2 · HOW do you see the action?</b><div class="aspects">${D.ASPECTS.map(a=>`<div><span class="tl-mini">${tlSVG('p'+a[0],true)}</span><b>${a[1]}</b> ${a[2]}</div>`).join('')}</div></div></div>
 <div class="stops">${MIS.map(([id,c,t,d,tags],i)=>{const s=misStars(id);return `<button class="stop ${s>=3?'full':''} ${i===0&&!tot?'first':''}" style="--c:${c}" data-act="go" data-s="${id}"><div class="ic">${SIC[id]}</div><div><h3>${t}</h3><p>${d}</p><div class="stepdots">${D.STEPS[id].map(x=>`<span style="--k:${SKILL[x[2].split(' ')[0]]}" title="${x[1]}">${SKI[x[0]]}</span>`).join('')}</div>${starHTML(s)}</div><span class="num">${i+1}</span></button>`}).join('')}</div>
 <div class="row center" style="margin-top:18px"><button class="btn sun" data-act="cert">🎓 My Time Master certificate</button></div><div id="cert"></div>`;
 autoIntro('hub')};
/* ================= STOP 1 · TIME MAP ================= */
M1.tried=M1.tried||{};M1.si=0;M1.di=0;
R_.m1=v=>{const p=S.prog.m1;p.said=p.said||{};p.open=p.open||{};p.dict=p.dict||{};
 v.innerHTML=stopShell('m1','The Time Map','Two questions unlock all twelve tenses. Discover them, build them, say them and write them.','سؤالان يفتحان الأزمنة الاثني عشر: اكتشفها، ركّبها، انطقها، ثم اكتبها.');goStep('m1',SI.m1||0,true);autoIntro('m1')};
function s0card(c){const x=D.T[c];return `<div class="s0card ${TCLS(c)} pop"><div class="dhead"><div class="dname">${x[0]}</div><span class="ar" style="font-size:1.1em">${x[1]}</span><button class="play sm" data-act="say" data-id="tn_${c}">${ICON.play}</button></div>${tlSVG(c)}<div class="formula">${x[2].split(' · ').map(f=>`<span>${esc(f)}</span>`).join('')}</div><p style="margin:4px 0"><b>Use it for:</b> ${esc(x[3])}</p><div class="exline"><button class="play sm" data-act="say" data-id="te_${c}_0">${ICON.play}</button><span class="tx">${hlTense(x[5],[c])}</span></div></div>`}
STEPR.m1=[
 b=>{b.innerHTML=hostLine('m1',0)+`<div class="card pad"><div class="qrow"><span class="ql">1 · WHEN?</span>${D.TIMES.map(([t,n,ar])=>`<button class="qbtn big ${({a:'P',p:'N',f:'F'})[t]} ${M1.t===t?'on':''}" data-act="s0t" data-v="${t}">${n}<small class="ar" style="display:block">${ar}</small></button>`).join('')}</div>
  <div class="qrow"><span class="ql">2 · HOW?</span>${D.ASPECTS.map(([a,n,en,ar])=>`<button class="qbtn ${M1.a===a?'on':''}" data-act="s0a" data-v="${a}"><span class="tl-mini">${tlSVG('p'+a,true)}</span>${n}<small>${en}</small></button>`).join('')}</div>
  <div class="eq"><span>${M1.t?D.TIMES.find(x=>x[0]===M1.t)[1]:'WHEN?'}</span>+<span>${M1.a?D.ASPECTS.find(x=>x[0]===M1.a)[1]:'HOW?'}</span>=<b>${M1.t&&M1.a?TN(M1.t+M1.a):'?'}</b></div>
  <div id="s0out">${M1.t&&M1.a?s0card(M1.t+M1.a):`<div class="empty">Pick one time and one way of seeing the action. Try at least three combinations. <span class="ar">اختر زمنًا وطريقة رؤية، وجرّب ثلاث تركيبات على الأقل.</span></div>`}</div><div class="row"><span class="chip">Tried: ${Math.min(cnt(M1.tried),3)} / 3${cnt(M1.tried)>=3?" ✓":""}</span></div></div>`+nextBtn('m1')},
 b=>{const p=S.prog.m1,mk={};D.ORDER.forEach(c=>{if(p.open[c])mk[c]='done'});b.innerHTML=hostLine('m1',1)+`<div class="card pad" id="m1v">${gridHTML({mark:mk})}<div class="row"><span class="chip">Opened: ${cnt(p.open)} / 12</span><span style="font-size:13px;color:var(--muted)">Tap a card. Listen to both examples.</span></div></div><div id="m1d"></div>`+nextBtn('m1');if(M1.c)m1Open(M1.c,true)},
 b=>{b.innerHTML=hostLine('m1',2)+`<div id="m1v"></div>`+nextBtn('m1');m1Build()},
 b=>{b.innerHTML=hostLine('m1',3)+`<div id="m1sp"></div>`+nextBtn('m1');m1Speak()},
 b=>{b.innerHTML=hostLine('m1',4)+`<div id="m1dict"></div>`+nextBtn('m1');m1Dict()}];
function m1Open(c,noScroll){M1.c=c;$$('#m1v .cell').forEach(b=>b.classList.toggle('sel',b.dataset.c===c));const p=S.prog.m1;if(!p.open[c]){p.open[c]=1;save();const cell=$(`#m1v .cell[data-c="${c}"]`);cell&&cell.classList.add('done');if(cnt(p.open)>=6)stepDone('m1',1);const ch=$('#m1v .chip');if(ch)ch.textContent='Opened: '+cnt(p.open)+' / 12'}
 const x=D.T[c],el=$('#m1d');if(!el)return;
 el.innerHTML=`<div class="card detail ${TCLS(c)} pop"><div class="dhead"><div class="dname">${x[0]}</div><button class="play sm" data-act="say" data-id="tn_${c}">${ICON.play}</button></div><div class="ar" style="font-size:1.05em">${x[1]} · ${x[7]}</div>
 ${tlSVG(c)}<div class="formula">${x[2].split(' · ').map(f=>`<span>${esc(f)}</span>`).join('')}</div>
 <p style="margin:6px 0"><b>Use it for:</b> ${esc(x[3])}</p><div><b style="font-size:13px">Signal words:</b> ${x[4].map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div>
 ${[0,1].map(k=>`<div class="exline"><button class="play sm" data-act="say" data-id="te_${c}_${k}">${ICON.play}</button><span class="tx">${hlTense(x[5+k],[c])}</span></div>`).join('')}
 <div class="row" style="margin-top:10px"><button class="btn sm sec" data-act="m1step" data-v="-1">${ICON.back} Previous</button><button class="btn sm" data-act="m1step" data-v="1">Next tense ${ICON.next}</button></div></div>`;
 if(!noScroll)el.scrollIntoView({behavior:'smooth',block:'start'});later(()=>play('tn_'+c),250)}
function m1Speak(){const el=$('#m1sp');if(!el)return;const p=S.prog.m1,c=D.ORDER[M1.si],x=D.T[c],key='m1s_'+c;
 TASKS[key]={target:x[5],tense:c,modelId:'te_'+c+'_0',label:'Time Map · say '+x[0],done:R=>{if(R.noSR||(R.score>=60&&R.thit&&R.thit.length)){const first=!p.said[c];p.said[c]=1;save();if(first){teamAward(1);toast(x[0]+' ★ '+cnt(p.said)+'/12')}if(cnt(p.said)>=8)stepDone('m1',3);if(cnt(p.said)===12){confetti();SFX.win()}
   later(()=>{const nx=D.ORDER.findIndex((z,i)=>i>M1.si&&!p.said[z]);if(nx>=0){M1.si=nx;m1Speak()}},2200)}}};
 const mk={};D.ORDER.forEach(z=>{if(p.said[z])mk[z]='done'});mk[c]=(mk[c]||'')+' sel';
 el.innerHTML=`<div class="card pad"><div class="row"><b style="flex:1">Say it · ${M1.si+1} / 12</b><span class="chip">${cnt(p.said)} said ★</span></div><div class="prog" style="margin:6px 0 10px"><i style="width:${cnt(p.said)/12*100}%"></i></div>
 <div class="sayc ${TCLS(c)}">${tp(c,'lit')}<div class="saytx">${hlTense(x[5],[c])}</div><div class="row center"><button class="play" data-act="say" data-id="te_${c}_0">${ICON.play}</button><span style="font-size:13px;color:var(--muted)">Listen, then say it with the same rhythm.</span></div>${micHTML(key,true,'Say the sentence')}</div>
 <div class="row center"><button class="btn sm sec" data-act="m1si" data-v="-1">${ICON.back}</button><button class="btn sm vio" data-act="m1si" data-v="1">Next ${ICON.next}</button></div>
 <div style="margin-top:10px">${gridHTML({mini:true,act:'m1sj',svg:false,mark:mk})}</div></div>`}
function m1Dict(){const el=$('#m1dict');if(!el)return;const p=S.prog.m1,c=D.ORDER[M1.di],x=D.T[c],key='m1d_'+c;
 el.innerHTML=`<div class="card pad"><div class="row"><b style="flex:1">Dictation · ${M1.di+1} / 12</b><span class="chip">${cnt(p.dict)} correct ✍️</span></div><div class="prog" style="margin:6px 0 10px"><i style="width:${cnt(p.dict)/12*100}%"></i></div>
 <div class="dictc"><button class="play big" data-act="say" data-id="te_${c}_1">${ICON.play}</button><div><b>Listen and write the full sentence.</b><div style="font-size:13px;color:var(--muted)">Hint: it is in the ${p.dict[c]||M1.dh?TN(c):'… (tap “Which tense?”)'}</div><button class="btn sm sec" data-act="m1dh">⏳ Which tense?</button><div class="ar">استمع واكتب الجملة كاملة كما سمعتها.</div></div></div>
 ${writeHTML(key,{target:x[6],tense:c,audio:'te_'+c+'_1',label:'Dictation',done:ok=>{const o=WT[key];if(ok&&!o.shown){const first=!p.dict[c];p.dict[c]=1;save();if(first)teamAward(o.hinted?1:2);if(cnt(p.dict)>=6)stepDone('m1',4);later(()=>{if(M1.di<11){M1.di++;M1.dh=false;m1Dict()}},1800)}}})}
 <div class="row center"><button class="btn sm sec" data-act="m1di" data-v="-1">${ICON.back}</button><button class="btn sm vio" data-act="m1di" data-v="1">Next sentence ${ICON.next}</button></div></div>`;
 later(()=>play('te_'+c+'_1'),500)}
/* builder: count a solved challenge as step progress */
const _m1Build=m1Build;m1Build=function(){_m1Build();if((S.prog.m1.bc||0)>=3)stepDone('m1',2)};
/* ================= STOP 2 · TIME DETECTIVE ================= */
R_.m2=v=>{const p=S.prog.m2;p.ft=p.ft||{};p.wr=p.wr||{};if(!DT||DT.order.length!==D.DETECT.length)DT={i:0,score:0,streak:0,tries:0,rev:false,order:[...D.DETECT.keys()]};
 v.innerHTML=stopShell('m2','Time Detective','Every tense leaves fingerprints. Learn them, then catch the tense in 17 hidden sentences, echo them and write them.','لكل زمن بصمة: تعلّمها، ثم التقط الزمن في 17 جملة مسموعة، كرّرها واكتبها.');goStep('m2',SI.m2||0,true);autoIntro('m2')};
STEPR.m2=[
 b=>{b.innerHTML=hostLine('m2',0)+`<div class="card pad"><div class="prints">${D.TIMES.map(([t,tn])=>`<div class="pcol ${({a:'P',p:'N',f:'F'})[t]}"><div class="ph">${tn}</div>${D.ASPECTS.map(([a])=>{const c=t+a;return `<button class="print" data-act="say" data-id="te_${c}_0" title="Hear an example"><b>${TN(c).replace(/^(Past|Present|Future) /,'')}</b><span>${esc(D.PRINTS[c])}</span><i>${ICON.play}</i></button>`}).join('')}</div>`).join('')}</div>
  <div class="note" style="margin-top:12px"><b>Listening tips:</b> the helper verbs are short and often contracted. Listen for <b>'ve</b> (have), <b>'s</b> (is / has), <b>'d</b> (had / would) and <b>'ll</b> (will), then for <b>been</b> and <b>-ing</b>.<div class="ar">أفعال المساعدة قصيرة وغالبًا مختصرة: انتبه إلى ve' و s' و d' و ll'، ثم been و ing.</div></div></div>`+nextBtn('m2');stepDone('m2',0)},
 b=>{b.innerHTML=hostLine('m2',1)+`<div id="dtbox"></div>`;dtCase()},
 b=>{const f=cnt(S.prog.m2.ft),N=D.DETECT.length;b.innerHTML=hostLine('m2',2)+`<div class="card cert" style="border-color:var(--ink)"><div class="hd" style="font-size:28px">Detective report</div><p>Score: <b>${DT.score}</b> / ${N*2} · First-try catches: <b>${f}</b> / ${N} · Sentences written: <b>${cnt(S.prog.m2.wr)}</b></p>${starHTML(misStars('m2'))}<div class="row center" style="margin-top:12px"><button class="btn sec" data-act="dtagain">🔀 New investigation (shuffled)</button><button class="btn vio" data-act="go" data-s="m3">Next stop: Tense Shifter ${ICON.next}</button></div></div>`;if(DT.i>=N-1)stepDone('m2',2)}];
function dtCase(){const el=$('#dtbox');if(!el)return;DT.tries=0;DT.rev=false;const N=D.DETECT.length,i=DT.order[DT.i],d=D.DETECT[i];
 el.innerHTML=`<div class="row" style="margin-bottom:10px"><b>Case ${DT.i+1} / ${N}</b><div class="prog"><i style="width:${DT.i/N*100}%"></i></div><span>Score <b id="dtsc">${DT.score}</b></span><span class="streak" id="dtst">🔥 ${DT.streak}</span></div>
 <div class="ministeps"><span class="on" id="ms1">① Catch the tense</span><span id="ms2">② Echo it</span><span id="ms3">③ Write it</span></div>
 <div class="case"><svg class="lens" viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3"><circle cx="20" cy="20" r="14"/><path d="M30 30l14 14"/></svg><div class="num">CASE FILE ${String(DT.i+1).padStart(2,'0')}</div>
 <div class="wavebar">${'<i></i>'.repeat(18)}</div><div class="row center"><button class="play" style="width:64px;height:64px" data-act="dtplay">${ICON.play}</button><button class="btn sm glass" data-act="dtclue">🔎 Clue</button></div>
 <div class="hidden-s" id="dts">${esc(d[1])}</div><div id="dtc" style="font-size:14px;color:#d9dcff"></div></div>
 <div class="card pad" style="margin-top:12px" id="dtq"><div class="row"><b style="flex:1">Which tense is it? Tap it, or say its name 🎤</b>${micHTML('dtname',false)}</div><div class="ar">اضغط على الزمن، أو قل اسمه بصوتك (مثلًا: past perfect)</div>${gridHTML({mini:true,act:'dtcell',svg:false})}</div><div id="dtres"></div>`;
 TASKS.dtname={hideFb:true,liveTZ:false,noSound:true,custom:c=>({parts:[]}),done:(R,c)=>{const code=TZ.fromName(c.text||'');if(code)dtAnswer(code);else if(c.text)toast('I heard “'+c.text+'”. Say e.g. “past perfect”.');else toast('Say the tense name, e.g. “present perfect continuous”.')}};
 later(()=>dtPlay(),500)}
function dtReveal(ok){DT.rev=true;const i=DT.order[DT.i],d=D.DETECT[i],c=d[0],p=S.prog.m2;$('#dts').classList.add('show');$('#dts').innerHTML=hlTense(d[1],[c]);const cell=$(`.cell[data-act=dtcell][data-c="${c}"]`);cell&&cell.classList.add('ok');
 $('#ms1').className='done';$('#ms2').className='on';const key='dte'+i;TASKS[key]={target:d[1],tense:c,modelId:'dt'+i,label:'Detective · case '+(i+1),done:()=>{$('#ms2')&&($('#ms2').className='done',$('#ms3').className='on')}};
 const last=DT.i+1>=D.DETECT.length;$('#dtsc')&&($('#dtsc').textContent=DT.score);$('#dtst')&&($('#dtst').textContent='🔥 '+DT.streak);
 $('#dtres').innerHTML=`<div class="detail card ${TCLS(c)} pop" style="margin-top:10px"><div class="verdict ${ok?'ok':'no'}">${ok?ICON.ok:ICON.no}<span>${ok?'Case closed!':'The answer:'} ${TN(c)} <span class="ar">${TAR(c)}</span></span></div>${tlSVG(c)}<div class="formula"><span>${esc(D.PRINTS[c])}</span><span>🔎 ${esc(d[3])}</span></div>
 <div class="twocol"><div><div class="row"><b>② Echo it</b><button class="play sm" data-act="say" data-id="dt${i}">${ICON.play}</button></div>${micHTML(key)}</div>
 <div>${writeHTML('dtw'+i,{target:d[1],tense:c,audio:'dt'+i,label:'③ Write it',done:ok2=>{if(ok2&&!WT['dtw'+i].shown){p.wr[i]=1;save();$('#ms3')&&($('#ms3').className='done')}}})}</div></div>
 <div class="row center"><button class="btn grad" data-act="dtnext">${last?'See the report':'Next case'} ${ICON.next}</button></div></div>`;
 $('#dtres').scrollIntoView({behavior:'smooth',block:'nearest'})}
/* ================= STOP 3 · TENSE SHIFTER ================= */
let CL={i:0,ok:0,tries:0,order:null};
R_.m3=v=>{const p=S.prog.m3;p.ok=p.ok||{};p.wr=p.wr||{};
 v.innerHTML=stopShell('m3','Tense Shifter','Time clues choose the tense. Match them, say them, write them, then race through all twelve.','الدليل الزمني يحدد الزمن: طابقه، قله، اكتبه، ثم تسابق عبر الأزمنة الاثني عشر.');goStep('m3',SI.m3||0,true);autoIntro('m3')};
STEPR.m3=[
 b=>{if(!CL.order)CL.order=shuf([...D.JUMP.keys()]);b.innerHTML=hostLine('m3',0)+`<div id="clue"></div>`+nextBtn('m3');clRender()},
 b=>{b.innerHTML=hostLine('m3',1)+`<div id="m3v"></div>`+nextBtn('m3');SH.mode='say';shRender()},
 b=>{b.innerHTML=hostLine('m3',2)+`<div id="m3w"></div>`+nextBtn('m3');shWrite()},
 b=>{b.innerHTML=hostLine('m3',3)+`<div id="m3v"></div>`+nextBtn('m3');jpIntro()}];
function clRender(){const el=$('#clue');if(!el)return;if(CL.i>=CL.order.length){el.innerHTML=`<div class="card pad center"><div class="hd" style="font-size:24px">Clue lab complete: ${CL.ok} / ${CL.order.length}</div>${starHTML(CL.ok>=11?3:CL.ok>=8?2:CL.ok>=4?1:0)}<div class="row center" style="margin-top:8px"><button class="btn sec" data-act="clagain">Play again</button></div></div>`;if(CL.ok>=8)stepDone('m3',0);return}
 const [c,clue]=D.JUMP[CL.order[CL.i]];CL.tries=0;
 el.innerHTML=`<div class="card pad"><div class="row"><b style="flex:1">Clue ${CL.i+1} / ${CL.order.length}</b><span class="chip">✓ ${CL.ok}</span></div><div class="cluebig"><span>${ICON.clock}</span>${esc(clue)}</div><p class="center" style="margin:6px 0 10px;color:var(--muted);font-weight:700">Which tense does this clue call for?</p>${gridHTML({mini:true,act:'clcell',svg:false})}<div id="clres"></div></div>`}
function clAnswer(code){const [c,clue,model]=D.JUMP[CL.order[CL.i]],cell=$(`.cell[data-act=clcell][data-c="${code}"]`);if(CL.lock)return;
 if(code===c){CL.lock=true;cell&&cell.classList.add('ok');if(!CL.tries)CL.ok++;SFX.ok();play('tn_'+c);$('#clres').innerHTML=`<div class="why pop">${tp(c,'lit')} <b>${esc(clue)}</b> → ${hlTense(model,[c])} <button class="play sm" data-act="say" data-id="jp${CL.order[CL.i]}">${ICON.play}</button></div>`;later(()=>{CL.lock=false;CL.i++;clRender()},2600)}
 else{CL.tries++;cell&&cell.classList.add('no','shake');setTimeout(()=>cell&&cell.classList.remove('shake'),400);SFX.no();if(CL.tries>=2){$(`.cell[data-act=clcell][data-c="${c}"]`).classList.add('flash');toast('It is the '+TN(c))}}}
function shWrite(){const el=$('#m3w');if(!el)return;const [c,idea,clue,model]=D.SHIFT[SH.wi||0],p=S.prog.m3,i=SH.wi||0;const key='shw'+i;
 el.innerHTML=`<div class="row" style="margin-bottom:10px"><b>Write ${i+1} / 12</b><div class="prog"><i style="width:${cnt(p.wr)/12*100}%"></i></div><span class="chip">${cnt(p.wr)} ✍️</span></div>
 <div class="card shcard ${TCLS(c)}">${p.wr[i]?'<span class="chip ok">✓ done</span> ':''}${tp(c,'lit')}<div class="idea">${esc(idea)}</div><div class="clue">${ICON.clock} ${esc(clue)}</div>
 ${writeHTML(key,{target:model,tense:c,audio:'sh'+i,ph:'Write the full sentence…',label:'Write the sentence',done:ok=>{if(ok&&!WT[key].shown){const first=!p.wr[i];p.wr[i]=1;save();if(first)teamAward(WT[key].hinted?1:2);if(cnt(p.wr)>=8)stepDone('m3',2);later(()=>{SH.wi=(i+1)%12;shWrite()},1800)}}})}
 <div class="row center"><button class="btn sm sec" data-act="shwgo" data-v="-1">${ICON.back}</button><button class="btn sm vio" data-act="shwgo" data-v="1">Next card ${ICON.next}</button></div></div>`}
const _shOk=shOk;shOk=function(){_shOk();if(cnt(S.prog.m3.ok)>=8)stepDone('m3',1)};
const _jpEnd=jpEnd;jpEnd=function(){_jpEnd();if((S.prog.m3.jump||0)>=6)stepDone('m3',3)};
/* ================= STOP 4 · ERROR CLINIC ================= */
R_.m4=v=>{const p=S.prog.m4;p.cured=p.cured||{};p.wr=p.wr||{};
 v.innerHTML=stopShell('m4','Error Clinic','Every patient goes through three steps: hear and diagnose, cure it aloud, then write the prescription.','كل مريض يمر بثلاث خطوات: استمع وشخّص، عالج بصوتك، ثم اكتب الوصفة.')+'';goStep('m4',SI.m4||0,true);autoIntro('m4')};
function ecHead(){const p=S.prog.m4,N=D.ERRORS.length;return `<div class="row echead" style="margin-bottom:10px"><button class="btn sm sec" data-act="ecgo" data-v="-1">${ICON.back}</button><b>Patient ${EC.i+1} / ${N}</b><div class="prog"><i style="width:${cnt(p.cured)/N*100}%"></i></div><span class="hearts">❤️ ${cnt(p.cured)}</span><span class="chip">✍️ ${cnt(p.wr)}</span><button class="btn sm sec" data-act="ecgo" data-v="1">${ICON.next}</button></div>`}
function ecWords(){const e=D.ERRORS[EC.i],words=e[0].split(' ');const a=e[0].indexOf(e[1]),b2=a+e[1].length;let pos=0;return words.map(w=>{const s=pos,t=pos+w.length;pos=t+1;return [w,a>=0&&s<b2&&t>a]})}
const ECG=c=>`<svg class="ecg ${c?'well':'sick'}" viewBox="0 0 600 70" preserveAspectRatio="none"><path d="M0 40 H120 l12 -4 l10 4 H220 l10 -30 l12 56 l10 -38 l8 12 H360 l12 -4 l10 4 H600"/></svg>`;
STEPR.m4=[
 b=>{EC.miss=0;EC.found=false;const p=S.prog.m4;b.innerHTML=hostLine('m4',0)+ecHead()+`<div class="card patient ${p.cured[EC.i]?'cured':''}" id="pat">${ECG(p.cured[EC.i])}
  <div class="row" style="margin-top:10px"><button class="play cor" data-act="say" data-id="er${EC.i}">${ICON.play}</button><span class="k">Listen to the patient, then tap the wrong word(s).</span></div>
  <div class="wsent" id="ecw">${ecWords().map(([w,bad])=>`<button data-act="ecw" data-b="${bad?1:0}">${esc(w)}</button>`).join(' ')}</div><div class="ar">استمع للمريض، ثم اضغط على الكلمة الخاطئة.</div></div>`;later(()=>play('er'+EC.i),450)},
 b=>{const e=D.ERRORS[EC.i],p=S.prog.m4;TASKS.ec={tense:e[3],label:'Clinic · patient '+(EC.i+1),noSound:true,custom:c=>ecCheck(c),fb:(R,c)=>ecFb(R,c)};
  b.innerHTML=hostLine('m4',1)+ecHead()+`<div class="card patient ${p.cured[EC.i]?'cured':''}" id="pat">${ECG(p.cured[EC.i])}<div class="wsent">${ecWords().map(([w,bad])=>bad?`<s class="badw">${esc(w)}</s>`:esc(w)).join(' ')}</div>
  <div class="row"><button class="btn sm sec" data-act="echint">💡 Hint</button><button class="play sm cor" data-act="say" data-id="er${EC.i}">${ICON.play}</button></div><div id="echint"></div>${micHTML('ec',true,'Say the healthy sentence')}<div id="ecwhy">${p.cured[EC.i]?ecWhy():''}</div></div>`},
 b=>{const e=D.ERRORS[EC.i],p=S.prog.m4,key='ecw'+EC.i;b.innerHTML=hostLine('m4',2)+ecHead()+`<div class="card patient ${p.cured[EC.i]?'cured':''}">${ECG(1)}<div class="rx"><span>℞</span><div><b>Prescription</b><div style="font-size:13px;color:var(--muted)">Write the healthy sentence. <span class="ar">اكتب الجملة الصحيحة.</span></div></div></div>
  ${writeHTML(key,{target:e[2][0],alts:e[2].slice(1),tense:e[3],audio:'ef'+EC.i,label:'Write the healthy sentence',ph:'Write the correct sentence…',done:ok=>{if(ok&&!WT[key].shown){const first=!p.wr[EC.i];p.wr[EC.i]=1;save();if(first)teamAward(1);stepDone('m4',2);$('#ecnext').classList.remove('hidden')}}})}
  <div class="why" style="margin-top:10px"><b>Why?</b> ${esc(e[4])}<div class="ar">${e[5]}</div></div>
  <div class="row center" style="margin-top:10px"><button class="btn grad hidden" id="ecnext" data-act="ecnextp">Next patient ${ICON.next}</button><button class="btn sm sec" data-act="ecnextp">Skip to next patient</button></div></div>`}];
function ecTap(btn){if(EC.found)return;if(btn.dataset.b==='1'){EC.found=true;$$('#ecw button[data-b="1"]').forEach(b=>b.classList.add('hit'));SFX.flat();toast('Diagnosis correct! Now cure it.');stepDone('m4',0);later(()=>goStep('m4',1),1100)}
 else{btn.classList.add('miss');setTimeout(()=>btn.classList.remove('miss'),400);SFX.no();EC.miss++;if(EC.miss>=2){EC.found=true;$$('#ecw button[data-b="1"]').forEach(b=>b.classList.add('hit'));toast('Here is the problem.');later(()=>goStep('m4',1),1500)}}}
const _ecCure=ecCure;ecCure=function(){_ecCure();stepDone('m4',1);later(()=>goStep('m4',2),2600)};
/* ================= STOP 5 · THE MIRROR ================= */
R_.m5=v=>{const p=S.prog.m5;p.q=p.q||{};p.w=p.w||{};
 v.innerHTML=stopShell('m5','The Mirror','Big questions about you. Listen to a friend, plan, speak with the live coach, then write your own answer.','أسئلة كبيرة عنك: استمع لصديق، خطّط، تكلّم مع المدرّب الحي، ثم اكتب إجابتك.').replace('<div id="sbody"></div>',`<div class="qtabs">${D.MIRROR.map((q,i)=>`<button class="qitem ${i===MR.i?'on':''}" data-act="mrq" data-i="${i}"><span>Q${i+1}</span>${esc(q[0])}${starHTML(starsOf(p.q[i]||0))}</button>`).join('')}</div><div id="sbody"></div>`);goStep('m5',SI.m5||0,true);autoIntro('m5')};
function mirrorTop(){const m=D.MIRROR[MR.i];return `<div class="mframe"><div class="k" style="color:var(--muted);letter-spacing:.14em;font-size:12px">THE MIRROR ASKS…</div><div class="big" style="margin:8px 0">${esc(m[0])}</div><button class="play" data-act="say" data-id="mq${MR.i}">${ICON.play}</button></div>`}
STEPR.m5=[
 b=>{const m=D.MIRROR[MR.i];b.innerHTML=hostLine('m5',0)+`<div class="card mirror">${mirrorTop()}<div class="model2"><div class="row"><button class="play" data-act="mrlisten">${ICON.play}</button><b>Listen to Mia's or Leo's answer first.</b></div><button class="btn sm sec" data-act="mrtext">Show the text and the tenses</button><div id="mrmodel" class="model hidden">${hlTense(m[3])}<div class="row" style="margin-top:8px">${m[1].map(c=>tp(c,'lit')).join('')}</div><div style="font-size:12.5px;color:var(--muted);margin-top:4px">Colors: violet = past · teal = present · coral = future</div></div></div></div>`+nextBtn('m5');later(()=>play('mq'+MR.i),400)},
 b=>{const m=D.MIRROR[MR.i];b.innerHTML=hostLine('m5',1)+`<div class="card mirror">${mirrorTop()}<div class="plan"><div><b>Your four target tenses</b>${m[1].map(c=>`<div class="tplan ${TCLS(c)}">${tp(c,'lit')}<small>${esc(D.T[c][2])}</small></div>`).join('')}</div><div><b>Starters</b><div class="starters" style="justify-content:flex-start">${m[2].map(s=>`<span>${esc(s)}</span>`).join('')}</div>${thinkHTML(30)}</div></div></div>`+nextBtn('m5');stepDone('m5',1)},
 b=>{const m=D.MIRROR[MR.i],p=S.prog.m5;TASKS.mr={free:true,maxMs:150000,tense:m[1],minWords:40,timer:'#mrt',peer:true,label:'Mirror · Q'+(MR.i+1),
   onText:x=>{const n=TZ.names(TZ.detect(x));$$('#mtz .tp').forEach(e=>{const on=n.includes(e.dataset.tz);if(on&&!e.classList.contains('lit'))SFX.lit();e.classList.toggle('lit',on)})},
   done:R=>{if(R.silent||R.noSR)return;p.q[MR.i]=Math.max(p.q[MR.i]||0,R.score);save();teamAward((R.thit||[]).length);if(R.score>=60)stepDone('m5',2);if((R.thit||[]).length===4)confetti()}};
  b.innerHTML=hostLine('m5',2)+`<div class="card mirror">${mirrorTop()}<div style="margin-top:12px"><b>Light up these tenses</b><div class="row" id="mtz">${m[1].map(c=>tp(c)).join('')}</div></div><div class="starters">${m[2].map(s=>`<span>${esc(s)}</span>`).join('')}</div><div class="row"><span style="flex:1"></span><span class="timer" id="mrt">0:00</span></div>${micHTML('mr',true,'Answer in 4–6 sentences (40+ words). Tap ■ to finish.')}</div>`+nextBtn('m5')},
 b=>{const m=D.MIRROR[MR.i],p=S.prog.m5,key='mrw'+MR.i;b.innerHTML=hostLine('m5',3)+`<div class="card mirror">${mirrorTop()}${writeHTML(key,{free:true,tense:m[1],minWords:50,rows:6,label:'Write your answer (50+ words)',ph:m[2].join(' … '),done:R=>{if(R.sc>=60){p.w[MR.i]=1;save();stepDone('m5',3);teamAward(R.hit.length)}}})}</div>
  <div class="row center nextrow"><button class="btn grad" data-act="mrq" data-i="${(MR.i+1)%D.MIRROR.length}" data-step="0">Next question ${ICON.next}</button></div>`}];
/* ================= STOP 6 · STORY MACHINE ================= */
R_.m6=(v,arg)=>{const p=S.prog.m6;p.w=p.w||{};p.end=p.end||{};if(arg){ST={w:arg,turn:0,story:[],recs:[],pts:0,class:ST?ST.class:1,bag:[],pbag:[],sbag:[],cur:null};SI.m6=0}
 if(!ST||!ST.w){v.innerHTML=`<div class="sbanner" style="--c:#FF5A5F"><button class="btn sm glass" data-act="home">${ICON.back} Stops</button><div class="sbi">${SIC.m6}</div><div class="sbt"><div class="sbn">STOP 6 · LISTEN · SPEAK · WRITE</div><h2>What If Story Machine</h2><p>Choose a world. Each world trains one time family: four tenses.</p></div>${starHTML(misStars('m6'))}</div>${dialHTML('m6')}
  <div class="worlds">${D.WORLDS.map(w=>`<button class="world ${({a:'P',p:'N',f:'F'})[w.t]}" data-act="stworld" data-v="${w.id}"><div class="art" style="background:linear-gradient(135deg,var(--c),var(--cd))">${WART[w.id]}</div><div class="wb"><h3>${esc(w.name)}</h3><p style="margin:0 0 6px;font-size:14px">${esc(w.q)}</p><div class="row">${famOf(w.t).map(c=>tp(c)).join('')}</div>${p.w[w.id]||p.end[w.id]?`<div class="chip ok">✓ ${p.w[w.id]?'told':''}${p.w[w.id]&&p.end[w.id]?' + ':''}${p.end[w.id]?'written':''}</div>`:''}</div></button>`).join('')}</div>`;autoIntro('m6');return}
 const w=D.WORLDS.find(x=>x.id===ST.w);
 v.innerHTML=stopShell('m6','Story Machine · '+w.name,w.q,w.ar).replace('<button class="btn sm glass" data-act="home">','<button class="btn sm glass" data-act="stworlds">').replace(`${ICON.back} Stops</button>`,`${ICON.back} Worlds</button>`);goStep('m6',SI.m6||0,true)};
STEPR.m6=[
 b=>{const w=D.WORLDS.find(x=>x.id===ST.w);b.innerHTML=hostLine('m6',0)+`<div class="card pad ${({a:'P',p:'N',f:'F'})[w.t]}" style="border-top:7px solid var(--c)"><div class="row"><div class="big" style="flex:1">${esc(w.q)}</div><button class="play" data-act="say" data-id="wq_${w.id}">${ICON.play}</button></div>
  <div class="model2"><div class="row"><button class="play" data-act="say" data-id="wm_${w.id}">${ICON.play}</button><b>Listen to how ${w.id==='present'?'Zoe':'Kai'} starts the story.</b></div><button class="btn sm sec" data-act="sttext">Show the text and the tenses</button><div id="stmodel" class="model hidden">${hlTense(w.model)}<div class="row" style="margin-top:8px">${famOf(w.t).map(c=>tp(c,'lit')).join('')}</div></div></div></div>`+nextBtn('m6');later(()=>play('wq_'+w.id),400)},
 b=>{const w=D.WORLDS.find(x=>x.id===ST.w);b.innerHTML=hostLine('m6',1)+`<div class="card pad">
  <div class="qrow"><span class="ql">PLAYERS</span><button class="qbtn ${ST.class===1?'on':''}" data-act="stcls" data-v="1">Solo</button><button class="qbtn ${ST.class>1?'on':''}" data-act="stcls" data-v="${Math.max(ST.class,12)}">Whole class</button>${ST.class>1?`<span class="row"><button class="btn sm sec" data-act="stn" data-v="-1">−</button><b id="stn">${ST.class}</b> students<button class="btn sm sec" data-act="stn" data-v="1">+</button></span>`:''}</div>
  <div class="reels"><div class="reel" id="rlt"><small>YOUR TENSE</small><b>?</b></div><div class="reel" id="rlp"><small>TELL US ABOUT…</small><b>?</b></div></div>
  <div class="row center"><span id="stwho" class="stnum"></span><button class="btn cor" data-act="stspin" ${ST.turn>=8?'disabled':''}>🎰 Spin · turn ${Math.min(ST.turn+1,8)} / 8</button></div><div id="sthint"></div><div id="stmic" class="hidden">${micHTML('st',true,'Add 1–2 sentences to the story. Tap ■ to finish.')}</div>
  <div class="row" style="margin-top:8px"><b style="flex:1">📜 Our story</b><span class="chip" id="stpts">⭐ ${ST.pts} pts</span></div><div class="scroll" id="stscroll">${stStory()}</div>
  <div class="row center" style="margin-top:10px"><button class="btn sm teal" data-act="stprem" ${ST.recs.length?'':'disabled'}>🎬 Story premiere</button><button class="btn sm sec" data-act="stnew">New story</button></div></div>`+nextBtn('m6')},
 b=>{const w=D.WORLDS.find(x=>x.id===ST.w),p=S.prog.m6,key='stw_'+w.id;b.innerHTML=hostLine('m6',2)+`<div class="card pad"><div class="scroll" style="max-height:180px">${stStory()}</div>
  ${writeHTML(key,{free:true,tense:famOf(w.t),minWords:40,rows:5,label:'Write the ending (4+ sentences)',ph:D.STARTERS[famOf(w.t)[0]]+' … '+D.STARTERS[famOf(w.t)[2]],done:R=>{if(R.sc>=60){p.end[w.id]=1;save();stepDone('m6',2);teamAward(R.hit.length);ST.story.push({who:'✍️',c:famOf(w.t)[0],ok:true,text:$(`.wbox[data-wk="${key}"] .wtx`).value.trim()})}}})}</div>`+nextBtn('m6')}];
const _stFb=stFb;stFb=function(R,cc){const h=_stFb(R,cc);if(ST.turn>=8)stepDone('m6',1);return h};
/* ================= STOP 7 · TENSE ARENA ================= */
R_.m7=v=>{AR.lit={};v.innerHTML=stopShell('m7','Tense Arena','Spin a big question, plan, speak to light up the board, then write your opinion.','اختر سؤالًا كبيرًا، خطّط، تكلّم لتضيء اللوحة، ثم اكتب رأيك.');goStep('m7',SI.m7||0,true);autoIntro('m7')};
function arQ(){return AR.q?D.ARENA[AR.q[0]][2][AR.q[1]]:null}
function arQbox(small){const g=AR.q?D.ARENA[AR.q[0]]:null;return `<div class="qmach ${small?'small':''}"><div class="qcat" id="aqcat" style="--qc:${g?g[1]:'#7C5CFF'}">${g?esc(g[0]):'Spin for a big question'}</div><div class="qtext" id="aqtext">${g?esc(arQ()):'?'}</div>${AR.q?`<button class="play" data-act="arsay">${ICON.play}</button>`:''}</div>`}
STEPR.m7=[
 b=>{b.innerHTML=hostLine('m7',0)+`<div class="qmach"><div class="cats"><button style="--qc:#E0A100" class="${AR.cat<0?'on':''}" data-act="arcat" data-v="-1">All</button>${D.ARENA.map((g,i)=>`<button style="--qc:${g[1]}" class="${AR.cat===i?'on':''}" data-act="arcat" data-v="${i}">${esc(g[0])}</button>`).join('')}</div>
  <div class="qcat" id="aqcat" style="--qc:${AR.q?D.ARENA[AR.q[0]][1]:'#7C5CFF'}">${AR.q?esc(D.ARENA[AR.q[0]][0]):'Spin for a big question'}</div><div class="qtext" id="aqtext">${AR.q?esc(arQ()):'?'}</div>
  <div class="row center"><button class="btn sun" data-act="arspin">🎰 Spin</button><button class="play" data-act="arsay" ${AR.q?'':'disabled'}>${ICON.play}</button></div></div>`+nextBtn('m7')},
 b=>{b.innerHTML=hostLine('m7',1)+arQbox(true)+`<div class="card pad" style="margin-top:12px"><b>Travel in time while you argue</b><div class="frames">${D.FRAMES.map(([t,fr])=>`<div class="frame ${({a:'P',p:'N',f:'F'})[t]}"><div class="fh">${D.TIMES.find(x=>x[0]===t)[1]}</div>${fr.map(f=>`<span>${esc(f)}</span>`).join('')}</div>`).join('')}</div>${thinkHTML(30)}<div class="ar">تنقّل بين الماضي والحاضر والمستقبل وأنت تدافع عن رأيك.</div></div>`+nextBtn('m7');if(AR.q)stepDone('m7',1)},
 b=>{const p=S.prog.m7;b.innerHTML=hostLine('m7',2)+`<div class="arena"><div>${arQbox(true)}<div class="qmach small" style="margin-top:10px"><div class="row center">${[60,90,120].map(s=>`<button class="seg ${AR.secs===s?'on':''}" style="background:${AR.secs===s?'#fff':'transparent'};color:${AR.secs===s?'#1E2A5A':'#fff'}" data-act="arsecs" data-v="${s}">${s}s</button>`).join('')}<button class="toggle ${AR.press?'on':''}" style="--c:var(--fut);color:#1E2A5A" data-act="arpress"><i></i><span>Surprise tenses<small>called every 20s</small></span></button></div>
  <div class="cring F" id="arring" style="--p:100"><b id="artime">${fmt(AR.secs)}</b></div><div id="armic" class="${AR.q?'':'hidden'}">${micHTML('ar',true,'Start speaking · tap ■ to finish')}</div>${AR.q?'':'<p class="center">Spin a question in step 1 first.</p>'}<div id="arcall"></div></div></div>
  ${arBoard()}</div><div id="arrep"></div>`;
  TASKS.ar={free:true,minWords:60,maxMs:(AR.secs+2)*1000,liveTZ:false,label:'Arena',noSound:true,onStart:()=>arStart(),onText:x=>arLive(x),fb:(R,c)=>arReport(R,c),done:()=>{arStop();const p7=S.prog.m7,bb=$('#arbest');if(bb)bb.innerHTML=`🏆 Best: speaking <b>${p7.best||0}</b> · writing <b>${p7.bestW||0}</b>`;if((p7.best||0)>=4)stepDone('m7',2)}}},
 b=>{const p=S.prog.m7,key='arw';b.innerHTML=hostLine('m7',3)+`<div class="arena"><div>${arQbox(true)}${writeHTML(key,{free:true,minWords:60,rows:7,label:'Write your opinion (60+ words)',ph:'When I was younger, I believed… These days, I\'m… By 2040, we\'ll have…',onLive:tz=>{AR.lit={};tz.forEach(c=>AR.lit[c]=1);$$('.cell[data-act=arcell]').forEach(c=>c.classList.toggle('lit',!!AR.lit[c.dataset.c]));$('#arcount').textContent=tz.length;$$('#arlvl span').forEach(s=>s.classList.toggle('on',tz.length>=+s.dataset.n))},
  done:R=>{const k=R.names.length;p.bestW=Math.max(p.bestW||0,k);save();teamAward(k);if(k>=4)stepDone('m7',3);if(k>=8){confetti();SFX.win()}}})}</div>${arBoard()}</div>
  <div class="row center nextrow"><button class="btn sun" data-act="cert">🎓 Certificate</button><button class="btn grad" data-act="step" data-id="m7" data-i="0">🎰 New question</button></div>`}];
function arBoard(){return `<div class="card bingo"><div class="row"><b class="k" style="flex:1">TENSE BOARD</b><span class="stnum" style="font-size:34px;--c:var(--past)" id="arcount">0</span><b>/ 12</b></div>${gridHTML({act:'arcell',svg:false})}
 <div class="level" id="arlvl">${[[4,'Bronze'],[6,'Silver'],[8,'Gold'],[10,'Legend']].map(([n,l])=>`<span style="--c:${({Bronze:'#b06a2c',Silver:'#7d8aa8',Gold:'#e0a100',Legend:'#7C5CFF'})[l]}" data-n="${n}">${l} · ${n}</span>`).join('')}</div><div style="margin-top:8px;font-size:13px" id="arbest">🏆 Best: speaking <b>${S.prog.m7.best||0}</b> · writing <b>${S.prog.m7.bestW||0}</b></div></div>`}
async function arSpin(btn){btn.disabled=true;const n=NAV;const pool=[];D.ARENA.forEach((g,gi)=>{if(AR.cat<0||AR.cat===gi)g[2].forEach((q,qi)=>pool.push([gi,qi]))});
 AR.bag=(AR.bag||[]).filter(x=>pool.some(y=>y[0]===x[0]&&y[1]===x[1]));if(!AR.bag.length)AR.bag=shuf(pool);SFX.reel();
 for(let k=0;k<12;k++){if(n!==NAV)return;const r=pool[Math.floor(Math.random()*pool.length)];const qt=$('#aqtext'),qc=$('#aqcat');if(qt)qt.textContent=D.ARENA[r[0]][2][r[1]];if(qc){qc.textContent=D.ARENA[r[0]][0];qc.style.setProperty('--qc',D.ARENA[r[0]][1])}await sleep(80)}
 if(n!==NAV)return;AR.q=AR.bag.pop();const g=D.ARENA[AR.q[0]];$('#aqtext').textContent=g[2][AR.q[1]];$('#aqcat').textContent=g[0];$('#aqcat').style.setProperty('--qc',g[1]);SFX.go();btn.disabled=false;const sb=$('[data-act=arsay]');if(sb)sb.disabled=false;AR.lit={};
 stepDone('m7',0);await play('aq'+AR.q[0]+'_'+AR.q[1])}
/* certificate wording (US spelling) */
const _cert=cert;cert=function(){_cert();const e=$('#cert');if(e)e.innerHTML=e.innerHTML.replace('has travelled through','has traveled through')};
/* ================= EVENTS ================= */
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const a=t.dataset.act;if(!['mic','say','dial','dtplay','arspin','stspin','dtcell','clcell','ecw','arspin2','wcheck'].includes(a))SFX.tap();
 switch(a){
 case 'home':go('hub');break;
 case 'go':go(t.dataset.s);break;
 case 'step':goStep(t.dataset.id,+t.dataset.i);break;
 case 'acc':S.acc=t.dataset.v;save();renderCtrl();stopAudio();toast(S.acc==='US'?'American voices':'British voices');break;
 case 'rate':S.rate=+t.dataset.v;save();renderCtrl();AU.playbackRate=rate();break;
 case 'ar':S.ar=!S.ar;save();renderCtrl();break;
 case 'sfx':S.sfx=!S.sfx;save();renderCtrl();break;
 case 'mode':{const m=t.dataset.v;if(m==='group'){teamSetup();break}S.mode=m;if(teamOn()){S.team.on=false;renderTeam()}save();renderCtrl();toast(m==='pairs'?'Pairs: after each answer, your partner checks you.':'Solo mode');break}
 case 'save':save();toast('Progress saved on this device ✓');break;
 case 'restart':modal(`<h3 class="hd">Start the lesson again?</h3><p>Your stars and progress will reset. Your voice recordings stay saved.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="closedrawer">Cancel</button><button class="btn cor" data-act="doreset">Restart</button></div>`);break;
 case 'doreset':S.prog=JSON.parse(JSON.stringify(DEF.prog));S.heard={};save();DT=null;ST=null;for(const k in SI)delete SI[k];$('#drawer').className='drawer';go('hub');toast('Fresh start!');break;
 case 'closedrawer':$('#drawer').className='drawer';stopAudio();break;
 case 'recs':openRecs();break;
 case 'recplay':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);if(t.classList.contains('on'))stopAudio();else playBlob(r.blob,t);break}
 case 'recdl':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);const u=URL.createObjectURL(r.blob),l=document.createElement('a');l.href=u;l.download=r.label.replace(/[^\w]+/g,'_')+(r.blob.type.includes('mp4')?'.m4a':'.webm');document.body.appendChild(l);l.click();l.remove();break}
 case 'recdel':{await recDel(t.closest('.recrow').dataset.key);openRecs();break}
 case 'myrec':if(t.classList.contains('on'))stopAudio();else if(lastCap&&lastCap.blob)playBlob(lastCap.blob,t);break;
 case 'say':toggleBtnPlay(t,t.dataset.id);break;
 case 'mic':micToggle(t);break;
 case 'dial':playDial(t.dataset.id,t);break;
 case 'peer':{t.classList.toggle('on');const box=t.closest('.peer'),n=$$('button.on',box).length;$('.pstar',box).innerHTML=starHTML(n);if(n===3){SFX.ok();teamAward(1)}break}
 case 'cert':cert();break;
 case 'wcheck':wCheck(t.dataset.k);break;
 case 'whint':wHint(t.dataset.k);break;
 case 'wshow':wShow(t.dataset.k);break;
 case 'think':thinkRun(+t.dataset.v);t.disabled=true;break;
 /* m1 */
 case 's0t':case 's0a':{if(a==='s0t')M1.t=t.dataset.v;else M1.a=t.dataset.v;if(M1.t&&M1.a){const c=M1.t+M1.a;M1.c=c;M1.tried[c]=1;if(cnt(M1.tried)>=3)stepDone('m1',0);STEPR.m1[0]($('#sbody'));later(()=>play('tn_'+c),150);SFX.lit()}else STEPR.m1[0]($('#sbody'));break}
 case 'cell':m1Open(t.dataset.c);break;
 case 'm1step':{const i=D.ORDER.indexOf(M1.c||'as');m1Open(D.ORDER[(i+ +t.dataset.v+12)%12]);break}
 case 'm1si':M1.si=(M1.si+ +t.dataset.v+12)%12;stopAudio();capStop(true);m1Speak();break;
 case 'm1sj':M1.si=D.ORDER.indexOf(t.dataset.c);stopAudio();capStop(true);m1Speak();break;
 case 'm1di':M1.di=(M1.di+ +t.dataset.v+12)%12;M1.dh=false;m1Dict();break;
 case 'm1dh':M1.dh=true;m1Dict();break;
 case 'bset':M1.b=+t.dataset.v;m1Build();break;
 case 'btime':M1.code=t.dataset.v+M1.code.slice(1);m1Build();later(()=>play('b'+M1.b+'_'+M1.code),120);break;
 case 'bperf':case 'bcont':{const aa=M1.code.slice(1);let perf=aa==='p'||aa==='pc',cont=aa==='c'||aa==='pc';if(a==='bperf')perf=!perf;else cont=!cont;M1.code=M1.code[0]+(perf&&cont?'pc':perf?'p':cont?'c':'s');m1Build();later(()=>play('b'+M1.b+'_'+M1.code),120);break}
 case 'bchal':{let c;do{c=D.ORDER[Math.floor(Math.random()*12)]}while(c===M1.code);M1.chal=c;$('#bchal').innerHTML='Build the <span class="tp '+TCLS(c)+' lit">'+TN(c)+'</span>';play('tn_'+c);break}
 /* m2 */
 case 'dtplay':dtPlay();break;
 case 'dtclue':{const d=D.DETECT[DT.order[DT.i]];$('#dtc').textContent='🔎 Listen for: '+d[3];break}
 case 'dtcell':SFX.tap();dtAnswer(t.dataset.c);break;
 case 'dtnext':if(DT.i+1>=D.DETECT.length){stepDone('m2',1);goStep('m2',2)}else{DT.i++;stopAudio();capStop(true);dtCase();window.scrollTo({top:$('#dtbox').getBoundingClientRect().top+scrollY-80,behavior:'smooth'})}break;
 case 'dtagain':DT={i:0,score:0,streak:0,tries:0,rev:false,order:shuf([...D.DETECT.keys()])};goStep('m2',1);break;
 /* m3 */
 case 'clcell':SFX.tap();clAnswer(t.dataset.c);break;
 case 'clagain':CL={i:0,ok:0,tries:0,order:shuf([...D.JUMP.keys()])};clRender();break;
 case 'shhard':SH.hard=!SH.hard;shRender();break;
 case 'shform':{const c=D.SHIFT[SH.i][0];$('#shhint').innerHTML=`<div class="note" style="margin-top:8px">${tp(c,'lit')} ${esc(D.T[c][2])}<div class="ar">${TAR(c)}</div></div>`;break}
 case 'shmodel':{$('#shhint').innerHTML=`<div class="note" style="margin-top:8px">${hlTense(D.SHIFT[SH.i][3],[D.SHIFT[SH.i][0]])}</div>`;play('sh'+SH.i);break}
 case 'shgo':SH.i=(SH.i+ +t.dataset.v+12)%12;stopAudio();capStop(true);shRender();break;
 case 'shwgo':SH.wi=((SH.wi||0)+ +t.dataset.v+12)%12;shWrite();break;
 case 'shself':shOk();t.disabled=true;break;
 case 'jpsecs':JP.secs=+t.dataset.v;$$('[data-act=jpsecs]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'jpstart':jpRun();break;
 case 'jpskip':JP.skip&&JP.skip();break;
 /* m4 */
 case 'ecw':ecTap(t);break;
 case 'echint':{const e2=D.ERRORS[EC.i];$('#echint').innerHTML=`<div class="note">Use the ${e2[3].map(c=>tp(c,'lit')).join(' or ')} · ${esc(D.T[e2[3][0]][2])}</div>`;break}
 case 'ecgo':EC.i=(EC.i+ +t.dataset.v+D.ERRORS.length)%D.ERRORS.length;goStep('m4',0);break;
 case 'ecnextp':EC.i=(EC.i+1)%D.ERRORS.length;goStep('m4',0);break;
 case 'ecself':ecCure();t.disabled=true;break;
 /* m5 */
 case 'mrq':MR.i=+t.dataset.i;$$('.qitem').forEach(b=>b.classList.toggle('on',+b.dataset.i===MR.i));goStep('m5',t.dataset.step?+t.dataset.step:(SI.m5||0));break;
 case 'mrlisten':toggleBtnPlay(t,'ma'+MR.i);stepDone('m5',0);break;
 case 'mrtext':$('#mrmodel').classList.toggle('hidden');stepDone('m5',0);break;
 /* m6 */
 case 'stworld':go('m6',t.dataset.v);break;
 case 'stworlds':ST.w=null;go('m6');break;
 case 'stnew':{const w=ST.w;go('m6',w);SI.m6=1;goStep('m6',1,true);break}
 case 'stcls':ST.class=+t.dataset.v;ST.sbag=[];goStep('m6',1,true);break;
 case 'stn':ST.class=Math.max(2,Math.min(60,ST.class+ +t.dataset.v));ST.sbag=[];$('#stn').textContent=ST.class;break;
 case 'stspin':stopAudio();stSpin(t);break;
 case 'stprem':stPrem();break;
 case 'sttext':$('#stmodel').classList.toggle('hidden');stepDone('m6',0);break;
 /* m7 */
 case 'arcat':AR.cat=+t.dataset.v;$$('[data-act=arcat]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'arspin':stopAudio();await capStop(true);arSpin(t);break;
 case 'arsay':if(AR.q)toggleBtnPlay(t,'aq'+AR.q[0]+'_'+AR.q[1]);break;
 case 'arsecs':AR.secs=+t.dataset.v;goStep('m7',2,true);break;
 case 'arpress':AR.press=!AR.press;t.classList.toggle('on',AR.press);break;
 case 'arcell':toast(TN(t.dataset.c)+': '+D.T[t.dataset.c][2]);break;
 case 'arspin2':goStep('m7',0);break;
 /* team */
 case 'tsetup':teamSetup();break;
 case 'tcancel':$('#drawer').className='drawer';break;
 case 'tnum':{const n=+t.dataset.v;$('#sheet').dataset.tn=n;$$('[data-act=tnum]').forEach(b=>b.classList.toggle('on',b===t));$$('.tin').forEach(i=>i.classList.toggle('hidden',+i.dataset.i>=n));break}
 case 'tstart':{const n=+$('#sheet').dataset.tn,old=(S.team&&S.team.teams)||[];S.team={on:true,teams:$$('.tin').slice(0,n).map((i,j)=>({n:i.value.trim()||TDEF[j],s:(old[j]||{}).s||0})),act:Math.min((S.team&&S.team.act)||0,n-1),big:$('#tbig').checked};S.mode='group';save();$('#drawer').className='drawer';renderCtrl();renderTeam();banner(teamName()+' starts!',TMC[S.team.act]);break}
 case 'toff':S.team.on=false;S.mode='solo';save();$('#drawer').className='drawer';renderCtrl();renderTeam();toast('Group mode off');break;
 case 'treset':S.team.teams.forEach(x=>x.s=0);S.team.act=0;save();$('#drawer').className='drawer';renderTeam();toast('Scores reset');break;
 case 'tpick':S.team.act=+t.dataset.i;save();renderTeam();break;
 case 'tplus':{const x=S.team.teams[S.team.act];x.s++;save();renderTeam();break}
 case 'tminus':{const x=S.team.teams[S.team.act];x.s=Math.max(0,x.s-1);save();renderTeam();break}
 case 'trand':{let i=0;const L2=S.team.teams.length,stop=12+Math.floor(Math.random()*L2);const iv=setInterval(()=>{S.team.act=(S.team.act+1)%L2;renderTeam();tone(500+i*40,.05,'triangle',.06);if(++i>=stop){clearInterval(iv);save();SFX.clap();banner(teamName()+' · your turn!',TMC[S.team.act])}},110);break}
 case 'tpodium':if(teamOn())podium();break;
 }});
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'){$('#drawer').className='drawer';stopAudio()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();capStop()}});
if(S.mode==='group'&&!teamOn())S.mode='solo';
renderCtrl();renderTeam();go('hub');
