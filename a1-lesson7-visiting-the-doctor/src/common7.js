/* ================= LESSON 6 · SCHOOL, HABITS, AND NOW ================= */
let LEAVE=[];const IMG=n=>D.IMG[n];
const PP=id=>D.ROOMS.find(p=>p[0]===id);
const prog=id=>S.prog[id]||(S.prog[id]={});
const stOf=id=>(S.prog[id]&&S.prog[id].st)||0;
function setSt(id,n){const p=prog(id);if((p.st||0)<n){p.st=n;save()}}
const VCACHE={};function vurl(k){if(VCACHE[k])return VCACHE[k];const el=document.getElementById('v-'+k);if(!el)return'';const b=atob(el.textContent.trim());const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return VCACHE[k]=URL.createObjectURL(new Blob([u],{type:'video/mp4'}))}
/* school sounds */
Object.assign(SFX,{pop(){tone(880,.06,'sine',.08);tone(1320,.05,'sine',.05,.04)},chime(){tone(988,.6,'sine',.12);tone(784,.9,'sine',.12,.35);tone(1976,.3,'sine',.02)},beep(){tone(1400,.08,'square',.03)},pill(){noise(.06,.3,0,3000);tone(520,.05,'triangle',.08,.02)},school(){[0,.16,.32,.48,.64].forEach(w=>{tone(1250,.14,'square',.035,w);tone(1870,.14,'sine',.05,w)})},locker(){noise(.09,.45,0,600);tone(160,.14,'square',.05,.03,110);tone(2400,.05,'sine',.03,.05)},
 chalk(){noise(.18,.12,0,5200);noise(.12,.1,.2,4800)},stamp(){noise(.12,.6,0,320);tone(95,.18,'sine',.22)},pencil(){noise(.07,.1,0,6000);noise(.07,.1,.09,6000)},whistle(){tone(2200,.35,'sine',.09,0,2600);tone(2250,.3,'sine',.05,.05,2500)}});
const PIC={
r1:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 34h32M10 34a14 14 0 0 1 28 0"/><path d="M24 20v-4M20 16h8M5 40h38"/></svg>',
r2:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10h22v15H15l-6 5v-5H6z"/><path d="M32 18h10v14h-3v5l-6-5h-8v-3"/></svg>',
r3:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12a8 8 0 0 0 16 0V6"/><path d="M20 26v6a8 8 0 0 0 16 0v-4"/><circle cx="36" cy="24" r="4" fill="rgba(255,255,255,.35)"/></svg>',
r4:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="26" r="14"/><path d="M22 18v8l6 4"/><path d="M34 8l6 4-6 4M40 12H30"/></svg>',
r5:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"><rect x="7" y="17" width="34" height="14" rx="7" transform="rotate(-40 24 24)"/><path d="M18 32l12-14" stroke-linecap="round"/><path d="M11 35a7 7 0 0 1 0-10l7-7 12 12-7 7a7 7 0 0 1-10 0z" fill="rgba(255,255,255,.35)" stroke="none"/></svg>',
r6:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26V14a3 3 0 0 1 6 0v10M16 20v-9a3 3 0 0 1 6 0v12M22 22V12a3 3 0 0 1 6 0v12M28 22v-6a3 3 0 0 1 6 0v12c0 7-5 12-12 12h-2c-5 0-8-3-10-7l-4-8a3 3 0 0 1 5-3l3 4"/></svg>',
r7:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M14 20a10 10 0 1 1 18 6c-2 3-5 4-5 8a6 6 0 0 1-11 3"/><path d="M19 20a5 5 0 1 1 9 3"/><path d="M38 14a12 12 0 0 1 0 16M42 10a18 18 0 0 1 0 24"/></svg>',
r8:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><rect x="7" y="6" width="34" height="36" rx="4"/><path d="M24 11v26M24 15c-4 0-9 1-11 3M24 15c4 0 9 1 11 3M24 21c-4 0-9 1-11 3M24 21c4 0 9 1 11 3M24 27c-4 0-8 1-10 3M24 27c4 0 8 1 10 3"/></svg>',
r9:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><rect x="17" y="5" width="14" height="22" rx="7" fill="rgba(255,255,255,.3)"/><path d="M11 22a13 13 0 0 0 26 0M24 35v7M17 42h14"/></svg>',
r10:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"><path d="M6 12h14l4 5h18v23H6z"/><path d="M14 26h20M14 32h12" stroke-linecap="round"/></svg>',
r11:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 30a10 10 0 0 1 20 0v6H14z" fill="rgba(255,255,255,.3)"/><path d="M10 40h28M24 8v6M10 14l4 4M38 14l-4 4M6 26h4M38 26h4"/></svg>',
r12:'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 40S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22z"/><path d="M15 22h6l3-5 4 9 2-4h4"/></svg>'};
const BELLSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>';
function pbar(id){const p=PP(id);return `<div class="appbar" style="--c1:${p[4]};--c2:${p[5]}"><button class="ab-back" data-act="home">${ICON.back} Clinic map</button><span class="ab-ic">${PIC[id]}</span><b>${p[2]}</b><span class="ab-sub">${p[3]}</span><span class="bell ring">ROOM ${p[1]}</span></div>${dialHTML(id)}`}
function enter(id){SFX.chime();autoIntro(id)}
function tabs(el,list,start=0){el.insertAdjacentHTML('beforeend',`<div class="tabs">${list.map((t,i)=>`<button class="tab" data-i="${i}">${t[0]}</button>`).join('')}</div><div class="pane"></div>`);const T=$$('.tab',el),pane=$('.pane',el);
 const show=i=>{stopAudio();capStop(true);NAV++;$$('video').forEach(v=>v.pause());T.forEach(b=>b.classList.toggle('on',+b.dataset.i===i));pane.innerHTML='';pane.classList.remove('pane');void pane.offsetWidth;pane.classList.add('pane');list[i][1](pane)};
 T.forEach(b=>b.onclick=()=>{SFX.tap();show(+b.dataset.i)});show(start);return show}
