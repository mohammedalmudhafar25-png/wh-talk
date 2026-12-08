const LS='myalm_l4_james_v1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ICON={
play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/></svg>',
redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>',
tape:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="13" rx="2"/><circle cx="8" cy="12.5" r="2.5"/><circle cx="16" cy="12.5" r="2.5"/><path d="M8 15h8"/></svg>',
ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5.5S14 18 12 19.5 7 20 7 17"/><path d="M10 10a2 2 0 1 1 4 0c0 1.5-2 2-2 3.5"/></svg>',
ghost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 21V10a7 7 0 0 1 14 0v11l-2.5-2-2.3 2-2.2-2-2.2 2-2.3-2z"/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/></svg>',
bee:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="14" rx="5" ry="6"/><path d="M7.5 12h9M7.5 16h9"/><path d="M10 8C7 4 3 6 5 9M14 8c3-4 7-2 5 1"/></svg>',
next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>',
aa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18L8 6l5 12M5 14h6"/><path d="M15 9h6M18 6v3M16 18c3-1 5-4 5-9"/></svg>',
vol:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/></svg>',
team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 15c3-1 7 0 7 5"/></svg>'};
/* ---------- state ---------- */
const DEF={acc:'US',rate:.82,vol:.9,ar:true,sfx:true,prog:{a1:{},a2:{},a3:{},a4:{},a5:{},a6:{},a7:{},a8:{},a9:{}}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(LS)||'{}'));S.prog=Object.assign({},JSON.parse(JSON.stringify(DEF.prog)),S.prog||{})}catch(e){S=JSON.parse(JSON.stringify(DEF))}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2400)}
const rate=()=>S.rate||.88;const pace=()=>1/rate();
/* ---------- audio ---------- */
const AU=new Audio();AU.preload='auto';const AU2=new Audio();let curRes=null,curBtn=null,NAV=0;
const aKey=id=>AUD[id+'_'+S.acc]?id+'_'+S.acc:(AUD[id]?id:null);
const dur=id=>DUR[id+'_'+S.acc]||DUR[id]||0;
function resetBtn(){if(curBtn){curBtn.classList.remove('on');curBtn.innerHTML=curBtn.dataset.ic?ICON[curBtn.dataset.ic]:ICON.play;curBtn=null}}
function stopAudio(){if(curRes){const r=curRes;curRes=null;r(false)}try{AU.pause()}catch(e){}try{AU2.pause()}catch(e){}resetBtn()}
function playSrc(src,btn,r){return new Promise(res=>{stopAudio();if(!src){res(true);return}curRes=res;AU.src=src;AU.defaultPlaybackRate=AU.playbackRate=r||1;AU.preservesPitch=AU.webkitPreservesPitch=true;AU.volume=S.vol;
 if(btn){curBtn=btn;btn.classList.add('on');btn.innerHTML=ICON.stop}
 const fin=()=>{if(curRes===res){curRes=null;resetBtn();res(true)}};AU.onended=fin;AU.onerror=fin;AU.onloadedmetadata=()=>{AU.playbackRate=r||1};const p=AU.play();if(p&&p.catch)p.catch(fin)})}
function play(id,btn){const k=aKey(id);return playSrc(k?AUD[k]:null,btn,rate())}
async function playSeq(ids,each){const n=NAV;for(let i=0;i<ids.length;i++){if(n!==NAV)return false;each&&each(i);const ok=await play(ids[i]);if(!ok||n!==NAV){each&&each(-1);return false}await sleep(200*pace())}each&&each(-1);return true}
function playBlob(blob,btn){if(!blob)return Promise.resolve(true);const u=URL.createObjectURL(blob);return playSrc(u,btn,1)}
function toggleBtnPlay(btn,id){if(btn.classList.contains('on')){stopAudio();return}play(id,btn)}
/* ---------- sfx ---------- */
let AC=null;function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type='sine',v=.12,w=0,f2){if(!S.sfx)return;const a=ac();if(!a)return;const t=a.currentTime+w,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*S.vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d=.12,v=.25,w=0,fq=900){if(!S.sfx)return;const a=ac();if(!a)return;const n=a.createBuffer(1,Math.floor(a.sampleRate*d),a.sampleRate),c=n.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,3);const s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fq;s.buffer=n;g.gain.value=v*S.vol;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+w)}
const SFX={tap(){tone(660,.05,'triangle',.05)},ok(){[523,659,784].forEach((f,i)=>tone(f,.22,'sine',.13,i*.08))},no(){tone(240,.22,'square',.05,0,160);tone(180,.28,'square',.04,.1,120)},
win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.11,i*.11))},flip(){noise(.06,.15);tone(1200,.04,'sine',.03,0,600)},
rec(){tone(880,.08,'sine',.08);tone(1320,.08,'sine',.06,.08)},end(){tone(1320,.08,'sine',.06);tone(880,.1,'sine',.06,.08)},
honey(){[392,523,659,784].forEach((f,i)=>tone(f,.35,'sine',.09,i*.06,f*1.01))},buzz(){tone(220,.4,'sawtooth',.03,0,260);tone(230,.4,'sawtooth',.02,.05,250)},
tick(){tone(1500,.02,'square',.03)},bell(){[880,1320,1760].forEach((f,i)=>tone(f,2.2-i*.5,'sine',.08-i*.02))},clap(){noise(.08,.5,0,2500)},
whoosh(){noise(.4,.2,0,600)},beep(){tone(1000,.12,'sine',.1)},go(){tone(1500,.2,'sine',.12)}};
document.addEventListener('pointerdown',()=>{ac();[AU,AU2].forEach(A=>{if(A.__u)return;A.__u=1;try{const u=AUD['ok0_US']||'';A.muted=true;A.src=u;const p=A.play();const done=()=>{if(A.src===u&&!curRes){try{A.pause()}catch(e){}}A.muted=false};p&&p.then?p.then(done).catch(done):done()}catch(e){A.muted=false}})},{once:true,capture:true});
/* ---------- recordings (IndexedDB) ---------- */
let DB=null,DBOK=null;const MEMREC=[];function db(){return new Promise(r=>{if(DB)return r(DB);if(DBOK===false)return r(null);try{const q=indexedDB.open('myalm_l4_recs',2);q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains('recs'))d.createObjectStore('recs',{keyPath:'key'})};q.onsuccess=()=>{DB=q.result;DBOK=true;r(DB)};q.onerror=()=>{DBOK=false;r(null)};q.onblocked=()=>{DBOK=false;r(null)}}catch(e){DBOK=false;r(null)}})}
const RECMAX=6;
async function recPut(task,label,blob){if(!blob||blob.size<600)return false;const ts=Date.now(),rec={key:task+'@'+ts,task,label,blob,ts};const d=await db();
 if(!d){MEMREC.push(rec);const mine=MEMREC.filter(x=>x.task===task);if(mine.length>RECMAX)MEMREC.splice(MEMREC.indexOf(mine[0]),1);recBadge();return true}
 return new Promise(res=>{try{const tx=d.transaction('recs','readwrite'),os=tx.objectStore('recs');os.put(rec);tx.oncomplete=async()=>{const all=(await recAll()).filter(x=>x.task===task).sort((a,b)=>a.ts-b.ts);for(const x of all.slice(0,Math.max(0,all.length-RECMAX)))await recDel(x.key);recBadge();res(true)};tx.onerror=tx.onabort=()=>{MEMREC.push(rec);recBadge();res(true)}}catch(err){MEMREC.push(rec);recBadge();res(true)}})}
