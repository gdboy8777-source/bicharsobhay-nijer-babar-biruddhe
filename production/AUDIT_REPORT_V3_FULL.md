# 🔴 FULL ANIMATION AUDIT — v2 ফাইনাল ভিডিও (frame-by-frame, ডেটা-সমর্থিত)

**Auditor role:** Animator + Director + Cameraman + Background/Stage Designer + Film critic
**Audited:** Release v2 (299 MB, 45,494 frames, 25:17) — কোড রিভিউ + JSON মেট্রিক্স + রেন্ডার করা ভিডিও থেকে প্রমাণ-ফ্রেম এক্সট্র্যাকশন
**এই রিপোর্টে কোনো fix করা হয়নি — শুধু সমস্যার সম্পূর্ণ লিস্ট। Fix তোমার অনুমোদনের পর।**

---

## A. এক নজরে (measured, অনুমান নয়)

| মেট্রিক | মান | রায় |
|---|---|---|
| Speech bubble মোট | ১১৭টা | সব স্ক্রিপ্ট-dialogue কভার হয়েছে (হিসাব ঠিক) |
| **bubble যা কখনোই দেখা যায় না** (scene-এর বাইরে চলে গেছে) | **৯টা** | 🔴 মারাত্মক |
| **bubble যা দেরিতে ওঠে** (অডিও শুরুর পরে, কিছু ২২ সেকেন্ড পরে) | **৪৪টা** | 🔴 মারাত্মক |
| সঠিক সময়ে সঠিক জায়গায় bubble | ৬৪টা (৫৫%) | এই ৫৫%-এ sync median **8ms** — ইঞ্জিন ভালো |
| **lip-sync window যা কখনো দেখা যায় না** | **৭/৯৩** | 🔴 |
| **lip-sync window যা দেরিতে চালু হয়** | **৩৭/৯৩ (৪০%)** | 🔴 — "চরিত্ররা কথা বলে না"-র মূল কারণ |
| **bubble যার বক্তা সেই scene-এ নেই-ই** | **২৪/১১৭ (২১%)** | 🔴 — শূন্য থেকে ভয়েস, ভাসমান bubble |
| অন্য লাইনের অডিওতে বসানো bubble (ভুল instance match) | ৪টা (একটা **৪৩১ সেকেন্ড** দূরে!) | 🔴 |
| "কিছু নেই শুধু দাঁড়িয়ে" dead frames | **২০% ভিডিও (৯,১০২ ফ্রেম)** | 🔴 |
| একই ব্যাকগ্রাউন্ডে টানা scene-run | ১৮টা; **সালিশ উঠানে টানা ২২টা scene (~১২ মিনিট)** | 🔴 একঘেয়ে |
| মোট shot সংখ্যা / ২৫ মিনিট | **১২৯** (professional ২৫-মিনিট animation-এ সাধারণত ৩০০–৪০০+) | 🟠 কম |
| scene-চরিত্র যা baked-দর্শকের ঠিক উপর দাঁড়িয়ে | ৩৭টা tribunal scene (amin@x1660) | 🟠 |
| চরিত্র-জোড়া overlap (<55% combined width) | ২টা (S009: jaalal–shafik মাত্র ৬০px) | 🟠 |

**তোমার ৩টা মূল অভিযোগের ডেটা-প্রমাণ:**
1. *"narration-এর সাথে scenes-এর মিল নেই"* → ৪৪টা late bubble + ৪৩১s/২২s-এর ভুল-স্থাপন + scene cut অনেক dialogue-এর মাথা কেটে দেয়
2. *"characters তাদের dialogue-এ কথা বলে না"* → lip window-এর ৪৭% ভাঙা (৭ কখনোই + ৩৭ দেরিতে) + ২৪টা bubble-এর বক্তাই scene-এ নেই
3. *"bubble বেশিরভাগ জায়গায় missing"* → ৫৩/১১৭ (৪৫%) অদৃশ্য বা ভুল সময়ে

---

## B. Root cause — ৫টা systemic bug (কেন এসব হলো)

**BUG-1 | Scene-boundary bubble লিক** 🔴
lock_timing.py-তে প্রতিটা dialogue-এর bubble+lip-window তার স্ক্রিপ্ট-লাইনের scene-এ বসানো হয়েছিল, কিন্তু scene cut গুলো পজ-স্ন্যাপিং-এ আগে-পিছে সরে গেছে। ফলে অনেক dialogue-এর অডিও শুরু হয় **আগের scene-এ**, আর তার bubble/lips বসানো আছে **পরের scene-এ** → রেন্ডারার scene বদলানোর মুহূর্তে window অতীত হয়ে যায় → bubble কখনো দেখা যায় না, ঠোঁট নড়ে না।
প্রমাণ: S041 bubble 12177–12255, কিন্তু S041 শুরু 12282 (বাদ); S052-এর ২টা bubble পুরোটাই scene-এর আগে; S056-এর "কী হইছে?" bubble 18866–18912, scene শুরু 18956।

