/**
 * CogniShield - Client-Side Manipulation Heatmap Highlighter
 * Scans page DOM elements for sensational and polarizing keywords using pure client-side JS regex.
 * Interactive features:
 *  - Click any highlighted phrase to inspect WHY it triggers System 1 + side-by-side neutral rewrite.
 *  - "Calm Mode" (De-sensationalize Page) toggle swaps flagged framing for calm, fact-only phrasing.
 * Zero API calls, zero latency, zero cloud emissions.
 */

const CATEGORY_INSIGHTS = {
  outrage_anger: {
    label: "Outrage & Anger Framing",
    system1Reason: "High-arousal anger words hijack the amygdala (System 1), making complex events feel like personal attacks so you react before checking facts.",
    question: "If you remove the emotional adjectives, what specific action or data point remains?"
  },
  false_certainty: {
    label: "False Certainty",
    system1Reason: "Absolutist claims ('100%', 'undeniable', 'hoax') bypass System 2 skepticism by pretending nuance or counter-evidence doesn't exist.",
    question: "What primary evidence would be needed to prove—or falsify—this claim?"
  },
  tribal_polarization: {
    label: "Tribal Polarization",
    system1Reason: "Us-vs-them labels trigger group-identity defense, turning policy or technical debates into loyalty tests instead of evidence reviews.",
    question: "Who benefits from framing this as two hostile camps rather than a shared problem?"
  },
  urgency_panic: {
    label: "Urgency & Panic Trigger",
    system1Reason: "Artificial time pressure ('before it's deleted', 'imminent collapse') triggers System 1 scarcity panic, short-circuiting deliberate System 2 verification.",
    question: "Is there an actual verified deadline, or is urgency being used to rush your judgment?"
  }
};

