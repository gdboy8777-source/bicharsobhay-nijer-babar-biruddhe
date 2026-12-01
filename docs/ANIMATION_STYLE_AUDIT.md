# 🎬 Animation Style Audit + Art Bible
## Code-based 2D replication এর জন্য — Remotion Blueprint

> **Source:** Google Drive folder `Reference animation video`
> **Files audited:** ২টি animation video + ২টি SRT (Bengali)
> **Audit date:** 2026-12-01
> **Purpose:** এই style পুরোটা ingest/audit করা হয়েছে যাতে তুমি Remotion-এ (pure code, SVG/CSS) একে replicate করতে পারো।

---

## 0. TL;DR — স্টাইল এক নজরে

এটা **"Flat Vector Bengali Story-Animation"** — Facebook/YouTube-ভাইরাল গল্প-এনিমেশনের স্কুল (creator: **@Bulbul Islam**)। মূল বৈশিষ্ট্য:

| ধরন | বিবরণ |
|---|---|
| **Look** | Flat 2D vector, warm muted earth-palette, পাতলা dark outlines |
| **Characters** | বড় egg-shaped head, ছোট শরীর, almond-eyes, stick-legs, কোনো finger নেই |
| **Editing** | **শুধু hard cut** (১-ফ্রেম), কোনো fade/wipe/slide নেই — কখনো না |
| **Motion** | Long static holds (৫-৭s প্রায় স্থির) + মাঝে মাঝে ~১s-এর eased entrance burst |
| **Camera** | সম্পূর্ণ locked-off (কোনো pan/zoom নেই) |
| **Dialogue** | Voice-over narration + মাঝে মাঝে white speech-bubble (burned-in subtitle নেই) |
| **Structure** | Cold-open hook (০-৭s) → Main title card (~৯-১০s) → story → মাঝে chapter card → শেষে moral caption card |
| **Format** | 1280×720, 30fps, AV1, ~400kbps |

---

## 1. Source Inventory & Technical Specs

### ১.১ ফাইল তালিকা

| # | ফাইল | গল্প | Duration | Size | ID |
|---|---|---|---|---|---|
| V1 | `_তোর পোলা যখন তোর কপাল ফাটাইবো...আব্বার গায়ে হাত (পুরা গল্প).mp4` | **"আব্বার গায়ে হাত"** (শেষ পর্ব) | 14:07.25 | 36.9 MB | `1UbyLEd4M...` |
| S1 | `...bn-orig.srt` (V1-এর সাথে) | সেই গল্পের transcript | span 846.3s | 36.6 KB | `1alu53XiQR...` |
| V2 | `পালক আনলে নিজের বাচ্চা হয়...পালক মাইয়া (পুরা গল্প).mp4` | **"পালক মাইয়া"** (শেষ পর্ব) | 18:15.17 | 54.2 MB | `1_6tX10OV...` |
| S2 | `...bn-orig.srt` (V2-এর সাথে) | সেই গল্পের transcript | span 1095.3s | 47.2 KB | `1C6bREUpfB...` |

> SRT↔Video pairing duration-এর দিয়ে verify করা হয়েছে এবং প্রথম cue-এর text ও video-র opening title-card-এর সাথে exact match।

### ১.২ Encoder specs (দুটো video একই)

```
Container : MP4, AV1 (libdav1d, Main profile)
Resolution: 1280×720 (16:9), SAR/DAR 1:1
FPS       : 30 (constant)
Video     : ~239–284 kb/s  (overall bitrate 369–415 kb/s)
Audio     : Opus 48 kHz stereo, ~122 kb/s
Color     : yuv420p, smpte170m/bt709
```

### ১.৩ SRT / Narration statistics (measured)

| Metric | V1 (আব্বার গায়ে হাত) | V2 (পালক মাইয়া) |
|---|---|---|
| Cues | 282 | 366 |
| Total words | 1,822 | 2,380 |
| Avg cue duration | **5.95 s** | **5.95 s** |
| Avg words/cue | **6.5** (max 9–10) | **6.5** |
| Speaking rate | **~129 WPM** | **~131 WPM** |
| Cue overlap | ২৮০/২৮১ gap negative (rolling ~৩s overlap) | ৩৬৪/৩৬৫ same |
| Markers | `[মিউজিক]` inline (music cues) | same |

