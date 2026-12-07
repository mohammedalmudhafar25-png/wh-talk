/* ================= events ================= */
let GPH=0;
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;if(!['mic','say','dial','tk','bq','lpa','fm','cx','sml','smr','dq','lcspin','slow'].includes(a))SFX.tap();
 switch(a){
 case 'home':go('hub');break;
 case 'go':go(t.dataset.s);break;
 case 'acc':S.acc=t.dataset.v;save();renderCtrl();stopAudio();toast(S.acc==='US'?'American voices':'British voices');break;
 case 'rate':S.rate=+t.dataset.v;save();renderCtrl();AU.playbackRate=rate();{const v=$('#vid');if(v)v.playbackRate=rate()}break;
 case 'ar':S.ar=!S.ar;save();renderCtrl();break;
 case 'sfx':S.sfx=!S.sfx;save();renderCtrl();break;
 case 'save':save();toast('Progress saved on this device ✓');break;
 case 'restart':modal(`<h3 class="hd">Start the lesson again?</h3><p>Your stars and progress will reset. Your voice recordings stay saved.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="closedrawer">Cancel</button><button class="btn red" data-act="doreset">Restart</button></div>`);break;
 case 'doreset':S.prog=JSON.parse(JSON.stringify(DEF.prog));save();$('#drawer').className='drawer';go('hub');toast('Fresh start!');break;
 case 'closedrawer':$('#drawer').className='drawer';stopAudio();{const tv=$('#tvv');if(tv)tv.pause()}break;
 case 'recs':openRecs();break;
 case 'recplay':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);if(t.classList.contains('on'))stopAudio();else playBlob(r.blob,t);break}
 case 'recdl':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);const u=URL.createObjectURL(r.blob),l=document.createElement('a');l.href=u;l.download=r.label.replace(/[^\w]+/g,'_')+(r.blob.type.includes('mp4')?'.m4a':'.webm');document.body.appendChild(l);l.click();l.remove();break}
 case 'recdel':{await recDel(t.closest('.recrow').dataset.key);openRecs();break}
 case 'myrec':if(t.classList.contains('on'))stopAudio();else if(lastCap&&lastCap.blob)playBlob(lastCap.blob,t);break;
 case 'say':toggleBtnPlay(t,t.dataset.id);break;
 case 'dial':playDial(t.dataset.id,t);break;
 case 'mic':micToggle(t);break;
 case 'gl':{const i=+t.dataset.g,g=D.GLOSS[i];modal(`<div class="hd" style="font-size:26px">${esc(g[0])}</div><div class="ar" style="font-size:22px;display:block">${g[1]}</div><p style="margin:8px 0"><i>${esc(g[2])}</i></p><div style="display:flex;gap:8px;justify-content:center"><button class="play" data-act="say" data-id="gl${i}">${ICON.play}</button><button class="btn" data-act="closedrawer">Close</button></div>`);setTimeout(()=>play('gl'+i),150);break}
 case 'slow':{const k=aKey(t.dataset.id);if(k)playSrc(AUD[k],t,0.72);break}
 case 'tog':$(t.dataset.t).classList.toggle('hidden');break;
 /* m1 */
 case 'brnav':{const d=+t.dataset.v;if(BR.i+d>9){SFX.win();toast('Briefing complete! 🚀');go('hub');break}BR.i=Math.max(0,BR.i+d);NAV++;stopAudio();brRender();break}
 case 'brshow':brModel();break;
 /* m2 */
 case 'vplay':{const vd=$('#vid');if(vd.paused){vd.muted=false;vd.playbackRate=1;vd.play().catch(()=>{});t.innerHTML=ICON.pause+' Pause'}else{vd.pause();t.innerHTML=ICON.play+' Watch'}vd.onended=()=>{t.innerHTML=ICON.redo+' Watch again'};break}
 case 'vslow':{const vd=$('#vid');vd.muted=false;vd.playbackRate=.75;vd.currentTime=0;vd.play().catch(()=>{});break}
 case 'vsub':{const s=$('#sub');s.classList.toggle('hidden');t.textContent='💬 Subtitles: '+(s.classList.contains('hidden')?'off':'on');break}
 case 'tk':{if(TX.chk)break;const i=+t.dataset.i;TX.ans[i]=t.dataset.v;$$(`.txm[data-i="${i}"] .tick`).forEach(b=>b.classList.toggle('sel',b===t));SFX.tap();break}
 case 'txcheck':txCheck();break;
 case 'bq':bqAns(t);break;
 /* m3 */
 case 'dub':dubStart(t);break;
 case 'dubplay':dubPlay();break;
 case 'orig':{const vd=$('#vid');const a=$('#dubaudio');if(a)a.pause();vd.muted=false;vd.volume=S.vol;vd.currentTime=0;vd.play().catch(()=>{});break}
 /* m4 */
 case 'lpa':lpAns(t);break;
 case 'lpnext':LP.k++;lpRender();break;
 case 'lpagain':LP={order:shuf([...Array(D.CLUES.length).keys()]).slice(0,10),k:0,score:0};lpRender();break;
 case 'fm':{const i=+t.dataset.i,f=D.FORMS[i];if(t.dataset.v===f[1]){$$(`.chq[data-f="${i}"] .opt`).forEach(o=>o.disabled=true);t.classList.add('ok');$(`.chq[data-f="${i}"] .blank`).textContent=f[1];$(`.chq[data-f="${i}"] .blank`).classList.add('fill');if(!S.prog.m4.fm[i]){S.prog.m4.fm[i]=1;save();teamAward(1)}SFX.ok();play('fm'+i)}else{t.classList.add('no','shake');t.disabled=true;SFX.no();react(false)}break}
 case 'cx':{const i=+t.dataset.i,c=D.CTX[i];$$(`.chq[data-c="${i}"] .opt`).forEach(o=>{o.disabled=true;if(o.dataset.v===c[2])o.classList.add('ok')});const ok=t.dataset.v===c[2];if(!ok)t.classList.add('no');$(`.chq[data-c="${i}"] .cxar`).classList.remove('hidden');if(ok&&!S.prog.m4.cx[i]){S.prog.m4.cx[i]=1;save();teamAward(1)}ok?SFX.ok():SFX.no();break}
 case 'sycheck':{let tot=0;const out=D.SYNX.map((s,i)=>{const got=$('#sy'+i).value.toLowerCase().split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);const good=got.filter(g=>s[1].includes(g));tot+=good.length?1:0;return `<div><b>${esc(s[0])}</b>: ${got.map(g=>`<span class="chip ${s[1].includes(g)?'ok':'no'}">${esc(g)}</span>`).join('')||'—'} <small>Ideas: ${s[1].slice(0,5).join(', ')}</small></div>`}).join('');tot===3?SFX.win():SFX.tap();if(tot===3){S.prog.m4.sy=1;save()}$('#syres').innerHTML=`<div class="fb pop">${out}</div>`;break}
 /* m5 */
 case 'sml':case 'smr':smTap(t);break;
 /* m6 */
 case 'dlplay':dlPlay(t);break;
 case 'dq':{const i=+t.dataset.i,q=D.DLGQ[i];$$(`.chq[data-d="${i}"] .opt`).forEach(o=>{o.disabled=true;if(o.dataset.v===q[1][0])o.classList.add('ok')});const ok=t.dataset.v===q[1][0];if(!ok)t.classList.add('no');ok?SFX.ok():SFX.no();const done=$$('.chq[data-d] .opt.ok').length;if(done===4&&$$('.chq[data-d] .opt.no').length<=1){S.prog.m6.q=1;save();teamAward(1)}break}
 case 'role':CM.role=t.dataset.v;$$('[data-act=role]').forEach(b=>b.classList.toggle('sec',b!==t));rpRun();break;
 case 'lvl':CM.lvl=+t.dataset.v;$$('[data-act=lvl]').forEach(b=>b.classList.toggle('on',b===t));if(CM.role){NAV++;stopAudio();capStop(true);rpRun()}break;
 case 'rpskip':capStop(true);{const tk=TASKS[t.dataset.k];tk&&tk.done&&tk.done({silent:true})}break;
 case 'rpgo':rpRun();break;
 /* m7 */
 case 'tbsc':{const i=+t.dataset.i;tbScene(i);break}
 case 'tbplay':{const vd=$('#tvid'),s=D.TIMBER[TB.i];vd.currentTime=s[0];TB.stopAt=s[1];vd.muted=false;vd.play().catch(()=>{});break}
 case 'tbw':{const ta=$('#tbs');ta.value=(ta.value.trim()+' '+t.dataset.v).trim();ta.focus();break}
 case 'tbsave':tbSave();break;
 case 'tbmodel':{const i=TB.i;$('#tbsr').innerHTML=`<div class="said pop"><button class="play sm" data-act="say" data-id="ts${i}">${ICON.play}</button> ${glossify(D.TIMBER[i][4])}</div>`;play('ts'+i);break}
 case 'tbjoin':{const p=S.prog.m7;const j=D.TIMBER.map((s,i)=>p.txt[i]||'').filter(Boolean).join(' ');if(!j){toast('Save some scene sentences first');break}const ta=$('#tbtxt');ta.value=(ta.value.trim()?ta.value.trim()+' ':'')+j;tbLive();break}
 case 'tbcheck':tbCheck();break;
 case 'tbnar':tbNarrate(t);break;
 case 'tbwatch':tbWatch();break;
 case 'wifc':{const x=$('#wif').value,w=toks(x).length,c=/\b(if|would|could)\b/i.test(x),coop=/(together|help|cooperat|share|team)/i.test(x);TASKS.wifs={free:true,target:x,maxMs:60000,label:'What if…'};$('#wifr').innerHTML=`<div class="fb pop"><span class="chip ${w>=20?'ok':'no'}">${w>=20?'✓':'✗'} 20+ words (${w})</span><span class="chip ${c?'ok':'no'}">${c?'✓':'✗'} if / would / could</span><span class="chip ${coop?'ok':'no'}">${coop?'✓':'✗'} teamwork idea</span>${w>=20?`<p style="font-weight:700;margin:6px 0">🗣 Now say it!</p>${micHTML('wifs')}`:''}</div>`;(w>=20&&c)?SFX.ok():SFX.tap();break}
 /* m8 */
 case 'ipi':IP.i=+t.dataset.i;NAV++;stopAudio();ipRender();break;
 case 'iptype':{const x=$('#ipt').value.trim();if(toks(x).length<3){toast('Type a full sentence');break}ipResult(x);break}
 case 'ipnext':if(IP.i<14){IP.i++;NAV++;ipRender()}else{SFX.win();confetti();toast('Interpreter mission complete!');go('hub')}break;
 /* m9 */
 case 'cls':{S.cls=Math.max(2,Math.min(60,clsN()+ +t.dataset.v));save();$('#clsn').textContent=S.cls;LC.bag=[];break}
 case 'lcspin':stopAudio();capStop(true);lcSpin();break;
 case 'lcf':{const q=LC.cur.qi;$('#lcfb').innerHTML=`<div class="said pop"><button class="play sm" data-act="say" data-id="tf${q}">${ICON.play}</button> ${esc(D.TALK[q][1])}</div>`;play('tf'+q);break}
 case 'lcpt':lcPt(t.dataset.v);break;
 /* team */
 case 'tsetup':teamSetup();break;
 case 'tnum':{const n=+t.dataset.v;$('#sheet').dataset.tn=n;$$('[data-act=tnum]').forEach(b=>b.classList.toggle('on',b===t));$$('#sheet .tin').forEach(i=>i.classList.toggle('hidden',+i.dataset.i>=n));break}
 case 'tstart':{const n=+$('#sheet').dataset.tn,old=(S.team&&S.team.teams)||[];S.team={on:true,teams:$$('#sheet .tin').slice(0,n).map((i,j)=>({n:i.value.trim()||TDEF[j],s:(old[j]||{}).s||0})),act:Math.min((S.team&&S.team.act)||0,n-1),big:$('#tbig').checked};save();$('#drawer').className='drawer';renderCtrl();renderTeam();banner(teamName()+' starts!',TCOL[S.team.act]);break}
 case 'toff':S.team.on=false;save();$('#drawer').className='drawer';renderCtrl();renderTeam();toast('Team mode off');break;
 case 'treset':S.team.teams.forEach(x=>x.s=0);S.team.act=0;save();$('#drawer').className='drawer';renderTeam();toast('Scores reset');break;
 case 'tpick':S.team.act=+t.dataset.i;save();renderTeam();break;
 case 'tplus':{const x=S.team.teams[S.team.act];x.s++;save();renderTeam();break}
 case 'tminus':{const x=S.team.teams[S.team.act];x.s=Math.max(0,x.s-1);save();renderTeam();break}
 case 'trand':{let i=0;const L2=S.team.teams.length,stop=12+Math.floor(Math.random()*L2);const iv=setInterval(()=>{S.team.act=(S.team.act+1)%L2;renderTeam();tone(500+i*40,.05,'triangle',.06);if(++i>=stop){clearInterval(iv);save();SFX.clap();banner(teamName()+' · your turn!',TCOL[S.team.act])}},110);break}
 case 'tpodium':if(teamOn())podium();break;
 }});
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'){$('#drawer').className='drawer';stopAudio();const tv=$('#tvv');if(tv)tv.pause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();capStop()}});
renderCtrl();renderTeam();go('hub');
