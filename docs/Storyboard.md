# বিচারসভায় নিজের বাবার বিরুদ্ধে দাঁড়াল মেয়ে — Ultra-detailed Storyboard
## Remotion Code-based 2D Animation | Flat Vector Bengali Story-Animation

> **Storyboard basis:** সংশোধিত পূর্ণ গল্পের সর্বশেষ সংস্করণ এবং সংযুক্ত `ANIMATION_STYLE_AUDIT.md`-এর audited visual/motion grammar।
> **Important timing note:** কোনো final narration audio এই turn-এ দেওয়া হয়নি। তাই নিচের timecode হলো আনুমানিক editorial timing, word-level forced alignment নয়। Final TTS render-এর পরে waveform/forced alignment দিয়ে scene boundary ও dialogue start/end পুনরায় lock করতে হবে।

## 0. Production lock — এই নিয়মগুলো বদলাবে না

| Parameter | Locked specification |
|---|---|
| Composition | 1280×720, 16:9, 30fps constant |
| Render target | Remotion, React + SVG/CSS; code-generated assets only |
| Camera | Eye-level, completely locked-off; no pan, zoom, shake, parallax |
| Editing | Hard cut only; no fade, dissolve, wipe, slide, transition blur |
| Visual style | Flat 2D vector, muted warm earth palette, uniform warm-dark outline |
| Character motion | Limited pose-to-pose animation; long static holds + occasional 0.5–1s eased bursts |
| Dialogue | Single male TTS voice for narrator and all characters; only the character whose direct dialogue is being spoken lip-syncs |
| Narration | Voice-over; character mouths stay closed unless the narration is explicitly voicing an on-screen direct quote as character dialogue |
| Speech bubble | Occasional white rounded bubble; one at a time; tail must point to the active speaker |
| Text | No burned-in bottom subtitles; title/banner/bubble/end-card only |
| Frame rate feel | 30fps; no hyperactive 60fps-style movement or 4-frame snappy transitions |

### Reference-style fidelity
- Character head: tall egg/oval, roughly 35–40% of medium-shot body height; torso simple rounded rectangle/trapezoid; no neck; thin tube arms; mitten/stub hands without fingers; stick legs; small dark oval shoes.
- Outline: warm dark brown `#3A2A1E`–`#402010`, 3–4px at 720p, round caps/joins; never pure black and never variable stroke weight.
- Skin: `#EDD5B0` / `#D0B090`; hair `#1A1512`; elderly hair/beard `#E8E4DC`; warm wall `#D0C090`; ground `#C9B48A`; exterior wall `#F0D8A8`; door `#7A2E28`; foliage `#477C4A`; night base `#1A1520`; warm glow `#F0C060`.
- Clothing: muted brick red, rust, maroon, olive, navy/slate, teal, cream, mustard. Avoid neon/saturated colours.
- Background: 2–3 flat layers (back wall, objects/main wall, floor); local Bangladesh village cues in clean vector form: maroon door, barred window, straw/tin roof, banana/palm tree, clothesline, pond/vegetation where relevant, dirt ground, small village dog. Use subtle cross-hatch/vertical stripe/straw patterns only where the audit style calls for them; do not make painterly textures or gradients.
- Lighting: flat day; night = 60–80% dark overlay + warm radial lantern/window glow; emotional insert = near-black frame with circular spotlight. No realistic 3D lighting.
- Typography: Hind Siliguri Bold / Baloo Da 2 / Anek Bangla Bold; title 56–72px, banner 34–40px, bubble 26–32px, end-card 38–44px at 720p.
- Do not use the reference creator's watermark/branding. Add the user's own channel mark only if supplied, in the same restrained pill treatment.

## 1. Character bible and continuity lock

| Character | Age / design | Wardrobe palette | Default acting / expression |
|---|---|---|---|
| মজিদ আলী | Present 58–62; tall egg head, receding/balding top, short white side-hair, 2–3 forehead wrinkle lines; compact beard only if used consistently | muted olive/cream panjabi, later same outfit family | defensive, respected village elder; brows neutral-to-steep angry; later subdued regret, never cartoon-villain sneer |
| তরুণ মজিদ | Flashback mid-40s; same face silhouette, dark hair with slight grey only if needed | olive/brown panjabi | capable but financially strained; body confident, eyes avoidant during land dispute |
| নীলা (১৪) | young teen; smaller head/body scale; center-part black braid built from ball-segment hair | muted teal/cream salwar-kameez | curious, observant, afraid to challenge father |
| নীলা (বর্তমান) | 28; same eyes/face motif, longer braid balls; no redesign between scenes | muted maroon/teal sari or simple salwar; cream dupatta | conflicted, restrained; becomes steady during testimony; no exaggerated crying |
| কুদ্দুস মিয়া | 58–62; oval head, short grey side-hair, simple moustache/short beard only if consistently designed | faded cream/grey panjabi, muted slate lungi | dignified, patient, hurt; anger is controlled, not loud |
| রওশন বেগম | late-50s; scarf framing face, soft grey at temples | dusty maroon/cream scarf | physically tired but proud; speaks gently, does not beg |
| আমেনা বেগম | late-50s/early-60s; scarf, calm oval face | cream scarf, muted rust/olive sari | quiet guilt, avoids dramatic crying |
| শাহিন | early-30s; black curly/short hair | navy/slate shirt | defensive, practical fear about cowshed/loans; not an evil character |
| শফিক | early-30s; simple hair shape | muted navy shirt | steady, thoughtful; minimal gestures |
| জালাল মাস্টার | 65–70; white side hair/beard, round glasses, forehead lines | cream panjabi | measured authority; calm, not theatrical |
| আমিন | 45–55; simple face, small moustache optional | dusty blue/cream shirt | precise, matter-of-fact; hands interact accurately with map and measuring line |
| নীলার মেয়ে | 6–8; smaller egg head, black hair cluster | mustard/cream simple dress | curious; minimal mouth shape changes |

### Character continuity / staging checks
1. Present-day and flashback versions must be separate character presets; never let hairstyle, clothing, height or age drift between scenes.
2. Keep screen geography consistent in the tribunal: মজিদ = frame-left; কুদ্দুস = frame-right; নীলা = rear/centre-left; জালাল মাস্টার = centre; আমিন = beside the plan/table.
3. In two-shots, characters must look toward each other, not camera, unless narration explicitly calls for a direct address.
4. Feet remain on one ground baseline. No floating feet, sliding body, detached arm/hand, reversed limb, or hand passing through paper/prop.
5. Use no fingers. Any prop grip is a rounded mitten-hand overlap, with the prop layered in front/behind correctly.
6. Never show two characters lip-syncing simultaneously for a single-speaker line. Narration-only sections keep all mouths closed.

## 2. Location / set bible

| Set ID | Required design | Continuity details |
|---|---|---|
| SET-01 Tribunal courtyard | Jaalal Master’s rural courtyard, large mango tree, benches, tan dirt ground, simple house wall, tea cups, 6–7 villagers in line | Keep same layout for opening and testimony return; no new crowd positions between matching shots |
| SET-02 Majid home exterior | peach-cream wall, maroon double door, barred window, striped roof fascia, straw/tin roof, banana/palm foliage, clothesline | same door on same side in all flashback/present shots |
| SET-03 Poor home interior | warm tan wall, cross-hatch floor, wooden bed/table, medicine bottle, small rice tin, calendar | sparse props signal financial strain; no clutter explosion |
| SET-04 Kuddus land | flat earth plot, guava tree, bamboo fence, original bamboo boundary stake, later cowshed and vegetable rows | most important geography; stake moves only in flashback; new red-string survey stake appears only at resurvey/end |
| SET-05 Kuddus home | modest interior, bed, simple curtain, medicine packet, barred window | roshan's health shown respectfully, not as grotesque sickness |
| SET-06 Tea shop/market | pastel grid-tile wall, counter, kettle, tea cups, vegetable baskets, hanging scale | low-detail local village bazar; no foreign café aesthetic |
| SET-07 Nila-Shafiq room | sage/teal vertical-stripe wallpaper, brown wainscot, wooden table, wall clock, cups | clock may advance in stepped increments; no continuous second hand needed |
| SET-08 Village kitchen | brown cross-hatch wall, wooden shelf, tin jars, clay stove, pot, lantern | warm intimate mother-daughter conversation |
| SET-09 Night land | same SET-04 layout with dark overlay and warm lantern pool | guava tree/house silhouette fixed; no camera move |

## 3. Props and object continuity
- **Original bamboo boundary stake:** plain bamboo, no red string in the flashback; moved from old hole to new hole by young Majid. Must be visually recognisable by the same small diagonal notch near its top.
- **Survey stake:** a different fresh bamboo stake with red string, used only in present-day measurement and final scene. Never accidentally substitute this for the old stake.
- **Lantern:** warm yellow glow `#F0C060`, fixed handle; Nila's mitten hand grips the handle without clipping.
- **Land papers/map:** cream paper, dark brown linework, red seal only if needed; avoid illegible pseudo-Bengali text. Use simple diagram marks rather than fake readable paragraphs.
- **Money pouch / notes:** simple brown fabric pouch and a small stack of muted notes; no real currency design detail required.
- **Cowshed:** bamboo supports + muted grey/tan tin roof; dimensions increase only between the specified time jump.
- **Tea cup:** small cream cup; contact shadow is flat shape, not gradient.
- **Pruning tool:** one consistent silhouette; never morph between scissors, saw and machete.

## 4. Shot-by-shot storyboard