**মানে:** SRT-গুলো auto-generated rolling transcript — burned-in subtitle নয় (ভিডিওতে কোনো bottom subtitle নেই)। Upload/caption আর dubbing-এর জন্য আলাদা রাখা।

---

## 2. Audit Methodology (evidence base)

- **Frame extraction:** static ffmpeg 7.0.2 (AV1 decode), fast+slow seek cross-verified (deterministic, hamming≈0)
- **Scene/cut detection:** `select='gt(scene,0.2)'` → V1: **৯৭** cut, V2: **৮৯** cut + per-frame mean-abs-diff profiling (15/30 fps) to distinguish real hard-cuts from motion events
- **Motion profiling:** 40s spans-এ frame-diff distribution (median/p90/longest-static-run)
- **Color audit:** PIL median-cut quantization + targeted region sampling (title/bubble/skin/outline/wall) → hex tables
- **Visual inspection:** ৭টি contact sheet (১৫s interval), labeled key-frame grids, full-res detail crops — browser-এ verified
- **SRT parse:** Python, full timing/overlap/WPM analysis

> ⚠️ যেকোনো দাবি-এর জন্য নিচে **confidence** দেওয়া আছে (§7)। যা browser/full-res frame-এ verify হয়েছে = ✅, contact sheet থেকে = ◐।

---

## 3. Art Style — Visual DNA

### ৩.১ Character Construction System ✅

```
Proportions (medium shot, frame এর উচ্চতার হিসাবে):
├── Head        : egg/oval, প্রস্থের চেয়ে উচ্চতা ~1.25×, মোট উচ্চতার ~35–40%
├── Neck        : নেই — head সরাসরি torso-এর উপরে
├── Torso       : simple rounded-rectangle / trapezoid, উচ্চতা ~30%
├── Arms        : thin tubes অথবা পুরোপুরি লুকানো (সামনের pose-এ বন্ধুক-হাত)
├── Hands       : ছোট rounded stub — আঙুল নেই, কখনো না
├── Legs        : ২টি পাতলা stick (দুই লাইন), উচ্চতা ~25%
└── Feet        : ছোট dark oval / জুতো shape
```

**Line work:** uniform stroke **~3–4 px @720p**, warm dark brown **`#3A2A1E`–`#402010`** (কখনো pure black না), round caps/joins, সব shape-এ এক ওজনের outline। কোনো gradient/shading নেই — শুধু flat fill।

**Head/hair variants:**

| Variant | বৈশিষ্ট্য |
|---|---|
| বাচ্চা/তরুণ ছেলে | black ball-curly hair (গোলো গোলো curl cluster) |
| তরুণ মেয়ে | center-part চুল + **ball-segment চুলচেরা (braid)** — গোল কালো বলের সারি |
| নারী (বড়) | রঙিন scarf/hijab flat shape (মাথা ঘিরে ফেস ফ্রেম করে), কখনো চুল দৃশ্যমান |
| বৃদ্ধ পুরুষ | সাদা side-hair + বড় white beard shape, বল্ড টপ, কপালে ২–৩ রেখা wrinkle |
| বৃদ্নী নারী | সাদা/ধূসর bun + সাদা scarf |

**Skin tones (sampled):** lit **`#EDD5B0`** / mid **`#D0B090`** / shadow **`#C0B080`**
**Blush:** কিছু নারী-চরিত্রে গালে pink oval **`#E8A0A0`** (opacity ~60%)

### ৩.২ Face System — Eyes/Brows/Mouth ✅

| Part | ভ্যারিয়েন্ট |
|---|---|
| **Eyes** | প্রধান: almond outline + white sclera + black pupil (+ upper-lid line)। ছোট dot-eye ও আছে (কিছু চরিত্র)। সাইড-গ্লান্স = pupil এক পাশে। বৃদ্ধদের জন্য round **চশমা** (black circle + bridge) |
| **Brows** | পাতলা arc line — ভাব বোঝায় কোণ: **রাগ** = inner-end নিচে ( steep \ / ), **দুঃখ** = inner-end উপরে ( /‾\ ), neutral = সমতল |
| **Mouth** | neutral = ছোট curve line; বলা চলছে = filled dark oval (খোলা); frown = downward arc; বিস্ময় = বড় circle |
| **Extra** | কপালে wrinkle lines (বৃদ্ধ), cheek blush, nose = খুব ছোট line বা অনুপস্থিত |

