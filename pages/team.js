"use client";
import Head from "next/head";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Linkedin, Instagram, Mail, Globe } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import MediaSection from "../components/MediaSection";
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700', '800', '900'] });
const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500'] });

// ------------------- Hero Reveal -------------------
function HeroReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ------------------- Scroll Reveal -------------------
function ScrollReveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "0px 0px -50px 0px", once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            }
          : {}
      }
    >
      {children}
    </motion.div>
  );
}

const founders = [
  {
    name: "Akshat Soni",
    role: "Co-Founder & CEO",
    image: "/team/akshat soni.jpg",
    linkedin: "https://www.linkedin.com/in/theakshatsoni/",
    instagram: "https://www.instagram.com/akshatsoni.in/",
    page: "/authors/akshat-soni"
  },
  {
    name: "Kaushal B",
    role: "Co-Founder & CTO",
    image: "/team/kaushal banginwar.png",
    linkedin: "https://www.linkedin.com/in/kaushalbanginwar",
    instagram: "https://www.instagram.com/kaushalbanginwar.in/",
    page: "/authors/kaushal-b"

  },
];

const team = [

  {
    name: "Samir Thube",
    role: "CFO",
    image: "/team/sameer.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://linkedin.com/in/",
  },


  {
    name: "Indrajit Kshirsagar",
    role: "General Manager",
    image: "/team/indrajit kshirsagar.jpeg",
    style: { objectPosition: "center 5%", transform: "scale(1.1)" },
    size: "h-44 w-44",
    linkedin: "https://www.linkedin.com/in/indrajit-kshirsagar-869430257/",
    profileUrl: "/authors/indrajit-kshirsagar",
  },

  {
    name: "Yash Pampattiwar",
    role: "Senior Technical Consultant",
    image: "/team/Yash pampattiwar.png",
    style: { objectPosition: "center 5%", transform: "scale(1.1)" },
    size: "h-44 w-44",
    linkedin: "https://www.linkedin.com/in/yash-pampattiwar?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },

  {
    name: "Darshan Raje",
    role: "Editor & Graphic Designer",
    image: "/team/darshan raje.png",
    style: { objectPosition: "center 5%", transform: "scale(1.1)" },
    size: "h-44 w-44",
    linkedin: "https://www.linkedin.com/in/darshan-raje-73030b389?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },

  {
    name: "Parth Deshmukh",
    role: "Technical Lead",
    image: "/team/parth.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/parthdeshmukhcareerye",
  },

  {
    name: "Praveer Tarudkar",
    role: "Ads Expert & Software Developer",
    image: "/team/praveer-tarudkar-nagpur.jpg",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/praveer-tarudkar-5806a936b/",
    profileUrl: "/authors/praveer-tarudkar",
    website: "https://praveertarudkar.in",
  },

  {
    name: "Shreya Meshram",
    role: "Software Developer",
    image: "/team/shreya.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/shreya-meshram28",
  },

  {
    name: "Daxi Gautam",
    role: "Junior UI UX Designer",
    image: "/team/daxi.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/daxi-gautam-97b1a3304/",
  },

  {
    name: "Yash Paradkar",
    role: "AI/ML Developer",
    image: "/team/yash.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/yash-paradkar001/",
  },

  {
    name: "Janvi Belwe",
    role: "Social Media Manager",
    image: "/team/janvi.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://linkedin.com/in/",
  },

  {
    name: "Prena Deotale",
    role: "Social Media Manager",
    image: "/team/prena.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/prerna-deotale/",
  },

  {
    name: "Chaitnya Tarekar",
    role: "Video Editor",
    image: "/team/chaitnya.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/chaitnya-tarekar-2a1051265/",
  },

  {
    name: "Utkarsh Dahake",
    role: "DevOps Engineer",
    image: "/team/utkarsh.jpg",
    style: { objectPosition: "center 20%", transform: "scale(1.08)" },
    size: "h-48 w-48",
    linkedin: "https://www.linkedin.com/in/utkarsh-dahake-526a67323/",
  },


  {
    name: "Neil Vyas",
    role: "Content Manager",
    image: "/team/neil vyas.png",
    style: { objectPosition: "center 15%", transform: "scale(1.1)" },
    size: "h-52 w-52",
    linkedin: "https://linkedin.com/in/",
  },

  {
    name: "Kalyani",
    role: "UI UX Designer",
    image: "/team/kalyani banginwar.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://linkedin.com/in/",
  },

  {
    name: "Kartik Pillai",
    role: "SEO Expert",
    image: "/team/kartik pillai.png",
    style: { objectPosition: "center 20%", transform: "scale(1.1)" },
    size: "h-44 w-44",
    linkedin: "https://linkedin.com/in/",
  },

  {
    name: "Ebin Edison",
    role: "AD Expert",
    image: "/team/ebin edison.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://linkedin.com/in/",
  },

  {
    name: "Prakriti Jain",
    role: "HR",
    image: "/team/prakriti jain.png",
    style: { objectPosition: "center 20%", transform: "scale(1.2)" },
    size: "h-48 w-48",
    linkedin: "https://linkedin.com/in/",
  },

];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const hoverVariants = {
  hover: {
    y: -8,
    boxShadow: "0 20px 40px rgba(255, 255, 255, 0.1)",
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export default function Team() {
  return (<>
    <Head>
      <title key="title">Our Team | Bizleap</title>
      <meta name="description" content="Meet the Bizleap team — a passionate group of designers, developers, marketers, and creators driving innovation and digital growth." key="description" />
      <meta name="keywords" content="bizleap team, co-founders bizleap, creators designers Nagpur" />
      <link rel="canonical" href="https://www.bizleap.in/team" />
      <meta property="og:title" content="Our Team | Bizleap" key="og:title" />
      <meta property="og:description" content="Meet the Bizleap team — a passionate group of designers, developers, marketers, and creators driving innovation and digital growth." key="og:description" />
      <meta property="og:url" content="https://www.bizleap.in/team" key="og:url" />
      <meta name="twitter:title" content="Our Team | Bizleap" key="twitter:title" />
      <meta name="twitter:description" content="Meet the Bizleap team — a passionate group of designers, developers, marketers, and creators driving innovation and digital growth." key="twitter:description" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.bizleap.in/team#webpage",
            "url": "https://www.bizleap.in/team",
            "name": "Our Team | Bizleap",
            "description": "Meet the Bizleap team — 30+ passionate designers, developers, marketers, and creators driving digital growth.",
            "isPartOf": { "@id": "https://www.bizleap.in/#website" },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" },
                { "@type": "ListItem", "position": 2, "name": "Team", "item": "https://www.bizleap.in/team" }
              ]
            },
            "about": { "@id": "https://www.bizleap.in/#organization" },
            "mainEntity": {
              "@id": "https://www.bizleap.in/#organization",
              "@type": "Organization",
              "member": [
                {
                  "@type": "Person",
                  "@id": "https://www.bizleap.in/authors/akshat-soni#person",
                  "name": "Akshat Soni",
                  "jobTitle": "Co-Founder & CEO",
                  "url": "https://www.bizleap.in/authors/akshat-soni",
                  "sameAs": [
                    "https://www.linkedin.com/in/theakshatsoni/",
                    "https://www.instagram.com/akshatsoni.in/"
                  ]
                },
                {
                  "@type": "Person",
                  "@id": "https://www.bizleap.in/authors/kaushal-b#person",
                  "name": "Kaushal B",
                  "jobTitle": "Co-Founder & CTO",
                  "url": "https://www.bizleap.in/authors/kaushal-b",
                  "sameAs": [
                    "https://kaushalbanginwar.in",
                    "https://www.linkedin.com/in/kaushalbanginwar",
                    "https://www.instagram.com/kaushalbanginwar.in/"
                  ]
                },
                {
                  "@type": "Person",
                  "@id": "https://www.bizleap.in/authors/indrajit-kshirsagar#person",
                  "name": "Indrajit Kshirsagar",
                  "jobTitle": "AI Specialist & General Manager Technology and Operations",
                  "url": "https://www.bizleap.in/authors/indrajit-kshirsagar",
                  "sameAs": [
                    "https://www.linkedin.com/in/indrajit-kshirsagar-869430257/"
                  ]
                },
                {
                  "@type": "Person",
                  "@id": "https://praveertarudkar.in/#person",
                  "name": "Praveer Sunil Tarudkar",
                  "alternateName": "Praveer Tarudkar",
                  "jobTitle": "Ads Expert & Software Developer",
                  "url": "https://www.bizleap.in/authors/praveer-tarudkar",
                  "sameAs": [
                    "https://praveertarudkar.in",
                    "https://www.linkedin.com/in/praveer-tarudkar-5806a936b",
                    "https://github.com/praveertarudkar",
                    "https://www.instagram.com/praveer_tarudkar"
                  ]
                }
              ]
            }
          })
        }}
      />
    </Head>

    <main className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <section className="text-center mb-20 mt-16">
        <HeroReveal>
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 text-white ${playfair.className}`}>
            Meet Our Team
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.1}>
          <p className={`text-xl text-gray-400 max-w-2xl mx-auto ${inter.className}`}>
            The passionate individuals behind our success story
          </p>
        </HeroReveal>
      </section>

      {/* Founders Section */}
      <section className="text-center mb-32">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={`text-white ${playfair.className}`}>Our </span>
          <span className={`text-yellow-400 ${playfair.className}`}>Leadership</span>
        </motion.h2>

        <motion.div
          className="flex flex-wrap justify-center gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "100px" }}
        >
          {founders.map((person, i) => (
            <motion.div
              key={i}
              className="group relative w-80 bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl overflow-hidden p-8 border border-zinc-800"
              variants={itemVariants}
              whileHover="hover"
              custom={i}
              onClick={() => {
                if (person.page) {
                  window.location.href = person.page;
                } else if (person.name.includes("Kaushal")) {
                  window.location.href = "/authors/kaushal-b";
                }
              }}
              style={{ cursor: person.page ? "pointer" : "default" }}
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-[#E5A900]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="relative mx-auto mb-6">
                  <div className={`rounded-full p-1 bg-gradient-to-r from-yellow-400 to-amber-600 ${person.size || "h-56 w-56"} mx-auto`}>
                    <div className="rounded-full overflow-hidden bg-white h-full w-full">
                      <Image
                        src={person.image}
                        alt={person.name}
                        width={300}
                        height={300}
                        className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-500"
                        priority={i === 0}
                      />
                    </div>
                  </div>
                </div>

                <h3 className={`text-3xl font-bold mb-2 text-white ${playfair.className}`}>{person.name}</h3>
                <p className={`text-[#E5A900] text-sm uppercase tracking-widest font-semibold mb-4 ${inter.className}`}>{person.role}</p>
                <p className={`text-sm text-white/60 mb-6 leading-relaxed ${inter.className}`}>
                  Driving innovation and excellence in every aspect of our business.
                </p>

                <div className="flex justify-center gap-4">
                  {person.name === "Kaushal B" ? (
                    <>
                      <motion.a
                        href="https://kaushalbanginwar.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Kaushal Banginwar Website"
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Globe className="w-4 h-4" />
                      </motion.a>
                      <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white cursor-default" onClick={(e) => e.stopPropagation()}>
                        <Linkedin className="w-4 h-4" />
                      </div>
                      <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white cursor-default" onClick={(e) => e.stopPropagation()}>
                        <Instagram className="w-4 h-4" />
                      </div>
                    </>
                  ) : (
                    <>
                      <motion.a
                        href={person.linkedin}
                        target="_blank"
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="w-4 h-4" />
                      </motion.a>
                      <motion.a
                        href={person.instagram}
                        target="_blank"
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Instagram className="w-4 h-4" />
                      </motion.a>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Team Members Section */}
      <section className="text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={`text-yellow-400 ${playfair.className}`}>Amazing </span>
          <span className={`text-white ${playfair.className}`}>Team</span>
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "100px" }}
        >
          {team.map((person, i) => (
            <motion.div
              key={i}
              className="group relative bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl overflow-hidden p-6 border border-zinc-800 hover:border-[#E5A900]/30 transition-colors duration-300 shadow-xl"
              variants={itemVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-[#E5A900]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className={`mx-auto mb-5 rounded-full overflow-hidden bg-white border-2 border-zinc-700 group-hover:border-[#E5A900]/50 transition-colors duration-300 ${person.size || "h-48 w-48"}`}>
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={250}
                    height={250}
                    className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-500"
                    style={person.style}
                  />
                </div>

                <h3 className={`text-2xl font-bold mb-1 text-white ${playfair.className}`}>{person.name}</h3>
                <p className={`text-[#E5A900] text-xs tracking-[0.1em] uppercase font-semibold mb-4 ${inter.className}`}>{person.role}</p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {person.profileUrl && (
                    <Link
                      href={person.profileUrl}
                      className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#E5A900] hover:text-white transition-colors duration-300 font-semibold ${inter.className}`}
                    >
                      Profile
                    </Link>
                  )}
                  {person.website && (
                    <a
                      href={person.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} Personal Website`}
                      className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-300 font-semibold ${inter.className}`}
                    >
                      <Globe className="w-3 h-3" />
                      Portfolio
                    </a>
                  )}
                  {person.linkedin && (
                    <motion.a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-300 font-semibold ${inter.className}`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Linkedin className="w-3 h-3" />
                      Connect
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <MediaSection />

      {/* CTA Section */}

    </main>
  </>
  );
}