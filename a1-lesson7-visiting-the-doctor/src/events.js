/* ================= events ================= */
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;if(!['mic','say','sayx','dial','gl','reconly'].includes(a))SFX.tap();
 switch(a){
 case 'home':go('hub');break;
 case 'go':go(t.dataset.s);break;
 case 'acc':S.acc=t.dataset.v;save();renderCtrl();stopAudio();toast(S.acc==='US'?'American voices':'British voices');break;
 case 'rate':S.rate=+t.dataset.v;save();renderCtrl();AU.playbackRate=rate();$$('video').forEach(v=>v.playbackRate=rate());break;
 case 'ar':S.ar=!S.ar;save();renderCtrl();break;
 case 'sfx':S.sfx=!S.sfx;save();renderCtrl();break;
 case 'save':save();toast('Progress saved on this device ✓');break;
 case 'restart':modal(`<h3 class="hd">Start the clinic visit again?</h3><p>Your stars and progress will reset. Your voice recordings stay saved.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn sec" data-act="closedrawer">Cancel</button><button class="btn red" data-act="doreset">Restart</button></div>`);break;
 case 'doreset':S.prog=JSON.parse(JSON.stringify(DEF.prog));save();$('#drawer').className='drawer';go('hub');toast('Fresh start!');break;
 case 'closedrawer':$('#drawer').className='drawer';stopAudio();break;
 case 'recs':openRecs();break;
 case 'recplay':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);if(t.classList.contains('on'))stopAudio();else playBlob(r.blob,t);break}
 case 'recdl':{const r=openRecs.list.find(x=>x.key===t.closest('.recrow').dataset.key);const f=new File([r.blob],r.label.replace(/[^\w]+/g,'_').slice(0,50)+(r.blob.type.includes('mp4')?'.m4a':'.webm'),{type:r.blob.type});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'My English recording'});break}}catch(err){if(err.name==='AbortError')break}const u=URL.createObjectURL(f),l=document.createElement('a');l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove();break}
 case 'recdel':{await recDel(t.closest('.recrow').dataset.key);openRecs();break}
 case 'myrec':{const b=CAPS[t.dataset.k]||(lastCap&&lastCap.blob);if(t.classList.contains('on'))stopAudio();else if(b)playBlob(b,t);break}
 case 'reconly':recOnly(t);break;
 case 'shmy':{const k=t.dataset.k;shareBlob(CAPS[k]||(lastCap&&lastCap.blob),(TASKS[k]&&TASKS[k].label)||k);break}
 case 'say':toggleBtnPlay(t,t.dataset.id);break;
 case 'sayx':NAV++;t.classList.add('flashp');setTimeout(()=>t.classList.remove('flashp'),600);play(t.dataset.id);break;
 case 'dial':playDial(t.dataset.id,t);break;
 case 'mic':micToggle(t);break;
 case 'gl':{e.stopPropagation();const i=+t.dataset.g,g=D.GLOSS[i];modal(`<div class="hd" style="font-size:30px">${esc(g[0])}</div><div class="ar" style="font-size:24px;display:block">${g[1]}</div><div class="ex" style="cursor:default;margin:10px 0">${esc(D.WORDEX[i])}</div><div style="display:flex;gap:8px;justify-content:center"><button class="play" data-act="say" data-id="gw${i}">${ICON.play}</button><button class="play blue" data-act="say" data-id="wx${i}">${ICON.play}</button><button class="btn" data-act="closedrawer">Close</button></div>`);playSeq(['gw'+i,'wx'+i]);break}
 case 'tsetup':teamSetup();break;
 case 'tnum':{const n=+t.dataset.v;$('#sheet').dataset.tn=n;$$('[data-act=tnum]').forEach(b=>b.classList.toggle('on',b===t));$$('.tin').forEach(i=>i.classList.toggle('hidden',+i.dataset.i>=n));break}
 case 'tstart':{const n=+$('#sheet').dataset.tn,old=(S.team&&S.team.teams)||[];S.team={on:true,teams:$$('.tin').slice(0,n).map((i,j)=>({n:i.value.trim()||TDEF[j],s:(old[j]||{}).s||0})),act:Math.min((S.team&&S.team.act)||0,n-1),big:$('#tbig').checked};save();$('#drawer').className='drawer';renderCtrl();renderTeam();banner(teamName()+' starts!',TCOL[S.team.act]);S.mode=S.team.teams.length===2&&S.pairNames&&S.team.teams[0].n===S.pairNames[0]?'pairs':'groups';save();rerender();break}
 case 'toff':S.team.on=false;S.mode='solo';save();$('#drawer').className='drawer';renderCtrl();renderTeam();toast('Team mode off');rerender();break;
 case 'treset':S.team.teams.forEach(x=>x.s=0);S.team.act=0;save();$('#drawer').className='drawer';renderTeam();toast('Scores reset');break;
 case 'tpick':S.team.act=+t.dataset.i;save();renderTeam();break;
 case 'tplus':{const x=S.team.teams[S.team.act];x.s++;save();renderTeam();break}
 case 'tminus':{const x=S.team.teams[S.team.act];x.s=Math.max(0,x.s-1);save();renderTeam();break}
 case 'trand':{let i=0;const L2=S.team.teams.length,stop=12+Math.floor(Math.random()*L2);const iv=setInterval(()=>{S.team.act=(S.team.act+1)%L2;renderTeam();tone(500+i*40,.05,'triangle',.06);if(++i>=stop){clearInterval(iv);save();SFX.clap();banner(teamName()+' · your turn!',TCOL[S.team.act])}},110);break}
 case 'tpodium':if(teamOn())podium();break;
 }});
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'){$('#drawer').className='drawer';stopAudio()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();capStop();$$('video').forEach(v=>v.pause())}});
renderCtrl();renderTeam();go('hub');