const GLOSSRE=D.GLOSS.flatMap((g,i)=>g[2].map(x=>[x,i])).sort((a,b)=>b[0].length-a[0].length);
function glossify(t){let s=esc(t);const used=new Set();for(const [f,i] of GLOSSRE){if(used.has(i))continue;const re=new RegExp('\\b('+f.replace(/ /g,'\\s+')+')\\b','i');const m=s.match(re);if(m&&!/<b[^>]*>[^<]*$/.test(s.slice(0,m.index))&&!/data-g="[^"]*$/.test(s.slice(0,m.index))){s=s.replace(re,`<b class="gk" data-act="gl" data-g="${i}">$1</b>`);used.add(i)}}return s}
const sayBtn=(id,sm=true)=>`<button class="play ${sm?'sm':''}" data-act="say" data-id="${id}">${ICON.play}</button>`;
const exRow=(id,t)=>`<div class="ex" data-act="sayx" data-id="${id}"><span class="play">${ICON.play}</span><span>${esc(t)}</span></div>`;
const avatar=s=>`<span class="av" style="background-image:url(${IMG(s==='A'?'alex':'oliver')})"></span>`;
const ING_BAD=['thing','something','nothing','anything','everything','morning','evening','during','ring','king','sing','bring','spring','string','wing','ceiling','building'];
const hasIng=t=>toks(t).some(x=>x.length>4&&x.endsWith('ing')&&!ING_BAD.includes(x));
function sayBox(key,target,modelId,label,extra={}){TASKS[key]=Object.assign({target,modelId,label:label||target},extra);return micHTML(key)}
/* ---------- engine: multiple choice ---------- */
function MCQ(el,items,{id,top,row=false,prompt,award=true,mic=true,onEnd,again}={}){let i=0,score=0;const p=PP(id);
 const end=()=>{const n=starsOf(Math.round(score/items.length*100));setSt(id,n);if(n>=2){SFX.win();confetti()}onEnd&&onEnd(score);
  el.innerHTML=`<div class="card pad" style="text-align:center"><div class="hd" style="font-size:30px">${n==3?'Top of the class!':n==2?'Great work!':n==1?'Good start!':'Keep practising!'}</div><div style="font-size:34px;margin:6px 0">${starHTML(n)}</div><p style="font-weight:800">${score} / ${items.length} correct</p><button class="btn" id="again">${ICON.redo} Play again</button></div>`;$('#again',el).onclick=()=>MCQ(el,again?again():shuf(items),{id,top,row,prompt,award,mic,onEnd,again})};
 const show=()=>{if(i>=items.length)return end();const it=items[i],ok=Array.isArray(it.a)?it.a:[it.a];const ord=shuf(it.o.map((x,k)=>k));let first=true;
  el.innerHTML=`<div class="card pad" style="--c1:${p[4]};--c2:${p[5]}"><div class="prog"><span>${i+1}/${items.length}</span><div class="pb"><i style="width:${i/items.length*100}%"></i></div><span class="sc">${score}</span></div><div class="tp"></div>${prompt?`<div class="kick">${prompt}</div>`:''}
  <div class="q">${it.qh||esc(it.q||'').replace(/___/g,'<span class="blank">&nbsp;</span>')}</div>${it.ar?`<div class="ar" style="margin:-6px 0 8px">${it.ar}</div>`:''}
  <div class="opts ${row?'row2':''}">${ord.map((k,n)=>`<button class="opt" data-k="${k}"><span class="l">${'ABCDEFG'[n]}</span>${esc(it.o[k])}</button>`).join('')}</div><div class="fbx"></div></div>`;
  top&&top($('.tp',el),it);
  $$('.opt',el).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,right=ok.includes(k);if(right){$$('.opt',el).forEach(x=>{x.disabled=true;if(!ok.includes(+x.dataset.k))x.classList.add('dim')});b.classList.add('ok');const bl=$('.blank',el);if(bl){bl.textContent=it.o[k];bl.classList.add('fill')}
    if(first){score++;award&&teamAward(1)}SFX.ok();it.fid?play(it.fid):react(true);after(true,k)}else{first=false;b.classList.add('no','shake');b.disabled=true;SFX.no();react(false);if($$('.opt:not([disabled])',el).length<=ok.length){$$('.opt',el).forEach(x=>{x.disabled=true;if(ok.includes(+x.dataset.k))x.classList.add('ok')});after(false)}}
   $('.prog .pb i',el).style.width=((i+(right?1:0))/items.length*100)+'%';$('.sc',el).textContent=score});
  function after(right,k){const fb=$('.fbx',el);const also=ok.length>1&&right?`<small>Also correct: ${ok.filter(x=>x!==k).map(x=>esc(it.o[x])).join(', ')}</small>`:'';
   fb.innerHTML=`<div class="fbq ${right?'ok':'no'}"><div class="msg">${right?'Correct!':'The answer is green.'}${also}${it.full?`<small>“${esc(it.full)}”</small>`:''}${it.why?`<small>${esc(it.why)}</small>`:''}</div>${it.fid?sayBtn(it.fid):''}<button class="btn" id="nx">Next ${ICON.next}</button></div>${mic&&it.full&&it.fid?`<div class="kick" style="margin-top:10px">Say it</div>${sayBox(id+'q'+i+'_'+Date.now(),it.full,it.fid,it.full)}`:''}`;
   $('#nx',el).onclick=()=>{i++;show()};fb.scrollIntoView({behavior:'smooth',block:'nearest'})}};
 show()}
