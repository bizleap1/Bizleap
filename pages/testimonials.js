import Head from "next/head";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiStar } from "react-icons/fi";
import { getPublishedTestimonials } from "../data/testimonialsData";
import { buildWhatsAppUrl, trackWhatsAppClick } from "../lib/whatsapp";

export async function getStaticProps() {
  const testimonials = getPublishedTestimonials();
  return {
    props: {
      testimonials,
    },
  };
}

export default function TestimonialsPage({ testimonials }) {
  const canonicalUrl = "https://www.bizleap.in/testimonials";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bizleap.in/" },
      { "@type": "ListItem", position: 2, name: "Testimonials", item: canonicalUrl },
    ],
  };

  return (
    <>
      <Head>
        <title key="title">Client Testimonials &amp; Google Reviews | Bizleap</title>
        <meta
          name="description"
          key="description"
          content="Verified Google review feedback and client experiences from businesses working with Bizleap INC across Nagpur, Maharashtra, and India."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Client Testimonials &amp; Google Reviews | Bizleap" key="og:title" />
        <meta
          property="og:description"
          content="Verified Google review feedback and client experiences from businesses working with Bizleap INC across Nagpur, Maharashtra, and India."
          key="og:description"
        />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta name="twitter:title" content="Client Testimonials &amp; Google Reviews | Bizleap" key="twitter:title" />
        <meta
          name="twitter:description"
          content="Verified Google review feedback and client experiences from businesses working with Bizleap INC across Nagpur, Maharashtra, and India."
          key="twitter:description"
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
            <span className="text-gray-200 font-medium">Testimonials</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#FFC000] inline-block" />
            <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#FFC000] uppercase">
              CLIENT FEEDBACK
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] max-w-4xl mb-5 font-[family-name:var(--font-playfair)]">
            What clients say about working with Bizleap
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-12">
            Trusted across 350+ brand partnerships in Maharashtra, Gujarat, Delhi, Karnataka, and West Bengal, Bizleap INC holds a 4.9 Google rating across 300+ reviews.
          </p>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="p-6 sm:p-7 rounded-2xl bg-[#0B0D12] border border-white/[0.08] flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-[#FFC000] text-xs font-bold uppercase tracking-wider mb-3">
                      <FiStar className="w-3.5 h-3.5 fill-[#FFC000]" />
                      <span>{t.rating} / 5 on Google</span>
                    </div>
                    <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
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
                      className="text-xs font-semibold text-[#FFC000] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>View Google review</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0B0D12] border border-white/[0.08]">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FFC000] uppercase mb-3">
                VERIFIED GOOGLE REVIEWS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-[family-name:var(--font-playfair)]">
                Direct Google review citations are being synced
              </h2>
              <p className="text-gray-300 text-base leading-relaxed max-w-3xl mb-6">
                We only display individual client testimonials once verified quote approvals and direct Google review links are attached. Meanwhile, explore our 350+ brand partnerships—including Britannia, Honda, Tunwal E-Motors, ECE India, and TONI&amp;GUY—across our portfolio and work showcase.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFC000] hover:bg-[#e6ad00] text-black font-semibold text-sm sm:text-base rounded-lg transition-colors"
                >
                  <span>View our work</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl("digital_marketing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      page_path: "/testimonials",
                      service: "digital_marketing",
                      cta_location: "testimonials",
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/15 hover:border-[#FFC000] text-white hover:text-[#FFC000] font-medium text-sm sm:text-base rounded-lg transition-colors"
                >
                  <span>Chat with Our Team</span>
                  <FiArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
