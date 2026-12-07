/* ================= v2 building blocks: hosts, steps, writing coach ================= */
const SKILL={LISTEN:'#2E86FF',SPEAK:'#FF5A5F',WRITE:'#7C5CFF',LEARN:'#0FB5A6',THINK:'#0FB5A6',CHALLENGE:'#E0A100',REVIEW:'#E0A100'};
const SKI={ear:ICON.ear,mic:ICON.mic,pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
 bulb:ICON.bulb,grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9.5h18M3 14.5h18M9 4v16M15 4v16"/></svg>',
 blocks:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="12" width="8" height="8" rx="1.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><rect x="8" y="3" width="8" height="8" rx="1.5"/></svg>',
 trophy:SIC.m7,clock:ICON.clock,dice:ICON.dice};
/* illustrated hosts (Zoe = A, Kai = B) */
function hostSVG(r){if(r==='A')return `<svg class="hostsvg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#FFE1E2"/><path d="M14 34c0-14 8-22 18-22s18 8 18 22c0 6-2 12-4 16H18c-2-4-4-10-4-16z" fill="#3B2316"/><circle cx="32" cy="35" r="14" fill="#F2C29B"/><path d="M18 30c2-10 10-14 18-12 6 1 10 6 10 12-6-5-14-7-28 0z" fill="#3B2316"/><circle cx="44" cy="15" r="6" fill="#3B2316"/><circle cx="27" cy="35" r="1.8" fill="#1E2A5A"/><circle cx="37" cy="35" r="1.8" fill="#1E2A5A"/><ellipse class="mouth" cx="32" cy="42" rx="3.6" ry="2" fill="#C2410C"/><circle cx="23.5" cy="39" r="2" fill="#FF8A8E" opacity=".5"/><circle cx="40.5" cy="39" r="2" fill="#FF8A8E" opacity=".5"/><path d="M18 58c3-7 8-9 14-9s11 2 14 9" fill="#FF5A5F"/></svg>`;
 return `<svg class="hostsvg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#E9E3FF"/><circle cx="32" cy="35" r="14" fill="#C98A5E"/><path d="M17 31c0-9 7-15 15-15s15 6 15 14c-6-3-11-3-15-7-4 4-9 6-15 8z" fill="#1B1B2F"/><path d="M15 26c4-9 12-12 17-12 8 0 14 4 17 11l-3 2c-4-6-9-8-14-8s-10 2-14 8z" fill="#7C5CFF"/><rect x="13" y="25" width="38" height="4" rx="2" fill="#5a3fd6"/><circle cx="27" cy="35" r="1.8" fill="#1E2A5A"/><circle cx="37" cy="35" r="1.8" fill="#1E2A5A"/><path class="mouth" d="M27.5 41.5q4.5 4 9 0" stroke="#5a2a1a" stroke-width="2.2" fill="#fff" stroke-linecap="round"/><path d="M18 58c3-7 8-9 14-9s11 2 14 9" fill="#7C5CFF"/></svg>`}
/* replace letter avatars in the host dialogue with the illustrated hosts */
const _dialHTML=dialHTML;dialHTML=function(id){return _dialHTML(id).replace(/<span class="hav (A|B)">.<\/span>/g,(m,r)=>`<span class="hav ${r}">${hostSVG(r)}</span>`)};
/* ---------- step path ---------- */
const SI={};
function stepDone(id,i){const p=S.prog[id];p.sd=p.sd||{};if(!p.sd[i]){p.sd[i]=1;save();const b=$(`.stp[data-i="${i}"]`);b&&b.classList.add('done');SFX.lit()}}
function stepBar(id){const st=D.STEPS[id],cur=SI[id]||0,sd=(S.prog[id].sd)||{};
 return `<div class="steps" style="--n:${st.length}">${st.map(([ic,lab,sk],i)=>`<button class="stp ${i===cur?'on':''} ${sd[i]?'done':''}" style="--k:${SKILL[sk.split(' ')[0]]}" data-act="step" data-id="${id}" data-i="${i}"><span class="sn">${sd[i]&&i!==cur?'✓':i+1}</span><span class="sic">${SKI[ic]}</span><b>${esc(lab)}</b><small>${esc(sk)}</small></button>`).join('')}</div>`}