### SHOT 01 — সালিশের মাঝখানে  
**Time:** 00:00–00:04  | **Duration:** 4s / 120 frames
- **Frame / Composition:** ওয়াইড, eye-level, locked camera। জালাল মাস্টারের উঠান; আমগাছের নিচে বেঞ্চ, একপাশে মজিদ, অন্যপাশে কুদ্দুস। পেছনে ৬–৭ জন গ্রামবাসী সারিবদ্ধ, আলাদা আলাদা muted পোশাক।
- **Motion / Performance:** কেউ নড়বে না; একজনের হাতে চায়ের কাপ, ধোঁয়া মাত্র একবার হালকা ওঠে।
- **Audio / Lip-sync:** Narration only; কোনো character lip-sync নয়।
- **Graphic / Bubble / SFX:** Opening banner ১ সেকেন্ডে top-left: ‘একটা জমির বিচার’।

### SHOT 02 — মজিদের দাবি  
**Time:** 00:04–00:09  | **Duration:** 5s / 150 frames
- **Frame / Composition:** মিড-শট। মজিদ ফ্রেমের বাম-তৃতীয়াংশে, শরীর সামান্য সামনের দিকে; হাতে ভাঁজ করা কাগজ। কপালে দুইটি wrinkle line, ভ্রু শক্ত।
- **Motion / Performance:** মুখের neutral→open swap শুধু সরাসরি উদ্ধৃত সংলাপের সময়; হাত একবার ছোট emphasis gesture, তারপর স্থির।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘আমি কারও জমি দখল করি নাই।’ ৬–১০ ফ্রেম অন্তর mouth-state swap।
- **Graphic / Bubble / SFX:** একটি speech bubble, tail মজিদের দিকে; bubble ৮–১৫ ফ্রেমে pop-in।

### SHOT 03 — কুদ্দুসের নীরবতা  
**Time:** 00:09–00:14  | **Duration:** 5s / 150 frames
- **Frame / Composition:** কুদ্দুসের মিড-শট। ডান হাতে পুরোনো কাপড়ের ব্যাগ, চোখ মজিদের দিকে; মুখে ক্লান্তি ও চাপা ক্ষোভ।
- **Motion / Performance:** কুদ্দুসের চোখ একবার নকশার ব্যাগে নামে, তারপর মজিদের দিকে ফিরে আসে; অন্য কোনো idle motion নয়।
- **Audio / Lip-sync:** Narration only; lip-sync নয়।
- **Graphic / Bubble / SFX:** Bubble নেই।

### SHOT 04 — নীলার দিকে কাট  
**Time:** 00:14–00:18  | **Duration:** 4s / 120 frames
- **Frame / Composition:** উঠানের পেছনে নীলা ও শফিক। নীলা সামান্য আলাদা, হাত দুটো সামনে জড়ানো। পেছনের লোকজনের মাঝে ফাঁক দিয়ে তাকে দেখা যায়।
- **Motion / Performance:** নীলা চোখ নামায়; মাথা সামান্য কাত।
- **Audio / Lip-sync:** Narration only; lip-sync নয়।
- **Graphic / Bubble / SFX:** Banner hold শেষ; hard cut।

### SHOT 05 — সাত দিন আগের ভয়  
**Time:** 00:18–00:22  | **Duration:** 4s / 120 frames
- **Frame / Composition:** নীলার হাতের close-mid insert: আঙুলের বদলে reference style অনুযায়ী rounded mitten hand; সে ওড়নার প্রান্ত চেপে ধরে। পেছনে বিচারসভার muted tan floor।
- **Motion / Performance:** হাতের pose একবার tension pose-এ বদলায়, তারপর স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** কোনো লেখা নয়।

### SHOT 06 — গল্পের নাম  
**Time:** 00:22–00:26  | **Duration:** 4s / 120 frames
- **Frame / Composition:** প্রায় কালো warm-brown plaque, cream double border; bold rounded Bengali font। কেন্দ্র-বাম।
- **Motion / Performance:** Hard cut in; স্থির hold; hard cut out।
- **Audio / Lip-sync:** শুধু narration চলবে, title পাঠের সময় আলাদা lip-sync নয়।
- **Graphic / Bubble / SFX:** Title: ‘বিচারসভায় নিজের বাবার বিরুদ্ধে দাঁড়াল মেয়ে’। ছোট subline: ‘একটি পারিবারিক গল্প’।

### SHOT 07 — চৌদ্দ বছর আগে  
**Time:** 00:26–00:38  | **Duration:** 12s / 360 frames
- **Frame / Composition:** Hard cut to village exterior, বিকেলের আলো। peach-cream বাড়ি, maroon দরজা, barred window, খড়ের ছাউনি, কলাগাছ, পেয়ারা গাছ, মাটির উঠান। নীলা ১৪ বছরের, ছোট braid-ball hair; মজিদ তরুণতর version, গোঁফ/দাড়ি ছাড়া বা অল্প।
- **Motion / Performance:** পাতার নড়াচড়া একবার ১–২px; চরিত্র স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** কোনো bubble নয়।

### SHOT 08 — অভাবের সংসার  
**Time:** 00:38–00:52  | **Duration:** 14s / 420 frames
- **Frame / Composition:** ঘরের ভিতর frontal wide। sage/tan দেয়াল, cross-hatch floor, কাঠের টেবিল, অল্প চালের ডিব্বা, একপাশে ওষুধের বোতল। আমেনা বিছানায় বসা; নীলা পাশে।
- **Motion / Performance:** মজিদ টেবিলের পাশে দাঁড়িয়ে খালি মানিব্যাগ খুলে বন্ধ করেন; এক eased hand movement, তারপর hold।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Prop detail: মানিব্যাগে টাকা প্রায় নেই; কোনো readable text নয়।

### SHOT 09 — চিকিৎসার খরচ  
**Time:** 00:52–01:04  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মিড-শট। আমেনার মুখ ফ্যাকাশে, মাথায় cream scarf; মজিদ তার পাশে বসে। টেবিলে ওষুধের পাতা ও কাগজ।
- **Motion / Performance:** মজিদ কাগজের দিকে তাকান, তারপর স্ত্রীর দিকে; আমেনা চোখ বন্ধ করেন। Pose swap একবার।
- **Audio / Lip-sync:** Narration only; কোনো character lip-sync নয়।
- **Graphic / Bubble / SFX:** Bubble নয়।

### SHOT 10 — কুদ্দুস এগিয়ে আসে  
**Time:** 01:04–01:18  | **Duration:** 14s / 420 frames
- **Frame / Composition:** দিনের উঠান। কুদ্দুস হাতে কাপড়ের থলি, মজিদ তার সামনে। দুজনের মাঝে ছোট কাঠের টেবিল; টেবিলের ওপর টাকা গুছানো।
- **Motion / Performance:** কুদ্দুস থলির টাকা টেবিলে রাখেন; এক eased ২০–২৫ frame gesture।
- **Audio / Lip-sync:** কুদ্দুসের সংলাপ: ‘আগে ভাবির চিকিৎসা করেন।’ কুদ্দুস mouth-sync; bubble একবার।
- **Graphic / Bubble / SFX:** Bubble text সংক্ষিপ্ত: ‘আগে ভাবির চিকিৎসা করেন।’

### SHOT 11 — ঋণ নেওয়ার লজ্জা  
**Time:** 01:18–01:30  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের মিড-শট। কাঁধ সামান্য নুয়ে, চোখ টাকার দিকে; পেছনে peach wall ও maroon দরজার edge।
- **Motion / Performance:** মজিদ দুই হাত একসঙ্গে করেন; চোখ নিচু।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘এই ঋণ আমি কোনোদিন ভুলব না।’ Mouth-sync শুধু এই line-এ।
- **Graphic / Bubble / SFX:** Bubble মজিদের মাথার ওপরে, একটিই।

### SHOT 12 — বন্ধুত্বের আশ্বাস  
**Time:** 01:30–01:40  | **Duration:** 10s / 300 frames
- **Frame / Composition:** কুদ্দুসের medium shot; মুখে ছোট হাসি, চোখে আন্তরিকতা।
- **Motion / Performance:** একবার মাথা নাড়েন; তারপর static hold।
- **Audio / Lip-sync:** কুদ্দুসের সংলাপ: ‘আমার বিপদে আপনিও থাকবেন।’
- **Graphic / Bubble / SFX:** Bubble ছোট, tail কুদ্দুসের দিকে।

### SHOT 13 — ঋণ ফেরতের অপেক্ষা  
**Time:** 01:40–01:52  | **Duration:** 12s / 360 frames
- **Frame / Composition:** একই বাড়ির বারান্দা, কয়েক মাসের সময় পেরোনোর অনুভূতি। দেয়ালে calendar-এর পাতা ২–৩টি আলাদা hard-cut insert-এ বদলাবে; কোনো dissolve নয়।
- **Motion / Performance:** Calendar page আলাদা static insert হিসেবে hard cut; চরিত্রের চলমান montage নয়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Calendar-এ readable date প্রয়োজন নেই।

### SHOT 14 — ধানের টাকা উঠলে  
**Time:** 01:52–02:04  | **Duration:** 12s / 360 frames
- **Frame / Composition:** চায়ের দোকানের frontal two-shot। বাঁশের বেঞ্চ, পেছনে pastel grid-tile counter, চায়ের কেটলি। কুদ্দুস শান্ত; মজিদ অস্বস্তিতে।
- **Motion / Performance:** কুদ্দুস কাপ নামান; মজিদ চোখ এড়িয়ে যান।
- **Audio / Lip-sync:** কুদ্দুস সংলাপ: ‘সময়মতো কিছু দিতে পারলে ভালো হয়।’ কুদ্দুসের lip-sync।
- **Graphic / Bubble / SFX:** একটি bubble।

