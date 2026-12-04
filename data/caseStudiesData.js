/**
 * Case Studies Data Registry
 * Entries whose `results` still contain "TODO" are automatically hidden in production
 * (excluded from /case-studies, /case-studies/[slug], and sitemap-0.xml).
 * Replace "TODO" placeholders with verified campaign metrics to publish each entry.
 */

export const CASE_STUDIES_DATA = [
  {
    slug: "britannia",
    client: "Britannia",
    industry: "FMCG & Packaged Foods",
    city: "Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-mumbai",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-in-nagpur",
    ],
    headline: "Digital Brand & Campaign Execution Supporting Britannia",
    summary:
      "TODO: Add verified one-line campaign summary for Britannia across digital creative or regional marketing initiatives.",
    challenge:
      "TODO: Describe the verified business or campaign objective Britannia partnered with Bizleap to solve.",
    whatWeDid: [
      "TODO: Detail verified strategy, creative production, digital activation, or web deliverable 1.",
      "TODO: Detail verified channel execution or asset rollout 2.",
      "TODO: Detail verified coordination, optimization, or tracking deliverable 3.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., reach, engagement lift, or conversions)",
      "TODO: Verified numeric metric 2",
      "TODO: Verified qualitative outcome backed by data",
    ],
    timeline: "TODO: Verify campaign timeline (e.g., 3 months / Q2–Q3)",
    servicesUsed: ["Brand Communication", "Digital Creative", "Campaign Execution"],
    datePublished: "2026-12-04",
  },
  {
    slug: "honda",
    client: "Honda",
    industry: "Automotive & Mobility",
    city: "Nagpur & Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "digital-marketing-agency-in-vidarbha",
      "digital-marketing-agency-in-pune",
    ],
    headline: "Regional & Digital Growth Campaigns Supporting Honda",
    summary:
      "TODO: Add verified one-line summary covering Honda digital lead generation, local visibility, or creative execution.",
    challenge:
      "TODO: Describe the verified market challenge or dealership/model promotion challenge addressed.",
    whatWeDid: [
      "TODO: Detail verified creative, social video, or landing page execution 1.",
      "TODO: Detail verified paid search / Meta Ads or local SEO work 2.",
      "TODO: Detail verified lead-capture or showroom enquiry routing workflow 3.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., qualified test-ride / dealership leads or CPL change)",
      "TODO: Verified numeric metric 2",
      "TODO: Verified campaign outcome",
    ],
    timeline: "TODO: Verify campaign duration",
    servicesUsed: ["Social Media Marketing", "Performance Ads", "Local Lead Generation"],
    datePublished: "2026-12-04",
  },
  {
    slug: "toni-and-guy",
    client: "TONI&GUY",
    industry: "Luxury Salon & Haircare Retail",
    city: "Nagpur, Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "digital-marketing-agency-in-mumbai",
      "digital-marketing-agency-in-pune",
    ],
    headline: "Social Storytelling & Paid Acquisition for TONI&GUY",
    summary:
      "TODO: Add verified one-line summary covering TONI&GUY content production, Instagram reels, and paid campaign results.",
    challenge:
      "TODO: Describe TONI&GUY's verified positioning and appointment/walk-in growth challenge.",
    whatWeDid: [
      "TODO: Detail editorial Instagram & short-form video production deliverables.",
      "TODO: Detail Meta Ads structure and local audience targeting.",
      "TODO: Detail offer framing and consultation/booking conversion workflow.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., ROAS, booking enquiries, or cost per booking)",
      "TODO: Verified numeric metric 2",
      "TODO: Verified brand engagement outcome",
    ],
    timeline: "TODO: Verify campaign duration",
    servicesUsed: ["Instagram Reels & Content", "Meta Ads", "Brand Visuals"],
    datePublished: "2026-12-04",
  },
  {
    slug: "maharashtra-sme-growth",
    client: "TODO: Maharashtra SME Client Name",
    industry: "TODO: Industry (e.g., Manufacturing / Healthcare / D2C / Real Estate)",
    city: "TODO: City in Maharashtra (Pune / Mumbai / Nagpur / Nashik)",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-in-mumbai",
    ],
    headline: "TODO: Integrated Digital Transformation Headline for Maharashtra SME",
    summary:
      "TODO: Add a verified one-line summary of the Maharashtra SME engagement and outcome.",
    challenge:
      "TODO: Explain the SME's starting bottlenecks (website speed, low lead volume, disconnected vendors, etc.).",
    whatWeDid: [
      "TODO: Verified branding / website redesign / Next.js performance build steps.",
      "TODO: Verified technical SEO / Google Business Profile / content architecture work.",
      "TODO: Verified Meta Ads / Google Ads / AI lead workflow implementation.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., % increase in qualified enquiries or ROAS)",
      "TODO: Verified numeric metric 2 (e.g., CPL reduction or organic clicks growth)",
      "TODO: Verified business impact summary",
    ],
    timeline: "TODO: Verify timeline (e.g., 6 months)",
    servicesUsed: ["Web Design", "Technical SEO", "Meta & Google Ads"],
    datePublished: "2026-12-04",
  },
];

export function isCaseStudyPublished(entry) {
  if (!entry) return false;
  if (typeof entry.client === "string" && /TODO/i.test(entry.client)) {
    return false;
  }
  const resultsList = Array.isArray(entry.results)
    ? entry.results
    : entry.results
      ? [entry.results]
      : [];
  if (resultsList.length === 0) return false;
  return !resultsList.some((line) => /TODO/i.test(String(line)));
}

export function getPublishedCaseStudies() {
  return CASE_STUDIES_DATA.filter(isCaseStudyPublished);
}

export function getPublishedCaseStudyBySlug(slug) {
  return getPublishedCaseStudies().find((item) => item.slug === slug) || null;
}
