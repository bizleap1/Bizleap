import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronDown,
  FiMapPin,
  FiUsers,
  FiLayers,
  FiBriefcase,
} from "react-icons/fi";
import { SEO_LANDING_PAGES, getLandingPage } from "../data/seoLandingPages";
import { getPublishedCaseStudies } from "../data/caseStudiesData";
import { getPublishedTestimonials } from "../data/testimonialsData";
import { getPublishedGuidesForLandingSlug } from "../data/blogsData";
import { BUSINESS_INFO } from "../lib/businessInfo";
import { trackEvent } from "../lib/analytics";
import { getWhatsAppContextForPath, trackWhatsAppClick } from "../lib/whatsapp";

const MAHARASHTRA_CITY_SLUGS = new Set([
  "best-digital-marketing-agency-in-maharashtra",
  "digital-marketing-agency-in-nagpur",
  "digital-marketing-agency-in-vidarbha",
  "digital-marketing-agency-in-pune",
  "digital-marketing-agency-in-mumbai",
  "digital-marketing-agency-for-startups-and-smes-maharashtra",
  "digital-marketing-agency-nagpur-marathi",
]);

const TESTIMONIAL_SLUGS = new Set([
  "best-digital-marketing-agency-in-maharashtra",
  "digital-marketing-agency-in-nagpur",
  "digital-marketing-agency-in-vidarbha",
]);