**Expression is pose-to-pose** — প্রতি কথায় ১টা mouth-state swap, continuous lip-sync নেই।

### ৩.৩ Background & Set Design ✅◐

**Scene inventory (দুই video-তে যা যা দেখা গেছে):**

- **গ্রাম exterior:** peach/tan ঘর + **maroon দোতলা দরজা** + barred windows + grey roof-fascia (striped) + **তাট-ঘর (straw diagonal texture)** + haystack + কলা/পাম গাছ + গোল green bush + clothesline + মাটির মেঝে
- **রাতের গ্রাম:** dark overlay + জানালার হলুদ glow + railway signal + train cars
- **বিদ্যালয়/দোকান:** pastel grid-tile দেয়াল (shop counter), রঙিন বই shelf
- **ক্লিনিক/হাসপাতাল:** pale sage-green দেয়াল, সাদা notice + red-cross sticker, wooden bed, সারি bench-এ মানুষ
- **রান্নাঘর (গ্রাম):** brown cross-hatch দেয়াল, কাঠের shelf-এ রঙিন tin-jar, hanging lantern (warm glow), clay stove + হাঁড়ি
- **ঘরের ভেতর (urban):** sage/teal **vertical-stripe wallpaper** + brown wainscot, কাঠের টেবিল
- **Masjid:** green carpet rows + সবুজ arched windows
- **Emotional insert:** প্রায় কালো background + **circular radial spotlight** + একা চরিত্র (close-mid)
- **Prop inserts:** খাতা/চিঠি/certificate (সাদা কাগজ + কালো text + লাল seal), calendar, wall clock, ডিম/plate বাদামী surface-এ

**Depth model:** ২–৩ flat layer (back wall → main wall → floor), সামনের দিকে frontal view, কোনো perspective vanishing-point নেই। মেঝের উপরের অংশে হালকা **diamond cross-hatch texture** (গ্রাম ঘরে)।

### ৩.৪ Lighting & Atmosphere ✅

| Mode | কীভাবে |
|---|---|
| **Day** | সমান flat light, হালকা corner-vignette (radial darkening ~20–30%) |
| **Night** | গাঢ় brown/black overlay (60–80%) + **warm radial glow** (`#F0C060`-ish) lantern/window থেকে + কঠিন vignette |
| **Rain** | রাতের গ্রামের উপর তির্যক হালকা streak lines; কখনো ধূসসল grey rain scene |
| **Emotional** | প্রায় কালো frame + বড় circular spotlight (soft edge) চরিত্রের চারপাশে |

### ৩.৫ Color Palette (measured hex) ✅

**Core neutrals & environment:**

| Role | Hex |
|---|---|
| Outline (সব জায়গায়) | `#3A2A1E` – `#402010` |
| Skin (lit/shadow) | `#EDD5B0` / `#D0B090` / `#C0B080` |
| Hair (কালো) | `#1A1512` – `#2B2119` |
| Elderly hair/beard | `#E8E4DC` |
| Wall (warm tan) | `#D0C090`, `#B0A080`, `#807050` |
| Wall (sage/teal stripe) | `#80A090`, `#709080`, `#608070` |
| Ground / মাটি | `#C9B48A`, `#B6986F` |
| House wall (exterior) | `#F0D8A8` (peach-cream) |
| Door (maroon) | `#7A2E28` |
| Foliage green | `#477C4A`, `#2E5A3A` |
| Night base | `#1A1520` – `#201010` |
| Warm glow | `#F0C060` |

**Clothing samples (flat fills):**

| রঙ | Hex (approx) | ব্যবহার |
|---|---|---|
| Brick red/rust | `#B5432E`, `#D2694A` | ছেলেদের shirt, শাড়ি |
| Maroon/dark red | `#7A2E35` | নারীদের পোশাক/scarf |
| Olive | `#7A7A45` | পাঞ্জাবি/dress |
| Navy/slate | `#3B4A6B`, `#4A5A78` | shirt |
| Teal green | `#4A7A6A` | dress |
| Purple | `#6B4A7A` | নারীদের scarf |
| Cream/white | `#F0EDE5` | পাঞ্জাবি, শাড়ি, হিজাব |
| Mustard | `#D9A441` | চুড়ি/শাড়ি accent |

