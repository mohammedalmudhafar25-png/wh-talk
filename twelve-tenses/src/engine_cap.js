/* ================= v3.1 robust audio + microphone layer (overrides engine.js) =================
   - Phones (Android / iPhone): speech check only (the browser cannot share the mic with a recorder reliably).
   - Computers: speech check + voice recording together.
   - If speech check is blocked (file copy, no internet, Firefox, in-app browsers): recording only, with self-check.
   - If there is no microphone at all: a clear message, the app link, and "I said it" so the lesson never blocks.
   - Every audio clip has a watchdog, so nothing waits forever. */
const UA=navigator.userAgent||'',IS_IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),IS_AND=/Android/i.test(UA),IS_MOB=IS_IOS||IS_AND;
const WEBLINK=(document.querySelector('meta[name="myalm-web"]')||{}).content||'https://mohammedalmudhafar25-png.github.io/wh-talk/twelve-tenses/';
const HAS_GUM=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&window.isSecureContext!==false;
let SR_DEAD=null,SR_NOTE=false,MIC_DENIED=false;
const SR_FATAL=['not-allowed','service-not-allowed','network','language-not-supported','bad-grammar'];
function srAvail(){return !!(window.SpeechRecognition||window.webkitSpeechRecognition)&&!SR_DEAD&&window.isSecureContext!==false}
function micPlan(){const want=S.mic||'auto';const sr=srAvail(),rec=HAS_GUM()&&!MIC_DENIED;
 if(want==='rec')return rec?'rec':(sr?'sr':'none');
 if(want==='sr')return sr?'sr':(rec?'rec':'none');
 if(sr)return IS_MOB?'sr':(rec?'both':'sr');return rec?'rec':'none'}
function srNote(err){if(SR_NOTE)return;SR_NOTE=true;const m={network:'Speech checking needs internet. Recording only for now.','not-allowed':'Speech checking is blocked here. Recording only, so check yourself with the model.','service-not-allowed':'Speech checking is not available in this browser. Recording only.'}[err]||'Speech checking is not available here. Recording only.';toast(m)}
/* ---------- audio with watchdog ---------- */
function playSrc(src,btn,r){return new Promise(res=>{stopAudio();if(!src){res(true);return}curRes=res;let wd=null;
 const fin=()=>{clearTimeout(wd);if(curRes===res){curRes=null;resetBtn();res(true)}};
 wd=setTimeout(fin,25000);
 try{AU.src=src;AU.defaultPlaybackRate=AU.playbackRate=r||1;AU.preservesPitch=AU.webkitPreservesPitch=true;AU.volume=S.vol}catch(e){fin();return}
 if(btn){curBtn=btn;btn.classList.add('on');btn.innerHTML=ICON.stop}
 AU.onended=fin;AU.onerror=fin;AU.onloadedmetadata=()=>{try{AU.playbackRate=r||1}catch(e){}const d=AU.duration;if(isFinite(d)&&d>0){clearTimeout(wd);wd=setTimeout(fin,(d/(r||1))*1000+2500)}};
 let p;try{p=AU.play()}catch(e){fin();return}if(p&&p.catch)p.catch(()=>{fin()})})}
