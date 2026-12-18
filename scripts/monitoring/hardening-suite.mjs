/**
 * Phase 8 Local Hardening & Mocked Integration Verification Suite.
 * Tests XSS defense, URL scheme checks, consent denial, analytics deduplication,
 * career vs lead separation, and mocked lead deduplication / failure states WITHOUT external calls.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Load modular pure ES/CJS compatible logic dynamically cleanly
const { parseSafeMessageLines, isSafeHttpUrl } = await import("../../lib/chatbot/safeMessage.js");
const { sanitizeAnalyticsParams, trackEvent, trackPageView, resetAnalyticsDedupeForTests } = await import("../../lib/analytics.js");
const { normalizeUrlInput } = await import("../../lib/seoAudit/security.js");
const { processLeadIntake, clearLeadDedupCacheForTests } = await import("../../lib/leads/leadStore.js");
const {
  CONSENT_STORAGE_KEY,
  getConsentState,
  getConsentServerSnapshot,
  saveConsentPreferences,
} = await import("../../lib/consent.js");
const {
  ANALYTICS_MODES,
  APPROVED_GTM_ID,
  APPROVED_GA4_ID,
  LEGACY_DEPRECATED_GTM_ID,
  resolveAnalyticsTagConfig,
} = await import("../../lib/gtmConfig.js");
const {
  WHATSAPP_BASE_URL,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
  getWhatsAppContextForPath,
  trackWhatsAppClick,
} = await import("../../lib/whatsapp.js");

const testReport = { passed: 0, checks: [] };
function verify(name, fn) {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      testReport.passed += 1;
      testReport.checks.push({ name, status: "PASS" });
    });
}

// 1. Chatbot XSS & URL Scheme Tests (OWASP checks)
await verify("chatbot_blocks_html_script_injection", () => {
  const payload = 'Hello <script>alert(1)</script> and <img src=x onerror="alert(2)"> **safe bold**';
  const lines = parseSafeMessageLines(payload);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].some((s) => s.type === "link"), false);
  assert.equal(lines[0].some((s) => s.type === "bold" && s.content === "safe bold"), true);
  assert.equal(lines[0].some((s) => s.type === "text" && s.content.includes("<script>")), true);
});

await verify("chatbot_blocks_unsafe_url_schemes", () => {
  assert.equal(isSafeHttpUrl("javascript:alert(1)"), false);
  assert.equal(isSafeHttpUrl("data:text/html,<script>1</script>"), false);
  assert.equal(isSafeHttpUrl("vbscript:msgbox(1)"), false);
  assert.equal(isSafeHttpUrl("https://www.bizleap.in/contact"), true);

  const mdUnsafe = parseSafeMessageLines("[Click](javascript:alert(1)) or [Valid](https://www.bizleap.in/work)");
  const allSegs = mdUnsafe.flat();
  assert.equal(allSegs.filter((s) => s.type === "link").length, 1);
  assert.equal(allSegs.find((s) => s.type === "link")?.href, "https://www.bizleap.in/work");
});

await verify("chatbot_handles_malformed_markup_safely", () => {
  const lines = parseSafeMessageLines("Line1 [broken link(https://x\nLine2 **unclosed");
  assert.equal(lines.length, 2);
  assert.equal(lines.flat().some((s) => s.type === "link"), false);
});

// 2. Analytics Consent & Single-Channel Deduplication Tests
await verify("analytics_blocks_events_when_consent_denied", () => {
  resetAnalyticsDedupeForTests();
  const calls = [];
  const fakeWin = {
    gtag: (...a) => calls.push(["gtag", ...a]),
    dataLayer: { push: (x) => calls.push(["dataLayer", x]) },
    fbq: (...a) => calls.push(["fbq", ...a]),
  };
  const r = trackEvent("generate_lead", { inquiry_type: "project_enquiry" }, {
    windowObj: fakeWin,
    consentState: { decided: true, analytics: false, marketing: false },
  });
  assert.equal(r.dispatched, false);
  assert.equal(r.reason, "ANALYTICS_CONSENT_DENIED");
  assert.equal(calls.length, 0);
});

await verify("analytics_single_dispatch_strips_pii_and_respects_marketing_flag", () => {
  resetAnalyticsDedupeForTests();
  const dlCalls = [];
  const gtagCalls = [];
  const fbqCalls = [];
  const fakeWin = {
    gtag: (...a) => gtagCalls.push(a),
    dataLayer: { push: (x) => dlCalls.push(x) },
    fbq: (...a) => fbqCalls.push(a),
  };

  const res1 = trackEvent(
    "generate_lead",
    {
      inquiry_type: "project_enquiry",
      email: "private@example.com",
      phone: "9876543210",
      website: "https://client-site.example",
      branch_selected: "nagpur",
    },
    {
      windowObj: fakeWin,
      gtmId: APPROVED_GTM_ID,
      gtmVerified: true,
      eventId: "req_123",
      nowMs: 1000,
      consentState: { decided: true, analytics: true, marketing: false },
    }
  );
  assert.equal(res1.dispatched, true);
  assert.equal(res1.channel, "dataLayer");
  assert.equal(dlCalls.length, 1);
  assert.equal(gtagCalls.length, 0); // NEVER fires both!
  assert.equal(fbqCalls.length, 0); // Marketing denied!
  assert.equal("email" in res1.params, false);
  assert.equal("phone" in res1.params, false);
  assert.equal("website" in res1.params, false);

  // Immediate duplicate within 1000ms suppressed cleanly
  const dup = trackEvent("generate_lead", { inquiry_type: "project_enquiry" }, {
    windowObj: fakeWin,
    gtmId: APPROVED_GTM_ID,
    gtmVerified: true,
    eventId: "req_123",
    nowMs: 1200,
    consentState: { decided: true, analytics: true, marketing: false },
  });
  assert.equal(dup.dispatched, false);
  assert.equal(dup.reason, "DUPLICATE_SUPPRESSED");

  // Career separation test in MODE 1 (DIRECT_GA4) with marketing enabled
  const career = trackEvent(
    "career_application_submitted",
    { inquiry_type: "career_application", branch_selected: "pune" },
    {
      windowObj: fakeWin,
      gtmId: "",
      gtmVerified: false,
      eventId: "req_career_1",
      nowMs: 2500,
      consentState: { decided: true, analytics: true, marketing: true },
    }
  );
  assert.equal(career.channel, "gtag");
  assert.equal(gtagCalls.length, 1);
  assert.equal(fbqCalls[0][1], "career_application_submitted");
});

await verify("spa_pageview_strips_query_strings", () => {
  resetAnalyticsDedupeForTests();
  const dlCalls = [];
  const res = trackPageView("/blogs/test?utm_email=leak@example.com#top", {
    windowObj: { dataLayer: { push: (x) => dlCalls.push(x) } },
    gtmId: APPROVED_GTM_ID,
    gtmVerified: true,
    nowMs: 5000,
    consentState: { decided: true, analytics: true, marketing: false },
  });
  assert.equal(res.params.page_path, "/blogs/test");
});

// 3. Centralized Phase 6 Mocked Lead Storage & Duplicate Email Tests
await verify("lead_store_rejects_unconfigured_storage_truthfully", async () => {
  clearLeadDedupCacheForTests();
  const origSupUrl = process.env.SUPABASE_URL;
  const origSupKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const origPubUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const origHook = process.env.LEADS_WEBHOOK_URL;
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.LEADS_WEBHOOK_URL;

  try {
    const failRes = await processLeadIntake({
      requestId: "req_fail_check_1",
      inquiryType: "project_enquiry",
      firstName: "Synthetic",
      lastName: "Tester",
      email: "synthetic@example.com",
      phone: "9876543210",
      message: "Need SEO audit help for site",
      consent: true,
    });
    assert.equal(failRes.ok, false);
    assert.equal(failRes.statusCode, 503);
    assert.equal(failRes.leadSaved, false);
    assert.equal(failRes.notificationSent, false);
  } finally {
    if (origSupUrl) process.env.SUPABASE_URL = origSupUrl;
    if (origSupKey) process.env.SUPABASE_SERVICE_ROLE_KEY = origSupKey;
    if (origPubUrl) process.env.NEXT_PUBLIC_SUPABASE_URL = origPubUrl;
    if (origHook) process.env.LEADS_WEBHOOK_URL = origHook;
  }
});

await verify("lead_store_mocked_dedup_prevents_duplicate_rows_and_emails", async () => {
  clearLeadDedupCacheForTests();
  let dbInserts = 0;
  let emailDispatches = 0;

  const mockAdapter = async () => {
    dbInserts += 1;
    return true;
  };
  const mockNotifier = async () => {
    emailDispatches += 1;
    return true;
  };

  const payload = {
    requestId: "req_mock_dup_1",
    inquiryType: "seo_audit_enquiry",
    name: "Synthetic Business",
    email: "biz@example.com",
    phone: "9876543210",
    website: "https://example.com",
    consent: true,
  };

  const first = await processLeadIntake(payload, { storageAdapter: mockAdapter, notifier: mockNotifier, nowMs: 10000 });
  assert.equal(first.ok, true);
  assert.equal(first.leadSaved, true);
  assert.equal(first.notificationSent, true);
  assert.equal(first.idempotentDuplicate, false);

  // Double-click / retry with exact same requestId OR rapid retry with new requestId
  const retrySameId = await processLeadIntake(payload, { storageAdapter: mockAdapter, notifier: mockNotifier, nowMs: 12000 });
  const retrySameFingerprint = await processLeadIntake(
    { ...payload, requestId: "req_mock_dup_2" },
    { storageAdapter: mockAdapter, notifier: mockNotifier, nowMs: 15000 }
  );

  assert.equal(retrySameId.idempotentDuplicate, true);
  assert.equal(retrySameId.notificationSent, false);
  assert.equal(retrySameFingerprint.idempotentDuplicate, true);
  assert.equal(retrySameFingerprint.notificationSent, false);
  assert.equal(dbInserts, 1);
  assert.equal(emailDispatches, 1);
});

await verify("lead_store_validates_career_vs_project_separation_and_ssrf", async () => {
  clearLeadDedupCacheForTests();
  let storedType = null;
  const okCareer = await processLeadIntake(
    {
      requestId: "req_career_valid_1",
      inquiryType: "career",
      fullName: "Synthetic Applicant",
      email: "applicant@example.com",
      phone: "9876543210",
      role: "Frontend Engineer",
      portfolio: "https://example.com/portfolio",
      coverLetter: "Looking forward to joining the team.",
      consent: true,
    },
    {
      storageAdapter: async (lead) => {
        storedType = lead.inquiryType;
        return true;
      },
      notifier: async () => true,
    }
  );
  assert.equal(okCareer.ok, true);
  assert.equal(storedType, "career_application");

  const badPortfolio = await processLeadIntake({
    requestId: "req_career_bad_url",
    inquiryType: "career",
    fullName: "Synthetic Applicant",
    email: "applicant@example.com",
    phone: "9876543210",
    role: "Engineer",
    portfolio: "javascript:alert(1)",
    coverLetter: "Testing scheme rejection cleanly.",
    consent: true,
  });
  assert.equal(badPortfolio.ok, false);
  assert.equal(badPortfolio.statusCode, 400);

  assert.throws(() => normalizeUrlInput("http://127.0.0.1/admin"));
  assert.throws(() => normalizeUrlInput("http://169.254.169.254/latest/meta-data/"));
});

await verify("sanitize_params_and_download_leads_static_guards", () => {
  const cleaned = sanitizeAnalyticsParams({
    inquiry_type: "project_enquiry",
    message: "secret message",
    firstName: "Secret",
    lastName: "Name",
    coverLetter: "Secret letter",
  });
  assert.deepEqual(cleaned, { inquiry_type: "project_enquiry" });

  const dlCode = fs.readFileSync(path.join(process.cwd(), "pages/api/download-leads.js"), "utf8");
  assert.equal(dlCode.includes("timingSafeEqual"), true);
  assert.equal(dlCode.includes("expected.length < 32"), true);
  assert.equal(dlCode.includes("escapeHtml"), true);
});

await verify("consent_state_referential_stability_prevents_react_185", () => {
  const prevWindow = globalThis.window;
  const store = new Map();
  globalThis.window = {
    dataLayer: [],
    gtag: (...args) => globalThis.window.dataLayer.push(args),
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  };

  try {
    const d1 = getConsentState();
    const d2 = getConsentState();
    assert.equal(Object.is(d1, d2), true);
    assert.equal(d1.decided, false);

    store.set(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        decided: true,
        analytics: true,
        marketing: false,
        updatedAt: "2026-12-18T12:00:00.000Z",
      })
    );
    const r1 = getConsentState();
    const r2 = getConsentState();
    assert.equal(Object.is(r1, r2), true);
    assert.equal(r1.decided, true);
    assert.equal(r1.analytics, true);

    const saved = saveConsentPreferences({ analytics: true, marketing: true });
    assert.equal(Object.is(getConsentState(), saved), true);
    assert.equal(getConsentState().marketing, true);

    store.delete(CONSENT_STORAGE_KEY);
    const cleared = getConsentState();
    assert.equal(Object.is(cleared, getConsentServerSnapshot()), true);
  } finally {
    if (prevWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = prevWindow;
    }
  }
});

await verify("chatbot_and_document_security_guards", () => {
  const chatbotSrc = fs.readFileSync(path.join(process.cwd(), "components/BizleapChatbot.js"), "utf8");
  assert.equal(chatbotSrc.includes("dangerouslySetInnerHTML"), false);
  assert.equal(chatbotSrc.includes("parseSafeMessageLines"), true);

  const docSrc = fs.readFileSync(path.join(process.cwd(), "pages/_document.js"), "utf8");
  assert.equal(docSrc.includes("consent', 'default'") || docSrc.includes("consent\", \"default\""), true);
  assert.equal(docSrc.includes("GTM-TD6L89S5"), false);
  assert.equal(docSrc.includes("yk98z3u3o4"), false);
});

await verify("gtm_configuration_migration_and_safeguards", () => {
  // MODE 1: Default unconfigured -> ONLY Direct GA4 (G-6Z90883EN6), ZERO GTM
  const unconfigured = resolveAnalyticsTagConfig({});
  assert.equal(unconfigured.mode, ANALYTICS_MODES.DIRECT_GA4);
  assert.equal(unconfigured.approvedGtmId, APPROVED_GTM_ID);
  assert.equal(unconfigured.activeGtmId, "");
  assert.equal(unconfigured.activeGa4Id, APPROVED_GA4_ID);
  assert.equal(unconfigured.loadGtm, false);
  assert.equal(unconfigured.loadDirectGa4, true);

  // Reject deprecated GTM-TD6L89S5 AND all unapproved GTM IDs (even if verified flag is true)
  for (const unapprovedId of [LEGACY_DEPRECATED_GTM_ID, "GTM-TEST01", "GTM-ROGUE99", "invalid"]) {
    const attempt = resolveAnalyticsTagConfig({
      NEXT_PUBLIC_GTM_ID: unapprovedId,
      NEXT_PUBLIC_GTM_GA4_VERIFIED: "true",
    });
    assert.equal(attempt.mode, ANALYTICS_MODES.DIRECT_GA4);
    assert.equal(attempt.activeGtmId, "");
    assert.equal(attempt.loadGtm, false);
    assert.equal(attempt.loadDirectGa4, true);
  }

  // Unverified GTM-MHXJLHNC MUST stay in MODE 1 (NEVER load both GTM & Direct GA4 together)
  const unverifiedApproved = resolveAnalyticsTagConfig({
    NEXT_PUBLIC_GTM_ID: APPROVED_GTM_ID,
    NEXT_PUBLIC_GTM_GA4_VERIFIED: "false",
  });
  assert.equal(unverifiedApproved.mode, ANALYTICS_MODES.DIRECT_GA4);
  assert.equal(unverifiedApproved.activeGtmId, "");
  assert.equal(unverifiedApproved.loadGtm, false);
  assert.equal(unverifiedApproved.loadDirectGa4, true);

  // Reject unapproved GA4 ID override
  const rogueGa4 = resolveAnalyticsTagConfig({ NEXT_PUBLIC_GA4_ID: "G-ROGUE99999" });
  assert.equal(rogueGa4.activeGa4Id, "");
  assert.equal(rogueGa4.loadDirectGa4, false);

  // MODE 2: Exact GTM-MHXJLHNC + NEXT_PUBLIC_GTM_GA4_VERIFIED=true -> ONLY Verified GTM, Direct GA4 OFF
  const verifiedNewGtm = resolveAnalyticsTagConfig({
    NEXT_PUBLIC_GTM_ID: APPROVED_GTM_ID,
    NEXT_PUBLIC_GTM_GA4_VERIFIED: "true",
  });
  assert.equal(verifiedNewGtm.mode, ANALYTICS_MODES.VERIFIED_GTM);
  assert.equal(verifiedNewGtm.activeGtmId, APPROVED_GTM_ID);
  assert.equal(verifiedNewGtm.activeGa4Id, "");
  assert.equal(verifiedNewGtm.loadGtm, true);
  assert.equal(verifiedNewGtm.loadDirectGa4, false);
  assert.equal(verifiedNewGtm.loadGtm && verifiedNewGtm.loadDirectGa4, false);
});

await verify("whatsapp_centralization_and_zero_stale_destinations", () => {
  assert.equal(WHATSAPP_BASE_URL, "https://wa.me/919307198119");
  assert.equal(
    buildWhatsAppUrl("digital_marketing"),
    "https://wa.me/919307198119?text=" + encodeURIComponent(WHATSAPP_MESSAGES.digital_marketing)
  );
  assert.equal(
    buildWhatsAppUrl("seo"),
    "https://wa.me/919307198119?text=" + encodeURIComponent(WHATSAPP_MESSAGES.seo)
  );
  assert.equal(
    buildWhatsAppUrl("pune"),
    "https://wa.me/919307198119?text=" + encodeURIComponent(WHATSAPP_MESSAGES.pune)
  );

  const puneCtx = getWhatsAppContextForPath("/digital-marketing-agency-in-pune");
  assert.equal(puneCtx.service, "pune");
  assert.equal(puneCtx.branch, "pune");

  const metaCtx = getWhatsAppContextForPath("/meta-ads-agency-in-nagpur");
  assert.equal(metaCtx.service, "meta_ads");
  assert.equal(metaCtx.branch, "nagpur");

  const caseCtx = getWhatsAppContextForPath("/case-studies/toni-and-guy-salon-meta-ads");
  assert.equal(caseCtx.service, "case_studies");
  assert.equal(caseCtx.branch, undefined);

  const auditCtx = getWhatsAppContextForPath("/free-seo-audit");
  assert.equal(auditCtx.service, "free_seo_audit");

  const dirsToScan = ["pages", "components", "lib", "data"];
  const offenders = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(js|jsx|mjs|ts|tsx)$/i.test(entry.name)) {
        const txt = fs.readFileSync(full, "utf8");
        if (txt.includes("8128121004") || txt.includes("wa.me/917097095152")) {
          offenders.push(full);
        }
      }
    }
  };
  dirsToScan.forEach(walk);
  assert.deepEqual(offenders, []);
});

await verify("whatsapp_click_tracking_never_fires_generate_lead_and_sanitizes_utm", () => {
  resetAnalyticsDedupeForTests();
  const prevWindow = globalThis.window;
  const gtagPushed = [];
  const dataLayerPushed = [];
  const sess = new Map();
  globalThis.window = {
    location: { search: "?utm_source=google_ads&utm_medium=cpc&utm_campaign=nagpur_seo&email=leak@test.com" },
    sessionStorage: {
      getItem: (k) => (sess.has(k) ? sess.get(k) : null),
      setItem: (k, v) => sess.set(k, String(v)),
    },
    localStorage: {
      getItem: () => JSON.stringify({ decided: true, analytics: true, marketing: false }),
    },
    gtag: (...args) => gtagPushed.push(args),
    dataLayer: { push: (e) => dataLayerPushed.push(e) },
  };
  try {
    // MODE 1 (DIRECT_GA4) dispatch via gtag only
    const res = trackWhatsAppClick({
      page_path: "/meta-ads-agency-in-nagpur",
      service: "meta_ads",
      cta_location: "hero",
      branch: "nagpur",
    });
    assert.equal(res.dispatched, true);
    assert.equal(res.channel, "gtag");
    assert.equal(gtagPushed.length, 1);
    assert.equal(dataLayerPushed.length, 0);
    assert.equal(gtagPushed[0][0], "event");
    assert.equal(gtagPushed[0][1], "cta_whatsapp_clicked");
    assert.equal(gtagPushed.some((e) => e[1] === "generate_lead"), false);
    assert.equal(gtagPushed[0][2].service, "meta_ads");
    assert.equal(gtagPushed[0][2].cta_location, "hero");
    assert.equal(gtagPushed[0][2].branch, "nagpur");
    assert.equal(gtagPushed[0][2].utm_source, "google_ads");
    assert.equal(gtagPushed[0][2].utm_medium, "cpc");
    assert.equal(gtagPushed[0][2].utm_campaign, "nagpur_seo");
    assert.equal(gtagPushed[0][2].email, undefined);
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
  }
});

console.log(JSON.stringify(testReport, null, 2));
