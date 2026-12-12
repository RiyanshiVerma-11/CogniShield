# CogniShield: Honest Jury Defense & Q&A Reference
### Sopra Steria International Student Challenge 2026–2027 (Stream: COGNITIVE)
**Target:** Grounded, code-accurate answers for jury questioning. If a question addresses a technical limitation, the answer is the limitation, not an overclaimed slogan.

---

### Q1: "Aren't you fighting algorithmic influence with more AI? Doesn't that create a second-order dependency?"

**Honest Answer:**
> *"That is the central risk of the Cognitive stream, and CogniShield is designed around one strict policy: **we never give the user the 'correct' opinion.**
> 
> 1. **Socratic Questions & Fading Prebunking:** The engine does not say 'this post is false'. It asks a calibrated Socratic question and shows a Vygotskian prebunking cue (`getPrebunkingPrompt`) that automatically fades away once the user's Cognitive Agency Score matures (>75).
> 2. **12 Seconds of Friction & Interactive Calm Mode:** We enforce a 12-second pause before action buttons become active, and let users click any flagged trigger in **Calm Mode** to see *why* it triggers System 1 alongside a neutral, fact-only rewrite.
> 3. **Search Suggestions + Vetted Public-Interest Anchors:** Counter-recommendations provide balanced YouTube search queries paired with domain-matched official hubs (WHO, NHS, OECD, IEA, IPCC, EU, Pew) when relevant—never telling the user what conclusion to believe."*

---

### Q2: "You cite Kahneman's Dual-Process theory, but how is your Habit Score calculated? Is it an established psychological scale?"

**Honest Answer:**
> *"No, and we are completely transparent about that: **it is an intentional product design choice, not an empirically validated psychological diagnosis.**
> 
> In `cognitive-engine.js`, the score combines three practical habit metrics:
> 1. **Dwell Friction (40%):** Comparing time spent deliberating against our 12-second pause threshold ($\min(1, \Delta t / 12)$).
> 2. **Reflection Quiz Accuracy (35%):** Checking whether the student can identify the unstated premise or fallacy in a micro-quiz. When no quizzes have been attempted, this strictly contributes 0% — we never insert fake default scores.
> 3. **Perspective Diversity (25%):** Using Shannon Entropy across four viewpoint categories (Economic, Statutory, Socio-Ethical, Empirical).
> 
> We call it a **Habit Score**, not a medical metric or a definitive psychometric assessment."*

---

### Q3: "If venue Wi-Fi fails onstage, won't your live demo crash?"

**Honest Answer:**
> *"No, because the stage demo runs completely offline by design:
> 
> 1. **Stage Demo Pack:** In `offline-cache.js`, we have two hand-checked stage dossiers (`ai_education` and `energy_transition`) stored locally.
> 2. **Jury Demo Safety Switch:** The extension popup includes a 'Force Demo Cache' toggle. When enabled, zero network requests are issued.
> 3. **Deterministic Heuristics:** The regex engine runs entirely in browser JavaScript with sub-5ms latency and zero server reliance."*

---

### Q4: "How is CogniShield fundamentally different from fact-checking tools or browser blockers?"

**Honest Answer:**
> *"Traditional tools and news aggregators (like Ground News or fact-checkers) evaluate one isolated headline at a time or declare truth/falsehood:*
> 
> 1. **Zero Censorship:** Browser blockers and safety extensions downrank, hide, or ban content. CogniShield has a strict rule: **never block, ban, or delete the original post.**
> 2. **Session-Level Spiral Detection & 1-Click Safe Exit (Stream 1 Non-Diagnostic):** Algorithms trap users across sequences of videos, not single articles. CogniShield tracks 30-minute browsing streaks across pages (`detectCognitiveSpiral`, `evaluateSafeExit`) and—when 3+ high-panic, miracle-cure, exam-panic, or distress items hit in a row—surfaces a calm Safe Exit card with 1-click verified links (`WHO`, `NHS`, Tele-MANAS `14416`, Europe `116 111`, campus counseling) without diagnosing anyone.
> 3. **Point-of-Consumption Calm Mode, Adaptive Friction & Forward-Guard:** Instead of passive ratings, users can inspect System 1 hooks, toggle Calm Mode, get a copy-to-forward pause nudge on high-panic pages, and skip the 12s timer in Zen Mode or on calm news."*

---

### Q5: "Why don't you claim a 95.5% or 99.98% carbon reduction like some AI projects do?"

**Honest Answer:**
> *"Because that comparison is fundamentally misleading.
> 
> Claiming a 95.5% or 99.98% carbon reduction by comparing a lightweight text parser to a fictitious cloud A100 GPU pipeline decoding 1,500 video frames compares a real solution to an architecture nobody actually uses for caption analysis.
> 
> We state our architecture honestly:
> - CogniShield parses lightweight on-screen text and metadata in the browser DOM.
> - We do not download or decode heavy video streams.
> - All primary analysis runs client-side on-device, with cloud LLMs used only as an optional user-initiated fallback."*

