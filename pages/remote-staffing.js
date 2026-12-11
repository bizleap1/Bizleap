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

const REMOTE_FAQS = [
  {
    q: "How does Bizleap ensure remote employees work effectively across different time zones?",
    a: "During discovery, we establish mandatory overlapping core hours (typically 4 to 6 hours daily with your team in India, the US, UK, UAE, or Singapore), asynchronous stand-up habits in Slack/Linear/Jira, and reliable home-office connectivity before any candidate is shortlisted.",
  },
  {
    q: "What is the typical timeline to hire a dedicated remote specialist through Bizleap?",
    a: "Alignment on the role scorecard and collaboration window takes 1 to 3 business days, the first curated remote shortlist arrives within 5 to 10 days, and most distributed hires onboard seamlessly within 2 to 4 weeks depending on notice periods.",
  },
  {
    q: "Which roles perform best under a dedicated remote staffing model?",
    a: "Full-stack and Next.js web engineering, mobile development, QA automation, UI/UX and brand design, technical SEO, performance marketing (Meta and Google Ads), AI workflow automation, and digital operations integrate cleanly into remote-first teams.",
  },
  {
    q: "How do you manage onboarding, IT readiness, and security for remote hires?",
    a: "Before Day 1, we coordinate tool access checklists, NDA and IP-assignment readiness, security hygiene verification, and clear 30-60-90 day performance milestones alongside scheduled check-ins to prevent early remote isolation.",
  },
  {
    q: "Can startups and SMEs combine remote staffing with permanent or contract-to-hire options?",
    a: "Yes. Many growing companies start by hiring dedicated distributed specialists remotely and combine our Remote Staffing model with Contract-to-Hire or Permanent Placement as specific departments expand.",
  },
];

