// Procedural sound design (Web Audio API). No audio files: every sound is built live.
const SND = (() => {
  let ctx = null, master, amb, sfx, mus, musLP, rev, revIn, theme = 'raven';
  let on = { amb: true, sfx: true }, scene = '', tension = 0, timers = [], beds = {}, director = null;
  let jazz = null, heart = null, clockOn = false, clockT = 0;
  const N = {};
  try { const s = JSON.parse(localStorage.getItem('mc_sound') || '{}'); if (s.amb === false) on.amb = false; if (s.sfx === false) on.sfx = false; } catch (e) {}

  function init(th) {
    theme = th;
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.8;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 12; comp.knee.value = 6; comp.attack.value = .003; comp.release.value = .25;
    master.connect(comp); comp.connect(ctx.destination);
    amb = ctx.createGain(); sfx = ctx.createGain(); mus = ctx.createGain();
    musLP = ctx.createBiquadFilter(); musLP.type = 'lowpass'; musLP.frequency.value = 9000;
    mus.connect(musLP); musLP.connect(master); amb.connect(master); sfx.connect(master);
    amb.gain.value = on.amb ? 1 : 0; mus.gain.value = on.amb ? 1 : 0; sfx.gain.value = on.sfx ? 1 : 0;
    rev = ctx.createConvolver(); revIn = ctx.createGain(); revIn.connect(rev);
    const rg = ctx.createGain(); rg.gain.value = 0.55; rev.connect(rg); rg.connect(master);
    rev.buffer = impulse({ raven: 3.4, palm: 1.2, owl: 2.0 }[th] || 2, { raven: 2.2, palm: 4, owl: 3 }[th] || 3);
    N.white = noiseBuf('white'); N.pink = noiseBuf('pink'); N.brown = noiseBuf('brown');
    document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); });
  }
  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  function noiseBuf(kind) {
    const len = ctx.sampleRate * 3, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') d[i] = w;
      else if (kind === 'pink') { b0 = .99765 * b0 + w * .099; b1 = .963 * b1 + w * .2965; b2 = .57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * .1848) * .2; }
      else { last = (last + .02 * w) / 1.02; d[i] = last * 3.5; }
    }
    return b;
  }
  const now = () => ctx ? ctx.currentTime : 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- primitives ----------
  function out(node, dest, opt = {}) {
    let n = node;
    if (opt.pan !== undefined && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = opt.pan; n.connect(p); n = p; }
    n.connect(dest || sfx);
    if (opt.wet) { const w = ctx.createGain(); w.gain.value = opt.wet; n.connect(w); w.connect(revIn); }
  }
  function tone(o) {
    if (!ctx) return;
    const t = o.t ?? now(), osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glide || o.dur || .3));
    if (o.detune) osc.detune.value = o.detune;
    const a = o.a ?? .005, d = o.dur ?? .3, v = o.v ?? .3;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    let n = osc; osc.connect(g); n = g;
    if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; f.Q.value = o.q || .7; g.connect(f); n = f; }
    out(n, o.dest, o); osc.start(t); osc.stop(t + a + d + .05);
    return osc;
  }
  function fm(o) { // bell / steel drum / electric piano
    if (!ctx) return;
    const t = o.t ?? now(), c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = o.f; m.frequency.value = o.f * (o.ratio || 2);
    mg.gain.setValueAtTime(o.f * (o.index || 2), t); mg.gain.exponentialRampToValueAtTime(o.f * .05 + 1, t + (o.dur || .8) * .6);
    m.connect(mg); mg.connect(c.frequency); c.connect(g);
    const v = o.v ?? .25, d = o.dur ?? .8;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.a || .004)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    let n = g; if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; g.connect(f); n = f; }
    out(n, o.dest, o); c.start(t); m.start(t); c.stop(t + d + .05); m.stop(t + d + .05);
  }
  function noise(o) {
    if (!ctx) return;
    const t = o.t ?? now(), s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = N[o.kind || 'white']; s.loop = true;
    const a = o.a ?? .005, d = o.dur ?? .2, v = o.v ?? .3;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    let n = s;
    if (o.f) {
      const f = ctx.createBiquadFilter(); f.type = o.ft || 'bandpass'; f.frequency.setValueAtTime(o.f, t); f.Q.value = o.q ?? 1;
      if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + a + d); n.connect(f); n = f;
    }
    n.connect(g); out(g, o.dest, o);
    s.start(t, Math.random() * 2); s.stop(t + a + d + .05);
  }
  // looping bed with live gain + filter
  function bed(name, kind, ft, f, q, vol) {
    if (beds[name]) { beds[name].fl.frequency.setTargetAtTime(f, now(), .8); fade(beds[name].g, vol); return beds[name]; }
    const s = ctx.createBufferSource(); s.buffer = N[kind]; s.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = ft; fl.frequency.value = f; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    s.connect(fl); fl.connect(g); g.connect(amb); s.start(0, Math.random() * 2);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07 + Math.random() * .06; lg.gain.value = f * .25;
    lfo.connect(lg); lg.connect(fl.frequency); lfo.start();
    beds[name] = { s, fl, g, lfo, lg }; fade(g, vol); return beds[name];
  }
  function fade(g, v, sec = 1.6) { const t = now(); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(g.gain.value, .0001), t); g.gain.exponentialRampToValueAtTime(Math.max(v, .0001), t + sec); }
  function bedOff(name) { const b = beds[name]; if (!b) return; fade(b.g, .0001, 1.4); setTimeout(() => { try { b.s.stop(); b.lfo.stop(); } catch (e) {} }, 1600); delete beds[name]; }
  function allBedsOff(keep = []) { Object.keys(beds).forEach(k => { if (!keep.includes(k)) bedOff(k); }); }

  // ---------- shared one-shots ----------
  const S = {};
  S.paper = (t = now(), v = .22) => { noise({ t, kind: 'white', f: 2400, f2: 5200, q: .6, dur: .22, a: .03, v }); noise({ t: t + .05, kind: 'pink', f: 900, q: .5, dur: .15, v: v * .6 }); };
  S.page = () => { const t = now(); S.paper(t, .25); noise({ t: t + .12, kind: 'white', f: 5000, f2: 2500, q: .8, dur: .12, v: .12 }); };
  S.flap = () => { const t = now(); noise({ t, kind: 'pink', f: 500, f2: 180, q: .7, dur: .25, a: .02, v: .5 }); S.paper(t + .08, .3); tone({ t: t + .2, f: 90, f2: 50, dur: .18, v: .35, type: 'sine' }); };
  S.pin = () => { const t = now(); noise({ t, kind: 'white', f: 3500, q: 3, dur: .03, v: .3 }); tone({ t: t + .01, f: 180, f2: 90, dur: .08, v: .25 }); };
  S.stamp = () => {
    const t = now();
    noise({ t, kind: 'white', f: 1200, f2: 300, q: .5, dur: .06, v: .5 });
    tone({ t, f: 120, f2: 38, dur: .45, v: .7, type: 'sine', wet: .4 });
    tone({ t, f: 70, f2: 30, dur: .6, v: .6, type: 'triangle' });
    noise({ t: t + .03, kind: 'brown', f: 260, ft: 'lowpass', dur: .35, v: .7, wet: .3 });
    noise({ t: t + .09, kind: 'pink', f: 1800, q: 2, dur: .09, v: .12 }); // ink squelch
  };
  S.heartbeat = (t = now(), v = .7) => {
    tone({ t, f: 62, f2: 40, dur: .16, v, type: 'sine' }); noise({ t, kind: 'brown', f: 120, ft: 'lowpass', dur: .1, v: v * .5 });
    tone({ t: t + .23, f: 55, f2: 36, dur: .2, v: v * .8, type: 'sine' }); noise({ t: t + .23, kind: 'brown', f: 110, ft: 'lowpass', dur: .12, v: v * .4 });
  };
  S.keys = (t = now()) => { for (let i = 0; i < 7; i++) { const tt = t + i * rnd(.035, .09); fm({ t: tt, f: rnd(2600, 4800), ratio: 3.7, index: 1.2, dur: rnd(.12, .35), v: .07 + Math.random() * .05 }); } };
  S.glass = (t = now()) => { fm({ t, f: 2350, ratio: 2.76, index: 1.5, dur: 1.6, v: .18, wet: .3 }); fm({ t: t + .002, f: 3520, ratio: 1.5, index: .6, dur: 1.1, v: .08 }); };
  S.rip = (t = now()) => { for (let i = 0; i < 14; i++) noise({ t: t + i * .028, kind: 'white', f: rnd(1500, 4500), q: 1.5, dur: .03, v: .22 }); noise({ t, kind: 'pink', f: 2000, q: .4, dur: .4, v: .15 }); };
  S.lockRattle = (t = now()) => { for (let i = 0; i < 6; i++) { noise({ t: t + i * .09, kind: 'white', f: 2200, q: 4, dur: .03, v: .3 }); tone({ t: t + i * .09, f: 300, f2: 180, dur: .05, v: .15, type: 'square', lp: 900 }); } tone({ t: t + .65, f: 160, f2: 80, dur: .15, v: .5, type: 'square', lp: 700, wet: .2 }); };
  S.footsteps = (t = now(), n = 10, surface = 'wood') => {
    for (let i = 0; i < n; i++) { const tt = t + i * .32 * (1 - i * .025), v = .5 * (1 - i / n) + .02, pan = -.2 + i / n * .9;
      noise({ t: tt, kind: 'brown', f: surface === 'wood' ? 300 : 500, ft: 'lowpass', dur: .1, v, pan, wet: .3 });
      noise({ t: tt + .01, kind: 'white', f: surface === 'wet' ? 2500 : 1400, q: 1, dur: .05, v: v * .4, pan }); }
  };
  S.door = (t = now()) => { // creak + slam
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t); o.frequency.linearRampToValueAtTime(170, t + .5); o.frequency.linearRampToValueAtTime(95, t + 1);
    f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 8; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
    o.connect(f); f.connect(g); out(g, sfx, { wet: .3 }); o.start(t); o.stop(t + 1.2);
    tone({ t: t + 1.15, f: 90, f2: 40, dur: .5, v: .9, wet: .6 }); noise({ t: t + 1.15, kind: 'brown', f: 400, ft: 'lowpass', dur: .4, v: .7, wet: .5 });
  };
  S.drumroll = (dur = 2.4, kind = theme) => {
    if (!ctx) return; const t = now();
    if (kind === 'raven') { for (let i = 0; i < dur / .055; i++) { const tt = t + i * .055, v = .08 + .35 * i * .055 / dur; tone({ t: tt, f: 98, f2: 70, dur: .1, v, type: 'sine', wet: .25 }); noise({ t: tt, kind: 'brown', f: 300, ft: 'lowpass', dur: .06, v: v * .7 }); } }
    else if (kind === 'palm') { for (let i = 0; i < dur / .09; i++) { const tt = t + i * .09, v = .05 + .2 * i * .09 / dur; noise({ t: tt, kind: 'white', f: 7000, q: 1.5, dur: .05, v, pan: (i % 2 ? .3 : -.3) }); if (i % 4 == 0) tone({ t: tt, f: 160, f2: 110, dur: .12, v: v * 1.5 }); } }
    else { for (let i = 0; i < dur / .045; i++) { const tt = t + i * .045, v = .03 + .22 * i * .045 / dur; noise({ t: tt, kind: 'white', f: 3500, q: .7, dur: .05, v }); } }
    return dur;
  };

  // ---------- theme palettes ----------
  const MINOR = [220, 261.63, 293.66, 329.63, 349.23, 440, 523.25, 587.33, 659.25];
  const PENTA = [392, 440, 523.25, 587.33, 659.25, 784, 880, 1046.5];
  let tapIx = 0;
  const T = {
    raven: {
      tap() { const f = MINOR[(tapIx++ * 3) % MINOR.length] * 2; fm({ f, ratio: 3.5, index: 1.1, dur: 1.4, v: .07, wet: .5 }); fm({ f: f * 2.01, ratio: 2, index: .5, dur: .6, v: .03 }); },
      solved() { const t = now(); [[220, 277.18, 329.63], [246.94, 311.13, 369.99], [293.66, 369.99, 440], [329.63, 415.3, 493.88, 659.25]].forEach((ch, i) => ch.forEach(f => { organ(t + i * .55, f, i === 3 ? 2.6 : .6); })); bell(t + 1.65, 196); bell(t + 2.4, 196); },
      wrong() { const t = now(); [[220, 261.63, 311.13], [207.65, 246.94, 293.66], [196, 233.08, 277.18], [164.81, 196, 246.94]].forEach((ch, i) => ch.forEach(f => organ(t + i * .6, f / 2, i === 3 ? 2.4 : .65))); bell(t + 2, 98); },
      escape() { const t = now(); S.footsteps(t, 12, 'wet'); S.door(t + 3.2); horseAway(t + 4.4); },
      sting() { const t = now(); bell(t, 130.81); tone({ t, f: 65.4, dur: 2.6, a: .3, v: .3, type: 'sawtooth', lp: 260, wet: .5 }); thunder(false); },
      innocent() { const t = now(); [329.63, 440, 554.37].forEach((f, i) => fm({ t: t + i * .12, f, ratio: 3.5, index: 1, dur: 1.6, v: .09, wet: .6 })); tone({ t: t + .5, f: 55, dur: 2, a: .4, v: .25, type: 'sawtooth', lp: 220 }); },
    },
    palm: {
      tap() { const f = PENTA[(tapIx++ * 2) % PENTA.length]; marimba(now(), f, .16); },
      solved() { const t = now(); [523.25, 659.25, 784, 1046.5, 784, 1046.5, 1318.5].forEach((f, i) => pan(t + i * .13, f, i > 4 ? .3 : .22)); [261.63, 329.63, 392].forEach(f => pan(t + .95, f, .2)); noise({ t: t + .95, kind: 'white', f: 8000, q: .7, dur: .8, v: .1 }); },
      wrong() { const t = now(); [392, 349.23, 311.13, 261.63].forEach((f, i) => pan(t + i * .32, f, .2)); tone({ t: t + 1.3, f: 98, f2: 82, dur: 1.4, v: .3, type: 'triangle', lp: 400 }); },
      escape() { const t = now(); S.footsteps(t, 8, 'wood'); boatAway(t + 2.4); },
      sting() { const t = now(); [293.66, 349.23, 440, 415.3].forEach((f, i) => marimba(t + i * .22, f, .16)); tone({ t, f: 73.42, dur: 2, a: .2, v: .2, type: 'triangle', lp: 300 }); },
      innocent() { const t = now(); [523.25, 659.25, 784].forEach((f, i) => marimba(t + i * .1, f, .14)); tone({ t: t + .4, f: 110, dur: 1.6, a: .3, v: .18, type: 'triangle', lp: 300 }); },
    },
    owl: {
      tap() { const ch = jazzChord(); fm({ f: pick(ch) * 2, ratio: 1, index: 1.4, dur: .9, v: .09, lp: 2600, wet: .25 }); },
      solved() { const t = now(); brass(t, [392, 493.88, 587.33, 739.99], .22); brass(t + .26, [415.3, 523.25, 622.25, 783.99], .22); brass(t + .52, [440, 554.37, 659.25, 830.61], 1.8); noise({ t: t + .52, kind: 'white', f: 6000, ft: 'highpass', dur: 2.2, v: .2, wet: .3 }); tone({ t: t + .52, f: 110, dur: 1.6, v: .4, type: 'triangle' }); },
      wrong() { const t = now(); [466.16, 440, 415.3, 392].forEach((f, i) => muted(t + i * .45, f, i === 3 ? 1.6 : .4)); },
      escape() { const t = now(); S.footsteps(t, 9, 'wet'); carAway(t + 2.8); },
      sting() { CLUE.clash(); tone({ t: now(), f: 49, dur: 2.4, a: .2, v: .25, type: 'sawtooth', lp: 240, wet: .4 }); },
      innocent() { const t = now(); fm({ t, f: 261.63, ratio: 1, index: 1.4, dur: 1.4, v: .1, lp: 2400 }); fm({ t: t + .05, f: 329.63, ratio: 1, index: 1.4, dur: 1.4, v: .09, lp: 2400 }); fm({ t: t + .1, f: 440, ratio: 1, index: 1.4, dur: 1.4, v: .08, lp: 2400 }); },
    }
  };
  function organ(t, f, d) { [1, 2, 3, 4].forEach((h, i) => tone({ t, f: f * h, dur: d, a: .06, v: .05 / (i + 1), type: i ? 'sine' : 'sawtooth', lp: 1800, wet: .6 })); }
  function bell(t, f) { fm({ t, f, ratio: 2.76, index: 3, dur: 4, v: .22, wet: .8 }); fm({ t, f: f * 2.4, ratio: 1.4, index: 1, dur: 2.5, v: .06, wet: .8 }); }
  function marimba(t, f, v) { tone({ t, f, dur: .5, v, type: 'sine' }); tone({ t, f: f * 4, dur: .08, v: v * .3, type: 'sine' }); }
  function pan(t, f, v) { fm({ t, f, ratio: 1.68, index: 1.3, dur: .9, v, wet: .2 }); tone({ t, f, dur: .5, v: v * .4, type: 'sine' }); }
  function brass(t, ch, d) { ch.forEach(f => { [-8, 8].forEach(dt => { const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; fl.type = 'lowpass'; fl.frequency.setValueAtTime(400, t); fl.frequency.exponentialRampToValueAtTime(3200, t + .06); fl.frequency.exponentialRampToValueAtTime(1200, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(fl); fl.connect(g); out(g, sfx, { wet: .3 }); o.start(t); o.stop(t + d + .1); }); }); }
  function muted(t, f, d) { const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); if (d > 1) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.5; lg.gain.value = 8; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + d); } fl.type = 'bandpass'; fl.Q.value = 6; fl.frequency.setValueAtTime(500, t); fl.frequency.linearRampToValueAtTime(1400, t + .15); fl.frequency.linearRampToValueAtTime(600, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(fl); fl.connect(g); out(g, sfx, { wet: .3 }); o.start(t); o.stop(t + d + .05); }
  function horseAway(t) { for (let i = 0; i < 16; i++) { const tt = t + i * .19 + (i % 2) * .06, v = .4 * (1 - i / 16); noise({ t: tt, kind: 'white', f: 1800, q: 2, dur: .04, v, pan: i / 16 }); tone({ t: tt, f: 140, f2: 90, dur: .06, v: v * .6 }); } }
  function boatAway(t) { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), l = ctx.createOscillator(), lg = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = 55; l.frequency.value = 11; lg.gain.value = .5; l.connect(lg); lg.connect(g.gain); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(200, t + 5); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .6); g.gain.exponentialRampToValueAtTime(.0001, t + 5.5); o.connect(f); f.connect(g); out(g, sfx); o.start(t); l.start(t); o.stop(t + 5.6); l.stop(t + 5.6); noise({ t, kind: 'pink', f: 600, q: .4, dur: 5, a: .5, v: .15 }); }
  function carAway(t) { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(38, t); o.frequency.linearRampToValueAtTime(70, t + 1.2); o.frequency.linearRampToValueAtTime(52, t + 1.5); o.frequency.linearRampToValueAtTime(85, t + 3); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(150, t + 4.5); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.3, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + 4.8); o.connect(f); f.connect(g); out(g, sfx, { wet: .3 }); o.start(t); o.stop(t + 5); noise({ t, kind: 'pink', f: 1200, q: .3, dur: 4.5, v: .1 }); tone({ t: t - .3, f: 340, dur: .25, v: .15, type: 'square', lp: 1500 }); tone({ t: t - .05, f: 300, dur: .3, v: .15, type: 'square', lp: 1500 }); }

  // ---------- clue signatures ----------
  const CLUE = {
    brandy() { const t = now(); noise({ t, kind: 'pink', f: 700, q: 3, f2: 1500, dur: .9, a: .08, v: .2 }); S.glass(t + 1); },
    letter() { const t = now(); tone({ t, f: 900, f2: 300, dur: .05, v: .3, type: 'square', lp: 2000 }); S.paper(t + .05, .3); S.paper(t + .35, .25); },
    dust() { const t = now(); for (let i = 0; i < 4; i++) noise({ t: t + i * .22, kind: 'white', f: 3000, f2: 6000, q: .5, dur: .18, a: .05, v: .14 }); S.keys(t + 1.0); },
    paper() { S.page(); },
    clockstop() { const t = now(); for (let i = 0; i < 5; i++) tick(t + i * .5, i % 2, .5 - i * .06); tone({ t: t + 2.6, f: 80, f2: 35, dur: .5, v: .8, wet: .5 }); noise({ t: t + 2.6, kind: 'brown', f: 300, ft: 'lowpass', dur: .4, v: .6 }); [523.25, 554.37, 493.88].forEach((f, i) => bell(t + 2.75 + i * .03, f)); },
    burn() { const t = now(); noise({ t, kind: 'pink', f: 400, f2: 1500, q: .4, dur: 1.4, a: .3, v: .3 }); for (let i = 0; i < 24; i++) noise({ t: t + rnd(0, 2), kind: 'white', f: rnd(2000, 6000), q: 3, dur: .015, v: rnd(.1, .3) }); },
    chemist() { const t = now(); [0, .14, .3].forEach((d, i) => fm({ t: t + d, f: 1800 + i * 420, ratio: 2.76, index: 1.2, dur: .7, v: .12, wet: .3 })); fm({ t: t + .8, f: 1567.98, ratio: 2, index: .4, dur: 1.4, v: .16, wet: .4 }); },
    knock() { const t = now(); [0, .22, .44].forEach(d => { tone({ t: t + d, f: 140, f2: 90, dur: .1, v: .6, wet: .3 }); noise({ t: t + d, kind: 'brown', f: 600, ft: 'lowpass', dur: .06, v: .5 }); }); S.door(t + .9); },
    medicine() { const t = now(); for (let i = 0; i < 9; i++) noise({ t: t + i * .07, kind: 'white', f: rnd(3000, 5000), q: 6, dur: .03, v: .2 }); const gaps = [.85, .9, 1.0, 1.15, 1.4, 1.75, 2.3]; let tt = t + 1; gaps.forEach((g, i) => { S.heartbeat(tt, .75 - i * .07); tt += g; }); },
    ledger() { const t = now(); for (let i = 0; i < 3; i++) S.paper(t + i * .18, .18); for (let i = 0; i < 10; i++) noise({ t: t + .7 + i * .06, kind: 'white', f: 5000, q: 2, dur: .04, v: .08 }); },
    horse() { horseAway(now()); noise({ t: now() + 1.8, kind: 'pink', f: 600, f2: 300, q: 2, dur: .5, a: .05, v: .3 }); },
    bag() { const t = now(); tone({ t, f: 1200, f2: 600, dur: .04, v: .3, type: 'square', lp: 3000 }); tone({ t: t + .06, f: 900, f2: 500, dur: .04, v: .25, type: 'square', lp: 3000 }); for (let i = 0; i < 6; i++) fm({ t: t + .5 + i * .14, f: 2000 - i * 90, ratio: 2.4, index: .8, dur: .2, v: .1 }); },
    wet() { const t = now(); noise({ t, kind: 'pink', f: 900, q: .6, dur: .8, a: .1, v: .25 }); for (let i = 0; i < 9; i++) drip(t + .6 + i * rnd(.18, .35)); },
    keys() { S.keys(); },
    safe() { const t = now(); for (let i = 0; i < 8; i++) noise({ t: t + i * .11, kind: 'white', f: 4200, q: 6, dur: .02, v: .25 }); S.door(t + 1); },
    sizzle() { const t = now(); noise({ t, kind: 'white', f: 6000, ft: 'highpass', dur: 1.6, a: .05, v: .18 }); for (let i = 0; i < 20; i++) noise({ t: t + rnd(0, 1.6), kind: 'white', f: rnd(3000, 8000), q: 4, dur: .01, v: .2 }); },
    watch() { const t = now(); for (let i = 0; i < 6; i++) noise({ t: t + i * .25, kind: 'white', f: 6500, q: 8, dur: .012, v: .35 }); fm({ t: t + 1.6, f: 3400, ratio: 2.3, index: 2, dur: .3, v: .2 }); noise({ t: t + 1.6, kind: 'white', f: 4000, q: 1, dur: .12, v: .3 }); },
    phone() { const t = now(); [0, .55].forEach(d => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 150; const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 30; lg.gain.value = .06; l.connect(lg); lg.connect(g.gain); g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.06, t + d + .02); g.gain.setValueAtTime(.06, t + d + .35); g.gain.exponentialRampToValueAtTime(.0001, t + d + .4); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 400; o.connect(f); f.connect(g); out(g); o.start(t + d); l.start(t + d); o.stop(t + d + .45); l.stop(t + d + .45); }); fm({ t: t + 1.2, f: 1318.5, ratio: 2, index: .5, dur: .3, v: .15 }); fm({ t: t + 1.33, f: 1760, ratio: 2, index: .5, dur: .5, v: .15 }); },
    liar() { const t = now(); for (let i = 0; i < 4; i++) noise({ t: t + i * .25, kind: 'white', f: 6500, q: 8, dur: .012, v: .3 }); tone({ t: t + 1.1, f: 233.08, dur: 1.4, v: .14, type: 'sawtooth', lp: 900, wet: .4 }); tone({ t: t + 1.1, f: 246.94, dur: 1.4, v: .14, type: 'sawtooth', lp: 900, wet: .4 }); },
    sign() { const t = now(); const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.linearRampToValueAtTime(90, t + .7); o.frequency.linearRampToValueAtTime(150, t + 1.4); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 10; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.1, t + .2); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5); o.connect(f); f.connect(g); out(g); o.start(t); o.stop(t + 1.6); noise({ t, kind: 'pink', f: 1000, q: .3, dur: 1.5, a: .4, v: .12 }); },
    bang() { bang(); },
    lock() { S.lockRattle(); },
    blade() { const t = now(); noise({ t, kind: 'white', f: 6000, f2: 9000, q: 3, dur: .5, a: .01, v: .25 }); fm({ t, f: 2800, ratio: 3.1, index: 2, dur: 1.4, v: .1, wet: .4 }); tone({ t: t + .2, f: 98, dur: 2, a: .6, v: .2, type: 'sawtooth', lp: 300 }); },
    cold() { const t = now(); tone({ t, f: 880, dur: 2.6, a: .02, v: .08, type: 'sine', wet: .3 }); tone({ t: t + .1, f: 55, dur: 2.5, a: .3, v: .25, type: 'sawtooth', lp: 200 }); },
    glass() { S.glass(); fm({ t: now() + .4, f: 329.63, ratio: 1, index: 1.4, dur: 1.4, v: .08, lp: 2400 }); fm({ t: now() + .45, f: 466.16, ratio: 1, index: 1.4, dur: 1.4, v: .07, lp: 2400 }); },
    rip() { S.rip(); },
    ice() { const t = now(); for (let i = 0; i < 6; i++) fm({ t: t + i * rnd(.05, .12), f: rnd(2200, 3800), ratio: 2.9, index: 1.6, dur: .25, v: .12 }); tone({ t: t + .9, f: 2093, dur: .7, v: .14, type: 'sine', wet: .2 }); tone({ t: t + .9, f: 2637, dur: .6, v: .08 }); },
    clash() { const t = now(); fm({ t, f: 261.63, ratio: 1, index: 1.5, dur: 1.6, v: .14, lp: 2400, pan: -.6 }); fm({ t: t + .5, f: 277.18, ratio: 1, index: 1.5, dur: 1.6, v: .14, lp: 2400, pan: .6 }); },
    lick() { const t = now(); [392, 466.16, 523.25, 587.33, 622.25, 587.33, 523.25, 466.16, 392].forEach((f, i) => fm({ t: t + i * .13 + (i % 2) * .04, f, ratio: 1, index: 1.3, dur: .35, v: .12, lp: 2600 })); },
    fuse() { const t = now(); noise({ t, kind: 'white', f: 5000, q: .6, dur: 2.2, a: .05, v: .2 }); for (let i = 0; i < 30; i++) noise({ t: t + rnd(0, 2.2), kind: 'white', f: rnd(3000, 9000), q: 5, dur: .01, v: .25 }); bang(t + 2.3, .55); },
  };
  function tick(t, hi, v = .35) { noise({ t, kind: 'white', f: hi ? 2900 : 2300, q: 5, dur: .025, v, wet: .25 }); tone({ t, f: hi ? 1400 : 1100, f2: 500, dur: .03, v: v * .3, type: 'triangle' }); }
  function drip(t) { tone({ t, f: rnd(900, 1400), f2: rnd(400, 600), dur: .06, v: .2, wet: .3 }); }
  function bang(t = now(), v = .75) { noise({ t, kind: 'white', f: 2000, q: .3, dur: .08, v: v * .9 }); noise({ t, kind: 'brown', f: 500, ft: 'lowpass', dur: 1.4, v, wet: .9 }); tone({ t, f: 90, f2: 30, dur: .8, v: v * .9, wet: .6 }); for (let i = 0; i < 10; i++) noise({ t: t + .3 + rnd(0, .9), kind: 'white', f: rnd(3000, 7000), q: 2, dur: .02, v: v * .15 }); }
  function thunder(close) { const t = now(); if (close) { noise({ t, kind: 'white', f: 3000, q: .3, dur: .15, v: .5 }); } noise({ t: t + (close ? .05 : .6), kind: 'brown', f: close ? 500 : 200, ft: 'lowpass', a: .3, dur: rnd(3, 5), v: close ? .9 : .5, dest: amb, wet: .6 }); window.dispatchEvent(new CustomEvent('lightning', { detail: close ? 1 : .4 })); }

  // ---------- generative jazz (owl) ----------
  const PROG = [[130.81, [155.56, 233.08, 293.66]], [174.61, [207.65, 261.63, 311.13]], [146.83, [174.61, 207.65, 261.63]], [196, [246.94, 293.66, 349.23]]]; // Cm7 Fm7 Dm7b5 G7
  let bar = 0;
  function jazzChord() { return PROG[bar % 4][1]; }
  function jazzStart(mode) {
    if (jazz) { jazz.mode = mode; return; }
    jazz = { mode, next: now() + .1, beat: 0 };
    const beatLen = 60 / 112;
    jazz.timer = setInterval(() => {
      if (!ctx || !jazz) return;
      while (jazz.next < now() + .3) {
        const t = jazz.next, b = jazz.beat % 4; bar = Math.floor(jazz.beat / 4);
        const [root, ch] = PROG[bar % 4];
        if (jazz.mode === 'tense') { if (b === 0 || b === 2) tone({ t, f: 98, dur: .5, v: .28, type: 'triangle', dest: mus, lp: 500 }); }
        else {
          const walk = [root, root * 1.189, root * 1.335, root * (b === 3 ? .944 : 1.498)][b];
          tone({ t, f: walk / 2, dur: beatLen * .9, v: .3, type: 'triangle', dest: mus, lp: 700 });
          noise({ t, kind: 'white', f: 8000, ft: 'highpass', dur: .12, v: .03, dest: mus });
          noise({ t: t + beatLen * .66, kind: 'white', f: 8000, ft: 'highpass', dur: .06, v: .02, dest: mus });
          if (b === 1 || b === 3) noise({ t, kind: 'white', f: 2500, q: .6, a: .02, dur: .16, v: .05, dest: mus });
          if (Math.random() < .45) { const tt = t + (Math.random() < .5 ? beatLen * .66 : 0); ch.forEach(f => fm({ t: tt, f, ratio: 1, index: 1.2, dur: .6, v: .045, lp: 2200, dest: mus })); }
        }
        jazz.beat++; jazz.next += beatLen;
      }
    }, 100);
  }
  function jazzStop() { if (jazz) { clearInterval(jazz.timer); jazz = null; } }

  // ---------- scene director ----------
  function every(fn, min, max) { let id; const go = () => { id = setTimeout(() => { fn(); go(); }, rnd(min, max) * 1000); timers.push(id); }; go(); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; if (heart) { clearInterval(heart); heart = null; } if (clockOn) { clearInterval(clockOn); clockOn = false; } }
  function heartbeat(rate, v) { if (heart) clearInterval(heart); heart = setInterval(() => on.amb && S.heartbeat(now(), v), 60000 / rate); }
  function clock(v = .3) { let hi = 0; clockOn = setInterval(() => { if (on.amb) tick(now(), hi ^= 1, v); }, 1000); }
  function drone(level) {
    if (!beds.drone) {
      const g = ctx.createGain(); g.gain.value = .0001; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
      const base = { raven: 55, palm: 73.42, owl: 49 }[theme] || 55;
      const os = [base, base * 1.498, base * 1.005].map((fr, i) => { const o = ctx.createOscillator(); o.type = i ? 'sine' : 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(); return o; });
      f.connect(g); g.connect(amb); beds.drone = { g, s: { stop: () => os.forEach(o => o.stop()) }, lfo: { stop() {} } };
    }
    fade(beds.drone.g, .02 + level * .05, 2.5);
  }

  function setScene(name, t = 0) {
    if (!ctx) return; scene = name; tension = t; clearTimers();
    const th = theme;
    if (th === 'raven') {
      const outside = ['title', 'r4', 'verdict', 'escape'].includes(name);
      bed('rain', 'pink', 'bandpass', outside ? 2600 : 1200, .5, outside ? .22 : .1);
      bed('wind', 'brown', 'bandpass', 450, 1.2, outside ? .3 : .08);
      if (['suspects', 'r1', 'r3', 'accuse'].includes(name)) { bed('fire', 'brown', 'lowpass', 180, .7, .25); every(() => on.amb && noise({ kind: 'white', f: rnd(1500, 5000), q: 2, dur: .012, v: rnd(.05, .18), dest: amb }), .05, .4); } else bedOff('fire');
      if (['suspects', 'r1'].includes(name)) clock(.22);
      if (name === 'accuse') clock(.45);
      every(() => on.amb && thunder(Math.random() < (outside ? .45 : .15)), outside ? 14 : 24, outside ? 30 : 45);
      if (name === 'r3') heartbeat(52, .25); if (name === 'r4') heartbeat(64, .32); if (name === 'accuse') heartbeat(84, .45);
      drone(t);
    } else if (th === 'palm') {
      const near = ['title', 'r3', 'verdict', 'escape', 'suspects'].includes(name);
      bed('waves', 'brown', 'lowpass', near ? 700 : 350, .6, near ? .35 : .15);
      bed('foam', 'white', 'bandpass', 2500, .4, near ? .025 : .008);
      if (beds.waves) { beds.waves.lfo.frequency.value = .11; beds.waves.lg.gain.value = 300; }
      bed('breeze', 'pink', 'bandpass', 1300, .4, .05);
      every(() => { if (!on.amb) return; const t0 = now(); for (let i = 0; i < 6; i++) tone({ t: t0 + i * .06, f: 4300, dur: .025, v: .025, dest: amb }); }, .8, 2.2);
      if (name === 'title') every(() => on.amb && tone({ f: 1900, f2: 1300, glide: .35, dur: .4, v: .04, dest: amb, wet: .3 }), 7, 15);
      if (name === 'r1' || name === 'accuse') { every(() => { if (!on.amb) return; const t0 = now(); const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(rnd(80, 110), t0); o.frequency.linearRampToValueAtTime(rnd(120, 160), t0 + .8); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 9; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.05, t0 + .2); g.gain.exponentialRampToValueAtTime(.0001, t0 + 1); o.connect(f); f.connect(g); g.connect(amb); o.start(t0); o.stop(t0 + 1.1); }, 5, 11); every(() => on.amb && drip(now()), 1.5, 4); }
      if (name === 'r2') { bed('fan', 'pink', 'lowpass', 300, .8, .08); if (beds.fan) { beds.fan.lfo.frequency.value = 3.2; beds.fan.lg.gain.value = 120; } } else bedOff('fan');
      if (['title', 'suspects'].includes(name)) every(() => { if (!on.amb) return; const t0 = now(); for (let i = 0; i < 3; i++) marimba(t0 + i * .35, pick(PENTA) / 2, .035); }, 6, 12);
      if (name === 'accuse') heartbeat(80, .4); if (name === 'r3') heartbeat(58, .22);
      drone(t);
    } else {
      const inClub = ['suspects', 'r1'].includes(name);
      bed('rain', 'white', 'bandpass', 3200, .4, ['title', 'escape', 'verdict'].includes(name) ? .1 : .03);
      every(() => on.amb && noise({ kind: 'white', f: rnd(2000, 5000), q: 4, dur: .01, v: rnd(.03, .1), dest: amb }), .05, .3);
      if (inClub || name === 'r3') bed('crowd', 'pink', 'bandpass', 600, .7, name === 'r1' ? .14 : .07); else bedOff('crowd');
      if (['title', 'r4'].includes(name)) { if (!beds.neon) { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 120; f.type = 'bandpass'; f.frequency.value = 240; f.Q.value = 3; o.connect(f); f.connect(g); g.connect(amb); g.gain.value = .0001; o.start(); beds.neon = { g, s: o, lfo: { stop() {} } }; } fade(beds.neon.g, .02); every(() => { if (!on.amb) return; window.dispatchEvent(new Event('neonflicker')); noise({ kind: 'white', f: 3000, q: 1, dur: .05, v: .06, dest: amb }); }, 3, 9); } else bedOff('neon');
      if (name === 'r1') { jazzStop(); }
      else if (name === 'accuse') jazzStart('tense');
      else jazzStart('swing');
      const lp = { title: 900, suspects: 9000, r1: 9000, r2: 650, r3: 1200, r4: 480, accuse: 2000, verdict: 1400, escape: 500 }[name] || 1500;
      musLP.frequency.setTargetAtTime(lp, now(), .6);
      mus.gain.setTargetAtTime(on.amb ? ({ suspects: .9, title: .7 }[name] || .55) : 0, now(), .5);
      if (name === 'r3') every(() => { if (!on.amb) return; const t0 = now(); for (let i = 0; i < 12; i++) noise({ t: t0 + i * .02, kind: 'white', f: 3000, q: 1, dur: .015, v: .05, dest: amb }); }, 6, 12);
      if (name === 'accuse') heartbeat(80, .42);
      drone(t);
    }
  }

  function setOn(k, v) {
    on[k] = v; try { localStorage.setItem('mc_sound', JSON.stringify(on)); } catch (e) {}
    if (!ctx) return;
    if (k === 'amb') { fade(amb, v ? 1 : .0001, .6); mus.gain.setTargetAtTime(v ? .6 : 0, now(), .3); }
    else fade(sfx, v ? 1 : .0001, .2);
  }
  function play(name) { if (!ctx || !on.sfx) return; const fn = CLUE[name] || S[name] || (T[theme] && T[theme][name]); if (fn) try { fn(); } catch (e) { console.warn(e); } }
  return { init, setScene, play, setOn, get on() { return on; }, get ready() { return !!ctx; }, drumroll: d => on.sfx && S.drumroll(d), stopAll() { clearTimers(); allBedsOff(); jazzStop(); }, duck(v) { if (ctx) fade(amb, on.amb ? v : .0001, .4); } };
})();
