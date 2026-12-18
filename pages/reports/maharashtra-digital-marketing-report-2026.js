import Head from "next/head";
import Link from "next/link";
import { FiArrowRight, FiBarChart2, FiCheckCircle, FiDatabase, FiTrendingUp } from "react-icons/fi";
import { REPORT_2026_DATA, isReportReady } from "../../data/maharashtraReportData";

export async function getStaticProps() {
  const reportReady = isReportReady();
  if (process.env.NODE_ENV === "production" && !reportReady) {
    return { notFound: true };
  }

  return {
    props: {
      report: REPORT_2026_DATA,
      reportReady,
    },
  };
}

export default function MaharashtraReport2026({ report, reportReady }) {
  const canonicalUrl = "https://www.bizleap.in/reports/maharashtra-digital-marketing-report-2026";

  const reportSchema = {
    "@context": "https://schema.org",
    "@type": "Report",
    "@id": `${canonicalUrl}#report`,
    name: report.title,
    description: report.subtitle,
    url: canonicalUrl,
    publisher: { "@id": "https://www.bizleap.in/#organization" },
    datePublished: "2026-12-04",
  };

  return (
    <>
      <Head>
        <title key="title">{`${report.title} | Bizleap`}</title>
        <meta name="description" key="description" content={report.subtitle} />
        <link rel="canonical" href={canonicalUrl} />
        {!reportReady && <meta name="robots" content="noindex, nofollow" key="robots" />}
        <meta property="og:title" content={`${report.title} | Bizleap`} key="og:title" />
        <meta property="og:description" content={report.subtitle} key="og:description" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta name="twitter:title" content={`${report.title} | Bizleap`} key="twitter:title" />
        <meta name="twitter:description" content={report.subtitle} key="twitter:description" />
        {reportReady && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
          />
        )}
      </Head>

      <article className="bg-black text-white min-h-screen font-[family-name:var(--font-inter)] pt-32 lg:pt-36 pb-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1200px] mx-auto space-y-14">
          {/* Header */}
          <header>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6"
            >
              <Link href="/" className="hover:text-[#FFC000] transition-colors">
                Home
              </Link>
              <span className="text-gray-600">/</span>
              <Link
                href="/best-digital-marketing-agency-in-maharashtra"
                className="hover:text-[#FFC000] transition-colors"
              >
                Maharashtra Hub
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-gray-200 font-medium">2026 Report</span>
            </nav>

            {!reportReady && (
              <div className="mb-8 p-4 sm:p-5 rounded-xl bg-amber-500/10 border border-[#FFC000]/40 text-sm text-amber-100">
                <strong className="text-[#FFC000] uppercase tracking-wider text-xs block mb-1">
                  Draft Template · Noindex Enabled
                </strong>
                This report page currently contains `TODO` dataset placeholders and is set to <code>noindex, nofollow</code> and excluded from the sitemap until verified campaign figures are supplied.
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#FFC000] inline-block" />
              <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase">
                ORIGINAL RESEARCH · MAHARASHTRA
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] max-w-4xl mb-5 font-[family-name:var(--font-playfair)]">
              {report.title}
            </h1>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-6">
              {report.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-gray-300">
              <span className="px-4 py-2 rounded-full bg-[#0B0D12] border border-white/[0.08]">
                Observation Window: {report.coverageWindow}
              </span>
              <span className="px-4 py-2 rounded-full bg-[#0B0D12] border border-white/[0.08]">
                Sample Scope: {report.sampleSize}
              </span>
            </div>
          </header>

          {/* 1. Key Findings */}
          <section className="pt-8 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#FFC000] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              <FiBarChart2 className="w-4 h-4" />
              <span>01 / KEY FINDINGS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">
              Key Findings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {report.keyFindings.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08]"
                >
                  <p className="text-2xl font-bold text-[#FFC000] mb-2 font-[family-name:var(--font-playfair)]">
                    {item.metric}
                  </p>
                  <h3 className="text-lg font-bold text-white mb-2">{item.headline}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Average Cost Per Lead by Industry */}
          <section className="pt-8 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#FFC000] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              <FiDatabase className="w-4 h-4" />
              <span>02 / COST PER LEAD BENCHMARKS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">
              Average Cost Per Lead by Industry in Maharashtra
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0B0D12]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02] text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 text-[#FFC000]">Industry</th>
                    <th className="py-4 px-5 text-gray-300">Meta Ads CPL</th>
                    <th className="py-4 px-5 text-gray-300">Google Search CPL</th>
                    <th className="py-4 px-5 text-gray-300">Qualified Rate</th>
                    <th className="py-4 px-5 text-gray-300">Regional Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {report.cplByIndustry.map((row) => (
                    <tr key={row.industry}>
                      <th scope="row" className="py-4 px-5 font-semibold text-white">
                        {row.industry}
                      </th>
                      <td className="py-4 px-5 text-gray-300">{row.metaCpl}</td>
                      <td className="py-4 px-5 text-gray-300">{row.googleCpl}</td>
                      <td className="py-4 px-5 text-gray-300">{row.leadToQualifiedRate}</td>
                      <td className="py-4 px-5 text-gray-400">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Best-Performing Channels */}
          <section className="pt-8 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#FFC000] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              <FiTrendingUp className="w-4 h-4" />
              <span>03 / CHANNEL PERFORMANCE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">
              Best-Performing Channels
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {report.bestChannels.map((ch) => (
                <div
                  key={ch.channel}
                  className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-2.5"
                >
                  <h3 className="text-xl font-bold text-white">{ch.channel}</h3>
                  <p className="text-xs text-[#FFC000] uppercase tracking-wider font-semibold">
                    {ch.primaryStrength}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong className="text-white">CTR / Engagement:</strong> {ch.avgEngagementOrCtr}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong className="text-white">Efficiency Range:</strong> {ch.cplOrRoasRange}
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed pt-1">{ch.takeaway}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Platform Trends for Maharashtra SMEs */}
          <section className="pt-8 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#FFC000] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              <FiCheckCircle className="w-4 h-4" />
              <span>04 / SME PLATFORM SHIFTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">
              Platform Trends for Maharashtra SMEs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {report.platformTrends.map((t) => (
                <div
                  key={t.trend}
                  className="p-6 rounded-2xl bg-[#0B0D12] border border-white/[0.08]"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{t.trend}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{t.observation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Methodology */}
          <section className="pt-8 border-t border-white/[0.06]">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase block mb-2">
                05 / METHODOLOGY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
                Research Methodology
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-5">
                {report.methodology.summary}
              </p>
              <ul className="space-y-2.5 text-sm text-gray-400">
                {report.methodology.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <FiArrowRight className="w-4 h-4 text-[#FFC000] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