export default function RemoteStaffingPage() {
  const aiFeatures = [
    {
      icon: FiStar,
      title: "Global Talent Pool",
      description: "Access skills that might be scarce in your local market.",
      delay: 0.1
    },
    {
      icon: FiStar,
      title: "Cost Optimization",
      description: "Leverage geographical arbitrage for better ROI.",
      delay: 0.2
    },
    {
      icon: FiStar,
      title: "24/7 Productivity",
      description: "Build teams across time zones for round-the-clock operations.",
      delay: 0.30000000000000004
    },
    {
      icon: FiStar,
      title: "Scalable Infrastructure",
      description: "We provide the tools for seamless remote collaboration.",
      delay: 0.4
    },
    {
      icon: FiStar,
      title: "Compliance & Payroll",
      description: "Navigating international labor laws and payments for you.",
      delay: 0.5
    },
    {
      icon: FiStar,
      title: "Dedicated Support",
      description: "Ongoing management to ensure high remote engagement.",
      delay: 0.6000000000000001
    }
  ]

  const processSteps = [
    {
      number: "01",
      title: "Global Sourcing",
      description: "Identifying top remote talent across targeted regions."
    },
    {
      number: "02",
      title: "Remote-Ready Vetting",
      description: "Assessing communication skills and self-management."
    },
    {
      number: "03",
      title: "Tech Setup",
      description: "Ensuring candidates have the right infrastructure to work securely."
    },
    {
      number: "04",
      title: "Integration",
      description: "Fostering culture and connection within your distributed team."
    }
  ]

  return (
    <>
      <Head>
        <title key="title">Remote Staffing | Bizleap</title>
        <meta name="description" content="Access a global pool of remote experts for your business." key="description" />
        <meta name="keywords" content="remote staffing, virtual teams, global talent, offshore" />
        <link rel="canonical" href="https://www.bizleap.in/remote-staffing" />
        <meta property="og:title" content="Remote Staffing | Bizleap" key="og:title" />
        <meta property="og:description" content="Access a global pool of remote experts for your business." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/remote-staffing" key="og:url" />
        <meta name="twitter:title" content="Remote Staffing | Bizleap" key="twitter:title" />
        <meta name="twitter:description" content="Access a global pool of remote experts for your business." key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://www.bizleap.in/remote-staffing#service",
              "url": "https://www.bizleap.in/remote-staffing",
              "name": "Remote Staffing",
              "description": "Access a vetted pool of dedicated remote engineers, designers, marketers, and digital specialists aligned to your timezone and workflows.",
              "provider": { "@id": "https://www.bizleap.in/#organization" },
              "serviceType": "Remote & Virtual Staffing Services",
              "areaServed": ["Nagpur", "Maharashtra", "India", "Global"],
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Staffing", "item": "https://www.bizleap.in/staffing" },
                  { "@type": "ListItem", "position": 3, "name": "Remote Staffing", "item": "https://www.bizleap.in/remote-staffing" }
                ]
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Remote Staffing Capabilities",
                "itemListElement": [
                  { "@type": "Offer", "name": "Dedicated Remote Engineers & Developers" },
                  { "@type": "Offer", "name": "Timezone-Aligned Screening" },
                  { "@type": "Offer", "name": "Async Communication & Tool Readiness Verification" },
                  { "@type": "Offer", "name": "Distributed Onboarding & Retention Check-ins" }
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
              "mainEntity": REMOTE_FAQS.map((item) => ({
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
                  <Badge variant="outline" className="mb-6">Global Talent</Badge>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                    Build Virtual Teams with <br />
<span className="text-yellow-500">Remote Staffing</span>
                  </h1>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                    Break down geographical barriers and access top-tier talent from around the world. We help you build highly skilled, collaborative virtual teams.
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
                      src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1200"
                      alt="Global Talent"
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
                <h2 className="text-4xl font-bold mb-6">Remote Team Benefits</h2>
                <p className="text-gray-400 text-lg">
                  Unlock the power of a borderless workforce.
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
                  <h2 className="text-4xl font-bold mb-8">Building <span className="text-yellow-500">Virtual Teams</span></h2>
                  <p className="text-gray-400 text-lg mb-12">
                    Our proven framework for establishing successful remote workforces.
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

        {/* Detailed Remote Guide, Roles, Industries, Timelines & FAQs (SSR-visible content) */}
        <section className="py-20 px-6 bg-gray-950 border-t border-white/10">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* What Is Remote Staffing */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  BORDERLESS EXECUTION
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  What Is Remote Staffing &amp; When Should Businesses Build Virtual Teams?
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-gray-300 text-base sm:text-lg leading-relaxed">
                <p>
                  Remote staffing pairs your organization with dedicated specialists who work exclusively inside your workflows—joining your Slack channels, sprint boards, Git repositories, and analytics dashboards without requiring physical relocation to a metro office. Unlike fragmented gig marketplaces where contractors split focus across six clients at once, remote staffing provides committed team members vetted specifically for self-directed execution, written communication clarity, and timezone overlap.
                </p>
                <p>
                  Growing companies across India, the UK, the US, and the UAE turn to remote staffing when local talent supply is scarce, office space overhead slows expansion, or engineering and growth roles require niche expertise faster than traditional relocation permits. You can also combine distributed hiring with <Link href="/permanent-placement" className="text-yellow-400 hover:underline">permanent placement</Link>, <Link href="/contract-staffing" className="text-yellow-400 hover:underline">contract staffing</Link>, or <Link href="/contract-to-hire" className="text-yellow-400 hover:underline">contract-to-hire pipelines</Link> via Bizleap&apos;s <Link href="/staffing" className="text-yellow-400 hover:underline">full staffing practice</Link>.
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
                  Dedicated Remote Talent Across Tech, Design, Marketing &amp; Operations
                </h2>
                <p className="text-gray-400 text-base sm:text-lg">
                  Every candidate undergoes practical domain evaluation alongside remote-readiness checks covering async documentation, video collaboration, and reliable workstation infrastructure.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Engineering &amp; QA</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>React, Next.js &amp; Frontend Developers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Node.js, Python &amp; API Engineers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>DevOps, SRE &amp; Cloud Specialists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Automated QA &amp; Test Engineers</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Design &amp; Creative</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Remote UI/UX &amp; Figma Designers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Social Content &amp; Ad Graphic Designers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Short-Form Video &amp; Reels Editors</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Presentation &amp; Brand Collateral Leads</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Digital Growth &amp; SEO</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Meta &amp; Google Ads Media Buyers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Technical SEO &amp; Content Strategists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>CRM &amp; Lifecycle Email Specialists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Remote SDRs &amp; Lead Qualifiers</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">AI, Data &amp; Back-Office</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>LLM Integration &amp; Prompt Engineers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>GA4, BI &amp; Reporting Analysts</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Virtual Executive &amp; Ops Coordinators</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Customer Success &amp; Support Leads</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Industries & Remote Timelines */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block">
                  INDUSTRIES &amp; TIMELINES
                </span>
                <h2 className="text-3xl font-bold text-white leading-tight">
                  Industries Building Distributed Teams Across India &amp; Globally
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  We partner with VC-backed SaaS startups, D2C e-commerce brands, digital agencies, FinTech platforms, healthcare-tech providers, and distributed B2B service firms across Maharashtra, Bengaluru, Delhi NCR, and international hubs. Every shortlist screens for clear English communication, structured async handoffs, NDA/IP readiness, and predictable shift overlap so remote specialists contribute rapidly without micromanagement.
                </p>
              </div>

              <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900/40">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 bg-black/50 text-yellow-400">
                      <th className="py-3.5 px-5 font-semibold">Remote Hiring Stage</th>
                      <th className="py-3.5 px-5 font-semibold">Typical Timeline</th>
                      <th className="py-3.5 px-5 font-semibold">Key Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80 text-gray-300">
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Workflow &amp; Timezone Brief</td>
                      <td className="py-3.5 px-5">Days 1–3</td>
                      <td className="py-3.5 px-5">Lock stack requirements, overlap hours, compensation band, and tools.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Remote Vetting &amp; Shortlist</td>
                      <td className="py-3.5 px-5">Days 4–10</td>
                      <td className="py-3.5 px-5">Assess technical ability, async communication, and home-office stability.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Client Interviews &amp; Offer</td>
                      <td className="py-3.5 px-5">Weeks 2–3</td>
                      <td className="py-3.5 px-5">Coordinate video panels, live exercises, references, and final offer acceptance.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Security &amp; Onboarding Setup</td>
                      <td className="py-3.5 px-5">Days 14–28</td>
                      <td className="py-3.5 px-5">Align NDAs, tool provisioning, sprint expectations, and early retention check-ins.</td>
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
                  Remote Staffing FAQs
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {REMOTE_FAQS.map((faq) => (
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
