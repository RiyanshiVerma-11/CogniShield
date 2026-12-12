# CogniShield — Pitch Deck Structure (Sopra Steria Challenge 2026–2027)

> **Team:** CogniShield (India)  
> **Stream:** COGNITIVE — "Understanding and detecting digital risks"  
> **Motto:** *"CogniShield doesn't fight the algorithm. It upgrades the human."*  
> **Policy:** Never block, ban, downrank, or delete original content.

---

## Slide 1: The Spark — One Student, One Forward

### Visual
*Clean, minimal slide with generous whitespace. Left: An authentic smartphone mockup showing a frantic WhatsApp class group forward with sensational red caps ("URGENT: All Semester Exams Cancelled Due to University Server Compromise — Forward to every batch group!"). Right: A single question highlighted in stark black text on an off-white background.*

### Speaker Script
> "This is Aarav, a second-year engineering student in Delhi.
> 
> Last Tuesday at 11:42 PM, during mid-term preparation, a message hit his class WhatsApp group: 'URGENT: All semester exams cancelled due to a central server breach. Forward before it's taken down.'
> 
> The post had every hallmark of viral manipulation: high emotional urgency, panic framing, and zero institutional verification. Aarav had his thumb hovering directly over the 'Forward to All' button.
> 
> If he forwards it, 180 panicked students stop studying, calls overwhelm the faculty helpdesk at midnight, and misinformation spreads across three college departments before morning.
> 
> The algorithm that fed him that panic wasn't trying to inform him; it was optimizing for an immediate, unthinking reaction. Our project begins at that exact fraction of a second: between the impulse to react and the choice to reflect."

---

## Slide 2: The Challenge Theme — Cognitive Stream Only

### Header
**Sopra Steria International Student Challenge 2026–2027**  
*Theme: Developing critical thinking and a responsible relationship with digital technology.*

### Sub-Theme Lock
**STREAM: COGNITIVE — "Understanding and detecting digital risks"**  
*(Disinformation, algorithmic influence, over-reliance, and impulsive amplification)*

### Content
```
               WHAT WE DO                                  WHAT WE REFUSE
┌───────────────────────────────────────┐   ┌───────────────────────────────────────┐
│ • Detect manipulative framing cues    │   │ ✗ Not the Human Stream                │
│ • Inject 12s System 2 delay (Trainer) │   │ ✗ No medical or clinical diagnosis    │
│ • Offer 1-Click Safe Exit on 3+ loops │   │ ✗ No therapy, mood or crisis scoring  │
│ • Surface un-amplified counter-views  │   │ ✗ No content blocking or censorship   │
└───────────────────────────────────────┘   └───────────────────────────────────────┘
```

### Key Message
"We stay firmly in the Cognitive stream: how digital technology shapes what we believe, think, and trust. CogniShield is not a therapy app or a wellness tracker. It is cognitive friction at the point of impulsive amplification."

---

## Slide 3: The Mechanism — Four Beats, One Intervention

*Four clean horizontal panels, each with an actual interface screenshot and zero architecture diagrams:*

```
[ Beat 1: SPOT ]    ───>    [ Beat 2: ASK ]    ───>    [ Beat 3: WAIT ]    ───>    [ Beat 4: FLIP ]
Manipulative Cues          One Socratic            12-Second Enforced          Alternative Sourced
Highlighted in DOM         Dilemma Question        Friction Countdown          Search Suggestions
```

### 1. Spot (0ms, On-Device)
- Reads on-screen subtitles (`captionTracks` / ARIA DOM) and metadata across YouTube Watch, YouTube Shorts, X, Reddit, and Web News right in the browser.
- Pinpoints high-arousal rhetoric (outrage verbs, miracle health cures, exam-panic rumors, false certainty, tribal us-vs-them) and tracks **30-minute session-level cognitive spirals** across consecutive pages.
- Clicking any highlighted trigger reveals *why* it hijacks System 1 + a neutral, fact-only rewrite (**Calm Mode** toggle to de-sensationalize the page).
- **1-Click Safe Exit (Non-Diagnostic Off-Ramp):** When `3+` high-panic, miracle-cure, or distress-framed items appear in one session, CogniShield never diagnoses the student—it calmly offers 1-click links to verified public info (**WHO / NHS**) and free human support (**Tele-MANAS `14416`** in India, **`116 111`** in Europe, or custom campus counseling) plus a 60-second Calm Breather.
- **Forward-Guard Nudge:** Copying a link or text from high-panic pages shows a gentle *"Pause Before Forwarding"* reminder.
- **Zero-Install Reach:** Non-technical students on phones or without unpacked extensions can check WhatsApp forwards directly via `src/web-checker/index.html`.
- Displays subtle ambient temperature indicator (Green / Amber / Red).

