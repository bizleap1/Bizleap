import { checkRateLimit, getClientIp } from "../../lib/seoAudit/rateLimit";
import { processLeadIntake } from "../../lib/leads/leadStore";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb",
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const rate = checkRateLimit(getClientIp(req));
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    return res.status(429).json({
      ok: false,
      leadSaved: false,
      code: "RATE_LIMIT",
      error: "Too many submissions from your network. Please call +91 93071 98119 or try again later.",
    });
  }

  const result = await processLeadIntake(req.body || {});
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  return res.status(result.statusCode).json({
    ok: result.ok,
    leadSaved: result.leadSaved,
    notificationSent: result.notificationSent,
    idempotentDuplicate: result.idempotentDuplicate || false,
    inquiryType: result.inquiryType,
    referenceId: result.referenceId,
    ...(result.code ? { code: result.code } : {}),
    ...(result.error ? { error: result.error } : {}),
  });
}