// Term-level calm, fact-only replacements (EN / DE / FR)
const NEUTRAL_REWRITE_MAP = {
  // English - Outrage / Anger
  "destroy": "significantly alter",
  "destroyed": "significantly altered",
  "destroys": "significantly alters",
  "destroying": "changing",
  "demolish": "critique",
  "demolished": "critiqued",
  "demolishes": "critiques",
  "obliterate": "outperform",
  "obliterated": "outperformed",
  "obliterates": "outperforms",
  "slam": "criticize",
  "slams": "criticizes",
  "eviscerate": "sharply critique",
  "eviscerated": "sharply critiqued",
  "eviscerates": "sharply critiques",
  "outrageous": "controversial",
  "disgusting": "concerning",
  "infuriating": "frustrating",
  "humiliated": "criticized",
  "humiliating": "uncomfortable",
  "pathetic": "inadequate",
  "treason": "serious misconduct",
  "traitor": "criticized official",
  "furious": "strongly opposed",
  "raging": "intense",
  "unhinged": "erratic",
  "shameful": "regrettable",
  "scandalous": "controversial",
  "cheating epidemic": "reported academic integrity issue",
  "reckless": "high-risk",
  "freaked everybody out": "caused widespread concern",
  "freaked everyone out": "caused widespread concern",
  "lied to people": "gave disputed statements",
  "lied to us": "gave disputed statements",
  "lied to the public": "gave disputed public statements",
  "dark side": "trade-offs",
  "dark truth": "overlooked analysis",
  "scary truth": "lesser-known analysis",
  "shocking truth": "notable finding",
  "nightmare": "major challenge",
  // English - False Certainty
  "undeniable": "widely cited",
  "indisputable": "strongly argued",
  "100%": "claimed",
  "absolute truth": "strong claim",
  "guaranteed": "projected",
  "irrefutable": "asserted",
  "hoax": "disputed claim",
  "they don't want you to know": "lesser-discussed detail",
  "they dont want you to know": "lesser-discussed detail",
  "secret exposed": "newly reported detail",
  "hidden truth": "underreported context",
  "censored truth": "contested viewpoint",
  "everyone knows": "many observers note",
  "obviously": "notably",
  "clearly without doubt": "according to proponents",
  "zero debate": "ongoing discussion",
  "miracle cure": "unverified health claim",
  "secret cure": "untested remedy claim",
  "cure overnight": "short-term claim",
  "magic pill": "supplement claim",
  "100% natural cure": "herbal supplement claim",
  "doctors hate this": "attention-seeking hook",
  "big pharma hides": "contested industry claim",
  "secret detox": "unverified detox trend",
  "boon or curse": "benefits and trade-offs",
  "blessing or curse": "benefits and trade-offs",
  "good or evil": "complex trade-offs",
  "friend or foe": "potential impacts",
  "threat or opportunity": "risks and opportunities",
  "hero or villain": "multifaceted role",
  // English - Tribal Polarization
  "us vs them": "competing viewpoints",
  "the enemy": "opposing side",
  "wake up sheeple": "consider carefully",
  "brainwashed": "strongly persuaded",
  "corrupt elite": "institutional leadership",
  "passive sheep": "unengaged audience",
  "they are lying": "their claims are disputed",
  "evil agenda": "stated policy goal",
  "infiltrated": "entered",
  "infiltration": "involvement",
  // English - Urgency / Panic
  "before it's deleted": "while available",
  "before its deleted": "while available",
  "watch this now": "worth reviewing",
  "urgent alert": "new update",
  "widespread panic": "public concern",
  "panic button": "emergency measure",
  "running out of time": "time-sensitive",
  "collapse imminent": "systemic risk cited",
  "disaster strikes": "major disruption occurs",
  "final warning": "latest notice",
  "human extinction": "long-term existential risk",
  "doomsday": "worst-case scenario",
  "threat to humanity": "systemic societal risk",
  "ai takeover": "rapid automation shift",
  "hidden danger": "overlooked risk",
  "kill all humans": "pose severe safety risks",
  "wipe us out": "cause severe harm",
  "catastrophic": "high-impact",
  "terribly dangerous": "potentially risky",
  "desperately needs": "would benefit from",
  "going rogue": "acting unpredictably",
  "getting worse": "worsening",
  "get worse": "worsen",
  "exams cancelled": "unverified schedule rumor",
  "exam cancelled": "unverified schedule rumor",
  "exams canceled": "unverified schedule rumor",
  "exam canceled": "unverified schedule rumor",
  "paper leaked": "unconfirmed exam rumor",
  "server breach": "reported technical claim",
  "forward to every batch": "share after checking official notice",
  "forward to every group": "share after checking official notice",
  "forward to every student": "share after checking official notice",
  "share before removal": "verify before sharing",
  // German (DE)
  "zerstört": "stark verändert",
  "vernichtet": "beeinträchtigt",
  "skandal": "Kontroverse",
  "absoluter skandal": "viel diskutierter Vorgang",
  "riesenskandal": "größere Kontroverse",
  "skandalös": "umstritten",
  "schandtat": "Fehlverhalten",
  "widerlich": "bedenklich",
  "empörend": "kritikwürdig",
  "entlarvt": "dokumentiert",
  "zerlegt": "kritisch analysiert",
  "wutentbrannt": "deutlich verärgert",
  "demütigung": "Niederlage",
  "fassungslos": "überrascht",
  "drohende katastrophe": "ernstes Risiko",
  "totaler kollaps": "starker Rückgang",
  "erbärmlich": "unzureichend",
  "unbestreitbar": "viel zitiert",
  "unwiderlegbar": "stark argumentiert",
  "die ganze wahrheit": "weitere Perspektive",
  "was verschwiegen wird": "weniger beachteter Aspekt",
  "garantiert": "prognostiziert",
  "kein zweifel": "aus Sicht der Autoren",
  "jeder weiß": "viele beobachten",
  "offensichtlich": "bemerkenswert",
  "wunderheilmittel": "ungeprüfte Gesundheitsbehauptung",
  "geheimrezept": "unbelegter Hinweis",
  "über nacht heilen": "stark vereinfachte Behauptung",
  "pharma-lüge": "umstrittene Behauptung",
  "schlafschafe": "unbeteiligte Zuschauer",
  "gehirnwäsche": "starke Beeinflussung",
  "eilmeldung": "aktuelle Meldung",
  "massenpanik": "große Verunsicherung",
  "letzte warnung": "aktueller Hinweis",
  "prüfungen abgesagt": "unbestätigte Prüfungsmeldung",
  "klausur geleakt": "unbestätigtes Gerücht",
  "sofort weiterleiten": "erst nach Prüfung teilen",
  // French (FR)
  "scandaleux": "controversé",
  "scandale absolu": "sujet très débattu",
  "pur scandale": "situation contestée",
  "détruit": "profondément modifié",
  "anéanti": "fortement réduit",
  "démoli": "critiqué",
  "honteux": "regrettable",
  "humilié": "mis en difficulté",
  "trahison": "rupture de confiance",
  "inadmissible": "contestable",
  "révoltant": "préoccupant",
  "catastrophe totale": "impact majeur",
  "irréfutable": "soutenu par les auteurs",
  "incontestable": "largement avancé",
  "vérité cachée": "élément peu médiatisé",
  "tout le monde sait": "de nombreux observateurs notent",
  "remède miracle": "allégation non vérifiée",
  "guérison instantanée": "promesse non prouvée",
  "les médecins vous cachent": "accroche sensationnaliste",
  "nous contre eux": "points de vue divergents",
  "élites corrompues": "responsables institutionnels",
  "moutons": "public peu critique",
  "lavage de cerveau": "forte influence",
  "urgence absolue": "sujet prioritaire",
  "alerte immédiate": "information récente",
  "panique générale": "vague d'inquiétude",
  "effondrement imminent": "risque systémique évoqué",
  "examens annulés": "rumeur non confirmée",
  "sujet fuité": "rumeur d'examen non vérifiée",
  "partagez d'urgence": "vérifier avant de partager"
};