### 2. Ask (Immediate Cognitive Hook + Fading Prebunking)
- Surfaces a Vygotskian **Fading Prebunking** cue (full tactic guide for novices, minimal cue for intermediates, faded out as user agency matures) plus one pointed Socratic question:  
  *“What concrete evidence remains if all emotional adjectives are removed?”*

### 3. Wait (The 12-Second Enforced Pause)
- Based on Kahneman's Dual-Process threshold for analytical System 2 activation.
- The action button is physically disabled with a live countdown: `Pause 12s to Reflect...`
- The user is never trapped: they can scroll away or read the original video at any time, but amplification tools require deliberation.

### 4. Flip (The Other Side + Public-Interest Anchors)
- After 12 seconds, the button unlocks: `See Other Perspectives ➔`
- Replaces algorithmic rabbit holes with balanced counter-perspective search queries across empirical, statutory, and economic viewpoints, grounded by **domain-matched public-interest hubs** (WHO, NHS, OECD, IEA, IPCC, European Commission, Pew Research) whenever relevant.

---

## Slide 4: Who Is Harmed — Named Community & The Second Seat

### Primary Beneficiary: College Student Cohorts
- Not an abstract "all internet users."
- Specifically college students who forward unverified claims, emotional outrage, and academic shortcut summaries in class WhatsApp groups, Reddit, X, and YouTube.
- The harm if we do nothing: peer hysteria, academic integrity violations, and echo-chamber polarization during critical learning years.

### The Second Seat: Campus Weather Report (Counselors, Faculty & Student Clubs)
- Like ReViva's clinician seat, CogniShield has a second seat built right into the **Campus Weather** dashboard tab (`tab-weather`)—without building a tracking server.
- **Privacy Boundary (`k >= 5`):** Faculty leads, clubs, and counselors never see individual browsing history, URLs, video titles, or psychological profiles. When merging anonymous weekly `.json` snapshots from student cohorts, spikes seen by fewer than 5 students are suppressed automatically.
- **What they see:** Combined anonymous weekly spikes and intervention counts:  
  `Spike in Fake Supplement Claims & Exam-Panic Rumors this week · [FORWARDS_PAUSED] impulsive reactions paused across [PILOT_N] students.`
- This lets student clubs or wellness leads step in **offline** with a quick official clarification or media-literacy workshop.

---

## Slide 5: The Falsifiable Number

### What We Measure
- **12 Seconds of Enforced Friction:** The time delay required before unlocking counter-perspectives or share prompts.
- **Pilot Metrics Format (Un-invented, Honest Placeholders):**
  - Partner Organization: `[PARTNER_NAME]` *(Campus Media Club / Student Council)*
  - Pilot Sample Size: `[PILOT_N]` *(Target: 50–100 students across 2 college departments)*
  - Measured Interventions: `[FORWARDS_PAUSED]` pauses completed vs abandoned.

### What We Explicitly Did NOT Measure (Honesty Boundary)
- We do **not** claim to measure permanent IQ increases or clinical cognitive improvements.
- We do **not** claim a fake "95.5% carbon reduction" against fictitious A100 GPU baselines.
- We do **not** claim an "empirically proven universal agency metric"; our Habit Score is an intentional design choice combining dwell friction, quiz completion, and viewpoint variety.

---

## Slide 6: What We Refuse

