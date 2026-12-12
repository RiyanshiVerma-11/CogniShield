/**
 * CogniShield - Cognitive Behavioral Engine & Dual-Process Scaffolding
 * Inspired by Daniel Kahneman's Dual-Process Theory (System 1 vs System 2)
 * and Frederick's Cognitive Reflection Test (CRT) frameworks.
 * 
 * Implements:
 * 1. Cognitive Agency Habit Score: A heuristic design metric combining dwell time friction,
 *    reflection quiz accuracy, and source perspective diversity. This is an intentional product design
 *    choice to cultivate thoughtful habits, not an established psychological diagnostic scale.
 * 2. The Fading Scaffolding Model: AI hints fade as user agency matures, combating AI over-reliance.
 * 3. 3-Tier Socratic Question Generation & Epistemic Calibration.
 */

class CognitiveEngine {
  constructor() {
    this.TAU_CRITICAL_LATENCY = 12.0; // Seconds required for System 2 analytical activation
    this.DEFAULT_USER_STATS = {
      agencyScore: 50,
      quizzesSolved: 0,
      quizzesAttempted: 0,
      deepSparringCompleted: 0,
      passiveSkips: 0,
      totalDwellSeconds: 0,
      perspectiveDistribution: {
        economic: 0,
        statutory: 0,
        socio_ethical: 0,
        empirical: 0
      }
    };
  }

  /**
   * Formal Behavioral Agency Calculation:
   * CAS(t) = [0.40 * min(1, Δt / τ_crit) + 0.35 * CRT_accuracy + 0.25 * (H / H_max)] * 100
   * 
   * @param {number} dwellTime - Seconds user paused to evaluate before reacting.
   * @param {number} correctQuizzes - Count of correct fallacy / assumption identifications.
   * @param {number} totalQuizzes - Total micro-quizzes attempted.
   * @param {Object} perspectiveCounts - Distribution across epistemic archetypes.
   */
  calculateAgencyScore(dwellTime, correctQuizzes, totalQuizzes, perspectiveCounts) {
    // 1. Epistemic Latency Component (System 1 Impulsivity vs System 2 Deliberation)
    const latencyRatio = Math.min(1.0, Math.max(0, dwellTime / this.TAU_CRITICAL_LATENCY));

    // 2. Cognitive Reflection Accuracy (Ability to spot intuitive cognitive traps)
    const crtAccuracy = totalQuizzes > 0 ? (correctQuizzes / totalQuizzes) : 0;

    // 3. Shannon Entropy of Perspective Exposure (Diversity of ideological / factual inputs)
    const entropy = this.calculatePerspectiveEntropy(perspectiveCounts);
    const maxEntropy = Math.log2(4); // 4 archetypes: economic, statutory, socio_ethical, empirical
    const normalizedEntropy = maxEntropy > 0 ? (entropy / maxEntropy) : 0.5;

    // Weighted Synthesis
    const compositeScore = (
      0.40 * latencyRatio +
      0.35 * crtAccuracy +
      0.25 * normalizedEntropy
    ) * 100;

    return Math.round(Math.min(100, Math.max(0, compositeScore)));
  }

  /**
   * Computes Shannon Entropy: H = - sum(p_i * log2(p_i))
   */
  calculatePerspectiveEntropy(distribution) {
    if (!distribution) return 0;
    const counts = Object.values(distribution);
    const total = counts.reduce((acc, c) => acc + c, 0);
    if (total === 0) return 0;

    let entropy = 0;
    for (const count of counts) {
      if (count > 0) {
        const p = count / total;
        entropy -= p * Math.log2(p);
      }
    }
    return entropy;
  }

  /**
   * The Fading Scaffolding Principle (Vygotskian Cognitive Development)
   * As the user's agency score rises, AI intervention dynamically decreases:
   * - Novice (0-40): Full hints, fallacy definitions, multiple-choice options.
   * - Intermediate (41-75): Minimal hints, prompt-based open questions.
   * - Advanced (76-100): Zero hints, unassisted critical prompt for independent scrutiny.
   */
  getScaffoldingLevel(agencyScore) {
    if (agencyScore < 40) {
      return {
        tier: "Full Scaffolding",
        showDefinitions: true,
        showMultipleChoice: true,
        hintIntensity: "high",
        message: "Guiding your analysis: Identify the cognitive hook below."
      };
    } else if (agencyScore <= 75) {
      return {
        tier: "Fading Assistance",
        showDefinitions: false,
        showMultipleChoice: true,
        hintIntensity: "medium",
        message: "Test your reflex: Can you spot the unstated premise?"
      };
    } else {
      return {
        tier: "Autonomous Agency",
        showDefinitions: false,
        showMultipleChoice: false,
        hintIntensity: "zero",
        message: "Autonomous mode: Formulate your own counter-hypothesis."
      };
    }
  }

