
// ================= sound helpers =================
const LS = new Set(), later = (f, ms) => { const t = setTimeout(() => { LS.delete(t); f(); }, ms); LS.add(t); }, noLater = () => { LS.forEach(clearTimeout); LS.clear(); }; let SQ = null;
// play files one after another on the dialogue channel; pace follows the speed button
function seq(list, onEach, onEnd) {
  hush(); noLater(); const tok = SQ = {}; let k = 0;
  const next = () => { if (SQ !== tok) return; if (k >= list.length) { SQ = null; onEnd && onEnd(); return; } const f = list[k]; onEach && onEach(k); k++;
    narr.onended = narr.onerror = () => { later(next, 260); };
    if (!D.audio[f + '.mp3']) { next(); return; } narr.src = AU(f + '.mp3'); narr.defaultPlaybackRate = narr.playbackRate = PACE[S.pace]; narr.play().catch(() => {}); };
  next();
}
const quiet = () => { SQ = null; noLater(); hush(); narr.onended = narr.onerror = null; narr.pause(); mine.pause(); };
const SRC = () => window.SpeechRecognition || window.webkitSpeechRecognition;
function soft() { quiet(); VP.stop(); clearTimeout(advT); clearInterval(tmr); if (REC.active) recStop(); }
const starRow = n => `<span class="strow">${[1, 2, 3].map(k => `<i class="${k <= n ? 'on' : ''}">${ICON.star}</i>`).join('')}</span>`;

// ================= VIDEO PLAYER: a clip inside the file, or YouTube on the web copy =================
let ytP = null;
function ytApi() { return ytP || (ytP = new Promise((ok, no) => { if (window.YT && YT.Player) return ok(YT); window.onYouTubeIframeAPIReady = () => ok(YT); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = no; document.head.appendChild(s); setTimeout(() => no('late'), 9000); }).catch(e => { ytP = null; throw e; })); }
const VURL = {};
const VP = { t: null, api: null, rate: 1, key: '',
  stop() { clearInterval(VP.t); VP.t = null; const a = VP.api; VP.api = null; if (a) try { a.kill(); } catch (e) {} SFX.duck(false); },
  mount(el, key, onEnd) {
    VP.stop(); VP.key = key; VP.ended = false; const v = D.video[key], tok = VP.tok = {};
    el.innerHTML = `<div class="vp"><div class="vpf" id="vpf"></div><div class="vpc"><button class="ib2 big" data-a="vPlay" id="vPlay" title="Play">${ICON.play}</button><button class="ib2" data-a="vBack" title="Back 5 seconds">−5</button><button class="ib2" data-a="vAgain" title="From the start">${ICON.replay}</button>
      <div class="vpb" id="vpb"><i></i></div><span id="vpt">0:00</span><button class="paceb" data-a="vRate" id="vRate">1×</button><button class="ib2" data-a="vFull" title="Full screen"><svg class="i" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div>`;
    const f = $('#vpf'), L = (v.b || 0) - (v.a || 0);
    const tick = () => { const a = VP.api; if (!a) return; const c = Math.max(0, a.cur()), d = a.dur() || 1, u = $('#vpb i'); if (!u) { VP.stop(); return; } u.style.width = Math.min(100, c / d * 100) + '%'; $('#vpt').textContent = fmt(c); const on = a.on(); $('#vPlay').innerHTML = on ? ICON.pause : ICON.play; if (on !== VP.was) { VP.was = on; if (on) { quiet(); } SFX.duck(on); } if (c >= d - .15 && !VP.ended) { VP.ended = true; a.pause(); onEnd && onEnd(); } if (c < d - 1) VP.ended = false; };
    if (v.src) {
      const e = document.createElement('video'); e.playsInline = true; e.setAttribute('webkit-playsinline', ''); e.preload = 'auto'; f.appendChild(e);
      if (!VURL[key]) { try { const [h, b] = v.src.split(','), bin = atob(b), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); VURL[key] = URL.createObjectURL(new Blob([u8], { type: 'video/mp4' })); } catch (er) { VURL[key] = v.src; } }
      e.src = VURL[key]; e.volume = Math.min(1, SFX.vol); route(e);
      VP.api = { el: e, cur: () => e.currentTime, dur: () => e.duration || L, on: () => !e.paused && !e.ended, play: () => e.play().catch(() => {}), pause: () => e.pause(), seek: s => e.currentTime = s, rate: r => e.playbackRate = r, vol: x => e.volume = x, kill: () => { e.pause(); e.removeAttribute('src'); } };
      e.addEventListener('click', () => VP.toggle()); VP.t = setInterval(tick, 150);
      const cov = document.createElement('button'); cov.className = 'vcov'; cov.dataset.a = 'vPlay'; cov.innerHTML = `<span>${ICON.play}</span>`; f.appendChild(cov); e.addEventListener('play', () => cov.remove(), { once: true });
    } else {
      f.innerHTML = '<div id="ytbox"></div><div class="vwait">Loading the video…</div>';
      const fail = () => { if (VP.tok !== tok || !$('#vpf')) return; $('#vpf').innerHTML = `<div class="vwait"><b>The video needs the internet.</b><a class="cbtn t" target="_blank" rel="noopener" href="https://youtu.be/${v.yt}?t=${Math.floor(v.a)}">Open it on YouTube (${fmt(v.a)})</a></div>`; };
      ytApi().then(YT => { if (VP.tok !== tok || !$('#ytbox')) return; let ready = false; const P = new YT.Player('ytbox', { videoId: v.yt, width: '100%', height: '100%', playerVars: { start: Math.floor(v.a), rel: 0, playsinline: 1, controls: 0, modestbranding: 1, iv_load_policy: 3 },
        events: { onError: fail, onReady: () => { if (VP.tok !== tok) return; ready = true; const w = $('.vwait'); if (w) w.remove(); P.setVolume(SFX.vol * 100);
          VP.api = { cur: () => (P.getCurrentTime() || v.a) - v.a, dur: () => L, on: () => P.getPlayerState() === 1, play: () => P.playVideo(), pause: () => P.pauseVideo(), seek: s => P.seekTo(v.a + s, true), rate: r => P.setPlaybackRate(r), vol: x => P.setVolume(x * 100), kill: () => P.destroy() }; VP.t = setInterval(tick, 150); } } });
        setTimeout(() => { if (!ready) fail(); }, 12000); }).catch(fail);
    }
  },
  toggle() { const a = VP.api; if (!a) return; if (a.on()) a.pause(); else { if (a.cur() >= a.dur() - .3) a.seek(0); a.rate(VP.rate); a.play(); } },
  again() { const a = VP.api; if (!a) return; a.seek(0); a.rate(VP.rate); a.play(); },
  back() { const a = VP.api; if (a) a.seek(Math.max(0, a.cur() - 5)); },
  speed() { VP.rate = { 1: .75, .75: .5, .5: 1 }[VP.rate]; if (VP.api) VP.api.rate(VP.rate); $('#vRate').textContent = VP.rate + '×'; },
  full() { const e = $('.vpf'); if (!e) return; const v = $('video', e); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().catch(() => {}); else if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen(); }
};

// one screen for everything: panel A (what you see) and panel B (what you do)
function frame(cls, tabs, a, b) { $('#main').innerHTML = `<section class="wk ${cls}" id="wk">${tabs}<div class="panel ka" id="ka">${a}</div><div class="panel kpb" id="kb">${b}</div></section>`; fitLayout();
  // new feedback always comes into view, so nobody has to look for it
  const kb = $('#kb'); if (window.MutationObserver) new MutationObserver(ms => { const t = ms.map(m => m.target).find(e => e.nodeType === 1 && /^(fb2|vfb|dfb|sfb)$/.test(e.id) && e.childElementCount); if (t && kb.scrollHeight > kb.clientHeight + 4) { const r = t.getBoundingClientRect(), k = kb.getBoundingClientRect(); kb.scrollTo({ top: kb.scrollTop + Math.min(r.top - k.top - 6, r.bottom - k.bottom + 12), behavior: 'smooth' }); } }).observe(kb, { childList: true, subtree: true }); }
