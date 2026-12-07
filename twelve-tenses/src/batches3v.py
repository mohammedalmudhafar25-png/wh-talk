# Gemini multi-speaker scenes for L15 v3 (Ms. Sara + Mr. Adam), with per-line director notes.
import json, sys
sys.path.insert(0, '/home/claude/l15')
import data3 as D

NAME = {'A': 'Sara', 'B': 'Adam'}
VOICE = {'A': 'Sulafat', 'B': 'Sadaltager'}
ACC = {'US': 'natural, modern General American accents', 'UK': 'natural, modern Southern British accents'}
INTRO = ('Sara and Adam are two experienced English teachers in their forties, hosting an interactive English lesson for adult learners. '
         'Sara is warm, kind and encouraging; Adam is calm, friendly and a little playful. They sound like real people who enjoy teaching: '
         'genuine smiles, gentle humor, expressive and meaningful intonation, clear articulation at a comfortable, natural pace. '
         'Never flat, never robotic, never like an announcer reading a list.')
LINE = {
 'hub_0': 'big warm welcoming smile, like greeting the class at the door',
 'hub_1': 'friendly and a bit playful, small dramatic pause before "with grammar!" and a soft laugh',
 'hub_2': 'understanding and kind on "can feel like a lot", then leaning in like sharing a secret; stress "When" and "how" clearly',
 'hub_3': 'motivating, clear rhythm on "listen, speak and write", rising energy at the end',
 'fin_0': 'genuinely proud, celebrating',
 'fin_1': 'warm, proud goodbye with a smile',
 'go': 'countdown building energy, excited "go!"', 'tleft': 'friendly urgency', 'tup': 'cheerful and proud',
 'gold': 'amazed and delighted', 'wok0': 'delighted praise', 'wno0': 'kind and encouraging',
}


def direction(k, r):
    if k in LINE: return LINE[k]
    p = k.split('_')[0]
    if p in ('s1', 's2', 's3', 's4', 's5'): return 'welcoming the class to a new part of the lesson, clear, friendly and engaging, guiding like a good teacher'
    if p == 'ai': return 'giving clear, friendly instructions to the class, step by step, encouraging, natural pauses between steps'
    if k[:2] in ('ok',) and k[2:].isdigit(): return "praising a student's correct answer, genuinely pleased, short and warm"
    if k[:2] == 'no' and k[2:].isdigit(): return 'kind and supportive after a wrong answer, never disappointed'
    if p == 'tn': return 'saying the name of a tense clearly, like the title on a card'
    if p == 'tx': return 'a clear, patient teacher explaining to the class: say the tense name, short pause, then explain simply with gentle stress on the key words'
    if k.startswith('er'): return "reading a learner's sentence exactly as written, including its grammar mistake, naturally and confidently; do not correct it"
    if k.startswith('ef'): return 'saying the corrected sentence clearly and naturally, with gentle stress on the corrected verb'
    if k.startswith('mq') or k.startswith('wq') or k.startswith('aq'): return 'asking the class a big, interesting question, curious and engaging, rising intonation where natural'
    if k.startswith('ma'): return 'a sincere personal answer, reflective and honest, natural pauses, like talking to a friend'
    if k.startswith('wm'): return 'telling the start of a fun story, vivid and expressive, natural storytelling rhythm'
    return 'a natural, meaningful example sentence, as if really telling someone something, clear stress on the main verb'


def est(t): return len(t.split()) / 2.5 + 0.8


def build(maxdur=104, only=None):
    clips = D.clips(); B = []
    for acc in ('US', 'UK'):
        cur, dur = [], 0
        for k, (r, t) in clips.items():
            if only and f'{k}_{acc}' not in only: continue
            e = est(t)
            if cur and dur + e > maxdur: B.append((acc, cur)); cur, dur = [], 0
            cur.append((k, r, t)); dur += e
        if cur: B.append((acc, cur))
    out = []
    for n, (acc, lines) in enumerate(B):
        notes = '\n'.join(f'{i + 1}. {NAME[r]}: {direction(k, r)}.' for i, (k, r, t) in enumerate(lines))
        exact = ('Some sentences contain grammar mistakes on purpose: read them exactly as written and never correct them. ' if any(k.startswith('er') for k, _, _ in lines) else '')
        prompt = (f'{INTRO}\nSpeak with {ACC[acc]}.\n'
                  'Perform the numbered script below. Each line is a separate clip: finish each line completely, then leave a clear pause of about one and a half seconds before the next line. '
                  f'Read every word exactly as written; do not add, skip or change words, and never read the line numbers or these notes aloud. {exact}\n'
                  f"Director's notes for each line:\n{notes}\n\nSCRIPT:\n" + '\n'.join(f'{NAME[r]}: {t}' for k, r, t in lines))
        out.append({'n': 400 + n, 'acc': acc, 'voices': {'Sara': VOICE['A'], 'Adam': VOICE['B']},
                    'lines': [[f'{k}_{acc}', NAME[r], t] for k, r, t in lines], 'prompt': prompt})
    return out


if __name__ == '__main__':
    b = build()
    json.dump(b, open('/home/claude/l15/gemini_v3.json', 'w'), ensure_ascii=False)
    print(len(b), 'batches', [(x['n'], x['acc'], len(x['lines']), round(sum(est(l[2]) for l in x['lines']))) for x in b])


def build_single(keys_acc, maxdur=100, start=500):
    """Single-speaker scenes (one voice per request) for models without multi-speaker support."""
    clips = D.clips(); groups = {}
    for ka in keys_acc:
        k, acc = ka.rsplit('_', 1); r, t = clips[k]
        groups.setdefault((acc, r), []).append((k, r, t))
    out = []; n = start
    for (acc, r), items in groups.items():
        cur, dur = [], 0
        for it in items + [None]:
            if it is None or (cur and dur + est(it[2]) > maxdur):
                if cur:
                    who = NAME[r]
                    desc = ('Sara is an experienced English teacher in her forties: warm, kind and encouraging.' if r == 'A' else
                            'Adam is an experienced English teacher in his forties: calm, friendly and a little playful.')
                    notes = '\n'.join(f'{i + 1}. {direction(k, r)}.' for i, (k, _, t) in enumerate(cur))
                    exact = ('Some sentences contain grammar mistakes on purpose: read them exactly as written and never correct them. ' if any(k.startswith('er') for k, _, _ in cur) else '')
                    prompt = (f'{desc} {who} is hosting an interactive English lesson for adult learners: genuine smiles, expressive and meaningful intonation, '
                              f'clear articulation at a comfortable, natural pace. Never flat or robotic.\nSpeak with a {ACC[acc].replace("accents", "accent")}.\n'
                              'Read the numbered lines below. Each line is a separate clip: finish each line completely, then leave a clear pause of about one and a half seconds before the next line. '
                              f'Read every word exactly as written; do not add, skip or change words, and never read the line numbers or these notes aloud. {exact}\n'
                              f"Director's notes for each line:\n{notes}\n\nLINES:\n" + '\n'.join(t for k, _, t in cur))
                    out.append({'n': n, 'acc': acc, 'voice': VOICE[r], 'single': who, 'lines': [[f'{k}_{acc}', who, t] for k, _, t in cur], 'prompt': prompt}); n += 1
                cur, dur = [], 0
            if it is not None: cur.append(it); dur += est(it[2])
    return out
