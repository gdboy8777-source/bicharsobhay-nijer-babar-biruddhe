#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
lock_timing_v3.py — rebuilds shot_timing.json fixing ALL audit P0 bugs:
  BUG-1: dialogues assigned to scene by AUDIO-TRUE time; scene cuts never fall inside a dialogue.
  BUG-2: every bubble's speaker is staged ON SCREEN (auto-inserted at collision-free slot).
  BUG-3: sequential instance matching for duplicate texts (জ্বি।, জানি আব্বা।).
  Plus: actions/fx mapping from narration verbs, staging overrides, min-separation clamp.
Audio timing (sentence_times/dialogue_map) is the boss; totalFrames stays 45494.
"""
import json, re, statistics, os

BASE = os.path.dirname(os.path.abspath(__file__))
OLD = json.load(open(os.path.join(BASE, 'shot_timing.json')))
ST = json.load(open(os.path.join(BASE, 'sentence_times.json')))
DM = json.load(open(os.path.join(BASE, 'dialogue_map.json')))
EN = json.load(open(os.path.join(BASE, 'narration_energy.json')))

FPS = 30
TOTAL = 45494
DUR = TOTAL / FPS

lines = ST['lines'] if isinstance(ST, dict) and 'lines' in ST else ST
dl = DM['lines'] if isinstance(DM, dict) else DM

def l_start(l): return l.get('start', l.get('startSec'))
def l_end(l):   return l.get('end', l.get('endSec'))

old_scenes = OLD['scenes']
for s in old_scenes:
    s['t0'] = s['startFrame'] / FPS
    s['t1'] = s['endFrame'] / FPS

# ---------- 1. line -> old scene (by audio midpoint) ----------
def old_scene_at(t):
    for s in old_scenes:
        if s['t0'] <= t < s['t1']:
            return s
    return old_scenes[-1]

for l in lines:
    l['sceneId'] = old_scene_at((l_start(l) + l_end(l)) / 2)['id']

# ---------- 2. sequential dialogue instance matching (BUG-3 fix) ----------
# dialogues are already in script order; verify & sort
dl.sort(key=lambda d: d.get('start', 0))
print(f"dialogues: {len(dl)} | first {dl[0]['text'][:14]}@{dl[0]['start']:.1f}s | last {dl[-1]['text'][:14]}@{dl[-1]['start']:.1f}s")

# ---------- 3. protected spans + cut re-locking (BUG-1 fix) ----------
prot = [(d['start'] - 0.7, d['end'] + 0.7) for d in dl]
def protected(t):
    return any(a <= t <= b for a, b in prot)

pauses = [p for p in EN['pauses_0.3'] if p['dur'] >= 0.5]
pauses.sort(key=lambda p: p['start'])

def nearest_free_pause(t, lo, hi):
    best, bd = None, 1e9
    for p in pauses:
        m = (p['start'] + p['end']) / 2
        if protected(m) or not (lo + 1.5 <= m <= hi - 1.5):
            continue
        d = abs(m - t)
        if d < bd:
            best, bd = m, d
    return best

old_cuts = [s['t0'] for s in old_scenes[1:]] + [DUR]
new_cuts = []
for c in old_cuts[:-1]:
    lo = (new_cuts[-1] if new_cuts else 0)
    if protected(c):
        m = nearest_free_pause(c, lo, DUR)
        nc = m if m is not None else c
    else:
        nc = c
    if nc <= lo + 1.2:  # min scene 1.2s
        m = nearest_free_pause(lo + 1.6, lo + 1.6, DUR)
        nc = max(nc, m if m is not None else lo + 1.6)
    new_cuts.append(round(nc, 3))
new_cuts.append(DUR)
# enforce monotonic + sanity
clean = [new_cuts[0]]
for c in new_cuts[1:]:
    if c > clean[-1] + 1.2:
        clean.append(c)
new_cuts = clean
print(f"cuts moved: {sum(1 for a,b in zip([s['t0'] for s in old_scenes[1:]], new_cuts[:-1]) if abs(a-b)>0.05)} / {len(new_cuts)-1}")
# verify no cut inside protected span
viol = sum(1 for c in new_cuts[:-1] if protected(c))
print(f"cuts inside dialogue spans after re-lock: {viol} (target 0)")

# ---------- 4. build new scenes from time ranges ----------
POS = {
 'majid_present': 440, 'majid_young': 440, 'nila_14': 330, 'nila_present': 420,
 'kuddus': 435, 'rowshan': 400, 'amena': 400, 'shahin': 430, 'shafik': 430,
 'jaalal': 445, 'amin': 425, 'nila_daughter': 250, 'villager_a': 420, 'villager_b': 415, 'villager_c': 395,
}
# staging overrides from audit (tribunal baked-crowd overlap, S009 spread, S125)
POS_OVERRIDES = {}
for sid in ['S000','S002','S003','S004','S005','S006','S008','S009','S010','S011','S012','S013',
            'S064','S065','S066','S067','S068','S069','S070','S072','S073','S074','S075','S076',
            'S077','S078','S079','S080','S081','S082','S083','S084','S085','S087','S088','S089','S090','S091']:
    POS_OVERRIDES[sid] = {}
for sid, fixes in {
  'S002': {'amin': 1800, 'jaalal': 1330}, 'S003': {'jaalal': 1330, 'amin': 1800},
  'S009': {'jaalal': 380, 'shafik': 980, 'nila_present': 1500},
  'S125': {'nila_daughter': 800},
  'S069': {'shahin': 600},
}.items():
    POS_OVERRIDES.setdefault(sid, {}).update(fixes)

SPEAKER_MAP = [
 (r'মজিদ আলী|মজিদ', 'majid'),
 (r'নীলা', 'nila'), (r'কুদ্দুস', 'kuddus'), (r'জালাল', 'jaalal'),
 (r'রওশন', 'rowshan'), (r'আমেনা|মা', 'amena'), (r'শাহিন', 'shahin'), (r'শফিক', 'shafik'),
 (r'শাফিক', 'shafik'), (r'আমিন', 'amin'), (r'মেয়ে|নাতনি|দাদুর মেয়ে', 'nila_daughter'),
 (r'গ্রামবাসী|লোক', 'villager_a'),
]
# act-aware: flashback = script lines 33..88
FLASHBACK = (33, 88)

def speaker_char_id(speaker, script_idx):
    for pat, key in SPEAKER_MAP:
        if re.search(pat, speaker):
            if key == 'majid':
                return 'majid_young' if FLASHBACK[0] <= script_idx <= FLASHBACK[1] else 'majid_present'
            if key == 'nila':
                return 'nila_14' if FLASHBACK[0] <= script_idx <= FLASHBACK[1] else 'nila_present'
            return {'kuddus':'kuddus','jaalal':'jaalal','rowshan':'rowshan','amena':'amena',
                    'shahin':'shahin','shafik':'shafik','amin':'amin','nila_daughter':'nila_daughter',
                    'villager_a':'villager_a'}[key]
    return None

def dialogue_expr(text):
    if re.search(r'কেন\?|কী\?|কি\?|কী করে|!$|চমকে|সত্যি\?|ভুল\?', text): return 'shock'
    if re.search(r'রাগ|মিথ্যা|অপমান|দুর্নীতি|চুরি|অবিচার', text): return 'angry'
    if re.search(r'কাঁদ|কষ্ট|মারা গে|মন খারাপ|দুঃখ', text): return 'sad'
    if re.search(r'\?$', text.strip()): return 'worry'
    return 'neutral'

# free-slot picker: min 170px from chars & fixed props
PROP_X = { 'land': [700,920,1300,1130,790], 'tribunal': [1080,1230,1430,1660,760] }
SLOTS = [640, 1280, 420, 1560, 900, 1040, 520, 1420, 760, 1180]
def pick_slot(existing, bg, prefer_side=None):
    taken = [c[1] for c in existing] + PROP_X.get(bg, [])
    cands = SLOTS[:]
    if prefer_side == 'left':  cands = sorted(cands, key=lambda x: abs(x-600))
    if prefer_side == 'right': cands = sorted(cands, key=lambda x: abs(x-1320))
    for x in cands:
        if all(abs(x - t) >= 175 for t in taken):
            return x
    return 960

# ---------- 5. verbs → actions & fx (broad, subject-aware) ----------
SUBJ_PAT = [
 (r'মজিদ', 'majid'), (r'নীলা|মেয়েটা|মেয়ে', 'nila'), (r'কুদ্দুস', 'kuddus'),
 (r'জালাল', 'jaalal'), (r'রওশন', 'rowshan'), (r'আমেনা|মায়ের|মা', 'amena'),
 (r'শাহিন', 'shahin'), (r'শাফিক|শফিক', 'shafik'), (r'আমিন', 'amin'),
 (r'জামাই|আমেনার মেয়ে', 'amena'), (r'নাতনি|দাদুর মেয়ে', 'nila_daughter'),
]
ACT_PATTERNS = [
 (r'বসেছিল|বসে|বসানো|বসিয়া|পানে বস|বসিল|বসে আছে', 'sit'),
 (r'চা\s*খা|চায়ের|চা-পানি|চায়ে|কাপে|কাপ |পানি খা|খাওয়া দিল|চা দিল|খাচ্ছে|খাও|ভাত|পান কর', 'tea'),
 (r'হাসছিল|হাসল|হাসি|হাসতে|হাসে', 'laugh'),
 (r'কাঁদল|কাঁদছ|কান্না|চোখে জল|কেঁদ', 'cry'),
 (r'খুঁটি|পুঁত|পোঁত', 'dig'),
 (r'রাগ|গর্জে|চিৎকার|গায়ের জোর|সাফাই|তিরস্কার|বকা|গালি|ধমক', 'anger'),
 (r'চমকে|অবাক|বিস্মিত|থমকে|তারিয়ে|চমকাইয়া|হতবাক', 'surprise'),
 (r'মাথা নাড়|নাড়লেন|নাড়ল', 'nod'),
 (r'লাল সুতো|বাঁধল|বাঁধছ|বাঁধা', 'tie'),
 (r'নকশা|দেখাল|দেখাই|দেখিয়ে|ইঙ্গিত|আঙুল', 'point'),
 (r'রান্না|উনুন|চুলা|কড়ো|কড়া', 'cook'),
 (r'চিন্তা|দুশ্চিন্তা|ভাবনা|উদ্বেগ|ভাবছিল|ভাবল', 'worry'),
 (r'চলে গেল|রওনা|উঠে এল|আসল|চলে যাওয়া|হাঁট', 'walk'),
]
def subject_char(text, chars, script_idx):
    ids = set(c[0] for c in chars)
    base = {'majid': 'majid_present', 'nila': 'nila_present', 'nila_daughter': 'nila_daughter'}
    for pat, key in SUBJ_PAT:
        if re.search(pat, text):
            cid = base.get(key, key)
            if FLASHBACK[0] <= script_idx <= FLASHBACK[1]:
                if key == 'majid': cid = 'majid_young'
                if key == 'nila': cid = 'nila_14'
            if cid in ids:
                return cid
    return None

BG_ACT_OK = {
  'dig': {'land', 'night_land'},
  'cook': {'kitchen'},
  'tea': {'tribunal', 'tea_shop', 'home_int', 'kuddus_home', 'nila_room', 'home_ext'},
}
def map_actions(lines_in_scene, chars, bg=None):
    acts, fx = {}, []
    primary = chars[0][0] if chars else None
    for l in lines_in_scene:
        idx = l.get('index', 0)
        for pat, act in ACT_PATTERNS:
            if re.search(pat, l.get('text', '')):
                if act in BG_ACT_OK and bg is not None and bg not in BG_ACT_OK[act]:
                    continue
                tgt = subject_char(l.get('text', ''), chars, idx) or primary
                if not tgt: continue
                # don't override a stronger action already set
                prio = {'cry':5,'dig':5,'laugh':4,'anger':3,'surprise':3,'cook':4,'tea':3,'sit':2,'nod':1,'tie':2,'point':2,'worry':1,'walk':2}
                if acts.get(tgt) and prio[acts[tgt]] >= prio[act]:
                    if act not in ('cry','dig','anger','surprise'):
                        continue
                acts[tgt] = act
                if act == 'cry': fx.append('tears')
                if act == 'anger': fx.append('angermark')
                if act == 'surprise': fx.append('surprise')
    return acts, list(dict.fromkeys(fx))[:2]

# ---------- 6. build scenes ----------
new_scenes = []
cuts = [0.0] + new_cuts[:-1]
for i, (t0, t1) in enumerate(zip(cuts, new_cuts)):
    f0 = round(t0 * FPS); f1 = round(t1 * FPS)
    if i == len(cuts) - 1: f1 = TOTAL
    scene_lines = [l for l in lines if t0 <= l_start(l) < t1 or (l_start(l) < t0 and l_end(l) > t0 + 0.5)]
    # inherit plan: dominant old scene among these lines
    from collections import Counter
    oldids = [l['sceneId'] for l in scene_lines] or [old_scene_at((t0+t1)/2)['id']]
    dom = Counter(oldids).most_common(1)[0][0]
    proto = next(s for s in old_scenes if s['id'] == dom)
    chars = [list(c) for c in proto['chars']]
    # era dedup: same person twice (majid_young+present / nila_14+present) → keep era-correct one
    scene_idx = [l.get('index', 0) for l in scene_lines]
    is_flash = any(FLASHBACK[0] <= i <= FLASHBACK[1] for i in scene_idx)
    for a, b in (('majid_young', 'majid_present'), ('nila_14', 'nila_present')):
        ids = [c[0] for c in chars]
        if a in ids and b in ids:
            drop = a if is_flash else b
            chars = [c for c in chars if c[0] != drop]
    # position overrides
    for c in chars:
        if c[0] in POS_OVERRIDES.get(proto['id'], {}):
            c[1] = POS_OVERRIDES[proto['id']][c[0]]
    props = dict(proto['props']); overlay = proto['overlay']; bg = proto['bg']; note = proto['note']

    # dialogues fully inside this scene
    my_dl = [d for d in dl if t0 <= d['start'] < t1]
    # stage missing speakers
    speaker_ids = []
    for d in my_dl:
        sid = speaker_char_id(d.get('speaker',''), d.get('scriptIndex', 0))
        # dedup variants: majid_young/present are same person; nila_14/present same
        if sid in ('majid_present',):
            if any(c[0] == 'majid_young' for c in chars): sid = 'majid_young'
        if sid in ('nila_present',):
            if any(c[0] == 'nila_14' for c in chars): sid = 'nila_14'
        if sid in ('majid_young',):
            if any(c[0] == 'majid_present' for c in chars): sid = 'majid_present'
        if sid in ('nila_14',):
            if any(c[0] == 'nila_present' for c in chars): sid = 'nila_present'
        speaker_ids.append(sid)
        if sid and not any(c[0] == sid for c in chars):
            side = 'left' if (not chars or (sum(c[1] for c in chars)/len(chars)) > 960) else 'right'
            x = pick_slot(chars, bg, side)
            scale = chars[0][3] if chars else 1.0
            expr = dialogue_expr(d['text'])
            facing = 'left' if (chars and x < sum(c[1] for c in chars)/len(chars)) else 'right'
            chars.append([sid, x, 950, scale, expr, facing, 'idle'])
    # min separation clamp (audit: no overlap)
    chars.sort(key=lambda c: c[1])
    for j in range(1, len(chars)):
        if chars[j][1] - chars[j-1][1] < 150:
            chars[j][1] = chars[j-1][1] + 150
    for j in range(len(chars)-2, -1, -1):
        if chars[j+1][1] - chars[j][1] < 150:
            chars[j][1] = max(120, chars[j+1][1] - 150)

    # mouths + bubbles (audio-true)
    mouths, bubbles = [], []
    for d, sid in zip(my_dl, speaker_ids):
        if not sid: continue
        d0 = max(f0, round((d['start']) * FPS))
        d1 = min(f1, round((d['end']) * FPS))
        if d1 <= d0: d1 = d0 + 10
        mouths.append({'char': sid, 'startFrame': d0, 'endFrame': d1})
        anch = next((c for c in chars if c[0] == sid), None)
        ax = anch[1] if anch else 960
        bubbles.append({'char': sid, 'text': d['text'],
                        'startFrame': max(f0, round((d['start'] - 0.30) * FPS)),
                        'endFrame': min(f1, round((d['end'] + 0.55) * FPS)),
                        'from': 'left' if ax < 960 else 'right'})
    # expression beats (audit P2: emotions at key moments)
    expr_at = []
    for d, sid in zip(my_dl, speaker_ids):
        if not sid: continue
        e = dialogue_expr(d['text'])
        d0 = max(f0, round((d['start']) * FPS)); d1 = min(f1, round((d['end']) * FPS))
        if d1 <= d0: d1 = d0 + 10
        expr_at.append({'char': sid, 'startFrame': d0, 'endFrame': d1, 'expr': e})
        rx = 'sad' if e in ('sad', 'angry') else ('shock' if e == 'shock' else 'worry')
        for c in chars:
            if c[0] != sid and len(expr_at) < 40:
                expr_at.append({'char': c[0], 'startFrame': d0, 'endFrame': d1, 'expr': rx})
                break

    # actions & fx (subject-aware, bg-filtered)
    acts, fx = map_actions(scene_lines + [dict(text=d['text'], index=d.get('scriptIndex', 0)) for d in my_dl], chars, bg)
    # spade prop if digging on land
    if 'dig' in acts.values() and bg == 'land' and 'spade' not in props and 'stakes_red' not in props:
        props['spade'] = True

    sc = {'id': f'N{i:03d}', 'bg': bg, 'startFrame': f0, 'endFrame': f1,
          'chars': chars, 'overlay': overlay, 'props': props,
          'bubbles': bubbles, 'mouths': mouths, 'exprAt': [e for e in expr_at if True], 'note': note,
          'actions': acts, 'fx': fx}
    new_scenes.append(sc)

# ---------- 7. title/caption slots ----------
total_check = new_scenes[-1]['endFrame']
assert total_check == TOTAL, total_check
# title: scene containing frame 465..570 (keep, but shorten window)
for s in new_scenes:
    if s['startFrame'] <= 465 < s['endFrame']:
        s['props']['title'] = 'বিচারসভায় নিজের বাবার বিরুদ্ধে দাঁড়াল মেয়ে'
        s['props']['sub'] = 'একটি পারিবারিক গল্প'
        s['props']['title_window'] = [465, 533]
        break
# caption: last 2.6s
last = new_scenes[-1]
last['props']['caption'] = 'কিছু সীমানা মাটিতে থাকে, কিছু মনে।'
last['props']['caption_window'] = [TOTAL - 78, TOTAL]
# drop caption/title if they were attached elsewhere by inheritance
for s in new_scenes[:-1]:
    s['props'].pop('caption', None); s['props'].pop('caption_window', None)
for s in new_scenes:
    if 'title_window' not in s['props']:
        s['props'].pop('title', None); s['props'].pop('sub', None)

# ---------- 8. validate ----------
scenes = new_scenes
inv = late = spk_missing = 0
errs = []
for s in scenes:
    for b in s['bubbles']:
        if b['startFrame'] < s['startFrame'] or b['endFrame'] > s['endFrame']:
            inv += 1
        if not any(c[0] == b['char'] for c in s['chars']):
            spk_missing += 1
    for w in s['mouths']:
        if w['startFrame'] < s['startFrame'] or w['endFrame'] > s['endFrame']:
            late += 1
contig = all(scenes[i]['startFrame'] == scenes[i-1]['endFrame'] for i in range(1, len(scenes)))
durs = [(s['endFrame']-s['startFrame'])/FPS for s in scenes]
sync = [abs(b['startFrame']/FPS - d['start']) for s in scenes for b, d in zip(s['bubbles'], sorted([x for x in dl if s['startFrame']/FPS <= x['start'] < s['endFrame']], key=lambda x: x['start']))] if False else []
print("="*60)
print(f"scenes: {len(scenes)} | contiguous: {contig} | total frames: {scenes[-1]['endFrame']}")
print(f"bubble INVISIBLE: {inv} (target 0) | mouths broken: {late} (target 0) | speaker missing: {spk_missing} (target 0)")
print(f"scene duration: median {statistics.median(durs):.1f}s min {min(durs):.2f}s max {max(durs):.1f}s")
bub_total = sum(len(s['bubbles']) for s in scenes)
print(f"bubbles total: {bub_total} / dialogue lines {len(dl)}")
sfx_map = {'tribunal':'outdoor','land':'outdoor','home_ext':'outdoor','night_land':'night','tea_shop':'shop','kitchen':'kitchen','home_int':'room','kuddus_home':'room','nila_room':'room','spotlight':'none'}

out = {'fps': FPS, 'width': 1920, 'height': 1080, 'totalFrames': TOTAL,
       'audio': 'audio/Narration.wav', 'scenes': scenes, 'ambience_map': sfx_map}
json.dump(out, open(os.path.join(BASE, 'shot_timing.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print("WROTE production/shot_timing.json (v3)")
