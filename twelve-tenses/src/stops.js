/* ================= helpers ================= */
const CONTR={will:"(?:will|['’]ll)",have:"(?:have|['’]ve)",has:"(?:has|['’]s)",had:"(?:had|['’]d)",am:"(?:am|['’]m)",are:"(?:are|['’]re)",is:"(?:is|['’]s)",not:"(?:not|n['’]t)",would:"(?:would|['’]d)",going:'(?:going|gon)',to:'(?:to|na)'};
function phraseRe(p){const w=p.split(' ').filter(Boolean);if(!w.length)return null;let r=w.map(x=>CONTR[x]||x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join("[\\s,]*");r=r.split(CONTR.will+"[\\s,]*"+CONTR.not).join("(?:will[\\s,]*not|won['’]t)");return new RegExp('\\b'+r+'(?![a-z])','i')}
function hlTense(text,only){const tz=TZ.detect(text);let out='',cur=0;
 for(const x of tz){if(only&&!only.includes(x.t))continue;const re=phraseRe(x.phrase);if(!re)continue;const rest=text.slice(cur);const m=rest.match(re);if(!m)continue;const a=cur+m.index,b=a+m[0].length;
  out+=esc(text.slice(cur,a))+`<span class="vh ${TCLS(x.t)}" title="${TN(x.t)}">${esc(text.slice(a,b))}</span>`;cur=b}
 return out+esc(text.slice(cur))}
const famOf=t=>D.ORDER.filter(c=>c[0]===t);
const hasRoot=(text,root)=>toks(text).some(w=>w.startsWith(root));
/* ================= HUB ================= */
const MIS=[['m1','#7C5CFF','Time Map','Two questions unlock 12 tenses. Open every card, hear it, say it, then build tenses block by block.',['ROOTS','LISTEN','SPEAK']],
['m2','#1E2A5A','Time Detective','Hear a hidden sentence. Catch its tense by tap or by voice, then echo it like a native.',['LISTENING','PRONUNCIATION']],
['m3','#0FB5A6','Tense Shifter','An idea and a time clue: say it in the right tense. Then Time Jump: 12 tenses against the clock.',['ACCURACY','SPEED']],
['m4','#E03B3B','Error Clinic','14 sick sentences with real learner mistakes. Find the error, then say the cure.',['ACCURACY','SELF-CORRECTION']],
['m5','#E0A100','The Mirror','“Are you the same person?” Personal questions, four target tenses and a live coach.',['PERSONAL SPEAKING','FLUENCY']],
['m6','#FF5A5F','What If Story Machine','Past, present and future worlds. Spin a tense, add to the story, alone or as a class.',['STORYTELLING','GROUP GAME']],
['m7','#5a3fd6','Tense Arena','Big What-if questions. Speak, defend your view and light up the 12-tense board.',['DEBATE','CHALLENGE']]];
function misStars(id){const p=S.prog[id]||{};const n=o=>Object.keys(o||{}).length;switch(id){
 case 'm1':{const c=n(p.said),b=p.bc||0;return (c>=4?1:0)+(c>=8?1:0)+(c>=12&&b>=3?1:0)}
 case 'm2':{const f=n(p.ft);return f>=14?3:f>=10?2:f>=6?1:0}
 case 'm3':{const o=n(p.ok),j=p.jump||0;return o>=8&&j>=8?3:o>=8?2:o>=4?1:0}
 case 'm4':{const c=n(p.cured);return c>=13?3:c>=9?2:c>=5?1:0}
 case 'm5':{const q=Object.values(p.q||{}).filter(x=>x>=60).length;return q>=5?3:q>=3?2:q>=1?1:0}
 case 'm6':{const w=n(p.w);return w}
 case 'm7':{const b=p.best||0;return b>=8?3:b>=6?2:b>=4?1:0}}return 0}
const MACHINE=`<svg class="machine" viewBox="0 0 450 300" aria-hidden="true"><defs><radialGradient id="mg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6e1ff"/></radialGradient><linearGradient id="ml" x1="0" x2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset=".5" stop-color="#0FB5A6"/><stop offset="1" stop-color="#FF5A5F"/></linearGradient></defs>
<circle cx="225" cy="150" r="128" fill="url(#mg)"/><circle class="ringA" cx="225" cy="150" r="112" fill="none" stroke="#7C5CFF" stroke-width="3" stroke-dasharray="4 14" opacity=".6"/><circle class="ringB" cx="225" cy="150" r="96" fill="none" stroke="#FF5A5F" stroke-width="2.5" stroke-dasharray="22 10" opacity=".55"/>
<path d="M30 150 C 120 60, 330 60, 420 150" fill="none" stroke="url(#ml)" stroke-width="6" stroke-linecap="round"/><circle class="orb" r="10" fill="#FFC23C" stroke="#fff" stroke-width="3"/>
<circle cx="225" cy="168" r="58" fill="#1E2A5A"/><circle cx="225" cy="168" r="50" fill="#fff"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${225+42*Math.sin(a)}" y1="${168-42*Math.cos(a)}" x2="${225+47*Math.sin(a)}" y2="${168-47*Math.cos(a)}" stroke="#1E2A5A" stroke-width="${i%3?2:4}"/>`}).join('')}
<line x1="225" y1="168" x2="225" y2="134" stroke="#7C5CFF" stroke-width="5" stroke-linecap="round" class="ringA"/><line x1="225" y1="168" x2="250" y2="168" stroke="#FF5A5F" stroke-width="4" stroke-linecap="round" class="ringB"/><circle cx="225" cy="168" r="5" fill="#1E2A5A"/>
<text x="32" y="185" font-family="Poppins,sans-serif" font-weight="800" font-size="17" fill="#7C5CFF">PAST</text><text x="225" y="56" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="17" fill="#0FB5A6">NOW</text><text x="418" y="185" text-anchor="end" font-family="Poppins,sans-serif" font-weight="800" font-size="17" fill="#FF5A5F">FUTURE</text>
<g transform="translate(95 250)" font-family="Poppins,sans-serif" font-weight="800" font-size="11" fill="#1E2A5A"><circle cx="10" cy="0" r="7" fill="#1E2A5A"/><text x="22" y="4">whole</text><path d="M78 0 q3 -7 6 0 q3 7 6 0 q3 -7 6 0" stroke="#0FB5A6" stroke-width="3" fill="none"/><text x="104" y="4">middle</text><path d="M160 4 q10 -14 20 -4" stroke="#7C5CFF" stroke-width="3" fill="none"/><text x="186" y="4">before</text><text x="240" y="4">↔ how long</text></g></svg>`;
R_.hub=v=>{const tot=MIS.reduce((s,m)=>s+misStars(m[0]),0);
 v.innerHTML=`<section class="card hero"><div><div class="lvl"><span>LESSON 15</span><span>B2+</span><span>LEVEL 4</span><span>GRAMMAR × SPEAKING</span></div>
 <h1>What If…?<br><em>The 12-Tense Time Machine</em></h1>
 <p class="sub">Two questions unlock all twelve English tenses. Then you speak with them: catch, fix, tell stories and debate.</p><div class="ar">سؤالان فقط يفتحان لك الأزمنة الاثني عشر، ثم تتكلّم بها: تلتقط، تصحّح، تحكي، وتناقش.</div>
 ${dialHTML('hub')}<div class="row"><button class="btn vio" data-act="go" data-s="m1">Start the Time Map ${ICON.next}</button></div></div>${MACHINE}</section>
 <div class="secret"><div class="q"><b>1 · WHEN?</b><div class="row" style="margin-top:6px">${D.TIMES.map(([t,n,ar])=>`<span class="tp ${({a:'P',p:'N',f:'F'})[t]} lit">${n}</span>`).join('')}</div><div class="ar">متى؟ ماضٍ، حاضر، مستقبل</div></div>
 <div class="q"><b>2 · HOW do you see the action?</b><div style="font-size:13.5px;margin-top:4px;line-height:1.5">${D.ASPECTS.map(a=>`<b>${a[1]}</b> = ${a[2]}`).join('<br>')}</div></div></div>
 <div class="meterbox"><b>Your journey</b><div class="prog"><i style="width:${Math.round(tot/21*100)}%"></i></div><span class="stars">${tot} / 21 ★</span></div>
 <div class="stops">${MIS.map(([id,c,t,d,tags],i)=>`<button class="stop ${i===0&&!tot?'first':''}" style="--c:${c}" data-act="go" data-s="${id}"><div class="ic">${SIC[id]}</div><div><h3>${t}</h3><p>${d}</p><div>${tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div>${starHTML(misStars(id))}</div><span class="num">${i+1}</span></button>`).join('')}</div>
 <div class="row center" style="margin-top:18px"><button class="btn sun" data-act="cert">🎓 My Time Master certificate</button></div><div id="cert"></div>`;
 autoIntro('hub')};
/* ================= STOP 1 · TIME MAP ================= */
let M1={tab:'map',t:null,a:null,c:null,b:0,code:'ppc',chal:null};
R_.m1=v=>{const p=S.prog.m1;p.said=p.said||{};
 v.innerHTML=backbar('1 · The Time Map','m1')+`<div class="tabs"><button class="tab ${M1.tab==='map'?'on':''}" data-act="m1tab" data-v="map">🗺 The Map</button><button class="tab ${M1.tab==='build'?'on':''}" data-act="m1tab" data-v="build">🧱 Build it</button></div><div id="m1v"></div>`;
 m1Tab();autoIntro('m1')};
function m1Tab(){const el=$('#m1v');if(!el)return;const p=S.prog.m1;
 if(M1.tab==='map'){const mk={};D.ORDER.forEach(c=>{if(p.said[c])mk[c]='done'});if(M1.c)mk[M1.c]=(mk[M1.c]||'')+' sel';
  el.innerHTML=`<div class="card" style="padding:14px"><div class="qrow"><span class="ql">1 · WHEN?</span>${D.TIMES.map(([t,n,ar])=>`<button class="qbtn ${M1.t===t?'on':''}" data-act="m1t" data-v="${t}">${n}<small class="ar" style="display:block">${ar}</small></button>`).join('')}</div>
  <div class="qrow"><span class="ql">2 · HOW?</span>${D.ASPECTS.map(([a,n,en,ar])=>`<button class="qbtn ${M1.a===a?'on':''}" data-act="m1a" data-v="${a}">${n}<small>${en}</small></button>`).join('')}</div>
  ${gridHTML({mark:mk})}<div class="row"><span style="font-size:13.5px;font-weight:700">Said aloud: ${Object.keys(p.said).length} / 12</span><div class="prog"><i style="width:${Object.keys(p.said).length/12*100}%"></i></div></div></div><div id="m1d"></div>`;
  if(M1.c)m1Open(M1.c,true)}
 else m1Build()}
function m1Open(c,noScroll){M1.c=c;M1.t=c[0];M1.a=c.slice(1);$$('#m1v .cell').forEach(b=>b.classList.toggle('sel',b.dataset.c===c));$$('[data-act=m1t]').forEach(b=>b.classList.toggle('on',b.dataset.v===M1.t));$$('[data-act=m1a]').forEach(b=>b.classList.toggle('on',b.dataset.v===M1.a));
 const x=D.T[c];const el=$('#m1d');
 el.innerHTML=`<div class="card detail ${TCLS(c)} pop"><div class="dhead"><div class="dname">${x[0]}</div><button class="play sm" data-act="say" data-id="tn_${c}">${ICON.play}</button></div><div class="ar" style="font-size:1.05em">${x[1]} · ${x[7]}</div>
 ${tlSVG(c)}<div class="formula">${x[2].split(' · ').map(f=>`<span>${esc(f)}</span>`).join('')}</div>
 <p style="margin:6px 0"><b>Use it for:</b> ${esc(x[3])}</p><div><b style="font-size:13px">Signal words:</b> ${x[4].map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div>
 ${[0,1].map(k=>{const key='m1_'+c+'_'+k;TASKS[key]={target:x[5+k],tense:c,modelId:'te_'+c+'_'+k,label:'Time Map · '+x[0]+' '+(k+1),done:R=>{if(R.noSR||(R.score>=60&&R.thit&&R.thit.length)){if(!S.prog.m1.said[c]){S.prog.m1.said[c]=1;save();const cell=$(`#m1v .cell[data-c="${c}"]`);if(cell){cell.classList.add('done','flash')}const n=Object.keys(S.prog.m1.said).length;toast(x[0]+' collected ★ '+n+'/12');teamAward(1);if(n===12){confetti();SFX.win()}}}}};
  return `<div class="exline"><button class="play sm" data-act="say" data-id="te_${c}_${k}">${ICON.play}</button><span class="tx">${hlTense(x[5+k],[c])}</span>${micHTML(key)}</div>`}).join('')}
 <div class="row" style="margin-top:10px"><button class="btn sm sec" data-act="m1step" data-v="-1">${ICON.back} Previous</button><button class="btn sm" data-act="m1step" data-v="1">Next tense ${ICON.next}</button></div></div>`;
 if(!noScroll)el.scrollIntoView({behavior:'smooth',block:'start'});later(()=>play('tn_'+c),250)}
function bParts(i,c){const [subj,v,obj]=D.BUILD[i],t=c[0],a=c.slice(1),perf=a==='p'||a==='pc',cont=a==='c'||a==='pc',third=subj==='She',plural=subj==='They';const P=[];
 if(t==='f')P.push(['will','time','TIME']);
 if(perf)P.push([t==='f'?'have':t==='a'?'had':(third?'has':'have'),P.length?'perf':'time perf',P.length?'PERFECT':'TIME · PERFECT']);
 if(cont)P.push([perf?'been':t==='f'?'be':t==='a'?(plural?'were':'was'):(subj==='I'?'am':plural?'are':'is'),P.length?'cont':'time cont',P.length?'CONTINUOUS':'TIME · CONTINUOUS']);
 const main=cont?v[4]:perf?v[3]:t==='a'?v[2]:t==='p'?(third?v[1]:v[0]):v[0];
 P.push([main,P.length?'main':'time main',cont?'V-ING':perf?'V3':t==='a'?'V2 · TIME':t==='p'?(third?'V1+S · TIME':'V1 · TIME'):'V1']);
 return [[subj,'subj','SUBJECT'],...P,[obj,'obj','']]}
function m1Build(){const el=$('#m1v'),c=M1.code,t=c[0],a=c.slice(1),perf=a==='p'||a==='pc',cont=a==='c'||a==='pc',i=M1.b;const parts=bParts(i,c);const key='m1b_'+i+'_'+c;
 TASKS[key]={target:parts.map(x=>x[0]).join(' ')+'.',tense:c,modelId:'b'+i+'_'+c,label:'Builder · '+TN(c)};
 el.innerHTML=`<div class="card" style="padding:16px"><div class="note"><b>The secret code:</b> the <b>first verb shows the TIME</b>. Add <b style="color:var(--pastd)">have + V3</b> → perfect. Add <b style="color:var(--presd)">be + V-ing</b> → continuous. That's all 12 tenses!<div class="ar">الفعل الأول يحدد الزمن. أضف have + التصريف الثالث ← تام. أضف be + ing ← مستمر.</div></div>
 <div class="qrow" style="margin-top:12px"><span class="ql">VERB</span>${D.BUILD.map((b,j)=>`<button class="qbtn ${j===i?'on':''}" data-act="bset" data-v="${j}">${b[0]} · ${b[1][0]} ${b[2]}</button>`).join('')}</div>
 <div class="qrow"><span class="ql">TIME</span>${D.TIMES.map(([tt,n])=>`<button class="qbtn ${t===tt?'on':''}" data-act="btime" data-v="${tt}">${n}</button>`).join('')}</div>
 <div class="qrow"><span class="ql">ADD</span><button class="toggle P ${perf?'on':''}" data-act="bperf"><i></i><span>Perfect<small>have + V3</small></span></button><button class="toggle N ${cont?'on':''}" data-act="bcont"><i></i><span>Continuous<small>be + V-ing</small></span></button></div>
 <div class="blocks">${parts.map(([w,r,l])=>`<div class="blk ${r}"><b>${w}</b><small>${l||'&nbsp;'}</small></div>`).join('')}</div>
 <div class="row center">${tp(c,'lit')}<button class="play sm" data-act="say" data-id="b${i}_${c}">${ICON.play}</button></div>${tlSVG(c)}
 ${micHTML(key,false,'Say it')}
 <div class="row center"><button class="btn sun" data-act="bchal">🎯 Challenge me</button><span id="bchal" class="k">${M1.chal?'Build the <span class="tp '+TCLS(M1.chal)+' lit">'+TN(M1.chal)+'</span>':''}</span><span class="chip">Built: ${S.prog.m1.bc||0}</span></div></div>`;
 if(M1.chal&&M1.chal===c){M1.chal=null;S.prog.m1.bc=(S.prog.m1.bc||0)+1;save();SFX.ok();react(true);teamAward(1);later(()=>{const e=$('#bchal');if(e)e.innerHTML='✅ Correct! Tap “Challenge me” again.'},50)}}
/* ================= STOP 2 · TIME DETECTIVE ================= */
let DT=null;
R_.m2=v=>{const p=S.prog.m2;p.ft=p.ft||{};if(!DT)DT={i:0,score:0,streak:0,tries:0,rev:false,order:[...D.DETECT.keys()]};DT.tries=0;DT.rev=false;
 const i=DT.order[DT.i],d=D.DETECT[i];
 v.innerHTML=backbar('2 · Time Detective','m2')+`<div class="row" style="margin-bottom:10px"><b>Case ${DT.i+1} / ${D.DETECT.length}</b><div class="prog"><i style="width:${DT.i/D.DETECT.length*100}%"></i></div><span>Score <b>${DT.score}</b></span><span class="streak">🔥 ${DT.streak}</span></div>
 <div class="case"><svg class="lens" viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3"><circle cx="20" cy="20" r="14"/><path d="M30 30l14 14"/></svg><div class="num">CASE FILE ${String(DT.i+1).padStart(2,'0')}</div>
 <div class="wavebar">${'<i></i>'.repeat(16)}</div><div class="row center"><button class="play" style="width:60px;height:60px" data-act="dtplay">${ICON.play}</button><button class="btn sm sec" data-act="dtclue">🔎 Clue</button></div>
 <div class="hidden-s" id="dts">${esc(d[1])}</div><div id="dtc" style="font-size:14px;color:#d9dcff"></div></div>
 <div class="card" style="padding:12px;margin-top:12px"><div class="row"><b style="flex:1">Which tense is it? Tap it, or say its name 🎤</b>${micHTML('dtname',false)}</div><div class="ar">اضغط على الزمن، أو قل اسمه بصوتك (مثلًا: past perfect)</div>${gridHTML({mini:true,act:'dtcell',svg:false})}<div id="dtres"></div></div>`;
 TASKS.dtname={hideFb:true,liveTZ:false,noSound:true,custom:c=>({parts:[]}),done:(R,c)=>{const code=TZ.fromName(c.text||'');if(code)dtAnswer(code);else if(c.text)toast('I heard “'+c.text+'”. Say e.g. “past perfect”.');else toast('Say the tense name, e.g. “present perfect continuous”.')}};
 later(()=>dtPlay(),500);autoIntro('m2')};
function dtPlay(){const i=DT.order[DT.i],b=$('[data-act=dtplay]'),w=$('.wavebar');if(!b)return;if(b.classList.contains('on')){stopAudio();return}w&&w.classList.add('on');play('dt'+i,b).then(()=>w&&w.classList.remove('on'))}
function dtAnswer(code){if(DT.rev)return;const i=DT.order[DT.i],d=D.DETECT[i],cell=$(`.cell[data-act=dtcell][data-c="${code}"]`);
 if(code===d[0]){cell&&cell.classList.add('ok');const pts=DT.tries===0?2:1;DT.score+=pts;DT.streak++;if(DT.tries===0){S.prog.m2.ft[i]=1;save()}react(true);teamAward(pts);dtReveal(true)}
 else{if(cell){cell.classList.add('no','shake');setTimeout(()=>cell.classList.remove('shake'),400)}DT.tries++;DT.streak=0;SFX.no();if(DT.tries>=2){react(false);dtReveal(false)}else{toast('Not '+TN(code)+'. Listen again!');later(()=>dtPlay(),700)}}}
function dtReveal(ok){DT.rev=true;const i=DT.order[DT.i],d=D.DETECT[i],c=d[0];$('#dts').classList.add('show');$('#dts').innerHTML=hlTense(d[1],[c]);const cell=$(`.cell[data-act=dtcell][data-c="${c}"]`);cell&&cell.classList.add('ok');
 const key='dte'+i;TASKS[key]={target:d[1],tense:c,modelId:'dt'+i,label:'Detective · case '+(i+1)};
 $('#dtres').innerHTML=`<div class="detail card ${TCLS(c)} pop" style="margin-top:10px"><div class="verdict ${ok?'ok':'no'}">${ok?ICON.ok:ICON.no}<span>${ok?'Case closed!':'The answer:'} ${TN(c)} <span class="ar">${TAR(c)}</span></span></div>${tlSVG(c)}<div class="formula"><span>${esc(D.T[c][2])}</span><span>🔎 ${esc(d[3])}</span></div>
 <div class="row"><b>Now echo it:</b><button class="play sm" data-act="say" data-id="dt${i}">${ICON.play}</button></div>${micHTML(key)}
 <div class="row center"><button class="btn vio" data-act="dtnext">${DT.i+1<D.DETECT.length?'Next case':'Finish'} ${ICON.next}</button></div></div>`;
 $('#dtres').scrollIntoView({behavior:'smooth',block:'nearest'})}
function dtEnd(v){const f=Object.keys(S.prog.m2.ft).length;SFX.win();confetti();
 v.innerHTML=backbar('2 · Time Detective')+`<div class="card cert" style="border-color:var(--ink)"><div class="hd" style="font-size:30px">All 16 cases closed!</div><p>Score: <b>${DT.score}</b> / 32 · First-try catches saved: <b>${f}</b> / 16</p>${starHTML(misStars('m2'))}<div class="row center" style="margin-top:12px"><button class="btn sec" data-act="dtagain">🔀 Play again (shuffled)</button><button class="btn vio" data-act="go" data-s="m3">Next stop: Tense Shifter ${ICON.next}</button></div></div>`}
/* ================= STOP 3 · TENSE SHIFTER & TIME JUMP ================= */
let SH={tab:'sh',i:0,hard:false},JP=null;
R_.m3=v=>{const p=S.prog.m3;p.ok=p.ok||{};v.innerHTML=backbar('3 · Tense Shifter','m3')+`<div class="tabs"><button class="tab ${SH.tab==='sh'?'on':''}" data-act="m3tab" data-v="sh">🔁 Shifter</button><button class="tab ${SH.tab==='jp'?'on':''}" data-act="m3tab" data-v="jp">⏱ Time Jump</button></div><div id="m3v"></div>`;m3Tab();autoIntro('m3')};
function m3Tab(){if(SH.tab==='sh')shRender();else jpIntro()}
function shRender(){const el=$('#m3v');if(!el)return;const [c,idea,clue,model]=D.SHIFT[SH.i],p=S.prog.m3;
 TASKS.sh={target:model,tense:c,modelId:'sh'+SH.i,label:'Shifter · '+TN(c),liveTZ:true,fb:(R,cc)=>shFb(R,cc),noSound:true};
 el.innerHTML=`<div class="row" style="margin-bottom:10px"><b>Card ${SH.i+1} / 12</b><div class="prog"><i style="width:${Object.keys(p.ok).length/12*100}%"></i></div><span class="chip">${Object.keys(p.ok).length} ✓</span><button class="toggle ${SH.hard?'on':''}" style="--c:var(--fut)" data-act="shhard"><i></i><span>Hide tense name<small>harder: read the clue</small></span></button></div>
 <div class="card shcard ${TCLS(c)}">${p.ok[SH.i]?'<span class="chip ok">✓ done</span> ':''}${SH.hard?'<span class="tp" style="--c:#999;--cd:#555">? Which tense?</span>':tp(c,'lit')}
 <div class="idea">${esc(idea)}</div><div class="clue">${ICON.clock} ${esc(clue)}</div>
 <div class="row center" style="margin-top:10px"><button class="btn sm sec" data-act="shform">💡 Formula</button><button class="btn sm sec" data-act="shmodel">${ICON.ear} Hear the model</button></div><div id="shhint"></div>
 ${micHTML('sh',true,'Say the full sentence')}
 <div class="row center"><button class="btn sm sec" data-act="shgo" data-v="-1">${ICON.back}</button><button class="btn sm vio" data-act="shgo" data-v="1">Next card ${ICON.next}</button></div></div>`}
function shFb(R,cc){const [c,,,model]=D.SHIFT[SH.i];if(cc.fail||R.silent)return fbHTML(R,cc);
 if(R.noSR){return `<div class="fb"><div class="verdict ok">${ICON.ear}<span>Compare with the model:</span></div><div class="said">“${esc(model)}”</div><div class="row"><button class="play sm" data-act="say" data-id="sh${SH.i}">${ICON.play}</button><button class="play sm teal" data-act="myrec">${ICON.play}</button> you <button class="btn sm teal" data-act="shself">I said it ✓</button></div></div>`}
 const ok=R.tzn.includes(c)&&R.al.score>=.5;if(ok)shOk();else{react(false)}
 const heard=R.tzn.filter(x=>x!==c);
 return `<div class="fb pop"><div class="verdict ${ok?'ok':'no'}">${ok?ICON.ok:ICON.no}<span>${ok?'Perfect shift! '+TN(c):R.tzn.includes(c)?'Right tense, but say the whole idea.':heard.length?'I heard the '+TN(heard[0])+'. You need the '+TN(c)+'.':'I didn\'t catch a '+TN(c)+'.'}</span></div>
 ${tzList(R,[c])}<div class="said"><b>Model:</b> ${hlTense(model,[c])} <button class="play sm" data-act="say" data-id="sh${SH.i}">${ICON.play}</button></div><div class="said"><b>I heard:</b> “${esc(R.text)}”</div>${ok?'':`<div class="tip">💡 ${esc(TN(c))} = ${esc(D.T[c][2])}</div>`}</div>`}
function shOk(){const p=S.prog.m3;if(!p.ok[SH.i]){p.ok[SH.i]=1;save();teamAward(2)}SFX.ok();react(true)}
function jpIntro(){const el=$('#m3v');if(!el)return;const p=S.prog.m3;JP={i:0,res:[],secs:JP?JP.secs:12};
 el.innerHTML=`<div class="card shcard" style="--c:var(--ink);--cd:var(--ink)"><div class="k" style="letter-spacing:.12em;color:var(--muted)">ONE IDEA · TWELVE TENSES · AGAINST THE CLOCK</div><div class="idea">${esc(D.JUMP_IDEA)}</div>
 <p>Each card shows a tense and a time clue. The mic opens by itself: say the sentence before the time runs out. The machine jumps as soon as it hears the right tense!</p><div class="ar">كل بطاقة فيها زمن ودليل زمني. الميكروفون يفتح تلقائيًا: قل الجملة قبل انتهاء الوقت.</div>
 <div class="qrow center"><span class="ql">SECONDS</span>${[8,12,16].map(s=>`<button class="qbtn ${JP.secs===s?'on':''}" data-act="jpsecs" data-v="${s}">${s}s${s===8?'<small>expert</small>':s===12?'<small>B2+</small>':'<small>warm-up</small>'}</button>`).join('')}</div>
 <div class="row center"><button class="btn cor" data-act="jpstart">⏱ Start Time Jump</button><span class="chip">Best: ${p.jump||0} / 12</span></div></div>`}
async function jpRun(){const el=$('#m3v'),n=NAV;JP.res=[];SFX.warp();await play('go');
 for(JP.i=0;JP.i<D.JUMP.length;JP.i++){if(n!==NAV)return;const [c,clue,model]=D.JUMP[JP.i];
  el.innerHTML=`<div class="card shcard ${TCLS(c)}"><div class="jtrack">${D.JUMP.map((_,k)=>`<i class="${k<JP.i?(JP.res[k]?'ok':'no'):k===JP.i?'cur':''}"></i>`).join('')}</div>${tp(c,'lit')}<div class="idea" style="font-size:clamp(18px,3.6vw,26px)">${esc(D.JUMP_IDEA)}</div><div class="clue">${ICON.clock} ${esc(clue)}</div>
  <div class="cring ${TCLS(c)}" id="jring"><b id="jt">${JP.secs}</b></div><div class="live" id="jlive">🎤 Speak now…</div><div class="row center"><button class="btn sm sec" data-act="jpskip">Skip ${ICON.next}</button></div></div>`;
  SFX.beep();const ok=await jpCard(c,n);if(n!==NAV)return;JP.res.push(ok);
  if(ok){SFX.ok();$('#jring')&&($('#jring').style.setProperty('--p',100))}else{SFX.no();const lv=$('#jlive');if(lv)lv.innerHTML=`<b>Model:</b> ${hlTense(model,[c])}`;await play('jp'+JP.i);await sleep(250)}}
 jpEnd()}
function jpCard(c,n){return new Promise(async res=>{let done=false;const t0=Date.now(),T=JP.secs*1000;const fin=ok=>{if(done)return;done=true;clearInterval(iv);capStop(true).then(()=>res(ok))};JP.skip=()=>fin(false);
  const iv=every(()=>{if(n!==NAV){fin(false);return}const left=Math.max(0,T-(Date.now()-t0));const r=$('#jring'),t=$('#jt');if(r)r.style.setProperty('--p',left/T*100);if(t)t.textContent=Math.ceil(left/1000);if(left<=3000&&left>2900)SFX.tick();if(left<=0)fin(false)},100);
  await capStart({free:true,maxMs:T+800,onText:x=>{const lv=$('#jlive');if(lv)lv.textContent=x;if(TZ.names(TZ.detect(x)).includes(c)&&hasRoot(x,'ask'))fin(true)}});if(done)capStop(true)})}
function jpEnd(){const el=$('#m3v'),ok=JP.res.filter(Boolean).length,p=S.prog.m3;p.jump=Math.max(p.jump||0,ok);save();if(ok>=8){confetti();SFX.win()}teamAward(Math.round(ok/2));
 el.innerHTML=`<div class="card shcard" style="--c:var(--ink)"><div class="hd" style="font-size:28px">Time Jump: ${ok} / 12</div>${starHTML(ok>=11?3:ok>=8?2:ok>=4?1:0)}<p>Best: ${p.jump} / 12</p>
 <div style="text-align:left">${D.JUMP.map(([c,clue,m],k)=>`<div class="exline ${TCLS(c)}"><span>${JP.res[k]?'✅':'❌'}</span><span class="tx">${hlTense(m,[c])}</span><button class="play sm" data-act="say" data-id="jp${k}">${ICON.play}</button></div>`).join('')}</div>
 <div class="row center" style="margin-top:12px"><button class="btn cor" data-act="jpstart">⏱ Jump again</button><button class="btn sec" data-act="go" data-s="m4">Next stop ${ICON.next}</button></div></div>`}
/* ================= STOP 4 · ERROR CLINIC ================= */
let EC={i:0,miss:0,found:false};
R_.m4=v=>{const p=S.prog.m4;p.cured=p.cured||{};EC.miss=0;EC.found=false;const e=D.ERRORS[EC.i],cured=p.cured[EC.i];
 const words=e[0].split(' ');const a=e[0].indexOf(e[1]),b=a+e[1].length;let pos=0;const bad=words.map(w=>{const s=pos,t=pos+w.length;pos=t+1;return a>=0&&s<b&&t>a});
 TASKS.ec={tense:e[3],label:'Clinic · patient '+(EC.i+1),noSound:true,custom:c=>ecCheck(c),fb:(R,c)=>ecFb(R,c)};
 v.innerHTML=backbar('4 · Error Clinic','m4')+`<div class="row" style="margin-bottom:10px"><b>Patient ${EC.i+1} / ${D.ERRORS.length}</b><div class="prog"><i style="width:${Object.keys(p.cured).length/D.ERRORS.length*100}%"></i></div><span class="hearts">❤️ ${Object.keys(p.cured).length}</span></div>
 <div class="card patient ${cured?'cured':''}" id="pat" style="padding:16px"><svg class="ecg ${cured?'well':'sick'}" viewBox="0 0 600 70" preserveAspectRatio="none"><path d="M0 40 H120 l12 -4 l10 4 H220 l10 -30 l12 56 l10 -38 l8 12 H360 l12 -4 l10 4 H600"/></svg>
 <div class="row" style="margin-top:10px"><button class="play cor" data-act="say" data-id="er${EC.i}">${ICON.play}</button><span class="k">Listen to the patient</span></div>
 <div class="wsent" id="ecw">${words.map((w,k)=>`<button data-act="ecw" data-b="${bad[k]?1:0}">${esc(w)}</button>`).join(' ')}</div>
 <div class="note"><b>Step 1:</b> tap the wrong word(s). <b>Step 2:</b> say the healthy sentence.<div class="ar">الخطوة ١: اضغط على الكلمة الخاطئة. الخطوة ٢: قل الجملة الصحيحة بصوتك.</div></div>
 <div id="ec2" class="${cured?'':'hidden'}"><div class="row" style="margin-top:10px"><b>Step 2 · Say the cure</b><button class="btn sm sec" data-act="echint">💡 Hint</button></div><div id="echint"></div>${micHTML('ec',true,'Say the correct sentence')}</div>
 <div id="ecwhy">${cured?ecWhy():''}</div>
 <div class="row center" style="margin-top:8px"><button class="btn sm sec" data-act="ecgo" data-v="-1">${ICON.back}</button><button class="btn sm vio" data-act="ecgo" data-v="1">Next patient ${ICON.next}</button></div></div>`;
 later(()=>play('er'+EC.i),400);autoIntro('m4')};
function ecWhy(){const e=D.ERRORS[EC.i];return `<div class="why pop"><b>Why?</b> ${esc(e[4])}<div class="ar">${e[5]}</div><div class="row" style="margin-top:6px"><b>Healthy:</b> <span>${hlTense(e[2][0],e[3])}</span><button class="play sm teal" data-act="say" data-id="ef${EC.i}">${ICON.play}</button></div></div>`}
function ecTap(btn){if(EC.found)return;if(btn.dataset.b==='1'){EC.found=true;$$('#ecw button[data-b="1"]').forEach(b=>b.classList.add('hit'));SFX.flat();toast('Found it! Now cure it.');$('#ec2').classList.remove('hidden');$('#ec2').scrollIntoView({behavior:'smooth',block:'nearest'})}
 else{btn.classList.add('miss');setTimeout(()=>btn.classList.remove('miss'),400);SFX.no();EC.miss++;if(EC.miss>=2){EC.found=true;$$('#ecw button[data-b="1"]').forEach(b=>b.classList.add('hit'));toast('Here is the problem.');$('#ec2').classList.remove('hidden')}}}
function ecCheck(c){const e=D.ERRORS[EC.i];let best=null;for(const r of e[2]){const R=evaluate(c,{target:r,tense:e[3]});if(!best||(R.al&&R.al.score>(best.al?best.al.score:0)))best=R}
 if(best.noSR||best.silent)return best;const said=' '+norm(c.text)+' ',span=norm(e[1]);const badKept=said.includes(' '+span+' ')&&!e[2].some(r=>(' '+norm(r)+' ').includes(' '+span+' '));
 best.cured=!badKept&&best.al.score>=.72&&e[3].some(x=>best.tzn.includes(x));best.badKept=badKept;return best}
function ecFb(R,c){if(c.fail||R.silent)return fbHTML(R,c);const e=D.ERRORS[EC.i];
 if(R.noSR)return `<div class="fb"><div class="said">Compare: <b>${esc(e[2][0])}</b> <button class="play sm teal" data-act="say" data-id="ef${EC.i}">${ICON.play}</button></div><button class="btn sm teal" data-act="ecself">I said it ✓</button></div>`;
 if(R.cured)ecCure();else react(false);
 return `<div class="fb pop"><div class="verdict ${R.cured?'ok':'no'}">${R.cured?ICON.ok:ICON.no}<span>${R.cured?'Heartbeat is back! The patient is healthy.':R.badKept?'The mistake is still there: “'+esc(e[1])+'”.':'Not cured yet. Check the tense and say the whole sentence.'}</span></div>${tzList(R,e[3])}<div class="said"><b>I heard:</b> “${esc(R.text)}”</div></div>`}
function ecCure(){const p=S.prog.m4;const first=!p.cured[EC.i];p.cured[EC.i]=1;save();const pt=$('#pat');if(pt){pt.classList.add('cured');const g=$('.ecg',pt);g.classList.remove('sick');g.classList.add('well')}SFX.beat();setTimeout(()=>SFX.beat(),700);react(true);if(first)teamAward(2);$('#ecwhy').innerHTML=ecWhy()}
/* ================= STOP 5 · THE MIRROR ================= */
let MR={i:0};
R_.m5=v=>{const p=S.prog.m5;p.q=p.q||{};const m=D.MIRROR[MR.i];
 TASKS.mr={free:true,maxMs:150000,tense:m[1],minWords:40,timer:'#mrt',peer:true,label:'Mirror · Q'+(MR.i+1),
  onText:x=>{const n=TZ.names(TZ.detect(x));$$('#mtz .tp').forEach(e=>{const on=n.includes(e.dataset.tz);if(on&&!e.classList.contains('lit'))SFX.lit();e.classList.toggle('lit',on)})},
  done:R=>{if(R.silent||R.noSR)return;const s=R.score;p.q[MR.i]=Math.max(p.q[MR.i]||0,s);save();teamAward((R.thit||[]).length);const b=$(`.qitem[data-i="${MR.i}"] .stars`);if(b)b.outerHTML=starHTML(starsOf(p.q[MR.i]));if((R.thit||[]).length===4){confetti()}}};
 v.innerHTML=backbar('5 · The Mirror','m5')+`<div class="mgrid"><div class="qlist">${D.MIRROR.map((q,i)=>`<button class="qitem ${i===MR.i?'on':''}" data-act="mrq" data-i="${i}">${esc(q[0])}${starHTML(starsOf(p.q[i]||0))}</button>`).join('')}</div>
 <div class="card mirror"><div class="mframe"><div class="k" style="color:var(--muted);letter-spacing:.14em;font-size:12px">THE MIRROR ASKS…</div><div class="big" style="margin:8px 0">${esc(m[0])}</div><button class="play" data-act="say" data-id="mq${MR.i}">${ICON.play}</button></div>
 <div style="margin-top:12px"><b>Target tenses</b> <span style="font-size:13px;color:var(--muted)">(they light up when you use them)</span><div class="row" id="mtz">${m[1].map(c=>tp(c)).join('')}</div></div>
 <div class="starters">${m[2].map(s=>`<span>${esc(s)}</span>`).join('')}</div>
 <div class="row"><button class="btn sm sec" data-act="mrmodel">${ICON.ear} Model answer</button><span style="flex:1"></span><span class="timer" id="mrt">0:00</span></div>
 <div id="mrmodel" class="model hidden">${hlTense(m[3])}<div class="row" style="margin-top:6px"><button class="play sm" data-act="say" data-id="ma${MR.i}">${ICON.play}</button><span style="font-size:13px;color:var(--muted)">Colours = tenses: violet past · teal present · coral future</span></div></div>
 ${micHTML('mr',true,'Answer in 4–6 sentences (40+ words). Tap ■ to finish.')}
 <div class="row center"><button class="btn sm vio" data-act="mrq" data-i="${(MR.i+1)%D.MIRROR.length}">Next question ${ICON.next}</button></div></div></div>`;
 later(()=>play('mq'+MR.i),350);autoIntro('m5')};
/* ================= STOP 6 · WHAT IF STORY MACHINE ================= */
let ST=null;const WART={
past:'<svg viewBox="0 0 300 120"><circle cx="70" cy="60" r="38" fill="#fff" opacity=".2"/><circle cx="70" cy="60" r="28" fill="none" stroke="#fff" stroke-width="5"/><path d="M70 42v18l12 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M150 60h60" stroke="#fff" stroke-width="5" stroke-dasharray="8 8"/><circle cx="240" cy="44" r="14" fill="#fff"/><path d="M222 92c0-16 8-26 18-26s18 10 18 26" fill="#fff"/><circle cx="180" cy="44" r="14" fill="none" stroke="#fff" stroke-width="4"/><path d="M162 92c0-16 8-26 18-26s18 10 18 26" fill="none" stroke="#fff" stroke-width="4"/></svg>',
present:'<svg viewBox="0 0 300 120"><path d="M120 100V58a30 30 0 0 1 60 0v42l-10-8-10 8-10-8-10 8-10-8z" fill="#fff" opacity=".85"/><circle cx="140" cy="60" r="4" fill="#0FB5A6"/><circle cx="160" cy="60" r="4" fill="#0FB5A6"/><g fill="#fff" opacity=".5"><ellipse cx="40" cy="100" rx="7" ry="11"/><ellipse cx="70" cy="88" rx="7" ry="11"/><ellipse cx="230" cy="92" rx="7" ry="11"/><ellipse cx="260" cy="80" rx="7" ry="11"/></g><circle cx="250" cy="30" r="9" fill="#ff3b47" class="blink"/><text x="232" y="56" fill="#fff" font-family="Poppins" font-weight="800" font-size="13">LIVE</text></svg>',
future:'<svg viewBox="0 0 300 120"><path d="M150 14c22 14 30 38 26 66h-52c-4-28 4-52 26-66z" fill="#fff"/><circle cx="150" cy="50" r="10" fill="#FF5A5F"/><path d="M124 72l-16 18h20M176 72l16 18h-20" fill="#fff"/><path d="M140 84l10 26 10-26" fill="#FFC23C"/><g fill="#fff"><circle cx="40" cy="30" r="2.5"/><circle cx="80" cy="90" r="2"/><circle cx="240" cy="24" r="3"/><circle cx="270" cy="80" r="2"/><circle cx="210" cy="100" r="2"/></g><text x="196" y="64" fill="#fff" font-family="Poppins" font-weight="800" font-size="20">2040</text></svg>'};
R_.m6=(v,arg)=>{const p=S.prog.m6;p.w=p.w||{};if(arg)ST={w:arg,turn:0,story:[],recs:[],pts:0,class:ST?ST.class:1,bag:[],pbag:[],sbag:[],cur:null};
 if(!ST||!ST.w){v.innerHTML=backbar('6 · What If Story Machine','m6')+`<div class="worlds">${D.WORLDS.map(w=>`<button class="world ${({a:'P',p:'N',f:'F'})[w.t]}" data-act="stworld" data-v="${w.id}"><div class="art" style="background:linear-gradient(135deg,var(--c),var(--cd))">${WART[w.id]}</div><div class="wb"><h3>${esc(w.name)}</h3><p style="margin:0 0 6px;font-size:14px">${esc(w.q)}</p><div class="row">${famOf(w.t).map(c=>tp(c)).join('')}</div>${p.w[w.id]?`<div class="chip ok">✓ ${p.w[w.id]} pts</div>`:''}</div></button>`).join('')}</div>`;autoIntro('m6');return}
 const w=D.WORLDS.find(x=>x.id===ST.w),cls=({a:'P',p:'N',f:'F'})[w.t];
 v.innerHTML=backbar('6 · '+w.name)+`<div class="card ${cls}" style="padding:16px;border-top:7px solid var(--c)"><div class="row"><div class="big" style="flex:1">${esc(w.q)}</div><button class="play" data-act="say" data-id="wq_${w.id}">${ICON.play}</button></div><div class="ar">${w.ar}</div>
 <details style="margin-top:8px"><summary class="k" style="cursor:pointer">📖 Hear how ${w.id==='present'?'Zoe':'Kai'} starts the story</summary><div class="model">${hlTense(w.model)}<div class="row" style="margin-top:6px"><button class="play sm" data-act="say" data-id="wm_${w.id}">${ICON.play}</button></div></div></details>
 <div class="qrow" style="margin-top:10px"><span class="ql">PLAYERS</span><button class="qbtn ${ST.class===1?'on':''}" data-act="stcls" data-v="1">Solo</button><button class="qbtn ${ST.class>1?'on':''}" data-act="stcls" data-v="${Math.max(ST.class,12)}">Whole class</button>${ST.class>1?`<span class="row"><button class="btn sm sec" data-act="stn" data-v="-1">−</button><b id="stn">${ST.class}</b> students<button class="btn sm sec" data-act="stn" data-v="1">+</button></span>`:''}</div>
 <div class="reels"><div class="reel" id="rlt"><small>YOUR TENSE</small><b>?</b></div><div class="reel" id="rlp"><small>TELL US ABOUT…</small><b>?</b></div></div>
 <div class="row center"><span id="stwho" class="stnum"></span><button class="btn cor" data-act="stspin" ${ST.turn>=8?'disabled':''}>🎰 Spin · turn ${Math.min(ST.turn+1,8)} / 8</button></div><div id="sthint"></div><div id="stmic" class="hidden">${micHTML('st',true,'Add 1–2 sentences to the story. Tap ■ to finish.')}</div>
 <div class="row" style="margin-top:8px"><b style="flex:1">📜 Our story</b><span class="chip" id="stpts">⭐ ${ST.pts} pts</span></div><div class="scroll" id="stscroll">${stStory()}</div>
 <div class="row center" style="margin-top:10px"><button class="btn sm teal" data-act="stprem" ${ST.recs.length?'':'disabled'}>🎬 Story premiere</button><button class="btn sm sec" data-act="stnew">New story</button><button class="btn sm sec" data-act="stworlds">Other worlds</button></div></div>`};
function stStory(){return ST.story.length?ST.story.map((s,k)=>`<p><span class="who">${s.who}</span><span class="tp ${TCLS(s.c)} ${s.ok?'lit':''}" style="font-size:11px;padding:2px 7px">${TN(s.c)}</span> ${s.text?hlTense(s.text):'<i>(recorded)</i>'}</p>`).join(''):'<p style="color:var(--muted)">Spin the machine to write the first line…</p>'}
async function stSpin(btn){const w=D.WORLDS.find(x=>x.id===ST.w),n=NAV;btn.disabled=true;$('#stmic').classList.add('hidden');$('#sthint').innerHTML='';
 if(!ST.bag.length)ST.bag=shuf([...famOf(w.t),...famOf(w.t)]);if(!ST.pbag.length)ST.pbag=shuf([...w.prompts]);
 const c=ST.bag.pop(),pr=ST.pbag.pop();let who='You';if(ST.class>1){if(!ST.sbag.length)ST.sbag=shuf(Array.from({length:ST.class},(_,i)=>i+1));who='#'+ST.sbag.pop()}
 const rt=$('#rlt'),rp=$('#rlp');rt.classList.add('spin');rp.classList.add('spin');SFX.reel();const fam=famOf(w.t);
 for(let k=0;k<14;k++){if(n!==NAV)return;$('b',rt).textContent=TN(fam[k%4]);$('b',rp).textContent=w.prompts[(k*3)%8];if(ST.class>1)$('#stwho').textContent='#'+(1+Math.floor(Math.random()*ST.class));await sleep(70*pace())}
 rt.classList.remove('spin');rp.classList.remove('spin');$('b',rt).textContent=TN(c);$('b',rp).textContent=pr;$('#stwho').textContent=ST.class>1?who:'';SFX.go();
 ST.cur={c,pr,who};const sample=D.STARTERS[c];
 $('#sthint').innerHTML=`<div class="note ${TCLS(c)}" style="margin-top:10px">${tp(c,'lit')} <b>${esc(D.T[c][2])}</b> · try: <i>${esc(sample)}</i><div class="ar">${TAR(c)}</div></div>`;
 TASKS.st={free:true,maxMs:60000,tense:c,label:'Story · '+w.name+' · turn '+(ST.turn+1),noSound:true,fb:(R,cc)=>stFb(R,cc)};$('#stmic').classList.remove('hidden');btn.disabled=false;
 if(ST.class>1)banner&&teamOn()?banner(who+' · your turn!',TMC[S.team.act]):toast(who+', your turn!')}
function stFb(R,cc){if(cc.fail||R.silent)return fbHTML(R,cc);const w=D.WORLDS.find(x=>x.id===ST.w),c=ST.cur.c;const ok=!R.noSR&&R.tzn.includes(c),fam=!R.noSR&&R.tzn.some(x=>x[0]===w.t);const pts=R.noSR?1:ok?2:fam?1:0;
 ST.pts+=pts;ST.story.push({who:ST.cur.who,c,ok,text:R.text});if(cc.blob)ST.recs.push(cc.blob);ST.turn++;ok?(SFX.ok(),react(true)):SFX.tap();teamAward(pts);
 $('#stscroll').innerHTML=stStory();$('#stscroll').scrollTop=1e6;const pc=$('#stpts');if(pc)pc.textContent='⭐ '+ST.pts+' pts';
 const b=$('[data-act=stspin]');if(b){b.innerHTML=ST.turn>=8?'✅ Story complete':'🎰 Spin · turn '+(ST.turn+1)+' / 8';b.disabled=ST.turn>=8}const pb=$('[data-act=stprem]');if(pb)pb.disabled=!ST.recs.length;
 if(ST.turn>=8){const p=S.prog.m6;p.w[ST.w]=Math.max(p.w[ST.w]||0,ST.pts);save();confetti();SFX.win()}
 setTimeout(()=>{$('#stmic')&&$('#stmic').classList.add('hidden')},2600);
 return `<div class="fb pop"><div class="verdict ${ok?'ok':'no'}">${ok?ICON.ok:ICON.no}<span>${R.noSR?'Recorded! +1':ok?'Great line! '+TN(c)+' +2':fam?'Nice, but not the '+TN(c)+' (+1)':'No '+TN(c)+' heard (0)'}</span></div>${tzList(R,[c])}</div>`}
async function stPrem(){const n=NAV;SFX.clap();for(const b of ST.recs){if(n!==NAV)return;await playBlob(b);await sleep(250)}}
/* ================= STOP 7 · TENSE ARENA ================= */
let AR={cat:-1,q:null,secs:90,press:true,lit:{},bag:[]};
R_.m7=v=>{AR.lit={};const p=S.prog.m7;
 v.innerHTML=backbar('7 · Tense Arena','m7')+`<div class="arena"><div class="qmach"><div class="cats"><button style="--qc:#E0A100" class="${AR.cat<0?'on':''}" data-act="arcat" data-v="-1">All</button>${D.ARENA.map((g,i)=>`<button style="--qc:${g[1]}" class="${AR.cat===i?'on':''}" data-act="arcat" data-v="${i}">${esc(g[0])}</button>`).join('')}</div>
 <div class="qcat" id="aqcat" style="--qc:${AR.q?D.ARENA[AR.q[0]][1]:'#7C5CFF'}">${AR.q?esc(D.ARENA[AR.q[0]][0]):'Spin for a big question'}</div><div class="qtext" id="aqtext">${AR.q?esc(D.ARENA[AR.q[0]][2][AR.q[1]]):'?'}</div>
 <div class="row center"><button class="btn sun" data-act="arspin">🎰 Spin</button><button class="play" data-act="arsay" ${AR.q?'':'disabled'}>${ICON.play}</button></div>
 <div class="row center" style="margin-top:10px">${[60,90,120].map(s=>`<button class="seg ${AR.secs===s?'on':''}" style="background:${AR.secs===s?'#fff':'transparent'};color:${AR.secs===s?'#1E2A5A':'#fff'}" data-act="arsecs" data-v="${s}">${s}s</button>`).join('')}<button class="toggle ${AR.press?'on':''}" style="--c:var(--fut);color:#1E2A5A" data-act="arpress"><i></i><span>Surprise tenses<small>called every 20s</small></span></button></div>
 <div class="cring F" id="arring" style="--p:100"><b id="artime">${fmt(AR.secs)}</b></div><div id="armic" class="${AR.q?'':'hidden'}">${micHTML('ar',true,'Start speaking · tap ■ to finish')}</div><div id="arcall"></div></div>
 <div class="card bingo"><div class="row"><b class="k" style="flex:1">TENSE BOARD</b><span class="stnum" style="font-size:34px;--c:var(--past)" id="arcount">0</span><b>/ 12</b></div>${gridHTML({act:'arcell',svg:false})}
 <div class="level" id="arlvl">${[[4,'Bronze'],[6,'Silver'],[8,'Gold'],[10,'Legend']].map(([n,l])=>`<span style="--c:${({Bronze:'#b06a2c',Silver:'#7d8aa8',Gold:'#e0a100',Legend:'#7C5CFF'})[l]}" data-n="${n}">${l} · ${n}</span>`).join('')}</div>
 <div class="note" style="margin-top:10px">Tip: travel in time while you argue: <i>“When I was younger, I believed… Lately, I've been thinking… By 2040, we'll have…”</i><div class="ar">نصيحة: تنقّل بين الأزمنة وأنت تدافع عن رأيك.</div></div><div style="margin-top:8px;font-size:13px">🏆 Your best: <b>${p.best||0}</b> tenses</div></div></div><div id="arrep"></div>`;
 TASKS.ar={free:true,minWords:60,maxMs:(AR.secs+2)*1000,liveTZ:false,label:'Arena',noSound:true,onStart:()=>arStart(),onText:x=>arLive(x),fb:(R,c)=>arReport(R,c),done:()=>arStop()};
 autoIntro('m7')};
async function arSpin(btn){btn.disabled=true;const n=NAV;const pool=[];D.ARENA.forEach((g,gi)=>{if(AR.cat<0||AR.cat===gi)g[2].forEach((q,qi)=>pool.push([gi,qi]))});
 AR.bag=AR.bag.filter(x=>pool.some(y=>y[0]===x[0]&&y[1]===x[1]));if(!AR.bag.length)AR.bag=shuf(pool);SFX.reel();
 for(let k=0;k<12;k++){if(n!==NAV)return;const r=pool[Math.floor(Math.random()*pool.length)];$('#aqtext').textContent=D.ARENA[r[0]][2][r[1]];$('#aqcat').textContent=D.ARENA[r[0]][0];$('#aqcat').style.setProperty('--qc',D.ARENA[r[0]][1]);await sleep(80)}
 AR.q=AR.bag.pop();const g=D.ARENA[AR.q[0]];$('#aqtext').textContent=g[2][AR.q[1]];$('#aqcat').textContent=g[0];$('#aqcat').style.setProperty('--qc',g[1]);SFX.go();btn.disabled=false;$('[data-act=arsay]').disabled=false;$('#armic').classList.remove('hidden');
 AR.lit={};$$('.cell[data-act=arcell]').forEach(c=>c.classList.remove('lit'));$('#arcount').textContent=0;$$('#arlvl span').forEach(s=>s.classList.remove('on'));$('#arrep').innerHTML='';
 await play('aq'+AR.q[0]+'_'+AR.q[1])}
function arStart(){const n=NAV,t0=Date.now(),T=AR.secs*1000;AR.lit={};$$('.cell[data-act=arcell]').forEach(c=>c.classList.remove('lit'));$('#arcount').textContent=0;$$('#arlvl span').forEach(s=>s.classList.remove('on'));let warned=false,nextCall=20000;
 AR.iv=every(()=>{if(n!==NAV)return;const el=Date.now()-t0,left=Math.max(0,T-el);const r=$('#arring'),t=$('#artime');if(r)r.style.setProperty('--p',left/T*100);if(t)t.textContent=fmt(Math.ceil(left/1000));
  if(!warned&&left<=10000&&T>20000){warned=true;play('tleft')}
  if(AR.press&&el>=nextCall&&left>8000){nextCall+=20000;const un=D.ORDER.filter(c=>!AR.lit[c]);if(un.length){const c=un[Math.floor(Math.random()*un.length)];AR.call=c;callout(TN(c),'NOW USE THE',TCOL(c));play('call_'+c);$('#arcall').innerHTML=`<div style="margin-top:6px">🎯 Surprise: ${tp(c,'lit')} <small>${esc(D.T[c][2])}</small></div>`}}
  if(left<=0){clearInterval(AR.iv);capStop();play('tup')}},200)}
function arLive(x){const tz=TZ.detect(x);let nw=0;tz.forEach(z=>{if(!AR.lit[z.t]){AR.lit[z.t]=z.phrase;nw++;const c=$(`.cell[data-act=arcell][data-c="${z.t}"]`);c&&c.classList.add('lit');if(AR.call===z.t){AR.call=null;toast('🎯 Surprise tense hit! +1');AR.bonus=(AR.bonus||0)+1;$('#arcall').innerHTML=''}}});
 if(nw){SFX.lit();const k=Object.keys(AR.lit).length;$('#arcount').textContent=k;$$('#arlvl span').forEach(s=>s.classList.toggle('on',k>=+s.dataset.n));if(k===8)play('gold')}}
function arStop(){clearInterval(AR.iv)}
function arReport(R,c){clearInterval(AR.iv);if(c.fail||R.silent)return fbHTML(R,c);if(!R.noSR)arLive(R.text);const k=Object.keys(AR.lit).length,p=S.prog.m7;
 const lvl=k>=10?'Legend':k>=8?'Gold':k>=6?'Silver':k>=4?'Bronze':'Warm-up';const R2=R;
 if(!R.noSR){p.best=Math.max(p.best||0,k);p.rounds=(p.rounds||0)+1;save();teamAward(k+(AR.bonus||0));if(k>=8){confetti();SFX.win()}}AR.bonus=0;
 const miss=D.ORDER.filter(x=>!AR.lit[x]);
 const rep=`<div class="card" style="padding:16px;margin-top:14px"><div class="row"><div class="hd" style="font-size:26px;flex:1">Round report · ${lvl}</div><span class="stnum" style="font-size:40px;--c:var(--past)">${k}</span><b>tenses</b></div>
 ${R.noSR?'<p>Word checking needs Chrome or Safari online. Your answer is recorded: listen and count your tenses with a partner.</p>':''}
 <div class="heard">${D.ORDER.filter(x=>AR.lit[x]).map(x=>`<div>${tp(x,'lit')} <i>“${esc(AR.lit[x])}”</i></div>`).join('')}</div>
 ${miss.length&&!R.noSR?`<div class="tip">💡 Next time, add: ${miss.slice(0,3).map(x=>`<b>${TN(x)}</b> (${esc(D.T[x][2])})`).join(' · ')}</div>`:''}
 ${fbHTML(R2,c,{tz:false,peer:true})}
 <div class="row center" style="margin-top:10px"><button class="btn sun" data-act="arspin2">🎰 Next question</button><button class="btn sec" data-act="cert">🎓 Certificate</button></div></div>`;
 setTimeout(()=>{const el=$('#arrep');if(el){el.innerHTML=rep;el.scrollIntoView({behavior:'smooth',block:'start'})}},60);return ''}
/* ================= CERTIFICATE ================= */
function cert(){const tot=MIS.reduce((s,m)=>s+misStars(m[0]),0);let el=$('#cert');if(!el){el=document.createElement('div');el.id='cert';$('#view').appendChild(el)}
 el.innerHTML=`<div class="card cert" style="margin-top:16px"><div class="hd" style="font-size:13px;letter-spacing:.2em;color:var(--muted)">MYALM EDUCATION · LESSON 15 · B2+</div><div class="hd" style="font-size:clamp(24px,5vw,36px);margin:6px 0">Time Master Certificate</div>
 <input id="cname" placeholder="Write your name" value="${esc(S.name||'')}"><div style="margin:12px 0"><div class="stamp">TIME MASTER</div></div>
 <p style="margin:8px 0">has travelled through the 12 English tenses by speaking.</p><div class="row center">${MIS.map(([id,c,t])=>`<span class="chip" style="border-color:${c}">${t} ${starHTML(misStars(id))}</span>`).join('')}</div>
 <p class="hd" style="font-size:20px">${tot} / 21 ★</p><div style="font-size:13px;color:var(--muted)">${new Date().toLocaleDateString()}</div>
 <div class="row center" style="margin-top:10px"><button class="btn sec" data-act="recs">${ICON.tape} My recordings</button><button class="btn" data-act="home">${ICON.home} All stops</button></div></div>`;
 $('#cname').oninput=e=>{S.name=e.target.value;save()};confetti();SFX.win();playDial('fin');el.scrollIntoView({behavior:'smooth',block:'start'})}
/* ================= EVENTS ================= */
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const a=t.dataset.act;if(!['mic','say','dial','dtplay','arspin','stspin','dtcell','ecw','arspin2'].includes(a))SFX.tap();
 switch(a){
 case 'home':go('hub');break;
 case 'go':go(t.dataset.s);break;
 case 'acc':S.acc=t.dataset.v;save();renderCtrl();stopAudio();toast(S.acc==='US'?'American voices':'British voices');break;
 case 'rate':S.rate=+t.dataset.v;save();renderCtrl();AU.playbackRate=rate();break;
 case 'ar':S.ar=!S.ar;save();renderCtrl();break;
 case 'sfx':S.sfx=!S.sfx;save();renderCtrl();break;
 case 'mode':{const m=t.dataset.v;if(m==='group'){teamSetup();break}S.mode=m;if(teamOn()){S.team.on=false;renderTeam()}save();renderCtrl();toast(m==='pairs'?'Pairs: after each answer, your partner checks you.':'Solo mode');break}
 case 'save':save();toast('Progress saved on this device ✓');break;
 case 'restart':modal(`<h3 class="hd">Start the lesson again?</h3><p>Your stars and progress will reset. Your voice recordings stay saved.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="closedrawer">Cancel</button><button class="btn cor" data-act="doreset">Restart</button></div>`);break;
 case 'doreset':S.prog=JSON.parse(JSON.stringify(DEF.prog));S.heard={};save();DT=null;ST=null;$('#drawer').className='drawer';go('hub');toast('Fresh start!');break;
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
 /* m1 */
 case 'm1tab':M1.tab=t.dataset.v;$$('.tab').forEach(b=>b.classList.toggle('on',b===t));m1Tab();break;
 case 'm1t':M1.t=t.dataset.v;$$('[data-act=m1t]').forEach(b=>b.classList.toggle('on',b===t));if(M1.a)m1Open(M1.t+M1.a);break;
 case 'm1a':M1.a=t.dataset.v;$$('[data-act=m1a]').forEach(b=>b.classList.toggle('on',b===t));if(M1.t)m1Open(M1.t+M1.a);else toast('Now pick WHEN: past, present or future');break;
 case 'cell':m1Open(t.dataset.c);break;
 case 'm1step':{const i=D.ORDER.indexOf(M1.c||'as');m1Open(D.ORDER[(i+ +t.dataset.v+12)%12]);break}
 case 'bset':M1.b=+t.dataset.v;m1Build();break;
 case 'btime':M1.code=t.dataset.v+M1.code.slice(1);m1Build();later(()=>play('b'+M1.b+'_'+M1.code),120);break;
 case 'bperf':case 'bcont':{const a=M1.code.slice(1);let perf=a==='p'||a==='pc',cont=a==='c'||a==='pc';if(t.dataset.act==='bperf')perf=!perf;else cont=!cont;M1.code=M1.code[0]+(perf&&cont?'pc':perf?'p':cont?'c':'s');m1Build();later(()=>play('b'+M1.b+'_'+M1.code),120);break}
 case 'bchal':{let c;do{c=D.ORDER[Math.floor(Math.random()*12)]}while(c===M1.code);M1.chal=c;$('#bchal').innerHTML='Build the <span class="tp '+TCLS(c)+' lit">'+TN(c)+'</span>';play('tn_'+c);break}
 /* m2 */
 case 'dtplay':dtPlay();break;
 case 'dtclue':{const d=D.DETECT[DT.order[DT.i]];$('#dtc').textContent='🔎 Listen for: '+d[3];break}
 case 'dtcell':SFX.tap();dtAnswer(t.dataset.c);break;
 case 'dtnext':if(DT.i+1>=D.DETECT.length)dtEnd($('#view'));else{DT.i++;go('m2')}break;
 case 'dtagain':DT={i:0,score:0,streak:0,tries:0,rev:false,order:shuf([...D.DETECT.keys()])};go('m2');break;
 /* m3 */
 case 'm3tab':SH.tab=t.dataset.v;$$('.tab').forEach(b=>b.classList.toggle('on',b===t));stopAudio();capStop(true);NAV++;m3Tab();break;
 case 'shhard':SH.hard=!SH.hard;shRender();break;
 case 'shform':{const c=D.SHIFT[SH.i][0];$('#shhint').innerHTML=`<div class="note" style="margin-top:8px">${tp(c,'lit')} ${esc(D.T[c][2])}<div class="ar">${TAR(c)}</div></div>`;break}
 case 'shmodel':{$('#shhint').innerHTML=`<div class="note" style="margin-top:8px">${hlTense(D.SHIFT[SH.i][3],[D.SHIFT[SH.i][0]])}</div>`;play('sh'+SH.i);break}
 case 'shgo':SH.i=(SH.i+ +t.dataset.v+12)%12;stopAudio();capStop(true);shRender();break;
 case 'shself':shOk();t.disabled=true;break;
 case 'jpsecs':JP.secs=+t.dataset.v;$$('[data-act=jpsecs]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'jpstart':jpRun();break;
 case 'jpskip':JP.skip&&JP.skip();break;
 /* m4 */
 case 'ecw':ecTap(t);break;
 case 'echint':{const e=D.ERRORS[EC.i];$('#echint').innerHTML=`<div class="note">Use the ${e[3].map(c=>tp(c,'lit')).join(' or ')} · ${esc(D.T[e[3][0]][2])}</div>`;break}
 case 'ecgo':EC.i=(EC.i+ +t.dataset.v+D.ERRORS.length)%D.ERRORS.length;go('m4');break;
 case 'ecself':ecCure();t.disabled=true;break;
 /* m5 */
 case 'mrq':MR.i=+t.dataset.i;go('m5');break;
 case 'mrmodel':{const m=$('#mrmodel');m.classList.toggle('hidden');if(!m.classList.contains('hidden'))play('ma'+MR.i);else stopAudio();break}
 /* m6 */
 case 'stworld':go('m6',t.dataset.v);break;
 case 'stworlds':ST.w=null;go('m6');break;
 case 'stnew':go('m6',ST.w);break;
 case 'stcls':ST.class=+t.dataset.v;ST.sbag=[];go('m6');break;
 case 'stn':ST.class=Math.max(2,Math.min(60,ST.class+ +t.dataset.v));ST.sbag=[];$('#stn').textContent=ST.class;break;
 case 'stspin':stopAudio();stSpin(t);break;
 case 'stprem':stPrem();break;
 /* m7 */
 case 'arcat':AR.cat=+t.dataset.v;$$('[data-act=arcat]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'arspin':stopAudio();await capStop(true);arSpin(t);break;
 case 'arspin2':{window.scrollTo({top:0,behavior:'smooth'});const b=$('[data-act=arspin]');if(b)arSpin(b);break}
 case 'arsay':if(AR.q)toggleBtnPlay(t,'aq'+AR.q[0]+'_'+AR.q[1]);break;
 case 'arsecs':AR.secs=+t.dataset.v;go('m7');break;
 case 'arpress':AR.press=!AR.press;t.classList.toggle('on',AR.press);break;
 case 'arcell':toast(TN(t.dataset.c)+': '+D.T[t.dataset.c][2]);break;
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
