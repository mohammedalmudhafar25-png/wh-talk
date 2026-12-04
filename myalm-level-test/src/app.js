/* ================= MYALM ENGLISH LEVEL TEST · A0–C2 ================= */
let LEAVE=[];const LV=D.LV,LCOL=['#94A3B8','#14B8A6','#21A366','#2E6BE6','#7B5CF0','#E2457A','#C2410C'];
const WORDRANK={};D.WORDS.split(' ').forEach((w,i)=>WORDRANK[w]=i);
const SK={L:['Listening','headphones','#2E6BE6','#4DA3FF',7,60],R:['Reading','book','#21A366','#5ED16F',7,80],S:['Spelling','pencil','#E9A800','#FFD13D',7,45],P:['Speaking','mic','#E2457A','#FF7B8F',3,0]};
const ORDER=['L','R','S','P'];
const SKIC={headphones:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="14" width="5" height="7" rx="2" fill="currentColor"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 6c-2.5-2-6-2-8.5-1v14c2.5-1 6-1 8.5 1 2.5-2 6-2 8.5-1V5c-2.5-1-6-1-8.5 1z"/><path d="M12 6v14"/></svg>',
 pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5L9 20l-6 1 1-6z"/><path d="M14 5l5 5"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>'};
const ski=k=>SKIC[SK[k][1]];
/* ---------- adaptive engine (Bayesian, IRT-style) ---------- */
const GRID=[...Array(25)].map((_,i)=>i*.25);
const prior=()=>{const p=GRID.map(t=>Math.exp(-((t-2.4)**2)/(2*2.2**2)));const s=p.reduce((a,b)=>a+b);return p.map(x=>x/s)};
const pC=(th,b,c)=>c+(1-c)/(1+Math.exp(-1.8*(th-(b-.35))));
function upd(post,b,c,sc){const p=post.map((w,i)=>{const q=pC(GRID[i],b,c);return w*(sc*q+(1-sc)*(1-q))});const s=p.reduce((a,b)=>a+b)||1;return p.map(x=>x/s)}
const mean=p=>p.reduce((a,w,i)=>a+w*GRID[i],0);const sd=p=>{const m=mean(p);return Math.sqrt(p.reduce((a,w,i)=>a+w*(GRID[i]-m)**2,0))};
const band=th=>Math.max(0,Math.min(6,Math.floor(th+.5)));
const subl=th=>{const f=th-band(th);return f<-.17?'low':f>.17?'high':'mid'};
function nextItem(bank,used,th){const tgt=th+.25;let best=null,bd=9;bank.forEach((it,i)=>{if(used.includes(i))return;const d=Math.abs(it[0]-tgt)+Math.random()*.3;if(d<bd){bd=d;best=i}});return best}
/* ---------- state ---------- */
function T(){return S.t||(S.t={})}
function newTest(name){S.t={name:name||'',t0:Date.now(),sec:'L',L:{post:prior(),log:[]},R:{post:prior(),log:[]},S:{post:prior(),log:[]},P:{log:[]},blur:0};save()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.t&&S.t.sec&&S.t.sec!=='done'){S.t.blur=(S.t.blur||0)+1;save()}});
function skillTh(k){const t=T();if(k==='P'){const L=t.P.log.filter(x=>x.th!=null);if(!L.length)return null;const w=L.reduce((a,x)=>a+Math.max(1,x.nw),0);return L.reduce((a,x)=>a+x.th*Math.max(1,x.nw),0)/w}return t[k].log.length?mean(t[k].post):null}
function overall(){const W={L:.3,R:.25,S:.15,P:.3};let s=0,w=0;ORDER.forEach(k=>{const th=skillTh(k);if(th!=null){s+=th*W[k];w+=W[k]}});return w?s/w:null}
/* ---------- visuals ---------- */
function ladder(th,big){return `<div class="ladder ${big?'big':''}">${LV.map((l,i)=>`<div class="step" style="--h:${18+i*12}%;--c:${LCOL[i]}"><span class="sl">${l}</span></div>`).join('')}${th!=null?`<div class="you" style="left:calc(${(Math.max(0,Math.min(6,th))+.5)/7*100}% - 14px);bottom:calc(${18+Math.max(0,Math.min(6,th))*12}% + 6px)"></div>`:''}</div>`}
function gauge(th,k){const pct=th==null?0:(Math.max(0,Math.min(6,th))+.5)/7*100;return `<div class="gauge"><div class="gl">${LV.map(l=>`<span>${l}</span>`).join('')}</div><div class="gt"><i style="width:${pct}%;background:linear-gradient(90deg,${SK[k][2]},${SK[k][3]})"></i><b style="left:${pct}%"></b></div><div class="gcap">Live estimate · ${th==null?'—':LV[band(th)]}</div></div>`}
function radar(vals){const cx=130,cy=120,R=95,ang=k=>-Math.PI/2+k*Math.PI/2;const pt=(k,v)=>[cx+Math.cos(ang(k))*R*v,cy+Math.sin(ang(k))*R*v];
 const rings=[1,2,3,4,5,6,7].map(l=>`<polygon points="${ORDER.map((_,k)=>pt(k,l/7).join(',')).join(' ')}" fill="none" stroke="#DCE3F0" stroke-width="1"/>`).join('');
 const poly=ORDER.map((k,i)=>pt(i,vals[k]==null?0:(vals[k]+1)/7).join(',')).join(' ');
 return `<svg viewBox="0 0 260 250" class="radar">${rings}${ORDER.map((k,i)=>{const [x,y]=pt(i,1.12);return `<line x1="${cx}" y1="${cy}" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}" stroke="#DCE3F0"/><text x="${x}" y="${y+4}" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="12" fill="${SK[k][2]}">${SK[k][0]}</text>`}).join('')}<polygon points="${poly}" fill="rgba(123,92,240,.25)" stroke="#7B5CF0" stroke-width="3" stroke-linejoin="round"><animate attributeName="opacity" from="0" to="1" dur=".8s"/></polygon></svg>`}
