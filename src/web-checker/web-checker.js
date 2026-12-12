(function () {
  'use strict';

  const PRESETS = {
    exam: "URGENT ALERT: All semester exams cancelled due to a university server breach! Forward to every batch group before it's deleted!",
    cure: "Doctors hate this 100% natural miracle cure! Secret detox supplement can cure anxiety overnight — big pharma hides the truth!",
    calm: "The central bank held interest rates steady today following its quarterly monetary policy committee meeting. Officials noted inflation moderated in line with forecasts."
  };

  let sessionHistory = [];
  let calmRewriteActive = false;
  let lastText = '';
  let campusSupportUrl = '';

  try {
    const params = new URLSearchParams(window.location.search || '');
    const rawParam = (params.get('campus') || '').trim();
    if (/^https?:\/\/|^tel:/i.test(rawParam)) {
      campusSupportUrl = rawParam.slice(0, 200);
      localStorage.setItem('cognishield_wc_campus_url', campusSupportUrl);
    } else {
      const savedCampus = (localStorage.getItem('cognishield_wc_campus_url') || '').trim();
      if (/^https?:\/\/|^tel:/i.test(savedCampus)) campusSupportUrl = savedCampus;
    }
  } catch (_) {}

  const inputEl = document.getElementById('wc-input');
  const resultsEl = document.getElementById('wc-results');
  const btnAnalyze = document.getElementById('btn-wc-analyze');
  const btnCalm = document.getElementById('btn-wc-calm');
  const btnClear = document.getElementById('btn-wc-clear');
  const btnSimLoop = document.getElementById('btn-sim-loop');

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildHighlightedHtml(text, matches, useCalm) {
    if (!matches || matches.length === 0) return escapeHtml(text);
    const highlighter = window.CogniShieldHighlighter;
    const sorted = [...matches].sort((a, b) => a.index - b.index);
    let out = '';
    let lastIdx = 0;

    sorted.forEach(m => {
      if (m.index < lastIdx) return;
      if (m.index > lastIdx) {
        out += escapeHtml(text.slice(lastIdx, m.index));
      }
      const orig = text.substr(m.index, m.length);
      const rewrite = (highlighter && highlighter.getNeutralRewrite)
        ? highlighter.getNeutralRewrite(orig, m.category)
        : orig;
      if (useCalm) {
        out += `<mark class="wc-mark-calm" title="Original: ${escapeHtml(orig)}">${escapeHtml(rewrite)}</mark>`;
      } else {
        out += `<mark class="wc-mark-original" title="Neutral rewrite: ${escapeHtml(rewrite)}">${escapeHtml(orig)}</mark>`;
      }
      lastIdx = m.index + m.length;
    });

    if (lastIdx < text.length) out += escapeHtml(text.slice(lastIdx));
    return out;
  }

  function analyzeText(text, pushHistory = true) {
    const clean = (text || '').trim();
    if (!clean) {
      resultsEl.style.display = 'none';
      return;
    }
    lastText = clean;

    const regex = window.CogniShieldRegex;
    const cog = window.CogniShieldCognitive;
    const offline = window.CogniShieldOffline;

    const scan = regex ? regex.scanText(clean, 'auto') : { score: 0, matchCount: 0, matches: [], detectedLang: 'en' };
    const topicBucket = cog ? cog.classifyContentRiskTopic(clean) : 'general';
    const biasCategory = (scan.matches && scan.matches[0]) ? scan.matches[0].category : 'neutral';

    if (pushHistory) {
      sessionHistory.unshift({
        title: clean.slice(0, 80),
        emotionalIntensity: scan.score,
        biasCategory,
        contentRiskTopic: topicBucket,
        timestamp: Date.now()
      });
      if (sessionHistory.length > 20) sessionHistory = sessionHistory.slice(0, 20);
    }

    const safeExit = cog ? cog.evaluateSafeExit(sessionHistory, {
      title: clean,
      textPayload: clean,
      contentRiskTopic: topicBucket,
      emotionalIntensity: scan.score
    }, {
      campusSupportUrl
    }) : { showSafeExit: false, resources: [] };

    const socraticList = cog ? cog.getSocraticQuestions(biasCategory === 'neutral' ? 'outrage_anger' : biasCategory, scan.detectedLang) : [];
    const dossier = offline ? offline.matchDossier(clean, { title: clean.slice(0, 80) }) : null;
    const anchors = cog ? cog.getPublicInterestAnchors(clean) : [];

    const toneBadgeClass = scan.score >= 7 ? 'red' : (scan.score >= 3.5 ? 'amber' : 'green');
    const toneBadgeText = scan.score >= 7 ? `High Panic / Outrage (${scan.score.toFixed(1)}/10)` : (scan.score >= 3.5 ? `Elevated Emotion (${scan.score.toFixed(1)}/10)` : `Calm Tone (${scan.score.toFixed(1)}/10)`);

    let safeHtml = '';
    if (safeExit && safeExit.showSafeExit) {
      const linksHtml = (safeExit.resources || []).map(r => `
        <a href="${escapeHtml(r.telUrl || r.url)}" target="_blank" rel="noopener noreferrer" class="wc-safe-link">
          <strong>${escapeHtml(r.label)} ↗</strong>
          <span>${escapeHtml(r.sublabel || '')}</span>
        </a>
      `).join('');
      safeHtml = `
        <div class="wc-safe-card">
          <span class="wc-badge red">1-CLICK SAFE EXIT · ${safeExit.loopCount}+ HIGH-PANIC ITEMS IN SESSION</span>
          <h2>${escapeHtml(safeExit.headline)}</h2>
          <p style="font-size:13px;color:#334155;">${escapeHtml(safeExit.guidance)}</p>
          <div class="wc-safe-links">${linksHtml}</div>
          <p style="font-size:11px;color:#475569;margin-top:8px;">${escapeHtml(safeExit.disclaimer)}</p>
        </div>
      `;
    } else if (safeExit && safeExit.singleItemHealthCheck && safeExit.resources && safeExit.resources.length > 0) {
      const anchorsHtml = safeExit.resources.slice(0, 2).map(r => `
        <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="wc-safe-link">
          <strong>${escapeHtml(r.label)} ↗</strong>
          <span>${escapeHtml(r.sublabel || '')}</span>
        </a>
      `).join('');
      safeHtml = `
        <div class="wc-panel">
          <strong style="font-size:13px;color:#059669;">Verified Public Health Sources (Check Before Acting):</strong>
          <div class="wc-safe-links">${anchorsHtml}</div>
        </div>
      `;
    }

    const anchorsExtraHtml = (!safeHtml && anchors.length > 0) ? `
      <div class="wc-panel">
        <strong style="font-size:13px;">Primary Public-Interest Reference Hubs:</strong>
        <div class="wc-safe-links">
          ${anchors.map(a => `
            <a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="wc-safe-link">
              <strong>${escapeHtml(a.org)}: ${escapeHtml(a.name)} ↗</strong>
              <span>${escapeHtml(a.note)}</span>
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    const socraticQuestion = (dossier && dossier.socratic_dialogue && dossier.socratic_dialogue[0]) || socraticList[0] || 'What primary official notice or empirical evidence supports this claim?';

    resultsEl.innerHTML = `
      ${safeHtml}
      <div class="wc-panel">
        <div class="wc-score-row">
          <div>
            <strong>Emotional Manipulation &amp; Trigger Scan</strong>
            <span style="font-size:12px;color:#64748b;margin-left:6px;">(${scan.matchCount} trigger${scan.matchCount === 1 ? '' : 's'} · ${sessionHistory.length} check${sessionHistory.length === 1 ? '' : 's'} this session)</span>
          </div>
          <span class="wc-badge ${toneBadgeClass}">${toneBadgeText}</span>
        </div>
        <div class="wc-preview-box">${buildHighlightedHtml(clean, scan.matches, calmRewriteActive)}</div>
        <div class="wc-socratic"><strong>Pause 12s &amp; Ask Yourself:</strong> ${escapeHtml(socraticQuestion)}</div>
      </div>
      ${anchorsExtraHtml}
    `;
    resultsEl.style.display = 'flex';
  }

  document.querySelectorAll('.wc-preset-btn[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-preset');
      if (PRESETS[key] && inputEl) {
        inputEl.value = PRESETS[key];
        analyzeText(PRESETS[key], true);
      }
    });
  });

  btnSimLoop?.addEventListener('click', () => {
    const now = Date.now();
    sessionHistory = [
      { title: PRESETS.cure, emotionalIntensity: 7.4, biasCategory: 'false_certainty', contentRiskTopic: 'fake_health_cure', timestamp: now - 30000 },
      { title: "Miracle pill doctors hide — cure overnight!", emotionalIntensity: 7.9, biasCategory: 'urgency_panic', contentRiskTopic: 'fake_health_cure', timestamp: now - 90000 },
      { title: "Secret detox supplement big pharma hides!", emotionalIntensity: 8.1, biasCategory: 'false_certainty', contentRiskTopic: 'fake_health_cure', timestamp: now - 150000 }
    ];
    if (inputEl) inputEl.value = PRESETS.cure;
    analyzeText(PRESETS.cure, false);
  });

  btnAnalyze?.addEventListener('click', () => analyzeText(inputEl ? inputEl.value : '', true));
  btnCalm?.addEventListener('click', () => {
    calmRewriteActive = !calmRewriteActive;
    if (btnCalm) btnCalm.textContent = calmRewriteActive ? 'Show Original Text' : 'Toggle Calm Rewrite';
    if (lastText) analyzeText(lastText, false);
  });
  btnClear?.addEventListener('click', () => {
    sessionHistory = [];
    lastText = '';
    if (inputEl) inputEl.value = '';
    if (resultsEl) resultsEl.style.display = 'none';
  });
})();
