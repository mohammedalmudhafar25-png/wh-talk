import os, sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/l15')
from data import clips
from kokoro_onnx import Kokoro
M = "/home/claude/models/"
k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
V = {"US": {"A": "af_heart", "B": "am_puck", "C": "af_bella", "D": "am_michael"},
     "UK": {"A": "bf_emma", "B": "bm_george", "C": "bf_isabella", "D": "bm_fable"}}
SP = {"A": 1.02, "B": 1.02, "C": 0.96, "D": 0.96}
out = "/home/claude/l15/audio"; os.makedirs(out, exist_ok=True)
only = sys.argv[1:]
for cid, (role, text) in clips().items():
    if only and cid not in only: continue
    for acc in ("US", "UK"):
        f = f"{out}/{cid}_{acc}.mp3"
        if os.path.exists(f) and not only: continue
        s, sr = k.create(text, voice=V[acc][role], speed=SP[role], lang="en-us" if acc == "US" else "en-gb")
        nz = np.where(np.abs(s) > 0.01)[0]
        if len(nz): s = s[max(0, nz[0] - 1200): nz[-1] + 2400]
        s = np.concatenate([np.zeros(int(sr * .04)), s, np.zeros(int(sr * .1))])
        sf.write("/tmp/c15.wav", s, sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/c15.wav", "-ac", "1", "-ar", "24000", "-b:a", "40k", f], check=True)
    print(cid, flush=True)
print("DONE")