function topbar(k,n,tot){const p=ORDER.indexOf(k);return `<div class="xtbar" style="--c1:${SK[k][2]};--c2:${SK[k][3]}"><span class="tic">${ski(k)}</span><div style="flex:1"><b>Part ${p+1} of 4 · ${SK[k][0]}</b><div class="tsub">Question ${n} of ${tot}</div></div><div class="parts">${ORDER.map((x,i)=>`<i class="${i<p?'d':i===p?'c':''}"></i>`).join('')}</div></div>`}
/* ---------- timer ---------- */
let TIV=null;function timer(el,secs,onEnd){clearInterval(TIV);if(!secs)return;let left=secs;const bar=$('.tmb i',el),tx=$('.tmb span',el);const t0=Date.now();
 TIV=setInterval(()=>{left=secs-(Date.now()-t0)/1000;if(!bar||!bar.isConnected){clearInterval(TIV);return}bar.style.width=Math.max(0,left/secs*100)+'%';tx.textContent=Math.ceil(Math.max(0,left))+'s';bar.style.background=left<10?'var(--red)':'';if(left<=5&&left>4.9-0.25)SFX.tick();if(left<=0){clearInterval(TIV);onEnd()}},250)}
LEAVE.push(()=>clearInterval(TIV));
const tmHTML='<div class="tmb"><i></i><span></span></div>';
/* ================= HUB ================= */
R_.hub=v=>{const t=S.t;const done=t&&t.sec==='done';const inprog=t&&t.sec&&!done;const ov=done?overall():null;
 v.innerHTML=`<div class="hgrid"><section class="card xhero"><div class="kick">MYALM Education · Placement test</div><h1>What's your <em>English level?</em></h1>
 <p class="sub">A fast, adaptive test from <b>A0</b> to <b>C2</b>. The questions change to match you: right answers make it harder, mistakes make it easier. About <b>15 minutes</b>.</p>
 <p class="ar">اختبار سريع ومتكيّف يحدّد مستواك من A0 إلى C2 في حوالي ١٥ دقيقة.</p>${ladder(ov,true)}
 <div class="skills">${ORDER.map(k=>`<div class="skc" style="--c1:${SK[k][2]};--c2:${SK[k][3]}"><span>${ski(k)}</span><b>${SK[k][0]}</b><small>${k==='P'?'3 questions · you speak':SK[k][4]+' questions'}</small></div>`).join('')}</div>
 <div class="startbox"><input id="nm" placeholder="Your full name" value="${esc((t&&t.name)||S.name||'')}" autocomplete="name"><button class="btn red big" id="go">${inprog?'Continue the test':done?'Take the test again':'Start the test'} ${ICON.next}</button></div>
 ${done?`<div class="last"><span class="xbadge" style="--c:${LCOL[band(ov)]}">${LV[band(ov)]}</span><div style="flex:1"><b>Your last result</b><div style="font-size:13px;color:var(--muted)">${new Date(t.end).toLocaleString()}</div></div><button class="btn sec" data-act="go" data-s="res">See result</button></div>`:''}
 ${inprog?`<button class="btn sec" id="fresh" style="margin-top:8px">${ICON.redo} Start a new test instead</button>`:''}</section>
 <section class="card side">${dialHTML('hub')}<div class="kick">How it works</div><ol class="how"><li><b>Listening</b> — play each recording up to two times.</li><li><b>Reading</b> — short texts, from signs to articles.</li><li><b>Spelling</b> — hear a word in a sentence and type it.</li><li><b>Speaking</b> — answer by voice; your words, speed, vocabulary and grammar are analysed instantly.</li></ol>
 <div class="tip">Use headphones and a quiet room. Allow the microphone when asked. Don't use a dictionary — the test is for you!<span class="ar" style="display:block">استخدم سماعات ومكاناً هادئاً، واسمح باستخدام المايكروفون، ولا تستخدم القاموس.</span></div></section></div>`;
 const go=()=>{const nm=$('#nm',v).value.trim();S.name=nm;if(!inprog){newTest(nm)}else{T().name=nm;save()}goSec()};$('#go',v).onclick=go;$('#fresh',v)&&($('#fresh',v).onclick=()=>{newTest($('#nm',v).value.trim());goSec()});autoIntro('hub')};
