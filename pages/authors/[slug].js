import React from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle, ChevronLeft, Globe, Home, MapPin } from "lucide-react";
import { AUTHORS_DATA } from "../../data/authorsData";
import { getPublishedBlogs } from "../../data/blogsData";
import { getPublishedCaseStudies } from "../../data/caseStudiesData";
import { buildWhatsAppUrl, trackWhatsAppClick } from "../../lib/whatsapp";

function formatProfileLabel(profileUrl) {
  if (/linkedin\.com/i.test(profileUrl)) return "LinkedIn";
  if (/github\.com/i.test(profileUrl)) return "GitHub";
  if (/instagram\.com/i.test(profileUrl)) return "Instagram";
  if (/g\.page|google\.com\/maps/i.test(profileUrl)) return "Google Business Profile";
  if (/twitter\.com|x\.com/i.test(profileUrl)) return "X";
  if (/praveertarudkar\.in|kaushalbanginwar\.in/i.test(profileUrl)) {
    return "Personal Website";
  }
  return profileUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export async function getStaticPaths() {
  // Only generate paths for approved authors. Aditya Sule is NOT included.
  const paths = AUTHORS_DATA.map((author) => ({
    params: { slug: author.id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const author = AUTHORS_DATA.find((a) => a.id === params.slug);
  if (!author) return { notFound: true };

  // Only show published blogs genuinely authored or reviewed by this author
  const matchesAuthor = (name) =>
    Boolean(name) &&
    (name === author.name || (author.alternateName && name === author.alternateName));

  const authorBlogs = getPublishedBlogs().filter(
    (b) => matchesAuthor(b.author) || matchesAuthor(b.reviewedBy)
  );

  const authorCaseStudies = getPublishedCaseStudies().filter(
    (cs) => cs.leadId === author.id
  );

  return { props: { author, authorBlogs, authorCaseStudies } };
}

export default function AuthorProfile({ author, authorBlogs = [], authorCaseStudies = [] }) {
  const canonicalUrl = `https://www.bizleap.in/authors/${author.id}`;
  const personId = author.personId || `${canonicalUrl}#person`;
  const primarySiteUrl = author.socials?.website || canonicalUrl;
  const pageTitle = author.metaTitle || `${author.name} — ${author.role} | Bizleap`;
  const pageDescription =
    author.metaDescription || `${author.bio} Read articles by ${author.name} on the Bizleap blog.`;
  const ogImage = author.image
    ? `https://www.bizleap.in${author.image}`
    : "https://www.bizleap.in/og-image.png";
  const imageAlt = author.imageAlt || `Profile photo of ${author.name}`;
  const imageId = `${canonicalUrl}#primaryimage`;
  const sameAsUrls = author.sameAs
    ? Array.from(new Set([canonicalUrl, ...author.sameAs]))
    : [canonicalUrl];

  const graphNodes = [
    {
      "@type": "ProfilePage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": pageTitle,
      "description": pageDescription,
      "inLanguage": "en-IN",
      ...(author.dateCreated && { "dateCreated": author.dateCreated }),
      ...(author.dateModified && { "dateModified": author.dateModified }),
      "isPartOf": { "@id": "https://www.bizleap.in/#website" },
      "mainEntity": { "@id": personId },
      ...(author.image && { "primaryImageOfPage": { "@id": imageId } }),
      "breadcrumb": { "@id": `${canonicalUrl}#breadcrumb` },
    },
    ...(author.image
      ? [
          {
            "@type": "ImageObject",
            "@id": imageId,
            "url": ogImage,
            "contentUrl": ogImage,
            "caption": imageAlt,
            ...(author.imageWidth && { "width": author.imageWidth }),
            ...(author.imageHeight && { "height": author.imageHeight }),
          },
        ]
      : []),
    {
      "@type": "Person",
      "@id": personId,
      "name": author.name,
      ...(author.alternateName && { "alternateName": author.alternateName }),
      ...(author.givenName && { "givenName": author.givenName }),
      ...(author.familyName && { "familyName": author.familyName }),
      "url": primarySiteUrl,
      "mainEntityOfPage": canonicalUrl,
      ...(author.image && { "image": { "@id": imageId } }),
      "jobTitle": author.role,
      "description": author.bio,
      "worksFor": {
        "@type": "Organization",
        "@id": "https://www.bizleap.in/#organization",
        "name": "Bizleap",
        "url": "https://www.bizleap.in",
      },
      ...(author.workLocation && { "workLocation": author.workLocation }),
      ...(author.homeLocation && { "homeLocation": author.homeLocation }),
      "sameAs": sameAsUrls,
      ...(author.knowsAbout && { "knowsAbout": author.knowsAbout }),
      ...(author.alumniOf && {
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": author.alumniOf,
        },
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blogs", "item": "https://www.bizleap.in/blogs" },
        { "@type": "ListItem", "position": 3, "name": author.name, "item": canonicalUrl },
      ],
    },
  ];

  const profileGraphSchema = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  return (
    <>
      <Head>
        <title key="title">{pageTitle}</title>
        <meta name="description" key="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="profile" key="og:type" />
        <meta property="og:site_name" content="Bizleap" key="og:site_name" />
        <meta property="og:locale" content="en_IN" key="og:locale" />
        <meta property="og:title" content={pageTitle} key="og:title" />
        <meta property="og:description" content={pageDescription} key="og:description" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        <meta property="og:image" content={ogImage} key="og:image" />
        <meta property="og:image:alt" content={imageAlt} key="og:image:alt" />
        {author.imageWidth && <meta property="og:image:width" content={String(author.imageWidth)} key="og:image:width" />}
        {author.imageHeight && <meta property="og:image:height" content={String(author.imageHeight)} key="og:image:height" />}
        {author.givenName && <meta property="profile:first_name" content={author.givenName} />}
        {author.familyName && <meta property="profile:last_name" content={author.familyName} />}

        {/* Twitter */}
        <meta name="twitter:card" content="summary" key="twitter:card" />
        <meta name="twitter:title" content={pageTitle} key="twitter:title" />
        <meta name="twitter:description" content={pageDescription} key="twitter:description" />
        <meta name="twitter:image" content={ogImage} key="twitter:image" />
        <meta name="twitter:image:alt" content={imageAlt} key="twitter:image:alt" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileGraphSchema) }}
        />
      </Head>

      <main className="min-h-screen bg-[#0a0a0a] text-white pt-28 pb-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1400px] mx-auto">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition-colors flex items-center gap-1">
                  <Home className="w-3 h-3" /> Home
                </Link>
              </li>
              <li>/</li>
              <li><Link href="/blogs" className="hover:text-yellow-400 transition-colors">Blogs</Link></li>
              <li>/</li>
              <li className="text-neutral-300">{author.name}</li>
            </ol>
          </nav>

          {/* Author Header */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-[#111] p-8 md:p-10 rounded-[2rem] border border-white/10 mb-16"
          >
            <div className="w-32 h-32 md:w-44 md:h-44 shrink-0 rounded-full overflow-hidden border-4 border-yellow-400/20 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 flex items-center justify-center">
              {author.image ? (
                <img
                  src={author.image}
                  alt={imageAlt}
                  width={author.imageWidth || 400}
                  height={author.imageHeight || 400}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-4xl font-black text-yellow-400">
                  {author.name.split(" ").map((n) => n[0]).join("")}
                </span>
              )}
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-2 text-white leading-tight">
                {author.h1 || author.name}
              </h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-sm md:text-base font-medium mb-4">
                <span className="text-yellow-400">{author.role} at{" "}
                  <Link href="/team" className="underline decoration-yellow-400/40 hover:decoration-yellow-400">
                    Bizleap
                  </Link>
                </span>
                {author.location && (
                  <>
                    <span className="text-neutral-600">·</span>
                    <span className="text-neutral-400 inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-yellow-400" />
                      {author.location}
                    </span>
                  </>
                )}
              </div>

              <p className="text-neutral-300 max-w-3xl text-base md:text-lg leading-relaxed">{author.bio}</p>

              {/* Prominent Official Website CTA + Team Cross-Link */}
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
                {author.socials?.website && (
                  <a
                    href={author.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-400 text-black font-bold text-xs sm:text-sm hover:bg-yellow-300 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    <span>
                      {author.id === "praveer-tarudkar"
                        ? "Praveer Tarudkar's Portfolio"
                        : "Personal Website"}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-neutral-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors text-xs sm:text-sm font-semibold"
                >
                  <span>Bizleap Team Directory</span>
                </Link>
              </div>

              <p className="text-neutral-500 text-sm mt-5">
                {authorBlogs.length} blog article{authorBlogs.length !== 1 ? "s" : ""} published on Bizleap
                {authorCaseStudies.length > 0 && (
                  <> · {authorCaseStudies.length} documented Meta Ads case stud{authorCaseStudies.length === 1 ? "y" : "ies"} led</>
                )}
              </p>

              {(author.skills || author.brands || author.education || author.sameAs) && (
                <div className="mt-6 pt-6 border-t border-white/10 space-y-4 text-left">
                  {author.education && (
                    <p className="text-sm text-neutral-300">
                      <span className="text-neutral-500 font-semibold uppercase tracking-wider text-xs mr-2">
                        Education:
                      </span>
                      {author.education}
                    </p>
                  )}
                  {author.skills && author.skills.length > 0 && (
                    <div>
                      <p className="text-neutral-500 font-semibold uppercase tracking-wider text-xs mb-2">
                        Core Expertise
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {author.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {author.brands && author.brands.length > 0 && (
                    <div>
                      <p className="text-neutral-500 font-semibold uppercase tracking-wider text-xs mb-2">
                        Documented Client Campaigns &amp; Builds
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {author.brands.map((brand) => (
                          <span
                            key={brand}
                            className="px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-xs text-yellow-200"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {author.sameAs && author.sameAs.length > 0 && (
                    <div>
                      <p className="text-neutral-500 font-semibold uppercase tracking-wider text-xs mb-2">
                        Official Profiles &amp; Website
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
                        {author.sameAs.map((profileUrl) => {
                          const domainDisplay = profileUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
                          const label = formatProfileLabel(profileUrl);
                          return (
                            <a
                              key={profileUrl}
                              href={profileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-yellow-400 hover:underline inline-flex items-center gap-1"
                            >
                              <span>
                                {label === "Personal Website" ? `Personal Website (${domainDisplay})` : label}
                              </span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Service Areas Led */}
          {Array.isArray(author.relatedServices) && author.relatedServices.length > 0 && (
            <section aria-labelledby="author-services-heading" className="mb-16">
              <h2 id="author-services-heading" className="text-2xl md:text-3xl font-bold text-white mb-6">
                Service Areas &amp; Practice Focus
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {author.relatedServices.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="group bg-[#111] border border-white/10 hover:border-yellow-400/40 rounded-2xl p-5 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors mb-1.5">
                        {svc.label}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed">{svc.note}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400">
                      Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Meta Ads Case Studies Led */}
          {authorCaseStudies.length > 0 && (
            <section aria-labelledby="author-case-studies-heading" className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 id="author-case-studies-heading" className="text-2xl md:text-3xl font-bold text-white">
                    Published Meta Ads Case Studies Led by {author.alternateName || author.name}
                  </h2>
                  <p className="text-sm text-neutral-400 mt-1">
                    Verified client campaign breakdowns documented across Nagpur, Vidarbha, and pan-India D2C.
                  </p>
                </div>
                <Link
                  href="/case-studies"
                  className="text-sm font-medium text-yellow-400 hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>All Case Studies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {authorCaseStudies.map((cs) => (
                  <Link
                    key={cs.slug}
                    href={`/case-studies/${cs.slug}`}
                    className="group bg-[#111] border border-white/10 hover:border-yellow-400/40 rounded-2xl p-6 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-3">
                        <span className="text-yellow-400 font-bold uppercase tracking-wider">{cs.industry}</span>
                        <span className="text-neutral-500">{cs.city}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors mb-2 leading-snug">
                        {cs.client} — {cs.headline}
                      </h3>
                      <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{cs.summary}</p>
                      <ul className="space-y-1.5 mb-5">
                        {cs.results.slice(0, 2).map((res, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2 text-xs text-neutral-200">
                            <CheckCircle className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-neutral-300 group-hover:text-yellow-400">
                      <span>Read case study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Articles by Author */}
          <section aria-labelledby="author-articles-heading">
            <h2 id="author-articles-heading" className="text-2xl md:text-3xl font-bold mb-8 text-white">
              Articles by {author.name}
            </h2>

            {authorBlogs.length === 0 ? (
              <p className="text-neutral-400">No published blog articles found for this author yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {authorBlogs.map((blog, idx) => (
                  <Link href={`/blogs/${blog.id}`} key={blog.id} className="group block">
                    <motion.article
                      initial={{ opacity: 1, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: (idx % 3) * 0.08, duration: 0.45 }}
                      className="cursor-pointer flex flex-col bg-[#111] border border-white/5 rounded-2xl overflow-hidden h-full"
                    >
                      {/* Image */}
                      <div className="relative h-52 shrink-0 overflow-hidden bg-neutral-800">
                        {blog.image && (
                          <img
                            src={blog.image}
                            alt={blog.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">
                            {blog.category}
                          </span>
                          <span className="text-neutral-500 text-sm">{blog.readTime}</span>
                        </div>
                        <h3 className="text-base font-bold text-white mb-3 leading-snug group-hover:text-yellow-400 transition-colors flex-1">
                          {blog.title}
                        </h3>
                        <p className="text-neutral-400 text-sm line-clamp-2 mb-4">{blog.description}</p>
                        <p className="text-neutral-500 text-xs">{blog.date}</p>
                      </div>
                    </motion.article>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Back to Blogs, Team & Direct WhatsApp */}
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            <a
              href={buildWhatsAppUrl(
                author.id === "indrajit-kshirsagar"
                  ? "seo"
                  : author.id === "praveer-tarudkar"
                  ? "meta_ads"
                  : "digital_marketing"
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  page_path: `/authors/${author.id}`,
                  service:
                    author.id === "indrajit-kshirsagar"
                      ? "seo"
                      : author.id === "praveer-tarudkar"
                      ? "meta_ads"
                      : "digital_marketing",
                  cta_location: "author_profile",
                  branch: "nagpur",
                })
              }
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold uppercase tracking-widest text-sm transition-colors"
            >
              Chat with Our Team <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/team"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-neutral-300 hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/5 transition-all font-bold uppercase tracking-widest text-sm"
            >
              Meet Our Team
            </Link>
            <Link
              href="/blogs"
              className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-neutral-300 hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/5 transition-all font-bold uppercase tracking-widest text-sm group"
            >
              <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              Back to Blogs
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