/* ---------- capture ---------- */
async function capStart({free=false,maxMs=20000,onLevel,onText,autoStop=true,noSR=false,forceRec=false}={}){
 if(!noSR)stopAudio();await capStop(true);
 let plan=micPlan();if(noSR&&plan!=='none')plan=HAS_GUM()&&!MIC_DENIED?'rec':'none';if(forceRec&&plan==='sr'&&!IS_MOB&&HAS_GUM())plan='both';
 const c={finals:[],sess:'',interim:'',frames:[],t0:performance.now(),stopped:false,free,heard:false,plan,restarts:0};CAP=c;
 c.curText=()=>(c.finals.join(' ')+' '+c.sess).replace(/\s+/g,' ').trim();
 if(plan==='none'){c.fail=true;c.noMic=true;c.to=setTimeout(()=>capStop(),10);return c}
 if(plan==='sr'||plan==='both'){const SRX=window.SpeechRecognition||window.webkitSpeechRecognition;
  const startSR=()=>{const r=new SRX();r.lang=S.acc==='UK'?'en-GB':'en-US';r.interimResults=true;r.maxAlternatives=3;r.continuous=free&&!IS_AND;
   r.onstart=()=>{c.srUsed=true};
   r.onresult=e=>{let fin='',it='';for(let i=0;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin+=' '+x[0].transcript;if(x.length>1)c.alts=[[...x].map(a=>a.transcript)]}else it+=' '+x[0].transcript}
    c.sess=(fin+' '+it).replace(/\s+/g,' ').trim();c.interim=it.trim();c.lastRes=performance.now();c.heard=true;onText&&onText(c.curText())};
   r.onerror=e=>{const er=e.error||'err';if(er==='no-speech'){c.noSpeech=true;return}if(er==='aborted')return;if(c.restarts>0&&c.srUsed){c.restartErr=er;c.restarts=999;return}
    if(er==='audio-capture'){c.srErr=er;if(plan==='both'){S.mic=S.mic||'auto';c.audioConflict=true}return}
    c.srErr=er;if(SR_FATAL.includes(er)){SR_DEAD=er;srNote(er)}};
   r.onend=()=>{if(c.sess){const s=c.sess;c.sess='';const last=c.finals[c.finals.length-1]||'';if(s!==last&&!last.endsWith(s))c.finals.push(s)}
    if(!c.stopped&&free&&!c.srErr&&c.restarts<60){c.restarts++;setTimeout(()=>{if(c.stopped)return;try{c.r=startSR()}catch(e){c.srEnded=true}},IS_AND?250:60);return}
    c.srEnded=true;if(!c.stopped&&!free&&autoStop)setTimeout(()=>capStop(),150);
    if(!c.stopped&&c.srErr&&plan==='sr')setTimeout(()=>capStop(),100)};
   r.start();return r};
  try{c.r=startSR()}catch(e){c.srErr='start'}}
 if(plan==='rec'||plan==='both'){try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});if(c.stopped){st.getTracks().forEach(t=>t.stop());return c}c.st=st;
  const mt=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
  if(window.MediaRecorder){try{const mr=new MediaRecorder(st,mt?{mimeType:mt}:undefined);c.chunks=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)c.chunks.push(e.data)};mr.start(250);c.mr=mr;c.mime=mr.mimeType||mt||'audio/webm'}catch(e){}}
  const a=ac();if(a){const src=a.createMediaStreamSource(st),an=a.createAnalyser();an.fftSize=512;src.connect(an);c.src=src;const buf=new Uint8Array(an.fftSize);let sil=0;
   c.iv=setInterval(()=>{an.getByteTimeDomainData(buf);let s=0;for(const x of buf){const v=(x-128)/128;s+=v*v}const rms=Math.sqrt(s/buf.length);c.frames.push(rms);onLevel&&onLevel(rms);
    if(rms>.035){c.heard=true;sil=0}else sil++;
    if(!free&&autoStop&&c.heard&&sil*50>1800&&(plan==='rec'||c.srEnded||!c.curText()))capStop()},50)}}
  catch(e){c.recErr=e.name||'err';if(e.name==='NotAllowedError'||e.name==='SecurityError')MIC_DENIED=true}}
 if(plan==='rec'&&c.recErr){c.fail=true}
 if(plan==='both'&&c.recErr&&c.srErr)c.fail=true;
 if(!onLevel||plan==='sr'){let tk=0;c.iv2=setInterval(()=>{tk++;onLevel&&onLevel(c.lastRes&&performance.now()-c.lastRes<600?.08+.05*Math.sin(tk):.012)},80)}
 c.to=setTimeout(()=>capStop(),maxMs);if(c.fail)setTimeout(()=>capStop(),10);return c}
function capStop(silent){const c=CAP;if(!c)return Promise.resolve(null);if(c.done)return c.done;c.stopped=true;clearTimeout(c.to);clearInterval(c.iv);clearInterval(c.iv2);
 c.done=(async()=>{let blob=null;if(c.mr&&c.mr.state!=='inactive'){await new Promise(r=>{c.mr.onstop=r;try{c.mr.stop()}catch(e){r()}setTimeout(r,1500)})}if(c.chunks&&c.chunks.length)blob=new Blob(c.chunks,{type:c.mime});
  if(c.st)c.st.getTracks().forEach(t=>t.stop());try{c.src&&c.src.disconnect()}catch(e){}
  if(c.r){try{c.r.stop()}catch(e){}const t=performance.now();while(!c.srEnded&&performance.now()-t<1400)await sleep(70);try{c.r.abort()}catch(e){}}
  if(c.sess){const last=c.finals[c.finals.length-1]||'';if(c.sess!==last&&!last.endsWith(c.sess))c.finals.push(c.sess);c.sess=''}
  if(c.audioConflict&&!c.finals.length&&(S.mic||'auto')==='auto'){S.mic='sr';save();toast('This device can\'t check and record at once: speech check is on.')}
  if(c.srErr&&SR_FATAL.includes(c.srErr)&&c.plan==='sr'&&!blob)c.srFailedNoRec=true;
  c.text=c.finals.join(' ').replace(/\s+/g,' ').trim();c.blob=blob;c.elapsed=(performance.now()-c.t0)/1000;if(CAP===c)CAP=null;c.onfinish&&!silent&&c.onfinish(c);return c})();return c.done}
