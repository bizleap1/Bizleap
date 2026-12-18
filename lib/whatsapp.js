/**
 * Centralized WhatsApp Business helpers & service-specific prefilled messages.
 * Verified primary WhatsApp Business number: +91 93071 98119 (wa.me/919307198119).
 *
 * Privacy & Tracking Rules:
 * - Never embed user PII, emails, phone numbers, audited URLs, or raw analytics IDs in WhatsApp messages.
 * - Track outbound clicks solely with `cta_whatsapp_clicked`; never fire `generate_lead` on click.
 */
import { trackEvent } from "./analytics.js";

export const WHATSAPP_NUMBER_DISPLAY = "+91 93071 98119";
export const WHATSAPP_NUMBER_DIGITS = "919307198119";
export const WHATSAPP_BASE_URL = "https://wa.me/919307198119";

export const WHATSAPP_MESSAGES = Object.freeze({
  digital_marketing:
    "Hi Bizleap, I am interested in your digital marketing services. I would like to discuss my business requirements.",
  seo:
    "Hi Bizleap, I am looking for SEO services for my business. Can we discuss how to improve my website's search visibility?",
  meta_ads:
    "Hi Bizleap, I am interested in Meta Ads and lead generation services for my business. Please share more information.",
  social_media:
    "Hi Bizleap, I would like to discuss social media marketing and content strategy for my business.",
  web_development:
    "Hi Bizleap, I am interested in website development services. I would like to discuss my project.",
  branding:
    "Hi Bizleap, I am looking for branding and creative services for my business.",
  free_seo_audit:
    "Hi Bizleap, I would like to discuss SEO opportunities for my website and understand the next steps.",
  case_studies:
    "Hi Bizleap, I have reviewed your case studies and would like to discuss a similar marketing solution for my business.",
  pune:
    "Hi Bizleap, I am looking for digital marketing services for my business in Pune.",
  ai_services:
    "Hi Bizleap, I am interested in AI automation and chatbot services for my business. I would like to discuss my requirements.",
  ppc:
    "Hi Bizleap, I am interested in Google Ads and performance marketing services for my business. Please share more information.",
  nagpur:
    "Hi Bizleap, I am looking for digital marketing services for my business in Nagpur. I would like to discuss my requirements.",
  vidarbha:
    "Hi Bizleap, I am looking for digital marketing services for my business in Vidarbha. I would like to discuss my requirements.",
  maharashtra:
    "Hi Bizleap, I am looking for digital marketing services for my business in Maharashtra. I would like to discuss my requirements.",
  mumbai:
    "Hi Bizleap, I am interested in your digital marketing services for my business in Mumbai. I would like to discuss my requirements.",
  ecommerce:
    "Hi Bizleap, I am interested in e-commerce digital marketing services for my business. I would like to discuss my requirements.",
  content:
    "Hi Bizleap, I would like to discuss digital marketing and content strategy for my business.",
  staffing:
    "Hi Bizleap, I would like to discuss hiring and staffing support for my team.",
});

