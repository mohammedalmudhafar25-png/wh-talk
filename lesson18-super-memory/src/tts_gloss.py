import os, sys, re, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/sm/build'); from gloss import G
from kokoro_onnx import Kokoro
M = "/home/claude/models/"; k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
V = {"US": ("af_heart", "en-us"), "UK": ("bf_emma", "en-gb")}
out = "/home/claude/sm/audio"; os.makedirs(out, exist_ok=True)
for key, (forms, pos, d) in G.items():
    slug = 'g_' + re.sub(r'[^a-z0-9]+', '_', key.lower()).strip('_')
    spoken = key.replace('24/7', 'twenty-four seven')
    dd = d.replace('e.g.', 'for example')
    for acc, (voice, lang) in V.items():
        f = f"{out}/{slug}_{acc}.mp3"
        if os.path.exists(f): continue
        s, sr = k.create(f"{spoken}. {dd[0].upper() + dd[1:]}.", voice=voice, speed=0.92, lang=lang)
        nz = np.where(np.abs(s) > 0.01)[0]
        if len(nz): s = s[max(0, nz[0] - 1200):nz[-1] + 2400]
        s = np.concatenate([np.zeros(int(sr * .05)), s, np.zeros(int(sr * .1))])
        sf.write("/tmp/gg.wav", s, sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/gg.wav", "-ac", "1", "-ar", "24000", "-b:a", "40k", f], check=True)
    print(key, flush=True)
print("DONE")