function goSec(){const k=T().sec;go(k==='done'?'res':'intro')}
/* ================= SECTION INTRO ================= */
R_.intro=v=>{const k=T().sec;if(!SK[k]){go('res');return}v.innerHTML=`<div class="card xintro" style="--c1:${SK[k][2]};--c2:${SK[k][3]}"><div class="bigic">${ski(k)}</div><div class="kick" style="color:#fff">Part ${ORDER.indexOf(k)+1} of 4</div><h2>${SK[k][0]}</h2>${dialHTML(k)}<button class="btn big" id="st" style="background:#fff;color:var(--ink)">Start ${SK[k][0].toLowerCase()} ${ICON.next}</button></div>`;
 $('#st',v).onclick=()=>{SFX.tap();go(k==='P'?'speak':'item')};autoIntro(k)};
/* ================= ITEM (L / R / S) ================= */
R_.item=v=>{const t=T(),k=t.sec;if(!'LRS'.includes(k)){goSec();return}const st=t[k],bank=k==='L'?D.LISTEN:k==='R'?D.READ:D.SPELL,used=st.log.map(x=>x.i),n=used.length,tot=SK[k][4];
 const th=mean(st.post);if(n>=tot||(n>=5&&sd(st.post)<.42)){return secDone(v,k)}
 const i=nextItem(bank,used,th),it=bank[i];const t0=Date.now();let answered=false;window.TESTRATE=k==='R'?null:1;
 const finish=(score,extra={})=>{if(answered)return;answered=true;clearInterval(TIV);capStop(true);stopAudio();st.post=upd(st.post,it[0],k==='S'?0:.25,score);st.log.push({i,lv:it[0],sc:score,ms:Date.now()-t0,...extra});save();
  const g=$('.gwrap',v);g&&(g.innerHTML=gauge(mean(st.post),k));score>=1?SFX.ok():score>0?SFX.tap():SFX.no()};
 let body='';
 if(k==='L'){const ids=it[1].map((_,j)=>`li${i}_${j}`);body=`<div class="lbox"><button class="pbig" id="pl">${ICON.play}</button><div><b>Listen</b> <span class="plays" id="pc">2 plays left</span><div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div><div class="q">${esc(it[2])}</div>${optsHTML(it[3])}`;
  v.innerHTML=topbar(k,n+1,tot)+`<div class="card pad">${body}${tmHTML}<div class="fbx"></div></div><div class="gwrap">${gauge(th,k)}</div>`;
  let plays=0;const pl=$('#pl',v),wv=$('.wave',v);const doPlay=async()=>{if(plays>=2||answered)return;plays++;$('#pc',v).textContent=(2-plays)+(2-plays===1?' play left':' plays left');pl.disabled=plays>=2;wv.classList.add('on');await playSeq(ids);wv.classList.remove('on');if(plays===1)timer(v,SK.L[5],()=>pickOpt(-1))};
  pl.onclick=doPlay;setTimeout(doPlay,450)}
 else if(k==='R'){v.innerHTML=topbar(k,n+1,tot)+`<div class="card pad"><div class="rtext ${it[1].length<60?'sign':''}">${esc(it[1]).replace(/\n/g,'<br>')}</div><div class="q">${esc(it[2])}</div>${optsHTML(it[3])}${tmHTML}<div class="fbx"></div></div><div class="gwrap">${gauge(th,k)}</div>`;timer(v,SK.R[5]+Math.round(it[1].length/12),()=>pickOpt(-1))}
 else{v.innerHTML=topbar(k,n+1,tot)+`<div class="card pad"><div class="lbox"><button class="pbig" id="pl" style="background:var(--honey);color:#2a1f00">${ICON.play}</button><div><b>Listen, then type the word.</b><div style="font-size:13px;color:var(--muted)">You will hear: word · sentence · word</div></div></div>
  <input class="xspin" id="sp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type the word here"><div class="row mt"><button class="btn blue" id="ok">Submit ${ICON.next}</button><button class="btn sec" id="sk">I don't know</button></div>${tmHTML}<div class="fbx"></div></div><div class="gwrap">${gauge(th,k)}</div>`;
  const inp=$('#sp',v);const pl=$('#pl',v);let started=false;const p=async()=>{await play('sp'+i,pl);if(!started){started=true;timer(v,SK.S[5],()=>sub(true))}};pl.onclick=p;setTimeout(p,400);inp.addEventListener('keydown',e=>{if(e.key==='Enter')sub()});
  const sub=(to)=>{if(answered)return;const a=inp.value.trim().toLowerCase(),w=it[1].toLowerCase();const d=lev(a,w);const sc=a===w?1:(d===1&&w.length>=7?.5:0);finish(sc,{ans:inp.value.trim()});inp.disabled=true;
   $('.fbx',v).innerHTML=`<div class="fbq ${sc===1?'ok':sc?'mid':'no'}"><div class="msg">${sc===1?'Correct spelling!':sc?'Very close — one letter wrong.':to?'Time is up.':'Not this time.'}<small>Correct: <b class="wd">${diffHTML(a,it[1])}</b></small></div><button class="btn" id="nx">Next ${ICON.next}</button></div>`;$('#nx',v).onclick=()=>go('item');$('#nx',v).focus()};
  $('#ok',v).onclick=()=>sub();$('#sk',v).onclick=()=>{inp.value='';sub()};setTimeout(()=>matchMedia('(pointer:fine)').matches&&inp.focus(),300)}
 function pickOpt(k2){if(answered)return;const right=it[3].indexOf(it[3][0]);const r=k2===0;finish(r?1:0,{pick:k2});$$('.opt',v).forEach(b=>{b.disabled=true;if(+b.dataset.k===0)b.classList.add('ok');else if(+b.dataset.k===k2)b.classList.add('no','shake')});
  $('.fbx',v).innerHTML=`<div class="fbq ${r?'ok':'no'}"><div class="msg">${r?'Correct!':k2<0?'Time is up.':'Not this time.'}</div><button class="btn" id="nx">Next ${ICON.next}</button></div>`;$('#nx',v).onclick=()=>go('item')}
 $$('.opt',v).forEach(b=>b.onclick=()=>pickOpt(+b.dataset.k))};