const CATEGORY_FALLBACK_REWRITES = {
  outrage_anger: "notable concern",
  false_certainty: "asserted claim",
  tribal_polarization: "opposing perspective",
  urgency_panic: "time-sensitive issue"
};

class HeatmapHighlighter {
  constructor() {
    this.highlightClass = "cognishield-highlight";
    this.activeHighlights = 0;
    this.lastCategoryCounts = {};
    this.calmMode = false;
    this._eventsBound = false;
    this._activePopover = null;
    this._activeMark = null;
  }

  /**
   * Returns System 1 explanation & reflection prompt for a manipulation category.
   */
  getCategoryInsight(category) {
    return CATEGORY_INSIGHTS[category] || {
      label: "Emotional Framing",
      system1Reason: "Charged language nudges fast System 1 reactions over deliberate System 2 evaluation.",
      question: "What verifiable facts support this statement?"
    };
  }

  /**
   * Returns a calm, fact-only rewrite for a flagged term while preserving leading capitalization.
   */
  getNeutralRewrite(term, category) {
    if (!term || typeof term !== "string") {
      return CATEGORY_FALLBACK_REWRITES[category] || "neutral framing";
    }
    const trimmed = term.trim();
    const key = trimmed.toLowerCase().replace(/[’']/g, "'");
    let replacement = NEUTRAL_REWRITE_MAP[key];

    if (!replacement) {
      // Partial phrase fallback (e.g., "destroying our future" -> "changing our future")
      if (/^destroying\b/i.test(trimmed)) {
        replacement = trimmed.replace(/^destroying\b/i, "changing");
      } else if (/^destroy(ed|s)?\b/i.test(trimmed)) {
        replacement = trimmed.replace(/^destroy(ed|s)?\b/i, "affect$1");
      } else {
        replacement = CATEGORY_FALLBACK_REWRITES[category] || "contested framing";
      }
    }

    // Match leading capitalization of original term (avoid ALL CAPS to keep tone calm)
    if (/^[A-ZÄÖÜÉÈÊÀÂ]/.test(trimmed) && /^[a-zäöüéèêàâ]/.test(replacement)) {
      replacement = replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  /**
   * Highlights emotional triggers in targeted DOM elements without disrupting interactive elements.
   */
  highlightElements(elements, lang = "auto") {
    if (!elements || elements.length === 0) return { highlightedCount: 0, categoryCounts: {} };
    if (!window.CogniShieldRegex) return { highlightedCount: 0, categoryCounts: {} };

    this._bindGlobalEvents();
    this.clearHighlights();

    let totalCount = 0;
    const categoryCounts = {
      outrage_anger: 0,
      false_certainty: 0,
      tribal_polarization: 0,
      urgency_panic: 0
    };

    elements.forEach(el => {
      if (!el || el.closest(".cognishield-hud-container") || el.closest(".cognishield-mark-popover")) return;

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
      const textNodes = [];

      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.trim().length > 3) {
          textNodes.push(node);
        }
      }

      textNodes.forEach(textNode => {
        const text = textNode.nodeValue;
        const scanResult = window.CogniShieldRegex.scanText(text, lang);

        if (scanResult.matches && scanResult.matches.length > 0) {
          totalCount += scanResult.matches.length;
          const fragment = document.createDocumentFragment();
          let lastIdx = 0;

          // Sort matches by index ascending
          const sortedMatches = [...scanResult.matches].sort((a, b) => a.index - b.index);

          sortedMatches.forEach(m => {
            if (m.index < lastIdx) return; // avoid overlapping replacement errors

            categoryCounts[m.category] = (categoryCounts[m.category] || 0) + 1;

            // Append preceding regular text
            if (m.index > lastIdx) {
              fragment.appendChild(document.createTextNode(text.substring(lastIdx, m.index)));
            }

            const originalTerm = text.substr(m.index, m.length);
            const neutralRewrite = this.getNeutralRewrite(originalTerm, m.category);
            const insight = this.getCategoryInsight(m.category);

            // Create interactive highlight mark
            const mark = document.createElement("mark");
            mark.className = `cognishield-mark cognishield-cat-${m.category}`;
            mark.dataset.csCategory = m.category;
            mark.dataset.csOriginal = originalTerm;
            mark.dataset.csRewrite = neutralRewrite;
            mark.setAttribute("role", "button");
            mark.setAttribute("tabindex", "0");
            mark.setAttribute("aria-label", `${insight.label}: "${originalTerm}". Click to inspect System 1 trigger and neutral rewrite.`);
            mark.title = `Click to inspect [${insight.label}] & neutral rewrite`;

            if (this.calmMode) {
              mark.textContent = neutralRewrite;
              mark.classList.add("cognishield-calm-rewritten");
            } else {
              mark.textContent = originalTerm;
            }

            fragment.appendChild(mark);
            lastIdx = m.index + m.length;
          });

          // Append remaining text
          if (lastIdx < text.length) {
            fragment.appendChild(document.createTextNode(text.substring(lastIdx)));
          }

          if (textNode.parentNode) {
            textNode.parentNode.replaceChild(fragment, textNode);
          }
        }
      });
    });

    this.activeHighlights = totalCount;
    this.lastCategoryCounts = categoryCounts;
    return { highlightedCount: totalCount, categoryCounts };
  }

  /**
   * Toggles or sets "Calm Mode" (De-sensationalize Page), swapping all flagged phrases
   * to their neutral, fact-only rewrites or restoring originals.
   */
  setCalmMode(enabled) {
    this.calmMode = Boolean(enabled);
    if (typeof document === "undefined") return { enabled: this.calmMode, count: 0 };

    const marks = document.querySelectorAll("mark.cognishield-mark");
    marks.forEach(mark => {
      const original = mark.dataset.csOriginal || mark.textContent;
      const rewrite = mark.dataset.csRewrite || this.getNeutralRewrite(original, mark.dataset.csCategory);
      mark.dataset.csOriginal = original;
      mark.dataset.csRewrite = rewrite;

      if (this.calmMode) {
        mark.textContent = rewrite;
        mark.classList.add("cognishield-calm-rewritten");
      } else {
        mark.textContent = original;
        mark.classList.remove("cognishield-calm-rewritten");
      }
    });

    if (this.calmMode) {
      document.documentElement.classList.add("cognishield-calm-active");
    } else {
      document.documentElement.classList.remove("cognishield-calm-active");
    }

    // Refresh open popover button state if one is visible
    if (this._activePopover && this._activeMark) {
      this._renderPopover(this._activeMark);
    }

    try {
      document.dispatchEvent(new CustomEvent("cognishield:calmModeChanged", {
        detail: { enabled: this.calmMode, count: marks.length }
      }));
    } catch (_) {}

    return { enabled: this.calmMode, count: marks.length };
  }

  toggleCalmMode() {
    return this.setCalmMode(!this.calmMode);
  }

  /**
   * Binds delegated click, keyboard, and outside-click handlers once.
   */
  _bindGlobalEvents() {
    if (this._eventsBound || typeof document === "undefined") return;
    this._eventsBound = true;

    document.addEventListener("click", (e) => {
      const mark = e.target && e.target.closest ? e.target.closest("mark.cognishield-mark") : null;
      if (mark) {
        e.preventDefault();
        e.stopPropagation();
        if (this._activeMark === mark && this._activePopover) {
          this.closePopover();
        } else {
          this._openPopoverForMark(mark);
        }
        return;
      }

      if (this._activePopover && !e.target.closest("#cognishield-mark-popover")) {
        this.closePopover();
      }
    }, true);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this._activePopover) {
        this.closePopover();
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.matches && e.target.matches("mark.cognishield-mark")) {
        e.preventDefault();
        this._openPopoverForMark(e.target);
      }
    });
  }

  /**
   * Opens and positions the interactive System-1 / Neutral-Rewrite popover for a clicked <mark>.
   */
  _openPopoverForMark(mark) {
    this.closePopover();
    this._activeMark = mark;

    const popover = document.createElement("div");
    popover.id = "cognishield-mark-popover";
    popover.className = "cognishield-mark-popover";
    try {
      const theme = localStorage.getItem("cognishield_hud_theme");
      if (theme === "dark") popover.classList.add("theme-dark");
    } catch (_) {}

    document.body.appendChild(popover);
    this._activePopover = popover;
    this._renderPopover(mark);
    this._positionPopover(popover, mark);
  }

  _renderPopover(mark) {
    const popover = this._activePopover;
    if (!popover || !mark) return;

    const category = mark.dataset.csCategory || "outrage_anger";
    const original = mark.dataset.csOriginal || mark.textContent;
    const rewrite = mark.dataset.csRewrite || this.getNeutralRewrite(original, category);
    const insight = this.getCategoryInsight(category);
    const isPhraseRewritten = mark.classList.contains("cognishield-calm-rewritten");

    popover.innerHTML = `
      <div class="cs-pop-header">
        <span class="cs-pop-badge cs-pop-cat-${category}"></span>
        <button class="cs-pop-close" type="button" aria-label="Close inspection popover">&times;</button>
      </div>
      <div class="cs-pop-section">
        <div class="cs-pop-label">Why it triggers System 1</div>
        <p class="cs-pop-reason"></p>
        <p class="cs-pop-question"></p>
      </div>
      <div class="cs-pop-compare">
        <div class="cs-pop-box cs-pop-original">
          <span class="cs-pop-box-title">Original Framing</span>
          <span class="cs-pop-box-text"></span>
        </div>
        <div class="cs-pop-arrow" aria-hidden="true">&#8594;</div>
        <div class="cs-pop-box cs-pop-neutral">
          <span class="cs-pop-box-title">Neutral, Fact-Only</span>
          <span class="cs-pop-box-text"></span>
        </div>
      </div>
      <div class="cs-pop-actions">
        <button class="cs-pop-btn cs-pop-btn-phrase" type="button"></button>
        <button class="cs-pop-btn cs-pop-btn-calm" type="button"></button>
      </div>
    `;

    // Populate all text safely via textContent (zero XSS risk from page content)
    popover.querySelector(".cs-pop-badge").textContent = insight.label;
    popover.querySelector(".cs-pop-reason").textContent = insight.system1Reason;
    popover.querySelector(".cs-pop-question").textContent = `Ask: "${insight.question}"`;
    popover.querySelector(".cs-pop-original .cs-pop-box-text").textContent = `"${original}"`;
    popover.querySelector(".cs-pop-neutral .cs-pop-box-text").textContent = `"${rewrite}"`;

    const phraseBtn = popover.querySelector(".cs-pop-btn-phrase");
    phraseBtn.textContent = isPhraseRewritten ? "Restore Phrase" : "Apply Neutral Rewrite";
    phraseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (mark.classList.contains("cognishield-calm-rewritten")) {
        mark.textContent = original;
        mark.classList.remove("cognishield-calm-rewritten");
      } else {
        mark.textContent = rewrite;
        mark.classList.add("cognishield-calm-rewritten");
      }
      this._renderPopover(mark);
    });

    const calmBtn = popover.querySelector(".cs-pop-btn-calm");
    calmBtn.textContent = this.calmMode ? "Restore Original Page" : "De-sensationalize Page";
    if (this.calmMode) calmBtn.classList.add("active");
    calmBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleCalmMode();
    });

    popover.querySelector(".cs-pop-close").addEventListener("click", (e) => {
      e.stopPropagation();
      this.closePopover();
    });
  }

  _positionPopover(popover, mark) {
    const rect = mark.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const margin = 10;

    let top = rect.bottom + window.scrollY + 8;
    if (rect.bottom + popRect.height + 16 > window.innerHeight && rect.top > popRect.height + 16) {
      top = rect.top + window.scrollY - popRect.height - 8;
    }

    let left = rect.left + window.scrollX;
    const maxLeft = window.scrollX + window.innerWidth - popRect.width - margin;
    left = Math.max(window.scrollX + margin, Math.min(left, maxLeft));

    popover.style.top = `${top}px`;
    popover.style.left = `${left}px`;
  }

  closePopover() {
    if (this._activePopover && this._activePopover.parentNode) {
      this._activePopover.parentNode.removeChild(this._activePopover);
    }
    this._activePopover = null;
    this._activeMark = null;
  }

  /**
   * Removes all highlights and restores original text
   */
  clearHighlights() {
    this.closePopover();
    if (typeof document === "undefined") return;

    const marks = document.querySelectorAll("mark.cognishield-mark");
    marks.forEach(mark => {
      const parent = mark.parentNode;
      if (parent) {
        const original = mark.dataset.csOriginal || mark.textContent;
        parent.replaceChild(document.createTextNode(original), mark);
        parent.normalize();
      }
    });
    document.documentElement.classList.remove("cognishield-calm-active");
    this.activeHighlights = 0;
  }
}

// Export for browser and node environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { HeatmapHighlighter, CATEGORY_INSIGHTS, NEUTRAL_REWRITE_MAP };
} else {
  window.CogniShieldHighlighter = new HeatmapHighlighter();
}
