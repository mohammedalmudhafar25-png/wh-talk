/* ================= L15 v3 · 5 stops × 2 integrated activities · hosts Ms. Sara & Mr. Adam ================= */
const HIMG=/*HIMG*/{};
const STOPS=D.STOPS,SID=STOPS.map(s=>s[0]);
const SIC3={s1:SIC.m1,s2:SIC.m2,s3:SIC.m5,s4:SIC.m6,s5:SIC.m7};
const cnt=o=>Object.keys(o||{}).length;
SID.forEach(s=>{S.prog[s]=S.prog[s]||{};['a','b'].forEach(k=>S.prog[s][k]=S.prog[s][k]||{})});
S.prog.m6=S.prog.m6||{};S.prog.m6.w=S.prog.m6.w||{};S.prog.m7=S.prog.m7||{};S.prog.m3=S.prog.m3||{};
const PCT={
 s1:{a:p=>cnt(p.said)/12,b:p=>cnt(p.ok)/12},
 s2:{a:p=>(cnt(p.ok)+cnt(p.gap))/24,b:p=>cnt(p.ok)/D.ERRORS.length},
 s3:{a:p=>Math.min(1,Object.values(p.q||{}).filter(x=>x>=60).length/2),b:p=>Math.min(1,(Object.values(p.w||{}).filter(x=>x>=60).length+Object.values(p.r||{}).filter(x=>x>=60).length)/2)},
 s4:{a:p=>Math.min(1,cnt(p.w)),b:p=>Math.min(1,cnt(p.w))},
 s5:{a:p=>Math.min(1,(p.best||0)/10),b:p=>Math.min(1,Math.max(p.best||0,p.bw||0)/8)}};
const pct=(s,k)=>Math.max(0,Math.min(1,PCT[s][k](S.prog[s][k]||{})));
function misStars(s){const a=pct(s,'a'),b=pct(s,'b');return (a>=.5?1:0)+(b>=.5?1:0)+(a>=.9&&b>=.9?1:0)}
function bump(s,k){const was=S.prog[s][k]._done;if(!was&&pct(s,k)>=1){S.prog[s][k]._done=1;save();confetti();SFX.win();toast('Activity complete! ★')}const st=$('.sbanner .stars');if(st)st.outerHTML=starHTML(misStars(s));const bar=$(`.atab[data-k="${k}"] .aprog i`);if(bar)bar.style.width=pct(s,k)*100+'%'}
/* ---------- hosts: figures, talking animation ---------- */
function fig(r,pose,cls=''){return `<img class="hfig ${cls}" data-r="${r}" data-pose="${pose}" src="${HIMG[r+'_'+pose]}" alt="${D.HOSTS[r]}" draggable="false">`}
function head(r){return `<img class="hhead" src="${HIMG[r+'_head']}" alt="${D.HOSTS[r]}">`}
let TALK=null;
function setTalk(r,id){TALK=r;$$('.hfig').forEach(i=>{const on=!!r&&i.dataset.r===r;i.classList.toggle('talk',on);const p=i.dataset.pose;if(p==='stand'||p==='present'&&i.dataset.base==='stand'){i.dataset.base='stand';const np=on?'present':'stand';if(i.dataset.pose!==np){i.dataset.pose=np;i.src=HIMG[i.dataset.r+'_'+np]}}});
 $$('[data-clip]').forEach(e=>e.classList.toggle('speaking',!!id&&e.dataset.clip===id))}
const _play0=play;play=function(id,btn){const r=(D.ROLE||{})[id];if(r)setTalk(r,id);const p=_play0(id,btn);Promise.resolve(p).then(()=>{if(TALK===r)setTalk(null)});return p};
const _stop0=stopAudio;stopAudio=function(){setTalk(null);return _stop0.apply(this,arguments)};
async function seq(ids){const n=NAV;for(const id of ids){if(n!==NAV)return false;const ok=await play(id);if(!ok||n!==NAV)return false;await sleep(220*pace())}return true}
/* host instruction bubble (one voiced line) */
function hostSay(clip,pose){const [r,t]=D.AI[clip.replace('ai_','')]||[];if(!r)return'';return `<div class="hsay" data-clip="${clip}">${fig(r,pose||'present','sm')}<div class="hsb"><b>${D.HOSTS[r]}</b> ${esc(t)}<button class="play sm" data-act="say" data-id="${clip}">${ICON.play}</button></div></div>`}
function markIfPlaying(k){setTimeout(()=>{try{if(!AU.paused&&AU.currentTime>0){S.heard[k]=1;save()}}catch(e){}},900)}
function autoSay(clip){const n=NAV;S.heard=S.heard||{};if(S.heard[clip])return;later(()=>{if(n===NAV&&!curRes){play(clip);markIfPlaying(clip)}},600)}
function autoIntro(id){const n=NAV;S.heard=S.heard||{};if(S.heard[id])return;setTimeout(()=>{if(n===NAV&&!curRes){const b=$(`[data-act=dial][data-id="${id}"]`);if(b){playDial(id,b);markIfPlaying(id)}}},450)}
/* dialogue (intro conversations) */
function dialHTML(id){const d=D.DIAL[id];if(!d)return'';return `<div class="dial3" data-dial="${id}"><button class="play" data-act="dial" data-id="${id}">${ICON.play}</button><div class="dlines">${d.map(([r,t],j)=>`<div class="dl" data-j="${j}" data-clip="${id}_${j}">${head(r)}<span class="dtx"><b>${D.HOSTS[r]}</b> ${esc(t)}</span></div>`).join('')}${D.DIAL_AR[id]&&S.ar?`<div class="ar">${D.DIAL_AR[id]}</div>`:''}</div></div>`}
async function playDial(id,btn){if(btn&&btn.classList.contains('on')){stopAudio();return}const d=D.DIAL[id];if(!d)return;const box=btn?btn.closest('.dial3'):$(`.dial3[data-dial="${id}"]`);const n=NAV,me=++DIALRUN;btn=btn||(box&&$('[data-act=dial]',box));
 if(btn){btn.classList.add('on');btn.innerHTML=ICON.stop}
 for(let j=0;j<d.length;j++){if(n!==NAV||me!==DIALRUN)break;box&&$$('.dl',box).forEach(e=>e.classList.toggle('cur',+e.dataset.j===j));const ok=await play(id+'_'+j);if(!ok||n!==NAV||me!==DIALRUN)break;await sleep(140*pace())}
 box&&$$('.dl',box).forEach(e=>e.classList.remove('cur'));if(btn&&me===DIALRUN){btn.classList.remove('on');btn.innerHTML=ICON.play}}