/* ---------- engine: gaps with live letters ---------- */
function gapIn(ans){const w=Math.max(...ans.map(a=>a.length))*12+32;return `<span class="gw" data-a="${esc(ans.join('|'))}" style="--w:${w}px"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap"><span class="ov"></span></span>`}
function wireGaps(root){const G=$$('.gw',root);let foc=null;
 G.forEach(g=>{const inp=$('input',g),ov=$('.ov',g),ans=g.dataset.a.split('|');g._ans=ans;
  g._paint=()=>{const v=inp.value;const best=Math.max(...ans.map(a=>{let n=0;while(n<v.length&&n<a.length&&v[n].toLowerCase()===a[n].toLowerCase())n++;return n}));ov.innerHTML=[...v].map((c,k)=>`<span class="${k<best?'g':'r'}">${esc(c)}</span>`).join('');g.classList.remove('ok','no');if(ans.some(a=>norm(a)===norm(v))){g.classList.add('ok');if(!g._d){g._d=1;SFX.pencil()}}};
  inp.oninput=g._paint;inp.onfocus=()=>foc=g});
 return{G,fill(w){const g=(foc&&!foc.classList.contains('ok'))?foc:(G.find(x=>!x.classList.contains('ok'))||G[0]);$('input',g).value=w;g._paint();const n=G.find(x=>!x.classList.contains('ok'));if(n){foc=n}},
  check(){let ok=0;G.forEach(g=>{const r=g._ans.some(a=>norm(a)===norm($('input',g).value));g.classList.toggle('ok',r);g.classList.toggle('no',!r);if(r)ok++});return ok},
  hint(){const g=G.find(x=>!x.classList.contains('ok'));if(!g)return;const i=$('input',g),a=g._ans[0];let n=0;while(n<i.value.length&&i.value[n].toLowerCase()===a[n].toLowerCase())n++;i.value=a.slice(0,n+1);g._paint();i.focus()},
  show(){G.forEach(g=>{$('input',g).value=g._ans[0];g._paint()})}}}
