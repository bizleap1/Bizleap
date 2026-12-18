import Head from "next/head";
import { HOME_FAQS } from "../data/homeFaqs";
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
        <meta name="description" content="Bizleap is a digital marketing agency in Nagpur, Maharashtra helping businesses grow with SEO, web development, branding, Meta Ads, and AI solutions." key="description" />
        <link rel="canonical" href="https://www.bizleap.in/" />
        <meta property="og:title" content="Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra" key="og:title" />
        <meta property="og:description" content="Bizleap is a digital marketing agency in Nagpur, Maharashtra helping businesses grow with SEO, web development, branding, Meta Ads, and AI solutions." key="og:description" />
        <meta property="og:url" content="https://www.bizleap.in/" key="og:url" />
        <meta name="twitter:title" content="Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra" key="twitter:title" />
        <meta name="twitter:description" content="Bizleap is a digital marketing agency in Nagpur, Maharashtra helping businesses grow with SEO, web development, branding, Meta Ads, and AI solutions." key="twitter:description" />
        <meta
          name="keywords"
          content="bizleap, best digital marketing agency in nagpur, digital marketing agency in nagpur, digital marketing company in nagpur, seo company in nagpur, web development nagpur, digital marketing maharashtra"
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
                  "name": "Bizleap - Best Digital Marketing Agency in Nagpur, Maharashtra",
                  "description": "Bizleap is a digital marketing agency in Nagpur, Maharashtra helping businesses grow with SEO, web development, branding, Meta Ads, and AI solutions.",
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
                  "mainEntity": HOME_FAQS.map(({ question, answer }) => ({
                    "@type": "Question",
                    "name": question,
                    "acceptedAnswer": { "@type": "Answer", "text": answer }
                  }))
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