/* phases */
const PHI={LISTEN:'ear',SPEAK:'mic',WRITE:'pen',THINK:'bulb'};
function phasesHTML(list){return `<div class="phases">${list.map((k,i)=>`<div class="ph" data-ph="${i}" style="--k:${SKILL[k]||'#0FB5A6'}"><span>${SKI[PHI[k]]}</span><b>${i+1}. ${k[0]+k.slice(1).toLowerCase()}</b></div>${i<list.length-1?'<i class="pharr">›</i>':''}`).join('')}</div>`}
function phase(i){$$('.phases .ph').forEach(e=>{const k=+e.dataset.ph;e.classList.toggle('on',k===i);e.classList.toggle('done',k<i)})}
function step(n,title,body,cls=''){return `<div class="stepcard ${cls}" data-step="${n}"><div class="sth"><span class="stn">${n}</span><b>${title}</b></div>${body}</div>`}
/* ================= HUB ================= */
R_.hub=v=>{const tot=SID.reduce((s,x)=>s+misStars(x),0);const next=SID.find(x=>misStars(x)<3)||'s1';
 v.innerHTML=`<section class="hero3"><div class="h3text"><div class="lvl"><span>LESSON 15</span><span>B2+</span><span>LEVEL 4</span></div>
 <h1>What If…?<br><em>The 12-Tense Time Machine</em></h1>
 <p class="sub">Two questions unlock all twelve English tenses. Five stops, two activities each: you listen, speak and write, step by step.</p>${S.ar?'<div class="ar" style="color:#e4dcff">سؤالان فقط يفتحان لك الأزمنة الاثني عشر: خمس محطات، في كل محطة نشاطان.</div>':''}
 <div class="row" style="margin-top:14px"><button class="btn sun big" data-act="go" data-s="${next}">${tot?'Continue':'Start the journey'} ${ICON.next}</button><span class="jstars">${tot} / 15 ★</span></div><button class="btn sm glass" style="margin-top:10px" data-act="micinfo">🎤 Test the microphone first</button></div>
 <div class="duo">${fig('A','wave','enter l')}${fig('B','wave','enter r')}</div></section>
 ${dialHTML('hub')}
 <div class="qs2"><div class="q"><b>1 · WHEN?</b><div class="row">${D.TIMES.map(([t,n,ar])=>`<span class="tp ${({a:'P',p:'N',f:'F'})[t]} lit">${n}${S.ar?` <span class="ar" style="color:#fff;font-size:12px">${ar}</span>`:''}</span>`).join('')}</div></div>
 <div class="q"><b>2 · HOW do you see the action?</b><div class="aspects">${D.ASPECTS.map(a=>`<div><span class="tl-mini">${tlSVG('p'+a[0],true)}</span><b>${a[1]}</b> ${a[2]}</div>`).join('')}</div></div></div>
 <h2 class="hd jt">Your journey</h2>
 <div class="path">${STOPS.map(([id,c,t,sub,ar,acts],i)=>`<button class="pstop ${misStars(id)>=3?'full':''}" style="--c:${c}" data-act="go" data-s="${id}"><span class="pn">${i+1}</span><div class="pic">${SIC3[id]}</div><div class="pb"><h3>${t}</h3><p>${esc(sub)}</p>
  ${acts.map(([k,n,sk])=>`<div class="pact"><span class="pk">${k==='a'?'1':'2'}</span><b>${n}</b><span class="skd">${sk.map(x=>`<i style="--k:${SKILL[x]}" title="${x}">${SKI[PHI[x]]}</i>`).join('')}</span><span class="mini"><i style="width:${pct(id,k)*100}%"></i></span></div>`).join('')}${starHTML(misStars(id))}</div></button>`).join('')}</div>
 <div class="row center" style="margin-top:18px"><button class="btn sun" data-act="cert">🎓 My Time Master certificate</button></div><div id="cert"></div>`;
 autoIntro('hub')};
/* ================= STOP SHELL ================= */
const ACT={};
function stopView(v,s){const m=STOPS.find(x=>x[0]===s),i=SID.indexOf(s),k=ACT[s]||'a';
 v.innerHTML=`<div class="sbanner" style="--c:${m[1]}"><button class="btn sm glass" data-act="home">${ICON.back} Stops</button><div class="sbi">${SIC3[s]}</div><div class="sbt"><div class="sbn">STOP ${i+1} OF 5</div><h2>${m[2]}</h2><p>${esc(m[3])}</p>${S.ar?`<div class="ar" style="color:#e9ddff">${m[4]}</div>`:''}</div>${starHTML(misStars(s))}<div class="bduo">${fig('A','walk','walkin')}${fig('B','walk','walkin d2')}</div></div>
 ${dialHTML(s)}
 <div class="atabs">${m[5].map(([kk,n,sk,desc,ar],j)=>`<button class="atab ${kk===k?'on':''}" data-act="atab" data-s="${s}" data-k="${kk}" style="--c:${m[1]}"><span class="an">ACTIVITY ${j+1}</span><b>${n}</b><span class="skd">${sk.map(x=>`<i style="--k:${SKILL[x]}">${SKI[PHI[x]]}</i>`).join('')}</span><small>${esc(desc)}</small><span class="aprog"><i style="width:${pct(s,kk)*100}%"></i></span></button>`).join('')}</div>
 <div id="act"></div>`;
 later(()=>$$('.bduo .hfig').forEach(f=>{f.dataset.pose='wave';f.src=HIMG[f.dataset.r+'_wave']}),1300);
 later(()=>$$('.bduo .hfig').forEach(f=>{f.dataset.pose='stand';f.src=HIMG[f.dataset.r+'_stand']}),3600);
 openAct(s,k,true);autoIntro(s)}
function openAct(s,k,first){ACT[s]=k;$$('.atab').forEach(b=>b.classList.toggle('on',b.dataset.k===k));const el=$('#act');if(!el)return;stopAudio();capStop(true);clearAllTimers();NAV++;$$('.mic.rec').forEach(b=>b.classList.remove('rec'));el.innerHTML='';AR3[s+k](el);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');
 if(!first){window.scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});autoSay('ai_'+s+k)}else{S.heard=S.heard||{};if(S.heard[s])autoSay('ai_'+s+k)}}
function nextActBtn(s,k){const i=SID.indexOf(s);return k==='a'?`<button class="btn grad" data-act="atab" data-s="${s}" data-k="b">Next: Activity 2 ${ICON.next}</button>`:i<4?`<button class="btn grad" data-act="go" data-s="${SID[i+1]}">Next stop: ${STOPS[i+1][2]} ${ICON.next}</button>`:`<button class="btn sun" data-act="cert">🎓 Certificate</button>`}
SID.forEach(s=>R_[s]=v=>stopView(v,s));
const AR3={};
/* ================= STOP 1 · TIME MAP ================= */
const T1={t:null,a:null};
AR3.s1a=el=>{const p=S.prog.s1.a;p.said=p.said||{};p.seen=p.seen||{};const c=T1.t&&T1.a?T1.t+T1.a:null;
 el.innerHTML=hostSay('ai_s1a')+phasesHTML(['THINK','LISTEN','SPEAK'])+`<div class="card pad">
 <div class="qrow"><span class="ql">1 · WHEN?</span>${D.TIMES.map(([t,n,ar])=>`<button class="qbtn big ${({a:'P',p:'N',f:'F'})[t]} ${T1.t===t?'on':''}" data-act="t1t" data-v="${t}">${n}${S.ar?`<small class="ar" style="display:block">${ar}</small>`:''}</button>`).join('')}</div>
 <div class="qrow"><span class="ql">2 · HOW?</span>${D.ASPECTS.map(([a,n,en])=>`<button class="qbtn ${T1.a===a?'on':''}" data-act="t1a" data-v="${a}"><span class="tl-mini">${tlSVG('p'+a,true)}</span>${n}<small>${en}</small></button>`).join('')}</div>
 <div class="eq"><span>${T1.t?D.TIMES.find(x=>x[0]===T1.t)[1]:'WHEN?'}</span>+<span>${T1.a?D.ASPECTS.find(x=>x[0]===T1.a)[1]:'HOW?'}</span>=<b>${c?TN(c):'?'}</b></div></div>
 <div id="t1card">${c?t1Card(c):`<div class="empty">Pick one time and one way of seeing the action.${S.ar?' <span class="ar">اختر الزمن وطريقة رؤية الحدث.</span>':''}</div>`}</div>
 <div class="card pad" style="margin-top:12px"><div class="row"><b style="flex:1" id="t1count">Your map · ${cnt(p.said)} / 12 said ★</b><button class="btn sm" data-act="t1next">Next new tense ${ICON.next}</button></div>${gridHTML({mini:true,act:'t1cell',svg:false,mark:Object.fromEntries(D.ORDER.map(z=>[z,(p.said[z]?'done':'')+(z===c?' sel':'')]))})}
 ${cnt(p.said)>=12?`<div class="row center" style="margin-top:10px">${nextActBtn('s1','a')}</div>`:''}</div>`;
 phase(c?(p.said[c]?3:1):0)};
function t1Card(c){const x=D.T[c],p=S.prog.s1.a;return `<div class="card t1c ${TCLS(c)} pop">
 ${step(2,'Listen: '+D.HOSTS.A+' explains, '+D.HOSTS.B+' gives an example',`<div class="dhead"><div class="dname">${x[0]}</div>${S.ar?`<span class="ar" style="font-size:1.1em">${x[1]}</span>`:''}<button class="btn sm teal" data-act="t1listen">${ICON.play} Listen</button></div>${tlSVG(c)}
 <div class="formula">${x[2].split(' · ').map(f=>`<span>${esc(f)}</span>`).join('')}</div>
 <div class="hline2" data-clip="tx_${c}">${head('A')}<div><b>Use it for:</b> ${esc(x[3])}${S.ar?`<div class="ar">${x[7]}</div>`:''}</div></div>
 <div class="hline2 ex" data-clip="te_${c}">${head('B')}<div class="tx">${hlTense(x[5],[c])}</div><button class="play sm" data-act="say" data-id="te_${c}">${ICON.play}</button></div>`)}
 ${step(3,'Your turn: say the example',`${micHTML('t1s_'+c,true,p.said[c]?'✓ Said. Say it again to practise.':'Tap the mic and read the example aloud')}`)}</div>`}
