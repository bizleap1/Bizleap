import Head from 'next/head';

const GlobalSchema = () => {
    const siteUrl = "https://www.bizleap.in";
    const brandName = "Bizleap";

    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
                "@id": `${siteUrl}/#organization`,
                "name": brandName,
                "legalName": "BizLeap India Pvt. Ltd.",
                "alternateName": "Bizleap",
                "url": siteUrl,
                "image": `${siteUrl}/og-image.png`,
                "logo": {
                    "@type": "ImageObject",
                    "url": `${siteUrl}/logo.png`,
                    "width": "140",
                    "height": "50"
                },
                "description": "BizLeap India Pvt. Ltd. (Bizleap) is a full-service digital marketing and technology agency headquartered in Nagpur with a 35+ member team serving 350+ brands across Maharashtra, Gujarat, Delhi, Karnataka, and West Bengal.",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "2 Wardha Road, Sawarkar Nagar",
                    "addressLocality": "Nagpur",
                    "addressRegion": "Maharashtra",
                    "postalCode": "440015",
                    "addressCountry": "IN"
                },
                // TODO: confirm exact Google Maps pin coordinates for 2 Wardha Road, Sawarkar Nagar, Nagpur 440015
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": "21.1180",
                    "longitude": "79.0640"
                },
                "hasMap": "https://www.google.com/maps/search/?api=1&query=Bizleap,+2+Wardha+Road,+Sawarkar+Nagar,+Nagpur+440015",
                "priceRange": "₹₹",
                "telephone": "+91 812 812 1004",
                "email": "bizleapinc@gmail.com",
                // TODO: confirm opening hours (currently listed Mon-Sat 10:00-19:00)
                "openingHoursSpecification": [
                    {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                        "opens": "10:00",
                        "closes": "19:00"
                    }
                ],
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
                        "@id": `${siteUrl}/authors/praveer-tarudkar#person`,
                        "name": "Praveer Sunil Tarudkar",
                        "alternateName": "Praveer Tarudkar",
                        "jobTitle": "Meta Ads Specialist & Web Developer, Bizleap",
                        "url": `${siteUrl}/authors/praveer-tarudkar`,
                        "sameAs": [
                            "https://praveertarudkar.in",
                            "https://www.linkedin.com/in/praveer-tarudkar-5806a936b",
                            "https://www.instagram.com/praveer_tarudkar"
                        ]
                    }
                ],
                "sameAs": [
                    "https://www.linkedin.com/company/bizleapinc",
                    "https://www.instagram.com/bizleap.in/",
                    "https://www.facebook.com/bizleap.in/"
                ],
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.9",
                    "bestRating": "5",
                    "worstRating": "1",
                    "reviewCount": "301"
                },
                // Empty-ready awards field (add verified award names only; no unverified awards)
                "award": [],
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91 812 812 1004",
                    "contactType": "customer service",
                    "email": "bizleapinc@gmail.com",
                    "areaServed": "IN",
                    "availableLanguage": ["English", "Hindi"]
                }
            },
            {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                "url": siteUrl,
                "name": brandName,
                "description": "Bizleap is a digital marketing and web development agency helping brands grow online through SEO, modern websites, creative design, and technology-driven solutions.",
                "publisher": { "@id": `${siteUrl}/#organization` },
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": `${siteUrl}/?s={search_term_string}`,
                    "query-input": "required name=search_term_string"
                }
            },
            {
                "@type": "Service",
                "name": "UI/UX & Web Design",
                "serviceType": "Design",
                "provider": { "@id": `${siteUrl}/#organization` },
                "description": "End-to-end digital design from wireframes to polished interfaces. We create intuitive, visually appealing experiences for websites and apps.",
                "url": `${siteUrl}/webdesign`
            },
            {
                "@type": "Service",
                "name": "Brand Identity Design",
                "serviceType": "Branding",
                "provider": { "@id": `${siteUrl}/#organization` },
                "description": "Comprehensive branding packages including logos, style guides, and asset kits. We craft cohesive visual identities that communicate your brand’s essence.",
                "url": `${siteUrl}/brandidentity`
            },
            {
                "@type": "Service",
                "name": "Social Media Marketing",
                "serviceType": "Marketing",
                "provider": { "@id": `${siteUrl}/#organization` },
                "description": "Full-service social media management—from organic content creation to paid campaigns. We build engaging narratives and measurable strategies.",
                "url": `${siteUrl}/socialmedia`
            },
            {
                "@type": "Service",
                "name": "SEO & Website Audits",
                "serviceType": "SEO",
                "provider": { "@id": `${siteUrl}/#organization` },
                "description": "Data-driven SEO audits and optimizations to improve rankings. We analyze technical health, content gaps, and backlink profiles.",
                "url": `${siteUrl}/seowebsite`
            },
            {
                "@type": "Service",
                "name": "AI Services",
                "serviceType": "Technology",
                "provider": { "@id": `${siteUrl}/#organization` },
                "description": "Integrating cutting-edge AI into business workflows—from intelligent chatbots to generative content engines.",
                "url": `${siteUrl}/aiservices`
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
