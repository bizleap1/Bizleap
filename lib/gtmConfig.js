/**
 * Authoritative Google Tag Manager & GA4 measurement configuration.
 * Owner-confirmed primary GTM container: GTM-MHXJLHNC (strict allowlist).
 * Approved GA4 measurement ID: G-6Z90883EN6 (strict allowlist).
 *
 * Strictly Mutually Exclusive Modes (NEVER load both simultaneously):
 * - MODE 1 ("DIRECT_GA4"): Active while GTM delivery is unverified or container ID is unset/unapproved.
 *   Loads ONLY direct G-6Z90883EN6 (`gtag/js`). Zero GTM loaders emitted.
 * - MODE 2 ("VERIFIED_GTM"): Active ONLY when NEXT_PUBLIC_GTM_ID === "GTM-MHXJLHNC"
 *   AND NEXT_PUBLIC_GTM_GA4_VERIFIED === "true".
 *   Loads ONLY GTM-MHXJLHNC (`gtm.js`). Direct GA4 `gtag/js` is completely disabled.
 *
 * All unapproved GTM container IDs and unapproved GA4 IDs are strictly rejected.
 */

export const APPROVED_GTM_ID = "GTM-MHXJLHNC";
export const APPROVED_GTM_IDS = new Set([APPROVED_GTM_ID]);
export const LEGACY_DEPRECATED_GTM_ID = "GTM-TD6L89S5";
export const DEPRECATED_GTM_IDS = new Set([LEGACY_DEPRECATED_GTM_ID]);
export const APPROVED_GA4_ID = "G-6Z90883EN6";
export const APPROVED_GA4_IDS = new Set([APPROVED_GA4_ID]);

export const ANALYTICS_MODES = Object.freeze({
  DIRECT_GA4: "DIRECT_GA4",
  VERIFIED_GTM: "VERIFIED_GTM",
});

export function normalizeGtmId(rawValue) {
  const trimmed = String(rawValue || "").trim().toUpperCase();
  if (!trimmed || DEPRECATED_GTM_IDS.has(trimmed)) {
    return "";
  }
  return APPROVED_GTM_IDS.has(trimmed) ? trimmed : "";
}

export function normalizeGa4Id(rawValue) {
  if (rawValue === undefined || rawValue === null || String(rawValue).trim() === "") {
    return APPROVED_GA4_ID;
  }
  const trimmed = String(rawValue).trim().toUpperCase();
  return APPROVED_GA4_IDS.has(trimmed) ? trimmed : "";
}

export function resolveAnalyticsTagConfig(env = process.env) {
  const approvedGtm = normalizeGtmId(env?.NEXT_PUBLIC_GTM_ID || "");
  const gtmGa4Verified =
    String(env?.NEXT_PUBLIC_GTM_GA4_VERIFIED || "").trim().toLowerCase() === "true";
  const approvedGa4 = normalizeGa4Id(env?.NEXT_PUBLIC_GA4_ID);

  // MODE 2 — Verified GTM ONLY (never alongside direct GA4)
  if (approvedGtm === APPROVED_GTM_ID && gtmGa4Verified) {
    return {
      mode: ANALYTICS_MODES.VERIFIED_GTM,
      approvedGtmId: APPROVED_GTM_ID,
      approvedGa4Id: APPROVED_GA4_ID,
      activeGtmId: APPROVED_GTM_ID,
      activeGa4Id: "",
      loadGtm: true,
      loadDirectGa4: false,
      gtmGa4Verified: true,
    };
  }

  // MODE 1 — Direct GA4 Fallback ONLY (while GTM is unverified or container is missing/unapproved)
  return {
    mode: ANALYTICS_MODES.DIRECT_GA4,
    approvedGtmId: APPROVED_GTM_ID,
    approvedGa4Id: APPROVED_GA4_ID,
    activeGtmId: "",
    activeGa4Id: approvedGa4,
    loadGtm: false,
    loadDirectGa4: Boolean(approvedGa4),
    gtmGa4Verified: false,
  };
}
