/**
 * Centralized Phase 6 Lead Intake, Validation, Deduplication & Notification Engine.
 * Supports: 'project_enquiry', 'career_application', and 'seo_audit_enquiry'.
 *
 * Durability Policy:
 * - Never treats FormSubmit email delivery or ephemeral local disk files (/tmp) as durable storage.
 * - Requires confirmed persistence from Supabase (server-only SUPABASE_SERVICE_ROLE_KEY) or configured LEADS_WEBHOOK_URL.
 * - Test harnesses may inject `storageAdapter` in memory; unconfigured production calls never fake `leadSaved: true`.
 */
import crypto from "node:crypto";
import { saveLeadToSupabase } from "../seoAudit/supabase.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

const globalDedupStore =
  globalThis.__bizleapLeadDedupStore ||
  (globalThis.__bizleapLeadDedupStore = new Map());

const REQUEST_TTL_MS = 30 * 60 * 1000;
const FINGERPRINT_TTL_MS = 10 * 60 * 1000;

export const ALLOWED_INQUIRY_TYPES = new Set([
  "project_enquiry",
  "career_application",
  "seo_audit_enquiry",
]);

export function sanitizePhoneForInquiry(rawPhone, inquiryType) {
  if (typeof rawPhone !== "string") return { valid: false, formatted: "" };
  const stripped = rawPhone.replace(/[\s\-().]/g, "");

  if (inquiryType === "seo_audit_enquiry") {
    let digits = stripped;
    if (digits.startsWith("+91")) digits = digits.slice(3);
    else if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
    else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
    return {
      valid: INDIAN_MOBILE_REGEX.test(digits),
      formatted: INDIAN_MOBILE_REGEX.test(digits) ? `+91 ${digits}` : "",
      digits10: digits,
    };
  }

  const normalized = stripped.startsWith("+") ? stripped.slice(1) : stripped;
  const isDigitsOk = /^\d{7,15}$/.test(normalized);
  return {
    valid: isDigitsOk,
    formatted: isDigitsOk ? (stripped.startsWith("+") ? stripped : `+${normalized}`) : "",
    digits10: normalized.slice(-10),
  };
}

export function normalizeSafeOptionalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const withProto = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProto);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function validateLeadPayload(rawBody = {}) {
  const inquiryType =
    rawBody.inquiryType === "career"
      ? "career_application"
      : rawBody.inquiryType === "project"
      ? "project_enquiry"
      : String(rawBody.inquiryType || "");

  if (!ALLOWED_INQUIRY_TYPES.has(inquiryType)) {
    return { error: "Unsupported inquiry type." };
  }

  const combinedName =
    typeof rawBody.name === "string" && rawBody.name.trim()
      ? rawBody.name.trim()
      : [rawBody.firstName, rawBody.lastName]
          .filter((x) => typeof x === "string" && x.trim())
          .join(" ")
          .trim() ||
        (typeof rawBody.fullName === "string" ? rawBody.fullName.trim() : "");

  if (!combinedName || combinedName.length < 2 || combinedName.length > 120) {
    return { error: "Please enter your full name." };
  }

  const email = typeof rawBody.email === "string" ? rawBody.email.trim().toLowerCase() : "";
  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: "Please enter a valid email address." };
  }

  const phoneCheck = sanitizePhoneForInquiry(rawBody.phone, inquiryType);
  if (!phoneCheck.valid) {
    return {
      error:
        inquiryType === "seo_audit_enquiry"
          ? "Please enter a valid 10-digit Indian mobile number."
          : "Please enter a valid phone number (7–15 digits).",
    };
  }

  if (rawBody.consent !== true) {
    return { error: "Please confirm permission to be contacted regarding your inquiry." };
  }

  const message =
    typeof rawBody.message === "string"
      ? rawBody.message.trim()
      : typeof rawBody.coverLetter === "string"
      ? rawBody.coverLetter.trim()
      : "";

  if (inquiryType !== "seo_audit_enquiry" && (message.length < 5 || message.length > 4000)) {
    return {
      error:
        inquiryType === "career_application"
          ? "Please provide a brief cover note (5–4000 characters)."
          : "Please describe your project requirements (5–4000 characters).",
    };
  }

  const roleApplied =
    inquiryType === "career_application" && typeof rawBody.role === "string"
      ? rawBody.role.trim()
      : "";

  if (inquiryType === "career_application" && (roleApplied.length < 2 || roleApplied.length > 120)) {
    return { error: "Please specify the role you are applying for." };
  }

  const portfolioUrl =
    inquiryType === "career_application"
      ? normalizeSafeOptionalUrl(rawBody.portfolio)
      : "";

  if (portfolioUrl === null) {
    return { error: "Portfolio URL must be a valid http:// or https:// web address." };
  }

  const branchSelected =
    ["nagpur", "pune", "mumbai"].includes(rawBody.branchSelected)
      ? rawBody.branchSelected
      : "nagpur";

  const requestIdRaw =
    typeof rawBody.requestId === "string" ? rawBody.requestId.trim().slice(0, 64) : "";
  const requestId =
    /^[a-zA-Z0-9_-]{8,64}$/.test(requestIdRaw)
      ? requestIdRaw
      : crypto.randomUUID();

  return {
    lead: {
      requestId,
      inquiryType,
      name: combinedName,
      email,
      phone: phoneCheck.formatted,
      phoneDigits10: phoneCheck.digits10,
      branchSelected,
      sourcePage:
        typeof rawBody.sourcePage === "string" && rawBody.sourcePage.startsWith("/")
          ? rawBody.sourcePage.slice(0, 120)
          : inquiryType === "seo_audit_enquiry"
          ? "/free-seo-audit"
          : "/contact",
      website: typeof rawBody.website === "string" ? rawBody.website.trim().slice(0, 300) : "",
      seoScore: typeof rawBody.seoScore === "number" ? rawBody.seoScore : null,
      perfScore: typeof rawBody.perfScore === "number" ? rawBody.perfScore : null,
      roleApplied,
      portfolioUrl: portfolioUrl || "",
      message,
      status: typeof rawBody.status === "string" ? rawBody.status.slice(0, 64) : "Completed",
    },
  };
}

