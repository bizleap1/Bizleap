import Head from "next/head";
import dynamic from "next/dynamic";
import AboutSection from "../components/AboutSection";
import Hero from "../components/Hero";

const BrandSlider = dynamic(() => import("../components/Logo"));
const Stats = dynamic(() => import("../components/Stats"));
const ServicesSection2 = dynamic(() => import("../components/Services"));
const Work = dynamic(() => import("../components/Work"));
const MediaSection = dynamic(() => import("../components/MediaSection"));
const ClientsSection = dynamic(() => import("../components/ClientsSection"));
const FAQSection = dynamic(() => import("../components/FAQSection"));

export default function Home() {
  return (
    <>
    <Head>
        <title key="title">Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra</title>
        <meta name="description" content="Bizleap is a digital marketing and web development agency helping brands grow online through SEO, modern websites, creative design, and technology-driven solutions." key="description" />
        <link rel="canonical" href="https://www.bizleap.in/" />
        <meta property="og:title" content="Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra" key="og:title" />
        <meta property="og:description" content="Bizleap is a digital marketing and web development agency helping brands grow online through SEO, modern websites, creative design, and technology-driven solutions." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/" key="og:url" />
        <meta name="twitter:title" content="Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra" key="twitter:title" />
        <meta name="twitter:description" content="Bizleap is a digital marketing and web development agency helping brands grow online through SEO, modern websites, creative design, and technology-driven solutions." key="twitter:description" />
        <meta
          name="keywords"
          content="bizleap, digital marketing, web development, branding, seo services, B2B web design USA, creative design London UK, SEO agency Dubai UAE, global brand growth"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebPage",
                  "@id": "https://www.bizleap.in/#webpage",
                  "url": "https://www.bizleap.in/",
                  "name": "Bizleap - The best digital marketing company in Nagpur",
                  "description": "Bizleap is a digital marketing and web development agency helping brands grow online through SEO, modern websites, creative design, and technology-driven solutions.",
                  "isPartOf": { "@id": "https://www.bizleap.in/#website" },
                  "about": { "@id": "https://www.bizleap.in/#organization" },
                  "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bizleap.in/" }
                    ]
                  }
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "What services does Bizleap offer?",
                      "acceptedAnswer": { "@type": "Answer", "text": "Bizleap offers UI/UX & Web Design, Brand Identity Design, SEO & Website Audits, Social Media Marketing, AI Services, and Influencer Marketing." }
                    },
                    {
                      "@type": "Question",
                      "name": "Where is Bizleap located?",
                      "acceptedAnswer": { "@type": "Answer", "text": "Bizleap is located at 8, Wardha Rd, Near Sai Mandir, Sawarkar Nagar, Gajanan Nagar, Nagpur, Maharashtra 440015, India." }
                    },
                    {
                      "@type": "Question",
                      "name": "How can I contact Bizleap?",
                      "acceptedAnswer": { "@type": "Answer", "text": "You can reach Bizleap at +91 70970 95152 or via email at bizleapinc@gmail.com." }
                    }
                  ]
                }
              ]
            })
          }}
        />
      </Head>
    <section>
      <Hero/>
      <BrandSlider/>
      <AboutSection/>
      <Stats/>
      
      <ServicesSection2/>
      
      
      <Work/>
      <MediaSection/>
      <ClientsSection/>
      <FAQSection/>
    
    </section>
    </>
  )
}