function fitLayout() { const el = $('#wk'); if (el) el.style.setProperty('--chrome', Math.round(el.getBoundingClientRect().top + scrollY) + 'px'); }
addEventListener('resize', () => fitLayout());
const head = (ic, t, d, a, who) => `<div class="kh">${ICS(ic, '')}<div><h2>${t}</h2><p>${d}</p>${ar(a)}</div>${who && team() ? `<span class="who3">${esc(cur().n)}</span>` : ''}</div>`;

// ================= SECTION 1 · YOUR DESK =================
const TABS1 = [['learn', 'desk', 'Learn'], ['vanish', 'vanish', 'What disappeared?'], ['draw', 'draw', 'Draw 10'], ['watch', 'replay', 'Watch 3 times'], ['build', 'sentence', 'Long sentence']];
const setWords = i => D.words.filter(w => w.g === D.sets[i][0]);
let X = {};
const tabs1 = () => `<div class="wtabs" style="--n:5">${TABS1.map(([k, ic, t]) => `<button class="${S.s1.tab === k ? 'on' : ''}" data-a="tab1" data-v="${k}">${ICS(ic, '')}<span>${t}</span></button>`).join('')}</div>`;
function s1View() { soft(); SFX.setAmb('office'); X = {}; ({ learn: learnV, vanish: vanV, draw: drawV, watch: watchV, build: buildV })[S.s1.tab](); }
const board = (list, o = {}) => `<div class="board ${o.cls || ''}" style="${BG(o.bg || 'bg_desk_3d')};--c:${o.c || (list.length > 9 ? 5 : list.length > 6 ? 4 : 3)};--cm:${o.cm || (list.length > 9 ? 4 : 3)}">${list.map(w => `<button class="obj ${o.on === w.k ? 'on' : ''} ${o.seen && S.s1.seen[w.k] ? 'seen' : ''}" data-a="${o.a || 'obj'}" data-k="${w.k}">${WI(w.k)}${o.lab ? `<b>${w.w}</b>` : ''}</button>`).join('')}</div>`;

// --- learn and test
function learnV() {
  const i = S.s1.set, L = setWords(i); X = { m: 'learn', k: null };
  frame('learn', tabs1(), `<div class="sets">${D.sets.map((s, n) => `<button class="${n === i ? 'on' : ''}" data-a="set" data-i="${n}"><b>${s[1]}</b>${S.s1.stars[n] ? starRow(S.s1.stars[n]) : `<small>${setWords(n).length} words</small>`}</button>`).join('')}</div><div class="bwrap" id="bw">${board(L, { bg: D.sets[i][3], lab: 1, seen: 1 })}</div>`, '');
  wordCard(L.find(w => !S.s1.seen[w.k]) || L[0], true); hostOnce(2); CUR = { repeat: () => X.m === 'test' ? testSay() : X.k && wsay(X.k), skip: () => { SFX.play('skip'); if (X.m === 'test') testNext(true); else testStart(); } };
}
const wsay = (k, clue) => seq(clue ? ['w_' + k, 'c_' + k + '_' + S.accent] : ['w_' + k]);
function wordCard(w, silent) {
  X.k = w.k; const L = setWords(S.s1.set), n = L.filter(x => S.s1.seen[x.k]).length; $$('#bw .obj').forEach(b => { b.classList.toggle('on', b.dataset.k === w.k); b.classList.toggle('seen', !!S.s1.seen[b.dataset.k]); });
  $('#kb').innerHTML = `<div class="wcard"><div class="wpic">${WI(w.k)}</div><div class="winfo"><h2>${w.w}</h2>${ar(w.ar)}${w.note ? `<span class="note">${w.note}</span>` : ''}<p>${esc(w.c)}</p>${w.e ? `<button class="exl" data-a="wex" data-k="${w.k}">${ICON.speak}<span>${esc(w.e)}</span></button>` : ''}
      <div class="wbt"><button class="cbtn sm" data-a="wsay" data-k="${w.k}">${ICON.speak} Listen</button><button class="cbtn g sm" data-a="wmic" data-k="${w.k}">${ICON.mic} Say it</button></div><div class="wres" id="wres"></div></div></div>
    <div class="kfoot"><div class="prog"><i style="width:${n / L.length * 100}%"></i></div><small>${n}/${L.length}</small><button class="cbtn t" data-a="testGo">${n >= L.length ? 'Test me →' : 'Skip to the test'}</button></div>`;
  if (!silent) { S.s1.seen[w.k] = 1; save(); wsay(w.k, true); const n2 = L.filter(x => S.s1.seen[x.k]).length; $('.prog i').style.width = n2 / L.length * 100 + '%'; $('.kfoot small').textContent = n2 + '/' + L.length; if (n2 >= L.length) $('.kfoot .cbtn').textContent = 'Test me →'; const b = $(`#bw [data-k="${w.k}"]`); if (b) b.classList.add('seen'); }
}
const flat = s => toks(s).join('').replace(/s\b/g, '').replace(/[^a-z0-9]/g, '');
function wordMic(k, btn) {
  const SR = SRC(), res = $('#wres'); if (!SR) { toast('The speaking check works in Chrome, Edge or Safari.', 2600); return; } if (btn.classList.contains('on')) return; quiet(); let sr, got = false; try { sr = new SR(); } catch (e) { return; }
  sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.maxAlternatives = 5; btn.classList.add('on'); REC.sh = true; SFX.duck(true); SFX.play('rec'); res.innerHTML = '<span class="small">Listening…</span>';
  sr.onresult = e => { got = true; const al = [...e.results[0]].map(a => a.transcript), t = flat(W[k].w), ok = al.some(h => flat(h).includes(t)); SFX.play(ok ? 'stamp' : 'bad'); res.innerHTML = ok ? '<b class="okline">✓ Clear!</b>' : `<span class="small">I heard “${esc(al[0])}”. Listen and try again.</span>`; if (ok && !(S.s1.said || {})[k]) { (S.s1.said = S.s1.said || {})[k] = 1; award(1, 's1', 'clear!'); } };
  sr.onerror = ev => { got = true; res.innerHTML = `<span class="small">${ev.error === 'not-allowed' ? 'Allow the microphone and try again.' : 'I didn’t hear you. Try again.'}</span>`; };
  sr.onend = () => { btn.classList.remove('on'); REC.sh = false; SFX.duck(false); if (!got) res.innerHTML = '<span class="small">I didn’t hear you. Try again.</span>'; }; try { sr.start(); setTimeout(() => { try { sr.stop(); } catch (e) {} }, 6000); } catch (e) { btn.classList.remove('on'); }
}
function testStart() { quiet(); const L = setWords(S.s1.set); X = { m: 'test', q: shuffle(L).slice(0, 8), i: 0, tries: 0, score: 0, res: [], lock: false }; const b = $('#bw'); b.innerHTML = board(shuffle(L), { bg: D.sets[S.s1.set][3], cls: 'nolab' }); SFX.play('go'); testDraw(); const h = !S.heard.h3; hostOnce(3); later(testSay, h ? 3600 : 700); }
function testDraw() {
  const cl = X.i >= 5; $('#kb').innerHTML = `${head('headphones', 'Listen and tap', cl ? 'Now you hear a clue, not the word.' : 'Tap the thing you hear.', cl ? 'الآن تسمع وصفًا، لا الكلمة نفسها.' : 'اضغط على الشيء الذي تسمعه.', 1)}
    <div class="tmid"><button class="bigear" data-a="testSay">${ICS('speaker', ICON.speak)}</button><p class="tfb0" id="tfb">${cl ? 'Clue' : 'Word'} ${X.i + 1} of 8</p></div><div class="dots8">${X.q.map((_, n) => `<i class="${X.res[n] === undefined ? (n === X.i ? 'now' : '') : X.res[n] ? 'ok' : 'no'}"></i>`).join('')}</div>`;
}
function testSay() { if (X.m !== 'test' || !X.q[X.i]) return; const w = X.q[X.i]; seq([X.i >= 5 ? 'c_' + w.k + '_' + S.accent : 'w_' + w.k]); }
function testTap(k) {
  if (X.lock) return; noLater(); const w = X.q[X.i], b = $(`#bw [data-k="${k}"]`);
  if (k === w.k) { X.lock = true; const first = X.tries === 0; X.res[X.i] = first; if (first) X.score++; b.classList.add('ok'); SFX.play('ok'); hit(first); award(first ? 2 : 1, 's1', w.w); $('#tfb').innerHTML = `<b class="okline">Yes! ${w.w}</b>`; react(true); nextTurn(); advT = setTimeout(testNext, 1500); }
  else { X.tries++; hit(false); SFX.play('bad'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); react(false); if (X.tries >= 2) { X.lock = true; X.res[X.i] = false; $(`#bw [data-k="${w.k}"]`).classList.add('show'); $('#tfb').innerHTML = `It’s this one: <b>${w.w}</b>`; seq(['w_' + w.k]); nextTurn(); advT = setTimeout(testNext, 2600); } else { $('#tfb').innerHTML = `That is “${W[k].w}”. Try again.`; } }
}
function testNext(sk) { if (X.m !== 'test') return; if (sk && X.res[X.i] === undefined) X.res[X.i] = false; clearTimeout(advT); $$('#bw .obj').forEach(b => b.classList.remove('ok', 'no', 'show')); X.i++; X.tries = 0; X.lock = false; if (X.i < X.q.length) { testDraw(); testSay(); return; }
  const st = X.score >= 7 ? 3 : X.score >= 5 ? 2 : 1, i = S.s1.set; S.s1.stars[i] = Math.max(S.s1.stars[i], st); save(); steps(); SFX.play('medal'); X.m = 'end'; const nx = [1, 2, 3, 0].map(d => (i + d + (d ? 0 : 0)) % 4).find(n => !S.s1.stars[n]);
  $('#kb').innerHTML = `<div class="endk">${starRow(st)}<h2>${X.score} of 8 on the first try</h2><p>${st === 3 ? 'You know this set very well.' : 'Try again to get three stars.'}</p><div class="actions">${nx !== undefined ? `<button class="cbtn t" data-a="set" data-i="${nx}">Next: ${D.sets[nx][1]} →</button>` : '<button class="cbtn t" data-a="tab1" data-v="vanish">What disappeared? →</button>'}<button class="cbtn g" data-a="testGo">Again</button></div></div>`;
}

