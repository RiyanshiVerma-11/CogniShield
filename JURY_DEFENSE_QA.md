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
> 2. **Session-Level Spiral Detection:** Algorithms radicalize across sequences of videos, not single articles. CogniShield tracks 30-minute browsing streaks across pages (`detectCognitiveSpiral`) and alerts the user when 3+ consecutive high-arousal or single-bias items narrow their feed.
> 3. **Point-of-Consumption Calm Mode & Friction:** Instead of passive ratings, users can click any trigger on YouTube (Watch & Shorts), X, Reddit, or news to inspect the System 1 hook, toggle Calm Mode to de-sensationalize the page, and reflect for 12 seconds before amplifying."*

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

### Q7: "Who is the community, and who is the second seat in your model?"

**Honest Answer:**
> *"We designed CogniShield for a specific community, not an abstract 'all internet citizens':
> 
> 1. **Primary Community:** College students who encounter manipulated posts, panic notices, and one-sided videos and are about to forward them in class WhatsApp groups, Reddit, X, or YouTube.
> 2. **The Second Seat:** Similar to ReViva's clinician seat, CogniShield provides a dashboard for a campus media literacy faculty coordinator or student club lead.
> 3. **Aggregate Only:** The second seat receives **only anonymous aggregate counts** — for example, *'[FORWARDS_PAUSED] pauses initiated this week'* across `[PILOT_N]` cohort participants. They never see an individual student's reading history or psychological profile."*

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
> *"One simple, falsifiable outcome: **an impulsive forward that did not happen.**
> 
> Success is a student reading a panic headline in a college WhatsApp group, encountering our 12-second pause, reading one counter-question, and deciding: *'Let me check the primary source before I send this to 180 classmates.'*"*