**BUG-2 | বক্তা-বিহীন স্টেজিং (২৪ bubble)** 🔴
Scene plan-এ বক্তাকে scene-এ রাখা হয়নি (voice-over-of-screen ভাবা হয়েছিল) — কিন্তু bubble তো আছেই। দর্শক দেখে: একা একজন চুপচাপ দাঁড়িয়ে + আকাশে ভাসমান bubble। সবচেয়ে খারাপ: S059/S060/S061/S062 (নীলার রুম) — পুরো আব্বা-মেয়ের conversation চলছে অডিওতে, স্ক্রিনে শুধু নীলা, আব্বা নেই-ই। এটাই "একজনের উপর আরেকজন/শূন্যে কথা" ফিল।

**BUG-3 | ভুল sentence-instance match (৪টা)** 🔴
"জানি আব্বা।" স্ক্রিপ্টে ২ বার আছে — দুটো-ই ভুল instance-এ বসেছে (২২.৩s দূরে)। "জ্বি।" ২ বার — একটা **৪৩১.৫s** দূরে বসানো (148.5s-এ শোনা যায় যেটা 580s-এর লাইন)। text-prefix matching এ দুই-একই-লাইন collision।

**BUG-4 | Action/acting লেয়ার নেই** 🔴
Per-scene শুধু ১টা static expr + ১টা arm-pose। ন্যারেটর যা বলে তার physical acting নেই: "বসেছিল" → সবাই দাঁড়িয়ে (baked দর্শকরাও দাঁড়ানো), "চা খাচ্ছে" → কেউ খাচ্ছে না, "মুখে রাগ" → expression বদলায় না, "খুঁটি পুঁতছিলাম" → কেউ পুঁতে না, "কাঁদে" → কান্নার ভঙ্গি নেই। ২০% dead frames + walk cycle শুধু entrance-এ (entrance-ও বিরল)।

**BUG-5 | Shot design দুর্বল** 🟠
১২৯ shot/২৫ min; ১৬টা scene >20s; সালিশে টানা ২২ scene একই wide framing; camera শুধু ২ রকম (identity / হালকা push)। কোনো close-up variation, over-shoulder, cutaway, reaction-shot নেই।

---

## C. Frame-by-frame প্রমাণ (টাইমস্ট্যাম্প সহ — নিজে চেক করো)

| সময় | কী দেখা যাচ্ছে (v2-তে) | কী হওয়া উচিত ছিল | বাগ |
|---|---|---|---|
| 0–15.5s | banner; সালিশের এলাকা, সবাই দাঁড়ানো | L0-এ "বসেছিল, চা-পানি, আলোচনা" — দর্শকরা বসা/চা খাওয়া | BUG-4 |
| 15.5–19s | ফুল-স্ক্রিন title card | এর মধ্যে narration L2 চলছে — কাভার হয়ে যায় | 🟠 pacing |
| ~148.5s | "জ্বি।" bubble এখানে ওঠে | এই অডিও 580s-এ; এখানে অন্য dialogue চলছে | BUG-3 |
| 168s | রাতের scene ৯০% কালো, চরিত্র ছোট্ট, একা দাঁড়িয়ে | action দেখানো + staging বড় করা | BUG-4/5 |
| 186s | জমিতে যুবক-কিশোরী দাঁড়িয়ে, কোনো bubble/action নেই | "খুঁটি পুঁতছিলাম" — খুঁটি-পোঁতার acting | BUG-4 |
| 199s | ঘরে ৩ জন রোবটের মতো দাঁড়িয়ে, bubble নেই | এই অংশে dialogue আছে; আচরণ দরকার | BUG-1/4 |
| ~406s | "মজিদ ভাই, জমির দাগটা..." অডিও বাজে, bubble **কখনো ওঠে না** | bubble + কুদ্দুসের ঠোঁট | BUG-1 |
| 469s | কুদ্দুসের ঘরে ২ জন চুপ, blink ছাড়া কিছু নেই | S046-এর ২টা dialogue চলছে | BUG-1/4 |
| ~505s | কুদ্দুস একা দাঁড়িয়ে, মজিদের ভয়েস শূন্য থেকে | মজিদকে scene-এ আনা বা ২-shot staging | BUG-2 |
| 688–715s | শুধু নীলা স্ক্রিনে; আব্বার ৫টা bubble ভাসে, আব্বা নেই | আব্বা-মেয়ে ২-shot conversation | BUG-2 |
| ~1093s | "তোর আপা যা দেখছে..." অডিও, bubble কখনো নেই | bubble + ঠোঁট | BUG-1 |
| ~1347s | মজিদ একা বারান্দায়, কুদ্দুসের ভয়েস শূন্য থেকে | biday conversation ২-shot | BUG-2 |
| 1492.8s | মেয়ে খুঁটির গায়ে overlap; bubble ওই মুহূর্তে নেই; স্পিকার-নাম ভুল (nila_present বনাম পর্দায় নাতনি) | ঠিক স্পিকার + no overlap | BUG-2/প্ল্যান |
| সালিশ ব্লক (~64–285s, ~365–560s…) | টানা ২২ scene একই wide; amin বারবার baked দর্শকের উপর দাঁড়ায় | shot variety + crowd fix | BUG-5 |