function t1Pick(){const c=T1.t+T1.a,p=S.prog.s1.a;p.seen[c]=1;save();const x=D.T[c];
 TASKS['t1s_'+c]={target:x[5],tense:c,modelId:'te_'+c,label:'Time Map · '+x[0],done:R=>{if(R.noSR||(R.score>=60&&R.thit&&R.thit.length)){const first=!p.said[c];p.said[c]=1;save();if(first){teamAward(1);react(true)}phase(3);bump('s1','a');
  const cell=$(`.cell[data-act=t1cell][data-c="${c}"]`);cell&&cell.classList.add('done');const h=$('#t1count');if(h)h.textContent='Your map · '+cnt(p.said)+' / 12 said ★';if(cnt(p.said)>=12)later(()=>AR3.s1a($('#act')),1500)}}};
 AR3.s1a($('#act'));SFX.lit();later(()=>t1Listen(),250)}
async function t1Listen(){const c=T1.t+T1.a;phase(1);const ok=await seq(['tx_'+c,'te_'+c]);if(ok&&T1.t+T1.a===c){phase(2);const m=$('.mic.big');m&&m.classList.add('nudge')}}
const T1B={i:0,tries:0,picked:false};
AR3.s1b=el=>{const p=S.prog.s1.b;p.ok=p.ok||{};const i=T1B.i,[c,idea,clue,model]=D.SHIFT[i];T1B.tries=0;T1B.picked=!!p.ok[i];
 el.innerHTML=hostSay('ai_s1b')+phasesHTML(['THINK','LISTEN','WRITE'])+`<div class="row" style="margin:8px 0"><button class="btn sm sec" data-act="t1bgo" data-v="-1">${ICON.back}</button><b style="flex:1">Round ${i+1} / 12</b><span class="chip">✍️ ${cnt(p.ok)} / 12</span><button class="btn sm sec" data-act="t1bgo" data-v="1">${ICON.next}</button></div><div class="dots">${D.SHIFT.map((_,k)=>`<i class="${p.ok[k]?'ok':''} ${k===i?'cur':''}"></i>`).join('')}</div>
 <div class="card cluecard">${step(1,'Think: which tense does the clue need?',`<div class="idea2">${esc(idea)}</div><div class="cluebig"><span>${ICON.clock}</span>${esc(clue)}</div><div id="t1bg">${gridHTML({mini:true,act:'t1bcell',svg:false})}</div><div id="t1bres"></div>`)}
 <div id="t1bl" class="${T1B.picked?'':'locked'}">${step(2,'Listen to the model sentence',`<div class="row"><button class="play big" data-act="say" data-id="sh${i}">${ICON.play}</button><span style="color:var(--muted);font-weight:700">Listen carefully. Then write exactly what you hear.</span></div>`)}
 ${step(3,'Write the sentence',writeHTML('t1bw'+i,{target:model,tense:c,audio:'sh'+i,label:'Write the full sentence',ph:'Write the sentence…',done:ok=>{if(ok&&!WT['t1bw'+i].shown){const first=!p.ok[i];p.ok[i]=1;save();if(first)teamAward(WT['t1bw'+i].hinted?1:2);bump('s1','b');phase(3);later(()=>{if(T1B.i===i&&i<11){T1B.i++;AR3.s1b($('#act'))}else if(i===11)$('#t1bnext').classList.remove('hidden')},1800)}}}))}</div></div>
 <div class="row center hidden" id="t1bnext">${nextActBtn('s1','b')}</div>`;
 if(T1B.picked){t1bShow(c,true)}phase(T1B.picked?2:0)};
function t1bShow(c,silent){$('#t1bres').innerHTML=`<div class="why pop">${tp(c,'lit')} <b>${esc(D.T[c][2])}</b>${S.ar?` <span class="ar">${TAR(c)}</span>`:''}</div>`;$(`.cell[data-act=t1bcell][data-c="${c}"]`).classList.add('ok');$('#t1bl').classList.remove('locked');
 if(!silent){phase(1);seq(['tn_'+c,'sh'+T1B.i]).then(()=>phase(2))}}
function t1bAnswer(code){const [c]=D.SHIFT[T1B.i];if(T1B.picked)return;const cell=$(`.cell[data-act=t1bcell][data-c="${code}"]`);
 if(code===c){T1B.picked=true;SFX.ok();t1bShow(c)}else{T1B.tries++;cell.classList.add('no','shake');setTimeout(()=>cell.classList.remove('shake'),400);SFX.no();
  if(T1B.tries>=2){T1B.picked=true;toast('It is the '+TN(c));t1bShow(c)}else toast('Look at the clue again: '+D.SHIFT[T1B.i][2])}}
/* ================= STOP 2 · TIME DETECTIVE ================= */
const C2={order:null,i:0,tries:0,caught:false};
const normG=t=>TZ.expand(norm(t)).join(' ');
AR3.s2a=el=>{const p=S.prog.s2.a;p.ok=p.ok||{};p.gap=p.gap||{};p.say=p.say||{};if(!C2.order)C2.order=shuf([...D.DETECT.keys()]);
 if(C2.i>=C2.order.length){const sc=cnt(p.ok),g=cnt(p.gap);el.innerHTML=hostSay('ai_s2a')+`<div class="card cert" style="border-color:var(--ink)"><div class="hd" style="font-size:28px">Detective report</div><p>Tenses caught first try: <b>${sc}</b> / 12 · Verbs written: <b>${g}</b> / 12 · Echoed: <b>${cnt(p.say)}</b></p>${starHTML(sc+g>=22?3:sc+g>=16?2:sc+g>=8?1:0)}<div class="row center" style="margin-top:12px"><button class="btn sec" data-act="c2again">🔀 New investigation</button>${nextActBtn('s2','a')}</div></div>`;return}
 const idx=C2.order[C2.i],d=D.DETECT[idx];C2.tries=0;C2.caught=false;
 el.innerHTML=hostSay('ai_s2a')+phasesHTML(['LISTEN','WRITE','SPEAK'])+`<div class="row" style="margin:8px 0"><b style="flex:1">Case ${C2.i+1} / 12</b><div class="prog"><i style="width:${C2.i/12*100}%"></i></div><span class="chip" id="c2cnt">🔎 ${cnt(p.ok)}</span></div>
 <div class="case"><svg class="lens" viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3"><circle cx="20" cy="20" r="14"/><path d="M30 30l14 14"/></svg><div class="num">CASE FILE ${String(C2.i+1).padStart(2,'0')}</div>
 <div class="wavebar">${'<i></i>'.repeat(18)}</div><div class="row center"><button class="play big" data-act="c2play">${ICON.play}</button><button class="btn sm glass" data-act="c2clue">🔎 Clue</button></div><div id="c2clue" style="font-size:14px;color:#d9dcff;min-height:20px"></div><div class="hidden-s" id="c2s"></div></div>
 ${step(1,'Listen and catch the tense: tap it, or say its name',`<div class="row">${micHTML('c2name',false)}<span style="font-size:13px;color:var(--muted)">e.g. “past perfect”</span></div>${gridHTML({mini:true,act:'c2cell',svg:false})}`)}
 <div id="c2rest" class="locked">${step(2,'Write the verb you heard',`<div id="c2gap"></div>`)}${step(3,'Say the whole sentence',`<div id="c2say"></div>`)}</div>
 <div class="row center" style="margin-top:10px"><button class="btn grad hidden" id="c2next" data-act="c2next">${C2.i<11?'Next case':'See the report'} ${ICON.next}</button></div>`;
 TASKS.c2name={hideFb:true,liveTZ:false,noSound:true,custom:()=>({parts:[]}),done:(R,c)=>{const code=TZ.fromName(c.text||'');if(code)c2Answer(code);else toast(c.text?'I heard “'+c.text+'”. Say e.g. “past perfect”.':'Say the tense name, e.g. “present perfect”.')}};
 phase(0);later(()=>c2Play(),700)}
function c2Play(){const b=$('[data-act=c2play]'),w=$('.wavebar');w&&w.classList.add('on');return play('dt'+C2.order[C2.i],b).then(()=>{w&&w.classList.remove('on')})}
function c2Answer(code){if(C2.caught)return;const idx=C2.order[C2.i],d=D.DETECT[idx],c=d[0],p=S.prog.s2.a,cell=$(`.cell[data-act=c2cell][data-c="${code}"]`);
 if(code===c){C2.caught=true;cell&&cell.classList.add('ok');if(!C2.tries){p.ok[idx]=1;save();teamAward(2);const cc=$('#c2cnt');if(cc)cc.textContent='🔎 '+cnt(p.ok)}SFX.ok();play('tn_'+c);c2Reveal()}
 else{C2.tries++;cell&&(cell.classList.add('no','shake'),setTimeout(()=>cell.classList.remove('shake'),400));SFX.no();if(C2.tries>=2){C2.caught=true;toast('It was the '+TN(c));$(`.cell[data-act=c2cell][data-c="${c}"]`).classList.add('flash');c2Reveal()}else toast('Listen again for the helper verb.')}}