function pruneDedupCache(now) {
  if (globalDedupStore.size <= 500) return;
  for (const [key, entry] of globalDedupStore.entries()) {
    if (!entry || entry.expiresAt <= now) {
      globalDedupStore.delete(key);
    }
  }
}

export function clearLeadDedupCacheForTests() {
  globalDedupStore.clear();
}

async function persistToWebhook(lead) {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  const webhookSecret = process.env.LEADS_WEBHOOK_SECRET;
  if (!webhookUrl) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: webhookSecret || "",
        requestId: lead.requestId,
        inquiryType: lead.inquiryType,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        branchSelected: lead.branchSelected,
        website: lead.website || undefined,
        seoScore: lead.seoScore,
        perfScore: lead.perfScore,
        roleApplied: lead.roleApplied || undefined,
        portfolioUrl: lead.portfolioUrl || undefined,
        message: lead.message || undefined,
        submittedAt: new Date().toISOString(),
      }),
      redirect: "follow",
      signal: controller.signal,
    });
    return res.ok;
  } catch (err) {
    console.error("[LeadIntake] Webhook persistence failed:", err?.message || err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function persistToUnifiedSupabaseTable(lead) {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !serviceKey) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${url}/rest/v1/bizleap_leads`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({
        request_id: lead.requestId,
        inquiry_type: lead.inquiryType,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        branch_selected: lead.branchSelected,
        source_page: lead.sourcePage,
        website_audited: lead.website || null,
        seo_score: typeof lead.seoScore === "number" ? `${lead.seoScore}/100` : null,
        perf_score: typeof lead.perfScore === "number" ? `${lead.perfScore}/100` : null,
        role_applied: lead.roleApplied || null,
        portfolio_url: lead.portfolioUrl || null,
        message: lead.message || null,
        status: lead.status,
        consent_granted: true,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(`[LeadIntake] Unified Supabase HTTP ${res.status}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[LeadIntake] Unified Supabase error:", err?.message || err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function sendSingleEmailNotification(lead) {
  const subjectPrefix =
    lead.inquiryType === "career_application"
      ? "New Career Application"
      : lead.inquiryType === "seo_audit_enquiry"
      ? "New Free SEO Audit Lead"
      : "New Project Inquiry";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const payload = {
      _subject: `${subjectPrefix} (${lead.branchSelected.toUpperCase()})`,
      _captcha: "false",
      _template: "table",
      _replyto: lead.email,
      "Reference ID": lead.requestId,
      "Inquiry Type": lead.inquiryType,
      "Branch": lead.branchSelected,
      "Name": lead.name,
      "Email": lead.email,
      "Phone": lead.phone,
      ...(lead.website ? { "Website Audited": lead.website } : {}),
      ...(typeof lead.seoScore === "number" ? { "SEO Score": `${lead.seoScore}/100` } : {}),
      ...(typeof lead.perfScore === "number" ? { "Performance Score": `${lead.perfScore}/100` } : {}),
      ...(lead.roleApplied ? { "Applying For": lead.roleApplied } : {}),
      ...(lead.portfolioUrl ? { "Portfolio URL": lead.portfolioUrl } : {}),
      ...(lead.message ? { "Message / Cover Note": lead.message } : {}),
      "Status": lead.status,
    };

    const res = await fetch("https://formsubmit.co/ajax/bizleapinc@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://www.bizleap.in",
        Referer: `https://www.bizleap.in${lead.sourcePage}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch (err) {
    console.error("[LeadIntake] Email notification error:", err?.message || err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Validates, deduplicates, persists to durable storage, and fires at most ONE notification.
 */
export async function processLeadIntake(rawBody, options = {}) {
  const validation = validateLeadPayload(rawBody);
  if (validation.error) {
    return {
      ok: false,
      statusCode: 400,
      leadSaved: false,
      notificationSent: false,
      code: "VALIDATION_ERROR",
      error: validation.error,
    };
  }

  const { lead } = validation;
  const now = typeof options.nowMs === "number" ? options.nowMs : Date.now();
  pruneDedupCache(now);

  const reqKey = `req:${lead.requestId}`;
  const fpKey = `fp:${lead.inquiryType}:${lead.email}:${lead.phoneDigits10}:${lead.website || lead.roleApplied || ""}`;
  const existing = globalDedupStore.get(reqKey) || globalDedupStore.get(fpKey);

  if (existing && existing.expiresAt > now) {
    return {
      ok: existing.leadSaved,
      statusCode: existing.leadSaved ? 200 : 503,
      leadSaved: existing.leadSaved,
      notificationSent: false,
      idempotentDuplicate: true,
      inquiryType: lead.inquiryType,
      referenceId: existing.referenceId,
    };
  }

  let persisted = false;
  if (typeof options.storageAdapter === "function") {
    persisted = Boolean(await options.storageAdapter(lead));
  } else {
    const unifiedPromise = persistToUnifiedSupabaseTable(lead);
    const legacyAuditPromise =
      lead.inquiryType === "seo_audit_enquiry"
        ? saveLeadToSupabase({
            name: lead.name,
            email: lead.email,
            phone: lead.phoneDigits10,
            website: lead.website,
            seoScore: lead.seoScore,
            perfScore: lead.perfScore,
            status: lead.status,
          })
        : Promise.resolve(false);
    const webhookPromise = persistToWebhook(lead);

    const [unifiedOk, legacyAuditOk, webhookOk] = await Promise.all([
      unifiedPromise.catch(() => false),
      legacyAuditPromise.catch(() => false),
      webhookPromise.catch(() => false),
    ]);
    persisted = Boolean(unifiedOk || legacyAuditOk || webhookOk);
  }

  if (!persisted) {
    return {
      ok: false,
      statusCode: 503,
      leadSaved: false,
      notificationSent: false,
      idempotentDuplicate: false,
      inquiryType: lead.inquiryType,
      referenceId: lead.requestId,
      code: "STORAGE_UNAVAILABLE",
      error:
        "Lead storage backend is not configured or unavailable. Please contact +91 93071 98119 or WhatsApp +91 93071 98119 directly.",
    };
  }

  let notificationSent = false;
  if (typeof options.notifier === "function") {
    notificationSent = Boolean(await options.notifier(lead));
  } else if (!options.disableEmail) {
    notificationSent = await sendSingleEmailNotification(lead);
  }

  const record = {
    leadSaved: true,
    referenceId: lead.requestId,
    expiresAt: now + REQUEST_TTL_MS,
  };
  globalDedupStore.set(reqKey, record);
  globalDedupStore.set(fpKey, { ...record, expiresAt: now + FINGERPRINT_TTL_MS });

  // PII-free audit log line
  console.log(`[LeadIntake] Accepted inquiryType=${lead.inquiryType} ref=${lead.requestId}`);

  return {
    ok: true,
    statusCode: 201,
    leadSaved: true,
    notificationSent,
    idempotentDuplicate: false,
    inquiryType: lead.inquiryType,
    referenceId: lead.requestId,
  };
}
