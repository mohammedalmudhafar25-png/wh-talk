function recCore() {
  return `<div class="recrow"><button class="recbig" data-a="s3rec" id="s3rec" title="Record"><i></i></button><canvas class="wave" id="wave"></canvas><div class="ring" id="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="169.6" id="ringfg"/></svg><b id="ringt">0:00</b></div></div>
    <div><div class="lab">LIVE TEXT</div><div class="transcript" id="trans"><span class="ph">Press the red button and speak.</span></div></div>
    <div class="${S.view === 'game' ? 'hide' : ''}"><div class="lab">OFFICE WORDS YOU USED</div><div class="tw" id="tw">${D.targets.map(w => `<span data-w="${w}">${w}</span>`).join('')}</div></div>
    <div id="after"></div><button class="linkbtn" data-a="live">${team() ? 'We spoke without recording → score it' : 'I spoke without recording → score it'}</button>`;
}
// ================= SECTION 3 · TALK TIME =================
const NQ = D.questions.length;
const banner = (bg, t, d, a) => `<div class="stagehead light" style="${BG(bg)}"><div class="in"><h2>${t}</h2><p>${d}</p>${ar(a)}</div></div>`;
const qScene = q => { const [bg, ch, ob] = q[4], n = ch.length; return `<div class="qs n${n}" style="${BG(bg)}">${ch.map(([c, p], k) => `<span>${CHR(c, p, '', n > 1 && k === 0 ? !(FACE[c] || {})[p] : n > 1 ? !!(FACE[c] || {})[p] : false)}</span>`).join('')}${ob.length ? `<div class="qo2">${ob.map(k => WI(k)).join('')}</div>` : ''}</div>`; };
function s3View() {
  soft(); SFX.setAmb('lounge'); const s = S.s3, i = s.q, Q = D.questions[i], card = s.card[i], done = s.done[i], host = Q[2];
  $('#main').innerHTML = `<section class="s3 slim tt">${banner('bg_talk_3d', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}
    <div class="qlist">${D.questions.map((_, k) => `<button class="${k === i ? 'on' : ''} ${s.done[k] ? 'done' : ''}" data-a="q3" data-i="${k}" title="${D.questions[k][3]}">${k + 1}</button>`).join('')}<span class="small">${s3N()} answered · goal 5</span></div>
    <div class="speak3">
      <div class="panel qbox"><div class="qcard3"><span class="qn">Question ${i + 1} · ${Q[3]}</span>${team() ? `<span class="who3">${esc(cur().n)} speaks</span>` : ''}<h3>${esc(Q[0])} <button class="ib2 qh" data-a="qSay" title="Hear the question">${ICON.speak}</button></h3></div>
        <div class="scene3">${qScene(Q)}</div>
        <div class="qrow"><div class="ccard ${card !== undefined ? 'flip' : ''}" ${card === undefined && !done ? 'data-a="draw"' : ''}><div class="cf front">${IMG('obj_cards', 'cimg') || ICON.star}<b>Challenge card</b><span>+3 points</span></div>
          <div class="cf back">${card !== undefined ? `<small>CHALLENGE</small><b>${esc(D.challenges[card][0])}</b>` : ''}</div></div>
          <div class="timer"><div class="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0" id="thfg" style="stroke:var(--sun)"/></svg><b id="tht">20</b></div>
          <button class="smallbtn" data-a="think">Think 20 s</button></div></div>
        <div class="follow"><b>${team() ? 'Listener, ask:' : 'Also answer:'}</b> ${esc(Q[1])}</div></div>
      <div class="panel recp" id="recp">${done ? doneHTML(i) : `<div class="rh"><b>Press and speak (up to 90 s).</b></div>${recCore()}`}</div>
      <div class="panel cbox"><div class="hostc">${CHR(host, 'talk', 'hostimg')}<span>${D.names[host][0]} shows you how.</span></div>${coachLeft(i)}</div>
    </div></section>`;
  if (!S.heard.h12) hostOnce(12); else if (!done && S.s3.heardQ !== i) qSay(); S.s3.heardQ = i; CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else qSay(); }, skip: () => { SFX.play('skip'); S.s3.q = (S.s3.q + 1) % NQ; save(); s3View(); } };
}
const qSay = () => seq(['q_' + pad2(S.s3.q + 2)]);
const nextQ = () => { for (let k = 1; k <= NQ; k++) { const c = (S.s3.q + k) % NQ; if (!S.s3.done[c]) return c; } return (S.s3.q + 1) % NQ; };
function doneHTML(i) { const sc = S.s3.sc[i] || {}, n = s3N(); return `<div class="donebox"><b class="big">+${sc.got || 0}</b><p>points for this question${sc.who ? ' · ' + esc(sc.who) : ''}</p>${n < NQ ? `<button class="cbtn big" data-a="q3" data-i="${nextQ()}">Next question →</button>` : ''}${n >= 5 ? '<button class="cbtn t" data-a="go" data-v="game">Office Shuffle →</button>' : ''}<button class="cbtn g" data-a="redoQ">Answer again</button></div>`; }
function draw() { const s = S.s3; if (s.card[s.q] !== undefined) return; const used = Object.values(s.card); let pool = D.challenges.map((_, k) => k).filter(k => !used.includes(k)); if (!pool.length) pool = D.challenges.map((_, k) => k); s.card[s.q] = pool[Math.floor(Math.random() * pool.length)]; save(); SFX.play('reveal'); const c = $('.ccard'); $('.back', c).innerHTML = `<small>YOUR CHALLENGE</small><b>${esc(D.challenges[s.card[s.q]][0])}</b>`; c.classList.add('flip'); c.removeAttribute('data-a'); }
function think() { clearInterval(tmr); if (REC.active) return; let n = 20; SFX.init(); vo('b_11'); tmr = setInterval(() => { n--; const t = $('#tht'), f = $('#thfg'); if (!t) { clearInterval(tmr); return; } t.textContent = n; f.style.strokeDashoffset = 169.6 * (1 - n / 20); if (n <= 5 && n > 0) SFX.play('think'); if (n <= 0) { clearInterval(tmr); SFX.play('timeup'); vo('b_08'); } }, 1000); }
const hitWords = txt => { let h = esc(txt); const used = new Set(); D.targets.forEach(w => { const st = w.replace(/e$/, ''), rx = new RegExp('\\b(' + w + '(?:s|es|ed|d|ing|y|ization)?|' + st + 'ing)\\b', 'gi'); if (rx.test(txt)) used.add(w); rx.lastIndex = 0; h = h.replace(rx, '<span class="hit">$1</span>'); }); return [h, used]; };
const usedWords = t => [...hitWords(t || '')[1]];
async function s3rec() {
  SFX.init(); const b = $('#s3rec'); if (REC.active) { recStop(); return; } clearInterval(tmr); quiet(); const boost = S.view === 'game', max = boost ? 60 : 90;
  const label = boost ? ('Office Shuffle' + (GC && GC.who ? ' · ' + GC.who.join(' + ') : '')) : `Talk Time · Q${S.s3.q + 1}`;
  const ok = await recStart(label + (team() ? ' · ' + cur().n : ''), $('#wave'), (txt, na) => { const tr = $('#trans'); if (!tr) return; if (na) { tr.innerHTML = '<span class="ph">Live text works in Chrome and Edge. Your voice is still recorded.</span>'; return; }
    const [h, used] = hitWords(txt); tr.innerHTML = h || '<span class="ph">Listening…</span>'; $$('#tw span').forEach(s => s.classList.toggle('got', used.has(s.dataset.w))); },
  it => { clearInterval(tmr); if (!b.isConnected) return; b.classList.remove('on'); S.view === 'game' ? shufPanel(it) : scorePanel(it); });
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
      <div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Office words · ${wu.join(', ') || '—'}</span><b>+${wp}</b></div><div class="srow"><span>Answer Ladder steps</span><b id="stpts">+${s.pending.st}</b></div>` : ''}
    ${card !== undefined ? `<div class="srow"><span>Challenge: ${esc(D.challenges[card][0])}</span><div class="yn"><button data-a="chYes" class="${ac === true ? 'on' : ''}">Done</button><button data-a="chNo" class="${ac === false ? 'on' : ''}">Not yet</button></div></div>` : ''}
    <div class="srow"><span>${team() ? 'Listeners, rate the answer' : 'Rate your answer'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div>
    <button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (it && it.text) { const st = s.pending.st; setTimeout(() => vo(st >= 4 ? 'b_09' : 'b_10'), 700); }
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function s3save() {
  if (S.view === 'game') { shufSave(); return; }
  const s = S.s3, i = s.q, P = s.pending; if (!P || !P.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; }
  const who = cur().n; hit(true); const got = award(P.tp + P.wp + (P.st || 0) + (P.ch ? 3 : 0) + P.rate * 2, 's3', 'Talk Time');
  s.done[i] = 1; s.sc[i] = { got, who: team() ? who : '' }; delete s.pending; save(); steps(); nextTurn(true); s3View(); scrollTo(0, 0); if (P.rate === 3) vo('b_12');
}
function setRate(n) { const P = S.view === 'game' ? GP : S.s3.pending; if (P) P.rate = n; $$('.scorep .stars button').forEach((b, k) => b.classList.toggle('on', k < n)); SFX.play('snap'); }


// ================= OFFICE SHUFFLE: three cards, no script =================
let GP = null, GC = null;
const rnd = a => a[Math.floor(Math.random() * a.length)];
function gView() {
  soft(); SFX.setAmb('boost'); const c = S.g.c; GC = c || null; GP = null;
  $('#main').innerHTML = `<section class="s3 slim shuf">${banner('bg_openoffice', 'Office Shuffle', 'Get three cards. Act the scene for 45 seconds. No script!', 'خذ ثلاث بطاقات ومثّل المشهد 45 ثانية بلا نص.')}
    <div class="gcards" id="gcards">${c ? gCards(c) : [ICS('groups', ''), IMG('w_id_card'), ICS('cards', '')].map((x, k) => `<div class="gc back">${x}<b>${['Who and where', 'Use this', 'The problem'][k]}</b></div>`).join('')}</div>
    ${gNames(!c)}
    <div class="actions gact"><button class="cbtn big t" data-a="shuf">${c ? 'New cards' : 'Shuffle →'}</button>${c ? `<button class="cbtn g" data-a="gThink">Think 20 s <b id="gth"></b></button>` : ''}</div>
    ${c ? `<div class="panel recp" id="recp">${team() ? `<span class="who3">${esc(cur().n)}</span>` : ''}<div class="rh"><b>${c.who ? `${bd(c.who[0])} and ${c.who[1] ? bd(c.who[1]) : 'a friend'}, act the scene!` : team() ? 'Act the scene together.' : 'Play both people, or call a friend.'}</b></div>${recCore()}</div>` : ''}</section>`;
  CUR = { repeat: () => { if (GC) seq(['tw_' + pad2(GC.t)]); }, skip: () => { SFX.play('skip'); shuf(); } };
}
function gCards(c) { const [bg, wh] = D.places[c.p], T = D.twists[c.t]; const q = [bg, [[c.a, 'stand'], [c.b, 'happy']], []]; return `<div class="gc"><small>Who and where</small>${qScene([0, 0, 0, 0, q])}${c.who ? `<div class="gwho">${[c.a, c.b].map((x, k) => `<span><b class="gpn">${c.who[k] ? bd(c.who[k]) : 'A friend'}</b><small>is ${D.names[x][0]}</small></span>`).join('')}</div><em>${wh[0].toUpperCase() + wh.slice(1)}</em>` : `<b>${D.names[c.a][0]} and ${D.names[c.b][0]}, ${wh}</b>`}</div><div class="gc"><small>Use this word</small><div class="gob">${WI(c.o)}</div><b>${W[c.o].w}</b><button class="ib2" data-a="wsay" data-k="${c.o}">${ICON.speak}</button></div><div class="gc prb"><small>The problem</small><h3>${esc(T[0])}</h3><button class="exl" data-a="gLine">${ICON.speak}<span>${esc(T[1])}</span></button><em>Say this line in your scene.</em></div>`; }
// class names: everyone gets a turn before anyone plays again. Names stay on this device.
const bd = n => `<bdi>${esc(n)}</bdi>`, gN = () => S.g.names || (S.g.names = []);
function gDraw(n, not = []) { const out = []; while (out.length < n) { let bag = (S.g.bag || []).filter(x => gN().includes(x) && !out.includes(x) && !not.includes(x)); if (!bag.length) { bag = shuffle(gN().filter(x => !out.includes(x) && !not.includes(x))); if (!bag.length) break; S.g.bag = [...bag, ...gN().filter(x => !bag.includes(x))]; } out.push(bag[0]); S.g.bag = S.g.bag.filter(x => x !== bag[0]); } return out; }
function gNames(open) { const L = gN(), B = S.g.bag || []; return `<details class="panel gnm" id="gnm" ${open ? 'open' : ''}><summary>${ICS('groups', '')}<b>Student names</b><span id="gnc">${L.length || ''}</span></summary><div class="wrow"><input class="dw" id="gn" maxlength="600" placeholder="Write a name, press Enter" autocomplete="off" spellcheck="false"><button class="cbtn t" data-a="gnAdd">Add</button></div><div class="mchips" id="gnl">${L.map((n, i) => `<button data-a="gnx" data-i="${i}" class="${B.length && !B.includes(n) ? 'pl' : ''}" title="Remove">${bd(n)} ×</button>`).join('')}</div></details>`; }
function gnRedraw() { const d = $('#gnm'); if (d) d.outerHTML = gNames(true); }
function gnAdd() { const e = $('#gn'), L = gN(); if (!e) return; e.value.split(/[,،;؛\n]+/).map(x => x.trim().replace(/\s+/g, ' ').slice(0, 28)).filter(Boolean).forEach(n => { if (L.length < 80 && !L.some(x => x.toLowerCase() === n.toLowerCase())) { L.push(n); if (S.g.bag && S.g.bag.length) S.g.bag.splice(Math.floor(Math.random() * (S.g.bag.length + 1)), 0, n); } }); save(); SFX.play('snap'); gnRedraw(); $('#gn').focus(); }
function gnDel(i) { const n = gN().splice(i, 1)[0], c = S.g.c; S.g.bag = (S.g.bag || []).filter(x => x !== n); SFX.play('tap');
  if (c && c.who && c.who.includes(n) && !REC.active && !GP) { const k = c.who.indexOf(n), r = gDraw(1, c.who); if (r.length) c.who[k] = r[0]; else c.who.splice(k, 1); if (!c.who.length) delete c.who; save(); gView(); const d = $('#gnm'); if (d) d.open = true; return; } save(); gnRedraw(); }
// the names roll for a moment, then stop on the two players
function gRoll() { const L = gN(), els = $$('.gpn'), end = els.map(e => e.innerHTML); if (L.length < 3 || matchMedia('(prefers-reduced-motion:reduce)').matches) return; let k = 0; const iv = setInterval(() => { if (!els[0].isConnected) { clearInterval(iv); return; } if (++k > 9) { clearInterval(iv); els.forEach((e, i) => { e.innerHTML = end[i]; e.classList.add('hit'); }); SFX.play('reveal'); return; } els.forEach(e => e.innerHTML = bd(rnd(L))); if (k % 2) SFX.play('tick'); }, 90); }
function shuf() { soft(); const P = shuffle(Object.keys(D.names)); S.g.c = { a: P[0], b: P[1], p: Math.floor(Math.random() * D.places.length), o: rnd(D.words).k, t: Math.floor(Math.random() * D.twists.length) }; const who = gDraw(2); if (who.length) S.g.c.who = who; save(); SFX.play('paper'); $$('.gc').forEach((g, k) => setTimeout(() => g.classList.add('turn'), k * 90)); advT = setTimeout(() => { gView(); SFX.play('reveal'); if (S.g.c.who) gRoll(); if (S.g.c.t === 4) SFX.play('phone'); }, 480); }
function gThink() { clearInterval(tmr); if (REC.active) return; let n = 20; vo('b_11'); tmr = setInterval(() => { n--; const e = $('#gth'); if (!e) { clearInterval(tmr); return; } e.textContent = n; if (n <= 3 && n) SFX.play('tick'); if (n <= 0) { clearInterval(tmr); e.textContent = ''; SFX.play('timeup'); vo('b_08'); } }, 1000); }
function shufPanel(it) {
  const T = D.twists[GC.t][1], tx = it && it.text || '', w = tx ? hasW(tx, GC.o) : false, h = tx ? lcsMatch(toks(T), toks(tx)).filter(Boolean).length / toks(T).length >= .7 : false, tp = it ? Math.min(4, Math.floor(it.dur / 10)) : 0; GP = { w, h, tp, rate: 0, tx: !!tx };
  $('#after').innerHTML = `${it && tx ? coachHTML(it) : ''}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio><div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div>` : ''}
    <div class="srow"><span>You used “${W[GC.o].w}”</span><div class="yn"><button data-a="gyn" data-k="w" class="${w ? 'on' : ''}">${w ? '✓ Yes' : 'Yes'}</button></div></div><div class="srow"><span>You said “${esc(T)}”</span><div class="yn"><button data-a="gyn" data-k="h" class="${h ? 'on' : ''}">${h ? '✓ Yes' : 'Yes'}</button></div></div>
    <div class="srow"><span>${team() ? 'Class, rate the scene' : 'Rate your scene'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div><button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function shufSave() { if (!GP || !GP.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; } hit(true); award(GP.tp + (GP.w ? 2 : 0) + (GP.h ? 3 : 0) + GP.rate * 2, 'g', 'Office Shuffle'); S.g.n++; S.g.c = null; save(); SFX.play('applause'); nextTurn(true); gView(); scrollTo(0, 0); }

// ================= RESULTS =================
function endView() {
  SFX.setAmb('lounge'); const P = S.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.p - a.p), tot = total(), k = jobAt(tot), nx = D.titles[k + 1], tie = team() && P[0].p === P[1].p, g = gotAll();
  $('#main').innerHTML = `<section class="s3 endv2"><div class="stagehead endh" style="${BG('bg_end_3d', '')}"><div class="in"><h2>${tot === 0 ? 'No points yet' : team() ? (tie ? 'It’s a tie!' : `${esc(P[0].n)} wins!`) : 'The workday is over!'}</h2><p>${tot ? `${tot} points.` : 'Answer some questions first.'} ${S.best > 1 ? `Best streak: ${S.best}.` : ''}</p></div></div>
    <div class="endg"><div class="panel endl">${team() && tot ? `<div class="podium">${P.map((p, r) => `<div class="pod r${r}">${r < 3 && p.p ? IMG('obj_medal_' + ['gold', 'silver', 'bronze'][r], 'tro') : `<span class="rk">${r + 1}</span>`}<b>${esc(p.n)}</b><em>${p.p}</em></div>`).join('')}</div>` : ''}
      <div class="idc"><div class="idh">MYALM Office</div><div class="idb">${CHR(['noor', 'yousif', 'yousif', 'karim', 'rana', 'hassan'][k], 'happy')}<div><small>${team() ? 'Our class' : 'Job title'}</small><b>${D.titles[k][1]}</b><span>${nx ? `${nx[0] - tot} points to ${nx[1]}` : 'You reached the top!'}</span><i class="prog"><u style="width:${nx ? (tot - D.titles[k][0]) / (nx[0] - D.titles[k][0]) * 100 : 100}%"></u></i></div></div></div>
      <div class="actions"><button class="cbtn g" data-a="dlres">${ICON.down} Save results</button><button class="cbtn" data-a="restart">Play again</button></div></div>
    <div class="panel endr"><div class="secpts four">${[['desk', 'Your Desk', 's1'], ['office', 'Office Day', 's2'], ['chat', 'Talk Time', 's3'], ['cards', 'Shuffle', 'g']].map(([ic, t, k2]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${S.pts[k2]}</b></div>`).join('')}</div>
      <div class="rst">${[['desk', 'Word sets passed', S.s1.stars.filter(Boolean).length + ' of 4'], ['replay', 'Words remembered', g.length + ' of 33'], ['draw', 'Drawings', Object.keys(S.s1.draw).length + ' of 10'], ['sentence', 'Long sentences', Object.keys(S.s1.built).length + ' of 10'], ['office', 'Office talks', s2N() + ' of 16'], ['chat', 'Questions answered', s3N() + ' of 19']].map(([ic, t, v]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${v}</b></div>`).join('')}</div>
      <div class="todo"><b>For homework</b><p>Look at five things on your real desk. Say one long sentence about each. Record yourself!</p></div></div></div></section>`;
  if (tot > 0) { SFX.play('drum'); advT = setTimeout(() => { SFX.play('applause'); vo('h_15'); }, 2300); }
  CUR = { repeat: () => vo('h_15'), skip: () => {} };
}

// ================= ANSWER COACH =================