function hostLine(id,i){const L=(D.SP[id]||[])[i];if(!L)return'';const [r,t]=L;return `<div class="hostline"><span class="hav ${r}">${hostSVG(r)}</span><div class="hbub"><b>${D.HOSTS[r]}</b> ${esc(t)}</div><button class="play sm" data-act="say" data-id="sp_${id}_${i}">${ICON.play}</button></div>`}
function nextBtn(id,label){const st=D.STEPS[id],i=SI[id]||0;if(i+1>=st.length)return `<div class="row center nextrow">${label||''}<button class="btn sun" data-act="home">${ICON.home} Back to all stops</button></div>`;
 return `<div class="row center nextrow">${label||''}<button class="btn grad" data-act="step" data-id="${id}" data-i="${i+1}">Next step: ${esc(st[i+1][1])} ${ICON.next}</button></div>`}
function stopShell(id,title,mission,ar){const m=MIS.find(x=>x[0]===id);const st=D.STEPS[id];
 return `<div class="sbanner" style="--c:${m[1]}"><button class="btn sm glass" data-act="home">${ICON.back} Stops</button><div class="sbi">${SIC[id]}</div><div class="sbt"><div class="sbn">STOP ${MIS.indexOf(m)+1} · ${st.map(s=>s[2].split(' ')[0]).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')}</div><h2>${esc(title)}</h2><p>${esc(mission)}</p>${ar?`<div class="ar" style="color:#e9ddff">${ar}</div>`:''}</div>${starHTML(misStars(id))}</div>
 ${stepBar(id)}${dialHTML(id)}<div id="sbody"></div>`}