### SHOT 15 — প্রসঙ্গ বদল  
**Time:** 02:04–02:14  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদের tight-medium; কুদ্দুস frame-এর এক প্রান্তে soft secondary character, কিন্তু camera locked।
- **Motion / Performance:** মজিদ হাত তুলে অন্য প্রসঙ্গ শুরু করার gesture; ২০ frame eased, তারপর hold।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘আরেকটু সময় দেন।’
- **Graphic / Bubble / SFX:** Bubble মজিদের দিকে; আগের bubble সরিয়ে তারপর নতুন bubble।

### SHOT 16 — জমির নকশা  
**Time:** 02:14–02:28  | **Duration:** 14s / 420 frames
- **Frame / Composition:** দিনের আলোতে দুই জমির frontal layout। মাটির ground band, পেয়ারা গাছ, বাঁশের বেড়া; মাঝখানে পুরোনো বাঁশের boundary stake। দূরে বাড়ির ছাদ।
- **Motion / Performance:** ক্যামেরা নড়বে না। এক ছোট red string stake-এ বাঁধা, স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** এই layout পরের রাতের shot-এ continuity reference।

### SHOT 17 — ঢাকায় যাওয়ার আগে  
**Time:** 02:28–02:40  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুস জমির পাশে দাঁড়িয়ে মজিদকে boundary দেখাচ্ছেন। দুজন side-by-side, stake frame center নয়—right third-এ।
- **Motion / Performance:** কুদ্দুস হাত দিয়ে মাটির line দেখান; এক pose change।
- **Audio / Lip-sync:** কুদ্দুসের সংলাপ: ‘এই খুঁটির পাশ দিয়া সীমানা।’
- **Graphic / Bubble / SFX:** একটি bubble; হাতের দিক ও bubble tail যেন না মেলে গুলিয়ে না যায়।

### SHOT 18 — হারিকেন আনতে বলা  
**Time:** 02:40–02:50  | **Duration:** 10s / 300 frames
- **Frame / Composition:** রাতের ঘরের ভিতর। dark brown overlay ৬৫–৭৫%, হারিকেনের warm radial glow; মজিদ দরজার কাছে, নীলা পেছনে।
- **Motion / Performance:** নীলা হারিকেন হাতে তুলে বাবার দিকে এগিয়ে দেয়; এক eased ২৫-frame entrance/prop transfer, হাত শরীরের সঙ্গে attached থাকবে।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘হারিকেনটা নিয়া আয় তো।’ মজিদ mouth-sync।
- **Graphic / Bubble / SFX:** Bubble না দিলেও চলবে; reference-এর মতো narration + character pose যথেষ্ট।

### SHOT 19 — রাতের জমি  
**Time:** 02:50–03:04  | **Duration:** 14s / 420 frames
- **Frame / Composition:** Night exterior; dark overlay, warm lantern pool মাটির ওপর; পেয়ারা গাছের silhouette, বাঁশের বেড়া, দূরে কুকুরের ছোট silhouette।
- **Motion / Performance:** হারিকেনের glow static radial shape; rain নয়। মজিদ ও নীলা স্থির অবস্থানে।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No camera movement।

### SHOT 20 — খুঁটি তোলা  
**Time:** 03:04–03:16  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মিড-শট। মজিদ হাঁটু সামান্য বাঁকিয়ে পুরোনো বাঁশের খুঁটি তুলছেন; কোদাল হাতে। নীলা পেছনে হারিকেন ধরে।
- **Motion / Performance:** খুঁটি মাটি থেকে ওঠে ২০–২৫ frame ease; কোদাল হাতের সঙ্গে যুক্ত, উল্টো নয়; feet planted।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** SFX খুব হালকা: মাটি খোঁড়ার ছোট ‘খস্’—text insert নয়।

### SHOT 21 — নীলার প্রশ্ন  
**Time:** 03:16–03:28  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলার close-mid; চোখ খুঁটি থেকে বাবার দিকে। হারিকেনের আলো মুখের এক পাশ উজ্জ্বল করে।
- **Motion / Performance:** ভ্রু সামান্য কুঁচকে; মুখ open state শুধু সংলাপের সময়।
- **Audio / Lip-sync:** নীলার সংলাপ: ‘কুদ্দুস চাচার জমি কমে যাইব না?’
- **Graphic / Bubble / SFX:** একটি ছোট bubble; নীলা স্পিকার।

### SHOT 22 — বাবার ধমক  
**Time:** 03:28–03:40  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের close-mid; ভ্রু inner-end নিচে, মুখে কঠোর line। পেছনে night glow।
- **Motion / Performance:** একবার মজিদ মাথা ঘোরান, হাত দিয়ে মাটি দেখান; এরপর স্থির।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘তুই এসব বুঝবি না।’
- **Graphic / Bubble / SFX:** Bubble mজিদের মাথার ওপরে; একবারে একটি bubble।

### SHOT 23 — নতুন জায়গায় খুঁটি  
**Time:** 03:40–03:54  | **Duration:** 14s / 420 frames
- **Frame / Composition:** Insert: খুঁটি পুরোনো গর্ত থেকে কয়েক হাত দূরে নতুন জায়গায় পোঁতা। দুই গর্ত একই frame-এ দেখাও—দৃশ্যমান দূরত্ব স্পষ্ট, কিন্তু মাপসংক্রান্ত text নয়।
- **Motion / Performance:** খুঁটি vertical settle ১৫ frame; মাটি ছোট mound হিসেবে স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Continuity: খুঁটি বাঁশের; লাল সুতা এখনো নেই।

### SHOT 24 — ঋণের হিসাব  
**Time:** 03:54–04:04  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদের side profile silhouette, হারিকেনের আলো পেছনে; নীলা সামান্য দূরে। মজিদের মুখের পাশে shadow নয়, flat dark fill/outline style বজায়।
- **Motion / Performance:** মজিদ একবার নিচে তাকান; নীলা স্থির।
- **Audio / Lip-sync:** মজিদের স্বগতোক্তি narration হিসেবে; direct on-screen dialogue নয়, তাই lip-sync নয়।
- **Graphic / Bubble / SFX:** Bubble নয়।

### SHOT 25 — মায়ের প্রশ্ন  
**Time:** 04:04–04:16  | **Duration:** 12s / 360 frames
- **Frame / Composition:** পরদিন সকাল, ঘরের ভিতর। আমেনা বিছানায়, মজিদ দরজার কাছে; নীলা background-এ বই হাতে।
- **Motion / Performance:** আমেনা মুখ তুলে তাকান; মজিদ হাতের ইশারায় কথা এড়িয়ে যান।
- **Audio / Lip-sync:** আমেনা ও মজিদের সরাসরি সংলাপে পালাক্রমে mouth-sync; একই সময়ে দুজনের মুখ open নয়।
- **Graphic / Bubble / SFX:** দুই bubble একসঙ্গে নয়; speaker বদলালে hard replace।

### SHOT 26 — গরুর ছাউনি  
**Time:** 04:16–04:30  | **Duration:** 14s / 420 frames
- **Frame / Composition:** দিনের উঠান। জমির বিতর্কিত অংশে ছোট straw/tin cowshed; পাশে সবজির সারি। মজিদ দাঁড়িয়ে; পরে শাহিনের ছোট child silhouette নয়, বরং teen/adult version অনুযায়ী বয়স continuity।
- **Motion / Performance:** শাহিন একবার টিনের দিকে ইশারা করে; মজিদ মাথা নাড়েন।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Background local details: কলাগাছ, নিম্ন বেড়া, মাটির texture cross-hatch।

### SHOT 27 — ফিরে আসা  
**Time:** 04:30–04:42  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কয়েক বছর পরের দিন। কুদ্দুস ঢাকা থেকে ফিরেছেন—কাঁধে পুরোনো কাপড়ের ব্যাগ, গায়ে ধূসর পাঞ্জাবি। একই land layout।
- **Motion / Performance:** কুদ্দুস জমির দিকে থামেন; চোখ একবার খুঁটির জায়গায় যায়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Hard cut; পোশাকের colour palette স্থির।

### SHOT 28 — বদলে যাওয়া সীমানা  
**Time:** 04:42–04:54  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুসের POV-সদৃশ static wide (ক্যামেরা still; শুধু composition বদল)। খুঁটি নতুন জায়গায়, ছাউনি/সবজি দেখা যায়।
- **Motion / Performance:** কুদ্দুসের মাথা সামান্য ঘোরে; চোখ বিস্মিত।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** কোনো zoom নয়।

### SHOT 29 — কুদ্দুস প্রশ্ন করে  
**Time:** 04:54–05:08  | **Duration:** 14s / 420 frames
- **Frame / Composition:** দুই চরিত্রের medium two-shot, উঠান। কুদ্দুস খুঁটির দিক দেখান; মজিদ ধান বাছছেন।
- **Motion / Performance:** কুদ্দুস হাত তোলেন; মজিদ ধান বাছা থামান।
- **Audio / Lip-sync:** কুদ্দুস: ‘জমির দাগটা একটু সরছে মনে হয়।’ lip-sync কুদ্দুসের।
- **Graphic / Bubble / SFX:** Bubble কুদ্দুসের দিকে।

### SHOT 30 — মজিদের অস্বীকার  
**Time:** 05:08–05:20  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের medium close; শরীর সোজা, মুখে defensive expression। কুদ্দুস frame-এর ডান প্রান্তে।
- **Motion / Performance:** মজিদ হাতের তালু একবার বাইরে করেন, তারপর স্থির।
- **Audio / Lip-sync:** মজিদ: ‘আপনে ভুল দেখতাছেন।’ mouth-sync।
- **Graphic / Bubble / SFX:** একটি bubble; text ছোট রাখো।

