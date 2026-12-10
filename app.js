(() => {
  'use strict';

  const APP_VERSION = '2.3.5';
  const STORAGE_KEY = 'pickupboard_pwa_state_v1';
  const CUSTOM_LOGO_STORAGE_KEY = 'pickupboard_custom_logo_v1';
  const GA_MEASUREMENT_ID = 'G-YZ4YGHVGPW';
  const FEEDBACK_EMAIL = 'pickupboard@kuczek.de';
  const MIN_FONT_SIZE_PX = 8;
  const MAX_FONT_SIZE_PX = 480;
  const MAX_HISTORY_ITEMS = 5;
  const MAX_PINNED_FAVORITES = 5;
  const DEFAULT_CUSTOM_BG = '#0D1B2A';
  const DEFAULT_CUSTOM_FG = '#E0B84C';

  const CUSTOM_BRAND_PRESETS = [
    { bg: '#0D1B2A', fg: '#E0B84C' },
    { bg: '#5C0F24', fg: '#FFF8E7' },
    { bg: '#0F3D2E', fg: '#F2C94C' },
    { bg: '#1F2937', fg: '#F3F4F6' },
    { bg: '#1034A6', fg: '#FFFFFF' },
    { bg: '#F7F1E3', fg: '#2C1810' }
  ];

  // Exact 1:1 color & config definitions from Android BoardConfig.kt
  const THEMES = {
    AIRPORT_YELLOW: {
      id: 'AIRPORT_YELLOW',
      slug: 'airport',
      titleKey: 'theme_airport_title',
      descKey: 'theme_airport_desc',
      bg: '#FFD600',
      text: '#000000',
      secondary: '#222222',
      accent: '#000000',
      isChalkboard: false
    },
    OLED_DARK: {
      id: 'OLED_DARK',
      slug: 'oled',
      titleKey: 'theme_oled_title',
      descKey: 'theme_oled_desc',
      bg: '#000000',
      text: '#FFFFFF',
      secondary: '#B0B0B0',
      accent: '#FFD600',
      isChalkboard: false
    },
    DAYLIGHT_WHITE: {
      id: 'DAYLIGHT_WHITE',
      slug: 'daylight',
      titleKey: 'theme_daylight_title',
      descKey: 'theme_daylight_desc',
      bg: '#FFFFFF',
      text: '#000000',
      secondary: '#555555',
      accent: '#000000',
      isChalkboard: false
    },
    NIGHT_MODE: {
      id: 'NIGHT_MODE',
      slug: 'night',
      titleKey: 'theme_night_title',
      descKey: 'theme_night_desc',
      bg: '#0A0A0A',
      text: '#FFB300',
      secondary: '#FFCC80',
      accent: '#FF9800',
      isChalkboard: false
    },
    CHALKBOARD: {
      id: 'CHALKBOARD',
      slug: 'chalkboard',
      titleKey: 'theme_chalkboard_title',
      descKey: 'theme_chalkboard_desc',
      bg: '#1E382B',
      text: '#F7F7F0',
      secondary: '#D4E0D7',
      accent: '#D4A373',
      isChalkboard: true
    },
    CUSTOM: {
      id: 'CUSTOM',
      slug: 'custom',
      titleKey: 'theme_custom_title',
      descKey: 'theme_custom_desc',
      bg: DEFAULT_CUSTOM_BG,
      text: DEFAULT_CUSTOM_FG,
      secondary: 'rgba(224, 184, 76, 0.85)',
      accent: DEFAULT_CUSTOM_FG,
      isChalkboard: false
    }
  };

  const FONTS = {
    ROBOTO_BOLD: {
      id: 'ROBOTO_BOLD',
      titleKey: 'font_standard_bold',
      family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Roboto", "Segoe UI", sans-serif',
      weight: '700'
    },
    HEAVY_BLOCK: {
      id: 'HEAVY_BLOCK',
      titleKey: 'font_heavy_block',
      family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Roboto", "Segoe UI", sans-serif',
      weight: '900'
    },
    MONOSPACE: {
      id: 'MONOSPACE',
      titleKey: 'font_monospace',
      family: 'ui-monospace, "SF Mono", "Roboto Mono", Menlo, Consolas, monospace',
      weight: '700'
    },
    SERIF_BOLD: {
      id: 'SERIF_BOLD',
      titleKey: 'font_serif_bold',
      family: '"New York", Georgia, "Times New Roman", serif',
      weight: '700'
    }
  };

  const LINE_MODES = [
    { id: 'AUTO', slug: 'auto', titleKey: 'line_mode_auto' },
    { id: 'ONE_LINE', slug: '1', titleKey: 'line_mode_one' },
    { id: 'TWO_LINES', slug: '2', titleKey: 'line_mode_two' },
    { id: 'THREE_LINES', slug: '3', titleKey: 'line_mode_three' }
  ];

  const LOGO_TYPES = [
    { id: 'NONE', titleKey: 'logo_none' },
    { id: 'TAXI', titleKey: 'logo_taxi' },
    { id: 'AIRPORT', titleKey: 'logo_airport' },
    { id: 'VIP_STAR', titleKey: 'logo_vip' },
    { id: 'HOTEL', titleKey: 'logo_hotel' }
  ];

  const VALID_LOGO_IDS = new Set([...LOGO_TYPES.map((l) => l.id), 'CUSTOM_GALLERY']);

  const LOGO_SVGS = {
    TAXI: '<svg class="board-logo-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H15V3H9v2H6.5c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>',
    AIRPORT: '<svg class="board-logo-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>',
    VIP_STAR: '<svg class="board-logo-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
    HOTEL: '<svg class="board-logo-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>'
  };

  // Default state
  const DEFAULT_STATE = {
    passengerName: '',
    subDetails: '',
    colorTheme: 'AIRPORT_YELLOW',
    previousColorTheme: 'AIRPORT_YELLOW',
    customBgColor: DEFAULT_CUSTOM_BG,
    customFgColor: DEFAULT_CUSTOM_FG,
    isNightMode: false,
    fontChoice: 'ROBOTO_BOLD',
    lineMode: 'AUTO',
    logoType: 'NONE',
    customLogoDataUrl: null,
    keepScreenAwake: true,
    history: [],
    pinnedHistory: [],
    language: 'auto',
    analyticsEnabled: true
  };

  /* ========================================================================
     Pure Helpers (shared with automated Node tests)
     ======================================================================== */

  const HEX_COLOR_RE = /^#?([0-9A-Fa-f]{6})$/;

  function normalizeHexColor(raw) {
    if (typeof raw !== 'string') return null;
    const match = HEX_COLOR_RE.exec(raw.trim());
    return match ? `#${match[1].toUpperCase()}` : null;
  }

  function hexToRgb(hex) {
    const normalized = normalizeHexColor(hex);
    if (!normalized) return null;
    const n = parseInt(normalized.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function hexToRgba(hex, alpha) {
    const rgb = hexToRgb(hex);
    if (!rgb) return `rgba(255, 255, 255, ${alpha})`;
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  }

  function relativeLuminance(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return 0;
    const [r, g, b] = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(bgHex, fgHex) {
    const l1 = relativeLuminance(bgHex);
    const l2 = relativeLuminance(fgHex);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function rateContrast(ratio) {
    if (ratio >= 7.0) return 'excellent';
    if (ratio >= 4.5) return 'good';
    return 'low';
  }

  function bestReadableForeground(bgHex) {
    return contrastRatio(bgHex, '#FFFFFF') >= contrastRatio(bgHex, '#000000') ? '#FFFFFF' : '#000000';
  }

  function resolveThemeColors(themeId, customBgHex = DEFAULT_CUSTOM_BG, customFgHex = DEFAULT_CUSTOM_FG) {
    const base = THEMES[themeId] || THEMES.AIRPORT_YELLOW;
    if (base.id !== 'CUSTOM') return base;
    const bg = normalizeHexColor(customBgHex) || DEFAULT_CUSTOM_BG;
    const text = normalizeHexColor(customFgHex) || DEFAULT_CUSTOM_FG;
    return {
      ...base,
      bg,
      text,
      secondary: hexToRgba(text, 0.85),
      accent: text
    };
  }

  // Exact 1:1 port of Android SharedTextParser.extractFlightNumber / buildFlightStatusUrl
  const FLIGHT_NON_AIRLINE_PREFIXES = new Set([
    'MR', 'MS', 'DR', 'ST', 'NO', 'NR', 'AM', 'PM',
    'IN', 'ON', 'AT', 'TO', 'BY', 'OF', 'OR', 'AS', 'IS', 'IT', 'BE', 'DO', 'GO', 'SO',
    'WE', 'HE', 'ME', 'MY', 'UP', 'IF', 'AN', 'DE', 'LA', 'LE', 'EL', 'AL', 'DI', 'DA', 'DU',
    'IM', 'UM', 'ZU', 'AB', 'EX', 'CA',
    'T1', 'T2', 'T3', 'T4', 'T5'
  ]);
  const STRICT_FLIGHT_RE = /(?<![\p{L}0-9])([A-Za-z]{2}|[A-Za-z][0-9]|[0-9][A-Za-z]|[A-Z]{3})([ \t\u00A0\u202F]*-?[ \t\u00A0\u202F]*)([0-9]{1,4}[A-Za-z]?)(?![\p{L}0-9])/gu;
  const STRICT_TIME_OR_GATE_RE = /\b(?:[0-9]{1,2}:[0-9]{2}(?:[ \t\u00A0\u202F]*(?:uhr|am|pm))?|[0-9]{1,2}\.[0-9]{2}[ \t\u00A0\u202F]*uhr|[0-9]{1,2}[ \t\u00A0\u202F]*uhr|gate(?:[ \t\u00A0\u202F]*[a-z]?[0-9]{1,3}[a-z]?|[ \t\u00A0\u202F]+[a-z])|terminal(?:[ \t\u00A0\u202F]*[0-9][a-z]?|[ \t\u00A0\u202F]+[a-z])|t[1-5])\b/gi;
  const FOLLOWING_UNIT_RE = /^[ \t\u00A0\u202F]*(?:min(?:uten?|utes?)?|std\.?|stunden?|hours?|hrs?|uhr|km|kg|eur|usd|pax|pers\.?|personen|people|koffer|bags?)\b/i;

  function extractFlightNumber(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) return null;
    const text = Array.from(rawText).slice(0, 160).join('');
    const excludedRanges = [];
    STRICT_TIME_OR_GATE_RE.lastIndex = 0;
    let tm;
    while ((tm = STRICT_TIME_OR_GATE_RE.exec(text)) !== null) {
      excludedRanges.push([tm.index, tm.index + tm[0].length - 1]);
    }
    STRICT_FLIGHT_RE.lastIndex = 0;
    let m;
    while ((m = STRICT_FLIGHT_RE.exec(text)) !== null) {
      const start = m.index;
      const end = m.index + m[0].length - 1;
      if (excludedRanges.some(([s, e]) => start <= e && end >= s)) continue;
      const rawPrefix = m[1];
      const separator = m[2];
      const prefix = rawPrefix.toUpperCase();
      const digits = m[3];
      const digitCount = (digits.match(/[0-9]/g) || []).length;
      const isUppercase = rawPrefix === prefix;
      const hasDigitInPrefix = /[0-9]/.test(rawPrefix);

      if (rawPrefix.length === 3) {
        if (!isUppercase || digitCount < 3) continue;
      } else {
        // Alphanumeric carrier prefixes without separator (e.g. B12, P23, A12, A380) require >= 3 flight digits
        if (hasDigitInPrefix && !separator && digitCount < 3) continue;
        if (prefix === 'CA' && (!isUppercase || digitCount < 3)) continue;
        if (prefix !== 'CA' && FLIGHT_NON_AIRLINE_PREFIXES.has(prefix)) continue;
        if (!isUppercase && digitCount < 3) continue;
      }
      const after = text.slice(end + 1);
      if (FOLLOWING_UNIT_RE.test(after)) continue;
      return `${prefix} ${digits.toUpperCase()}`;
    }
    return null;
  }

  function buildFlightStatusUrl(rawText) {
    const normalized = extractFlightNumber(rawText);
    if (!normalized) return null;
    const params = new URLSearchParams();
    params.set('q', normalized);
    return `https://www.google.com/search?${params.toString()}`;
  }

  function togglePinHistoryState(targetState, rawEntry) {
    const cleaned = typeof rawEntry === 'string' ? rawEntry.trim() : '';
    if (!cleaned) return 'failed';
    const pinned = Array.isArray(targetState.pinnedHistory) ? [...targetState.pinnedHistory] : [];
    const history = Array.isArray(targetState.history) ? [...targetState.history] : [];

    if (pinned.includes(cleaned)) {
      const entryName = cleaned.split('|||')[0];
      targetState.pinnedHistory = pinned.filter((item) => item !== cleaned);
      targetState.history = [
        cleaned,
        ...history.filter((item) => item !== cleaned && item.split('|||')[0] !== entryName)
      ].slice(0, MAX_HISTORY_ITEMS);
      return 'unpinned';
    }
    if (pinned.length >= MAX_PINNED_FAVORITES) {
      return 'limit_reached';
    }
    targetState.history = history.filter((item) => item !== cleaned);
    targetState.pinnedHistory = [cleaned, ...pinned].slice(0, MAX_PINNED_FAVORITES);
    return 'pinned';
  }

  function isValidLogoDataUrl(value) {
    return typeof value === 'string' && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(value);
  }

  const VALID_LANGUAGE_TAG_REGEX = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,4})*$/;
  const EUROPEAN_PT_REGIONS = new Set(['pt', 'ao', 'mz', 'cv', 'gw', 'st', 'tl', 'lu', 'ch', 'gq', 'mo']);
  const UNSUPPORTED_SCRIPT_LOCALE_RULES = {
    pa: { scripts: new Set(['arab']), regions: new Set(['pk']) },
    uz: { scripts: new Set(['cyrl', 'arab']), regions: new Set() },
    az: { scripts: new Set(['arab']), regions: new Set(['ir']) },
    mn: { scripts: new Set(['mong']), regions: new Set(['cn']) },
    bs: { scripts: new Set(['cyrl']), regions: new Set() },
    ms: { scripts: new Set(['arab']), regions: new Set() }
  };

  function hasOwnKey(obj, key) {
    return Boolean(obj) && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isValidStoredLanguage(value) {
    return typeof value === 'string' && (value === 'auto' || (value.length <= 12 && VALID_LANGUAGE_TAG_REGEX.test(value)));
  }

  function sanitizeLoadedState(parsed, externalLogoDataUrl = null) {
    if (!parsed || typeof parsed !== 'object') {
      const safeExternal = isValidLogoDataUrl(externalLogoDataUrl) ? externalLogoDataUrl : null;
      return { ...DEFAULT_STATE, customLogoDataUrl: safeExternal };
    }
    const safeCustomLogo = isValidLogoDataUrl(externalLogoDataUrl)
      ? externalLogoDataUrl
      : (isValidLogoDataUrl(parsed.customLogoDataUrl) ? parsed.customLogoDataUrl : null);
    const rawLogoType = VALID_LOGO_IDS.has(parsed.logoType) ? parsed.logoType : DEFAULT_STATE.logoType;
    const safeLogoType = rawLogoType === 'CUSTOM_GALLERY' && !safeCustomLogo ? 'NONE' : rawLogoType;
    const safePinnedHistory = Array.isArray(parsed.pinnedHistory)
      ? [...new Set(parsed.pinnedHistory.filter((item) => typeof item === 'string' && item.trim().length > 0))]
          .slice(0, MAX_PINNED_FAVORITES)
      : [];
    const pinnedSet = new Set(safePinnedHistory);
    const safeHistory = Array.isArray(parsed.history)
      ? [...new Set(parsed.history.filter((item) => typeof item === 'string' && item.trim().length > 0 && !pinnedSet.has(item)))]
          .slice(0, MAX_HISTORY_ITEMS)
      : [];
    const safeColorTheme = THEMES[parsed.colorTheme] ? parsed.colorTheme : DEFAULT_STATE.colorTheme;
    const safeCustomBg = normalizeHexColor(parsed.customBgColor) || DEFAULT_CUSTOM_BG;
    const safeCustomFg = normalizeHexColor(parsed.customFgColor) || DEFAULT_CUSTOM_FG;
    const safePrevTheme =
      THEMES[parsed.previousColorTheme] && parsed.previousColorTheme !== 'NIGHT_MODE'
        ? parsed.previousColorTheme
        : (safeColorTheme !== 'NIGHT_MODE' ? safeColorTheme : DEFAULT_STATE.previousColorTheme);

    return {
      ...DEFAULT_STATE,
      passengerName: typeof parsed.passengerName === 'string' ? parsed.passengerName : '',
      subDetails: typeof parsed.subDetails === 'string' ? parsed.subDetails : '',
      colorTheme: safeColorTheme,
      previousColorTheme: safePrevTheme,
      customBgColor: safeCustomBg,
      customFgColor: safeCustomFg,
      isNightMode: Boolean(parsed.isNightMode),
      fontChoice: FONTS[parsed.fontChoice] ? parsed.fontChoice : DEFAULT_STATE.fontChoice,
      lineMode: LINE_MODES.some((m) => m.id === parsed.lineMode) ? parsed.lineMode : DEFAULT_STATE.lineMode,
      logoType: safeLogoType,
      customLogoDataUrl: safeCustomLogo,
      keepScreenAwake: parsed.keepScreenAwake !== false,
      history: safeHistory,
      pinnedHistory: safePinnedHistory,
      language: isValidStoredLanguage(parsed.language) ? parsed.language : 'auto',
      analyticsEnabled: parsed.analyticsEnabled !== false
    };
  }

  function applyNightModeToggle(targetState, enabled) {
    const nextEnabled = Boolean(enabled);
    targetState.isNightMode = nextEnabled;
    if (nextEnabled) {
      if (targetState.colorTheme && targetState.colorTheme !== 'NIGHT_MODE' && THEMES[targetState.colorTheme]) {
        targetState.previousColorTheme = targetState.colorTheme;
      }
      targetState.colorTheme = 'NIGHT_MODE';
    } else if (targetState.colorTheme === 'NIGHT_MODE') {
      const restored =
        THEMES[targetState.previousColorTheme] && targetState.previousColorTheme !== 'NIGHT_MODE'
          ? targetState.previousColorTheme
          : DEFAULT_STATE.colorTheme;
      targetState.colorTheme = restored;
    }
    return targetState;
  }

  function twoLineCandidates(words) {
    if (words.length < 2) return [];
    const splitIndices = [];
    if (words.length <= 10) {
      for (let i = 1; i < words.length; i++) splitIndices.push(i);
    } else {
      const mid = Math.floor((words.length + 1) / 2);
      for (const idx of [Math.max(1, mid - 1), mid, Math.min(words.length - 1, mid + 1)]) {
        if (!splitIndices.includes(idx)) splitIndices.push(idx);
      }
    }
    return [...new Set(splitIndices.map((i) => `${words.slice(0, i).join(' ')}\n${words.slice(i).join(' ')}`))];
  }

  function threeLineCandidates(words) {
    if (words.length < 2) return [];
    if (words.length === 2) return [`${words[0]}\n${words[1]}`];
    if (words.length <= 8) {
      const results = [];
      for (let i = 1; i < words.length - 1; i++) {
        for (let j = i + 1; j < words.length; j++) {
          const l1 = words.slice(0, i).join(' ');
          const l2 = words.slice(i, j).join(' ');
          const l3 = words.slice(j).join(' ');
          results.push(`${l1}\n${l2}\n${l3}`);
        }
      }
      return [...new Set(results)];
    }
    // Balanced 3-way split guaranteeing 3 non-empty lines for any words.length >= 3
    const first = Math.floor((words.length + 2) / 3);
    const remaining = words.length - first;
    const second = Math.floor((remaining + 1) / 2);
    const l1 = words.slice(0, first).join(' ');
    const l2 = words.slice(first, first + second).join(' ');
    const l3 = words.slice(first + second).join(' ');
    return [`${l1}\n${l2}\n${l3}`];
  }

  function getCandidates(words, lineMode) {
    if (!words.length) return [''];
    if (words.length === 1) return [words[0]];

    const oneLine = words.join(' ');
    switch (lineMode) {
      case 'ONE_LINE':
        return [oneLine];
      case 'TWO_LINES':
        return twoLineCandidates(words);
      case 'THREE_LINES':
        return threeLineCandidates(words);
      case 'AUTO':
      default: {
        const list = [oneLine, ...twoLineCandidates(words)];
        if (words.length >= 3) list.push(...threeLineCandidates(words));
        return [...new Set(list)];
      }
    }
  }

  function binarySearchMaxFontSize(minPx, maxPx, fits) {
    if (maxPx < minPx) return 0;
    if (!fits(minPx)) return 0;

    let low = minPx;
    let high = maxPx;
    let bestFit = minPx;
    let iterations = 0;

    while (high - low > 0.5 && iterations < 16) {
      const mid = (low + high) / 2;
      if (fits(mid)) {
        bestFit = mid;
        low = mid;
      } else {
        high = mid;
      }
      iterations++;
    }
    return bestFit;
  }

  function sanitizeMagicField(value) {
    const cleaned = String(value || '')
      .replace(/[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060\u2066-\u2069\uFEFF]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return Array.from(cleaned).slice(0, 200).join('');
  }

  function isAllowedCampaignQueryKey(key) {
    const k = String(key || '').trim().toLowerCase();
    return k.startsWith('utm_') ||
      k === 'gclid' ||
      k === 'gbraid' ||
      k === 'wbraid' ||
      k === 'dclid' ||
      k === '_gl';
  }

  function sanitizeSearchParams(searchString) {
    if (!searchString) return '';
    try {
      const params = new URLSearchParams(searchString);
      const allowed = new URLSearchParams();
      params.forEach((val, key) => {
        if (isAllowedCampaignQueryKey(key)) {
          allowed.append(key, val);
        }
      });
      const qs = allowed.toString();
      return qs ? `?${qs}` : '';
    } catch {
      return '';
    }
  }

  function migrateLegacyLogoStorage(storage, rawStateString, sanitizedState) {
    if (!sanitizedState || !sanitizedState.customLogoDataUrl) {
      return { migrated: true, fallbackEmbedded: false };
    }
    const logoData = sanitizedState.customLogoDataUrl;
    const stateWithoutLogoJson = JSON.stringify({ ...sanitizedState, customLogoDataUrl: null });
    // Fast path: write separate logo key directly, then shrink main state
    try {
      storage.setItem(CUSTOM_LOGO_STORAGE_KEY, logoData);
      try {
        storage.setItem(STORAGE_KEY, stateWithoutLogoJson);
      } catch {
        // Harmless: separate logo key is already persisted
      }
      return { migrated: true, fallbackEmbedded: false };
    } catch {
      // Tight-quota path: free embedded copy first, write separate key, roll back on failure
      try {
        storage.setItem(STORAGE_KEY, stateWithoutLogoJson);
        storage.setItem(CUSTOM_LOGO_STORAGE_KEY, logoData);
        return { migrated: true, fallbackEmbedded: false };
      } catch {
        if (typeof rawStateString === 'string') {
          try {
            storage.setItem(STORAGE_KEY, rawStateString);
          } catch {
            // Ignore rollback failure
          }
        }
        return { migrated: false, fallbackEmbedded: true };
      }
    }
  }

  function applyUrlParametersFromHash(hashString, targetState) {
    const rawHash = String(hashString || '').replace(/^#/, '');
    if (!rawHash) return { applied: false, shouldShow: false, boardOverrides: null, isDemoPreview: false };

    const rawParams = new URLSearchParams(rawHash);
    const params = new Map();
    let count = 0;
    rawParams.forEach((val, key) => {
      if (count >= 32) return;
      count++;
      const lower = String(key || '').trim().toLowerCase();
      if (lower && !params.has(lower)) {
        params.set(lower, val);
      }
    });
    if (params.size === 0) return { applied: false, shouldShow: false, boardOverrides: null, isDemoPreview: false };

    const hasNameParam = params.has('name') || params.has('passenger');
    const hasSubParam = params.has('sub') || params.has('flight') || params.has('company');
    const nameVal = params.has('name') ? params.get('name') : params.get('passenger');
    const subVal = params.has('sub')
      ? params.get('sub')
      : params.has('flight')
        ? params.get('flight')
        : params.get('company');

    const themeSlug = (params.get('theme') || '').trim().toLowerCase();
    const linesSlug = (params.get('lines') || '').trim().toLowerCase();
    const showRaw = (params.get('show') || params.get('board') || '').trim().toLowerCase();
    const showRequested = showRaw === '1' || showRaw === 'true';
    const demoRaw = (params.get('demo') || '').trim().toLowerCase();
    const isDemoPreview = demoRaw === '1' || demoRaw === 'true';

    // Theme & line mode from Magic Links apply only as temporary overrides for this board
    // so the driver's persisted default theme/layout stays intact.
    let overrideTheme = null;
    if (themeSlug) {
      const matchedTheme = Object.values(THEMES).find(
        (item) => item.slug === themeSlug || item.id.toLowerCase() === themeSlug
      );
      if (matchedTheme) overrideTheme = matchedTheme.id;
    }

    let overrideLines = null;
    if (linesSlug) {
      const matchedLine = LINE_MODES.find(
        (m) => m.slug === linesSlug || m.id.toLowerCase() === linesSlug
      );
      if (matchedLine) overrideLines = matchedLine.id;
    }

    let overrideCustomBg = overrideTheme === 'CUSTOM' ? normalizeHexColor(params.get('bg')) : null;
    let overrideCustomFg = overrideTheme === 'CUSTOM' ? normalizeHexColor(params.get('fg')) : null;
    if (overrideTheme === 'CUSTOM') {
      if (overrideCustomBg && !overrideCustomFg) {
        overrideCustomFg = bestReadableForeground(overrideCustomBg);
      } else if (!overrideCustomBg && overrideCustomFg) {
        overrideCustomBg = bestReadableForeground(overrideCustomFg);
      }
    }

    const boardOverrides = (overrideTheme || overrideLines)
      ? {
          colorTheme: overrideTheme,
          lineMode: overrideLines,
          ...(overrideCustomBg ? { customBgColor: overrideCustomBg } : {}),
          ...(overrideCustomFg ? { customFgColor: overrideCustomFg } : {})
        }
      : null;

    if (!hasNameParam && !hasSubParam && !boardOverrides && !showRequested && !isDemoPreview) {
      return { applied: false, shouldShow: false, boardOverrides: null, isDemoPreview: false };
    }

    const cleanName = hasNameParam ? sanitizeMagicField(nameVal) : '';
    const cleanSub = hasSubParam ? sanitizeMagicField(subVal) : '';

    // When a Magic Link supplies passenger or sub-details (or demo=1), reset the omitted counterpart
    // so stale details from a previous passenger never bleed onto the new board.
    if (isDemoPreview) {
      targetState.passengerName = '';
      targetState.subDetails = '';
    } else if (hasNameParam || hasSubParam) {
      targetState.passengerName = cleanName;
      targetState.subDetails = cleanSub;
    }

    const hasTextParams = hasNameParam || hasSubParam;
    const shouldShow = showRequested && (isDemoPreview || (hasTextParams && Boolean(cleanName || cleanSub)));

    return { applied: true, shouldShow, boardOverrides, isDemoPreview };
  }

  function buildPlayInstallReferrerUrl({
    passengerName = '',
    subDetails = '',
    colorTheme = 'AIRPORT_YELLOW',
    lineMode = 'AUTO',
    customBgColor = null,
    customFgColor = null,
    isDemoPreview = false
  } = {}) {
    const base = 'https://play.google.com/store/apps/details?id=de.kuczek.pickupboard';
    const cleanName = isDemoPreview ? '' : sanitizeMagicField(passengerName);
    const cleanSub = isDemoPreview ? '' : sanitizeMagicField(subDetails);
    const themeObj = THEMES[colorTheme];
    const themeSlug = themeObj && themeObj.id !== 'AIRPORT_YELLOW' ? themeObj.slug : '';
    const safeCustomBg = themeSlug === 'custom' ? normalizeHexColor(customBgColor) : null;
    const safeCustomFg = themeSlug === 'custom' ? normalizeHexColor(customFgColor) : null;
    const lineObj = LINE_MODES.find((m) => m.id === lineMode);
    const lineSlug = lineObj && lineObj.slug !== 'auto' ? lineObj.slug : '';

    const buildRefString = (nameVal, subVal) => {
      const ref = new URLSearchParams();
      ref.set('utm_source', 'magic_link');
      ref.set('utm_medium', 'pwa_prompt');
      if (isDemoPreview) {
        ref.set('pb_demo', '1');
      } else {
        if (nameVal) ref.set('pb_name', nameVal);
        if (subVal) ref.set('pb_sub', subVal);
      }
      if (themeSlug) ref.set('pb_theme', themeSlug);
      if (safeCustomBg) ref.set('pb_bg', safeCustomBg.slice(1));
      if (safeCustomFg) ref.set('pb_fg', safeCustomFg.slice(1));
      if (lineSlug) ref.set('pb_lines', lineSlug);
      ref.set('pb_show', '1');
      return ref.toString();
    };

    // Cap encoded referrer to <= 500 chars so Google Play Install Referrer never truncates payload
    // (even for multi-byte UTF-8 / CJK / emoji names where double-encoding expands 12-24x)
    const namePoints = Array.from(cleanName);
    const subPoints = Array.from(cleanSub);
    let maxNameCp = Math.min(namePoints.length, 120);
    let maxSubCp = Math.min(subPoints.length, 80);
    let encodedRef = encodeURIComponent(
      buildRefString(namePoints.slice(0, maxNameCp).join('').trim(), subPoints.slice(0, maxSubCp).join('').trim())
    );
    while (encodedRef.length > 500 && (maxSubCp > 0 || maxNameCp > 4)) {
      if (maxSubCp > 0) {
        maxSubCp = Math.max(0, maxSubCp - Math.max(4, Math.ceil(maxSubCp / 3)));
      } else {
        maxNameCp = Math.max(4, maxNameCp - Math.max(4, Math.ceil(maxNameCp / 3)));
      }
      encodedRef = encodeURIComponent(
        buildRefString(namePoints.slice(0, maxNameCp).join('').trim(), subPoints.slice(0, maxSubCp).join('').trim())
      );
    }
    return `${base}&referrer=${encodedRef}`;
  }

  /**
   * Builds an Android intent:// URI that:
   * 1. Opens Pickup Board directly & 100% locally via pickupboard:// if already installed (even in in-app WebViews).
   * 2. Automatically falls back via S.browser_fallback_url to Google Play with the deferred Play Install Referrer if not installed.
   */
  function buildAndroidAppIntentUrl({
    passengerName = '',
    subDetails = '',
    colorTheme = null,
    lineMode = null,
    customBgColor = null,
    customFgColor = null,
    isDemoPreview = false
  } = {}) {
    const cleanName = isDemoPreview ? '' : sanitizeMagicField(passengerName);
    const cleanSub = isDemoPreview ? '' : sanitizeMagicField(subDetails);
    const themeObj = colorTheme ? THEMES[colorTheme] : null;
    const themeSlug = themeObj ? themeObj.slug : '';
    const safeCustomBg = themeSlug === 'custom' ? normalizeHexColor(customBgColor) : null;
    const safeCustomFg = themeSlug === 'custom' ? normalizeHexColor(customFgColor) : null;
    const lineObj = lineMode ? LINE_MODES.find((m) => m.id === lineMode) : null;
    const lineSlug = lineObj ? lineObj.slug : '';

    const appParams = new URLSearchParams();
    if (isDemoPreview) {
      appParams.set('demo', '1');
    } else {
      if (cleanName) appParams.set('name', cleanName);
      if (cleanSub) appParams.set('sub', cleanSub);
    }
    if (themeSlug) appParams.set('theme', themeSlug);
    if (safeCustomBg) appParams.set('bg', safeCustomBg.slice(1));
    if (safeCustomFg) appParams.set('fg', safeCustomFg.slice(1));
    if (lineSlug) appParams.set('lines', lineSlug);
    appParams.set('show', '1');

    const playFallbackUrl = buildPlayInstallReferrerUrl({
      passengerName: cleanName,
      subDetails: cleanSub,
      colorTheme: colorTheme || 'AIRPORT_YELLOW',
      lineMode: lineMode || 'AUTO',
      customBgColor: safeCustomBg,
      customFgColor: safeCustomFg,
      isDemoPreview
    });
    return `intent://board?${appParams.toString()}#Intent;scheme=pickupboard;package=de.kuczek.pickupboard;S.browser_fallback_url=${encodeURIComponent(playFallbackUrl)};end`;
  }

  function shouldShowAndroidInstallPrompt({ userAgent = '', isStandalone = false, shouldShowMagicBoard = false } = {}) {
    if (!shouldShowMagicBoard || isStandalone) return false;
    return /android/i.test(String(userAgent || ''));
  }

  const TITLE_PREFIX_REGEX = /^(mr|mrs|ms|miss|dr|prof|herr|frau|sir|lady|mme|monsieur|madame|sig|sr|sra)\.?(\s|$)/i;
  const COMPANY_LIKE_REGEX = /\b(gmbh|ag|kg|ltd|llc|inc|corp|co|sarl|sas|spa|bv|nv|hotel|resort|vip|taxi|transfer|shuttle|limousine|limo|chauffeur|group|bank|airlines|airport|tours|travel|events)\b/i;
  const FLIGHT_NUMBER_REGEX = /\b([a-z]{2}|[a-z]\d|\d[a-z])\s*-?\s*\d{1,4}[a-z]?\b/i;
  const TIME_OR_GATE_REGEX = /\b(\d{1,2}:\d{2}|gate\s*[a-z0-9]+|terminal\s*[a-z0-9]+|t[1-5]\b|arrival|ankunft)\b/i;

  function classifyLengthBucket(text) {
    const len = (text || '').length;
    if (len === 0) return '00';
    if (len <= 8) return '01-08';
    if (len <= 15) return '09-15';
    if (len <= 25) return '16-25';
    return '26+';
  }

  function classifyDurationBucket(seconds) {
    if (seconds < 10) return '00:00-00:10';
    if (seconds < 60) return '00:10-01:00';
    if (seconds < 300) return '01:00-05:00';
    if (seconds < 600) return '05:00-10:00';
    if (seconds < 1200) return '10:00-20:00';
    if (seconds < 1800) return '20:00-30:00';
    return '30:00+';
  }

  function classifyMainTextType(mainText, isDemoPreview) {
    if (isDemoPreview || !mainText) return 'empty_demo';
    if (TITLE_PREFIX_REGEX.test(mainText)) return 'title_prefix';
    if (COMPANY_LIKE_REGEX.test(mainText)) return 'company_like';
    const words = mainText.split(/\s+/).filter(Boolean).length;
    if (words === 0) return 'empty_demo';
    if (words === 1) return 'single_word';
    if (words === 2) return 'two_words';
    return 'three_plus_words';
  }

  function classifyScript(text) {
    let latin = 0;
    let arabic = 0;
    let cyrillic = 0;
    let cjk = 0;
    let other = 0;
    for (const ch of (text || '')) {
      const code = ch.codePointAt(0);
      if ((code >= 0x0041 && code <= 0x005A) || (code >= 0x0061 && code <= 0x007A) || (code >= 0x00C0 && code <= 0x024F) || (code >= 0x1E00 && code <= 0x1EFF)) {
        latin++;
      } else if ((code >= 0x0600 && code <= 0x06FF) || (code >= 0x0750 && code <= 0x077F) || (code >= 0x08A0 && code <= 0x08FF)) {
        arabic++;
      } else if (code >= 0x0400 && code <= 0x04FF) {
        cyrillic++;
      } else if ((code >= 0x4E00 && code <= 0x9FFF) || (code >= 0x3040 && code <= 0x30FF) || (code >= 0xAC00 && code <= 0xD7AF)) {
        cjk++;
      } else if (/\p{L}/u.test(ch)) {
        other++;
      }
    }
    const maxCount = Math.max(latin, arabic, cyrillic, cjk, other);
    if (maxCount === 0) return 'none';
    if (maxCount === latin) return 'latin';
    if (maxCount === arabic) return 'arabic';
    if (maxCount === cyrillic) return 'cyrillic';
    if (maxCount === cjk) return 'cjk';
    return 'other';
  }

  function classifySubTextType(subText) {
    if (!subText) return 'none';
    const hasTimeOrGate = TIME_OR_GATE_REGEX.test(subText);
    const withoutTimeOrGate = hasTimeOrGate
      ? subText.replace(new RegExp(TIME_OR_GATE_REGEX.source, 'gi'), ' ')
      : subText;
    if (FLIGHT_NUMBER_REGEX.test(withoutTimeOrGate)) return 'flight_number';
    if (hasTimeOrGate) return 'time_or_gate';
    return 'text_note';
  }

  function formatShareMessage(template, url) {
    const raw = typeof template === 'string' ? template.trim() : '';
    const safeUrl = typeof url === 'string' ? url.trim() : '';
    if (!raw) {
      return { introText: '', fullText: safeUrl };
    }
    const fullText = raw.includes('%1$s')
      ? raw.replace('%1$s', () => safeUrl)
      : (safeUrl ? `${raw} ${safeUrl}` : raw);
    const introText = raw
      .replace(/\s*%1\$s\s*/g, ' ')
      .replace(/\s*[:：]\s*$/, '')
      .trim();
    return { introText, fullText };
  }

  // Export pure functions for automated Node tests (no-op in browser)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      APP_VERSION,
      STORAGE_KEY,
      CUSTOM_LOGO_STORAGE_KEY,
      DEFAULT_STATE,
      THEMES,
      LINE_MODES,
      CUSTOM_BRAND_PRESETS,
      normalizeHexColor,
      contrastRatio,
      rateContrast,
      bestReadableForeground,
      resolveThemeColors,
      extractFlightNumber,
      buildFlightStatusUrl,
      togglePinHistoryState,
      sanitizeLoadedState,
      sanitizeMagicField,
      sanitizeSearchParams,
      migrateLegacyLogoStorage,
      applyNightModeToggle,
      getCandidates,
      binarySearchMaxFontSize,
      applyUrlParametersFromHash,
      buildPlayInstallReferrerUrl,
      buildAndroidAppIntentUrl,
      shouldShowAndroidInstallPrompt,
      formatShareMessage,
      formatContrastRatio,
      resolveLanguageCode,
      classifyLengthBucket,
      classifyDurationBucket,
      classifyMainTextType,
      classifyScript,
      classifySubTextType
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  /* ========================================================================
     Browser Runtime State & DOM Bindings
     ======================================================================== */

  let legacyLogoEmbeddedFallback = false;
  let state = loadState();
  let isBoardActive = false;
  let isSettingsOpen = false;
  let isInstallPromptOpen = false;
  let pendingInstallPrompt = null;
  let activeBoardIsDemo = false;
  let wakeLockSentinel = null;
  let hintTimeout = null;
  let toastTimeout = null;
  let deferredInstallPrompt = null;
  let lastTouchEndTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMovedTooFar = false;
  let boardOpenedAtMs = null;
  let activeBoardName = '';
  let activeBoardSub = '';
  let currentBoardRender = null;
  let pendingHistoryBackCount = 0;
  let boardHistoryDepth = 0;
  let activeBoardOverrides = null;
  let pendingMagicOverrides = null;
  let textSaveTimer = null;
  let lastFocusedBeforeBoard = null;
  let lastFocusedBeforeSettings = null;
  let lastSyncedUserPropsJson = '';

  // Offscreen canvas for exact, ultra-fast text width measurement
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');

  // DOM Elements
  const el = {
    metaThemeColor: document.getElementById('meta-theme-color'),
    inputView: document.getElementById('input-view'),
    themeBadge: document.getElementById('theme-badge'),
    themeBadgeLabel: document.getElementById('theme-badge-label'),
    inputPassenger: document.getElementById('input-passenger'),
    inputSubDetails: document.getElementById('input-subdetails'),
    btnClearPassenger: document.getElementById('btn-clear-passenger'),
    btnClearSubDetails: document.getElementById('btn-clear-subdetails'),
    flightStatusRow: document.getElementById('flight-status-row'),
    btnFlightStatus: document.getElementById('btn-flight-status'),
    labelFlightStatus: document.getElementById('label-flight-status'),
    mainLineChips: document.getElementById('main-line-chips'),
    btnShowBoard: document.getElementById('btn-show-board'),
    historySection: document.getElementById('history-section'),
    historyHeading: document.getElementById('history-heading'),
    historyList: document.getElementById('history-list'),
    platformCard: document.getElementById('platform-card'),
    platformCardText: document.getElementById('platform-card-text'),
    btnInstallPwa: document.getElementById('btn-install-pwa'),
    linkPlayStoreCard: document.getElementById('link-play-store-card'),
    mainFooterVersion: document.getElementById('main-footer-version'),
    btnOpenSettings: document.getElementById('btn-open-settings'),
    btnShareLinkTop: document.getElementById('btn-share-link-top'),

    // Board overlay
    boardView: document.getElementById('board-view'),
    btnBoardCloseA11y: document.getElementById('btn-board-close-a11y'),
    boardFrame: document.getElementById('board-frame'),
    boardTop: document.getElementById('board-top'),
    boardCenter: document.getElementById('board-center'),
    boardMainText: document.getElementById('board-main-text'),
    boardBottom: document.getElementById('board-bottom'),
    boardHintPill: document.getElementById('board-hint-pill'),

    // Settings sheet
    settingsOverlay: document.getElementById('settings-overlay'),
    btnCloseSettings: document.getElementById('btn-close-settings'),
    toggleWakeLock: document.getElementById('toggle-wakelock'),
    iconWakeLock: document.getElementById('icon-wakelock'),
    descWakeLock: document.getElementById('desc-wakelock'),
    toggleNightMode: document.getElementById('toggle-nightmode'),
    iconNightMode: document.getElementById('icon-nightmode'),
    descNightMode: document.getElementById('desc-nightmode'),
    settingsThemeList: document.getElementById('settings-theme-list'),
    settingsFontChips: document.getElementById('settings-font-chips'),
    settingsLineChips: document.getElementById('settings-line-chips'),
    settingsLogoChips: document.getElementById('settings-logo-chips'),
    inputLogoFile: document.getElementById('input-logo-file'),
    btnUploadLogo: document.getElementById('btn-upload-logo'),
    labelUploadLogo: document.getElementById('label-upload-logo'),
    selectLanguage: document.getElementById('select-language'),
    btnShareApp: document.getElementById('btn-share-app'),
    btnSendFeedback: document.getElementById('btn-send-feedback'),
    linkPlayStoreSettings: document.getElementById('link-play-store-settings'),
    toggleAnalytics: document.getElementById('toggle-analytics'),
    iconAnalytics: document.getElementById('icon-analytics'),
    descAnalytics: document.getElementById('desc-analytics'),
    sheetFooterVersion: document.getElementById('sheet-footer-version'),

    // Android app install prompt interstitial
    installPromptOverlay: document.getElementById('install-prompt-overlay'),
    installPromptPreview: document.getElementById('install-prompt-preview'),
    installPromptPreviewName: document.getElementById('install-prompt-preview-name'),
    installPromptPreviewSub: document.getElementById('install-prompt-preview-sub'),
    btnInstallPromptPlay: document.getElementById('btn-install-prompt-play'),
    btnInstallPromptPwa: document.getElementById('btn-install-prompt-pwa'),

    toast: document.getElementById('toast')
  };

  /* ========================================================================
     State & Persistence (custom logo stored separately from keystroke state)
     ======================================================================== */

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const storedLogo = localStorage.getItem(CUSTOM_LOGO_STORAGE_KEY);
      if (!raw) {
        return sanitizeLoadedState(null, storedLogo);
      }
      const parsed = JSON.parse(raw);
      const sanitized = sanitizeLoadedState(parsed, storedLogo);

      // One-time safe migration: move legacy embedded customLogoDataUrl out of main state JSON
      // without ever losing the logo under tight storage quotas (free -> write -> rollback).
      if (!storedLogo && sanitized.customLogoDataUrl) {
        const migration = migrateLegacyLogoStorage(localStorage, raw, sanitized);
        legacyLogoEmbeddedFallback = migration.fallbackEmbedded;
      }
      return sanitized;
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    if (textSaveTimer !== null) {
      clearTimeout(textSaveTimer);
      textSaveTimer = null;
    }
    try {
      // If a prior legacy logo migration failed under quota pressure, try writing ONLY the
      // separate key first without touching STORAGE_KEY; if it still fails, keep it embedded.
      if (legacyLogoEmbeddedFallback && state.customLogoDataUrl) {
        let migratedNow = false;
        try {
          localStorage.setItem(CUSTOM_LOGO_STORAGE_KEY, state.customLogoDataUrl);
          migratedNow = true;
        } catch {
          migratedNow = false;
        }
        if (migratedNow) {
          legacyLogoEmbeddedFallback = false;
        } else {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          return { ok: true };
        }
      }
      // Never serialize the potentially ~800 KB custom logo on every keystroke/setting update
      const stateWithoutLogo = { ...state, customLogoDataUrl: null };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithoutLogo));
      return { ok: true };
    } catch {
      // Ignore storage errors in private browsing
      return { ok: false };
    }
  }

  function scheduleTextSave() {
    if (textSaveTimer !== null) {
      clearTimeout(textSaveTimer);
    }
    textSaveTimer = setTimeout(() => {
      textSaveTimer = null;
      saveState();
    }, 250);
  }

  function flushPendingTextSave() {
    if (textSaveTimer !== null) {
      saveState();
    }
  }

  function saveCustomLogo(dataUrl) {
    try {
      if (!dataUrl) {
        localStorage.removeItem(CUSTOM_LOGO_STORAGE_KEY);
      } else {
        localStorage.setItem(CUSTOM_LOGO_STORAGE_KEY, dataUrl);
      }
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }

  function getEffectiveBoardThemeId() {
    const override = activeBoardOverrides && activeBoardOverrides.colorTheme;
    return override && THEMES[override] ? override : state.colorTheme;
  }

  function getEffectiveCustomColors(overridesSource = activeBoardOverrides) {
    const bgOverride = overridesSource && normalizeHexColor(overridesSource.customBgColor);
    const fgOverride = overridesSource && normalizeHexColor(overridesSource.customFgColor);
    return {
      bg: bgOverride || normalizeHexColor(state.customBgColor) || DEFAULT_CUSTOM_BG,
      fg: fgOverride || normalizeHexColor(state.customFgColor) || DEFAULT_CUSTOM_FG
    };
  }

  function getEffectiveBoardLineMode() {
    const override = activeBoardOverrides && activeBoardOverrides.lineMode;
    return override && LINE_MODES.some((m) => m.id === override) ? override : state.lineMode;
  }

  /* ========================================================================
     Localization (77 Locales synced from Android strings.xml)
     ======================================================================== */

  function resolveLanguageCode() {
    const available = window.PICKUP_I18N || {};
    if (state.language && state.language !== 'auto' && hasOwnKey(available, state.language)) {
      return state.language;
    }
    const candidates = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (const lang of candidates) {
      const parts = String(lang || '').trim().toLowerCase().split(/[-_]/).filter(Boolean);
      if (!parts.length) continue;
      const base = parts[0];
      const rest = parts.slice(1);

      // Skip locales requesting a script/region whose written script differs from our translation (matches Android CLDR)
      const scriptRule = hasOwnKey(UNSUPPORTED_SCRIPT_LOCALE_RULES, base)
        ? UNSUPPORTED_SCRIPT_LOCALE_RULES[base]
        : null;
      if (
        scriptRule &&
        (rest.some((sub) => scriptRule.scripts.has(sub)) ||
          (!rest.includes('latn') && !rest.includes('guru') && !rest.includes('cyrl') && rest.some((sub) => scriptRule.regions.has(sub))))
      ) {
        continue;
      }

      if (base === 'yue') {
        if (hasOwnKey(available, 'zh-Hant')) return 'zh-Hant';
      }
      if (base === 'zh') {
        if (
          hasOwnKey(available, 'zh-Hant') &&
          !rest.includes('hans') &&
          (rest.includes('hant') || rest.includes('tw') || rest.includes('hk') || rest.includes('mo'))
        ) {
          return 'zh-Hant';
        }
        if (hasOwnKey(available, 'zh')) return 'zh';
      }
      if (base === 'pt') {
        if (hasOwnKey(available, 'pt-PT') && rest.some((sub) => EUROPEAN_PT_REGIONS.has(sub))) {
          return 'pt-PT';
        }
        if (hasOwnKey(available, 'pt')) return 'pt';
      }
      if (base === 'sr') {
        if (
          hasOwnKey(available, 'sr-Latn') &&
          (rest.includes('latn') || (!rest.includes('cyrl') && rest.includes('me')))
        ) {
          return 'sr-Latn';
        }
        if (hasOwnKey(available, 'sr')) return 'sr';
      }

      if (base === 'in' && hasOwnKey(available, 'id')) return 'id';
      if (base === 'iw' && hasOwnKey(available, 'he')) return 'he';
      if (base === 'tl' && hasOwnKey(available, 'fil')) return 'fil';
      if ((base === 'no' || base === 'nn') && hasOwnKey(available, 'nb')) return 'nb';
      if (base === 'mo' && hasOwnKey(available, 'ro')) return 'ro';
      if (hasOwnKey(available, base)) return base;
    }
    return 'en';
  }

  function t(key) {
    const code = resolveLanguageCode();
    const dict = (window.PICKUP_I18N && window.PICKUP_I18N[code]) || {};
    const en = (window.PICKUP_I18N && window.PICKUP_I18N.en) || {};
    return dict[key] || en[key] || key;
  }

  function applyLocalization() {
    const code = resolveLanguageCode();
    const langMeta = (window.PICKUP_LANGUAGES || []).find((l) => l.code === code);
    document.documentElement.lang = code;
    document.documentElement.dir = langMeta && langMeta.rtl ? 'rtl' : 'ltr';
    document.title = `${t('app_name')} – PWA`;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    });

    el.inputPassenger.placeholder = t('passenger_placeholder');
    el.inputSubDetails.placeholder = t('subdetails_placeholder');
    el.btnOpenSettings.setAttribute('aria-label', t('cd_settings'));
    el.btnOpenSettings.title = t('cd_settings');
    el.btnShareLinkTop.setAttribute('aria-label', t('btn_share_magic_link'));
    el.btnShareLinkTop.title = t('btn_share_magic_link');
    el.btnClearPassenger.setAttribute('aria-label', t('cd_clear'));
    el.btnClearSubDetails.setAttribute('aria-label', t('cd_clear'));
    el.btnCloseSettings.setAttribute('aria-label', t('btn_close'));
    if (el.btnBoardCloseA11y) {
      el.btnBoardCloseA11y.textContent = t('btn_close');
    }

    el.mainFooterVersion.textContent = `${t('app_title')} • v${APP_VERSION} (PWA)`;
    el.sheetFooterVersion.textContent = `${t('app_title')} • v${APP_VERSION} (PWA)`;

    renderLanguageOptions();
    renderUI();
    updatePlatformCard();
  }

  function renderLanguageOptions() {
    const langs = window.PICKUP_LANGUAGES || [];
    el.selectLanguage.innerHTML = '';

    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = t('language_auto');
    el.selectLanguage.appendChild(autoOpt);

    langs.forEach((lang) => {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = lang.name;
      el.selectLanguage.appendChild(opt);
    });

    el.selectLanguage.value = state.language || 'auto';
  }

  /* ========================================================================
     1:1 Port of Android AutoSizingText.kt (Binary Search, Zero Mid-Word Break)
     ======================================================================== */

  function findMaxFontSizePx(candidate, maxWidth, maxHeight, fontFamily, fontWeight) {
    const lines = candidate.split('\n');
    const lineHeightFactor = 1.08;
    // Slight safety margin so wide glyphs / italics never clip at container edges
    const safeWidth = maxWidth * 0.96;
    const safeHeight = maxHeight * 0.94;
    const upperBound = Math.min(Math.max(safeHeight, MIN_FONT_SIZE_PX), MAX_FONT_SIZE_PX);

    return binarySearchMaxFontSize(MIN_FONT_SIZE_PX, upperBound, (mid) => {
      measureCtx.font = `${fontWeight} ${mid}px ${fontFamily}`;

      for (const line of lines) {
        const metrics = measureCtx.measureText(line);
        const measuredWidth = Math.max(
          metrics.width,
          (metrics.actualBoundingBoxLeft || 0) + (metrics.actualBoundingBoxRight || 0)
        );
        if (measuredWidth > safeWidth) return false;
      }

      const totalHeight = lines.length * mid * lineHeightFactor;
      return totalHeight <= safeHeight;
    });
  }

  function fitAutoSizingText(targetEl, containerEl, rawText, fontFamily, fontWeight, lineMode) {
    const clean = (rawText || '').trim();
    if (!clean) {
      targetEl.textContent = '';
      return;
    }

    const rect = containerEl.getBoundingClientRect();
    const maxWidth = rect.width;
    const maxHeight = rect.height;
    if (maxWidth <= 0 || maxHeight <= 0) return;

    const words = clean.split(/\s+/).filter(Boolean);
    const candidates = getCandidates(words, lineMode);

    let winningText = candidates[0];
    let bestSize = 0;

    for (const cand of candidates) {
      const size = findMaxFontSizePx(cand, maxWidth, maxHeight, fontFamily, fontWeight);
      if (size > bestSize) {
        bestSize = size;
        winningText = cand;
      }
    }

    // If no candidate fit even at MIN_FONT_SIZE_PX, pick the multi-line split with shortest max line
    if (bestSize === 0 && candidates.length > 1) {
      let shortestMaxLen = Infinity;
      for (const cand of candidates) {
        const maxLen = Math.max(...cand.split('\n').map((l) => l.length));
        if (maxLen < shortestMaxLen) {
          shortestMaxLen = maxLen;
          winningText = cand;
        }
      }
    }

    let currentSize = Math.max(MIN_FONT_SIZE_PX, bestSize);
    targetEl.textContent = winningText;
    targetEl.style.fontFamily = fontFamily;
    targetEl.style.fontWeight = fontWeight;
    targetEl.style.fontSize = `${currentSize}px`;

    // Final DOM overflow guard (protects against platform font kerning variances)
    let guard = 0;
    while (
      guard < 12 &&
      currentSize > MIN_FONT_SIZE_PX &&
      (targetEl.scrollWidth > maxWidth || targetEl.scrollHeight > maxHeight)
    ) {
      currentSize = Math.max(MIN_FONT_SIZE_PX, currentSize * 0.94);
      targetEl.style.fontSize = `${currentSize}px`;
      guard++;
    }
  }

  /* ========================================================================
     UI Rendering
     ======================================================================== */

  function updateMetaThemeColor() {
    if (isBoardActive) {
      const custom = getEffectiveCustomColors(activeBoardOverrides);
      const theme = resolveThemeColors(getEffectiveBoardThemeId(), custom.bg, custom.fg);
      el.metaThemeColor.setAttribute('content', theme.bg);
    } else {
      el.metaThemeColor.setAttribute('content', state.isNightMode ? '#1A1B1F' : '#FFD600');
    }
  }

  function updateThemeBadge() {
    const theme = resolveThemeColors(state.colorTheme, state.customBgColor, state.customFgColor);
    el.themeBadge.style.backgroundColor = theme.bg;
    el.themeBadge.style.color = theme.text;
    const themeLabelFormat = t('theme_label_format');
    el.themeBadgeLabel.textContent = themeLabelFormat.replace('%1$s', t(theme.titleKey));
    const badgeAction = el.themeBadge.querySelector('.theme-badge-action');
    if (badgeAction) badgeAction.style.color = theme.secondary;
  }

  function updateFlightStatusPill() {
    if (!el.flightStatusRow || !el.labelFlightStatus) return;
    const flight = extractFlightNumber(state.subDetails);
    if (!flight) {
      el.flightStatusRow.classList.add('hidden');
      el.labelFlightStatus.textContent = '';
      return;
    }
    el.flightStatusRow.classList.remove('hidden');
    el.labelFlightStatus.textContent = t('flight_status_check').replace('%1$s', () => flight);
  }

  function renderUI() {
    document.body.classList.toggle('dark-mode', state.isNightMode);
    updateMetaThemeColor();

    // Sync inputs
    if (el.inputPassenger.value !== state.passengerName) {
      el.inputPassenger.value = state.passengerName;
    }
    if (el.inputSubDetails.value !== state.subDetails) {
      el.inputSubDetails.value = state.subDetails;
    }
    el.btnClearPassenger.classList.toggle('hidden', !state.passengerName);
    el.btnClearSubDetails.classList.toggle('hidden', !state.subDetails);
    updateFlightStatusPill();

    // Active Theme Badge
    updateThemeBadge();

    // Main Line Chips
    renderLineChips(el.mainLineChips);

    // History Chips
    renderHistory();

    // Settings Sheet controls
    el.toggleWakeLock.checked = state.keepScreenAwake;
    el.iconWakeLock.classList.toggle('active', state.keepScreenAwake);
    el.descWakeLock.textContent = state.keepScreenAwake ? t('wake_lock_on') : t('wake_lock_off');

    el.toggleNightMode.checked = state.isNightMode;
    el.iconNightMode.classList.toggle('active', state.isNightMode);
    el.descNightMode.textContent = state.isNightMode ? t('night_mode_on') : t('night_mode_off');

    const analyticsOn = state.analyticsEnabled !== false;
    el.toggleAnalytics.checked = analyticsOn;
    el.iconAnalytics.classList.toggle('active', analyticsOn);
    el.descAnalytics.textContent = analyticsOn ? t('analytics_consent_on') : t('analytics_consent_off');

    renderThemeList();
    renderFontChips();
    renderLineChips(el.settingsLineChips);
    renderLogoChips();

    el.labelUploadLogo.textContent =
      state.logoType === 'CUSTOM_GALLERY' && state.customLogoDataUrl
        ? t('btn_custom_logo_change')
        : t('btn_custom_logo_upload');

    if (isBoardActive) {
      renderBoardContent();
    }
    syncWebUserProperties();
  }

  function renderLineChips(container) {
    container.innerHTML = '';
    LINE_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${state.lineMode === mode.id ? ' selected' : ''}`;
      btn.textContent = t(mode.titleKey);
      btn.addEventListener('click', () => {
        state.lineMode = mode.id;
        if (pendingMagicOverrides) pendingMagicOverrides.lineMode = null;
        saveState();
        renderUI();
      });
      container.appendChild(btn);
    });
  }

  function createSvgIcon(pathD, className = '') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    if (className) svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', pathD);
    svg.appendChild(path);
    return svg;
  }

  function formatContrastRatio(ratio, localeCode) {
    const code = localeCode || resolveLanguageCode();
    try {
      return new Intl.NumberFormat(`${code}-u-nu-latn`, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      }).format(ratio);
    } catch {
      return ratio.toFixed(1);
    }
  }

  function renderThemeList() {
    el.settingsThemeList.textContent = '';
    Object.values(THEMES).forEach((baseTheme) => {
      const theme = resolveThemeColors(baseTheme.id, state.customBgColor, state.customFgColor);
      const selected = state.colorTheme === theme.id;
      const isCustom = theme.id === 'CUSTOM';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `theme-item${selected && !isCustom ? ' selected' : ''}`;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');

      const left = document.createElement('span');
      left.className = 'theme-item-left';

      const swatch = document.createElement('span');
      swatch.className = 'theme-swatch';
      swatch.style.background = theme.bg;
      swatch.style.color = theme.text;
      swatch.textContent = 'Aa';

      const textWrap = document.createElement('span');
      const titleDiv = document.createElement('div');
      titleDiv.className = 'theme-item-title';
      titleDiv.textContent = t(theme.titleKey);
      const descDiv = document.createElement('div');
      descDiv.className = 'theme-item-desc';
      descDiv.textContent = t(theme.descKey);
      textWrap.appendChild(titleDiv);
      textWrap.appendChild(descDiv);

      left.appendChild(swatch);
      left.appendChild(textWrap);
      btn.appendChild(left);

      if (selected) {
        btn.appendChild(createSvgIcon('M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z', 'theme-check'));
      }

      btn.addEventListener('click', () => {
        state.colorTheme = theme.id;
        if (theme.id !== 'NIGHT_MODE') {
          state.previousColorTheme = theme.id;
        }
        if (pendingMagicOverrides) {
          pendingMagicOverrides.colorTheme = null;
          pendingMagicOverrides.customBgColor = null;
          pendingMagicOverrides.customFgColor = null;
        }
        saveState();
        trackEvent('theme_selected', { color_theme: theme.id });
        renderUI();
      });

      if (!isCustom) {
        el.settingsThemeList.appendChild(btn);
        return;
      }

      const customWrap = document.createElement('div');
      customWrap.className = `theme-custom-wrap${selected ? ' selected' : ''}`;
      customWrap.appendChild(btn);

      if (selected) {
        const panel = document.createElement('div');
        panel.className = 'custom-colors-panel';

        // 1-Tap Presets
        const presetsLabel = document.createElement('p');
        presetsLabel.className = 'custom-presets-label';
        presetsLabel.textContent = t('custom_colors_presets');
        panel.appendChild(presetsLabel);

        const presetsRow = document.createElement('div');
        presetsRow.className = 'custom-presets-row';
        const presetButtons = [];
        CUSTOM_BRAND_PRESETS.forEach((preset) => {
          const pBtn = document.createElement('button');
          pBtn.type = 'button';
          pBtn.className = 'custom-preset-btn';
          pBtn.style.background = preset.bg;
          pBtn.style.color = preset.fg;
          pBtn.textContent = 'Aa';
          pBtn.setAttribute('aria-label', `${preset.bg} / ${preset.fg}`);
          pBtn.addEventListener('click', () => {
            applyCustomColorChange(preset.bg, preset.fg, true);
          });
          presetButtons.push({ btn: pBtn, preset });
          presetsRow.appendChild(pBtn);
        });
        panel.appendChild(presetsRow);

        // BG + Swap + FG pickers
        const pickersRow = document.createElement('div');
        pickersRow.className = 'custom-color-pickers';

        function createColorTile(labelKey, inputId, initialHex, onInput, onChange) {
          const tile = document.createElement('label');
          tile.className = 'custom-color-tile';
          tile.setAttribute('for', inputId);

          const swatchWrap = document.createElement('span');
          swatchWrap.className = 'custom-color-swatch-wrap';
          swatchWrap.style.background = initialHex;

          const input = document.createElement('input');
          input.type = 'color';
          input.id = inputId;
          input.value = initialHex;
          input.setAttribute('aria-label', t(labelKey));
          input.addEventListener('input', (e) => onInput(e.target.value));
          input.addEventListener('change', (e) => onChange(e.target.value));
          swatchWrap.appendChild(input);

          const meta = document.createElement('span');
          meta.className = 'custom-color-meta';
          const lbl = document.createElement('span');
          lbl.className = 'custom-color-label';
          lbl.textContent = t(labelKey);
          const hexEl = document.createElement('span');
          hexEl.className = 'custom-color-hex';
          hexEl.textContent = initialHex;
          meta.appendChild(lbl);
          meta.appendChild(hexEl);

          tile.appendChild(swatchWrap);
          tile.appendChild(meta);
          return { tile, swatchWrap, input, hexEl };
        }

        const bgTile = createColorTile(
          'custom_color_background',
          'input-custom-bg',
          theme.bg,
          (val) => applyCustomColorChange(val, state.customFgColor, false),
          (val) => applyCustomColorChange(val, state.customFgColor, true)
        );
        const swapBtn = document.createElement('button');
        swapBtn.type = 'button';
        swapBtn.className = 'custom-swap-btn';
        swapBtn.id = 'btn-swap-custom-colors';
        swapBtn.setAttribute('aria-label', t('cd_swap_colors'));
        swapBtn.title = t('cd_swap_colors');
        swapBtn.appendChild(createSvgIcon('M6.99 11 3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z'));
        swapBtn.addEventListener('click', () => {
          applyCustomColorChange(state.customFgColor, state.customBgColor, true);
        });
        const fgTile = createColorTile(
          'custom_color_text',
          'input-custom-fg',
          theme.text,
          (val) => applyCustomColorChange(state.customBgColor, val, false),
          (val) => applyCustomColorChange(state.customBgColor, val, true)
        );

        pickersRow.appendChild(bgTile.tile);
        pickersRow.appendChild(swapBtn);
        pickersRow.appendChild(fgTile.tile);
        panel.appendChild(pickersRow);

        // Live Mini Board Preview
        const miniPreview = document.createElement('div');
        miniPreview.className = 'custom-mini-preview';
        const miniName = document.createElement('div');
        miniName.className = 'custom-mini-name';
        miniName.textContent = state.passengerName.trim() || t('demo_passenger_name');
        miniPreview.appendChild(miniName);
        const subText = state.subDetails.trim();
        if (subText) {
          const miniSub = document.createElement('div');
          miniSub.className = 'custom-mini-sub';
          miniSub.textContent = subText;
          miniPreview.appendChild(miniSub);
        }
        panel.appendChild(miniPreview);

        // Live WCAG Contrast Banner
        const contrastBanner = document.createElement('div');
        contrastBanner.className = 'custom-contrast-banner';
        const contrastText = document.createElement('span');
        const fixBtn = document.createElement('button');
        fixBtn.type = 'button';
        fixBtn.className = 'custom-contrast-fix-btn hidden';
        fixBtn.textContent = t('btn_improve_contrast');
        fixBtn.addEventListener('click', () => {
          const bestFg = bestReadableForeground(state.customBgColor);
          applyCustomColorChange(state.customBgColor, bestFg, true);
        });
        contrastBanner.appendChild(contrastText);
        contrastBanner.appendChild(fixBtn);
        panel.appendChild(contrastBanner);

        function syncCustomPanelInPlace() {
          const curBg = normalizeHexColor(state.customBgColor) || DEFAULT_CUSTOM_BG;
          const curFg = normalizeHexColor(state.customFgColor) || DEFAULT_CUSTOM_FG;
          swatch.style.background = curBg;
          swatch.style.color = curFg;
          bgTile.swatchWrap.style.background = curBg;
          if (String(bgTile.input.value || '').toUpperCase() !== curBg) {
            bgTile.input.value = curBg;
          }
          bgTile.hexEl.textContent = curBg;
          fgTile.swatchWrap.style.background = curFg;
          if (String(fgTile.input.value || '').toUpperCase() !== curFg) {
            fgTile.input.value = curFg;
          }
          fgTile.hexEl.textContent = curFg;
          miniPreview.style.background = curBg;
          miniPreview.style.color = curFg;

          presetButtons.forEach(({ btn: pBtn, preset }) => {
            const active = curBg === preset.bg && curFg === preset.fg;
            pBtn.classList.toggle('active', active);
            pBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
          });

          const ratio = contrastRatio(curBg, curFg);
          const rating = rateContrast(ratio);
          const ratioStr = formatContrastRatio(ratio);
          contrastBanner.className = `custom-contrast-banner ${rating}`;
          const msgKey = rating === 'excellent'
            ? 'contrast_excellent'
            : rating === 'good'
              ? 'contrast_good'
              : 'contrast_low';
          contrastText.textContent = t(msgKey).replace('%1$s', () => ratioStr);
          fixBtn.classList.toggle('hidden', rating !== 'low');
        }

        function applyCustomColorChange(nextBg, nextFg, commitNow) {
          const safeBg = normalizeHexColor(nextBg);
          const safeFg = normalizeHexColor(nextFg);
          if (!safeBg || !safeFg) return;
          state.customBgColor = safeBg;
          state.customFgColor = safeFg;
          if (pendingMagicOverrides) {
            pendingMagicOverrides.colorTheme = null;
            pendingMagicOverrides.customBgColor = null;
            pendingMagicOverrides.customFgColor = null;
          }
          syncCustomPanelInPlace();
          updateThemeBadge();
          updateMetaThemeColor();
          if (commitNow) {
            saveState();
          } else {
            scheduleTextSave();
          }
        }

        syncCustomPanelInPlace();
        customWrap.appendChild(panel);
      }

      el.settingsThemeList.appendChild(customWrap);
    });
  }

  function renderFontChips() {
    el.settingsFontChips.innerHTML = '';
    Object.values(FONTS).forEach((font) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${state.fontChoice === font.id ? ' selected' : ''}`;
      btn.textContent = t(font.titleKey);
      btn.style.fontFamily = font.family;
      btn.style.fontWeight = font.weight;
      btn.addEventListener('click', () => {
        state.fontChoice = font.id;
        saveState();
        renderUI();
      });
      el.settingsFontChips.appendChild(btn);
    });
  }

  function renderLogoChips() {
    el.settingsLogoChips.innerHTML = '';
    const chips = state.customLogoDataUrl
      ? [...LOGO_TYPES, { id: 'CUSTOM_GALLERY', titleKey: 'logo_custom' }]
      : LOGO_TYPES;
    chips.forEach((logo) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${state.logoType === logo.id ? ' selected' : ''}`;
      btn.textContent = t(logo.titleKey);
      btn.addEventListener('click', () => {
        state.logoType = logo.id;
        saveState();
        renderUI();
      });
      el.settingsLogoChips.appendChild(btn);
    });
  }

  function renderHistory(focusPinEntry = null) {
    const pinnedList = Array.isArray(state.pinnedHistory) ? state.pinnedHistory : [];
    const pinnedSet = new Set(pinnedList);
    const recentList = (Array.isArray(state.history) ? state.history : []).filter((item) => !pinnedSet.has(item));

    if (!pinnedList.length && !recentList.length) {
      el.historySection.classList.add('hidden');
      el.historyList.textContent = '';
      return;
    }

    el.historySection.classList.remove('hidden');
    if (el.historyHeading) {
      el.historyHeading.textContent = pinnedList.length
        ? t('pinned_and_recent_passengers')
        : t('recent_passengers');
    }
    el.historyList.textContent = '';

    const orderedEntries = [
      ...pinnedList.map((entry) => ({ entry, pinned: true })),
      ...recentList.map((entry) => ({ entry, pinned: false }))
    ];

    let pinButtonToFocus = null;
    orderedEntries.forEach(({ entry, pinned }) => {
      const parts = entry.split('|||');
      const name = parts[0] || '';
      const sub = parts[1] || '';
      const label = sub ? `${name} • ${sub}` : name;

      const wrap = document.createElement('div');
      wrap.className = `history-chip${pinned ? ' pinned' : ''}`;

      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'history-chip-pin';
      // Keep aria-label constant so aria-pressed announces toggle state cleanly without duplication
      pinBtn.setAttribute('aria-label', `${t('cd_pin_favorite')}: ${name}`);
      pinBtn.title = pinned ? t('cd_unpin_favorite') : t('cd_pin_favorite');
      pinBtn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
      pinBtn.appendChild(createSvgIcon(
        pinned
          ? 'M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z'
          : 'M14 4v5c0 1.12.37 2.16 1 3H9c.65-.86 1-1.9 1-3V4h4m3-2H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3V4h1c.55 0 1-.45 1-1s-.45-1-1-1z'
      ));
      pinBtn.addEventListener('click', () => {
        const res = togglePinHistoryState(state, entry);
        if (res === 'limit_reached') {
          showToast(t('pin_limit_reached'));
          return;
        }
        if (res === 'failed') return;
        saveState();
        trackEvent('favorite_toggled', {
          action: res === 'pinned' ? 'pin' : 'unpin',
          pinned_count: state.pinnedHistory.length
        });
        renderHistory(entry);
      });
      if (focusPinEntry && focusPinEntry === entry) {
        pinButtonToFocus = pinBtn;
      }

      const mainBtn = document.createElement('button');
      mainBtn.type = 'button';
      mainBtn.className = 'history-chip-main';
      const textSpan = document.createElement('span');
      textSpan.className = 'history-chip-text';
      textSpan.textContent = label;
      mainBtn.appendChild(textSpan);
      mainBtn.addEventListener('click', () => {
        state.passengerName = name;
        state.subDetails = sub;
        saveState();
        renderUI();
      });

      wrap.appendChild(pinBtn);
      wrap.appendChild(mainBtn);

      // Pinned favorites hide the X delete button to protect permanent templates from accidental deletion
      if (!pinned) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'history-chip-del';
        delBtn.setAttribute('aria-label', `${t('cd_clear')} ${name}`);
        delBtn.appendChild(createSvgIcon('M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'));
        delBtn.addEventListener('click', () => {
          state.history = state.history.filter((item) => item !== entry);
          saveState();
          renderUI();
        });
        wrap.appendChild(delBtn);
      }

      el.historyList.appendChild(wrap);
    });

    if (pinButtonToFocus && typeof pinButtonToFocus.focus === 'function') {
      try {
        pinButtonToFocus.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
  }

  /* ========================================================================
     Fullscreen Board Logic
     ======================================================================== */

  function saveToHistory(name, sub) {
    const safeName = name.replace(/\|\|\||;;;/g, ' ').trim();
    const safeSub = sub.replace(/\|\|\||;;;/g, ' ').trim();
    if (!safeName) return;

    const encoded = safeSub ? `${safeName}|||${safeSub}` : safeName;
    if (Array.isArray(state.pinnedHistory) && state.pinnedHistory.includes(encoded)) {
      return;
    }
    const filtered = state.history.filter((item) => item.split('|||')[0] !== safeName);
    state.history = [encoded, ...filtered].slice(0, MAX_HISTORY_ITEMS);
  }

  function fitBoardTexts() {
    if (!isBoardActive || !currentBoardRender) return;
    const { topSubEl, effectiveSubDetails, effectiveMainText, bottomTextEl, bottomText, font, lineMode } = currentBoardRender;
    requestAnimationFrame(() => {
      if (!isBoardActive) return;
      if (topSubEl) {
        fitAutoSizingText(topSubEl, el.boardTop, effectiveSubDetails, font.family, '600', 'ONE_LINE');
      }
      fitAutoSizingText(el.boardMainText, el.boardCenter, effectiveMainText, font.family, font.weight, lineMode);
      if (bottomTextEl) {
        fitAutoSizingText(bottomTextEl, el.boardBottom, bottomText, font.family, '600', 'ONE_LINE');
      }
    });
  }

  function renderBoardContent() {
    const customColors = getEffectiveCustomColors(activeBoardOverrides);
    const theme = resolveThemeColors(getEffectiveBoardThemeId(), customColors.bg, customColors.fg);
    const font = FONTS[state.fontChoice];
    const effectiveLineMode = getEffectiveBoardLineMode();

    const name = state.passengerName.trim();
    const sub = state.subDetails.trim();
    const isDemoPreview = !name && !sub;

    const effectiveMainText = name || sub || t('demo_passenger_name');
    const effectiveSubDetails = name ? sub : '';

    const hasCustomLogo = state.logoType === 'CUSTOM_GALLERY' && !!state.customLogoDataUrl;
    const hasBuiltInLogo = state.logoType !== 'NONE' && state.logoType !== 'CUSTOM_GALLERY' && !!LOGO_SVGS[state.logoType];
    const hasAnyLogo = hasCustomLogo || hasBuiltInLogo;

    const bottomText = isDemoPreview
      ? t('demo_board_hint')
      : (hasAnyLogo && effectiveSubDetails ? effectiveSubDetails : '');

    // Theme surface
    el.boardView.style.backgroundColor = theme.bg;
    el.boardView.classList.toggle('chalkboard', theme.isChalkboard);

    // Top Header
    el.boardTop.className = 'board-top';
    el.boardTop.innerHTML = '';
    el.boardTop.style.color = theme.accent;

    let topSubEl = null;
    if (hasCustomLogo) {
      el.boardTop.classList.add('has-custom-logo');
      const img = document.createElement('img');
      img.className = 'board-custom-logo';
      img.src = state.customLogoDataUrl;
      img.alt = t('logo_custom');
      el.boardTop.appendChild(img);
    } else if (hasBuiltInLogo) {
      el.boardTop.classList.add('has-icon');
      el.boardTop.innerHTML = LOGO_SVGS[state.logoType];
    } else if (effectiveSubDetails) {
      el.boardTop.classList.add('has-sub');
      topSubEl = document.createElement('div');
      topSubEl.className = 'auto-text';
      topSubEl.style.color = theme.secondary;
      el.boardTop.appendChild(topSubEl);
    }

    // Bottom Footer
    el.boardBottom.className = 'board-bottom';
    el.boardBottom.innerHTML = '';
    let bottomTextEl = null;
    if (bottomText) {
      el.boardBottom.classList.add('has-text');
      bottomTextEl = document.createElement('div');
      bottomTextEl.className = 'auto-text';
      bottomTextEl.style.color = theme.secondary;
      el.boardBottom.appendChild(bottomTextEl);
    }

    // Main center text color
    el.boardMainText.style.color = theme.text;

    currentBoardRender = {
      topSubEl,
      effectiveSubDetails,
      effectiveMainText,
      bottomTextEl,
      bottomText,
      font,
      lineMode: effectiveLineMode
    };

    fitBoardTexts();

    return { isDemoPreview };
  }

  function syncOverlayInertState() {
    const bgInert = isBoardActive || isSettingsOpen || isInstallPromptOpen;
    if (el.inputView) {
      el.inputView.inert = bgInert;
      if (bgInert) el.inputView.setAttribute('inert', '');
      else el.inputView.removeAttribute('inert');
      el.inputView.setAttribute('aria-hidden', bgInert ? 'true' : 'false');
    }

    const sheetInert = !isSettingsOpen || isBoardActive || isInstallPromptOpen;
    if (el.settingsOverlay) {
      el.settingsOverlay.inert = sheetInert;
      if (sheetInert) el.settingsOverlay.setAttribute('inert', '');
      else el.settingsOverlay.removeAttribute('inert');
      el.settingsOverlay.setAttribute('aria-hidden', sheetInert ? 'true' : 'false');
    }

    if (el.boardView) {
      el.boardView.inert = !isBoardActive || isInstallPromptOpen;
      if (!isBoardActive || isInstallPromptOpen) el.boardView.setAttribute('inert', '');
      else el.boardView.removeAttribute('inert');
      el.boardView.setAttribute('aria-hidden', isBoardActive && !isInstallPromptOpen ? 'false' : 'true');
    }

    if (el.installPromptOverlay) {
      el.installPromptOverlay.inert = !isInstallPromptOpen;
      if (!isInstallPromptOpen) el.installPromptOverlay.setAttribute('inert', '');
      else el.installPromptOverlay.removeAttribute('inert');
      el.installPromptOverlay.setAttribute('aria-hidden', isInstallPromptOpen ? 'false' : 'true');
    }
  }

  function showAndroidInstallPrompt(magic) {
    if (!el.installPromptOverlay) {
      openBoard(false, true, magic.boardOverrides, magic.isDemoPreview);
      return;
    }
    if (isBoardActive) {
      flushBoardClosed('magic_link_replace');
      isBoardActive = false;
      activeBoardIsDemo = false;
      activeBoardOverrides = null;
      currentBoardRender = null;
      clearTimeout(hintTimeout);
      if (el.boardHintPill) el.boardHintPill.classList.remove('visible');
      if (el.boardView) el.boardView.classList.add('hidden');
      document.body.classList.remove('board-open');
      releaseWakeLock();
      exitBrowserFullscreen();
    }
    if (isSettingsOpen) closeSettings(true, true);

    const overrideThemeId = (magic.boardOverrides && magic.boardOverrides.colorTheme) || null;
    const overrideLineMode = (magic.boardOverrides && magic.boardOverrides.lineMode) || null;
    const overrideCustomBg = (magic.boardOverrides && magic.boardOverrides.customBgColor) || null;
    const overrideCustomFg = (magic.boardOverrides && magic.boardOverrides.customFgColor) || null;
    const cleanName = magic.isDemoPreview ? '' : state.passengerName.trim();
    const cleanSub = magic.isDemoPreview ? '' : state.subDetails.trim();

    pendingInstallPrompt = {
      passengerName: cleanName,
      subDetails: cleanSub,
      boardOverrides: magic.boardOverrides || null,
      overrideThemeId,
      overrideLineMode,
      overrideCustomBg,
      overrideCustomFg,
      isDemoPreview: Boolean(magic.isDemoPreview)
    };

    const previewCustom = getEffectiveCustomColors(magic.boardOverrides);
    const previewTheme = resolveThemeColors(overrideThemeId || state.colorTheme, previewCustom.bg, previewCustom.fg);
    const mainPreviewText = cleanName || cleanSub || t('demo_passenger_name');
    const subPreviewText = cleanName ? cleanSub : '';

    if (el.installPromptPreview) {
      el.installPromptPreview.style.backgroundColor = previewTheme.bg;
      el.installPromptPreview.style.color = previewTheme.text;
    }
    if (el.installPromptPreviewName) {
      el.installPromptPreviewName.textContent = mainPreviewText;
    }
    if (el.installPromptPreviewSub) {
      el.installPromptPreviewSub.textContent = subPreviewText;
      el.installPromptPreviewSub.classList.toggle('hidden', !subPreviewText);
    }

    isInstallPromptOpen = true;
    el.installPromptOverlay.classList.remove('hidden');
    syncOverlayInertState();
    trackEvent('install_prompt_shown', {
      has_sub_details: cleanSub ? 'true' : 'false',
      is_demo_preview: magic.isDemoPreview ? 'true' : 'false'
    });
    if (typeof el.installPromptOverlay.focus === 'function') {
      try {
        el.installPromptOverlay.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
  }

  function closeInstallPromptOverlay() {
    pendingInstallPrompt = null;
    isInstallPromptOpen = false;
    if (el.installPromptOverlay) {
      el.installPromptOverlay.classList.add('hidden');
    }
    syncOverlayInertState();
  }

  function dismissAndroidInstallPromptToPwa() {
    if (!isInstallPromptOpen) return;
    const pending = pendingInstallPrompt;
    closeInstallPromptOverlay();
    // Ensure focus returns to a valid InputScreen control when the board is later closed
    lastFocusedBeforeBoard = el.btnShowBoard || null;
    trackEvent('install_prompt_pwa_continued', { platform: 'pwa' });
    openBoard(
      false,
      true,
      pending ? pending.boardOverrides : null,
      pending ? pending.isDemoPreview : false
    );
  }

  function recordAndLogBoardShown(viaMagicLink, forceDemoPreview = false) {
    const name = forceDemoPreview ? '' : state.passengerName.trim();
    const sub = forceDemoPreview ? '' : state.subDetails.trim();
    const isDemoPreview = forceDemoPreview || (!name && !sub);
    if (!isDemoPreview && name) {
      saveToHistory(name, sub);
      saveState();
      renderHistory();
    }

    const effectiveMain = name || sub;
    const wordCount = isDemoPreview ? 0 : effectiveMain.split(/\s+/).filter(Boolean).length;
    const effectiveThemeId = getEffectiveBoardThemeId();
    const effectiveLineMode = getEffectiveBoardLineMode();

    activeBoardIsDemo = isDemoPreview;
    activeBoardName = name;
    activeBoardSub = sub;
    boardOpenedAtMs = Date.now();

    trackEvent('board_shown', {
      color_theme: effectiveThemeId,
      line_mode: effectiveLineMode,
      font_choice: state.fontChoice,
      logo_type: state.logoType,
      night_mode: state.isNightMode ? 'on' : 'off',
      has_sub_details: sub ? 'true' : 'false',
      word_count: wordCount,
      is_demo_preview: isDemoPreview ? 'true' : 'false',
      main_text_type: classifyMainTextType(effectiveMain, isDemoPreview),
      main_script: isDemoPreview ? 'none' : classifyScript(effectiveMain),
      main_length_bucket: classifyLengthBucket(isDemoPreview ? '' : effectiveMain),
      sub_text_type: classifySubTextType(sub),
      sub_length_bucket: classifyLengthBucket(sub),
      display_mode: isStandalonePwa() ? 'standalone' : 'browser',
      via_magic_link: viaMagicLink ? 'true' : 'false'
    });
    if (!isDemoPreview) {
      // Dedicated Google-Ads conversion-ready Key Event for non-demo real driver usage
      trackEvent('board_shown_real', {
        color_theme: effectiveThemeId,
        logo_type: state.logoType,
        has_sub_details: sub ? 'true' : 'false',
        main_text_type: classifyMainTextType(effectiveMain, false),
        sub_text_type: classifySubTextType(sub),
        display_mode: isStandalonePwa() ? 'standalone' : 'browser',
        via_magic_link: viaMagicLink ? 'true' : 'false'
      });
    }
    trackScreenView('BoardScreen');
    return { isDemoPreview };
  }

  function openBoard(fromPopstate = false, viaMagicLink = false, boardOverrides = null, forceDemoPreview = false) {
    if (isBoardActive) return;
    flushPendingTextSave();
    lastFocusedBeforeBoard = document.activeElement;
    const replacedSettingsHistory = isSettingsOpen && history.state && history.state.pickupBoard === 'settings';
    if (isSettingsOpen) closeSettings(true, true);

    activeBoardOverrides = boardOverrides || pendingMagicOverrides;
    pendingMagicOverrides = null;

    const { isDemoPreview } = recordAndLogBoardShown(viaMagicLink, forceDemoPreview);

    // Dismiss mobile virtual keyboard
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    isBoardActive = true;
    boardHistoryDepth = 1;
    document.body.classList.add('board-open');
    el.boardView.classList.remove('hidden');
    syncOverlayInertState();
    updateMetaThemeColor();

    if (!fromPopstate) {
      try {
        if (replacedSettingsHistory) {
          history.replaceState({ pickupBoard: 'board' }, '', getCleanRelativeUrl());
        } else {
          if (viaMagicLink) {
            history.replaceState({ pickupBoard: 'input' }, '', getCleanRelativeUrl());
          }
          history.pushState({ pickupBoard: 'board' }, '');
        }
      } catch {
        // Ignore history restrictions
      }
    }

    renderBoardContent();
    // Focus the dialog container (tabindex="-1", no outline) instead of the close button so
    // programmatic focus on cold magic-link launch / Enter never reveals the a11y Close pill.
    if (el.boardView && typeof el.boardView.focus === 'function') {
      try {
        el.boardView.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }

    // Request Screen Wake Lock (keeps iPhone/iPad/Android screen on)
    if (state.keepScreenAwake) {
      acquireWakeLock();
    }

    // Request native fullscreen where supported (Android Chrome / Desktop)
    requestBrowserFullscreen();

    // Show temporary "Double-tap to close" pill unless in demo preview (where bottom text instructs double-tap)
    clearTimeout(hintTimeout);
    if (!isDemoPreview) {
      el.boardHintPill.classList.add('visible');
      hintTimeout = setTimeout(() => {
        el.boardHintPill.classList.remove('visible');
      }, 2800);
    } else {
      el.boardHintPill.classList.remove('visible');
    }
  }

  function flushBoardClosed(closeReason) {
    if (boardOpenedAtMs === null) return;
    const durationSeconds = Math.max(0, Math.floor((Date.now() - boardOpenedAtMs) / 1000));
    boardOpenedAtMs = null;

    const cleanName = activeBoardIsDemo ? '' : activeBoardName.trim();
    const cleanSub = activeBoardIsDemo ? '' : activeBoardSub.trim();
    const isDemoPreview = activeBoardIsDemo || (!cleanName && !cleanSub);
    const effectiveMain = cleanName || cleanSub;

    const closeParams = {
      duration_seconds: durationSeconds,
      duration_bucket: classifyDurationBucket(durationSeconds),
      close_reason: closeReason,
      is_demo_preview: isDemoPreview ? 'true' : 'false',
      color_theme: getEffectiveBoardThemeId(),
      line_mode: getEffectiveBoardLineMode(),
      has_sub_details: cleanSub ? 'true' : 'false',
      main_text_type: classifyMainTextType(effectiveMain, isDemoPreview),
      sub_text_type: classifySubTextType(cleanSub)
    };
    if (closeReason === 'background') {
      closeParams.transport_type = 'beacon';
    }
    trackEvent('board_closed', closeParams);
  }

  function closeBoard(fromPopstate = false) {
    if (!isBoardActive) return;
    const wasDemo = activeBoardIsDemo;
    flushBoardClosed('user_close');
    isBoardActive = false;
    activeBoardIsDemo = false;
    activeBoardOverrides = null;
    currentBoardRender = null;
    clearTimeout(hintTimeout);

    el.boardHintPill.classList.remove('visible');
    el.boardView.classList.add('hidden');
    document.body.classList.remove('board-open');
    syncOverlayInertState();
    updateMetaThemeColor();

    releaseWakeLock();
    exitBrowserFullscreen();
    trackScreenView('InputScreen');

    const shouldFocusPassengerInput =
      wasDemo && !state.passengerName.trim() && !state.subDetails.trim();
    const isTextInput = lastFocusedBeforeBoard &&
      (lastFocusedBeforeBoard.tagName === 'INPUT' || lastFocusedBeforeBoard.tagName === 'TEXTAREA');
    const focusTarget = shouldFocusPassengerInput
      ? el.inputPassenger
      : !isTextInput &&
        lastFocusedBeforeBoard &&
        typeof lastFocusedBeforeBoard.focus === 'function' &&
        document.contains(lastFocusedBeforeBoard)
        ? lastFocusedBeforeBoard
        : el.btnShowBoard;
    lastFocusedBeforeBoard = null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
      try {
        focusTarget.focus({ preventScroll: !shouldFocusPassengerInput });
      } catch {
        // Ignore focus errors
      }
    }

    const depth = Math.max(1, boardHistoryDepth);
    boardHistoryDepth = 0;

    if (!fromPopstate && history.state && history.state.pickupBoard === 'board') {
      try {
        pendingHistoryBackCount++;
        history.go(-depth);
      } catch {
        pendingHistoryBackCount = Math.max(0, pendingHistoryBackCount - 1);
      }
    } else if (fromPopstate && depth > 1 && history.state && history.state.pickupBoard === 'board') {
      // Unwind any extra same-document magic-link board entries so the next Back never stalls
      try {
        pendingHistoryBackCount++;
        history.go(-(depth - 1));
      } catch {
        pendingHistoryBackCount = Math.max(0, pendingHistoryBackCount - 1);
      }
    }
  }

  /* ========================================================================
     Wake Lock & Fullscreen APIs
     ======================================================================== */

  async function acquireWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try {
      if (wakeLockSentinel) return;
      const sentinel = await navigator.wakeLock.request('screen');
      // Guard against closing the board OR a concurrent acquire winning while awaiting
      if (wakeLockSentinel || !isBoardActive || !state.keepScreenAwake) {
        try {
          await sentinel.release();
        } catch {
          // Ignore
        }
        return;
      }
      wakeLockSentinel = sentinel;
      wakeLockSentinel.addEventListener('release', () => {
        if (wakeLockSentinel === sentinel) {
          wakeLockSentinel = null;
        }
      });
    } catch {
      // Silently ignore if low-battery mode or platform restricts wake lock
    }
  }

  async function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    const sentinel = wakeLockSentinel;
    wakeLockSentinel = null;
    try {
      await sentinel.release();
    } catch {
      // Ignore
    }
  }

  function requestBrowserFullscreen() {
    const docEl = document.documentElement;
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (typeof req === 'function' && !document.fullscreenElement && !document.webkitFullscreenElement) {
      try {
        const res = req.call(docEl);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // iOS Safari does not support Fullscreen API on iPhone; standalone PWA already runs fullscreen
      }
    }
  }

  function exitBrowserFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (typeof exit === 'function' && (document.fullscreenElement || document.webkitFullscreenElement)) {
      try {
        const res = exit.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // Ignore
      }
    }
  }

  /* ========================================================================
     Settings Bottom Sheet
     ======================================================================== */

  function openSettings() {
    if (isSettingsOpen || isBoardActive) return;
    lastFocusedBeforeSettings = document.activeElement;
    isSettingsOpen = true;
    renderThemeList();
    el.settingsOverlay.classList.add('open');
    syncOverlayInertState();
    if (el.btnCloseSettings && typeof el.btnCloseSettings.focus === 'function') {
      try {
        el.btnCloseSettings.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
    trackScreenView('SettingsSheet');
    try {
      history.pushState({ pickupBoard: 'settings' }, '');
    } catch {
      // Ignore
    }
  }

  function closeSettings(fromPopstate = false, skipFocusRestore = false) {
    if (!isSettingsOpen) return;
    isSettingsOpen = false;
    el.settingsOverlay.classList.remove('open');
    syncOverlayInertState();
    if (!isBoardActive) {
      trackScreenView('InputScreen');
    }
    if (!skipFocusRestore) {
      const focusTarget =
        lastFocusedBeforeSettings &&
        typeof lastFocusedBeforeSettings.focus === 'function' &&
        document.contains(lastFocusedBeforeSettings)
          ? lastFocusedBeforeSettings
          : el.btnOpenSettings;
      if (focusTarget && typeof focusTarget.focus === 'function') {
        try {
          focusTarget.focus({ preventScroll: true });
        } catch {
          // Ignore focus errors
        }
      }
    }
    lastFocusedBeforeSettings = null;
    if (!fromPopstate && history.state && history.state.pickupBoard === 'settings') {
      try {
        pendingHistoryBackCount++;
        history.back();
      } catch {
        pendingHistoryBackCount = Math.max(0, pendingHistoryBackCount - 1);
      }
    }
  }

  /* ========================================================================
     Custom Company Logo Upload (Canvas downscaled to max 512px)
     ======================================================================== */

  function handleLogoFileUpload(file) {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    const cleanup = () => {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch {
        // Ignore
      }
    };

    img.onload = () => {
      try {
        const maxDim = 512;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (!w || !h) {
          showToast(t('btn_custom_logo_upload'));
          return;
        }
        if (w > maxDim || h > maxDim) {
          const scale = Math.min(maxDim / w, maxDim / h);
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);

        let dataUrl = canvas.toDataURL('image/png');
        // Keep localStorage payload compact for large photographic images while preserving alpha
        if (dataUrl.length > 1_200_000) {
          const webpUrl = canvas.toDataURL('image/webp', 0.88);
          if (webpUrl.startsWith('data:image/webp') && webpUrl.length < dataUrl.length) {
            dataUrl = webpUrl;
          }
        }

        const prevLogoDataUrl = state.customLogoDataUrl;
        const prevLogoType = state.logoType;
        let finalLogoDataUrl = dataUrl;
        let logoSaveResult = saveCustomLogo(finalLogoDataUrl);
        if (!logoSaveResult.ok) {
          // Retry at 256px preserving transparency first (WebP -> PNG), falling back to JPEG last
          const smallScale = Math.min(1, 256 / Math.max(w, h));
          const smallCanvas = document.createElement('canvas');
          smallCanvas.width = Math.max(1, Math.round(w * smallScale));
          smallCanvas.height = Math.max(1, Math.round(h * smallScale));
          const smallCtx = smallCanvas.getContext('2d');
          if (smallCtx) {
            smallCtx.drawImage(img, 0, 0, smallCanvas.width, smallCanvas.height);
            const smallWebp = smallCanvas.toDataURL('image/webp', 0.85);
            const candidates = [];
            if (smallWebp.startsWith('data:image/webp')) candidates.push(smallWebp);
            candidates.push(smallCanvas.toDataURL('image/png'));
            for (const candidateUrl of candidates) {
              finalLogoDataUrl = candidateUrl;
              logoSaveResult = saveCustomLogo(finalLogoDataUrl);
              if (logoSaveResult.ok) break;
            }
            if (!logoSaveResult.ok) {
              smallCtx.globalCompositeOperation = 'destination-over';
              smallCtx.fillStyle = '#FFFFFF';
              smallCtx.fillRect(0, 0, smallCanvas.width, smallCanvas.height);
              finalLogoDataUrl = smallCanvas.toDataURL('image/jpeg', 0.8);
              logoSaveResult = saveCustomLogo(finalLogoDataUrl);
            }
          }
        }
        if (!logoSaveResult.ok) {
          // Storage quota exceeded even after retry: restore previous state cleanly
          state.customLogoDataUrl = prevLogoDataUrl;
          state.logoType = prevLogoType;
          saveCustomLogo(prevLogoDataUrl);
          saveState();
          renderUI();
          showToast(`⚠️ ${t('logo_custom')}`);
          return;
        }
        legacyLogoEmbeddedFallback = false;
        state.customLogoDataUrl = finalLogoDataUrl;
        state.logoType = 'CUSTOM_GALLERY';
        saveState();
        renderUI();
        showToast(t('logo_saved'));
      } finally {
        cleanup();
      }
    };

    img.onerror = () => {
      cleanup();
      showToast(t('btn_custom_logo_upload'));
    };

    img.src = objectUrl;
  }

  /* ========================================================================
     Magic Board Links (100% Client-Side URL Fragment #name=...) & Sharing
     ======================================================================== */

  function getCleanBaseUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function getCleanRelativeUrl() {
    return `${window.location.pathname}${sanitizeSearchParams(window.location.search)}`;
  }

  function buildMagicBoardUrl({ forceDemo = false } = {}) {
    const params = new URLSearchParams();
    const rawName = forceDemo ? '' : state.passengerName.trim();
    const sub = forceDemo ? '' : state.subDetails.trim();
    const isDemo = forceDemo || (!rawName && !sub);
    const effectiveName = isDemo ? t('demo_passenger_name') : rawName;
    if (effectiveName) params.set('name', effectiveName);
    if (sub) params.set('sub', sub);
    if (isDemo) params.set('demo', '1');
    if (!forceDemo) {
      const effectiveThemeId = getEffectiveBoardThemeId();
      if (effectiveThemeId !== 'AIRPORT_YELLOW') {
        params.set('theme', THEMES[effectiveThemeId].slug);
        if (effectiveThemeId === 'CUSTOM') {
          const custom = getEffectiveCustomColors(activeBoardOverrides);
          params.set('bg', custom.bg.slice(1));
          params.set('fg', custom.fg.slice(1));
        }
      }
      const effectiveLineMode = getEffectiveBoardLineMode();
      const lineObj = LINE_MODES.find((m) => m.id === effectiveLineMode);
      if (lineObj && lineObj.slug !== 'auto') {
        params.set('lines', lineObj.slug);
      }
    }
    params.set('show', '1');
    return `${getCleanBaseUrl()}#${params.toString()}`;
  }

  async function shareTextOrCopy(title, text, url, copiedToast, fallbackText = null) {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const payload = fallbackText || (url ? `${text ? text + ' ' : ''}${url}` : text);
    try {
      await navigator.clipboard.writeText(payload);
      showToast(copiedToast);
    } catch {
      window.prompt(title, payload);
    }
  }

  function applyUrlParameters(initialHashOverride = null) {
    const hashSource = initialHashOverride !== null ? initialHashOverride : window.location.hash;
    const result = applyUrlParametersFromHash(hashSource, state);
    if (!result.applied) return result;

    pendingMagicOverrides = result.boardOverrides;
    saveState();
    // Immediately strip passenger details from address bar & browser history while keeping UTM/gclid
    try {
      history.replaceState({ pickupBoard: 'input' }, '', getCleanRelativeUrl());
    } catch {
      // Ignore history restrictions
    }
    return result;
  }

  function handleIncomingHash() {
    const currentHash = window.location.hash;
    if (!currentHash || currentHash === '#') return false;

    const result = applyUrlParametersFromHash(currentHash, state);
    if (!result.applied) return false;

    saveState();
    renderUI();

    const targetState = result.shouldShow ? 'board' : 'input';
    try {
      history.replaceState({ pickupBoard: targetState }, '', getCleanRelativeUrl());
    } catch {
      // Ignore history restrictions
    }

    if (result.shouldShow) {
      if (shouldShowAndroidInstallPrompt({
        userAgent: navigator.userAgent,
        isStandalone: isStandalonePwa(),
        shouldShowMagicBoard: true
      })) {
        showAndroidInstallPrompt(result);
      } else if (isBoardActive) {
        // Same-document magic link while board is already open: update in-place and track depth
        flushBoardClosed('magic_link_replace');
        activeBoardOverrides = result.boardOverrides;
        pendingMagicOverrides = null;
        boardHistoryDepth = Math.max(1, boardHistoryDepth) + 1;
        recordAndLogBoardShown(true, result.isDemoPreview);
        updateMetaThemeColor();
        renderBoardContent();
      } else {
        openBoard(true, true, result.boardOverrides, result.isDemoPreview);
      }
    } else {
      if (isInstallPromptOpen) {
        closeInstallPromptOverlay();
      }
      pendingMagicOverrides = result.boardOverrides;
      if (isBoardActive) {
        closeBoard(true);
      }
    }
    return true;
  }

  /* ========================================================================
     Platform Detection (iOS Safari Install Tip / PWA Install / Android Play)
     ======================================================================== */

  function isStandalonePwa() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true
    );
  }

  function updatePlatformCard() {
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    const standalone = isStandalonePwa();

    el.btnInstallPwa.classList.add('hidden');
    el.linkPlayStoreCard.classList.add('hidden');

    if (deferredInstallPrompt && !standalone) {
      el.platformCard.classList.remove('hidden');
      el.platformCardText.textContent = isAndroid ? t('android_play_hint') : t('app_name');
      el.btnInstallPwa.classList.remove('hidden');
      if (isAndroid) el.linkPlayStoreCard.classList.remove('hidden');
      return;
    }

    if (isIOS && !standalone) {
      el.platformCard.classList.remove('hidden');
      el.platformCardText.textContent = t('ios_install_hint');
      return;
    }

    if (isAndroid && !standalone) {
      el.platformCard.classList.remove('hidden');
      el.platformCardText.textContent = t('android_play_hint');
      el.linkPlayStoreCard.classList.remove('hidden');
      return;
    }

    el.platformCard.classList.add('hidden');
  }

  /* ========================================================================
     Google Analytics 4 & Consent Mode v2 (G-YZ4YGHVGPW)
     ======================================================================== */

  function applyWebAnalyticsConsent(enabled) {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = !enabled;
    if (!enabled) {
      lastSyncedUserPropsJson = '';
    }
    if (enabled && typeof window.__loadPickupGtag === 'function') {
      window.__loadPickupGtag();
    }
    if (typeof window.gtag === 'function') {
      const consent = enabled ? 'granted' : 'denied';
      window.gtag('consent', 'update', {
        analytics_storage: consent,
        ad_storage: consent,
        ad_user_data: consent,
        ad_personalization: consent
      });
    }
    if (enabled) {
      syncWebUserProperties();
    }
  }

  function syncWebUserProperties() {
    if (state.analyticsEnabled === false) {
      lastSyncedUserPropsJson = '';
      return;
    }
    if (typeof window.gtag !== 'function') return;
    const props = {
      preferred_theme: state.colorTheme,
      dark_mode: state.isNightMode ? 'on' : 'off',
      has_custom_logo: state.customLogoDataUrl ? 'true' : 'false',
      pwa_display_mode: isStandalonePwa() ? 'standalone' : 'browser'
    };
    const serialized = JSON.stringify(props);
    if (serialized === lastSyncedUserPropsJson) return;
    lastSyncedUserPropsJson = serialized;
    try {
      window.gtag('set', 'user_properties', props);
    } catch {
      // Ignore analytics errors offline
    }
  }

  function trackEvent(eventName, params = {}) {
    if (state.analyticsEnabled === false) return;
    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', eventName, params);
      } catch {
        // Ignore analytics errors offline
      }
    }
  }

  function trackScreenView(screenName) {
    trackEvent('screen_view', {
      screen_name: screenName,
      app_name: 'PickupBoard PWA'
    });
  }

  /* ========================================================================
     Helpers & Toast
     ======================================================================== */

  function showToast(message) {
    clearTimeout(toastTimeout);
    el.toast.textContent = message;
    el.toast.classList.add('visible');
    toastTimeout = setTimeout(() => {
      el.toast.classList.remove('visible');
    }, 2400);
  }

  /* ========================================================================
     Event Listeners
     ======================================================================== */

  function bindEvents() {
    el.inputPassenger.addEventListener('input', (e) => {
      state.passengerName = e.target.value;
      el.btnClearPassenger.classList.toggle('hidden', !state.passengerName);
      scheduleTextSave();
    });

    el.inputSubDetails.addEventListener('input', (e) => {
      state.subDetails = e.target.value;
      el.btnClearSubDetails.classList.toggle('hidden', !state.subDetails);
      updateFlightStatusPill();
      scheduleTextSave();
    });

    el.inputPassenger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        openBoard();
      }
    });

    el.inputSubDetails.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        openBoard();
      }
    });

    el.btnClearPassenger.addEventListener('click', () => {
      state.passengerName = '';
      el.inputPassenger.value = '';
      el.btnClearPassenger.classList.add('hidden');
      el.inputPassenger.focus();
      saveState();
    });

    el.btnClearSubDetails.addEventListener('click', () => {
      state.subDetails = '';
      el.inputSubDetails.value = '';
      el.btnClearSubDetails.classList.add('hidden');
      updateFlightStatusPill();
      el.inputSubDetails.focus();
      saveState();
    });

    if (el.btnFlightStatus) {
      el.btnFlightStatus.addEventListener('click', () => {
        const statusUrl = buildFlightStatusUrl(state.subDetails);
        if (!statusUrl) return;
        trackEvent('flight_status_clicked', { platform: 'pwa' });
        if (typeof window.open === 'function') {
          window.open(statusUrl, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = statusUrl;
        }
      });
    }

    el.btnShowBoard.addEventListener('click', () => openBoard());
    el.themeBadge.addEventListener('click', () => openSettings());
    el.btnOpenSettings.addEventListener('click', () => openSettings());
    el.btnCloseSettings.addEventListener('click', () => closeSettings());
    if (el.btnBoardCloseA11y) {
      el.btnBoardCloseA11y.addEventListener('click', () => closeBoard());
    }

    el.settingsOverlay.addEventListener('click', (e) => {
      if (e.target === el.settingsOverlay) closeSettings();
    });

    // Double-tap / double-click on board to close (with swipe & grip-distance protection)
    el.boardView.addEventListener('dblclick', (e) => {
      if (e.target === el.btnBoardCloseA11y) return;
      e.preventDefault();
      closeBoard();
    });

    el.boardView.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) {
        touchMovedTooFar = true;
        return;
      }
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchMovedTooFar = false;
    }, { passive: true });

    el.boardView.addEventListener('touchmove', (e) => {
      if (touchMovedTooFar || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (Math.hypot(dx, dy) > 24) {
        touchMovedTooFar = true;
      }
    }, { passive: true });

    el.boardView.addEventListener('touchend', (e) => {
      if (e.touches.length > 0 || touchMovedTooFar) return;
      if (e.target === el.btnBoardCloseA11y) return;
      const touch = e.changedTouches && e.changedTouches[0];
      const tapX = touch ? touch.clientX : touchStartX;
      const tapY = touch ? touch.clientY : touchStartY;
      const now = Date.now();
      const dt = now - lastTouchEndTime;
      const dist = Math.hypot(tapX - lastTapX, tapY - lastTapY);

      if (dt > 40 && dt < 350 && dist <= 80) {
        e.preventDefault();
        lastTouchEndTime = 0;
        closeBoard();
      } else {
        lastTouchEndTime = now;
        lastTapX = tapX;
        lastTapY = tapY;
      }
    }, { passive: false });

    // Settings toggles
    el.toggleWakeLock.addEventListener('change', (e) => {
      state.keepScreenAwake = e.target.checked;
      saveState();
      renderUI();
    });

    el.toggleNightMode.addEventListener('change', (e) => {
      const enabled = e.target.checked;
      applyNightModeToggle(state, enabled);
      if (pendingMagicOverrides) {
        pendingMagicOverrides.colorTheme = null;
        pendingMagicOverrides.customBgColor = null;
        pendingMagicOverrides.customFgColor = null;
      }
      saveState();
      trackEvent('night_mode_toggled', { state: enabled ? 'on' : 'off' });
      renderUI();
    });

    el.toggleAnalytics.addEventListener('change', (e) => {
      const enabled = e.target.checked;
      state.analyticsEnabled = enabled;
      saveState();
      applyWebAnalyticsConsent(enabled);
      renderUI();
    });

    el.btnUploadLogo.addEventListener('click', () => {
      el.inputLogoFile.value = '';
      el.inputLogoFile.click();
    });

    el.inputLogoFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleLogoFileUpload(file);
    });

    el.selectLanguage.addEventListener('change', (e) => {
      state.language = e.target.value;
      saveState();
      applyLocalization();
    });

    const shareBoard = ({ isAppRecommendation = false } = {}) => {
      const magicUrl = buildMagicBoardUrl({ forceDemo: isAppRecommendation });
      const { introText, fullText } = formatShareMessage(t('share_app_message'), magicUrl);
      if (isAppRecommendation) {
        trackEvent('app_shared', { platform: 'pwa' });
        shareTextOrCopy(
          t('app_name'),
          introText,
          magicUrl,
          t('magic_link_copied'),
          fullText
        );
      } else {
        const displayLabel = state.passengerName.trim() || state.subDetails.trim() || t('demo_passenger_name');
        trackEvent('magic_link_shared', { platform: 'pwa', color_theme: getEffectiveBoardThemeId() });
        shareTextOrCopy(
          `${t('app_title')}: ${displayLabel}`,
          introText,
          magicUrl,
          t('magic_link_copied'),
          fullText
        );
      }
    };

    el.btnShareLinkTop.addEventListener('click', () => shareBoard({ isAppRecommendation: false }));

    el.btnShareApp.addEventListener('click', () => shareBoard({ isAppRecommendation: true }));

    if (el.btnSendFeedback) {
      el.btnSendFeedback.addEventListener('click', () => {
        trackEvent('feedback_clicked', { platform: 'pwa' });
        const subject = `Pickup Board PWA Feedback (v${APP_VERSION})`;
        const mode = isStandalonePwa() ? 'standalone' : 'browser';
        const body = `Platform: ${navigator.platform || 'web'} (${mode})\nLanguage: ${resolveLanguageCode()}\n---\n${t('feedback_email_hint')}\n\n`;
        const mailtoUrl = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(FEEDBACK_EMAIL).catch(() => {});
        }
        window.location.href = mailtoUrl;
        showToast(t('feedback_email_copied'));
      });
    }

    el.linkPlayStoreCard.addEventListener('click', () => {
      trackEvent('google_play_clicked', { cta_source: 'banner' });
    });

    if (el.linkPlayStoreSettings) {
      el.linkPlayStoreSettings.addEventListener('click', () => {
        trackEvent('google_play_clicked', { cta_source: 'settings' });
      });
    }

    if (el.btnInstallPromptPlay) {
      el.btnInstallPromptPlay.addEventListener('click', () => {
        const pending = pendingInstallPrompt;
        trackEvent('install_prompt_play_clicked', { platform: 'pwa' });
        trackEvent('google_play_clicked', { cta_source: 'magic_link_interstitial' });
        // Build intent:// URL dynamically on click (never placed in DOM <a href>) so GA4
        // Enhanced Measurement outbound click tracking can never capture link_url containing PII.
        const intentUrl = buildAndroidAppIntentUrl({
          passengerName: pending ? pending.passengerName : '',
          subDetails: pending ? pending.subDetails : '',
          colorTheme: pending ? pending.overrideThemeId : null,
          lineMode: pending ? pending.overrideLineMode : null,
          customBgColor: pending ? pending.overrideCustomBg : null,
          customFgColor: pending ? pending.overrideCustomFg : null,
          isDemoPreview: Boolean(pending && pending.isDemoPreview)
        });
        if (typeof window.location.assign === 'function') {
          window.location.assign(intentUrl);
        } else {
          window.location.href = intentUrl;
        }
      });
    }

    if (el.btnInstallPromptPwa) {
      el.btnInstallPromptPwa.addEventListener('click', () => {
        dismissAndroidInstallPromptToPwa();
      });
    }

    // Install PWA prompt (Chrome / Edge / Android)
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      updatePlatformCard();
    });

    el.btnInstallPwa.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } finally {
        deferredInstallPrompt = null;
        updatePlatformCard();
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      trackEvent('pwa_installed', { platform: 'pwa' });
      updatePlatformCard();
    });

    // Keyboard Escape closes install prompt (continuing to PWA board), board, or settings
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isInstallPromptOpen) dismissAndroidInstallPromptToPwa();
        else if (isBoardActive) closeBoard();
        else if (isSettingsOpen) closeSettings();
      }
    });

    // Handle same-document #magic-links opened in an already running tab / installed PWA
    window.addEventListener('hashchange', handleIncomingHash);

    // Browser back button & fragment navigation support (ignores our own programmatic history.back calls)
    window.addEventListener('popstate', () => {
      if (window.location.hash && handleIncomingHash()) {
        return;
      }
      if (pendingHistoryBackCount > 0) {
        pendingHistoryBackCount--;
        return;
      }
      if (isBoardActive) {
        closeBoard(true);
      } else if (isSettingsOpen) {
        closeSettings(true);
      }
    });

    // Responsive reflow when rotating iPhone/iPad or resizing window (text fit only, no DOM rebuild)
    const reflowBoard = () => {
      if (isBoardActive) fitBoardTexts();
    };
    window.addEventListener('resize', reflowBoard);
    window.addEventListener('orientationchange', () => {
      setTimeout(reflowBoard, 120);
      setTimeout(reflowBoard, 320);
    });

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(reflowBoard);
      ro.observe(el.boardCenter);
    }

    // Track visible fullscreen duration & re-acquire Wake Lock across tab switches
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        flushPendingTextSave();
        if (isBoardActive) {
          flushBoardClosed('background');
        }
      } else if (document.visibilityState === 'visible' && isBoardActive) {
        if (boardOpenedAtMs === null) {
          activeBoardName = state.passengerName.trim();
          activeBoardSub = state.subDetails.trim();
          boardOpenedAtMs = Date.now();
        }
        if (state.keepScreenAwake) {
          acquireWakeLock();
        }
      }
    });

    window.addEventListener('pagehide', () => {
      flushPendingTextSave();
      if (isBoardActive) {
        flushBoardClosed('background');
      }
    });
  }

  /* ========================================================================
     Service Worker Registration (100% Offline Support)
     ======================================================================== */

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      let hadController = Boolean(navigator.serviceWorker.controller);
      let refreshing = false;

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) {
          hadController = true;
          return;
        }
        if (!refreshing && !isBoardActive && !isSettingsOpen && !isInstallPromptOpen && textSaveTimer === null) {
          refreshing = true;
          window.location.reload();
        }
      });

      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Non-fatal if browser restricts SW
        });
      });
    }
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  function init() {
    const initialHash = window.__pickupInitialHash || window.location.hash || '';
    window.__pickupInitialHash = '';
    const magic = applyUrlParameters(initialHash);

    // Normalize stale history.state after a browser reload so the next Back press always works
    if (!magic.applied && history.state && (history.state.pickupBoard === 'board' || history.state.pickupBoard === 'settings')) {
      try {
        history.replaceState({ pickupBoard: 'input' }, '', getCleanRelativeUrl());
      } catch {
        // Ignore history restrictions
      }
    }

    syncOverlayInertState();
    bindEvents();
    applyLocalization();
    registerServiceWorker();

    if (magic.shouldShow) {
      if (shouldShowAndroidInstallPrompt({
        userAgent: navigator.userAgent,
        isStandalone: isStandalonePwa(),
        shouldShowMagicBoard: true
      })) {
        showAndroidInstallPrompt(magic);
      } else {
        openBoard(false, true, magic.boardOverrides, magic.isDemoPreview);
      }
    } else {
      trackScreenView('InputScreen');
    }
  }

  init();
})();
