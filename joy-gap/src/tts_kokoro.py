import os, sys, subprocess, json, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
from data import clips
from kokoro_onnx import Kokoro

M = "/home/claude/models/"
k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
V = {"us": {"art": "af_bella", "M": "af_heart", "B": "am_fenrir", "host": "am_michael"},
     "uk": {"art": "bf_isabella", "M": "bf_emma", "B": "bm_george", "host": "bm_fable"}}
SPEED = {"art": 0.98, "M": 1.04, "B": 1.02, "host": 1.0}
out = "/home/claude/joy/audio"; os.makedirs(out, exist_ok=True)
only = sys.argv[1:]  # optional ids to (re)make
for cid, (role, text) in clips().items():
    if only and cid not in only: continue
    for acc in ("us", "uk"):
        f = f"{out}/{cid}_{acc}.mp3"
        if os.path.exists(f) and not only: continue
        s, sr = k.create(text, voice=V[acc][role], speed=SPEED[role], lang="en-us" if acc == "us" else "en-gb")
        nz = np.where(np.abs(s) > 0.01)[0]
        if len(nz): s = s[max(0, nz[0] - 1200): nz[-1] + 2400]
        s = np.concatenate([np.zeros(int(sr * .05)), s, np.zeros(int(sr * .12))])
        sf.write("/tmp/c.wav", s, sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/c.wav", "-ac", "1", "-ar", "24000", "-b:a", "48k", f], check=True)
    print(cid, flush=True)
print("DONE")