### SHOT 31 — পুরোনো মাপের কথা  
**Time:** 05:20–05:32  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুসের close-mid; মুখে অবিশ্বাস ও কষ্ট। পেছনে পেয়ারা গাছের leaf cluster।
- **Motion / Performance:** ভ্রু সামান্য উঁচু; চোখ মজিদের দিকে স্থির।
- **Audio / Lip-sync:** কুদ্দুস: ‘আমি যাওয়ার আগে নিজের হাতে খুঁটি পুঁতছিলাম।’
- **Graphic / Bubble / SFX:** Bubble; mouth swap ৬–১০f।

### SHOT 32 — আমিনের প্রস্তাব  
**Time:** 05:32–05:44  | **Duration:** 12s / 360 frames
- **Frame / Composition:** দুই চরিত্রের medium shot। কুদ্দুস পুরোনো কাগজের ভাঁজ খুলছেন; মজিদ মুখ ফিরিয়ে আছেন।
- **Motion / Performance:** কুদ্দুস কাগজ বাড়ান; মজিদ গ্রহণ করেন না।
- **Audio / Lip-sync:** কুদ্দুসের সংলাপ: ‘একজন আমিন দিয়ে মাপজোখ করাই।’
- **Graphic / Bubble / SFX:** Bubble কুদ্দুসের দিকে।

### SHOT 33 — প্রত্যাখ্যান  
**Time:** 05:44–05:54  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদের hand/face composition; হাত বুকের কাছে, চোখ পাশের দিকে।
- **Motion / Performance:** মজিদ একবার মাথা ঝাঁকান।
- **Audio / Lip-sync:** মজিদের সংলাপ: ‘এত পুরোনো বিষয় নিয়া বিচার দরকার নাই।’
- **Graphic / Bubble / SFX:** Bubble; তারপর hard cut।

### SHOT 34 — রওশনের অনুরোধ  
**Time:** 05:54–06:08  | **Duration:** 14s / 420 frames
- **Frame / Composition:** কুদ্দুসের বাড়ির ভিতর; sage wall, কাঠের খাট, ওষুধের বাক্স, একটি কাপড়ের পর্দা। রওশন scarf পরা, চোখে হালকা অসুস্থতার চিহ্ন।
- **Motion / Performance:** রওশন বসে কথা বলেন; কুদ্দুস জানালার barred frame-এর দিকে তাকান।
- **Audio / Lip-sync:** রওশনের সংলাপ: ‘জমিটা না হয় মাপজোখ করাইলেই হয়।’
- **Graphic / Bubble / SFX:** রওশনের bubble; lip-sync।

### SHOT 35 — বন্ধুত্বের অভিমান  
**Time:** 06:08–06:20  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুস জানালার পাশে একা। বাইরে পাশের বাড়ির maroon door দূরে দেখা যায়।
- **Motion / Performance:** তিনি পুরোনো বন্ধুর বাড়ির দিকে তাকিয়ে তারপর চোখ নামান।
- **Audio / Lip-sync:** Narration only; dialogue নয়।
- **Graphic / Bubble / SFX:** শান্ত দীর্ঘ hold।

### SHOT 36 — সময়ের পাতা  
**Time:** 06:20–06:34  | **Duration:** 14s / 420 frames
- **Frame / Composition:** তিনটি quick hard-cut insert: calendar page, কুদ্দুসের ঢাকার বাস/ট্রেনের simple sign, বাড়ির বেড়ায় পুরোনো কাপড়। প্রতিটি insert flat vector।
- **Motion / Performance:** একাধিক dissolve নয়; প্রতিটি আলাদা ১–২s hard cut।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** প্রতিটি insert-এ readable text এড়িয়ে যাও।

### SHOT 37 — নীলার বিয়ে  
**Time:** 06:34–06:46  | **Duration:** 12s / 360 frames
- **Frame / Composition:** বিয়ের পরের domestic exterior; নীলা তরুণী, center-part hair braid balls, muted teal/maroon sari; শফিক navy shirt। ঘরের সামনে কলাগাছ/কাপড়ের দড়ি।
- **Motion / Performance:** শফিক দোকানের কাপড়ের ব্যাগ রাখে; নীলা দরজার পাশে দাঁড়ায়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** বিয়ের montage নয়; একটি স্থির establishing shot যথেষ্ট।

### SHOT 38 — বড় হওয়া ছাউনি  
**Time:** 06:46–06:58  | **Duration:** 12s / 360 frames
- **Frame / Composition:** বর্তমানের কাছাকাছি timeline; একই জমির জায়গায় ছাউনি বড়, পাশে গরুর পানির পাত্র। নীলা দূরে দাঁড়িয়ে দেখে।
- **Motion / Performance:** নীলা একবার থামে; চোখ সীমানায় যায়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Continuity: একই পেয়ারা গাছ ও বাড়ির orientation।

### SHOT 39 — চুপ থাকা  
**Time:** 06:58–07:08  | **Duration:** 10s / 300 frames
- **Frame / Composition:** নীলা ও মজিদ উঠানে; মাঝখানে ছোট দূরত্ব, দুজন একই frame-এ কিন্তু eye contact নেই।
- **Motion / Performance:** নীলা মুখ খুলে আবার বন্ধ করে; মজিদ ধান ঝাড়েন।
- **Audio / Lip-sync:** Narration only; নীলার ভাবনা voice-over, lip-sync নয়।
- **Graphic / Bubble / SFX:** No bubble।

### SHOT 40 — রওশনকে বাজারে দেখা  
**Time:** 07:08–07:22  | **Duration:** 14s / 420 frames
- **Frame / Composition:** গ্রামের বাজার; pastel grid-tile দোকানদেয়াল, সবজির ঝুড়ি, ছোট দাঁড়িপাল্লা; পেছনে দুজন গ্রামবাসী। রওশন নীলাকে ডাকেন।
- **Motion / Performance:** রওশন এক হাত অল্প তোলে; নীলা থামে।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Camera locked; character entrance থাকলে সর্বোচ্চ ২০–২৫f eased।

### SHOT 41 — চোখের চিকিৎসা  
**Time:** 07:22–07:34  | **Duration:** 12s / 360 frames
- **Frame / Composition:** দুই নারীর medium two-shot। রওশনের চোখে simple lens-shape/glasses নয়, subtle closed-lid expression; নীলার মুখ উদ্বিগ্ন।
- **Motion / Performance:** রওশন নরমভাবে কথা বলেন; নীলা শোনে।
- **Audio / Lip-sync:** রওশন: ‘জমিটুকু বিক্রি করতে পারলে আমার চোখের চিকিৎসা হইত।’
- **Graphic / Bubble / SFX:** একটি bubble; lip-sync রওশন।

### SHOT 42 — আমি কিছু চাইতে আসি নাই  
**Time:** 07:34–07:48  | **Duration:** 14s / 420 frames
- **Frame / Composition:** রওশনের close-mid; মুখে আত্মসম্মান, অভিযোগ নয়। Background-এ market shapes flat।
- **Motion / Performance:** চোখ সামান্য নিচু; তারপর নীলার দিকে তাকান।
- **Audio / Lip-sync:** রওশন: ‘আমি তোকে কিছু বলতে আসি নাই।’
- **Graphic / Bubble / SFX:** Bubble; pause after line।

### SHOT 43 — নীলার অস্বস্তি  
**Time:** 07:48–07:58  | **Duration:** 10s / 300 frames
- **Frame / Composition:** নীলার close-mid; চোখ নিচু, ভ্রু সামান্য ওপরে।
- **Motion / Performance:** একবার গিলে ফেলার subtle pose (শুধু মাথা/মুখ swap), শরীর স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No tear animation; চোখে পানি জমিয়ে রাখার graphic নয়।

### SHOT 44 — শফিকের সঙ্গে কথা  
**Time:** 07:58–08:12  | **Duration:** 14s / 420 frames
- **Frame / Composition:** সন্ধ্যার ঘর; vertical stripe sage/teal wallpaper + brown wainscot, wooden table, cup, wall clock। নীলা ও শফিক দুই পাশে বসা।
- **Motion / Performance:** ঘড়ির কাঁটা একবার সামান্য advance; শফিক কাপ টেবিলে রাখেন।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** ঘড়ির নড়াচড়া ১–২ frame step, অতিরিক্ত নয়।

### SHOT 45 — নীলার প্রশ্ন  
**Time:** 08:12–08:24  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলার medium close; সে শফিকের দিকে তাকায়, হাত টেবিলে স্থির।
- **Motion / Performance:** মুখ open/closed state line অনুযায়ী।
- **Audio / Lip-sync:** নীলা: ‘নিজের বাবার ভুল জানা থাকলে, সেইটা কি অন্য মানুষের কাছে বলা উচিত?’
- **Graphic / Bubble / SFX:** Bubble নীলার দিকে; lip-sync।

### SHOT 46 — শফিকের উত্তর  
**Time:** 08:24–08:38  | **Duration:** 14s / 420 frames
- **Frame / Composition:** শফিকের medium close; গাম্ভীর্য, কোনো melodrama নয়।
- **Motion / Performance:** একবার কাঁধ সামান্য ওঠে, তারপর স্থির।
- **Audio / Lip-sync:** শফিক: ‘তুমি যদি নিশ্চিত হও, সিদ্ধান্ত তোমাকেই নিতে হবে।’
- **Graphic / Bubble / SFX:** Bubble শফিকের দিকে; এক bubble rule।