function c2Reveal(){const idx=C2.order[C2.i],d=D.DETECT[idx],c=d[0],s=d[1],g=d[2],at=s.indexOf(g);
 $('#c2s').classList.add('show');$('#c2s').innerHTML=esc(s.slice(0,at))+'<span class="gapw">______</span>'+esc(s.slice(at+g.length));
 $('#c2rest').classList.remove('locked');phase(1);
 $('#c2gap').innerHTML=`<div class="gapline">${esc(s.slice(0,at))}<input class="gapin" id="c2in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type the verb…">${esc(s.slice(at+g.length))}</div>
 <div class="row"><button class="btn sm vio" data-act="c2check">✓ Check</button><button class="btn sm sec" data-act="c2hint">💡 Hint</button><button class="play sm" data-act="c2play">${ICON.play}</button></div><div id="c2gfb"></div>`;
 $('#c2say').innerHTML='<div class="empty">Write the verb first.</div>';setTimeout(()=>$('#c2in')&&$('#c2in').focus(),300)}
function c2Check(show){const idx=C2.order[C2.i],d=D.DETECT[idx],c=d[0],v=($('#c2in').value||'').trim(),p=S.prog.s2.a;if(!v&&!show){toast('Type the verb you heard ✍️');return}
 const ok=show||[d[2],...d[4]].some(x=>normG(x)===normG(v));const fb=$('#c2gfb');
 if(ok){if(!show){p.gap[idx]=1;save();teamAward(1);SFX.ok();play(Math.random()<.5?'wok0':'ok'+Math.floor(Math.random()*6))}
  $('#c2s').innerHTML=hlTense(d[1],[c]);$('#c2in').value=d[2];$('#c2in').classList.add('good');$('#c2in').disabled=true;fb.innerHTML=`<div class="why pop">${tp(c,'lit')} fingerprint: <b>${esc(D.PRINTS[c])}</b> · clue: <i>${esc(d[3])}</i></div>`;phase(2);bump('s2','a');
  const key='c2e'+idx;TASKS[key]={target:d[1],tense:c,modelId:'dt'+idx,label:'Detective · case '+(C2.i+1),done:R=>{if(R.noSR||R.score>=60){p.say[idx]=1;save();phase(3)}}};
  $('#c2say').innerHTML=micHTML(key,true,'Say the sentence with the same rhythm');$('#c2next').classList.remove('hidden')}
 else{SFX.no();$('#c2in').classList.add('shake');setTimeout(()=>$('#c2in').classList.remove('shake'),400);C2.wr=(C2.wr||0)+1;fb.innerHTML=`<div class="tip">Not quite. Listen again: you need <b>${d[2].split(' ').length}</b> word${d[2].split(' ').length>1?'s':''}.${C2.wr>=2?` <button class="btn sm sec" data-act="c2show">Show answer</button>`:''}</div>`}}
function c2Hint(){const d=D.DETECT[C2.order[C2.i]];$('#c2gfb').innerHTML=`<div class="tip">💡 ${esc(d[2].split(' ').map(w=>w.length>3?w.slice(0,2)+'…':w[0]+'…').join(' '))}</div>`}
const F2={i:0,miss:0,found:false,fixed:false};
function fixScore(text,e){const said=wtok(text);let best=0,alt=e[2][0];e[2].forEach(a=>{const t=wtok(a),r=lcsLen(said,t)/t.length;if(r>best){best=r;alt=a}});const bad=wtok(e[1]).join(' '),hasBad=said.join(' ').includes(bad)&&!e[2].some(a=>wtok(a).join(' ').includes(bad));return {ok:best>=.85&&!hasBad,best,alt}}
function lcsLen(a,b){const m=a.length,n=b.length,dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);return dp[0][0]}
AR3.s2b=el=>{const p=S.prog.s2.b;p.ok=p.ok||{};const N=D.ERRORS.length,i=F2.i,e=D.ERRORS[i];F2.miss=0;F2.found=!!p.ok[i];F2.fixed=!!p.ok[i];
 const a=e[0].indexOf(e[1]),b2=a+e[1].length;let pos=0;const words=e[0].split(' ').map(w=>{const s=pos,t=pos+w.length;pos=t+1;return [w,a>=0&&s<b2&&t>a]});
 el.innerHTML=hostSay('ai_s2b')+phasesHTML(['LISTEN','SPEAK'])+`<div class="row" style="margin:8px 0"><button class="btn sm sec" data-act="f2go" data-v="-1">${ICON.back}</button><b style="flex:1">Sentence ${i+1} / ${N}</b><span class="chip">✅ ${cnt(p.ok)} / ${N}</span><button class="btn sm sec" data-act="f2go" data-v="1">${ICON.next}</button></div><div class="dots">${D.ERRORS.map((_,k)=>`<i class="${p.ok[k]?'ok':''} ${k===i?'cur':''}"></i>`).join('')}</div>
 <div class="card fixcard">${step(1,'Listen and tap the mistake',`<div class="learner">${head('B')}<span><b>${D.HOSTS.B}:</b> A learner said…</span><button class="play" data-act="say" data-id="er${i}">${ICON.play}</button></div><div class="wsent" id="f2w">${words.map(([w,bad])=>`<button data-act="f2w" data-b="${bad?1:0}" class="${F2.found&&bad?'hit':''}">${esc(w)}</button>`).join(' ')}</div>`)}
 <div id="f2rest" class="${F2.found?'':'locked'}">${step(2,'Say the correct sentence',`<div class="row"><button class="btn sm sec" data-act="f2hint">💡 Hint</button></div><div id="f2hint"></div>${micHTML('f2',true,'Say the whole correct sentence')}
  <details class="typeit"><summary>No microphone? Type it instead</summary>${writeHTML('f2w'+i,{target:e[2][0],alts:e[2].slice(1),tense:e[3],label:'Type the correct sentence',done:ok=>{if(ok&&!WT['f2w'+i].shown)f2Cured()}})}</details>`)}
 <div id="f2why">${F2.fixed?f2Why():''}</div></div></div>
 <div class="row center" style="margin-top:10px"><button class="btn grad ${F2.fixed?'':'hidden'}" id="f2next" data-act="f2go" data-v="1">${i+1<N?'Next sentence':'Finish'} ${ICON.next}</button></div>${cnt(p.ok)>=N?`<div class="row center" style="margin-top:8px">${nextActBtn('s2','b')}</div>`:''}`;
 TASKS.f2={tense:e[3],label:'Fix it · '+(i+1),noSound:true,custom:c=>{if(c.fail)return {fail:true,parts:[],tips:[]};if(!c.text)return (c.srUsed&&!SR_FATAL.includes(c.srErr))?{silent:true,parts:[],tips:[]}:{noSR:true,parts:[],tips:[]};const r=fixScore(c.text,e);return {parts:[],tips:[],text:c.text,fix:r}},
  fb:(R,c)=>{if(c.fail||R.fail||R.silent)return fbHTML(R,c);if(R.noSR){f2Cured();return '<div class="fb">Recorded ✓ Now listen to the correct sentence and compare.</div>'}const r=R.fix;if(r.ok){f2Cured();return `<div class="fb pop"><div class="verdict ok">${ICON.ok}<span>Cured! That's correct.</span></div><div class="said"><b>I heard:</b> “${esc(c.text)}”</div></div>`}
   SFX.no();return `<div class="fb pop"><div class="verdict no">${ICON.no}<span>Not yet. Fix the verb and say the whole sentence.</span></div><div class="said"><b>I heard:</b> “${esc(c.text)}”</div></div>`}};
 phase(F2.found?1:0);if(!S.heard['er'+i]){S.heard['er'+i]=1;later(()=>play('er'+i),700)}};
