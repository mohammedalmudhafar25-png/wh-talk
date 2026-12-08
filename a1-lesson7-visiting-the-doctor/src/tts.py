import os, sys, subprocess, numpy as np
sys.path.insert(0, '/home/claude/l7b'); from data import clips
from kokoro_onnx import Kokoro
V = {"US": {"A": ("af_heart", 1.02), "B": ("am_michael", .95), "X": ("am_puck", 1.0), "O": ("am_fenrir", .95)},
     "UK": {"A": ("bf_emma", 1.0), "B": ("bm_george", .95), "X": ("bm_fable", 1.0), "O": ("bm_lewis", .95)}}
k = None; out = '/home/claude/l7b/audio'; made = 0
for cid, (role, text) in clips().items():
    for acc in ("US", "UK"):
        f = f"{out}/{cid}_{acc}.mp3"
        if os.path.exists(f): continue
        if k is None: k = Kokoro('/home/claude/models/kokoro.onnx', '/home/claude/models/voices.bin')
        v, sp = V[acc][role]
        s, sr = k.create(text, voice=v, speed=sp, lang="en-us" if acc == "US" else "en-gb")
        nz = np.where(np.abs(s) > 0.01)[0]
        if len(nz): s = s[max(0, nz[0] - 1200): nz[-1] + 2400]
        s = np.concatenate([np.zeros(int(sr * .04)), s, np.zeros(int(sr * .1))])
        pcm = (np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes()
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ac', '1', '-ar', '24000', '-b:a', '40k', f], input=pcm, check=True); made += 1
        if made % 50 == 0: print('made', made, flush=True)
print('DONE made', made, flush=True)
