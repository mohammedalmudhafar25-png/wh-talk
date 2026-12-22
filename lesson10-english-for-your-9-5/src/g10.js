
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
    case 'acc': S.accent = t.dataset.v; save(); syncCtl(); toast(S.accent === 'UK' ? 'British clues' : 'American clues', 1100); break;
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
    case 'restart': modal(`${CHR('yousif', 'worried', 'mchr')}<h3>Start again?</h3><p>All points will be cleared. Your recordings stay.</p><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="doRestart">Start again</button></div>`); break;
    case 'doRestart': { const m = S.mode, names = S.players.map(p => p.n), acc = S.accent, arr = S.ar, gn = S.g.names || []; S = blank(); S.g.names = gn; S.mode = m; S.accent = acc; S.ar = arr; S.players = names.map(n => ({ n, p: 0 })); save(); $$('.modal').forEach(x => x.remove()); go('home'); break; }
    case 'mclose': $$('.modal').forEach(m => m.remove()); break;
    case 'menu': { $$('.sheetmenu').forEach(m => m.remove()); const m = document.createElement('div'); m.className = 'sheetmenu';
      m.innerHTML = `<div class="row">Clue voice <div class="grp"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div></div>
        <div class="row">Speed <div class="grp"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div></div>
        <div class="row">Volume <input type="range" id="vol2" min="0" max="1" step="0.05" value="${SFX.vol}"></div>
        <div class="row"><button class="smallbtn" data-a="boost">${ICS('boost', ICON.vol)} Boost ${Math.round(BOOST.lvl * 100)}%</button><button class="smallbtn" data-a="ar">ع Arabic ${S.ar ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="mus">${ICON.music} Music ${SFX.music ? 'on' : 'off'}</button><button class="smallbtn" data-a="fx">${ICON.fx} Effects ${SFX.on ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="teacher">${ICS('teacher', '')} Teacher mode ${TEACH ? 'on' : 'off'}</button><button class="smallbtn" data-a="restart">${ICON.restart} Start again</button></div>`;
      document.body.appendChild(m); syncCtl(); break; }
    case 'gclose': closePop(); break;
    case 'pace': { if (t.dataset.v) S.pace = t.dataset.v; else { const L = ['slow', 'mid', 'normal']; S.pace = L[(L.indexOf(S.pace) + 1) % 3]; toast('Speed: ' + PNM[S.pace], 900); } narr.defaultPlaybackRate = PACE[S.pace]; save(); syncCtl(); SFX.play('tap'); break; }
    // video
    case 'vPlay': VP.toggle(); break;
    case 'vAgain': VP.again(); break;
    case 'vBack': VP.back(); break;
    case 'vRate': VP.speed(); break;
    case 'vFull': VP.full(); break;
    // section 1
    case 'tab1': S.s1.tab = t.dataset.v; save(); if (S.view !== 's1') go('s1'); else s1View(); SFX.play('flip'); break;
    case 'set': S.s1.set = +t.dataset.i; save(); SFX.play('drawer'); s1View(); break;
    case 'obj': if (X.m === 'test') testTap(t.dataset.k); else if (X.m === 'learn') { SFX.play('tap'); wordCard(W[t.dataset.k]); } else wsay(t.dataset.k); break;
    case 'wsay': wsay(t.dataset.k); break;
    case 'wex': seq(['e_' + t.dataset.k]); break;
    case 'wmic': wordMic(t.dataset.k, t); break;
    case 'testGo': testStart(); break;
    case 'testSay': testSay(); break;
    case 'vanGo': vanGo(); break;
    case 'vanP': vanPick(t.dataset.k, t); break;
    case 'vanNext': nextTurn(); vanGo(); break;
    case 'vanS': award(1, 's1', 'sentence'); t.remove(); break;
    case 'drawGo': S.s1.dw = 1; save(); soft(); drawV(); break;
    case 'reVid': S.s1.dw = 0; soft(); drawV(); break;
    case 'col': X.col = t.dataset.c; $$('.cdot').forEach(b => b.classList.toggle('on', b === t)); break;
    case 'cUndo': if (!X.done) { X.st.pop(); cvPaint(); } break;
    case 'cClear': if (!X.done) { X.st = []; cvPaint(); SFX.play('paper'); } break;
    case 'dCheck': drawCheck(); break;
    case 'dHint': { const w = W[X.k].w; X.h = Math.min(w.length, (X.h || 0) + 1); $('#dfb').innerHTML = `<p class="hintw">${[...w].map((c, n) => c === ' ' ? '&nbsp;&nbsp;' : n < X.h ? c : '_').join(' ')}</p>`; SFX.play('tap'); break; }
    case 'dShow': drawCheck(true); break;
    case 'dNext': S.s1.di++; save(); nextTurn(); soft(); drawV(); break;
    case 'drawAgain': S.s1.di = 0; S.s1.draw = {}; S.s1.dw = 1; save(); drawV(); break;
    case 'galSave': galSave(); break;
    case 'memNext': if (X.sr) X.sr.stop(); if (S.s1.watch.n === S.s1.watch.n && !S.s1.watch.got[S.s1.watch.n].length && gotAll().length < 33 && !X.sure) { X.sure = 1; toast('Write one word first, or tap again to go on.', 2200); break; } S.s1.watch.n++; save(); nextTurn(); soft(); watchV(); break;
    case 'memMic': memMic(t); break;
    case 'memAgain': S.s1.watch = { n: 0, got: [[], [], []] }; save(); watchV(); break;
    case 'cins': { const s = $('#sent'), v = s.value, c = t.dataset.c; let p = s.selectionStart === undefined ? v.length : s.selectionStart; const cap = !v.trim(); const ins = (p && !/\s$/.test(v.slice(0, p)) ? ' ' : '') + (cap ? c[0].toUpperCase() + c.slice(1) : c) + ' '; s.value = v.slice(0, p) + ins + v.slice(p); s.focus(); s.selectionStart = s.selectionEnd = p + ins.length; ckDraw(s.value); SFX.play('snap'); break; }
    case 'sMic': sentMic(t); break;
    case 'sCheck': sentCheck(); break;
    case 'sModel': $('#sfb').innerHTML = `<div class="mdl"><button class="ib2" data-a="sHear">${ICON.speak}</button><p><small>Example. Now write your own.</small>${esc(D.build[X.i][2])}</p></div>`; seq(['bm_' + pad2(X.i)]); break;
    case 'sHear': seq(['bm_' + pad2(X.i)]); break;
    case 'sNext': S.s1.bi = (S.s1.bi + 1) % D.build.length; save(); soft(); buildV(); break;
    // section 2
    case 'talk': S.s2.i = +t.dataset.i; S.s2.step = 0; O = {}; save(); SFX.play('clock'); s2View(); break;
    case 'st2': step2(Math.min(3, +t.dataset.i)); SFX.play('flip'); break;
    case 'lnA': speakL(['A']); break;
    case 'lnB': if (!$('#bubB').classList.contains('wait')) speakL(['B']); break;
    case 'rep': reply(+t.dataset.i, t); break;
    case 'role': O.role = t.dataset.v; O.tp = 0; s2View(); SFX.play('snap'); break;
    case 'act': act(t); break;
    case 'selfOk': award(1, 's2', 'speaking'); approve(); $('#fb2').innerHTML = `<div class="actions">${nx2(S.s2.step === 1 ? 'Say more' : 'Watch the video')}</div>`; nextTurn(); break;
    case 'nat': seq([t.dataset.v + pad2(S.s2.i + 1)]); break;
    case 'idea': seq(['x' + pad2(S.s2.i + 1) + '_' + t.dataset.i]); break;
    case 'vans': vAns(+t.dataset.i, t); break;
    case 'fin2': fin2(); break;
    case 'cnt': { const ok = t.dataset.v === '15'; if (ok) { S.s2.q = '15'; save(); SFX.play('stamp'); hit(true); award(2, 's2', ''); t.classList.add('ok'); $$('.lq').forEach(b => b.disabled = true); } else { t.classList.add('bad'); t.disabled = true; SFX.play('bad'); hit(false); } $('#cfb').textContent = ok ? 'The title says 30, but there are 15 different situations.' : 'Look at the title cards in the video and count again.'; break; }
    case 'nwx': S.s2.neww.splice(+t.dataset.i, 1); save(); nwDraw(); break;
    // section 3
    case 'q3': if (REC.active) recStop(); clearInterval(tmr); S.s3.q = +t.dataset.i; save(); SFX.play('flip'); s3View(); break;
    case 'draw': draw(); break;
    case 'think': think(); break;
    case 's3rec': s3rec(); break;
    case 'live': if (REC.active) break; S.view === 'game' ? shufPanel(null) : scorePanel(null); break;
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
    case 'qSay': qSay(); break;
    case 'shuf': shuf(); break;
    case 'gThink': gThink(); break;
    case 'gnAdd': gnAdd(); break;
    case 'gnx': gnDel(+t.dataset.i); break;
    case 'gLine': seq(['tw_' + pad2(GC.t)]); break;
    case 'gyn': { const b = GP[t.dataset.k] = !GP[t.dataset.k]; t.classList.toggle('on', b); t.textContent = b ? '✓ Yes' : 'Yes'; SFX.play('tap'); break; }
    case 'dlres': { const lines = [`English For Your 9-5: results (${new Date().toLocaleDateString()})`, '', ...S.players.map(p => `${p.n}: ${p.p} points`), `Job title: ${D.titles[jobAt(total())][1]}`, '', `Your Desk: ${S.pts.s1}`, `   Word sets passed: ${S.s1.stars.filter(Boolean).length} of 4`, `   Words remembered from the video: ${gotAll().length} of 33`, `Office Day: ${S.pts.s2} (${s2N()} of 16 talks)`, `Talk Time: ${S.pts.s3} (${s3N()} of 19 questions)`, `Office Shuffle: ${S.pts.g}`, `Best streak: ${S.best}`, '', 'My new words: ' + (S.s2.neww.join(', ') || '-'), '', 'My long sentences:', ...Object.values(S.s1.built).map(x => ' - ' + x)];
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain' })); a2.download = 'English For Your 9-5 - results.txt'; document.body.appendChild(a2); a2.click(); a2.remove(); break; }
  }
}, true);
// the artist holds the button to see the secret word
const peek = on => { const b = $('#peek'); if (b) b.innerHTML = on ? `<b>${W[X.k].w}</b>` : `${ICON.lock} Artist: hold to see the word`; };
document.addEventListener('pointerdown', e => { if (e.target.closest('#peek')) { e.preventDefault(); peek(true); } });
['pointerup', 'pointercancel'].forEach(v => document.addEventListener(v, () => peek(false)));
// a list pasted from Word, Excel or WhatsApp: one name on each line
document.addEventListener('paste', e => { if (e.target.id !== 'gn') return; const x = (e.clipboardData || {}).getData && e.clipboardData.getData('text'); if (x && /[\n\t]/.test(x)) { e.preventDefault(); e.target.value = (e.target.value ? e.target.value + ', ' : '') + x.split(/[\r\n\t]+/).filter(y => y.trim()).join(', '); gnAdd(); } });
document.addEventListener('contextmenu', e => { if (e.target.closest('#peek,#cv')) e.preventDefault(); });
document.addEventListener('input', e => {
  if (e.target.id === 'sent') { ckDraw(e.target.value); return; }
  if (e.target.id === 'dw') { const w = W[X.k].w, v = e.target.value.toLowerCase(); e.target.classList.toggle('ok', !!v && w.startsWith(v)); if (v === w && X.st.length) drawCheck(); return; }
  if (e.target.id === 'vol' || e.target.id === 'vol2') { SFX.setVol(+e.target.value); if (VP.api) VP.api.vol(+e.target.value); syncCtl(); $$('#vol,#vol2').forEach(i => i.value = e.target.value); }
  if (e.target.matches('[data-pi]')) { S.players[+e.target.dataset.pi].n = e.target.value.trim() || ('Team ' + (+e.target.dataset.pi + 1)); save(); scoreBar(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); $$('.modal,.sheetmenu').forEach(m => m.remove()); $('#drawer').classList.remove('open'); } if (e.key === 'Enter' && $('#pin')) pinOk(); if (e.key === 'Enter') { const v = e.target.value && e.target.value.trim(); if (e.target.id === 'gn') { if (v) gnAdd(); } else if (e.target.id === 'dw') drawCheck(); else if (e.target.id === 'mw' && v) { v.split(/[,;]+/).forEach(x => x.trim() && memAdd(x.trim())); e.target.value = ''; } else if (e.target.id === 'nw' && v) { S.s2.neww.push(v); save(); e.target.value = ''; nwDraw(); SFX.play('snap'); } } });
window.addEventListener('pagehide', () => { save(); });

// ---------------- boot ----------------
syncCtl(); recLoad(); steps(); scoreBar(); tbar();
document.body.dataset.v = S.view; const V0 = VIEWS(); (V0[S.view] || home)();
window.__L10 = { S: () => S, X: () => X, O: () => O, analyze, VP, narr, REC, turnFb, moreFb, D };
})();