### SHOT 47 — বিচারসভার আগের রাত  
**Time:** 08:38–08:50  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলার ঘরের রাত; dark overlay ৬০%, জানালা দিয়ে warm glow। নীলা বিছানার পাশে বসে, হাতে ফোন।
- **Motion / Performance:** ফোনের screen glow flat cream; সে একবার phone tilt করে, তারপর hold।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Phone screen-এ readable UI নয়।

### SHOT 48 — বাবার ফোন  
**Time:** 08:50–09:04  | **Duration:** 14s / 420 frames
- **Frame / Composition:** Split নয়; নীলা foreground-এ ফোন কানে, background dark room। মজিদকে আলাদা shot-এ দেখানো হবে।
- **Motion / Performance:** নীলা স্থির শোনে; চোখ একবার বন্ধ করে।
- **Audio / Lip-sync:** মজিদ voice-over phone dialogue: ‘কাল তোকে ডাকতে পারে।’ নীলার মুখ বন্ধ; মজিদ on-screen না থাকলে lip-sync নয়।
- **Graphic / Bubble / SFX:** Bubble নয়; ফোন সংলাপ VO হিসেবে।

### SHOT 49 — বাবার যুক্তি  
**Time:** 09:04–09:18  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদের আলাদা রাতের shot; বারান্দায় একা, পেছনে maroon door ও low wall।
- **Motion / Performance:** মজিদ ফোন কানে; মুখ dialogue অনুযায়ী swap।
- **Audio / Lip-sync:** মজিদ: ‘ওই জমির একটু অংশ আমার কাছে থাকলে এমন কী ক্ষতি?’
- **Graphic / Bubble / SFX:** Bubble optional; phone conversation style হলে bubble নয়।

### SHOT 50 — নীলার পাল্টা প্রশ্ন  
**Time:** 09:18–09:30  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলা phone shot; চোখ জানালার বাইরে; মুখে ভয় ও দৃঢ়তার মিশ্রণ।
- **Motion / Performance:** একবার মাথা সামান্য ঘোরে; তারপর hold।
- **Audio / Lip-sync:** নীলা: ‘কুদ্দুস চাচা কি জানতেন আপনি খুঁটি সরাইবেন?’
- **Graphic / Bubble / SFX:** Phone dialogue lip-sync নীলার। Bubble না দিলেও চলবে।

### SHOT 51 — ফোন কেটে যাওয়া  
**Time:** 09:30–09:40  | **Duration:** 10s / 300 frames
- **Frame / Composition:** ফোন screen insert: call ended icon, Bengali text নয়। তারপর নীলার মুখের still close-mid।
- **Motion / Performance:** screen hard cut; নীলা ফোন নামায়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No extra SFX text।

### SHOT 52 — বর্তমান উঠানে ফেরা  
**Time:** 09:40–09:52  | **Duration:** 12s / 360 frames
- **Frame / Composition:** Hard cut back to same tribunal wide, same positions, same lighting; opening composition match করতে হবে।
- **Motion / Performance:** গ্রামবাসীরা স্থির; জালাল মাস্টার নীলার দিকে তাকিয়ে।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Opening-এর screen geography বজায় রাখো।

### SHOT 53 — সাক্ষ্যের আগে নীরবতা  
**Time:** 09:52–10:02  | **Duration:** 10s / 300 frames
- **Frame / Composition:** নীলার medium shot, frame center-left; মজিদ background left; কুদ্দুস right. তিনজনের eye-line একে অপরের দিকে সঠিক।
- **Motion / Performance:** নীলা একবার শ্বাস নেয়; shoulders settle।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No lip-sync।

### SHOT 54 — জালাল মাস্টারের প্রশ্ন  
**Time:** 10:02–10:14  | **Duration:** 12s / 360 frames
- **Frame / Composition:** জালাল মাস্টার medium shot; white/grey beard, round glasses, cream panjabi; হাতে নকশা।
- **Motion / Performance:** তিনি নীলার দিকে হাত দেখান; এক movement।
- **Audio / Lip-sync:** জালাল: ‘তুই যা জানিস বল।’
- **Graphic / Bubble / SFX:** জালাল mouth-sync; bubble একবার।

### SHOT 55 — শাহিনের বাধা  
**Time:** 10:14–10:26  | **Duration:** 12s / 360 frames
- **Frame / Composition:** শাহিনের close-mid; বয়স ৩০-এর কাছাকাছি, dark hair, navy/slate shirt; সে নীলার পেছন থেকে কথা বলে।
- **Motion / Performance:** মাথা সামনের দিকে; ভ্রু কুঁচকে।
- **Audio / Lip-sync:** শাহিন: ‘তুই তখন ছোট আছিলি!’
- **Graphic / Bubble / SFX:** শাহিন mouth-sync; bubble tail speaker-এর দিকে।

### SHOT 56 — নীলার দৃঢ় হওয়া  
**Time:** 10:26–10:36  | **Duration:** 10s / 300 frames
- **Frame / Composition:** নীলার close-mid; মুখে ভয়, চোখ এবার সরাসরি জালাল মাস্টারের দিকে।
- **Motion / Performance:** ভ্রু স্থির হয়; expression fear→resolve pose swap।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Hold ২–৩ sec; কোনো camera push-in নয়।

### SHOT 57 — সাক্ষ্য: হারিকেনের রাত  
**Time:** 10:36–10:50  | **Duration:** 14s / 420 frames
- **Frame / Composition:** নীলা foreground-এ; background-এ dark radial memory vignette-এর মধ্যে ছোট flashback inset নয়—hard cut পরের shot-এ full flashback হবে।
- **Motion / Performance:** নীলা কথা বলার সময় mouth-state swaps; body still।
- **Audio / Lip-sync:** নীলা: ‘এক রাতে আব্বা আমাকে হারিকেন নিয়ে জমিতে যেতে বলছিলেন।’
- **Graphic / Bubble / SFX:** Bubble নীলার দিকে; text ছোট করে line-wise।

### SHOT 58 — সাক্ষ্যের স্মৃতি  
**Time:** 10:50–11:02  | **Duration:** 12s / 360 frames
- **Frame / Composition:** Flashback night full frame; মজিদ খুঁটি তুলছেন, নীলা হারিকেন ধরে। আগের রাতের shot-এর exact character pose ও prop continuity।
- **Motion / Performance:** খুঁটি ওঠার ১টি eased motion repeat, কিন্তু এবার camera স্থির।
- **Audio / Lip-sync:** Narration only; memory image চলাকালে নীলা on-screen কথা বলছে না।
- **Graphic / Bubble / SFX:** No bubble।

### SHOT 59 — সাক্ষ্য: খুঁটি সরানো  
**Time:** 11:02–11:16  | **Duration:** 14s / 420 frames
- **Frame / Composition:** বর্তমান বিচারসভা, নীলার close-mid।
- **Motion / Performance:** নীলা ধীরে বলে; শেষে চোখ একবার বাবার দিকে।
- **Audio / Lip-sync:** নীলা: ‘পরে কয়েক হাত দূরে আবার পুঁতে দেন।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble one. Dialogue end-এ ১২-frame hold।

### SHOT 60 — শাহিনের আপত্তি  
**Time:** 11:16–11:28  | **Duration:** 12s / 360 frames
- **Frame / Composition:** শাহিন সামনে এগোনোর pose; পা baseline-এ planted।
- **Motion / Performance:** এক হাত উঠবে, তারপর থামবে; শরীরের সঙ্গে হাতের pivot যুক্ত, বিচ্ছিন্ন নয়।
- **Audio / Lip-sync:** শাহিন: ‘তুই কত হাত সরাইছে জানিস?’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 61 — নীলার সীমা স্বীকার  
**Time:** 11:28–11:40  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলার medium shot, calm expression; সে চোখ নামায় না।
- **Motion / Performance:** একবার মাথা ছোট করে নাড়ে।
- **Audio / Lip-sync:** নীলা: ‘না, আমি মাপ জানি না। কিন্তু খুঁটিটা যে সরাইছিল, সেটা জানি।’
- **Graphic / Bubble / SFX:** Lip-sync; bubble ২ লাইনে, ২৬–৩০px font।

### SHOT 62 — মজিদের অস্বীকার  
**Time:** 11:40–11:52  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের close-mid; ভ্রু angled, ঠোঁট শক্ত; পেছনে আমগাছের muted green।
- **Motion / Performance:** মজিদ হাত সামনে, palm-out; এক ২০-frame eased gesture।
- **Audio / Lip-sync:** মজিদ: ‘আমি খুঁটি ঠিক করছিলাম। পুরোনোটা ভুল জায়গায় ছিল।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 63 — আমিনের নকশা খোলা  
**Time:** 11:52–12:06  | **Duration:** 14s / 420 frames
- **Frame / Composition:** টেবিল-উপরের insert; পুরোনো দলিল, নকশা, কাঠের স্কেল, পেন্সিল; কাগজে অল্প unreadable line-work। আমিনের rounded hand।
- **Motion / Performance:** নকশা unfold হয় ১৫-frame ease; স্কেল স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No generated tiny text, no legibility claim।

### SHOT 64 — মাপজোখের ব্যাখ্যা  
**Time:** 12:06–12:20  | **Duration:** 14s / 420 frames
- **Frame / Composition:** আমিন ও দুই পক্ষের medium-wide; ground plan-এর small inset overlay নয়, বরং আমিন নকশা ধরে দেখান।
- **Motion / Performance:** আমিন একবার pointer দিয়ে দুই boundary mark দেখান।
- **Audio / Lip-sync:** আমিনের সংলাপ: ‘দুই পক্ষের কাগজ মিলাইছি।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble ছোট।

