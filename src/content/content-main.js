/**
 * CogniShield - Content Script Main Coordinator
 * Integrates Scrapers (YouTube, Twitter, Reddit, Web News), Regex Engine, Heatmap Highlighter, and Stepped Friction HUD.
 */

(function () {
  console.log("[CogniShield] Multi-Platform Cognitive Copilot active.");

  let lastAnalyzedUrl = "";
  let lastAnalyzedTitle = "";
  let activeScanId = 0;
  let currentSessionId = null;
  let currentSessionStartTime = Date.now();
  let dwellTrackingInterval = null;
  let latestIntensityScore = 0;
  let latestRiskTopic = "general";
  let lastForwardNudgeAt = 0;

  async function initializeCogniShield() {
    // Do not inject floating HUD trigger inside CogniShield's own dashboard or options page
    if (window.location && window.location.pathname && window.location.pathname.includes("dashboard.html")) {
      return;
    }

    // 1. Initialize HUD Overlay
    if (window.CogniShieldHUD) {
      window.CogniShieldHUD.init();
    }

    // 1b. Initialize "Flip the Feed" on YouTube
    if (window.CogniShieldFlipFeed && window.location.hostname.includes("youtube.com")) {
      window.CogniShieldFlipFeed.init();
    }

    // 1c. Bind lightweight Share/Copy Forward-Guard Nudge (Stream 1: pause before forwarding panic claims)
    document.addEventListener("copy", () => {
      if (latestIntensityScore >= 5.5 || latestRiskTopic === "exam_panic_rumor" || latestRiskTopic === "fake_health_cure") {
        const now = Date.now();
        if (now - lastForwardNudgeAt > 15000) {
          lastForwardNudgeAt = now;
          if (window.CogniShieldHUD && typeof window.CogniShieldHUD.showForwardGuardToast === "function") {
            window.CogniShieldHUD.showForwardGuardToast(latestIntensityScore, latestRiskTopic);
          }
          if (window.CogniShieldStorage && typeof window.CogniShieldStorage.recordPilotEvent === "function") {
            window.CogniShieldStorage.recordPilotEvent("forwardNudgesShown");
          }
        }
      }
    });

    // 1d. Re-scan automatically whenever user saves/updates Live AI keys or Demo Mode in Popup
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && (changes.geminiApiKey || changes.groqApiKey || changes.forceDemoMode)) {
          lastAnalyzedTitle = "";
          triggerDynamicScan("settings-updated");
        }
      });
    }

    // Trigger initial scan
    triggerDynamicScan("initial-load");
  }

  /**
   * Triggers a dynamic scan when navigating across videos or SPA routes.
   * Handles title settlement and prevents redundant/stale race conditions.
   */
  async function triggerDynamicScan(reason) {
    const targetUrl = window.location.href;
    const currentScanId = ++activeScanId;

    // Reset scraper transcript cache for new route
    if (window.CogniShieldScraper && window.CogniShieldScraper.reset) {
      window.CogniShieldScraper.reset();
    }

    // Wait for the new title / DOM metadata to settle
    const isYouTube = window.location.hostname.includes("youtube.com");
    if (isYouTube) {
      const start = Date.now();
      while (Date.now() - start < 2200) {
        if (window.location.href !== targetUrl) return; // User clicked another video
        const titleEl = document.querySelector("h1.ytd-watch-metadata yt-formatted-string, ytd-reel-video-renderer[is-active] [class*='ShortsVideoTitle'], #title h1, h1.title");
        const titleText = titleEl ? titleEl.textContent.trim() : "";
        const docTitle = document.title.replace(/^\(\d+\)\s*/, "").replace(/- YouTube.*$/i, "").trim();

        if (titleText && titleText !== lastAnalyzedTitle && titleText.toLowerCase() !== "youtube") break;
        if (docTitle && docTitle !== lastAnalyzedTitle && docTitle.toLowerCase() !== "youtube") break;

        await new Promise(r => setTimeout(r, 120));
      }
    } else {
      await new Promise(r => setTimeout(r, 500));
    }

    // If another navigation occurred while waiting, abort this scan
    if (currentScanId !== activeScanId) return;

    await runContentAnalysis(targetUrl);
  }

  async function runContentAnalysis(targetUrl = window.location.href) {
    try {
      const hostname = window.location.hostname;
      let pageText = document.title;
      let extractedHeadline = "";
      const elementsToScan = [];

      // 1. Platform-Specific Scraper Routing
      if (hostname.includes("youtube.com") && window.CogniShieldScraper) {
        const extracted = await window.CogniShieldScraper.extractVideoContext();
        extractedHeadline = (extracted.metadata && extracted.metadata.title) || extracted.title || "";
        const rawPayload = (extracted.textPayload || "").trim();
        pageText = rawPayload || extractedHeadline || document.title;
        const titleEl = document.querySelector("h1.ytd-watch-metadata yt-formatted-string, #above-the-fold #title h1, ytd-reel-video-renderer[is-active] h2.title, ytd-reel-video-renderer[is-active] [class*='ShortsVideoTitle'], h1, #title");
        if (titleEl) elementsToScan.push(titleEl);
        document.querySelectorAll("#description-inline-expander, #description, #content-text, ytd-reel-video-renderer[is-active] .ytShortsSuggestedActionViewModelStaticHost").forEach((el, i) => {
          if (i < 4) elementsToScan.push(el);
        });
      } else if ((hostname.includes("twitter.com") || hostname.includes("x.com")) && window.CogniShieldTwitter) {
        const extracted = window.CogniShieldTwitter.extractTweetContext();
        pageText = extracted.textPayload || document.title;
        extractedHeadline = extracted.author ? `Post by ${extracted.author}` : "";
        document.querySelectorAll("article [data-testid='tweetText']").forEach((el, i) => {
          if (i < 5) elementsToScan.push(el);
        });
      } else if (hostname.includes("reddit.com") && window.CogniShieldReddit) {
        const extracted = window.CogniShieldReddit.extractRedditContext();
        pageText = extracted.textPayload || document.title;
        extractedHeadline = extracted.title || "";
        const titleEl = document.querySelector("h1, shreddit-post [slot='title']");
        if (titleEl) elementsToScan.push(titleEl);
        document.querySelectorAll("shreddit-comment [slot='comment'], .usertext-body").forEach((el, i) => {
          if (i < 4) elementsToScan.push(el);
        });
      } else if (window.CogniShieldNews) {
        // Generic Web Article / News / Search / Competitions
        const extracted = window.CogniShieldNews.extractArticleContext();
        pageText = extracted.textPayload || document.title;
        extractedHeadline = extracted.headline || "";
        const h1 = document.querySelector("h1, [role='heading']");
        if (h1) elementsToScan.push(h1);
        document.querySelectorAll("article p, main p, p").forEach((el, i) => {
          if (i < 4) elementsToScan.push(el);
        });
      }

      // If no scraper headline found, inspect DOM for prominent heading (skipping comments/side panels)
      if (!extractedHeadline) {
        const headings = document.querySelectorAll("h1, [role='heading']");
        for (const h1 of headings) {
          if (h1.closest && h1.closest("ytd-engagement-panel-section-list-renderer, ytd-comments, .cognishield-hud-container")) {
            continue;
          }
          const txt = h1.innerText ? h1.innerText.trim() : "";
          if (txt.length > 4 && !/^comments?\s*\d*$/i.test(txt)) {
            extractedHeadline = txt;
            break;
          }
        }
      }

      // Record this URL and title as analyzed
      let cleanDocTitle = document.title
        .replace(/^\(\d+\)\s*/, "")
        .replace(/\s*-\s*YouTube.*$/i, "")
        .trim();
      if (!hostname.includes("youtube.com")) {
        cleanDocTitle = cleanDocTitle
          .replace(/\|.*$/i, "")
          .replace(/\s*-\s*Competitions,.*$/i, "")
          .replace(/\s*\|\s*Unstop.*$/i, "")
          .trim();
      }

      const effectiveTitle = (extractedHeadline && extractedHeadline.length > 4)
        ? extractedHeadline.trim()
        : (cleanDocTitle || document.title || "Live Web Analysis");

      if (!pageText || !pageText.trim() || pageText.trim().toLowerCase() === "youtube") {
        pageText = effectiveTitle;
      }

      lastAnalyzedUrl = targetUrl;
      lastAnalyzedTitle = effectiveTitle;

      // 2. Client-side Manipulation Highlight Pass (Tier 0: 0ms, 0W)
      let highlightStats = { highlightedCount: 0 };
      if (window.CogniShieldHighlighter && elementsToScan.length > 0) {
        highlightStats = window.CogniShieldHighlighter.highlightElements(elementsToScan, "auto");
      }

      // 3. Scan overall text intensity dynamically
      let intensityScore = 0;
      let biasCategory = "neutral";
      let detectedLang = "en";

      if (window.CogniShieldRegex) {
        const scanRes = window.CogniShieldRegex.scanText(pageText, "auto");
        if (scanRes.detectedLang) {
          detectedLang = scanRes.detectedLang;
        }
        if (scanRes.score > 0) {
          intensityScore = scanRes.score;
        }
        if (scanRes.matches && scanRes.matches.length > 0) {
          biasCategory = scanRes.matches[0].category;
        }
      }

      // Match offline cache or dynamic topic synthesizer
      let matchedDossier = null;
      if (window.CogniShieldOffline) {
        matchedDossier = window.CogniShieldOffline.matchDossier(pageText, {
          title: effectiveTitle,
          hostname: window.location.hostname
        });
      }

      // Reconcile dynamic intensity and bias category (always from real text scan, never hardcoded topic scores)
      if (matchedDossier) {
        matchedDossier.emotional_intensity = intensityScore;
      }

      if (biasCategory !== "neutral") {
        if (matchedDossier) matchedDossier.bias_category = biasCategory;
      } else if (matchedDossier && matchedDossier.bias_category) {
        biasCategory = matchedDossier.bias_category;
      }

      const contentRiskTopic = (window.CogniShieldCognitive && typeof window.CogniShieldCognitive.classifyContentRiskTopic === "function")
        ? window.CogniShieldCognitive.classifyContentRiskTopic(`${effectiveTitle} ${pageText}`)
        : "general";
      latestIntensityScore = intensityScore;
      latestRiskTopic = contentRiskTopic;

      // 4. Update Ambient Badge (Level 1 Subconscious Glow) & Clear Stale Route Loop Banners
      if (window.CogniShieldHUD) {
        if (typeof window.CogniShieldHUD.updateSpiralAlert === "function") {
          window.CogniShieldHUD.updateSpiralAlert(null);
        }
        if (typeof window.CogniShieldHUD.updateSafeExitState === "function") {
          window.CogniShieldHUD.updateSafeExitState(null);
        }
        window.CogniShieldHUD.updateAmbientStatus(intensityScore, highlightStats.highlightedCount);

        // 5. Initial Load into HUD via Cache / Synthesizer
        if (matchedDossier && matchedDossier.id !== "dynamic_universal") {
          window.CogniShieldHUD.loadDossier(matchedDossier, highlightStats.categoryCounts, { isLiveAi: false, tier: "Smart Local Engine" });
        } else if (matchedDossier) {
          // Load local Smart Engine first; upgrade cleanly if Live AI keys are configured
          window.CogniShieldHUD.loadDossier(matchedDossier, highlightStats.categoryCounts, { isLiveAi: false, tier: "Smart Local Engine" });
        }

        // 5b. Update "Flip the Feed" (CogniFlip) for YouTube
        if (window.CogniShieldFlipFeed && window.location.hostname.includes("youtube.com")) {
          window.CogniShieldFlipFeed.updateFeed({
            title: effectiveTitle,
            dossier: matchedDossier,
            pageText: pageText,
            biasCategory: biasCategory,
            intensityScore: intensityScore
          });
        }

        // 6. Live Multi-Tier AI Analysis (Gemini Flash Primary -> Groq Fallback; sanitized client-side first)
        if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
          chrome.storage.local.get(["forceDemoMode", "geminiApiKey", "groqApiKey"], (settings) => {
            const hasLiveKey = !!(settings.geminiApiKey || settings.groqApiKey);
            if (settings.forceDemoMode || !hasLiveKey) {
              const reason = settings.forceDemoMode ? "DEMO_MODE" : "NO_KEYS";
              if (matchedDossier) {
                window.CogniShieldHUD.loadDossier(matchedDossier, highlightStats.categoryCounts, {
                  isLiveAi: false,
                  tier: "Smart Local Engine",
                  fallbackReason: reason
                });
              }
              return;
            }

            // Show live analysis progress instead of locking onto a static local template while waiting for AI
            window.CogniShieldHUD.loadWaitingState(effectiveTitle, intensityScore, highlightStats.categoryCounts);

            const sanitize = (window.CogniShieldStorage && typeof window.CogniShieldStorage.sanitizeTextForInference === "function")
              ? (t) => window.CogniShieldStorage.sanitizeTextForInference(t)
              : (t) => t;

            chrome.runtime.sendMessage(
              {
                action: "ANALYZE_LIVE_CONTENT",
                payload: {
                  title: sanitize(effectiveTitle),
                  textPayload: sanitize(pageText)
                }
              },
              (response) => {
                if (chrome.runtime.lastError) {
                  console.warn("[CogniShield] Live bridge error:", chrome.runtime.lastError.message);
                  if (matchedDossier && window.location.href === targetUrl) {
                    window.CogniShieldHUD.loadDossier(matchedDossier, highlightStats.categoryCounts, {
                      isLiveAi: false,
                      tier: "Smart Local Engine",
                      fallbackReason: "BRIDGE_ERROR",
                      errorDetail: chrome.runtime.lastError.message
                    });
                  }
                  return;
                }
                // Verify the user is still on this URL
                if (window.location.href !== targetUrl) return;

                if (response && response.status === "SUCCESS" && response.data) {
                  console.log(`[CogniShield] Live analysis successfully loaded via ${response.tier}!`);
                  const liveData = response.data;
                  if (!liveData.contextTitle) {
                    liveData.contextTitle = effectiveTitle;
                  }
                  const parsedLiveScore = parseFloat(liveData.emotional_intensity);
                  const newScore = Number.isFinite(parsedLiveScore) ? Math.min(10, Math.max(0, parsedLiveScore)) : intensityScore;
                  intensityScore = newScore;
                  latestIntensityScore = newScore;
                  if (liveData.bias_category) {
                    biasCategory = liveData.bias_category;
                  }
                  window.CogniShieldHUD.loadDossier(liveData, highlightStats.categoryCounts, { isLiveAi: true, tier: response.tier || "Google Gemini 2.5 Flash" });
                  window.CogniShieldHUD.updateAmbientStatus(newScore, highlightStats.highlightedCount);

                  // Update "Flip the Feed" with live data
                  if (window.CogniShieldFlipFeed && window.location.hostname.includes("youtube.com")) {
                    window.CogniShieldFlipFeed.updateFeed({
                      title: effectiveTitle,
                      dossier: liveData,
                      pageText: pageText,
                      biasCategory: biasCategory,
                      intensityScore: newScore
                    });
                  }

                  if (currentSessionId && window.CogniShieldStorage && window.CogniShieldStorage.updateSession) {
                    let liveArchetypes = [];
                    if (Array.isArray(liveData.hidden_counter_perspectives)) {
                      liveArchetypes = liveData.hidden_counter_perspectives.map(p => {
                        const arch = (p.archetype || "").toLowerCase();
                        if (arch.includes("econ")) return "Economic";
                        if (arch.includes("statut") || arch.includes("legal") || arch.includes("juris")) return "Statutory";
                        if (arch.includes("ethic") || arch.includes("social") || arch.includes("human")) return "Socio-Ethical";
                        return "Empirical";
                      });
                    }
                    window.CogniShieldStorage.updateSession(currentSessionId, {
                      emotionalIntensity: newScore,
                      biasCategory: biasCategory,
                      epistemicArchetypes: liveArchetypes
                    });
                    if (window.CogniShieldHUD && typeof window.CogniShieldHUD.syncAgencyScore === "function") {
                      window.CogniShieldHUD.syncAgencyScore();
                    }
                  }
                } else if (matchedDossier) {
                  console.warn("[CogniShield] Live AI unavailable, falling back to Smart Local Engine:", response && (response.errorDetail || response.reason || response.error));
                  window.CogniShieldHUD.loadDossier(matchedDossier, highlightStats.categoryCounts, {
                    isLiveAi: false,
                    tier: "Smart Local Engine",
                    fallbackReason: (response && response.reason) || "API_ERROR",
                    errorDetail: (response && (response.errorDetail || response.error)) || ""
                  });
                }
              }
            );
          });
        }
      }

      // 7. Log browsing visit to Local IndexedDB (100% On-Device Privacy)
      if (window.CogniShieldStorage && window.CogniShieldStorage.logSession) {
        if (currentSessionId && window.CogniShieldStorage.updateSession) {
          const finalDwell = Math.max(1, Math.round((Date.now() - currentSessionStartTime) / 1000));
          window.CogniShieldStorage.updateSession(currentSessionId, { dwellSeconds: finalDwell });
          currentSessionId = null;
        }

        currentSessionStartTime = Date.now();
        let archetypesList = ["Empirical"];
        if (matchedDossier && matchedDossier.hidden_counter_perspectives) {
          archetypesList = matchedDossier.hidden_counter_perspectives.map(p => {
            const arch = (p.archetype || "").toLowerCase();
            if (arch.includes("econ")) return "Economic";
            if (arch.includes("statut") || arch.includes("legal") || arch.includes("juris")) return "Statutory";
            if (arch.includes("ethic") || arch.includes("social") || arch.includes("human")) return "Socio-Ethical";
            return "Empirical";
          });
        }

        const currentAgencyScore = (window.CogniShieldHUD && typeof window.CogniShieldHUD.currentAgency === "number")
          ? window.CogniShieldHUD.currentAgency
          : 0;
        const dynamicTier = (window.CogniShieldCognitive && typeof window.CogniShieldCognitive.getScaffoldingLevel === "function")
          ? window.CogniShieldCognitive.getScaffoldingLevel(currentAgencyScore).tier
          : "Full Scaffolding";

        window.CogniShieldStorage.logSession({
          title: effectiveTitle,
          domain: window.location.hostname,
          detectedLang,
          biasCategory: biasCategory,
          contentRiskTopic,
          emotionalIntensity: intensityScore,
          scaffoldingTier: dynamicTier,
          dwellSeconds: 1,
          quizAnswered: false,
          quizCorrect: false,
          epistemicArchetypes: archetypesList,
          timestamp: Date.now()
        }).then(async sessId => {
          currentSessionId = sessId;
          if (sessId && window.CogniShieldHUD) {
            window.CogniShieldHUD.activeSessionId = sessId;
          }
          if (contentRiskTopic && contentRiskTopic !== "general" && window.CogniShieldStorage.recordTopicSpike) {
            await window.CogniShieldStorage.recordTopicSpike(contentRiskTopic);
          }
          if (window.CogniShieldHUD && typeof window.CogniShieldHUD.syncAgencyScore === "function") {
            await window.CogniShieldHUD.syncAgencyScore();
          }
          // Upgrade 1: Session-Level Cognitive Spiral Detection + Stream 1 Safe Exit Off-Ramp
          if (window.CogniShieldStorage.getAllSessions && window.CogniShieldCognitive && window.CogniShieldCognitive.detectCognitiveSpiral && window.CogniShieldHUD) {
            try {
              const allSessions = await window.CogniShieldStorage.getAllSessions();
              const spiral = window.CogniShieldCognitive.detectCognitiveSpiral(allSessions);
              if (typeof window.CogniShieldHUD.updateSpiralAlert === "function") {
                window.CogniShieldHUD.updateSpiralAlert(spiral);
              }
              if (typeof window.CogniShieldCognitive.evaluateSafeExit === "function" && typeof window.CogniShieldHUD.updateSafeExitState === "function") {
                const safeExit = window.CogniShieldCognitive.evaluateSafeExit(
                  allSessions,
                  {
                    title: effectiveTitle,
                    textPayload: pageText,
                    contentRiskTopic,
                    emotionalIntensity: intensityScore
                  },
                  {
                    campusSupportUrl: window.CogniShieldHUD.campusSupportUrl || ""
                  }
                );
                window.CogniShieldHUD.updateSafeExitState(safeExit, targetUrl);
              }
            } catch (_) {}
          }
        });
      }

      // Continuously track real dwell time as user watches video or reads
      if (!dwellTrackingInterval) {
        dwellTrackingInterval = setInterval(() => {
          if (currentSessionId && window.CogniShieldStorage && window.CogniShieldStorage.updateSession) {
            const elapsed = Math.max(1, Math.round((Date.now() - currentSessionStartTime) / 1000));
            window.CogniShieldStorage.updateSession(currentSessionId, { dwellSeconds: elapsed });
          }
        }, 3000);
      }
    } catch (err) {
      console.warn("[CogniShield] Analysis error:", err);
    }
  }

  // Finalize dwell on tab unload / hide
  window.addEventListener("pagehide", () => {
    if (currentSessionId && window.CogniShieldStorage && window.CogniShieldStorage.updateSession) {
      const finalDwell = Math.max(1, Math.round((Date.now() - currentSessionStartTime) / 1000));
      window.CogniShieldStorage.updateSession(currentSessionId, { dwellSeconds: finalDwell });
    }
  });

  // Handle YouTube native SPA navigation events
  window.addEventListener("yt-navigate-finish", () => triggerDynamicScan("yt-navigate-finish"));
  window.addEventListener("yt-page-data-updated", () => triggerDynamicScan("yt-page-data-updated"));
  window.addEventListener("popstate", () => triggerDynamicScan("popstate"));

  // Continuous fallback watcher for seamless Single-Page App navigation
  let lastMonitoredUrl = location.href;
  setInterval(() => {
    if (location.href !== lastMonitoredUrl) {
      lastMonitoredUrl = location.href;
      triggerDynamicScan("url-change");
    }
  }, 400);

  // Listen for messages from popup
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === "TRIGGER_SCAN") {
        triggerDynamicScan("popup-trigger").then(() => sendResponse({ status: "SUCCESS" }));
        return true;
      } else if (request.action === "FORCE_DEMO_TOPIC") {
        if (window.CogniShieldOffline && window.CogniShieldHUD) {
          const dossier = window.CogniShieldOffline.getDossierById(request.topicId);
          window.CogniShieldHUD.loadDossier(dossier);
          window.CogniShieldHUD.openModal();
          sendResponse({ status: "LOADED" });
        }
        return true;
      }
    });
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    initializeCogniShield();
  } else {
    window.addEventListener("DOMContentLoaded", initializeCogniShield);
  }
})();