function formatUpdatedMonthYear(isoDate) {
  const safeIso = isoDate || "2026-12-06";
  const parsed = new Date(`${safeIso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return "December 2026";
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ScrollReveal({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

const STATS = [
  {
    value: "350+",
    label: "Brands Partnered",
    detail: "Across B2C, D2C & B2B sectors",
    icon: FiBriefcase,
  },
  {
    value: "35+",
    label: "Member Team",
    detail: "Strategists, designers, devs & media buyers",
    icon: FiUsers,
  },
  {
    value: "5 States",
    label: "Active Footprint",
    detail: "Maharashtra, Gujarat, Delhi, Karnataka & West Bengal",
    icon: FiLayers,
  },
  {
    value: "Nagpur HQ",
    label: "Studio Location",
    detail: "2 Wardha Road, Sawarkar Nagar, Nagpur 440015",
    icon: FiMapPin,
  },
];

const FEATURED_CLIENTS = [
  "Britannia",
  "Honda",
  "Tunwal E-Motors",
  "ECE India",
  "TONI&GUY",
];

export async function getStaticPaths() {
  const paths = SEO_LANDING_PAGES.map((page) => ({
    params: { slug: page.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const page = getLandingPage(params.slug);

  if (!page) {
    return { notFound: true };
  }

  const currentIndex = SEO_LANDING_PAGES.findIndex(
    (item) => item.slug === params.slug
  );
  const configuredRelated = Array.isArray(page.relatedSlugs)
    ? page.relatedSlugs
        .map((relSlug) => SEO_LANDING_PAGES.find((item) => item.slug === relSlug))
        .filter((candidate) => candidate && candidate.slug !== page.slug)
    : [];

  const relatedPages = [];
  const seenSlugs = new Set([page.slug]);

  for (const candidate of configuredRelated) {
    if (!seenSlugs.has(candidate.slug) && relatedPages.length < 4) {
      seenSlugs.add(candidate.slug);
      relatedPages.push({
        slug: candidate.slug,
        footerLabel: candidate.footerLabel,
        eyebrow: candidate.eyebrow,
        metaDescription: candidate.metaDescription,
      });
    }
  }

  for (let offset = 1; relatedPages.length < 4 && offset <= SEO_LANDING_PAGES.length; offset += 1) {
    const idx = (currentIndex + offset) % SEO_LANDING_PAGES.length;
    const candidate = SEO_LANDING_PAGES[idx];
    if (candidate && !seenSlugs.has(candidate.slug)) {
      seenSlugs.add(candidate.slug);
      relatedPages.push({
        slug: candidate.slug,
        footerLabel: candidate.footerLabel,
        eyebrow: candidate.eyebrow,
        metaDescription: candidate.metaDescription,
      });
    }
  }

  const publishedCityCaseStudies = getPublishedCaseStudies()
    .filter(
      (cs) =>
        Array.isArray(cs.relevantCitySlugs) &&
        cs.relevantCitySlugs.includes(params.slug)
    )
    .map((cs) => ({
      slug: cs.slug,
      client: cs.client,
      industry: cs.industry,
      city: cs.city,
      headline: cs.headline,
      summary: cs.summary,
    }));

  const testimonials = TESTIMONIAL_SLUGS.has(params.slug)
    ? getPublishedTestimonials()
    : [];

  const relatedGuides = getPublishedGuidesForLandingSlug(params.slug);

  return {
    props: {
      page,
      relatedPages,
      publishedCityCaseStudies,
      testimonials,
      relatedGuides,
    },
  };
}

export default function SeoLandingPage({
  page,
  relatedPages,
  publishedCityCaseStudies = [],
  testimonials = [],
  relatedGuides = [],
}) {
  const [openFaq, setOpenFaq] = useState(0);

  const normalizedSlug = String(page.slug || "").replace(/^\/+/, "");
  const canonicalUrl = `https://www.bizleap.in/${normalizedSlug}`;
  const dateModified = page.dateModified || "2026-12-06";
  const updatedMonthYear = formatUpdatedMonthYear(dateModified);

  const validCityClients = (page.cityClientsSection?.clients || []).filter(
    (item) =>
      item &&
      !item.isPlaceholder &&
      !(typeof item === "string" && item.includes("[CLIENT")) &&
      !(typeof item?.client === "string" && item.client.includes("[CLIENT"))
  );

  const isPunePage = normalizedSlug === "digital-marketing-agency-in-pune";
  const isNagpurPage = normalizedSlug === "digital-marketing-agency-in-nagpur";
  const branchLocation = isPunePage
    ? BUSINESS_INFO.locations.pune
    : isNagpurPage
    ? BUSINESS_INFO.locations.nagpur
    : null;
  const waContext = getWhatsAppContextForPath(`/${normalizedSlug}`);

  const puneLocalBusinessSchema = isPunePage
    ? {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": BUSINESS_INFO.locations.pune.entityId,
        name: BUSINESS_INFO.locations.pune.publicName,
        url: canonicalUrl,
        telephone: BUSINESS_INFO.locations.pune.phone,
        email: BUSINESS_INFO.email,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_INFO.locations.pune.streetAddress,
          addressLocality: BUSINESS_INFO.locations.pune.city,
          addressRegion: BUSINESS_INFO.locations.pune.state,
          postalCode: BUSINESS_INFO.locations.pune.postalCode,
          addressCountry: BUSINESS_INFO.locations.pune.country,
        },
        hasMap: BUSINESS_INFO.locations.pune.gbpUrl,
        sameAs: [BUSINESS_INFO.locations.pune.gbpUrl],
        openingHoursSpecification:
          BUSINESS_INFO.locations.pune.openingHoursSpecification,
        areaServed: {
          "@type": "City",
          name: "Pune",
          containedInPlace: {
            "@type": "State",
            name: "Maharashtra",
          },
        },
        parentOrganization: {
          "@id": "https://www.bizleap.in/#organization",
        },
      }
    : null;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: page.h1,
    serviceType: page.footerLabel,
    description: page.metaDescription,
    url: canonicalUrl,
    provider: {
      "@id": "https://www.bizleap.in/#organization",
    },
    areaServed: page.areaServed || [
      "Maharashtra",
      "Gujarat",
      "Delhi",
      "Karnataka",
      "West Bengal",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.bizleap.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://www.bizleap.in/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.footerLabel,
        item: canonicalUrl,
      },
    ],
  };

  const webPageSpeakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: page.h1,
    description: page.metaDescription,
    inLanguage: page.lang || "en-IN",
    dateModified,
    isPartOf: {
      "@id": "https://www.bizleap.in/#website",
    },
    about: {
      "@id": `${canonicalUrl}#service`,
    },
    author: {
      "@type": "Person",
      "@id": "https://www.bizleap.in/authors/kaushal-b#person",
      name: "Kaushal B",
      jobTitle: "Co-Founder & CTO",
      url: "https://www.bizleap.in/authors/kaushal-b",
    },
    reviewedBy: {
      "@type": "Person",
      "@id": "https://www.bizleap.in/authors/indrajit-kshirsagar#person",
      name: "Indrajit Kshirsagar",
      jobTitle: "SEO Head",
      url: "https://www.bizleap.in/authors/indrajit-kshirsagar",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#quick-answer"],
    },
  };

  return (
    <>
      <Head>
        <title key="title">{page.metaTitle}</title>
        <meta
          name="description"
          key="description"
          content={page.metaDescription}
        />
        <meta name="keywords" content={page.keywords.join(", ")} />
        <link rel="canonical" href={canonicalUrl} />
        {(page.slug === "digital-marketing-agency-in-nagpur" ||
          page.slug === "digital-marketing-agency-nagpur-marathi") && (
          <>
            <link
              rel="alternate"
              hrefLang="en-IN"
              href="https://www.bizleap.in/digital-marketing-agency-in-nagpur"
            />
            <link
              rel="alternate"
              hrefLang="mr-IN"
              href="https://www.bizleap.in/digital-marketing-agency-nagpur-marathi"
            />
          </>
        )}

        {/* Open Graph */}
        <meta property="og:title" content={page.metaTitle} key="og:title" />
        <meta
          property="og:description"
          content={page.metaDescription}
          key="og:description"
        />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="og:locale" content={page.lang === "mr" ? "mr_IN" : "en_IN"} key="og:locale" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta
          property="og:image"
          content="https://www.bizleap.in/og-image.png"
          key="og:image"
        />

        {/* Twitter */}
        <meta
          name="twitter:title"
          content={page.metaTitle}
          key="twitter:title"
        />
        <meta
          name="twitter:description"
          content={page.metaDescription}
          key="twitter:description"
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webPageSpeakableSchema),
          }}
        />
        {puneLocalBusinessSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(puneLocalBusinessSchema),
            }}
          />
        )}
      </Head>

      <div
        lang={page.lang || undefined}
        className="bg-black text-white min-h-screen font-[family-name:var(--font-inter)]"
      >
        {/* Hero & Intro Section */}
        <section className="relative pt-32 lg:pt-36 pb-14 sm:pb-16 px-6 sm:px-8 lg:px-12 overflow-hidden">
          <div className="absolute -top-20 right-0 w-[460px] h-[460px] bg-[#FFC000]/[0.05] rounded-full blur-[130px] pointer-events-none" />
          <div className="max-w-[1280px] mx-auto relative z-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6"
            >
              <Link
                href="/"
                className="hover:text-[#FFC000] transition-colors"
              >
                Home
              </Link>
              <span className="text-gray-600">/</span>
              <Link
                href="/services"
                className="hover:text-[#FFC000] transition-colors"
              >
                Services
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-gray-200 font-medium">
                {page.footerLabel}
              </span>
            </nav>

            {/* Eyebrow */}
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-[#FFC000] inline-block" />
                <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase">
                  {page.eyebrow}
                </span>
              </div>
            </ScrollReveal>

            {/* H1 */}
            <ScrollReveal delay={0.05}>
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] max-w-4xl mb-4 font-[family-name:var(--font-playfair)]`}
              >
                {page.h1}
              </h1>
            </ScrollReveal>

            {/* Author & Freshness Byline (E-E-A-T) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-gray-400 mb-6">
              <span>Written by</span>
              <Link
                href="/authors/kaushal-b"
                className="text-gray-200 hover:text-[#FFC000] font-medium underline underline-offset-4 decoration-white/20"
              >
                Kaushal B
              </Link>
              <span>(Co-Founder &amp; CTO)</span>
              <span aria-hidden="true">·</span>
              <span>Reviewed by</span>
              <Link
                href="/authors/indrajit-kshirsagar"
                className="text-gray-200 hover:text-[#FFC000] font-medium underline underline-offset-4 decoration-white/20"
              >
                Indrajit Kshirsagar
              </Link>
              <span>(SEO Head)</span>
              <span aria-hidden="true">·</span>
              <span>
                Updated{" "}
                <time dateTime={dateModified}>{updatedMonthYear}</time>
              </span>
            </div>

            {/* Quick Answer (AEO/GEO) */}
            {page.quickAnswer && (
              <ScrollReveal delay={0.08}>
                <div
                  id="quick-answer"
                  className="max-w-4xl mb-8 p-5 sm:p-6 rounded-2xl bg-[#0B0D12] border border-[#FFC000]/30 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FFC000]" />
                  <p className="text-[11px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-2">
                    Quick Answer
                  </p>
                  <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                    {page.quickAnswer}
                  </p>
                </div>
              </ScrollReveal>
            )}

            {/* Intro Paragraphs */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-4 max-w-4xl text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                {page.intro.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {page.specialistCallout && (
                  <p className="text-gray-200 text-base sm:text-lg leading-relaxed pt-1">
                    {page.specialistCallout.prefix}
                    <Link
                      href={page.specialistCallout.href}
                      className="text-[#FFC000] font-semibold hover:underline"
                    >
                      {page.specialistCallout.name}
                    </Link>
                    {page.specialistCallout.suffix}
                  </p>
                )}
              </div>
            </ScrollReveal>

            {/* Hero CTAs */}
            <ScrollReveal delay={0.15}>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href={waContext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      ...waContext,
                      cta_location: "hero",
                    })
                  }
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 shadow-lg shadow-yellow-500/10"
                >
                  <span>{waContext.ctaLabel}</span>
                  <FiArrowUpRight className="w-5 h-5 stroke-[2.2]" />
                </a>
                <a
                  href="#process"
                  className="inline-flex items-center gap-2 text-white hover:text-[#FFC000] font-medium text-sm sm:text-base transition-colors group"
                >
                  <span>See how we work</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                {branchLocation && (
                  <>
                    <a
                      href={branchLocation.phoneHref}
                      onClick={() =>
                        trackEvent("cta_call_clicked", {
                          location: `landing_${normalizedSlug}`,
                          branch: branchLocation.id,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.12] hover:border-[#FFC000] text-gray-200 hover:text-[#FFC000] text-sm font-medium transition-colors"
                    >
                      <span>Call {branchLocation.phone}</span>
                    </a>
                    <a
                      href={branchLocation.gbpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("gbp_profile_clicked", {
                          location: `landing_${normalizedSlug}`,
                          branch: branchLocation.id,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFC000] hover:underline"
                    >
                      <FiMapPin className="w-4 h-4" />
                      <span>Verified Google Business Profile</span>
                    </a>
                  </>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Stats Row */}
        <section className="pb-14 sm:pb-16 px-6 sm:px-8 lg:px-12">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {STATS.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <ScrollReveal key={stat.label} delay={idx * 0.06}>
                    <div className="h-full p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                          {stat.label}
                        </span>
                        <IconComponent className="w-4 h-4 text-[#FFC000]" />
                      </div>
                      <div>
                        <p
                          className={`text-2xl sm:text-3xl font-bold text-[#FFC000] mb-1.5 font-[family-name:var(--font-playfair)]`}
                        >
                          {stat.value}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {stat.detail}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Key Facts <dl> */}
            {page.keyFacts && page.keyFacts.length > 0 && (
              <ScrollReveal delay={0.1}>
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
                  <p className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-5">
                    Key Facts
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                    {page.keyFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="border-l border-[#FFC000]/40 pl-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                          {fact.label}
                        </dt>
                        <dd className="text-sm sm:text-[15px] text-gray-100 leading-relaxed">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </ScrollReveal>
            )}
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-10 sm:py-14 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto space-y-14 sm:space-y-16">
            {page.sections.map((section, sIdx) => (
              <ScrollReveal key={section.heading} delay={0.04}>
                <div className="space-y-6">
                  <div className="max-w-4xl space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#FFC000] font-bold text-xs tracking-wider">
                        0{sIdx + 1}
                      </span>
                      <span className="text-gray-500 text-xs font-semibold tracking-[0.2em] uppercase">
                        / KEY FOCUS
                      </span>
                    </div>
                    <h2
                      className={`text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15] font-[family-name:var(--font-playfair)]`}
                    >
                      {section.heading}
                    </h2>
                    {section.body && (
                      <div className="space-y-4 text-gray-300 text-base sm:text-[17px] leading-relaxed">
                        {section.body.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>

                  {section.list && section.list.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 pt-2">
                      {section.list.map((item, lIdx) => (
                        <div
                          key={item.title}
                          className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-yellow-500/30 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="inline-block w-5 h-[2px] bg-[#FFC000] rounded-full" />
                              <span className="text-xs text-gray-500 font-medium">
                                0{lIdx + 1}
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">
                              {item.title}
                            </h3>
                            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {Array.isArray(section.links) && section.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
                      {section.links.map((itemLink) => (
                        <Link
                          key={itemLink.href}
                          href={itemLink.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFC000] hover:underline"
                        >
                          <span>{itemLink.label}</span>
                          <FiArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {section.cta && (
                    <div className="pt-2">
                      <Link
                        href={section.cta.href}
                        className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 group"
                      >
                        <span>{section.cta.label}</span>
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Maharashtra Hub: Cities We Serve, Checklist & Comparison Table */}
        {(page.citiesWeServe || page.agencyChecklist || page.glanceTable) && (
          <section className="py-12 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06] space-y-14 sm:space-y-16">
            {page.citiesWeServe && (
              <div className="max-w-[1280px] mx-auto">
                <ScrollReveal>
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                    REGIONAL NETWORK
                  </span>
                  <h2
                    className={`text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 font-[family-name:var(--font-playfair)]`}
                  >
                    {page.citiesWeServe.heading}
                  </h2>
                  {page.citiesWeServe.intro && (
                    <p className="text-gray-300 text-base sm:text-[17px] leading-relaxed max-w-4xl mb-8">
                      {page.citiesWeServe.intro}
                    </p>
                  )}
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                  {page.citiesWeServe.cities.map((cityItem) => (
                    <Link
                      key={cityItem.slug}
                      href={cityItem.slug}
                      className="group p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-[#FFC000]/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-bold tracking-[0.18em] text-[#FFC000] uppercase block mb-2">
                          {cityItem.tag}
                        </span>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#FFC000] transition-colors mb-2.5">
                          {cityItem.name}
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {cityItem.description}
                        </p>
                      </div>
                      <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-gray-300 group-hover:text-[#FFC000]">
                        <span>Explore city page</span>
                        <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {page.agencyChecklist && (
              <div className="max-w-[1280px] mx-auto pt-4 border-t border-white/[0.06]">
                <ScrollReveal>
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                    BUYER CHECKLIST
                  </span>
                  <h2
                    className={`text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 font-[family-name:var(--font-playfair)]`}
                  >
                    {page.agencyChecklist.heading}
                  </h2>
                  {page.agencyChecklist.intro && (
                    <p className="text-gray-300 text-base sm:text-[17px] leading-relaxed max-w-4xl mb-8">
                      {page.agencyChecklist.intro}
                    </p>
                  )}
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                  {page.agencyChecklist.items.map((item) => (
                    <div
                      key={item.title}
                      className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-yellow-500/30 transition-all duration-300"
                    >
                      <h3 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {page.glanceTable && (
              <div className="max-w-[1280px] mx-auto pt-4 border-t border-white/[0.06]">
                <ScrollReveal>
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                    AGENCY OVERVIEW
                  </span>
                  <h2
                    className={`text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 font-[family-name:var(--font-playfair)]`}
                  >
                    {page.glanceTable.heading}
                  </h2>
                  {page.glanceTable.intro && (
                    <p className="text-gray-300 text-base sm:text-[17px] leading-relaxed max-w-4xl mb-8">
                      {page.glanceTable.intro}
                    </p>
                  )}
                </ScrollReveal>
                <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0B0D12]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#FFC000] w-1/3">
                          Metric / Dimension
                        </th>
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-gray-300">
                          Verified Specification (Bizleap)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {page.glanceTable.rows.map((row) => (
                        <tr key={row.metric} className="hover:bg-white/[0.02] transition-colors">
                          <th scope="row" className="py-4 px-6 text-sm font-semibold text-white align-top">
                            {row.metric}
                          </th>
                          <td className="py-4 px-6 text-sm sm:text-[15px] text-gray-300 leading-relaxed">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Published Case Studies for This City / Region */}
        {publishedCityCaseStudies.length > 0 && (
          <section className="py-12 sm:py-14 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
            <div className="max-w-[1280px] mx-auto">
              <ScrollReveal>
                <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                  VERIFIED CASE STUDIES
                </span>
                <h2
                  className={`text-3xl sm:text-4xl font-bold text-white tracking-tight mb-8 font-[family-name:var(--font-playfair)]`}
                >
                  Relevant Client Case Studies
                </h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                {publishedCityCaseStudies.map((cs) => (
                  <Link
                    key={cs.slug}
                    href={`/case-studies/${cs.slug}`}
                    className="group p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-[#FFC000]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.18em] text-[#FFC000] uppercase block mb-2">
                        {cs.industry} · {cs.city}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#FFC000] transition-colors mb-2">
                        {cs.client}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {cs.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-gray-300 group-hover:text-[#FFC000]">
                      <span>Read case study</span>
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Pune/Mumbai Clients & Results (rendered only once real entries exist) */}
        {validCityClients.length > 0 && (
          <section className="py-12 sm:py-14 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
            <div className="max-w-[1280px] mx-auto">
              <ScrollReveal>
                <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                  CLIENT TRACK RECORD
                </span>
                <h2
                  className={`text-3xl sm:text-4xl font-bold text-white tracking-tight mb-8 font-[family-name:var(--font-playfair)]`}
                >
                  {page.cityClientsSection?.title || "Pune/Mumbai clients & results"}
                </h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
                {validCityClients.map((entry, idx) => {
                  const isObj = typeof entry === "object";
                  const label = isObj ? entry.client : entry;
                  const meta = isObj
                    ? [entry.city, entry.service].filter(Boolean).join(" · ")
                    : "";
                  const detail = isObj ? entry.result || entry.description : "";

                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] flex flex-col justify-between gap-3"
                    >
                      <div>
                        {meta && (
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC000] mb-2">
                            {meta}
                          </p>
                        )}
                        <h3 className="text-lg font-bold text-white mb-2">
                          {label}
                        </h3>
                        {detail && (
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {detail}
                          </p>
                        )}
                      </div>
                      {isObj && entry.href && (
                        <Link
                          href={entry.href}
                          className="text-xs font-semibold text-[#FFC000] hover:underline inline-flex items-center gap-1.5 pt-2"
                        >
                          <span>View case study</span>
                          <FiArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* How We Work Process Section */}
        <section
          id="process"
          className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]"
        >
          <div className="max-w-[1280px] mx-auto">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                    HOW WE WORK
                  </span>
                  <h2
                    className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]`}
                  >
                    How does Bizleap{" "}
                    <span className="text-[#FFC000] italic">work?</span>
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-gray-400 max-w-md leading-relaxed">
                  A disciplined four-stage process built by our 35+ member team
                  to keep strategy, design, and execution aligned.
                </p>
              </div>
            </ScrollReveal>

            {/* Desktop Timeline Bar */}
            <div className="hidden lg:grid grid-cols-4 gap-5 mb-6 items-center relative">
              <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-[1px] bg-white/[0.16]" />
              {page.process.map((_, idx) => (
                <div
                  key={idx}
                  className="relative flex items-center justify-center"
                >
                  <div className="relative z-10 w-10 h-10 rounded-full border-2 border-[#FFC000] bg-black text-[#FFC000] font-bold text-xs flex items-center justify-center">
                    0{idx + 1}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {page.process.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 0.07}>
                  <div className="h-full p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#FFC000] text-[#FFC000] text-xs font-bold mb-4">
                        0{idx + 1}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2.5 tracking-tight">
                        {item.step}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why Bizleap Block Linking to /work */}
        <section className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto">
            <ScrollReveal>
              <div className="p-8 sm:p-10 lg:p-12 rounded-2xl bg-[#0B0D12] border border-white/[0.08] relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFC000]/70 to-transparent" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase block">
                      WHY BIZLEAP
                    </span>
                    <h2
                      className={`text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15] font-[family-name:var(--font-playfair)]`}
                    >
                      Why choose Bizleap{" "}
                      <span className="text-[#FFC000] italic">
                        in Nagpur &amp; across India?
                      </span>
                    </h2>
                    <p className="text-gray-300 text-base leading-relaxed">
                      From our headquarters at 2 Wardha Road, Sawarkar Nagar,
                      Nagpur 440015, Bizleap&apos;s 35+ member team collaborates
                      with businesses operating across Maharashtra, Gujarat,
                      Delhi, Karnataka, and West Bengal. Our portfolio spans
                      350+ brand partnerships—including Britannia, Honda, Tunwal
                      E-Motors, ECE India, and TONI&amp;GUY.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {FEATURED_CLIENTS.map((client) => (
                        <span
                          key={client}
                          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-gray-200"
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                    <Link
                      href="/work"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 w-full sm:w-auto lg:w-full"
                    >
                      <span>Explore our work</span>
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                    {(page.showCaseStudiesLink || MAHARASHTRA_CITY_SLUGS.has(page.slug)) && (
                      <Link
                        href="/case-studies"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#FFC000]/40 hover:border-[#FFC000] text-[#FFC000] font-medium text-sm sm:text-base rounded-lg transition-colors w-full sm:w-auto lg:w-full"
                      >
                        <span>View case studies</span>
                        <FiArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                    <a
                      href={waContext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick({
                          ...waContext,
                          cta_location: "bottom_cta",
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/15 hover:border-[#FFC000] text-white hover:text-[#FFC000] font-medium text-sm sm:text-base rounded-lg transition-colors w-full sm:w-auto lg:w-full"
                    >
                      <span>Chat on WhatsApp</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto">
            <ScrollReveal>
              <div className="mb-10">
                <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2
                  className={`text-3xl sm:text-4xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]`}
                >
                  What should you know before getting started?
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-3">
              {page.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-[#0B0D12] border border-white/[0.08] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none"
                    >
                      <span className="text-base sm:text-lg font-semibold text-white">
                        {faq.q}
                      </span>
                      <FiChevronDown
                        className={`w-5 h-5 shrink-0 text-[#FFC000] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                      aria-hidden={!isOpen}
                    >
                      <div className="px-6 pb-5 text-sm sm:text-base text-gray-400 leading-relaxed border-t border-white/[0.06] pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* What Clients Say (only rendered on Maharashtra, Nagpur, Vidarbha when verified Google review entries exist) */}
        {TESTIMONIAL_SLUGS.has(page.slug) && testimonials.length > 0 && (
          <section className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
            <div className="max-w-[1280px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-3 block">
                    CLIENT REVIEWS
                  </span>
                  <h2
                    className={`text-3xl sm:text-4xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]`}
                  >
                    What clients say
                  </h2>
                </div>
                <Link
                  href="/testimonials"
                  className="text-sm font-medium text-[#FFC000] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>All client testimonials</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#FFC000] uppercase mb-2">
                        {t.rating} / 5 Google Review
                      </p>
                      <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                        &ldquo;{t.text}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-white">{t.name}</p>
                        {[t.business, t.city].filter(Boolean).length > 0 && (
                          <p className="text-xs text-gray-400">
                            {[t.business, t.city].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                      <a
                        href={t.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#FFC000] hover:underline shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Google</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
            <div className="max-w-[1280px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-2 block">
                    DECISION GUIDES
                  </span>
                  <h2
                    className={`text-2xl sm:text-3xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]`}
                  >
                    Related guides
                  </h2>
                </div>
                <Link
                  href="/blogs"
                  className="text-sm font-medium text-[#FFC000] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>All blogs</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.id}
                    href={`/blogs/${guide.id}`}
                    className="group p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-[#FFC000]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.18em] text-[#FFC000] uppercase block mb-2">
                        {guide.category} · {guide.readTime}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FFC000] transition-colors mb-2 leading-snug">
                        {guide.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">
                        {guide.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-gray-300 group-hover:text-[#FFC000]">
                      <span>Read guide</span>
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Pages Links */}
        <section className="py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase mb-2 block">
                  RELATED CAPABILITIES &amp; LOCATIONS
                </span>
                <h2
                  className={`text-2xl sm:text-3xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]`}
                >
                  Which related services and locations does Bizleap serve?
                </h2>
              </div>
              <Link
                href="/services"
                className="text-sm font-medium text-[#FFC000] hover:underline inline-flex items-center gap-1.5"
              >
                <span>All services</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="group p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-[#FFC000]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#FFC000] uppercase block mb-2">
                      {rel.eyebrow}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#FFC000] transition-colors mb-2">
                      {rel.footerLabel}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">
                      {rel.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-gray-300 group-hover:text-[#FFC000]">
                    <span>View page</span>
                    <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