### SHOT 65 — সীমানা মিলে না  
**Time:** 12:20–12:32  | **Duration:** 12s / 360 frames
- **Frame / Composition:** Top-down flat graphic insert (audit style-এর মধ্যে simple diagram): দুই boundary line, old stake location dotted; কুদ্দুসের অংশের strip আলাদা muted ochre।
- **Motion / Performance:** কোনো animated morph নয়; graphic hard cut in, static hold।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Text labels খুব অল্প: ‘পুরোনো নকশা’ চাইলে; spelling যাচাই।

### SHOT 66 — মজিদের আপত্তি  
**Time:** 12:32–12:44  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের medium shot; তিনি নকশার দিকে তাকিয়ে আছেন, গলায় বিরক্তি।
- **Motion / Performance:** একবার হাত দিয়ে কাগজের দিকে ইশারা।
- **Audio / Lip-sync:** মজিদ: ‘নকশা অনেক পুরোনো।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 67 — কুদ্দুসের প্রশ্ন  
**Time:** 12:44–12:58  | **Duration:** 14s / 420 frames
- **Frame / Composition:** কুদ্দুস close-mid; চোখে অপমানবোধ, কণ্ঠে চাপা রাগ।
- **Motion / Performance:** মাথা সামান্য সামনে; হাত ব্যাগের ওপর স্থির।
- **Audio / Lip-sync:** কুদ্দুস: ‘আমি কি আপনারে কখনো মানুষের সামনে অপমান করছি?’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 68 — ঋণ বনাম জমি  
**Time:** 12:58–13:12  | **Duration:** 14s / 420 frames
- **Frame / Composition:** কুদ্দুস ও মজিদ two-shot; মাঝখানে টেবিলের কাগজ। তাদের screen direction স্থির—মজিদ left, কুদ্দুস right।
- **Motion / Performance:** কুদ্দুস কথা বলে; মজিদ চোখ নামায়; কোনো overlapping gesture নয়।
- **Audio / Lip-sync:** কুদ্দুস: ‘টাকার জন্য জমি তো দিই নাই।’
- **Graphic / Bubble / SFX:** কুদ্দুস mouth-sync; এক bubble।

### SHOT 69 — মজিদের ভিতরের হিসাব  
**Time:** 13:12–13:26  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদের close-mid; background simple radial spotlight প্রায় কালো, কিন্তু একই flat vector face/outline।
- **Motion / Performance:** মজিদ চোখ নিচু; মুখ বন্ধ, হাত স্থির।
- **Audio / Lip-sync:** Narration তাঁর মনের হিসাব বলে; lip-sync নয়।
- **Graphic / Bubble / SFX:** Emotional insert, no bubble।

### SHOT 70 — স্বীকারোক্তির শুরু  
**Time:** 13:26–13:40  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদ আবার tribunal-wide-এর মধ্যে; অন্যরা নীরব।
- **Motion / Performance:** মজিদ খুব ধীরে মাথা তোলে; mouth-state swaps কেবল সরাসরি সংলাপে।
- **Audio / Lip-sync:** মজিদ: ‘সত্তর হাজার টাকা আমি নিছিলাম।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 71 — স্বীকারোক্তি: নিজের মনে জমি  
**Time:** 13:40–13:54  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদের close-mid; চোখে লজ্জা, কিন্তু মুখে এখনো আত্মরক্ষার অবশিষ্ট ভাব।
- **Motion / Performance:** হাত একবার কাগজ থেকে সরে যায়; তারপর স্থির।
- **Audio / Lip-sync:** মজিদ: ‘নিজের মনে হিসাব কইরা নিছি।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 72 — নীলার জবাব  
**Time:** 13:54–14:06  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলা ও মজিদ দুই-shot; তাদের মধ্যে স্পষ্ট ফাঁক, eye-line correct।
- **Motion / Performance:** নীলা মাথা সামান্য নোয়ায়, তারপর বলে।
- **Audio / Lip-sync:** নীলা: ‘আমি শুধু দেখছিলাম, আপনি খুঁটি সরাইছেন।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 73 — বাবার চোখ নামানো  
**Time:** 14:06–14:16  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদের close-mid; মুখ বন্ধ, চোখ নিচে; মাথার wrinkle line স্পষ্ট।
- **Motion / Performance:** কোনো movement নয়; static hold।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** একটি deliberate silence।

### SHOT 74 — রায় নয়, পুনর্মাপ  
**Time:** 14:16–14:30  | **Duration:** 14s / 420 frames
- **Frame / Composition:** জালাল মাস্টার medium shot; আমিন পাশে, দুই পক্ষ সামনে।
- **Motion / Performance:** জালাল হাত তুলে শান্ত করেন; এক movement।
- **Audio / Lip-sync:** জালাল: ‘আরেকবার নিরপেক্ষ আমিন দিয়ে মাপা হবে।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 75 — বিচারসভার ছত্রভঙ্গ  
**Time:** 14:30–14:42  | **Duration:** 12s / 360 frames
- **Frame / Composition:** Wide courtyard; কেউ উঠে দাঁড়ায়, কেউ চায়ের কাপ নেয়। মজিদ বসে থাকেন; নীলা অন্যদিকে যায়।
- **Motion / Performance:** ২ জন background character ২০-frame eased exit; বাকিরা স্থির।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** একটি hard cut; কোনো crowd simulation নয়।

### SHOT 76 — শাহিনের অভিযোগ  
**Time:** 14:42–14:56  | **Duration:** 14s / 420 frames
- **Frame / Composition:** বাড়ির উঠান, সন্ধ্যা। শাহিন মায়ের দিকে মুখ করে; মজিদ বারান্দায় দূরে। নীলা প্রবেশপথে দাঁড়িয়ে।
- **Motion / Performance:** শাহিন একবার হাত তোলে; নীলা স্থির।
- **Audio / Lip-sync:** শাহিন: ‘আপা আজ আব্বারে মানুষের সামনে দাঁড় করাইল।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble শাহিনের দিকে।

### SHOT 77 — মায়ের উত্তর  
**Time:** 14:56–15:08  | **Duration:** 12s / 360 frames
- **Frame / Composition:** আমেনা বেগম medium shot; scarf, calm face, চোখে ক্লান্তি।
- **Motion / Performance:** তিনি ছেলের দিকে তাকান; মাথা খুব সামান্য নাড়েন।
- **Audio / Lip-sync:** আমেনা: ‘তোর আপা যা দেখছে, তাই তো বলছে।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 78 — ছাউনির খরচ  
**Time:** 15:08–15:22  | **Duration:** 14s / 420 frames
- **Frame / Composition:** শাহিনের close-mid; পেছনে গরুর ছাউনি, বাঁশ ও টিনের edge।
- **Motion / Performance:** শাহিন হাত দিয়ে ছাউনির দিকে দেখায়; body pivot anchored।
- **Audio / Lip-sync:** শাহিন: ‘আমি কত টাকা ধার করছি, সেইটা কেউ জানে?’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 79 — নীলার নীরব উত্তর  
**Time:** 15:22–15:32  | **Duration:** 10s / 300 frames
- **Frame / Composition:** নীলা উঠানের এক পাশে; ভাইয়ের দিকে তাকায়, কিন্তু তর্ক করে না।
- **Motion / Performance:** চোখ একবার ভাই থেকে বাবার দিকে যায়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No bubble, no lip-sync।

### SHOT 80 — মা-মেয়ের আলাদা কথা  
**Time:** 15:32–15:46  | **Duration:** 14s / 420 frames
- **Frame / Composition:** রান্নাঘর: brown cross-hatch wall, wooden shelf-এ tin jars, clay stove, হাঁড়ি, lantern; flat texture. আমেনা বসা, নীলা পাশে।
- **Motion / Performance:** হাঁড়ির steam একটি ছোট ২-frame loop নয়; স্থির stylized plume, প্রয়োজনে একবার subtle flicker।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Warm night overlay, no heavy gradients।

### SHOT 81 — মায়ের স্বীকারোক্তি  
**Time:** 15:46–16:00  | **Duration:** 14s / 420 frames
- **Frame / Composition:** আমেনার close-mid; চোখ নিচু, হাত কোলে।
- **Motion / Performance:** তিনি কথা বলার আগে থামেন; মুখ open/closed swaps।
- **Audio / Lip-sync:** আমেনা: ‘একবার জিগাইছিলাম, তোর আব্বা বলছিল টাকার হিসাব মিটাইয়া নিছে।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble ২ লাইনে।

### SHOT 82 — মায়ের অপরাধবোধ  
**Time:** 16:00–16:12  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলা মায়ের হাত ধরে; দুজন medium two-shot, হাত rounded stub, no fingers।
- **Motion / Performance:** নীলা হাত মায়ের হাতের ওপর রাখে; contact overlap ঠিক, হাত শরীর ভেদ করবে না।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Soft, restrained hold।

### SHOT 83 — সাত দিন পর  
**Time:** 16:12–16:22  | **Duration:** 10s / 300 frames
- **Frame / Composition:** Calendar insert: পাতায় কয়েকটি দিন পেরোনোর ইঙ্গিত; তারপর উঠানের same establishing angle।
- **Motion / Performance:** Hard cut between calendar and yard; no page flip animation দরকার নেই।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Time jump clear।