---

### Q6: "How do you protect student privacy? What about user data tracking?"

**Honest Answer:**
> *"We follow privacy-by-design at the code level:
> 
> 1. **No Account Required:** CogniShield requires no registration, email, or login.
> 2. **100% Local Storage:** All scan history, dwell records, and session logs reside in local browser IndexedDB (`local-storage.js`). No remote analytics server exists.
> 3. **Client-Side Zero-PII Sanitizer:** If the user enables optional cloud inference, the client script automatically strips URLs, user handles (`@user`, `u/user`), timestamps, subscriber counts, and emails before sending the text."*

---

### Q7: "Who is the community, and who is the second seat in your model? Doesn't Campus Weather violate privacy?"

**Honest Answer:**
> *"We designed CogniShield around strict Stream 1 boundaries and zero-PII telemetry:*
> 
> 1. **Primary Community:** College students who encounter manipulated posts, fake supplement cures, exam-panic notices, and one-sided videos and are about to forward them in class WhatsApp groups, Reddit, X, or YouTube.
> 2. **The Second Seat (`Campus Weather` Tab):** Faculty coordinators, campus counselors, or student clubs inspect anonymous weekly spikes (`fake_health_cure`, `exam_panic_rumor`, `distress_crisis_loop`, `pausesCompleted`, `safeExitsShown`) in `dashboard.html` (`tab-weather`) so they can run timely offline workshops or registrar clarifications.
> 3. **K-Anonymity & Zero PII (`k >= 5`):** Weather snapshots (`buildWeatherSnapshot`) store only coarse weekly category tallies—zero URLs, zero video titles, zero handles, and zero timestamps. Multi-student merges (`aggregateWeatherSnapshots`) automatically suppress any category triggered by fewer than 5 students (`k >= 5`)."*

---

### Q8: "What happens when YouTube updates its layout or video captions are disabled?"

**Honest Answer:**
> *"We state our architecture and current boundaries honestly:*
> 
> - **Tier A (`captionTracks` JSON3):** `youtube-scraper.js` parses `ytInitialPlayerResponse` `captionTracks` on Watch pages—and performs a same-origin Watch fetch fallback on `/shorts/<id>` SPA routes—to retrieve real transcript text without streaming video frames.
> - **Tier B (Accessibility DOM):** Falls back to on-screen accessibility captions (`ytd-transcript-segment-renderer`, `.ytp-caption-window-bottom`).
> - **Tier C (Semantic Metadata):** Falls back to video title (explicitly excluding Shorts comments drawer headings), description, and pinned comments when captions are disabled.
> - **Honest Limitation:** Because YouTube is a dynamic SPA, layout or player-response schema updates can still affect selectors and require ongoing maintenance."*

---

### Q9: "What about false positives? Won't your regex engine flag calm, neutral news?"

**Honest Answer:**
> *"Yes, keyword-based heuristics can flag neutral words like 'crisis' or 'emergency' in calm reporting. We treat this as an engineering reality to measure and improve, not a bug to hide.
> 
> In our automated test suite, we specifically added negative control tests using neutral paragraphs from BBC, Le Monde, and Der Spiegel:
> - Single neutral occurrences in calm context do not meet our threshold for emotional manipulation.
> - In our pitch demo, we explicitly show a calm economic article that produces a 0.0 score to prove that the system does not cry wolf."*

---

### Q10: "What does success look like for CogniShield?"

**Honest Answer:**
> *"One simple, falsifiable outcome: **an impulsive forward that did not happen** (and a panic loop broken safely).*
> 
> Success is a student reading a panic headline or miracle-cure video in a college WhatsApp group or feed, pausing via our Copy-Guard / 12s timer, verifying via WHO/NHS or breaking the spiral with 1-Click Safe Exit, and deciding: *'Let me check the primary source before I send this to 180 classmates.'*"*

---

### Q11: "Isn't 'Load Unpacked' too technical for everyday students, and doesn't Safe Exit cross into Stream 2 (Mental Health)?"

**Honest Answer:**
> *"Two deliberate safeguards address both:*
> 
> 1. **Stream 1 Lock on Safe Exit:** Safe Exit (`evaluateSafeExit`) never diagnoses depression, anxiety, or clinical risk and stores zero mental-health labels. It evaluates only *content loops* (3+ high-panic, miracle-cure, or distress-framed items in 30 minutes) and gives an optional, non-blocking off-ramp to verified public info (WHO/NHS) or human support (`14416` / `116 111` / campus desk).
> 2. **Zero-Install Access (`src/web-checker/`):** Alongside 1-click Chrome Web Store packaging and safe optional `keys.local.js` loading in `popup.js`, we ship a standalone browser checker (`src/web-checker/index.html`) reusing the exact client-side engine so non-technical students on phones can paste a forwarded WhatsApp message and get the full scan + Safe Exit card with zero installation."*