function goStep(id,i,silent){stopAudio();capStop(true);SI[id]=i;const bar=$('.steps');if(bar)bar.outerHTML=stepBar(id);const n=++NAV;clearAllTimers();
 const b=$('#sbody');if(!b)return;b.innerHTML='';(STEPR[id][i])(b);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
 if(!silent){S.heard=S.heard||{};const k='sp_'+id+'_'+i;if(!S.heard[k]&&dur(k)){S.heard[k]=1;save();later(()=>{if(n===NAV&&!curRes)play(k)},350)}
  const bb=$('.steps');bb&&window.scrollTo({top:bb.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'})}}
const STEPR={};
/* ---------- writing coach ---------- */
const WT={};
const PEN=SKI.pen;
function writeHTML(key,o={}){WT[key]=o;const box=o.free?`<textarea class="wtx" data-wk="${key}" rows="${o.rows||5}" placeholder="${esc(o.ph||'Write here…')}" spellcheck="false"></textarea>`:`<input class="wtx" data-wk="${key}" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(o.ph||'Type exactly what you hear…')}">`;
 return `<div class="wbox ${o.free?'free':''}" data-wk="${key}"><div class="wlab">${PEN}<b>${esc(o.label||(o.free?'Write':'Write it'))}</b>${o.audio?`<button class="play sm" data-act="say" data-id="${o.audio}" title="Listen again">${ICON.play}</button>`:''}<span class="wcount"></span></div>${box}<div class="wlive"></div>
 <div class="row"><button class="btn sm vio" data-act="wcheck" data-k="${key}">${ICON.ok} Check</button>${o.free?'':`<button class="btn sm sec" data-act="whint" data-k="${key}">💡 Next word</button><button class="btn sm sec" data-act="wshow" data-k="${key}">Show answer</button>`}</div><div class="wfb"></div></div>`}
function wtok(t){return TZ.expand(norm(t)).map(w=>NUM[w]||w)}
function lcsMatch(T,U){const m=T.length,n=U.length,dp=Array.from({length:m+1},()=>new Int16Array(n+1));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=T[i]===U[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
 const mt=new Array(m).fill(-1),mu=new Array(n).fill(-1);let i=0,j=0;while(i<m&&j<n){if(T[i]===U[j]){mt[i]=j;mu[j]=i;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}return{mt,mu}}
function bestTarget(o,typed){const L=[].concat(o.target,o.alts||[]).filter(Boolean),U=wtok(typed);let best=null;for(const t of L){const T=wtok(t),m=lcsMatch(T,U),sc=m.mt.filter(x=>x>=0).length/T.length-0.01*m.mu.filter(x=>x<0).length;if(!best||sc>best.sc)best={t,T,U,m,sc}}return best}
function wLive(el){const key=el.dataset.wk,o=WT[key];if(!o)return;const box=el.closest('.wbox'),live=$('.wlive',box),cnt=$('.wcount',box),v=el.value;
 if(o.free){const n=(v.match(/[A-Za-z']+/g)||[]).length;cnt.textContent=n+(o.minWords?' / '+o.minWords:'')+' words';cnt.classList.toggle('ok',!!o.minWords&&n>=o.minWords);
  const tz=TZ.names(TZ.detect(v)),need=o.tense?[].concat(o.tense):[];const k=tz.join();if(box._k!==k){const nw=tz.filter(z=>!(box._k||'').split(',').includes(z));box._k=k;
   live.innerHTML=(need.length?`<div class="row">${need.map(c=>tp(c,tz.includes(c)?'lit':'miss')).join('')}</div>`:'')+(tz.filter(c=>!need.includes(c)).length?`<div class="row" style="margin-top:4px"><small style="color:var(--muted);font-weight:700">Also used:</small>${tz.filter(c=>!need.includes(c)).map(c=>tp(c,'lit')).join('')}</div>`:'');if(nw.length)SFX.lit();o.onLive&&o.onLive(tz)}return}
 const b=bestTarget(o,v);if(!b){live.innerHTML='';return}const raw=v.trim().split(/\s+/).filter(Boolean);let k=0;const ends=/\s$/.test(v);
 live.innerHTML=`<div class="wwords">${raw.map((w,i)=>{const n=wtok(w).length;let ok=true;for(let x=0;x<n;x++){if(b.m.mu[k+x]<0)ok=false}k+=n;const last=i===raw.length-1&&!ends;return `<span class="${ok?'g':last?'p':'r'}">${esc(w)}</span>`}).join(' ')}</div><div class="wprog"><i style="width:${Math.round(b.m.mt.filter(x=>x>=0).length/b.T.length*100)}%"></i></div>`;
 cnt.textContent=b.m.mt.filter(x=>x>=0).length+' / '+b.T.length+' words'}
function wCheck(key){const o=WT[key],box=$(`.wbox[data-wk="${key}"]`);if(!o||!box)return;const v=$('.wtx',box).value.trim(),fb=$('.wfb',box);if(!v){toast('Write something first ✍️');return}
 if(o.free){const words=(v.match(/[A-Za-z']+/g)||[]).length,tz=TZ.detect(v),names=TZ.names(tz),need=[].concat(o.tense||[]),hit=need.filter(c=>names.includes(c)),g=grammar(v);
  const sc=Math.round(((need.length?hit.length/need.length:1)*50)+Math.min(1,words/(o.minWords||40))*30+Math.max(0,20-g.length*7));
  fb.innerHTML=`<div class="fb pop"><div class="fbtop"><div class="ring" style="--p:${sc};--rc:${sc>=85?'var(--ok)':sc>=60?'var(--sun)':'var(--bad)'}"><b>${sc}</b></div><div style="flex:1"><div style="font-weight:800;font-size:16px">${sc>=85?'Excellent writing!':sc>=65?'Good writing!':'Keep building it!'}</div>${starHTML(starsOf(sc))}</div></div>
  <div class="fbrows"><div class="fbr"><h4>Tenses</h4><div class="v">${need.length?hit.length+' / '+need.length:names.length}</div>${need.length?(need.filter(c=>!hit.includes(c)).length?'Missing: '+need.filter(c=>!hit.includes(c)).map(TN).join(', '):'All targets used'):'different tenses used'}</div><div class="fbr"><h4>Length</h4><div class="v">${words}</div>${o.minWords?(words>=o.minWords?'Great length':'Aim for '+o.minWords+'+ words'):'words'}</div><div class="fbr"><h4>Grammar</h4><div class="v">${g.length?g.length+' to fix':'✓'}</div>${g.length?'See below':'No common errors found'}</div></div>
  ${g.map(x=>`<div class="gfix"><s>${esc(x.bad)}</s> → <b>${esc(x.fix)}</b> <small>${esc(x.note)}</small></div>`).join('')}<div class="said">${hlTense(v)}</div>${need.filter(c=>!hit.includes(c)).length?`<div class="tip">💡 Add a ${need.filter(c=>!hit.includes(c)).map(c=>TN(c)+' ('+D.T[c][2]+')').join(' and a ')}.</div>`:''}</div>`;
  sc>=65?SFX.ok():SFX.tap();if(sc>=85)play('wok'+Math.floor(Math.random()*2));o.done&&o.done({sc,hit,words,names});return}
 const b=bestTarget(o,v),T=b.T,U=b.U,mt=b.m.mt,mu=b.m.mu;const miss=T.filter((w,i)=>mt[i]<0),extra=U.filter((w,j)=>mu[j]<0);
 const perfect=!miss.length&&!extra.length;const tzOk=!o.tense||[].concat(o.tense).some(c=>TZ.names(TZ.detect(v)).includes(c));
 const spell=extra.map(w=>{const c=miss.find(t=>lev(t,w)<=2&&t[0]===w[0]);return c?[w,c]:null}).filter(Boolean);
 const ok=perfect&&tzOk;
 fb.innerHTML=`<div class="fb pop"><div class="verdict ${ok?'ok':'no'}">${ok?ICON.ok:ICON.no}<span>${ok?'Perfect! Every word is right.':miss.length+extra.length<=2&&tzOk?'So close! Fix the red part.':'Not yet. Compare with the model.'}</span></div>
 <div class="said"><b>Model:</b> ${T.map((w,i)=>`<span class="w ${mt[i]>=0?'ok':'no'}">${esc(w==='i'?'I':w)}</span>`).join(' ')}</div>
 ${extra.length?`<div class="said"><b>Extra or wrong:</b> ${extra.map(w=>`<span class="w no">${esc(w)}</span>`).join(' ')}</div>`:''}
 ${spell.length?`<div class="tip">✏️ Spelling: ${spell.map(([a,c])=>`<s>${esc(a)}</s> → <b>${esc(c)}</b>`).join(' · ')}</div>`:''}
 ${!tzOk?`<div class="tip">⏳ Use the ${[].concat(o.tense).map(TN).join(' / ')}: ${esc(D.T[[].concat(o.tense)[0]][2])}</div>`:''}</div>`;
 if(ok){SFX.ok();play('wok'+Math.floor(Math.random()*2));box.classList.add('solved')}else{SFX.no();box.classList.add('shake');setTimeout(()=>box.classList.remove('shake'),400);if(miss.length+extra.length<=2)play('wno0')}
 o.done&&o.done(ok,{miss,extra})}
function wHint(key){const o=WT[key],box=$(`.wbox[data-wk="${key}"]`);const inp=$('.wtx',box);const b=bestTarget(o,inp.value);const i=b.m.mt.findIndex(x=>x<0);if(i<0){toast('All words are there. Check spelling and order.');return}
 const words=o.target.replace(/[.?!]$/,'').split(/\s+/);let k=0,cut=0;for(let x=0;x<words.length;x++){k+=wtok(words[x]).length;if(k>i){cut=x;break}}inp.value=words.slice(0,cut+1).join(' ')+' ';inp.focus();wLive(inp);o.hinted=true}
function wShow(key){const o=WT[key],box=$(`.wbox[data-wk="${key}"]`);const inp=$('.wtx',box);inp.value=o.target;wLive(inp);o.shown=true;$('.wfb',box).innerHTML=`<div class="tip">Answer shown (no points). Read it, then try the next one.</div>`}
document.addEventListener('input',e=>{const el=e.target;if(el.classList&&el.classList.contains('wtx'))wLive(el)});
document.addEventListener('keydown',e=>{const el=e.target;if(el.classList&&el.classList.contains('wtx')&&e.key==='Enter'&&el.tagName==='INPUT'){e.preventDefault();wCheck(el.dataset.wk)}});
/* simple 30-second think timer */
function thinkHTML(secs){return `<div class="think"><div class="cring" id="thk" style="--p:100;--c:var(--pres)"><b id="thkt">${secs}</b></div><button class="btn sm teal" data-act="think" data-v="${secs}">${ICON.clock} Start ${secs}s thinking time</button></div>`}
function thinkRun(secs){const t0=Date.now(),T=secs*1000;SFX.beep();const iv=every(()=>{const left=Math.max(0,T-(Date.now()-t0));const r=$('#thk'),t=$('#thkt');if(r)r.style.setProperty('--p',left/T*100);if(t)t.textContent=Math.ceil(left/1000);if(left<=0){clearInterval(iv);SFX.go();toast('Time! Now speak.')}},200)}