function f2Tap(btn){if(F2.found)return;if(btn.dataset.b==='1'){F2.found=true;$$('#f2w button[data-b="1"]').forEach(b=>b.classList.add('hit'));SFX.flat();toast('You found it! Now say it correctly.');$('#f2rest').classList.remove('locked');phase(1)}
 else{btn.classList.add('miss');setTimeout(()=>btn.classList.remove('miss'),400);SFX.no();F2.miss++;if(F2.miss>=2){F2.found=true;$$('#f2w button[data-b="1"]').forEach(b=>b.classList.add('hit'));toast('Here is the mistake.');$('#f2rest').classList.remove('locked');phase(1)}}}
function f2Why(){const e=D.ERRORS[F2.i];return `<div class="why pop" data-clip="ef${F2.i}">${head('A')}<div><div class="row"><b style="flex:1">✓ ${esc(e[2][0])}</b><button class="play sm" data-act="say" data-id="ef${F2.i}">${ICON.play}</button></div>${esc(e[4])}${S.ar?`<div class="ar">${e[5]}</div>`:''}</div></div>`}
function f2Cured(){if(F2.fixed)return;F2.fixed=true;const p=S.prog.s2.b,first=!p.ok[F2.i];p.ok[F2.i]=1;save();if(first)teamAward(2);SFX.ok();$('#f2why').innerHTML=f2Why();$('#f2next').classList.remove('hidden');phase(2);bump('s2','b');later(()=>play('ef'+F2.i),400)}
/* ================= STOP 3 · THE MIRROR ================= */
const M3={i:0};
function mqTabs(k){const p=S.prog.s3[k];return `<div class="qtabs">${D.MIRROR.map((q,i)=>`<button class="qitem ${i===M3.i?'on':''}" data-act="m3q" data-i="${i}"><span>Q${i+1}</span>${esc(q[0])}${starHTML(starsOf((k==='a'?(p.q||{})[i]:(p.w||{})[i])||0))}</button>`).join('')}</div>`}
function mqHead(){const m=D.MIRROR[M3.i];return `<div class="mframe"><div class="k" style="color:var(--muted);letter-spacing:.14em;font-size:12px">THE MIRROR ASKS…</div><div class="big" style="margin:8px 0">${esc(m[0])}</div><button class="play" data-act="say" data-id="mq${M3.i}">${ICON.play}</button></div>`}
AR3.s3a=el=>{const p=S.prog.s3.a;p.q=p.q||{};const m=D.MIRROR[M3.i],r=D.MROLE[M3.i];
 TASKS.m3a={free:true,maxMs:150000,tense:m[1],minWords:40,timer:'#m3t',peer:true,label:'Mirror · Q'+(M3.i+1),
  onText:x=>{const n=TZ.names(TZ.detect(x));$$('#m3tz .tp').forEach(e=>{const on=n.includes(e.dataset.tz);if(on&&!e.classList.contains('lit'))SFX.lit();e.classList.toggle('lit',on)})},
  done:R=>{if(R.silent)return;if(R.noSR){p.q[M3.i]=Math.max(p.q[M3.i]||0,60);save();phase(3);bump('s3','a');return}p.q[M3.i]=Math.max(p.q[M3.i]||0,R.score);save();teamAward((R.thit||[]).length);phase(3);bump('s3','a');if((R.thit||[]).length===4)confetti()}};
 el.innerHTML=hostSay('ai_s3a')+mqTabs('a')+phasesHTML(['LISTEN','THINK','SPEAK'])+`<div class="card mirror">${mqHead()}
 ${step(1,'Listen to '+D.HOSTS[r]+"'s answer",`<div class="model2" data-clip="ma${M3.i}"><div class="row">${head(r)}<button class="play" data-act="m3listen">${ICON.play}</button><b style="flex:1">Notice the four tenses.</b><button class="btn sm sec" data-act="m3text">Show the text</button></div><div id="m3model" class="model hidden">${hlTense(m[3])}</div><div class="row">${m[1].map(c=>tp(c,'lit')).join('')}</div></div>`)}
 ${step(2,'Plan your answer',`<div class="starters" style="justify-content:flex-start">${m[2].map(s=>`<span>${esc(s)}</span>`).join('')}</div>${thinkHTML(30)}`)}
 ${step(3,'Answer out loud (40+ words)',`<div class="row" id="m3tz">${m[1].map(c=>tp(c)).join('')}<span style="flex:1"></span><span class="timer" id="m3t">0:00</span></div>${micHTML('m3a',true,'Speak for about one minute. Tap ■ to finish.')}`)}</div>
 <div class="row center" style="margin-top:12px"><button class="btn sec" data-act="m3q" data-i="${(M3.i+1)%6}">Another question ${ICON.next}</button>${nextActBtn('s3','a')}</div>`;phase(0)};
AR3.s3b=el=>{const p=S.prog.s3.b;p.w=p.w||{};p.r=p.r||{};const m=D.MIRROR[M3.i],key='m3w'+M3.i;
 el.innerHTML=hostSay('ai_s3b')+mqTabs('b')+phasesHTML(['WRITE','SPEAK'])+`<div class="card mirror">${mqHead()}
 ${step(1,'Write your answer (50+ words)',`<div class="row">${m[1].map(c=>tp(c)).join('')}</div>${writeHTML(key,{free:true,tense:m[1],minWords:50,rows:6,label:'Your answer',ph:m[2].join(' … '),done:R=>{p.w[M3.i]=Math.max(p.w[M3.i]||0,R.sc);save();bump('s3','b');if(R.sc>=60)teamAward(R.hit.length);if((R.words||0)>=10||R.sc>0)m3Read()}})}`)}
 <div id="m3r" class="locked">${step(2,'Read it aloud, smoothly',`<div id="m3rb"><div class="empty">Check your writing first.</div></div>`)}</div></div>
 <div class="row center" style="margin-top:12px">${nextActBtn('s3','b')}</div>`;phase(0)};
function m3Read(){const p=S.prog.s3.b,box=$(`.wbox[data-wk="m3w${M3.i}"] .wtx`);if(!box)return;const txt=box.value.trim();$('#m3r').classList.remove('locked');phase(1);
 TASKS.m3r={target:txt,maxMs:120000,label:'Mirror · read aloud Q'+(M3.i+1),done:R=>{if(R.silent)return;if(R.noSR){p.r[M3.i]=Math.max(p.r[M3.i]||0,60);save();bump('s3','b');phase(2);return}p.r[M3.i]=Math.max(p.r[M3.i]||0,R.score);save();bump('s3','b');phase(2)}};
 $('#m3rb').innerHTML=`<div class="readbox">${hlTense(txt)}</div>${micHTML('m3r',true,'Read your answer aloud. Tap ■ when you finish.')}`;$('#m3r').scrollIntoView({behavior:'smooth',block:'center'})}
/* ================= STOP 4 · STORY MACHINE ================= */
function worldPick(k){return `<div class="worlds">${D.WORLDS.map(w=>`<button class="world ${({a:'P',p:'N',f:'F'})[w.t]}" data-act="s4world" data-v="${w.id}" data-k="${k}"><div class="art" style="background:linear-gradient(135deg,var(--c),var(--cd))">${WART[w.id]}</div><div class="wb"><h3>${esc(w.name)}</h3><p style="margin:0 0 6px;font-size:14px">${esc(w.q)}</p><div class="row">${famOf(w.t).map(c=>tp(c)).join('')}</div></div></button>`).join('')}</div>`}
function worldTop(){const w=D.WORLDS.find(x=>x.id===ST.w),r=D.WROLE[w.id];return `<div class="wtop ${({a:'P',p:'N',f:'F'})[w.t]}"><div class="art sm" style="background:linear-gradient(135deg,var(--c),var(--cd))">${WART[w.id]}</div><div style="flex:1"><div class="k">${esc(w.name).toUpperCase()}</div><div class="big">${esc(w.q)}</div>${S.ar?`<div class="ar">${w.ar}</div>`:''}</div><button class="btn sm sec" data-act="s4worlds">Change world</button></div>`}
AR3.s4a=el=>{const p=S.prog.s4.a;p.w=p.w||{};
 if(!ST||!ST.w){el.innerHTML=hostSay('ai_s4a')+`<h3 class="hd" style="margin:6px 0">Choose a world</h3>`+worldPick('a');return}
 const w=D.WORLDS.find(x=>x.id===ST.w),r=D.WROLE[w.id];
 el.innerHTML=hostSay('ai_s4a')+phasesHTML(['LISTEN','SPEAK'])+`<div class="card pad">${worldTop()}
 ${step(1,'Listen to how the story begins',`<div class="model2" data-clip="wm_${w.id}"><div class="row">${head(r)}<button class="play" data-act="s4listen">${ICON.play}</button><b style="flex:1">${D.HOSTS[r]} starts the story.</b><button class="btn sm sec" data-act="s4text">Show the text</button></div><div id="s4model" class="model hidden">${hlTense(w.model)}</div><div class="row">${famOf(w.t).map(c=>tp(c,'lit')).join('')}</div></div>`)}
 ${step(2,'Spin and add your lines (8 turns)',`<div class="qrow"><span class="ql">PLAYERS</span><button class="qbtn ${ST.class===1?'on':''}" data-act="stcls" data-v="1">Solo</button><button class="qbtn ${ST.class>1?'on':''}" data-act="stcls" data-v="${Math.max(ST.class,12)}">Whole class</button>${ST.class>1?`<span class="row"><button class="btn sm sec" data-act="stn" data-v="-1">−</button><b id="stn">${ST.class}</b> students<button class="btn sm sec" data-act="stn" data-v="1">+</button></span>`:''}</div>
 <div class="reels"><div class="reel" id="rlt"><small>YOUR TENSE</small><b>?</b></div><div class="reel" id="rlp"><small>TELL US ABOUT…</small><b>?</b></div></div>
 <div class="row center"><span id="stwho" class="stnum"></span><button class="btn cor" data-act="stspin" ${ST.turn>=8?'disabled':''}>${ST.turn>=8?'✅ Story complete':'🎰 Spin · turn '+(ST.turn+1)+' / 8'}</button></div><div id="sthint"></div><div id="stmic" class="hidden">${micHTML('st',true,'Add 1–2 sentences to the story. Tap ■ to finish.')}</div>
 <div class="row" style="margin-top:8px"><b style="flex:1">📜 Our story</b><span class="chip" id="stpts">⭐ ${ST.pts} pts</span></div><div class="scroll" id="stscroll">${stStory()}</div>`)}</div>
 <div class="row center" style="margin-top:12px"><button class="btn sm sec" data-act="stnew">New story</button>${nextActBtn('s4','a')}</div>`;phase(0)};