---

## D. বিভাগভিত্তিক সমালোচনা

**D1. Animator-চোখে (acting/লাইফ):**
- ঠোঁট: থাকলেও ৩-শেপ সাইক্লিক; কিন্তু ৪৭% window ভাঙা → "বলে না" ফিল। Viseme-ও অডিও amplitude-এর সাথে band নয় (না বলা সময়েও প্যাটার্ন চলে না, বলা সময়ে সব সমান)।
- চোখ: blink ভালো (দুটি irregular সাইকেল — কাজ করছে), কিন্তু gaze শুধু speaker-এ; narration-এ সবাই ক্যামেরার দিকে তাকিয়ে = ৪র্থ-ওয়াল ভাঙা ফিল নয়, "মানুষ ছাড়া দাঁড়ানো" ফিল।
- Emotion: scene-এ expr কখনো বদলায় না (রাগ→শক→দুঃখ transition নেই), কাঁদা/হাসা/চমকে-ওঠা ভঙ্গি নেই, secondary motion (মাথা নাড়া, পিঠ নাচানো, আঙুল না থাকলেও কবজি) নেই।
- Idle: breathing bob আছে কিন্তু সবাই একই rhythm-এ সামান্য — দলে দলে সবাই "একই রোবট"-এর মতো লাগে (seed আছে, amplitude নেই)।

**D2. Director-চোখে (story flow):**
- Dialogue-heavy অংশে চরিত্র-স্টেজিং অনুপস্থিত = পড়ার বইয়ের মতো লাগে, নাটক নয়।
- ২২-scene টানা সালিশ = ভিজ্যুয়াল ক্লাইম্যাক্স হারায়; verdict (S087) এর আগে close-up escalation দরকার।
- Title card narration ঢেকে দেয়; শুরুর ১৫.৫s একই wide-এ দাঁড়ানো মানুষ — hook দুর্বল।

**D3. Cameraman-চোখে:**
- Framing: ৯৫% shot same wide; ২-জনের কথোপকথনেও দুজনকে একসাথে wide-এ রাখা — conversation cutting (A/B angle, over-shoulder) নেই।
- Camera moves: 5% push + 1 hard reframe — ঠিক আছে স্টাইলে, কিন্তু reframe মাত্র ১০s+ দৃশ্যে; ২০–৩৩s দৃশ্যেও ভেতরের বিটে cutaway নেই।
- Night scene exposure: চরিত্র পড়া যায় না (168s প্রমাণ)।

**D4. Background/Stage designer-চোখে:**
- ভালো: texture/plaster/mat/পতাকা/জোনাকি/ধোঁয়া কাজ করছে, BD vibe বেড়েছে।
- সমস্যা: সালিশ উঠানের baked দর্শকরা সব দাঁড়ানো (ন্যারেশন বলছে বসে ছিল, চা খাচ্ছিল); bench-এ বসা পোজই নেই সিস্টেমে। scene-চরিত্র ৩৭ জায়গায় baked-এর উপর overlap।
- S125-এ খুঁটির সাথে মেয়ের overlap — স্টেজিং লেয়ার-সচেতনতা নেই।
- ঘরগুলোতে চরিত্রের entry-point/দরজার লজিক নেই — walk-in যেদিক থেকে সে-ই arbitrary।

