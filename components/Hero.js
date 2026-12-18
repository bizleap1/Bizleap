"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import Link from "next/link";
import { buildWhatsAppUrl, trackWhatsAppClick } from "../lib/whatsapp";

export default function Hero() {
  const heroWhatsappHref = buildWhatsAppUrl("digital_marketing");
  const heroRef = useRef();
  const headlineRef = useRef();
  const subtextRef = useRef();
  const buttonsRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split tagline into words for subtle entrance without hiding hero text at first paint
      const headlineWords = headlineRef.current.innerText.trim().split(/\s+/);
      headlineRef.current.innerHTML = headlineWords
        .map((word) => {
          let extraClass = "";
          if (word.includes("Brands") || word.includes("Leap")) {
            extraClass = " text-[#E5A900] italic font-medium";
          }
          return `<span class="word-wrapper inline-block overflow-hidden pb-1"><span class="word inline-block${extraClass}">${word}</span></span>`;
        })
        .join(" ");

      // Subtle motion preserving immediate SSR/LCP visibility (no opacity: 0 delay)
      gsap.fromTo(
        ".word",
        { y: 12 },
        {
          y: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        subtextRef.current,
        { y: 10 },
        {
          y: 0,
          duration: 0.6,
          delay: 0.1,
          ease: "power2.out",
        }
      );

      gsap.fromTo(
        ".hero-button",
        { y: 8 },
        {
          y: 0,
          duration: 0.5,
          delay: 0.15,
          stagger: 0.08,
          ease: "power2.out",
        }
      );

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-start pt-28 pb-32 overflow-hidden bg-black"
    >
      {/* Dynamic Yellow Glows */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Main Yellow Glow */}
        <motion.div
          animate={{
            x: ["-20vw", "80vw", "80vw", "-20vw", "-20vw"],
            y: ["-20vh", "-20vh", "80vh", "80vh", "-20vh"],
            opacity: [0.5, 0.7, 0.5, 0.7, 0.5],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-[50vh] h-[50vh] md:w-[70vh] md:h-[70vh] bg-yellow-400 rounded-full blur-[120px] md:blur-[150px] mix-blend-screen"
        />

        {/* Secondary Yellow Glow */}
        <motion.div
          animate={{
            x: ["80vw", "-20vw", "-20vw", "80vw", "80vw"],
            y: ["80vh", "80vh", "-20vh", "-20vh", "80vh"],
            opacity: [0.4, 0.6, 0.4, 0.6, 0.4],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-[60vh] h-[60vh] md:w-[80vh] md:h-[80vh] bg-yellow-500 rounded-full blur-[130px] md:blur-[160px] mix-blend-screen"
        />
      </div>

      {/* Hero Text */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 pointer-events-auto flex flex-col justify-start md:justify-center md:h-full">
        <div className="max-w-4xl space-y-6 md:space-y-8 mt-12 md:mt-12">
          <div className="md:hidden flex items-center gap-3 mb-[-10px]">
            <div className="w-8 h-[1px] bg-white"></div>
            <span className="text-white text-[10px] font-bold tracking-[0.2em] uppercase">Premium Digital Agency</span>
          </div>
          <h1 className="text-xs sm:text-sm md:text-base font-bold tracking-[0.22em] text-[#E5A900] uppercase font-[family-name:var(--font-inter)] text-left">
            Best Digital Marketing Agency in Nagpur
          </h1>
          <p ref={headlineRef} className="headline text-5xl sm:text-7xl md:text-7xl lg:text-[5rem] font-bold leading-[1.25] md:leading-[1.15] text-white tracking-tight font-[family-name:var(--font-playfair)] text-left">
            Where <span className="text-[#E5A900] italic font-medium">Brands</span> <br className="hidden md:block" /> <span className="text-[#E5A900] italic font-medium">Leap</span> Forward
          </p>
          <p ref={subtextRef} className="subtext max-w-xl text-base md:text-xl text-white/70 md:text-white/80 font-light leading-relaxed md:leading-relaxed font-[family-name:var(--font-inter)] text-left">
            We craft digital experiences that captivate, convert, and scale your brand.
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 md:gap-4 sm:items-center">
            <a
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  page_path: "/",
                  service: "digital_marketing",
                  cta_location: "hero",
                  branch: "nagpur",
                })
              }
              className="z-30 w-full sm:w-auto"
            >
              <button type="button" className="hero-button w-full sm:w-auto bg-white text-black px-8 py-4 md:py-3.5 rounded-sm md:rounded-full font-bold md:font-semibold text-[13px] md:text-base uppercase tracking-widest md:tracking-normal hover:bg-yellow-400 transition-all duration-300 flex justify-center items-center gap-2">
                Discuss Your Project <span className="md:hidden font-light text-lg leading-none mt-[-2px]">&#8594;</span>
              </button>
            </a>
            <Link href="/work" className="z-30 w-full sm:w-auto">
              <button type="button" className="hero-button w-full sm:w-auto border border-white/20 text-white px-8 py-4 md:py-3.5 rounded-sm md:rounded-full font-bold md:font-semibold text-[13px] md:text-base uppercase tracking-widest md:tracking-normal hover:bg-white hover:text-black transition-all duration-300">
                Explore Our Work
              </button>
            </Link>
          </div>
        </div>
      </div>



      <style>{`
        .ease-expo {
          transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
        }
        .word-wrapper {
          margin-right: 0.25em;
        }
      `}</style>
    </section>
  );
}
