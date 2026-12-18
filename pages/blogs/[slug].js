import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Clock, ArrowRight, ChevronLeft, Share2, Bookmark, Home } from "lucide-react";
import {
  BLOGS_DATA,
  getPublishedBlogs,
  isBlogPublished,
} from "../../data/blogsData";
import { AUTHORS_DATA, getAuthorSlug } from "../../data/authorsData";
import {
  buildWhatsAppUrl,
  getWhatsAppServiceForBlog,
  trackWhatsAppClick,
} from "../../lib/whatsapp";

function formatReadableDate(isoValue, fallback = "") {
  if (!isoValue) return fallback;
  const parsed = new Date(`${String(isoValue).trim()}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return fallback || isoValue;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Maps categories to relevant service pages on the existing Bizleap website
const CATEGORY_SERVICE_MAP = {
  "AI & Tech": { label: "AI & Automation Services", href: "/aiservices" },
  "SEO & Audits": { label: "SEO & Technical Audits", href: "/seowebsite" },
  "Marketing": { label: "Social Media Marketing", href: "/socialmedia" },
  "Web Design": { label: "UI/UX & Web Design", href: "/webdesign" },
};

export async function getStaticPaths() {
  const source =
    process.env.NODE_ENV === "production" ? getPublishedBlogs() : BLOGS_DATA;
  const paths = source.map((blog) => ({
    params: { slug: blog.id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const blog = BLOGS_DATA.find((b) => b.id === params.slug);
  if (!blog) return { notFound: true };

  const isPublished = isBlogPublished(blog);
  if (process.env.NODE_ENV === "production" && !isPublished) {
    return { notFound: true };
  }

  const matchesAuthor = (name, author) =>
    Boolean(name) &&
    (author.name === name || (author.alternateName && author.alternateName === name));

  const authorDetails = AUTHORS_DATA.find((a) => matchesAuthor(blog.author, a)) || null;
  const authorSlug = getAuthorSlug(blog.author);
  const reviewerDetails = blog.reviewedBy
    ? AUTHORS_DATA.find((a) => matchesAuthor(blog.reviewedBy, a)) || null
    : null;
  const reviewerSlug = blog.reviewedBy ? getAuthorSlug(blog.reviewedBy) : null;

  // Related articles: published articles in the same category, excluding current post
  const relatedBlogs = getPublishedBlogs()
    .filter((b) => b.id !== blog.id && b.category === blog.category)
    .slice(0, 3);

  return {
    props: {
      blog,
      authorDetails,
      authorSlug,
      reviewerDetails,
      reviewerSlug,
      isPublished,
      relatedBlogs,
    },
  };
}

export default function BlogPost({
  blog,
  authorDetails,
  authorSlug,
  reviewerDetails,
  reviewerSlug,
  isPublished = true,
  relatedBlogs = [],
}) {
  const canonicalUrl = `https://www.bizleap.in/blogs/${blog.id}`;
  const serviceLink = blog.ctaLink || CATEGORY_SERVICE_MAP[blog.category] || null;
  const datePublished = blog.publishedAt || blog.date;
  const dateModified = blog.updatedAt || blog.publishedAt || blog.date;
  const formattedUpdatedDate = formatReadableDate(blog.updatedAt, blog.date);

  const authorId =
    authorDetails?.personId ||
    (authorSlug ? `https://www.bizleap.in/authors/${authorSlug}#person` : null);
  const reviewerId =
    reviewerDetails?.personId ||
    (reviewerSlug ? `https://www.bizleap.in/authors/${reviewerSlug}#person` : null);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": blog.schemaType || "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    "headline": blog.title,
    "description": blog.metaDescription || blog.description,
    "image": blog.image || undefined,
    "author": {
      "@type": "Person",
      ...(authorId && { "@id": authorId }),
      "name": blog.author,
      ...(authorSlug && { "url": `https://www.bizleap.in/authors/${authorSlug}` }),
    },
    ...(blog.reviewedBy && {
      "reviewedBy": {
        "@type": "Person",
        ...(reviewerId && { "@id": reviewerId }),
        "name": blog.reviewedBy,
        ...(reviewerSlug && { "url": `https://www.bizleap.in/authors/${reviewerSlug}` }),
      },
    }),
    "publisher": {
      "@id": "https://www.bizleap.in/#organization",
      "@type": "Organization",
      "name": "Bizleap",
      "url": "https://www.bizleap.in",
    },
    "datePublished": datePublished,
    "dateModified": dateModified,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
      { "@type": "ListItem", "position": 2, "name": "Blogs", "item": "https://www.bizleap.in/blogs" },
      { "@type": "ListItem", "position": 3, "name": blog.title, "item": canonicalUrl },
    ],
  };

  return (
    <>
      <Head>
        <title key="title">{blog.metaTitle || `${blog.title} | Bizleap Blog`}</title>
        <meta name="description" key="description" content={blog.metaDescription || blog.description} />
        <link rel="canonical" href={canonicalUrl} />
        {!isPublished && <meta name="robots" content="noindex, nofollow" key="robots" />}

        {/* Open Graph */}
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:site_name" content="Bizleap" key="og:site_name" />
        <meta property="og:title" content={blog.metaTitle || `${blog.title} | Bizleap Blog`} key="og:title" />
        <meta property="og:description" content={blog.metaDescription || blog.description} key="og:description" />
        <meta property="og:url" content={canonicalUrl} key="og:url" />
        {blog.image && <meta property="og:image" content={blog.image} key="og:image" />}
        {blog.publishedAt && <meta property="article:published_time" content={blog.publishedAt} key="article:published_time" />}
        {blog.updatedAt && <meta property="article:modified_time" content={blog.updatedAt} key="article:modified_time" />}
        {authorSlug && <meta property="article:author" content={`https://www.bizleap.in/authors/${authorSlug}`} key="article:author" />}

        {/* Twitter */}
        <meta name="twitter:card" content={blog.image ? "summary_large_image" : "summary"} key="twitter:card" />
        <meta name="twitter:title" content={blog.metaTitle || `${blog.title} | Bizleap Blog`} key="twitter:title" />
        <meta name="twitter:description" content={blog.metaDescription || blog.description} key="twitter:description" />
        {blog.image && <meta name="twitter:image" content={blog.image} key="twitter:image" />}

        {/* Structured Data (published articles only — keep drafts clean) */}
        {isPublished && (
          <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
          </>
        )}
      </Head>

      <main className="min-h-screen bg-[#0a0a0a] text-white">
        <div className="w-full">
          {/* Hero Image */}
          <div className="relative w-full min-h-[55vh] md:min-h-[75vh] overflow-hidden flex flex-col justify-end">
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-[#0a0a0a] z-10 pointer-events-none" />
            {blog.image ? (
              <img
                src={blog.image}
                alt={blog.title}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-neutral-900 to-neutral-800" />
            )}

            {/* Hero overlay */}
            <div className="relative z-20 flex flex-col justify-end px-6 md:px-12 lg:px-24 pt-32 md:pt-36 pb-16 md:pb-28 max-w-[1400px] mx-auto w-full">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm text-neutral-400">
                  <li><Link href="/" className="hover:text-yellow-400 transition-colors flex items-center gap-1"><Home className="w-3 h-3" /> Home</Link></li>
                  <li className="text-neutral-600">/</li>
                  <li><Link href="/blogs" className="hover:text-yellow-400 transition-colors">Blogs</Link></li>
                  <li className="text-neutral-600">/</li>
                  <li className="text-neutral-300 truncate max-w-[200px]">{blog.title}</li>
                </ol>
              </nav>

              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="bg-yellow-500 text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                  {blog.category}
                </span>
                <span className="text-neutral-300 text-sm font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4" /> {blog.readTime}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight max-w-4xl">
                {blog.title}
              </h1>

              <p className="mt-4 text-xs sm:text-sm text-neutral-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  Written by{" "}
                  {authorSlug ? (
                    <Link href={`/authors/${authorSlug}`} className="text-yellow-400 hover:underline font-medium">
                      {blog.author}
                    </Link>
                  ) : (
                    <strong className="text-white">{blog.author}</strong>
                  )}
                </span>
                {blog.reviewedBy && (
                  <>
                    <span className="text-neutral-500">·</span>
                    <span>
                      Reviewed by{" "}
                      {reviewerSlug ? (
                        <Link href={`/authors/${reviewerSlug}`} className="text-yellow-400 hover:underline font-medium">
                          {reviewerDetails?.name || blog.reviewedBy}
                        </Link>
                      ) : (
                        <strong className="text-white">{blog.reviewedBy}</strong>
                      )}
                    </span>
                  </>
                )}
                <span className="text-neutral-500">·</span>
                <span>Published {blog.date}</span>
                {blog.updatedAt && (
                  <>
                    <span className="text-neutral-500">·</span>
                    <span>Updated {formattedUpdatedDate}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Page Layout */}
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-30 -mt-6 pb-32 flex flex-col lg:flex-row gap-12 lg:gap-20 w-full">

            {/* Sticky Author Sidebar */}
            <aside
              aria-label="Author information"
              className="lg:w-[240px] shrink-0 lg:sticky lg:top-28 h-fit order-2 lg:order-1 flex flex-row lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-8 py-8 lg:py-0 border-t lg:border-t-0 border-white/10"
            >
              {/* Author */}
              {authorSlug ? (
                <Link
                  href={`/authors/${authorSlug}`}
                  className="group flex items-center gap-4 cursor-pointer"
                  aria-label={`View author profile for ${blog.author}`}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-black font-black text-xl shadow-lg overflow-hidden border-2 border-transparent group-hover:border-yellow-400 transition-colors shrink-0">
                    {authorDetails?.image ? (
                      <img src={authorDetails.image} alt={`Profile photo of ${blog.author}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    ) : (
                      <span>{blog.author.replace(/\(.*?\)/g, "").trim().split(/\s+/).slice(0, 2).map((n) => n[0]).join("")}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Written By</p>
                    <p className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">{blog.author}</p>
                    <p className="text-xs text-neutral-400 mt-1">{blog.date}</p>
                  </div>
                </Link>
              ) : (
                /* Author not in approved registry — display name only, no link */
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500 font-black text-xl shrink-0">
                    {blog.author.replace(/\(.*?\)/g, "").trim().split(/\s+/).slice(0, 2).map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1">Written By</p>
                    <p className="text-base font-bold text-neutral-300">{blog.author}</p>
                    <p className="text-xs text-neutral-400 mt-1">{blog.date}</p>
                  </div>
                </div>
              )}

              {/* Reviewer */}
              {blog.reviewedBy && (
                <div className="hidden lg:block w-full pt-2 border-t border-white/10">
                  <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-1.5">
                    Reviewed By
                  </p>
                  {reviewerSlug ? (
                    <Link
                      href={`/authors/${reviewerSlug}`}
                      className="text-sm font-semibold text-white hover:text-yellow-400 transition-colors block"
                    >
                      {reviewerDetails?.name || blog.reviewedBy}
                    </Link>
                  ) : (
                    <p className="text-sm font-semibold text-neutral-300">{blog.reviewedBy}</p>
                  )}
                  {reviewerDetails?.role && (
                    <p className="text-xs text-neutral-400 mt-0.5 leading-snug">{reviewerDetails.role}</p>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex lg:flex-col gap-4 mt-4">
                <button
                  aria-label="Share this article"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-yellow-400 hover:bg-yellow-400/10 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  aria-label="Bookmark this article"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-yellow-400 hover:bg-yellow-400/10 transition-all"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>

              {/* Internal Service Link */}
              {serviceLink && (
                <div className="hidden lg:block mt-6 w-full">
                  <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-3">Related Service</p>
                  <Link
                    href={serviceLink.href}
                    className="block text-sm text-yellow-400 hover:text-yellow-300 font-medium transition-colors"
                  >
                    {serviceLink.label} →
                  </Link>
                </div>
              )}
            </aside>

            {/* Article Body */}
            <article className="flex-1 min-w-0 order-1 lg:order-2">
              <div className="bg-[#111]/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 lg:p-16 shadow-[0_30px_100px_-15px_rgba(0,0,0,0.8)]">
                {!isPublished && (
                  <div className="mb-8 p-4 sm:p-5 rounded-xl bg-amber-500/10 border border-[#FFC000]/40 text-sm text-amber-100 space-y-2">
                    <strong className="text-[#FFC000] uppercase tracking-wider text-xs block">
                      Unpublished Editorial Draft · Noindex Enabled · Pending Human Approval
                    </strong>
                    <p>
                      This draft is set to <code>noindex, nofollow</code> and excluded from the sitemap, navigation, blog listings, schema lists, and related links until verification and explicit human approval.
                    </p>
                    {Array.isArray(blog.draftApprovalRequirements) && blog.draftApprovalRequirements.length > 0 && (
                      <ul className="list-disc pl-5 text-xs sm:text-sm text-amber-100/90 space-y-1 pt-1">
                        {blog.draftApprovalRequirements.map((req, rIdx) => (
                          <li key={rIdx}>{req}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {blog.disclosure && (
                  <p className="mb-6 text-xs sm:text-sm text-neutral-300 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 leading-relaxed">
                    {blog.disclosure}
                  </p>
                )}

                {blog.quickAnswer && (
                  <div className="mb-10 p-6 rounded-2xl bg-[#0B0D12] border border-[#FFC000]/30">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#FFC000] uppercase block mb-2">
                      Quick Answer
                    </span>
                    <p className="text-neutral-100 text-base sm:text-lg leading-relaxed">
                      {blog.quickAnswer}
                    </p>
                  </div>
                )}

                {/* Article content */}
                <div
                  className="prose prose-invert md:prose-lg max-w-none
                    prose-p:text-neutral-300 prose-p:leading-relaxed prose-p:font-light
                    prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
                    prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:font-[family-name:var(--font-playfair)]
                    prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-[#FFC000]
                    prose-a:text-yellow-400 prose-a:no-underline hover:prose-a:underline
                    prose-blockquote:border-l-4 prose-blockquote:border-yellow-500 prose-blockquote:bg-yellow-500/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic
                    prose-ul:text-neutral-300 prose-ol:text-neutral-300 prose-li:marker:text-yellow-400
                    prose-strong:text-white
                    [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-xs sm:[&_table]:text-sm [&_table]:my-0
                    [&_th]:bg-[#1A1D24] [&_th]:text-[#FFC000] [&_th]:font-semibold [&_th]:px-4 [&_th]:py-3.5 [&_th]:border-b [&_th]:border-white/10
                    [&_td]:px-4 [&_td]:py-3.5 [&_td]:border-b [&_td]:border-white/[0.06] [&_td]:text-neutral-200 [&_td]:align-top
                    [&_tr:nth-child(even)_td]:bg-white/[0.02]"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />

                {/* FAQ Section */}
                {blog.faqs && blog.faqs.length > 0 && (
                  <section aria-labelledby="faq-heading" className="mt-16 pt-12 border-t border-white/10">
                    <h2 id="faq-heading" className="text-2xl font-bold mb-8 text-white">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-5">
                      {blog.faqs.map((faq, idx) => (
                        <div key={idx} className="bg-[#1a1a1a] p-6 rounded-xl border border-white/5">
                          <h3 className="text-base font-bold text-yellow-400 mb-2">{faq.question}</h3>
                          <p className="text-neutral-300 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                    {/* FAQ Schema — only rendered on published articles when FAQs are visible */}
                    {isPublished && (
                      <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                          __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            "mainEntity": blog.faqs.map((faq) => ({
                              "@type": "Question",
                              "name": faq.question,
                              "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
                            })),
                          }),
                        }}
                      />
                    )}
                  </section>
                )}

                {/* Internal Service CTA */}
                {serviceLink && (
                  <div className="mt-12 p-6 bg-yellow-400/5 border border-yellow-400/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                    <div>
                      <p className="text-xs text-yellow-400 uppercase tracking-widest font-semibold mb-1">Relevant Service</p>
                      <p className="text-white font-bold">{serviceLink.label}</p>
                    </div>
                    <Link
                      href={serviceLink.href}
                      className="shrink-0 px-6 py-3 bg-yellow-400 text-black font-bold text-sm rounded-full hover:bg-yellow-300 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                )}

                {Array.isArray(blog.relatedCaseStudies) && blog.relatedCaseStudies.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mr-1">
                      Related case studies:
                    </span>
                    {blog.relatedCaseStudies.map((cs) => (
                      <Link
                        key={cs.href}
                        href={cs.href}
                        className="px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/25 text-xs text-yellow-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors"
                      >
                        {cs.label}
                      </Link>
                    ))}
                  </div>
                )}

                {Array.isArray(blog.relevantLandingSlugs) && blog.relevantLandingSlugs.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mr-1">
                      Related hubs:
                    </span>
                    {blog.relevantLandingSlugs.map((relSlug) => (
                      <Link
                        key={relSlug}
                        href={`/${relSlug}`}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-200 hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
                      >
                        /{relSlug}
                      </Link>
                    ))}
                  </div>
                )}

                {/* CTA */}
                <div className="mt-16 p-10 md:p-14 rounded-[2rem] bg-[#0a0a0c] border border-white/5 text-center relative overflow-hidden shadow-2xl shadow-black/50">
                  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none" />
                  <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter text-white">
                      Ready to scale <span className="font-serif italic font-light text-yellow-400">differently?</span>
                    </h2>
                    <p className="text-neutral-400 font-medium mb-8 max-w-md mx-auto text-base">
                      Let's discuss how design, marketing, and AI can accelerate your business growth.
                    </p>
                    <a
                      href={buildWhatsAppUrl(getWhatsAppServiceForBlog(blog))}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick({
                          page_path: `/blogs/${blog.id}`,
                          service: getWhatsAppServiceForBlog(blog),
                          cta_location: "blog_bottom_cta",
                        })
                      }
                      className="px-8 py-4 bg-yellow-400 text-black hover:bg-yellow-300 font-black uppercase tracking-widest text-sm rounded-full transition-all duration-300 inline-flex items-center gap-3"
                    >
                      Discuss Your Project <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Back Button */}
                <div className="mt-10 flex justify-center">
                  <Link
                    href="/blogs"
                    className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-neutral-300 hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/5 transition-all font-bold uppercase tracking-widest text-sm group"
                  >
                    <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    Back to Blogs
                  </Link>
                </div>
              </div>

              {/* Related Articles */}
              {relatedBlogs.length > 0 && (
                <section aria-labelledby="related-heading" className="mt-16">
                  <h2 id="related-heading" className="text-2xl font-bold mb-8 text-white">Related Articles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedBlogs.map((related) => (
                      <Link href={`/blogs/${related.id}`} key={related.id} className="group block">
                        <article
                          className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden h-full flex flex-col"
                        >
                          <div className="relative h-44 shrink-0 overflow-hidden">
                            {related.image ? (
                              <img
                                src={related.image}
                                alt={related.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full bg-neutral-800" />
                            )}
                          </div>
                          <div className="p-5 flex flex-col flex-1">
                            <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-2">{related.category}</span>
                            <h3 className="text-sm font-bold text-white leading-snug group-hover:text-yellow-400 transition-colors">
                              {related.title}
                            </h3>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