**Text/graphics:**

| Element | Hex |
|---|---|
| Title text A ("আব্বার গায়ে হাত") | **`#E04030`** (red-orange) |
| Title text B ("পালক মাইয়া") | **`#FFD54A`** (yellow) |
| Title plaque fill | `#201010` (near-black warm) / `#3A1512` (dark maroon) |
| Plaque border (cream) | `#E8D5A8` |
| Bubble fill / text | `#FFFFFF` / `#111111` |
| Caption card bg / text | `#000000` / `#F5F2EA` |
| SFX text (ধুন ধুন) | golden `#F0C040` + dark outline |
| Watermark pill | `#000` @ ~55% + FB `#1877F2` + white text |

> **নোট:** পুরো প্যালেট desaturated/muted — কোনো neon/saturated color নেই। প্রতিটা frame-এ dominant হয় earth-tone (tan/brown ~60–70%)।

### ৩.৬ Typography ✅

- **Font family:** ভারী rounded Bengali sans — বাংলা Google Fonts-এর **`Hind Siliguri` (Bold/700+), `Baloo Da 2`, `Anek Bangla` (SemiBold–Heavy)** এই লুকের কাছাকাছি। (Reference-এর মূল font proprietary হতে পারে; উপরেরগুলো closest match।)
- **Sizes @720p:**

| Element | Size | Weight |
|---|---|---|
| Main title | ~56–72 px | 800–900 |
| Banner/chapter title | ~34–40 px | 700 |
| Caption card (moral) | ~38–44 px | 700 |
| Speech bubble | ~26–32 px | 600–700 |
| Prop text (notice/letter) | ~14–18 px | 400–500 |
| SFX onomatopoeia | ~22–28 px | 700 + outline |

### ৩.৭ Speech Bubbles ✅

```
Shape     : rounded rectangle, border-radius ~14px
Fill      : #FFFFFF (কখনো হালকা cream), সাদা/খুব হালকা border অথবা কোনো border নেই
Text      : কালো, 1–2 lines, centered, bold-ish
Tail      : ছোট ত্রিকোণ — speaker-এর দিকে নিচে (left/right যেদিকে speaker)
Position  : speaker-এর মাথার উপরে, কখনো screen-এর top-left/right corner-এ
Animation : pop-in (~৮–১৫ ফ্রেম, scale+fade) → hold → hard disappear/fade-out
```
দুটো bubble একসাথে দেখা যায় না — একটামাত্র একবার।

### ৩.৮ Title / Banner / Caption Cards ✅

| Variant | Design | Timestamp (verified) |
|---|---|---|
| **Opening banner** | ছোট dark rounded plaque + **সাদা bold** text, top-left-এ, scene-এর উপরে (যেমন "পাড়ার সবাই জানে") | V1 @ 1.0s |
| **Main title A** | বড় dark plaque + **`#E04030` red-orange bold** text + cream double-border, center-left, গল্পের নাম ("আব্বার গায়ে হাত") | V1 @ ~9s |
| **Main title B** | dark maroon plaque + **`#FFD54A` yellow bold** text + cream border + নিচে ছোট সাদা "শেষ পর্ব" | V2 @ ~10s |
| **Mid-video chapter card** | একই design, ঘরের background-এর উপরে ("পালক মাইয়া / শেষ পর্ব") | V2 @ 562–566s |
| **Moral/caption card** | পুরো **কালো frame** + মাঝখানে সাদা bold বাক্য, কোনো plaque নেই (যেমন "মা-বাপের গায়ে হাত তোলা বড়োর কথা না।") | V1 @ 832.5s |

Cards **hard cut**-এ আসে ও যায় (crossfade নেই)।

### ৩.৯ SFX / Onomatopoeia inserts ✅

কালো/বাদামী radial-glow background-এ ছোট prop illustration + তার উপর **golden stylized sound text** (যেমন ডিমের ছবি + *"ধুন ধুন"*) — V2 @ 472.5s verified।