  /**
   * Socratic Question Bank tailored by Epistemic Category
   */
  getSocraticQuestions(category, lang = "en") {
    const questions = {
      en: {
        outrage_anger: [
          "What concrete evidence is provided beyond high-arousal emotional language?",
          "How would this argument sound if all loaded adjectives were replaced with neutral verbs?",
          "Who benefits financially or politically when readers feel outrage over this specific topic?"
        ],
        false_certainty: [
          "What unstated assumptions must be accepted for this 'certain' conclusion to hold?",
          "What peer-reviewed counter-evidence or minority consensus is omitted here?",
          "Under what specific edge conditions would this argument completely fail?"
        ],
        tribal_polarization: [
          "How would a good-faith representative of the opposing side summarize their own position?",
          "Are complex systemic incentives being oversimplified into 'good vs bad actors'?",
          "What shared goals or common ground between both factions are being ignored?"
        ]
      },
      de: {
        outrage_anger: [
          "Welche sachlichen Belege werden geliefert, wenn man die emotionale Sprache weglässt?",
          "Wer profitiert politisch oder finanziell von der Empörung über diesen Beitrag?",
          "Wie würde das Argument klingen, wenn es sachlich und nüchtern formuliert wäre?"
        ],
        false_certainty: [
          "Welche unausgesprochenen Prämissen müssen zutreffen, damit dieses Fazit stimmt?",
          "Welche wissenschaftlichen Gegenargumente werden in dieser Darstellung verschwiegen?",
          "In welchem Kontext würde diese pauschale Behauptung nicht mehr zutreffen?"
        ],
        tribal_polarization: [
          "Wie würde ein seriöser Vertreter der Gegenseite dieses Problem beschreiben?",
          "Werden hier komplexe Sachverhalte unzulässig auf ein simples Feindbild reduziert?",
          "Welche gemeinsamen Interessen beider Seiten werden systematisch ausgeblendet?"
        ]
      },
      fr: {
        outrage_anger: [
          "Quelles preuves concrètes restent-elles si l'on retire tout le vocabulaire émotionnel ?",
          "Qui bénéficie financièrement ou politiquement de l'indignation suscitée par ce sujet ?",
          "Comment cet argument serait-il formulé dans un rapport scientifique neutre ?"
        ],
        false_certainty: [
          "Quelles hypothèses implicites faut-il accepter pour valider cette conclusion absolue ?",
          "Quelles données contradictoires ont été délibérément omises dans cette présentation ?",
          "Dans quelles circonstances spécifiques cette affirmation deviendrait-elle fausse ?"
        ],
        tribal_polarization: [
          "Comment un représentant raisonnable de la partie adverse défendrait-il sa position ?",
          "Ce discours ne réduit-il pas un problème systémique à une opposition binaire 'bons contre méchants' ?",
          "Quels points d'accord ou compromis possibles sont ici ignorés ?"
        ]
      }
    };

    const langBank = questions[lang] || questions.en;
    return langBank[category] || langBank.outrage_anger;
  }

