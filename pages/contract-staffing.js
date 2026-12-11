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

const CONTRACT_FAQS = [
  {
    q: "When does contract staffing make more sense than full-time permanent hiring?",
    a: "Contract staffing is ideal when you need specialized capacity for a defined project—such as a website relaunch, ERP migration, seasonal festive ad surge, or employee leave cover—without adding permanent fixed payroll ahead of proven demand.",
  },
  {
    q: "How quickly can Bizleap deploy vetted contract specialists?",
    a: "After a 24 to 48 hour scope briefing, we typically present pre-vetted, immediately available specialists within 3 to 6 business days, allowing rapid onboarding in 1 to 2 weeks.",
  },
  {
    q: "What contract durations and billing structures are typical?",
    a: "Engagements commonly run across 3-month, 6-month, or milestone-aligned project windows with transparent monthly retainer or hourly invoicing, making budget forecasting predictable for finance and delivery leads.",
  },
  {
    q: "Can we extend a contract or convert a high-performing contractor into a full-time employee?",
    a: "Yes. Contracts can be renewed month-to-month or extended for subsequent project phases, and you can convert standout talent onto permanent payroll through clear conversion terms aligned upfront or via our Contract-to-Hire option.",
  },
  {
    q: "How do you maintain quality and IP protection during short-term engagements?",
    a: "Every specialist undergoes skills verification prior to deployment and signs strict NDA, data-security, and work-for-hire IP ownership clauses before accessing your repositories, ad accounts, or production environments.",
  },
];

