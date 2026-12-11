'use client'

import { useRef } from "react"
import Head from "next/head";
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { FiCheck, FiArrowRight, FiCpu, FiBarChart2, FiZap, FiSettings, FiStar, FiSearch } from "react-icons/fi"

// ------------------- Badge Component -------------------
function Badge({ children, variant = "secondary", className = "" }) {
  const base = "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 mr-2 mb-2"
  const colors = {
    default: "bg-white text-black border-transparent",
    secondary: "bg-gray-700 text-white border-transparent",
    outline: "border-gray-400 text-white bg-transparent",
  }
  return <span className={`${base} ${colors[variant]} ${className}`}>{children}</span>
}

// ------------------- InView Scroll Reveal -------------------
function ScrollReveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: "0px 0px -150px 0px", once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)", transition: { delay, duration: 0.6 } }
          : {}
      }
    >
      {children}
    </motion.div>
  )
}

// ------------------- Service Card Component -------------------
function ServiceCard({ icon: Icon, title, description, delay }) {
  return (
    <ScrollReveal delay={delay}>
      <div className="group p-8 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 h-full flex flex-col">
        <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          {Icon && <Icon className="w-7 h-7 text-yellow-500" />}
        </div>
        <h3 className="text-2xl font-semibold mb-4 group-hover:text-yellow-400 transition-colors">{title}</h3>
        <p className="text-gray-400 leading-relaxed flex-1">{description}</p>
      </div>
    </ScrollReveal>
  )
}

const PERMANENT_FAQS = [
  {
    q: "How is permanent placement different from contract staffing or contract-to-hire?",
    a: "In permanent placement, the candidate joins directly on your company's full-time payroll from day one with long-term employee benefits and growth paths. Contract staffing focuses on fixed-duration project needs, while contract-to-hire includes an evaluation period before transitioning an individual onto your permanent payroll.",
  },
  {
    q: "How long does it typically take to close a permanent hire through Bizleap?",
    a: "Initial discovery and competency calibration take 2 to 3 business days, with the first vetted shortlist typically shared within 7 to 14 days depending on role seniority. Total time-to-offer usually ranges between 2 and 4 weeks for mid-level specialists and 4 to 6 weeks for niche leadership or specialized engineering roles, plus notice period alignment.",
  },
  {
    q: "What happens if a permanently placed employee resigns within the initial months?",
    a: "Bizleap's permanent placement engagements include a defined replacement guarantee window (typically up to 90 days post-joining, tailored in your agreement). If a placed hire exits or does not clear the agreed probation milestone during that period, we source a qualified replacement at no extra placement fee.",
  },
  {
    q: "Do you source passive candidates who are not actively browsing job portals?",
    a: "Yes. Relying solely on inbound job-board applicants often misses proven senior talent. Our talent team conducts direct market mapping, outreach across targeted companies and communities, portfolio vetting, and salary calibration to engage high-performing passive professionals.",
  },
  {
    q: "Can Bizleap screen technical, UI/UX design, and digital marketing candidates effectively?",
    a: "Because Bizleap operates a 35+ member studio across software engineering, UI/UX design, SEO, branding, and paid performance marketing, our specialist leads help calibrate technical test expectations, portfolio reviews, and practical problem-solving benchmarks before you spend leadership interview hours.",
  },
  {
    q: "Which cities and work models do you recruit for?",
    a: "From our Nagpur headquarters, we manage permanent searches across Nagpur, Pune, Mumbai, Bengaluru, Delhi NCR, and pan-India talent markets—supporting on-site, hybrid, and remote full-time teams.",
  },
];

