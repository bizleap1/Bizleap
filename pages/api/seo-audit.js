import { assertPublicUrl } from "../../lib/seoAudit/security";
import { checkRateLimit, getClientIp } from "../../lib/seoAudit/rateLimit";
import { runOnPageAudit } from "../../lib/seoAudit/onPageAnalyzer";
import { runPageSpeedAudit } from "../../lib/seoAudit/lighthouseMapper";
import { recordLeadInExcel } from "../../lib/seoAudit/excelStore";
import { processLeadIntake } from "../../lib/leads/leadStore";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb",
    },
  },
  maxDuration: 60,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

function sanitizeIndianPhone(rawPhone) {
  if (typeof rawPhone !== "string") return "";
  let cleaned = rawPhone.replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("+91")) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.startsWith("91") && cleaned.length === 12) {
    cleaned = cleaned.slice(2);
  } else if (cleaned.startsWith("0") && cleaned.length === 11) {
    cleaned = cleaned.slice(1);
  }
  return cleaned;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  // 1. Validate inputs server-side
  const { url: rawUrl, name: rawName, email: rawEmail, phone: rawPhone, consent, requestId } = req.body || {};

  const name = typeof rawName === "string" ? rawName.trim() : "";
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const phone = sanitizeIndianPhone(rawPhone);

  if (!name || name.length < 2 || name.length > 120) {
    return res.status(400).json({ error: "Please enter your full name." });
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (!INDIAN_MOBILE_REGEX.test(phone)) {
    return res.status(400).json({
      error: "Please enter a valid 10-digit Indian mobile number.",
    });
  }

  // 2. Validate & SSRF-check target URL
  let validatedUrl;
  try {
    validatedUrl = await assertPublicUrl(rawUrl);
  } catch (err) {
    return res.status(400).json({
      error: err?.message || "Please enter a valid public website URL.",
    });
  }

  // 3. Rate limiting: max 5 audits per IP per hour
  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    return res.status(429).json({
      code: "RATE_LIMIT",
      error:
        "You've reached the limit of 5 free SEO audits per hour. Need immediate help? Call our team and we'll run a complete manual audit for you.",
    });
  }

  // 4. Run On-Page HTML audit and PageSpeed audit
  const apiKey = process.env.PAGESPEED_API_KEY;

  let onPageData = null;
  try {
    onPageData = await runOnPageAudit(validatedUrl);
  } catch (err) {
    console.error("[SEO Audit] On-Page analyzer error:", err?.message || err);
  }

  const finalUrl = onPageData?.finalUrl || validatedUrl;

  // Run PageSpeed Insights with graceful on-page synthesis fallback
  let psiData = null;
  try {
    psiData = await runPageSpeedAudit(finalUrl, apiKey, onPageData);
  } catch (err) {
    console.error("[SEO Audit] PageSpeed audit fallback:", err?.message || err);
  }

  // If both failed (e.g. target website is completely unreachable), attempt authoritative persistence cleanly
  if (!psiData && !onPageData) {
    recordLeadInExcel({
      name,
      email,
      phone,
      website: finalUrl,
      seoScore: null,
      perfScore: null,
      status: "Manual Audit Required",
    });

    const manualIntake = await processLeadIntake({
      requestId,
      inquiryType: "seo_audit_enquiry",
      name,
      email,
      phone,
      website: finalUrl,
      seoScore: null,
      perfScore: null,
      consent: consent !== false,
      sourcePage: "/free-seo-audit",
      status: "Manual Audit Required",
    });

    return res.status(502).json({
      code: "AUDIT_FAILED",
      leadSaved: manualIntake.leadSaved,
      notificationSent: manualIntake.notificationSent,
      idempotentDuplicate: manualIntake.idempotentDuplicate || false,
      url: finalUrl,
      error: manualIntake.leadSaved
        ? "We couldn't connect to this website. Our team has received your request and will send you a manual audit shortly."
        : "We couldn't connect to this website and automated lead storage is unavailable. Please call +91 93071 98119 or WhatsApp +91 93071 98119 directly.",
    });
  }

  // Primary headline scores use Mobile (Google mobile-first indexing) with fallback to Desktop
  const headlineScores = {
    seo: psiData.scores.mobile.seo ?? psiData.scores.desktop.seo,
    performance: psiData.scores.mobile.performance ?? psiData.scores.desktop.performance,
    accessibility: psiData.scores.mobile.accessibility ?? psiData.scores.desktop.accessibility,
    bestPractices: psiData.scores.mobile.bestPractices ?? psiData.scores.desktop.bestPractices,
  };

  // Assemble categorized problem lists (NEGATIVES ONLY)
  const onPageGaps = onPageData?.onPageIssues || [];
  const technicalGaps = onPageData?.technicalIssues || [];
  const lighthouseIssues = psiData.failingAudits || [];

  const majorOnPageAndTechCritical = [...technicalGaps, ...onPageGaps].filter(
    (issue) => issue.severity === "critical"
  );
  const lighthouseCritical = lighthouseIssues.filter((issue) => issue.severity === "critical");
  const lighthouseWarnings = lighthouseIssues.filter((issue) => issue.severity === "warning");

  const criticalIssues = [...majorOnPageAndTechCritical, ...lighthouseCritical];
  const warnings = [...lighthouseWarnings];

  // Count unique critical & warning issues across all findings for Executive Summary
  const allUniqueIssues = new Map();
  for (const item of [...criticalIssues, ...warnings, ...onPageGaps, ...technicalGaps]) {
    if (!allUniqueIssues.has(item.id)) {
      allUniqueIssues.set(item.id, item);
    }
  }

  let criticalCount = 0;
  let warningCount = 0;
  for (const item of allUniqueIssues.values()) {
    if (item.severity === "critical") criticalCount += 1;
    else warningCount += 1;
  }

  // Record local spreadsheet backup copy + await centralized durable storage with single deduplicated notification
  recordLeadInExcel({
    name,
    email,
    phone,
    website: finalUrl,
    seoScore: headlineScores.seo,
    perfScore: headlineScores.performance,
    status: "Completed",
  });

  const intakeResult = await processLeadIntake({
    requestId,
    inquiryType: "seo_audit_enquiry",
    name,
    email,
    phone,
    website: finalUrl,
    seoScore: headlineScores.seo,
    perfScore: headlineScores.performance,
    consent: consent !== false,
    sourcePage: "/free-seo-audit",
    status: "Completed",
  });

  return res.status(200).json({
    url: finalUrl,
    preparedFor: name,
    generatedAt: new Date().toISOString(),
    leadSaved: intakeResult.leadSaved,
    notificationSent: intakeResult.notificationSent,
    idempotentDuplicate: intakeResult.idempotentDuplicate || false,
    scores: headlineScores,
    scoresByDevice: psiData.scores,
    summary: {
      criticalCount,
      warningCount,
      totalIssues: criticalCount + warningCount,
    },
    criticalIssues,
    warnings,
    coreWebVitalsProblems: psiData.coreWebVitalsProblems || [],
    onPageGaps,
    technicalGaps,
  });
}
