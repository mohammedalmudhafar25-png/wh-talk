/* ================= events ================= */
let GPH=0;
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;if(!['mic','say','dial','stn','tf','mfill','cho','rcj','rce','ccspin','sn','mta'].includes(a))SFX.tap();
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
 case 'gl':{const i=+t.dataset.g,g=D.GLOSS[i];modal(`<div class="hd" style="font-size:28px">${esc(g[0])}</div><div class="ar" style="font-size:22px;display:block">${g[1]}</div><div style="margin:8px 0;color:var(--muted)">${g[2].map(esc).join(' · ')}</div><div style="display:flex;gap:8px;justify-content:center"><button class="play" data-act="say" data-id="gw${i}">${ICON.play}</button><button class="btn" data-act="closedrawer">Close</button></div>`);setTimeout(()=>play('gw'+i),150);break}
 /* a1 */
 case 'sn':{const n=+t.dataset.n;$$('.sn').forEach(e=>e.classList.toggle('cur',e===t));play('st'+n).then(()=>t.classList.remove('cur'));break}
 case 'readall':readAll(t);break;
 case 'readp':readP(+t.dataset.p);break;
 case 'sqstart':SQ={i:0,t:390,wrong:0,ans:0};sqRender();$('#snz').scrollIntoView({behavior:'smooth',block:'start'});break;
 case 'tf':tfAns(t.dataset.v);break;
 case 'tfnext':SQ.i++;SQ.ans=0;sqRender();break;
 /* a2 */
 case 'pdplay':pdPlay(t);break;
 case 'stn':stnTap(t);break;
 case 'pdtx':$('#pdtx').classList.toggle('hidden');break;
 case 'mtw':PD.match.pick=+t.dataset.i;mtRender();break;
 case 'mta':mtA(+t.dataset.i);break;
 /* a3 */
 case 'dppick':{const i=DP.slots.indexOf(null);if(i>=0){DP.slots[i]=+t.dataset.k;DP.mark=null;SFX.flip();dpRender()}break}
 case 'dpun':{const i=+t.dataset.i;if(DP.slots[i]!==null&&!DP.ok){DP.slots[i]=null;DP.mark=null;dpRender()}break}
 case 'dpcheck':dpCheck();break;
 case 'dpreset':DP.slots=Array(9).fill(null);DP.mark=null;DP.ok=false;$('#dpres').innerHTML='';dpRender();break;
 case 'dpsay':dpSay(+t.dataset.i,t.dataset.w);break;
 /* a4 */
 case 'ibtab':IB.tab=t.dataset.v;ibTab();break;
 case 'mail':mailOpen(+t.dataset.i);break;
 case 'mfill':mailFill(t);break;
 case 'mailnext':{const nx=D.FILL.findIndex((f,i)=>!S.prog.a4.fill[i]);if(nx<0){toast('Inbox zero! All emails sent 🎉');SFX.win();ibTab()}else{ibTab();setTimeout(()=>mailOpen(nx),50)}break}
 case 'cho':{const i=+t.dataset.i,c=D.CHOOSE[i];if(t.dataset.v===c[1][0]){$$(`.chq[data-i="${i}"] .opt`).forEach(o=>{o.disabled=true});t.classList.add('ok');$(`.chq[data-i="${i}"] .blank`).textContent=c[1][0];if(!S.prog.a4.ch[i]){S.prog.a4.ch[i]=1;save();teamAward(1)}SFX.ok();play('ch'+i)}else{t.classList.add('no','shake');t.disabled=true;SFX.no();react(false)}break}
 case 'famcheck':famCheck();break;
 case 'famshow':$$('.fin').forEach(x=>{x.value=D.FAM[+x.dataset.r][+x.dataset.c][0];x.classList.add('ok')});$$('.fsel').forEach(s=>{s.value=D.FAM[+s.dataset.r][3]});break;
 /* a5 */
 case 'rcj':rcJar(t);break;
 case 'rce':rcEnd(t);break;
 case 'rcnext':RC.k++;rcRender();break;
 case 'rcagain':RC={order:shuf([...Array(D.ASIF.length).keys()]),k:0};rcRender();break;
 case 'owncheck':ownCheck();break;
 /* a6 */
 case 'gyi':GY.i=+t.dataset.i;stopAudio();NAV++;gyRender();break;
 case 'gyshow':GY.show=!GY.show;$('#arbox').classList.toggle('blur',!GY.show);t.textContent=GY.show?'🙈 Hide Arabic':'👀 Show Arabic (help)';break;
 case 'gystart':gyStart(t);break;
 case 'gynext':if(GY.i<14){GY.i++;NAV++;gyRender()}else{SFX.win();confetti();toast('Workout complete! 💪');go('hub')}break;
 case 'gymine':{const n=NAV;for(const bl of GY.blobs){if(n!==NAV||!bl)continue;await playBlob(bl)}break}
 /* a7 */
 case 'thr':NAV++;thrOpen(t.dataset.v);break;
 case 'vnote':if(t.classList.contains('on'))stopAudio();else playSrc(t.dataset.u,t,1);break;
 /* a8 */
 case 'ncheck':nCheck();break;
 case 'model':$('#model').classList.toggle('hidden');break;
 /* a9 */
 case 'cls':{S.cls=Math.max(2,Math.min(60,clsN()+ +t.dataset.v));save();$('#clsn').textContent=S.cls;CC.bag=[];break}
 case 'ccspin':stopAudio();capStop(true);ccSpin();break;
 case 'ccpt':ccPt(t.dataset.v);break;
 /* team */
 case 'tsetup':teamSetup();break;
 case 'tnum':{const n=+t.dataset.v;$('#sheet').dataset.tn=n;$$('[data-act=tnum]').forEach(b=>b.classList.toggle('on',b===t));$$('.tin').forEach(i=>i.classList.toggle('hidden',+i.dataset.i>=n));break}
 case 'tstart':{const n=+$('#sheet').dataset.tn,old=(S.team&&S.team.teams)||[];S.team={on:true,teams:$$('.tin').slice(0,n).map((i,j)=>({n:i.value.trim()||TDEF[j],s:(old[j]||{}).s||0})),act:Math.min((S.team&&S.team.act)||0,n-1),big:$('#tbig').checked};save();$('#drawer').className='drawer';renderCtrl();renderTeam();banner(teamName()+' starts!',TCOL[S.team.act]);break}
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
