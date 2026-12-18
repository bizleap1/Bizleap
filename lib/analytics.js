/**
 * Authoritative client-side analytics dispatcher for Bizleap.
 * Enforces Consent Mode preferences, strips PII/URL query strings,
 * suppresses duplicate dispatches for the same logical action, and avoids
 * firing the same event simultaneously to both gtag() and dataLayer.push().
 */
import { getConsentState } from "./consent.js";
import { ANALYTICS_MODES, resolveAnalyticsTagConfig } from "./gtmConfig.js";

const ATTRIBUTION_STORAGE_KEY = "bizleap_utm_attribution_v1";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

const SENSITIVE_PARAM_KEYS = new Set([
  "name",
  "firstName",
  "lastName",
  "fullName",
  "email",
  "phone",
  "message",
  "coverLetter",
  "website",
  "audited_url",
  "url",
  "query",
]);

const RECENT_EVENT_WINDOW_MS = 1000;
const recentEventCache = new Map();

export function sanitizeAnalyticsParams(params = {}) {
  const clean = {};
  if (!params || typeof params !== "object") return clean;

  for (const [key, value] of Object.entries(params)) {
    if (SENSITIVE_PARAM_KEYS.has(key)) continue;
    if (value === undefined || value === null) continue;
    if (typeof value === "string") {
      clean[key] = value.slice(0, 120);
    } else if (typeof value === "number" || typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

export function extractSanitizedAttribution(win) {
  const result = {};
  if (!win) return result;

  try {
    const search = win.location?.search || "";
    if (search) {
      const searchParams = new URLSearchParams(search);
      for (const key of UTM_KEYS) {
        const val = (searchParams.get(key) || "").trim();
        if (val) {
          const safe = val.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80);
          if (safe) result[key] = safe;
        }
      }
      if (Object.keys(result).length > 0 && win.sessionStorage?.setItem) {
        win.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(result));
      }
    }

    if (Object.keys(result).length === 0 && win.sessionStorage?.getItem) {
      const storedRaw = win.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (storedRaw) {
        const parsed = JSON.parse(storedRaw);
        if (parsed && typeof parsed === "object") {
          for (const key of UTM_KEYS) {
            const safe = String(parsed[key] || "").replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80);
            if (safe) result[key] = safe;
          }
        }
      }
    }
  } catch {
    // Ignore storage or URL parse restriction
  }

  return result;
}

export function resetAnalyticsDedupeForTests() {
  recentEventCache.clear();
}

export function trackEvent(eventName, params = {}, options = {}) {
  const win = options.windowObj || (typeof window !== "undefined" ? window : null);
  if (!win || !eventName || typeof eventName !== "string") {
    return { dispatched: false, reason: "NO_WINDOW_OR_EVENT" };
  }

  const consent = options.consentState || getConsentState();
  if (!consent?.analytics) {
    return { dispatched: false, reason: "ANALYTICS_CONSENT_DENIED" };
  }

  const attribution =
    eventName === "cta_whatsapp_clicked" ? extractSanitizedAttribution(win) : {};
  const sanitized = {
    ...attribution,
    ...sanitizeAnalyticsParams(params),
  };
  const dedupeKey = options.eventId
    ? `${eventName}:${options.eventId}`
    : `${eventName}:${JSON.stringify(sanitized)}`;

  const now = typeof options.nowMs === "number" ? options.nowMs : Date.now();
  const prevTs = recentEventCache.get(dedupeKey);
  if (typeof prevTs === "number" && now - prevTs < RECENT_EVENT_WINDOW_MS) {
    return { dispatched: false, reason: "DUPLICATE_SUPPRESSED" };
  }
  recentEventCache.set(dedupeKey, now);

  if (recentEventCache.size > 200) {
    for (const [k, ts] of recentEventCache.entries()) {
      if (now - ts >= RECENT_EVENT_WINDOW_MS) recentEventCache.delete(k);
    }
  }

  // Dispatch strictly via a SINGLE authoritative channel matching MODE 1 (DIRECT_GA4) or MODE 2 (VERIFIED_GTM).
  let channel = "none";
  try {
    const tagConfig = resolveAnalyticsTagConfig({
      NEXT_PUBLIC_GTM_ID: options.gtmId ?? process.env.NEXT_PUBLIC_GTM_ID,
      NEXT_PUBLIC_GA4_ID: options.ga4Id ?? process.env.NEXT_PUBLIC_GA4_ID,
      NEXT_PUBLIC_GTM_GA4_VERIFIED:
        options.gtmVerified !== undefined
          ? String(Boolean(options.gtmVerified))
          : process.env.NEXT_PUBLIC_GTM_GA4_VERIFIED,
    });
    const hasDataLayer = Boolean(win.dataLayer && typeof win.dataLayer.push === "function");

    if (tagConfig.mode === ANALYTICS_MODES.VERIFIED_GTM && tagConfig.loadGtm) {
      if (hasDataLayer) {
        win.dataLayer.push({
          event: eventName,
          ...(options.eventId ? { event_id: options.eventId } : {}),
          ...sanitized,
        });
        channel = "dataLayer";
      }
    } else if (tagConfig.mode === ANALYTICS_MODES.DIRECT_GA4 && tagConfig.loadDirectGa4) {
      if (typeof win.gtag === "function") {
        win.gtag("event", eventName, {
          ...(options.eventId ? { event_id: options.eventId } : {}),
          ...sanitized,
        });
        channel = "gtag";
      }
    }
  } catch {
    // Ignore client script errors
  }

  // Dispatch Meta Pixel custom/standard tracking strictly behind explicit marketing consent.
  if (consent?.marketing && typeof win.fbq === "function") {
    try {
      const fbMethod = eventName === "generate_lead" ? "track" : "trackCustom";
      const fbName = eventName === "generate_lead" ? "Lead" : eventName;
      win.fbq(fbMethod, fbName, sanitized);
    } catch {
      // Ignore pixel errors
    }
  }

  return { dispatched: channel !== "none", channel, params: sanitized };
}

export function trackPageView(pathname, options = {}) {
  const cleanPath = String(pathname || "/").split("?")[0].split("#")[0] || "/";
  return trackEvent(
    "page_view",
    {
      page_path: cleanPath,
    },
    { ...options, eventId: `pv:${cleanPath}:${Math.floor((options.nowMs ?? Date.now()) / 500)}` }
  );
}