// --- what disappeared?
function vanV() {
  const n = Math.min(10, 4 + S.s1.van), two = S.s1.van >= 4; X = { m: 'van' };
  frame('van', tabs1(), `<div class="bwrap" id="bw">${board([], { c: 4 })}</div>`, `${head('vanish', 'What disappeared?', 'Look. Remember. Then find what is missing.', 'انظر وتذكّر، ثم اعرف ما الذي اختفى.', 1)}<div class="tmid"><span class="lvb">Level <b>${S.s1.van + 1}</b></span><p>${n} things, ${n + 1} seconds.${two ? ' <b>Two</b> will disappear!' : ''}</p><button class="cbtn big t" data-a="vanGo">Start →</button></div>`);
  hostOnce(4); CUR = { repeat: () => vanGo(), skip: () => { SFX.play('skip'); X.m === 'vask' ? vanCheck(true) : vanGo(); } };
}
function vanGo() {
  quiet(); clearInterval(tmr); clearTimeout(advT); const n = Math.min(10, 4 + S.s1.van), m = S.s1.van >= 4 ? 2 : 1, set = shuffle(D.words).slice(0, n), miss = shuffle(set).slice(0, m), rest = shuffle(D.words.filter(w => !set.includes(w))); X = { m: 'vlook', set, miss, opts: shuffle([...miss, ...rest.slice(0, m > 1 ? 4 : 3)]), sel: [] };
  $('#bw').innerHTML = board(set, { lab: 1, a: 'none', c: n > 8 ? 5 : n > 4 ? 4 : 2, cm: n > 6 ? 4 : n > 4 ? 3 : 2 }); $('#kb').innerHTML = `${head('eye', 'Remember!', 'Say each word in your head.', '', 1)}<div class="tmid"><div class="bigt" id="vt">${n + 1}</div></div>`; SFX.play('go'); let k = n + 1;
  tmr = setInterval(() => { k--; const t = $('#vt'); if (!t) { clearInterval(tmr); return; } t.textContent = k; if (k <= 3 && k) SFX.play('tick'); if (k <= 0) { clearInterval(tmr); $$('#bw .obj').forEach(o => o.classList.add('hid')); SFX.play('flip'); advT = setTimeout(vanAsk, 900); } }, 1000);
}
function vanAsk() {
  if (!$('#bw')) return; X.m = 'vask'; const left = shuffle(X.set.filter(w => !X.miss.includes(w))), n = X.set.length; $('#bw').innerHTML = board(left, { lab: 1, a: 'none', c: n > 8 ? 5 : n > 4 ? 4 : 2, cm: n > 6 ? 4 : n > 4 ? 3 : 2 }); SFX.play('reveal');
  $('#kb').innerHTML = `${head('vanish', X.miss.length > 1 ? 'Which two disappeared?' : 'What disappeared?', 'Say it out loud, then tap it.', '', 1)}<div class="vopts">${X.opts.map(w => `<button class="ob" data-a="vanP" data-k="${w.k}">${w.w}</button>`).join('')}</div><div id="vfb"></div>`;
}
function vanPick(k, b) { if (X.m !== 'vask') return; if (X.sel.includes(k)) { X.sel = X.sel.filter(x => x !== k); b.classList.remove('sel'); return; } X.sel.push(k); b.classList.add('sel'); SFX.play('snap'); if (X.sel.length === X.miss.length) vanCheck(); }
function vanCheck(sk) {
  X.m = 'vdone'; const M = X.miss.map(w => w.k), ok = !sk && X.sel.every(k => M.includes(k)); $$('.vopts .ob').forEach(b => { b.disabled = true; b.classList.remove('sel'); if (M.includes(b.dataset.k)) b.classList.add('ok'); else if (X.sel.includes(b.dataset.k)) b.classList.add('bad'); });
  if (!sk) { hit(ok); SFX.play(ok ? 'ok' : 'bad'); react(ok); } if (ok) { award(2 + S.s1.van, 's1', 'memory'); S.s1.van = Math.min(6, S.s1.van + 1); S.s1.vtop = Math.max(S.s1.vtop, S.s1.van); } else if (!sk) S.s1.van = Math.max(0, S.s1.van - 1); save(); later(() => seq(M.map(k => 'w_' + k)), 700);
  $('#vfb').innerHTML = `<div class="found">${X.miss.map(w => `<span>${WI(w.k)}<b>${w.w}</b></span>`).join('')}</div><div class="actions"><button class="cbtn t" data-a="vanNext">Next round →</button><button class="cbtn g" data-a="vanS">I said a sentence with it +1</button></div>`;
}

