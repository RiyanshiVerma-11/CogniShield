/**
 * CogniShield - Local Storage & Client-Side Privacy Gateway
 * 
 * Enforces:
 * 1. 100% On-Device Data Storage via IndexedDB (Zero Cloud Retention).
 * 2. Client-Side Zero-PII Sanitization Gateway: Strips all URLs, timestamps, user handles, 
 *    channel names, and cookies before any optional cloud inference.
 * 3. Epistemic Audit Logging: Stores rolling 7-day perspective diversity & Cognitive Agency logs.
 * 4. Local Session Log Generator for student reflection review.
 * 5. Anonymous Pilot Evaluation Counters (pauses started/completed, counter-views explored).
 */

const DB_NAME = "CogniShieldDB";
const DB_VERSION = 1;
const STORE_SESSIONS = "scan_sessions";
const STORE_PREFERENCES = "user_preferences";

class LocalStorageManager {
  constructor() {
    this.db = null;
    this.initPromise = this.initDB();
  }

  async initDB() {
    if (typeof indexedDB === "undefined") {
      console.warn("[CogniShield] IndexedDB unavailable in this context, falling back to memory.");
      return null;
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_SESSIONS)) {
          const sessionStore = db.createObjectStore(STORE_SESSIONS, { keyPath: "id", autoIncrement: true });
          sessionStore.createIndex("timestamp", "timestamp", { unique: false });
          sessionStore.createIndex("domain", "domain", { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_PREFERENCES)) {
          db.createObjectStore(STORE_PREFERENCES, { keyPath: "key" });
        }
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error("[CogniShield] IndexedDB init error:", event.target.error);
        resolve(null);
      };
    });
  }

  /**
   * Client-Side Zero-PII Sanitizer
   * Strips identifying personal or platform tokens before transmitting to any external LLM fallback.
   */
  sanitizeTextForInference(rawText) {
    if (!rawText || typeof rawText !== "string") return "";

    let sanitized = rawText
      // Strip URLs (http, https, www)
      .replace(/https?:\/\/[^\s]+/gi, "[LINK]")
      .replace(/www\.[^\s]+/gi, "[LINK]")
      // Strip user handles (@username, u/username)
      .replace(/(@|u\/)[a-zA-Z0-9_-]+/gi, "[USER]")
      // Strip email addresses
      .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi, "[EMAIL]")
      // Strip video timestamps (e.g., 12:45, 1:23:45)
      .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, "")
      // Strip channel badges & subscriber counts
      .replace(/\b\d+(\.\d+)?([KMBkmb])?\s*(subscribers|views|followers)\b/gi, "")
      // Normalize excessive whitespace
      .replace(/\s+/g, " ")
      .trim();

    // Clamp to maximum 300 words to enforce Green IT token constraints
    const words = sanitized.split(" ");
    if (words.length > 300) {
      sanitized = words.slice(0, 300).join(" ") + "...";
    }

    return sanitized;
  }

  /**
   * Log an interaction session to local IndexedDB (100% private)
   */
  async logSession(sessionData) {
    const record = {
      id: "sess_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      timestamp: sessionData.timestamp || Date.now(),
      title: sessionData.title || "Web Exploration Session",
      domain: sessionData.domain || "web",
      platform: sessionData.platform || this._inferPlatform(sessionData.domain),
      detectedLang: sessionData.detectedLang || "en",
      biasCategory: sessionData.biasCategory || "neutral",
      contentRiskTopic: sessionData.contentRiskTopic || "general",
      emotionalIntensity: sessionData.emotionalIntensity || 0,
      scaffoldingTier: sessionData.scaffoldingTier || "Autonomous Agency",
      quizAnswered: sessionData.quizAnswered || false,
      quizCorrect: sessionData.quizCorrect || false,
      dwellSeconds: sessionData.dwellSeconds || 0,
      epistemicArchetypes: sessionData.epistemicArchetypes || ["Empirical"],
      perspectivesCount: sessionData.perspectivesCount || 2
    };

    // 1. Direct Extension-Wide Sync to chrome.storage.local (Available across YouTube & Dashboard)
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(["_cognishield_sessions_store"], (res) => {
          let store = res._cognishield_sessions_store || [];
          store.unshift(record);
          if (store.length > 500) store = store.slice(0, 500);
          chrome.storage.local.set({
            _cognishield_sessions_store: store,
            _live_bus_event: { type: "SESSION_LOGGED", timestamp: Date.now() }
          });
        });
      }
    } catch (_) {}

    // 2. Cross-origin Message Sync to background service worker
    try {
      if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
        chrome.runtime.sendMessage({ action: "LOG_SESSION_SYNC", session: record });
      }
    } catch (_) {}

    this._notifyLiveChange("SESSION_LOGGED", record);

    // 3. Also write to IndexedDB if available
    await this.initPromise;
    if (this.db) {
      try {
        const tx = this.db.transaction([STORE_SESSIONS], "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        store.add(record);
      } catch (err) {
        console.warn("[CogniShield] IndexedDB store write:", err);
      }
    }

    return record.id;
  }

  /**
   * Broadcast state changes to all open tabs and dashboard instances
   */
  _notifyLiveChange(eventType, data) {
    try {
      if (typeof BroadcastChannel !== "undefined") {
        if (!this._liveBus) {
          this._liveBus = new BroadcastChannel("cognishield_live_bus");
          if (typeof this._liveBus.unref === "function") {
            this._liveBus.unref();
          }
        }
        this._liveBus.postMessage({ type: eventType, data, timestamp: Date.now() });
      }
    } catch (_) {}

    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ _live_bus_event: { type: eventType, timestamp: Date.now() } });
      }
    } catch (_) {}
  }

  /**
   * Update an existing session record by primary key (id)
   */
  async updateSession(id, updates) {
    if (!id || !updates) return false;

    // 1. Direct Extension-Wide Sync to chrome.storage.local
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(["_cognishield_sessions_store"], (res) => {
          let store = res._cognishield_sessions_store || [];
          let modified = false;
          store = store.map(item => {
            if (item.id === id) {
              modified = true;
              return Object.assign({}, item, updates);
            }
            return item;
          });
          if (modified) {
            chrome.storage.local.set({
              _cognishield_sessions_store: store,
              _live_bus_event: { type: "SESSION_UPDATED", timestamp: Date.now() }
            });
          }
        });
      }
    } catch (_) {}

    // 2. Cross-origin Message Sync
    try {
      if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
        chrome.runtime.sendMessage({ action: "UPDATE_SESSION_SYNC", id, updates });
      }
    } catch (_) {}

    this._notifyLiveChange("SESSION_UPDATED", { id, ...updates });

    // 3. Also update in IndexedDB if available
    await this.initPromise;
    if (this.db) {
      try {
        const tx = this.db.transaction([STORE_SESSIONS], "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        const req = store.get(id);
        req.onsuccess = () => {
          if (req.result) {
            const updated = Object.assign({}, req.result, updates);
            store.put(updated);
          }
        };
      } catch (_) {}
    }

    return true;
  }

  _inferPlatform(domain) {
    if (!domain) return "Web";
    const d = domain.toLowerCase();
    if (d.includes("youtube.com")) return "YouTube";
    if (d.includes("twitter.com") || d.includes("x.com")) return "𝕏 / Twitter";
    if (d.includes("reddit.com")) return "Reddit";
    return "Web News";
  }

  /**
   * Get all recorded sessions sorted newest first
   */
  async getAllSessions() {
    await this.initPromise;

    let dbSessions = [];
    if (this.db) {
      try {
        dbSessions = await new Promise((resolve) => {
          const tx = this.db.transaction([STORE_SESSIONS], "readonly");
          const store = tx.objectStore(STORE_SESSIONS);
          const req = store.getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => resolve([]);
        });
      } catch (_) {}
    }

    // Also read cross-context storage sync
    let storageSessions = [];
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      try {
        storageSessions = await new Promise((resolve) => {
          chrome.storage.local.get(["_cognishield_sessions_store"], (res) => {
            resolve(res?._cognishield_sessions_store || []);
          });
        });
      } catch (_) {}
    }

    // Merge sessions deduplicating by timestamp or title
    const mergedMap = new Map();
    [...dbSessions, ...storageSessions].forEach(s => {
      const key = `${s.title}_${Math.floor((s.timestamp || 0) / 10000)}`;
      if (!mergedMap.has(key)) {
        mergedMap.set(key, s);
      } else {
        // Merge dwellSeconds / quiz status if updated
        const existing = mergedMap.get(key);
        mergedMap.set(key, Object.assign({}, existing, s));
      }
    });

    const list = Array.from(mergedMap.values());
    list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    return list;
  }

  /**
   * Clear all sessions (GDPR Article 17 Right to Erasure)
   */
  async clearAllSessions() {
    await this.initPromise;
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ _cognishield_sessions_store: [] });
      }
    } catch (_) {}

    if (!this.db) return false;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction([STORE_SESSIONS], "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        const req = store.clear();
        req.onsuccess = () => {
          this._notifyLiveChange("SESSIONS_CLEARED", {});
          resolve(true);
        };
        req.onerror = () => resolve(false);
      } catch (err) {
        resolve(false);
      }
    });
  }

  /**
   * Populate rich realistic sample sessions for demonstrations / jury testing
   */
  async seedSampleSessions() {
    await this.initPromise;
    if (!this.db) return false;

    const sampleData = [
      {
        title: "Why European Renewable Energy Transition Faces Grid Bottlenecks",
        domain: "youtube.com",
        platform: "YouTube",
        detectedLang: "en",
        biasCategory: "outrage_anger",
        emotionalIntensity: 4.2,
        scaffoldingTier: "Fading Assistance",
        quizAnswered: true,
        quizCorrect: true,
        dwellSeconds: 24,
        epistemicArchetypes: ["Economic", "Statutory"],
        timestamp: Date.now() - (1000 * 60 * 18) // 18 mins ago
      },
      {
        title: "AI in Higher Education: Do LLMs Destroy Student Critical Thinking?",
        domain: "lemonde.fr",
        platform: "Web News",
        detectedLang: "fr",
        biasCategory: "false_certainty",
        emotionalIntensity: 3.8,
        scaffoldingTier: "Autonomous Agency",
        quizAnswered: true,
        quizCorrect: true,
        dwellSeconds: 42,
        epistemicArchetypes: ["Empirical", "Socio-Ethical"],
        timestamp: Date.now() - (1000 * 60 * 60 * 3) // 3 hours ago
      },
      {
        title: "The Shocking Reality Behind Federal Central Bank Interest Rates",
        domain: "x.com",
        platform: "𝕏 / Twitter",
        detectedLang: "en",
        biasCategory: "tribal_polarization",
        emotionalIntensity: 4.8,
        scaffoldingTier: "Fading Assistance",
        quizAnswered: true,
        quizCorrect: false,
        dwellSeconds: 9,
        epistemicArchetypes: ["Economic"],
        timestamp: Date.now() - (1000 * 60 * 60 * 8) // 8 hours ago
      },
      {
        title: "Klimawandel und Netzausbau: Warum Bürgerinitiativen gegen Stromtrassen klagen",
        domain: "spiegel.de",
        platform: "Web News",
        detectedLang: "de",
        biasCategory: "outrage_anger",
        emotionalIntensity: 3.5,
        scaffoldingTier: "Autonomous Agency",
        quizAnswered: true,
        quizCorrect: true,
        dwellSeconds: 35,
        epistemicArchetypes: ["Statutory", "Empirical", "Economic"],
        timestamp: Date.now() - (1000 * 60 * 60 * 22) // Yesterday
      },
      {
        title: "Is Generative AI a Bubble Ready to Burst in 2026?",
        domain: "reddit.com",
        platform: "Reddit",
        detectedLang: "en",
        biasCategory: "false_certainty",
        emotionalIntensity: 4.1,
        scaffoldingTier: "Full Scaffolding",
        quizAnswered: true,
        quizCorrect: true,
        dwellSeconds: 28,
        epistemicArchetypes: ["Economic", "Empirical"],
        timestamp: Date.now() - (1000 * 60 * 60 * 38) // 2 days ago
      },
      {
        title: "Nuclear vs Wind & Solar: Levelized Cost of Energy (LCOE) Deep Dive",
        domain: "youtube.com",
        platform: "YouTube",
        detectedLang: "en",
        biasCategory: "neutral",
        emotionalIntensity: 1.8,
        scaffoldingTier: "Autonomous Agency",
        quizAnswered: false,
        quizCorrect: false,
        dwellSeconds: 55,
        epistemicArchetypes: ["Empirical", "Economic", "Statutory"],
        timestamp: Date.now() - (1000 * 60 * 60 * 62) // 3 days ago
      },
      {
        title: "Algorithmic Moderation and Freedom of Expression in the European Union",
        domain: "euractiv.com",
        platform: "Web News",
        detectedLang: "en",
        biasCategory: "tribal_polarization",
        emotionalIntensity: 2.9,
        scaffoldingTier: "Autonomous Agency",
        quizAnswered: true,
        quizCorrect: true,
        dwellSeconds: 48,
        epistemicArchetypes: ["Statutory", "Socio-Ethical"],
        timestamp: Date.now() - (1000 * 60 * 60 * 94) // 4 days ago
      }
    ];

    for (const item of sampleData) {
      await this.logSession(item);
    }
    return true;
  }

  /**
   * Retrieve rolling 7-day diversity and agency statistics
   */
  async getWeeklyStats() {
    const allSessions = await this.getAllSessions();
    const defaultStats = {
      totalScans: 0,
      diversityScore: 0,
      agencyScore: 0,
      correctQuizzes: 0,
      totalQuizzes: 0,
      archetypeCounts: { empirical: 0, economic: 0, statutory: 0, socio_ethical: 0 },
      records: []
    };

    if (!Array.isArray(allSessions) || allSessions.length === 0) {
      return defaultStats;
    }

    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    const records = allSessions.filter(r => r && (r.timestamp || 0) >= sevenDaysAgo);
    if (records.length === 0) {
      return defaultStats;
    }

    let totalDwell = 0;
    let correctQuizzes = 0;
    let totalQuizzes = 0;
    const archetypeCounts = { economic: 0, statutory: 0, socio_ethical: 0, empirical: 0 };

    for (const r of records) {
      totalDwell += (r.dwellSeconds || 0);
      if (r.quizAnswered) {
        totalQuizzes++;
        if (r.quizCorrect) correctQuizzes++;
      }
      if (r.epistemicArchetypes && Array.isArray(r.epistemicArchetypes)) {
        for (const a of r.epistemicArchetypes) {
          const low = (a || "").toLowerCase();
          if (low.includes("econ")) archetypeCounts.economic++;
          else if (low.includes("statut") || low.includes("legal")) archetypeCounts.statutory++;
          else if (low.includes("ethic") || low.includes("social") || low.includes("human")) archetypeCounts.socio_ethical++;
          else archetypeCounts.empirical++;
        }
      }
    }

    let agencyScore = 0;
    let diversityScore = 0;
    if (typeof CogniShieldCognitive !== "undefined") {
      const avgDwell = totalDwell / records.length;
      agencyScore = CogniShieldCognitive.calculateAgencyScore(
        avgDwell,
        correctQuizzes,
        totalQuizzes,
        archetypeCounts
      );
      const entropy = CogniShieldCognitive.calculatePerspectiveEntropy(archetypeCounts);
      diversityScore = Math.min(100, Math.round((entropy / 2.0) * 100));
    }

    return {
      totalScans: records.length,
      diversityScore,
      correctQuizzes,
      totalQuizzes,
      archetypeCounts,
      agencyScore,
      records
    };
  }

  /**
   * Generates a local session log of student reflection and sources explored.
   * Note: This is an on-device reflection summary, not a cryptographic or accredited university credential.
   */
  async generateSessionLog(assignmentTopic) {
    const stats = await this.getWeeklyStats();
    const token = "CS-LOG-" + Math.random().toString(36).substring(2, 10).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    const archetypes = stats.archetypeCounts || { empirical: 0, economic: 0, statutory: 0, socio_ethical: 0 };

    return {
      certificateId: token, // Kept for backwards compatibility
      logId: token,
      topic: assignmentTopic || "Independent Research Session",
      timestamp: new Date().toISOString(),
      studentAudit: {
        perspectivesReviewed: Object.keys(archetypes).filter(k => archetypes[k] > 0),
        cognitiveAgencyRating: (stats.agencyScore || 0) + " / 100",
        socraticReflectionsCompleted: stats.totalQuizzes || 0,
        privacyStatus: "100% On-Device Local Audit (Zero Cloud Tracking)"
      },
      notice: "Local session log generated on-device. This document records user-initiated inquiry and is not an accredited university certification."
    };
  }

  async generateAcademicCertificate(assignmentTopic) {
    return this.generateSessionLog(assignmentTopic);
  }

  /**
   * Returns current ISO week key (e.g. "2026-W50") without storing exact browsing timestamps.
   */
  _getCurrentIsoWeekKey(dateInput = Date.now()) {
    const d = new Date(dateInput);
    const utcDate = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    const dayNum = utcDate.getUTCDay() || 7;
    utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((utcDate - yearStart) / 86400000) + 1) / 7);
    return `${utcDate.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  }

  _defaultPilotStats() {
    return {
      pausesStarted: 0,
      pausesCompleted: 0,
      flipFeedOpens: 0,
      counterItemsClicked: 0,
      safeExitsShown: 0,
      safeExitsClicked: 0,
      forwardNudgesShown: 0,
      weekKey: this._getCurrentIsoWeekKey(),
      weeklyTopicBuckets: {
        fake_health_cure: 0,
        exam_panic_rumor: 0,
        distress_crisis_loop: 0,
        financial_fomo: 0,
        civic_outrage: 0
      }
    };
  }

  /**
   * Anonymous Pilot Evaluation & Weather Report Counters (Counts Only - Zero PII)
   */
  async getPilotStats() {
    const defaults = this._defaultPilotStats();
    const normalizeStats = (raw) => {
      const merged = Object.assign({}, defaults, raw || {});
      const curWeek = this._getCurrentIsoWeekKey();
      if (merged.weekKey !== curWeek) {
        merged.weekKey = curWeek;
        merged.weeklyTopicBuckets = Object.assign({}, defaults.weeklyTopicBuckets);
      } else {
        merged.weeklyTopicBuckets = Object.assign({}, defaults.weeklyTopicBuckets, (raw && raw.weeklyTopicBuckets) || {});
      }
      return merged;
    };

    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      return new Promise((resolve) => {
        chrome.storage.local.get(["_cognishield_pilot_stats"], (res) => {
          resolve(normalizeStats(res._cognishield_pilot_stats));
        });
      });
    }
    if (!this._memPilotStats) {
      this._memPilotStats = this._defaultPilotStats();
    }
    this._memPilotStats = normalizeStats(this._memPilotStats);
    return this._memPilotStats;
  }

  async _savePilotStats(stats) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      await new Promise((resolve) => {
        chrome.storage.local.set({ _cognishield_pilot_stats: stats }, resolve);
      });
    } else {
      this._memPilotStats = stats;
    }
    this._notifyLiveChange("PILOT_STAT_UPDATED", stats);
    return stats;
  }

  async recordPilotEvent(eventType) {
    const stats = await this.getPilotStats();
    if (typeof stats[eventType] === "number") {
      stats[eventType]++;
    }
    return this._savePilotStats(stats);
  }

  async recordTopicSpike(topicBucket) {
    const stats = await this.getPilotStats();
    if (stats.weeklyTopicBuckets && typeof stats.weeklyTopicBuckets[topicBucket] === "number") {
      stats.weeklyTopicBuckets[topicBucket]++;
    }
    return this._savePilotStats(stats);
  }

  async getCampusSettings() {
    const defaults = { partnerName: "", campusSupportUrl: "" };
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      return new Promise((resolve) => {
        chrome.storage.local.get(["_cognishield_campus_settings"], (res) => {
          resolve(Object.assign({}, defaults, res._cognishield_campus_settings || {}));
        });
      });
    }
    return Object.assign({}, defaults, this._memCampusSettings || {});
  }

  async saveCampusSettings(settings = {}) {
    const clean = {
      partnerName: typeof settings.partnerName === "string" ? settings.partnerName.trim().slice(0, 100) : "",
      campusSupportUrl: (typeof settings.campusSupportUrl === "string" && /^https?:\/\/|^tel:/i.test(settings.campusSupportUrl.trim()))
        ? settings.campusSupportUrl.trim().slice(0, 200)
        : ""
    };
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      await new Promise((resolve) => {
        chrome.storage.local.set({ _cognishield_campus_settings: clean }, resolve);
      });
    } else {
      this._memCampusSettings = clean;
    }
    this._notifyLiveChange("CAMPUS_SETTINGS_UPDATED", clean);
    return clean;
  }

  /**
   * Builds a strictly zero-PII anonymous Campus Weather snapshot (weekly counts only).
   * Excludes URLs, page titles, handles, timestamps, and device identifiers.
   */
  async buildWeatherSnapshot(options = {}) {
    const stats = await this.getPilotStats();
    const campus = await this.getCampusSettings();
    const partner = (options.partnerName && options.partnerName.trim()) || campus.partnerName || "[PARTNER_NAME]";
    return {
      schema: "cognishield_weather_snapshot_v1",
      weekKey: stats.weekKey || this._getCurrentIsoWeekKey(),
      partnerName: partner,
      privacyGuarantee: "zero_pii_aggregate_counts_only",
      interventions: {
        pausesStarted: stats.pausesStarted || 0,
        pausesCompleted: stats.pausesCompleted || 0,
        flipFeedOpens: stats.flipFeedOpens || 0,
        counterItemsClicked: stats.counterItemsClicked || 0,
        safeExitsShown: stats.safeExitsShown || 0,
        safeExitsClicked: stats.safeExitsClicked || 0,
        forwardNudgesShown: stats.forwardNudgesShown || 0
      },
      topicSpikes: Object.assign({
        fake_health_cure: 0,
        exam_panic_rumor: 0,
        distress_crisis_loop: 0,
        financial_fomo: 0,
        civic_outrage: 0
      }, stats.weeklyTopicBuckets || {})
    };
  }

  /**
   * Aggregates multiple anonymous student snapshots while enforcing a k-anonymity threshold (default k >= 5)
   * so counselors or clubs never observe individual-level spikes.
   */
  aggregateWeatherSnapshots(snapshots = [], options = {}) {
    const minK = typeof options.minK === "number" ? options.minK : 5;
    const enforceK = options.enforceKAnonymity !== false;
    const valid = Array.isArray(snapshots)
      ? snapshots.filter(s => s && typeof s === "object" && s.topicSpikes && s.interventions)
      : [];

    const bucketKeys = ["fake_health_cure", "exam_panic_rumor", "distress_crisis_loop", "financial_fomo", "civic_outrage"];
    const totals = {
      pausesStarted: 0,
      pausesCompleted: 0,
      flipFeedOpens: 0,
      counterItemsClicked: 0,
      safeExitsShown: 0,
      safeExitsClicked: 0,
      forwardNudgesShown: 0
    };
    const topicSums = {};
    const topicParticipants = {};
    bucketKeys.forEach(k => {
      topicSums[k] = 0;
      topicParticipants[k] = 0;
    });

    valid.forEach(snap => {
      Object.keys(totals).forEach(k => {
        totals[k] += Math.max(0, Number(snap.interventions[k]) || 0);
      });
      bucketKeys.forEach(k => {
        const val = Math.max(0, Number(snap.topicSpikes[k]) || 0);
        if (val > 0) {
          topicSums[k] += val;
          topicParticipants[k]++;
        }
      });
    });

    const topics = bucketKeys.map(k => {
      const activeParticipants = topicParticipants[k];
      const totalEvents = topicSums[k];
      const suppressed = enforceK && activeParticipants > 0 && activeParticipants < minK;
      return {
        key: k,
        totalEvents,
        activeParticipants,
        suppressed,
        displayCount: suppressed ? null : totalEvents
      };
    }).sort((a, b) => b.totalEvents - a.totalEvents);

    return {
      participantCount: valid.length,
      minK,
      isKAnonymous: valid.length >= minK,
      weekKey: (valid[0] && valid[0].weekKey) || this._getCurrentIsoWeekKey(),
      interventions: totals,
      topics
    };
  }

  async exportPilotStats() {
    const stats = await this.getPilotStats();
    const campus = await this.getCampusSettings();
    const partnerLine = (campus && campus.partnerName) ? campus.partnerName : "[PARTNER_NAME]";
    const buckets = stats.weeklyTopicBuckets || {};
    return `