### ৩.১০ Watermark & Branding ✅

- নিচে-ডানে (মাঝে মাঝে বামে): rounded-full **pill** — কালো @ ~55% opacity + Facebook icon (`#1877F2`) + **"@Bulbul Islam"** সাদা bold ~18px
- Frame-এর মাঝখানে হালকা transparent **"Bulbul"** text watermark (~10% opacity)

### ৩.১১ Composition & Staging ✅

- Eye-level, **static camera**, medium/wide shots; মুখ-কাছের close-up শুধু emotional beat-এ (spotlight সহ)
- গ্রুপ সিনে **সারি বানিয়ে দাঁড়ানো** characters (line-up) — মাঝে বা rule-of-thirds-এ
- মাথা upper-third-এ, পা lower-quarter-এ; frame-এর নিচের ~10–15% floor হিসেবে খালি রাখা (subtitle safe-area)
- Props কিনারায় (calendar বামে, window ডানে) — মাঝখানে কখনো নয়

---

## 4. Motion & Editing Grammar ⭐ (Replication-এর সবচেয়ে গুরুত্বপূর্ণ অংশ)

### ৪.১ শুধু Hard Cut — প্রমাণসহ ✅

Frame-diff profiling (15fps, cut-কেন্দ্রিক ১s window):

```
cut@32.1s  : [0 0 0 0 0 0 0 71 1 1 1 0 1 1]     → ১-ফ্রেম spike, পাশে প্রায় শূন্য
cut@130.5s : [0 1 1 1 0 0 69 50 52 46 0 0 0 0]  → cut + নতুন সিনে ~০.২৫s entrance motion
cut@343.4s : [0 0 0 0 0 0 0 0 0 0 0 0 31 0]     → ১-ফ্রেম spike
```

- **কোনো fade/dissolve/wipe/slide transition নেই — কখনো না।** (Scene-detector-এর কিছু "soft" boundary আসলে বড় motion event, transition নয়।)
- Replicate: `<Sequence>` boundaries = frame-exact hard cut।

### ৪.২ Cut Rhythm (measured) ✅

| Metric | V1 | V2 |
|---|---|---|
| Total cuts | 97 | 89 |
| Mean gap | **8.6 s** | **12.3 s** |
| **Median gap** | **5.7 s** | **8.1 s** |
| p25 / p75 | 3.0 s / 11.5 s | 4.5 s / 17.8 s |
| Max gap | 52.3 s | 56.1 s |
| Cuts per minute | **6.9** | **4.9** |

**ব্যবহার:** scene-গুলো অধিকাংশ ৩–১২ সেকেন্ড; দীর্ঘ hold (৩০–৫০s) হয় montage/এক ঘরের দীর্ঘ দৃশ্যে। SRT cue (~৩s/cue) তুলনায় scene ~২–৩ cue ধরে থাকে।

### ৪.৩ Motion Profile — Static Holds + Eased Bursts ✅

৪০s স্প্যানে frame-to-frame mean-abs-diff (0–255 scale):

| | V1 (t=200–240) | V2 (t=300–340) |
|---|---|---|
| Median diff | **0.73** (প্রায় স্থির) | **0.86** |
| p90 | 3.2 | 4.4 |
| Longest near-static run | **5.4 s** | **6.8 s** |
| Frames >diff 3 | 11% | 15% |

**Pattern:**
1. **Long static hold** — চরিত্র freeze pose-এ, শুধু চোখ/মুখের মিনিমাল পরিবর্তন (diff 0.2–0.8)
2. **Eased motion burst (~0.5–1s / ১৫–৩০ ফ্রেম)** — diff ধীরে ওঠে ৩→৫ পর্যন্ত, তারপি নেমে আসে = **ease-in-out curve** (element entrance/exit, bubble pop, pose swap)
3. আবার hold

**মানে:** এটা continuous character animation নয় — **motion-graphics-স্টাইল limited animation**: pose-to-pose, বড় করে কোনো চলছে না, মাঝে মাঝে একটা element eased করে এসেছে/গেছে। Camera কখনো নড়ে না।

### ৪.৪ Entrance/Exit Vocabulary (inferred from burst shape + visuals)