### SHOT 84 — দ্বিতীয় মাপ  
**Time:** 16:22–16:36  | **Duration:** 14s / 420 frames
- **Frame / Composition:** আমিন, মজিদ, কুদ্দুস, শাহিন ও নীলা জমির edge-এ; static wide. Rope/measure line মাটির উপর straight; কোনো perspective distortion নয়।
- **Motion / Performance:** আমিন মাপের ফিতা স্থির করে; দুজন point ধরে রাখে; hand-to-prop contact accurate।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No camera move; no parallax।

### SHOT 85 — হিসাব একই  
**Time:** 16:36–16:48  | **Duration:** 12s / 360 frames
- **Frame / Composition:** আমিনের কাগজে fingerless rounded hand pointer; একটি simple boundary diagram দেখা যায়, একই ochre strip।
- **Motion / Performance:** পেন্সিল একবার mark করে, তারপর স্থির।
- **Audio / Lip-sync:** আমিন: ‘আগের হিসাবই আসছে।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 86 — কুদ্দুসের দাবি  
**Time:** 16:48–17:00  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুস medium close; মুখে ক্লান্ত দৃঢ়তা।
- **Motion / Performance:** একবার মাথা নাড়েন।
- **Audio / Lip-sync:** কুদ্দুস: ‘আমার জমি আমি চাই।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 87 — শাহিনের সময় চাওয়া  
**Time:** 17:00–17:14  | **Duration:** 14s / 420 frames
- **Frame / Composition:** শাহিন ও মজিদ দুই-shot; পেছনে cowshed।
- **Motion / Performance:** শাহিন হাত দিয়ে ছাউনি দেখায়; মজিদ শোনেন।
- **Audio / Lip-sync:** শাহিন: ‘ঘরটা একদিনে বানানো হয় নাই।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 88 — সময় দেওয়া  
**Time:** 17:14–17:26  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুসের medium shot; তিনি ভেবে উত্তর দেন; রওশন দূরে দরজার পাশে দেখা যায়।
- **Motion / Performance:** কুদ্দুস একবার দীর্ঘশ্বাসের মতো chest pose change, তারপর স্থির।
- **Audio / Lip-sync:** কুদ্দুস: ‘সময় দিচ্ছি, কিন্তু আর অপেক্ষা করতে পারতেছি না।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 89 — ছাউনি ভাঙা  
**Time:** 17:26–17:40  | **Duration:** 14s / 420 frames
- **Frame / Composition:** দিনের আলোতে cowshed; শ্রমিক দুজন simplified vector, টিন নামাচ্ছে। শাহিন পাশে দাঁড়িয়ে।
- **Motion / Performance:** একটি tin sheet ২০-frame eased tilt-down; শ্রমিকের হাত থেকে না ছুটে controlled।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** SFX: টিনের একটিমাত্র ‘ঠং’; text SFX নয়, চাইলে ছোট golden sound insert।

### SHOT 90 — বাবা-ছেলের হিসাব  
**Time:** 17:40–17:54  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদ বারান্দায়; শাহিন সামনে দাঁড়িয়ে। দূরে dismantled tin stack।
- **Motion / Performance:** শাহিন প্রশ্ন করে; মজিদ চুপচাপ শোনেন; কোনো overlapping gesture নয়।
- **Audio / Lip-sync:** শাহিন: ‘গরুগুলা রাখব কই?’
- **Graphic / Bubble / SFX:** Shahin mouth-sync; bubble।

### SHOT 91 — নতুন ব্যবস্থা  
**Time:** 17:54–18:06  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদ medium; মুখে ক্লান্তি।
- **Motion / Performance:** তিনি পেছনের জায়গার দিকে ইশারা করেন; ছোট gesture।
- **Audio / Lip-sync:** মজিদ: ‘পেছনের জায়গায় ব্যবস্থা কর।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 92 — ঋণের কথা ফিরিয়ে দেওয়া  
**Time:** 18:06–18:20  | **Duration:** 14s / 420 frames
- **Frame / Composition:** সন্ধ্যার উঠান। মজিদ ও কুদ্দুস পাশাপাশি কিন্তু সামান্য ফাঁকে; পেছনে maroon door।
- **Motion / Performance:** মজিদ একবার কুদ্দুসের দিকে তাকান, তারপর কথা বলেন।
- **Audio / Lip-sync:** মজিদ: ‘আগের টাকাটা আমি পুরো শোধ করতে পারি নাই।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 93 — কুদ্দুসের সীমারেখা  
**Time:** 18:20–18:34  | **Duration:** 14s / 420 frames
- **Frame / Composition:** কুদ্দুস close-mid; অভিমানী কিন্তু চিৎকার নয়।
- **Motion / Performance:** তিনি ছোট করে মাথা নাড়েন।
- **Audio / Lip-sync:** কুদ্দুস: ‘টাকার হিসাব আর জমির হিসাব এক কইরেন না।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 94 — বন্ধুত্বের দূরত্ব  
**Time:** 18:34–18:46  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কুদ্দুস উঠান থেকে বেরিয়ে যাচ্ছেন; static wide, তিনি right edge-এর দিকে। মজিদ porch-এ বসা।
- **Motion / Performance:** কুদ্দুস ২০–২৫ frame eased translate করে বের হন; মজিদ স্থির।
- **Audio / Lip-sync:** কুদ্দুস: ‘আগের মতো চা খাওয়ার অভ্যাসটা আর হবে কি না, জানি না।’
- **Graphic / Bubble / SFX:** এই line-এ কুদ্দুসের mouth-sync; bubble কেবল মুখোমুখি অবস্থায়, exit-এ bubble বন্ধ।

### SHOT 95 — মজিদের একা থাকা  
**Time:** 18:46–18:56  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদ বারান্দায় একা; foreground-এ খালি চায়ের কাপ, পেছনে বাড়ির দরজা।
- **Motion / Performance:** তিনি কাপ তুলতে গিয়ে আবার নামিয়ে রাখেন—একটিমাত্র controlled motion।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Spotlight ব্যবহার নয়; ordinary evening flat light।

### SHOT 96 — দুই মাস পর  
**Time:** 18:56–19:08  | **Duration:** 12s / 360 frames
- **Frame / Composition:** দিনের আলো, নীলার বাবার বাড়ির exterior। নীলা মেয়ের হাত ধরে প্রবেশ করে; background-এ clothesline, কলাগাছ, কুকুর দূরে।
- **Motion / Performance:** নীলা ও শিশু এক eased entrance ২০–২৫f; feet baseline-এ planted, কোনো floating নয়।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Hard cut; কোনো fade।

### SHOT 97 — দাদির কাছে নাতনি  
**Time:** 19:08–19:20  | **Duration:** 12s / 360 frames
- **Frame / Composition:** আমেনা দরজার সামনে নাতনিকে দেখে এগিয়ে আসেন।
- **Motion / Performance:** একবার হাত বাড়ান; শিশুটি কাছে আসে, simple two-pose change।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No lip-sync।

### SHOT 98 — পেয়ারা গাছের নিচে  
**Time:** 19:20–19:34  | **Duration:** 14s / 420 frames
- **Frame / Composition:** মজিদ পেয়ারা গাছের শুকনো ডাল কাটছেন; কাঁচি/কোদাল নয়—ছোট hand saw বা pruning tool consistent; নীলা কাছে বসে।
- **Motion / Performance:** ডাল কাটার gesture ২০-frame eased, তারপর tool নিচে।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** Character design reference style বজায়।

### SHOT 99 — আয় মা  
**Time:** 19:34–19:44  | **Duration:** 10s / 300 frames
- **Frame / Composition:** মজিদের medium close; মুখ নরম, চোখে দ্বিধা।
- **Motion / Performance:** মজিদ তাকিয়ে ছোট মাথা নাড়েন।
- **Audio / Lip-sync:** মজিদ: ‘আয় মা।’
- **Graphic / Bubble / SFX:** Mouth-sync; ছোট bubble বা bubble ছাড়া direct line, style অনুযায়ী।

### SHOT 100 — তুই কি রাগ করেছিস  
**Time:** 19:44–19:58  | **Duration:** 14s / 420 frames
- **Frame / Composition:** বাবা-মেয়ে two-shot, বেঞ্চ/গাছের গোড়া; gap visible but not hostile. Background minimal village yard।
- **Motion / Performance:** মজিদ একবার হাত থামান; নীলা মাথা নিচু করে শোনে।
- **Audio / Lip-sync:** মজিদ: ‘তুই কি আমার ওপর রাগ কইরা আছিস?’
- **Graphic / Bubble / SFX:** Mouth-sync; একটি bubble।

### SHOT 101 — নীলার উত্তর  
**Time:** 19:58–20:12  | **Duration:** 14s / 420 frames
- **Frame / Composition:** নীলা medium close; তার মুখে অভিমান, কিন্তু কণ্ঠ শান্ত।
- **Motion / Performance:** সে একবার বাবার দিকে তাকায়, তারপর চোখ স্থির রাখে।
- **Audio / Lip-sync:** নীলা: ‘আপনার সামনে আসলে ওই রাতটার কথা মনে পড়ে।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 102 — বাবার প্রশ্ন  
**Time:** 20:12–20:24  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদ close-mid; চোখ মেয়ের মুখে, ভ্রু neutral থেকে sad-এ যায়।
- **Motion / Performance:** একবার চোখ নিচে; no tears graphic।
- **Audio / Lip-sync:** মজিদ: ‘তুই কি মনে করস, আমি ইচ্ছা কইরা খারাপ মানুষ হইছি?’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 103 — নীলার সীমিত উত্তর  
**Time:** 20:24–20:36  | **Duration:** 12s / 360 frames
- **Frame / Composition:** নীলা ও মজিদ two-shot; চোখের যোগাযোগ বজায়, দুজনেই শান্ত।
- **Motion / Performance:** নীলা সামান্য মাথা নাড়ে।
- **Audio / Lip-sync:** নীলা: ‘আমি জানি না আব্বা। কিন্তু ওই কাজটা ঠিক হয় নাই।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 104 — নীরব চা  
**Time:** 20:36–20:48  | **Duration:** 12s / 360 frames
- **Frame / Composition:** কিচেন/বারান্দার establishing insert: আমেনা চা বানাচ্ছেন, shelf jars, lantern, clay stove; তারপর কাপ হাতে বাইরে আসেন।
- **Motion / Performance:** কাপ টেবিলে রাখা; এক precise hand-prop contact।
- **Audio / Lip-sync:** আমেনা দূর থেকে: ‘চা হইতেছে।’
- **Graphic / Bubble / SFX:** দূরের dialogue চাইলে voice line, character visible হলে ছোট mouth swap; না হলে VO।