// --- draw ten things (video A)
const COLS = ['#1B2447', '#E8505B', '#0C9C8F', '#E0A51E', '#6A4DF0'];
function drawV() {
  const s = S.s1; if (s.di >= 10) { drawEnd(); return; }
  if (!s.dw) { frame('draw vid', tabs1(), '<div class="vhost" id="vh"></div>', `${head('draw', 'Watch, then draw', 'Ten office words. Draw each one and write its name.', 'شاهد عشر كلمات، ثم ارسم كل واحدة واكتب اسمها.')}<div class="tmid"><button class="cbtn big t" data-a="drawGo">I’m ready to draw →</button></div>`); VP.mount($('#vh'), 'A'); hostOnce(5); CUR = { repeat: () => VP.again(), skip: () => { s.dw = 1; save(); drawV(); } }; return; }
  const k = D.vidA[s.di], T = team(); X = { m: 'draw', k, st: [], col: COLS[0], tries: 0, done: false };
  frame('draw', tabs1(), `<canvas id="cv"></canvas><div class="ctools">${COLS.map((c, i) => `<button class="cdot ${i ? '' : 'on'}" data-a="col" data-c="${c}" style="--c:${c}" title="Color"></button>`).join('')}<button class="smallbtn" data-a="cUndo">${ICON.replay} Undo</button><button class="smallbtn" data-a="cClear">${ICON.trash} Clear</button><button class="smallbtn" data-a="reVid">${ICON.film} Video</button></div>`,
    `${head('draw', `Drawing ${s.di + 1} of 10`, T ? `${esc(cur().n)} draws. The others guess and write.` : 'Listen. Draw it. Write the word.', T ? 'واحد يرسم والباقون يخمّنون ويكتبون.' : 'استمع، ارسم، ثم اكتب الكلمة.')}
    <div class="dtask">${T ? `<button class="cbtn g" id="peek" data-peek="1">${ICON.lock} Artist: hold to see the word</button>` : `<button class="cbtn sm" data-a="wsay" data-k="${k}">${ICON.speak} Hear the word</button>`}
      <input class="dw" id="dw" placeholder="Write the word" autocomplete="off" autocapitalize="none" spellcheck="false"><div class="dbt"><button class="cbtn t" data-a="dCheck">Check</button><button class="smallbtn" data-a="dHint">${ICON.hint} Hint</button><button class="smallbtn" data-a="dShow">Show</button></div><div id="dfb"></div></div>`);
  cvInit(); if (!T) later(() => wsay(k), 500); CUR = { repeat: () => wsay(k), skip: () => { SFX.play('skip'); s.di++; save(); drawV(); } };
}
function cvInit() { const c = $('#cv'); if (!c) return; const r = c.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); c.width = r.width * dp; c.height = r.height * dp; cvPaint();
  c.onpointerdown = e => { if (X.done) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (er) {} X.st.push({ c: X.col, p: [cvP(e, c)] }); X.dn = true; cvPaint(); }; c.onpointermove = e => { if (!X.dn) return; X.st[X.st.length - 1].p.push(cvP(e, c)); cvPaint(); }; c.onpointerup = c.onpointercancel = () => { X.dn = false; }; }
const cvP = (e, c) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
function cvPaint() { const c = $('#cv'); if (!c) return; const x = c.getContext('2d'), w = c.width, h = c.height; x.fillStyle = '#FFFEFB'; x.fillRect(0, 0, w, h); x.lineCap = x.lineJoin = 'round'; x.lineWidth = Math.max(4, w / 130); X.st.forEach(s => { x.strokeStyle = s.c; x.beginPath(); s.p.forEach((p, i) => i ? x.lineTo(p[0] * w, p[1] * h) : x.moveTo(p[0] * w, p[1] * h)); if (s.p.length === 1) x.lineTo(s.p[0][0] * w + .1, s.p[0][1] * h); x.stroke(); }); }
const same = (a, k) => flat(a) === flat(W[k].w) || (ALT[k] || []).some(t => flat(t) === flat(a));
function drawCheck(show) {
  const s = S.s1, k = X.k, i = $('#dw'); if (X.done) return; if (!show && !X.st.length) { toast('Draw it first.'); SFX.play('warn'); return; }
  if (!show && !same(i.value, k)) { X.tries++; SFX.play('bad'); hit(false); i.classList.add('bad'); setTimeout(() => i.classList.remove('bad'), 700); $('#dfb').innerHTML = `<p class="small">Not yet. ${X.tries > 1 ? `It has ${W[k].w.replace(/ /g, '').length} letters${W[k].w.includes(' ') ? ' in two words' : ''}.` : 'Check the spelling.'}</p>`; return; }
  X.done = true; const c = $('#cv'), t = document.createElement('canvas'); t.width = 260; t.height = Math.round(260 * c.height / c.width); t.getContext('2d').drawImage(c, 0, 0, t.width, t.height); s.draw[k] = X.st.length ? t.toDataURL('image/jpeg', .7) : ''; i.value = W[k].w; i.classList.add('ok'); i.disabled = true;
  if (!show) { SFX.play('stamp'); hit(X.tries === 0); award(X.tries ? 2 : 3, 's1', W[k].w); react(true); } save(); later(() => seq(['w_' + k, 'e_' + k]), 600);
  $('.dbt').remove(); $('#dfb').innerHTML = `<div class="cmp"><span>${WI(k)}<small>The real one</small></span><p>${esc(W[k].e)}</p></div><button class="cbtn t" data-a="dNext">${s.di < 9 ? 'Next drawing →' : 'See my drawings →'}</button>`;
}
function drawEnd() { frame('draw one', tabs1(), `<div class="gal">${D.vidA.map(k => `<figure>${S.s1.draw[k] ? `<img src="${S.s1.draw[k]}" alt="">` : WI(k)}<figcaption>${W[k].w}</figcaption></figure>`).join('')}</div>`, `${head('draw', 'Your drawings', 'Point at each drawing and say a sentence.', 'أشر إلى كل رسمة وقل جملة.')}<div class="actions"><button class="cbtn t" data-a="tab1" data-v="build">Write a long sentence →</button><button class="cbtn g" data-a="galSave">${ICON.down} Save picture</button><button class="cbtn g" data-a="drawAgain">Draw again</button></div>`); CUR = { repeat: () => {}, skip: () => { S.s1.tab = 'watch'; s1View(); } }; }
function galSave() { const c = document.createElement('canvas'); c.width = 1500; c.height = 640; const x = c.getContext('2d'); x.fillStyle = '#F7F3EA'; x.fillRect(0, 0, 1500, 640); x.fillStyle = '#1B2447'; x.textAlign = 'center'; x.font = '600 34px Lora, serif'; x.fillText('My office words · English For Your 9-5 · MYALM Education', 750, 46); let n = 0;
  D.vidA.forEach((k, i) => { const im = new Image(); im.onload = im.onerror = () => { const X0 = 20 + i % 5 * 295, Y0 = 70 + (i / 5 | 0) * 280; x.fillStyle = '#fff'; x.fillRect(X0, Y0, 280, 262); if (im.naturalWidth) { const r = Math.min(264 / im.naturalWidth, 206 / im.naturalHeight), w = im.naturalWidth * r, h = im.naturalHeight * r; x.drawImage(im, X0 + 140 - w / 2, Y0 + 8 + (206 - h) / 2, w, h); } x.fillStyle = '#1B2447'; x.font = '700 24px DM Sans, sans-serif'; x.fillText(W[k].w, X0 + 140, Y0 + 246); if (++n === 10) { const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'My office words.png'; document.body.appendChild(a); a.click(); a.remove(); } }; im.src = S.s1.draw[k] || A('w_' + k + '.webp'); }); }

