
// ================= events =================
const SEC = () => ({ s1: 's1', s2: 's2', s3: 's3' })[S.view] || 'g';
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (!e.target.closest('#gpop') && !e.target.closest('.gw')) closePop();
  if (!e.target.closest('.sheetmenu') && !e.target.closest('[data-a=menu]')) $$('.sheetmenu').forEach(m => m.remove());
  if (!t) return;
  const a = t.dataset.a; SFX.init(); if (BOOST.ctx && BOOST.ctx.state === 'suspended') BOOST.ctx.resume();
  switch (a) {
    case 'go': go(t.dataset.v); break;
    case 'home': go('home'); break;
    case 'setup': if (S.view !== 'home') go('home'); setTimeout(() => $('#setupBox') && $('#setupBox').scrollIntoView({ behavior: 'smooth', block: 'center' }), 100); break;
    case 'mode': setMode(t.dataset.v); $('#setupBox').innerHTML = setupHTML(); SFX.play('snap'); break;
    case 'teamPlus': if (S.players.length < 4) { S.players.push({ n: 'Team ' + 'ABCD'[S.players.length], p: 0 }); save(); scoreBar(); $('#setupBox').innerHTML = setupHTML(); } break;
    case 'teamMinus': if (S.players.length > 2) { S.players.pop(); S.turn = 0; save(); scoreBar(); $('#setupBox').innerHTML = setupHTML(); } break;
    case 'acc': { const was = PL && PL.state === 'playing', one = was && PL.stopAt !== null; S.accent = t.dataset.v; save(); syncCtl(); if (PL && PL.state !== 'stopped') { stopAudio(); if (was) startAt(PL.cur, one); } break; }
    case 'ar': S.ar = !S.ar; save(); syncCtl(); toast(S.ar ? 'Arabic help on' : 'Arabic help off'); break;
    case 'fx': SFX.setOn(!SFX.on); syncCtl(); toast(SFX.on ? 'Sound effects on' : 'Sound effects off'); break;
    case 'mus': SFX.setMusic(!SFX.music); syncCtl(); toast(SFX.music ? 'Music on' : 'Music off'); break;
    case 'boost': { const L = [1, 1.5, 2, 3], n = L[(L.indexOf(BOOST.lvl) + 1) % L.length]; setBoost(n); toast(n > 1 ? `Sound boost ${Math.round(n * 100)}%` : 'Sound boost off'); SFX.play('tap'); break; }
    case 'teacher': teacherBtn(); break;
    case 'pinOk': pinOk(); break;
    case 'tRep': CUR.repeat && CUR.repeat(); break;
    case 'tSkip': clearTimeout(advT); if (REC.active) recStop(); CUR.skip && CUR.skip(); break;
    case 'tPlus': award(1, SEC(), 'teacher'); break;
    case 'tMinus': award(-1, SEC(), 'teacher'); SFX.play('bad'); break;
    case 'tTurn': nextTurn(); break;
    case 'recs': drawer(); $('#drawer').classList.add('open'); break;
    case 'recsClose': $('#drawer').classList.remove('open'); break;
    case 'recDel': recDel(t.dataset.id); break;
    case 'restart': modal(`${BULBY('oops')}<h3>Start again?</h3><p>All points will be cleared. Your recordings stay.</p><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="doRestart">Start again</button></div>`); break;
    case 'doRestart': { const m = S.mode, names = S.players.map(p => p.n), acc = S.accent, arr = S.ar; S = blank(); S.mode = m; S.accent = acc; S.ar = arr; S.players = names.map(n => ({ n, p: 0 })); save(); $$('.modal').forEach(x => x.remove()); go('home'); break; }
    case 'mclose': $$('.modal').forEach(m => m.remove()); break;
    case 'menu': { $$('.sheetmenu').forEach(m => m.remove()); const m = document.createElement('div'); m.className = 'sheetmenu';
      m.innerHTML = `<div class="row">Story voice <div class="grp"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div></div>
        <div class="row">Speed <div class="grp"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div></div>
        <div class="row">Volume <input type="range" id="vol2" min="0" max="1" step="0.05" value="${SFX.vol}"></div>
        <div class="row"><button class="smallbtn" data-a="boost">${ICS('boost', ICON.vol)} Boost ${Math.round(BOOST.lvl * 100)}%</button><button class="smallbtn" data-a="ar">ع Arabic ${S.ar ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="mus">${ICON.music} Music ${SFX.music ? 'on' : 'off'}</button><button class="smallbtn" data-a="fx">${ICON.fx} Effects ${SFX.on ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="teacher">${ICS('teacher', '')} Teacher mode ${TEACH ? 'on' : 'off'}</button><button class="smallbtn" data-a="restart">${ICON.restart} Start again</button></div>`;
      document.body.appendChild(m); syncCtl(); break; }
    case 'gclose': closePop(); break;
    case 'gsay': say(t.dataset.g); break;
    case 'pace': { if (t.dataset.v) S.pace = t.dataset.v; else { const L = ['slow', 'mid', 'normal']; S.pace = L[(L.indexOf(S.pace) + 1) % 3]; toast('Speed: ' + PNM[S.pace], 900); } save(); syncCtl(); SFX.play('tap'); break; }
    // section 1
    case 'round': roundView(+t.dataset.i); break;
    case 'play': togglePlay(); break;
    case 'again': again(); break;
    case 'seg': segJump(t.dataset.k); break;
    case 'shadow': shadow(); break;
    case 'shOrig': startAt(PL.cur, true); break;
    case 'shX': $('#shadowBox').classList.add('hide'); break;
    case 'insv': if (PL && PL.state === 'playing') { audio.pause(); PL.state = 'paused'; playIcon(); } vo(hf(D.taskvo[curTask().type])); break;
    case 'nextTask': nextTask(); break;
    case 'redo': redo(); break;
    case 'catchFin': TASK.catch.fin(); break;
    case 'mL': matchClick('L', t.dataset.i); break;
    case 'mR': matchClick('R', t.dataset.i); break;
    case 'mcq': TASK.mcq.pick(t.dataset.i, t.dataset.j); break;
    case 'typeCheck': TASK.type.check(t.dataset.i); break;
    case 'tf': TASK.tf.pick(t.dataset.i, t.dataset.v); break;
    case 'bank': TASK.memphrase.bank(t.dataset.w); break;
    case 'mean': TASK.memphrase.mean(t.dataset.v); break;
    case 'fwHint': TASK.findword.hint(); break;
    case 'fwShow': TASK.findword.show(); break;
    case 'chainL': TASK.chain.listen(); break;
    case 'chainIn': TASK.chain.put(t.dataset.k, true); break;
    case 'chainOut': TASK.chain.put(t.dataset.k, false); break;
    case 'form': TASK.forms.pick(t.dataset.j); break;
    // section 2
    case 'tip': { const s = S.s2, i = +t.dataset.i; if (s.picked.includes(i)) s.picked = s.picked.filter(x => x !== i); else s.picked.push(i); save(); SFX.play('snap'); const y = scrollY; s2View(); if (s.picked.length < 3) scrollTo(0, y); else scrollTo(0, 0); break; }
    case 'tipv': narr.pause(); vo(tv(+t.dataset.i)); break;
    case 'tipsAgain': S.s2.picked = []; S.s2.done = []; save(); steps(); s2View(); break;
    // section 3
    case 'q3': if (REC.active) recStop(); clearInterval(tmr); S.s3.q = +t.dataset.i; save(); SFX.play('flip'); s3View(); break;
    case 'draw': draw(); break;
    case 'think': think(); break;
    case 's3rec': s3rec(); break;
    case 'live': if (REC.active) break; S.view === 's2' ? boostPanel(null) : scorePanel(null); break;
    case 'chYes': if (S.s3.pending) S.s3.pending.ch = 1; $$('.yn button').forEach(b => b.classList.toggle('on', b === t)); SFX.play('tap'); break;
    case 'chNo': if (S.s3.pending) S.s3.pending.ch = 0; $$('.yn button').forEach(b => b.classList.toggle('on', b === t)); SFX.play('tap'); break;
    case 'rate': setRate(+t.dataset.n); break;
    case 's3save': s3save(); break;
    case 'rung': S.s3.rung = t.dataset.k; save(); SFX.play('tap'); { const c = $('.coach'); if (c) c.outerHTML = coachLeft(S.s3.q); } break;
    case 'phr': { try { voice.pause(); narr.src = AU(`ph_${t.dataset.k}${t.dataset.n}.mp3`); narr.play().catch(() => {}); } catch (e) {} break; }
    case 'model': S.s3.model = S.s3.model || {}; S.s3.model[S.s3.q] = 1; save(); { const c = $('.coach'); if (c) c.outerHTML = coachLeft(S.s3.q); } SFX.play('reveal'); mPlay(0, true); break;
    case 'mAll': mPlay(0, true); break;
    case 'mPlay': mPlay(+t.dataset.n, false); break;
    case 'mSay': shadowSay(+t.dataset.n, t); break;
    case 'pw': pw(t.dataset.w); break;
    case 'tts': speakTTS(t.dataset.t); break;
    case 'selfLad': { t.classList.toggle('y'); t.textContent = (t.classList.contains('y') ? '✓ ' : '☐ ') + t.textContent.slice(2); if (S.s3.pending) { S.s3.pending.st = $$('.ladchk .lc.y').length; const sp = $('#stpts'); if (sp) sp.textContent = '+' + S.s3.pending.st; } break; }
    case 'redoQ': delete S.s3.done[S.s3.q]; save(); s3View(); break;
    // game
    case 'gStart': gStart(); break;
    case 'gPick': gPick(+t.dataset.i); break;
    case 'gSent': award(1, 'g', 'sentence'); t.remove(); break;
    case 'gNext': nextTurn(); gView(); gStart(); break;
    case 'dlres': { const lines = [`Super Memory: results (${new Date().toLocaleDateString()})`, '', ...S.players.map(p => `${p.n}: ${p.p} points`), '', `Listen & Read: ${S.pts.s1}`, ...D.rounds.map((r, i) => `   ${r.title}: ${S.rounds[i].done ? Math.round((S.rounds[i].avg || 0) * 100) + '%' : 'not finished'}`), `Memory Boosters: ${S.pts.s2}`, `Talk Time: ${S.pts.s3} (${s3N()} questions)`, `Memory Flash: ${S.pts.g}`, `Best streak: ${S.best}`];
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain' })); a2.download = 'Super Memory - results.txt'; document.body.appendChild(a2); a2.click(); a2.remove(); break; }
  }
}, true);
// taps on the story text: catch a word, prove a sentence, or open a word meaning
document.addEventListener('click', e => {
  const g = e.target.closest('.gw'), tx = e.target.closest('#text');
  if (tx && S.view === 's1' && !RS().done) { const t = curTask();
    if (t.type === 'catch' && !taskState().complete) { const w = e.target.closest('.tgt'); if (w) { TASK.catch.tap(w); return; } }
    if (t.type === 'tf' && PL.picking !== null) { const s = e.target.closest('.s'); if (s) { TASK.tf.prove(s.dataset.sid); return; } } }
  if (g) gpop(g);
});
document.addEventListener('input', e => {
  if (e.target.id === 'fwin') { TASK.findword.input(e.target); return; }
  if (e.target.id === 'vol' || e.target.id === 'vol2') { SFX.setVol(+e.target.value); syncCtl(); $$('#vol,#vol2').forEach(i => i.value = e.target.value); }
  if (e.target.matches('[data-pi]')) { S.players[+e.target.dataset.pi].n = e.target.value.trim() || ('Team ' + (+e.target.dataset.pi + 1)); save(); scoreBar(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); $$('.modal,.sheetmenu').forEach(m => m.remove()); $('#drawer').classList.remove('open'); } if (e.key === 'Enter' && $('#pin')) pinOk(); if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tyin')) TASK.type.check(e.target.dataset.i); if (e.key === ' ' && S.view === 's1' && !/INPUT|BUTTON/.test(e.target.tagName) && !$('.modal')) { e.preventDefault(); togglePlay(); } });
window.addEventListener('pagehide', () => { save(); });

// ---------------- boot ----------------
syncCtl(); recLoad(); steps(); scoreBar(); tbar();
document.body.dataset.v = S.view; const V0 = VIEWS(); (V0[S.view] || home)();
window.__L18 = { S: () => S, PL: () => PL, TASK, analyze, BOOST, setBoost, audio, GM: () => GM, startAt };
})();