**D5. Film critic-চোখে (overall):**
- শক্তি: স্টাইল সুন্দর ও consistent; সঠিক bubble-গুলোর sync অসাধারণ (8ms); অডিও ক্লিন; palette/পোশাক ভালো।
- দুর্বলতা: এটা এখন "illustrated audiobook" — চরিত্ররা বক্তৃতা শোনে, অভিনয় করে না। মূল কারণ ৩টা data-bug (B1–B3) + acting-লেয়ার অনুপস্থিতি (B4)। এগুলো ঠিক হলে একই স্টাইলেই ভিডিও "alive" হবে।

---

## E. Fix পরিকল্পনা (অনুমোদনের অপেক্ষায় — এখনই করিনি)

**P0 — sync/data বাগ (আগে এগুলো, নইলে বাকি সব বৃথা):**
1. Scene-boundary রি-লক: প্রতিটা dialogue-এর জন্য bubble+lip-window তার **অডিও-সত্য সময়ের** (dialogue_map) উপর absolute বসবে; scene-এর সাথে intersection কেটে যে scene-এ সত্যিই শোনায় সেখানে যাবে; ভাঙা টুকরো হলে আশপাশের scene-এ মার্জ/সরানো হবে। ৯ invisible + ৪৪ late → টার্গেট ০।
2. বক্তা-স্টেজিং রি-প্ল্যান: ২৪টা বক্তা-বিহীন scene-এ বক্তাকে সত্যিই screen-এ আনা হবে (দ্বৈত চরিত্র-বিন্যাস) অথবা স্পষ্ট off-screen ভাষা ব্যবহার হবে (bubble edge-attached + direction cue) — decision তোমার।
3. Instance-match fix: "জ্বি"×২, "জানি আব্বা"×২ — sequence-সচেতন ম্যাচিং।

**P1 — acting & shots:**
4. ন্যারেশন→অ্যাকশন ম্যাপিং: স্ক্রিপ্ট verb-অনুযায়ী per-line action cues (বসা-পোজ সিস্টেম, চা খাওয়া, খুঁটি পোঁতা, কান্না, হাসা, রাগের expression-shift, তাকানো) — অন্তত ৬০+ key narration লাইনে।
5. Shot re-plan: ১২৯→~২৬০ shot (গল্পের বিটে cutaway/reaction/close-up ইনসার্ট; সালিশ ব্লক ভাঙা; প্রতি ২০s+ দৃশ্যে ২-৩টা angle) — স্টাইল এক, কিন্তু variety বাড়বে।
6. Conversation cutting: ২-জনের dialogue-এ over-shoulder/single টগল; eye-contact রক্ষা।
7. Crowd fix: সালিশের baked দর্শক বসা-পোজ + দু-একজনে চা/আলাপ micro-loop; amin-এর অবস্থান সরানো।
8. Night exposure বাড়ানো + চরিত্র-স্কেল বড়।

**P2 — polish:**
9. Emotion beats: মূল মুহূর্তে expr-transition (নীলার সাক্ষ্য, verdict, আব্বা-মেয়ে মেলবন্ধন)।
10. Idle variety: চরিত্রভেদে amplitude/রিদম ভিন্ন + মাঝে মাঝে weight-shift।
11. Title card সময় কমানো/narration-গ্যাপে সরানো; শুরুর hook-এ action।

**Estimate:** P0 ~আধা-দিনের ডেটা-কাজ + পুনঃরেন্ডার; P1 বড় কাজ (প্ল্যান রি-জেনারেশন + নতুন পোজ সিস্টেম); P2 পালিশ। সবগুলো একসাথে করলে একটাই নতুন v3 রেন্ডার হবে (segment pipeline আছে)।

---

## F. যা ঠিক আছে (না-বদলানোর তালিকা)

- অডিও-লকড দৈর্ঘ্য/কাট-পজিশন (পজ-স্ন্যাপ), 30fps/1080p, H.264
- Bulbul flat-vector স্টাইল, palette, outline, egg-head গ্রামার
- Hard-cut-only + locked-camera নিয়ম (variety আসবে shot-ডিজাইনে, transition নয়)
- Blink সিস্টেম, texture লেয়ার, BD এনরিচমেন্ট, bubble solver-এর face-safe লজিক
- সঠিক ৬৪ bubble-এর 8ms sync — ইঞ্জিন প্রমাণিত

**সিদ্ধান্তের জন্য তোমার ৩টা প্রশ্ন:** (১) BUG-2-এ বক্তাকে স্ক্রিনে আনব, নাকি কিছু ক্ষেত্রে off-screen voice রাখব? (২) P1-এর shot re-plan (~২৬০ shot) করব? (৩) Fix করার অর্ডার: শুধু P0 আগে দেখাব, নাকি P0+P1 একসাথে?