export default function ContractStaffingPage() {
  const aiFeatures = [
    {
      icon: FiStar,
      title: "Agile Scaling",
      description: "Quickly ramp up or down based on current business demands.",
      delay: 0.1
    },
    {
      icon: FiStar,
      title: "Specialized Skills",
      description: "Access niche expertise for specific, short-term projects.",
      delay: 0.2
    },
    {
      icon: FiStar,
      title: "Cost Efficiency",
      description: "Reduce overhead costs associated with permanent hires.",
      delay: 0.30000000000000004
    },
    {
      icon: FiStar,
      title: "Reduced Risk",
      description: "Minimize the risks of long-term employment commitments.",
      delay: 0.4
    },
    {
      icon: FiStar,
      title: "Fast Placement",
      description: "Get the right talent in place exactly when you need them.",
      delay: 0.5
    },
    {
      icon: FiStar,
      title: "Payroll Management",
      description: "We handle all payroll and compliance for contract workers.",
      delay: 0.6000000000000001
    }
  ]

  const processSteps = [
    {
      number: "01",
      title: "Role Definition",
      description: "Understanding the specific skills and duration of the contract."
    },
    {
      number: "02",
      title: "Rapid Sourcing",
      description: "Tapping into our pool of pre-vetted contract professionals."
    },
    {
      number: "03",
      title: "Quick Placement",
      description: "Fast-tracked interviewing and immediate onboarding."
    },
    {
      number: "04",
      title: "Ongoing Support",
      description: "Continuous check-ins to ensure project success."
    }
  ]

  return (
    <>
      <Head>
        <title key="title">Contract Staffing | Bizleap</title>
        <meta name="description" content="Flexible, short-term talent for your project-based needs." key="description" />
        <meta name="keywords" content="contract staffing, temporary staffing, short-term talent" />
        <link rel="canonical" href="https://www.bizleap.in/contract-staffing" />
        <meta property="og:title" content="Contract Staffing | Bizleap" key="og:title" />
        <meta property="og:description" content="Flexible, short-term talent for your project-based needs." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/contract-staffing" key="og:url" />
        <meta name="twitter:title" content="Contract Staffing | Bizleap" key="twitter:title" />
        <meta name="twitter:description" content="Flexible, short-term talent for your project-based needs." key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://www.bizleap.in/contract-staffing#service",
              "url": "https://www.bizleap.in/contract-staffing",
              "name": "Contract Staffing",
              "description": "Flexible short-term and project-based contract staffing for software engineering, design, performance marketing, and business operations.",
              "provider": { "@id": "https://www.bizleap.in/#organization" },
              "serviceType": "Contract & Project Staffing Services",
              "areaServed": ["Nagpur", "Maharashtra", "India"],
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Staffing", "item": "https://www.bizleap.in/staffing" },
                  { "@type": "ListItem", "position": 3, "name": "Contract Staffing", "item": "https://www.bizleap.in/contract-staffing" }
                ]
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Contract Staffing Capabilities",
                "itemListElement": [
                  { "@type": "Offer", "name": "Project-Based Engineering & QA Contractors" },
                  { "@type": "Offer", "name": "Campaign Surge Creative & Media Specialists" },
                  { "@type": "Offer", "name": "Rapid Shortlisting & Rapid Onboarding" },
                  { "@type": "Offer", "name": "Flexible Contract Extensions & Conversions" }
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
              "mainEntity": CONTRACT_FAQS.map((item) => ({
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
                  <Badge variant="outline" className="mb-6">Flexible Workforce</Badge>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                    Scale Flexibly with <br />
<span className="text-yellow-500">Contract Staffing</span>
                  </h1>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                    Access highly skilled professionals on a temporary basis to meet project demands, cover leave, or manage seasonal spikes without long-term commitment.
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
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200"
                      alt="Flexible Workforce"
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
                <h2 className="text-4xl font-bold mb-6">Why Contract Staffing?</h2>
                <p className="text-gray-400 text-lg">
                  Agile workforce solutions to keep your projects on track.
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
                  <h2 className="text-4xl font-bold mb-8">The Contract <span className="text-yellow-500">Process</span></h2>
                  <p className="text-gray-400 text-lg mb-12">
                    A streamlined approach to getting you the temporary talent you need, fast.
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

        {/* Detailed Contract Guide, Roles, Industries, Timelines & FAQs (SSR-visible content) */}
        <section className="py-20 px-6 bg-gray-950 border-t border-white/10">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* What Is Contract Staffing */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  PROJECT &amp; SURGE CAPACITY
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  What Is Contract Staffing &amp; When Does Flexible Hiring Fit Best?
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-gray-300 text-base sm:text-lg leading-relaxed">
                <p>
                  Contract staffing gives businesses fast, fixed-term access to pre-vetted specialists for defined project windows, product sprints, seasonal spikes, or interim team gaps—without taking on permanent headcount obligations before long-term workload stabilizes. Your core team stays focused on strategic priorities while experienced contractors plug cleanly into immediate deliverables.
                </p>
                <p>
                  Unlike informal freelance sourcing that risks sudden disappearing acts mid-launch, Bizleap manages skill verification, confidentiality agreements, attendance reliability, and replacement continuity throughout every sprint. When temporary initiatives prove ongoing business value, companies frequently bridge contract engagements into our <Link href="/contract-to-hire" className="text-yellow-400 hover:underline">contract-to-hire program</Link>, <Link href="/permanent-placement" className="text-yellow-400 hover:underline">permanent placement</Link>, or <Link href="/remote-staffing" className="text-yellow-400 hover:underline">remote staffing</Link> via Bizleap&apos;s <Link href="/staffing" className="text-yellow-400 hover:underline">staffing practice</Link>.
                </p>
              </div>
            </div>

            {/* Roles We Hire For */}
            <div>
              <div className="max-w-3xl mb-10">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block mb-3">
                  ROLES WE DEPLOY
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Contract Specialists Ready for Immediate Sprint Execution
                </h2>
                <p className="text-gray-400 text-base sm:text-lg">
                  We deploy contract professionals who already know modern tooling, agile workflows, and production quality standards across technical, creative, and commercial tracks.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Development &amp; Migration</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Next.js, React &amp; WordPress Builders</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Shopify Store &amp; Checkout Developers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Manual &amp; Automated QA Testers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Cloud Migration &amp; API Integrators</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Campaign &amp; Creative Surge</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Festive &amp; Launch Motion Editors</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>UI/UX &amp; Landing Page Contractors</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Event Branding &amp; Packaging Designers</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Copywriters &amp; Product Catalogers</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Performance &amp; Growth</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Seasonal Meta &amp; Google Ads Specialists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Technical SEO &amp; Audit Consultants</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>GA4 &amp; Conversion Tracking Specialists</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>CRM Setup &amp; Campaign Coordinators</span></li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">Delivery &amp; Interim Leads</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Contract Scrum &amp; Project Coordinators</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Data Cleanup &amp; Excel/BI Analysts</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Short-Term Admissions / Sales Support</span></li>
                    <li className="flex items-start gap-2"><FiCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" /><span>Leave-Replacement Operations Leads</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Industries & Timelines Table */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold tracking-[0.22em] text-yellow-500 uppercase block">
                  INDUSTRIES &amp; TIMELINES
                </span>
                <h2 className="text-3xl font-bold text-white leading-tight">
                  Industries &amp; Rapid Deployment Benchmarks
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  From D2C retail surges during Diwali and end-of-season sales to IT product launches, healthcare clinic rollouts, manufacturing ERP transitions, and real estate project activations across Nagpur, Pune, Mumbai, and pan-India, contract staffing lets teams scale capacity on tight delivery schedules without compromising execution standards.
                </p>
              </div>

              <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900/40">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 bg-black/50 text-yellow-400">
                      <th className="py-3.5 px-5 font-semibold">Deployment Stage</th>
                      <th className="py-3.5 px-5 font-semibold">Typical Window</th>
                      <th className="py-3.5 px-5 font-semibold">Deliverable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80 text-gray-300">
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Sprint Scope &amp; Skill Brief</td>
                      <td className="py-3.5 px-5">24–48 Hours</td>
                      <td className="py-3.5 px-5">Finalize deliverables, stack requirements, engagement length, and rate band.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Pre-Vetted Candidate Shortlist</td>
                      <td className="py-3.5 px-5">Days 3–6</td>
                      <td className="py-3.5 px-5">Review portfolios, prior project fit, and immediate availability confirmations.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Contracting &amp; Onboarding</td>
                      <td className="py-3.5 px-5">Weeks 1–2</td>
                      <td className="py-3.5 px-5">Execute NDAs, IP clauses, environment access, and sprint kickoff.</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-medium text-white">Delivery Tracking &amp; Extensions</td>
                      <td className="py-3.5 px-5">3–12 Months</td>
                      <td className="py-3.5 px-5">Monthly check-ins with seamless extension or permanent conversion options.</td>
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
                  Contract Staffing FAQs
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {CONTRACT_FAQS.map((faq) => (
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