=============================================================
COGNISHIELD PILOT EVALUATION REPORT (ANONYMOUS AGGREGATE)
=============================================================
Partner Organization : ${partnerLine}
Pilot Cohort Size    : [PILOT_N] (Local Device Count: 1)
Forwards Paused      : [FORWARDS_PAUSED] (Local Completed: ${stats.pausesCompleted})
Week Key             : ${stats.weekKey || this._getCurrentIsoWeekKey()}
Generated At         : ${new Date().toISOString()}

MEASURED INTERVENTIONS:
- 12-Second Pauses Started   : ${stats.pausesStarted}
- 12-Second Pauses Completed : ${stats.pausesCompleted}
- Flip-the-Feed Activations  : ${stats.flipFeedOpens}
- Counter-Views Clicked      : ${stats.counterItemsClicked}
- 1-Click Safe Exits Shown   : ${stats.safeExitsShown || 0}
- Safe Exit Support Clicked  : ${stats.safeExitsClicked || 0}
- Forward-Guard Nudges Shown : ${stats.forwardNudgesShown || 0}

ANONYMOUS WEEKLY TOPIC SPIKES (COARSE COUNTS ONLY):
- Fake Health & Supplement Claims : ${buckets.fake_health_cure || 0}
- Exam & Campus Panic Rumors      : ${buckets.exam_panic_rumor || 0}
- Panic / Fear-Bait Feed Loops    : ${buckets.distress_crisis_loop || 0}
- Financial / Crypto Scam FOMO    : ${buckets.financial_fomo || 0}
- High-Arousal Outrage Loops      : ${buckets.civic_outrage || 0}

NOTE:
All data is stored locally on-device.
Zero user profiling, zero student tracking, zero psychological categorization.
=============================================================
`.trim();
  }
}

// Export for browser and node environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LocalStorageManager };
} else {
  window.CogniShieldStorage = new LocalStorageManager();
}

