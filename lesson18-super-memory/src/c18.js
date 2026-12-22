
// ================= SECTION 2 · MEMORY BOOSTERS =================
const banner = (bg, m, t, d, a) => `<div class="stagehead light" style="${BG(bg)}"><div class="in"><h2>${t}</h2><p>${d}</p>${ar(a)}</div><div class="shb">${BULBY(m)}</div></div>`;
const tv = i => 't_' + String(i + 1).padStart(2, '0');
let bPend = null;
function s2View() {
  soft(); SFX.setAmb('boost'); const s = S.s2, cur = s.picked.find(i => !s.done.includes(i)); let h = banner('bg_s2_3d', 'cheer', 'Memory Boosters', 'Choose three tips. Say how each one helps you.', 'اختر ثلاث نصائح وقل كيف تساعدك كل واحدة.');
  if (s.picked.length < 3) h += `<div class="bhead"><b>Choose 3 tips</b><span class="dots3">${[0, 1, 2].map(k => `<i class="${k < s.picked.length ? 'on' : ''}"></i>`).join('')}</span></div>
      <div class="bgrid">${D.tips.map((t, i) => `<div class="btip ${s.picked.includes(i) ? 'sel' : ''}"><button class="bt" data-a="tip" data-i="${i}">${s.picked.includes(i) ? `<span class="no">${s.picked.indexOf(i) + 1}</span>` : ''}<img src="${A(t[0])}" alt=""><b>${t[1]}</b></button><button class="ib2 bh" data-a="tipv" data-i="${i}" title="Hear the tip">${ICON.speak}</button></div>`).join('')}</div>`;
  else if (cur === undefined) h += `<div class="panel donebox big">${IMG('obj_trophy_brain', 'dimg')}<h3>Three boosters explained!</h3><p>Your recordings are in “My recordings”.</p><div class="actions"><button class="cbtn t" data-a="go" data-v="s3">Talk Time →</button><button class="cbtn g" data-a="tipsAgain">Choose new tips</button></div></div>`;
  else { const t = D.tips[cur]; h += `<div class="bspeak"><div class="panel bigtip"><img src="${A(t[0])}" alt=""><h3>${t[1]}</h3><p>${gl(t[2])}</p><button class="cbtn g sm" data-a="tipv" data-i="${cur}">${ICON.speak} Hear the tip</button>
      <div class="frames"><b>Start like this:</b>${D.frames.map(f => `<span>${f}</span>`).join('')}</div></div>
      <div class="panel recp" id="recp">${team() ? `<span class="who3">${esc(cur1())} speaks</span>` : ''}<div class="rh"><b>Tip ${s.picked.indexOf(cur) + 1} of 3. Say 2–4 sentences: how does it help you? Do you do it?</b></div>${recCore()}</div></div>`; }
  $('#main').innerHTML = `<section class="s3 s2b ${s.picked.length >= 3 ? 'slim' : ''}">${h}</section>`; bPend = null;
  hostOnce(17); CUR = { repeat: () => vo(cur === undefined ? 'h_17' : tv(cur)), skip: () => { SFX.play('skip'); if (s.picked.length < 3) { const l = shuffle(D.tips.map((_, i) => i)).filter(i => !s.picked.includes(i)); while (s.picked.length < 3) s.picked.push(l.pop()); } else if (cur !== undefined) s.done.push(cur); else { go('s3'); return; } save(); steps(); s2View(); } };
}
const cur1 = () => cur().n;
function soft() { hush(); narr.pause(); narr.onended = null; clearTimeout(advT); clearInterval(tmr); if (REC.active) recStop(); }
function recCore() {
  return `<div class="recrow"><button class="recbig" data-a="s3rec" id="s3rec" title="Record"><i></i></button><canvas class="wave" id="wave"></canvas><div class="ring" id="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="169.6" id="ringfg"/></svg><b id="ringt">0:00</b></div></div>
    <div><div class="lab">LIVE TEXT</div><div class="transcript" id="trans"><span class="ph">Press the red button and speak.</span></div></div>
    <div><div class="lab">MEMORY WORDS YOU USED</div><div class="tw" id="tw">${D.targets.map(w => `<span data-w="${w}">${w}</span>`).join('')}</div></div>
    <div id="after"></div><button class="linkbtn" data-a="live">${team() ? 'We spoke without recording → score it' : 'I spoke without recording → score it'}</button>`;
}
function boostPanel(it) {
  const wu = it ? usedWords(it.text) : [], tp = it ? Math.min(4, Math.floor(it.dur / 8)) : 0; bPend = { tp, wp: Math.min(4, wu.length), rate: 0 };
  $('#after').innerHTML = `${it ? coachHTML(it) : ''}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio><div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Memory words · ${wu.join(', ') || '—'}</span><b>+${bPend.wp}</b></div>` : ''}
    <div class="srow"><span>${team() ? 'Class, rate the talk' : 'Rate your talk'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div><button class="cbtn big" data-a="s3save">Save points →</button></div>`;
}
function boostSave() {
  if (!bPend || !bPend.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; } const s = S.s2, i = s.picked.find(k => !s.done.includes(k)); if (i === undefined) return;
  hit(true); award(bPend.tp + bPend.wp + bPend.rate * 2, 's2', 'Memory Boosters'); s.done.push(i); save(); steps(); nextTurn(true); if (s.done.length >= 3) SFX.play('power'); s2View(); scrollTo(0, 0);
}

// ================= SECTION 3 · TALK TIME =================
const NQ = D.questions.length, pad2 = n => String(n).padStart(2, '0');
function s3View() {
  soft(); SFX.setAmb('lounge'); const s = S.s3, i = s.q, Q = D.questions[i], card = s.card[i], done = s.done[i], host = Q[2];
  $('#main').innerHTML = `<section class="s3 slim tt">${banner('bg_s3_3d', 'wave', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}
    <div class="qlist">${D.questions.map((_, k) => `<button class="${k === i ? 'on' : ''} ${s.done[k] ? 'done' : ''}" data-a="q3" data-i="${k}" title="${D.questions[k][3]}">${k === 0 ? 'W' : k}</button>`).join('')}<span class="small">${s3N()} answered · goal 5</span></div>
    <div class="speak3">
      <div class="panel qbox"><div class="qcard3"><span class="qn">${i === 0 ? 'Warm-up' : `Question ${i} · ${Q[3]}`}</span>${team() ? `<span class="who3">${esc(cur().n)} speaks</span>` : ''}<h3>${gl(esc(Q[0]))}</h3></div>
        <div class="scene3">${IMG('scn_q' + pad2(i), '', 'Picture for the question')}</div>
        <div class="qrow"><div class="ccard ${card !== undefined ? 'flip' : ''}" ${card === undefined && !done ? 'data-a="draw"' : ''}><div class="cf front">${IMG('obj_cards', 'cimg') || ICON.star}<b>Challenge card</b><span>+3 points</span></div>
          <div class="cf back">${card !== undefined ? `<small>CHALLENGE</small><b>${esc(D.challenges[card][0])}</b>` : ''}</div></div>
          <div class="timer"><div class="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0" id="thfg" style="stroke:var(--sun)"/></svg><b id="tht">20</b></div>
          <button class="smallbtn" data-a="think">Think 20 s</button></div></div>
        <div class="follow"><b>${team() ? 'Listener, ask:' : 'Also answer:'}</b> ${esc(Q[1])}</div></div>
      <div class="panel recp" id="recp">${done ? doneHTML(i) : `<div class="rh"><b>Press and speak (up to 90 s).</b></div>${recCore()}`}</div>
      <div class="panel cbox"><div class="hostc">${IMG(host + '_talk', 'hostimg', host)}<span>${host === 'maya' ? 'Maya' : 'Leo'} shows you how.</span></div>${coachLeft(i)}</div>
    </div></section>`;
  hostOnce(18); CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else vo('h_18'); }, skip: () => { SFX.play('skip'); S.s3.q = (S.s3.q + 1) % NQ; save(); s3View(); } };
}
const nextQ = () => { for (let k = 1; k <= NQ; k++) { const c = (S.s3.q + k) % NQ; if (!S.s3.done[c]) return c; } return (S.s3.q + 1) % NQ; };
function doneHTML(i) { const sc = S.s3.sc[i] || {}, n = s3N(); return `<div class="donebox"><b class="big">+${sc.got || 0}</b><p>points for this question${sc.who ? ' · ' + esc(sc.who) : ''}</p>${n < NQ ? `<button class="cbtn big" data-a="q3" data-i="${nextQ()}">Next question →</button>` : ''}${n >= 5 ? '<button class="cbtn t" data-a="go" data-v="game">Memory Flash game →</button>' : ''}<button class="cbtn g" data-a="redoQ">Answer again</button></div>`; }
function draw() { const s = S.s3; if (s.card[s.q] !== undefined) return; const used = Object.values(s.card); let pool = D.challenges.map((_, k) => k).filter(k => !used.includes(k)); if (!pool.length) pool = D.challenges.map((_, k) => k); s.card[s.q] = pool[Math.floor(Math.random() * pool.length)]; save(); SFX.play('reveal'); const c = $('.ccard'); $('.back', c).innerHTML = `<small>YOUR CHALLENGE</small><b>${esc(D.challenges[s.card[s.q]][0])}</b>`; c.classList.add('flip'); c.removeAttribute('data-a'); }
function think() { clearInterval(tmr); if (REC.active) return; let n = 20; SFX.init(); vo('b_11'); tmr = setInterval(() => { n--; const t = $('#tht'), f = $('#thfg'); if (!t) { clearInterval(tmr); return; } t.textContent = n; f.style.strokeDashoffset = 169.6 * (1 - n / 20); if (n <= 5 && n > 0) SFX.play('think'); if (n <= 0) { clearInterval(tmr); SFX.play('timeup'); vo('b_08'); } }, 1000); }
const hitWords = txt => { let h = esc(txt); const used = new Set(); D.targets.forEach(w => { const st = w.replace(/e$/, ''), rx = new RegExp('\\b(' + w + '(?:s|es|ed|d|ing|y|ization)?|' + st + 'ing)\\b', 'gi'); if (rx.test(txt)) used.add(w); rx.lastIndex = 0; h = h.replace(rx, '<span class="hit">$1</span>'); }); return [h, used]; };
const usedWords = t => [...hitWords(t || '')[1]];
async function s3rec() {
  SFX.init(); const b = $('#s3rec'); if (REC.active) { recStop(); return; } clearInterval(tmr); hush(); narr.pause(); const boost = S.view === 's2', max = boost ? 60 : 90;
  const label = boost ? `Memory Boosters · ${D.tips[S.s2.picked.find(k => !S.s2.done.includes(k))][1]}` : `Talk Time · ${S.s3.q === 0 ? 'Warm-up' : 'Q' + S.s3.q}`;
  const ok = await recStart(label + (team() ? ' · ' + cur().n : ''), $('#wave'), (txt, na) => { const tr = $('#trans'); if (!tr) return; if (na) { tr.innerHTML = '<span class="ph">Live text works in Chrome and Edge. Your voice is still recorded.</span>'; return; }
    const [h, used] = hitWords(txt); tr.innerHTML = h || '<span class="ph">Listening…</span>'; $$('#tw span').forEach(s => s.classList.toggle('got', used.has(s.dataset.w))); },
  it => { clearInterval(tmr); if (!b.isConnected) return; b.classList.remove('on'); S.view === 's2' ? boostPanel(it) : scorePanel(it); });
  if (!ok) { $('#trans').innerHTML = '<span class="ph">The microphone is not available. Allow it in your browser, or use “spoke without recording”.</span>'; return; }
  b.classList.add('on'); $('#after').innerHTML = ''; const t0 = Date.now();
  tmr = setInterval(() => { const s = (Date.now() - t0) / 1000, r = $('#ringt'); if (!r) { clearInterval(tmr); return; } r.textContent = fmt(s); $('#ringfg').style.strokeDashoffset = 169.6 * (1 - Math.min(1, s / max)); if (s >= max) { clearInterval(tmr); SFX.play('timeup'); recStop(); } }, 250);
}
function autoCheck(card, it) {
  if (!it || card === undefined) return null; const c = D.challenges[card][1], t = (it.text || '').toLowerCase();
  if (typeof c === 'number') return c === 45 ? it.dur >= 45 : t ? usedWords(t).length >= c : null;
  if (typeof c === 'string' && t) return new RegExp('\\b(' + c + ')').test(t); return null;
}
function scorePanel(it) {
  const s = S.s3, i = s.q, card = s.card[i], tp = it ? Math.min(6, Math.floor(it.dur / 10)) : 0, wu = it ? usedWords(it.text) : [], wp = Math.min(5, wu.length), ac = autoCheck(card, it);
  s.pending = { tp, wp, ch: ac === true ? 1 : 0, rate: 0, st: 0 }; const fbk = it ? coachHTML(it) : '';
  $('#after').innerHTML = `${fbk}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio>
      <div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Memory words · ${wu.join(', ') || '—'}</span><b>+${wp}</b></div><div class="srow"><span>Answer Ladder steps</span><b id="stpts">+${s.pending.st}</b></div>` : ''}
    ${card !== undefined ? `<div class="srow"><span>Challenge: ${esc(D.challenges[card][0])}</span><div class="yn"><button data-a="chYes" class="${ac === true ? 'on' : ''}">Done</button><button data-a="chNo" class="${ac === false ? 'on' : ''}">Not yet</button></div></div>` : ''}
    <div class="srow"><span>${team() ? 'Listeners, rate the answer' : 'Rate your answer'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div>
    <button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (it && it.text) { const st = s.pending.st; setTimeout(() => vo(st >= 4 ? 'b_09' : 'b_10'), 700); }
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function s3save() {
  if (S.view === 's2') { boostSave(); return; }
  const s = S.s3, i = s.q, P = s.pending; if (!P || !P.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; }
  const who = cur().n; hit(true); const got = award(P.tp + P.wp + (P.st || 0) + (P.ch ? 3 : 0) + P.rate * 2, 's3', 'Talk Time');
  s.done[i] = 1; s.sc[i] = { got, who: team() ? who : '' }; delete s.pending; save(); steps(); nextTurn(true); s3View(); scrollTo(0, 0); if (P.rate === 3) vo('b_12');
}
function setRate(n) { const P = S.view === 's2' ? bPend : S.s3.pending; if (P) P.rate = n; $$('.scorep .stars button').forEach((b, k) => b.classList.toggle('on', k < n)); SFX.play('snap'); }

// ================= MEMORY FLASH (class game) =================
let GM = null;
function gView() {
  soft(); SFX.setAmb('boost'); const g = S.g, n = Math.min(9, 4 + g.lv);
  $('#main').innerHTML = `<section class="s3 gmv"><div class="panel gmbox"><div class="gmh"><div class="sg">${BULBY('run')}</div><div><h2>Memory Flash</h2><p>Look at the pictures. They close. One is missing. Which one?</p>${ar('انظر إلى الصور. ستختفي، ثم تنقص واحدة. ما هي؟')}</div>
    <div class="gmlv"><small>Level</small><b>${g.lv + 1}</b></div></div><div id="gm"></div></div></section>`;
  CUR = { repeat: () => { if (GM && GM.st !== 'idle') gStart(); }, skip: () => { SFX.play('skip'); if (GM && GM.st === 'ask') gPick(-1); else gStart(); } };
  GM = { st: 'idle' }; $('#gm').innerHTML = `<div class="gmidle">${IMG('obj_polaroid', 'dimg')}<p>${team() ? `<b>${esc(cur().n)}</b>, you` : 'You'} will see <b>${n} pictures</b> for ${n + 1} seconds.</p><button class="cbtn big t" data-a="gStart">Start →</button></div>`;
}
const flashCard = (f, c = '') => `<div class="fcard ${c}">${IMG(f[0], '', f[1])}<b>${f[1]}</b></div>`;
function gStart() {
  if (!$('#gm')) return; clearInterval(tmr); hush(); SFX.init(); const n = Math.min(9, 4 + S.g.lv), set = shuffle(D.flash).slice(0, n), miss = set[Math.floor(Math.random() * n)];
  const rest = D.flash.filter(f => !set.includes(f)), opts = shuffle([miss, ...shuffle(set.filter(f => f !== miss)).slice(0, 0), ...shuffle(rest).slice(0, 2)]);
  GM = { st: 'look', set, miss, opts }; let k = n + 1; SFX.play('go');
  $('#gm').innerHTML = `<div class="gmbar"><b>Remember!</b><i><u id="gmfill"></u></i><span id="gmt">${k}</span></div><div class="fgrid" style="--n:${n};--m:${n <= 4 ? 2 : 3}">${set.map(f => flashCard(f)).join('')}</div>`; const T = k;
  requestAnimationFrame(() => { const u = $('#gmfill'); if (u) { u.style.transition = `width ${T}s linear`; u.style.width = '0%'; } });
  tmr = setInterval(() => { k--; const t = $('#gmt'); if (!t) { clearInterval(tmr); return; } t.textContent = k; if (k <= 3 && k > 0) SFX.play('tick'); if (k <= 0) { clearInterval(tmr); gHide(); } }, 1000);
}
function gHide() {
  SFX.play('flip'); $$('.fgrid .fcard').forEach(c => c.classList.add('shut'));
  advT = setTimeout(() => { const el = $('#gm'); if (!el || !GM.miss) return; GM.st = 'ask'; SFX.play('reveal');
    el.innerHTML = `<div class="fgrid" style="--n:${GM.set.length};--m:${GM.set.length <= 4 ? 2 : 3}">${shuffle(GM.set.filter(f => f !== GM.miss)).map(f => flashCard(f)).join('')}<div class="fcard q"><span>?</span></div></div><p class="gmq">What is missing? <b>Say it, then tap it.</b></p><div class="opts3 gmo">${GM.opts.map((f, i) => `<button class="ob" data-a="gPick" data-i="${i}">${f[1]}</button>`).join('')}</div>`; }, 900);
}
function gPick(i) {
  if (!GM || GM.st !== 'ask') return; GM.st = 'done'; const f = GM.miss, ok = i >= 0 && GM.opts[i] === f, g = S.g; $$('.gmo .ob').forEach((b, k) => { b.disabled = true; if (GM.opts[k] === f) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
  const q = $('.fcard.q'); if (q) q.outerHTML = flashCard(f, 'found'); hit(ok); SFX.play(ok ? 'brain' : 'bad'); if (ok) { award(2 + g.lv, 'g', 'memory'); g.lv = Math.min(5, g.lv + 1); g.top = Math.max(g.top, g.lv); } else if (i >= 0) g.lv = Math.max(0, g.lv - 1); save();
  if (f[2]) setTimeout(() => { if (GM && GM.miss === f) say(f[2]); }, 700); else vo(ok ? 'b_02' : 'b_05');
  $('.gmq').innerHTML = `${ok ? 'Yes!' : 'Not this time.'} The missing one: <b>${f[1]}</b>.`; const d = document.createElement('div'); d.className = 'actions'; d.innerHTML = `<button class="cbtn t" data-a="gNext">Next round →</button><button class="cbtn g" data-a="gSent">I said a sentence with “${f[1]}” +1</button>`; $('#gm').appendChild(d); if (innerWidth <= 900) d.scrollIntoView({ block: 'end', behavior: 'smooth' });
}

// ================= ANSWER COACH =================
