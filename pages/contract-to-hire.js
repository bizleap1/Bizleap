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

export default function ContractToHirePage() {
  const aiFeatures = [
    {
      icon: FiStar,
      title: "Performance Evaluation",
      description: "Assess actual on-the-job performance before committing.",
      delay: 0.1
    },
    {
      icon: FiStar,
      title: "Cultural Assessment",
      description: "Ensure the candidate truly fits your team dynamics.",
      delay: 0.2
    },
    {
      icon: FiStar,
      title: "Budget Flexibility",
      description: "Manage headcount budgets more effectively during the trial.",
      delay: 0.30000000000000004
    },
    {
      icon: FiStar,
      title: "Seamless Transition",
      description: "Smooth conversion to permanent status when ready.",
      delay: 0.4
    },
    {
      icon: FiStar,
      title: "Reduced Hiring Mistakes",
      description: "Avoid the high costs of bad permanent hires.",
      delay: 0.5
    },
    {
      icon: FiStar,
      title: "Immediate Impact",
      description: "Get work done while evaluating for the long term.",
      delay: 0.6000000000000001
    }
  ]

  const processSteps = [
    {
      number: "01",
      title: "Initial Placement",
      description: "Setting clear expectations for the contract period."
    },
    {
      number: "02",
      title: "Performance Monitoring",
      description: "Regular check-ins on milestones and cultural fit."
    },
    {
      number: "03",
      title: "Evaluation Review",
      description: "End-of-contract assessment to decide on permanent offer."
    },
    {
      number: "04",
      title: "Conversion",
      description: "Seamlessly transitioning the candidate to your payroll."
    }
  ]

  return (
    <>
      <Head>
        <title key="title">Contract To Hire | Bizleap</title>
        <meta name="description" content="Evaluate talent on the job before making a permanent commitment." key="description" />
        <meta name="keywords" content="contract to hire, temp-to-perm, evaluation hiring" />
        <link rel="canonical" href="https://www.bizleap.in/contract-to-hire" />
        <meta property="og:title" content="Contract To Hire | Bizleap" key="og:title" />
        <meta property="og:description" content="Evaluate talent on the job before making a permanent commitment." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/contract-to-hire" key="og:url" />
        <meta name="twitter:title" content="Contract To Hire | Bizleap" key="twitter:title" />
        <meta name="twitter:description" content="Evaluate talent on the job before making a permanent commitment." key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://www.bizleap.in/contract-to-hire#service",
              "url": "https://www.bizleap.in/contract-to-hire",
              "name": "Contract To Hire",
              "description": "Evaluate talent on the job before making a permanent commitment.",
              "provider": { "@id": "https://www.bizleap.in/#organization" },
              "serviceType": "Contract-to-Hire Staffing Services",
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.bizleap.in/services" },
                  { "@type": "ListItem", "position": 3, "name": "Staffing Services", "item": "https://www.bizleap.in/staffing" },
                  { "@type": "ListItem", "position": 4, "name": "Contract To Hire", "item": "https://www.bizleap.in/contract-to-hire" }
                ]
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Contract-to-Hire Capabilities",
                "itemListElement": [
                  { "@type": "Offer", "name": "Performance Evaluation" },
                  { "@type": "Offer", "name": "Cultural Assessment" },
                  { "@type": "Offer", "name": "Budget Flexibility" },
                  { "@type": "Offer", "name": "Seamless Transition" }
                ]
              }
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
                  <Badge variant="outline" className="mb-6">Risk-Free Hiring</Badge>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                    Hire with Confidence: <br />
<span className="text-yellow-500">Contract to Hire</span>
                  </h1>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                    Mitigate hiring risks by evaluating a candidates skills and cultural fit on the job before making a permanent offer. The ultimate "try before you buy" solution.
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
                      src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200"
                      alt="Risk-Free Hiring"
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
                <h2 className="text-4xl font-bold mb-6">Why Contract to Hire?</h2>
                <p className="text-gray-400 text-lg">
                  The perfect balance of flexibility and long-term security.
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
                  <h2 className="text-4xl font-bold mb-8">The Trial <span className="text-yellow-500">Period</span></h2>
                  <p className="text-gray-400 text-lg mb-12">
                    How we manage the transition from contract to permanent employee.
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