| Element | Motion | Duration |
|---|---|---|
| Character entering | এক পাশ থেকে translate → rest, ease-out | ~20–30 f |
| Speech bubble | scale 0.85→1 + fade, origin tail-এর কাছে | ~8–15 f |
| Title card | hard cut in/out (subtle settle থাকতে পারে) | hold 3–5 s |
| Mouth flap | ২–৩ mouth-states swap (speech-এর সময়) | every 6–10 f |
| Blink | কখনো কখনো, single frame closed | 1–2 f |
| Pose/emotion change | hard swap (mid-hold-এ) | instant |

---

## ৫. Narrative Structure & Audio-Text Sync ✅

```
0s ─ black/scene
1s ─ Opening banner ("পাড়ার সবাই জানে")  ← hook line
1–8s ─ cold-open scenes (মূল ঘটনার ছোট ঝলক)
~9–10s ─ MAIN TITLE CARD ("আব্বার গায়ে হাত" / "পালক মাইয়া")
10s→ ─ story proper (scene loop: hold + cut)
~mid ─ chapter/segment card (ঠিক সময় গল্পভেদে ভিন্ন)
climax ─ emotional inserts (spotlight, prop close-ups)
end ─ moral caption card (কালো frame + সাদা বাক্য)
```

- **Narration = Voice-over** (SRT-এর ৯০%+); **Character dialogue = speech bubble** (on-screen)
- SRT rolling/overlapping (২টি cue প্রায় একসাথে থাকে) — caption render করতে চাইলে একটামাত্র দেখাও, অথবা ভিডিওর মতোই কেবল bubble
- `[মিউজিক]` marker = background score cue point

---

## ৬. Remotion Replication Blueprint

### ৬.১ Setup

```tsx
// Composition — reference অনুযায়ী
<Composition
  id="StoryAnimation"
  component={StoryMain}
  durationInFrames={/* totalSec * 30 */}
  fps={30}
  width={1280}
  height={720}
/>
```

**Fonts (Google Fonts):** `Hind Siliguri` (400/600/700) বা `Baloo Da 2` — `@remotion/google-fonts` দিয়ে load, শুরুতেই `waitForFonts()`।

### ৬.২ Architecture — Scene Data Model

```ts
// types.ts
type Expr = 'neutral' | 'sad' | 'angry' | 'shock' | 'speak';

type CharacterId = 'oldman' | 'boy' | 'mother' | 'girl' | ...;

type CharacterPlacement = {
  id: CharacterId;
  x: number; y: number;          // baseline feet position (px)
  scale?: number;                // default 1
  expr?: Expr;
  mouth?: 'closed' | 'open' | 'oh';
  facing?: 'left' | 'right';
  enter?: 'none' | 'left' | 'right' | 'fade';   // eased entrance
};

type Bubble = { text: string; from: 'left' | 'right'; x: number; y: number };

type Scene = {
  id: string;
  bg: BackgroundId;              // 'village-day' | 'village-night' | 'clinic' | 'kitchen' | ...
  chars: CharacterPlacement[];
  bubble?: Bubble;
  overlay?: 'none' | 'night' | 'spotlight' | 'rain';
  titleCard?: { kind: 'main' | 'chapter'; text: string; sub?: string };
  caption?: string;              // moral card → full black bg
  sfx?: { text: string; art: 'eggs'; x: number; y: number };
  startFrame: number;
  durationInFrames: number;
};
```

**Timeline = hard cuts:**

```tsx
const StoryMain: React.FC = () => (
  <>
    {SCENES.map(s => (
      <Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationInFrames}>
        <SceneRenderer scene={s} />
      </Sequence>
    ))}
  </>
);
```

> **কোনো `<TransitionSeries>`, কোনো fade wrapper নয়।** Sequence boundary-ই transition।

### ৬.৩ Key components (sketch)

**Character (parametric SVG):**