export function buildWhatsAppUrl(serviceKey = "digital_marketing") {
  const message = WHATSAPP_MESSAGES[serviceKey] || WHATSAPP_MESSAGES.digital_marketing;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function cleanRoutePath(rawPath = "/") {
  const base = String(rawPath || "/").split("?")[0].split("#")[0].replace(/\/+$/, "");
  return base || "/";
}

export function getWhatsAppContextForPath(rawPath = "/") {
  const page_path = cleanRoutePath(rawPath);

  if (page_path === "/seowebsite" || page_path === "/seo-company-in-nagpur") {
    return {
      service: "seo",
      page_path,
      href: buildWhatsAppUrl("seo"),
      ctaLabel: "Talk to an SEO Expert",
      ...(page_path === "/seo-company-in-nagpur" ? { branch: "nagpur" } : {}),
    };
  }

  if (page_path === "/free-seo-audit") {
    return {
      service: "free_seo_audit",
      page_path,
      href: buildWhatsAppUrl("free_seo_audit"),
      ctaLabel: "Talk to an SEO Expert",
    };
  }

  if (page_path === "/meta-ads-agency-in-nagpur") {
    return {
      service: "meta_ads",
      page_path,
      branch: "nagpur",
      href: buildWhatsAppUrl("meta_ads"),
      ctaLabel: "Discuss Your Ad Strategy",
    };
  }

  if (page_path === "/ppc-advertising-agency") {
    return {
      service: "ppc",
      page_path,
      href: buildWhatsAppUrl("ppc"),
      ctaLabel: "Discuss Your Ad Strategy",
    };
  }

  if (page_path === "/socialmedia" || page_path === "/social-media-marketing-agency") {
    return {
      service: "social_media",
      page_path,
      href: buildWhatsAppUrl("social_media"),
      ctaLabel: "Discuss Your Project",
    };
  }

  if (page_path === "/webdesign") {
    return {
      service: "web_development",
      page_path,
      href: buildWhatsAppUrl("web_development"),
      ctaLabel: "Discuss Your Project",
    };
  }

  if (page_path === "/brandidentity" || page_path === "/branding-agency") {
    return {
      service: "branding",
      page_path,
      href: buildWhatsAppUrl("branding"),
      ctaLabel: "Discuss Your Project",
    };
  }

  if (page_path === "/aiservices") {
    return {
      service: "ai_services",
      page_path,
      href: buildWhatsAppUrl("ai_services"),
      ctaLabel: "Discuss Your Project",
    };
  }

  if (page_path === "/digital-marketing-agency-in-pune") {
    return {
      service: "pune",
      page_path,
      branch: "pune",
      href: buildWhatsAppUrl("pune"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (
    page_path === "/digital-marketing-agency-in-nagpur" ||
    page_path === "/digital-marketing-agency-nagpur-marathi"
  ) {
    return {
      service: "nagpur",
      page_path,
      branch: "nagpur",
      href: buildWhatsAppUrl("nagpur"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (page_path === "/digital-marketing-agency-in-vidarbha") {
    return {
      service: "vidarbha",
      page_path,
      branch: "nagpur",
      href: buildWhatsAppUrl("vidarbha"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (
    page_path === "/best-digital-marketing-agency-in-maharashtra" ||
    page_path === "/digital-marketing-agency-for-startups-and-smes-maharashtra"
  ) {
    return {
      service: "maharashtra",
      page_path,
      href: buildWhatsAppUrl("maharashtra"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (page_path === "/digital-marketing-agency-in-mumbai") {
    return {
      service: "mumbai",
      page_path,
      href: buildWhatsAppUrl("mumbai"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (page_path === "/ecommerce-digital-marketing-agency") {
    return {
      service: "ecommerce",
      page_path,
      href: buildWhatsAppUrl("ecommerce"),
      ctaLabel: "Discuss Your Project",
    };
  }

  if (page_path === "/content-marketing-agency" || page_path.startsWith("/blogs")) {
    return {
      service: "content",
      page_path,
      href: buildWhatsAppUrl("content"),
      ctaLabel: "Chat with Our Team",
    };
  }

  if (
    page_path.startsWith("/case-studies") ||
    page_path.startsWith("/clients") ||
    page_path === "/work" ||
    page_path === "/meher" ||
    page_path === "/tulirestro" ||
    page_path === "/solarark" ||
    page_path === "/masato"
  ) {
    return {
      service: "case_studies",
      page_path,
      href: buildWhatsAppUrl("case_studies"),
      ctaLabel: "Discuss Your Ad Strategy",
    };
  }

  if (
    page_path === "/staffing" ||
    page_path === "/permanent-placement" ||
    page_path === "/remote-staffing" ||
    page_path === "/contract-staffing" ||
    page_path === "/contract-to-hire"
  ) {
    return {
      service: "staffing",
      page_path,
      href: buildWhatsAppUrl("staffing"),
      ctaLabel: "Chat with Our Team",
    };
  }

  return {
    service: "digital_marketing",
    page_path,
    href: buildWhatsAppUrl("digital_marketing"),
    ctaLabel: "Discuss Your Project",
  };
}

export function getWhatsAppServiceForBlog(blog = {}) {
  const slugs = Array.isArray(blog?.relevantLandingSlugs) ? blog.relevantLandingSlugs.join(" ") : "";
  const category = String(blog?.category || "").toLowerCase();
  const haystack = `${slugs} ${category} ${String(blog?.id || "")}`.toLowerCase();

  if (haystack.includes("meta-ads") || haystack.includes("ppc")) return "meta_ads";
  if (haystack.includes("seo")) return "seo";
  if (haystack.includes("social")) return "social_media";
  if (haystack.includes("web") || haystack.includes("ui-ux")) return "web_development";
  if (haystack.includes("brand")) return "branding";
  if (haystack.includes("ai")) return "ai_services";
  if (haystack.includes("pune")) return "pune";
  return "content";
}

export function trackWhatsAppClick({ page_path, service, cta_location, branch } = {}) {
  return trackEvent("cta_whatsapp_clicked", {
    page_path: cleanRoutePath(page_path || "/"),
    service: service || "digital_marketing",
    cta_location: cta_location || "cta",
    ...(branch === "nagpur" || branch === "pune" ? { branch } : {}),
  });
}