async function recAll(){const d=await db();let L=[];if(d){L=await new Promise(r=>{try{const q=d.transaction('recs').objectStore('recs').getAll();q.onsuccess=()=>r(q.result);q.onerror=()=>r([])}catch(e){r([])}})}
 L=L.concat(MEMREC);L.forEach(x=>{if(!x.task)x.task=x.key.split('@')[0]});return L.sort((a,b)=>b.ts-a.ts)}
async function recDel(key){const m=MEMREC.findIndex(x=>x.key===key);if(m>=0){MEMREC.splice(m,1);return}const d=await db();if(d)await new Promise(r=>{try{const tx=d.transaction('recs','readwrite');tx.objectStore('recs').delete(key);tx.oncomplete=tx.onerror=()=>r()}catch(e){r()}})}
async function recBadge(){const n=(await recAll()).length;$$('[data-act=recs]').forEach(b=>{let s=b.querySelector('.rbadge');if(!s){s=document.createElement('i');s.className='rbadge';b.appendChild(s)}s.textContent=n;s.style.display=n?'':'none'})}
const CAPS={};
/* ---------- speech capture ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let micMode='both',CAP=null,srWarned=false;
async function capStart({free=false,maxMs=20000,onLevel,onText,autoStop=true,noSR=false,forceRec=false,saveKey=null,saveLabel=''}={}){
 if(!noSR)stopAudio();await capStop(true);$$('.mic.rec,.recb.rec').forEach(b=>{if(saveKey&&b.dataset.k===saveKey)return;b.classList.remove('rec');if(b.classList.contains('mic'))b.innerHTML=ICON.mic;const bx=b.closest('[data-mk]');if(bx){const m=$('.meter',bx);m&&m.classList.add('hidden');const l=$('.live',bx);if(l)l.textContent=''}});
 const c={finals:[],interim:'',frames:[],t0:performance.now(),stopped:false,free,heard:false,saveKey,saveLabel};CAP=c;
 if(SRC&&micMode!=='rec'&&!noSR){try{const r=new SRC();r.lang=S.acc==='UK'?'en-GB':'en-US';r.interimResults=true;r.maxAlternatives=3;r.continuous=!!free;
  r.onresult=e=>{let it='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){c.finals.push(x[0].transcript);c.alts=(c.alts||[]).concat([[...x].map(a=>a.transcript)])}else it+=x[0].transcript}c.interim=it;c.lastRes=performance.now();onText&&onText((c.finals.join(' ')+' '+it).trim())};
  r.onerror=e=>{c.srErr=e.error};
  r.onend=()=>{if(!c.stopped&&free&&!c.srErr){try{r.start();return}catch(e){}}c.srEnded=true;if(!c.stopped&&!free&&autoStop&&c.finals.length)setTimeout(()=>capStop(),250)};
  r.start();c.r=r}catch(e){c.srErr='start'}}else c.srErr=SRC?'off':'none';
 if(micMode!=='sr'||noSR||forceRec){try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});if(c.stopped){st.getTracks().forEach(t=>t.stop());return c}c.st=st;
  const mt=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
  if(window.MediaRecorder){const mr=new MediaRecorder(st,mt?{mimeType:mt}:undefined);c.chunks=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)c.chunks.push(e.data)};mr.start(250);c.mr=mr;c.mime=mr.mimeType||mt||'audio/webm'}
  const a=ac();if(a){const src=a.createMediaStreamSource(st),an=a.createAnalyser();an.fftSize=512;src.connect(an);c.src=src;const buf=new Uint8Array(an.fftSize);let sil=0;
   c.iv=setInterval(()=>{an.getByteTimeDomainData(buf);let s=0;for(const x of buf){const v=(x-128)/128;s+=v*v}const rms=Math.sqrt(s/buf.length);c.frames.push(rms);onLevel&&onLevel(rms);
    if(rms>.04){c.heard=true;sil=0}else sil++;
    if(!free&&autoStop&&c.heard&&sil*50>1600)capStop()},50)}}catch(e){c.recErr=e.name||'err'}}
 if(c.recErr&&(c.srErr||!c.r)){c.fail=true}
 c.to=setTimeout(()=>capStop(),maxMs);return c}
function capStop(silent){const c=CAP;if(!c)return Promise.resolve(null);if(c.done)return c.done;c.stopped=true;clearTimeout(c.to);clearInterval(c.iv);
 c.done=(async()=>{let blob=null;if(c.mr&&c.mr.state!=='inactive'){await new Promise(r=>{c.mr.onstop=r;try{c.mr.stop()}catch(e){r()}setTimeout(r,1500)})}if(c.chunks&&c.chunks.length)blob=new Blob(c.chunks,{type:c.mime});
  if(c.st)c.st.getTracks().forEach(t=>t.stop());try{c.src&&c.src.disconnect()}catch(e){}
  if(c.r){try{c.r.stop()}catch(e){}const t=performance.now();while(!c.srEnded&&performance.now()-t<1600)await sleep(80)}
  if(c.r&&c.srErr==='audio-capture'&&blob&&!c.finals.length){micMode='sr';if(!srWarned){srWarned=true;toast('This phone can\'t record and check at once. 🎤 checks your words · ⏺ saves your voice.')}}
  c.text=(c.finals.join(' ')+' '+(c.interim||'')).replace(/\s+/g,' ').trim();c.blob=blob;if(blob&&c.saveKey&&!c.saved){c.saved=true;CAPS[c.saveKey]=blob;recPut(c.saveKey,c.saveLabel||c.saveKey,blob)}c.elapsed=(performance.now()-c.t0)/1000;if(CAP===c)CAP=null;c.onfinish&&!silent&&c.onfinish(c);return c})();return c.done}
function analyze(c){const r={elapsed:c.elapsed};const f=c.frames;
 if(f.length>8){const s=[...f].sort((a,b)=>a-b),fl=s[Math.floor(s.length*.15)],pk=s[Math.floor(s.length*.95)],th=Math.max(fl+(pk-fl)*.22,.02);const v=f.map(x=>x>th),a=v.indexOf(true),b=v.lastIndexOf(true);
  if(a<0||pk<.03)r.silent=true;else{let p=0,run=0,vo=0;for(let i=a;i<=b;i++){if(v[i]){vo++;if(run*.05>=.7)p++;run=0}else run++}r.span=Math.max(.3,(b-a+1)*.05);r.voiced=vo*.05;r.pauses=p}}
 else if(c.text){r.span=Math.max(.5,((c.lastRes||performance.now())-c.t0)/1000-.4)}
 return r}
/* ---------- text tools ---------- */
const NUM={'2':'two','20':'twenty','30':'thirty','4':'four','6':'six','50':'fifty','1':'one','3':'three','10':'ten'};
const SYN=[['two','to','too'],['four','for'],['coworkers','co-workers','coworker'],['treadmill','tread','mill'],['six','6'],['thirty','30'],['ok','okay'],['organized','organised'],['organize','organise'],['i','i\'m'],['james','jame','jams'],['sami','sammy','sam'],['ahmad','ahmed'],['cafe','café'],['weights','wait','waits'],['recipes','recipe']];
function norm(t){return String(t).toLowerCase().replace(/[’‘`]/g,"'").replace(/[–—-]/g,' ').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim()}
function toks(t){return norm(t).split(' ').filter(Boolean).map(w=>NUM[w]||w.replace(/'s$/,'').replace(/^'+|'+$/g,'')).join(' ').split(' ').filter(Boolean)}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function wm(a,b){if(a===b)return true;for(const g of SYN)if(g.includes(a)&&g.includes(b))return true;const M=Math.max(a.length,b.length);if(M>=5&&Math.min(a.length,b.length)>=4)return lev(a,b)<=(M>=8?2:1);return false}
function align(target,said){const T=toks(target),A=toks(said),m=T.length,n=A.length;const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=wm(T[i],A[j])?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
 const ok=new Array(m).fill(false);let i=0,j=0;while(i<m&&j<n){if(wm(T[i],A[j])){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}return{T,ok,score:m?ok.filter(Boolean).length/m:0}}
function hasWord(said,w){const A=toks(said),W=toks(w);if(W.length===1)return A.some(y=>wm(W[0],y));for(let i=0;i<=A.length-W.length;i++){if(W.every((x,j)=>wm(x,A[i+j])))return true}return false}
const GR=[
 [/\b(he|she|it|everyone|nobody|my brother|my sister|my friend)\s+(think|want|love|say|know|like|need|work|feel|relax|sleep|go|do)\b(?!s)/,(m)=>m[0].replace(/(\w+)$/,w=>w+(w==='go'||w==='do'?'es':'s')),'After he/she/it, the present verb needs -s.'],
 [/\b(he|she|it)\s+don'?t\b/,(m)=>m[1]+" doesn't",'Use "doesn\'t" with he/she/it.'],
 [/\bi\s+(is|are)\b/,()=>'I am','With "I", use "am".'],
 [/\bi am (agree|disagree|believe|think|know|like|love|want|feel)\b/,(m)=>'I '+m[1],'Don\'t add "am" before a verb: say "I agree".'],
 [/\bmore (better|worse|bigger|easier|lazier|busier|calmer)\b/,(m)=>m[1],'"Better/busier" already means "more".'],
 [/\bdiscuss about\b/,()=>'discuss','We say "discuss something", without "about".'],
 [/\bpeople (is|was|has)\b/,(m)=>'people '+({is:'are',was:'were',has:'have'})[m[1]],'"People" is plural.'],
 [/\ba (a|e|i|o)(?!ne\b|uro|ni\b|nce\b)\w+/,(m)=>'an '+m[0].slice(2),'Use "an" before a vowel sound.'],
 [/\bbecause of (he|she|it|i|we|they)\b/,(m)=>'because '+m[1],'"Because" + sentence; "because of" + noun.'],
 [/\bi very (like|love|enjoy)\b/,(m)=>'I really '+m[1],'Say "I really like…" (not "I very like").'],
 [/\bmake (a )?relax\b/,()=>'relax','Say "relax", not "make relax".'],
 [/\b(we|they|you) was\b/,(m)=>m[1]+' were','Use "were" with we/they/you.'],
 [/\bit make(s)? me (to )?(feel|think)\b/,(m)=>'it makes me '+m[3],'"make + person + verb": it makes me feel (no "to").'],
 [/\bboring\b(?= (because|when))/,()=>'bored','A person feels "bored"; a thing is "boring".'],
 [/\b(\w+) \1\b/,(m)=>m[1],'Repeated word: keep going smoothly.']];
function grammar(t){const s=' '+norm(t)+' ',out=[];for(const [re,fix,note] of GR){const m=s.match(re);if(m&&!(m[0]==='that that'||m[0]==='had had'))out.push({bad:m[0].trim(),fix:fix(m),note})}return out.slice(0,3)}
const FILL=['um','uh','erm','er','ah','hmm','mm'];
function evaluate(c,o){const a=analyze(c),R={a,text:c.text,parts:[],tips:[]};const words=toks(c.text);R.nw=words.length;
 const noSR=!c.text;R.noSR=noSR;
 if(a.silent&&!c.text){R.silent=true;return R}
 if(o.target&&!noSR){let al=align(o.target,c.text);for(const alt of (c.alts||[]).slice(0,1)){const x=align(o.target,alt.slice(1).join(' ')||'');if(x.score>al.score)al=x}R.al=al;const sc=Math.round(al.score*100);R.parts.push(['Pronunciation',sc,sc>=85?'Clear and accurate':sc>=60?'Mostly clear':'Several words unclear']);
  if(sc<85){const miss=al.T.filter((w,i)=>!al.ok[i]);if(miss.length)R.tips.push('Practise these words slowly: '+[...new Set(miss)].slice(0,4).join(', ')+'.')}}
 let fl=null;if(a.span){const nw=o.target&&noSR?toks(o.target).length:words.length;const wpm=nw?Math.round(nw/(a.span/60)):0;R.wpm=wpm;R.pauses=a.pauses||0;
  const md0=o.modelId?dur(o.modelId):0;
  if(md0){const md=md0-.25,ratio=a.span/md;R.ratio=ratio;fl=ratio<.65?55:ratio<=1.6?95:ratio<=2.2?72:50;R.paceTxt=ratio<.65?'Too fast':ratio<=1.15?'Native pace':ratio<=1.6?'Good, steady pace':ratio<=2.2?'A bit slow':'Very slow'}
  else{fl=wpm<60?50:wpm<90?72:wpm<=175?95:75;R.paceTxt=wpm<60?'Very slow':wpm<90?'A bit slow':wpm<=175?'Natural pace':'Very fast'}
  const per=(R.pauses)/(Math.max(nw,1)/8);if(per>1.5)fl-=25;else if(per>.75)fl-=12;
  const fills=words.filter(w=>FILL.includes(w)).length;R.fills=fills;if(fills>1)fl-=8*Math.min(fills,4);fl=Math.max(20,Math.min(100,fl));R.parts.push(['Fluency',fl,R.paceTxt]);
  if(R.pauses>1)R.tips.push('Join your words into longer chunks: you paused '+R.pauses+' times.');}
 if(!noSR&&(o.free||o.expect)){if(o.free){const g=grammar(c.text);R.gram=g;const gs=Math.max(40,100-g.length*20);R.parts.push(['Grammar',gs,g.length?g.length+' thing'+(g.length>1?'s':'')+' to fix':'No common errors found'])}
  if(o.expect){R.exp=o.expect.map(([lab,ws])=>[lab,ws.some(w=>hasWord(c.text,w))]);const hit=R.exp.filter(x=>x[1]).length,ws=Math.round(100*hit/R.exp.length);R.parts.push(['Content',ws,hit+' of '+R.exp.length+' key points']);
   const miss=R.exp.filter(x=>!x[1]).map(x=>x[0]);if(miss.length)R.tips.unshift('Add: '+miss.join(', ')+'.')}
  if(o.minWords&&words.length<o.minWords)R.tips.push('Say a bit more: aim for at least '+o.minWords+' words.')}
 if(o.lessonWords&&!noSR){const used=HIVEFORMS.filter(h=>h.f.some(f=>hasWord(c.text,f))).map(h=>h.w);R.used=used;if(!used.length)R.tips.push('Try to use a word from today, e.g. "even though", "get dressed" or "coworkers".')}
 R.score=R.parts.length?Math.round(R.parts.reduce((s,p)=>s+p[1],0)/R.parts.length):0;return R}
const starsOf=sc=>sc>=85?3:sc>=65?2:sc>=40?1:0;
function starHTML(n,max=3){let s='';for(let i=0;i<max;i++)s+=i<n?'★':'<span class="o">★</span>';return `<span class="stars">${s}</span>`}
function fbHTML(R,c){if(!R)return'';
 if(c&&c.fail)return `<div class="fb"><b>Microphone not available.</b> Allow the microphone, or open the online link in Chrome/Safari.<div class="ar">اسمح باستخدام الميكروفون، أو افتح الرابط في كروم/سفاري.</div></div>`;
 if(R.silent)return `<div class="fb"><b>I couldn't hear you.</b> Speak a little louder and closer to the phone, then try again.<div class="ar">لم أسمعك، تكلّم بصوت أعلى وأقرب إلى الهاتف.</div></div>`;
 const col=R.score>=85?'var(--ok)':R.score>=60?'var(--honey)':'var(--bad)';
 let h=`<div class="fb pop"><div class="fbtop">${R.parts.length?`<div class="ring" style="--p:${R.score};--rc:${col}"><b>${R.score}</b></div>`:''}<div style="flex:1"><div style="font-weight:800;font-size:16px">${!R.parts.length?'Recorded ✓':R.score>=85?'Excellent!':R.score>=65?'Good job!':R.score>=40?'Nice try. Keep going!':'Let\'s try that again.'}</div>${R.parts.length?starHTML(starsOf(R.score)):''}</div>${c&&c.blob?`<button class="play sm blue" data-act="myrec" data-k="${c.saveKey||''}" title="Hear yourself">${ICON.play}</button><span style="font-size:12px;font-weight:700">Hear yourself</span><button class="ib" data-act="shmy" data-k="${c.saveKey||''}" title="Download / share">${ICON.dl}</button>`:''}</div>`;
 if(c&&!c.blob&&micMode==='sr')h+=`<div class="savehint">⏺ This phone can't check and record at the same time. Tap <b>⏺ Rec</b> to save your voice too.</div>`;if(R.parts.length)h+='<div class="fbrows">'+R.parts.map(p=>`<div class="fbr"><h4>${p[0]}</h4><div class="v" style="color:${p[1]>=85?'var(--ok)':p[1]>=60?'#9a7b12':'var(--bad)'}">${p[1]}%</div>${esc(p[2])}${p[0]==='Fluency'&&R.wpm?`<br><small>${R.wpm} words/min · ${R.pauses} long pause${R.pauses===1?'':'s'}${R.fills?' · '+R.fills+' filler'+(R.fills>1?'s':''):''}</small>`:''}</div>`).join('')+'</div>';
 if(R.exp)h+=`<div style="margin-top:8px">${R.exp.map(([l,ok])=>`<span class="chip ${ok?'ok':'no'}">${ok?'✓':'✗'} ${esc(l)}</span>`).join('')}</div>`;
 if(R.used&&R.used.length)h+=`<div style="margin-top:6px"><b style="font-size:13px">Lesson words you used:</b> ${R.used.map(w=>`<span class="chip glow">🥚 ${esc(w)}</span>`).join('')}</div>`;
 if(R.gram&&R.gram.length)h+=`<div style="margin-top:8px">${R.gram.map(g=>`<div class="gfix"><s>${esc(g.bad)}</s> → <b>${esc(g.fix)}</b> <small>${esc(g.note)}</small></div>`).join('')}</div>`;
 if(R.al)h+=`<div class="said"><b>Model:</b> ${R.al.T.map((w,i)=>`<span class="w ${R.al.ok[i]?'ok':'no'}">${esc(w)}</span>`).join(' ')}</div>`;
 if(R.text)h+=`<div class="said"><b>I heard:</b> “${esc(R.text)}”</div>`;
 else if(R.noSR)h+=`<div class="said">Word checking isn't available here (it needs Chrome or Safari online). Your voice is recorded: listen and compare with the model.<div class="ar">التصحيح التلقائي يحتاج كروم أو سفاري مع إنترنت. صوتك مسجَّل: استمع وقارن بالنموذج.</div></div>`;
 if(R.tips.length)h+=`<div class="tip">💡 ${esc(R.tips[0])}</div>`;
 return h+'</div>'}
const TASKS={};let lastCap=null;
function micHTML(key,big){return `<div class="speak" data-mk="${key}"><div class="mrow"><button class="mic ${big?'big':''}" data-act="mic" data-k="${key}" aria-label="Speak and check" title="Speak and check">${ICON.mic}</button><button class="recb" data-act="reconly" data-k="${key}" title="Record my voice only"><i></i><span>Rec</span></button></div><div class="meter hidden">${'<i></i>'.repeat(12)}</div><div class="live"></div><div class="fbslot"></div></div>`}
async function micToggle(btn){const key=btn.dataset.k,t=TASKS[key];if(!t)return;const box=btn.closest('[data-mk]');
 if(btn.classList.contains('rec')){SFX.end();await capStop();return}
 $$('.mic.rec').forEach(b=>{b.classList.remove('rec');b.innerHTML=ICON.mic});$$('.meter').forEach(m=>m.classList.add('hidden'));SFX.rec();btn.classList.add('rec');btn.innerHTML=ICON.stop;const meter=$('.meter',box),live=$('.live',box),slot=$('.fbslot',box);meter.classList.remove('hidden');live.textContent=t.free?'Listening… tap ■ when you finish.':'Listening…';slot.innerHTML='';
 const bars=$$('i',meter);let tk=0;const timerEl=t.timer?$(t.timer):null;const t0=Date.now();t.onStart&&t.onStart();
 const c=await capStart({saveKey:key,saveLabel:t.label||key,free:!!t.free,maxMs:t.maxMs||(t.free?90000:20000),noSR:t.noSR,forceRec:t.forceRec,autoStop:t.autoStop!==false,onLevel:r=>{tk++;bars.forEach((b,i)=>{b.style.height=Math.max(4,Math.min(26,r*260*(0.6+((i*7+tk)%5)/6)))+'px'});if(timerEl)timerEl.textContent=fmt((Date.now()-t0)/1000)},onText:x=>{live.textContent=x;t.onText&&t.onText(x)}});
 c.onfinish=cc=>{btn.classList.remove('rec');btn.innerHTML=ICON.mic;meter.classList.add('hidden');live.textContent='';lastCap=cc;if(cc.blob)CAPS[key]=cc.blob;
  const R=t.custom?t.custom(cc):evaluate(cc,t);if(R&&cc.blob&&!t.hideFb)R.saved=true;if(!t.hideFb)slot.innerHTML=fbHTML(R,cc);if(!cc.fail&&!R.silent&&!t.hideFb){R.score>=65||!R.parts.length?SFX.ok():SFX.tap()}t.done&&t.done(R,cc)};
 if(c.fail){await capStop()}}
async function recOnly(btn){const key=btn.dataset.k,t=TASKS[key]||{};const box=btn.closest('[data-mk]');if(btn.classList.contains('rec')){SFX.end();await capStop();return}
 stopAudio();SFX.rec();btn.classList.add('rec');const meter=$('.meter',box),live=$('.live',box),slot=$('.fbslot',box);meter.classList.remove('hidden');live.textContent='Recording your voice… tap ⏺ again to stop.';slot.innerHTML='';const bars=$$('i',meter);let tk=0;t.onStart&&t.onStart();
 const c=await capStart({noSR:true,forceRec:true,free:true,maxMs:t.maxMs||120000,saveKey:key,saveLabel:t.label||key,onLevel:r=>{tk++;bars.forEach((b,i)=>{b.style.height=Math.max(4,Math.min(26,r*260*(0.6+((i*7+tk)%5)/6)))+'px'})}});
 c.onfinish=cc=>{btn.classList.remove('rec');meter.classList.add('hidden');live.textContent='';
  slot.innerHTML=cc.fail||!cc.blob?fbHTML({parts:[]},{fail:true}):`<div class="fb pop"><div class="fbtop"><div style="flex:1"><div style="font-weight:800;font-size:16px">Your voice is saved ✓</div><small>Listen, compare with the model, and try again. Every try is kept in “My voice”.</small></div><button class="play sm blue" data-act="myrec" data-k="${esc(key)}">${ICON.play}</button><button class="ib" data-act="shmy" data-k="${esc(key)}" title="Download / share">${ICON.dl}</button></div></div>`;
  if(cc.blob)SFX.ok();t.recDone&&t.recDone(cc)};
 if(c.fail)await capStop()}
async function shareBlob(blob,label){if(!blob)return;const f=new File([blob],(label||'my_recording').replace(/[^\w]+/g,'_').slice(0,50)+(blob.type.includes('mp4')?'.m4a':blob.type.includes('ogg')?'.ogg':'.webm'),{type:blob.type});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'My English recording'});return}}catch(err){if(err.name==='AbortError')return}const u=URL.createObjectURL(f),l=document.createElement('a');l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove()}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const HIVEFORMS=D.GLOSS.map(g=>({w:g[0],f:g[2]}));
/* ---------- controls ---------- */
function renderCtrl(){const c=$('#ctrl');const pr=[['.75','Slow'],['.88','Mid'],['1','Normal']];c.innerHTML=`
 <button class="ib" data-act="home" title="Home screen">${ICON.home}<span>Home</span></button>
 <div class="grp"><span class="lbl">VOICE</span>${['US','UK'].map(a=>`<button class="seg ${S.acc===a?'on':''}" data-act="acc" data-v="${a}">${a}</button>`).join('')}</div>
 <div class="grp"><span class="lbl">PACE</span>${pr.map(([v,l])=>`<button class="seg ${Math.abs(S.rate-+v)<.01?'on':''}" data-act="rate" data-v="${v}">${l}</button>`).join('')}<input type="range" min="0.6" max="1.2" step="0.02" value="${S.rate}" id="rt" aria-label="Pace"></div>
 <div class="grp" title="Volume">${ICON.vol}<input type="range" min="0" max="1" step="0.05" value="${S.vol}" id="vol" aria-label="Volume"></div>
 <div class="grp"><button class="ib ${S.ar?'on':''}" data-act="ar">${ICON.aa}<span>عربي</span></button><button class="ib ${S.sfx?'on':''}" data-act="sfx">♪<span>SFX</span></button></div>
 <div class="grp"><button class="ib ${teamOn()?'on':''}" data-act="tsetup">${ICON.team}<span>Teams</span></button><button class="ib" data-act="recs">${ICON.tape}<span>My voice</span></button><button class="ib" data-act="save">${ICON.save}<span>Save</span></button><button class="ib" data-act="restart">${ICON.redo}<span>Restart</span></button></div>`;
 $('#vol').oninput=e=>{S.vol=+e.target.value;AU.volume=AU2.volume=S.vol;const v=$('#vid');if(v)v.volume=S.vol;save()};
 $('#rt').oninput=e=>{S.rate=+e.target.value;AU.playbackRate=rate();$$('[data-act=rate]').forEach(b=>b.classList.toggle('on',Math.abs(S.rate-+b.dataset.v)<.01));const v=$('#vid');if(v)v.playbackRate=rate();save()};
 document.body.classList.toggle('showar',S.ar)}
