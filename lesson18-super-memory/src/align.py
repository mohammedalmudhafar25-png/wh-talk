# TTS-DTW forced alignment: synthesize each word with Kokoro (known boundaries), DTW-align MFCCs to the real recording.
import re, sys, json, numpy as np, librosa, soundfile as sf
sys.path.insert(0, '.'); from text import P
from kokoro_onnx import Kokoro
M = "/home/claude/models/"; K = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
SR = 16000; HOP = 160
def words(s): return [w for w in re.findall(r"[A-Za-z0-9\u2019'/\-\.]+", s) if re.search(r"[A-Za-z0-9]", w)]
def speak_word(w, voice, lang):
    t = w.replace('24/7', 'twenty-four seven').replace('1st', 'first').replace('U.S.', 'U S')
    a, sr = K.create(t, voice=voice, speed=1.0, lang=lang)
    a = librosa.resample(a.astype(np.float32), orig_sr=sr, target_sr=SR)
    nz = np.where(np.abs(a) > 0.01)[0]
    return a[nz[0]:nz[-1] + 1] if len(nz) else a
cache = {}
def align(pid, acc):
    real, sr = sf.read(f'/home/claude/sm/raw/{pid}_{acc}.flac'); real = librosa.resample(real.astype(np.float32), orig_sr=sr, target_sr=SR)
    voice, lang = ('af_heart', 'en-us') if acc == 'US' else ('bf_emma', 'en-gb')
    sents = P[pid]; segs = []; bounds = []; pos = 0
    for si, s in enumerate(sents):
        for w in words(s):
            key = (w.lower().strip('.'), acc)
            if key not in cache: cache[key] = speak_word(w if w=='U.S.' else w.strip('.'), voice, lang)
            a = cache[key]; segs.append(a); bounds.append((si, w, pos, pos + len(a))); pos += len(a)
            gap = np.zeros(int(SR * .05)); segs.append(gap); pos += len(gap)
        gap = np.zeros(int(SR * .35)); segs.append(gap); pos += len(gap)
    synth = np.concatenate(segs)
    f = lambda x: librosa.feature.mfcc(y=x, sr=SR, n_mfcc=20, hop_length=HOP, n_fft=512)[1:]
    A, B = f(synth), f(real)
    A = (A - A.mean(1, keepdims=True)) / (A.std(1, keepdims=True) + 1e-6); B = (B - B.mean(1, keepdims=True)) / (B.std(1, keepdims=True) + 1e-6)
    D, wp = librosa.sequence.dtw(X=A, Y=B, metric='cosine', subseq=False)
    wp = wp[::-1]; m = {}
    for i, j in wp: m.setdefault(i, j)
    def mapf(frame):
        frame = min(frame, A.shape[1] - 1)
        while frame not in m and frame > 0: frame -= 1
        return m.get(frame, 0) * HOP / SR
    out = [{'s': si, 'w': w, 't0': round(mapf(a // HOP), 3), 't1': round(mapf(b // HOP), 3)} for si, w, a, b in bounds]
    dur = len(real) / SR
    # sentence spans
    ss = []
    for si in range(len(sents)):
        ws = [o for o in out if o['s'] == si]; ss.append([ws[0]['t0'], ws[-1]['t1']])
    return {'words': out, 'sents': ss, 'dur': round(dur, 3)}
res = {}
for pid in [p for p in P if not p.startswith('alex')]:
    for acc in (['US', 'UK'] if not pid.startswith('alex') else ['US']):
        res[f'{pid}_{acc}'] = align(pid, acc); r = res[f'{pid}_{acc}']
        print(pid, acc, r['dur'], r['sents'], flush=True)
        json.dump(res, open('align.json', 'w'))
json.dump(res, open('align.json', 'w'))
