const D=/*DATA*/,AUD=/*AUD*/,DUR=/*DUR*/;
const LS='myalm_l15_tenses_v1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ICON={
play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/></svg>',
redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>',
tape:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="13" rx="2"/><circle cx="8" cy="12.5" r="2.5"/><circle cx="16" cy="12.5" r="2.5"/><path d="M8 15h8"/></svg>',
next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>',
aa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18L8 6l5 12M5 14h6"/><path d="M15 9h6M18 6v3M16 18c3-1 5-4 5-9"/></svg>',
vol:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/></svg>',
team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 15c3-1 7 0 7 5"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg>',
no:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/></svg>',
ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5.5S14 18 12 19.5 7 20 7 17"/><path d="M10 10a2 2 0 1 1 4 0c0 1.5-2 2-2 3.5"/></svg>',
dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>'};
/* purpose-drawn stop icons */
const SIC={
m1:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><rect x="5" y="8" width="38" height="32" rx="5"/><path d="M5 19h38M5 30h38M16 8v32M25 8v32M34 8v32" opacity=".55"/><circle cx="29.5" cy="24.5" r="3.5" fill="currentColor"/></svg>',
m2:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="20" cy="20" r="13"/><path d="M30 30l12 12"/><path d="M20 12v8l5 3"/></svg>',
m3:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 34a18 18 0 0 1 36 0"/><path d="M24 34L33 20"/><circle cx="24" cy="34" r="3.5" fill="currentColor"/><path d="M10 26l3 1.5M14.5 19.5l2.3 2.3M24 16v3M38 26l-3 1.5"/></svg>',
m4:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 26h9l4-10 6 20 5-14 3 4h13"/><path d="M24 43s-15-8-18-17" opacity=".45"/></svg>',
m5:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><ellipse cx="24" cy="20" rx="13" ry="16"/><path d="M24 36v8M16 44h16"/><path d="M17 14c2-4 5-5 8-5" opacity=".6"/></svg>',
m6:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="6" y="12" width="36" height="26" rx="4"/><circle cx="17" cy="25" r="6"/><circle cx="31" cy="25" r="6"/><path d="M17 19v12M11 25h12M31 19v12M25 25h12" opacity=".5"/><path d="M16 12l4-6h8l4 6"/></svg>',
m7:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M14 6h20v10a10 10 0 0 1-20 0z"/><path d="M14 9H7c0 6 3 9 7 9M34 9h7c0 6-3 9-7 9M24 26v8M16 42h16M19 34h10v8H19z"/></svg>'};
/* ---------- tense helpers ---------- */
const TN=c=>D.T[c][0],TAR=c=>D.T[c][1];
const TCLS=c=>({a:'P',p:'N',f:'F'})[c[0]];
const TCOL=c=>({a:'var(--past)',p:'var(--pres)',f:'var(--fut)'})[c[0]];
const tp=(c,cls='')=>`<span class="tp ${TCLS(c)} ${cls}" data-tz="${c}">${TN(c)}</span>`;
function tlSVG(c,small){const t=c[0],a=c.slice(1);const R={a:84,p:160,f:236}[t],col={a:'#7C5CFF',p:'#0FB5A6',f:'#FF5A5F'}[t];
 const h=small?44:96,y=small?22:52,sw=small?9:4;let g='';
 g+=`<line x1="10" y1="${y}" x2="304" y2="${y}" stroke="#c9c5e6" stroke-width="${small?5:2.5}"/><path d="M304 ${y-5} l9 5 -9 5z" fill="#c9c5e6"/>`;
 if(!small){g+=`<line x1="160" y1="${y-26}" x2="160" y2="${y+26}" stroke="#1E2A5A" stroke-width="2" stroke-dasharray="3 3"/><text x="160" y="${y+40}" font-size="11" text-anchor="middle" fill="#1E2A5A" font-weight="800" font-family="Poppins,sans-serif">NOW</text>`;
  if(t!=='p')g+=`<line x1="${R}" y1="${y-20}" x2="${R}" y2="${y+20}" stroke="${col}" stroke-width="2"/><text x="${R}" y="${y+40}" font-size="10.5" text-anchor="middle" fill="${col}" font-weight="800" font-family="Poppins,sans-serif">${t==='a'?'PAST POINT':'FUTURE POINT'}</text>`;
  g+=`<text x="12" y="${y-30}" font-size="10" fill="#7C5CFF" font-weight="800" font-family="Poppins,sans-serif">PAST</text><text x="300" y="${y-30}" font-size="10" text-anchor="end" fill="#FF5A5F" font-weight="800" font-family="Poppins,sans-serif">FUTURE</text>`}
 const wave=(x1,x2)=>{let d=`M${x1} ${y}`;for(let x=x1;x<x2;x+=12)d+=` q3 ${small?-14:-10} 6 0 q3 ${small?14:10} 6 0`;return `<path class="wave" d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`};
 if(a==='s'){if(t==='p'){for(let x=40;x<=280;x+=40)g+=`<circle cx="${x}" cy="${y}" r="${small?9:6}" fill="${col}" class="blink" style="animation-delay:${x/200}s"/>`}else g+=`<circle cx="${R}" cy="${y}" r="${small?14:10}" fill="${col}"/>`}
 if(a==='c'){g+=wave(R-48,R+48);g+=`<circle cx="${R}" cy="${y}" r="${small?8:5}" fill="#1E2A5A"/>`}
 if(a==='p'){const x0=R-62;g+=`<circle cx="${x0}" cy="${y}" r="${small?12:8}" fill="${col}"/><path class="grow" d="M${x0+8} ${y-4} Q ${(x0+R)/2} ${y-(small?22:34)} ${R-4} ${y-6}" fill="none" stroke="${col}" stroke-width="${sw-1}" stroke-linecap="round"/><path d="M${R-4} ${y-6} l-9 -3 M${R-4} ${y-6} l-4 -9" stroke="${col}" stroke-width="${sw-1}" stroke-linecap="round"/>`}
 if(a==='pc'){g+=wave(R-90,R);if(!small)g+=`<path d="M${R-90} ${y-22} v-6 h90 v6" fill="none" stroke="${col}" stroke-width="2"/><text x="${R-45}" y="${y-34}" font-size="10.5" text-anchor="middle" fill="${col}" font-weight="800" font-family="Poppins,sans-serif">HOW LONG?</text>`;g+=`<circle cx="${R}" cy="${y}" r="${small?8:5}" fill="#1E2A5A"/>`}
 return `<svg class="tl" viewBox="0 0 320 ${h}" aria-hidden="true">${g}</svg>`}
function gridHTML(o={}){const mk=o.mark||{};let h=`<div class="tgrid ${o.mini?'mini':''}"><div></div>${D.ASPECTS.map(a=>`<div class="ch">${a[1]}</div>`).join('')}`;
 D.TIMES.forEach(([t,tn])=>{h+=`<div class="rh ${({a:'P',p:'N',f:'F'})[t]}">${tn}</div>`;D.ASPECTS.forEach(([a])=>{const c=t+a;h+=`<button class="cell ${TCLS(c)} ${mk[c]||''}" data-act="${o.act||'cell'}" data-c="${c}">${o.names===false?'':TN(c).replace(/^(Past|Present|Future) /,'')}${o.svg===false?'':tlSVG(c,true)}</button>`})});return h+'</div>'}
/* ---------- state ---------- */
const DEF={acc:'US',rate:.88,vol:.9,ar:true,sfx:true,mode:'solo',prog:{m1:{},m2:{},m3:{},m4:{},m5:{},m6:{},m7:{}}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(LS)||'{}'));S.prog=Object.assign({},JSON.parse(JSON.stringify(DEF.prog)),S.prog||{})}catch(e){S=JSON.parse(JSON.stringify(DEF))}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2400)}
const rate=()=>S.rate||.88;const pace=()=>1/rate();
/* ---------- audio ---------- */
const AU=new Audio();AU.preload='auto';const AU2=new Audio();let curRes=null,curBtn=null,NAV=0;
const aKey=id=>AUD[id+'_'+S.acc]?id+'_'+S.acc:(AUD[id]?id:null);
const dur=id=>DUR[id+'_'+S.acc]||DUR[id]||0;
function resetBtn(){if(curBtn){curBtn.classList.remove('on');curBtn.innerHTML=curBtn.dataset.ic?ICON[curBtn.dataset.ic]:ICON.play;curBtn=null}$$('.wavebar.on').forEach(w=>w.classList.remove('on'))}
function stopAudio(){if(curRes){const r=curRes;curRes=null;r(false)}try{AU.pause()}catch(e){}try{AU2.pause()}catch(e){}resetBtn()}
function playSrc(src,btn,r){return new Promise(res=>{stopAudio();if(!src){res(true);return}curRes=res;AU.src=src;AU.defaultPlaybackRate=AU.playbackRate=r||1;AU.preservesPitch=AU.webkitPreservesPitch=true;AU.volume=S.vol;
 if(btn){curBtn=btn;btn.classList.add('on');btn.innerHTML=ICON.stop}
 const fin=()=>{if(curRes===res){curRes=null;resetBtn();res(true)}};AU.onended=fin;AU.onerror=fin;AU.onloadedmetadata=()=>{AU.playbackRate=r||1};const p=AU.play();if(p&&p.catch)p.catch(fin)})}
