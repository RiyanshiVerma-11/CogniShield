# 🛡️ CogniShield: Master Technical Project Charter & Implementation Plan
### Sopra Steria International Student Challenge 2026–2027 (Stream 1: COGNITIVE)
**Project Manager & Lead Architect Master Blueprint**  
**Core Motto:** *"CogniShield doesn't fight the algorithm. It upgrades the human."*  
**Target Milestone:** National Selection (Dec 2026) ➔ Sopra Steria Mentoring ➔ National Finals ➔ Hamburg Grand International Finals (€10,000 Grand Prize + €10,000 CSR Award).

---

## 📌 1. Executive Summary & Problem Framing

Modern recommendation algorithms (YouTube, X, Reddit, news portals) monetize user attention through **emotional arousal and outrage amplification**. By catering to fast, instinctive reflexes (Kahneman's **System 1**), they trap digital citizens in single-perspective epistemic filter bubbles while starving deliberate, critical scrutiny (**System 2**).

Meanwhile, generative AI tools summarize information passively, inducing **"Cognitive Debt"** where users outsource skepticism and independent verification.

### Our Winning Solution: The Zero-Censorship Cognitive Copilot
Unlike legacy fact-checkers that ban URLs or slap patronizing "False" badges (triggering psychological reactance and censorship backlash), CogniShield operates on an empowering premise:
* **Zero Censorship:** It never blocks, hides, or deletes any video, post, or article.
* **Smart Text-First Architecture:** It never downloads or decodes heavy video streams. It parses text captions, DOM semantics, and metadata in sub-50ms directly inside the browser.
* **Flip the Feed (YouTube Inverter):** Replaces outrage-inducing recommendation rabbit holes with **counter-perspective search suggestions** across balanced archetypes and awards Agency Points.
* **Active Cognitive Scaffolding:** It inserts productive, adaptive friction (12-second reflection & Socratic micro-quizzes) into moments of high emotional manipulation to awaken System 2 thinking.
* **The Empowerment Paradox:** Success is defined by users needing the tool *less* over time as their own critical reasoning habits mature.

---

## 🚧 2. The Scope Guardrail: In-Scope vs. Out-of-Scope (Strict Boundaries)

To ensure the team never goes off-topic or suffers scope creep during development, every feature adheres strictly to this ironclad boundary matrix:

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   COGNISHIELD SCOPE BOUNDARY MATRIX                              │
├─────────────────────────────────────────────────┬────────────────────────────────────────────────┤
│ IN-SCOPE (Core Focus - Built & Verified)        │ OUT-OF-SCOPE (Forbidden Drift - Do NOT Build)   │
├─────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ ✅ Chrome & Brave Manifest V3 Browser Extension  │ ❌ Native Mobile Apps (iOS/Android sandboxing) │
│ ✅ YouTube Web, News Portals, X & Reddit Feeds  │ ❌ Private messaging apps (WhatsApp, Signal)   │
│ ✅ Text-first DOM, caption & metadata extraction │ ❌ Video stream decoding / OpenCV computer vis.│
│ ✅ Flip the Feed: 5 Dialectic Counter-Videos    │ ❌ Binary "True vs False" truth declarations   │
│ ✅ Client-side trilingual regex (EN, DE, FR)    │ ❌ Translation engine or heavy NLP models      │
│ ✅ Fake-cure & exam-panic loop Safe Exit card  │ ❌ Medical diagnosis or psychological scoring  │
│ ✅ 4-Tier Hybrid AI Cascade (Offline Cache first)│ ❌ Heavy 70B+ parameter local LLMs (>4GB RAM)   │
│ ✅ Dual AI Bridge: Gemini 2.5 Flash + Groq Fail │ ❌ Site blockers, pop-up walls, content bans   │
│ ✅ Adaptive Friction (Zen/Trainer) & Copy-Guard│ ❌ Centralized user accounts / cloud telemetry │
│ ✅ 100% On-Device IndexedDB + Campus Weather    │ ❌ Individual surveillance or profiling        │
│ ✅ Zero-Install Web Checker Companion (`src/web-checker/`) │ ❌ Monetization via user data or ads   │
└─────────────────────────────────────────────────┴────────────────────────────────────────────────┘
```

---

## ⚖️ 3. The 7 Fatal Judge Traps & Technical Neutralization

During evaluation, Sopra Steria’s executive jury (CTOs, CSR leaders, and cognitive science professors) will probe specific technical vulnerabilities. The following matrix shows our fortified defenses engineered directly into the project:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   JUDGE TRAP FORTIFICATION MATRIX                                      │
├────────────────────────────┬─────────────────────────────┬─────────────────────────────────────────────┤
│ Evaluation Area (Points)   │ The Judge's Trap / Attack   │ Our Fortified Defense Engineered in Code    │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 1. Relevance to Theme      │ "Aren't you fighting AI with│ The Fading Scaffolding Principle: The AI    │
│    (20 pts)                │ another AI? Isn't this just │ hints fade as user agency rises (CAS > 75). │
│                            │ second-order AI reliance?"  │ Users also 'Evaluate the AI' to spot bias.  │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 2. Presentation            │ "Video too long (>2m) or    │ Hard-cut 1:50 min video (10s buffer) +      │
│    (20 pts)                │ live Wi-Fi demo glitches on │ one-click 'Force Demo Cache' switch in the  │
│                            │ stage."                     │ UI guaranteeing 100% fail-safe demo.        │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 3. Interdisciplinary       │ "Your Kahneman formula looks│ Formally grounded CAS formula combining     │
│    (15 pts)                │ arbitrary and unscientific."│ Epistemic Latency (Δt), CRT Accuracy, and   │
│                            │                             │ Shannon Entropy of Perspective Exposure.    │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 4. Innovation & Creativity │ "How is this different from │ Works inside live feeds (YouTube/X/News);   │
│    (15 pts)                │ Ground News or NewsGuard?"  │ inverts recommendations with 'Flip Feed';   │
│                            │                             │ uses 5 multi-axis archetypes, not Left/Right│
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 5. Technical Excellence    │ "APIs crash; scraper breaks │ 4-Tier Zero-Fail Cascade: Tier 0 (Regex) ➔  │
│    (10 pts)                │ when YouTube changes DOM."  │ Tier 1 (Cache) ➔ Tier 2 (Gemini + Groq) +   │
│                            │                             │ Triple-redundancy scrapers (timedtext/ARIA) │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 6. Societal Impact & Second│ "Who actually benefits?     │ Primary: College students pausing before   │
│    Seat (10 pts)           │ Society is too broad."      │ forwarding panic/cure rumors (+ 1-Click    │
│                            │                             │ Safe Exit). Second seat: Campus Weather    │
│                            │                             │ Report shows k>=5 anonymous topic spikes.  │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────────────────────┤
│ 7. Architecture & Privacy  │ "Is student data leaking to │ On-device DOM parsing; zero user accounts;  │
│    (5 pts)                 │ cloud APIs or servers?"     │ Client-side Zero-PII Sanitizer on fallback. │
└────────────────────────────┴─────────────────────────────┴─────────────────────────────────────────────┘
```

---

## 🏛️ 4. Technical Architecture: The 4-Tier Zero-Fail Cascade

```
                                  COGNISHIELD 4-TIER ARCHITECTURE
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   BROWSER EXTENSION (MANIFEST V3)                                │
│                                                                                                  │
│  ┌─────────────────────────┐   ┌──────────────────────────┐   ┌───────────────────────────────┐  │
│  │ TRIPLE-REDUNDANT SCRAPER│   │ TRILINGUAL REGEX SCANNER │   │ 3-TIER STEPPED FRICTION HUD   │  │
│  │ • YouTube (timedtext/CC)│   │ • EN, DE, FR Dictionaries│   │ • Level 1: Subconscious Glow  │  │
│  │ • News Article Scraper  │──►│ • Pure Client-Side       │──►│ • Level 2: 5s Quick-Reflect   │  │
│  │ • X / Reddit Scrapers   │   │ • 0ms Latency / 0W Energy│   │ • Level 3: 12s Socratic Spar  │  │
│  └─────────────────────────┘   └──────────────────────────┘   └───────────────────────────────┘  │
│               │                                                               ▲                  │
│               ▼                                                               │                  │
│  ┌─────────────────────────┐   ┌──────────────────────────┐                   │                  │
│  │    service-worker.js    │   │  FLIP THE FEED INVERTER  │                   │                  │
│  │  • Dwell-Time Tracker   │──►│  • In-page YouTube card  │───────────────────┤                  │
│  │  • Zero-PII Sanitizer   │   │  • 5 counter-perspective │                   │                  │
│  └────────────┬────────────┘   │    video deep-links      │                   │                  │
│               │                └──────────────────────────┘                   │                  │
└───────────────┼───────────────────────────────────────────────────────────────┼──────────────────┘
                │                                                               │
                ▼                                                               │
┌──────────────────────────────────────────────┐                   ┌────────────┴─────────────┐
│       HYBRID DISPATCH & FALLBACK ENGINE      │                   │   LOCAL INDEXEDDB STORAGE│
│  Tier 0: Pure Client-Side Regex (0ms, 0W)    │                   │  • 100% On-Device Privacy│
│  Tier 1: Pre-Cached Stage Dossiers (0ms)     │                   │  • Zero-PII Client Guard │
│  Tier 2: Gemini Flash + Groq Failover        │                   │  • Epistemic Log Storage │
│  Tier 3: Local Deterministic Heuristics      │                   │  • Zero Cloud Retention  │
└──────────────────────────────────────────────┘                   └──────────────────────────┘
```

### 1. Scraper Redundancy Architecture
* **Tier A (Network Intercept - API Stub):** Method signature defined in `youtube-scraper.js` (reserved for direct caption network stream wiring).
* **Tier B (Accessibility DOM Selectors):** Scrapes using European Accessibility Act mandated attributes: `[aria-label="Captions"]` and `ytd-transcript-renderer` (never breaks during class name obfuscation).
* **Tier C (Semantic Metadata):** Parses Video Title, Description, Tags, and Pinned Comments to extract semantic context when on-screen captions are absent.
* **Editorial News Scraper (`news-scraper.js`):** Extracts article headline and body paragraphs across major news hosts (BBC, Le Monde, Der Spiegel, Reuters, etc.).

### 2. Client-Side Data Sanitization Gateway (GDPR Compliance)
Before any text excerpt leaves the client for Tier 2 cloud inference:
* Strips all URLs, user handles, channel IDs, timestamps, and cookies.
* Limits payload to a maximum 300-word anonymous topic excerpt.
* Enforces ephemeral `store: false` flags with zero server logging.

---

## 🧠 5. Interdisciplinary Behavioral Science: Dual-Process Cognitive Engine

Implemented in `src/shared/cognitive-engine.js`, this mathematical model translates Daniel Kahneman’s Nobel Prize-winning research into formal algorithmic code:

### 1. The Cognitive Agency Score (CAS) Formula
$$\text{CAS}(t) = \left[ 0.40 \cdot \min\left(1, \frac{\Delta t_{\text{dwell}}}{\tau_{\text{crit}}}\right) + 0.35 \cdot \text{CRT}_{\text{accuracy}} + 0.25 \cdot \frac{H_{\text{perspective}}}{H_{\max}} \right] \times 100$$

* $\Delta t_{\text{dwell}}$: Epistemic dwell-time (seconds paused before reacting/sharing). $\tau_{\text{crit}} = 12\text{s}$ (the empirical threshold required for System 2 to override impulsive System 1 emotional reflexes).
* $\text{CRT}_{\text{accuracy}}$: Performance on micro-quizzes derived from Frederick's Cognitive Reflection Test.
* $H_{\text{perspective}}$: Shannon Entropy across 5 Dialectic Archetypes:
  $$H = -\sum_{i=1}^{5} p_i \log_2 (p_i), \quad H_{\max} = \log_2(5) \approx 2.32 \text{ bits}$$

### 2. The 5 Dialectic Archetypes (Flip the Feed Engine)
1. **Direct Counter-Thesis:** Direct refutation or opposing viewpoint to the main claim.
2. **Empirical Baseline:** Hard statistical data, census reports, or peer-reviewed benchmark audits.
3. **Inverted Valence / Trade-Offs:** Practical upsides (if content is alarmist) OR hidden risks (if content is hype).
4. **Institutional & Regulatory:** Statutory directives, EU/OECD policy, judicial rulings.
5. **Longitudinal Precedent:** Historical historical analogies and long-term economic cycles.

### 3. The Vygotskian Fading Scaffolding Engine
* **Score 0–40 (Full Scaffolding):** Multiple-choice fallacy options, detailed definitions, explicit counter-perspective summaries.
* **Score 41–75 (Fading Assistance):** Open Socratic prompts, reduced hints, user prompted to identify bias first.
* **Score 76–100 (Autonomous Agency):** Zero hints, user drafts counter-hypothesis, periodic "Evaluate the AI" bonus calibration rounds.

---

## 🔒 6. Architecture & Privacy: Lightweight DOM Processing

CogniShield processes text titles, captions, and DOM metadata locally inside the browser. It does not stream or download heavy video files to cloud servers. All browsing history, pause records, and quiz results remain in the browser's local IndexedDB with zero cloud telemetry.

Before any optional cloud LLM fallback, our client sanitizer strips URLs, user handles (`@user`, `u/user`), timestamps, subscriber counts, and emails.

---

## 📁 7. File-by-File Codebase Contract (`src/`)

```
42 CogniShield/
│
├── manifest.json                     # Chrome/Brave Manifest V3 configuration
│
├── src/
│   ├── shared/
│   │   ├── regex-trilingual.js       # Client-side manipulation, cure & exam-panic dictionary (EN, DE, FR)
│   │   ├── cognitive-engine.js       # CAS math, spiral detector, fading prebunking, Safe Exit & anchors
│   │   ├── offline-cache.js          # Fail-safe pre-cached dossiers + dynamic topic fallback
│   │   └── local-storage.js          # IndexedDB + chrome.storage wrapper, Zero-PII Sanitizer & Weather snapshots
│   │
│   ├── background/
│   │   ├── service-worker.js         # Tab listener, dwell-time tracker, lifecycle manager
│   │   └── api-bridge.js             # Dual-AI Bridge (Gemini 2.5 Flash + Groq Failover)
│   │
│   ├── content/
│   │   ├── content-main.js           # Injected orchestrator binding scrapers, copy-guard, Safe Exit & HUD
│   │   ├── flip-feed.js              # YouTube in-page recommendation inverter (5 counter-perspectives)
│   │   ├── scrapers/
│   │   │   ├── youtube-scraper.js    # On-screen captions & semantic metadata extractor
│   │   │   ├── news-scraper.js       # Readability-style web news article content extractor
│   │   │   ├── twitter-scraper.js    # X/Twitter feed & quote tweet extractor
│   │   │   └── reddit-scraper.js     # Reddit post & community context scraper
│   │   ├── heatmap-highlighter.js    # Client-side DOM text highlighter & Calm Mode rewrites
│   │   ├── hud-overlay.js            # Adaptive Stepped Friction HUD, 1-Click Safe Exit & Socratic modal
│   │   └── hud-styles.css            # Light/dark HUD, Safe Exit & Flip-Feed card tokens
│   │
│   ├── popup/
│   │   ├── popup.html                # Extension action popup
│   │   ├── popup.css                 # Sleek dark styling (#0F172A, #F7941D, #10B981)
│   │   └── popup.js                  # Optional keys loader, Zen vs Trainer switcher, Demo toggle & Web Checker
│   │
│   ├── dashboard/
│   │   ├── dashboard.html            # Full-page Mind Fitness Tracker, Campus Weather & Analytics Hub
│   │   ├── dashboard.css             # Responsive light/dark & Campus Weather layout
│   │   └── dashboard.js              # Radar SVG, Trends, Gym, Weather Report (k>=5) & IndexedDB
│   │
│   └── web-checker/
│       ├── index.html                # Zero-install standalone forward & panic-loop web checker
│       ├── web-checker.css           # Mobile-friendly checker UI
│       └── web-checker.js            # Client-side WhatsApp forward scan, calm rewrite & loop demo
│
├── assets/
│   └── icons/                        # 16px, 48px, 128px shield logo icons
│
└── tests/
    └── test-cognitive-engine.js      # Automated unit & white-box test suite (78/78 passing, 100%)
```

---

## 🎓 8. Business Model: B2B "CogniShield Campus" & Integrity Certificate

### 1. Public Student Utility (100% Free & Open Source)
Free for individual students. Fosters organic adoption across college batches and student discussion groups.

### 2. Community Model: Campus Media Literacy & Wellness Weather Report
* **Primary Beneficiary:** College students who encounter manipulated posts, fake miracle cures, panic notices, and one-sided videos and are about to forward them in class WhatsApp groups, Reddit, X, or YouTube (with **1-Click Safe Exit** support links on `3+` high-panic/cure loops, plus zero-install access via `src/web-checker/index.html`).
* **Second Seat:** Campus media literacy faculty coordinator, counselor, or student club lead (`tab-weather` in `dashboard.html`).
* **Aggregate Only (k >= 5):** The second seat sees only coarse weekly topic spikes (`fake_health_cure`, `exam_panic_rumor`, `distress_crisis_loop`, `financial_fomo`, `civic_outrage`) and intervention counts (`[PILOT_N]`, `[FORWARDS_PAUSED]`, `safeExitsShown`), enforcing `k >= 5` participant suppression on merged snapshots—zero individual tracking or psychological profiling.

---

## 🗓️ 9. 6-Sprint Implementation Roadmap & Verification Status

```
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   6-SPRINT EXECUTION & VERIFICATION STATUS                                    │
├──────────────────┬──────────────────┬──────────────────┬──────────────────┬──────────────────┬────────────────┤
│ SPRINT 1         │ SPRINT 2         │ SPRINT 3         │ SPRINT 4         │ SPRINT 5         │ SPRINT 6       │
│ Regex & Math     │ Scrapers & DB    │ Dual AI & Cache  │ HUD & Flip Feed  │ Safe Exit, Weather│ 78/78 Tests    │
│ (100% COMPLETED) │ (100% COMPLETED) │ (100% COMPLETED) │ (100% COMPLETED) │ & Web Checker    │ (PASSED)       │
└──────────────────┴──────────────────┴──────────────────┴──────────────────┴──────────────────┴────────────────┘
```

### Verified Acceptance Criteria:
1. ✅ **Manifest V3 Extension:** Loads unpacked in Chrome and Brave cleanly, and `popup.js` loads safely even when optional `keys.local.js` is absent.
2. ✅ **YouTube In-Page "Flip the Feed":** Mounts directly above recommendations column; clicking replaces outrage videos with counter-perspective search suggestions across multiple archetypes and awards Agency Points.
3. ✅ **Multi-Platform Scrapers & Forward-Guard:** YouTube Watch & Shorts (`captionTracks` + ARIA + metadata), News portals (BBC, Le Monde, Der Spiegel, Reuters), X/Twitter, and Reddit extract context dynamically, with a copy-to-forward pause toast on high-panic content.
4. ✅ **Zero-Watt Interactive Heatmap, Calm Mode & Adaptive Friction:** Trilingual (EN, DE, FR) emotional manipulation, fake health-cure, and exam-panic detection runs client-side in 0ms with click-to-inspect System 1 popovers, Calm Mode neutral rewrites, and Zen/Trainer adaptive friction.
5. ✅ **Dual Cloud AI Bridge:** Gemini Flash as primary LLM with automatic failover to Groq on HTTP 429 rate limit, plus graceful `OFFLINE_CACHE` fallback to the Smart Local Engine.
6. ✅ **Session Spirals, 1-Click Safe Exit & Public Anchors:** Detects 30-min multi-page cognitive spirals, triggers a non-diagnostic Stream 1 Safe Exit card on `3+` high-panic/cure/distress loops (Tele-MANAS `14416`, Europe `116 111`, WHO/NHS, configurable campus link, 60s Breather), and surfaces domain-matched public anchors inside both Flip Feed and the HUD.
7. ✅ **Anonymous Campus Weather Report & Zero-Install Web Checker:** `tab-weather` exports zero-PII `.json`/`.txt` snapshots, enforces `k >= 5` anonymity across merged student files, previews an N=64 sample cohort, and `src/web-checker/index.html` brings instant scanning to non-technical users without extension installation.
8. ✅ **Automated Test Suite:** 78/78 tests passing (`npm test`) covering regex, cognitive formulas, entropy, fading, Calm Mode, spiral detection, Safe Exit locale/URL safety, public anchors, Weather k-anonymity, onboarding safety, production privacy wiring, white-box integrity, and neutral-news negative controls.

---
*Created for the Sopra Steria International Student Challenge 2026–2027. All rights reserved by Team CogniShield.*
