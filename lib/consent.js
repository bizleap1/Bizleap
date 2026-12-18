/**
 * Client-side Consent Mode v2 & privacy preference controller.
 * Keeps analytics & advertising consent strictly separate from business-contact permission.
 */

export const CONSENT_STORAGE_KEY = "bizleap_privacy_consent_v1";
export const CLARITY_PROJECT_ID = "yk98z3u3o4";

const DEFAULT_CONSENT_STATE = Object.freeze({
  decided: false,
  analytics: false,
  marketing: false,
  updatedAt: null,
});

let memoryConsentFallback = null;
let lastRawStorageJson = null;
let cachedParsedConsent = null;
let lastWindowRef = null;
let clarityLoaded = false;
let bannerOpenOverride = false;
const listeners = new Set();

function syncWindowScope() {
  if (typeof window !== "undefined" && lastWindowRef !== window) {
    lastWindowRef = window;
    lastRawStorageJson = null;
    cachedParsedConsent = null;
    memoryConsentFallback = null;
    clarityLoaded = false;
  }
}

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function subscribeConsent(listener) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }
  return () => {
    listeners.delete(listener);
  };
}

function parseConsentJson(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return {
        decided: Boolean(parsed.decided),
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : null,
      };
    }
  } catch {
    // Ignore corrupt JSON
  }
  return null;
}

export function getConsentState() {
  if (typeof window === "undefined") {
    return DEFAULT_CONSENT_STATE;
  }
  syncWindowScope();
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === null) {
      if (lastRawStorageJson !== null) {
        lastRawStorageJson = null;
        cachedParsedConsent = null;
        memoryConsentFallback = null;
      }
      return memoryConsentFallback || DEFAULT_CONSENT_STATE;
    }

    if (raw === lastRawStorageJson && cachedParsedConsent) {
      return cachedParsedConsent;
    }

    const stored = parseConsentJson(raw);
    lastRawStorageJson = raw;
    if (stored) {
      cachedParsedConsent = Object.freeze(stored);
      memoryConsentFallback = cachedParsedConsent;
      return cachedParsedConsent;
    }

    cachedParsedConsent = null;
  } catch {
    // Fallback to in-memory copy when storage is restricted
  }
  return memoryConsentFallback || DEFAULT_CONSENT_STATE;
}

export function getConsentServerSnapshot() {
  return DEFAULT_CONSENT_STATE;
}

export function isConsentModalOpen() {
  return bannerOpenOverride;
}

export function setConsentModalOpen(open) {
  bannerOpenOverride = Boolean(open);
  notifyListeners();
}

export function loadClarityIfPermitted(state = getConsentState()) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!state?.analytics) {
    try {
      if (typeof window.clarity === "function") {
        window.clarity("consent", false);
      }
    } catch {
      // Ignore clarity API failures
    }
    return;
  }

  if (clarityLoaded || document.getElementById("bizleap-clarity-script")) {
    try {
      if (typeof window.clarity === "function") {
        window.clarity("consent");
      }
    } catch {
      // Ignore clarity API failures
    }
    return;
  }

  clarityLoaded = true;
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.id = "bizleap-clarity-script";
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    if (y && y.parentNode) {
      y.parentNode.insertBefore(t, y);
    } else {
      l.head.appendChild(t);
    }
  })(window, document, "clarity", "script", CLARITY_PROJECT_ID);
}

export function applyConsentToGoogleTags(state = getConsentState()) {
  if (typeof window === "undefined") return;
  const analyticsGranted = Boolean(state?.analytics);
  const marketingGranted = Boolean(state?.marketing);

  const payload = {
    analytics_storage: analyticsGranted ? "granted" : "denied",
    ad_storage: marketingGranted ? "granted" : "denied",
    ad_user_data: marketingGranted ? "granted" : "denied",
    ad_personalization: marketingGranted ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "consent_preferences_updated",
        consent_state: payload,
      });
    }
  } catch {
    // Never let analytics throw into UI
  }

  loadClarityIfPermitted(state);
}

export function saveConsentPreferences({ analytics, marketing }) {
  syncWindowScope();
  const nextState = Object.freeze({
    decided: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString(),
  });

  memoryConsentFallback = nextState;
  bannerOpenOverride = false;

  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(nextState);
      window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
      lastRawStorageJson = serialized;
      cachedParsedConsent = nextState;
    } catch {
      // Safe fallback when private browsing blocks storage
    }
    applyConsentToGoogleTags(nextState);
  }

  notifyListeners();
  return nextState;
}
