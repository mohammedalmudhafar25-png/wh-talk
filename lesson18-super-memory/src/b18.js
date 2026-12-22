
// ================= SECTION 1 · LISTEN & READ =================
let PL = null, sceneKey = '', bgFront = 'bgA';
const R = () => D.rounds[S.round], RS = () => S.rounds[S.round];
const unlocked = i => TEACH || i === 0 || S.rounds[i - 1].done;
const RICO = ['highlight', 'blur', 'spotlight', 'hidden'];
const TICO = { catch: 'catch', match: 'match', mcq: 'ear', type: 'number', tf: 'magnifier', memphrase: 'brain', findword: 'magnifier', phrasal: 'phrasal', chain: 'chain', forms: 'forms' };
function tabsR() {
  const el = $('#rtabs'); if (!el) return;
  el.innerHTML = D.rounds.map((r, i) => { const s = S.rounds[i], op = unlocked(i); return `<button class="${i === S.round ? 'on' : ''} ${s.done ? 'done' : ''} ${op ? '' : 'lk'}" data-a="round" data-i="${i}" title="${esc(r.title)}">${op ? ICS(RICO[i], i + 1) : ICON.lock}<span><small>${r.name}</small>${r.title}</span>${s.done ? `<em>${ICS('star', '')}${s.stars}</em>` : ''}</button>`; }).join('');
}
function roundView(i) {
  if (!unlocked(i)) { toast('Finish the round before it first.'); SFX.play('warn'); return; }
  stopAll(); S.view = 's1'; document.body.dataset.v = 's1'; if (!S.rounds[i].visited) S.pace = D.rounds[i].pace; S.round = i; RS().visited = true; save(); steps(); scoreBar(); sceneKey = ''; bgFront = 'bgA'; SFX.setAmb('memory');
  const r = R(), sents = []; r.paras.forEach(pid => D.paras[pid].sents.forEach((s, si) => sents.push({ pid, si, id: pid + '.' + si })));
  PL = { sents, cur: 0, state: 'stopped', stopAt: null, onEnd: null, picking: null };
  $('#main').innerHTML = `<section class="rl" id="rl">
    <div class="rtabs" id="rtabs"></div>
    <div class="panel left">
      <div class="scene" id="scene"><div class="bgl" id="bgA"></div><div class="bgl" id="bgB" style="opacity:0"></div><img class="chr" id="chr" alt=""><div class="props" id="props"></div><span class="tag" id="stag"></span></div>
      <div class="dock">
        <button class="pbtn" data-a="play" id="bPlay" title="Play / Pause">${ICON.play}</button>
        <button class="sbtn" data-a="again" id="bAgain" title="Hear this sentence again">${ICON.replay}</button>
        <div class="bar"><div class="segs" id="segs">${sents.map((s, k) => `<i data-a="seg" data-k="${k}" title="Sentence ${k + 1}"><b></b></i>`).join('')}</div>
          <div class="binfo"><span id="sInfo"></span><span class="lis" id="lis"></span></div></div>
        <button class="paceb" data-a="pace" title="Speed"></button>
        <button class="sbtn rec" data-a="shadow" id="bShadow" title="Say this sentence after the speaker">${ICON.mic}</button>
      </div><div class="shadowbox hide" id="shadowBox"></div>
      <div class="textwrap" id="textwrap"></div>
    </div>
    <div class="panel right" id="task"></div>
  </section>`;
  syncCtl(); tabsR(); listens(); renderText(); setScene(0); fitLayout(); renderTask();
  CUR = { repeat: s1Repeat, skip: s1Skip };
  const q = i === 0 ? [2, 3] : [3 + i]; if (!RS().done) hostOnce(...q, D.taskvo[curTask().type]);
}
// the story text and the task always share one screen
function fitLayout() {
  const el = $('#rl'); if (!el) return; const top = Math.round(el.getBoundingClientRect().top + scrollY);
  el.style.setProperty('--chrome', top + 'px');
  const r = R(), t = RS().done ? null : curTask(), open = textOpen();
  el.classList.toggle('notext', !open); el.dataset.t = t ? t.type : 'end'; el.dataset.need = !t ? 'task' : t.type === 'catch' ? 'text' : ['mcq', 'type', 'tf'].includes(t.type) ? 'even' : 'task';
}
addEventListener('resize', () => fitLayout());
const free = () => TEACH || R().listens < 0;
const listensLeft = () => R().listens < 0 ? Infinity : Math.max(0, R().listens - RS().used);
function listens() {
  const r = R(), el = $('#lis'); if (!el) return;
  if (r.listens < 0) el.innerHTML = 'Listen freely';
  else el.innerHTML = `<span class="dk">Listens left </span><span class="dots" title="Listens left">${Array.from({ length: r.listens }, (_, k) => `<i class="${k < listensLeft() ? '' : 'u'}"></i>`).join('')}</span>`;
}
function useListen() {
  if (free()) return true;
  if (listensLeft() <= 0) { toast('No listens left. Ask your teacher for one more.'); SFX.play('warn'); return false; }
  RS().used++; save(); listens();
  if (listensLeft() === 1) setTimeout(() => toast('One listen left. Focus!'), 300);
  return true;
}
function textOpen() { const r = R(), rs = RS(); if (rs.done || r.mode === 'full' || r.mode === 'blur') return true; if (r.mode === 'focus') return !!rs.heard || (listensLeft() <= 0 && (!PL || PL.state === 'stopped')); return false; }
function renderText() {
  const r = R(), w = $('#textwrap'); if (!w) return;
  if (!textOpen()) {
    w.innerHTML = r.mode === 'focus' ? `<div class="focus" id="focus"><div class="line" id="fline"><span class="lockl">${ICS('spotlight', ICON.lock)}<span><b>Press play.</b> You see one sentence at a time. The full text opens after one complete listen.</span></span></div></div>`
      : `<div class="lockl big">${ICS('hidden', ICON.lock)}<span><b>The text is hidden.</b> Listen and see the story in your mind.</span></div>`;
    fitLayout(); return;
  }
  const facts = r.mode === 'blur' && !RS().done ? RS().tasks.facts || {} : null;
  w.innerHTML = `<div class="text" id="text">${r.paras.map(pid => `<p data-p="${pid}" class="${pid === 'p00' ? 'ttlp' : ''}">${pid === 'p00' ? '' : `<span class="pn">${+pid.slice(1)}</span>`}${D.paras[pid].sents.map((s, si) => `<span class="s" data-sid="${pid}.${si}">${s.html}</span>`).join(' ')}</p>`).join('')}</div>`;
  $$('#text .fact').forEach(f => { if (!facts) f.classList.add('plain'); else if (facts[f.dataset.f]) f.classList.add('open'); });
  markTargets(); fitLayout(); hilite();
}
function markTargets() {
  const t = curTask(); if (!t || t.type !== 'catch' || RS().done) return;
  const st = taskState(), forms = {}; t.words.forEach(w => (D.gloss[w] ? D.gloss[w][0] : [w]).forEach(f => forms[f.toLowerCase()] = w));
  $$('#text .w').forEach(el => { const k = forms[el.textContent.toLowerCase().replace(/[^a-z-]/g, '')]; if (k) { el.classList.add('tgt'); el.dataset.t = k; if (st.got && st.got[k]) el.classList.add('got'); } });
}
function setScene(k) {
  const s = PL.sents[k]; if (!s) return; const sc = D.paras[s.pid].scene, key = s.pid; if (key === sceneKey) return; sceneKey = key;
  const [bg, chr, props] = sc, back = bgFront === 'bgA' ? 'bgB' : 'bgA', b = $('#' + back), f = $('#' + bgFront); if (!b) return;
  b.style.backgroundImage = `url('${A(bg)}')`; b.style.opacity = 1; f.style.opacity = 0; bgFront = back;
  const c = $('#chr'); c.style.opacity = 0; setTimeout(() => { c.src = A(chr); c.style.opacity = 1; }, 200);
  $('#props').innerHTML = (R().mode === 'hidden' && !RS().done ? props.filter(p => p.startsWith('char_')) : props).map(p => `<img src="${A(p)}" class="${p.startsWith('char_') ? 'ch' : ''}" alt="">`).join('');
  $('#stag').textContent = s.pid === 'p00' ? 'Title' : 'Paragraph ' + (+s.pid.slice(1));
}
// ---- story player
const al = pid => D.paras[pid].al[S.accent];
const sentSpan = k => { const s = PL.sents[k]; return al(s.pid).sents[s.si]; };
function loadPara(pid) { const src = AU(pid + '_' + S.accent + '.mp3'); if (audio.dataset.src !== src) { audio.src = src; audio.dataset.src = src; } audio.playbackRate = PACE[S.pace]; }
let playTok = 0;
function startAt(k, one) {
  hush(); narr.pause(); PL.cur = k; const s = PL.sents[k], tok = ++playTok; loadPara(s.pid); if (BOOST.lvl > 1) route(audio);
  const t0 = Math.max(0, sentSpan(k)[0] - .05), seek = () => { if (tok === playTok) try { audio.currentTime = t0; } catch (e) {} };
  if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
  PL.state = 'playing'; PL.stopAt = one ? k : null; setScene(k); hilite(); playIcon();
  audio.play().catch(e => { if (tok === playTok && PL && e.name !== 'AbortError') { PL.state = 'stopped'; playIcon(); } });
}
function playIcon() { const b = $('#bPlay'); if (b) b.innerHTML = PL && PL.state === 'playing' ? ICON.pause : ICON.play; if (b && !bulT) setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'); }
function stopAudio() { playTok++; audio.pause(); if (PL) { PL.state = 'stopped'; PL.stopAt = null; PL.onEnd = null; } playIcon(); }
function togglePlay() {
  SFX.init(); if (!PL) return; if (REC.active) { toast('Stop the recording first.'); return; }
  if (PL.state === 'playing') { audio.pause(); PL.state = 'paused'; playIcon(); return; }
  if (PL.state === 'paused') { hush(); PL.state = 'playing'; playIcon(); audio.play().catch(() => {}); return; }
  if (!useListen()) return;
  if (PL.endedAll) PL.cur = 0; PL.endedAll = false; startAt(PL.cur, false);
}
function again() { SFX.init(); if (!PL || REC.active || !useListen()) return; startAt(PL.cur, true); }
function s1Repeat() { if (!PL) return; SFX.play('repeat'); if (REC.active) recStop(); startAt(PL.cur, true); }
audio.addEventListener('timeupdate', tick);
['loadedmetadata', 'play'].forEach(ev => audio.addEventListener(ev, () => { audio.playbackRate = PACE[S.pace]; }));
audio.addEventListener('ended', () => { if (PL && PL.state === 'playing') nextPara(); });
function nextPara() {
  if (PL.stopAt !== null) { done1(); return; }
  const s = PL.sents[PL.cur]; let k = PL.cur; while (k < PL.sents.length && PL.sents[k].pid === s.pid) k++;
  if (k < PL.sents.length) { catchTurn(); startAt(k, false); } else finishedAll();
}
function done1() { audio.pause(); PL.state = 'stopped'; PL.stopAt = null; playIcon(); if (R().mode === 'focus' && textOpen() && !$('#text')) renderText(); const f = PL.onEnd; PL.onEnd = null; f && f(); }
function finishedAll() {
  audio.pause(); PL.state = 'stopped'; PL.endedAll = true; playIcon(); $$('#segs i').forEach(i => i.classList.add('done'));
  if (!RS().heard) { RS().heard = true; save(); if (R().mode === 'focus') { renderText(); toast('The full text is open now.'); SFX.play('reveal'); const t = curTask(); if (t && t.type === 'tf') renderTask(); } }
  const b = $('#catchFin'); if (b) b.disabled = false;
}
// in Word Catch the turn changes with every sentence
function catchTurn() { const t = curTask(); if (team() && t && t.type === 'catch' && !RS().done && !taskState().complete) { S.turn = (S.turn + 1) % S.players.length; save(); scoreBar(); } }
function tick() {
  if (!PL || PL.state !== 'playing') return;
  const s = PL.sents[PL.cur], ct = audio.currentTime, X = al(s.pid); let k = PL.cur;
  while (k + 1 < PL.sents.length && PL.sents[k + 1].pid === s.pid && ct >= X.sents[PL.sents[k + 1].si][0] - .02) k++;
  if (PL.stopAt !== null && (k !== PL.stopAt || ct >= X.sents[s.si][1] + .25)) { done1(); return; }
  if (k !== PL.cur) { PL.cur = k; setScene(k); catchTurn(); }
  hilite(ct);
}
function hilite(ct) {
  if (!PL) return; const s = PL.sents[PL.cur]; if (!s) return;
  $$('#segs i').forEach((el, k) => { el.classList.toggle('done', k < PL.cur || !!PL.endedAll); const b = el.firstChild; if (k === PL.cur && ct !== undefined) { const sp = sentSpan(k); b.style.width = Math.min(100, Math.max(0, (ct - sp[0]) / (sp[1] - sp[0]) * 100)) + '%'; } else b.style.width = ''; });
  const info = $('#sInfo'); if (info) info.innerHTML = `<span class="dk">Sentence </span>${PL.cur + 1}<span class="dk"> of </span><span class="ph1">/</span>${PL.sents.length}`;
  const sid = s.pid + '.' + s.si, tx = $('#text');
  if (tx) {
    $$('.s.cur', tx).forEach(e => { if (e.dataset.sid !== sid) e.classList.remove('cur'); });
    const se = $(`.s[data-sid="${sid}"]`, tx);
    if (se && !se.classList.contains('cur')) { se.classList.add('cur'); if (PL.state === 'playing') { const a = se.getBoundingClientRect(), b = tx.getBoundingClientRect(); tx.scrollTo({ top: tx.scrollTop + a.top - b.top - 14, behavior: 'smooth' }); } }
    if (ct !== undefined) {
      const W = al(s.pid).words; let wi = -1; for (let i = 0; i < W.length; i++) if (ct >= W[i].t0 - .03 && ct < W[i].t1 + .08) { wi = i; break; }
      $$('.w.lit', tx).forEach(e => e.classList.remove('lit'));
      if (wi >= 0) { const we = $(`p[data-p="${s.pid}"] .w[data-w="${wi}"]`, tx); if (we) we.classList.add('lit'); }
    }
  }
  const f = $('#fline');
  if (f && !textOpen() && PL.state !== 'stopped' && f.dataset.k != PL.cur) { f.dataset.k = PL.cur; f.innerHTML = D.paras[s.pid].sents[s.si].html; $$('.fact', f).forEach(x => x.classList.add('plain')); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; }
}
function segJump(k) { SFX.init(); if (!PL || REC.active) return; if (PL.state !== 'playing' && !useListen()) return; PL.endedAll = false; startAt(+k, false); }
function playSentence(id, cb) { const k = PL.sents.findIndex(s => s.id === id); if (k < 0) return; startAt(k, true); PL.onEnd = cb || null; }
// ---- say it after the speaker
async function shadow() {
  SFX.init(); const box = $('#shadowBox'), b = $('#bShadow'); if (REC.active) { recStop(); return; }
  stopAudio(); hush(); box.classList.remove('hide'); box.innerHTML = `<b class="rl1">Recording…</b><span>Say the sentence. Tap the mic again to stop.</span>`; b.classList.add('on');
  const ok = await recStart(`${R().name} · sentence ${PL.cur + 1}`, null, null, it => { b.classList.remove('on'); box.innerHTML = `<b>You:</b><audio controls src="${URL.createObjectURL(it.blob)}"></audio><button class="smallbtn" data-a="shOrig">${ICON.replay} Speaker</button><button class="ib2" data-a="shX" title="Close">${ICON.x}</button>`; });
  if (!ok) { b.classList.remove('on'); box.innerHTML = `<span>Allow the microphone in your browser and try again.</span><button class="ib2" data-a="shX">${ICON.x}</button>`; }
}

// ---- tasks
const curTask = () => R().tasks[RS().task];
function taskState() { const rs = RS(), k = R().id + '_' + rs.task; return rs.tasks[k] = rs.tasks[k] || {}; }
let bulT = 0;
function setBulby(m) { const el = $('#sage'); if (!el) return; el.innerHTML = BULBY(m); if (m === 'cheer' || m === 'oops') { clearTimeout(bulT); bulT = setTimeout(() => { bulT = 0; setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'); }, 1500); } }
function fb(ok, msg) { const f = $('#fb'); if (!f) return; f.className = 'fb ' + (ok ? 'ok' : 'bad'); f.textContent = msg; setBulby(ok ? 'cheer' : 'oops'); SFX.play(ok ? 'ok' : 'bad'); react(ok); }
// one answer: points + streak + next player
function mark(ok, pts, why, turn = true) { hit(ok); if (ok && pts) award(pts, 's1', why); if (turn) nextTurn(); }
const num = i => `<span class="qn">${i + 1}</span>`;
function renderTask() {
  const r = R(), rs = RS(), el = $('#task'); if (!el) return; if (rs.done) { roundEnd(); return; }
  const t = curTask(), st = taskState();
  el.innerHTML = `<div class="thead"><div class="sg" id="sage">${BULBY('think')}</div><div class="tt"><div class="tn">Task ${rs.task + 1} of ${r.tasks.length}</div><h3>${ICS(TICO[t.type], '')}${t.title}</h3><p class="ins">${t.ins}</p></div>
      <button class="ib2 hearb" data-a="insv" title="Hear the instruction">${ICON.speak}</button></div>
    <div class="tbody" id="tb"></div>
    <div class="tfoot"><span class="fb" id="fb"></span><span class="score" id="tscore"></span><button class="cbtn hide" id="bNext" data-a="nextTask">${rs.task + 1 < r.tasks.length ? 'Next task →' : 'Finish round →'}</button></div>`;
  TASK[t.type].render(t, st, $('#tb')); if (st.complete) { showNext(); $('#tscore').textContent = Math.round(st.score * 100) + '%'; } fitLayout();
}
function showNext() { const b = $('#bNext'); if (b) b.classList.remove('hide'); }
function complete(st, score) { if (st.complete) return; st.complete = true; st.score = score; save(); showNext(); $('#tscore').textContent = Math.round(score * 100) + '%'; SFX.play('brain'); }
function nextTask() {
  const r = R(), rs = RS(); stopAudio(); PL.picking = null;
  if (rs.task + 1 < r.tasks.length) { rs.task++; save(); SFX.play('flip'); renderTask(); renderText(); $('#tb').scrollTop = 0; hostOnce(D.taskvo[curTask().type]); return; }
  const sc = r.tasks.map((_, k) => (rs.tasks[r.id + '_' + k] || {}).score || 0), avg = sc.reduce((a, b) => a + b, 0) / sc.length;
  rs.done = true; rs.stars = avg >= .85 ? 3 : avg >= .6 ? 2 : 1; rs.avg = avg;
  if (r.id === 'r4') { const add = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }; S.review = [add(1), add(3), add(15)]; }
  save(); SFX.play('power'); setTimeout(() => SFX.play('medal'), 1200); steps(); tabsR(); renderText(); setScene(PL.cur); roundEnd();
}
const planHTML = () => S.review ? `<p class="small"><b>Spaced repetition:</b> listen to this story again on these days.</p><div class="plan">${S.review.map((d, i) => `<div><b>Day ${[1, 3, 15][i]}</b>${d}</div>`).join('')}</div>` : '';
const MED = n => ['bronze', 'silver', 'gold'][n - 1];
function roundEnd() {
  const r = R(), rs = RS(), nxt = S.round + 1 < D.rounds.length;
  $('#task').innerHTML = `<div class="tbody endc">${IMG('obj_medal_' + MED(rs.stars), 'medl')}<h3>${['Good start!', 'Well done!', 'Excellent memory!'][rs.stars - 1]}</h3><p>${r.title}: <b>${Math.round((rs.avg || 0) * 100)}%</b></p>
     ${r.id === 'r4' ? planHTML() : ''}${r.mode === 'hidden' ? '<p class="small">The text is open now. Read it and check your memory.</p>' : ''}
     <div class="actions">${nxt ? `<button class="cbtn t" data-a="round" data-i="${S.round + 1}">Next: ${D.rounds[S.round + 1].title} →</button>` : `<button class="cbtn t" data-a="go" data-v="s2">Memory Boosters →</button>`}<button class="cbtn g" data-a="redo">Play again</button></div></div>`;
  fitLayout();
}
function redo() { const i = S.round; S.rounds[i] = { task: 0, done: false, stars: 0, tasks: {}, heard: false, used: 0, visited: true }; save(); steps(); roundView(i); }
// teacher: next question, answered or not
function s1Skip() {
  SFX.play('skip'); const rs = RS();
  if (rs.done) { S.round + 1 < D.rounds.length ? roundView(S.round + 1) : go('s2'); return; }
  const t = curTask(), st = taskState(); if (st.complete) { nextTask(); return; }
  stopAudio(); TASK[t.type].skip(t, st); save(); if (st.complete) toast('Task finished. Press Skip again for the next task.', 2200);
}

const TASK = {};
const avgOf = (o, n) => Object.values(o).reduce((a, b) => a + b, 0) / n;
const seq = n => Array.from({ length: n }, (_, k) => k);
// --- Word Catch
TASK.catch = {
  render(t, st, el) { st.got = st.got || {};
    el.innerHTML = `<div class="chips cw" id="cw">${t.words.map(w => `<span class="chip ${st.got[w] ? 'got' : ''}" data-w="${w}">${w}</span>`).join('')}</div><div class="catchrow"><span class="small">${team() ? 'The turn changes with every sentence.' : 'Fast catch = more points.'}</span><button class="smallbtn" id="catchFin" data-a="catchFin" ${PL.endedAll || st.complete ? '' : 'disabled'}>I’m done</button></div>`; this.upd(st, t); },
  upd(st, t) { const n = Object.keys(st.got).length; $('#tscore').textContent = `${n} of ${t.words.length}`; if (n === t.words.length && !st.complete) { complete(st, 1); fb(true, 'You caught every word!'); } },
  tap(el) {
    const t = curTask(), st = taskState(), k = el.dataset.t; if (st.got[k]) return;
    if (PL.state !== 'playing') { toast('Press play first. Tap the word when you hear it.'); return; }
    const pid = el.closest('p').dataset.p, W = al(pid).words[+el.dataset.w], s = PL.sents[PL.cur], ct = audio.currentTime, here = s.pid === pid && W;
    if (here && ct >= W.t0 - .35 && ct <= W.t1 + 3) { st.got[k] = 1; const late = ct - W.t1; hit(true); award(late < 1 ? 2 : 1, 's1', late < 1 ? 'fast!' : 'caught'); save(); SFX.play('catch'); $$(`#text .tgt[data-t="${k}"]`).forEach(e => e.classList.add('got')); const c = $(`#cw [data-w="${k}"]`); if (c) c.classList.add('got'); setBulby('cheer'); this.upd(st, t); }
    else { el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss'); hit(false); SFX.play('wrongtap'); toast(here && ct < W.t0 ? 'Not yet. Wait until you hear it.' : 'Too late. Catch it next time.', 1300); }
  },
  fin() { const t = curTask(), st = taskState(); if (st.complete) return; const n = Object.keys(st.got).length; complete(st, n / t.words.length); fb(n > 0, n ? `You caught ${n} of ${t.words.length} words.` : 'Try to catch some words next time.'); },
  skip() { this.fin(); }
};
// --- Matching
function matchRender(t, st, el, img) {
  st.ok = st.ok || []; st.err = st.err || 0; st.order = st.order || shuffle(seq(t.pairs.length)); st.sel = null;
  el.innerHTML = `<div class="mgrid"><div class="mcol" id="mL">${t.pairs.map((p, i) => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mL" data-i="${i}">${img ? `<img src="${A(p[2])}" alt="">` : ''}<b>${p[0]}</b></button>`).join('')}</div>
    <div class="mcol" id="mR">${st.order.map(i => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mR" data-i="${i}">${t.pairs[i][1]}</button>`).join('')}</div></div>`;
}
function matchOk(i) { const t = curTask(), st = taskState(); st.ok.push(i); $$(`#tb .mi[data-i="${i}"]`).forEach(b => { b.classList.remove('sel'); b.classList.add('ok'); }); st.sel = null; save(); if (st.ok.length === t.pairs.length) complete(st, Math.max(0, 1 - st.err / (t.pairs.length * 2))); }
function matchClick(side, i) {
  const st = taskState(); i = +i; if (st.ok.includes(i)) return; const other = side === 'L' ? 'R' : 'L';
  if (!st.sel || st.sel[0] === side) { st.sel = [side, i]; $$('#tb .mi').forEach(b => b.classList.toggle('sel', b.dataset.a === 'm' + side && +b.dataset.i === i)); SFX.play('tap'); return; }
  if (st.sel[1] === i) { SFX.play('match'); fb(true, 'Correct!'); mark(true, 1, 'match'); matchOk(i); }
  else { st.err++; const b = $(`#m${side} [data-i="${i}"]`); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); fb(false, 'Not this one. Try again.'); mark(false, 0, '', false); save(); }
}
const matchSkip = (t, st) => matchOk(seq(t.pairs.length).find(i => !st.ok.includes(i)));
TASK.match = { render: (t, st, el) => matchRender(t, st, el, true), skip: matchSkip };
TASK.phrasal = { render: (t, st, el) => matchRender(t, st, el, false), skip: matchSkip };
// --- Multiple choice (opens the blurred facts)
function openFact(f) { const st = RS(); st.tasks.facts = st.tasks.facts || {}; if (st.tasks.facts[f]) return; st.tasks.facts[f] = 1; save(); const L = $$(`#text .fact[data-f="${f}"]`); L.forEach(e => e.classList.add('open')); const tx = $('#text'); if (L[0] && tx && audio.paused) { const a = L[0].getBoundingClientRect(), b = tx.getBoundingClientRect(); tx.scrollTo({ top: tx.scrollTop + a.top - b.top - b.height / 3, behavior: 'smooth' }); } setTimeout(() => SFX.play('fact'), 350); }
TASK.mcq = {
  render(t, st, el) { st.a = st.a || {}; st.tries = st.tries || {}; st.x = st.x || {};
    el.innerHTML = t.items.map((q, i) => { const d = st.a[i] !== undefined; return `<div class="q ${d ? 'dn' : ''}">${num(i)}<div class="qm"><p class="qt">${gl(q[0])}</p><div class="mopts">${q[1].map((o, j) => `<button class="mo ${d && j === q[2] ? 'ok' : ''} ${(st.x[i] || []).includes(j) ? 'bad' : ''}" data-a="mcq" data-i="${i}" data-j="${j}" ${d || (st.x[i] || []).includes(j) ? 'disabled' : ''}>${o}</button>`).join('')}</div></div></div>`; }).join(''); },
  fin(i, v) { const t = curTask(), st = taskState(); st.a[i] = v; openFact(t.items[i][3]); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); save(); },
  pick(i, j) { const t = curTask(), st = taskState(), q = t.items[i = +i]; j = +j; if (st.a[i] !== undefined) return;
    if (j === q[2]) { const first = !st.tries[i]; fb(true, 'Correct! Look: the fact is open in the text.'); mark(true, first ? 2 : 1, 'fact found'); this.fin(i, first ? 1 : .5); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; (st.x[i] = st.x[i] || []).push(j); if (st.tries[i] >= 2) { fb(false, `The answer is: ${q[1][q[2]]}.`); mark(false); this.fin(i, 0); } else { fb(false, 'Not this one. Listen again and try once more.'); mark(false, 0, '', false); this.render(t, st, $('#tb')); save(); } } },
  skip(t, st) { this.fin(seq(t.items.length).find(i => st.a[i] === undefined), 0); }
};
// --- Number Catcher
const disp = q => q[1][0].replace(/^[a-z]/, c => c.toUpperCase());
TASK.type = {
  render(t, st, el) { st.a = st.a || {}; st.tries = st.tries || {}; st.v = st.v || {};
    el.innerHTML = t.items.map((q, i) => { const [a, b] = q[0].split('___'), d = st.a[i] !== undefined; return `<div class="gapl">${num(i)}<span>${a}<input id="ty${i}" data-i="${i}" class="tyin ${d ? (st.a[i] ? 'ok' : 'shown') : st.tries[i] ? 'bad' : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(d ? disp(q) : st.v[i] || '')}" ${d ? 'disabled' : ''}>${b}</span>${d ? '' : `<button class="smallbtn" data-a="typeCheck" data-i="${i}">Check</button>`}</div>`; }).join(''); },
  fin(i, v) { const t = curTask(), st = taskState(); st.a[i] = v; openFact(t.items[i][2]); this.keep(st); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); save(); },
  keep(st) { $$('.tyin').forEach(x => { if (!x.disabled) st.v[x.dataset.i] = x.value; }); },
  check(i) { const t = curTask(), st = taskState(), q = t.items[i = +i], v = norm($('#ty' + i).value); if (st.a[i] !== undefined) return; if (!v) { toast('Write your answer first.'); return; } SFX.play('number');
    if (q[1].includes(v)) { const first = !st.tries[i]; fb(true, 'Correct!'); mark(true, first ? 2 : 1, 'number'); this.fin(i, first ? 1 : .5); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; if (st.tries[i] >= 2) { fb(false, `The answer is ${disp(q)}.`); mark(false); this.fin(i, 0); } else { fb(false, 'Not right. Listen again and try once more.'); mark(false, 0, '', false); this.keep(st); this.render(t, st, $('#tb')); save(); } } },
  skip(t, st) { this.fin(seq(t.items.length).find(i => st.a[i] === undefined), 0); }
};
// --- True / False, then prove it in the text
TASK.tf = {
  render(t, st, el) { st.a = st.a || {}; st.p = st.p || {}; st.tries = st.tries || {}; const need = seq(t.items.length).find(i => st.a[i] !== undefined && !st.p[i]);
    PL.picking = need !== undefined && textOpen() ? need : null; const tx = $('#text'); if (tx) tx.classList.toggle('pick', PL.picking !== null);
    el.innerHTML = t.items.map((q, i) => { const d = st.a[i] !== undefined; return `<div class="q ${st.p[i] ? 'dn' : ''}">${num(i)}<div class="qm"><p class="qt">${gl(q[0])}</p>
      ${st.p[i] ? `<p class="ansl">${q[1] ? 'True' : 'False'}. ${q[3]}</p>` : `<div class="tf"><button data-a="tf" data-i="${i}" data-v="1" class="${d && q[1] ? 'ok' : ''}" ${d ? 'disabled' : ''}>True</button><button data-a="tf" data-i="${i}" data-v="0" class="${d && !q[1] ? 'ok' : ''}" ${d ? 'disabled' : ''}>False</button></div>
      ${d ? (textOpen() ? `<p class="prove ${i === need ? 'now' : ''}">${i === need ? 'Now tap the sentence in the text that proves it.' : 'Then prove this one.'}</p>` : '<p class="prove">Listen to the whole story once. The text opens, then you prove it.</p>') : ''}`}</div></div>`; }).join(''); },
  pick(i, v) { const t = curTask(), st = taskState(), q = t.items[i = +i]; if (st.a[i] !== undefined) return; const ok = (v === '1') === q[1];
    if (ok) { st.a[i] = st.tries[i] ? .5 : 1; fb(true, 'Correct! Now find the proof.'); mark(true, st.tries[i] ? 1 : 2, 'true or false', false); }
    else { st.tries[i] = 1; st.a[i] = 0; fb(false, `It is ${q[1] ? 'True' : 'False'}. Find the proof in the text.`); mark(false, 0, '', false); }
    save(); this.render(t, st, $('#tb')); },
  prove(sid) { const t = curTask(), st = taskState(), i = PL.picking; if (i === null || i === undefined) return; const q = t.items[i], el = $(`#text .s[data-sid="${sid}"]`);
    if (sid === q[2]) { st.p[i] = 1; el.classList.add('proof'); setTimeout(() => el.classList.remove('proof'), 2500); SFX.play('highlight'); fb(true, 'Yes! That sentence proves it.'); mark(true, 2, 'proof'); st.miss = 0; save(); this.render(t, st, $('#tb')); this.chk(); }
    else { el.classList.remove('wrongpick'); void el.offsetWidth; el.classList.add('wrongpick'); setTimeout(() => el.classList.remove('wrongpick'), 900); st.pw = (st.pw || 0) + 1; st.miss = (st.miss || 0) + 1; save(); hit(false);
      if (st.miss >= 3) { const pe = $(`#text .s[data-sid="${q[2]}"]`), tx = $('#text'); pe.classList.add('proof'); tx.scrollTo({ top: tx.scrollTop + pe.getBoundingClientRect().top - tx.getBoundingClientRect().top - 20, behavior: 'smooth' }); setTimeout(() => pe.classList.remove('proof'), 2500); fb(false, 'Here it is. Tap the green sentence.'); } else fb(false, 'Not this sentence. Read again.'); } },
  chk() { const t = curTask(), st = taskState(), n = t.items.length; if (Object.keys(st.a).length === n && Object.keys(st.p).length === n) { complete(st, Math.max(0, avgOf(st.a, n) - Math.min(.2, (st.pw || 0) * .02))); PL.picking = null; const tx = $('#text'); tx && tx.classList.remove('pick'); } },
  skip(t, st) { const n = seq(t.items.length), i = n.find(k => !st.p[k]); if (st.a[i] === undefined) st.a[i] = 0; st.p[i] = 1; this.render(t, st, $('#tb')); this.chk(); }
};
// --- Memory phrases
TASK.memphrase = {
  render(t, st, el) { st.w = st.w || {}; st.m = st.m || {}; st.err = st.err || 0; const n = seq(t.items.length); st.act = n.find(i => !st.w[i] || !st.m[i]); const i = st.act;
    if (i === undefined) { el.innerHTML = `<ul class="mplist">${t.items.map(q => `<li><b>${q[0].replace('___', q[1])}</b> <small>${t.meanings[q[2]]}</small></li>`).join('')}</ul>`; return; }
    const q = t.items[i], [a, b] = q[0].split('___');
    el.innerHTML = `<div class="mpq"><small>Phrase ${i + 1} of ${t.items.length} · paragraph ${q[3].slice(1)}</small><p class="mpp">${a}<span class="slot ${st.w[i] ? 'ok' : ''}">${st.w[i] || '?'}</span>${b}</p></div>
      ${!st.w[i] ? `<p class="small"><b>1.</b> Choose the missing word.</p><div class="chips">${t.bank.filter(w => !Object.values(st.w).includes(w)).map(w => `<button class="chip" data-a="bank" data-w="${w}">${w}</button>`).join('')}</div>`
      : `<p class="small"><b>2.</b> What does “memory” mean here?</p><div class="mopts">${t.meanings.map((m, v) => `<button class="mo" data-a="mean" data-v="${v}">${m}</button>`).join('')}</div>`}`; },
  bank(w) { const t = curTask(), st = taskState(), i = st.act; if (st.w[i]) return; if (t.items[i][1] === w) { st.w[i] = w; fb(true, 'Correct! Now the meaning.'); mark(true, 1, 'phrase', false); } else { st.err++; fb(false, `“${w}” does not fit here.`); mark(false, 0, '', false); } save(); this.render(t, st, $('#tb')); },
  mean(v) { const t = curTask(), st = taskState(), i = st.act; if (st.m[i]) return; if (+v === t.items[i][2]) { st.m[i] = 1; fb(true, 'Correct meaning!'); mark(true, 1, 'meaning'); } else { st.err++; fb(false, 'Think again: a thing you remember, or the ability?'); mark(false, 0, '', false); } save(); this.render(t, st, $('#tb')); this.chk(); },
  chk() { const t = curTask(), st = taskState(), n = t.items.length; if (Object.keys(st.m).length === n) complete(st, Math.max(0, 1 - st.err / (n * 3))); },
  skip(t, st) { const i = st.act; if (i === undefined) return; st.w[i] = t.items[i][1]; st.m[i] = 1; st.err += 2; this.render(t, st, $('#tb')); this.chk(); }
};
// --- Find the words (letters turn green or red)
const bare = q => q[1][0].replace(/^a /, '');
function liveHTML(v, ans) { let best = ans[0].replace(/^a /, ''); ans.forEach(x => { if (v && norm(x).startsWith(norm(v)) && !/^a /.test(x)) best = x; }); let h = ''; for (let k = 0; k < best.length; k++) { const c = best[k]; h += k < v.length ? `<span class="${v[k].toLowerCase() === c.toLowerCase() ? 'g' : 'r'}">${esc(v[k])}</span>` : `<span class="e">${c === ' ' || c === '-' ? c : '_'}</span>`; } return h; }
TASK.findword = {
  render(t, st, el) { st.a = st.a || {}; st.h = st.h || {}; const i = seq(t.items.length).find(k => st.a[k] === undefined); st.act = i;
    const done = t.items.map((q, k) => st.a[k] === undefined ? '' : `<li class="${st.a[k] ? '' : 'sh'}"><b>${bare(q)}</b> <small>${q[0]}</small></li>`).join('');
    el.innerHTML = (i === undefined ? '' : `<div class="fwq"><small>Word ${i + 1} of ${t.items.length} · paragraph ${t.items[i][2].slice(1)}</small><p class="fwd">${t.items[i][0]}</p><div class="live" id="lv">${liveHTML('', t.items[i][1])}</div>
      <input id="fwin" class="fwin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"><div class="fwb"><button class="smallbtn" data-a="fwHint">${ICON.hint} Hint</button><button class="smallbtn" data-a="fwShow">Show the word</button></div></div>`) + (done ? `<ul class="mplist">${done}</ul>` : ''); },
  fin(v) { const t = curTask(), st = taskState(); st.a[st.act] = v; save(); this.render(t, st, $('#tb')); const x = $('#fwin'); if (x && innerWidth > 900) x.focus(); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); },
  input(x) { const t = curTask(), st = taskState(), q = t.items[st.act]; $('#lv').innerHTML = liveHTML(x.value, q[1]); if (q[1].map(norm).includes(norm(x.value))) { const h = st.h[st.act]; fb(true, `Correct: ${bare(q)}!`); mark(true, h ? 1 : 2, 'word found'); this.fin(h ? .5 : 1); } },
  hint() { const t = curTask(), st = taskState(), a = bare(t.items[st.act]), x = $('#fwin'); st.h[st.act] = 1; let k = 0; while (k < x.value.length && k < a.length && x.value[k].toLowerCase() === a[k].toLowerCase()) k++; x.value = a.slice(0, Math.min(a.length - 1, k + 1)); $('#lv').innerHTML = liveHTML(x.value, t.items[st.act][1]); x.focus(); SFX.play('tap'); save(); },
  show() { const t = curTask(), st = taskState(); fb(false, `The word is: ${bare(t.items[st.act])}.`); mark(false); this.fin(0); },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};
// --- Sentence chain (one long sentence at a time)
TASK.chain = {
  render(t, st, el) { st.ok = st.ok || {}; st.b = st.b || {}; st.err = st.err || {}; st.ls = st.ls || {}; st.mix = st.mix || {}; const i = seq(t.items.length).find(k => st.ok[k] === undefined); st.act = i;
    if (i === undefined) { el.innerHTML = t.items.map(q => `<p class="chdone">${q[1].join(' ')}</p>`).join(''); return; }
    const q = t.items[i], b = st.b[i] = st.b[i] || [], left = 2 - (st.ls[i] || 0); st.mix[i] = st.mix[i] || shuffle(seq(q[1].length));
    el.innerHTML = `<div class="chtop"><b>Sentence ${i + 1} of ${t.items.length}</b><button class="cbtn g sm" data-a="chainL" ${left <= 0 && !TEACH ? 'disabled' : ''}>${ICON.speak} Listen (${Math.max(0, left)} left)</button></div>
      <div class="built">${b.length ? b.map(k => `<button class="piece in" data-a="chainOut" data-k="${k}">${q[1][k]}</button>`).join('') : '<span class="ph">Tap the parts in order.</span>'}</div>
      <div class="chips">${st.mix[i].filter(k => !b.includes(k)).map(k => `<button class="piece" data-a="chainIn" data-k="${k}">${q[1][k]}</button>`).join('')}</div>`; },
  listen() { const t = curTask(), st = taskState(); if (!TEACH && (st.ls[st.act] || 0) >= 2) return; st.ls[st.act] = (st.ls[st.act] || 0) + 1; save(); playSentence(t.items[st.act][0]); this.render(t, st, $('#tb')); },
  put(k, into) { const t = curTask(), st = taskState(), i = st.act, q = t.items[i]; k = +k; if (into) { if (st.b[i].includes(k)) return; st.b[i].push(k); } else st.b[i] = st.b[i].filter(x => x !== k); SFX.play('snap');
    if (st.b[i].length === q[1].length) {
      if (st.b[i].every((x, n) => x === n)) { SFX.play('chain'); fb(true, 'Perfect order!'); mark(true, st.err[i] ? 2 : 3, 'chain'); this.fin(st.err[i] ? Math.max(.3, 1 - st.err[i] * .3) : 1); return; }
      st.err[i] = (st.err[i] || 0) + 1; if (st.err[i] >= 3) { fb(false, 'Look at the correct order.'); mark(false); this.fin(0); return; }
      let n = 0; while (st.b[i][n] === n) n++; st.b[i] = seq(n); fb(false, n ? `The first ${n === 1 ? 'part is' : n + ' parts are'} right. Continue.` : 'Not right yet. Start again.'); mark(false, 0, '', false); }
    save(); this.render(t, st, $('#tb')); },
  fin(v) { const t = curTask(), st = taskState(); st.ok[st.act] = v; save(); this.render(t, st, $('#tb')); if (Object.keys(st.ok).length === t.items.length) complete(st, avgOf(st.ok, t.items.length)); },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};
// --- Word forms
TASK.forms = {
  render(t, st, el) { st.a = st.a || {}; st.e = st.e || {}; st.x = st.x || {}; const i = seq(t.items.length).find(k => st.a[k] === undefined); st.act = i;
    const line = (q, k) => { const [a, b] = q[0].split('___'); return `${a}<u class="ok">${q[1][q[2]]}</u>${b}`; };
    const done = t.items.map((q, k) => st.a[k] === undefined ? '' : `<li class="${st.a[k] ? '' : 'sh'}">${line(q, k)}</li>`).join('');
    let h = ''; if (i !== undefined) { const q = t.items[i], [a, b] = q[0].split('___'); h = `<div class="fwq"><small>Sentence ${i + 1} of ${t.items.length}</small><p class="fwd">${a}<u>?</u>${b}</p><div class="opts3">${q[1].map((o, j) => `<button class="ob" data-a="form" data-j="${j}" ${(st.x[i] || []).includes(j) ? 'disabled' : ''}>${o}</button>`).join('')}</div></div>`; }
    el.innerHTML = h + (done ? `<ul class="mplist">${done}</ul>` : ''); },
  fin(v) { const t = curTask(), st = taskState(); st.a[st.act] = v; save(); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); },
  pick(j) { const t = curTask(), st = taskState(), i = st.act, q = t.items[i]; j = +j;
    if (j === q[2]) { const e = st.e[i]; fb(true, `Correct: ${q[1][j]}.`); mark(true, e ? 1 : 2, 'word form'); this.fin(e ? .5 : 1); }
    else { st.e[i] = (st.e[i] || 0) + 1; (st.x[i] = st.x[i] || []).push(j); if (st.e[i] >= 2) { fb(false, `The answer is: ${q[1][q[2]]}.`); mark(false); this.fin(0); } else { fb(false, 'Not this form. Try again.'); mark(false, 0, '', false); save(); this.render(t, st, $('#tb')); } } },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};
