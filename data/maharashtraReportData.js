/**
 * 2026 Maharashtra Digital Marketing Benchmark Report Data
 *
 * IMPORTANT:
 * While ANY value in this file contains "TODO", the report page
 * (/reports/maharashtra-digital-marketing-report-2026) renders with:
 *   <meta name="robots" content="noindex, nofollow" />
 * and MUST stay listed in next-sitemap.config.js `exclude`.
 * Once all TODO numbers are replaced with verified campaign data,
 * remove '/reports/maharashtra-digital-marketing-report-2026' from `exclude`
 * in next-sitemap.config.js and rebuild.
 */

export const REPORT_2026_DATA = {
  title: "Maharashtra Digital Marketing Benchmark Report 2026",
  subtitle:
    "Original campaign telemetry across leads, acquisition cost, channel mix, and SME digital behavior across Pune, Mumbai, Nagpur, and regional Maharashtra.",
  coverageWindow: "[TODO: e.g., Jan 2025 – Dec 2025 or Q1–Q4 campaign dataset]",
  sampleSize: "[TODO: Total ad spend / campaigns / leads analyzed]",
  keyFindings: [
    {
      headline: "[TODO: Finding 1 headline — e.g., Video vs static Meta Ads CPL variance]",
      metric: "[TODO: X% / ₹X]",
      detail:
        "[TODO: Summarize verified campaign observation across Maharashtra accounts.]",
    },
    {
      headline: "[TODO: Finding 2 headline — e.g., Mobile landing speed impact on lead conversion]",
      metric: "[TODO: X%]",
      detail:
        "[TODO: Summarize verified landing-page conversion or bounce improvement observation.]",
    },
    {
      headline: "[TODO: Finding 3 headline — e.g., Nagpur/Tier-2 vs Mumbai/Pune auction CPM delta]",
      metric: "[TODO: X%]",
      detail:
        "[TODO: Summarize verified regional cost difference from campaign telemetry.]",
    },
    {
      headline: "[TODO: Finding 4 headline — e.g., Google Search + SEO combined conversion contribution]",
      metric: "[TODO: X%]",
      detail:
        "[TODO: Summarize verified organic + paid assisted conversion insight.]",
    },
  ],
  cplByIndustry: [
    {
      industry: "Real Estate & Infrastructure",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X%]",
      notes: "[TODO: Regional variation across Mumbai/Pune vs Nagpur]",
    },
    {
      industry: "Healthcare & Clinics",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X%]",
      notes: "[TODO: Appointment booking / WhatsApp enquiry trend]",
    },
    {
      industry: "Education & EdTech",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X%]",
      notes: "[TODO: Seasonal admissions peak window note]",
    },
    {
      industry: "B2B Manufacturing & Industrial",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X%]",
      notes: "[TODO: RFQ / Search vs LinkedIn lead note]",
    },
    {
      industry: "D2C Fashion, Beauty & Retail",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X% / ROAS benchmark]",
      notes: "[TODO: Reels / catalog retargeting note]",
    },
    {
      industry: "Hospitality & Food Services",
      metaCpl: "[TODO: ₹Min – ₹Max]",
      googleCpl: "[TODO: ₹Min – ₹Max]",
      leadToQualifiedRate: "[TODO: X%]",
      notes: "[TODO: Local discovery / table & event enquiry note]",
    },
  ],
  bestChannels: [
    {
      channel: "Meta Ads (Instagram & Facebook)",
      primaryStrength: "[TODO: Best-fit funnel stage / sectors]",
      avgEngagementOrCtr: "[TODO: X.X% CTR benchmark]",
      cplOrRoasRange: "[TODO: Verified range from campaigns]",
      takeaway: "[TODO: Creative format takeaway — Reels vs carousels vs statics]",
    },
    {
      channel: "Google Search & Local Map Pack",
      primaryStrength: "[TODO: High-intent demand capture]",
      avgEngagementOrCtr: "[TODO: X.X% CTR benchmark]",
      cplOrRoasRange: "[TODO: Verified range from campaigns]",
      takeaway: "[TODO: Commercial keyword & landing-page relevance takeaway]",
    },
    {
      channel: "Technical & Content SEO",
      primaryStrength: "[TODO: Compounding non-paid enquiry share]",
      avgEngagementOrCtr: "[TODO: X% YoY / 6-mo organic lift benchmark]",
      cplOrRoasRange: "[TODO: Blended CAC reduction figure]",
      takeaway: "[TODO: Core Web Vitals & city-hub page takeaway]",
    },
    {
      channel: "LinkedIn Organic & B2B Funnels",
      primaryStrength: "[TODO: SaaS, industrial & enterprise outreach]",
      avgEngagementOrCtr: "[TODO: Verified metric]",
      cplOrRoasRange: "[TODO: Verified metric]",
      takeaway: "[TODO: Founder-led vs company-page content observation]",
    },
  ],
  platformTrends: [
    {
      trend: "WhatsApp-First Lead Flows vs Multi-Field Web Forms",
      observation:
        "[TODO: Add observed conversion rate difference between direct WhatsApp enquiry flows and standard forms across Maharashtra SMEs.]",
    },
    {
      trend: "Short-Form Video Fatigue & Creative Refresh Cadence",
      observation:
        "[TODO: Add average days/weeks before ad creative frequency drops ROAS across Pune/Mumbai vs regional feeds.]",
    },
    {
      trend: "Bilingual (English + Marathi / Hindi) Creative Hooks",
      observation:
        "[TODO: Add verified CTR or cost-per-lead comparison between English-only and regional vernacular creatives.]",
    },
    {
      trend: "AI Chat Qualification & Speed-to-Lead",
      observation:
        "[TODO: Add verified impact of automated first-response workflows on after-hours SME lead capture.]",
    },
  ],
  methodology: {
    summary:
      "[TODO: State exact observation window, total anonymized Maharashtra client accounts sampled, ad spend volume, and attribution definitions (GA4, Meta Ads Manager, Google Ads, CRM verified leads).]",
    bullets: [
      "Dataset Scope: [TODO: Number of anonymized Maharashtra campaigns across Pune, Mumbai, Nagpur, and regional districts]",
      "Tracking Stack: [TODO: GA4 event criteria, UTM standards, and qualified lead verification definitions]",
      "Exclusions: [TODO: State any outliers or branded search campaigns excluded from benchmarks]",
    ],
  },
};

export function hasTodoPlaceholders(value) {
  if (typeof value === "string") {
    return /TODO/i.test(value);
  }
  if (Array.isArray(value)) {
    return value.some(hasTodoPlaceholders);
  }
  if (value && typeof value === "object") {
    return Object.values(value).some(hasTodoPlaceholders);
  }
  return false;
}

export function isReportReady() {
  return !hasTodoPlaceholders(REPORT_2026_DATA);
}