const _stFb=stFb;stFb=function(R,cc){const h=_stFb(R,cc);if(ST.turn>=8){S.prog.s4.a.w[ST.w]=ST.pts;save();bump('s4','a')}phase(1);return h};
AR3.s4b=el=>{const p=S.prog.s4.b;p.w=p.w||{};
 if(!ST||!ST.w){el.innerHTML=hostSay('ai_s4b')+`<h3 class="hd" style="margin:6px 0">Choose a world</h3>`+worldPick('b');return}
 const w=D.WORLDS.find(x=>x.id===ST.w),fam=famOf(w.t),key='s4w_'+w.id;
 el.innerHTML=hostSay('ai_s4b')+phasesHTML(['WRITE','LISTEN'])+`<div class="card pad">${worldTop()}
 <div class="scroll" style="max-height:200px"><p><span class="who">${D.HOSTS[D.WROLE[w.id]]}</span> ${hlTense(w.model)}</p>${ST.story.length?stStory():''}</div>
 ${step(1,'Write the ending (40+ words)',`<div class="row">${fam.map(c=>tp(c)).join('')}</div>${writeHTML(key,{free:true,tense:fam,minWords:40,rows:5,label:'The ending',ph:D.STARTERS[fam[0]]+' … '+D.STARTERS[fam[2]],done:R=>{if(R.sc>=60){p.w[w.id]=1;save();bump('s4','b');teamAward(R.hit.length);$('#s4p').classList.remove('locked');phase(1)}}})}`)}
 <div id="s4p">${step(2,'Story premiere',`<p style="margin:0 0 8px">Listen to the whole story: the opening, your class's voices, and your ending on screen.</p><button class="btn teal" data-act="s4prem">🎬 Play the premiere</button><div id="s4end"></div>`)}</div></div>
 <div class="row center" style="margin-top:12px">${nextActBtn('s4','b')}</div>`;phase(p.w[w.id]?1:0)};
async function s4Prem(){const n=NAV,w=D.WORLDS.find(x=>x.id===ST.w);SFX.clap();await play('wm_'+w.id);for(const b of ST.recs){if(n!==NAV)return;await playBlob(b);await sleep(250)}
 const t=$(`.wbox[data-wk="s4w_${w.id}"] .wtx`);if(t&&t.value.trim()&&$('#s4end'))$('#s4end').innerHTML=`<div class="model pop" style="margin-top:10px"><b>The end:</b> ${hlTense(t.value.trim())}</div>`;SFX.win()}
/* ================= STOP 5 · TENSE ARENA ================= */
function jpIntro(){const el=$('#m3v');if(!el)return;const p=S.prog.s5.a;JP={i:0,res:[],secs:JP?JP.secs:12};
 el.innerHTML=`<div class="card shcard" style="--c:var(--ink);--cd:var(--ink)"><div class="k" style="letter-spacing:.12em;color:var(--muted)">ONE IDEA · TWELVE TENSES · AGAINST THE CLOCK</div><div class="idea">${esc(D.JUMP_IDEA)}</div>
 <p>${D.HOSTS.A} calls a tense and you see a time clue. The mic opens by itself: say the full sentence before the time runs out.</p>${S.ar?'<div class="ar">تسمع اسم الزمن وترى دليلًا زمنيًا. الميكروفون يفتح تلقائيًا: قل الجملة كاملة قبل انتهاء الوقت.</div>':''}
 <div class="qrow center"><span class="ql">SECONDS</span>${[8,12,16].map(s=>`<button class="qbtn ${JP.secs===s?'on':''}" data-act="jpsecs" data-v="${s}">${s}s<small>${s===8?'expert':s===12?'B2+':'warm-up'}</small></button>`).join('')}</div>
 <div class="row center"><button class="btn cor big" data-act="jpstart">⏱ Start Time Jump</button><span class="chip">Best: ${p.best||0} / 12</span></div></div>`}
async function jpRun(){const el=$('#m3v'),n=NAV;JP.res=[];SFX.warp();phase(0);await play('go');
 for(JP.i=0;JP.i<D.JUMP.length;JP.i++){if(n!==NAV)return;const [c,clue,model]=D.JUMP[JP.i];
  el.innerHTML=`<div class="card shcard ${TCLS(c)}"><div class="jtrack">${D.JUMP.map((_,k)=>`<i class="${k<JP.i?(JP.res[k]?'ok':'no'):k===JP.i?'cur':''}"></i>`).join('')}</div>${tp(c,'lit')}<div class="idea" style="font-size:clamp(18px,3.6vw,26px)">${esc(D.JUMP_IDEA)}</div><div class="clue">${ICON.clock} ${esc(clue)}</div>
  <div class="cring ${TCLS(c)}" id="jring"><b id="jt">${JP.secs}</b></div><div class="live" id="jlive">🎧 Listen…</div><div class="row center"><button class="btn sm sec" data-act="jpskip">Skip ${ICON.next}</button></div></div>`;
  await play('tn_'+c);if(n!==NAV)return;phase(1);const lv=$('#jlive');if(lv)lv.textContent='🎤 Speak now…';SFX.beep();const ok=await jpCard(c,n);if(n!==NAV)return;JP.res.push(ok);
  if(ok){SFX.ok();$('#jring')&&$('#jring').style.setProperty('--p',100)}else{SFX.no();const l2=$('#jlive');if(l2)l2.innerHTML=`<b>Model:</b> ${hlTense(model,[c])}`;await play('jp'+JP.i);await sleep(250)}phase(0)}
 jpEnd()}
function jpEnd(){const el=$('#m3v'),ok=JP.res.filter(Boolean).length,p=S.prog.s5.a;p.best=Math.max(p.best||0,ok);save();bump('s5','a');if(ok>=8){confetti();SFX.win()}teamAward(Math.round(ok/2));
 el.innerHTML=`<div class="card shcard" style="--c:var(--ink)"><div class="hd" style="font-size:28px">Time Jump: ${ok} / 12</div>${starHTML(ok>=11?3:ok>=8?2:ok>=4?1:0)}<p>Best: ${p.best} / 12</p>
 <div style="text-align:left">${D.JUMP.map(([c,clue,m],k)=>`<div class="exline ${TCLS(c)}"><span>${JP.res[k]?'✅':'❌'}</span><span class="tx">${hlTense(m,[c])}</span><button class="play sm" data-act="say" data-id="jp${k}">${ICON.play}</button></div>`).join('')}</div>
 <div class="row center" style="margin-top:12px"><button class="btn cor" data-act="jpstart">⏱ Jump again</button>${nextActBtn('s5','a')}</div></div>`}
function jpCard(c,n){return new Promise(async res=>{let done=false;const t0=Date.now(),T=JP.secs*1000;const fin=ok=>{if(done)return;done=true;clearInterval(iv);capStop(true).then(()=>res(ok))};JP.skip=()=>fin(false);
 const iv=every(()=>{if(n!==NAV){fin(false);return}const left=Math.max(0,T-(Date.now()-t0));const r=$('#jring'),t=$('#jt');if(r)r.style.setProperty('--p',left/T*100);if(t)t.textContent=Math.ceil(left/1000);if(left<=3000&&left>2900)SFX.tick();if(left<=0)fin(false)},100);
 const plan=micPlan();
 if(plan==='rec'||plan==='none'){JP.self=true;const lv=$('#jlive');if(lv)lv.innerHTML=`Say the sentence aloud, then: <button class="btn sm teal" data-act="jpok">✓ I said it</button>`;JP.ok=()=>fin(true);return}
 const c0=await capStart({free:true,maxMs:T+800,onText:x=>{const lv=$('#jlive');if(lv)lv.textContent=x;if(TZ.names(TZ.detect(x)).includes(c)&&hasRoot(x,'ask'))fin(true)}});
 if(c0&&c0.fail){const lv=$('#jlive');if(lv)lv.innerHTML=`Say the sentence aloud, then: <button class="btn sm teal" data-act="jpok">✓ I said it</button>`;JP.ok=()=>fin(true)}
 if(done)capStop(true)})}
AR3.s5a=el=>{el.innerHTML=hostSay('ai_s5a')+phasesHTML(['LISTEN','SPEAK'])+`<div id="m3v"></div>`;jpIntro();phase(0)};
function arStart(){const n=NAV,t0=Date.now(),T=AR.secs*1000;AR.lit={};$$('.cell[data-act=arcell]').forEach(c=>c.classList.remove('lit'));$('#arcount').textContent=0;$$('#arlvl span').forEach(s=>s.classList.remove('on'));let warned=false,nextCall=20000;
 AR.iv=every(()=>{if(n!==NAV)return;const el=Date.now()-t0,left=Math.max(0,T-el);const r=$('#arring'),t=$('#artime');if(r)r.style.setProperty('--p',left/T*100);if(t)t.textContent=fmt(Math.ceil(left/1000));
  if(!warned&&left<=10000&&T>20000){warned=true;play('tleft')}
  if(AR.press&&el>=nextCall&&left>8000){nextCall+=20000;const un=D.ORDER.filter(c=>!AR.lit[c]);if(un.length){const c=un[Math.floor(Math.random()*un.length)];AR.call=c;callout(TN(c),'NOW USE THE',TCOL(c));play('tn_'+c);$('#arcall').innerHTML=`<div style="margin-top:6px">🎯 Surprise: ${tp(c,'lit')} <small>${esc(D.T[c][2])}</small></div>`}}
  if(left<=0){clearInterval(AR.iv);capStop();play('tup')}},200)}
function arBoard3(){const p=S.prog.s5.b;return `<div class="card bingo"><div class="row"><b class="k" style="flex:1">TENSE BOARD</b><span class="stnum" style="font-size:34px;--c:var(--past)" id="arcount">0</span><b>/ 12</b></div>${gridHTML({act:'arcell',svg:false})}
 <div class="level" id="arlvl">${[[4,'Bronze'],[6,'Silver'],[8,'Gold'],[10,'Legend']].map(([n,l])=>`<span style="--c:${({Bronze:'#b06a2c',Silver:'#7d8aa8',Gold:'#e0a100',Legend:'#7C5CFF'})[l]}" data-n="${n}">${l} · ${n}</span>`).join('')}</div><div style="margin-top:8px;font-size:13px" id="arbest">🏆 Best: speaking <b>${p.best||0}</b> · writing <b>${p.bw||0}</b></div></div>`}
AR3.s5b=el=>{AR.lit={};const p=S.prog.s5.b,q=AR.q?D.ARENA[AR.q[0]]:null;
 el.innerHTML=hostSay('ai_s5b')+phasesHTML(['THINK','SPEAK','WRITE'])+`<div class="arena"><div>
 ${step(1,'Spin a big question and plan',`<div class="qmach"><div class="cats"><button style="--qc:#E0A100" class="${AR.cat<0?'on':''}" data-act="arcat" data-v="-1">All</button>${D.ARENA.map((g,i)=>`<button style="--qc:${g[1]}" class="${AR.cat===i?'on':''}" data-act="arcat" data-v="${i}">${esc(g[0])}</button>`).join('')}</div>
  <div class="qcat" id="aqcat" style="--qc:${q?q[1]:'#7C5CFF'}">${q?esc(q[0]):'Spin for a big question'}</div><div class="qtext" id="aqtext">${q?esc(q[2][AR.q[1]]):'?'}</div>
  <div class="row center"><button class="btn sun" data-act="arspin">🎰 Spin</button><button class="play" data-act="arsay" ${q?'':'disabled'}>${ICON.play}</button></div></div>
  <div class="frames">${D.FRAMES.map(([t,fr])=>`<div class="frame ${({a:'P',p:'N',f:'F'})[t]}"><div class="fh">${D.TIMES.find(x=>x[0]===t)[1]}</div>${fr.map(f=>`<span>${esc(f)}</span>`).join('')}</div>`).join('')}</div>${thinkHTML(30)}`)}
 ${step(2,'Speak and defend your opinion',`<div class="row center">${[60,90,120].map(s=>`<button class="qbtn ${AR.secs===s?'on':''}" data-act="arsecs" data-v="${s}">${s}s</button>`).join('')}<button class="toggle ${AR.press?'on':''}" style="--c:var(--fut)" data-act="arpress"><i></i><span>Surprise tenses<small>called every 20s</small></span></button></div>
  <div class="cring F" id="arring" style="--p:100"><b id="artime">${fmt(AR.secs)}</b></div><div id="armic" class="${q?'':'hidden'}">${micHTML('ar',true,'Start speaking · tap ■ to finish')}</div>${q?'':'<p class="center" id="arneed">Spin a question first.</p>'}<div id="arcall"></div><div id="arrep"></div>`)}
 ${step(3,'Write your final opinion (40+ words)',writeHTML('arw',{free:true,minWords:40,rows:5,label:'Your opinion',ph:"When I was younger, I believed… These days, I'm… By 2040, we'll have…",onLive:tz=>{AR.lit={};tz.forEach(c=>AR.lit[c]=1);$$('.cell[data-act=arcell]').forEach(c=>c.classList.toggle('lit',!!AR.lit[c.dataset.c]));$('#arcount').textContent=tz.length;$$('#arlvl span').forEach(s=>s.classList.toggle('on',tz.length>=+s.dataset.n))},
  done:R=>{const k=R.names.length;p.bw=Math.max(p.bw||0,k);save();teamAward(k);bump('s5','b');phase(3);const bb=$('#arbest');if(bb)bb.innerHTML=`🏆 Best: speaking <b>${p.best||0}</b> · writing <b>${p.bw||0}</b>`;if(k>=8){confetti();SFX.win()}}}))}
 </div>${arBoard3()}</div><div class="row center" style="margin-top:12px">${nextActBtn('s5','b')}</div>`;
 TASKS.ar={free:true,minWords:60,maxMs:(AR.secs+2)*1000,liveTZ:false,label:'Arena',noSound:true,onStart:()=>{phase(1);arStart()},onText:x=>arLive(x),fb:(R,c)=>{const h=arReport(R,c);const k=Object.keys(AR.lit).length;S.prog.s5.b.best=Math.max(S.prog.s5.b.best||0,k);save();bump('s5','b');phase(2);const bb=$('#arbest');if(bb)bb.innerHTML=`🏆 Best: speaking <b>${S.prog.s5.b.best||0}</b> · writing <b>${S.prog.s5.b.bw||0}</b>`;return h},done:()=>arStop()};
 phase(0)};
const _arSpin=arSpin;arSpin=async function(btn){const r=_arSpin(btn);later(()=>{const n=$('#arneed');n&&n.remove()},1300);await r};
/* ================= CERTIFICATE ================= */
function cert(){const tot=SID.reduce((s,x)=>s+misStars(x),0);let el=$('#cert');if(!el)return;
 el.innerHTML=`<div class="card cert pop"><div class="duo sm">${fig('A','wave')}${fig('B','wave')}</div><div class="hd" style="font-size:30px">Time Master Certificate</div><p>This certifies that</p><input class="certname" placeholder="Your name" value="${esc(S.name||'')}" oninput="S.name=this.value;save()">
 <p>has traveled through the <b>12 English tenses</b> by listening, speaking and writing.</p><div class="big" style="font-size:34px">${tot} / 15 ★</div>${STOPS.map(([id,c,t])=>`<div class="row" style="justify-content:center;gap:8px"><b style="color:${c}">${t}</b>${starHTML(misStars(id))}</div>`).join('')}
 <p style="font-size:13px;color:var(--muted)">MR. MOHAMMED YAHYA AL-MUDHAFAR · MYALM EDUCATION · Lesson 15 · B2+</p></div>`;
 el.scrollIntoView({behavior:'smooth',block:'center'});if(tot>=10){confetti();later(()=>seq(['fin_0','fin_1']),600)}}
/* ================= EVENTS ================= */
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const a=t.dataset.act;if(!['mic','say','dial','c2play','arspin','stspin','c2cell','t1bcell','f2w','wcheck'].includes(a))SFX.tap();
 switch(a){
 case 'home':go('hub');break;
 case 'go':go(t.dataset.s);break;
 case 'atab':if(SCREEN!==t.dataset.s)go(t.dataset.s);openAct(t.dataset.s,t.dataset.k);break;
 case 'acc':S.acc=t.dataset.v;save();renderCtrl();stopAudio();toast(S.acc==='US'?'American voices':'British voices');break;
 case 'rate':S.rate=+t.dataset.v;save();renderCtrl();AU.playbackRate=rate();break;
 case 'ar':S.ar=!S.ar;save();renderCtrl();go(SCREEN||'hub');break;
 case 'sfx':S.sfx=!S.sfx;save();renderCtrl();break;
 case 'mode':{const m=t.dataset.v;if(m==='group'){teamSetup();break}S.mode=m;if(teamOn()){S.team.on=false;renderTeam()}save();renderCtrl();toast(m==='pairs'?'Pairs: after each answer, your partner checks you.':'Solo mode');break}
 case 'save':save();toast('Progress saved on this device ✓');break;
 case 'restart':modal(`<h3 class="hd">Start the lesson again?</h3><p>Your stars and progress will reset. Your voice recordings stay saved.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="closedrawer">Cancel</button><button class="btn cor" data-act="doreset">Restart</button></div>`);break;
 case 'doreset':SID.forEach(s=>S.prog[s]={a:{},b:{}});S.prog.m6={w:{}};S.prog.m7={};S.heard={};save();ST=null;C2.order=null;C2.i=0;T1B.i=0;F2.i=0;$('#drawer').className='drawer';go('hub');toast('Fresh start!');break;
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
 case 'cert':if(!$('#cert')){go('hub');later(cert,300)}else cert();break;
 case 'wcheck':wCheck(t.dataset.k);break;
 case 'whint':wHint(t.dataset.k);break;
 case 'wshow':wShow(t.dataset.k);break;
 case 'think':thinkRun(+t.dataset.v);t.disabled=true;break;
 case 'micinfo':micInfo();break;
 case 'micmode':S.mic=t.dataset.v;save();micInfo();toast('Microphone mode: '+t.textContent);break;
 case 'selfok':selfOk(t.dataset.k);break;
 /* s1 */
 case 't1t':T1.t=t.dataset.v;if(T1.t&&T1.a)t1Pick();else AR3.s1a($('#act'));break;
 case 't1a':T1.a=t.dataset.v;if(T1.t&&T1.a)t1Pick();else AR3.s1a($('#act'));break;
 case 't1cell':case 't1jump':{const c=t.dataset.c;T1.t=c[0];T1.a=c.slice(1);t1Pick();break}
 case 't1next':{const p=S.prog.s1.a,c=D.ORDER.find(z=>!p.said[z])||D.ORDER[(D.ORDER.indexOf(T1.t+T1.a)+1)%12];T1.t=c[0];T1.a=c.slice(1);t1Pick();break}
 case 't1listen':stopAudio();t1Listen();break;
 case 't1bcell':t1bAnswer(t.dataset.c);break;
 case 't1bgo':T1B.i=(T1B.i+ +t.dataset.v+12)%12;stopAudio();AR3.s1b($('#act'));break;
 /* s2 */
 case 'c2play':stopAudio();c2Play();break;
 case 'c2clue':$('#c2clue').textContent='🔎 Listen for: '+D.DETECT[C2.order[C2.i]][3];break;
 case 'c2cell':SFX.tap();c2Answer(t.dataset.c);break;
 case 'c2check':c2Check();break;
 case 'c2hint':c2Hint();break;
 case 'c2show':c2Check(true);break;
 case 'c2next':C2.i++;C2.wr=0;stopAudio();capStop(true);AR3.s2a($('#act'));break;
 case 'c2again':C2.order=shuf([...D.DETECT.keys()]);C2.i=0;AR3.s2a($('#act'));break;
 case 'f2w':f2Tap(t);break;
 case 'f2hint':{const e2=D.ERRORS[F2.i];$('#f2hint').innerHTML=`<div class="tip">Use the ${e2[3].map(c=>tp(c,'lit')).join(' or ')} · ${esc(D.T[e2[3][0]][2])}</div>`;break}
 case 'f2go':F2.i=(F2.i+ +t.dataset.v+D.ERRORS.length)%D.ERRORS.length;stopAudio();capStop(true);AR3.s2b($('#act'));break;
 /* s3 */
 case 'm3q':M3.i=+t.dataset.i;stopAudio();capStop(true);openAct('s3',ACT.s3||'a');break;
 case 'm3listen':if(t.classList.contains('on'))stopAudio();else{phase(0);play('ma'+M3.i,t).then(()=>phase(1))}break;
 case 'm3text':$('#m3model').classList.toggle('hidden');break;
 /* s4 */
 case 's4world':{const k=t.dataset.k;ST={w:t.dataset.v,turn:0,story:[],recs:[],pts:0,class:ST?ST.class:1,bag:[],pbag:[],sbag:[],cur:null};openAct('s4',k);if(k==='a')later(()=>seq(['wq_'+ST.w,'wm_'+ST.w]),400);break}
 case 's4worlds':ST.w=null;openAct('s4',ACT.s4||'a');break;
 case 's4listen':if(t.classList.contains('on'))stopAudio();else{phase(0);play('wm_'+ST.w,t)}break;
 case 's4text':$('#s4model').classList.toggle('hidden');break;
 case 's4prem':s4Prem();break;
 case 'stnew':{const w=ST.w;ST={w,turn:0,story:[],recs:[],pts:0,class:ST.class,bag:[],pbag:[],sbag:[],cur:null};openAct('s4','a');break}
 case 'stcls':ST.class=+t.dataset.v;ST.sbag=[];openAct('s4','a');break;
 case 'stn':ST.class=Math.max(2,Math.min(60,ST.class+ +t.dataset.v));ST.sbag=[];$('#stn').textContent=ST.class;break;
 case 'stspin':stopAudio();stSpin(t);break;
 /* s5 */
 case 'jpsecs':JP.secs=+t.dataset.v;$$('[data-act=jpsecs]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'jpstart':jpRun();break;
 case 'jpskip':JP.skip&&JP.skip();break;
 case 'jpok':JP.ok&&JP.ok();break;
 case 'arcat':AR.cat=+t.dataset.v;$$('[data-act=arcat]').forEach(b=>b.classList.toggle('on',b===t));break;
 case 'arspin':stopAudio();await capStop(true);arSpin(t);break;
 case 'arsay':if(AR.q)toggleBtnPlay(t,'aq'+AR.q[0]+'_'+AR.q[1]);break;
 case 'arsecs':AR.secs=+t.dataset.v;$$('[data-act=arsecs]').forEach(b=>b.classList.toggle('on',b===t));$('#artime').textContent=fmt(AR.secs);TASKS.ar.maxMs=(AR.secs+2)*1000;break;
 case 'arpress':AR.press=!AR.press;t.classList.toggle('on',AR.press);break;
 case 'arcell':toast(TN(t.dataset.c)+': '+D.T[t.dataset.c][2]);break;
 case 'arspin2':{const b=$('[data-act=arspin]');b&&b.scrollIntoView({behavior:'smooth',block:'center'});break}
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
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='c2in'){e.preventDefault();c2Check()}});
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'){$('#drawer').className='drawer';stopAudio()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();capStop()}});
if(S.mode==='group'&&!teamOn())S.mode='solo';
renderCtrl();renderTeam();go('hub');