export default function PermanentPlacementPage() {
  const aiFeatures = [
    {
      icon: FiStar,
      title: "Dedicated Search",
      description: "Proactive headhunting for the best passive candidates.",
      delay: 0.1
    },
    {
      icon: FiStar,
      title: "Cultural Fit",
      description: "Deep behavioral assessments to ensure long-term harmony.",
      delay: 0.2
    },
    {
      icon: FiStar,
      title: "Reduced Turnover",
      description: "Focusing on retention through better initial matching.",
      delay: 0.30000000000000004
    },
    {
      icon: FiStar,
      title: "Employer Branding",
      description: "Representing your company positively in the talent market.",
      delay: 0.4
    },
    {
      icon: FiStar,
      title: "Salary Negotiation",
      description: "Expert mediation to secure talent within your budget.",
      delay: 0.5
    },
    {
      icon: FiStar,
      title: "Guarantee Period",
      description: "Peace of mind with our replacement guarantee program.",
      delay: 0.6000000000000001
    }
  ]

  const processSteps = [
    {
      number: "01",
      title: "Deep Discovery",
      description: "Understanding your company DNA and the role requirements."
    },
    {
      number: "02",
      title: "Targeted Headhunting",
      description: "Identifying and engaging the best talent in the market."
    },
    {
      number: "03",
      title: "Rigorous Evaluation",
      description: "Multi-stage interviews and skill verifications."
    },
    {
      number: "04",
      title: "Placement & Follow-up",
      description: "Ensuring long-term success post-hire."
    }
  ]

  return (
    <>
      <Head>
        <title key="title">Permanent Placement | Bizleap</title>
        <meta name="description" content="Dedicated professionals committed to your long-term success." key="description" />
        <meta name="keywords" content="permanent placement, full-time hire, direct hire" />
        <link rel="canonical" href="https://www.bizleap.in/permanent-placement" />
        <meta property="og:title" content="Permanent Placement | Bizleap" key="og:title" />
        <meta property="og:description" content="Dedicated professionals committed to your long-term success." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/permanent-placement" key="og:url" />
        <meta name="twitter:title" content="Permanent Placement | Bizleap" key="twitter:title" />
        <meta name="twitter:description" content="Dedicated professionals committed to your long-term success." key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://www.bizleap.in/permanent-placement#service",
              "url": "https://www.bizleap.in/permanent-placement",
              "name": "Permanent Placement",
              "description": "Dedicated full-time recruitment and permanent placement services for technology, design, marketing, and operations roles.",
              "provider": { "@id": "https://www.bizleap.in/#organization" },
              "serviceType": "Permanent Placement & Direct Recruitment",
              "areaServed": ["Nagpur", "Maharashtra", "India"],
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Staffing", "item": "https://www.bizleap.in/staffing" },
                  { "@type": "ListItem", "position": 3, "name": "Permanent Placement", "item": "https://www.bizleap.in/permanent-placement" }
                ]
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Permanent Placement Services",
                "itemListElement": [
                  { "@type": "Offer", "name": "Executive & Specialist Headhunting" },
                  { "@type": "Offer", "name": "Technical & Portfolio Screening" },
                  { "@type": "Offer", "name": "Cultural Fit & Retention Assessment" },
                  { "@type": "Offer", "name": "Compensation Negotiation & Notice Management" },
                  { "@type": "Offer", "name": "Replacement Guarantee Coverage" }
                ]
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": PERMANENT_FAQS.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": item.a,
                },
              })),
            })
          }}
        />
      </Head>
      
      <main className="bg-black text-white min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-purple-500/5"></div>
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
              <div>
                <ScrollReveal>
                  <Badge variant="outline" className="mb-6">Long-term Growth</Badge>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                    Secure Top Talent with <br />
