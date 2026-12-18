"use client";
import { useState } from "react";
import Head from "next/head";
import { BUSINESS_INFO } from "../lib/businessInfo";
import { trackEvent } from "../lib/analytics";
import { buildWhatsAppUrl, trackWhatsAppClick, WHATSAPP_NUMBER_DISPLAY } from "../lib/whatsapp";
import { FiMapPin, FiPhone, FiMail, FiArrowRight, FiBriefcase, FiMessageSquare, FiExternalLink } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"] });

const NAGPUR = BUSINESS_INFO.locations.nagpur;
const PUNE = BUSINESS_INFO.locations.pune;

const BRANCHES = [
  {
    id: "nagpur",
    city: NAGPUR.city,
    subtitle: NAGPUR.subtitle,
    address: NAGPUR.fullAddress,
    phone: NAGPUR.phone,
    phoneHref: NAGPUR.phoneHref,
    gbpUrl: NAGPUR.gbpUrl,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_INFO.mapsQuery)}&output=embed`,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.mapsQuery)}`,
  },
  {
    id: "pune",
    city: PUNE.city,
    subtitle: PUNE.subtitle,
    address: PUNE.fullAddress,
    phone: PUNE.phone,
    phoneHref: PUNE.phoneHref,
    gbpUrl: PUNE.gbpUrl,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(PUNE.fullAddress)}&output=embed`,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PUNE.fullAddress)}`,
  },
  {
    id: "mumbai",
    city: "Mumbai",
    subtitle: "Bizleap Brand & Media",
    address: "Tulsi Vihar, Bandra East, Worli, Mumbai, Maharashtra 400018",
    mapEmbedUrl: "https://www.google.com/maps?q=Tulsi+Vihar,+Bandra+East,+Worli,+Mumbai,+Maharashtra+400018&output=embed",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Tulsi+Vihar,+Bandra+East,+Worli,+Mumbai,+Maharashtra+400018",
  },
];

