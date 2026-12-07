# Local forced alignment (pocketsphinx) of Gemini scene audio -> per-line mp3 clips + QC.
import json, re, sys, os, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder
H = '/home/claude/l15'
NUM = {'2050': 'twenty fifty', '2040': 'twenty forty', '2030': 'twenty thirty', '2035': 'twenty thirty five'}
OUT = H + '/gem3'; os.makedirs(OUT, exist_ok=True)


def words_of(t):
    t = t.lower().replace('’', "'")
    for n, w in NUM.items(): t = t.replace(n, w)
    return re.sub(r"[^a-z' ]+", ' ', t).split()


def run(n, wav):
    b = [x for x in json.load(open(H + '/gemini_v3.json')) if x['n'] == n][0]
    a, sr = sf.read(wav, dtype='int16')
    a16 = resample_poly(a.astype(np.float32), 2, 3).astype(np.int16)
    d = Decoder(samprate=16000); d.add_word('tenses', 'T EH N S IH Z', True)
    W, own = [], []
    for li, (cid, sp, t) in enumerate(b['lines']):
        for w in words_of(t): W.append(w); own.append(li)
    d.set_align_text(' '.join(W)); d.start_utt(); d.process_raw(a16.tobytes(), full_utt=True); d.end_utt()
    sg = d.seg(); sg = list(sg) if sg is not None else []
    segs = [(s.word, s.start_frame / 100, (s.end_frame + 1) / 100) for s in sg if s.word not in ('<sil>', '<s>', '</s>', '[NOISE]')]
    segs = [(re.sub(r'\(\d+\)$', '', w), s, e) for w, s, e in segs]
    QC = {}
    x = np.abs(a.astype(np.float32)); win = int(sr * .02)
    env = np.convolve(x, np.ones(win) / win, 'same')
    L = len(b['lines']); total = len(a) / sr
    if len(segs) != len(W):
        print('ALIGN FALLBACK (silence)', n, len(segs), len(W))
        thr = np.percentile(env, 20) * 2.5 + 30; q = env < thr; pauses = []; i = 0; N = len(q); hop = int(sr * .01)
        while i < N:
            if q[i]:
                j = i
                while j < N and q[j]: j += hop
                if (j - i) / sr >= .3: pauses.append(((j - i) / sr, i / sr, min(j, N) / sr))
                i = j
            else: i += hop
        inner = sorted([p for p in pauses if p[1] > .2 and p[2] < total - .2], key=lambda p: p[1])
        if len(inner) < L - 1: return {l[0]: {'ok': False, 'why': 'nosplit'} for l in b['lines']}
        wc = [len(words_of(t)) + 1.2 for _, _, t in b['lines']]; speech = total - sum(p[0] for p in inner) * .5
        exp = [w / sum(wc) * total for w in wc]
        mids = [0] + [(p[1] + p[2]) / 2 for p in inner] + [total]; plen = [0] + [p[0] for p in inner] + [0]
        M = len(mids); INF = 1e18
        # dp[l][j]: best cost placing end of line l at boundary j
        dp = [[INF] * M for _ in range(L + 1)]; bk = [[-1] * M for _ in range(L + 1)]; dp[0][0] = 0
        for l in range(1, L + 1):
            for j in range(1, M):
                if l == L and j != M - 1: continue
                if l < L and j == M - 1: continue
                for i in range(j):
                    if dp[l - 1][i] >= INF: continue
                    d = mids[j] - mids[i]; c = dp[l - 1][i] + (d - exp[l - 1]) ** 2 / exp[l - 1] - (plen[j] * 2 if l < L else 0)
                    if c < dp[l][j]: dp[l][j] = c; bk[l][j] = i
        js = [M - 1]
        for l in range(L, 0, -1): js.append(bk[l][js[-1]])
        js = js[::-1]
        cuts = [inner[j - 1] for j in js[1:-1]]
        bounds = [0] + [(p[1] + p[2]) / 2 for p in cuts] + [total]
        for li, (cid, sp, t) in enumerate(b['lines']):
            st, en = bounds[li], bounds[li + 1]; clip = a[int(st * sr):int(en * sr)]
            nz = np.where(np.abs(clip) > thr)[0]
            if len(nz): clip = clip[max(0, nz[0] - int(sr * .08)): nz[-1] + int(sr * .15)]
            dur = len(clip) / sr; sf.write('/tmp/al.wav', clip, sr)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/al.wav', '-af', f'afade=t=in:d=0.015,afade=t=out:st={max(0, dur - .05):.3f}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', '-b:a', '48k', f'{OUT}/{cid}.mp3'], check=True)
            rate = len(words_of(t)) / max(.1, dur)
            QC[cid] = {'ok': bool(1.0 <= rate <= 5.2), 'rate': round(rate, 2), 'dur': round(dur, 2), 'mode': 'silence'}
        return QC
    def quiet(t0, t1):
        i0, i1 = int(t0 * sr), int(t1 * sr)
        if i1 - i0 < win: return (t0 + t1) / 2
        return (i0 + int(np.argmin(env[i0:i1]))) / sr
    span = []
    for li in range(L):
        idx = [i for i in range(len(W)) if own[i] == li]
        span.append((segs[idx[0]][1], segs[idx[-1]][2], len(idx)))
    for li, (cid, sp, t) in enumerate(b['lines']):
        s, e, nw = span[li]
        prev_e = span[li - 1][1] if li else 0
        next_s = span[li + 1][0] if li + 1 < L else total
        st = quiet(max(prev_e, s - .5), s) if s - prev_e > .05 else s
        en = quiet(e, min(next_s, e + .6)) if next_s - e > .05 else e
        st = max(0, st - .03); dur = en - st
        rate = nw / max(.1, e - s)
        gap_before = s - prev_e if li else 1; gap_after = next_s - e if li + 1 < L else 1
        # line boundaries should fall in real pauses; speech rate should be human
        loud = lambda t0, t1: float(np.median(env[int(t0 * sr):max(int(t0 * sr) + 1, int(t1 * sr))]))
        noise = np.percentile(env, 10)
        pause_ok = (gap_before > .12 or li == 0) and (gap_after > .12 or li + 1 == L)
        ok = 0.9 <= rate <= 5.2 and pause_ok
        clip = a[int(st * sr):int(en * sr)]
        sf.write('/tmp/al.wav', clip, sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/al.wav', '-af', f'afade=t=in:d=0.015,afade=t=out:st={max(0, dur - .05):.3f}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', '-b:a', '48k', f'{OUT}/{cid}.mp3'], check=True)
        QC[cid] = {'ok': bool(ok), 'rate': round(rate, 2), 'gb': round(gap_before, 2), 'ga': round(gap_after, 2), 'dur': round(dur, 2)}
    return QC


if __name__ == '__main__':
    qcf = H + '/gem3_qc.json'; QC = json.load(open(qcf)) if os.path.exists(qcf) else {}
    for arg in sys.argv[1:]:
        n, wav = arg.split(':', 1); q = run(int(n), wav); QC.update(q)
        bad = {k: v for k, v in q.items() if not v['ok']}
        print(n, 'ok', len(q) - len(bad), '/', len(q), 'bad:', bad)
    json.dump(QC, open(qcf, 'w'), indent=0)
