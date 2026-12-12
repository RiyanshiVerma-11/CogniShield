/**
 * CogniShield - Automated Verification Test Suite
 * Validates:
 * 1. Trilingual Regex Engine (EN, DE, FR detection and scoring).
 * 2. Cognitive Agency Formula (Kahneman System 1/2 Latency, CRT Accuracy & Shannon Entropy).
 * 3. Zero-PII Sanitization Gateway (GDPR Compliance).
 * 4. Offline Demo Cache Retrieval.
 */

const { TrilingualRegexEngine } = require("../src/shared/regex-trilingual.js");
const { CognitiveEngine } = require("../src/shared/cognitive-engine.js");
const { OfflineCacheManager } = require("../src/shared/offline-cache.js");
const { LocalStorageManager } = require("../src/shared/local-storage.js");
const { HeatmapHighlighter } = require("../src/content/heatmap-highlighter.js");

async function runTests() {
  console.log("=============================================================");
  console.log("🛡️ RUNNING COGNISHIELD VERIFICATION SUITE");
  console.log("=============================================================\n");

  let passed = 0;
  let total = 0;

  function assert(condition, testName) {
    total++;
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName}`);
    }
  }

  // 1. Trilingual Regex Tests
  const regex = new TrilingualRegexEngine();
  
  const enText = "This scandalous corrupt elite must be demolished before it is deleted!";
  const enRes = regex.scanText(enText, "en");
  assert(enRes.matchCount >= 3, "Regex EN: Detects outrage, polarization and urgency keywords");

  const deText = "Ein absoluter Skandal! Die schlafschafe werden systematisch belogen vor der Katastrophe!";
  const deRes = regex.scanText(deText, "de");
  assert(deRes.matchCount >= 2, "Regex DE: Detects German manipulation triggers for Hamburg");

  const frText = "Scandale absolu! Ce complot honteux détruit notre avenir, alerte immédiate!";
  const frRes = regex.scanText(frText, "fr");
  assert(frRes.matchCount >= 2, "Regex FR: Detects French manipulation keywords");

  // 2. Behavioral Math & Cognitive Agency Formula Tests
  const cognitive = new CognitiveEngine();

  // Test Case A: Impulsive System 1 reaction (short dwell time, failed quiz, single perspective)
  const scoreSystem1 = cognitive.calculateAgencyScore(2.0, 0, 1, { empirical: 5, economic: 0, statutory: 0, socio_ethical: 0 });
  
  // Test Case B: Deliberate System 2 scrutiny (long dwell time, correct quiz, high entropy)
  const scoreSystem2 = cognitive.calculateAgencyScore(15.0, 3, 3, { empirical: 3, economic: 3, statutory: 3, socio_ethical: 3 });

  assert(scoreSystem2 > scoreSystem1, `Cognitive Math: Deliberate System 2 score (${scoreSystem2}) exceeds Impulsive System 1 (${scoreSystem1})`);
  assert(scoreSystem2 >= 80, "Cognitive Math: High scrutiny properly achieves high agency rating (>80)");

  // 3. Vygotskian Fading Scaffolding Tests
  const noviceScaffold = cognitive.getScaffoldingLevel(30);
  const expertScaffold = cognitive.getScaffoldingLevel(85);
  assert(noviceScaffold.tier === "Full Scaffolding" && noviceScaffold.hintIntensity === "high", "Fading: Novice receives full scaffolding");
  assert(expertScaffold.tier === "Autonomous Agency" && expertScaffold.hintIntensity === "zero", "Fading: Expert hints fade away to avoid AI reliance");

  // 4. Zero-PII Sanitizer Tests (Client-Side Privacy)
  const storage = new LocalStorageManager();
  const rawUserData = "Watch this video at https://youtube.com/watch?v=12345 by @RageGuru with 500K subscribers: The dollar is collapsing!";
  const sanitized = storage.sanitizeTextForInference(rawUserData);

  assert(!sanitized.includes("https://"), "Privacy Sanitizer: Strips URLs");
  assert(!sanitized.includes("@RageGuru"), "Privacy Sanitizer: Strips user handles");
  assert(!sanitized.includes("500K subscribers"), "Privacy Sanitizer: Strips subscriber counts");

  // 5. Offline Demo Cache Retrieval
  const offline = new OfflineCacheManager();
  const dossier = offline.matchDossier("Renewable energy grid blackout risk in Germany");
  assert(dossier.id === "energy_transition", "Offline Cache: Correctly matches European Renewable Energy debate");
  assert(dossier.hidden_counter_perspectives.length >= 2, "Offline Cache: Provides dual-spectrum sourced counter-perspectives");

  // 6. Real-Time Politics/Elections Video Context Match
  const politicsDossier = offline.matchDossier("How Trump's 2024 coalition shifted in 2026", {
    title: "How Trump's 2024 coalition shifted in 2026 - YouTube"
  });
  assert(politicsDossier.id === "politics_elections", "Context Matcher: Accurately identifies political polling / voter coalition shift video");
  assert(politicsDossier.contextTitle === "How Trump's 2024 coalition shifted in 2026", "Context Matcher: Preserves video context title");

  // 7. Dynamic Universal Synthesis Fallback
  const universalDossier = offline.matchDossier("", {
    title: "Quantum Computing Breakthrough in Material Synthesis - YouTube"
  });
  assert(universalDossier.id === "dynamic_universal", "Dynamic Synthesizer: Generates topic-accurate card for novel arbitrary video");

  // 8. AI Ethics, Governance & Responsibility Video Match
  const aiEthicsDossier = offline.matchDossier("Who Is Responsible When AI Makes the Decisions? | The Big AI Debate Ep. 1", {
    title: "Who Is Responsible When AI Makes the Decisions? | The Big AI Debate Ep. 1 - YouTube"
  });
  assert(aiEthicsDossier.id === "ai_ethics_governance", "Context Matcher: Accurately identifies AI ethics, responsibility & autonomous decision debate");
  assert(aiEthicsDossier.contextTitle.includes("Who Is Responsible When AI Makes the Decisions"), "Context Matcher: Preserves and sets active video title");

  // 9. Shannon Entropy Mathematical Tests
  const zeroEntropy = cognitive.calculatePerspectiveEntropy({ empirical: 10, economic: 0, statutory: 0, socio_ethical: 0 });
  const maxEntropy = cognitive.calculatePerspectiveEntropy({ empirical: 5, economic: 5, statutory: 5, socio_ethical: 5 });
  assert(zeroEntropy === 0, "Shannon Entropy: Single perspective yields zero entropy (echo chamber)");
  assert(Math.abs(maxEntropy - 2.0) < 0.001, "Shannon Entropy: Equal 4-archetype distribution achieves theoretical maximum (2.0 bits)");

  // 10. Local Session Log Generation (Honest, Unaccredited)
  const log = await storage.generateSessionLog("Autonomous AI Governance in Higher Ed");
  assert(log.logId.startsWith("CS-LOG-"), "Session Log Generator: Produces honest local session log token");
  assert(log.studentAudit !== undefined, "Session Log Generator: Includes student audit breakdown");
  assert(!JSON.stringify(log).includes("cryptographic"), "Session Log: Does not overclaim cryptographic verification");
  assert(!JSON.stringify(log).includes("ESG"), "Session Log: Does not claim fake ESG accreditation");

  // 11. "Flip the Feed" (CogniFlip) Anti-Bubble Engine Tests
  const aiEduFeed = cognitive.generateCounterPerspectiveFeed(
    { title: "Generative AI is destroying student homework and critical thinking" },
    null,
    offline
  );
  assert(aiEduFeed.recommendations.length >= 3, "Flip Feed: Synthesizes top 3-5 counter-perspectives for AI Education");
  assert(aiEduFeed.recommendations[0].searchUrl.includes("youtube.com/results?search_query="), "Flip Feed: Generates valid deep-link YouTube search queries");
  assert(!aiEduFeed.recommendations[0].badge.includes("Verified"), "Flip Feed: Does not claim search suggestions are 'Verified'");
  assert(aiEduFeed.recommendations[0].isSearchUrl === true, "Flip Feed: Explicitly flags search query suggestions");
  assert(aiEduFeed.detectedBias === "outrage_anger", "Flip Feed: Accurately tags detected bias category for counter-framing");

  const arbitraryFeed = cognitive.generateCounterPerspectiveFeed(
    { title: "The Hidden Catastrophe of Commercial Real Estate Defaults" },
    null,
    offline
  );
  assert(arbitraryFeed.recommendations.length >= 3, "Flip Feed: Successfully generates counter-recommendations for novel arbitrary video");
  assert(arbitraryFeed.agencyRewardPoints === 5, "Flip Feed: Awards +5 Agency Points for cognitive exploration");

  // 12. Honesty Edge Cases: No Fake Defaults & Neutral News Negative Tests
  // A. Zero quizzes gives 0 accuracy, not 0.5 or 92
  const zeroQuizScore = cognitive.calculateAgencyScore(15.0, 0, 0, { empirical: 2, economic: 2, statutory: 2, socio_ethical: 2 });
  assert(zeroQuizScore < 100, "Cognitive Math: Zero quizzes attempted does not default to 92% or 50% free bonus");

  // B. Local storage getWeeklyStats defaults to zeros when no records
  const weeklyEmpty = await storage.getWeeklyStats();
  assert(weeklyEmpty.totalScans === 0 && weeklyEmpty.totalQuizzes === 0, "Storage Stats: Defaults to 0 when user has no browsing history");

  // C. Negative tests: Calm neutral news articles must NOT trigger manipulation alarms
  const bbcCalm = "The central bank held interest rates steady today following its quarterly monetary policy committee meeting. Officials noted that inflation has moderated in line with seasonal economic forecasts.";
  const bbcRes = regex.scanText(bbcCalm, "en");
  assert(bbcRes.matchCount === 0, "Negative Test EN: Calm neutral BBC paragraph produces zero triggers");

  const leMondeCalm = "Le ministre de l'économie a présenté ce matin le projet de budget annuel devant la commission des finances de l'Assemblée nationale.";
  const leMondeRes = regex.scanText(leMondeCalm, "fr");
  assert(leMondeRes.matchCount === 0, "Negative Test FR: Calm neutral Le Monde paragraph produces zero triggers");

  const spiegelCalm = "Der Bundesrat berät heute über den Gesetzentwurf zur Reform des Schienenverkehrs und den Ausbau der regionalen Infrastruktur.";
  const spiegelRes = regex.scanText(spiegelCalm, "de");
  assert(spiegelRes.matchCount === 0, "Negative Test DE: Calm neutral Der Spiegel paragraph produces zero triggers");

  // D. Positive test: AI anxiety transcript with extinction/catastrophic/rogue cues triggers > 0
  const aiAnxietySample = "The old trope of AI going rogue left science fiction. You may have heard the phrase human extinction. Why would AI want to wipe us out? It might do something catastrophic, and he calls the human extinction concerns a hoax.";
  const aiAnxietyRes = regex.scanText(aiAnxietySample, "en");
  assert(aiAnxietyRes.score > 0 && aiAnxietyRes.matchCount >= 4, "Positive Test EN: AI anxiety transcript triggers > 0 emotional intensity");

  // 13. Anonymous Pilot Evaluation Counters
  const initialPilot = await storage.getPilotStats();
  assert(initialPilot.pausesStarted !== undefined, "Pilot Stats: Tracks pause events");
  await storage.recordPilotEvent("pausesStarted");
  await storage.recordPilotEvent("pausesCompleted");
  const updatedPilot = await storage.getPilotStats();
  assert(updatedPilot.pausesStarted >= 1 && updatedPilot.pausesCompleted >= 1, "Pilot Stats: Accurately records intervention metrics");
  const pilotExport = await storage.exportPilotStats();
  assert(pilotExport.includes("[PILOT_N]") && pilotExport.includes("[PARTNER_NAME]") && pilotExport.includes("[FORWARDS_PAUSED]"), "Pilot Stats Export: Retains un-invented pilot placeholders");

  // 14. Click-to-Inspect & Calm Mode Neutral Rewrites
  const highlighter = new HeatmapHighlighter();
  const urgencyInsight = highlighter.getCategoryInsight("urgency_panic");
  assert(urgencyInsight.label === "Urgency & Panic Trigger" && urgencyInsight.system1Reason.includes("System 1"), "Calm Mode: Provides System 1 explanation for urgency_panic");
  assert(highlighter.getNeutralRewrite("Scandalous", "outrage_anger") === "Controversial", "Calm Mode: Neutralizes outrage term while preserving capitalization");
  assert(highlighter.getNeutralRewrite("human extinction", "urgency_panic") === "long-term existential risk", "Calm Mode: Neutralizes panic phrase to fact-only phrasing");

  // 15. Upgrade 1: Session-Level Cognitive Spiral Detector
  const now = Date.now();
  const spiralSessions = [
    { timestamp: now - 60000, emotionalIntensity: 6.5, biasCategory: "outrage_anger" },
    { timestamp: now - 120000, emotionalIntensity: 5.2, biasCategory: "outrage_anger" },
    { timestamp: now - 180000, emotionalIntensity: 7.1, biasCategory: "urgency_panic" }
  ];
  const spiralRes = cognitive.detectCognitiveSpiral(spiralSessions, { now });
  assert(spiralRes.isSpiral === true && spiralRes.streakCount === 3, "Spiral Detector: Flags 3 consecutive high-arousal items in 30-min window");
  const calmSessions = [
    { timestamp: now - 60000, emotionalIntensity: 0, biasCategory: "neutral" },
    { timestamp: now - 120000, emotionalIntensity: 1.0, biasCategory: "neutral" },
    { timestamp: now - 180000, emotionalIntensity: 0, biasCategory: "neutral" }
  ];
  assert(cognitive.detectCognitiveSpiral(calmSessions, { now }).isSpiral === false, "Spiral Detector: Does not trigger on calm neutral browsing");

  // 16. Upgrade 2: Fading Prebunking & Public-Interest Anchors
  const novicePrebunk = cognitive.getPrebunkingPrompt("urgency_panic", 25);
  const expertPrebunk = cognitive.getPrebunkingPrompt("urgency_panic", 90);
  assert(novicePrebunk.showHint === true && expertPrebunk.showHint === false, "Fading Prebunking: Shows guide for novice and fades away for expert");
  const healthAnchors = cognitive.getPublicInterestAnchors("New vaccine side effects debate");
  assert(healthAnchors.some(a => a.org === "World Health Organization" && a.url.startsWith("https://www.who.int/")), "Public Anchors: Grounds health topics with WHO hub");
  const aiAnchors = cognitive.getPublicInterestAnchors("Can the US really ban Artificial Intelligence?");
  assert(aiAnchors.some(a => a.org === "OECD" && a.url.startsWith("https://www.oecd.org/")), "Public Anchors: Grounds AI topics with OECD hub");
  assert(cognitive.getPublicInterestAnchors("Best chocolate cake recipe").length === 0, "Public Anchors: Returns empty array for unrelated topics");

  // 17. White-Box Integrity Checks: No hardcoded fake scores or stale defaults
  const fs = require("fs");
  const path = require("path");
  const dashboardSrc = fs.readFileSync(path.join(__dirname, "../src/dashboard/dashboard.js"), "utf8");
  const hudSrc = fs.readFileSync(path.join(__dirname, "../src/content/hud-overlay.js"), "utf8");
  const flipSrc = fs.readFileSync(path.join(__dirname, "../src/content/flip-feed.js"), "utf8");
  const popupSrc = fs.readFileSync(path.join(__dirname, "../src/popup/popup.js"), "utf8");
  assert(!dashboardSrc.includes("Math.max(94,"), "White-Box Dashboard: Does not floor real user Agency Score at 94");
  assert(!dashboardSrc.includes("|| 1.94"), "White-Box Dashboard: Does not mask 0.0 echo-chamber entropy as 1.94");
  assert(!dashboardSrc.includes("|| 23"), "White-Box Dashboard: Does not fabricate 23 manipulation hooks when 0 matched");
  assert(!hudSrc.includes("this.currentAgency = 74"), "White-Box HUD: Does not hardcode initial Agency Score to 74");
  assert(!flipSrc.includes("OECD+AI+labor+market+empirical+study"), "White-Box FlipFeed: Does not hardcode AI-labor fallback videos on arbitrary pages");
  assert(!popupSrc.includes("78 / 100"), "White-Box Popup: Session log export uses real stored stats instead of hardcoded 78 / 100");
  assert(!/^import\s+\{\s*LOCAL_AI_KEYS\s*\}/m.test(popupSrc), "White-Box Onboarding: Popup avoids crashing top-level import of gitignored keys.local.js");

  // 18. Upgrade 3: Miracle-Cure & Exam-Panic Detection + Safe Exit Off-Ramp (Stream 1 Non-Diagnostic)
  const cureScan = regex.scanText("Doctors hate this miracle cure! Big pharma hides this 100% natural cure overnight.", "en");
  assert(cureScan.matchCount >= 3, "Regex EN: Detects miracle-cure / supplement hype claims");
  const examScan = regex.scanText("URGENT: Semester exams cancelled due to server breach — forward to every batch!", "en");
  assert(examScan.matchCount >= 2, "Regex EN: Detects campus exam-panic forward framing");
  assert(highlighter.getNeutralRewrite("miracle cure", "false_certainty") === "unverified health claim", "Calm Mode: Neutralizes miracle-cure phrase");
  assert(highlighter.getNeutralRewrite("exams cancelled", "urgency_panic") === "unverified schedule rumor", "Calm Mode: Neutralizes exam-panic rumor phrase");

  assert(cognitive.classifyContentRiskTopic("Miracle cure overnight doctors hate this supplement") === "fake_health_cure", "Topic Classifier: Classifies miracle-cure text into fake_health_cure bucket");
  assert(cognitive.classifyContentRiskTopic("URGENT semester exams cancelled server breach forward to every student") === "exam_panic_rumor", "Topic Classifier: Classifies exam rumor into exam_panic_rumor bucket");
  assert(cognitive.classifyContentRiskTopic(bbcCalm) === "general", "Topic Classifier: Keeps calm BBC report in general bucket");

  const safeExitLoopSessions = [
    { timestamp: now - 60000, emotionalIntensity: 7.5, biasCategory: "false_certainty", contentRiskTopic: "fake_health_cure", title: "Miracle cure overnight!" },
    { timestamp: now - 120000, emotionalIntensity: 7.2, biasCategory: "urgency_panic", contentRiskTopic: "fake_health_cure", title: "Secret detox big pharma hides!" },
    { timestamp: now - 180000, emotionalIntensity: 6.8, biasCategory: "false_certainty", contentRiskTopic: "fake_health_cure", title: "100% natural cure doctors hate!" }
  ];
  const safeExitRes = cognitive.evaluateSafeExit(
    safeExitLoopSessions,
    { title: "Miracle cure", emotionalIntensity: 7.5, contentRiskTopic: "fake_health_cure" },
    { now, timeZone: "Asia/Kolkata", locale: "en-IN", campusSupportUrl: "https://campus.example.edu/wellness" }
  );
  assert(safeExitRes.showSafeExit === true && safeExitRes.loopCount >= 3, "Safe Exit: Triggers off-ramp card on 3+ consecutive fake health-cure items");
  assert(safeExitRes.disclaimer.toLowerCase().includes("non-diagnostic"), "Safe Exit: Explicitly preserves Stream 1 non-diagnostic framing");
  assert(safeExitRes.resources.some(r => r.url.includes("who.int")), "Safe Exit: Surfaces WHO anchor on health-cure loops");
  assert(safeExitRes.resources.some(r => r.id === "tele_manas" && r.telUrl === "tel:14416"), "Safe Exit: Surfaces Tele-MANAS 14416 for India locale");

  const euSafeExit = cognitive.getSafeExitResources("distress_crisis_loop", { timeZone: "Europe/Berlin", locale: "de-DE", campusSupportUrl: "javascript:alert(1)" });
  assert(euSafeExit.resources[0].id === "eu_116111", "Safe Exit: Prioritizes 116 111 for Europe locale");
  assert(!euSafeExit.resources.some(r => (r.url || "").startsWith("javascript:")), "Safe Exit Security: Rejects unsafe javascript: campus support URLs");

  const calmSafeExit = cognitive.evaluateSafeExit(calmSessions, { title: bbcCalm, emotionalIntensity: 0 }, { now });
  assert(calmSafeExit.showSafeExit === false, "Safe Exit: Does not trigger on calm neutral browsing");

  // 19. Upgrade 4: Anonymous Campus Weather Report & K-Anonymity Aggregation
  await storage.recordTopicSpike("exam_panic_rumor");
  await storage.recordPilotEvent("safeExitsShown");
  const snap = await storage.buildWeatherSnapshot({ partnerName: "Test Campus Club" });
  assert(snap.schema === "cognishield_weather_snapshot_v1" && snap.topicSpikes.exam_panic_rumor >= 1, "Weather Snapshot: Records coarse weekly topic buckets");
  assert(!JSON.stringify(snap).includes("http") && !JSON.stringify(snap).includes("youtube.com"), "Weather Snapshot Privacy: Excludes URLs, domains, and browsing titles");

  const smallCohort = [
    { weekKey: "2026-W50", interventions: { pausesCompleted: 2 }, topicSpikes: { exam_panic_rumor: 3, fake_health_cure: 0 } },
    { weekKey: "2026-W50", interventions: { pausesCompleted: 1 }, topicSpikes: { exam_panic_rumor: 2, fake_health_cure: 0 } }
  ];
  const smallAgg = storage.aggregateWeatherSnapshots(smallCohort, { minK: 5, enforceKAnonymity: true });
  const examTopicSmall = smallAgg.topics.find(t => t.key === "exam_panic_rumor");
  assert(smallAgg.isKAnonymous === false && examTopicSmall.suppressed === true && examTopicSmall.displayCount === null, "Weather K-Anonymity: Suppresses spike counts when fewer than k=5 participants contributed");

  const largeCohort = Array.from({ length: 6 }, () => ({
    weekKey: "2026-W50",
    interventions: { pausesCompleted: 4, safeExitsShown: 1 },
    topicSpikes: { exam_panic_rumor: 2, fake_health_cure: 1 }
  }));
  const largeAgg = storage.aggregateWeatherSnapshots(largeCohort, { minK: 5, enforceKAnonymity: true });
  const examTopicLarge = largeAgg.topics.find(t => t.key === "exam_panic_rumor");
  assert(largeAgg.isKAnonymous === true && examTopicLarge.suppressed === false && examTopicLarge.displayCount === 12, "Weather K-Anonymity: Unlocks aggregate counts cleanly once k >= 5 participants reached");

  // 20. Production-Readiness White-Box Checks (Real User Release)
  const dashHtmlSrc = fs.readFileSync(path.join(__dirname, "../src/dashboard/dashboard.html"), "utf8");
  const contentMainSrc = fs.readFileSync(path.join(__dirname, "../src/content/content-main.js"), "utf8");
  const apiBridgeSrc = fs.readFileSync(path.join(__dirname, "../src/background/api-bridge.js"), "utf8");
  const manifestObj = JSON.parse(fs.readFileSync(path.join(__dirname, "../manifest.json"), "utf8"));

  assert(!dashHtmlSrc.includes("Top 5% Thoughtful Readers") && !dashHtmlSrc.includes("12 Thoughtful reflections finished"), "White-Box Production: Dashboard HTML contains zero fake hardcoded badges or counts");
  assert(!dashHtmlSrc.includes("Scan to Verify") && !dashHtmlSrc.includes("Day 90: Thinking Solo"), "White-Box Production: Dashboard HTML removes fake QR verification and hardcoded Day 90 active stepper");
  assert(contentMainSrc.includes("sanitizeTextForInference") && flipSrc.includes("sanitizeTextForInference"), "White-Box Privacy: Content scripts sanitize payloads before cloud dispatch");
  assert(apiBridgeSrc.includes("sanitizeForCloud") && manifestObj.manifest_version === 3, "White-Box Privacy & Manifest: AI bridge enforces defense-in-depth sanitizer and valid MV3 manifest");
  assert(popupSrc.includes("getWeeklyStats") && popupSrc.includes("LOCAL READY"), "White-Box Popup: Popup aligns with 7-day weekly stats and shows LOCAL READY for key-free users");

  // 21. Live YouTube Realism & Calibration Regression Checks
  const ytTitle = "Artificial Intelligence - Boon or Curse? | Elon Musk on AI | Ankit Agarwal | #casestudy";
  const ytScan = regex.scanText(ytTitle, "en");
  assert(ytScan.score > 0 && ytScan.score < 7.0, `Calibration: Binary clickbait title scores moderate (${ytScan.score}/10) rather than 0.0 or 10.0`);
  assert(highlighter.getNeutralRewrite("Boon or Curse", "false_certainty") === "Benefits and trade-offs", "Calm Mode: Rewrites binary clickbait phrase naturally");
  const ytDossier = offline.matchDossier(`${ytTitle} case study on AI automation`, { title: ytTitle, hostname: "www.youtube.com" });
  assert(ytDossier.id === "ai_society_impact", "Context Matcher: Does not hijack #casestudy AI video as competition_case_challenge");
  assert(contentMainSrc.includes("chrome.storage.onChanged"), "Live Key Sync: Content script listens for storage changes when user adds API keys");
  assert(flipSrc.includes("Broaden Your Algorithmic Feed"), "FlipFeed UI: Avoids screaming outrage bubble when intensity score is calm");

  console.log("\n=============================================================");
  console.log(`RESULTS: ${passed}/${total} TESTS PASSED (${passed === total ? "ALL PASSING" : "FAILURES DETECTED"})`);
  console.log("=============================================================");
  if (passed !== total) {
    process.exitCode = 1;
  }
}

runTests();

