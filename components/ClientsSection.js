"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

// ------------------- Scroll Animation -------------------
function ScrollView({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

import { CLIENT_CATEGORIES } from "../data/clientsData";

// ------------------- Infinite Logo Slider -------------------
function InfiniteLogoSlider({ clients }) {
  const sliderRef = useRef(null);
  // Keep enough duplicates for seamless wide-screen looping without inflating DOM nodes
  const multiplier = Math.max(3, Math.ceil(14 / Math.max(clients.length, 1)));
  const total = Array(multiplier).fill(clients).flat();

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let x = 0;
    const speed = 1.0;
    let animationId;

    const scroll = () => {
      // Calculate exact width of ONE full original set to translate. 
      const children = slider.children;
      if (children.length > clients.length) {
        // Distance between the very first item and the first duplicated item
        const totalWidth = children[clients.length]?.offsetLeft - children[0]?.offsetLeft;

        x -= speed;

        if (totalWidth && Math.abs(x) >= totalWidth) {
          // Add back totalWidth so it loops seamlessly
          x += totalWidth; 
        }
      }

      slider.style.transform = `translateX(${x}px)`;
      animationId = requestAnimationFrame(scroll);
    };

    // Give images a moment to load and render layouts before starting
    const timeoutId = setTimeout(() => {
      animationId = requestAnimationFrame(scroll);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationId);
    };
  }, [clients]);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={sliderRef}
        className="flex items-center gap-8 md:gap-12 will-change-transform"
        style={{
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {total.map((client, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center text-center flex-shrink-0"
          >
            <div className="w-[100px] h-[60px] sm:w-[130px] sm:h-[80px] lg:w-[160px] lg:h-[100px] flex items-center justify-center bg-zinc-900 rounded-xl shadow-md p-2.5 mx-1">
              <Image
                src={client.logo}
                alt={client.name}
                width={200}
                height={120}
                sizes="(max-width: 640px) 100px, (max-width: 1024px) 130px, 160px"
                className="object-contain w-full h-full transition-transform duration-300"
              />
            </div>
            <p className="text-gray-500 text-[10px] sm:text-xs mt-1.5">{client.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ------------------- Clients Section (COMPACT VERSION) -------------------
export default function ClientsSection() {
  return (
    <section className="py-10 md:py-14 bg-black text-white text-center" id="clients">
      <div className="max-w-7xl mx-auto px-4 space-y-12">

        <ScrollView>
          <h2 className="text-3xl md:text-5xl font-bold">Our Clients</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-3 text-base md:text-lg">
            Trusted by leading brands across industries — built on creativity, innovation, and growth.
          </p>
        </ScrollView>

        <div className="space-y-14 md:space-y-16">
          {CLIENT_CATEGORIES.map((category, index) => (
            <div key={index} className="space-y-6 md:space-y-8">

              <ScrollView delay={index * 0.1}>
                <h3 className="text-2xl md:text-3xl font-semibold text-center text-white">
                  {category.title}
                </h3>
              </ScrollView>

              <InfiniteLogoSlider clients={category.clients} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
