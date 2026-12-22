const LCOL = { A: 'a', R: 'r', E: 'e', W: 'w' };
const CONTR = { dont: 'do not', doesnt: 'does not', didnt: 'did not', im: 'i am', ive: 'i have', thats: 'that is', cant: 'can not', wont: 'will not', isnt: 'is not', shouldnt: 'should not', youre: 'you are', theyre: 'they are', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "it's": 'it is', "i'm": 'i am', "i've": 'i have', "i'd": 'i would', "she's": 'she is', "he's": 'he is', "that's": 'that is', "shouldn't": 'should not', "can't": 'can not', 'cannot': 'can not', "won't": 'will not', "let's": 'let us', "what's": 'what is', "i'll": 'i will', "you're": 'you are', "they're": 'they are', "we're": 'we are', "isn't": 'is not', "wasn't": 'was not', "aren't": 'are not', "i’ve": 'i have' };
const toks = s => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[“”".,!?;:]/g, ' ').split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || w).split(' '));
function lcsMatch(a, b) { const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hitA = new Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { hitA[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; } return hitA; }
function ptip(w) { w = w.toLowerCase().replace(/[^a-z']/g, ''); if (D.ptips[w]) return D.ptips[w];
  if (/th/.test(w)) return 'TH: put your tongue between your teeth.'; if (/v/.test(w)) return 'V: top teeth on your bottom lip — not F or W.'; if (/p/.test(w)) return 'P, not B: feel a puff of air.';
  if (/ed$/.test(w)) return 'Say the -ed ending clearly.'; if (w.length > 6) return 'Say it slowly, part by part, and stress one part.'; return 'Say it a little slower and clearer.'; }
function coachLeft(i) {
  const s = S.s3, k = s.rung || 'A', show = s.model && s.model[i];
  return `<div class="coach"><div class="ch3">${ICON.hint}<b>How to answer</b></div>
    <div class="ladder">${D.ladder.map(([key, t, d], n) => `<button class="rung ${LCOL[key]} ${key === k ? 'on' : ''}" data-a="rung" data-k="${key}"><i>${n + 1}</i><b>${t}</b><small>${d}</small></button>`).join('')}</div>
    <div class="phr ${LCOL[k]}"><span>Say it like a native:</span>${D.phrases[k].map((p, n) => `<button class="pchip" data-a="phr" data-k="${k}" data-n="${n}">${ICON.speak}${esc(p)}</button>`).join('')}</div>
    <div class="phr t"><span>Need time to think? Say:</span>${D.phrases.T.map((p, n) => `<button class="pchip" data-a="phr" data-k="T" data-n="${n}">${ICON.speak}${esc(p)}</button>`).join('')}</div>
    ${show ? modelHTML(i) : `<button class="cbtn t" data-a="model">${ICON.speak} See and hear a model answer</button>`}</div>`;
}
function modelHTML(i) {
  return `<div class="model3"><div class="mh"><b>Model answer</b><button class="smallbtn" data-a="mAll">${ICON.play.replace('<svg', '<svg class="i"')} Play all</button></div>
    ${D.models[i].map(([tag, t], n) => `<div class="msent" id="ms${n}"><span class="mtag ${LCOL[tag]}">${D.ladder.find(x => x[0] === tag)[1]}</span><p>${esc(t)}</p>
      <div class="mbtns"><button class="ib2" data-a="mPlay" data-n="${n}" title="Listen">${ICON.speak}</button><button class="ib2 mic" data-a="mSay" data-n="${n}" title="Say it — check my pronunciation">${ICON.mic}</button></div><div class="mres" id="mr${n}"></div></div>`).join('')}
    <p class="small">${ICON.speak.replace(/class="i( ic)?"/, 'class="i ic sm"')} listen · ${ICON.mic.replace(/class="i( ic)?"/, 'class="i ic sm"')} say it</p></div>`;
}
let mQ = [];
function mPlay(n, all) { const qi = S.s3.q; try { voice.pause(); narr.src = AU(`m${qi + 1}_${n}.mp3`); narr.play().catch(() => {}); $$('.msent').forEach(e => e.classList.remove('on')); const el = $('#ms' + n); el && el.classList.add('on');
  narr.onended = () => { el && el.classList.remove('on'); if (all && n + 1 < D.models[qi].length) setTimeout(() => mPlay(n + 1, true), 300); else narr.onended = null; }; } catch (e) {} }
function shadowSay(n, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('The speaking check works in Chrome, Edge or Safari.', 2600); return; }
  if (btn.classList.contains('on')) return; narr.pause(); const target = D.models[S.s3.q][n][1], res = $('#mr' + n);
  let sr; try { sr = new SR(); } catch (e) { return; } sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.interimResults = false; sr.maxAlternatives = 4; sr.continuous = false;
  btn.classList.add('on'); res.innerHTML = '<span class="small">Listening… say the sentence now.</span>'; REC.sh = true; SFX.duck(true); let got = false;
  sr.onresult = e => { got = true; const alts = [...e.results[0]].map(a => a.transcript); const T = toks(target);
    let best = null; alts.forEach(h => { const hit = lcsMatch(T, toks(h)); const sc = hit.filter(Boolean).length / T.length; if (!best || sc > best.sc) best = { h, hit, sc }; });
    showShadow(n, target, best); };
  sr.onerror = ev => { if (!got) res.innerHTML = `<span class="small">${ev.error === 'not-allowed' ? 'Allow the microphone and try again.' : 'I didn’t hear you. Tap the microphone and try again.'}</span>`; };
  sr.onend = () => { btn.classList.remove('on'); REC.sh = false; SFX.duck(false); if (!got && res.textContent.startsWith('Listening')) res.innerHTML = '<span class="small">I didn’t hear you. Try again, a little louder.</span>'; };
  try { sr.start(); SFX.play('rec'); setTimeout(() => { try { sr.stop(); } catch (e) {} }, 12000); } catch (e) { btn.classList.remove('on'); }
}
function showShadow(n, target, best) {
  const words = target.split(/\s+/), T = toks(target); let ti = 0; const miss = [];
  const html = words.map(w => { const parts = toks(w); let ok = true; parts.forEach(() => { if (!best.hit[ti]) ok = false; ti++; }); if (!ok && parts.length) miss.push(w.replace(/[“”".,!?;:]/g, '')); return `<span class="${ok ? 'okw' : 'misw'}">${esc(w)}</span>`; }).join(' ');
  const pct = Math.round(best.sc * 100), key = S.s3.q + '_' + n; S.s3.sh = S.s3.sh || {};
  if (pct >= 90 && !S.s3.sh[key]) { S.s3.sh[key] = 1; award(2, 's3', 'clear!'); save(); }
  $('#mr' + n).innerHTML = `<div class="shres ${pct >= 90 ? 'good' : pct >= 60 ? 'mid' : 'low'}"><div class="pc"><b>${pct}%</b><span>${pct >= 90 ? 'Very clear!' : pct >= 60 ? 'Good — fix the red words.' : 'Try again, slowly.'}</span></div>
    <p class="tw2">${html}</p><p class="heard">I heard: “${esc(best.h)}”</p>
    ${miss.length ? `<ul class="tips">${[...new Set(miss)].slice(0, 3).map(w => `<li><button class="ib2" data-a="pw" data-w="${esc(w.toLowerCase())}">${ICON.speak}</button><b>${esc(w)}</b> — ${esc(ptip(w))}</li>`).join('')}</ul>` : ''}</div>`;
  SFX.play(pct >= 90 ? 'medal' : pct >= 60 ? 'ok' : 'bad');
}
function pw(w) { const f = 'pw_' + w.replace(/[^a-z]/g, '') + '.mp3'; if (D.audio[f]) { try { voice.pause(); narr.src = AU(f); narr.play().catch(() => speakTTS(w)); } catch (e) { speakTTS(w); } } else speakTTS(w); }
function speakTTS(t) { try { const u = new SpeechSynthesisUtterance(t); u.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }

// --- feedback on the student's own answer
const PAST = { went: 'go', saw: 'see', did: 'do', took: 'take', told: 'tell', gave: 'give', had: 'have', came: 'come', made: 'make', said: 'say', felt: 'feel', knew: 'know', thought: 'think', trusted: 'trust', shared: 'share' };
const GR = [
  [/\bI am work\b/gi, 'I work', 'Say “I work” (every day) or “I’m working” (now).'],
  [/\bI working\b/gi, 'I am working', 'Add “am”: I am working.'],
  [/\b(they|we|you) working\b/gi, '$1 are working', 'Add “are”: they are working.'],
  [/\b(he|she) working\b/gi, '$1 is working', 'Add “is”: she is working.'],
  [/\bmake (a|the) meeting\b/gi, 'have $1 meeting', 'We HAVE a meeting.'],
  [/\b(a lot of|many|much) works\b/gi, 'a lot of work', '“Work” has no plural: a lot of work.'],
  [/\bin (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/gi, 'on $1', 'Use ON with days: on Friday.'],
  [/\b(at|on) the (morning|afternoon|evening)\b/gi, 'in the $2', 'Say “in the morning / afternoon / evening”.'],
  [/\bI (start|finish|wake up|work) in (\d+|seven|eight|nine|ten|five|six)\b/gi, 'I $1 at $2', 'Use AT with clock times: at eight.'],
  [/\bwork like (a|an) (\w+)\b/gi, 'work as $1 $2', 'For a job, say “work AS a teacher”.'],
  [/\bresponsible of\b/gi, 'responsible for', 'Responsible FOR something.'],
  [/\binterested (about|for)\b/gi, 'interested in', 'Interested IN something.'],
  [/\bgood in\b/gi, 'good at', 'Good AT something.'],
  [/\bprefer (\w+ing) than\b/gi, 'prefer $1 to', 'Prefer something TO something else.'],
  [/\bwork from the home\b/gi, 'work from home', 'Say “work from home”, without “the”.'],
  [/\bhelp to me\b/gi, 'help me', 'Say “help me”, without “to”.'],
  [/\bI am agree\b/gi, 'I agree', '“Agree” is a verb. Don’t use “am” before it.'],
  [/\bI am (not )?disagree\b/gi, 'I disagree', '“Disagree” is a verb. Say “I disagree” or “I don’t agree”.'],
  [/\b(he|she|it) don't\b/gi, '$1 doesn’t', 'With he / she / it, use “doesn’t”.'],
  [/\b(he|she|it|my (?:grand)?(?:mother|father|friend|brother|sister|boss|teacher|son|daughter|uncle|aunt|cousin|memory|brain)) have\b/gi, '$1 has', 'With he / she / it, use “has”.'],
  [/\b(he|she|my (?:grand)?(?:friend|mother|father|brother|sister|boss|teacher|colleague|manager|son|daughter|uncle|aunt|cousin)) (remember|forget|learn|study|repeat|read|sleep|play|write|speak|feel|give|go|want|like|need|say|tell|think|know|work|live|trust|help|take|make|do)\b/gi, m => { const p = m.split(/\s+/), v = p.pop(); const s3 = { go: 'goes', do: 'does', say: 'says' }[v.toLowerCase()] || v + 's'; return p.join(' ') + ' ' + s3; }, 'He / she / my friend + verb-s (gives). For the past, use the past form (gave).'],
  [/\b(has|have) very (good|bad|strong|weak) memory\b/gi, '$1 a very $2 memory', '“Memory” (the ability) needs “a”: a very good memory.'],
  [/\b(has|have) (strong|weak|bad|good|great|photographic) memory\b/gi, '$1 a $2 memory', '“Memory” (the ability) needs “a”: a good memory.'],
  [/\bpeople is\b/gi, 'people are', '“People” is plural: people are.'],
  [/\b(everyone|everybody|nobody|somebody|someone) are\b/gi, '$1 is', '“Everyone / nobody” takes “is”.'],
  [/\badvices\b/gi, 'advice', '“Advice” has no plural. Say “advice” or “some advice”.'],
  [/\bremembers? me (of|to|about)\b/gi, 'reminds me of', 'Something REMINDS you OF another thing. You REMEMBER something.'],
  [/\bremember(s|ed)? about\b/gi, 'remember$1', 'Say “remember something” — no “about”.'],
  [/\b(remembers|reminds) me to when\b/gi, 'take me back to when', 'Say “It takes me back to when…”.'],
  [/\ba good remember\b/gi, 'a good memory', '“Memory” is the noun; “remember” is the verb.'],
  [/\binformations\b/gi, 'information', '“Information” has no plural.'],
  [/\bwhen I was (\w+) years\b(?! old)/gi, 'when I was $1 years old', 'Say “years old”.'],
  [/\bI have (\w+) years\b/gi, 'I am $1 years old', 'For age, use “be”: I am ten years old.'],
  [/\ban advice\b/gi, 'a piece of advice', 'Say “a piece of advice” or “some advice”, not “an advice”.'],
  [/\btrust (on|to) /gi, 'trust ', 'Say “trust someone” — no “on” or “to”.'],
  [/\bmore (better|worse|easier|bigger|happier)\b/gi, '$1', 'Don’t use “more” with -er words.'],
  [/\bmore easy\b/gi, 'easier', 'Short words take -er: easy → easier.'],
  [/\bmore happy\b/gi, 'happier', 'happy → happier.'],
  [/\bthe most best\b/gi, 'the best', 'Say “the best” — no “most”.'],
  [/\bsaid me\b/gi, 'told me', 'Say “told me” or “said to me”.'],
  [/\bexplain(ed)? me\b/gi, 'explain$1 to me', 'Explain something TO someone.'],
  [/\bdiscuss about\b/gi, 'discuss', 'Say “discuss something” — no “about”.'],
  [/\b(listen|listens|listened|listening) (music|him|her|me|them|my|people|his|you)\b/gi, '$1 to $2', 'Listen TO something / someone.'],
  [/\bdepend(s|ed)? of\b/gi, 'depend$1 on', 'Depend ON.'],
  [/\bsince (two|three|four|five|six|ten|many|a few|\d+) (years|months|weeks|days)\b/gi, 'for $1 $2', 'Use “for” with a length of time (for three years).'],
  [/\b(can|must|should|will|could) to\b/gi, '$1', 'No “to” after can / must / should / will.'],
  [/\bdidn't (went|saw|did|took|told|gave|had|came|made|said|felt|knew|thought|trusted|shared)\b/gi, m => 'didn’t ' + PAST[m.split(/\s+/)[1].toLowerCase()], 'After “didn’t”, use the base verb (didn’t go).'],
  [/\ba friend of me\b/gi, 'a friend of mine', 'Say “a friend of mine”.'],
  [/\bmarried with\b/gi, 'married to', 'Married TO someone.'],
  [/\bvery much people\b/gi, 'a lot of people', 'Say “a lot of people” or “many people”.'],
  [/\bvery (like|love|enjoy)\b/gi, 'really $1', 'Say “I really like…”, not “very like”.'],
  [/\bdo (a|the) mistake\b/gi, 'make $1 mistake', 'We MAKE mistakes.'],
  [/\bmake (my )?homework\b/gi, 'do $1homework', 'We DO homework.'],
  [/\breturn back\b/gi, 'return', '“Return” already means “go back”.'],
  [/\b(a|one) people\b/gi, 'a person', 'One person, two people.'],
  [/\bin the life\b/gi, 'in life', 'Say “in life” — no “the”.'],
  [/\bbecause of (I|he|she|they|we|you|it) /gi, 'because $1 ', '“Because of” + a noun. Before a sentence, say “because”.'],
  [/\bI am (boring)\b/gi, 'I am bored', 'If you mean your feeling, say “bored”. “Boring” describes things.'],
];
const WORDTIPS = [
  [/\bvery good\b/gi, 'very good', 'great / excellent / really helpful'], [/\bvery bad\b/gi, 'very bad', 'terrible / awful'], [/\bnice\b/gi, 'nice', 'kind / friendly / pleasant'],
  [/\bgood\b/gi, 'good', 'great / helpful / useful / kind', 3], [/\bbad\b/gi, 'bad', 'disappointing / unfair / harmful', 2], [/\bthings?\b/gi, 'thing', 'be specific: idea / problem / situation', 2],
  [/\bi think\b/gi, 'I think', 'In my opinion / I believe / I’d say / Personally,', 3], [/\bmaybe\b/gi, 'maybe', 'perhaps / probably', 3], [/\ba lot\b/gi, 'a lot', 'many / much / often', 3], [/\bso\b/gi, 'so', 'That’s why / As a result', 4],
];
const LAD = { A: /\b(i think|i believe|in my opinion|i (don't |do not )?(really |totally |completely )?agree|i disagree|personally|i'd say|i would say|i feel|for me|honestly|to be honest|yes|no|the person i|my answer)\b/i,
  R: /\b(because|since|the reason|that's why|that is why|so that)\b/i,
  E: /\b(for example|for instance|once|one time|last (year|week|month|summer)|when i was|i remember|like when|a friend of mine|my (friend|brother|sister|father|mother|dad|mom|colleague|teacher|grandfather|grandmother|uncle|aunt))\b/i,
  W: /\b(that's why|that is why|so i think|so in the end|in the end|to sum up|all in all|overall|so yes|in short|so for me|that's my|finally)\b/i };
function analyze(it) {
  const text = (it && it.text || '').trim()
    // “does he like”, “helps him…”: a base verb is right here, so hide it from the verb-s rule
    .replace(/\b(does|did|can|could|will|would|should|must|may|might|let|lets|make|makes|made|help|helps|helped) (he|she|it|my \w+) /gi, '$1 $2\u00a0'); if (!text) return null;
  const unclear = (it.segs || []).filter(s => s.c > 0 && s.c < .65).map(s => s.t.trim()).filter(Boolean);
  const issues = []; let marked = markUnclear(esc(text), unclear), corrected = text;
  GR.forEach(([rx, rep, why]) => { const m = text.match(rx); if (!m) return; m.forEach(w => issues.push({ w, r: w.replace(new RegExp(rx.source, 'i'), rep), why })); corrected = corrected.replace(rx, rep); marked = marked.replace(rx, x => `<mark class="err">${x}</mark>`); });
  const words = (text.match(/[A-Za-z’']+/g) || []), n = words.length, wpm = it.dur > 4 ? Math.round(n / it.dur * 60) : 0;
  const better = []; WORDTIPS.forEach(([rx, w, alt, min]) => { const c = (text.match(rx) || []).length; if (c >= (min || 1) && !better.find(b => b.w === w)) better.push({ w, alt, c }); });
  const rep = {}; words.map(w => w.toLowerCase()).filter(w => w.length > 4).forEach(w => rep[w] = (rep[w] || 0) + 1); Object.entries(rep).filter(([w, c]) => c >= 4).forEach(([w, c]) => better.push({ w, alt: 'try a different word sometimes', c }));
  const lad = {}; Object.keys(LAD).forEach(k => lad[k] = LAD[k].test(text));
  const hard = [...new Set(words.map(w => w.toLowerCase()).filter(w => D.ptips[w]))].slice(0, 3);
  return { text, issues, marked, corrected, n, wpm, better: better.slice(0, 4), lad, unclear, hard };
}
function coachHTML(it) {
  const a = analyze(it);
  if (!a) return `<div class="coachfb"><h4>${ICON.hint} Coach</h4><p class="small">Automatic feedback needs live text (Chrome or Edge, or Chrome on Android). Listen to your recording and check your answer:</p>
    <div class="ladchk">${D.ladder.map(([k, t]) => `<button class="lc ${LCOL[k]}" data-a="selfLad" data-k="${k}">☐ ${t}</button>`).join('')}</div></div>`;
  S.s3.pending && (S.s3.pending.st = Object.values(a.lad).filter(Boolean).length);
  const miss = D.ladder.filter(([k]) => !a.lad[k]);
  let next;
  if (a.issues.length) next = `Fix this: say “${a.issues[0].r}”, not “${a.issues[0].w}”.`;
  else if (miss.length) next = `Add ${miss[0][1] === 'Example' ? 'an' : 'a'} ${miss[0][1].toLowerCase()}. Try: “${D.phrases[miss[0][0]][0]}”`;
  else if (a.n < 25) next = 'Say more: add one more example or detail.';
  else if (a.unclear.length) next = 'Speak a little slower in the orange parts.';
  else next = 'Great answer! Next time, try to use two office words.';
  return `<div class="coachfb"><h4>${ICON.hint} Coach feedback</h4>
    <div class="nextstep"><b>Your next step</b><span>${esc(next)}</span></div>
    <div class="fbsec"><div class="fbh">What you said <small>${a.n} words${a.wpm ? ` · ${a.wpm} words/min` : ''}</small></div><p class="said">${a.marked}</p>
      ${a.unclear.length ? `<p class="small"><span class="unc">orange</span> = the app was not sure what you said. Say it slower and clearer.</p>` : ''}
      ${a.wpm && a.wpm < 60 ? '<p class="small">Tip: keep going! Use “Well…” or “Let me think…” instead of long pauses.</p>' : a.wpm > 160 ? '<p class="small">Tip: slow down a little so people can follow you.</p>' : ''}</div>
    <div class="fbsec"><div class="fbh">Grammar and word choice</div>${a.issues.length ? `<ul class="fixes">${a.issues.slice(0, 5).map(x => `<li><s>${esc(x.w)}</s> → <b>${esc(x.r)}</b><span>${esc(x.why)}</span></li>`).join('')}</ul>
      <div class="better1"><b>Say it better:</b> ${esc(a.corrected)} <button class="ib2" data-a="tts" data-t="${esc(a.corrected)}" title="Listen">${ICON.speak}</button></div>` : '<p class="okline">✓ No common grammar mistakes found.</p>'}
      ${a.better.length ? `<div class="bw"><b>Try other words:</b>${a.better.map(b => `<span><i>${esc(b.w)}</i>${b.c > 1 ? ` ×${b.c}` : ''} → ${esc(b.alt)}</span>`).join('')}</div>` : ''}</div>
    <div class="fbsec"><div class="fbh">Answer Ladder</div><div class="ladchk">${D.ladder.map(([k, t]) => `<span class="lc ${LCOL[k]} ${a.lad[k] ? 'y' : 'n'}">${a.lad[k] ? '✓' : '✗'} ${t}</span>`).join('')}</div>
      ${miss.length ? `<p class="small">Missing: ${miss.map(([k, t]) => `<b>${t}</b> — “${esc(D.phrases[k][0])}”`).join(' · ')}</p>` : ''}</div>
    <div class="fbsec"><div class="fbh">Pronunciation</div>${a.hard.length ? `<p class="small">Words in your answer that are often hard. Listen and say them again:</p><ul class="tips">${a.hard.map(w => `<li><button class="ib2" data-a="pw" data-w="${w}">${ICON.speak}</button><b>${w}</b> — ${esc(D.ptips[w])}</li>`).join('')}</ul>` : ''}
      <p class="small">Check your sounds: open the <b>model answer</b> and press ${ICON.mic.replace('class="i"', 'class="i sm"')} on each sentence.</p></div>
    <p class="small note">Your teacher has the final word.</p></div>`;
}
function markUnclear(html, unc) { unc.forEach(u => { const e = esc(u); if (e && html.includes(e)) html = html.replace(e, `<span class="unc">${e}</span>`); }); return html; }