export default function ContactPage() {
  const [formType, setFormType] = useState("project"); // 'project' or 'career'
  const [status, setStatus] = useState("idle"); // 'idle', 'submitting', 'submitted'
  const [errorMessage, setErrorMessage] = useState("");
  const [projectConsent, setProjectConsent] = useState(false);
  const [careerConsent, setCareerConsent] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const [requestId, setRequestId] = useState("");

  const handleSubmit = async (e, type) => {
    e.preventDefault();
    if (status === "submitting") return;
    setErrorMessage("");

    const isCareer = type === "career";
    const hasConsent = isCareer ? careerConsent : projectConsent;
    if (!hasConsent) {
      setErrorMessage("Please agree to be contacted regarding your inquiry.");
      return;
    }

    const activeRequestId =
      requestId ||
      (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `contact_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`);
    if (!requestId) setRequestId(activeRequestId);

    setStatus("submitting");

    const formData = new FormData(e.target);
    const payload = {
      requestId: activeRequestId,
      inquiryType: isCareer ? "career_application" : "project_enquiry",
      firstName: formData.get("firstName") || "",
      lastName: formData.get("lastName") || "",
      fullName: formData.get("fullName") || "",
      email: formData.get("email") || "",
      phone: formData.get("phone") || "",
      role: formData.get("role") || "",
      portfolio: formData.get("portfolio") || "",
      message: formData.get("message") || "",
      coverLetter: formData.get("coverLetter") || "",
      branchSelected: selectedBranch?.id || "nagpur",
      sourcePage: "/contact",
      consent: true,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.leadSaved) {
        setStatus("idle");
        setErrorMessage(
          data?.error || `Unable to store your submission right now. Please call ${BUSINESS_INFO.primaryPhone} or WhatsApp ${WHATSAPP_NUMBER_DISPLAY}.`
        );
        return;
      }

      if (!data.idempotentDuplicate) {
        trackEvent(
          isCareer ? "career_application_submitted" : "generate_lead",
          {
            inquiry_type: isCareer ? "career_application" : "project_enquiry",
            source_page: "/contact",
            branch_selected: selectedBranch?.id || "nagpur",
          },
          { eventId: data.referenceId || activeRequestId }
        );
      }

      setStatus("submitted");
      setRequestId("");
      setTimeout(() => {
        setStatus("idle");
        setProjectConsent(false);
        setCareerConsent(false);
        e.target.reset();
      }, 5000);
    } catch {
      setStatus("idle");
      setErrorMessage("Network error while sending your details. Please try again or call +91 93071 98119.");
    }
  };

  return (
    <>
      <Head>
        <title key="title">Contact Bizleap – Digital Marketing Agency, Nagpur</title>
        <meta name="description" content="Get in touch with Bizleap to discuss digital marketing, web development, branding, or creative solutions tailored to your business goals." key="description" />
        <link rel="canonical" href="https://www.bizleap.in/contact" />
        <meta property="og:title" content="Contact Bizleap – Digital Marketing Agency, Nagpur" key="og:title" />
        <meta property="og:description" content="Get in touch with Bizleap to discuss digital marketing, web development, branding, or creative solutions tailored to your business goals." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/contact" key="og:url" />
        <meta name="twitter:title" content="Contact Bizleap – Digital Marketing Agency, Nagpur" key="twitter:title" />
        <meta name="twitter:description" content="Get in touch with Bizleap to discuss digital marketing, web development, branding, or creative solutions tailored to your business goals." key="twitter:description" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "@id": "https://www.bizleap.in/contact#webpage",
              url: "https://www.bizleap.in/contact",
              name: "Contact Bizleap – Digital Marketing Agency, Nagpur",
              description: "Get in touch with Bizleap to discuss digital marketing, web development, branding, or creative solutions tailored to your business goals.",
              isPartOf: { "@id": "https://www.bizleap.in/#website" },
              about: { "@id": "https://www.bizleap.in/#organization" },
              mainEntity: { "@id": "https://www.bizleap.in/#organization" },
              mentions: [
                {
                  "@type": "LocalBusiness",
                  "@id": PUNE.entityId,
                  name: PUNE.publicName,
                  telephone: PUNE.phone,
                  url: PUNE.websiteUrl,
                  hasMap: PUNE.gbpUrl,
                },
              ],
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bizleap.in/" },
                  { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.bizleap.in/contact" },
                ],
              },
            }),
          }}
        />
      </Head>

      <div className={`relative overflow-x-hidden min-h-screen bg-black text-white pt-32 pb-24 selection:bg-yellow-500/30 selection:text-white ${inter.className}`}>
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-yellow-500/15 blur-[150px] rounded-full pointer-events-none z-0" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <h1 className={`text-5xl md:text-7xl tracking-tight mb-6 ${playfair.className}`}>
              Get in <span className="italic text-yellow-500">Touch.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Start an instant conversation with Bizleap on WhatsApp, call our Nagpur or Pune teams directly, or submit a career application below.
            </p>
          </motion.div>

          {/* Primary WhatsApp Business Enquiry Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mb-6 p-7 sm:p-9 rounded-[32px] bg-gradient-to-br from-[#0B1410] via-[#0A0D0B] to-[#0A0A0A] border border-green-500/30"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-green-400 mb-3">
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Primary Enquiry Channel · WhatsApp Business</span>
                </div>
                <h2 className={`text-2xl sm:text-3xl font-bold text-white mb-2 ${playfair.className}`}>
                  Chat directly with Bizleap on WhatsApp
                </h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  No mandatory website form required. Pick a topic below to open WhatsApp ({WHATSAPP_NUMBER_DISPLAY}) with a ready message—you review and send it whenever you&apos;re ready.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl("digital_marketing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      page_path: "/contact",
                      service: "digital_marketing",
                      cta_location: "contact_primary_hero",
                      branch: selectedBranch?.id === "pune" ? "pune" : "nagpur",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm sm:text-base transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5 shrink-0" />
                  <span>Chat with Our Team</span>
                </a>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "SEO Services", service: "seo" },
                    { label: "Meta Ads", service: "meta_ads" },
                    { label: "Web Design", service: "web_development" },
                    { label: "Pune Office", service: "pune", branch: "pune" },
                  ].map((chip) => (
                    <a
                      key={chip.service}
                      href={buildWhatsAppUrl(chip.service)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick({
                          page_path: "/contact",
                          service: chip.service,
                          cta_location: "contact_quick_topic",
                          ...(chip.branch ? { branch: chip.branch } : {}),
                        })
                      }
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-green-400/60 text-xs text-gray-200 hover:text-green-300 transition-colors"
                    >
                      {chip.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phone & Secondary Email Cards Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
          >
            {/* Phone Card */}
            <div className="p-8 rounded-[32px] bg-[#0a0a0a] border border-white/5 hover:border-yellow-500/30 hover:bg-[#0f0f0f] transition-all duration-300 group flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-colors shrink-0">
                  <FiPhone className="text-xl text-white group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-medium">Call Us Directly</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-1 pl-16">{BUSINESS_INFO.hoursLabel}</p>
              <div className="flex flex-col gap-1.5 pl-16">
                <a
                  href={NAGPUR.phoneHref}
                  onClick={() => trackEvent("cta_call_clicked", { location: "contact_page", branch: "nagpur" })}
                  className="text-white font-medium hover:text-yellow-500 transition-colors w-fit"
                >
                  {NAGPUR.phone} <span className="text-xs text-gray-400 font-normal">· Nagpur HQ</span>
                </a>
                <a
                  href={PUNE.phoneHref}
                  onClick={() => trackEvent("cta_call_clicked", { location: "contact_page", branch: "pune" })}
                  className="text-white font-medium hover:text-yellow-500 transition-colors w-fit"
                >
                  {PUNE.phone} <span className="text-xs text-gray-400 font-normal">· Pune Branch</span>
                </a>
              </div>
            </div>

            {/* Email Card (Secondary) */}
            <div className="p-8 rounded-[32px] bg-[#0a0a0a] border border-white/5 hover:border-yellow-500/30 hover:bg-[#0f0f0f] transition-all duration-300 group flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-colors shrink-0">
                  <FiMail className="text-xl text-white group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-medium">Email Us (Secondary)</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-1 pl-16">Prefer email or sharing detailed RFP documents? Write to us anytime.</p>
              <div className="pl-16">
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-white hover:text-yellow-500 transition-colors font-medium">{BUSINESS_INFO.email}</a>
              </div>
            </div>
          </motion.div>

          {/* Visit Us / Branches Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mb-12"
          >
            <div className="p-8 md:p-10 rounded-[32px] bg-[#0a0a0a] border border-white/5 hover:border-yellow-500/30 transition-colors duration-300 group">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-colors shrink-0">
                  <FiMapPin className="text-xl text-white group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-medium">Visit Us</h3>
                  <p className="text-gray-400 text-sm">Come say hello at our offices.</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
                {BRANCHES.map((branch, index) => {
                  const isSelected = selectedBranch.id === branch.id;
                  return (
                    <div
                      key={branch.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedBranch(branch)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedBranch(branch);
                        }
                      }}
                      className={`cursor-pointer flex flex-col justify-between text-left transition-colors duration-200 ${
                        index === 0
                          ? "pb-6 md:pb-0 md:pr-8"
                          : index === BRANCHES.length - 1
                          ? "pt-6 md:pt-0 md:pl-8"
                          : "py-6 md:py-0 md:px-8"
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline gap-2.5 mb-2">
                          <h4
                            className={`text-lg font-medium transition-colors duration-200 ${
                              isSelected ? "text-yellow-500" : "text-white hover:text-yellow-500/80"
                            }`}
                          >
                            {branch.city}
                          </h4>
                          <span className="text-xs text-gray-500">{branch.subtitle}</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {branch.address}
                        </p>
                        {branch.phone && (
                          <a
                            href={branch.phoneHref}
                            onClick={(e) => {
                              e.stopPropagation();
                              trackEvent("cta_call_clicked", { location: "contact_branch_card", branch: branch.id });
                            }}
                            className="inline-block mt-3 text-sm font-medium text-yellow-500 hover:underline"
                          >
                            {branch.phone}
                          </a>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <a
                          href={branch.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            trackEvent("gbp_directions_clicked", { branch: branch.id });
                          }}
                          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-yellow-500 transition-colors"
                        >
                          Get Directions <FiExternalLink className="text-xs" />
                        </a>
                        {branch.gbpUrl && (
                          <a
                            href={branch.gbpUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              trackEvent("gbp_profile_clicked", { branch: branch.id });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs text-yellow-500/90 hover:text-yellow-400 transition-colors"
                          >
                            Google Business Profile <FiExternalLink className="text-xs" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Form and Map Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            
            {/* Form Section */}
            <div
              data-clarity-mask="true"
              className="p-8 md:p-12 rounded-[32px] bg-[#0a0a0a] border border-white/5 relative overflow-hidden flex flex-col"
            >
              
              {/* Decorative Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[60px] pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-white/5 pb-6">
                <div className="flex items-center gap-3">
                  <button 
                    type="button"
                    onClick={() => { setFormType("project"); setErrorMessage(""); }}
                    className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      formType === "project" ? "bg-yellow-500 text-black" : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <FiMessageSquare className="text-sm" /> Project (Optional)
                  </button>
                  <button 
                    type="button"
                    onClick={() => { setFormType("career"); setErrorMessage(""); }}
                    className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      formType === "career" ? "bg-yellow-500 text-black" : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <FiBriefcase className="text-sm" /> Career
                  </button>
                </div>
                <span className="text-[11px] text-gray-400">
                  {formType === "career"
                    ? "Separate hiring intake"
                    : "Optional written form · No form needed for WhatsApp"}
                </span>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs sm:text-sm text-red-300"
                >
                  {errorMessage}
                </div>
              )}

              <div className="relative w-full flex-1">
                <AnimatePresence mode="wait">
                  
                  {/* PROJECT FORM */}
                  {formType === "project" && (
                    <motion.form 
                      key="project-form"
                      onSubmit={(e) => handleSubmit(e, 'project')}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 flex flex-col h-full"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="project-first-name" className="block text-xs text-gray-400 font-medium mb-2">First Name</label>
                          <input id="project-first-name" type="text" name="firstName" autoComplete="given-name" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your first name" />
                        </div>
                        <div>
                          <label htmlFor="project-last-name" className="block text-xs text-gray-400 font-medium mb-2">Last Name</label>
                          <input id="project-last-name" type="text" name="lastName" autoComplete="family-name" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your last name" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="project-email" className="block text-xs text-gray-400 font-medium mb-2">Email Address</label>
                          <input id="project-email" type="email" name="email" autoComplete="email" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your email address" />
                        </div>
                        <div>
                          <label htmlFor="project-phone" className="block text-xs text-gray-400 font-medium mb-2">Contact No.</label>
                          <input id="project-phone" type="tel" name="phone" autoComplete="tel" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your contact number" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="project-message" className="block text-xs text-gray-400 font-medium mb-2">Message</label>
                        <textarea id="project-message" required name="message" rows="4" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
                      </div>

                      <label htmlFor="project-consent" className="flex items-start gap-2.5 text-xs text-gray-400 cursor-pointer">
                        <input
                          id="project-consent"
                          type="checkbox"
                          checked={projectConsent}
                          onChange={(e) => {
                            setProjectConsent(e.target.checked);
                            if (errorMessage) setErrorMessage("");
                          }}
                          className="mt-0.5 accent-yellow-500 shrink-0"
                        />
                        <span>I agree to be contacted by Bizleap INC regarding this business project inquiry.</span>
                      </label>

                      <div className="pt-4 mt-auto">
                        <button type="submit" disabled={status !== 'idle'} className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                          {status === 'idle' && <>Submit Details <FiArrowRight /></>}
                          {status === 'submitting' && 'Sending...'}
                          {status === 'submitted' && 'Submitted Details! ✓'}
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {/* CAREER FORM */}
                  {formType === "career" && (
                    <motion.form 
                      key="career-form"
                      onSubmit={(e) => handleSubmit(e, 'career')}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 flex flex-col h-full"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="career-full-name" className="block text-xs text-gray-400 font-medium mb-2">Full Name</label>
                          <input id="career-full-name" type="text" name="fullName" autoComplete="name" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your full name" />
                        </div>
                        <div>
                          <label htmlFor="career-email" className="block text-xs text-gray-400 font-medium mb-2">Email Address</label>
                          <input id="career-email" type="email" name="email" autoComplete="email" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your email address" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="career-phone" className="block text-xs text-gray-400 font-medium mb-2">Contact No.</label>
                          <input id="career-phone" type="tel" name="phone" autoComplete="tel" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="Your contact number" />
                        </div>
                        <div>
                          <label htmlFor="career-role" className="block text-xs text-gray-400 font-medium mb-2">Applying For</label>
                          <input id="career-role" type="text" name="role" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="e.g. Frontend Developer" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="career-portfolio" className="block text-xs text-gray-400 font-medium mb-2">Portfolio URL</label>
                        <input id="career-portfolio" type="url" name="portfolio" autoComplete="url" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors" placeholder="https://" />
                      </div>

                      <div>
                        <label htmlFor="career-cover-letter" className="block text-xs text-gray-400 font-medium mb-2">Cover Letter</label>
                        <textarea id="career-cover-letter" required name="coverLetter" rows="4" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:bg-black transition-colors resize-none" placeholder="Briefly tell us why you're a great fit..."></textarea>
                      </div>

                      <label htmlFor="career-consent" className="flex items-start gap-2.5 text-xs text-gray-400 cursor-pointer">
                        <input
                          id="career-consent"
                          type="checkbox"
                          checked={careerConsent}
                          onChange={(e) => {
                            setCareerConsent(e.target.checked);
                            if (errorMessage) setErrorMessage("");
                          }}
                          className="mt-0.5 accent-yellow-500 shrink-0"
                        />
                        <span>I agree to have Bizleap INC review my job application and contact details for recruitment purposes.</span>
                      </label>

                      <div className="pt-4 mt-auto">
                        <button type="submit" disabled={status !== 'idle'} className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                          {status === 'idle' && <>Submit Application <FiArrowRight /></>}
                          {status === 'submitting' && 'Sending...'}
                          {status === 'submitted' && 'Submitted Application! ✓'}
                        </button>
                      </div>
                    </motion.form>
                  )}

                </AnimatePresence>
              </div>
            </div>

            {/* Map Section */}
            <div className="rounded-[32px] bg-[#0a0a0a] border border-white/5 overflow-hidden min-h-[460px] p-3 flex flex-col gap-3">
              <div className="flex items-center gap-2 px-3 pt-2 pb-1">
                {BRANCHES.map((branch) => (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranch(branch)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 ${
                      selectedBranch.id === branch.id
                        ? "bg-yellow-500 text-black"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {branch.city}
                  </button>
                ))}
              </div>
              <div className="w-full flex-1 min-h-[380px] rounded-[24px] overflow-hidden relative">
                <iframe
                  key={selectedBranch.id}
                  title={`BizLeap ${selectedBranch.city} Location`}
                  src={selectedBranch.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </div>

          </motion.div>

          {/* Dedicated Nagpur Headquarters Google Maps Embed */}
          <section
            aria-label="Nagpur Headquarters Location Map"
            className="mt-8 rounded-[32px] bg-[#0a0a0a] border border-white/5 overflow-hidden p-4 md:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 px-2">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-yellow-500 uppercase">
                  Nagpur Studio Map
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
                  {BUSINESS_INFO.name}, {BUSINESS_INFO.mapsQuery}
                </h2>
              </div>
              <a
                href={BRANCHES[0].directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-yellow-500 hover:underline inline-flex items-center gap-1.5"
              >
                <span>Open in Google Maps</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-[320px] md:h-[380px] rounded-[24px] overflow-hidden relative">
              <iframe
                title={`${BUSINESS_INFO.name}, ${BUSINESS_INFO.mapsQuery}`}
                src={BRANCHES[0].mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
