(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  const SESSION_FLAG = 'torolex_intro_played';

  function createIntroMarkup(skipLabel) {
    return `
      <button type="button" class="intro-skip-btn" id="introSkipBtn">${skipLabel}</button>
      <div class="intro-stage" aria-hidden="true">
        <div class="intro-arena-floor"></div>
        <!-- Charging Spanish Fighting Bull (Lightweight Stylized Vector) -->
        <svg class="intro-bull" viewBox="0 0 240 155" fill="none">
          <defs>
            <linearGradient id="bullBodyGrad" x1="20" y1="20" x2="210" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2B1C20"/>
              <stop offset="60%" stop-color="#140D10"/>
              <stop offset="100%" stop-color="#090708"/>
            </linearGradient>
            <linearGradient id="hornGold" x1="170" y1="20" x2="235" y2="65" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F1D8A8"/>
              <stop offset="100%" stop-color="#B98E43"/>
            </linearGradient>
          </defs>
          <!-- Tail -->
          <path d="M26 70 Q8 54 14 38" stroke="#191215" stroke-width="5" stroke-linecap="round"/>
          <!-- Muscular body -->
          <path d="M28 74 C36 46 82 32 130 34 C156 35 174 44 190 56 L204 78 L184 96 L154 94 C132 104 92 106 60 98 L40 100 Z" fill="url(#bullBodyGrad)" stroke="#C9A25B" stroke-opacity="0.28" stroke-width="1.5"/>
          <!-- Shoulder hump -->
          <path d="M112 36 C138 22 164 26 184 48 L150 64 Z" fill="#1D1216"/>
          <!-- Charging legs -->
          <path d="M62 94 L32 138 L46 140 L76 102 Z" fill="#120C0E"/>
          <path d="M88 98 L72 142 L85 142 L102 100 Z" fill="#181013"/>
          <path d="M148 92 L176 138 L189 134 L162 88 Z" fill="#120C0E"/>
          <path d="M168 88 L204 128 L214 121 L180 82 Z" fill="#1C1216"/>
          <!-- Fierce head & eye -->
          <path d="M180 54 L214 68 L206 94 L182 88 Z" fill="#6E1624"/>
          <circle cx="198" cy="72" r="2.6" fill="#F5EFE6"/>
          <!-- Sweeping charging horns -->
          <path d="M196 58 C212 46 226 30 232 18 C228 42 218 58 202 66 Z" fill="url(#hornGold)"/>
          <path d="M188 52 C200 38 210 24 214 14 C212 34 204 48 192 58 Z" fill="url(#hornGold)" opacity="0.75"/>
        </svg>

        <!-- Matador with Crimson Muleta Cape -->
        <svg class="intro-matador" viewBox="0 0 155 190" fill="none">
          <!-- Flowing crimson cape (animated sweep) -->
          <g class="intro-cape">
            <path d="M58 68 C22 72 6 108 12 144 C38 148 64 134 78 108 Z" fill="#8F1D30"/>
            <path d="M58 68 C32 82 22 112 28 136 C48 134 66 122 76 102 Z" fill="#B62A41" opacity="0.78"/>
          </g>
          <!-- Montera hat & head -->
          <path d="M74 22 C80 14 98 14 104 22 C100 28 78 28 74 22 Z" fill="#120E10"/>
          <circle cx="89" cy="34" r="9.5" fill="#D9C5AE"/>
          <!-- Traje de luces torso -->
          <path d="M74 48 L104 48 L98 100 L79 100 Z" fill="#171216" stroke="#C9A25B" stroke-width="1.8"/>
          <!-- Gold sash -->
          <rect x="78" y="92" width="21" height="7" rx="3" fill="#C9A25B"/>
          <!-- Graceful stance legs -->
          <path d="M81 100 L70 176 L80 176 L90 112 Z" fill="#1A1317"/>
          <path d="M95 100 L106 176 L116 176 L102 104 Z" fill="#130E11"/>
        </svg>

        <!-- Expanding Dust Cloud -->
        <div class="intro-dust-layer">
          <div class="dust-puff dust-1"></div>
          <div class="dust-puff dust-2"></div>
          <div class="dust-puff dust-3"></div>
        </div>
      </div>
      <div class="intro-wordmark">
        <h1>ToroLex</h1>
        <p>Léxico Español</p>
      </div>
    `;
  }

  ToroLex.intro = {
    shouldPlay(settings) {
      if (!settings || settings.introEnabled === false) return false;
      if (settings.reducedMotion) return false;
      try {
        if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
        if (global.sessionStorage && global.sessionStorage.getItem(SESSION_FLAG) === '1') return false;
      } catch (_) {}
      return true;
    },

    play(options = {}) {
      const overlay = document.getElementById('introOverlay');
      if (!overlay) return;

      const skipLabel = ToroLex.i18n ? ToroLex.i18n.t('skipIntro') : 'Skip Intro';
      overlay.innerHTML = createIntroMarkup(skipLabel);
      overlay.classList.remove('is-hidden');
      overlay.style.display = 'flex';

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        try {
          if (global.sessionStorage) global.sessionStorage.setItem(SESSION_FLAG, '1');
        } catch (_) {}
        overlay.classList.add('is-hidden');
        setTimeout(() => {
          overlay.style.display = 'none';
          overlay.innerHTML = '';
        }, 780);
      };

      const skipBtn = document.getElementById('introSkipBtn');
      if (skipBtn) skipBtn.addEventListener('click', finish);

      // Total cinematic duration ~2.9s — impressive, short, non-blocking
      const timer = setTimeout(finish, options.duration || 2850);
      if (skipBtn) {
        skipBtn.addEventListener('click', () => clearTimeout(timer), { once: true });
      }
    }
  };
})(window);