/* ---------- router ---------- */
let SCREEN='hub';const R_={};
function go(s,arg){LEAVE.forEach(f=>{try{f()}catch(e){}});LEAVE=[];stopAudio();capStop(true);$$('.mic.rec').forEach(b=>b.classList.remove('rec'));$$('video').forEach(x=>{try{x.pause();x.removeAttribute('src');x.load()}catch(e){}});NAV++;SCREEN=s;document.body.classList.remove('lights');window.scrollTo({top:0,behavior:'smooth'});const v=$('#view');v.innerHTML='';(R_[s]||R_.hub)(v,arg);v.classList.remove('pop');void v.offsetWidth;v.classList.add('pop')}
function dialHTML(id){const d=D.DIAL[id];if(!d)return'';return `<div class="dial" data-dial="${id}"><button class="play" data-act="dial" data-id="${id}">${ICON.play}</button><div class="dlines">${d.map(([r,t],j)=>`<div class="dl" data-j="${j}"><span class="hav ${r}">${D.HOSTS[r][0]}</span><span class="dtx"><b>${D.HOSTS[r]}</b> ${esc(t)}</span></div>`).join('')}${D.DIAL_AR[id]?`<div class="ar">${D.DIAL_AR[id]}</div>`:''}</div></div>`}
let DIALRUN=0;
async function playDial(id,btn){if(btn&&btn.classList.contains('on')){stopAudio();return}const d=D.DIAL[id];if(!d)return;const box=btn?btn.closest('.dial'):$(`.dial[data-dial="${id}"]`);const n=NAV,me=++DIALRUN;btn=btn||(box&&$('[data-act=dial]',box));
 if(btn){btn.classList.add('on');btn.innerHTML=ICON.stop}
 for(let j=0;j<d.length;j++){if(n!==NAV||me!==DIALRUN)break;box&&$$('.dl',box).forEach(e=>e.classList.toggle('cur',+e.dataset.j===j));const ok=await play(id+'_'+j);if(!ok||n!==NAV||me!==DIALRUN)break;await sleep(140*pace())}
 box&&$$('.dl',box).forEach(e=>e.classList.remove('cur'));if(btn&&me===DIALRUN){btn.classList.remove('on');btn.innerHTML=ICON.play}}