// --- watch three times, write what you remember (video B)
const ALT = { eraser: ['rubber'], drawing_pins: ['thumbtacks', 'thumb tacks', 'drawing pin'], bulldog_clip: ['binder clip'], wastebasket: ['bin', 'trash can', 'waste basket', 'waste paper basket'], telephone: ['phone'], ballpoint_pen: ['ballpoint', 'ball point', 'pen'], pushpins: ['push pins'], fax_machine: ['fax'], papers: ['paper'], photocopier: ['copier', 'photo copier'], filing_cabinet: ['file cabinet'], swivel_chair: ['chair', 'office chair'], sticky_notes: ['post its', 'sticky note'], pencil_sharpener: ['sharpener'], tape_dispenser: ['tape'], notepad: ['note pad'], whiteboard: ['white board'], glue_stick: ['glue'], rubber_stamp: ['stamp'], hole_punch: ['hole puncher'] };
function ed(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[n]; }
function findW(t) { const f = flat(t); if (f.length < 2) return null; const ex = D.vidB.find(k => same(t, k)); if (ex) return [ex, true]; const nr = D.vidB.map(k => [k, ed(f, flat(W[k].w))]).sort((a, b) => a[1] - b[1])[0]; const L = flat(W[nr[0]].w).length; return nr[1] <= (L > 8 ? 2 : L > 4 ? 1 : 0) ? [nr[0], false] : null; }
const gotAll = () => S.s1.watch.got.flat();
function watchV() {
  const w = S.s1.watch; if (w.n >= 3) { watchEnd(); return; }
  frame('watch vid', tabs1(), '<div class="vhost" id="vh"></div>', `${head('replay', `Watch ${w.n + 1} of 3`, w.n ? 'Watch again. Add the words you missed.' : 'Watch. Then write only what you remember.', w.n ? 'شاهد مرة أخرى وأضف ما نسيته.' : 'شاهد، ثم اكتب فقط ما تتذكّره.', 1)}
    <div class="bars">${[0, 1, 2].map(i => `<div class="${i === w.n ? 'now' : ''}"><i style="height:${w.got.slice(0, i + 1).flat().length / 33 * 100 * (i <= w.n ? 1 : 0)}%"></i><b>${i <= w.n ? w.got.slice(0, i + 1).flat().length : '–'}</b><small>${['1st', '2nd', '3rd'][i]}</small></div>`).join('')}</div>
    <div class="wrow"><input class="dw" id="mw" placeholder="Write a word, press Enter" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="ib2 mic big" data-a="memMic" id="memMic" title="Say the words">${ICON.mic}</button></div><p class="small" id="mfb">&nbsp;</p><div class="mchips" id="mchips"></div>
    <div class="kfoot"><small><b>${gotAll().length}</b> of 33 words</small><button class="cbtn t" data-a="memNext">${w.n < 2 ? 'Watch again →' : 'Finish →'}</button></div>`);
  VP.mount($('#vh'), 'B', () => { toast('Now write what you remember.'); const i = $('#mw'); if (i && innerWidth > 900) i.focus(); }); memChips(); hostOnce(7); CUR = { repeat: () => VP.again(), skip: () => { SFX.play('skip'); w.n++; save(); watchV(); } };
}
function memChips() { const w = S.s1.watch, el = $('#mchips'); if (el) el.innerHTML = [...w.got[w.n].map(k => [k, 1]).reverse(), ...w.got.slice(0, w.n).flat().map(k => [k, 0])].map(([k, n]) => `<span class="${n ? 'new' : ''}">${WI(k)}${W[k].w}</span>`).join(''); const b = $('.kfoot b'); if (b) b.textContent = gotAll().length; const d = $('.bars .now'); if (d) { $('i', d).style.height = gotAll().length / 33 * 100 + '%'; $('b', d).textContent = gotAll().length; } }
function memAdd(t, quietly) { const w = S.s1.watch, r = findW(t); if (!r) { if (!quietly) { SFX.play('warn'); $('#mfb').textContent = `“${t}” is not in this video. Check the spelling.`; } return false; } const [k, ex] = r; if (gotAll().includes(k)) { if (!quietly) $('#mfb').textContent = `You have “${W[k].w}” already.`; return true; } w.got[w.n].push(k); save(); SFX.play('stapler'); award(1, 's1', ''); memChips(); $('#mfb').innerHTML = ex ? '&nbsp;' : `Almost! We write it: <b>${W[k].w}</b>`; return true; }
function memMic(b) { const SR = SRC(); if (!SR) { toast('Speaking the words works in Chrome, Edge or Safari.', 2600); return; } if (X.sr) { X.sr.stop(); return; } let sr; try { sr = new SR(); } catch (e) { return; } VP.api && VP.api.pause(); X.sr = sr; sr.lang = 'en-US'; sr.continuous = true; sr.interimResults = false; b.classList.add('on'); REC.sh = true; SFX.duck(true); $('#mfb').textContent = 'Say the words. Tap again to stop.';
  sr.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { let t = ' ' + toks(e.results[i][0].transcript).join(' ') + ' '; const F = []; D.vidB.forEach(k => [W[k].w, ...(ALT[k] || []).filter(a => !['pen', 'chair', 'tape', 'stamp', 'glue'].includes(a))].forEach(a => { F.push([k, a.toLowerCase()]); if (k !== 'papers' && /s$/.test(a)) F.push([k, a.replace(/s$/, '')]); })); F.sort((x, y) => y[1].length - x[1].length); F.forEach(([k, a]) => { if (t.includes(' ' + a + ' ')) { t = t.split(' ' + a + ' ').join(' | '); if (!gotAll().includes(k)) memAdd(W[k].w, true); } }); } };
  sr.onend = sr.onerror = () => { X.sr = null; REC.sh = false; SFX.duck(false); b.classList.remove('on'); const f = $('#mfb'); if (f) f.innerHTML = '&nbsp;'; }; try { sr.start(); } catch (e) { sr.onend(); } }
function watchEnd() { const g = gotAll(), c = [0, 1, 2].map(i => S.s1.watch.got.slice(0, i + 1).flat().length); frame('watch one', tabs1(), `<div class="allw">${D.vidB.map(k => `<button class="${g.includes(k) ? 'y' : 'n'}" data-a="wsay" data-k="${k}">${WI(k)}<b>${W[k].w}</b></button>`).join('')}</div>`, `${head('medal', `You remember ${g.length} of 33`, `First watch: ${c[0]}. Second: ${c[1]}. Third: ${c[2]}.`, 'كل مشاهدة تقوّي ذاكرتك.')}<div class="tmid"><p>${c[2] > c[0] ? `You added <b>${c[2] - c[0]}</b> words. Repeating helps your memory.` : 'Watch it again tomorrow and compare.'}</p><p class="small">Tap a pale picture to hear the word you missed.</p></div><div class="actions"><button class="cbtn t" data-a="tab1" data-v="build">Long sentence →</button><button class="cbtn g" data-a="memAgain">Start again</button></div>`); CUR = { repeat: () => {}, skip: () => { S.s1.tab = 'build'; s1View(); } }; }