<span className="text-yellow-500">Permanent Placement</span>
                  </h1>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                    Find dedicated, full-time employees who will grow with your business and contribute to your long-term vision and success.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.3}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/contact"
                      className="px-8 py-4 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 flex items-center gap-2 text-lg"
                    >
                      Get Started <FiArrowRight />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
              <div className="relative">
                <ScrollReveal delay={0.4}>
                  <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl aspect-[4/3] md:aspect-[5/4] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200"
                      alt="Long-term Growth"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-bold mb-6">Permanent Hiring Benefits</h2>
                <p className="text-gray-400 text-lg">
                  Building the foundation of your company with the right people.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aiFeatures.map((feature, index) => (
                <ServiceCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 px-6 bg-black">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <ScrollReveal>
                  <h2 className="text-4xl font-bold mb-8">The Permanent <span className="text-yellow-500">Search</span></h2>
                  <p className="text-gray-400 text-lg mb-12">
                    A comprehensive methodology to find your next key team member.
                  </p>
                </ScrollReveal>

                <div className="space-y-8">
                  {processSteps.map((step, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                      <div className="flex gap-6 items-start">
                        <div className="text-4xl font-bold text-yellow-500/30 font-mono leading-none">{step.number}</div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                          <p className="text-gray-400 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <ScrollReveal delay={0.4}>
                  <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-2xl">
                    <Image
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                      alt="Team Collaboration"
                      width={600}
                      height={800}
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                      <div className="text-yellow-500 font-bold mb-2">Did you know?</div>
                      <p className="text-sm text-gray-300">Companies with highly engaged teams see a 21% increase in profitability. The right hire changes everything.</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Overview, Roles, Industries, Timelines & FAQs (SSR-visible content) */}
        <section className="py-20 px-6 bg-gray-950 border-t border-white/10">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* What Permanent Placement Is */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  DIRECT FULL-TIME RECRUITMENT
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  What Is Permanent Placement &amp; When Should You Choose It?
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-gray-300 text-base sm:text-lg leading-relaxed">
                <p>
                  Permanent placement is a direct hiring model where Bizleap identifies, vets, and introduces qualified professionals who join directly on your company&apos;s full-time payroll. Unlike short-term vendor engagements, permanent hiring focuses on intellectual property retention, team ownership, and long-term capability building across core departments.
                </p>
                <p>
                  Businesses typically choose permanent placement over <Link href="/contract-staffing" className="text-yellow-400 hover:underline">contract staffing</Link> or <Link href="/remote-staffing" className="text-yellow-400 hover:underline">remote staffing</Link> when filling roles tied closely to product roadmaps, revenue accountability, engineering leadership, or institutional knowledge. Every bad full-time hire costs months of delayed execution and recruiting spend—which is why structured discovery, domain screening, and notice-period tracking matter from the initial brief onward. If you want an evaluation sprint before converting a candidate to payroll, our <Link href="/contract-to-hire" className="text-yellow-400 hover:underline">contract-to-hire model</Link> complements direct recruitment seamlessly.
                </p>
              </div>
            </div>

            {/* Roles We Hire For */}
            <div>
              <div className="max-w-3xl mb-10">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  ROLES WE HIRE FOR
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Full-Time Talent Across Engineering, Design, Growth &amp; Operations
                </h2>
                <p className="text-gray-400 text-base sm:text-lg">
                  Because Bizleap operates its own digital marketing, UI/UX, and software engineering teams, we assess practical craft and portfolio quality rather than matching resume keywords alone.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Engineering &amp; Cloud</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Full-Stack, React &amp; Next.js Engineers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Node.js, Python &amp; Backend Architects</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Mobile App &amp; QA Automation Leads</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>DevOps, Security &amp; Cloud Specialists</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Product &amp; Creative Design</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>UI/UX &amp; Product Designers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Brand Identity &amp; Visual Directors</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Motion Designers &amp; Reels Editors</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Design System &amp; Conversion Leads</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Marketing &amp; Revenue</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Performance &amp; Meta/Google Ads Leads</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Technical SEO &amp; Content Strategists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Social Media &amp; Brand Managers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>B2B Inside Sales &amp; Account Executives</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Data, AI &amp; Operations</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>AI Workflow &amp; Automation Engineers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Data Analysts &amp; CRM Administrators</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Project, Delivery &amp; Ops Managers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Department Heads &amp; Startup Generalists</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Industries & Hiring Timelines */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block">
                  INDUSTRIES &amp; COVERAGE
                </span>
                <h2 className="text-3xl font-bold text-white leading-tight">
                  Industries We Serve Across Nagpur, Maharashtra &amp; India
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  Our recruitment practice supports high-growth startups, mid-sized SMEs, and regional enterprises across IT &amp; SaaS products, D2C &amp; retail brands, healthcare &amp; diagnostics networks, real estate &amp; infrastructure groups, financial services, and educational institutions. Whether you are building an on-site team in Nagpur, expanding commercial teams in Pune and Mumbai, or hiring remote specialists across India, we align candidates to your real salary bands and reporting structure.
                </p>
              </div>

              <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900/40">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 bg-black/50 text-yellow-400">
                      <th className="py-3.5 px-5 font-semibold">Hiring Milestone</th>
                      <th className="py-3.5 px-5 font-semibold">Typical Window</th>
                      <th className="py-3.5 px-5 font-semibold">What Happens</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80 text-gray-300">
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Role Calibration &amp; Scorecard</td>
                      <td className="py-3.5 px-5">Days 1–3</td>
                      <td className="py-3.5 px-5">Define non-negotiable skills, salary range, work mode, and team dynamics.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Market Mapping &amp; Outreach</td>
                      <td className="py-3.5 px-5">Days 4–10</td>
                      <td className="py-3.5 px-5">Direct headhunting across passive talent pools alongside pre-screened networks.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Curated Shortlist &amp; Interviews</td>
                      <td className="py-3.5 px-5">Days 8–18</td>
                      <td className="py-3.5 px-5">Deliver vetted profiles with evaluation notes and coordinate interview rounds.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Offer Closure &amp; Notice Tracking</td>
                      <td className="py-3.5 px-5">Weeks 3–6+</td>
                      <td className="py-3.5 px-5">Mediate compensation expectations, verify references, and prevent counter-offer drop-offs.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Retention Guarantee Support</td>
                      <td className="py-3.5 px-5">First 90 Days</td>
                      <td className="py-3.5 px-5">Onboarding check-ins plus replacement coverage if an early exit occurs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="pt-8 border-t border-white/10">
              <div className="max-w-3xl mb-10">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Permanent Placement FAQs
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {PERMANENT_FAQS.map((faq) => (
                  <div
                    key={faq.q}
                    className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800"
                  >
                    <h3 className="text-lg font-bold text-yellow-400 mb-2.5">{faq.q}</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      {/* Explore More Solutions */}
      <section className="py-24 px-6 bg-black border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-3">Explore More <span className="text-yellow-500">Solutions</span></h2>
                <p className="text-gray-400">Discover other high-impact services we offer to accelerate your brand&apos;s growth.</p>
              </div>
              <Link href="/services" className="mt-4 md:mt-0 flex items-center gap-2 text-yellow-500 hover:text-white transition-colors font-semibold group">
                All Services <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <ScrollReveal delay={0}>
              <Link href="/webdesign" className="group block p-6 rounded-2xl bg-gray-900/40 border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 h-full flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-yellow-400 transition-colors">UI/UX & Web Design</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Intuitive, visually stunning, and conversion-focused custom websites.</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-yellow-500 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <FiArrowRight />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <Link href="/brandidentity" className="group block p-6 rounded-2xl bg-gray-900/40 border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 h-full flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-yellow-400 transition-colors">Brand Identity Design</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Memorable logos, cohesive systems, and guidelines that stand out.</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-yellow-500 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <FiArrowRight />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Link href="/socialmedia" className="group block p-6 rounded-2xl bg-gray-900/40 border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 h-full flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-yellow-400 transition-colors">Social Media Marketing</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Organic content curation, paid campaigns, and organic growth.</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-yellow-500 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <FiArrowRight />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.15000000000000002}>
              <Link href="/seowebsite" className="group block p-6 rounded-2xl bg-gray-900/40 border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 h-full flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-yellow-400 transition-colors">SEO & Website Audits</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Technical audits, speed optimization, and search rankings.</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-yellow-500 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <FiArrowRight />
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

    </main>
    </>
  )
}
