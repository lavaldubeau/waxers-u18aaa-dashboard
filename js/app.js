/* ==========================================================================
   Markham Waxers U18 AAA | Everett Dubeau #17 — Interactive Dashboard Logic
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    theme: "waxers17_theme",
    notepad: "waxers17_gameday_notepad",
    customAvatar: "waxers17_custom_avatar"
  };

  const DEFAULT_THEME = "high-contrast-light";
  const REFRESH_SECONDS = (window.DASHBOARD_CONFIG.autoRefreshMinutes || 30) * 60;

  let activeHub = "all";
  let searchQuery = "";
  let secondsRemaining = REFRESH_SECONDS;
  let refreshPaused = false;
  let refreshIntervalId = null;

  // DOM Elements
  const hubsContainer = document.getElementById("hubsContainer");
  const filterPillsEl = document.getElementById("filterPills");
  const fastJumpEl = document.getElementById("fastJumpSelect");
  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");
  const clockTimeEl = document.getElementById("clockTime");
  const clockDateEl = document.getElementById("clockDate");
  const refreshTimerEl = document.getElementById("refreshTimer");
  const lastUpdatedEl = document.getElementById("lastUpdated");
  const manualRefreshBtn = document.getElementById("manualRefreshBtn");
  const pauseRefreshBtn = document.getElementById("pauseRefreshBtn");
  const openAllBtn = document.getElementById("openAllBtn");
  const toastEl = document.getElementById("toast");

  // Avatar Elements
  const avatarImg = document.getElementById("playerAvatarImg");
  const avatarUploadBtn = document.getElementById("avatarUploadBtn");
  const avatarFileInput = document.getElementById("avatarFileInput");

  // Modals
  const notepadModal = document.getElementById("notepadModal");
  const openNotepadBtn = document.getElementById("openNotepadBtn");
  const closeNotepadBtn = document.getElementById("closeNotepadBtn");
  const saveNotepadBtn = document.getElementById("saveNotepadBtn");
  const clearNotepadBtn = document.getElementById("clearNotepadBtn");

  const previewModal = document.getElementById("previewModal");
  const previewTitle = document.getElementById("previewTitle");
  const previewIframe = document.getElementById("previewIframe");
  const previewPopoutLink = document.getElementById("previewPopoutLink");
  const closePreviewBtn = document.getElementById("closePreviewBtn");

  /* -------------------- Toast Helper -------------------- */
  let toastTimeout;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* -------------------- 3-Way Theme Engine -------------------- */
  function applyTheme(themeName, announce = false) {
    const validThemes = ["high-contrast-light", "classic-sportsbar", "sleek-arena"];
    const chosen = validThemes.includes(themeName) ? themeName : DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", chosen);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, chosen);
    } catch (_) {}

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      const isMatch = btn.dataset.themeChoice === chosen;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (announce) {
      const labels = {
        "high-contrast-light": "High-Contrast Tiles (Light)",
        "classic-sportsbar": "Classic Sports-Bar Grid",
        "sleek-arena": "Sleek Arena (Dark)"
      };
      showToast(`Theme switched to ${labels[chosen]}`);
    }
  }

  function initTheme() {
    let saved = DEFAULT_THEME;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme) || DEFAULT_THEME;
    } catch (_) {}
    applyTheme(saved, false);

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice, true));
    });
  }

  /* -------------------- Player Photo Avatar -------------------- */
  function initAvatar() {
    const fallbackSvg =
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
          <rect width="200" height="200" fill="#003580"/>
          <rect x="0" y="155" width="200" height="14" fill="#ffffff"/>
          <text x="100" y="64" text-anchor="middle" fill="#ffffff" font-family="Arial Black, sans-serif" font-size="24" letter-spacing="3">DUBEAU</text>
          <text x="100" y="138" text-anchor="middle" fill="#ffffff" font-family="Arial Black, sans-serif" font-size="82" font-weight="900">17</text>
        </svg>`
      );

    try {
      const custom = localStorage.getItem(STORAGE_KEYS.customAvatar);
      if (custom) {
        avatarImg.src = custom;
      } else {
        avatarImg.src = window.DASHBOARD_CONFIG.player.avatarPath;
      }
    } catch (_) {
      avatarImg.src = window.DASHBOARD_CONFIG.player.avatarPath;
    }

    avatarImg.addEventListener("error", () => {
      if (avatarImg.src !== fallbackSvg) {
        avatarImg.src = fallbackSvg;
      }
    });

    avatarUploadBtn.addEventListener("click", () => avatarFileInput.click());
    avatarFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const dataUrl = evt.target.result;
        avatarImg.src = dataUrl;
        try {
          localStorage.setItem(STORAGE_KEYS.customAvatar, dataUrl);
          showToast("Everett #17 photo updated & saved locally!");
        } catch (_) {
          showToast("Photo loaded for this session (file too large for localStorage).");
        }
      };
      reader.readAsDataURL(file);
    });
  }

  /* -------------------- Render Hubs, Filter Pills & Fast Jump -------------------- */
  function renderDashboard() {
    const hubs = window.DASHBOARD_CONFIG.hubs;

    // Filter Pills
    filterPillsEl.innerHTML = `<button class="filter-pill active" data-hub="all">All Hubs (${getAllCards().length})</button>`;
    hubs.forEach((hub) => {
      const btn = document.createElement("button");
      btn.className = "filter-pill";
      btn.dataset.hub = hub.id;
      btn.textContent = `${hub.shortLabel} (${hub.cards.length})`;
      filterPillsEl.appendChild(btn);
    });

    filterPillsEl.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeHub = pill.dataset.hub;
        filterPillsEl.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        applyFilters();
      });
    });

    // Fast Jump Dropdown
    fastJumpEl.innerHTML = `<option value="">⚡ Fast Jump to Any Site (10 Links)...</option>`;
    hubs.forEach((hub) => {
      const group = document.createElement("optgroup");
      group.label = hub.title;
      hub.cards.forEach((card) => {
        const opt = document.createElement("option");
        opt.value = card.url;
        opt.textContent = card.title;
        group.appendChild(opt);
      });
      fastJumpEl.appendChild(group);
    });

    fastJumpEl.addEventListener("change", () => {
      if (fastJumpEl.value) {
        window.open(fastJumpEl.value, "_blank", "noopener,noreferrer");
        fastJumpEl.selectedIndex = 0;
      }
    });

    // Hub Sections & Cards
    hubsContainer.innerHTML = "";
    hubs.forEach((hub) => {
      const section = document.createElement("section");
      section.className = "hub-section";
      section.dataset.hubId = hub.id;

      section.innerHTML = `
        <div class="hub-header">
          <div class="hub-title-wrap">
            <div class="hub-icon"><i class="${hub.icon}"></i></div>
            <h2 class="hub-title">${hub.title}</h2>
          </div>
          <span class="hub-count">${hub.cards.length} ${hub.cards.length === 1 ? "LINK" : "LINKS"}</span>
        </div>
        <div class="cards-grid"></div>
      `;

      const grid = section.querySelector(".cards-grid");

      hub.cards.forEach((card) => {
        const cardEl = document.createElement("article");
        cardEl.className = "link-card";
        cardEl.dataset.hubId = hub.id;
        cardEl.dataset.search = `${card.title} ${card.source} ${card.description} ${card.tags.join(" ")} ${hub.title}`.toLowerCase();

        const tagsHtml = card.tags.map((t) => `<span class="card-tag">${t}</span>`).join("");

        cardEl.innerHTML = `
          <div>
            <div class="card-top">
              <div class="card-emblem"><i class="${card.icon}"></i></div>
              <div class="card-meta">
                <div class="card-source">${card.source}</div>
                <h3 class="card-title">${card.title}</h3>
              </div>
            </div>
            <p class="card-desc" style="margin-top: 10px;">${card.description}</p>
            <div class="card-tags" style="margin-top: 10px;">${tagsHtml}</div>
          </div>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" href="${card.url}" target="_blank" rel="noopener noreferrer">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Link
            </a>
            <button class="btn btn-sm preview-btn" type="button" data-url="${card.url}" data-title="${card.title}">
              <i class="fa-solid fa-eye"></i> Preview
            </button>
            <button class="btn btn-sm copy-btn" type="button" data-url="${card.url}" title="Copy URL">
              <i class="fa-regular fa-copy"></i> Copy
            </button>
          </div>
        `;

        grid.appendChild(cardEl);
      });

      hubsContainer.appendChild(section);
    });

    // Attach Preview & Copy handlers
    hubsContainer.querySelectorAll(".preview-btn").forEach((btn) => {
      btn.addEventListener("click", () => openPreview(btn.dataset.title, btn.dataset.url));
    });

    hubsContainer.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const url = btn.dataset.url;
        try {
          await navigator.clipboard.writeText(url);
          showToast("Link copied to clipboard!");
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = url;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("Link copied to clipboard!");
        }
      });
    });
  }

  function getAllCards() {
    return window.DASHBOARD_CONFIG.hubs.flatMap((h) => h.cards);
  }

  /* -------------------- Search & Filter Logic -------------------- */
  function applyFilters() {
    let totalVisible = 0;
    const q = searchQuery.trim().toLowerCase();

    document.querySelectorAll(".hub-section").forEach((section) => {
      const hubMatch = activeHub === "all" || section.dataset.hubId === activeHub;
      let visibleInSection = 0;

      section.querySelectorAll(".link-card").forEach((card) => {
        const textMatch = !q || card.dataset.search.includes(q);
        const show = hubMatch && textMatch;
        card.classList.toggle("hidden", !show);
        if (show) visibleInSection++;
      });

      section.classList.toggle("hidden", visibleInSection === 0);
      totalVisible += visibleInSection;
    });

    emptyState.classList.toggle("visible", totalVisible === 0);
  }

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    applyFilters();
  });

  /* -------------------- Live Clock -------------------- */
  function updateClock() {
    const now = new Date();
    clockTimeEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    clockDateEl.textContent = now.toLocaleDateString([], {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  /* -------------------- 30-Minute Auto-Refresh Engine -------------------- */
  function formatCountdown(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateLastUpdatedStamp() {
    const now = new Date();
    lastUpdatedEl.textContent = `Updated: ${now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })}`;
  }

  function triggerRefresh(manual = false) {
    secondsRemaining = REFRESH_SECONDS;
    refreshTimerEl.textContent = formatCountdown(secondsRemaining);
    updateLastUpdatedStamp();

    manualRefreshBtn.classList.add("btn-icon-spin");
    document.querySelectorAll(".link-card:not(.hidden)").forEach((card) => {
      card.classList.remove("refresh-pulse");
      void card.offsetWidth;
      card.classList.add("refresh-pulse");
    });

    // If preview modal is currently open, reload the iframe too
    if (previewModal.classList.contains("open") && previewIframe.src) {
      previewIframe.src = previewIframe.src;
    }

    setTimeout(() => manualRefreshBtn.classList.remove("btn-icon-spin"), 750);
    if (manual) {
      showToast("Game Day Hub refreshed! Next auto-refresh in 30:00.");
    }
  }

  function startRefreshLoop() {
    updateLastUpdatedStamp();
    refreshTimerEl.textContent = formatCountdown(secondsRemaining);

    refreshIntervalId = setInterval(() => {
      if (refreshPaused) return;
      secondsRemaining--;
      if (secondsRemaining <= 0) {
        triggerRefresh(false);
      } else {
        refreshTimerEl.textContent = formatCountdown(secondsRemaining);
      }
    }, 1000);

    manualRefreshBtn.addEventListener("click", () => triggerRefresh(true));
    pauseRefreshBtn.addEventListener("click", () => {
      refreshPaused = !refreshPaused;
      pauseRefreshBtn.innerHTML = refreshPaused
        ? '<i class="fa-solid fa-play"></i> Resume'
        : '<i class="fa-solid fa-pause"></i> Pause';
      showToast(refreshPaused ? "Auto-refresh paused." : "30-minute auto-refresh resumed.");
    });
  }

  /* -------------------- Open All Game Day Tabs -------------------- */
  openAllBtn.addEventListener("click", () => {
    const cards = getAllCards();
    let blocked = false;
    cards.forEach((card) => {
      const win = window.open(card.url, "_blank", "noopener,noreferrer");
      if (!win) blocked = true;
    });
    if (blocked) {
      showToast("Your browser blocked pop-ups — allow pop-ups for this site to open all 10 tabs.");
    } else {
      showToast(`Launched all ${cards.length} Game Day tabs!`);
    }
  });

  /* -------------------- Brian's Game Day Notepad -------------------- */
  const noteFields = ["noteRink", "noteJersey", "noteWarmup", "noteOpponent", "noteBody"];

  function loadNotepad() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.notepad) || "{}");
      noteFields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && saved[id] !== undefined) el.value = saved[id];
      });
    } catch (_) {}
  }

  function saveNotepad(announce = true) {
    const data = {};
    noteFields.forEach((id) => {
      const el = document.getElementById(id);
      if (el) data[id] = el.value;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.notepad, JSON.stringify(data));
      if (announce) showToast("Brian's Game Day Note saved!");
    } catch (_) {
      showToast("Could not save to localStorage in this browser context.");
    }
  }

  openNotepadBtn.addEventListener("click", () => {
    loadNotepad();
    notepadModal.classList.add("open");
  });

  closeNotepadBtn.addEventListener("click", () => notepadModal.classList.remove("open"));
  saveNotepadBtn.addEventListener("click", () => {
    saveNotepad(true);
    notepadModal.classList.remove("open");
  });

  clearNotepadBtn.addEventListener("click", () => {
    noteFields.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = el.tagName === "SELECT" ? "Waxers Royal Blue (Home)" : "";
    });
    saveNotepad(false);
    showToast("Game Day Notepad cleared.");
  });

  // Auto-save as Brian types
  noteFields.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => saveNotepad(false));
  });

  /* -------------------- In-Page Preview Modal -------------------- */
  function openPreview(title, url) {
    previewTitle.textContent = title;
    previewPopoutLink.href = url;
    previewIframe.src = url;
    previewModal.classList.add("open");
  }

  function closePreview() {
    previewModal.classList.remove("open");
    previewIframe.src = "about:blank";
  }

  closePreviewBtn.addEventListener("click", closePreview);

  // Close modals on backdrop click or Escape key
  [notepadModal, previewModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        if (modal === previewModal) closePreview();
        else modal.classList.remove("open");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (previewModal.classList.contains("open")) closePreview();
      if (notepadModal.classList.contains("open")) notepadModal.classList.remove("open");
    }
  });

  /* -------------------- Boot -------------------- */
  initTheme();
  initAvatar();
  renderDashboard();
  updateClock();
  setInterval(updateClock, 1000);
  startRefreshLoop();
})();