// --- one long sentence
const hasW = (t, k) => { const f = ' ' + toks(t).join(' ') + ' '; return [W[k].w, ...(ALT[k] || [])].some(a => { const b = a.toLowerCase().replace(/s$/, ''); return f.includes(' ' + b + ' ') || f.includes(' ' + b + 's '); }); };
function buildV() {
  const i = S.s1.bi % D.build.length, [ws, cn] = D.build[i], two = cn.length > 1; X = { m: 'build', i };
  frame('build', tabs1(), `<div class="bwrap"><div class="pair" style="${BG('bg_desk_3d')}">${ws.map(k => `<button data-a="wsay" data-k="${k}">${WI(k)}<b>${W[k].w}</b></button>`).join('<em>+</em>')}</div></div>
      <div class="conn"><div><small>Join two ideas</small>${D.conn.join.map(c => `<button class="pchip" data-a="cins" data-c="${c}">${c}</button>`).join('')}</div><div><small>Add a reason, a time or an “if”</small>${D.conn.sub.map(c => `<button class="pchip" data-a="cins" data-c="${c}">${c}</button>`).join('')}</div></div>`,
    `${head('sentence', `Sentence ${i + 1} of ${D.build.length}`, two ? 'Challenge: two words and <b>two</b> connectors, one from each line.' : 'Two words. One connector. One long sentence.', two ? 'تحدٍّ: كلمتان ورابطان، واحد من كل سطر.' : 'كلمتان ورابط واحد في جملة طويلة.', 1)}
    <div class="sbox"><textarea id="sent" rows="3" placeholder="Write or say your sentence…" spellcheck="false"></textarea><button class="ib2 mic big" data-a="sMic" id="sMic" title="Say it">${ICON.mic}</button></div><div class="cks" id="cks"></div><div class="actions" id="sact"><button class="cbtn t" data-a="sCheck">Check</button><button class="cbtn g" data-a="sModel">See an example</button></div><div id="sfb"></div>`);
  ckDraw(''); hostOnce(6); CUR = { repeat: () => seq(['bm_' + pad2(i)]), skip: () => { SFX.play('skip'); S.s1.bi = (i + 1) % D.build.length; save(); buildV(); } };
}
function sentChecks(t) { const [ws, cn] = D.build[X.i], tk = toks(t), J = D.conn.join.some(c => tk.includes(c)), U = D.conn.sub.some(c => tk.includes(c)); return [...ws.map(k => [W[k].w, hasW(t, k)]), ...(cn.length > 1 ? [['and / but / so / or', J], ['because / when / if…', U]] : [['a connector', J || U]]), ['8 words or more', tk.length >= 8], ['Capital letter and a period', /^[A-Z“"]/.test(t.trim()) && /[.!?]$/.test(t.trim())]]; }
function ckDraw(t) { const el = $('#cks'); if (el) el.innerHTML = sentChecks(t).map(([l, ok]) => `<span class="${ok ? 'y' : ''}">${ok ? '✓ ' : ''}${esc(l)}</span>`).join(''); }
function sentCheck() {
  const t = $('#sent').value.trim(), C = sentChecks(t), miss = C.filter(c => !c[1]); if (!t) { toast('Write or say a sentence first.'); return; }
  const core = C.slice(0, -1).filter(c => !c[1]), a = analyze({ text: t, dur: 0, segs: [] }), iss = a ? a.issues : [];
  if (core.length) { SFX.play('bad'); hit(false); $('#sfb').innerHTML = `<div class="nextstep"><b>Add this</b><span>${core.map(c => esc(c[0])).join(' · ')}</span></div>`; return; }
  const [, cn, md] = D.build[X.i]; const first = !S.s1.built[X.i]; S.s1.built[X.i] = t; save(); SFX.play('stamp'); hit(true); if (first) award(cn.length > 1 ? 5 : 3, 's1', 'long sentence'); nextTurn();
  $('#sact').innerHTML = `<button class="cbtn t" data-a="sNext">Next sentence →</button>`;
  $('#sfb').innerHTML = `${iss.length || miss.length ? `<div class="nextstep"><b>One small fix</b><span>${iss.length ? `${esc(iss[0].w)} → ${esc(iss[0].r)}. ${esc(iss[0].why)}` : 'Start with a capital letter and end with a period.'}</span></div>` : '<p class="okline">✓ A strong long sentence!</p>'}<div class="mdl"><button class="ib2" data-a="sHear">${ICON.speak}</button><p><small>Another way</small>${esc(md)}</p></div>`;
}
async function sentMic(b) { if (REC.active) { recStop(); return; } soft(); const base = $('#sent').value.trim(); const ok = await recStart('Long sentence ' + (X.i + 1), null, (t, na) => { if (na) { toast('Live text works in Chrome and Edge. Your voice is recorded.', 2600); return; } const e = $('#sent'); if (e && t) { e.value = (base ? base + ' ' : '') + t[0].toUpperCase() + t.slice(1); ckDraw(e.value); } }, () => { b.classList.remove('on'); const e = $('#sent'); if (e && e.value && !/[.!?]$/.test(e.value)) { e.value += '.'; ckDraw(e.value); } }); if (!ok) { toast('Allow the microphone and try again.'); return; } b.classList.add('on'); }

// ================= SECTION 2 · OFFICE DAY (16 talks, 9:00 to 5:00) =================
const pad2 = n => String(n).padStart(2, '0'), tAt = i => { const m = 540 + i * 30, h = Math.floor(m / 60); return `${h > 12 ? h - 12 : h}:${pad2(m % 60)}`; };
const clock = i => { const m = 540 + i * 30; return `<svg class="clk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/>${[...Array(12)].map((_, k) => `<path d="M50 9v${k % 3 ? 5 : 9}" transform="rotate(${k * 30} 50 50)"/>`).join('')}<path class="hh" d="M50 50V29" transform="rotate(${m / 720 * 360} 50 50)"/><path class="mh" d="M50 50V17" transform="rotate(${m % 60 * 6} 50 50)"/><circle class="pin" cx="50" cy="50" r="3.5"/></svg>`; };
const STEP2 = ['Listen', 'Your turn', 'Say more', 'Video'], NM = k => D.names[k][0];
let O = {};
function s2View() {
  soft(); const s = S.s2; if (s.i >= 16) { outView(); return; } const T = D.talks[s.i]; SFX.setAmb('office'); if (S.view === 's2' && s.i === 13 && O.i !== 13) SFX.play('tea');
  O = { i: s.i, role: O.role && O.i === s.i ? O.role : team() ? 'AB' : 'B', st: s.step };
  frame('od st' + s.step, `<div class="day"><div class="dclk">${clock(s.i)}<b>${tAt(s.i)}</b></div><div class="dline" id="dline">${D.talks.map((t, k) => `<button class="${k === s.i ? 'on' : ''} ${s.done[k] ? 'dn' : ''}" data-a="talk" data-i="${k}" title="${esc(t.t)}"><small>${tAt(k)}</small><b>${t.t}</b></button>`).join('')}<button class="out" data-a="talk" data-i="16"><small>5:00</small><b>Clock out</b></button></div></div>`,
    s.step === 3 ? '<div class="vhost" id="vh"></div>' : sceneHTML(T, s.step === 0 ? 'A' : 'AB'),
    `<div class="pills">${STEP2.map((x, k) => `<button class="${k === s.step ? 'on' : ''} ${k < s.step ? 'dn' : ''}" data-a="st2" data-i="${k}">${x}</button>`).join('')}</div><div class="kbody" id="kbody"></div>`);
  const on = $('#dline .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); [lisV, turnV, moreV, vidV][s.step](T);
}
const FACE = { noor: { stand: 1, talk: 1, listen: 1 }, rana: { stand: 1, talk: 1, listen: 1 } }; // 1 = the drawing looks to the right
function sceneHTML(T, show) { const [a, b] = [T.a, T.b]; const fa = !(FACE[a[0]] || {})[a[1]], fb = !!(FACE[b[0]] || {})[b[1]]; const third = S.s2.i === 9 ? `<span class="sp mid">${CHR('hassan', 'stand')}</span>` : '';
  return `<div class="scn" style="${BG(T.bg)}"><span class="wt"><b>${T.t}</b>${ar(T.ar)}</span><button class="bub l ${show.includes('A') ? '' : 'wait'}" data-a="lnA"><small>${NM(a[0])}</small><span>${esc(a[2])}</span></button><button class="bub r ${show.includes('B') ? '' : 'wait'}" data-a="lnB" id="bubB"><small>${NM(b[0])}</small><span>${show.includes('B') ? esc(b[2]) : '. . .'}</span></button><span class="sp l" id="spA">${CHR(a[0], a[1], '', fa)}</span>${third}<span class="sp r" id="spB">${CHR(b[0], b[1], '', fb)}</span><i class="stampm" id="stampm">APPROVED</i></div>`; }
const talkF = x => `s${pad2(S.s2.i + 1)}${x}`;
function speakL(list, end) { quiet(); VP.api && VP.api.pause(); seq(list.map(talkF), k => { $$('.sp').forEach(e => e.classList.remove('talk')); const e = $('#sp' + list[k]); if (e) e.classList.add('talk'); }, () => { $$('.sp').forEach(e => e.classList.remove('talk')); end && end(); }); }
const approve = () => { const s = $('#stampm'); if (s) { s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); } SFX.play('stamp'); };
function step2(k) { S.s2.step = k; save(); s2View(); }
const nx2 = (l, g) => `<button class="cbtn ${g ? 'g' : 't'}" data-a="st2" data-i="${S.s2.step + 1}">${l} →</button>`;
// step 1: listen and choose the reply
function lisV(T) {
  O.opts = O.opts || shuffle([T.b[2], ...T.w]); $('#kbody').innerHTML = `${head('ear', `What does ${NM(T.b[0])} say?`, `Listen to ${NM(T.a[0])}. Choose the best answer.`, 'استمع واختر الرد المناسب.', 1)}<div class="col">${O.opts.map((o, i) => `<button class="ob lf" data-a="rep" data-i="${i}">${esc(o)}</button>`).join('')}</div><div id="fb2"></div>`;
  const h = !S.heard.h8; hostOnce(8); later(() => speakL(['A']), h ? 5600 : 500); CUR = { repeat: () => speakL(O.ok ? ['A', 'B'] : ['A']), skip: () => { SFX.play('skip'); step2(1); } };
}
function reply(i, b) { const T = D.talks[S.s2.i]; if (O.ok) return; if (O.opts[i] !== T.b[2]) { O.miss = 1; b.classList.add('bad'); b.disabled = true; SFX.play('bad'); hit(false); react(false); return; }
  O.ok = 1; b.classList.add('ok'); $$('.lf').forEach(x => x.disabled = true); hit(!O.miss); award(O.miss ? 1 : 2, 's2', 'reply'); const e = $('#bubB'); e.classList.remove('wait'); $('span', e).textContent = T.b[2]; approve(); later(() => speakL(['A', 'B']), 700); $('#fb2').innerHTML = `<div class="actions">${nx2('Your turn')}</div>`; nextTurn(); }
// step 2: take a role
const tgt = T => O.role === 'A' ? [T.a[2]] : O.role === 'B' ? [T.b[2]] : [T.a[2], T.b[2]];
function turnV(T) {
  const [a, b] = [NM(T.a[0]), NM(T.b[0])], r = O.role; $('#kbody').innerHTML = `${head('mic', r === 'AB' ? 'Act it together' : `You are ${r === 'A' ? a : b}`, r === 'AB' ? 'One is ' + a + '. One is ' + b + '. Record both.' : r === 'B' ? `${a} speaks first. Then answer.` : `You speak first. ${b} answers.`, r === 'AB' ? 'مثّلا الحوار معًا.' : 'خذ الدور وأجب بصوتك.', 1)}
    <div class="roles">${[['A', a], ['B', b], ['AB', 'Both']].map(([k, n]) => `<button class="${k === r ? 'on' : ''}" data-a="role" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="tmid"><button class="recbig" data-a="act" id="act" title="Record"><i></i></button><p class="small" id="actl">Press and speak.</p></div><div id="fb2"></div>
    <div class="natl"><small>More natural</small>${T.na ? `<button data-a="nat" data-v="na">${ICON.speak}<span>${esc(T.na)}</span></button>` : ''}<button data-a="nat" data-v="n">${ICON.speak}<span>${esc(T.n)}</span></button></div>`;
  hostOnce(9); CUR = { repeat: () => speakL(['A', 'B']), skip: () => { SFX.play('skip'); step2(2); } };
}
async function act(b) {
  if (REC.active) { recStop(); return; } if (b.dataset.w) return; const T = D.talks[S.s2.i], more = S.s2.step === 2, role = more ? 'B' : O.role;
  const go = async () => { if (!b.isConnected) return; b.dataset.w = ''; const ok = await recStart(`${T.t} · ${more ? 'say more' : role === 'AB' ? 'both roles' : NM(T[role.toLowerCase()][0])}${team() ? ' · ' + cur().n : ''}`, null, t => { const l = $('#actl'); if (l && t) l.textContent = t; }, it => { clearTimeout(O.to); if (!b.isConnected) return; b.classList.remove('on'); if (!more && role === 'A') { mineThen(it, () => speakL(['B'])); } more ? moreFb(it, T) : turnFb(it, T); });
    if (!ok) { $('#actl').textContent = 'Allow the microphone, or say it to your partner.'; selfOk(); return; } b.classList.add('on'); $('#actl').textContent = 'Speak now. Tap to stop.'; O.to = setTimeout(() => REC.active && recStop(), more ? 25000 : role === 'AB' ? 20000 : 10000); };
  quiet(); if (role === 'B') { b.dataset.w = 1; $('#actl').textContent = `Listen to ${NM(T.a[0])}…`; speakL(['A'], go); } else go();
}
const mineThen = (it, f) => { later(f, 500); };
const selfOk = () => { $('#fb2').innerHTML = `<div class="actions"><button class="cbtn g" data-a="selfOk">We said it +1</button></div>`; };
function cmpH(targets, text) { let best = null; const T = targets.join(' '); const tk = toks(T), h = lcsMatch(tk, toks(text)); let ti = 0; const miss = []; const html = T.split(/\s+/).map(w => { const p = toks(w); let ok = true; p.forEach(() => { if (!h[ti]) ok = false; ti++; }); if (!ok && p.length) miss.push(w.replace(/[.,!?;:“”]/g, '')); return `<span class="${ok ? 'okw' : 'misw'}">${esc(w)}</span>`; }).join(' '); best = { pct: Math.round(h.filter(Boolean).length / Math.max(1, tk.length) * 100), html, miss: [...new Set(miss)] }; return best; }
function turnFb(it, T) {
  const u = URL.createObjectURL(it.blob), au = `<audio controls src="${u}"></audio>`, el = $('#fb2'); $('#actl').textContent = 'Press to try again.';
  if (!it.text) { el.innerHTML = `<div class="fbx">${au}<p class="small">Compare your voice with the model.</p><div class="actions"><button class="cbtn g" data-a="selfOk">I said it well +1</button>${nx2('Say more')}</div></div>`; return; }
  const nat = O.role === 'B' ? T.n : O.role === 'A' ? T.na : '', c1 = cmpH(tgt(T), it.text), c2 = nat ? cmpH([nat], it.text) : null, c = c2 && c2.pct > c1.pct ? c2 : c1, good = c.pct >= 80; if (good) approve(); else SFX.play(c.pct >= 55 ? 'ok' : 'bad');
  if (!O.tp || c.pct > O.tp) { if (!O.tp) award(good ? 3 : c.pct >= 55 ? 2 : 1, 's2', 'your turn'); O.tp = c.pct; }
  el.innerHTML = `<div class="fbx"><div class="pcr ${good ? 'good' : c.pct >= 55 ? 'mid' : 'low'}"><b>${c.pct}%</b><p>${c.html}</p></div>${au}${c.miss.length ? `<ul class="tips">${c.miss.slice(0, 2).map(w => `<li><button class="ib2" data-a="pw" data-w="${esc(w.toLowerCase())}">${ICON.speak}</button><b>${esc(w)}</b> ${esc(ptip(w))}</li>`).join('')}</ul>` : ''}<div class="actions">${nx2('Say more')}</div></div>`; nextTurn();
}
// step 3: make the answer longer
function moreV(T) {
  $('#kbody').innerHTML = `${head('chat', 'Say more', `Answer as ${NM(T.b[0])}. Then add one sentence.`, 'أجب ثم أضف جملة واحدة.', 1)}<div class="mtask"><p><b>${esc(T.b[2])}</b> <u>+ ?</u></p><span>${esc(T.x[0])}</span></div>
    <div class="tmid"><button class="recbig" data-a="act" id="act" title="Record"><i></i></button><p class="small" id="actl">Press and speak.</p></div><div id="fb2"></div><details class="ideas"><summary>${ICON.hint} Need an idea?</summary>${T.x[1].map((t, j) => `<button data-a="idea" data-i="${j}">${ICON.speak}<span>${esc(t)}</span></button>`).join('')}</details>`;
  hostOnce(10); CUR = { repeat: () => speakL(['A']), skip: () => { SFX.play('skip'); step2(3); } };
}
function moreFb(it, T) {
  const el = $('#fb2'), au = `<audio controls src="${URL.createObjectURL(it.blob)}"></audio>`; $('#actl').textContent = 'Press to try again.';
  if (!it.text) { el.innerHTML = `<div class="fbx">${au}<div class="actions"><button class="cbtn g" data-a="selfOk">I added a sentence +1</button>${nx2('Watch the video')}</div></div>`; return; }
  const base = new Set([...toks(T.b[2]), ...toks(T.n)]), ex = toks(it.text).filter(w => !base.has(w)), a = analyze(it), iss = a ? a.issues : [], ok = ex.length >= 2; if (ok) approve(); else SFX.play('bad');
  if (ok && !O.mp) { O.mp = 1; award(iss.length ? 3 : 4, 's2', 'said more'); hit(true); }
  el.innerHTML = `<div class="fbx"><p class="said">“${a ? a.marked : esc(it.text)}”</p>${iss.length ? `<ul class="fixes">${iss.slice(0, 2).map(x => `<li><s>${esc(x.w)}</s> → <b>${esc(x.r)}</b><span>${esc(x.why)}</span></li>`).join('')}</ul>` : ok ? '<p class="okline">✓ Good! You added your own idea.</p>' : `<p><b>Add one more sentence.</b> Try: “${esc(T.x[1][0])}”</p>`}${au}<div class="actions">${nx2('Watch the video')}</div></div>`; if (ok) nextTurn();
}
// step 4: the same situation in the video
function vidV(T) {
  const i = S.s2.i, ans = (S.s2.va || {})[i]; VP.mount($('#vh'), 'v' + pad2(i + 1)); O.vo = O.vo || shuffle(T.o.map((_, k) => k));
  $('#kbody').innerHTML = `${head('eye', 'In the video', 'Watch, then answer.', 'شاهد ثم أجب.', 1)}<h3 class="vq">${esc(T.q)}</h3><div class="col">${O.vo.map(k => `<button class="ob lv ${ans !== undefined && k === T.k ? 'ok' : ''}" ${ans !== undefined ? 'disabled' : ''} data-a="vans" data-i="${k}">${esc(T.o[k])}</button>`).join('')}</div><div id="fb2">${ans !== undefined ? nextT() : ''}</div>`;
  CUR = { repeat: () => VP.again(), skip: () => { SFX.play('skip'); fin2(); } };
}
const nextT = () => `<div class="actions"><button class="cbtn t" data-a="fin2">${S.s2.i < 15 ? `${tAt(S.s2.i + 1)} · ${D.talks[S.s2.i + 1].t} →` : '5:00 · Clock out →'}</button></div>`;
function vAns(k, b) { const i = S.s2.i, T = D.talks[i]; if ((S.s2.va || {})[i] !== undefined) return; if (k !== T.k) { O.vm = 1; b.classList.add('bad'); b.disabled = true; SFX.play('bad'); hit(false); react(false); return; } (S.s2.va = S.s2.va || {})[i] = 1; S.s2.done[i] = 1; save(); steps(); b.classList.add('ok'); $$('.lv').forEach(x => x.disabled = true); SFX.play('stamp'); hit(!O.vm); award(O.vm ? 1 : 2, 's2', 'video'); react(true); nextTurn(); $('#fb2').innerHTML = nextT(); }
function fin2() { S.s2.done[S.s2.i] = 1; S.s2.i++; S.s2.step = 0; O = {}; save(); steps(); SFX.play('clock'); s2View(); }
// 5:00 — clock out
function outView() {
  const s = S.s2; O = { i: 16 }; frame('od out', `<div class="day"><div class="dclk">${clock(16)}<b>5:00</b></div><div class="dline" id="dline">${D.talks.map((t, k) => `<button class="${s.done[k] ? 'dn' : ''}" data-a="talk" data-i="${k}"><small>${tAt(k)}</small><b>${t.t}</b></button>`).join('')}<button class="out on" data-a="talk" data-i="16"><small>5:00</small><b>Clock out</b></button></div></div>`,
    `<div class="scn" style="${BG('bg_reception')}"><span class="sp l">${CHR('rana', 'stand')}</span><span class="sp ml">${CHR('karim', 'happy')}</span><span class="sp mr">${CHR('yousif', 'happy')}</span><span class="sp r">${CHR('noor', 'happy')}</span></div>`,
    `<div class="kbody">${head('book', 'Before you go home', 'Two questions about the full video.', 'سؤالان عن الفيديو الكامل.')}<a class="cbtn g sm yt" target="_blank" rel="noopener" href="https://youtu.be/${D.full}">${ICON.film} Watch the full video (29 min)</a>
      <h3 class="vq">1. How many office talks are there in the video?</h3><div class="row3">${['10', '15', '30'].map(x => `<button class="ob lq ${s.q === '15' && x === '15' ? 'ok' : ''}" ${s.q === '15' ? 'disabled' : ''} data-a="cnt" data-v="${x}">${x}</button>`).join('')}</div><p class="small" id="cfb">${s.q === '15' ? 'The title says 30, but there are 15 different situations.' : ''}</p>
      <h3 class="vq">2. Which words were new to you?</h3><div class="wrow"><input class="dw" id="nw" placeholder="Write a new word, press Enter" autocomplete="off" autocapitalize="none"></div><div class="mchips" id="nwc"></div><div class="kfoot"><small>New words: <b id="nwn">${s.neww.length}</b></small><button class="cbtn t" data-a="go" data-v="s3">Talk Time →</button></div></div>`);
  nwDraw(); hostOnce(11); const on = $('#dline .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'end' }); CUR = { repeat: () => vo('h_11'), skip: () => go('s3') };
}
function nwDraw() { const s = S.s2; $('#nwc').innerHTML = s.neww.map((w, i) => `<button data-a="nwx" data-i="${i}" title="Remove">${esc(w)} ×</button>`).join(''); $('#nwn').textContent = s.neww.length; }