### SHOT 105 — শেষের সীমানা  
**Time:** 20:48–21:02  | **Duration:** 14s / 420 frames
- **Frame / Composition:** কয়েক মাস পর, জমির পাশের পথ। মজিদ নাতনির হাত ধরে হাঁটছেন; নতুন বাঁশের খুঁটি, লাল সুতা, পেয়ারা গাছ। Composition wide, low horizon, characters center-left।
- **Motion / Performance:** দুজন একসঙ্গে ২০–২৫f eased walk-in/place change; walk cycle নয়। তারপর freeze pose।
- **Audio / Lip-sync:** Narration only।
- **Graphic / Bubble / SFX:** No continuous walk loop; single entrance burst, then long hold।

### SHOT 106 — নাতনির প্রশ্ন  
**Time:** 21:02–21:14  | **Duration:** 12s / 360 frames
- **Frame / Composition:** খুঁটির medium insert; নাতনি frame left, মজিদ right; খুঁটির red string পরিষ্কার।
- **Motion / Performance:** শিশু খুঁটির দিকে তাকিয়ে মাথা তোলে।
- **Audio / Lip-sync:** নাতনি: ‘খুঁটি কি নড়ে যায়?’
- **Graphic / Bubble / SFX:** শিশুর সংলাপে mouth movement minimal, একই narrator voice; bubble ছোট।

### SHOT 107 — দাদুর উত্তর  
**Time:** 21:14–21:26  | **Duration:** 12s / 360 frames
- **Frame / Composition:** মজিদের medium close; তিনি খুঁটির দিকে তাকিয়ে আছেন, নাতনি off to side।
- **Motion / Performance:** মুখে খুব হালকা ক্লান্ত হাসি নয়—neutral, ভাবুক।
- **Audio / Lip-sync:** মজিদ: ‘নড়ে। আবার ঠিক জায়গায় পুঁতে দিতে হয়।’
- **Graphic / Bubble / SFX:** Mouth-sync; bubble।

### SHOT 108 — শেষ ফ্রেম  
**Time:** 21:26–21:40  | **Duration:** 14s / 420 frames
- **Frame / Composition:** Wide final tableau. মজিদ ও নাতনি right-third-এ স্থির, খুঁটি ও লাল সুতা foreground-left; পেছনে muted green foliage, tan earth, দূরের বাড়ি।
- **Motion / Performance:** শেষ ৮–১০ সেকেন্ড প্রায় সম্পূর্ণ static hold; শুধু বাতাসে লাল সুতা ১–২px sway একবার, তারপর স্থির।
- **Audio / Lip-sync:** Narration শেষ; কোনো character lip-sync নয়।
- **Graphic / Bubble / SFX:** ঐচ্ছিক silent end-card ২.৫s hard cut: কালো background, cream text ‘কিছু সীমানা মাটিতে থাকে, কিছু মনে।’—মোরাল বক্তৃতা নয়, সংক্ষিপ্ত caption।

## 5. Timing summary and synchronization policy

- **Current storyboard runtime estimate:** 21:40 (21.7 minutes).
- This estimate assumes a measured storytelling pace near 125–130 WPM, with short natural pauses, and is not an audio-locked final duration.
- The two reference SRTs in the style audit are rolling auto-captions with about 3s overlap between adjacent cues. Do not copy their cue timestamps as shot boundaries or lip-sync timing.
- After final TTS render: (1) run forced alignment or manual phrase timing; (2) map narration paragraphs to shot ranges; (3) map each direct dialogue line to the named speaker; (4) mark mouth-open windows only for the actual dialogue line; (5) preserve 6–10 frame mouth-state swaps rather than phoneme-perfect continuous lip-sync, matching the audited reference style.
- If narration says a character is speaking but there is no quoted/direct dialogue line, keep the on-screen character mouth closed. If the TTS is voicing a direct quote, animate only the on-screen speaker's mouth for that quoted span.
- Speech bubble timing: appear 8–15 frames after the direct dialogue starts or at the first natural phrase boundary; hold while the line is spoken; hard disappear or very short opacity fade only if the reference requires it. Never show two bubbles together.

## 6. Remotion implementation rules
1. Use one composition: `1280x720`, `fps=30`; derive `durationInFrames` from the final audio duration, not this draft estimate.
2. Every shot is a `<Sequence>` with frame-exact start and duration. Adjacent sequences create hard cuts; do not use `<TransitionSeries>`.
3. Use SVG-based character rigs with named pivots: head, torso, left/right shoulder, hand-stub, hip, feet. Arms/legs should be attached to these pivots so there are no detached limbs or impossible grips.
4. Character movement is sparse: entrances 20–30f ease-out; speech bubble 8–15f pop; mouth swap every 6–10f during dialogue; blink 1–2f occasionally; pose change as instant swap or 15–25f eased shift.
5. Keep camera static. Emotional close-mid shot is achieved by cutting to a separately composed closer SVG layout, not by scaling/zooming the camera.
6. Backgrounds should be reusable vector components with layered depth only; no perspective parallax. All props must have z-order defined per scene.
7. Use `Hind Siliguri` (400/600/700/800) or `Baloo Da 2`; wait for fonts before rendering. Keep Bengali text shape and line breaks checked at 720p.
8. Use one shared colour token file and one stroke token. Do not hand-tune outlines per asset.
9. All dialogue bubbles must have a declared `speakerId`; tail direction is derived from the active speaker's screen position, not manually guessed per frame.
10. Run a render audit at 0.5x and 1x: check all hard-cut boundaries, speaker mouth timing, prop contact, text overflow, feet baseline, eye-line, and z-order.

## 7. Mandatory error-prevention checklist

### Character / anatomy
- [ ] No reversed arm/leg, detached hand/foot, floating feet, mismatched facing direction, or body intersection.
- [ ] No neck, fingers, gradients or soft 3D shading; preserve the audited simplified character design.
- [ ] Hands stay attached at the wrist pivot; props are layered correctly and never pass through palms or body.
- [ ] Walking is not animated as a continuous random loop. Use one short entrance burst, then plant the feet.
- [ ] Characters in conversation look at each other; eye direction changes only when the script gives a reason.
- [ ] The listening character keeps mouth closed while another character speaks.
### Scene / prop continuity
- [ ] Present-day and flashback outfits, ages and proportions remain consistent.
- [ ] Old bamboo stake and new red-string survey stake are never confused.
- [ ] Guava tree, house door, window, fence and cowshed remain in stable positions between shots of the same location.
- [ ] Lantern stays in the correct hand; no hand/prop flip between adjacent shots.
- [ ] Land map orientation, plot boundary and occupied strip remain identical in every diagram shot.
### Edit / motion / text
- [ ] Hard cut only; no fade, pan, zoom, wipe, slide, or parallax.
- [ ] Long still holds remain; do not fill silence with random idle motion.
- [ ] One speech bubble at a time, correct tail, readable text, no subtitle strip at bottom.
- [ ] No generated watermark copying the reference creator's brand.
- [ ] No SRT rolling-caption timestamp used as exact word-level lip-sync.
- [ ] All on-screen Bengali spelling proofread; all type remains inside safe margins.

## 8. Suggested asset build order
1. Character rigs: present Majid, young Majid, present Nila, teen Nila, Kuddus, Roshan, Amena, Shahin, Shafiq, Jaalal Master, Amin, granddaughter.
2. Core sets: tribunal courtyard, village exterior, poor home interior, Kuddus home, land plot day/night, market/tea shop, Nila-Shafiq room, kitchen.
3. Props: lantern, old bamboo stake, red-string survey stake, rope/measure line, map papers, money pouch, medicine, tea cups, cowshed, pruning tool.
4. UI: opening banner, main title plaque, speech bubble left/right, optional final caption card.
5. Test scenes before full render: (a) night lantern handoff, (b) stake relocation, (c) tribunal 5-character group, (d) map measurement, (e) final hand-holding two-shot.

## 9. Final production note
এই storyboard-টি reference animation-এর সীমিত, flat-vector, locked-camera grammar-এ তৈরি। গল্পের আবেগ বাড়ানোর জন্য camera movement বা hyperactive animation যোগ করা হয়নি; বরং expression pose, dialogue bubble, prop insert, static hold এবং hard cut দিয়ে emotional rhythm তৈরি করা হয়েছে। Final TTS audio পাওয়া গেলে এই draft timecode-গুলোকে audio-locked timings দিয়ে replace করাই বাধ্যতামূলক।

---
**Draft storyboard length:** 108 shots | **Estimated duration:** 21:40 | **Frame estimate:** 39000 frames at 30fps