function play(id,btn){const k=aKey(id);return playSrc(k?AUD[k]:null,btn,rate())}
function playBlob(blob,btn){if(!blob)return Promise.resolve(true);const u=URL.createObjectURL(blob);return playSrc(u,btn,1)}
function toggleBtnPlay(btn,id){if(btn.classList.contains('on')){stopAudio();return}play(id,btn)}
/* ---------- sfx ---------- */
let AC=null;function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type='sine',v=.12,w=0,f2){if(!S.sfx)return;const a=ac();if(!a)return;const t=a.currentTime+w,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*S.vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d=.12,v=.25,w=0,fq=900){if(!S.sfx)return;const a=ac();if(!a)return;const n=a.createBuffer(1,Math.floor(a.sampleRate*d),a.sampleRate),c=n.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,3);const s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fq;s.buffer=n;g.gain.value=v*S.vol;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+w)}
const SFX={tap(){tone(660,.05,'triangle',.05)},ok(){[523,659,784].forEach((f,i)=>tone(f,.22,'sine',.13,i*.08))},no(){tone(240,.22,'square',.05,0,160);tone(180,.28,'square',.04,.1,120)},
win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.11,i*.11))},flip(){noise(.06,.15);tone(1200,.04,'sine',.03,0,600)},
rec(){tone(880,.08,'sine',.08);tone(1320,.08,'sine',.06,.08)},end(){tone(1320,.08,'sine',.06);tone(880,.1,'sine',.06,.08)},
warp(){tone(200,.6,'sawtooth',.04,0,1400);tone(300,.6,'sine',.06,.05,2000)},lit(){tone(1046,.12,'sine',.09);tone(1568,.18,'sine',.06,.06)},
tick(){tone(1500,.02,'square',.03)},beat(){tone(70,.12,'sine',.25);tone(60,.14,'sine',.2,.16)},flat(){tone(880,1.2,'sine',.05)},
clap(){noise(.08,.5,0,2500)},whoosh(){noise(.4,.2,0,600)},beep(){tone(1000,.12,'sine',.1)},go(){tone(1500,.2,'sine',.12)},
reel(){for(let i=0;i<10;i++)tone(400+i*60,.04,'square',.03,i*.06)}};
document.addEventListener('pointerdown',()=>{ac();[AU,AU2].forEach(A=>{if(A.__u)return;A.__u=1;try{const u=AUD['ok0_US']||'';A.muted=true;A.src=u;const p=A.play();const done=()=>{if(A.src===u&&!curRes){try{A.pause()}catch(e){}}A.muted=false};p&&p.then?p.then(done).catch(done):done()}catch(e){A.muted=false}})},{once:true,capture:true});
/* ---------- recordings (IndexedDB) ---------- */
let DB=null;function db(){return new Promise(r=>{if(DB)return r(DB);try{const q=indexedDB.open('myalm_l15_recs',1);q.onupgradeneeded=()=>q.result.createObjectStore('recs',{keyPath:'key'});q.onsuccess=()=>{DB=q.result;r(DB)};q.onerror=()=>r(null)}catch(e){r(null)}})}
async function recPut(key,label,blob){const d=await db();if(!d||!blob)return;try{d.transaction('recs','readwrite').objectStore('recs').put({key,label,blob,ts:Date.now()})}catch(e){}}
async function recAll(){const d=await db();if(!d)return[];return new Promise(r=>{try{const q=d.transaction('recs').objectStore('recs').getAll();q.onsuccess=()=>r(q.result.sort((a,b)=>b.ts-a.ts));q.onerror=()=>r([])}catch(e){r([])}})}
async function recDel(key){const d=await db();if(d)d.transaction('recs','readwrite').objectStore('recs').delete(key)}
/* ---------- speech capture ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let micMode='both',CAP=null,srWarned=false;
async function capStart({free=false,maxMs=20000,onLevel,onText,autoStop=true,noSR=false,forceRec=false}={}){
 if(!noSR)stopAudio();await capStop(true);
 const c={finals:[],interim:'',frames:[],t0:performance.now(),stopped:false,free,heard:false};CAP=c;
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
    if(!free&&autoStop&&c.heard&&sil*50>1700)capStop()},50)}}catch(e){c.recErr=e.name||'err'}}
 if(c.recErr&&(c.srErr||!c.r)){c.fail=true}
 c.to=setTimeout(()=>capStop(),maxMs);return c}
function capStop(silent){const c=CAP;if(!c)return Promise.resolve(null);if(c.done)return c.done;c.stopped=true;clearTimeout(c.to);clearInterval(c.iv);
 c.done=(async()=>{let blob=null;if(c.mr&&c.mr.state!=='inactive'){await new Promise(r=>{c.mr.onstop=r;try{c.mr.stop()}catch(e){r()}setTimeout(r,1500)})}if(c.chunks&&c.chunks.length)blob=new Blob(c.chunks,{type:c.mime});
  if(c.st)c.st.getTracks().forEach(t=>t.stop());try{c.src&&c.src.disconnect()}catch(e){}
  if(c.r){try{c.r.stop()}catch(e){}const t=performance.now();while(!c.srEnded&&performance.now()-t<1600)await sleep(80)}
  if(c.r&&c.srErr==='audio-capture'&&blob&&!c.finals.length){micMode='sr';if(!srWarned){srWarned=true;toast('This phone can\'t record and check at once: checking mode is on.')}}
  c.text=(c.finals.join(' ')+' '+(c.interim||'')).replace(/\s+/g,' ').trim();c.blob=blob;c.elapsed=(performance.now()-c.t0)/1000;if(CAP===c)CAP=null;c.onfinish&&!silent&&c.onfinish(c);return c})();return c.done}
function analyze(c){const r={elapsed:c.elapsed};const f=c.frames;
 if(f.length>8){const s=[...f].sort((a,b)=>a-b),fl=s[Math.floor(s.length*.15)],pk=s[Math.floor(s.length*.95)],th=Math.max(fl+(pk-fl)*.22,.02);const v=f.map(x=>x>th),a=v.indexOf(true),b=v.lastIndexOf(true);
  if(a<0||pk<.03)r.silent=true;else{let p=0,run=0,vo=0;for(let i=a;i<=b;i++){if(v[i]){vo++;if(run*.05>=.7)p++;run=0}else run++}r.span=Math.max(.3,(b-a+1)*.05);r.voiced=vo*.05;r.pauses=p}}
 else if(c.text){r.span=Math.max(.5,((c.lastRes||performance.now())-c.t0)/1000-.4)}
 return r}
/* ---------- text tools ---------- */
const NUM={'2':'two','3':'three','4':'four','6':'six','8':'eight','9':'nine','10':'ten','100':'hundred','1':'one','20':'twenty','30':'thirty'};
const SYN=[['two','to','too'],['four','for'],['ok','okay'],['learned','learnt'],['dreamed','dreamt'],['realize','realise'],['realized','realised'],['travelling','traveling'],['travelled','traveled'],['will','ll'],['have','ve'],['am','m'],['are','re'],['had','d'],['i','i\'m','im']];
function norm(t){return String(t).toLowerCase().replace(/[’‘`]/g,"'").replace(/[–—-]/g,' ').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim()}
function toks(t){return TZ.expand(norm(t)).map(w=>NUM[w]||w).filter(w=>w!=='_s'&&w!=='_d')}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function wm(a,b){if(a===b)return true;for(const g of SYN)if(g.includes(a)&&g.includes(b))return true;const M=Math.max(a.length,b.length);if(M>=5&&Math.min(a.length,b.length)>=4)return lev(a,b)<=(M>=8?2:1);return false}
function align(target,said){const T=toks(target),A=toks(said),m=T.length,n=A.length;const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=wm(T[i],A[j])?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
 const ok=new Array(m).fill(false);let i=0,j=0;while(i<m&&j<n){if(wm(T[i],A[j])){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}return{T,ok,score:m?ok.filter(Boolean).length/m:0}}
/* grammar coach: general + tense-specific B2 errors */
const GR=[
 [/\b(i|we|they|you) (am|are) (\w+ing)\b(?: \w+){0,5} since\b/,m=>m[1]+' have been '+m[3],'With "since", use the present perfect continuous.'],
 [/\b(i|we|they|you) (live|work|study|know) (?:\w+ ){0,4}since\b/,m=>m[1]+' have '+({live:'lived',work:'worked',study:'studied',know:'known'})[m[2]],'With "since/for" up to now, use the present perfect.'],
 [/\b(have|has) (\w+) (?:\w+ ){0,3}(yesterday|last (?:week|year|night|month|summer)|ago)\b/,m=>'past simple + '+m[3],'With a finished time ("'+'yesterday/last…/ago"), use the past simple.'],
 [/\bwhen (i|you|we|they|he|she) will\b/,m=>'when '+m[1],'After "when" about the future, use the present simple.'],
 [/\bif (i|you|we|they|he|she) will\b/,m=>'if '+m[1],'After "if", use the present simple for the future.'],
 [/\b(am|is|are|was|were|been) (knowing|agreeing|believing|understanding|owning|belonging|preferring)\b/,m=>({knowing:'know',agreeing:'agree',believing:'believe',understanding:'understand',owning:'own',belonging:'belong',preferring:'prefer'})[m[2]]+' (simple form)','State verbs don\'t usually take -ing.'],
 [/\bi am (agree|disagree|believe|think|know|like|love|want|feel)\b/,m=>'I '+m[1],'Don\'t add "am" before a verb: say "I agree".'],
 [/\b(was|were) (study|work|walk|talk|think|sleep|watch|play|read|write|wait|try|live)\b/,m=>m[1]+' '+m[2]+(m[2].endsWith('e')?m[2].slice(0,-1):m[2])+'ing'.replace(/^/,''),'Past continuous = was/were + verb-ing.'],
 [/\b(did|didn'?t|does|doesn'?t|do not|did not|does not) (went|saw|did|came|took|made|said|told|wanted|liked|knows|goes|has|likes|wants)\b/,m=>m[1]+' + base verb','After do/does/did, use the base verb.'],
 [/\bwill (\w+ed)\b/,m=>'will + base verb','After "will", use the base verb.'],
 [/\bhad been (finished|done|gone|seen|told|said|arrived|left)\b/,m=>'had '+m[1],'Finished before a past point: had + V3 (no "been").'],
 [/\b(he|she|it|everyone|nobody|my brother|my sister|my friend)\s+(think|want|love|say|know|like|need|work|feel|trust|go|do|have)\b(?!s)/,m=>m[0].replace(/(\w+)$/,w=>w==='have'?'has':w+(w==='go'||w==='do'?'es':'s')),'After he/she/it, the present verb needs -s.'],
 [/\b(he|she|it) don'?t\b/,m=>m[1]+" doesn't",'Use "doesn\'t" with he/she/it.'],
 [/\bi\s+(is|are)\b/,()=>'I am','With "I", use "am".'],
 [/\bpeople (is|was|has)\b/,m=>'people '+({is:'are',was:'were',has:'have'})[m[1]],'"People" is plural.'],
 [/\b(we|they|you) was\b/,m=>m[1]+' were','Use "were" with we/they/you.'],
 [/\bmore (better|worse|bigger|easier|happier)\b/,m=>m[1],'"Better/happier" already means "more".'],
 [/\bdiscuss about\b/,()=>'discuss','We say "discuss something", without "about".'],
 [/\b(\w+) \1\b/,m=>m[1],'Repeated word: keep going smoothly.']];
function grammar(t){const s=' '+norm(t)+' ',out=[];for(const [re,fix,note] of GR){const m=s.match(re);if(m&&!(m[0]==='that that'||m[0]==='had had'))out.push({bad:m[0].trim(),fix:fix(m),note})}return out.slice(0,3)}
const FILL=['um','uh','erm','er','ah','hmm','mm'];
/* speaking coach */
function evaluate(c,o){const a=analyze(c),R={a,text:c.text,parts:[],tips:[]};const words=toks(c.text);R.nw=words.length;
 const noSR=!c.text;R.noSR=noSR;
 if(a.silent&&!c.text){R.silent=true;return R}
 if(!noSR){R.tz=TZ.detect(c.text);R.tzn=TZ.names(R.tz);R.bonus=TZ.bonus(c.text)}
 if(o.target&&!noSR){let al=align(o.target,c.text);for(const alt of (c.alts||[]).slice(0,1)){const x=align(o.target,alt.slice(1).join(' ')||'');if(x.score>al.score)al=x}R.al=al;const sc=Math.round(al.score*100);R.parts.push(['Pronunciation',sc,sc>=85?'Clear and accurate':sc>=60?'Mostly clear':'Several words unclear']);
  if(sc<85){const miss=al.T.filter((w,i)=>!al.ok[i]);if(miss.length)R.tips.push('Practise these words slowly: '+[...new Set(miss)].slice(0,4).join(', ')+'.')}}
 if(o.tense&&!noSR){const L=[].concat(o.tense);const hit=L.filter(x=>R.tzn.includes(x));R.thit=hit;R.tneed=L;const ts=Math.round(100*hit.length/L.length);R.parts.push(['Tense',Math.max(ts,o.tenseMin||0),hit.length+' of '+L.length+' target tense'+(L.length>1?'s':'')]);
  const miss=L.filter(x=>!hit.includes(x));if(miss.length)R.tips.unshift('Try the '+miss.map(TN).join(' / ')+': '+miss.map(x=>D.T[x][2]).join(' · '))}
 let fl=null;if(a.span){const nw=o.target&&noSR?toks(o.target).length:words.length;const wpm=nw?Math.round(nw/(a.span/60)):0;R.wpm=wpm;R.pauses=a.pauses||0;
  const md0=o.modelId?dur(o.modelId):0;
  if(md0){const md=md0-.25,ratio=a.span/md;R.ratio=ratio;fl=ratio<.65?55:ratio<=1.6?95:ratio<=2.2?72:50;R.paceTxt=ratio<.65?'Too fast':ratio<=1.15?'Native pace':ratio<=1.6?'Good, steady pace':ratio<=2.2?'A bit slow':'Very slow'}
  else{fl=wpm<60?50:wpm<90?72:wpm<=175?95:75;R.paceTxt=wpm<60?'Very slow':wpm<90?'A bit slow':wpm<=175?'Natural pace':'Very fast'}
  const per=(R.pauses)/(Math.max(nw,1)/8);if(per>1.5)fl-=25;else if(per>.75)fl-=12;
  const fills=words.filter(w=>FILL.includes(w)).length;R.fills=fills;if(fills>1)fl-=8*Math.min(fills,4);fl=Math.max(20,Math.min(100,fl));R.parts.push(['Fluency',fl,R.paceTxt]);
  if(R.pauses>1)R.tips.push('Join your words into longer chunks: you paused '+R.pauses+' times.')}
 if(!noSR&&o.free){const g=grammar(c.text);R.gram=g;const gs=Math.max(40,100-g.length*20);R.parts.push(['Grammar',gs,g.length?g.length+' thing'+(g.length>1?'s':'')+' to fix':'No common errors found']);
  if(o.minWords&&words.length<o.minWords)R.tips.push('Say a bit more: aim for at least '+o.minWords+' words.')}
 R.score=R.parts.length?Math.round(R.parts.reduce((s,p)=>s+p[1],0)/R.parts.length):0;return R}
const starsOf=sc=>sc>=85?3:sc>=65?2:sc>=40?1:0;
function starHTML(n,max=3){let s='';for(let i=0;i<max;i++)s+=i<n?'★':'<span class="o">★</span>';return `<span class="stars">${s}</span>`}
function tzList(R,need){if(!R.tz||!R.tz.length)return R.text?`<div class="said"><b>Tenses I heard:</b> none yet. Use a full verb phrase, e.g. “I have been…”.</div>`:'';const seen={};
 return `<div class="said"><b>Tenses I heard:</b> ${R.tz.filter(x=>!seen[x.t]&&(seen[x.t]=1)).map(x=>`<span class="tp ${TCLS(x.t)} ${need&&need.includes(x.t)?'lit':''}" title="${esc(x.phrase)}">${TN(x.t)} · <i style="font-weight:600">${esc(x.phrase)}</i></span>`).join(' ')}${R.bonus&&R.bonus.length?` <span class="chip glow">+ ${R.bonus.join(', ')}</span>`:''}</div>`}
function peerHTML(){if(S.mode!=='pairs')return'';return `<div class="peer"><b>👥 Partner check</b> <span style="color:var(--muted)">(your partner taps)</span><br>${['Used the tense(s)','Easy to understand','Answered fully'].map(x=>`<button data-act="peer">${x}</button>`).join('')} <span class="pstar"></span></div>`}
function fbHTML(R,c,o={}){if(!R)return'';
 if(c&&c.fail)return `<div class="fb"><b>Microphone not available.</b> Allow the microphone, or open the online link in Chrome/Safari.<div class="ar">اسمح باستخدام الميكروفون، أو افتح الرابط في كروم/سفاري.</div></div>`;
 if(R.silent)return `<div class="fb"><b>I couldn't hear you.</b> Speak a little louder and closer to the phone, then try again.<div class="ar">لم أسمعك، تكلّم بصوت أعلى وأقرب إلى الهاتف.</div></div>`;
 const col=R.score>=85?'var(--ok)':R.score>=60?'var(--sun)':'var(--bad)';
 let h=`<div class="fb pop"><div class="fbtop">${R.parts.length?`<div class="ring" style="--p:${R.score};--rc:${col}"><b>${R.score}</b></div>`:''}<div style="flex:1"><div style="font-weight:800;font-size:16px">${!R.parts.length?'Recorded ✓':R.score>=85?'Excellent!':R.score>=65?'Good job!':R.score>=40?'Nice try. Keep going!':'Let\'s try that again.'}</div>${R.parts.length?starHTML(starsOf(R.score)):''}</div>${c&&c.blob?`<button class="play sm teal" data-act="myrec" title="Hear yourself">${ICON.play}</button><span style="font-size:12px;font-weight:700">Hear yourself</span>`:''}</div>`;
 if(R.parts.length)h+='<div class="fbrows">'+R.parts.map(p=>`<div class="fbr"><h4>${p[0]}</h4><div class="v" style="color:${p[1]>=85?'var(--ok)':p[1]>=60?'#a07800':'var(--bad)'}">${p[1]}%</div>${esc(p[2])}${p[0]==='Fluency'&&R.wpm?`<br><small>${R.wpm} words/min · ${R.pauses} long pause${R.pauses===1?'':'s'}${R.fills?' · '+R.fills+' filler'+(R.fills>1?'s':''):''}</small>`:''}</div>`).join('')+'</div>';
 if(o.tz!==false)h+=tzList(R,R.tneed);
 if(R.gram&&R.gram.length)h+=`<div style="margin-top:8px">${R.gram.map(g=>`<div class="gfix"><s>${esc(g.bad)}</s> → <b>${esc(g.fix)}</b> <small>${esc(g.note)}</small></div>`).join('')}</div>`;
 if(R.al)h+=`<div class="said"><b>Model:</b> ${R.al.T.map((w,i)=>`<span class="w ${R.al.ok[i]?'ok':'no'}">${esc(w==='i'?'I':w)}</span>`).join(' ')}</div>`;
 if(R.text)h+=`<div class="said"><b>I heard:</b> “${esc(R.text)}”</div>`;
 else if(R.noSR)h+=`<div class="said">Word checking isn't available here (it needs Chrome or Safari online). Your voice is recorded: listen and compare with the model.<div class="ar">التصحيح التلقائي يحتاج كروم أو سفاري مع إنترنت. صوتك مسجَّل: استمع وقارن بالنموذج.</div></div>`;
 if(R.tips.length)h+=`<div class="tip">💡 ${esc(R.tips[0])}</div>`;
 if(o.peer)h+=peerHTML();
 return h+'</div>'}
const TASKS={};let lastCap=null;
function micHTML(key,big,label){return `<div class="speak" data-mk="${key}"><button class="mic ${big?'big':''}" data-act="mic" data-k="${key}" aria-label="Speak">${ICON.mic}</button>${label?`<div style="font-size:12.5px;font-weight:700;color:var(--muted)">${label}</div>`:''}<div class="meter hidden">${'<i></i>'.repeat(12)}</div><div class="live"></div><div class="livetz row center"></div><div class="fbslot"></div></div>`}
async function micToggle(btn){const key=btn.dataset.k,t=TASKS[key];if(!t)return;const box=btn.closest('[data-mk]');
 if(btn.classList.contains('rec')){SFX.end();await capStop();return}
 $$('.mic.rec').forEach(b=>{b.classList.remove('rec');b.innerHTML=ICON.mic});$$('.meter').forEach(m=>m.classList.add('hidden'));SFX.rec();btn.classList.add('rec');btn.innerHTML=ICON.stop;const meter=$('.meter',box),live=$('.live',box),slot=$('.fbslot',box),ltz=$('.livetz',box);meter.classList.remove('hidden');live.textContent=t.free?'Listening… tap ■ when you finish.':'Listening…';slot.innerHTML='';if(ltz)ltz.innerHTML='';
 const bars=$$('i',meter);let tk=0;const timerEl=t.timer?$(t.timer):null;const t0=Date.now();t.onStart&&t.onStart();let lastN='';
 const c=await capStart({free:!!t.free,maxMs:t.maxMs||(t.free?90000:20000),noSR:t.noSR,forceRec:t.forceRec,autoStop:t.autoStop!==false,onLevel:r=>{tk++;bars.forEach((b,i)=>{b.style.height=Math.max(4,Math.min(26,r*260*(0.6+((i*7+tk)%5)/6)))+'px'});if(timerEl)timerEl.textContent=fmt((Date.now()-t0)/1000)},
  onText:x=>{live.textContent=x;if(ltz&&t.liveTZ!==false){const n=TZ.names(TZ.detect(x));const k=n.join();if(k!==lastN){const nw=n.filter(z=>!lastN.split(',').includes(z));lastN=k;ltz.innerHTML=n.map(z=>tp(z,[].concat(t.tense||[]).includes(z)?'lit':'')).join('');if(nw.length)SFX.lit()}}t.onText&&t.onText(x)}});
 c.onfinish=cc=>{btn.classList.remove('rec');btn.innerHTML=ICON.mic;meter.classList.add('hidden');live.textContent='';if(ltz)ltz.innerHTML='';lastCap=cc;
  const R=t.custom?t.custom(cc):evaluate(cc,t);if(!t.hideFb)slot.innerHTML=t.fb?t.fb(R,cc):fbHTML(R,cc,{peer:t.peer});if(cc.blob)recPut(key,t.label||key,cc.blob);if(!cc.fail&&!R.silent&&!t.hideFb&&!t.noSound){R.score>=65||!R.parts.length?SFX.ok():SFX.tap()}t.done&&t.done(R,cc)};
 if(c.fail){await capStop()}}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
/* ---------- controls ---------- */
function renderCtrl(){const c=$('#ctrl');const pr=[['.75','Slow'],['.88','Mid'],['1','Normal']];c.innerHTML=`
 <button class="ib" data-act="home" title="All stops">${ICON.home}<span>Stops</span></button>
 <div class="grp"><span class="lbl">VOICE</span>${['US','UK'].map(a=>`<button class="seg ${S.acc===a?'on':''}" data-act="acc" data-v="${a}">${a}</button>`).join('')}</div>
 <div class="grp"><span class="lbl">PACE</span>${pr.map(([v,l])=>`<button class="seg ${Math.abs(S.rate-+v)<.01?'on':''}" data-act="rate" data-v="${v}">${l}</button>`).join('')}<input type="range" min="0.6" max="1.2" step="0.02" value="${S.rate}" id="rt" aria-label="Pace"></div>
 <div class="grp" title="Volume">${ICON.vol}<input type="range" min="0" max="1" step="0.05" value="${S.vol}" id="vol" aria-label="Volume"></div>
 <div class="grp"><span class="lbl">PLAY</span>${[['solo','Solo'],['pairs','Pairs'],['group','Group']].map(([v,l])=>`<button class="seg ${S.mode===v?'on':''}" data-act="mode" data-v="${v}">${l}</button>`).join('')}</div>
 <div class="grp"><button class="ib ${S.ar?'on':''}" data-act="ar">${ICON.aa}<span>عربي</span></button><button class="ib ${S.sfx?'on':''}" data-act="sfx">♪<span>SFX</span></button></div>
 <div class="grp"><button class="ib" data-act="recs">${ICON.tape}<span>My voice</span></button><button class="ib" data-act="save">${ICON.save}<span>Save</span></button><button class="ib" data-act="restart">${ICON.redo}<span>Restart</span></button></div>`;
 $('#vol').oninput=e=>{S.vol=+e.target.value;AU.volume=AU2.volume=S.vol;save()};
 $('#rt').oninput=e=>{S.rate=+e.target.value;AU.playbackRate=rate();$$('[data-act=rate]').forEach(b=>b.classList.toggle('on',Math.abs(S.rate-+b.dataset.v)<.01));save()};
 document.body.classList.toggle('showar',S.ar)}
/* ---------- router ---------- */
let SCREEN='hub';const R_={};
function go(s,arg){stopAudio();capStop(true);$$('.mic.rec').forEach(b=>b.classList.remove('rec'));NAV++;clearAllTimers();SCREEN=s;window.scrollTo({top:0,behavior:'smooth'});const v=$('#view');v.innerHTML='';(R_[s]||R_.hub)(v,arg);v.classList.remove('pop');void v.offsetWidth;v.classList.add('pop')}
const TIMERS=new Set();function every(fn,ms){const id=setInterval(fn,ms);TIMERS.add(id);return id}function later(fn,ms){const id=setTimeout(fn,ms);TIMERS.add(id);return id}
function clearAllTimers(){TIMERS.forEach(id=>{clearInterval(id);clearTimeout(id)});TIMERS.clear()}
function dialHTML(id){const d=D.DIAL[id];if(!d)return'';return `<div class="dial" data-dial="${id}"><button class="play" data-act="dial" data-id="${id}">${ICON.play}</button><div class="dlines">${d.map(([r,t],j)=>`<div class="dl" data-j="${j}"><span class="hav ${r}">${D.HOSTS[r][0]}</span><span class="dtx"><b>${D.HOSTS[r]}</b> ${esc(t)}</span></div>`).join('')}${D.DIAL_AR[id]?`<div class="ar">${D.DIAL_AR[id]}</div>`:''}</div></div>`}
let DIALRUN=0;
async function playDial(id,btn){if(btn&&btn.classList.contains('on')){stopAudio();return}const d=D.DIAL[id];if(!d)return;const box=btn?btn.closest('.dial'):$(`.dial[data-dial="${id}"]`);const n=NAV,me=++DIALRUN;btn=btn||(box&&$('[data-act=dial]',box));
 if(btn){btn.classList.add('on');btn.innerHTML=ICON.stop}
 for(let j=0;j<d.length;j++){if(n!==NAV||me!==DIALRUN)break;box&&$$('.dl',box).forEach(e=>e.classList.toggle('cur',+e.dataset.j===j));const ok=await play(id+'_'+j);if(!ok||n!==NAV||me!==DIALRUN)break;await sleep(140*pace())}
 box&&$$('.dl',box).forEach(e=>e.classList.remove('cur'));if(btn&&me===DIALRUN){btn.classList.remove('on');btn.innerHTML=ICON.play}}
function react(ok){const k=ok?'ok':'no',pool=D.REACT[k],j=Math.floor(Math.random()*pool.length);toast(D.HOSTS[pool[j][0]]+': '+pool[j][1]);return play(k+j)}
function backbar(title,introId){return `<div class="backbar"><button class="btn sec" data-act="home">${ICON.back} Stops</button><div class="mtitle">${title}</div></div>${introId?dialHTML(introId):''}`}
function autoIntro(id){const n=NAV;S.heard=S.heard||{};if(S.heard[id])return;setTimeout(()=>{if(n===NAV&&!curRes){S.heard[id]=1;save();const b=$(`[data-act=dial][data-id="${id}"]`);if(b)playDial(id,b)}},450)}
function confetti(){const c=document.createElement('div');c.className='confetti';const cols=['#7C5CFF','#0FB5A6','#FF5A5F','#FFC23C','#1E2A5A'];c.innerHTML=Array.from({length:44},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${(Math.random()*1.2).toFixed(2)}s;animation-duration:${(2+Math.random()*1.5).toFixed(2)}s"></i>`).join('');document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}
function callout(txt,sub,c){const b=document.createElement('div');b.className='callout';b.style.setProperty('--c',c||'var(--ink)');b.innerHTML=(sub?`<small>${sub}</small>`:'')+txt;document.body.appendChild(b);setTimeout(()=>b.remove(),2200)}
/* ================= TEAM (Group) MODE ================= */
const TMC=['#7C5CFF','#0FB5A6','#FF5A5F','#E0A100'],TDEF=['Comets','Rockets','Clocks','Stars'];
const teamOn=()=>!!(S.team&&S.team.on);const teamName=i=>S.team.teams[i===undefined?S.team.act:i].n;
function teamAward(p){if(!teamOn()||!p)return;const t=S.team.teams[S.team.act];t.s+=p;save();renderTeam();const c=$(`.tchip[data-i="${S.team.act}"]`);if(c){const f=document.createElement('span');f.className='fly';f.textContent='+'+p;c.appendChild(f);setTimeout(()=>f.remove(),1100)}setTimeout(teamNext,1300)}
function teamNext(){if(!teamOn())return;const n=S.team.teams.length;S.team.act=(S.team.act+1)%n;save();renderTeam();banner(teamName()+' · your turn!',TMC[S.team.act])}
function banner(t,c){if(!teamOn())return;const b=document.createElement('div');b.className='tbanner';b.style.setProperty('--c',c||'#1E2A5A');b.textContent=t;document.body.appendChild(b);setTimeout(()=>b.remove(),1500)}
function renderTeam(){let bar=$('#teambar');document.body.classList.toggle('team',teamOn());document.body.classList.toggle('proj',teamOn()&&S.team.big);if(!teamOn()){bar&&bar.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='teambar';bar.className='teambar';document.body.appendChild(bar)}
 bar.innerHTML=`<div class="tchips">${S.team.teams.map((t,i)=>`<button class="tchip ${i===S.team.act?'on':''}" style="--c:${TMC[i]}" data-act="tpick" data-i="${i}">${i===S.team.act?'▶ ':''}${esc(t.n)} <b>${t.s}</b></button>`).join('')}</div>
 <div class="tctl"><button class="ib" data-act="tplus">+1</button><button class="ib" data-act="tminus">−1</button><button class="ib" data-act="trand" title="Random team">🎲</button><button class="ib" data-act="tpodium" title="Podium">🏆</button><button class="ib" data-act="tsetup" title="Settings">⚙</button></div>`}
function teamSetup(){const T=S.team||{teams:TDEF.slice(0,2).map(n=>({n,s:0})),big:true};const n=T.teams.length||2;
 modal(`<h3 class="hd">👥 Group & projector mode</h3><p style="font-size:14px">Teams take turns on one screen (laptop, projector or one phone). Correct answers and good speaking give points to the team whose turn it is; then the turn passes on.</p><div class="ar">الفرق تتناوب على شاشة واحدة، والنقاط تذهب للفريق صاحب الدور.</div>
 <div style="font-weight:800;font-size:13px;margin-top:8px">Number of teams</div><div class="grp" style="display:inline-flex;margin:6px 0">${[2,3,4].map(x=>`<button class="seg ${x===n?'on':''}" data-act="tnum" data-v="${x}">${x}</button>`).join('')}</div>
 <div>${[0,1,2,3].map(i=>`<input class="tin ${i<n?'':'hidden'}" data-i="${i}" value="${esc((T.teams[i]||{}).n||TDEF[i])}" style="border-color:${TMC[i]}" maxlength="16">`).join('')}</div>
 <label style="display:block;margin:8px 0;font-weight:700"><input type="checkbox" id="tbig" ${T.big!==false?'checked':''}> Big text for the projector</label>
 <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px">${teamOn()?'<button class="btn sec" data-act="toff">Turn off</button><button class="btn sec" data-act="treset">Reset scores</button>':'<button class="btn sec" data-act="tcancel">Cancel</button>'}<button class="btn vio" data-act="tstart">${teamOn()?'Save':'Start'}</button></div>`);$('#sheet').dataset.tn=n}
function podium(){const ts=S.team.teams.map((t,i)=>({...t,i})).sort((a,b)=>b.s-a.s);SFX.win();
 modal(`<h3 class="hd" style="font-size:24px">🏆 The Time Podium</h3><div class="podium">${[1,0,2].filter(i=>ts[i]).map(i=>`<div class="pd p${i}" style="--c:${TMC[ts[i].i]}"><div class="pn">${esc(ts[i].n)}</div><div class="pbar"><b>${i+1}</b><span>${ts[i].s} pts</span></div></div>`).join('')}</div>${ts[3]?`<p>4th · ${esc(ts[3].n)} · ${ts[3].s} pts</p>`:''}
 <div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="treset">New round</button><button class="btn" data-act="closedrawer">Close</button></div>`);confetti()}
/* ================= drawer ================= */
async function openRecs(){const list=await recAll();const sh=$('#sheet');$('#drawer').className='drawer show';
 sh.innerHTML=`<div style="display:flex;align-items:center;gap:10px"><h3 class="hd" style="flex:1;margin:0">My voice recordings</h3><button class="btn sec" data-act="closedrawer">Close</button></div><p style="font-size:12.5px;color:var(--muted)">Saved on this device (latest try of each task).</p>
 ${list.length?list.map(r=>`<div class="recrow" data-key="${esc(r.key)}"><button class="play sm" data-act="recplay">${ICON.play}</button><span>${esc(r.label)}<br><small style="color:var(--muted)">${new Date(r.ts).toLocaleString()}</small></span><button class="ib" data-act="recdl">${ICON.dl}</button><button class="ib" data-act="recdel">${ICON.del}</button></div>`).join(''):'<p>No recordings yet. Use the 🎤 buttons in the stops.</p>'}`;openRecs.list=list}
function modal(html){$('#drawer').className='drawer show modal';$('#sheet').innerHTML=html}
