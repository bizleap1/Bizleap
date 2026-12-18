import Head from 'next/head';
import { BUSINESS_INFO } from '../lib/businessInfo';

const GlobalSchema = () => {
    const siteUrl = "https://www.bizleap.in";
    const brandName = "Bizleap";
    const nagpur = BUSINESS_INFO.locations.nagpur;

    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
                "@id": `${siteUrl}/#organization`,
                "name": brandName,
                "legalName": BUSINESS_INFO.name,
                "alternateName": "Bizleap",
                "url": siteUrl,
                "image": `${siteUrl}/og-image.png`,
                "logo": {
                    "@type": "ImageObject",
                    "url": `${siteUrl}/logo.png`,
                    "width": "140",
                    "height": "50"
                },
                "description": "Bizleap INC (Bizleap) is a full-service digital marketing and technology agency headquartered in Nagpur with a 35+ member team serving 350+ brands across Maharashtra, Gujarat, Delhi, Karnataka, and West Bengal.",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": nagpur.streetAddress,
                    "addressLocality": nagpur.city,
                    "addressRegion": nagpur.state,
                    "postalCode": nagpur.postalCode,
                    "addressCountry": nagpur.country
                },
                "hasMap": `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.mapsQuery)}`,
                "priceRange": "₹₹",
                "telephone": nagpur.phone,
                "email": BUSINESS_INFO.email,
                "openingHoursSpecification": nagpur.openingHoursSpecification,
                "areaServed": [
                    { "@type": "City", "name": "Nagpur" },
                    { "@type": "Place", "name": "Vidarbha" },
                    { "@type": "State", "name": "Maharashtra" },
                    { "@type": "State", "name": "Gujarat" },
                    { "@type": "State", "name": "Delhi" },
                    { "@type": "State", "name": "Karnataka" },
                    { "@type": "State", "name": "West Bengal" },
                    { "@type": "Country", "name": "India" }
                ],
                "knowsAbout": [
                    "SEO",
                    "Social Media Marketing",
                    "Meta Ads",
                    "Google Ads",
                    "Branding",
                    "Web Design",
                    "AI Automation",
                    "Content Marketing"
                ],
                "founder": [
                    {
                        "@type": "Person",
                        "@id": `${siteUrl}/authors/akshat-soni#person`,
                        "name": "Akshat Soni",
                        "jobTitle": "Co-Founder & CEO",
                        "url": `${siteUrl}/authors/akshat-soni`,
                        "sameAs": "https://www.linkedin.com/in/theakshatsoni/"
                    },
                    {
                        "@type": "Person",
                        "@id": `${siteUrl}/authors/kaushal-b#person`,
                        "name": "Kaushal B",
                        "jobTitle": "Co-Founder & CTO",
                        "url": `${siteUrl}/authors/kaushal-b`,
                        "sameAs": [
                            "https://kaushalbanginwar.in",
                            "https://www.linkedin.com/in/kaushalbanginwar"
                        ]
                    }
                ],
                "employee": [
                    {
                        "@type": "Person",
                        "@id": `${siteUrl}/authors/indrajit-kshirsagar#person`,
                        "name": "Indrajit Kshirsagar",
                        "jobTitle": "AI Specialist & General Manager Technology and Operations",
                        "url": `${siteUrl}/authors/indrajit-kshirsagar`,
                        "sameAs": "https://www.linkedin.com/in/indrajit-kshirsagar-869430257/"
                    },
                    {
                        "@type": "Person",
                        "@id": "https://praveertarudkar.in/#person",
                        "name": "Praveer Sunil Tarudkar",
                        "alternateName": "Praveer Tarudkar",
                        "jobTitle": "Ads Expert & Software Developer",
                        "url": "https://praveertarudkar.in",
                        "mainEntityOfPage": `${siteUrl}/authors/praveer-tarudkar`,
                        "sameAs": [
                            "https://praveertarudkar.in",
                            `${siteUrl}/authors/praveer-tarudkar`,
                            "https://www.linkedin.com/in/praveer-tarudkar-5806a936b",
                            "https://github.com/praveertarudkar",
                            "https://www.instagram.com/praveer_tarudkar",
                            "https://g.page/r/CVtuuwvx34ADEAI"
                        ]
                    }
                ],
                "sameAs": [
                    "https://www.linkedin.com/company/bizleapinc",
                    "https://www.instagram.com/bizleap.in/",
                    "https://www.facebook.com/bizleap.in/",
                    nagpur.gbpUrl
                ],
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": nagpur.phone,
                    "contactType": "customer service",
                    "email": BUSINESS_INFO.email,
                    "areaServed": "IN",
                    "availableLanguage": ["English", "Hindi", "Marathi"]
                }
            },
            {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                "url": siteUrl,
                "name": brandName,
                "description": "Bizleap is a digital marketing agency in Nagpur, Maharashtra helping businesses grow with SEO, web development, branding, Meta Ads, and AI solutions.",
                "publisher": { "@id": `${siteUrl}/#organization` }
            }
        ]
    };

    return (
        <Head>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
        </Head>
    );
};

export default GlobalSchema;
