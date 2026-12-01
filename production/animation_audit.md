# Animation Audit v2 — অ্যানিমেটর রিভিউ (v1 → v2)

**Scope:** full 25:17 render, frame-level code review + still QA across timeline
**Verdict:** v2 = all critical issues fixed; art style unchanged (Bulbul flat-vector, same palette/stroke/egg-head grammar)

## 1. যা v1-এ ভুল ছিল → v2-তে fix

| # | সমস্যা (v1) | Fix (v2) | Verify |
|---|---|---|---|
| A1 | Blink একটাই fixed 141f সাইকেল — সব চরিত্র একসাথে/যান্ত্রিক ভাবে পাতা | চরিত্রভেদে ২টা independent irregular সাইকেল (150–240f + 310–450f, seed-based) + occasional double-blink | f43682-এ দুই চরিত্রের ভিন্ন ভিন্ন blink phase ধরা পড়েছে |
| A2 | Lip-sync 8f binary open/closed — চাবুকের মতো জখম | 3-শেপ viseme সাইকেল (open → half → closed → half, 24f) + কথার সময় মাথার ছোট nod (±1.8°) | f19010: নীলা কথা বলছে (মুখ খোলা), শাফিক বন্ধ |
| A3 | কোথাও walk cycle নেই — নতুন চরিত্র slide করে ঢুকত | আসল walk cycle: পা alternate lift (13px), step (±15px), body bob (-5px), হাতের swing (±11°), 70f eased entry | f8122: কুদ্দুস mid-stride, পা তোলা |
| A4 | কথোপকথনে চরিত্ররা একে অন্যের দিকে তাকায় না | Eye contact: শ্রোতার চোখ স্পিকারের দিকে (pupil shift 3.4px), স্পিকার ২-জনের দৃশ্যে পার্টনারের দিকে (2.6px) | f19010: শাফিকের দৃষ্টি নীলার দিকে |
| A5 | কথা বলার সময় হাত-ভঙ্গি নেই | স্পিকারের gesture burst: idle/front পোজ থেকে pose-to-pose gesture (66f সাইকেল, audit-এর eased-burst নিয়ম মেনে) | সব dialogue window-এ |
| A6 | Speech bubble anchor আনুমানিক — মুখের উপর বসার ঝুঁকি | Deterministic bubble solver: সব চরিত্রের head bbox (camera-adjusted) হিসাব করে ৫টা candidate slot থেকে face-free জায়গা বাছে; tail সবসময় স্পিকারের মাথার দিকে (variable tailX/tailH) | f19010, f36300 |
| A7 | Narrator যা describe করে সেটা অনেক দৃশ্যে দেখা যেত না (৯৭/১২৯ scene propless) | (a) প্রতিটা set-এ BD detail enrichment (নিচে §2), (b) EXTRA_PROPS: S007 map_open, S114/S123 পেয়ারা — প্ল্যান-গ্যাপ বন্ধ | stills |
| A8 | ক্যামেরা ১০০% স্থির — ২৬–৩৩ সেকেন্ডের দৃশ্যে একঘেয়ে | Subtle camera life, hard-cut grammar ভেঙে না: ≥10s দৃশ্যে wide→medium (স্পিকার-focussed)→wide hard reframe; ≥10s dialogue-এ 5% slow push-in; টাইটেল/এন্ড-কার্ডে কিছু না | f31120: medium shot |
| A9 | পোশাক/ব্যাকগ্রাউন্ড flat টেক্সচারহীন | Fabric texture: weave (পাঞ্জাবি), check (শাড়ি/কামিজ), stripe — সব muted, style-flat; দেয়ালে plaster speckle, চাটাইয়ে mat weave | সব stills |
| A10 | বাংলাদেশি vibe পাতলা | §2 দেখুন — হাঁড়ি-কলশি, খড়ের চাপ, পেঁয়াজের ঝাঁক, মাদুর, গামছা, মুরগি, চায়ের দোকানের পাউরুটির বাক্স, দোকান-পতাকা | stills |

## 2. প্রতি-set enrichment (Bangladeshi vibe + texture + ambient motion)

- **SET-01 সালিশ উঠান:** রঙিন দোকান-পতাকার মালা (মৃদু ওঠানামা), মাদুর ২টা, ঘাসের ঝোপ, পাখি উড়ছে, কাপের ধোঁয়া (animated)
- **SET-02 বাড়ির সামনে:** খড়ের চাপ, মাটির কলশি ২টা, মুরগি (মাঝে মাঝে খাবার ঠোঁট মারে), কলাগাছের পাতা দোলে, কাপড় বাতাসে দোলে, ঘাস, পাখি
- **SET-03 ঘরের ভেতর:** কাঁথা-সেলাইয়ের ঝুল-পর্দা, তাকে কলশি ৩টা, মাদুর, জানালার আলোর শ্যাফট
- **SET-04 জমি:** ঘাসের ৯ ঝোপ, খড়ের চাপ, বাঁশের বেড়ায় বাঁধন-ক্রস
- **SET-05 কুদ্দুসের ঘর:** প্লাস্টার-স্পেকল, দেয়ালের ফাটল, মাদুর, কলশি
- **SET-06 চায়ের দোকান:** দোকান-পতাকা, কেটলির ধোঁয়া + চুলার আভা মাঝে মাঝে জ্বলে, পাউরুটি/বিস্কুটের টিন ২টা, মাদুর
- **SET-07 শাফিক-নীলার রুম:** বইয়ের স্তূপ, টেবিল-ল্যাম্প (আভা), মাদুর, জানালায় আলো
- **SET-08 রান্নাঘর:** unoon-এ ধোঁয়া + আগুনের আভা ফুলে-নামে, পেঁয়াজের ঝাঁক ২টা, কলশি ৩টা
- **SET-09 রাতের জমি:** জ্বলজ্বলে তারা, চাঁদ, ঝোপের silhouette, জোনাকি ৬টা (নিজে নিজে ভাসে)
- **SET-10 spotlight:** আলোর ভেতর ধুলিকণা ভাসে

## 3. স্টাইল রুল যা অক্ষুণ্ণ (audit doc অনুযায়ী)

- Hard cut only — কোনো fade/wipe নেই (camera reframes-ও hard cut)
- Locked camera grammar — শুধু হালকা push-in/hard reframe, কোনো pan/tilt নেই
- Egg-head, no neck/fingers/nose/gradients — অপরিবর্তিত
- একসাথে একটাই সাদা bubble; muted earth palette; outline #3A2A1E STROKE 5
- Pose-to-pose: সব নতুন মোশনও সাইক্লিক/পোজ-সোয়াপ (interpolated glide নেই)

## 4. জানা সীমাবদ্ধতা (honest)

1. Lip-sync সিলেবল-window ভিত্তিক — word-level forced alignment এই হার্ডওয়্যারে (2GB) সম্ভব নয়; তবে 3-শেপ viseme + nod এখন natural গতিতে
2. Walk cycle শুধু entrance-এ (চরিত্র স্থানান্তর গল্পে বর্ণিত না — স্থির holds-ই এই স্টাইলের নিয়ম)
3. Bubble solver চরম ক্ষেত্রে (৪+ চরিত্র পাশাপাশি) fallback slot ব্যবহার করে — মুখ ঢাকার ঝুঁকি নেই কিন্তু tail লম্বা হতে পারে
4. v1-এর সব ভালো জিনিস (audio-locked timing, ১১৭ bubble window, speaker attribution fixes) অপরিবর্তিত