function optsHTML(o){const ord=shuf(o.map((_,k)=>k));return `<div class="opts">${ord.map((k,n)=>`<button class="opt" data-k="${k}"><span class="l">${'ABCD'[n]}</span>${esc(o[k])}</button>`).join('')}</div>`}
function diffHTML(a,w){return [...w].map((c,i)=>`<span class="${(a[i]||'').toLowerCase()===c.toLowerCase()?'g':'r'}">${esc(c)}</span>`).join('')}
function secDone(v,k){window.TESTRATE=null;clearInterval(TIV);const th=skillTh(k),b=band(th);const nx=ORDER[ORDER.indexOf(k)+1];T().sec=nx;save();SFX.win();
 const log=T()[k].log,right=log.filter(x=>x.sc>=1).length;
 v.innerHTML=`<div class="card pad secres" style="--c1:${SK[k][2]};--c2:${SK[k][3]}"><div class="bigic sm">${ski(k)}</div><div class="kick">${SK[k][0]} result</div><div class="xbadge xl popin" style="--c:${LCOL[b]}">${LV[b]}</div><div style="font-weight:800">${subl(th)} ${LV[b]} · ${right} / ${log.length} correct · highest level reached: ${LV[Math.max(...log.filter(x=>x.sc>=1).map(x=>x.lv),0)]}</div>${gauge(th,k)}<button class="btn big red mt" id="nx">${nx==='P'?'Last part: Speaking':'Next part: '+SK[nx][0]} ${ICON.next}</button></div>`;
 $('#nx',v).onclick=()=>go('intro');confetti()}