```tsx
const Character: React.FC<CharacterPlacement> = ({ x, y, scale = 1, expr, mouth, enter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // eased entrance (~25 frames, ease-out) — reference-এর burst shape
  const enterT = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const dx = enter === 'left' ? (1 - enterT) * -300 : enter === 'right' ? (1 - enterT) * 300 : 0;
  const opacity = enter === 'fade' ? enterT : 1;

  return (
    <g transform={`translate(${x + dx}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* legs */}
      <line x1={-14} y1={-70} x2={-14} y2={0} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
      <line x1={14}  y1={-70} x2={14}  y2={0} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
      {/* torso */}
      <rect x={-34} y={-150} width={68} height={85} rx={16}
            fill={SHIRT[shirtColor]} stroke={OUTLINE} strokeWidth={4} />
      {/* head: egg oval — কোনো neck নয় */}
      <ellipse cx={0} cy={-195} rx={44} ry={54}
               fill={SKIN} stroke={OUTLINE} strokeWidth={4} />
      {/* eyes / brows / mouth per expr+mouth props */}
      <Eyes expr={expr} />
      <Brows expr={expr} />
      <Mouth state={mouth} />
      {/* hair by CharacterId */}
      <Hair id={charId} />
    </g>
  );
};
```

**Bubble:**

```tsx
const SpeechBubble: React.FC<{b: Bubble}> = ({ b }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 12], [0.85, 1], {
    extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)),
  });
  const fade = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <foreignObject x={b.x} y={b.y} width={420} height={140}
                   style={{ transform: `scale(${pop})`, transformOrigin: 'bottom left', opacity: fade }}>
      <div style={{
        background: '#fff', borderRadius: 14, padding: '14px 22px',
        fontFamily: 'Hind Siliguri', fontWeight: 700, fontSize: 30,
        color: '#111', textAlign: 'center', position: 'relative',
        boxShadow: '0 2px 0 rgba(0,0,0,0.08)',
      }}>
        {b.text}
        {/* ত্রিকোণ tail — speaker-এর দিকে */}
        <span style={{ position:'absolute', bottom:-14, left: b.from==='left'?40:'auto',
                       right: b.from==='right'?40:'auto', width:0, height:0,
                       border:'8px solid transparent', borderTop:'16px solid #fff' }} />
      </div>
    </foreignObject>
  );
};
```

**Title card:**

```tsx
const TitleCard: React.FC<{text: string; sub?: string; variant: 'red'|'yellow'}> = ({text, sub, variant}) => (
  <AbsoluteFill style={{ justifyContent:'center', alignItems:'center' }}>
    <div style={{
      background: variant==='red' ? '#201010' : '#3A1512',
      border: '4px solid #E8D5A8', borderRadius: 18,
      padding: '26px 54px',
      fontFamily:'Hind Siliguri', fontWeight: 800, fontSize: 64,
      color: variant==='red' ? '#E04030' : '#FFD54A',
      textShadow: '2px 3px 0 rgba(0,0,0,0.55)',
      boxShadow: '0 0 0 4px rgba(0,0,0,0.85), 0 0 0 8px #E8D5A8', // double border look
    }}>
      {text}
      {sub && <div style={{ fontSize:26, color:'#F5F2EA', fontWeight:600, marginTop:8 }}>{sub}</div>}
    </div>
  </AbsoluteFill>
);
```

**Moral caption card:** শুধু `<AbsoluteFill style={{background:'#000', justifyContent:'center'}}>` + সাদা bold টেক্সট, hard cut-এ আসা/যাওয়া।

**Overlay helpers:**

```tsx
// night
<AbsoluteFill style={{ background:'radial-gradient(ellipse at 30% 40%, rgba(240,192,96,0.25), rgba(10,8,6,0.82) 70%)' }} />
// vignette (সব সিনে হালকা)
<AbsoluteFill style={{ background:'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)' }} />
// spotlight (emotional)
<AbsoluteFill style={{ background:'radial-gradient(circle at 50% 45%, transparent 18%, rgba(12,8,6,0.92) 55%)' }} />
// rain: repeating-linear-gradient তির্যক streaks + হালকা drift
```

### ৬.৪ Timing Constants (audit থেকে)

```ts
export const T = {
  fps: 30,
  openingBannerIn:  1.0 * 30,   // banner frame-এ
  mainTitleAt:      9 * 30,     // ~9–10s
  mainTitleHold:    4 * 30,     // 3–5s
  bubblePopIn:      12,         // frames
  entranceDur:      25,         // frames (~0.8s eased)
  mouthSwapEvery:   8,          // frames during speech
  medianSceneLen:   6 * 30,     // V1 median 5.7s / V2 8.1s
  cutRatePerMin:    { v1: 6.9, v2: 4.9 },
  narrationWPM:     130,
  srtCueAvgSec:     5.95,
};
```

### ৬.৫ Asset Checklist (SVG হিসেবে যা বানাতে হবে)

- [ ] Character rig: head-oval + hair variants (curly-blob, braid-balls, bun, scarf, bald+beard) + eyes/brows/mouth sets + torso/limb shapes — **~8–12 archetype**
- [ ] Backgrounds: village-day, village-night(+rain), house-exterior, clinic, kitchen-dark, kitchen-warm, shop-grid, masjid, room-teal, spotlight-black — **~10**
- [ ] Props: table, bed, bench, shelf+jars, stove+pot, lantern(glow), calendar, clock, window-barred, door-maroon, hut+haystack, palm/bush, notice/letter/certificate, plate+food, eggs
- [ ] UI: bubble(+tail), title plaque variants, caption card, SFX text style, watermark pill
- [ ] Texture patterns: diamond cross-hatch (SVG pattern), vertical stripes, straw diagonal

### ৬.৬ Pitfalls — এগুলো কখনো কোরা যাবে না

1. ❌ Fade/crossfade/slide transitions — **সব hard cut**
2. ❌ Camera pan/zoom/parallax drift — **camera locked**
3. ❌ Continuous walk/bounce/idle-animation — **holds থাকবে, মাঝে মাঝে eased burst**
4. ❌ Saturated/neon colors — **muted earth palette only**
5. ❌ Bottom burned-in subtitles — **bubble + voice-over**
6. ❌ Fingers, necks, noses, gradients, drop-shadows on characters — **flat + outline মাত্র**
7. ❌ Sub-pixel outline inconsistency — **এক ওজনের stroke (~3–4px)**
8. ❌ 60fps feel / snappy 4-frame transitions — **৩০fps, ~১৫–৩০ ফ্রেমের eased motion**

---

## ৭. Evidence Appendix — Confidence Table

| দাবি | Confidence | Proof |
|---|---|---|
| Specs (720p30 AV1), durations | ✅ | ffprobe |
| SRT stats (WPM/overlap/cues) | ✅ | full parse |
| Hard-cut-only transitions | ✅ | frame-diff spikes @6 verified cuts |
| Cut rhythm stats | ✅ | scene logs (97/89 cuts) |
| Static-hold + eased-burst profile | ✅ | 2×40s @30fps diff analysis |
| Title cards (A@9 red, B@10/562 yellow, banner@1) | ✅ | full-res browser views |
| Moral caption card (A@832.5) | ✅ | full-res browser view |
| Speech bubble design | ✅ | full-res crops (A@700, B@700) |
| Character face/body system | ✅ | full-res crops (B@22, A@700, B@700) |
| SFX "ধুন ধুন" insert (B@472.5) | ✅ | browser view |
| Palette hexes | ✅ | region sampling + quantization |
| Watermark (@Bulbul Islam pill) | ✅ | all frames |
| Scene inventory (masjid, shop, rain...) | ◐ | contact sheets (15s sampling) |
| Font = closest Google Fonts match | ◐ | visual match (original অজানা) |
| Mouth-swap rate (6–10f) | ◐ | diff-burst inference |
| Bubble pop-in easing details | ◐ | burst shape inference |

### Artifacts (workspace-এ রাখা হয়েছে)

```
/home/user/anim_audit/
├── ANIMATION_STYLE_AUDIT.md      ← এই রিপোর্ট
├── tor_pola.mp4 / polok.mp4      ← source videos (downloaded)
├── srt1.bin / srt2.bin           ← SRTs (UTF-8)
├── scene_torpolo.txt / scene_polok.txt  ← cut timestamps
├── sheets/                       ← ৭ contact sheets (15s interval)
├── key/                          ← verified key frames (title/bubble/faces)
└── trans/                        ← comparison grids, strips, detail crops
```

---

*Audit সম্পন্ন। প্রতিটা সংখ্যা/hex/timestamp উপরের evidence থেকে এসেছে — প্রয়োজনে artifacts দিয়ে re-verify করা যাবে।*
