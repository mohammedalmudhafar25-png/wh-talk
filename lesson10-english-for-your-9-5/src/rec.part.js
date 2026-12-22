const REC = { active: false, mr: null, chunks: [], stream: null, an: null, ac: null, sr: null, text: '', db: null, items: [] };
function dbOpen() { return new Promise(res => { try { const q = indexedDB.open('myalm-en10', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }); }
async function recLoad() { if (!REC.db) REC.db = await dbOpen(); if (!REC.db) return; const q = REC.db.transaction('takes').objectStore('takes').getAll(); q.onsuccess = () => { REC.items = q.result.sort((a, b) => b.id - a.id); recCount(); }; }
function recCount() { const c = $('#recCnt'); c.textContent = REC.items.length; c.classList.toggle('hide', !REC.items.length); }
function recSave(it) { REC.items.unshift(it); recCount(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').put(it); } catch (e) {} }
function recDel(id) { REC.items = REC.items.filter(x => x.id != id); recCount(); drawer(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').delete(+id); } catch (e) {} }
async function recStart(label, canvas, onText, onDone) {
  try { REC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { return false; }
  const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'];
  const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  try { REC.mr = new MediaRecorder(REC.stream, type ? { mimeType: type } : undefined); } catch (e) { REC.stream.getTracks().forEach(t => t.stop()); return false; }
  REC.chunks = []; REC.text = ''; REC.segs = []; REC.t0 = performance.now(); REC.active = true;
  REC.mr.ondataavailable = e => e.data && e.data.size && REC.chunks.push(e.data);
  REC.mr.onstop = () => {
    REC.active = false; const blob = new Blob(REC.chunks, { type: REC.mr.mimeType || type || 'audio/webm' });
    REC.stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(REC.raf); SFX.duck(false);
    const it = { id: Date.now(), label, blob, dur: (performance.now() - REC.t0) / 1000, text: REC.text, segs: REC.segs || [], ts: new Date().toLocaleString() };
    recSave(it); onDone && onDone(it);
  };
  SFX.play('rec'); SFX.duck(true); REC.mr.start();
  if (canvas) try { REC.ac = REC.ac || new (window.AudioContext || window.webkitAudioContext)(); const src = REC.ac.createMediaStreamSource(REC.stream); REC.an = REC.ac.createAnalyser(); REC.an.fftSize = 512; src.connect(REC.an);
    const x = canvas.getContext('2d'), buf = new Uint8Array(256); const drawW = () => { const w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight; REC.an.getByteFrequencyData(buf); x.clearRect(0, 0, w, h); const n = 48, bw = w / n; for (let k = 0; k < n; k++) { const v = buf[k * 2] / 255, bh = Math.max(3, v * h * .9); x.fillStyle = `hsl(${30 + v * 30},90%,${50 + v * 10}%)`; x.fillRect(k * bw + 1, (h - bh) / 2, bw - 2, bh); } REC.raf = requestAnimationFrame(drawW); }; drawW(); } catch (e) {}
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR && onText) try { const sr = new SR(); REC.sr = sr; sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.continuous = true; sr.interimResults = true;
    let fin = ''; REC.segs = []; sr.onresult = e => { let im = ''; for (let k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) { fin += e.results[k][0].transcript + ' '; REC.segs.push({ t: e.results[k][0].transcript, c: e.results[k][0].confidence || 0 }); } else im += e.results[k][0].transcript; } REC.text = (fin + im).trim(); onText(REC.text, false); };
    sr.onerror = () => {}; sr.onend = () => { if (REC.active) try { sr.start(); } catch (e) {} }; sr.start(); } catch (e) {}
  else if (onText) onText('', true);
  return true;
}
function recStop() { if (REC.sr) { try { REC.sr.onend = null; REC.sr.stop(); } catch (e) {} REC.sr = null; } if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); SFX.play('stop'); }
function drawer() {
  const ext = b => b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm';
  $('#takes').innerHTML = REC.items.length ? REC.items.map(t => { const u = URL.createObjectURL(t.blob); return `<li><div class="tk">${esc(t.label)}<span>${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, '0')}</span></div><audio controls preload="metadata" src="${u}"></audio>
    <a class="cib" href="${u}" download="English For Your 9-5 - ${esc(t.label.replace(/[^A-Za-z0-9 ]+/g, ' ').trim())}.${ext(t.blob)}" title="Download">${ICON.down}</a><button class="cib" data-a="recDel" data-id="${t.id}" title="Delete">${ICON.trash}</button></li>`; }).join('') : '<li class="em">No recordings yet.</li>';
}