  /**
   * Generates a structured Counter-Perspective Feed (Flip the Feed / CogniFlip)
   * Inverts recommendation bias and provides 3-5 counter-perspective search query suggestions.
   * Note: These are suggested search topics, not pre-verified video links.
   * 
   * @param {Object} videoContext - Context object containing title, url, tags, description.
   * @param {Object} dossier - Optional pre-matched dossier from OfflineCacheManager.
   * @param {Object} offlineManager - Optional offline manager instance (for node/test injection).
   */
  generateCounterPerspectiveFeed(videoContext = {}, dossier = null, offlineManager = null) {
    const title = (videoContext && videoContext.title) ? videoContext.title : (dossier ? dossier.title : "Contemporary Video Debate");
    
    // Resolve offline cache manager
    let mgr = offlineManager;
    if (!mgr) {
      if (typeof window !== "undefined" && window.CogniShieldOffline) {
        mgr = window.CogniShieldOffline;
      } else if (typeof global !== "undefined" && global.CogniShieldOffline) {
        mgr = global.CogniShieldOffline;
      }
    }

    let activeDossier = dossier;
    if (!activeDossier && mgr && typeof mgr.matchDossier === "function") {
      activeDossier = mgr.matchDossier(title, videoContext);
    }

    let rawRecs = [];
    if (mgr && typeof mgr.getCounterRecommendations === "function") {
      rawRecs = mgr.getCounterRecommendations(activeDossier, title);
    } else if (activeDossier && Array.isArray(activeDossier.counter_recommendations)) {
      rawRecs = activeDossier.counter_recommendations;
    } else {
      const safeTruncate = (s, len) => {
        if (!s || s.length <= len) return s;
        const sub = s.slice(0, len);
        const sp = sub.lastIndexOf(" ");
        return (sp > 8 ? sub.slice(0, sp) : sub) + "...";
      };
      const cleanT = safeTruncate(title, 45);
      rawRecs = [
        {
          title: `Empirical Fact-Check & Data: ${cleanT}`,
          source: "Institutional Economics & Science Review",
          archetype: "Empirical Baseline",
          badge: "Search Suggestion",
          rationale: "Examines baseline methodology, sample sizes, and verifiable facts before accepting viral claims.",
          searchQuery: `${title} empirical data statistics studies analysis`,
          isSearchUrl: true
        },
        {
          title: `The Direct Counter-Argument: Why the Consensus Challenges ${cleanT}`,
          source: "Domain Policy & Ethics Review",
          archetype: "Direct Counter-Thesis",
          badge: "Search Suggestion",
          rationale: "Explores competing viewpoints and trade-offs that algorithmic recommendation systems systematically omit.",
          searchQuery: `${title} why consensus disagree counter argument debate`,
          isSearchUrl: true
        },
        {
          title: `The Hidden Opportunities & Positive Side of ${cleanT}`,
          source: "Global Innovation & Technology Review",
          archetype: "Systemic Trade-Offs",
          badge: "Search Suggestion",
          rationale: "Surfaces constructive upsides, overlooked opportunities, or alternative economic solutions.",
          searchQuery: `${title} positive benefits opportunities constructive solutions`,
          isSearchUrl: true
        },
        {
          title: `Regulatory & Institutional Realities: Legal Frameworks Surrounding ${cleanT}`,
          source: "International Statutory Observatory",
          archetype: "Regulatory Framework",
          badge: "Search Suggestion",
          rationale: "Examines how national and international regulations, liability laws, and standards govern this issue.",
          searchQuery: `${title} legal regulations policy frameworks court analysis`,
          isSearchUrl: true
        },
        {
          title: `Longitudinal Context: How History Explains ${cleanT}`,
          source: "Historical & Societal Archive",
          archetype: "Historical Precedent",
          badge: "Search Suggestion",
          rationale: "Provides historical perspective to prevent knee-jerk panic and evaluate systemic drivers.",
          searchQuery: `${title} historical precedent past lessons structural deep dive`,
          isSearchUrl: true
        }
      ];
    }

    const recommendations = rawRecs.map((rec) => {
      const q = rec.searchQuery || rec.title;
      return {
        ...rec,
        searchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`
      };
    });

    const detectedBias = activeDossier ? (activeDossier.bias_category || "algorithmic_echo") : "algorithmic_echo";
    const sourcePerspective = activeDossier ? (activeDossier.source_perspective || "Dominant Algorithmic Narrative") : "Dominant Algorithmic Narrative";
    const counterStance = (activeDossier && activeDossier.hidden_counter_perspectives && activeDossier.hidden_counter_perspectives[0])
      ? activeDossier.hidden_counter_perspectives[0].label
      : "Multi-Perspective Epistemic Scrutiny";
    const publicInterestAnchors = this.getPublicInterestAnchors(title);

    return {
      activeVideoTitle: title,
      detectedBias,
      sourcePerspective,
      counterStance,
      recommendations,
      publicInterestAnchors,
      agencyRewardPoints: 5,
      timestamp: Date.now()
    };
  }

  /**
   * Upgrade 1: Session-Level Cognitive Spiral Detector
   * Inspects recent browsing sessions within a time window to detect consecutive
   * high-heat or single-bias rabbit holes ("spirals") across pages/videos.
   */
  detectCognitiveSpiral(sessions = [], options = {}) {
    const windowMinutes = options.windowMinutes || 30;
    const minStreak = options.minStreak || 3;
    const heatThreshold = options.heatThreshold || 4.0;
    const now = options.now || Date.now();
    const cutoff = now - windowMinutes * 60 * 1000;

    if (!Array.isArray(sessions) || sessions.length === 0) {
      return { isSpiral: false, streakCount: 0, severity: "none", dominantBias: "neutral", avgIntensity: 0, summary: "" };
    }

    const recent = sessions
      .filter(s => s && typeof s.timestamp === "number" && s.timestamp >= cutoff)
      .sort((a, b) => b.timestamp - a.timestamp);

    if (recent.length < minStreak) {
      return { isSpiral: false, streakCount: 0, severity: "none", dominantBias: "neutral", avgIntensity: 0, summary: "" };
    }

    // Measure consecutive streak of high-heat or same non-neutral bias category from most recent item
    const firstBias = recent[0].biasCategory && recent[0].biasCategory !== "neutral" ? recent[0].biasCategory : null;
    let streakCount = 0;
    let intensitySum = 0;
    const biasCounts = {};

    for (const s of recent) {
      const heat = typeof s.emotionalIntensity === "number" ? s.emotionalIntensity : 0;
      const bias = s.biasCategory && s.biasCategory !== "neutral" ? s.biasCategory : null;
      const matchesHeat = heat >= heatThreshold;
      const matchesSameBias = firstBias && bias === firstBias;

      if (matchesHeat || matchesSameBias) {
        streakCount++;
        intensitySum += heat;
        if (bias) biasCounts[bias] = (biasCounts[bias] || 0) + 1;
      } else {
        break;
      }
    }

    const isSpiral = streakCount >= minStreak;
    const avgIntensity = streakCount > 0 ? Math.round((intensitySum / streakCount) * 10) / 10 : 0;
    const dominantBias = Object.entries(biasCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || firstBias || "outrage_anger";
    const severity = !isSpiral ? "none" : (streakCount >= 5 || avgIntensity >= 6.5 ? "high" : "moderate");
    const biasLabel = dominantBias.replace(/_/g, " ");

    const summary = isSpiral
      ? `Spiral Alert: ${streakCount} consecutive high-arousal (${biasLabel}) items in the last ${windowMinutes} min (avg heat ${avgIntensity}/10).`
      : "";

    return { isSpiral, streakCount, severity, dominantBias, avgIntensity, summary };
  }

  /**
   * Upgrade 2a: Vygotskian Fading Prebunking Prompt
   * Shows full tactic prebunking for novices, minimal cues for intermediate users,
   * and fades away completely for Autonomous Agency users.
   */
  getPrebunkingPrompt(biasCategory = "outrage_anger", agencyScore = 50) {
    const scaffold = this.getScaffoldingLevel(agencyScore);
    const tacticNames = {
      outrage_anger: "Outrage Framing",
      false_certainty: "False Certainty",
      tribal_polarization: "Us-vs-Them Polarization",
      urgency_panic: "Manufactured Urgency"
    };
    const tactic = tacticNames[biasCategory] || "Emotional Framing";

    if (scaffold.hintIntensity === "zero") {
      return {
        tier: scaffold.tier,
        showHint: false,
        tactic,
        text: "Autonomous Agency: Prebunking hints faded — verify independently."
      };
    }

    if (scaffold.hintIntensity === "high") {
      return {
        tier: scaffold.tier,
        showHint: true,
        tactic,
        text: `Prebunking Guide (${tactic}): Spot emotional hooks first, then check 1 primary institutional source before sharing.`
      };
    }

    return {
      tier: scaffold.tier,
      showHint: true,
      tactic,
      text: `Prebunking Cue (${tactic}): What key evidence or trade-off is left out here?`
    };
  }

  /**
   * Upgrade 2b: Domain-Matched Vetted Public-Interest Anchors (WHO/NHS/OECD/IEA/EU/Pew)
   * Returns stable official hub links ONLY when the topic matches that domain.
   */
  getPublicInterestAnchors(topicText = "") {
    const t = (topicText || "").toLowerCase();
    if (!t.trim()) return [];

    const anchors = [];
    if (/(health|vaccine|medical|disease|virus|pandemic|cancer|mental|nutrition|hospital|drug|medicine)/i.test(t)) {
      anchors.push(
        { name: "WHO Health Topics", org: "World Health Organization", url: "https://www.who.int/health-topics", note: "Official global public-health reference hub" },
        { name: "NHS Health A–Z", org: "UK National Health Service", url: "https://www.nhs.uk/conditions/", note: "Evidence-based clinical guidance" }
      );
    }
    if (/(ai|artificial intelligence|automation|job|jobs|labor|labour|economy|inflation|gdp|workforce|superintelligence|tech)/i.test(t)) {
      anchors.push(
        { name: "OECD AI & Policy Observatory", org: "OECD", url: "https://www.oecd.org/en/topics/artificial-intelligence.html", note: "Cross-country empirical & economic data" },
        { name: "EU AI Regulatory Framework", org: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", note: "Official statutory governance framework" }
      );
    }
    if (/(climate|energy|renewable|solar|wind|carbon|emission|grid|nuclear|warming)/i.test(t)) {
      anchors.push(
        { name: "IEA Energy Data & Topics", org: "International Energy Agency", url: "https://www.iea.org/topics", note: "Official global energy & grid statistics" },
        { name: "IPCC Assessment Reports", org: "UN IPCC", url: "https://www.ipcc.ch/reports/", note: "Peer-reviewed climate science syntheses" }
      );
    }
    if (anchors.length === 0 && /(election|vote|poll|policy|law|court|government|regulation|parliament|congress)/i.test(t)) {
      anchors.push(
        { name: "Pew Research Center", org: "Pew Research", url: "https://www.pewresearch.org/", note: "Nonpartisan public-opinion & demographic data" }
      );
    }

    return anchors.slice(0, 2);
  }

  /**
   * Classifies CONTENT (never user mental health) into coarse anonymous topic buckets
   * for Safe Exit routing and Campus Weather Report aggregation.
   */
  classifyContentRiskTopic(text = "") {
    const t = (text || "").toLowerCase();
    if (!t.trim()) return "general";

    if (/(miracle cure|miracle diet|secret cure|cure overnight|magic pill|secret detox|doctors hate|big pharma|100% natural cure|supplement scam|toxic vaccine|wunderheilmittel|remède miracle|weight loss hack|cure cancer|cure anxiety)/i.test(t)) {
      return "fake_health_cure";
    }
    if (/(exams?\s*(cancelled|canceled|postponed|leaked)|paper leaked|question paper|server breach|university shut ?down|forward to every|campus lockdown rumor|prüfungen abgesagt|examens annulés)/i.test(t)) {
      return "exam_panic_rumor";
    }
    if (/(hopeless|can'?t go on|no reason to live|end it all|self[- ]harm|suicid|panic attack|breaking down|everyone hates me|overwhelming distress|burnout crisis|feel like giving up)/i.test(t)) {
      return "distress_crisis_loop";
    }
    if (/(guaranteed \d+% return|zero downside risk|get rich quick|crypto crash imminent|withdraw your money|financial ruin tomorrow|instant profit scheme)/i.test(t)) {
      return "financial_fomo";
    }
    if (/(outrage|treason|traitor|corrupt elite|collapse imminent|before it'?s deleted|urgent alert|widespread panic|hoax|volksverrat|scandale absolu|complot)/i.test(t)) {
      return "civic_outrage";
    }
    return "general";
  }

  /**
   * Human-readable labels & counselor workshop prompts for coarse anonymous topic buckets.
   */
  getRiskTopicMeta(topicBucket = "general") {
    const meta = {
      fake_health_cure: {
        label: "Fake Health & Supplement Claims",
        shortLabel: "Fake Cure / Supplement Hype",
        workshopAction: "Share verified WHO/NHS nutrition & supplement myth-buster infographic in campus channels."
      },
      exam_panic_rumor: {
        label: "Exam & Campus Panic Rumors",
        shortLabel: "Exam / Admin Panic Rumors",
        workshopAction: "Post a pinned official registrar verification channel reminder before exam week."
      },
      distress_crisis_loop: {
        label: "High-Panic & Fear-Bait Algorithm Loops",
        shortLabel: "Panic / Distress Algorithm Loops",
        workshopAction: "Run a campus media-literacy briefing on breaking panic loops and share optional support channels (Tele-MANAS 14416 / 116 111)."
      },
      financial_fomo: {
        label: "Financial & Crypto Scam FOMO",
        shortLabel: "Financial / Scam FOMO",
        workshopAction: "Host a 15-min peer briefing on guaranteed-return & internship fee scams."
      },
      civic_outrage: {
        label: "High-Arousal Outrage & Fear Loops",
        shortLabel: "Outrage & Polarization Loops",
        workshopAction: "Run a quick 'Pause 12s Before Forwarding' media literacy exercise in student clubs."
      },
      general: {
        label: "General Web Reading",
        shortLabel: "General Reading",
        workshopAction: "Continue standard critical-thinking and multi-perspective reading habits."
      }
    };
    return meta[topicBucket] || meta.general;
  }

  /**
   * Returns vetted, non-diagnostic 1-click real-world off-ramp links localized by timezone/locale.
   * Never diagnoses the user; connects feed loops strictly to optional public support & verified medical hubs.
   */
  getSafeExitResources(topicBucket = "general", options = {}) {
    let locale = options.locale || "";
    let timeZone = options.timeZone || "";
    try {
      if (!locale && typeof navigator !== "undefined" && navigator.language) {
        locale = navigator.language;
      }
      if (!timeZone && typeof Intl !== "undefined" && Intl.DateTimeFormat) {
        timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      }
    } catch (_) {}

    const isIndia = /kolkata|calcutta|india/i.test(timeZone) || /(-in$|^hi\b)/i.test(locale);
    const isEurope = /europe\//i.test(timeZone) || /^(de|fr|es|it|nl|pl|sv|pt)/i.test(locale);

    const safeCampusUrl = (typeof options.campusSupportUrl === "string" && /^https?:\/\/|^tel:/i.test(options.campusSupportUrl.trim()))
      ? options.campusSupportUrl.trim()
      : "";

    const links = [];

    if (topicBucket === "fake_health_cure") {
      links.push(
        {
          id: "who_health",
          label: "WHO Health Facts",
          sublabel: "World Health Organization guidance",
          url: "https://www.who.int/health-topics",
          kind: "verified_info"
        },
        {
          id: "nhs_az",
          label: "NHS Conditions A–Z",
          sublabel: "Evidence-based clinical reference",
          url: "https://www.nhs.uk/conditions/",
          kind: "verified_info"
        }
      );
    }

    const indiaHelpline = {
      id: "tele_manas",
      label: "Tele-MANAS 14416 (India)",
      sublabel: "24/7 free & confidential govt. support",
      url: "https://telemanas.mohfw.gov.in/",
      telUrl: "tel:14416",
      kind: "helpline"
    };

    const euHelpline = {
      id: "eu_116111",
      label: "Helpline 116 111 (Europe)",
      sublabel: "Free confidential youth support",
      url: "https://childhelplineinternational.org/",
      telUrl: "tel:116111",
      kind: "helpline"
    };

    const globalHelpline = {
      id: "find_helpline",
      label: "Find A Helpline (Global)",
      sublabel: "Free confidential local support directory",
      url: "https://findahelpline.com/",
      kind: "helpline"
    };

    if (isIndia) {
      links.push(indiaHelpline, euHelpline);
    } else if (isEurope) {
      links.push(euHelpline, indiaHelpline);
    } else {
      links.push(indiaHelpline, euHelpline, globalHelpline);
    }

    if (safeCampusUrl) {
      links.push({
        id: "campus_counseling",
        label: "Campus Counseling & Support",
        sublabel: "Optional campus helpdesk / student support",
        url: safeCampusUrl,
        kind: "campus"
      });
    } else if (topicBucket !== "fake_health_cure") {
      links.push({
        id: "who_public",
        label: "WHO Public Health Info",
        sublabel: "Non-algorithmic institutional reference",
        url: "https://www.who.int/health-topics",
        kind: "verified_info"
      });
    }

    return {
      regionDetected: isIndia ? "India" : (isEurope ? "Europe" : "International"),
      resources: links.slice(0, 4)
    };
  }

  /**
   * Evaluates whether a student has entered a 3+ high-panic / fake health-cure / distress video loop
   * within a session window, surfacing a calm non-diagnostic Safe Exit card.
   */
  evaluateSafeExit(sessions = [], currentContext = {}, options = {}) {
    const windowMinutes = options.windowMinutes || 30;
    const minLoopCount = options.minLoopCount || 3;
    const now = options.now || Date.now();
    const cutoff = now - windowMinutes * 60 * 1000;

    const currentText = `${currentContext.title || ""} ${currentContext.textPayload || ""}`.trim();
    const currentTopic = currentContext.contentRiskTopic && currentContext.contentRiskTopic !== "general"
      ? currentContext.contentRiskTopic
      : this.classifyContentRiskTopic(currentText);
    const currentIntensity = typeof currentContext.emotionalIntensity === "number" ? currentContext.emotionalIntensity : 0;

    const spiral = this.detectCognitiveSpiral(sessions, {
      windowMinutes,
      minStreak: minLoopCount,
      heatThreshold: 4.0,
      now
    });

    const recent = Array.isArray(sessions)
      ? sessions
          .filter(s => s && typeof s.timestamp === "number" && s.timestamp >= cutoff)
          .sort((a, b) => b.timestamp - a.timestamp)
      : [];

    // Count recent high-panic, fake-cure, exam-panic, or distress items in the session window
    const highRiskBuckets = new Set(["fake_health_cure", "exam_panic_rumor", "distress_crisis_loop", "financial_fomo"]);
    let loopCount = 0;
    const bucketTallies = {};

    for (const s of recent) {
      const sTopic = s.contentRiskTopic && s.contentRiskTopic !== "general"
        ? s.contentRiskTopic
        : this.classifyContentRiskTopic(s.title || "");
      const heat = typeof s.emotionalIntensity === "number" ? s.emotionalIntensity : 0;
      const isUrgency = s.biasCategory === "urgency_panic";
      const isPanicOrCure = highRiskBuckets.has(sTopic) || isUrgency || heat >= 5.0;

      if (isPanicOrCure) {
        loopCount++;
        const bucketKey = sTopic !== "general" ? sTopic : "civic_outrage";
        bucketTallies[bucketKey] = (bucketTallies[bucketKey] || 0) + 1;
      } else {
        break;
      }
    }

    if (currentTopic !== "general" && (highRiskBuckets.has(currentTopic) || currentIntensity >= 5.0)) {
      bucketTallies[currentTopic] = (bucketTallies[currentTopic] || 0) + 1;
    }

    const dominantTopic = Object.entries(bucketTallies).sort((a, b) => b[1] - a[1])[0]?.[0] || currentTopic || "general";
    const loopTriggered = loopCount >= minLoopCount || (spiral.isSpiral && (spiral.severity === "high" || spiral.dominantBias === "urgency_panic" || highRiskBuckets.has(dominantTopic)));

    if (!loopTriggered) {
      return {
        showSafeExit: false,
        singleItemHealthCheck: currentTopic === "fake_health_cure" && currentIntensity >= 4.0,
        loopCount,
        topicBucket: dominantTopic,
        headline: "",
        guidance: "",
        disclaimer: "CogniShield never diagnoses individuals — Safe Exit activates only on repetitive high-panic feed loops.",
        resources: currentTopic === "fake_health_cure" ? this.getSafeExitResources("fake_health_cure", options).resources : []
      };
    }

    const effectiveTopic = dominantTopic === "general" ? "distress_crisis_loop" : dominantTopic;
    const pack = this.getSafeExitResources(effectiveTopic, options);

    let headline = "3+ high-panic / distress items served in one session";
    let guidance = "Feeds amplify fear and urgency to bypass deliberate thinking. CogniShield never diagnoses you and blocks nothing — exit the loop via verified public sources or free human support:";

    if (effectiveTopic === "fake_health_cure") {
      headline = "3+ unverified health-cure claims served in a row";
      guidance = "Algorithmic miracle-cure loops push false urgency before facts can be checked. CogniShield never gives medical advice — verify with WHO/NHS or use real support if needed:";
    } else if (effectiveTopic === "exam_panic_rumor") {
      headline = "3+ campus or exam-panic rumors served in a row";
      guidance = "Urgent exam and server-breach rumors spread fastest when platforms optimize for alarm. Check your official university notice or pause before forwarding to classmates:";
    }

    return {
      showSafeExit: true,
      singleItemHealthCheck: false,
      loopCount: Math.max(loopCount, spiral.streakCount || 0),
      topicBucket: effectiveTopic,
      regionDetected: pack.regionDetected,
      headline,
      guidance,
      disclaimer: "Stream 1 Cognitive Off-Ramp · Non-diagnostic · Zero browsing data leaves your device.",
      resources: pack.resources
    };
  }
}

// Export for browser and node environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { CognitiveEngine };
} else {
  window.CogniShieldCognitive = new CognitiveEngine();
}