/* evaluation: "heard nothing" vs "cannot check" */
const _eval0=evaluate;evaluate=function(c,o){
 if(c.fail||c.srFailedNoRec)return {a:{},text:'',parts:[],tips:[],noSR:true,fail:true};
 const checkable=!!c.srUsed&&!SR_FATAL.includes(c.srErr);
 if(!c.text&&checkable)return {a:{},text:'',parts:[],tips:[],silent:true};
 const R=_eval0(c,o);if(!c.text){R.parts=[];R.score=0;R.tips=[];if(!c.blob)R.silent=true}return R};
const _fb0=fbHTML;fbHTML=function(R,c,o={}){if(!R)return'';
 if((c&&c.fail)||R.fail){const file=location.protocol!=='https:'&&location.protocol!=='http:';
  return `<div class="fb"><b>🎤 The microphone isn't available here.</b> ${file?'This is the file copy: open the online version for the microphone and speech checking.':'Allow the microphone for this site (tap the 🔒 next to the address), then try again.'}
  <div class="ar">${file?'هذه نسخة الملف: افتح النسخة الأونلاين ليعمل الميكروفون والتصحيح.':'اسمح باستخدام الميكروفون لهذا الموقع ثم أعد المحاولة.'}</div>
  <div class="row" style="margin-top:8px">${file?`<a class="btn sm teal" href="${WEBLINK}" target="_blank" rel="noopener">Open the online version</a>`:''}<button class="btn sm sec" data-act="micinfo">🎤 Microphone help</button></div></div>`}
 if(R.silent)return `<div class="fb"><b>I couldn't hear you.</b> Tap the mic, wait for the red button, then speak clearly and close to the device.<div class="ar">لم أسمعك. اضغط الميكروفون وانتظر الزر الأحمر ثم تكلّم بوضوح وقرب الجهاز.</div></div>`;
 return _fb0(R,c,o)};
/* mic button: never blocks the lesson */
async function micToggle(btn){const key=btn.dataset.k,t=TASKS[key];if(!t)return;const box=btn.closest('[data-mk]');
 if(btn.classList.contains('rec')){SFX.end();btn.classList.add('busy');await capStop();btn.classList.remove('busy');return}
 if(btn.classList.contains('busy'))return;
 $$('.mic.rec').forEach(b=>{b.classList.remove('rec');b.innerHTML=ICON.mic});$$('.meter').forEach(m=>m.classList.add('hidden'));
 const meter=$('.meter',box),live=$('.live',box),slot=$('.fbslot',box),ltz=$('.livetz',box);slot.innerHTML='';if(ltz)ltz.innerHTML='';
 const plan=micPlan();
 if(plan==='none'){const cc={fail:true,text:'',blob:null};slot.innerHTML=fbHTML({fail:true},cc)+selfHTML(key);return}
 SFX.rec();btn.classList.add('rec');btn.innerHTML=ICON.stop;meter.classList.remove('hidden');
 live.textContent=plan==='rec'?'🔴 Recording… tap ■ when you finish.':(t.free?'Listening… tap ■ when you finish.':'Listening… speak now.');
 const bars=$$('i',meter);let tk=0;const timerEl=t.timer?$(t.timer):null;const t0=Date.now();t.onStart&&t.onStart();let lastN='';
 const c=await capStart({free:!!t.free,maxMs:t.maxMs||(t.free?90000:20000),noSR:t.noSR,forceRec:t.forceRec,autoStop:t.autoStop!==false,onLevel:r=>{tk++;bars.forEach((b,i)=>{b.style.height=Math.max(4,Math.min(26,r*260*(0.6+((i*7+tk)%5)/6)))+'px'});if(timerEl)timerEl.textContent=fmt((Date.now()-t0)/1000)},
  onText:x=>{live.textContent=x;if(ltz&&t.liveTZ!==false){const n=TZ.names(TZ.detect(x));const k=n.join();if(k!==lastN){const nw=n.filter(z=>!lastN.split(',').includes(z));lastN=k;ltz.innerHTML=n.map(z=>tp(z,[].concat(t.tense||[]).includes(z)?'lit':'')).join('');if(nw.length)SFX.lit()}}t.onText&&t.onText(x)}});
 c.onfinish=cc=>{btn.classList.remove('rec');btn.innerHTML=ICON.mic;meter.classList.add('hidden');live.textContent='';if(ltz)ltz.innerHTML='';lastCap=cc;
  let R;try{R=t.custom?t.custom(cc):evaluate(cc,t)}catch(e){console.error(e);R={parts:[],tips:[],noSR:!cc.text,text:cc.text}}
  if(cc.fail&&!R.fail)R.fail=true;
  try{if(!t.hideFb||R.fail)slot.innerHTML=(R.fail?fbHTML(R,cc):t.fb?t.fb(R,cc):fbHTML(R,cc,{peer:t.peer}))+(R.fail||(R.noSR&&!R.silent&&!t.fb)?selfHTML(key):'')}catch(e){console.error(e);slot.innerHTML=_fb0(R,cc)}
  if(cc.blob)recPut(key,t.label||key,cc.blob);if(!R.fail&&!R.silent&&!t.hideFb&&!t.noSound){R.score>=65||!R.parts.length?SFX.ok():SFX.tap()}
  if(R.silent){SFX.no();SILENT[key]=(SILENT[key]||0)+1;if(t.hideFb)toast('I couldn\'t hear you. Try again, a little louder.');if(SILENT[key]>=2&&!t.hideFb)slot.innerHTML+=selfHTML(key);return}
  SILENT[key]=0;
  if(R.fail)return;
  try{t.done&&t.done(R,cc)}catch(e){console.error(e)}}}
