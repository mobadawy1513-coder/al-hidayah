/* ==========================================================================
   Al-Hidayah — Interactive Application Logic (EN / FR / DE)
   ========================================================================== */

(function () {
  const STORAGE_LANG = "alhidayah_lang";
  const STORAGE_THEME = "alhidayah_theme";
  const STORAGE_ROADMAP = "alhidayah_roadmap_v1";

  const state = {
    lang: detectInitialLang(),
    activeComp: "christianity",
    activePillar: "shahada",
    activePractical: "salah",
    activeProphetEra: "all",
    motion: {
      prayerId: "fajr",
      step: 0,
      playing: false,
      slow: false,
      timer: null
    },
    roadmapDone: loadRoadmap(),
    quiz: {
      index: 0,
      score: 0,
      answered: false,
      selected: null,
      finished: false
    }
  };

  const SALAH_POSES = {
    takbir: {
      legs: "M204 136 L204 194",
      torso: "M204 136 L204 80",
      headX: 204,
      headY: 56,
      arms: "M204 90 L182 80 L178 56",
      shadowX: 204,
      shadowRx: 24,
      cls: "pose-takbir"
    },
    qiyam: {
      legs: "M204 136 L204 194",
      torso: "M204 136 L204 80",
      headX: 204,
      headY: 56,
      arms: "M204 90 L194 110 L178 106",
      shadowX: 204,
      shadowRx: 24,
      cls: "pose-qiyam"
    },
    ruku: {
      legs: "M216 136 L216 194",
      torso: "M216 136 L148 134",
      headX: 126,
      headY: 134,
      arms: "M160 136 L188 158 L214 160",
      shadowX: 186,
      shadowRx: 44,
      cls: "pose-ruku"
    },
    itidal: {
      legs: "M204 136 L204 194",
      torso: "M204 136 L204 80",
      headX: 204,
      headY: 56,
      arms: "M204 90 L204 130 L204 146",
      shadowX: 204,
      shadowRx: 24,
      cls: "pose-itidal"
    },
    sujood: {
      legs: "M248 194 L204 192 L208 154",
      torso: "M208 154 L152 174",
      headX: 128,
      headY: 185,
      arms: "M162 170 L148 193 L126 193",
      shadowX: 188,
      shadowRx: 66,
      cls: "pose-sujood"
    },
    jalsa: {
      legs: "M236 194 L176 194 L198 170",
      torso: "M218 178 L216 124",
      headX: 216,
      headY: 100,
      arms: "M216 136 L202 162 L180 168",
      shadowX: 208,
      shadowRx: 40,
      cls: "pose-jalsa"
    },
    tashahhud: {
      legs: "M236 194 L176 194 L198 170",
      torso: "M218 178 L216 124",
      headX: 216,
      headY: 100,
      arms: "M216 136 L198 162 L170 154",
      shadowX: 208,
      shadowRx: 40,
      cls: "pose-tashahhud"
    },
    taslim: {
      legs: "M236 194 L176 194 L198 170",
      torso: "M218 178 L216 124",
      headX: 216,
      headY: 100,
      arms: "M216 136 L202 162 L182 168",
      shadowX: 208,
      shadowRx: 40,
      cls: "pose-taslim"
    }
  };

  function detectInitialLang() {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved && window.AL_HIDAYAH_DATA && window.AL_HIDAYAH_DATA[saved]) {
      return saved;
    }
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (nav === "fr" || nav === "de") return nav;
    return "en";
  }

  function loadRoadmap() {
    try {
      const raw = localStorage.getItem(STORAGE_ROADMAP);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveRoadmap() {
    try {
      localStorage.setItem(STORAGE_ROADMAP, JSON.stringify(state.roadmapDone));
    } catch {
      // Ignore storage quota errors
    }
  }

  function currentData() {
    return window.AL_HIDAYAH_DATA[state.lang] || window.AL_HIDAYAH_DATA.en;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Theme Handling
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const initial = saved || "light";
    document.documentElement.setAttribute("data-theme", initial);

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const next =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(STORAGE_THEME, next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Static i18n text labels
     ------------------------------------------------------------------------ */
  function renderStaticLabels() {
    const data = currentData();
    document.documentElement.lang = data.langCode;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (data.ui[key] !== undefined) {
        el.textContent = data.ui[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  /* ------------------------------------------------------------------------
     Section 1: Why Islam
     ------------------------------------------------------------------------ */
  function renderReasons() {
    const data = currentData();
    const grid = document.getElementById("reasonsGrid");
    if (!grid) return;

    grid.innerHTML = data.reasons
      .map(
        (r) => `
      <article class="reason-card">
        <div class="reason-num">${escapeHtml(r.num)}</div>
        <h3>${escapeHtml(r.title)}</h3>
        <p>${escapeHtml(r.body)}</p>
        <div class="reason-proof">${escapeHtml(r.proof)}</div>
      </article>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 2: Comparative Clarity
     ------------------------------------------------------------------------ */
  function renderComparison() {
    const data = currentData();
    const tabsEl = document.getElementById("compTabs");
    const panelEl = document.getElementById("compPanel");
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = data.comparisons
      .map(
        (c) => `
      <button type="button"
        class="comp-tab ${c.id === state.activeComp ? "active" : ""}"
        data-comp="${escapeHtml(c.id)}"
        role="tab"
        aria-selected="${c.id === state.activeComp}">
        ${escapeHtml(c.tab)}
      </button>
    `
      )
      .join("");

    tabsEl.querySelectorAll(".comp-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeComp = btn.dataset.comp;
        renderComparison();
      });
    });

    const active =
      data.comparisons.find((c) => c.id === state.activeComp) ||
      data.comparisons[0];

    panelEl.innerHTML = `
      <p class="comp-intro">${escapeHtml(active.intro)}</p>
      <div class="comp-grid">
        <div class="comp-col islam-col">
          <h4>✦ ${escapeHtml(data.ui.islamLabel)}</h4>
          <ul class="comp-list">
            ${active.islamPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </div>
        <div class="comp-col">
          <h4>${escapeHtml(active.otherLabel)}</h4>
          <ul class="comp-list">
            ${active.otherPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="comp-takeaway">
        <strong>${escapeHtml(data.ui.keyTakeaway)}</strong> ${escapeHtml(active.takeaway)}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 3: 6 Articles of Faith
     ------------------------------------------------------------------------ */
  function renderBeliefs() {
    const data = currentData();
    const grid = document.getElementById("beliefsGrid");
    if (!grid) return;

    grid.innerHTML = data.beliefs
      .map(
        (b) => `
      <article class="belief-card">
        <div class="belief-top">
          <span class="belief-index">${escapeHtml(b.index)}</span>
          <span class="belief-arabic" lang="ar">${escapeHtml(b.arabic)}</span>
        </div>
        <h3>${escapeHtml(b.title)}</h3>
        <p>${escapeHtml(b.body)}</p>
      </article>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 4: 5 Pillars Interactive
     ------------------------------------------------------------------------ */
  function renderPillars() {
    const data = currentData();
    const navEl = document.getElementById("pillarsNav");
    const detailEl = document.getElementById("pillarDetail");
    if (!navEl || !detailEl) return;

    navEl.innerHTML = data.pillars
      .map(
        (p) => `
      <button type="button"
        class="pillar-btn ${p.id === state.activePillar ? "active" : ""}"
        data-pillar="${escapeHtml(p.id)}"
        role="tab"
        aria-selected="${p.id === state.activePillar}">
        <span>
          <span class="pillar-btn-title">${escapeHtml(p.title)}</span>
          <span class="pillar-btn-sub">${escapeHtml(p.sub)}</span>
        </span>
        <span class="pillar-btn-ar" lang="ar">${escapeHtml(p.arabic)}</span>
      </button>
    `
      )
      .join("");

    navEl.querySelectorAll(".pillar-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePillar = btn.dataset.pillar;
        renderPillars();
      });
    });

    const active =
      data.pillars.find((p) => p.id === state.activePillar) || data.pillars[0];

    detailEl.innerHTML = `
      <div class="pillar-detail-header">
        <h3>${escapeHtml(active.title)} — ${escapeHtml(active.sub)}</h3>
        <span class="pillar-arabic-lg" lang="ar">${escapeHtml(active.arabic)}</span>
      </div>
      <p class="pillar-lead">${escapeHtml(active.lead)}</p>
      <div class="pillar-highlight-box">
        <p class="recitation-ar" lang="ar">${escapeHtml(active.highlightArabic)}</p>
        <p class="recitation-translit">${escapeHtml(active.highlightTranslit)}</p>
        <p class="recitation-meaning">${escapeHtml(active.highlightTrans)}</p>
      </div>
      <ul class="pillar-points">
        ${active.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
      </ul>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 5: Practical Guide (Wudu, Salah, 30-Day Roadmap)
     ------------------------------------------------------------------------ */
  function renderPractical() {
    const data = currentData();

    // Wudu
    const wuduEl = document.getElementById("wuduSteps");
    if (wuduEl) {
      wuduEl.innerHTML = data.wuduSteps
        .map(
          (s) => `
        <article class="step-card">
          <div class="step-badge">${escapeHtml(s.step)}</div>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${escapeHtml(s.body)}</p>
        </article>
      `
        )
        .join("");
    }

    // Salah
    const bannerEl = document.getElementById("salahBanner");
    if (bannerEl) {
      bannerEl.innerHTML = data.ui.salahBannerHtml;
    }

    const salahEl = document.getElementById("salahSteps");
    if (salahEl) {
      salahEl.innerHTML = data.salahSteps
        .map(
          (s) => `
        <article class="salah-step">
          <div class="salah-step-head">
            <span class="step-badge">${escapeHtml(s.step)}</span>
            <h4>${escapeHtml(s.title)}</h4>
          </div>
          <p>${escapeHtml(s.body)}</p>
          <div class="recitation-box">
            <p class="recitation-ar" lang="ar">${escapeHtml(s.ar)}</p>
            <p class="recitation-translit">${escapeHtml(s.translit)}</p>
            <p class="recitation-meaning">${escapeHtml(s.meaning)}</p>
          </div>
        </article>
      `
        )
        .join("");
    }

    // 30-Day Roadmap
    const roadEl = document.getElementById("roadmapGrid");
    if (roadEl) {
      roadEl.innerHTML = data.roadmap
        .map(
          (w) => `
        <div class="week-card">
          <h4>${escapeHtml(w.week)}</h4>
          <ul class="check-list">
            ${w.items
              .map((item) => {
                const checked = !!state.roadmapDone[item.id];
                return `
                  <li>
                    <label class="check-item ${checked ? "done" : ""}">
                      <input type="checkbox" data-task-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                      <span>${escapeHtml(item.text)}</span>
                    </label>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </div>
      `
        )
        .join("");

      roadEl.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.dataset.taskId;
          state.roadmapDone[id] = cb.checked;
          cb.closest(".check-item").classList.toggle("done", cb.checked);
          saveRoadmap();
          updateRoadmapProgress();
        });
      });
    }

    updateRoadmapProgress();
    renderRakahChart();
    renderSalahMotion();
  }

  /* ------------------------------------------------------------------------
     Animated Salah Motion Player (All 5 Daily Prayers with Exact Rak'ahs)
     ------------------------------------------------------------------------ */
  function getProphetsUi() {
    const pData = window.AL_HIDAYAH_PROPHETS;
    return (pData && pData.ui[state.lang]) || (pData && pData.ui.en) || {};
  }

  function getEssentialsUi() {
    const eData = window.AL_HIDAYAH_ESSENTIALS;
    return (eData && eData.ui[state.lang]) || (eData && eData.ui.en) || {};
  }

  function buildPrayerSequence(prayerId) {
    const data = currentData();
    const eData = window.AL_HIDAYAH_ESSENTIALS;
    const eUi = getEssentialsUi();
    const base = data.salahSteps;
    const prayer = (eData && eData.prayers.find((p) => p.id === prayerId)) || {
      id: "fajr",
      rakahs: 2
    };
    const totalR = prayer.rakahs;
    const seq = [];

    for (let r = 1; r <= totalR; r++) {
      if (r === 1) {
        seq.push({ ...base[0], pose: "takbir", rakah: r, totalR });
      } else {
        seq.push({
          title: eUi.standNextTitle || "Stand for Next Rak'ah",
          body: eUi.standNextBody || "Say 'Allāhu Akbar' and stand upright for the next Rak'ah.",
          ar: "اللَّهُ أَكْبَرُ",
          translit: "Allāhu Akbar",
          meaning: base[0].meaning,
          pose: "itidal",
          rakah: r,
          totalR
        });
      }
      seq.push({ ...base[1], pose: "qiyam", rakah: r, totalR });
      seq.push({ ...base[2], pose: "ruku", rakah: r, totalR });
      seq.push({ ...base[3], pose: "itidal", rakah: r, totalR });
      seq.push({ ...base[4], pose: "sujood", rakah: r, totalR });
      seq.push({ ...base[5], pose: "jalsa", rakah: r, totalR });
      seq.push({ ...base[4], pose: "sujood", rakah: r, totalR });

      if (r === 2 && totalR > 2) {
        seq.push({
          title: eUi.midTashahhudTitle || "Mid-Prayer Sitting (First Tashahhud)",
          body: eUi.midTashahhudBody || base[6].body,
          ar: base[6].ar,
          translit: base[6].translit,
          meaning: base[6].meaning,
          pose: "tashahhud",
          rakah: r,
          totalR
        });
      }
    }

    seq.push({ ...base[6], pose: "tashahhud", rakah: totalR, totalR });
    seq.push({ ...base[7], pose: "taslim", rakah: totalR, totalR });
    return seq;
  }

  function renderRakahChart() {
    const eData = window.AL_HIDAYAH_ESSENTIALS;
    if (!eData) return;
    const eUi = getEssentialsUi();

    const titleEl = document.getElementById("rakahChartTitle");
    const subEl = document.getElementById("rakahChartSub");
    if (titleEl && eUi.rakahChartTitle) titleEl.textContent = eUi.rakahChartTitle;
    if (subEl && eUi.rakahChartSub) subEl.textContent = eUi.rakahChartSub;

    const grid = document.getElementById("rakahCardsGrid");
    if (grid) {
      grid.innerHTML = eData.prayers
        .map((p) => {
          const loc = p[state.lang] || p.en;
          const isActive = p.id === state.motion.prayerId;
          return `
            <button type="button" class="rakah-card ${isActive ? "active" : ""}" data-prayer="${escapeHtml(p.id)}">
              <div class="rakah-card-top">
                <span class="rakah-card-name">${escapeHtml(loc.name)}</span>
                <span class="rakah-card-ar" lang="ar">${escapeHtml(p.arabic)}</span>
              </div>
              <span class="rakah-big-num">${escapeHtml(loc.fard)}</span>
              <span class="rakah-meta">${escapeHtml(loc.time)}</span>
              <span class="rakah-meta">${escapeHtml(loc.voice)}</span>
              <span class="rakah-meta"><em>${escapeHtml(loc.sunnah)}</em></span>
            </button>
          `;
        })
        .join("");

      grid.querySelectorAll(".rakah-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.motion.prayerId = btn.dataset.prayer;
          state.motion.step = 0;
          renderRakahChart();
          renderSalahMotion();
          document.getElementById("salahMotionPlayer").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    }
  }

  function renderSalahMotion() {
    const pUi = getProphetsUi();
    const eUi = getEssentialsUi();
    const eData = window.AL_HIDAYAH_ESSENTIALS;
    const seq = buildPrayerSequence(state.motion.prayerId);
    if (!seq.length) return;

    const idx = Math.max(0, Math.min(state.motion.step, seq.length - 1));
    state.motion.step = idx;
    const step = seq[idx];
    const pose = SALAH_POSES[step.pose] || SALAH_POSES.takbir;

    const titleEl = document.getElementById("motionTitle");
    const subEl = document.getElementById("motionSub");
    const playBtn = document.getElementById("motionPlayBtn");
    const speedBtn = document.getElementById("motionSpeedBtn");
    const prevBtn = document.getElementById("motionPrevBtn");
    const nextBtn = document.getElementById("motionNextBtn");
    const selLabel = document.getElementById("selectPrayerLabel");
    const rakahBadge = document.getElementById("rakahLiveBadge");
    const qiblahBadge = document.getElementById("qiblahLiveBadge");
    const counterEl = document.getElementById("motionStepCounter");
    const progFill = document.getElementById("motionProgressFill");

    if (titleEl && pUi.motionTitle) titleEl.textContent = pUi.motionTitle;
    if (subEl && pUi.motionSub) subEl.textContent = pUi.motionSub;
    if (playBtn) playBtn.textContent = state.motion.playing ? pUi.btnPause : pUi.btnPlay;
    if (speedBtn) speedBtn.textContent = state.motion.slow ? pUi.speedSlow : pUi.speedNormal;
    if (prevBtn && pUi.btnPrev) prevBtn.textContent = pUi.btnPrev;
    if (nextBtn && pUi.btnNext) nextBtn.textContent = pUi.btnNext;
    if (selLabel && eUi.selectPrayerLabel) selLabel.textContent = eUi.selectPrayerLabel;
    if (qiblahBadge && eUi.qiblahBadge) qiblahBadge.textContent = `🕋 ${eUi.qiblahBadge}`;
    if (rakahBadge) {
      rakahBadge.textContent = (eUi.rakahOf || "Rak'ah {r} of {total}")
        .replace("{r}", step.rakah)
        .replace("{total}", step.totalR);
    }
    if (counterEl) counterEl.textContent = `${idx + 1} / ${seq.length}`;
    if (progFill) progFill.style.width = `${Math.round(((idx + 1) / seq.length) * 100)}%`;

    // Prayer selector pills
    const pillsEl = document.getElementById("motionPrayerPills");
    if (pillsEl && eData) {
      pillsEl.innerHTML = eData.prayers
        .map((p) => {
          const loc = p[state.lang] || p.en;
          return `
            <button type="button"
              class="prayer-pill ${p.id === state.motion.prayerId ? "active" : ""}"
              data-mp="${escapeHtml(p.id)}"
              role="tab"
              aria-selected="${p.id === state.motion.prayerId}">
              ${escapeHtml(loc.name)} (${p.rakahs})
            </button>
          `;
        })
        .join("");

      pillsEl.querySelectorAll(".prayer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.motion.prayerId = btn.dataset.mp;
          state.motion.step = 0;
          renderRakahChart();
          renderSalahMotion();
        });
      });
    }

    // Update SVG figure smoothly
    const svg = document.getElementById("salahSvg");
    const legs = document.getElementById("figLegs");
    const torso = document.getElementById("figTorso");
    const head = document.getElementById("figHead");
    const arms = document.getElementById("figArms");
    const shadow = document.getElementById("figShadow");

    if (svg) svg.setAttribute("class", `salah-svg ${pose.cls}`);
    if (legs) legs.setAttribute("d", pose.legs);
    if (torso) torso.setAttribute("d", pose.torso);
    if (head) {
      head.setAttribute("cx", String(pose.headX));
      head.setAttribute("cy", String(pose.headY));
    }
    if (arms) arms.setAttribute("d", pose.arms);
    if (shadow) {
      shadow.setAttribute("cx", String(pose.shadowX));
      shadow.setAttribute("rx", String(pose.shadowRx));
    }

    // Info Panel
    const infoEl = document.getElementById("motionInfo");
    if (infoEl) {
      const activePrayer = eData && eData.prayers.find((p) => p.id === state.motion.prayerId);
      const pLoc = activePrayer ? activePrayer[state.lang] || activePrayer.en : null;
      infoEl.innerHTML = `
        <span class="motion-info-badge">${pLoc ? escapeHtml(pLoc.name) + " · " : ""}${escapeHtml(pUi.stepLabel || "Step")} ${idx + 1} / ${seq.length}</span>
        <h4>${escapeHtml(step.title)}</h4>
        <p>${escapeHtml(step.body)}</p>
        <div class="recitation-box">
          <p class="recitation-ar" lang="ar">${escapeHtml(step.ar)}</p>
          <p class="recitation-translit">${escapeHtml(step.translit)}</p>
          <p class="recitation-meaning">${escapeHtml(step.meaning)}</p>
        </div>
      `;
    }
  }

  function stopMotionTimer() {
    if (state.motion.timer) {
      clearInterval(state.motion.timer);
      state.motion.timer = null;
    }
  }

  function startMotionTimer() {
    stopMotionTimer();
    const intervalMs = state.motion.slow ? 4200 : 2300;
    state.motion.timer = setInterval(() => {
      const total = buildPrayerSequence(state.motion.prayerId).length;
      state.motion.step = (state.motion.step + 1) % total;
      renderSalahMotion();
    }, intervalMs);
  }

  /* ------------------------------------------------------------------------
     Section 5C: Sacred Cities (Ka'bah, Madinah, Al-Aqsa) & Essentials
     ------------------------------------------------------------------------ */
  function renderSacredAndEssentials() {
    const eData = window.AL_HIDAYAH_ESSENTIALS;
    if (!eData) return;
    const eUi = getEssentialsUi();

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    setTxt("navSacredLink", eUi.navSacred);
    setTxt("sacredEyebrow", eUi.sacredEyebrow);
    setTxt("sacredTitle", eUi.sacredTitle);
    setTxt("sacredDesc", eUi.sacredDesc);
    setTxt("placesHeading", eUi.placesHeading);
    setTxt("essentialsHeading", eUi.essentialsHeading);
    setTxt("phrasesHeading", eUi.phrasesHeading);

    const placesEl = document.getElementById("sacredPlacesGrid");
    if (placesEl) {
      placesEl.innerHTML = eData.places
        .map((pl) => {
          const loc = pl[state.lang] || pl.en;
          return `
            <article class="sacred-card">
              <span class="sacred-badge">${escapeHtml(loc.badge)}</span>
              <p class="sacred-arabic" lang="ar">${escapeHtml(pl.arabic)}</p>
              <h4>${escapeHtml(loc.name)}</h4>
              <p>${escapeHtml(loc.desc)}</p>
              <div class="sacred-fact">✦ ${escapeHtml(loc.fact)}</div>
            </article>
          `;
        })
        .join("");
    }

    const essEl = document.getElementById("essentialsGrid");
    if (essEl) {
      essEl.innerHTML = eData.essentials
        .map((es) => {
          const loc = es[state.lang] || es.en;
          return `
            <article class="essential-card">
              <span class="essential-icon" aria-hidden="true">${es.icon}</span>
              <h4>${escapeHtml(loc.title)}</h4>
              <p>${escapeHtml(loc.body)}</p>
            </article>
          `;
        })
        .join("");
    }

    const phrasesEl = document.getElementById("phrasesGrid");
    if (phrasesEl) {
      phrasesEl.innerHTML = eData.phrases
        .map(
          (ph) => `
        <article class="phrase-card">
          <p class="phrase-ar" lang="ar">${escapeHtml(ph.ar)}</p>
          <p class="phrase-translit">${escapeHtml(ph.translit)}</p>
          <p class="phrase-meaning">${escapeHtml(ph[state.lang] || ph.en)}</p>
        </article>
      `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 5B: Stories of All 25 Prophets
     ------------------------------------------------------------------------ */
  function renderProphets() {
    const pData = window.AL_HIDAYAH_PROPHETS;
    if (!pData) return;
    const pUi = getProphetsUi();

    const navLink = document.getElementById("navProphetsLink");
    const eyebrow = document.getElementById("prophetsEyebrow");
    const title = document.getElementById("prophetsTitle");
    const desc = document.getElementById("prophetsDesc");
    if (navLink && pUi.navProphets) navLink.textContent = pUi.navProphets;
    if (eyebrow && pUi.eyebrow) eyebrow.textContent = pUi.eyebrow;
    if (title && pUi.title) title.textContent = pUi.title;
    if (desc && pUi.desc) desc.textContent = pUi.desc;

    const filters = [
      { id: "all", label: pUi.filterAll },
      { id: "early", label: pUi.filterEarly },
      { id: "abraham", label: pUi.filterAbraham },
      { id: "israel", label: pUi.filterIsrael },
      { id: "final", label: pUi.filterFinal }
    ];

    const filtersEl = document.getElementById("prophetsFilters");
    if (filtersEl) {
      filtersEl.innerHTML = filters
        .map(
          (f) => `
        <button type="button"
          class="prophet-filter-btn ${f.id === state.activeProphetEra ? "active" : ""}"
          data-era="${escapeHtml(f.id)}"
          role="tab"
          aria-selected="${f.id === state.activeProphetEra}">
          ${escapeHtml(f.label)}
        </button>
      `
        )
        .join("");

      filtersEl.querySelectorAll(".prophet-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeProphetEra = btn.dataset.era;
          renderProphets();
        });
      });
    }

    const grid = document.getElementById("prophetsGrid");
    if (grid) {
      const items =
        state.activeProphetEra === "all"
          ? pData.list
          : pData.list.filter((p) => p.era === state.activeProphetEra);

      grid.innerHTML = items
        .map((p) => {
          const localized = p[state.lang] || p.en;
          return `
          <article class="prophet-story-card">
            <div class="prophet-card-top">
              <span class="prophet-num-badge">#${p.num} · ${escapeHtml(p.ref)}</span>
              <span class="prophet-arabic-name" lang="ar">${escapeHtml(p.arabic)}</span>
            </div>
            <h3>${escapeHtml(localized.name)}</h3>
            <p class="prophet-subtitle">${escapeHtml(localized.title)}</p>
            <p class="prophet-story-body">${escapeHtml(localized.story)}</p>
            <div class="prophet-lesson">
              <strong>${escapeHtml(pUi.lessonLabel)}</strong> ${escapeHtml(localized.lesson)}
            </div>
          </article>
        `;
        })
        .join("");
    }
  }

  function updateRoadmapProgress() {
    const data = currentData();
    const total = data.roadmap.reduce((acc, w) => acc + w.items.length, 0);
    const done = data.roadmap.reduce(
      (acc, w) => acc + w.items.filter((i) => state.roadmapDone[i.id]).length,
      0
    );
    const pct = total ? Math.round((done / total) * 100) : 0;

    const pctEl = document.getElementById("heroProgressPct");
    const barEl = document.getElementById("heroProgressBar");
    const rPctEl = document.getElementById("roadmapProgressPct");
    const rBarEl = document.getElementById("roadmapProgressBar");
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (rPctEl) rPctEl.textContent = `${pct}%`;
    if (rBarEl) rBarEl.style.width = `${pct}%`;
  }

  function switchPracticalMode(mode) {
    state.activePractical = mode;
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    document.querySelectorAll(".practical-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${mode}`);
    });
  }

  /* ------------------------------------------------------------------------
     Section 6: Quran, Duas & Prophet Muhammad
     ------------------------------------------------------------------------ */
  function renderQuranAndDuas() {
    const data = currentData();

    const versesEl = document.getElementById("versesList");
    if (versesEl) {
      versesEl.innerHTML = data.verses
        .map(
          (v) => `
        <article class="verse-card">
          <span class="verse-ref">${escapeHtml(v.ref)}</span>
          <p class="recitation-ar" lang="ar">${escapeHtml(v.ar)}</p>
          <p class="recitation-translit">${escapeHtml(v.translit)}</p>
          <p class="recitation-meaning">${escapeHtml(v.trans)}</p>
        </article>
      `
        )
        .join("");
    }

    const duasEl = document.getElementById("duasList");
    if (duasEl) {
      duasEl.innerHTML = data.duas
        .map(
          (d) => `
        <article class="dua-card">
          <span class="dua-occasion">${escapeHtml(d.occasion)}</span>
          <p class="recitation-ar" lang="ar">${escapeHtml(d.ar)}</p>
          <p class="recitation-translit">${escapeHtml(d.translit)}</p>
          <p class="recitation-meaning">${escapeHtml(d.trans)}</p>
        </article>
      `
        )
        .join("");
    }

    const prophetEl = document.getElementById("prophetCard");
    if (prophetEl) {
      prophetEl.innerHTML = `
        <h3>${escapeHtml(data.prophet.title)}</h3>
        <p>${escapeHtml(data.prophet.body)}</p>
        <div class="prophet-traits">
          ${data.prophet.traits
            .map(
              (t) => `
            <div class="trait-box">
              <strong>${escapeHtml(t.title)}</strong>
              <span>${escapeHtml(t.desc)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Section 7: FAQ Accordion
     ------------------------------------------------------------------------ */
  function renderFaqs() {
    const data = currentData();
    const listEl = document.getElementById("faqList");
    if (!listEl) return;

    listEl.innerHTML = data.faqs
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">${escapeHtml(item.a)}</div>
      </div>
    `
      )
      .join("");

    listEl.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const isOpen = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Section 8: Interactive Quiz
     ------------------------------------------------------------------------ */
  function renderQuiz() {
    const data = currentData();
    const box = document.getElementById("quizBox");
    if (!box) return;

    const total = data.quiz.length;
    const qState = state.quiz;

    if (qState.finished) {
      box.innerHTML = `
        <div class="quiz-result">
          <div class="quiz-score-circle">${qState.score}/${total}</div>
          <h3 class="quiz-question">${escapeHtml(data.ui.quizResultTitle)}</h3>
          <p class="section-desc" style="margin-bottom: 24px;">${escapeHtml(data.ui.quizResultMsg)}</p>
          <button type="button" class="btn btn-primary" id="quizRestartBtn">${escapeHtml(data.ui.quizRestart)}</button>
        </div>
      `;
      document.getElementById("quizRestartBtn").addEventListener("click", () => {
        state.quiz = { index: 0, score: 0, answered: false, selected: null, finished: false };
        renderQuiz();
      });
      return;
    }

    const current = data.quiz[qState.index];
    const qLabel = data.ui.quizQuestionOf
      .replace("{n}", qState.index + 1)
      .replace("{total}", total);
    const sLabel = data.ui.quizScoreLabel.replace("{score}", qState.score);

    box.innerHTML = `
      <div class="quiz-meta">
        <span>${escapeHtml(qLabel)}</span>
        <strong>${escapeHtml(sLabel)}</strong>
      </div>
      <h3 class="quiz-question">${escapeHtml(current.q)}</h3>
      <div class="quiz-options">
        ${current.opts
          .map((opt, idx) => {
            let cls = "quiz-opt";
            if (qState.answered) {
              if (idx === current.ans) cls += " correct";
              else if (idx === qState.selected) cls += " wrong";
            }
            return `
              <button type="button" class="${cls}" data-opt="${idx}" ${qState.answered ? "disabled" : ""}>
                ${escapeHtml(opt)}
              </button>
            `;
          })
          .join("")}
      </div>
      ${
        qState.answered
          ? `
        <div class="quiz-feedback">${escapeHtml(current.exp)}</div>
        <button type="button" class="btn btn-primary" id="quizNextBtn">
          ${escapeHtml(qState.index + 1 < total ? data.ui.quizNext : data.ui.quizFinish)}
        </button>
      `
          : ""
      }
    `;

    if (!qState.answered) {
      box.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.opt);
          qState.answered = true;
          qState.selected = picked;
          if (picked === current.ans) qState.score += 1;
          renderQuiz();
        });
      });
    } else {
      document.getElementById("quizNextBtn").addEventListener("click", () => {
        if (qState.index + 1 < total) {
          qState.index += 1;
          qState.answered = false;
          qState.selected = null;
        } else {
          qState.finished = true;
        }
        renderQuiz();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Render All & Event Wiring
     ------------------------------------------------------------------------ */
  function renderAll() {
    renderStaticLabels();
    renderReasons();
    renderComparison();
    renderBeliefs();
    renderPillars();
    renderPractical();
    renderProphets();
    renderSacredAndEssentials();
    renderQuranAndDuas();
    renderFaqs();
    renderQuiz();
  }

  function initEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && window.AL_HIDAYAH_DATA[nextLang]) {
          state.lang = nextLang;
          localStorage.setItem(STORAGE_LANG, nextLang);
          renderAll();
        }
      });
    });

    // Practical Mode Tabs
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchPracticalMode(btn.dataset.mode);
      });
    });

    // Salah Motion Player Controls
    const playBtn = document.getElementById("motionPlayBtn");
    const speedBtn = document.getElementById("motionSpeedBtn");
    const prevBtn = document.getElementById("motionPrevBtn");
    const nextBtn = document.getElementById("motionNextBtn");

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        state.motion.playing = !state.motion.playing;
        if (state.motion.playing) startMotionTimer();
        else stopMotionTimer();
        renderSalahMotion();
      });
    }
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        state.motion.slow = !state.motion.slow;
        if (state.motion.playing) startMotionTimer();
        renderSalahMotion();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const total = buildPrayerSequence(state.motion.prayerId).length;
        state.motion.step = (state.motion.step - 1 + total) % total;
        renderSalahMotion();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const total = buildPrayerSequence(state.motion.prayerId).length;
        state.motion.step = (state.motion.step + 1) % total;
        renderSalahMotion();
      });
    }

    // Hero Progress Link -> opens Roadmap tab & scrolls
    const progressLink = document.querySelector(".progress-link");
    if (progressLink) {
      progressLink.addEventListener("click", (e) => {
        e.preventDefault();
        switchPracticalMode("roadmap");
        document.getElementById("practical").scrollIntoView({ behavior: "smooth" });
      });
    }

    // Reset Roadmap
    const resetBtn = document.getElementById("resetRoadmapBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.roadmapDone = {};
        saveRoadmap();
        renderPractical();
      });
    }

    // Mobile Menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initEvents();
    switchPracticalMode(state.activePractical);
    renderAll();
  });
})();
