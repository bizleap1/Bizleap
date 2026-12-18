import Link from "next/link";
import { FiArrowRight, FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CASE_STUDY_CTA } from "../data/caseStudiesData";
import { buildWhatsAppUrl, trackWhatsAppClick } from "../lib/whatsapp";

/**
 * Shared Call-to-Action banner for the Case Studies hub and detail pages.
 */
export default function CaseStudyCta({ className = "mt-14", pagePath = "/case-studies" }) {
  const whatsappHref = buildWhatsAppUrl("case_studies");
  return (
    <section
      className={`${className} p-7 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F1218] to-[#090B10] border border-[#FFC000]/25`}
    >
      <div className="max-w-3xl">
        <span className="text-xs font-bold tracking-[0.22em] text-[#FFC000] uppercase block mb-3">
          Free Ads Audit
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">
          {CASE_STUDY_CTA.heading}
        </h2>
        <p className="text-gray-300 text-base leading-relaxed mb-7">
          {CASE_STUDY_CTA.description}
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick({
                page_path: pagePath,
                service: "case_studies",
                cta_location: "case_study_cta_band",
              })
            }
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm transition-colors"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" />
            <span>Discuss Your Ad Strategy on WhatsApp</span>
          </a>

          <a
            href={CASE_STUDY_CTA.phoneHref}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#FFC000] text-black font-semibold text-sm hover:bg-[#ffce3a] transition-colors"
          >
            <FiPhone className="w-4 h-4" />
            <span>{CASE_STUDY_CTA.phoneDisplay}</span>
          </a>

          <a
            href={CASE_STUDY_CTA.emailHref}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.06] border border-white/[0.12] text-white font-semibold text-sm hover:border-[#FFC000]/50 hover:text-[#FFC000] transition-colors"
          >
            <FiMail className="w-4 h-4 text-[#FFC000]" />
            <span>{CASE_STUDY_CTA.emailDisplay}</span>
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-[#FFC000] transition-colors px-2 py-2"
          >
            <span>All contact options</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