function GAPS(el,items,{id,bank,top}={}){let i=0,score=0;const p=PP(id);
 const end=()=>{const n=starsOf(Math.round(score/items.length*100));setSt(id,n);if(n>=2){SFX.win();confetti()}el.innerHTML=`<div class="card pad" style="text-align:center"><div class="hd" style="font-size:30px">${n>=2?'Brilliant spelling!':'Nice effort!'}</div><div style="font-size:34px">${starHTML(n)}</div><p style="font-weight:800">${score} / ${items.length} right on the first check</p><button class="btn" id="again">${ICON.redo} Again</button></div>`;$('#again',el).onclick=()=>GAPS(el,items,{id,bank,top})};
 const show=()=>{if(i>=items.length)return end();const it=items[i];let tries=0;const bk=it.bank||bank;
  el.innerHTML=`<div class="card pad" style="--c1:${p[4]};--c2:${p[5]}"><div class="prog"><span>${i+1}/${items.length}</span><div class="pb"><i style="width:${i/items.length*100}%"></i></div><span class="sc">${score}</span></div><div class="tp"></div>
  <div class="gtext">${it.parts.map(x=>typeof x==='string'?esc(x):gapIn(x)).join('')}</div>${bk?`<div class="bank">${shuf(bk).map(w=>`<button class="wchip">${esc(w)}</button>`).join('')}</div>`:''}
  <div class="row mt"><button class="btn blue" id="ck">✓ Check</button><button class="btn sec" id="hn">${ICON.bulb} Hint</button><button class="btn sec" id="sw">Show</button></div><div class="fbx"></div></div>`;
  top&&top($('.tp',el),it);const W=wireGaps(el);$$('.wchip',el).forEach(c=>c.onclick=()=>{SFX.tap();W.fill(c.textContent)});
  const fin=(r,sh)=>{if(r&&!tries){score++;teamAward(1)}const fb=$('.fbx',el);fb.innerHTML=`<div class="fbq ${r?'ok':'no'}"><div class="msg">${r?'Correct!':sh?'Here is the answer.':'Look at the red letters and try again.'}${(r||sh)&&it.full?`<small>“${esc(it.full)}”</small>`:''}</div>${(r||sh)&&(it.fid||it.clip)?sayBtn(it.fid||it.clip):''}${r||sh?`<button class="btn" id="nx">Next ${ICON.next}</button>`:''}</div>${(r||sh)&&it.full?`<div class="kick" style="margin-top:10px">Say it</div>${sayBox(id+'g'+i+'_'+Date.now(),it.full,it.fid||it.clip,it.full)}`:''}`;
   if(r||sh){$('#nx',el).onclick=()=>{i++;show()};play(it.fid||it.clip)}fb.scrollIntoView({behavior:'smooth',block:'nearest'})};
  $('#ck',el).onclick=()=>{const n=W.check(),all=n===W.G.length;all?SFX.ok():(SFX.no(),tries++);fin(all)};$('#hn',el).onclick=()=>{tries=9;W.hint()};$('#sw',el).onclick=()=>{tries=9;W.show();SFX.flip();fin(false,true)}};
 show()}
