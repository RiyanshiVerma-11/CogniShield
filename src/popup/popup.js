/**
 * CogniShield - Extension Popup Controller
 */

import { LOCAL_AI_KEYS } from "../config/keys.local.js";

document.addEventListener("DOMContentLoaded", async () => {
  const toggleTrainer = document.getElementById("toggle-trainer-mode");
  const toggleDemo = document.getElementById("toggle-demo-mode");
  const badgeStatus = document.getElementById("badge-mode-status");
  const btnScan = document.getElementById("btn-trigger-scan");
  const btnLoadDemo = document.getElementById("btn-load-demo");
  const selectDemo = document.getElementById("select-demo-topic");
  const btnExport = document.getElementById("btn-cert-export");
  const btnSaveKeys = document.getElementById("btn-save-keys");
  const inputGemini = document.getElementById("input-gemini-key");
  const inputGroq = document.getElementById("input-groq-key");
  const labelKeysSaved = document.getElementById("label-keys-saved");
  const badgeApiStatus = document.getElementById("badge-api-status");

  const btnOpenDashboard = document.getElementById("btn-open-dashboard");
  const statAgency = document.getElementById("stat-agency");
  const statDiversity = document.getElementById("stat-diversity");
  const statDiversityHint = document.getElementById("stat-diversity-hint");

  const localKeys = (typeof LOCAL_AI_KEYS !== "undefined" && LOCAL_AI_KEYS) ? LOCAL_AI_KEYS : { geminiApiKey: "", groqApiKey: "" };

  // Load dynamic metrics from IndexedDB / local storage
  async function loadDynamicPopupStats() {
    if (window.CogniShieldStorage && window.CogniShieldStorage.getAllSessions) {
      try {
        const sessions = await window.CogniShieldStorage.getAllSessions();
        if (sessions && sessions.length > 0) {
          let totalDwell = 0;
          let correct = 0;
          let totalQuizzes = 0;
          const archetypes = { empirical: 0, economic: 0, statutory: 0, socio_ethical: 0 };

          sessions.forEach(s => {
            totalDwell += (typeof s.dwellSeconds === "number" ? s.dwellSeconds : (parseInt(s.dwellSeconds, 10) || 0));
            if (s.quizAnswered) {
              totalQuizzes++;
              if (s.quizCorrect) correct++;
            }
            if (Array.isArray(s.epistemicArchetypes)) {
              s.epistemicArchetypes.forEach(a => {
                const k = (a || "").toLowerCase();
                if (k.includes("econ")) archetypes.economic++;
                else if (k.includes("statut") || k.includes("legal") || k.includes("juris")) archetypes.statutory++;
                else if (k.includes("ethic") || k.includes("social") || k.includes("human")) archetypes.socio_ethical++;
                else archetypes.empirical++;
              });
            }
          });

          const avgDwell = sessions.length > 0 ? (totalDwell / sessions.length) : 0;
          let cas = 0;
          let entropy = 0;
          if (window.CogniShieldCognitive) {
            cas = window.CogniShieldCognitive.calculateAgencyScore(avgDwell, correct, totalQuizzes, archetypes);
            entropy = window.CogniShieldCognitive.calculatePerspectiveEntropy(archetypes);
          }
          const divPct = Math.min(100, Math.round((entropy / 2.0) * 100));
          const activeAxes = Object.values(archetypes).filter(v => v > 0).length;

          if (statAgency) statAgency.textContent = `${cas}%`;
          if (statDiversity) statDiversity.textContent = `${divPct}%`;
          if (statDiversityHint) statDiversityHint.textContent = `${activeAxes}/4 Viewpoints`;
        } else {
          if (statAgency) statAgency.textContent = "0%";
          if (statDiversity) statDiversity.textContent = "0%";
          if (statDiversityHint) statDiversityHint.textContent = "0 Viewpoints";
        }
      } catch (err) {
        console.warn("[CogniShield Popup] Error loading stats:", err);
      }
    }
  }
  loadDynamicPopupStats();

  // Load saved state
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["userMode", "forceDemoMode", "geminiApiKey", "groqApiKey"], (res) => {
      const isTrainer = res.userMode !== "zen";
      if (toggleTrainer) toggleTrainer.checked = isTrainer;
      if (badgeStatus) {
        badgeStatus.textContent = isTrainer ? "TRAINER" : "ZEN";
        badgeStatus.style.color = isTrainer ? "#10B981" : "#38BDF8";
        badgeStatus.style.borderColor = isTrainer ? "rgba(16, 185, 129, 0.3)" : "rgba(56, 189, 248, 0.3)";
      }

      if (toggleDemo) toggleDemo.checked = !!res.forceDemoMode;

      // Populate API key inputs if saved in storage, or fallback to local developer keys
      const geminiKey = res.geminiApiKey || localKeys.geminiApiKey || "";
      const groqKey = res.groqApiKey || localKeys.groqApiKey || "";

      // Automatically sync to storage if storage had not been populated yet
      if ((!res.geminiApiKey && geminiKey) || (!res.groqApiKey && groqKey)) {
        chrome.storage.local.set({ geminiApiKey: geminiKey, groqApiKey: groqKey });
      }

      if (inputGemini) {
        inputGemini.value = geminiKey;
      }
      if (inputGroq) {
        inputGroq.value = groqKey;
      }
      if (badgeApiStatus) {
        const hasKey = !!(geminiKey || groqKey);
        badgeApiStatus.textContent = hasKey ? "ACTIVE" : "OFFLINE";
        badgeApiStatus.style.color = hasKey ? "#10B981" : "#EF4444";
        badgeApiStatus.style.background = hasKey ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)";
        badgeApiStatus.style.borderColor = hasKey ? "rgba(16, 185, 129, 0.3)" : "rgba(239, 68, 68, 0.3)";
      }
    });
  }

  // Open Full Cognitive Dashboard
  if (btnOpenDashboard) {
    btnOpenDashboard.addEventListener("click", () => {
      if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url: chrome.runtime.getURL("src/dashboard/dashboard.html") });
      } else {
        window.open("../dashboard/dashboard.html", "_blank");
      }
    });
  }

  // Save API Keys to browser local storage
  if (btnSaveKeys && inputGemini && inputGroq) {
    btnSaveKeys.addEventListener("click", () => {
      const geminiApiKey = inputGemini.value.trim();
      const groqApiKey = inputGroq.value.trim();

      chrome.storage.local.set({ geminiApiKey, groqApiKey }, () => {
        if (labelKeysSaved) {
          labelKeysSaved.style.display = "block";
          setTimeout(() => { labelKeysSaved.style.display = "none"; }, 2500);
        }
        if (badgeApiStatus) {
          const hasKey = !!(geminiApiKey || groqApiKey);
          badgeApiStatus.textContent = hasKey ? "ACTIVE" : "OFFLINE";
          badgeApiStatus.style.color = hasKey ? "#10B981" : "#EF4444";
          badgeApiStatus.style.background = hasKey ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)";
          badgeApiStatus.style.borderColor = hasKey ? "rgba(16, 185, 129, 0.3)" : "rgba(239, 68, 68, 0.3)";
        }
      });
    });
  }

  // Trainer vs Zen Mode Toggle
  toggleTrainer.addEventListener("change", () => {
    const isTrainer = toggleTrainer.checked;
    const mode = isTrainer ? "trainer" : "zen";
    badgeStatus.textContent = isTrainer ? "TRAINER" : "ZEN";
    badgeStatus.style.color = isTrainer ? "#10B981" : "#38BDF8";

    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.set({ userMode: mode });
    }
  });

  // Demo Mode Toggle
  toggleDemo.addEventListener("change", () => {
    const isDemo = toggleDemo.checked;
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.set({ forceDemoMode: isDemo });
    }
  });

  // Scan Feed Now Button
  btnScan.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "TRIGGER_SCAN" });
        window.close();
      }
    });
  });

  // Launch Demo Scenario
  btnLoadDemo.addEventListener("click", () => {
    const topicId = selectDemo.value;
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "FORCE_DEMO_TOPIC", topicId });
        window.close();
      }
    });
  });

  // Export Local Session Log from real stored history
  btnExport.addEventListener("click", async () => {
    let logData = null;
    if (window.CogniShieldStorage && typeof window.CogniShieldStorage.generateSessionLog === "function") {
      try {
        logData = await window.CogniShieldStorage.generateSessionLog("Independent Research Session");
      } catch (_) {}
    }

    const token = (logData && logData.logId)
      ? logData.logId
      : "CS-LOG-" + Math.random().toString(36).substring(2, 8).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    const audit = (logData && logData.studentAudit) || {};
    const reviewed = Array.isArray(audit.perspectivesReviewed) ? audit.perspectivesReviewed : [];
    const hasEmpirical = reviewed.includes("empirical");
    const hasStatutory = reviewed.includes("statutory");
    const hasEconomic = reviewed.includes("economic");
    const hasEthical = reviewed.includes("socio_ethical");

    const certText = `
=============================================================
🛡️ COGNISHIELD LOCAL SESSION LOG
Notice: ${(logData && logData.notice) || "On-device reflection log. Not a university credential."}
=============================================================
Session Token      : ${token}
Timestamp          : ${(logData && logData.timestamp) || new Date().toISOString()}
Session Status     : ${reviewed.length > 1 ? "MULTI-PERSPECTIVE EXPLORATION" : (reviewed.length === 1 ? "SINGLE-PERSPECTIVE SESSION" : "AWAITING READING HISTORY")}
Cognitive Habit    : ${audit.cognitiveAgencyRating || "0 / 100"}
Reflections Logged : ${audit.socraticReflectionsCompleted ?? 0}

Epistemic Archetypes Engaged:
[${hasEmpirical ? "x" : " "}] Empirical Data & Research
[${hasStatutory ? "x" : " "}] Statutory & Regulatory Frameworks
[${hasEconomic ? "x" : " "}] Macroeconomic & Structural Context
[${hasEthical ? "x" : " "}] Socio-Ethical & Human Impact

Privacy & On-Device Storage:
${audit.privacyStatus || "100% On-Device Local Audit (Zero Cloud Tracking)"}
=============================================================
`.trim();

    const blob = new Blob([certText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CogniShield_Session_Log_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });
});

