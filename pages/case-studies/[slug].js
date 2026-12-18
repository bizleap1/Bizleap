import Head from "next/head";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiCheckCircle, FiClock, FiMapPin, FiTag } from "react-icons/fi";
import CaseStudyCta from "../../components/CaseStudyCta";
import { buildWhatsAppUrl, trackWhatsAppClick } from "../../lib/whatsapp";
import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
} from "../../data/caseStudiesData";
import { AUTHORS_DATA } from "../../data/authorsData";

export async function getStaticPaths() {
  const published = getPublishedCaseStudies();
  const paths = published.map((item) => ({
    params: { slug: item.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const caseStudy = getPublishedCaseStudyBySlug(params.slug);
  if (!caseStudy) {
    return { notFound: true };
  }

  return {
    props: {
      caseStudy,
    },
  };
}

export default function CaseStudyDetail({ caseStudy }) {
  const canonicalUrl = `https://www.bizleap.in/case-studies/${caseStudy.slug}`;
  const leadAuthor = caseStudy.leadId
    ? AUTHORS_DATA.find((a) => a.id === caseStudy.leadId) || null
    : null;
  const leadAuthorId = leadAuthor
    ? leadAuthor.personId || `https://www.bizleap.in/authors/${leadAuthor.id}#person`
    : null;

  const pageTitle =
    caseStudy.metaTitle ||
    `${caseStudy.client} Case Study | ${caseStudy.industry} | Bizleap`;
  const pageDescription = caseStudy.metaDescription || caseStudy.summary;
  const pageHeading =
    caseStudy.h1 || `${caseStudy.client}: ${caseStudy.headline}`;

  // Article + Review-free schema (no Review or AggregateRating on case study entries)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl}#article`,
    headline: pageHeading,
    description: pageDescription,
    datePublished: caseStudy.datePublished || "2026-12-04",
    dateModified: caseStudy.dateModified || caseStudy.datePublished || "2026-12-04",
    author: leadAuthor
      ? {
          "@type": "Person",
          "@id": leadAuthorId,
          name: leadAuthor.name,
          url: `https://www.bizleap.in/authors/${leadAuthor.id}`,
        }
      : {
          "@id": "https://www.bizleap.in/#organization",
        },
    publisher: {
      "@id": "https://www.bizleap.in/#organization",
    },
    about: {
      "@type": "Thing",
      name: caseStudy.client,
    },
    mainEntityOfPage: canonicalUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bizleap.in/" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://www.bizleap.in/case-studies" },
      { "@type": "ListItem", position: 3, name: caseStudy.client, item: canonicalUrl },
    ],
  };

  return (
    <>
      <Head>
        <title key="title">{pageTitle}</title>
        <meta name="description" key="description" content={pageDescription} />
        {Array.isArray(caseStudy.keywords) && caseStudy.keywords.length > 0 && (
          <meta name="keywords" content={caseStudy.keywords.join(", ")} />
        )}
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:title" content={pageTitle} key="og:title" />
        <meta property="og:description" content={pageDescription} key="og:description" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta name="twitter:title" content={pageTitle} key="twitter:title" />
        <meta name="twitter:description" content={pageDescription} key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </Head>

      <article className="bg-black text-white min-h-screen font-[family-name:var(--font-inter)] pt-32 lg:pt-36 pb-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1100px] mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6"
          >
            <Link href="/" className="hover:text-[#FFC000] transition-colors">
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <Link href="/case-studies" className="hover:text-[#FFC000] transition-colors">
              Case Studies
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-200 font-medium">{caseStudy.client}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold tracking-[0.2em] text-[#FFC000] uppercase mb-4">
            <span>{caseStudy.industry}</span>
            <span className="text-gray-600">·</span>
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="w-3.5 h-3.5" />
              {caseStudy.city}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5 font-[family-name:var(--font-playfair)]">
            {pageHeading}
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 max-w-3xl">
            {caseStudy.summary}
          </p>

          {leadAuthor && (
            <p className="text-xs sm:text-sm text-gray-400 mb-10">
              Campaign led by{" "}
              <Link
                href={`/authors/${leadAuthor.id}`}
                className="text-[#FFC000] hover:underline font-semibold"
              >
                {leadAuthor.name}
              </Link>{" "}
              ({leadAuthor.role})
            </p>
          )}
          {!leadAuthor && <div className="mb-4" />}

          {/* Meta Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                <FiTag className="w-3.5 h-3.5 text-[#FFC000]" />
                Client &amp; Sector
              </p>
              <p className="text-base font-bold text-white">
                {caseStudy.client}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{caseStudy.industry}</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                <FiClock className="w-3.5 h-3.5 text-[#FFC000]" />
                Timeline &amp; City
              </p>
              <p className="text-base font-bold text-white">
                {caseStudy.timeline}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{caseStudy.city}</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Services Used
              </p>
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.servicesUsed.map((svc) => (
                  <span
                    key={svc}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs text-gray-200"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                The Challenge
              </h2>
              {caseStudy.businessContext && (
                <p className="text-gray-300 text-base leading-relaxed mb-4">
                  <strong className="text-white">Client context:</strong> {caseStudy.businessContext}
                </p>
              )}
              {caseStudy.campaignObjective && (
                <p className="text-gray-300 text-base leading-relaxed mb-4">
                  <strong className="text-white">Campaign objective:</strong> {caseStudy.campaignObjective}
                </p>
              )}
              <p className="text-gray-300 text-base leading-relaxed">
                {caseStudy.challenge}
              </p>
            </section>

            {Array.isArray(caseStudy.whatWeFound) &&
              caseStudy.whatWeFound.length > 0 && (
                <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                    What We Found
                  </h2>
                  <ul className="space-y-3">
                    {caseStudy.whatWeFound.map((finding, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300 text-base leading-relaxed"
                      >
                        <span className="text-xs font-bold text-[#FFC000] mt-1">
                          0{idx + 1}
                        </span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                {caseStudy.strategyHeading || "What Bizleap Did"}
              </h2>
              <ul className="space-y-3">
                {caseStudy.whatWeDid.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300 text-base leading-relaxed">
                    <span className="text-xs font-bold text-[#FFC000] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-[#FFC000]/30">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                {caseStudy.resultsHeading || "Verified Results"}
              </h2>
              <ul className="space-y-3">
                {caseStudy.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-100 text-base leading-relaxed">
                    <FiCheckCircle className="w-5 h-5 text-[#FFC000] shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
              {caseStudy.extraNote && (
                <p className="mt-5 pt-4 border-t border-white/[0.08] text-gray-300 text-sm sm:text-base leading-relaxed">
                  {caseStudy.extraNote}
                </p>
              )}
              {caseStudy.keyInsight && (
                <p className="mt-5 pt-4 border-t border-white/[0.08] text-gray-200 text-sm sm:text-base leading-relaxed">
                  <strong className="text-[#FFC000]">Key insight:</strong>{" "}
                  {caseStudy.keyInsight}
                </p>
              )}
            </section>

            {(caseStudy.metricDefinitions || caseStudy.attributionLimitations) && (
              <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">
                  Metric Definitions &amp; Attribution Scope
                </h2>
                {caseStudy.metricDefinitions && (
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    <strong className="text-white">Measurement definition:</strong>{" "}
                    {caseStudy.metricDefinitions}
                  </p>
                )}
                {caseStudy.attributionLimitations && (
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    <strong className="text-gray-200">Scope &amp; attribution boundaries:</strong>{" "}
                    {caseStudy.attributionLimitations}
                  </p>
                )}
              </section>
            )}

            {Array.isArray(caseStudy.lessonsLearned) && caseStudy.lessonsLearned.length > 0 && (
              <section className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                  Lessons Learned
                </h2>
                <ul className="space-y-3">
                  {caseStudy.lessonsLearned.map((lesson, lIdx) => (
                    <li key={lIdx} className="flex items-start gap-3 text-gray-300 text-base leading-relaxed">
                      <span className="text-xs font-bold text-[#FFC000] mt-1">
                        0{lIdx + 1}
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {Array.isArray(caseStudy.relatedGuideLinks) && caseStudy.relatedGuideLinks.length > 0 && (
            <section className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <h2 className="text-lg sm:text-xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                Related Educational Guides
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {caseStudy.relatedGuideLinks.map((guideLink) => (
                  <Link
                    key={guideLink.href}
                    href={guideLink.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs sm:text-sm text-gray-200 hover:border-[#FFC000]/50 hover:text-[#FFC000] transition-colors"
                  >
                    <span>{guideLink.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {Array.isArray(caseStudy.relatedServiceLinks) && caseStudy.relatedServiceLinks.length > 0 && (
            <section className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <h2 className="text-lg sm:text-xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                Services &amp; Regional Pages Behind This Campaign
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {caseStudy.relatedServiceLinks.map((svcLink) => (
                  <Link
                    key={svcLink.href}
                    href={svcLink.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs sm:text-sm text-gray-200 hover:border-[#FFC000]/50 hover:text-[#FFC000] transition-colors"
                  >
                    <span>{svcLink.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-[#FFC000] transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>All case studies</span>
            </Link>
            <a
              href={buildWhatsAppUrl("case_studies")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  page_path: `/case-studies/${caseStudy.slug}`,
                  service: "case_studies",
                  cta_location: "case_study_footer",
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm rounded-lg transition-colors"
            >
              <span>Discuss a similar project</span>
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <CaseStudyCta className="mt-12" pagePath={`/case-studies/${caseStudy.slug}`} />
        </div>
      </article>
    </>
  );
}
