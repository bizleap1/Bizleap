import Head from "next/head";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiLayers, FiCheckCircle } from "react-icons/fi";
import CaseStudyCta from "../../components/CaseStudyCta";
import {
  CASE_STUDIES_HUB,
  getPublishedCaseStudies,
} from "../../data/caseStudiesData";

export async function getStaticProps() {
  const caseStudies = getPublishedCaseStudies();
  return {
    props: {
      caseStudies,
    },
  };
}

export default function CaseStudiesIndex({ caseStudies }) {
  const canonicalUrl = "https://www.bizleap.in/case-studies";

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: CASE_STUDIES_HUB.metaTitle,
    description: CASE_STUDIES_HUB.metaDescription,
    isPartOf: { "@id": "https://www.bizleap.in/#website" },
    about: { "@id": "https://www.bizleap.in/#organization" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bizleap.in/" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: canonicalUrl },
    ],
  };

  return (
    <>
      <Head>
        <title key="title">{CASE_STUDIES_HUB.metaTitle}</title>
        <meta
          name="description"
          key="description"
          content={CASE_STUDIES_HUB.metaDescription}
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={CASE_STUDIES_HUB.metaTitle} key="og:title" />
        <meta property="og:description" content={CASE_STUDIES_HUB.metaDescription} key="og:description" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta name="twitter:title" content={CASE_STUDIES_HUB.metaTitle} key="twitter:title" />
        <meta name="twitter:description" content={CASE_STUDIES_HUB.metaDescription} key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </Head>

      <div className="bg-black text-white min-h-screen font-[family-name:var(--font-inter)] pt-32 lg:pt-36 pb-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6"
          >
            <Link href="/" className="hover:text-[#FFC000] transition-colors">
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-200 font-medium">Case Studies</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#FFC000] inline-block" />
            <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase">
              PROOF OF WORK
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] max-w-4xl mb-5 font-[family-name:var(--font-playfair)]">
            {CASE_STUDIES_HUB.h1}
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
            {CASE_STUDIES_HUB.intro}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {CASE_STUDIES_HUB.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 sm:p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08]"
              >
                <div className="text-2xl sm:text-3xl font-bold text-[#FFC000] font-[family-name:var(--font-playfair)]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-300 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-3xl mb-12 border-l-2 border-[#FFC000]/60 pl-4">
            {CASE_STUDIES_HUB.positioningNote}
          </p>

          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group p-7 rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-[#FFC000]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold tracking-[0.18em] text-[#FFC000] uppercase">
                        {cs.industry}
                      </span>
                      <span className="text-xs text-gray-400">
                        {cs.city} · {cs.timeline}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white group-hover:text-[#FFC000] transition-colors mb-3 font-[family-name:var(--font-playfair)]">
                      {cs.client} — {cs.headline}
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-5">
                      {cs.summary}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {cs.results.slice(0, 3).map((res, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 text-sm text-gray-200">
                          <FiCheckCircle className="w-4 h-4 text-[#FFC000] shrink-0 mt-0.5" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-sm font-semibold text-gray-200 group-hover:text-[#FFC000]">
                    <span>Read full case study</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <div className="flex items-center gap-2.5 text-[#FFC000] text-xs font-bold tracking-[0.2em] uppercase mb-3">
                <FiLayers className="w-4 h-4" />
                <span>350+ BRAND PORTFOLIO</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-[family-name:var(--font-playfair)]">
                Detailed metric case studies are being published progressively
              </h2>
              <p className="text-gray-300 text-base leading-relaxed max-w-3xl mb-6">
                We only publish full numeric case study breakdowns here once client campaign data is formally cleared and audited. Meanwhile, you can explore Bizleap&apos;s live client project pages across F&amp;B, automotive, real estate, education, healthcare, and industrial sectors—or review our Maharashtra growth framework.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm sm:text-base rounded-lg transition-colors"
                >
                  <span>Browse all client projects</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/best-digital-marketing-agency-in-maharashtra"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/15 hover:border-[#FFC000] text-white hover:text-[#FFC000] font-medium text-sm sm:text-base rounded-lg transition-colors"
                >
                  <span>Maharashtra Growth Hub</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          <CaseStudyCta className="mt-14" />
        </div>
      </div>
    </>
  );
}