/* ---------- engine: timed talk ---------- */
function TALK(el,items,{id,intro,outro}={}){let i=0,dur=60,iv=null;const R=2*Math.PI*60;LEAVE.push(()=>clearInterval(iv));
 const show=()=>{clearInterval(iv);if(i>=items.length){setSt(id,Math.max(stOf(id),Object.keys(prog(id).ans||{}).length>=items.length*.8?3:2));SFX.win();confetti();el.innerHTML=`<div class="card pad" style="text-align:center"><div class="hd" style="font-size:30px">All questions answered!</div><p>Your answers are saved in <b>My voice</b> (top bar). Download them and send them to Mr. Mohammed on WhatsApp.</p><button class="btn" id="again">${ICON.redo} Start again</button></div>`;$('#again',el).onclick=()=>{i=0;show()};outro&&play(outro);return}
  const it=items[i],key=id+':'+(it.k||i);
  el.innerHTML=`<div class="card pad"><div class="prog"><span>Question ${i+1}/${items.length}</span><div class="pb"><i style="width:${i/items.length*100}%"></i></div></div>
  <div class="row" style="gap:20px;align-items:center"><div class="tring"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" fill="none" stroke="#E7EBF3" stroke-width="12"/><circle id="arc" cx="70" cy="70" r="60" fill="none" stroke="var(--c1,#21A366)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${R}" stroke-dashoffset="0"/></svg><div class="tv" id="tv">${dur}</div></div>
  <div style="flex:1;min-width:220px"><div class="q">${esc(it.t)}</div><div class="row"><button class="play" data-act="say" data-id="${it.clip}">${ICON.play}</button><span style="font-weight:800">${it.real?'Hear Mr. Mohammed':'Hear the question'}</span><span class="grp" style="margin-left:auto">${[30,60,90].map(s=>`<button class="seg ${s==dur?'on':''}" data-s="${s}">${s}s</button>`).join('')}</span></div></div></div>
  <div class="kick mt">Tap the mic, answer, then tap ■ to finish</div>${sayBox(key,null,null,it.t,{free:true,minWords:8,lessonWords:true,maxMs:(dur+5)*1000,timer:null,onStart:()=>startT(),done:R=>{clearInterval(iv);if(!R.silent){prog(id).ans=prog(id).ans||{};prog(id).ans[it.k||i]=R.score||1;save();teamAward(2)}}})}
  <div class="row mt"><button class="btn sec" id="pv" ${i?'':'disabled'}>${ICON.back} Back</button><span class="sp"></span><button class="btn" id="nx">Next ${ICON.next}</button></div></div>`;
  $$('[data-s]',el).forEach(b=>b.onclick=()=>{dur=+b.dataset.s;show()});$('#nx',el).onclick=()=>{capStop(true);i++;show()};$('#pv',el).onclick=()=>{capStop(true);i--;show()};
  function startT(){clearInterval(iv);let left=dur;const arc=$('#arc',el),tv=$('#tv',el);arc.style.transition='stroke-dashoffset 1s linear';iv=setInterval(()=>{left--;if(!tv.isConnected){clearInterval(iv);return}tv.textContent=left;arc.style.strokeDashoffset=R*(1-left/dur);if(left<=5&&left>0)SFX.tick();if(left<=0){clearInterval(iv);tv.textContent='✓';play('timeup');capStop()}},1000)}
  setTimeout(()=>{const n=NAV;if(n===NAV)play(it.clip)},350)};
 if(intro){el.innerHTML=`<div class="card pad" style="text-align:center"><div class="hd" style="font-size:26px">Ready?</div><p>Listen to Mr. Mohammed, then answer each question.</p><div class="row" style="justify-content:center"><button class="play" data-act="say" data-id="${intro}">${ICON.play}</button><button class="btn" id="st">Start ${ICON.next}</button></div></div>`;$('#st',el).onclick=show;play(intro)}else show()}