function react(ok){const k=ok?'ok':'no',pool=D.REACT[k],j=Math.floor(Math.random()*pool.length);toast(D.HOSTS[pool[j][0]]+': '+pool[j][1]);return play(k+j)}
function backbar(title,introId){return `<div class="backbar"><button class="btn sec" data-act="home">${ICON.back} Home</button><div class="mtitle">${title}</div></div>${introId?dialHTML(introId):''}`}
function autoIntro(id){const n=NAV;setTimeout(()=>{if(n===NAV&&!curRes){const b=$(`[data-act=dial][data-id="${id}"]`);if(b)playDial(id,b)}},450)}
function confetti(){const c=document.createElement('div');c.className='confetti';const cols=['#E2343E','#3E5C9A','#F2B705','#24965F','#7A5CC8'];c.innerHTML=Array.from({length:40},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${(Math.random()*1.2).toFixed(2)}s;animation-duration:${(2+Math.random()*1.5).toFixed(2)}s"></i>`).join('');document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}
/* ================= TEAM MODE ================= */
const TCOL=['#E2343E','#3E5C9A','#C99400','#24965F','#7A5CC8'],TDEF=['Early Birds','Night Owls','Coffee Club','Gym Squad'];
const teamOn=()=>!!(S.team&&S.team.on);const teamName=i=>S.team.teams[i===undefined?S.team.act:i].n;
function teamAward(p){if(!teamOn()||!p)return;const t=S.team.teams[S.team.act];t.s+=p;save();renderTeam();const c=$(`.tchip[data-i="${S.team.act}"]`);if(c){const f=document.createElement('span');f.className='fly';f.textContent='+'+p;c.appendChild(f);setTimeout(()=>f.remove(),1100)}}
function teamNext(){if(!teamOn())return;const n=S.team.teams.length;S.team.act=(S.team.act+1)%n;save();renderTeam();banner(teamName()+' · your turn!',TCOL[S.team.act])}
function banner(t,c){if(!teamOn())return;const b=document.createElement('div');b.className='tbanner';b.style.setProperty('--c',c||'#1C1B1A');b.textContent=t;document.body.appendChild(b);setTimeout(()=>b.remove(),1500)}
function renderTeam(){let bar=$('#teambar');document.body.classList.toggle('team',teamOn());document.body.classList.toggle('proj',teamOn()&&S.team.big);if(!teamOn()){bar&&bar.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='teambar';bar.className='teambar';document.body.appendChild(bar)}
 bar.innerHTML=`<div class="tchips">${S.team.teams.map((t,i)=>`<button class="tchip ${i===S.team.act?'on':''}" style="--c:${TCOL[i]}" data-act="tpick" data-i="${i}">${i===S.team.act?'▶ ':''}${esc(t.n)} <b>${t.s}</b></button>`).join('')}</div>
 <div class="tctl"><button class="ib" data-act="tplus">+1</button><button class="ib" data-act="tminus">−1</button><button class="ib" data-act="trand" title="Random team">🎲</button><button class="ib" data-act="tpodium" title="Podium">🏆</button><button class="ib" data-act="tsetup" title="Settings">⚙</button></div>`}
function teamSetup(){const T=S.team||{teams:TDEF.slice(0,2).map(n=>({n,s:0})),big:true};const n=T.teams.length||2;
 modal(`<h3 class="hd">👥 Team & projector mode</h3><p style="font-size:14px">Teams take turns on the big screen. Correct answers and good speaking give points to the team whose turn it is; the turn then passes on.</p>
 <div style="font-weight:800;font-size:13px">Number of teams</div><div class="grp" style="display:inline-flex;margin:6px 0">${[2,3,4].map(x=>`<button class="seg ${x===n?'on':''}" data-act="tnum" data-v="${x}">${x}</button>`).join('')}</div>
 <div>${[0,1,2,3].map(i=>`<input class="tin ${i<n?'':'hidden'}" data-i="${i}" value="${esc((T.teams[i]||{}).n||TDEF[i])}" style="border-color:${TCOL[i]}" maxlength="16">`).join('')}</div>
 <label style="display:block;margin:8px 0;font-weight:700"><input type="checkbox" id="tbig" ${T.big!==false?'checked':''}> Big text for the projector</label>
 <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px">${teamOn()?'<button class="btn sec" data-act="toff">Turn off</button><button class="btn sec" data-act="treset">Reset scores</button>':'<button class="btn sec" data-act="closedrawer">Cancel</button>'}<button class="btn red" data-act="tstart">${teamOn()?'Save':'Start'}</button></div>`);$('#sheet').dataset.tn=n}
function podium(){const ts=S.team.teams.map((t,i)=>({...t,i})).sort((a,b)=>b.s-a.s);SFX.win();
 modal(`<h3 class="hd" style="font-size:24px">🏆 The Routine Podium</h3><div class="podium">${[1,0,2].filter(i=>ts[i]).map(i=>`<div class="pd p${i}" style="--c:${TCOL[ts[i].i]}"><div class="pn">${esc(ts[i].n)}</div><div class="pbar"><b>${i+1}</b><span>${ts[i].s} pts</span></div></div>`).join('')}</div>${ts[3]?`<p>4th · ${esc(ts[3].n)} · ${ts[3].s} pts</p>`:''}
 <div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="treset">New round</button><button class="btn" data-act="closedrawer">Close</button></div>`);confetti()}
/* ================= drawer ================= */
async function openRecs(){const list=await recAll();const sh=$('#sheet');$('#drawer').className='drawer show';const G={};list.forEach(r=>{(G[r.task]=G[r.task]||[]).push(r)});const tasks=Object.keys(G).sort((a,b)=>G[b][0].ts-G[a][0].ts);
 sh.innerHTML=`<div style="display:flex;align-items:center;gap:10px"><h3 class="hd" style="flex:1;margin:0">My voice recordings</h3><button class="btn sec" data-act="closedrawer">Close</button></div><p style="font-size:12.5px;color:var(--muted)">Every try is saved on this device (the last ${RECMAX} tries of each task). Tap ⬇ to keep or send one.${DBOK===false?' <b style="color:var(--bad)">This browser can\'t keep recordings after you close the page: download the ones you want now.</b>':''}</p>
 ${tasks.length?tasks.map(t=>{const L=G[t];return `<div class="recgrp"><div class="recg">${esc(L[0].label)} <small>${L.length} ${L.length>1?'tries':'try'}</small></div>${L.map((r,k)=>`<div class="recrow" data-key="${esc(r.key)}"><button class="play sm" data-act="recplay">${ICON.play}</button><span>Try ${L.length-k}<br><small style="color:var(--muted)">${new Date(r.ts).toLocaleString()}</small></span><button class="ib" data-act="recdl" title="Download / share">${ICON.dl}</button><button class="ib" data-act="recdel" title="Delete">${ICON.del}</button></div>`).join('')}</div>`}).join(''):'<p>No recordings yet. Use the 🎤 or ⏺ Rec buttons in the rooms.</p>'}`;openRecs.list=list}
function modal(html){$('#drawer').className='drawer show modal';$('#sheet').innerHTML=html}