import os, sys, json, base64, subprocess, numpy as np
sys.path.insert(0, '/home/claude/lvltest'); from data import clips
from kokoro_onnx import Kokoro
OLDR = json.load(open('/home/claude/l6/tts_list.json')); OLD = {a: json.load(open(f'/home/claude/l6/tts/{a}.json')) for a in ('us', 'uk')}
V = {"US": {"A": ("af_heart", 1.02), "B": ("am_michael", .95)}, "UK": {"A": ("bf_emma", 1.0), "B": ("bm_george", .95)}}
k = None; out = '/home/claude/lvltest/audio'; reused = made = 0
for cid, (role, text) in clips().items():
    for acc in ("US", "UK"):
        f = f"{out}/{cid}_{acc}.mp3"
        if os.path.exists(f): continue
        old = OLDR.get(text)
        if old and {'i': 'A', 'm': 'B'}[old] == role and text in OLD[acc.lower()]:
            open(f, 'wb').write(base64.b64decode(OLD[acc.lower()][text])); reused += 1; continue
        if k is None: k = Kokoro('/home/claude/models/kokoro.onnx', '/home/claude/models/voices.bin')
        v, sp = V[acc][role]
        s, sr = k.create(text, voice=v, speed=sp, lang="en-us" if acc == "US" else "en-gb")
        nz = np.where(np.abs(s) > 0.01)[0]
        if len(nz): s = s[max(0, nz[0] - 1200): nz[-1] + 2400]
        s = np.concatenate([np.zeros(int(sr * .04)), s, np.zeros(int(sr * .1))])
        pcm = (np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes()
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ac', '1', '-ar', '24000', '-b:a', '40k', f], input=pcm, check=True); made += 1
        if made % 20 == 0: print('made', made, flush=True)
print('DONE reused', reused, 'made', made, flush=True)