/* ================= SPEAKING ================= */
const STRUCT=[
 [2,'past simple',/\b(was|were|went|did|had|saw|made|came|got|ate|took|bought|\w{3,}ed)\b/i],[2,'because / and then',/\b(because|and then|so)\b/i],[2,'going to / want to',/\b(going to|want to|would like)\b/i],
 [3,'present perfect',/\b(have|has|'ve)\s+(\w+ed|been|done|seen|gone|made|had|learned|learnt|written|taken|got|given)\b/i],[3,'if / when clauses',/\b(if|when)\s+\w+/i],[3,'comparatives',/\b(\w+er than|more \w+ than|less \w+ than)\b/i],[3,'used to',/\bused to\b/i],
 [4,'contrast linkers',/\b(although|even though|however|whereas|on the other hand)\b/i],[4,'relative clauses',/\b(which|who|whose|where)\s+\w+/i],[4,'passive voice',/\b(is|are|was|were|been|be)\s+\w+(ed|en)\b/i],[4,'conditionals (would)',/\b(would|could|might)\s+(be|have|\w+)\b/i],
 [5,'advanced linkers',/\b(nevertheless|nonetheless|furthermore|moreover|consequently|in contrast|as a result|despite|in spite of)\b/i],[5,'modal perfect',/\b(should|could|would|might|must)\s+have\s+\w+/i],[5,'hedging',/\b(arguably|to some extent|it seems that|it could be argued|tend to)\b/i],
 [6,'inversion / cleft',/\b(not only|had i|were i|rarely|seldom|what i mean is|it is .{1,30} that)\b/i],[6,'sophisticated stance',/\b(albeit|notwithstanding|insofar|by the same token|be that as it may)\b/i]];
function speakEval(c){const R={text:c.text||'',parts:[],tips:[]};const w=toks(R.text);R.nw=w.length;const a=analyze(c);R.silent=a.silent;
 if(!w.length){R.th=null;return R}
 const secs=Math.max(4,a.span||c.elapsed||10),wpm=w.length/secs*60;R.wpm=Math.round(wpm);
 const content=w.filter(x=>x.length>3&&WORDRANK[x]!=null);const rare=content.filter(x=>WORDRANK[x]>=2000).length,rare2=content.filter(x=>(WORDRANK[x]??99999)>=5000&&WORDRANK[x]!=null).length;
 const rr=content.length?rare/content.length:0;R.rare=Math.round(rr*100);R.adv=[...new Set(content.filter(x=>(WORDRANK[x]??99999)>=3500&&WORDRANK[x]!=null))].slice(0,8);
 const ttr=new Set(w).size/w.length;
 const found=STRUCT.filter(s=>s[2].test(R.text));R.found=found.map(s=>[s[0],s[1]]);
 const gram=found.length?Math.max(...found.map(s=>s[0]))-(found.filter(s=>s[0]>=Math.max(...found.map(z=>z[0]))).length<2&&found.length<3?.5:0):(w.length>=6?1:0);
 const len=w.length<8?0:w.length<20?1:w.length<40?2:w.length<65?3:w.length<95?4:w.length<130?5:6;
 const flu=wpm<35?.5:wpm<60?1.5:wpm<85?2.5:wpm<105?3.5:wpm<125?4.5:5.5;
 const lex=rr<.06?1:rr<.1?2:rr<.15?3:rr<.2?4:rr<.26?5:6;const lex2=lex+(rare2>=3?.5:0)+(ttr>.7&&w.length>40?.3:0);
 let th=.25*len+.2*Math.min(flu,len+1)+.3*gram+.25*Math.min(lex2,len+1);th=Math.min(th,len+1.2);R.th=Math.max(0,Math.min(6,th));
 R.parts=[['Length',Math.round(len/6*100),w.length+' words'],['Fluency',Math.round(flu/6*100),R.wpm+' words / min'],['Grammar range',Math.round(gram/6*100),found.length?found.length+' structures':'simple sentences'],['Vocabulary range',Math.round(lex2/6*100),R.rare+'% less-common words']];
 R.score=Math.round(R.parts.reduce((s,p)=>s+p[1],0)/4);return R}
R_.speak=v=>{const t=T();const n=t.P.log.length;if(n>=SK.P[4]){return finalize()}
 const base=n?skillTh('P'):(()=>{const a=[skillTh('L'),skillTh('R')].filter(x=>x!=null);return a.length?a.reduce((x,y)=>x+y)/a.length:2})();
 const used=t.P.log.map(x=>x.i);const i=nextItem(D.SPEAK,used,(base??2)+(n?.6:0)),it=D.SPEAK[i];const key='spk'+n;
 v.innerHTML=topbar('P',n+1,SK.P[4])+`<div class="card pad"><div class="row"><button class="play" data-act="say" data-id="pk${i}">${ICON.play}</button><div class="q" style="margin:0;flex:1">${esc(it[1])}</div></div>
 <div class="tip">Tap the mic and speak for <b>30–60 seconds</b>. Tap ■ when you finish. Your words appear live.</div>
 <div class="row" style="justify-content:center;gap:14px"><span class="hd" id="tm" style="font-size:22px;min-width:60px">0:00</span></div>
 ${(TASKS[key]={label:'Level test · '+it[1],free:true,maxMs:90000,timer:'#tm',hideFb:true,custom:speakEval,done:(R,c)=>{const rec={i,lv:it[0],th:R.th,nw:R.nw||0,wpm:R.wpm,text:R.text,found:R.found,rare:R.rare,adv:R.adv,parts:R.parts};
   const L=t.P.log;if(L.length>n)L[n]=rec;else L.push(rec);save();$('#fb',v).innerHTML=spFb(R,c);$('#nx',v).disabled=false;if(R.th!=null){$('.gwrap',v).innerHTML=gauge(skillTh('P'),'P')}}},micHTML(key,true))}
 <div id="fb"></div><div class="row mt"><span class="sp"></span><button class="btn sec" id="sk">Skip</button><button class="btn" id="nx" disabled>${n+1<SK.P[4]?'Next question':'See my result'} ${ICON.next}</button></div></div><div class="gwrap">${gauge(n?skillTh('P'):null,'P')}</div>`;
 $('#nx',v).onclick=()=>{capStop(true);go('speak')};$('#sk',v).onclick=()=>{capStop(true);const L=t.P.log;if(L.length<=n)L.push({i,lv:it[0],th:null,nw:0,skipped:1});save();go('speak')};setTimeout(()=>play('pk'+i),400)};
function spFb(R,c){if(R.th==null)return `<div class="fbq no"><div class="msg">${c&&c.blob?'Your answer was recorded, but this device could not turn your speech into text.':'I didn\'t hear anything.'}<small>${c&&c.blob?'Your teacher can listen to it later. You can also try again, or open the test in Chrome.':'Tap the mic and speak clearly.'}</small></div></div>`;
 const b=band(R.th);return `<div class="spfb"><div class="row"><span class="xbadge" style="--c:${LCOL[b]}">${LV[b]}</span><b style="flex:1">This answer sounds like <span style="color:${LCOL[b]}">${LV[b]}</span> level</b></div>
 <div class="bars">${R.parts.map(p=>`<div class="br"><span>${p[0]}</span><div class="bt"><i style="width:${Math.max(4,p[1])}%"></i></div><small>${esc(p[2])}</small></div>`).join('')}</div>
 ${R.found.length?`<div style="margin-top:6px">${R.found.map(f=>`<span class="chip glow">${esc(f[1])}</span>`).join('')}</div>`:''}${R.adv&&R.adv.length?`<div style="margin-top:4px"><b style="font-size:13px">Strong words:</b> ${R.adv.map(w=>`<span class="chip ok">${esc(w)}</span>`).join('')}</div>`:''}
 <div class="xsaid">“${esc(R.text)}”</div></div>`}
/* ================= RESULT ================= */
function finalize(){const t=T();t.sec='done';t.end=Date.now();save();go('res')}
R_.res=v=>{const t=T();if(!t.end){go('hub');return}const ov=overall(),b=band(ov),vals={};ORDER.forEach(k=>vals[k]=skillTh(k));const mins=Math.max(1,Math.round((t.end-t.t0)/60000));
 v.innerHTML=`<div class="rgrid"><section class="card cert" id="cert"><div class="kick">MYALM Education · English Level Test</div><div class="cname">${esc(t.name||'Student')}</div>
 <div class="row" style="justify-content:center;gap:20px;align-items:center"><div class="xbadge mega popin" style="--c:${LCOL[b]}">${LV[b]}<small>${subl(ov)}</small></div><div style="text-align:left;max-width:320px"><b class="hd" style="font-size:20px">${D.CANDO[b][1]}</b><div class="ar" style="display:block">${D.CANDO[b][2]}</div><div class="place">Recommended: <b>${D.PLACE[b]}</b></div></div></div>
 ${ladder(ov)}<div class="g2 mt" style="align-items:center">${radar(vals)}<div>${ORDER.map(k=>{const th=vals[k];return `<div class="sbar"><span class="sic" style="color:${SK[k][2]}">${ski(k)}</span><b>${SK[k][0]}</b><div class="bt"><i style="width:${th==null?0:(th+.5)/7*100}%;background:linear-gradient(90deg,${SK[k][2]},${SK[k][3]})"></i></div><span class="xbadge sm" style="--c:${th==null?'#94A3B8':LCOL[band(th)]}">${th==null?'—':LV[band(th)]}</span></div>`}).join('')}</div></div>
 <div class="meta">${new Date(t.end).toLocaleString()} · ${mins} min${t.blur?` · left the test ${t.blur}×`:''}</div>${dialHTML('res')}</section>
 <section class="card side noprint"><div class="kick">What next?</div><div class="row" style="flex-direction:column;align-items:stretch;gap:8px"><button class="btn red" id="wa">Send result on WhatsApp</button><button class="btn sec" id="pr">🖨️ Print / save as PDF</button><button class="btn sec" data-act="recs">${ICON.tape} Hear my speaking answers</button><button class="btn sec" id="again">${ICON.redo} Take the test again</button></div>
 <div class="kick mt">Answer details (for the teacher)</div><div class="dets">${ORDER.filter(k=>k!=='P').map(k=>`<div><b>${SK[k][0]}</b> ${t[k].log.map(x=>`<span class="dot2 ${x.sc>=1?'ok':x.sc?'mid':'no'}" title="${LV[x.lv]}">${LV[x.lv]}</span>`).join('')}</div>`).join('')}<div><b>Speaking</b>${t.P.log.map(x=>`<div class="xsaid sm">${x.th==null?'(no text)':`<b>${LV[band(x.th)]}</b> · ${x.nw} words · ${x.wpm||0} wpm — “${esc((x.text||'').slice(0,160))}${(x.text||'').length>160?'…':''}”`}</div>`).join('')}</div></div>
 <p class="tip">This is a fast placement estimate. Mr. Mohammed confirms your level with a short interview.<span class="ar" style="display:block">هذه نتيجة تقديرية سريعة، ويؤكّد الأستاذ محمد مستواك بمقابلة قصيرة.</span></p></section></div>`;
 $('#pr',v).onclick=()=>print();$('#again',v).onclick=()=>{newTest(t.name);go('intro')};
 $('#wa',v).onclick=()=>{const txt=`MYALM English Level Test\nName: ${t.name||'-'}\nLevel: ${LV[b]} (${subl(ov)})\n`+ORDER.map(k=>`${SK[k][0]}: ${vals[k]==null?'-':LV[band(vals[k])]}`).join('\n')+`\nRecommended: ${D.PLACE[b]}\nDate: ${new Date(t.end).toLocaleDateString()} · ${mins} min`;open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')};
 confetti();SFX.win();autoIntro('res')};
