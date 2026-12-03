/* ================= events ================= */
let GPH=0;
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;if(!['mic','say','dial','shecho','shghost','leaf','stone','roll','egopt','hxopt'].includes(a))SFX.tap();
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
 case 'say':{const v=$('#vid');if(v&&!v.paused&&!CL)v.pause();toggleBtnPlay(t,t.dataset.id);break}
 case 'dial':playDial(t.dataset.id,t);break;
 case 'mic':micToggle(t);break;
 /* s1 */
 case 'pdesc':pzDesc(t.dataset.k);break;
 case 'pslot':{const i=PZ.slots.indexOf(null);if(i>=0){PZ.slots[i]=t.dataset.k;SFX.flip();pzRender()}break}
 case 'punslot':{const i=+t.dataset.i;if(PZ.slots[i]){PZ.slots[i]=null;pzRender()}break}
 case 'pcheck':pzCheck();break;
 case 'preset':PZ.slots=[null,null,null,null];$('#pres').innerHTML='';pzRender();break;
 case 'ptime':pzTime();break;
 /* s2 */
 case 'cstart':clStart();break;
 case 'cstop':clEnd();break;
 /* s3 */
 case 'egg':eggOpen(+t.dataset.i);break;
 case 'egopt':eggOpt(t);break;
 case 'egnext':{let n=(EG.i+1)%20;for(let k=0;k<20;k++){if((S.prog.s3[(EG.i+1+k)%20]||0)<2){n=(EG.i+1+k)%20;break}}EG.done=0;eggOpen(n);break}
 /* s4 */
 case 'gpgo':GP=+t.dataset.i;GPH=0;gpRender();break;
 case 'ghint':{const ans=D.GAPS[GP][1][0];GPH=1;const inp=$('#gin');inp.value=ans.slice(0,Math.min(ans.length-1,(inp.value.length||0)+1));gpType(inp.value);inp.focus();break}
 case 'gshow':gpDone(false,true);break;
 case 'gnext':if(GP<13){GP++;GPH=0;gpRender()}else{SFX.win();toast('All 14 footprints done!');go('hub')}break;
 /* s5 */
 case 'stgo':ST={i:+t.dataset.i};stRender();break;
 case 'stone':stoneTap(t);break;
 case 'stnext':if(ST.i<13){ST={i:ST.i+1};stRender()}else{toast('You crossed all 14 rivers!');go('hub')}break;
 /* s6 */
 case 'vctab':VC.tab=t.dataset.v;$$('.tab.cave').forEach(b=>b.classList.toggle('on',b===t));stopAudio();vcTab();break;
 case 'shecho':shEcho(+t.dataset.k);break;
 case 'shghost':shGhost(+t.dataset.k);break;
 case 'duet':duet(+t.dataset.k);break;
 case 'dubgo':go('s6',{s:t.dataset.s,r:t.dataset.r});break;
 case 'dubback':VC.tab='dub';go('s6');break;
 case 'dubrun':stopAudio();dubRun();break;
 case 'dubseg':{const j=+t.dataset.j;if(L[DB4.sc.segs[j][0]].spk===DB4.role){stopAudio();dubRun(j)}else{subShow(j,false);play('r'+DB4.sc.segs[j][0])}break}
 case 'dubprem':dubPrem();break;
 /* s7 */
 case 'roll':stopAudio();tkRoll();break;
 case 'tcat':stopAudio();tkRoll(t.dataset.v);break;
 /* s8 */
 case 'ins':{const ta=$('#sumt');const v=t.dataset.v;ta.value=(ta.value.trim()?ta.value.trim()+' ':'')+v+' ';ta.focus();sumLive();break}
 case 'sumcheck':sumCheck();break;
 /* hw */
 case 'hwchk':hwChk(+t.dataset.i);break;
 case 'hwself':{const i=+t.dataset.i;S.prog.hw[i]=t.dataset.v==='1'?1:0;save();t.parentElement.innerHTML=t.dataset.v==='1'?'<span class="chip ok">✓ Great! Done.</span>':'<span class="chip no">Try again: compare with the model and rewrite.</span>';if(t.dataset.v==='1'){SFX.ok();teamAward(1)}break}
 case 'hwcopy':{const txt=D.HW.map((h,i)=>(i+1)+'. '+(S.prog.hw.ans[i]||'')).join('\n');try{await navigator.clipboard.writeText(txt);toast('Copied! Paste it in WhatsApp or your notebook.')}catch(e){modal(`<textarea style="min-height:240px">${esc(txt)}</textarea><div style="margin-top:8px"><button class="btn" data-act="closedrawer">Close</button></div>`)}break}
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
document.addEventListener('pointerdown',e=>{const lf=e.target.closest('.leaf');if(lf){e.preventDefault();leafTap(lf)}},{capture:true});
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'){$('#drawer').className='drawer';stopAudio();const tv=$('#tvv');if(tv)tv.pause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();capStop();const v=$('#vid');if(v)v.pause();if(CL)clEnd()}});
renderCtrl();renderTeam();go('hub');