```
┌───────────────────────────┬────────────────────────────────────────────────────────┐
│ WE REFUSE                 │ BECAUSE                                                │
├───────────────────────────┼────────────────────────────────────────────────────────┤
│ Censorship or Downranking │ CogniShield never blocks, bans, or deletes original     │
│                           │ content. The original video remains 100% playable.     │
├───────────────────────────┼────────────────────────────────────────────────────────┤
│ Medical / Mental Health   │ We are strictly in the Cognitive stream: detecting     │
│ Diagnosis                 │ digital disinformation and impulsive amplification.    │
├───────────────────────────┼────────────────────────────────────────────────────────┤
│ Fake Carbon Metrics       │ We don't invent GPU energy equations or claim 99.98%   │
│                           │ cuts. We state the architecture: text-first DOM.       │
├───────────────────────────┼────────────────────────────────────────────────────────┤
│ Fake University           │ Session logs are on-device records of user inquiry,    │
│ Accreditation             │ not tamper-evident cryptographic or ESG certificates.  │
├───────────────────────────┼────────────────────────────────────────────────────────┤
│ Hallucinated Citations    │ If an LLM cannot verify an institutional source, it    │
│                           │ outputs "Source not verified — explore further."       │
└───────────────────────────┴────────────────────────────────────────────────────────┘
```

---

## Slide 7: 90-Second Live Demo Script

*A fail-safe live stage sequence that cannot crash even if venue Wi-Fi dies completely:*

### 0:00 – 0:25: The Outrage Clip & Calm Mode (Stage Pack Video 1)
- **Input:** YouTube video — *"AI in Higher Education: Students Turning into Passive Sheep"*
- **Live Behavior:** Ambient HUD glows red. Highlights emotional phrases: *"destroying education"*, *"cheating epidemic"*. Clicking any highlight reveals *why* it triggers System 1 + its neutral rewrite; toggling **Calm Mode** de-sensationalizes the page cleanly.
- **The Intervention:** User opens CogniShield. 
  - Fading Prebunking cue + Socratic Question appear: *“Is the real issue the AI tool itself, or testing methods that rely on memorizing information?”*
  - Action button displays: `Pause 12s to Reflect...` with real live countdown.

### 0:25 – 0:50: The Flip, Public Anchors & Spiral Detection
- **Live Behavior:** At 0 seconds, button turns green: `See Other Perspectives ➔`.
- User clicks "Flip the Feed":
  - Algorithmic related videos are replaced by balanced search queries **plus domain-matched Primary Public-Interest Anchors** (e.g., OECD AI Observatory & EU AI Regulatory Framework):
    1. OECD Future of Work: Empirical knowledge labor census.
    2. Stanford HAI: Socratic AI interlocutors vs passive summarization.
    3. Harvard EdTech: Evaluating reasoning over static essays.
  - Across 3+ consecutive high-heat / miracle-cure / panic videos within 30 minutes, the **Session Spiral Detected** alert and **1-Click Safe Exit** card surface (Tele-MANAS `14416` / EU `116 111` / WHO / NHS / Campus URL) to break the algorithmic loop without diagnosing anyone.
  - User clicks `Explore ↗`: opens YouTube search with zero censorship of the original.

### 0:50 – 1:15: The Negative Control (The Calm Article That Must NOT Light Up)
- **Input:** Calm economic report from BBC or Le Monde — *"Central bank holds rates steady following quarterly review."*
- **Live Behavior:** CogniShield remains calm green (Score 0.0). Zero false-positive highlight spans and zero Safe Exit alarms.
- **Judge Takeaway:** Proves the system doesn't cry wolf on ordinary sober journalism.

### 1:15 – 1:30: The Second Seat (Campus Weather) & Zero-Install Web Checker
- User opens the **Campus Weather** tab (`tab-weather`) in the dashboard to preview anonymous weekly topic spikes (`Fake Supplement Claims`, `Exam-Panic Rumors`), `k >= 5` cohort suppression, and export a zero-PII weekly `.json`/`.txt` snapshot (or demonstrates `src/web-checker/index.html` checking Aarav's WhatsApp forward with zero extension install).
- Closing line: *"CogniShield doesn't fight the algorithm. It upgrades the human."*