const SILENT={};function selfHTML(key){return `<div class="selfck"><span>Practise aloud, then mark yourself:</span><button class="btn sm teal" data-act="selfok" data-k="${key}">✓ I said it</button></div>`}
function selfOk(key){const t=TASKS[key];if(!t)return;const R={noSR:true,self:true,parts:[],tips:[],score:0,thit:[],tzn:[],text:''},cc={text:'',self:true};SFX.ok();toast('Marked ✓ Keep practising!');try{if(t.done)t.done(R,cc);else if(t.fb){const box=$(`[data-mk="${key}"] .fbslot`);const h=t.fb(R,cc);if(box&&h)box.innerHTML=h}}catch(e){console.error(e)}const b=$(`[data-act=selfok][data-k="${key}"]`);if(b){b.disabled=true;b.textContent='✓ Marked'}}
/* microphone help + test */
function micInfo(){const plan=micPlan(),file=location.protocol!=='https:'&&location.protocol!=='http:';
 const lab={both:'Speech check + voice recording',sr:'Speech check (no recording on this device)',rec:'Voice recording only (check yourself with the model)',none:'No microphone available'}[plan];
 TASKS.mictest={target:'Hello, I am ready for the lesson.',label:'Microphone test'};
 modal(`<h3 class="hd">🎤 Microphone</h3><p style="margin:4px 0"><b>Now:</b> ${lab}</p>
 ${file?`<div class="tip">This is the <b>file copy</b>. Phones block the microphone in file copies. <a class="btn sm teal" href="${WEBLINK}" target="_blank" rel="noopener">Open the online version</a></div>`:''}
 <div class="qrow center" style="margin:10px 0"><span class="ql">MODE</span>${[['auto','Auto (recommended)'],['sr','Check only'],['rec','Record only']].map(([v,l])=>`<button class="qbtn ${((S.mic||'auto')===v)?'on':''}" data-act="micmode" data-v="${v}">${l}</button>`).join('')}</div>
 <p style="font-size:13.5px;color:var(--muted);margin:4px 0">Test: tap the mic and say <b>“Hello, I am ready for the lesson.”</b></p>${micHTML('mictest',true)}
 <ul style="font-size:13.5px;text-align:left;margin:10px 0 0;padding-left:18px"><li>Use <b>Chrome</b> (Android/computer) or <b>Safari</b> (iPhone), with internet for speech checking.</li><li>When the browser asks, tap <b>Allow</b> for the microphone.</li><li>On phones, wait for the red button, then speak.</li></ul>
 <div class="ar">استخدم كروم أو سفاري مع إنترنت، واسمح باستخدام الميكروفون، وانتظر الزر الأحمر ثم تكلّم.</div>
 <div class="row center" style="margin-top:12px"><button class="btn" data-act="closedrawer">Done</button></div>`)}
/* control bar: add the microphone button */
const _rc0=renderCtrl;renderCtrl=function(){_rc0();const g=$('#ctrl .grp:last-child');if(g&&!$('[data-act=micinfo]',g)){const b=document.createElement('button');b.className='ib';b.dataset.act='micinfo';b.innerHTML=ICON.mic+'<span>Mic</span>';g.prepend(b)}};
