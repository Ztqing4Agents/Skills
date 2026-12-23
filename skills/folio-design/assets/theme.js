/*
 * Folio Design System — single-button three-state theme controller.
 * Cycles system -> light -> dark -> system, persists to localStorage,
 * follows OS prefers-color-scheme live in system mode, and syncs across tabs.
 *
 * Optional: set <html data-theme-storage-key="your.key"> to customise the storage key.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = root.getAttribute('data-theme-storage-key') || 'site.theme';
  var ORDER = ['system', 'light', 'dark'];
  var THEME_COLORS = { light: '#FFFFFF', dark: '#0B0C0F' };
  var LABELS = {
    en: {
      system: 'Theme: System (click to switch)',
      light: 'Theme: Light (click to switch)',
      dark: 'Theme: Dark (click to switch)'
    },
    zh: {
      system: '主题：跟随系统（点击切换）',
      light: '主题：浅色（点击切换）',
      dark: '主题：深色（点击切换）'
    }
  };

  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  var mediaQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.theme-toggle'));
  var preference = 'system';

  function normalize(value) {
    return ORDER.indexOf(value) === -1 ? 'system' : value;
  }

  function readStored() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return 'system';
    }
  }

  function saveStored(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* Keep in-session switching working if storage is blocked. */
    }
  }

  function resolve(pref) {
    if (pref !== 'system') return pref;
    return mediaQuery && mediaQuery.matches ? 'dark' : 'light';
  }

  function currentLang() {
    var lang = (root.getAttribute('data-lang') || root.lang || 'en').toLowerCase();
    return lang.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function render(pref) {
    var resolved = resolve(pref);
    root.dataset.theme = resolved;
    root.dataset.themePreference = pref;
    root.style.colorScheme = resolved;

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', THEME_COLORS[resolved]);
    }

    var label = (LABELS[currentLang()] || LABELS.en)[pref];
    toggles.forEach(function (btn) {
      btn.setAttribute('data-theme-preference', pref);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-label', label);
      var icons = btn.querySelectorAll('[data-theme-icon]');
      icons.forEach(function (icon) {
        var active = icon.getAttribute('data-theme-icon') === pref;
        if (active) {
          icon.removeAttribute('hidden');
        } else {
          icon.setAttribute('hidden', '');
        }
      });
    });

    try {
      window.dispatchEvent(new CustomEvent('folio:themechange', {
        detail: { preference: pref, resolved: resolved }
      }));
    } catch (error) {
      /* Ignore if CustomEvent is unavailable. */
    }
  }

  function apply(value, persist) {
    preference = normalize(value);
    if (persist) saveStored(preference);
    render(preference);
  }

  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length];
      apply(next, true);
    });
  });

  if (mediaQuery) {
    var onSystemChange = function () {
      if (preference === 'system') render(preference);
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onSystemChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onSystemChange);
    }
  }

  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    apply(event.key === null ? 'system' : event.newValue, false);
  });

  // Expose helper so page-level i18n toggles can refresh button titles after language switches.
  window.FolioTheme = {
    refreshLabels: function () { render(preference); }
  };

  preference = readStored();
  render(preference);
})();
