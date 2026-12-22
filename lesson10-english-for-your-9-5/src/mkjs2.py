from mkjs import R
L='/home/claude/l18/build/'
c=open(L+'c18.js').read()
i=c.index("function recCore()"); j=c.index("function boostPanel(it)"); core=c[i:j]
core=R(core,'MEMORY WORDS YOU USED','OFFICE WORDS YOU USED'); core=R(core,"""    <div><div class="lab">OFFICE""","""    <div class="${S.view === 'game' ? 'hide' : ''}"><div class="lab">OFFICE""")
i=c.index("// ================= SECTION 3"); j=c.index("// ================= MEMORY FLASH"); t=c[i:j]
t=R(t,"const NQ = D.questions.length, pad2 = n => String(n).padStart(2, '0');","const NQ = D.questions.length;\nconst banner = (bg, t, d, a) => `<div class=\"stagehead light\" style=\"${BG(bg)}\"><div class=\"in\"><h2>${t}</h2><p>${d}</p>${ar(a)}</div></div>`;\nconst qScene = q => { const [bg, ch, ob] = q[4], n = ch.length; return `<div class=\"qs n${n}\" style=\"${BG(bg)}\">${ch.map(([c, p], k) => `<span>${CHR(c, p, '', n > 1 && k === 0 ? !(FACE[c] || {})[p] : n > 1 ? !!(FACE[c] || {})[p] : false)}</span>`).join('')}${ob.length ? `<div class=\"qo2\">${ob.map(k => WI(k)).join('')}</div>` : ''}</div>`; };")
t=R(t,"${banner('bg_s3_3d', 'wave', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}","${banner('bg_talk_3d', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}")
t=R(t,"${k === 0 ? 'W' : k}</button>`","${k + 1}</button>`")
t=R(t,"${i === 0 ? 'Warm-up' : `Question ${i} · ${Q[3]}`}","Question ${i + 1} · ${Q[3]}")
t=R(t,"<h3>${gl(esc(Q[0]))}</h3></div>","<h3>${esc(Q[0])} <button class=\"ib2 qh\" data-a=\"qSay\" title=\"Hear the question\">${ICON.speak}</button></h3></div>")
t=R(t,"${IMG('scn_q' + pad2(i), '', 'Picture for the question')}","${qScene(Q)}")
t=R(t,"${IMG(host + '_talk', 'hostimg', host)}<span>${host === 'maya' ? 'Maya' : 'Leo'} shows you how.</span>","${CHR(host, 'talk', 'hostimg')}<span>${D.names[host][0]} shows you how.</span>")
t=R(t,"hostOnce(18); CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else vo('h_18'); }","if (!S.heard.h12) hostOnce(12); else if (!done && S.s3.heardQ !== i) qSay(); S.s3.heardQ = i; CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else qSay(); }")
t=R(t,"const nextQ = ()","const qSay = () => seq(['q_' + pad2(S.s3.q + 2)]);\nconst nextQ = ()")
t=R(t,"Memory Flash game →","Office Shuffle →")
t=R(t,"boost = S.view === 's2'","boost = S.view === 'game'")
t=R(t,"`Memory Boosters · ${D.tips[S.s2.picked.find(k => !S.s2.done.includes(k))][1]}`","('Office Shuffle' + (GC && GC.who ? ' · ' + GC.who.join(' + ') : ''))"); t=R(t,"${S.s3.q === 0 ? 'Warm-up' : 'Q' + S.s3.q}","Q${S.s3.q + 1}")
t=R(t,"S.view === 's2' ? boostPanel(it)","S.view === 'game' ? shufPanel(it)"); t=R(t,"if (S.view === 's2') { boostSave(); return; }","if (S.view === 'game') { shufSave(); return; }"); t=R(t,"S.view === 's2' ? bPend : S.s3.pending","S.view === 'game' ? GP : S.s3.pending")
t=R(t,"<span>Memory words ·","<span>Office words ·")
t=t.replace("(w + '(?:s|es|ed|d|ing|y|ization)?|'","(w + '(?:s|es|ed|d|ing|er|ers)?|'")
t=R(t,"clearInterval(tmr); hush(); narr.pause(); const boost","clearInterval(tmr); quiet(); const boost")
game='''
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
function gnAdd() { const e = $('#gn'), L = gN(); if (!e) return; e.value.split(/[,،;؛\\n]+/).map(x => x.trim().replace(/\\s+/g, ' ').slice(0, 28)).filter(Boolean).forEach(n => { if (L.length < 80 && !L.some(x => x.toLowerCase() === n.toLowerCase())) { L.push(n); if (S.g.bag && S.g.bag.length) S.g.bag.splice(Math.floor(Math.random() * (S.g.bag.length + 1)), 0, n); } }); save(); SFX.play('snap'); gnRedraw(); $('#gn').focus(); }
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
'''
e='''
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
'''
open('c10.js','w').write(core+t+game+e+'\n// ================= ANSWER COACH =================\n')
g=open(L+'g18.js').read()
i=g.index("    // section 1\n"); j=g.index("    // section 3\n"); k=g.index("    // game\n"); m=g.index("  }\n}, true);")
s1='''    // video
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
    case 'cins': { const s = $('#sent'), v = s.value, c = t.dataset.c; let p = s.selectionStart === undefined ? v.length : s.selectionStart; const cap = !v.trim(); const ins = (p && !/\\s$/.test(v.slice(0, p)) ? ' ' : '') + (cap ? c[0].toUpperCase() + c.slice(1) : c) + ' '; s.value = v.slice(0, p) + ins + v.slice(p); s.focus(); s.selectionStart = s.selectionEnd = p + ins.length; ckDraw(s.value); SFX.play('snap'); break; }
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
'''
g2='''    // game
    case 'qSay': qSay(); break;
    case 'shuf': shuf(); break;
    case 'gThink': gThink(); break;
    case 'gnAdd': gnAdd(); break;
    case 'gnx': gnDel(+t.dataset.i); break;
    case 'gLine': seq(['tw_' + pad2(GC.t)]); break;
    case 'gyn': { const b = GP[t.dataset.k] = !GP[t.dataset.k]; t.classList.toggle('on', b); t.textContent = b ? '✓ Yes' : 'Yes'; SFX.play('tap'); break; }
    case 'dlres': { const lines = [`English For Your 9-5: results (${new Date().toLocaleDateString()})`, '', ...S.players.map(p => `${p.n}: ${p.p} points`), `Job title: ${D.titles[jobAt(total())][1]}`, '', `Your Desk: ${S.pts.s1}`, `   Word sets passed: ${S.s1.stars.filter(Boolean).length} of 4`, `   Words remembered from the video: ${gotAll().length} of 33`, `Office Day: ${S.pts.s2} (${s2N()} of 16 talks)`, `Talk Time: ${S.pts.s3} (${s3N()} of 19 questions)`, `Office Shuffle: ${S.pts.g}`, `Best streak: ${S.best}`, '', 'My new words: ' + (S.s2.neww.join(', ') || '-'), '', 'My long sentences:', ...Object.values(S.s1.built).map(x => ' - ' + x)];
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([lines.join('\\n') + '\\n'], { type: 'text/plain' })); a2.download = 'English For Your 9-5 - results.txt'; document.body.appendChild(a2); a2.click(); a2.remove(); break; }
'''
g=g[:i]+s1+g[j:k]+g2+g[m:]
g=R(g,"S.view === 's2' ? boostPanel(null) : scorePanel(null)","S.view === 'game' ? shufPanel(null) : scorePanel(null)")
a=g.index("case 'acc': {"); b=g.index("break; }",a); g=g[:a]+"case 'acc': S.accent = t.dataset.v; save(); syncCtl(); toast(S.accent === 'UK' ? 'British clues' : 'American clues', 1100); break;"+g[b+len("break; }"):]
g=R(g,"${BULBY('oops')}","${CHR('yousif', 'worried', 'mchr')}"); g=R(g,"Story voice <div","Clue voice <div")
a=g.index("    case 'gsay'"); b=g.index("\n",a); g=g[:a]+g[b+1:]
g=R(g,"toast('Speed: ' + PNM[S.pace], 900); }","toast('Speed: ' + PNM[S.pace], 900); } narr.defaultPlaybackRate = PACE[S.pace];") 
a=g.index("// taps on the story text"); b=g.index("document.addEventListener('input'"); g=g[:a]+'''// the artist holds the button to see the secret word
const peek = on => { const b = $('#peek'); if (b) b.innerHTML = on ? `<b>${W[X.k].w}</b>` : `${ICON.lock} Artist: hold to see the word`; };
document.addEventListener('pointerdown', e => { if (e.target.closest('#peek')) { e.preventDefault(); peek(true); } });
['pointerup', 'pointercancel'].forEach(v => document.addEventListener(v, () => peek(false)));
document.addEventListener('contextmenu', e => { if (e.target.closest('#peek,#cv')) e.preventDefault(); });
'''+g[b:]
g=R(g,"  if (e.target.id === 'fwin') { TASK.findword.input(e.target); return; }","  if (e.target.id === 'sent') { ckDraw(e.target.value); return; }\n  if (e.target.id === 'dw') { const w = W[X.k].w, v = e.target.value.toLowerCase(); e.target.classList.toggle('ok', !!v && w.startsWith(v)); if (v === w && X.st.length) drawCheck(); return; }")
g=R(g,"SFX.setVol(+e.target.value);","SFX.setVol(+e.target.value); if (VP.api) VP.api.vol(+e.target.value);")
a=g.index(" if (e.key === 'Enter' && e.target.classList"); b=g.index(" });\nwindow.addEventListener('pagehide'"); g=g[:a]+''' if (e.key === 'Enter') { const v = e.target.value && e.target.value.trim(); if (e.target.id === 'gn') { if (v) gnAdd(); } else if (e.target.id === 'dw') drawCheck(); else if (e.target.id === 'mw' && v) { v.split(/[,;]+/).forEach(x => x.trim() && memAdd(x.trim())); e.target.value = ''; } else if (e.target.id === 'nw' && v) { S.s2.neww.push(v); save(); e.target.value = ''; nwDraw(); SFX.play('snap'); } }'''+g[b:]
a=g.index("window.__L18 ="); g=g[:a]+"window.__L10 = { S: () => S, X: () => X, O: () => O, analyze, VP, narr, REC, turnFb, moreFb, D };\n})();\n"
g=R(g,"arr = S.ar; S = blank();","arr = S.ar, gn = S.g.names || []; S = blank(); S.g.names = gn;")
g=R(g,"document.addEventListener('contextmenu'","// a list pasted from Word, Excel or WhatsApp: one name on each line\ndocument.addEventListener('paste', e => { if (e.target.id !== 'gn') return; const x = (e.clipboardData || {}).getData && e.clipboardData.getData('text'); if (x && /[\\n\\t]/.test(x)) { e.preventDefault(); e.target.value = (e.target.value ? e.target.value + ', ' : '') + x.split(/[\\r\\n\\t]+/).filter(y => y.trim()).join(', '); gnAdd(); } });\ndocument.addEventListener('contextmenu'")
open('g10.js','w').write(g)
