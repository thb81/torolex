(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  // 12 Spanish landscape assets — relative paths in PWA, base64-inlined in standalone bundle
  const MONTH_IMAGES = [
    'assets/months/01.jpg',
    'assets/months/02.jpg',
    'assets/months/03.jpg',
    'assets/months/04.jpg',
    'assets/months/05.jpg',
    'assets/months/06.jpg',
    'assets/months/07.jpg',
    'assets/months/08.jpg',
    'assets/months/09.jpg',
    'assets/months/10.jpg',
    'assets/months/11.jpg',
    'assets/months/12.jpg'
  ];

  const BULL_EMBLEM_SVG = `<svg viewBox="0 0 512 512" fill="none" aria-hidden="true">
    <rect width="512" height="512" rx="112" fill="#140D11"/>
    <path d="M98 112 C74 166 86 226 146 250 L176 232 C136 210 124 168 134 126 C120 118 108 112 98 112 Z" fill="#D5B06B"/>
    <path d="M414 112 C438 166 426 226 366 250 L336 232 C376 210 388 168 378 126 C392 118 404 112 414 112 Z" fill="#D5B06B"/>
    <path d="M160 202 L256 176 L352 202 L374 238 L334 266 L316 352 L256 410 L196 352 L178 266 L138 238 Z" fill="#9E2638"/>
    <path d="M168 214 L256 190 L344 214 L322 254 L256 238 L190 254 Z" fill="#120C0E" fill-opacity="0.5"/>
    <polygon points="194,258 232,268 206,276" fill="#F5EFE6"/>
    <polygon points="318,258 280,268 306,276" fill="#F5EFE6"/>
    <path d="M234 388 A24 24 0 1 0 278 388" stroke="#D5B06B" stroke-width="10" stroke-linecap="round"/>
  </svg>`;

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5"/></svg>',
    sessions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
    dictionary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    verbs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>',
    folders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>',
    io: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>'
  };

  const state = {
    view: 'home',
    activeSessionId: null,
    data: { folders: [], sessions: [], vocabulary: [], settings: { ...ToroLex.db.DEFAULT_SETTINGS } },
    storageStats: null,
    homeSearch: '',
    sessionFilter: { query: '', folderId: 'all', sort: 'newest' },
    sessionViewMode: 'cards',
    dictFilter: { query: '', pos: 'all', sessionId: 'all', folderId: 'all', contributor: 'all', verbFilter: 'all', date: '' },
    dictViewMode: 'cards',
    verbQuery: '',
    expandedVerbs: new Set(),
    verbMood: 'indicative',
    openTenses: new Set(['presente']),
    ioTab: 'export',
    exportSelectedSessions: new Set(),
    exportSelectedFolderId: '',
    importAnalysis: null,
    importRawJson: '',
    deferredInstallPrompt: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    return ToroLex.i18n.t(key);
  }

  function toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(t('io.copied'), 'success')).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      toast(t('io.copied'), 'success');
    } catch (_) {
      toast('Copy failed — please select text manually.', 'error');
    }
    document.body.removeChild(ta);
  }

  function applySettingsToDOM(settings) {
    ToroLex.i18n.setLanguage(settings.language || 'en');
    let effectiveTheme = settings.theme || 'dark';
    if (effectiveTheme === 'system') {
      effectiveTheme = (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', effectiveTheme);
    document.documentElement.setAttribute('data-accent', settings.accent || 'burgundy');
    document.documentElement.classList.toggle('reduced-motion', Boolean(settings.reducedMotion));
    state.sessionViewMode = settings.defaultVocabView || 'cards';
    state.verbMood = settings.lastConjugationMood || 'indicative';
    if (Array.isArray(settings.lastConjugationTenses) && settings.lastConjugationTenses.length) {
      state.openTenses = new Set(settings.lastConjugationTenses);
    }
  }

  async function refreshData() {
    state.data = await ToroLex.db.getAllData();
    state.storageStats = await ToroLex.db.getStorageStats();
    applySettingsToDOM(state.data.settings);
  }

  function getSessionVocab(sessionId) {
    return state.data.vocabulary.filter((v) =>
      v.primarySessionId === sessionId || (v.occurrences || []).some((o) => o.sessionId === sessionId)
    );
  }

  function getVocabSectionInSession(v, sessionId) {
    const occ = (v.occurrences || []).find((o) => o.sessionId === sessionId);
    if (occ && occ.sectionId) return occ.sectionId;
    if (v.primarySessionId === sessionId && v.primarySectionId) return v.primarySectionId;
    return null;
  }

  function hasDemoData() {
    return state.data.sessions.some((s) => s.isDemo) || state.data.folders.some((f) => f.isDemo);
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return `${bytes || 0} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  /* ========================================================================
     SHELL & NAVIGATION RENDER
     ======================================================================== */
  function renderNav() {
    const { folders, sessions, vocabulary, settings } = state.data;
    const verbCount = vocabulary.filter((v) => v.partOfSpeech === 'verb').length;

    const navItems = [
      { id: 'home', label: t('nav.home'), icon: ICONS.home },
      { id: 'sessions', label: t('nav.sessions'), icon: ICONS.sessions, badge: sessions.length },
      { id: 'dictionary', label: t('nav.dictionary'), icon: ICONS.dictionary, badge: vocabulary.length },
      { id: 'verbs', label: t('nav.verbs'), icon: ICONS.verbs, badge: verbCount },
      { id: 'folders', label: t('nav.folders'), icon: ICONS.folders, badge: folders.length },
      { id: 'io', label: t('nav.importExport'), icon: ICONS.io },
      { id: 'settings', label: t('nav.settings'), icon: ICONS.settings }
    ];

    const initials = (settings.displayName || settings.username || 'S').slice(0, 2).toUpperCase();
    const avatarHtml = settings.avatar
      ? `<img src="${esc(settings.avatar)}" alt="">`
      : esc(initials);

    const sidebar = document.getElementById('sidebarNav');
    if (sidebar) {
      sidebar.innerHTML = `
        <div class="brand-header">
          <div class="brand-emblem">${BULL_EMBLEM_SVG}</div>
          <div>
            <div class="brand-title">ToroLex</div>
            <div class="brand-subtitle">Léxico Español</div>
          </div>
        </div>
        <nav class="nav-list" aria-label="Main Navigation">
          ${navItems.map((n) => `
            <button type="button" class="nav-item ${state.view === n.id ? 'active' : ''}" data-nav="${n.id}">
              ${n.icon}
              <span>${esc(n.label)}</span>
              ${n.badge !== undefined ? `<span class="nav-badge">${n.badge}</span>` : ''}
            </button>
          `).join('')}
        </nav>
        <div class="sidebar-footer">
          <button type="button" class="profile-chip" data-nav="settings">
            <div class="avatar-circle">${avatarHtml}</div>
            <div class="profile-meta">
              <div class="profile-name">${esc(settings.displayName || settings.username)}</div>
              <div class="profile-status"><span class="status-dot"></span> ${esc(t('offlineReady'))}</div>
            </div>
          </button>
        </div>
      `;
    }

    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
      mobileNav.innerHTML = navItems.slice(0, 6).map((n) => `
        <button type="button" class="mobile-nav-btn ${state.view === n.id ? 'active' : ''}" data-nav="${n.id}" aria-label="${esc(n.label)}">
          ${n.icon}
          <span>${esc(n.label.split(' ')[0])}</span>
        </button>
      `).join('') + `
        <button type="button" class="mobile-nav-btn ${state.view === 'settings' ? 'active' : ''}" data-nav="settings" aria-label="${esc(t('nav.settings'))}">
          ${ICONS.settings}
          <span>${esc(t('nav.settings'))}</span>
        </button>
      `;
    }
  }

  /* ========================================================================
     VIEW 1: HOME DASHBOARD
     ======================================================================== */
  function renderHome() {
    const { folders, sessions, vocabulary } = state.data;
    const verbCount = vocabulary.filter((v) => v.partOfSpeech === 'verb').length;
    const now = new Date();
    const monthIdx = now.getMonth();
    const monthInfo = ToroLex.i18n.getMonthInfo(monthIdx);
    const heroImg = MONTH_IMAGES[monthIdx] || MONTH_IMAGES[0];

    const searchResults = state.homeSearch.trim()
      ? ToroLex.search.globalSearch(state.homeSearch, state.data)
      : [];

    const recentSessions = [...sessions]
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.number || 0) - (a.number || 0))
      .slice(0, 6);

    const folderMap = new Map(folders.map((f) => [f.id, f]));

    return `
      <section class="view-section">
        <div class="hero-dashboard">
          <img class="hero-bg-img" src="${heroImg}" alt="${esc(monthInfo.location)}">
          <div class="hero-overlay"></div>

          <div class="hero-top">
            <div class="month-pill">
              <span>${esc(t('home.monthCaptionPrefix'))} <strong>${esc(monthInfo.name)}</strong></span>
              <span>•</span>
              <span>${esc(monthInfo.location)}</span>
            </div>
            <div class="header-actions">
              ${state.deferredInstallPrompt ? `<button type="button" class="btn btn-gold btn-sm" id="installPwaBtn">Install ToroLex App</button>` : ''}
              <button type="button" class="btn btn-glass btn-sm" data-action="new-session">${ICONS.plus} ${esc(t('home.newSession'))}</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="new-vocab">${ICONS.plus} ${esc(t('home.addWord'))}</button>
            </div>
          </div>

          <div class="hero-center">
            <h1 class="hero-greeting">${esc(t('home.greeting'))}</h1>
            <p class="hero-tagline">${esc(t('home.tagline'))}</p>

            <div class="hero-search-wrap">
              <div class="search-bar-glass">
                <span style="color:#E2C07D;display:flex;">${ICONS.search}</span>
                <input type="search" id="globalSearchInput" value="${esc(state.homeSearch)}" placeholder="${esc(t('home.searchPlaceholder'))}" autocomplete="off">
                ${state.homeSearch ? `<button type="button" class="search-clear-btn" id="clearGlobalSearch" aria-label="Clear">×</button>` : ''}
              </div>
              <div id="globalSearchResults">
                ${renderGlobalSearchResults(searchResults)}
              </div>
            </div>
          </div>

          <div class="hero-stats">
            <button type="button" class="stat-glass" data-nav="dictionary">
              <div class="stat-value">${vocabulary.length}</div>
              <div class="stat-label">${esc(t('home.totalWords'))}</div>
            </button>
            <button type="button" class="stat-glass" data-nav="sessions">
              <div class="stat-value">${sessions.length}</div>
              <div class="stat-label">${esc(t('home.totalSessions'))}</div>
            </button>
            <button type="button" class="stat-glass" data-nav="verbs">
              <div class="stat-value">${verbCount}</div>
              <div class="stat-label">${esc(t('home.totalVerbs'))}</div>
            </button>
            <button type="button" class="stat-glass" data-nav="folders">
              <div class="stat-value">${folders.length}</div>
              <div class="stat-label">${esc(t('home.totalFolders'))}</div>
            </button>
          </div>
        </div>

        <div class="page-header" style="margin-bottom:14px;">
          <div>
            <h2 class="page-title" style="font-size:22px;">${esc(t('home.recentSessions'))}</h2>
          </div>
          <div class="header-actions">
            ${hasDemoData()
              ? `<button type="button" class="btn btn-glass btn-sm" data-action="remove-demo">${esc(t('home.removeDemo'))}</button>`
              : `<button type="button" class="btn btn-glass btn-sm" data-action="load-demo">${esc(t('home.loadDemo'))}</button>`}
            <button type="button" class="btn btn-glass btn-sm" data-nav="io">${esc(t('home.importPackage'))}</button>
          </div>
        </div>

        ${recentSessions.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.sessions}</div>
            <h3 class="empty-title">${esc(t('home.noSessionsYet'))}</h3>
            <p class="empty-desc">${esc(t('home.noSessionsDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-session">${ICONS.plus} ${esc(t('home.newSession'))}</button>
              <button type="button" class="btn btn-glass" data-nav="io">${esc(t('home.importPackage'))}</button>
              <button type="button" class="btn btn-gold" data-action="load-demo">${esc(t('home.loadDemo'))}</button>
            </div>
          </div>
        ` : `
          <div class="cards-grid">
            ${recentSessions.map((s) => renderSessionCard(s, folderMap)).join('')}
          </div>
        `}
      </section>
    `;
  }

  function renderGlobalSearchResults(results) {
    if (!state.homeSearch.trim()) return '';
    if (results.length === 0) {
      return `<div class="search-results-panel"><div style="padding:16px;text-align:center;color:var(--text-muted);">${esc(t('home.noResults'))}</div></div>`;
    }
    return `
      <div class="search-results-panel">
        ${results.map((r) => `
          <button type="button" class="search-result-item" data-search-type="${r.type}" data-search-id="${esc(r.id)}">
            <div style="min-width:0;">
              <div style="font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(r.title)}</div>
              ${r.subtitle ? `<div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(r.subtitle)}</div>` : ''}
            </div>
            <span class="result-type-badge badge-${r.type}">${esc(t('types.' + r.type))}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  /* ========================================================================
     VIEW 2: SESSIONS (LIST & INSIDE SESSION)
     ======================================================================== */
  function renderSessionCard(s, folderMap) {
    const count = getSessionVocab(s.id).length;
    const folder = s.folderId ? folderMap.get(s.folderId) : null;
    const padded = String(s.number || 0).padStart(2, '0');
    return `
      <article class="glass-card interactive session-card" data-open-session="${esc(s.id)}">
        <div class="session-card-top">
          <div class="session-icon-box">${s.coverImage ? `<img src="${esc(s.coverImage)}" alt="">` : esc(s.icon || '📖')}</div>
          <span class="session-num-pill">Session ${padded}</span>
        </div>
        <div>
          <h3 class="session-title">${esc(s.title)}</h3>
          <p class="session-topic">${esc(s.topic || s.description || '')}</p>
        </div>
        <div class="session-meta-row">
          <span>${esc(s.date || '')}${folder ? ' • ' + esc(folder.name) : ''}</span>
          <strong>${count} ${esc(count === 1 ? t('sessions.entrySingular') : t('sessions.entriesCount'))}</strong>
        </div>
      </article>
    `;
  }

  function renderSessionsView() {
    if (state.activeSessionId) {
      return renderSessionDetail(state.activeSessionId);
    }

    const { folders, sessions } = state.data;
    const folderMap = new Map(folders.map((f) => [f.id, f]));
    const q = ToroLex.search.normalizeText(state.sessionFilter.query);

    let list = sessions.filter((s) => {
      if (state.sessionFilter.folderId !== 'all') {
        if (state.sessionFilter.folderId === '__NONE__' && s.folderId) return false;
        if (state.sessionFilter.folderId !== '__NONE__' && s.folderId !== state.sessionFilter.folderId) return false;
      }
      if (q) {
        const blob = `${s.title} ${s.topic} ${s.description} ${s.number} ${s.date}`;
        if (!ToroLex.search.normalizeText(blob).includes(q)) return false;
      }
      return true;
    });

    const sort = state.sessionFilter.sort;
    list.sort((a, b) => {
      if (sort === 'newest') return (b.date || '').localeCompare(a.date || '') || (b.number || 0) - (a.number || 0);
      if (sort === 'oldest') return (a.date || '').localeCompare(b.date || '') || (a.number || 0) - (b.number || 0);
      if (sort === 'number') return (a.number || 0) - (b.number || 0);
      if (sort === 'alpha') return (a.title || '').localeCompare(b.title || '');
      return 0;
    });

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('sessions.title'))}</h1>
            <p class="page-subtitle">${esc(t('sessions.subtitle'))}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-primary" data-action="new-session">${ICONS.plus} ${esc(t('sessions.create'))}</button>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" class="input" id="sessionSearchInput" value="${esc(state.sessionFilter.query)}" placeholder="${esc(t('sessions.searchPlaceholder'))}">
          <select class="select" id="sessionFolderFilter">
            <option value="all">${esc(t('sessions.allFolders'))}</option>
            <option value="__NONE__" ${state.sessionFilter.folderId === '__NONE__' ? 'selected' : ''}>${esc(t('sessions.noFolder'))}</option>
            ${folders.map((f) => `<option value="${esc(f.id)}" ${state.sessionFilter.folderId === f.id ? 'selected' : ''}>${esc(f.icon + ' ' + f.name)}</option>`).join('')}
          </select>
          <select class="select" id="sessionSortSelect">
            <option value="newest" ${sort === 'newest' ? 'selected' : ''}>${esc(t('sessions.sortNewest'))}</option>
            <option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>${esc(t('sessions.sortOldest'))}</option>
            <option value="number" ${sort === 'number' ? 'selected' : ''}>${esc(t('sessions.sortNumber'))}</option>
            <option value="alpha" ${sort === 'alpha' ? 'selected' : ''}>${esc(t('sessions.sortAlpha'))}</option>
          </select>
        </div>

        ${list.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.sessions}</div>
            <h3 class="empty-title">${esc(t('home.noSessionsYet'))}</h3>
            <p class="empty-desc">${esc(t('home.noSessionsDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-session">${ICONS.plus} ${esc(t('sessions.create'))}</button>
              ${!hasDemoData() ? `<button type="button" class="btn btn-glass" data-action="load-demo">${esc(t('home.loadDemo'))}</button>` : ''}
            </div>
          </div>
        ` : `
          <div class="cards-grid">
            ${list.map((s) => renderSessionCard(s, folderMap)).join('')}
          </div>
        `}
      </section>
    `;
  }

  function renderSessionDetail(sessionId) {
    const session = state.data.sessions.find((s) => s.id === sessionId);
    if (!session) {
      state.activeSessionId = null;
      return renderSessionsView();
    }
    const folder = state.data.folders.find((f) => f.id === session.folderId);
    const vocabList = getSessionVocab(session.id);
    const sections = [...(session.sections || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
    const padded = String(session.number || 0).padStart(2, '0');

    const sectionIds = new Set(sections.map((sec) => sec.id));
    const unsectioned = vocabList.filter((v) => {
      const sid = getVocabSectionInSession(v, session.id);
      return !sid || !sectionIds.has(sid);
    });

    return `
      <section class="view-section">
        <div style="margin-bottom:14px;">
          <button type="button" class="btn btn-glass btn-sm" id="backToSessionsBtn">${ICONS.back} ${esc(t('sessions.backToSessions'))}</button>
        </div>

        <div class="glass-card" style="margin-bottom:20px;">
          <div class="page-header" style="margin-bottom:0;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div class="session-icon-box" style="width:58px;height:58px;font-size:28px;">${esc(session.icon || '📖')}</div>
              <div>
                <div class="tag-row" style="margin-bottom:4px;">
                  <span class="session-num-pill">Session ${padded}</span>
                  ${folder ? `<span class="mini-tag">${esc(folder.icon + ' ' + folder.name)}</span>` : ''}
                  ${session.date ? `<span class="mini-tag">${esc(session.date)}</span>` : ''}
                </div>
                <h1 class="page-title" style="font-size:26px;">${esc(session.title)}</h1>
                ${session.topic ? `<p class="page-subtitle">${esc(session.topic)}${session.description ? ' — ' + esc(session.description) : ''}</p>` : ''}
              </div>
            </div>
            <div class="header-actions">
              <div class="segmented">
                <button type="button" class="${state.sessionViewMode === 'cards' ? 'active' : ''}" data-session-view="cards">${esc(t('sessions.cardView'))}</button>
                <button type="button" class="${state.sessionViewMode === 'list' ? 'active' : ''}" data-session-view="list">${esc(t('sessions.listView'))}</button>
              </div>
              <button type="button" class="btn btn-glass btn-sm" data-action="add-section" data-session-id="${esc(session.id)}">${ICONS.plus} ${esc(t('sessions.addSection'))}</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="new-vocab" data-session-id="${esc(session.id)}">${ICONS.plus} ${esc(t('home.addWord'))}</button>
              <button type="button" class="btn btn-glass btn-sm" data-action="edit-session" data-session-id="${esc(session.id)}">${esc(t('common.edit'))}</button>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete-session" data-session-id="${esc(session.id)}">${esc(t('common.delete'))}</button>
            </div>
          </div>
        </div>

        ${vocabList.length === 0 && sections.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.dictionary}</div>
            <h3 class="empty-title">${esc(t('sessions.emptySession'))}</h3>
            <p class="empty-desc">${esc(t('sessions.emptySessionDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-vocab" data-session-id="${esc(session.id)}">${ICONS.plus} ${esc(t('home.addWord'))}</button>
              <button type="button" class="btn btn-glass" data-action="add-section" data-session-id="${esc(session.id)}">${ICONS.plus} ${esc(t('sessions.addSection'))}</button>
            </div>
          </div>
        ` : `
          ${sections.map((sec, idx) => {
            const items = vocabList.filter((v) => getVocabSectionInSession(v, session.id) === sec.id);
            return `
              <div class="section-block">
                <div class="section-header">
                  <div class="section-title-group">
                    <h3 class="section-title">${esc(sec.title)}</h3>
                    <span class="section-count">${items.length}</span>
                  </div>
                  <div class="header-actions">
                    <button type="button" class="btn btn-primary btn-xs" data-action="new-vocab" data-session-id="${esc(session.id)}" data-section-id="${esc(sec.id)}">${ICONS.plus} ${esc(t('sessions.addWordToSection'))}</button>
                    ${idx > 0 ? `<button type="button" class="btn btn-glass btn-xs" data-action="move-section" data-session-id="${esc(session.id)}" data-section-id="${esc(sec.id)}" data-dir="-1">↑</button>` : ''}
                    ${idx < sections.length - 1 ? `<button type="button" class="btn btn-glass btn-xs" data-action="move-section" data-session-id="${esc(session.id)}" data-section-id="${esc(sec.id)}" data-dir="1">↓</button>` : ''}
                    <button type="button" class="btn btn-glass btn-xs" data-action="rename-section" data-session-id="${esc(session.id)}" data-section-id="${esc(sec.id)}">${esc(t('sessions.renameSection'))}</button>
                    <button type="button" class="btn btn-danger btn-xs" data-action="delete-section" data-session-id="${esc(session.id)}" data-section-id="${esc(sec.id)}">${esc(t('sessions.deleteSection'))}</button>
                  </div>
                </div>
                ${items.length === 0
                  ? `<p style="color:var(--text-muted);font-size:13px;margin:4px 0;">—</p>`
                  : renderVocabCollection(items, state.sessionViewMode, session.id)}
              </div>
            `;
          }).join('')}

          ${unsectioned.length > 0 ? `
            <div class="section-block">
              <div class="section-header">
                <div class="section-title-group">
                  <h3 class="section-title">${esc(t('sessions.unsectioned'))}</h3>
                  <span class="section-count">${unsectioned.length}</span>
                </div>
              </div>
              ${renderVocabCollection(unsectioned, state.sessionViewMode, session.id)}
            </div>
          ` : ''}
        `}
      </section>
    `;
  }

  /* ========================================================================
     SHARED VOCABULARY CARD / COMPACT LIST RENDERER
     ======================================================================== */
  function renderVocabCollection(items, mode, contextSessionId) {
    const sessionMap = new Map(state.data.sessions.map((s) => [s.id, s]));

    if (mode === 'list') {
      return `
        <div class="vocab-compact-list">
          ${items.map((v) => {
            const origin = v.primarySessionId ? sessionMap.get(v.primarySessionId) : null;
            return `
              <div class="vocab-compact-row" data-open-vocab="${esc(v.id)}">
                <div>
                  <strong style="font-family:var(--font-serif);font-size:17px;">${esc(v.word)}</strong>
                  ${v.contributor ? `<span class="mini-tag" style="margin-left:8px;">${esc(v.contributor)}</span>` : ''}
                </div>
                <div class="hide-mobile" style="color:var(--gold);font-size:14px;">${esc(v.meaning || '')}</div>
                <div class="hide-mobile"><span class="pos-pill">${esc(t('pos.' + (v.partOfSpeech || 'other')))}</span></div>
                <div style="display:flex;gap:6px;justify-content:flex-end;">
                  ${origin && !contextSessionId ? `<button type="button" class="session-ref-link" data-open-session="${esc(origin.id)}">S${String(origin.number).padStart(2, '0')}</button>` : ''}
                  ${contextSessionId ? `<button type="button" class="btn btn-glass btn-xs" data-action="move-vocab" data-vocab-id="${esc(v.id)}" data-from-session="${esc(contextSessionId)}">${esc(t('common.move'))}</button>` : ''}
                  <button type="button" class="btn btn-glass btn-xs" data-action="edit-vocab" data-vocab-id="${esc(v.id)}">${esc(t('common.edit'))}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="cards-grid-2">
        ${items.map((v) => {
          const origin = v.primarySessionId ? sessionMap.get(v.primarySessionId) : null;
          return `
            <article class="glass-card interactive vocab-card" data-open-vocab="${esc(v.id)}">
              <div class="vocab-head">
                <div>
                  <h4 class="vocab-word">${esc(v.word)}</h4>
                  ${v.meaning ? `<div class="vocab-meaning">${esc(v.meaning)}</div>` : ''}
                </div>
                <span class="pos-pill">${esc(t('pos.' + (v.partOfSpeech || 'other')))}</span>
              </div>
              ${v.explanation ? `<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${esc(v.explanation)}</p>` : ''}
              ${v.exampleEs ? `
                <div class="vocab-example">
                  <div class="vocab-example-es">“${esc(v.exampleEs)}”</div>
                  ${v.exampleEn ? `<div class="vocab-example-en">${esc(v.exampleEn)}</div>` : ''}
                </div>
              ` : ''}
              <div class="tag-row" style="margin-top:auto;padding-top:6px;">
                ${origin ? `<button type="button" class="session-ref-link" data-open-session="${esc(origin.id)}">S${String(origin.number).padStart(2, '0')} · ${esc(origin.title)}</button>` : ''}
                ${v.contributor ? `<span class="mini-tag">${esc(v.contributor)}</span>` : ''}
                <div style="margin-left:auto;display:flex;gap:6px;">
                  ${contextSessionId ? `<button type="button" class="btn btn-glass btn-xs" data-action="move-vocab" data-vocab-id="${esc(v.id)}" data-from-session="${esc(contextSessionId)}">${esc(t('common.move'))}</button>` : ''}
                  <button type="button" class="btn btn-glass btn-xs" data-action="edit-vocab" data-vocab-id="${esc(v.id)}">${esc(t('common.edit'))}</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ========================================================================
     VIEW 3: DICTIONARY (CENTRAL VOCABULARY DATABASE)
     ======================================================================== */
  function renderDictionaryView() {
    const { folders, sessions, vocabulary } = state.data;
    const contributors = Array.from(new Set(vocabulary.map((v) => v.contributor).filter(Boolean))).sort();
    const filtered = ToroLex.search.filterVocabulary(vocabulary, sessions, state.dictFilter)
      .sort((a, b) => a.word.localeCompare(b.word, 'es'));

    const posKeys = ['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'expression', 'idiom', 'phrasal', 'other'];

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('vocab.title'))}</h1>
            <p class="page-subtitle">${esc(t('vocab.subtitle'))}</p>
          </div>
          <div class="header-actions">
            <div class="segmented">
              <button type="button" class="${state.dictViewMode === 'cards' ? 'active' : ''}" data-dict-view="cards">${esc(t('sessions.cardView'))}</button>
              <button type="button" class="${state.dictViewMode === 'list' ? 'active' : ''}" data-dict-view="list">${esc(t('sessions.listView'))}</button>
            </div>
            <button type="button" class="btn btn-primary" data-action="new-vocab">${ICONS.plus} ${esc(t('vocab.add'))}</button>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" class="input" id="dictSearchInput" value="${esc(state.dictFilter.query)}" placeholder="${esc(t('home.searchPlaceholder'))}">
          <select class="select" id="dictPosFilter">
            <option value="all">${esc(t('vocab.allPos'))}</option>
            ${posKeys.map((k) => `<option value="${k}" ${state.dictFilter.pos === k ? 'selected' : ''}>${esc(t('pos.' + k))}</option>`).join('')}
          </select>
          <select class="select" id="dictVerbFilter">
            <option value="all" ${state.dictFilter.verbFilter === 'all' ? 'selected' : ''}>${esc(t('vocab.allTypes'))}</option>
            <option value="verbs" ${state.dictFilter.verbFilter === 'verbs' ? 'selected' : ''}>${esc(t('vocab.verbsOnly'))}</option>
            <option value="non-verbs" ${state.dictFilter.verbFilter === 'non-verbs' ? 'selected' : ''}>${esc(t('vocab.nonVerbsOnly'))}</option>
          </select>
          <select class="select" id="dictSessionFilter">
            <option value="all">${esc(t('sessions.backToSessions'))}</option>
            ${sessions.map((s) => `<option value="${esc(s.id)}" ${state.dictFilter.sessionId === s.id ? 'selected' : ''}>S${String(s.number).padStart(2, '0')} — ${esc(s.title)}</option>`).join('')}
          </select>
          <select class="select" id="dictFolderFilter">
            <option value="all">${esc(t('sessions.allFolders'))}</option>
            ${folders.map((f) => `<option value="${esc(f.id)}" ${state.dictFilter.folderId === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}
          </select>
          ${contributors.length ? `
            <select class="select" id="dictContributorFilter">
              <option value="all">${esc(t('vocab.allContributors'))}</option>
              ${contributors.map((c) => `<option value="${esc(c)}" ${state.dictFilter.contributor === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          ` : ''}
          <input type="date" class="input" id="dictDateFilter" value="${esc(state.dictFilter.date)}" title="${esc(t('vocab.dateFilter'))}" style="max-width:165px;">
          <button type="button" class="btn btn-glass btn-sm" id="clearDictFiltersBtn">${esc(t('vocab.clearFilters'))}</button>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.dictionary}</div>
            <h3 class="empty-title">${esc(t('vocab.emptyDict'))}</h3>
            <p class="empty-desc">${esc(t('vocab.emptyDictDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-vocab">${ICONS.plus} ${esc(t('vocab.add'))}</button>
              ${!hasDemoData() ? `<button type="button" class="btn btn-glass" data-action="load-demo">${esc(t('home.loadDemo'))}</button>` : ''}
            </div>
          </div>
        ` : renderVocabCollection(filtered, state.dictViewMode, null)}
      </section>
    `;
  }

  /* ========================================================================
     VIEW 4: VERBS & CONJUGATION ENGINE
     ======================================================================== */
  function renderVerbsView() {
    const { vocabulary, sessions, settings } = state.data;
    const sessionMap = new Map(sessions.map((s) => [s.id, s]));
    const variety = settings.spanishVariety || 'castilian';
    const q = ToroLex.search.normalizeText(state.verbQuery);

    const verbs = vocabulary
      .filter((v) => v.partOfSpeech === 'verb')
      .filter((v) => !q || ToroLex.search.normalizeText(`${v.word} ${v.meaning} ${v.explanation}`).includes(q))
      .sort((a, b) => a.word.localeCompare(b.word, 'es'));

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('verbs.title'))}</h1>
            <p class="page-subtitle">${esc(t('verbs.subtitle'))}</p>
          </div>
          <div class="header-actions">
            <div class="segmented">
              <button type="button" class="${variety === 'castilian' ? 'active' : ''}" data-variety="castilian">${esc(t('verbs.varietyCastilian'))}</button>
              <button type="button" class="${variety === 'latam' ? 'active' : ''}" data-variety="latam">${esc(t('verbs.varietyLatam'))}</button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="new-vocab" data-default-pos="verb">${ICONS.plus} ${esc(t('home.addWord'))}</button>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" class="input" id="verbSearchInput" value="${esc(state.verbQuery)}" placeholder="${esc(t('verbs.searchPlaceholder'))}">
        </div>

        ${verbs.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.verbs}</div>
            <h3 class="empty-title">${esc(t('verbs.emptyVerbs'))}</h3>
            <p class="empty-desc">${esc(t('verbs.emptyVerbsDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-vocab" data-default-pos="verb">${ICONS.plus} ${esc(t('vocab.add'))}</button>
              ${!hasDemoData() ? `<button type="button" class="btn btn-glass" data-action="load-demo">${esc(t('home.loadDemo'))}</button>` : ''}
            </div>
          </div>
        ` : `
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${verbs.map((v) => renderVerbAccordionCard(v, variety, sessionMap)).join('')}
          </div>
        `}
      </section>
    `;
  }

  function renderVerbAccordionCard(v, variety, sessionMap) {
    const isExpanded = state.expandedVerbs.has(v.id);
    const conj = ToroLex.conjugator.conjugate(v.word, v.verbMeta && v.verbMeta.customConjugation);
    const origin = v.primarySessionId ? sessionMap.get(v.primarySessionId) : null;
    const classif = (v.verbMeta && v.verbMeta.irregularity && v.verbMeta.irregularity !== 'auto')
      ? v.verbMeta.irregularity
      : (conj ? conj.classification : 'irregular');
    const isRefl = (v.verbMeta && typeof v.verbMeta.reflexive === 'boolean')
      ? (v.verbMeta.reflexive || (conj && conj.isReflexive))
      : (conj && conj.isReflexive);

    return `
      <article class="glass-card verb-card ${isExpanded ? 'expanded' : ''}">
        <button type="button" class="verb-summary-btn" data-toggle-verb="${esc(v.id)}" aria-expanded="${isExpanded}">
          <div style="min-width:0;">
            <span class="verb-infinitive">${esc(v.word)}</span>
            ${v.meaning ? `<span class="verb-meaning-inline">${esc(v.meaning)}</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <span class="mini-tag">${esc(classif)}</span>
            ${isRefl ? `<span class="pos-pill">${esc(t('verbs.reflexiveTag'))}</span>` : ''}
            <span class="verb-chevron">${ICONS.chevronDown}</span>
          </div>
        </button>

        ${isExpanded ? `
          <div class="verb-body">
            ${v.explanation ? `<p style="margin:12px 0 8px;font-size:13.5px;color:var(--text-secondary);">${esc(v.explanation)}</p>` : ''}
            ${v.exampleEs ? `
              <div class="vocab-example" style="margin-bottom:12px;">
                <div class="vocab-example-es">“${esc(v.exampleEs)}”</div>
                ${v.exampleEn ? `<div class="vocab-example-en">${esc(v.exampleEn)}</div>` : ''}
              </div>
            ` : ''}
            <div class="tag-row" style="margin-bottom:10px;">
              ${origin ? `<button type="button" class="session-ref-link" data-open-session="${esc(origin.id)}">S${String(origin.number).padStart(2, '0')} · ${esc(origin.title)}</button>` : ''}
              ${(v.synonyms || []).length ? `<span class="mini-tag">${esc(t('vocab.synonymsLabel'))}: ${esc(v.synonyms.join(', '))}</span>` : ''}
              ${(v.antonyms || []).length ? `<span class="mini-tag">${esc(t('vocab.antonymsLabel'))}: ${esc(v.antonyms.join(', '))}</span>` : ''}
              <button type="button" class="btn btn-glass btn-xs" style="margin-left:auto;" data-action="edit-vocab" data-vocab-id="${esc(v.id)}">${esc(t('common.edit'))}</button>
            </div>

            ${!conj ? `
              <div style="padding:14px;border-radius:var(--radius-md);background:rgba(212,154,66,0.12);border:1px solid rgba(212,154,66,0.35);font-size:13.5px;color:var(--text-secondary);">
                ${esc(t('verbs.unavailable'))}
              </div>
            ` : renderConjugationPanel(conj, variety)}
          </div>
        ` : ''}
      </article>
    `;
  }

  function renderConjugationPanel(conj, variety) {
    const mood = state.verbMood;
    const isLatam = variety === 'latam';
    const pronouns = isLatam ? ToroLex.conjugator.PRONOUNS_LATAM : ToroLex.conjugator.PRONOUNS_CASTILIAN;

    let bodyHtml = '';
    if (mood === 'nonFinite') {
      const nf = conj.nonFinite;
      bodyHtml = `
        <div class="conj-grid">
          <div class="conj-cell"><span class="conj-pronoun">Infinitivo</span><span class="conj-form">${esc(nf.infinitivo)}</span></div>
          <div class="conj-cell"><span class="conj-pronoun">Infinitivo compuesto</span><span class="conj-form">${esc(nf.infinitivoCompuesto)}</span></div>
          <div class="conj-cell"><span class="conj-pronoun">Gerundio</span><span class="conj-form">${esc(nf.gerundio)}</span></div>
          <div class="conj-cell"><span class="conj-pronoun">Gerundio compuesto</span><span class="conj-form">${esc(nf.gerundioCompuesto)}</span></div>
          <div class="conj-cell"><span class="conj-pronoun">Participio</span><span class="conj-form">${esc(nf.participio)}</span></div>
        </div>
      `;
    } else {
      const tenses = ToroLex.conjugator.TENSE_LABELS[mood] || [];
      bodyHtml = tenses.map((tDef) => {
        const isOpen = state.openTenses.has(tDef.key);
        const forms = conj[mood][tDef.key] || [];
        const altForms = tDef.altKey ? (conj[mood][tDef.altKey] || []) : null;

        return `
          <div class="tense-accordion">
            <button type="button" class="tense-trigger" data-toggle-tense="${tDef.key}">
              <span>${esc(tDef.label)}</span>
              <span style="opacity:0.7;">${isOpen ? '−' : '+'}</span>
            </button>
            ${isOpen ? `
              <div class="conj-grid">
                ${pronouns.map((p, idx) => {
                  // In Latin American mode, omit vosotros (index 4)
                  if (isLatam && idx === 4) return '';
                  // In Imperative, omit Yo (index 0)
                  if (mood === 'imperative' && idx === 0) return '';
                  const f1 = forms[idx] || '—';
                  const f2 = altForms ? (altForms[idx] || '') : '';
                  const display = f2 ? `${f1} / ${f2}` : f1;
                  return `
                    <div class="conj-cell">
                      <span class="conj-pronoun">${esc(p)}</span>
                      <span class="conj-form">${esc(display)}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    return `
      <div class="mood-tabs" role="tablist">
        <button type="button" class="mood-tab ${mood === 'indicative' ? 'active' : ''}" data-verb-mood="indicative">${esc(t('verbs.moodIndicative'))}</button>
        <button type="button" class="mood-tab ${mood === 'subjunctive' ? 'active' : ''}" data-verb-mood="subjunctive">${esc(t('verbs.moodSubjunctive'))}</button>
        <button type="button" class="mood-tab ${mood === 'imperative' ? 'active' : ''}" data-verb-mood="imperative">${esc(t('verbs.moodImperative'))}</button>
        <button type="button" class="mood-tab ${mood === 'nonFinite' ? 'active' : ''}" data-verb-mood="nonFinite">${esc(t('verbs.moodNonFinite'))}</button>
      </div>
      ${bodyHtml}
    `;
  }

  /* ========================================================================
     VIEW 5: FOLDERS
     ======================================================================== */
  function renderFoldersView() {
    const { folders, sessions } = state.data;
    const roots = folders.filter((f) => !f.parentId);
    const childrenOf = (pid) => folders.filter((f) => f.parentId === pid);

    function renderFolderItem(f, depth = 0, siblings = []) {
      const idx = siblings.findIndex((x) => x.id === f.id);
      const sessCount = sessions.filter((s) => s.folderId === f.id).length;
      const kids = childrenOf(f.id);
      return `
        <div class="glass-card" style="margin-left:${depth * 24}px;margin-bottom:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:14px;cursor:pointer;" data-filter-folder="${esc(f.id)}">
              <div class="session-icon-box" style="width:44px;height:44px;font-size:21px;">${esc(f.icon || '📁')}</div>
              <div>
                <h3 style="margin:0;font-size:16px;font-weight:700;">${esc(f.name)}</h3>
                ${f.description ? `<p style="margin:2px 0 0;font-size:13px;color:var(--text-secondary);">${esc(f.description)}</p>` : ''}
                <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${sessCount} ${esc(t('folders.sessionsInside'))}</div>
              </div>
            </div>
            <div class="header-actions">
              ${idx > 0 ? `<button type="button" class="btn btn-glass btn-xs" data-action="reorder-folder" data-folder-id="${esc(f.id)}" data-dir="-1">↑</button>` : ''}
              ${idx < siblings.length - 1 ? `<button type="button" class="btn btn-glass btn-xs" data-action="reorder-folder" data-folder-id="${esc(f.id)}" data-dir="1">↓</button>` : ''}
              <button type="button" class="btn btn-glass btn-xs" data-filter-folder="${esc(f.id)}">${esc(t('nav.sessions'))}</button>
              <button type="button" class="btn btn-glass btn-xs" data-action="edit-folder" data-folder-id="${esc(f.id)}">${esc(t('common.edit'))}</button>
              <button type="button" class="btn btn-danger btn-xs" data-action="delete-folder" data-folder-id="${esc(f.id)}">${esc(t('common.delete'))}</button>
            </div>
          </div>
        </div>
        ${kids.map((k) => renderFolderItem(k, depth + 1, kids)).join('')}
      `;
    }

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('folders.title'))}</h1>
            <p class="page-subtitle">${esc(t('folders.subtitle'))}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-primary" data-action="new-folder">${ICONS.plus} ${esc(t('folders.create'))}</button>
          </div>
        </div>

        ${folders.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">${ICONS.folders}</div>
            <h3 class="empty-title">${esc(t('folders.emptyFolders'))}</h3>
            <p class="empty-desc">${esc(t('folders.emptyFoldersDesc'))}</p>
            <div class="empty-actions">
              <button type="button" class="btn btn-primary" data-action="new-folder">${ICONS.plus} ${esc(t('folders.create'))}</button>
            </div>
          </div>
        ` : roots.map((r) => renderFolderItem(r, 0, roots)).join('')}
      </section>
    `;
  }

  /* ========================================================================
     VIEW 6: IMPORT, EXPORT & AI ASSISTANT
     ======================================================================== */
  function renderIOView() {
    const { folders, sessions } = state.data;
    const tab = state.ioTab;

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('io.title'))}</h1>
            <p class="page-subtitle">${esc(t('io.subtitle'))}</p>
          </div>
        </div>

        <div class="mood-tabs" style="margin-top:0;margin-bottom:20px;">
          <button type="button" class="mood-tab ${tab === 'export' ? 'active' : ''}" data-io-tab="export">${esc(t('io.exportTab'))}</button>
          <button type="button" class="mood-tab ${tab === 'import' ? 'active' : ''}" data-io-tab="import">${esc(t('io.importTab'))}</button>
          <button type="button" class="mood-tab ${tab === 'ai' ? 'active' : ''}" data-io-tab="ai">${esc(t('io.aiTab'))}</button>
        </div>

        ${tab === 'export' ? `
          <div class="cards-grid-2">
            <div class="glass-card">
              <h3 style="margin-top:0;font-family:var(--font-serif);">Full Backup & Archive</h3>
              <p style="font-size:13.5px;color:var(--text-secondary);">Export your complete database (folders, sessions, sections, vocabulary, and relationships) in portable <code>.torolex</code> or <code>.zip</code> format.</p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
                <button type="button" class="btn btn-primary" id="exportFullBtn">${esc(t('io.exportFull'))}</button>
                <button type="button" class="btn btn-gold" id="exportZipBtn">${esc(t('io.exportZip'))}</button>
              </div>
            </div>

            <div class="glass-card">
              <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('io.exportFolder'))}</h3>
              <div class="field-group">
                <label class="field-label">${esc(t('io.selectFolder'))}</label>
                <select class="select" id="exportFolderSelect">
                  <option value="">— ${esc(t('io.selectFolder'))} —</option>
                  ${folders.map((f) => `<option value="${esc(f.id)}" ${state.exportSelectedFolderId === f.id ? 'selected' : ''}>${esc(f.icon + ' ' + f.name)}</option>`).join('')}
                </select>
              </div>
              <button type="button" class="btn btn-glass" id="exportFolderBtn">${esc(t('io.exportFolder'))}</button>
            </div>
          </div>

          <div class="glass-card" style="margin-top:16px;">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('io.exportSessions'))}</h3>
            <p style="font-size:13px;color:var(--text-secondary);margin-top:0;">${esc(t('io.selectSessions'))}</p>
            ${sessions.length === 0 ? `<p style="color:var(--text-muted);font-size:13px;">${esc(t('home.noSessionsYet'))}</p>` : `
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;margin-bottom:14px;">
                ${sessions.map((s) => `
                  <label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--radius-sm);background:rgba(128,118,114,0.08);cursor:pointer;">
                    <input type="checkbox" class="export-session-cb" value="${esc(s.id)}" ${state.exportSelectedSessions.has(s.id) ? 'checked' : ''}>
                    <span style="font-size:13px;"><strong>S${String(s.number).padStart(2, '0')}</strong> ${esc(s.title)}</span>
                  </label>
                `).join('')}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="exportSessionsBtn">${esc(t('io.exportSessions'))}</button>
            `}
          </div>
        ` : ''}

        ${tab === 'import' ? `
          <div class="glass-card">
            <div class="field-group">
              <label class="field-label">${esc(t('io.uploadPrompt'))}</label>
              <input type="file" id="importFileInput" accept=".torolex,.json,.zip" class="input">
            </div>
            <div class="field-group">
              <label class="field-label">${esc(t('io.pasteJsonLabel'))}</label>
              <textarea id="importJsonTextarea" class="textarea" style="font-family:var(--font-mono);font-size:12px;min-height:130px;" placeholder='{"format":"torolex-package","schemaVersion":"1.0.0",...}'>${esc(state.importRawJson)}</textarea>
            </div>
            <button type="button" class="btn btn-primary" id="analyzeImportBtn">${esc(t('io.analyzeBtn'))}</button>

            ${state.importAnalysis ? renderImportPreview(state.importAnalysis) : ''}
          </div>
        ` : ''}

        ${tab === 'ai' ? `
          <div class="glass-card">
            <div class="page-header" style="margin-bottom:12px;">
              <div>
                <h2 style="margin:0;font-family:var(--font-serif);font-size:22px;">${esc(t('io.aiTitle'))}</h2>
                <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">${esc(t('io.aiDesc'))}</p>
              </div>
              <button type="button" class="btn btn-gold" id="copyAiPromptBtn">${esc(t('io.copyPromptBtn'))}</button>
            </div>
            <ol style="font-size:13.5px;color:var(--text-secondary);padding-left:20px;margin:0 0 16px;line-height:1.65;">
              <li>${esc(t('io.aiStep1'))}</li>
              <li>${esc(t('io.aiStep2'))}</li>
              <li>${esc(t('io.aiStep3'))}</li>
              <li>${esc(t('io.aiStep4'))}</li>
            </ol>
            <div class="prompt-box" id="aiPromptBox">${esc(ToroLex.io.MASTER_AI_PROMPT)}</div>
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderImportPreview(analysis) {
    if (!analysis.valid) {
      return `<div style="margin-top:16px;padding:14px;border-radius:var(--radius-md);background:rgba(217,74,87,0.16);border:1px solid rgba(217,74,87,0.45);color:#FF8C96;">${esc(analysis.error)}</div>`;
    }
    const s = analysis.summary;
    const folders = state.data.folders;
    return `
      <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--glass-border);">
        <h3 style="margin:0 0 12px;font-family:var(--font-serif);">${esc(t('io.previewTitle'))}</h3>
        <div class="tag-row" style="margin-bottom:14px;">
          <span class="mini-tag">Schema v${esc(s.schemaVersion)}</span>
          <span class="mini-tag">${s.sessions.length} sessions</span>
          <span class="mini-tag">${s.vocabularyCount} words (${s.newWordsCount} new, ${s.duplicateWords.length} existing)</span>
          ${s.sessionConflicts.length ? `<span class="pos-pill">${s.sessionConflicts.length} session ID update(s)</span>` : ''}
        </div>

        ${s.sessions.length ? `
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
            ${s.sessions.map((ses) => {
              const vc = (analysis.pkg.vocabulary || []).filter((v) => v.primarySessionId === ses.id || (v.occurrences || []).some((o) => o.sessionId === ses.id)).length;
              return `
                <div style="padding:10px 14px;border-radius:var(--radius-sm);background:rgba(128,118,114,0.08);display:flex;justify-content:space-between;gap:10px;font-size:13.5px;">
                  <span><strong>Session ${String(ses.number || 0).padStart(2, '0')}</strong> — ${esc(ses.title)}</span>
                  <span style="color:var(--text-muted);">${esc(ses.date || '')} • ${vc} words</span>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        ${s.duplicateWords.length ? `
          <div style="padding:12px;border-radius:var(--radius-md);background:rgba(212,154,66,0.12);border:1px solid rgba(212,154,66,0.35);margin-bottom:14px;font-size:13px;">
            <strong>${s.duplicateWords.length} existing word(s) detected:</strong>
            ${esc(s.duplicateWords.slice(0, 8).map((d) => d.imported.word).join(', '))}${s.duplicateWords.length > 8 ? '…' : ''}
          </div>
        ` : ''}

        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('io.destinationFolder'))}</label>
            <select class="select" id="importDestFolder">
              <option value="__KEEP__">Keep package folder structure</option>
              <option value="">${esc(t('sessions.noFolder'))}</option>
              ${folders.map((f) => `<option value="${esc(f.id)}">${esc(f.icon + ' ' + f.name)}</option>`).join('')}
              <option value="__NEW__">${esc(t('io.createNewFolderOpt'))}</option>
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('io.duplicateStrategy'))}</label>
            <select class="select" id="importDupStrategy">
              <option value="merge">${esc(t('io.strategyMerge'))}</option>
              <option value="skip">${esc(t('io.strategySkip'))}</option>
              <option value="overwrite">${esc(t('io.strategyOverwrite'))}</option>
            </select>
          </div>
        </div>
        <div class="field-group" id="importNewFolderWrap" style="display:none;">
          <label class="field-label">${esc(t('io.newFolderNamePlaceholder'))}</label>
          <input type="text" class="input" id="importNewFolderName" placeholder="${esc(t('io.newFolderNamePlaceholder'))}">
        </div>

        <div style="display:flex;gap:10px;margin-top:12px;">
          <button type="button" class="btn btn-primary" id="confirmImportBtn">${esc(t('io.confirmImportBtn'))}</button>
          <button type="button" class="btn btn-glass" id="cancelImportBtn">${esc(t('io.cancelImportBtn'))}</button>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 7: SETTINGS & PROFILE
     ======================================================================== */
  function renderSettingsView() {
    const s = state.data.settings;
    const stats = state.storageStats || { folders: 0, sessions: 0, vocabulary: 0, approxBytes: 0, engine: 'IndexedDB' };
    const swatches = [
      { id: 'burgundy', color: '#9E2638', label: 'Burgundy' },
      { id: 'terracotta', color: '#B84A32', label: 'Terracotta' },
      { id: 'gold', color: '#B38A3E', label: 'Alhambra Gold' },
      { id: 'garnet', color: '#7D1E3B', label: 'Garnet' },
      { id: 'olive', color: '#5C7348', label: 'Andalusian Olive' }
    ];

    return `
      <section class="view-section">
        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(t('settings.title'))}</h1>
            <p class="page-subtitle">${esc(t('settings.subtitle'))}</p>
          </div>
        </div>

        <div class="cards-grid-2">
          <!-- Profile -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.profileSection'))}</h3>
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
              <div class="avatar-circle" style="width:56px;height:56px;font-size:20px;">
                ${s.avatar ? `<img src="${esc(s.avatar)}" alt="">` : esc((s.displayName || s.username || 'S').slice(0, 2).toUpperCase())}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <label class="btn btn-glass btn-sm" style="cursor:pointer;">
                  ${esc(t('settings.uploadAvatar'))}
                  <input type="file" id="avatarUploadInput" accept="image/*" style="display:none;">
                </label>
                ${s.avatar ? `<button type="button" class="btn btn-danger btn-sm" id="removeAvatarBtn">${esc(t('settings.removeAvatar'))}</button>` : ''}
              </div>
            </div>
            <div class="field-row">
              <div class="field-group">
                <label class="field-label">${esc(t('settings.username'))}</label>
                <input type="text" class="input" id="profileUsername" value="${esc(s.username || '')}">
              </div>
              <div class="field-group">
                <label class="field-label">${esc(t('settings.displayName'))}</label>
                <input type="text" class="input" id="profileDisplayName" value="${esc(s.displayName || '')}">
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="saveProfileBtn">${esc(t('settings.saveProfile'))}</button>
          </div>

          <!-- Appearance -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.appearanceSection'))}</h3>
            <div class="field-group">
              <label class="field-label">${esc(t('settings.theme'))}</label>
              <div class="segmented">
                <button type="button" class="${s.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">${esc(t('settings.themeDark'))}</button>
                <button type="button" class="${s.theme === 'light' ? 'active' : ''}" data-set-theme="light">${esc(t('settings.themeLight'))}</button>
                <button type="button" class="${s.theme === 'system' ? 'active' : ''}" data-set-theme="system">${esc(t('settings.themeSystem'))}</button>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">${esc(t('settings.accentColor'))}</label>
              <div class="swatch-row">
                ${swatches.map((sw) => `
                  <button type="button" class="swatch-btn ${s.accent === sw.id ? 'active' : ''}" data-set-accent="${sw.id}" style="background:${sw.color};" title="${sw.label}" aria-label="${sw.label}"></button>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Language & Region -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.languageSection'))}</h3>
            <div class="field-group">
              <label class="field-label">${esc(t('settings.uiLanguage'))}</label>
              <div class="segmented">
                <button type="button" class="${s.language === 'en' ? 'active' : ''}" data-set-lang="en">English</button>
                <button type="button" class="${s.language === 'es' ? 'active' : ''}" data-set-lang="es">Español</button>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">${esc(t('settings.spanishVariety'))}</label>
              <div class="segmented">
                <button type="button" class="${s.spanishVariety === 'castilian' ? 'active' : ''}" data-variety="castilian">${esc(t('verbs.varietyCastilian'))}</button>
                <button type="button" class="${s.spanishVariety === 'latam' ? 'active' : ''}" data-variety="latam">${esc(t('verbs.varietyLatam'))}</button>
              </div>
            </div>
          </div>

          <!-- Experience -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.preferencesSection'))}</h3>
            <div class="field-group" style="flex-direction:row;align-items:center;justify-content:space-between;">
              <label class="field-label" style="margin:0;">${esc(t('settings.introAnim'))}</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input type="checkbox" id="toggleIntroAnim" ${s.introEnabled ? 'checked' : ''}>
                <button type="button" class="btn btn-glass btn-xs" id="replayIntroBtn">${esc(t('settings.replayIntro'))}</button>
              </div>
            </div>
            <div class="field-group" style="flex-direction:row;align-items:center;justify-content:space-between;">
              <label class="field-label" style="margin:0;">${esc(t('settings.reducedMotion'))}</label>
              <input type="checkbox" id="toggleReducedMotion" ${s.reducedMotion ? 'checked' : ''}>
            </div>
            <div class="field-group">
              <label class="field-label">${esc(t('settings.defaultView'))}</label>
              <div class="segmented">
                <button type="button" class="${s.defaultVocabView === 'cards' ? 'active' : ''}" data-set-default-view="cards">${esc(t('sessions.cardView'))}</button>
                <button type="button" class="${s.defaultVocabView === 'list' ? 'active' : ''}" data-set-default-view="list">${esc(t('sessions.listView'))}</button>
              </div>
            </div>
          </div>

          <!-- Storage & Data -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.dataSection'))}</h3>
            <p style="font-size:13px;color:var(--text-secondary);margin-top:0;">
              <strong>${esc(stats.engine)}</strong><br>
              ${stats.folders} folders · ${stats.sessions} sessions · ${stats.vocabulary} vocabulary entries (${formatBytes(stats.approxBytes)})
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
              ${hasDemoData()
                ? `<button type="button" class="btn btn-glass btn-sm" data-action="remove-demo">${esc(t('settings.clearDemoBtn'))}</button>`
                : `<button type="button" class="btn btn-glass btn-sm" data-action="load-demo">${esc(t('settings.loadDemoBtn'))}</button>`}
              <button type="button" class="btn btn-danger btn-sm" id="resetAllDataBtn">${esc(t('settings.resetAllBtn'))}</button>
            </div>
          </div>

          <!-- About -->
          <div class="glass-card">
            <h3 style="margin-top:0;font-family:var(--font-serif);">${esc(t('settings.aboutSection'))}</h3>
            <p style="font-size:13.5px;color:var(--text-secondary);margin-top:0;">${esc(t('settings.aboutDesc'))}</p>
            <div class="tag-row">
              <span class="mini-tag">ToroLex v1.0.0</span>
              <span class="mini-tag">Schema v${ToroLex.io.SCHEMA_VERSION}</span>
              <span class="mini-tag">Offline-First PWA</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     MODALS (FOLDER, SESSION, SECTION, VOCABULARY, DETAIL, MOVE, SAFE DELETE)
     ======================================================================== */
  function openModal(html) {
    const root = document.getElementById('modalRoot');
    if (!root) return;
    root.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal-dialog" role="dialog" aria-modal="true">${html}</div></div>`;
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
  }

  function closeModal() {
    const root = document.getElementById('modalRoot');
    if (root) root.innerHTML = '';
  }

  function showFolderModal(folderId) {
    const existing = folderId ? state.data.folders.find((f) => f.id === folderId) : null;
    const otherFolders = state.data.folders.filter((f) => f.id !== folderId);
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(existing ? t('folders.edit') : t('folders.create'))}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <form id="folderForm">
        <input type="hidden" name="id" value="${esc(existing ? existing.id : '')}">
        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('folders.name'))}</label>
            <input type="text" class="input" name="name" required value="${esc(existing ? existing.name : '')}" placeholder="B1 — Spanish Classes">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('folders.icon'))}</label>
            <input type="text" class="input" name="icon" value="${esc(existing ? existing.icon : '📚')}" maxlength="4">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">${esc(t('folders.parent'))}</label>
          <select class="select" name="parentId">
            <option value="">${esc(t('folders.rootLevel'))}</option>
            ${otherFolders.map((f) => `<option value="${esc(f.id)}" ${existing && existing.parentId === f.id ? 'selected' : ''}>${esc(f.icon + ' ' + f.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">${esc(t('folders.description'))}</label>
          <textarea class="textarea" name="description">${esc(existing ? existing.description : '')}</textarea>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary">${esc(t('common.save'))}</button>
        </div>
      </form>
    `);
    document.getElementById('folderForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await ToroLex.db.saveFolder({
        id: fd.get('id') || undefined,
        name: fd.get('name'),
        icon: fd.get('icon') || '📁',
        parentId: fd.get('parentId') || null,
        description: fd.get('description')
      });
      closeModal();
      await refreshData();
      render();
      toast('Folder saved', 'success');
    });
  }

  function showDeleteFolderModal(folderId) {
    const folder = state.data.folders.find((f) => f.id === folderId);
    if (!folder) return;
    const affected = state.data.sessions.filter((s) => s.folderId === folderId);
    const others = state.data.folders.filter((f) => f.id !== folderId);
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(t('folders.delete'))}: ${esc(folder.name)}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);">
        This folder contains <strong>${affected.length}</strong> session(s). Choose how to handle its contents safely:
      </p>
      <div class="field-group">
        <label style="display:flex;gap:8px;align-items:center;cursor:pointer;margin-bottom:8px;">
          <input type="radio" name="delFolderMode" value="move" checked>
          <span>${esc(t('folders.deleteFolderOnly'))}</span>
        </label>
        <select class="select" id="delFolderTarget">
          <option value="">${esc(t('sessions.noFolder'))}</option>
          ${others.map((f) => `<option value="${esc(f.id)}">${esc(f.icon + ' ' + f.name)}</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label style="display:flex;gap:8px;align-items:center;cursor:pointer;color:#FF8C96;">
          <input type="radio" name="delFolderMode" value="delete_sessions">
          <span>${esc(t('folders.deleteWithSessions'))}</span>
        </label>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
        <button type="button" class="btn btn-danger" id="confirmDeleteFolderBtn">${esc(t('common.delete'))}</button>
      </div>
    `);
    document.getElementById('confirmDeleteFolderBtn').addEventListener('click', async () => {
      const mode = document.querySelector('input[name="delFolderMode"]:checked').value;
      const targetFolderId = document.getElementById('delFolderTarget').value || null;
      await ToroLex.db.deleteFolderSafe(folderId, { mode, targetFolderId });
      closeModal();
      await refreshData();
      render();
      toast('Folder deleted safely', 'success');
    });
  }

  function showSessionModal(sessionId) {
    const existing = sessionId ? state.data.sessions.find((s) => s.id === sessionId) : null;
    const nextNum = state.data.sessions.reduce((m, s) => Math.max(m, Number(s.number) || 0), 0) + 1;
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(existing ? t('sessions.edit') : t('sessions.create'))}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <form id="sessionForm">
        <input type="hidden" name="id" value="${esc(existing ? existing.id : '')}">
        <div class="field-row-3">
          <div class="field-group">
            <label class="field-label">${esc(t('sessions.sessionNumber'))}</label>
            <input type="number" class="input" name="number" min="1" value="${esc(existing ? existing.number : nextNum)}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('sessions.date'))}</label>
            <input type="date" class="input" name="date" value="${esc(existing ? existing.date : new Date().toISOString().slice(0, 10))}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('sessions.icon'))}</label>
            <input type="text" class="input" name="icon" value="${esc(existing ? existing.icon : '📖')}" maxlength="4">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">${esc(t('sessions.sessionTitle'))} *</label>
          <input type="text" class="input" name="title" required value="${esc(existing ? existing.title : '')}" placeholder="Relationships & Communication">
        </div>
        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('sessions.topic'))}</label>
            <input type="text" class="input" name="topic" value="${esc(existing ? existing.topic : '')}" placeholder="Expressing opinions">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('sessions.folder'))}</label>
            <select class="select" name="folderId">
              <option value="">${esc(t('sessions.noFolder'))}</option>
              ${state.data.folders.map((f) => `<option value="${esc(f.id)}" ${existing && existing.folderId === f.id ? 'selected' : ''}>${esc(f.icon + ' ' + f.name)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">${esc(t('sessions.description'))}</label>
          <textarea class="textarea" name="description">${esc(existing ? existing.description : '')}</textarea>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary">${esc(t('common.save'))}</button>
        </div>
      </form>
    `);
    document.getElementById('sessionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const saved = await ToroLex.db.saveSession({
        id: fd.get('id') || undefined,
        number: Number(fd.get('number')) || 1,
        date: fd.get('date'),
        icon: fd.get('icon') || '📖',
        title: fd.get('title'),
        topic: fd.get('topic'),
        folderId: fd.get('folderId') || null,
        description: fd.get('description')
      });
      closeModal();
      await refreshData();
      if (!existing) {
        state.view = 'sessions';
        state.activeSessionId = saved.id;
      }
      render();
      toast('Session saved', 'success');
    });
  }

  function showDeleteSessionModal(sessionId) {
    const ses = state.data.sessions.find((s) => s.id === sessionId);
    if (!ses) return;
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(t('sessions.deleteConfirmTitle'))}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);">${esc(t('sessions.deleteConfirmDesc'))}</p>
      <div class="field-group">
        <label style="display:flex;gap:8px;align-items:center;cursor:pointer;margin-bottom:8px;">
          <input type="radio" name="delSesMode" value="keep" checked>
          <span>${esc(t('sessions.keepWords'))}</span>
        </label>
        <label style="display:flex;gap:8px;align-items:center;cursor:pointer;color:#FF8C96;">
          <input type="radio" name="delSesMode" value="delete">
          <span>${esc(t('sessions.deleteExclusiveWords'))}</span>
        </label>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
        <button type="button" class="btn btn-danger" id="confirmDeleteSessionBtn">${esc(t('common.delete'))}</button>
      </div>
    `);
    document.getElementById('confirmDeleteSessionBtn').addEventListener('click', async () => {
      const delWords = document.querySelector('input[name="delSesMode"]:checked').value === 'delete';
      await ToroLex.db.deleteSessionSafe(sessionId, { deleteExclusiveWords: delWords });
      state.activeSessionId = null;
      closeModal();
      await refreshData();
      render();
      toast('Session deleted', 'success');
    });
  }

  function showSectionModal(sessionId, sectionId) {
    const ses = state.data.sessions.find((s) => s.id === sessionId);
    if (!ses) return;
    const existing = sectionId ? (ses.sections || []).find((x) => x.id === sectionId) : null;
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(existing ? t('sessions.renameSection') : t('sessions.addSection'))}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <form id="sectionForm">
        <div class="field-group">
          <label class="field-label">Section Title *</label>
          <input type="text" class="input" name="title" required value="${esc(existing ? existing.title : '')}" placeholder="Vocabulary collected by Taha">
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary">${esc(t('common.save'))}</button>
        </div>
      </form>
    `);
    document.getElementById('sectionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = new FormData(e.target).get('title').trim();
      const sections = [...(ses.sections || [])];
      if (existing) {
        const idx = sections.findIndex((x) => x.id === existing.id);
        if (idx >= 0) sections[idx] = { ...sections[idx], title };
      } else {
        sections.push({ id: ToroLex.db.generateId('sec'), title, order: sections.length });
      }
      await ToroLex.db.saveSession({ ...ses, sections });
      closeModal();
      await refreshData();
      render();
    });
  }

  function showVocabModal(options = {}) {
    const existing = options.vocabId ? state.data.vocabulary.find((v) => v.id === options.vocabId) : null;
    const pos = existing ? existing.partOfSpeech : (options.defaultPos || 'noun');
    const selectedSessionId = existing ? (existing.primarySessionId || '') : (options.sessionId || state.activeSessionId || (state.data.sessions[0] ? state.data.sessions[0].id : ''));
    const selectedSectionId = existing ? (existing.primarySectionId || '') : (options.sectionId || '');
    const posKeys = ['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'expression', 'idiom', 'phrasal', 'other'];

    const renderSectionOpts = (sid, curSec) => {
      const ses = state.data.sessions.find((s) => s.id === sid);
      const secs = ses ? (ses.sections || []) : [];
      return `<option value="">${esc(t('sessions.unsectioned'))}</option>` +
        secs.map((sec) => `<option value="${esc(sec.id)}" ${curSec === sec.id ? 'selected' : ''}>${esc(sec.title)}</option>`).join('');
    };

    const nm = (existing && existing.nounMeta) || {};
    const am = (existing && existing.adjMeta) || {};
    const vm = (existing && existing.verbMeta) || {};

    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(existing ? t('vocab.edit') : t('vocab.add'))}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <form id="vocabForm">
        <input type="hidden" name="id" value="${esc(existing ? existing.id : '')}">
        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.spanishWord'))}</label>
            <input type="text" class="input" name="word" required value="${esc(existing ? existing.word : '')}" placeholder="madrugar">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.englishMeaning'))}</label>
            <input type="text" class="input" name="meaning" value="${esc(existing ? existing.meaning : '')}" placeholder="to wake up early">
          </div>
        </div>

        <div class="field-row-3">
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.partOfSpeech'))}</label>
            <select class="select" name="partOfSpeech" id="vocabPosSelect">
              ${posKeys.map((k) => `<option value="${k}" ${pos === k ? 'selected' : ''}>${esc(t('pos.' + k))}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.sessionLink'))}</label>
            <select class="select" name="primarySessionId" id="vocabSessionSelect">
              <option value="">—</option>
              ${state.data.sessions.map((s) => `<option value="${esc(s.id)}" ${selectedSessionId === s.id ? 'selected' : ''}>S${String(s.number).padStart(2, '0')} — ${esc(s.title)}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.sectionLink'))}</label>
            <select class="select" name="primarySectionId" id="vocabSectionSelect">
              ${renderSectionOpts(selectedSessionId, selectedSectionId)}
            </select>
          </div>
        </div>

        <!-- Dynamic Grammar Subfields -->
        <div id="nounFields" style="display:${pos === 'noun' ? 'block' : 'none'};padding:12px;border-radius:var(--radius-md);background:rgba(128,118,114,0.08);margin-bottom:14px;">
          <div class="field-row">
            <div class="field-group" style="margin-bottom:8px;">
              <label class="field-label">${esc(t('vocab.gender'))}</label>
              <select class="select" name="nounGender">
                <option value="">—</option>
                <option value="masculine" ${nm.gender === 'masculine' ? 'selected' : ''}>Masculine</option>
                <option value="feminine" ${nm.gender === 'feminine' ? 'selected' : ''}>Feminine</option>
                <option value="both" ${nm.gender === 'both' ? 'selected' : ''}>Both</option>
              </select>
            </div>
            <div class="field-group" style="margin-bottom:8px;">
              <label class="field-label">${esc(t('vocab.article'))}</label>
              <input type="text" class="input" name="nounArticle" value="${esc(nm.article || '')}" placeholder="el / la">
            </div>
          </div>
          <div class="field-row">
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label">${esc(t('vocab.singular'))}</label>
              <input type="text" class="input" name="nounSingular" value="${esc(nm.singular || '')}">
            </div>
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label">${esc(t('vocab.plural'))}</label>
              <input type="text" class="input" name="nounPlural" value="${esc(nm.plural || '')}">
            </div>
          </div>
        </div>

        <div id="adjFields" style="display:${pos === 'adjective' ? 'block' : 'none'};padding:12px;border-radius:var(--radius-md);background:rgba(128,118,114,0.08);margin-bottom:14px;">
          <div class="field-row">
            <div class="field-group" style="margin-bottom:8px;">
              <label class="field-label">${esc(t('vocab.masculine'))}</label>
              <input type="text" class="input" name="adjMasc" value="${esc(am.masculine || '')}">
            </div>
            <div class="field-group" style="margin-bottom:8px;">
              <label class="field-label">${esc(t('vocab.feminine'))}</label>
              <input type="text" class="input" name="adjFem" value="${esc(am.feminine || '')}">
            </div>
          </div>
          <div class="field-row">
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label">${esc(t('vocab.singular'))}</label>
              <input type="text" class="input" name="adjSing" value="${esc(am.singular || '')}">
            </div>
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label">${esc(t('vocab.plural'))}</label>
              <input type="text" class="input" name="adjPlur" value="${esc(am.plural || '')}">
            </div>
          </div>
        </div>

        <div id="verbFields" style="display:${pos === 'verb' ? 'block' : 'none'};padding:12px;border-radius:var(--radius-md);background:rgba(128,118,114,0.08);margin-bottom:14px;">
          <div class="field-row">
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label">${esc(t('vocab.irregularity'))}</label>
              <select class="select" name="verbIrregularity">
                <option value="auto" ${(!vm.irregularity || vm.irregularity === 'auto') ? 'selected' : ''}>Auto-detect</option>
                <option value="regular" ${vm.irregularity === 'regular' ? 'selected' : ''}>Regular</option>
                <option value="irregular" ${vm.irregularity === 'irregular' ? 'selected' : ''}>Irregular</option>
                <option value="stem-changing" ${vm.irregularity === 'stem-changing' ? 'selected' : ''}>Stem-changing</option>
                <option value="spelling-changing" ${vm.irregularity === 'spelling-changing' ? 'selected' : ''}>Spelling-changing</option>
              </select>
            </div>
            <div class="field-group" style="margin-bottom:0;justify-content:center;">
              <label style="display:flex;gap:8px;align-items:center;cursor:pointer;margin-top:18px;">
                <input type="checkbox" name="verbReflexive" ${vm.reflexive ? 'checked' : ''}>
                <span class="field-label" style="margin:0;">${esc(t('vocab.reflexive'))}</span>
              </label>
            </div>
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">${esc(t('vocab.explanation'))}</label>
          <textarea class="textarea" name="explanation" style="min-height:60px;">${esc(existing ? existing.explanation : '')}</textarea>
        </div>

        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.exampleEs'))}</label>
            <input type="text" class="input" name="exampleEs" value="${esc(existing ? existing.exampleEs : '')}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.exampleEn'))}</label>
            <input type="text" class="input" name="exampleEn" value="${esc(existing ? existing.exampleEn : '')}">
          </div>
        </div>

        <div class="field-row-3">
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.synonyms'))}</label>
            <input type="text" class="input" name="synonyms" value="${esc(existing ? (existing.synonyms || []).join(', ') : '')}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.antonyms'))}</label>
            <input type="text" class="input" name="antonyms" value="${esc(existing ? (existing.antonyms || []).join(', ') : '')}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.related'))}</label>
            <input type="text" class="input" name="related" value="${esc(existing ? (existing.related || []).join(', ') : '')}">
          </div>
        </div>

        <div class="field-row">
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.contributor'))}</label>
            <input type="text" class="input" name="contributor" value="${esc(existing ? existing.contributor : (state.data.settings.displayName || ''))}">
          </div>
          <div class="field-group">
            <label class="field-label">${esc(t('vocab.pronunciation'))}</label>
            <input type="text" class="input" name="pronunciation" value="${esc(existing ? existing.pronunciation : '')}">
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">${esc(t('vocab.notes'))}</label>
          <textarea class="textarea" name="notes" style="min-height:56px;">${esc(existing ? existing.notes : '')}</textarea>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary">${esc(t('common.save'))}</button>
        </div>
      </form>
    `);

    document.getElementById('vocabPosSelect').addEventListener('change', (e) => {
      const val = e.target.value;
      document.getElementById('nounFields').style.display = val === 'noun' ? 'block' : 'none';
      document.getElementById('adjFields').style.display = val === 'adjective' ? 'block' : 'none';
      document.getElementById('verbFields').style.display = val === 'verb' ? 'block' : 'none';
    });

    document.getElementById('vocabSessionSelect').addEventListener('change', (e) => {
      document.getElementById('vocabSectionSelect').innerHTML = renderSectionOpts(e.target.value, '');
    });

    document.getElementById('vocabForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const splitList = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
      const primSess = fd.get('primarySessionId') || null;
      const primSec = fd.get('primarySectionId') || null;

      await ToroLex.db.saveVocabulary({
        id: fd.get('id') || undefined,
        word: fd.get('word'),
        meaning: fd.get('meaning'),
        partOfSpeech: fd.get('partOfSpeech'),
        primarySessionId: primSess,
        primarySectionId: primSec,
        explanation: fd.get('explanation'),
        exampleEs: fd.get('exampleEs'),
        exampleEn: fd.get('exampleEn'),
        synonyms: splitList(fd.get('synonyms')),
        antonyms: splitList(fd.get('antonyms')),
        related: splitList(fd.get('related')),
        contributor: fd.get('contributor'),
        pronunciation: fd.get('pronunciation'),
        notes: fd.get('notes'),
        nounMeta: {
          gender: fd.get('nounGender') || '',
          article: fd.get('nounArticle') || '',
          singular: fd.get('nounSingular') || '',
          plural: fd.get('nounPlural') || ''
        },
        adjMeta: {
          masculine: fd.get('adjMasc') || '',
          feminine: fd.get('adjFem') || '',
          singular: fd.get('adjSing') || '',
          plural: fd.get('adjPlur') || ''
        },
        verbMeta: {
          irregularity: fd.get('verbIrregularity') || 'auto',
          reflexive: fd.get('verbReflexive') === 'on',
          customConjugation: existing && existing.verbMeta ? existing.verbMeta.customConjugation : null
        }
      });
      closeModal();
      await refreshData();
      render();
      toast('Vocabulary entry saved', 'success');
    });
  }

  function showVocabDetailModal(vocabId) {
    const v = state.data.vocabulary.find((x) => x.id === vocabId);
    if (!v) return;
    const sessionMap = new Map(state.data.sessions.map((s) => [s.id, s]));
    const origin = v.primarySessionId ? sessionMap.get(v.primarySessionId) : null;
    const otherSessions = (v.occurrences || [])
      .map((o) => sessionMap.get(o.sessionId))
      .filter((s) => s && (!origin || s.id !== origin.id));

    const grammarBits = [];
    if (v.partOfSpeech === 'noun' && v.nounMeta) {
      if (v.nounMeta.gender) grammarBits.push(`Gender: ${v.nounMeta.gender}`);
      if (v.nounMeta.article) grammarBits.push(`Article: ${v.nounMeta.article}`);
      if (v.nounMeta.plural) grammarBits.push(`Plural: ${v.nounMeta.plural}`);
    }
    if (v.partOfSpeech === 'adjective' && v.adjMeta) {
      if (v.adjMeta.masculine) grammarBits.push(`Masc: ${v.adjMeta.masculine}`);
      if (v.adjMeta.feminine) grammarBits.push(`Fem: ${v.adjMeta.feminine}`);
      if (v.adjMeta.plural) grammarBits.push(`Pl: ${v.adjMeta.plural}`);
    }

    openModal(`
      <div class="modal-header">
        <div>
          <span class="pos-pill" style="margin-bottom:6px;display:inline-block;">${esc(t('pos.' + (v.partOfSpeech || 'other')))}</span>
          <h2 class="modal-title" style="font-size:28px;">${esc(v.word)}</h2>
          ${v.meaning ? `<div style="color:var(--gold);font-weight:600;font-size:16px;">${esc(v.meaning)}</div>` : ''}
        </div>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>

      ${v.pronunciation ? `<p style="font-size:13px;color:var(--text-muted);margin-top:0;">/${esc(v.pronunciation)}/</p>` : ''}
      ${grammarBits.length ? `<div class="tag-row" style="margin-bottom:12px;">${grammarBits.map((g) => `<span class="mini-tag">${esc(g)}</span>`).join('')}</div>` : ''}
      ${v.explanation ? `<p style="font-size:14.5px;color:var(--text-primary);margin:0 0 14px;">${esc(v.explanation)}</p>` : ''}

      ${v.exampleEs ? `
        <div class="vocab-example" style="margin-bottom:14px;">
          <div class="vocab-example-es">“${esc(v.exampleEs)}”</div>
          ${v.exampleEn ? `<div class="vocab-example-en">${esc(v.exampleEn)}</div>` : ''}
        </div>
      ` : ''}

      ${(v.synonyms || []).length ? `<p style="font-size:13.5px;margin:6px 0;"><strong>${esc(t('vocab.synonymsLabel'))}:</strong> ${esc(v.synonyms.join(', '))}</p>` : ''}
      ${(v.antonyms || []).length ? `<p style="font-size:13.5px;margin:6px 0;"><strong>${esc(t('vocab.antonymsLabel'))}:</strong> ${esc(v.antonyms.join(', '))}</p>` : ''}
      ${(v.related || []).length ? `<p style="font-size:13.5px;margin:6px 0;"><strong>${esc(t('vocab.relatedLabel'))}:</strong> ${esc(v.related.join(', '))}</p>` : ''}
      ${v.notes ? `<p style="font-size:13.5px;margin:8px 0;color:var(--text-secondary);"><strong>${esc(t('vocab.notesLabel'))}:</strong> ${esc(v.notes)}</p>` : ''}

      <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--glass-border);">
        <div class="tag-row">
          ${origin ? `<button type="button" class="session-ref-link" id="detailOriginSession" data-sid="${esc(origin.id)}">${esc(t('vocab.originSession'))}: S${String(origin.number).padStart(2, '0')} · ${esc(origin.title)}</button>` : ''}
          ${otherSessions.map((os) => `<button type="button" class="session-ref-link detail-extra-session" data-sid="${esc(os.id)}">${esc(t('vocab.alsoIn'))}: S${String(os.number).padStart(2, '0')} · ${esc(os.title)}</button>`).join('')}
          ${v.contributor ? `<span class="mini-tag">${esc(v.contributor)}</span>` : ''}
        </div>
      </div>

      <div class="modal-footer">
        ${v.partOfSpeech === 'verb' ? `<button type="button" class="btn btn-gold btn-sm" id="detailOpenVerbBtn">${esc(t('verbs.expand'))}</button>` : ''}
        <button type="button" class="btn btn-glass btn-sm" id="detailLinkSessionBtn">${esc(t('vocab.linkAnotherSession'))}</button>
        <button type="button" class="btn btn-glass btn-sm" id="detailEditBtn">${esc(t('common.edit'))}</button>
        <button type="button" class="btn btn-danger btn-sm" id="detailDeleteBtn">${esc(t('common.delete'))}</button>
      </div>
    `);

    const openOrigin = (sid) => {
      closeModal();
      state.view = 'sessions';
      state.activeSessionId = sid;
      render();
    };
    const origBtn = document.getElementById('detailOriginSession');
    if (origBtn) origBtn.addEventListener('click', () => openOrigin(origBtn.dataset.sid));
    document.querySelectorAll('.detail-extra-session').forEach((btn) => btn.addEventListener('click', () => openOrigin(btn.dataset.sid)));

    const verbBtn = document.getElementById('detailOpenVerbBtn');
    if (verbBtn) {
      verbBtn.addEventListener('click', () => {
        closeModal();
        state.view = 'verbs';
        state.expandedVerbs.add(v.id);
        render();
      });
    }
    document.getElementById('detailLinkSessionBtn').addEventListener('click', () => showMoveOrLinkVocabModal(v.id, null));
    document.getElementById('detailEditBtn').addEventListener('click', () => showVocabModal({ vocabId: v.id }));
    document.getElementById('detailDeleteBtn').addEventListener('click', async () => {
      await ToroLex.db.deleteVocabulary(v.id);
      closeModal();
      await refreshData();
      render();
      toast('Entry deleted', 'success');
    });
  }

  function showMoveOrLinkVocabModal(vocabId, fromSessionId) {
    const v = state.data.vocabulary.find((x) => x.id === vocabId);
    if (!v) return;
    const isMove = Boolean(fromSessionId);
    const defaultSes = fromSessionId || (state.data.sessions[0] ? state.data.sessions[0].id : '');
    const renderSecs = (sid) => {
      const ses = state.data.sessions.find((s) => s.id === sid);
      return `<option value="">${esc(t('sessions.unsectioned'))}</option>` +
        ((ses && ses.sections) || []).map((sec) => `<option value="${esc(sec.id)}">${esc(sec.title)}</option>`).join('');
    };

    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(isMove ? t('vocab.moveToSession') : t('vocab.linkAnotherSession'))}: ${esc(v.word)}</h2>
        <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
      </div>
      <form id="moveVocabForm">
        <div class="field-group">
          <label class="field-label">${esc(t('vocab.sessionLink'))}</label>
          <select class="select" name="toSessionId" id="moveTargetSession" required>
            ${state.data.sessions.map((s) => `<option value="${esc(s.id)}" ${s.id === defaultSes ? 'selected' : ''}>S${String(s.number).padStart(2, '0')} — ${esc(s.title)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">${esc(t('vocab.sectionLink'))}</label>
          <select class="select" name="toSectionId" id="moveTargetSection">
            ${renderSecs(defaultSes)}
          </select>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary">${esc(t('common.confirm'))}</button>
        </div>
      </form>
    `);

    document.getElementById('moveTargetSession').addEventListener('change', (e) => {
      document.getElementById('moveTargetSection').innerHTML = renderSecs(e.target.value);
    });

    document.getElementById('moveVocabForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const toSid = fd.get('toSessionId');
      const toSec = fd.get('toSectionId') || null;
      if (isMove) {
        await ToroLex.db.moveVocabularyOccurrence(vocabId, fromSessionId, toSid, toSec);
      } else {
        await ToroLex.db.linkVocabularyToSession(vocabId, toSid, toSec, v.contributor);
      }
      closeModal();
      await refreshData();
      render();
      toast(isMove ? 'Vocabulary entry moved' : 'Linked to session without duplicating', 'success');
    });
  }

  /* ========================================================================
     MAIN RENDER & EVENT WIRING
     ======================================================================== */
  function render() {
    renderNav();
    const main = document.getElementById('mainContent');
    if (!main) return;

    if (state.view === 'home') main.innerHTML = renderHome();
    else if (state.view === 'sessions') main.innerHTML = renderSessionsView();
    else if (state.view === 'dictionary') main.innerHTML = renderDictionaryView();
    else if (state.view === 'verbs') main.innerHTML = renderVerbsView();
    else if (state.view === 'folders') main.innerHTML = renderFoldersView();
    else if (state.view === 'io') main.innerHTML = renderIOView();
    else if (state.view === 'settings') main.innerHTML = renderSettingsView();

    bindViewEvents();
  }

  function bindViewEvents() {
    // Home global search
    const gsInput = document.getElementById('globalSearchInput');
    if (gsInput) {
      gsInput.addEventListener('input', (e) => {
        state.homeSearch = e.target.value;
        const results = state.homeSearch.trim() ? ToroLex.search.globalSearch(state.homeSearch, state.data) : [];
        const panel = document.getElementById('globalSearchResults');
        if (panel) panel.innerHTML = renderGlobalSearchResults(results);
      });
    }
    const clearGs = document.getElementById('clearGlobalSearch');
    if (clearGs) {
      clearGs.addEventListener('click', () => {
        state.homeSearch = '';
        render();
      });
    }
    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn && state.deferredInstallPrompt) {
      installBtn.addEventListener('click', async () => {
        state.deferredInstallPrompt.prompt();
        await state.deferredInstallPrompt.userChoice;
        state.deferredInstallPrompt = null;
        render();
      });
    }

    // Sessions filters
    const sesSearch = document.getElementById('sessionSearchInput');
    if (sesSearch) {
      sesSearch.addEventListener('input', (e) => { state.sessionFilter.query = e.target.value; render(); refocus('sessionSearchInput', e.target.value.length); });
    }
    const sesFolder = document.getElementById('sessionFolderFilter');
    if (sesFolder) sesFolder.addEventListener('change', (e) => { state.sessionFilter.folderId = e.target.value; render(); });
    const sesSort = document.getElementById('sessionSortSelect');
    if (sesSort) sesSort.addEventListener('change', (e) => { state.sessionFilter.sort = e.target.value; render(); });
    const backBtn = document.getElementById('backToSessionsBtn');
    if (backBtn) backBtn.addEventListener('click', () => { state.activeSessionId = null; render(); });

    // Dictionary filters
    const dictSearch = document.getElementById('dictSearchInput');
    if (dictSearch) dictSearch.addEventListener('input', (e) => { state.dictFilter.query = e.target.value; render(); refocus('dictSearchInput', e.target.value.length); });
    const bindSelect = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', (e) => { state.dictFilter[key] = e.target.value; render(); });
    };
    bindSelect('dictPosFilter', 'pos');
    bindSelect('dictVerbFilter', 'verbFilter');
    bindSelect('dictSessionFilter', 'sessionId');
    bindSelect('dictFolderFilter', 'folderId');
    bindSelect('dictContributorFilter', 'contributor');
    bindSelect('dictDateFilter', 'date');
    const clearDict = document.getElementById('clearDictFiltersBtn');
    if (clearDict) {
      clearDict.addEventListener('click', () => {
        state.dictFilter = { query: '', pos: 'all', sessionId: 'all', folderId: 'all', contributor: 'all', verbFilter: 'all', date: '' };
        render();
      });
    }

    // Verbs filter
    const verbSearch = document.getElementById('verbSearchInput');
    if (verbSearch) verbSearch.addEventListener('input', (e) => { state.verbQuery = e.target.value; render(); refocus('verbSearchInput', e.target.value.length); });

    // Import / Export events
    const expFull = document.getElementById('exportFullBtn');
    if (expFull) expFull.addEventListener('click', () => { ToroLex.io.exportTorolex('full', state.data); toast('Exported full .torolex archive', 'success'); });
    const expZip = document.getElementById('exportZipBtn');
    if (expZip) expZip.addEventListener('click', () => { ToroLex.io.exportZipBackup(state.data); toast('Exported .zip backup', 'success'); });
    const expFolderSel = document.getElementById('exportFolderSelect');
    if (expFolderSel) expFolderSel.addEventListener('change', (e) => { state.exportSelectedFolderId = e.target.value; });
    const expFolderBtn = document.getElementById('exportFolderBtn');
    if (expFolderBtn) {
      expFolderBtn.addEventListener('click', () => {
        if (!state.exportSelectedFolderId) return toast('Please choose a folder first.', 'error');
        ToroLex.io.exportTorolex('folder', state.data, { folderId: state.exportSelectedFolderId });
        toast('Exported folder package', 'success');
      });
    }
    document.querySelectorAll('.export-session-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.exportSelectedSessions.add(cb.value);
        else state.exportSelectedSessions.delete(cb.value);
      });
    });
    const expSesBtn = document.getElementById('exportSessionsBtn');
    if (expSesBtn) {
      expSesBtn.addEventListener('click', () => {
        if (state.exportSelectedSessions.size === 0) return toast('Select at least one session.', 'error');
        ToroLex.io.exportTorolex('sessions', state.data, { sessionIds: Array.from(state.exportSelectedSessions) });
        toast('Exported selected sessions', 'success');
      });
    }

    const impFile = document.getElementById('importFileInput');
    if (impFile) {
      impFile.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          if (file.name.toLowerCase().endsWith('.zip')) {
            const buf = await file.arrayBuffer();
            state.importRawJson = ToroLex.io.extractJsonFromZipBuffer(buf);
          } else {
            state.importRawJson = await file.text();
          }
          state.importAnalysis = ToroLex.io.validateAndAnalyze(state.importRawJson, state.data);
          render();
        } catch (err) {
          state.importAnalysis = { valid: false, error: err.message };
          render();
        }
      });
    }
    const analyzeBtn = document.getElementById('analyzeImportBtn');
    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        const ta = document.getElementById('importJsonTextarea');
        state.importRawJson = ta ? ta.value.trim() : '';
        state.importAnalysis = ToroLex.io.validateAndAnalyze(state.importRawJson, state.data);
        render();
      });
    }
    const destFolderSel = document.getElementById('importDestFolder');
    if (destFolderSel) {
      destFolderSel.addEventListener('change', () => {
        const wrap = document.getElementById('importNewFolderWrap');
        if (wrap) wrap.style.display = destFolderSel.value === '__NEW__' ? 'block' : 'none';
      });
    }
    const confirmImp = document.getElementById('confirmImportBtn');
    if (confirmImp && state.importAnalysis && state.importAnalysis.valid) {
      confirmImp.addEventListener('click', async () => {
        const dest = document.getElementById('importDestFolder').value;
        const newName = (document.getElementById('importNewFolderName') || {}).value || '';
        const strategy = document.getElementById('importDupStrategy').value;
        if (dest === '__NEW__' && !newName.trim()) return toast('Enter a name for the new folder.', 'error');
        const report = await ToroLex.io.executeImport(state.importAnalysis.pkg, state.data, {
          destinationFolderId: dest,
          newFolderName: newName.trim(),
          duplicateStrategy: strategy
        });
        state.importAnalysis = null;
        state.importRawJson = '';
        await refreshData();
        render();
        toast(`Imported ${report.sessionsImported} session(s), +${report.wordsAdded} new words, ${report.wordsMerged} merged`, 'success');
      });
    }
    const cancelImp = document.getElementById('cancelImportBtn');
    if (cancelImp) cancelImp.addEventListener('click', () => { state.importAnalysis = null; render(); });

    const copyAiBtn = document.getElementById('copyAiPromptBtn');
    if (copyAiBtn) copyAiBtn.addEventListener('click', () => copyToClipboard(ToroLex.io.MASTER_AI_PROMPT));

    // Settings events
    const saveProfBtn = document.getElementById('saveProfileBtn');
    if (saveProfBtn) {
      saveProfBtn.addEventListener('click', async () => {
        const username = document.getElementById('profileUsername').value.trim() || 'student';
        const displayName = document.getElementById('profileDisplayName').value.trim() || username;
        await ToroLex.db.saveSettings({ username, displayName });
        await refreshData();
        render();
        toast('Profile updated', 'success');
      });
    }
    const avatarInput = document.getElementById('avatarUploadInput');
    if (avatarInput) {
      avatarInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          await ToroLex.db.saveSettings({ avatar: reader.result });
          await refreshData();
          render();
          toast('Profile picture updated', 'success');
        };
        reader.readAsDataURL(file);
      });
    }
    const removeAvBtn = document.getElementById('removeAvatarBtn');
    if (removeAvBtn) {
      removeAvBtn.addEventListener('click', async () => {
        await ToroLex.db.saveSettings({ avatar: '' });
        await refreshData();
        render();
      });
    }
    const toggleIntro = document.getElementById('toggleIntroAnim');
    if (toggleIntro) toggleIntro.addEventListener('change', async () => { await ToroLex.db.saveSettings({ introEnabled: toggleIntro.checked }); await refreshData(); });
    const toggleRM = document.getElementById('toggleReducedMotion');
    if (toggleRM) toggleRM.addEventListener('change', async () => { await ToroLex.db.saveSettings({ reducedMotion: toggleRM.checked }); await refreshData(); render(); });
    const replayIntro = document.getElementById('replayIntroBtn');
    if (replayIntro) replayIntro.addEventListener('click', () => ToroLex.intro.play());
    const resetAllBtn = document.getElementById('resetAllDataBtn');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', () => {
        openModal(`
          <div class="modal-header">
            <h2 class="modal-title">${esc(t('settings.resetAllBtn'))}</h2>
            <button type="button" class="btn btn-glass btn-icon" data-close-modal>×</button>
          </div>
          <p style="font-size:14px;color:var(--text-secondary);">This permanently erases all local folders, sessions, and vocabulary from IndexedDB. Export a backup first if you want to keep your records.</p>
          <div class="modal-footer">
            <button type="button" class="btn btn-glass" data-close-modal>${esc(t('common.cancel'))}</button>
            <button type="button" class="btn btn-danger" id="confirmEraseAllBtn">${esc(t('common.confirm'))}</button>
          </div>
        `);
        document.getElementById('confirmEraseAllBtn').addEventListener('click', async () => {
          await ToroLex.db.clearAllData();
          state.activeSessionId = null;
          closeModal();
          await refreshData();
          render();
          toast('All local data erased', 'success');
        });
      });
    }
  }

  function refocus(id, pos) {
    const el = document.getElementById(id);
    if (el) {
      el.focus();
      try { el.setSelectionRange(pos, pos); } catch (_) {}
    }
  }

  // Global Delegated Click Listener
  document.addEventListener('click', async (e) => {
    const target = e.target;

    if (target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }

    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      state.view = navBtn.dataset.nav;
      if (state.view !== 'sessions') state.activeSessionId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const searchRes = target.closest('[data-search-type]');
    if (searchRes) {
      const type = searchRes.dataset.searchType;
      const id = searchRes.dataset.searchId;
      if (type === 'session') {
        state.view = 'sessions';
        state.activeSessionId = id;
        render();
      } else if (type === 'folder') {
        state.view = 'sessions';
        state.activeSessionId = null;
        state.sessionFilter.folderId = id;
        render();
      } else {
        showVocabDetailModal(id);
      }
      return;
    }

    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      e.stopPropagation();
      const act = actionEl.dataset.action;
      if (act === 'new-folder') showFolderModal(null);
      else if (act === 'edit-folder') showFolderModal(actionEl.dataset.folderId);
      else if (act === 'delete-folder') showDeleteFolderModal(actionEl.dataset.folderId);
      else if (act === 'reorder-folder') {
        const fid = actionEl.dataset.folderId;
        const dir = Number(actionEl.dataset.dir);
        const targetF = state.data.folders.find((f) => f.id === fid);
        if (targetF) {
          const sibs = state.data.folders.filter((f) => (f.parentId || null) === (targetF.parentId || null));
          const i = sibs.findIndex((x) => x.id === fid);
          const swap = sibs[i + dir];
          if (swap) {
            const ordA = targetF.order || i;
            const ordB = swap.order || (i + dir);
            await ToroLex.db.saveFolder({ ...targetF, order: ordB === ordA ? ordA + dir : ordB });
            await ToroLex.db.saveFolder({ ...swap, order: ordA });
            await refreshData();
            render();
          }
        }
      }
      else if (act === 'new-session') showSessionModal(null);
      else if (act === 'edit-session') showSessionModal(actionEl.dataset.sessionId);
      else if (act === 'delete-session') showDeleteSessionModal(actionEl.dataset.sessionId);
      else if (act === 'add-section') showSectionModal(actionEl.dataset.sessionId, null);
      else if (act === 'rename-section') showSectionModal(actionEl.dataset.sessionId, actionEl.dataset.sectionId);
      else if (act === 'delete-section') {
        const ses = state.data.sessions.find((s) => s.id === actionEl.dataset.sessionId);
        if (ses) {
          const sections = (ses.sections || []).filter((x) => x.id !== actionEl.dataset.sectionId);
          await ToroLex.db.saveSession({ ...ses, sections });
          await refreshData();
          render();
          toast('Section removed (words kept in session)', 'success');
        }
      }
      else if (act === 'move-section') {
        const ses = state.data.sessions.find((s) => s.id === actionEl.dataset.sessionId);
        if (ses) {
          const secs = [...(ses.sections || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
          const idx = secs.findIndex((x) => x.id === actionEl.dataset.sectionId);
          const dir = Number(actionEl.dataset.dir);
          if (idx >= 0 && secs[idx + dir]) {
            const tmp = secs[idx];
            secs[idx] = secs[idx + dir];
            secs[idx + dir] = tmp;
            secs.forEach((s, i) => { s.order = i; });
            await ToroLex.db.saveSession({ ...ses, sections: secs });
            await refreshData();
            render();
          }
        }
      }
      else if (act === 'new-vocab') showVocabModal({ sessionId: actionEl.dataset.sessionId, sectionId: actionEl.dataset.sectionId, defaultPos: actionEl.dataset.defaultPos });
      else if (act === 'edit-vocab') showVocabModal({ vocabId: actionEl.dataset.vocabId });
      else if (act === 'move-vocab') showMoveOrLinkVocabModal(actionEl.dataset.vocabId, actionEl.dataset.fromSession);
      else if (act === 'load-demo') {
        await ToroLex.demoData.load();
        await refreshData();
        render();
        toast('Sample Spanish B1 sessions loaded', 'success');
      }
      else if (act === 'remove-demo') {
        await ToroLex.db.removeDemoData();
        state.activeSessionId = null;
        await refreshData();
        render();
        toast('Sample dataset removed', 'success');
      }
      return;
    }

    const openSess = target.closest('[data-open-session]');
    if (openSess) {
      e.stopPropagation();
      state.view = 'sessions';
      state.activeSessionId = openSess.dataset.openSession;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const openVocab = target.closest('[data-open-vocab]');
    if (openVocab) {
      showVocabDetailModal(openVocab.dataset.openVocab);
      return;
    }

    const filterFolder = target.closest('[data-filter-folder]');
    if (filterFolder) {
      state.view = 'sessions';
      state.activeSessionId = null;
      state.sessionFilter.folderId = filterFolder.dataset.filterFolder;
      render();
      return;
    }

    const sesViewBtn = target.closest('[data-session-view]');
    if (sesViewBtn) { state.sessionViewMode = sesViewBtn.dataset.sessionView; render(); return; }

    const dictViewBtn = target.closest('[data-dict-view]');
    if (dictViewBtn) { state.dictViewMode = dictViewBtn.dataset.dictView; render(); return; }

    const toggleVerb = target.closest('[data-toggle-verb]');
    if (toggleVerb) {
      const id = toggleVerb.dataset.toggleVerb;
      if (state.expandedVerbs.has(id)) state.expandedVerbs.delete(id);
      else state.expandedVerbs.add(id);
      render();
      return;
    }

    const moodBtn = target.closest('[data-verb-mood]');
    if (moodBtn) {
      state.verbMood = moodBtn.dataset.verbMood;
      await ToroLex.db.saveSettings({ lastConjugationMood: state.verbMood });
      render();
      return;
    }

    const tenseBtn = target.closest('[data-toggle-tense]');
    if (tenseBtn) {
      const tk = tenseBtn.dataset.toggleTense;
      if (state.openTenses.has(tk)) state.openTenses.delete(tk);
      else state.openTenses.add(tk);
      await ToroLex.db.saveSettings({ lastConjugationTenses: Array.from(state.openTenses) });
      render();
      return;
    }

    const varBtn = target.closest('[data-variety]');
    if (varBtn) {
      await ToroLex.db.saveSettings({ spanishVariety: varBtn.dataset.variety });
      await refreshData();
      render();
      return;
    }

    const ioTab = target.closest('[data-io-tab]');
    if (ioTab) { state.ioTab = ioTab.dataset.ioTab; render(); return; }

    const themeBtn = target.closest('[data-set-theme]');
    if (themeBtn) { await ToroLex.db.saveSettings({ theme: themeBtn.dataset.setTheme }); await refreshData(); render(); return; }

    const accentBtn = target.closest('[data-set-accent]');
    if (accentBtn) { await ToroLex.db.saveSettings({ accent: accentBtn.dataset.setAccent }); await refreshData(); render(); return; }

    const langBtn = target.closest('[data-set-lang]');
    if (langBtn) { await ToroLex.db.saveSettings({ language: langBtn.dataset.setLang }); await refreshData(); render(); return; }

    const defViewBtn = target.closest('[data-set-default-view]');
    if (defViewBtn) { await ToroLex.db.saveSettings({ defaultVocabView: defViewBtn.dataset.setDefaultView }); await refreshData(); render(); return; }
  });

  // PWA Install Prompt Capture
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    if (state.view === 'home') render();
  });

  // Boot Application
  async function boot() {
    await ToroLex.db.init();
    await refreshData();
    render();

    if (ToroLex.intro && ToroLex.intro.shouldPlay(state.data.settings)) {
      ToroLex.intro.play();
    }

    // Register Service Worker when served over http/https
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
