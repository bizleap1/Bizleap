/**
 * Case Studies Data Registry
 * Entries where `published === false` or `client`/`results` contain "TODO"
 * are automatically hidden in production (excluded from /case-studies,
 * /case-studies/[slug], landing page links, and sitemap-0.xml).
 */

import { BUSINESS_INFO } from "../lib/businessInfo";

export const CASE_STUDIES_HUB = {
  url: "/case-studies",
  metaTitle: "Meta Ads Case Studies | Bizleap – Digital Marketing Agency Nagpur",
  metaDescription:
    "Real results from Bizleap: ₹1 Cr+ ad spend managed and 10,000+ leads delivered for brands in education, salons, fashion, food-tech and healthcare.",
  h1: "Results That Speak for Themselves",
  intro:
    "Bizleap is a performance marketing agency based in Nagpur. We manage more than ₹25 lakh in ad spend every month for brands across Maharashtra and beyond.",
  stats: [
    { value: "₹1 Cr+", label: "Total Ad Spend" },
    { value: "₹25L+", label: "Monthly Ad Spend" },
    { value: "10,000+", label: "Leads" },
    { value: "1,000+", label: "Qualified Leads" },
  ],
  positioningNote:
    "We don't chase cheap clicks. Every campaign is built around one question: did it bring the business real customers?",
};

export const CASE_STUDY_CTA = {
  heading: "Want results like these for your business?",
  description:
    "Bizleap has managed more than ₹1 crore in ad spend for 350+ brands. Book a free ads audit and we'll show you where your budget is leaking.",
  phoneDisplay: BUSINESS_INFO.primaryPhone,
  phoneHref: BUSINESS_INFO.primaryPhoneHref,
  emailDisplay: "Kaushal@bizleap.in",
  emailHref: "mailto:Kaushal@bizleap.in",
};

export const CASE_STUDIES_DATA = [
  {
    slug: "asma-education-meta-ads",
    published: true,
    leadId: "praveer-tarudkar",
    client: "Advait Share Market Academy (ASMA)",
    industry: "Education & Stock Market Coaching",
    city: "Nagpur, Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "meta-ads-agency-in-nagpur",
      "ppc-advertising-agency",
      "social-media-marketing-agency",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
      "digital-marketing-agency-nagpur-marathi",
    ],
    metaTitle: "ASMA Case Study: ~12x Campaign ROAS on Meta Ads | Bizleap",
    metaDescription:
      "How Bizleap fixed mistargeted Meta Ads for a Nagpur stock market academy and turned ₹16.8K in ad spend into 22 walk-ins and 5 admissions.",
    keywords: [
      "education lead generation Nagpur",
      "Meta ads for coaching institute",
      "admission ads agency",
    ],
    h1: "From Poor-Quality Leads to ~12x Campaign ROAS for a Stock Market Academy",
    headline: "From Poor-Quality Leads to ~12x Campaign ROAS for a Stock Market Academy",
    summary:
      "How Bizleap fixed mistargeted Meta Ads for a Nagpur stock market academy and turned ₹16.8K in ad spend into 22 walk-ins and 5 admissions.",
    businessContext:
      "Advait Share Market Academy (ASMA) operates stock market training programs in Nagpur targeting graduates, professionals, and retail investors looking for structured financial market education.",
    campaignObjective:
      "Generate qualified local enquiries from adult learners inside Nagpur willing to attend in-person academy counselling and enroll in ₹40,000+ courses, while staying compliant with Meta's financial education ad rules.",
    challenge:
      "ASMA, a stock market education academy in Nagpur, was getting plenty of enquiries, but very few of them turned into admissions. The ads were also getting rejected under Meta's financial services policy.",
    whatWeFound: [
      "One ad set meant for Nagpur was actually targeting all of India.",
      "Most of the budget went to WhatsApp Status, a low-intent placement.",
      "The age targeting was too broad and skewed young, while the course costs ₹40,000 or more.",
    ],
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "Hyperlocal targeting: 8 Nagpur localities, each with a 2.5 km radius, residents only.",
      "An audience aged 21 and over, interested in the stock market and investing.",
      "WhatsApp Status removed, with budget moved to high-intent placements.",
      "Ad copy rewritten so it stays education-only and complies with Meta's policies.",
      "Every enquiry tracked through to walk-in and admission.",
    ],
    resultsHeading: "Results (November 2026)",
    results: [
      "₹16,854 ad spend",
      "22 walk-ins at the academy",
      "5 admissions, about ₹2,00,000 in course revenue",
      "About 12x campaign return on ad spend (November 2026 campaign)",
    ],
    timeline: "November 2026",
    servicesUsed: [
      "Meta Ads",
      "Hyperlocal Geo-Targeting",
      "Policy-Compliant Copywriting",
      "Admission Tracking",
    ],
    relatedServiceLinks: [
      { label: "Meta Ads Agency in Nagpur", href: "/meta-ads-agency-in-nagpur" },
      { label: "Social Media & Performance Marketing", href: "/socialmedia" },
      { label: "PPC & Lead Generation", href: "/ppc-advertising-agency" },
      { label: "Digital Marketing in Nagpur", href: "/digital-marketing-agency-in-nagpur" },
    ],
    metricDefinitions:
      "Campaign ROAS (~12x) reflects reported November 2026 enrolled course fee revenue (~₹2,00,000 across 5 admissions) divided by ₹16,854 direct Meta ad spend (~11.87x rounded to ~12x). Walk-ins (22) track prospects who visited the Nagpur academy after enquiry.",
    attributionLimitations:
      "Reflects the documented November 2026 Meta Ads campaign window only and excludes counselor salaries, classroom overheads, agency management fee, and any non-ad walk-ins from organic word-of-mouth.",
    lessonsLearned: [
      "Auditing geo-targeting and placements uncovered All-India leakage and wasted WhatsApp Status impressions before raising budget.",
      "High-ticket classroom courses (₹40,000+) convert materially better when age targeting reflects decision-makers (21+) living near commuter radii.",
      "Framing ad copy strictly around educational curriculum eliminates policy rejections while attracting serious academy visitors.",
    ],
    relatedGuideLinks: [
      { label: "12-Point Nagpur Agency Checklist", href: "/blogs/how-to-choose-digital-marketing-agency-nagpur" },
      { label: "Top 10 Agencies in Nagpur (2026)", href: "/blogs/top-digital-marketing-agencies-in-nagpur" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "toni-and-guy-salon-meta-ads",
    published: true,
    leadId: "praveer-tarudkar",
    client: "TONI&GUY Nagpur",
    industry: "Luxury Salon & Beauty",
    city: "Nagpur, Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "meta-ads-agency-in-nagpur",
      "social-media-marketing-agency",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-in-mumbai",
      "digital-marketing-agency-nagpur-marathi",
    ],
    metaTitle:
      "TONI&GUY Nagpur Case Study: 193 WhatsApp Conversations via Meta Ads | Bizleap",
    metaDescription:
      "How Bizleap drove 193 WhatsApp conversations for TONI&GUY Nagpur in one month on Meta Ads, with Back Facial reels at ₹4.55 per conversation.",
    keywords: [
      "salon marketing Nagpur",
      "Meta ads for salons",
      "beauty business lead generation",
    ],
    h1: "193 WhatsApp Conversations for a Premium Salon in One Month",
    headline: "193 WhatsApp Conversations for a Premium Salon in One Month",
    summary:
      "How Bizleap drove 193 WhatsApp conversations for TONI&GUY Nagpur in one month on Meta Ads, with cost per conversation as low as ₹4.55 on reels.",
    businessContext:
      "TONI&GUY Nagpur is a luxury hair, scalp care, and beauty salon serving clients across Nagpur's affluent neighborhoods.",
    campaignObjective:
      "Drive direct Click-to-WhatsApp service enquiry conversations for signature high-ticket treatments during the festive season without bloating media spend.",
    challenge:
      "TONI&GUY Nagpur wanted more enquiry conversations for premium services such as Kérastase Head Spa, Back Facial and Glam Makeup, from customers in Nagpur's premium neighbourhoods.",
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "Click-to-WhatsApp ads, so customers could start an enquiry directly in chat.",
      "Service-wise ad sets for Head Spa, Back Facial and Makeup.",
      "Static and reel creatives tested side by side, with the winners scaled.",
      "Festive creatives timed to Karwa Chauth and Diwali.",
      "Targeting limited to Nagpur's premium areas.",
    ],
    resultsHeading: "Results (13 Oct – 10 Nov 2026)",
    results: [
      "193 WhatsApp booking conversations initiated",
      "₹6,097 total spend including GST",
      "Hair Spa & Back campaign: 157 conversations at ₹21.59 each",
      "Back Facial reel: ₹4.55 per conversation, the best performer",
      "1.56% CTR",
    ],
    timeline: "13 Oct – 10 Nov 2026",
    servicesUsed: [
      "Meta Ads",
      "Click-to-WhatsApp Ads",
      "Reels & Static Creative Testing",
      "Festive Campaign Execution",
    ],
    relatedServiceLinks: [
      { label: "Social Media Marketing Services", href: "/socialmedia" },
      { label: "Meta Ads Agency in Nagpur", href: "/meta-ads-agency-in-nagpur" },
      { label: "Social Media Marketing Agency", href: "/social-media-marketing-agency" },
      { label: "Digital Marketing in Nagpur", href: "/digital-marketing-agency-in-nagpur" },
    ],
    metricDefinitions:
      "193 WhatsApp conversations tracks total messaging conversations initiated via Click-to-WhatsApp ads between 13 Oct and 10 Nov 2026 on ₹6,097 total platform spend including GST (overall Hair Spa & Back campaign: 157 conversations at ₹21.59 each; Back Facial reel ad: ₹4.55 per conversation; 1.56% link/ad CTR).",
    attributionLimitations:
      "Measures initiated WhatsApp enquiry chats inside Meta Ads Manager rather than final billed salon POS appointments; front-desk confirmation and showroom walk-in closing remain tracked separately by the salon reception team.",
    lessonsLearned: [
      "Splitting specific treatments (Head Spa, Back Facial, Glam Makeup) into individual ad sets outperforms generic salon awareness ads.",
      "Testing static graphics alongside vertical service Reels revealed major cost-per-conversation efficiency on focused Reels.",
      "Festive timing around Karwa Chauth and Diwali pairs naturally with fast WhatsApp scheduling links.",
    ],
    relatedGuideLinks: [
      { label: "Top 10 Agencies in Nagpur (2026)", href: "/blogs/top-digital-marketing-agencies-in-nagpur" },
      { label: "Creator & Influencer Partnerships Guide", href: "/blogs/creator-influencer-partnerships-guide" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "tifstay-lead-generation",
    published: true,
    leadId: "praveer-tarudkar",
    client: "Tifstay",
    industry: "Food-Tech & PG Marketplace",
    city: "Nagpur, Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "meta-ads-agency-in-nagpur",
      "ppc-advertising-agency",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
      "digital-marketing-for-small-businesses",
      "digital-marketing-agency-in-pune",
    ],
    metaTitle: "Tifstay Case Study: 192 Leads in 8 Days at ₹21 CPL | Bizleap",
    metaDescription:
      "How Bizleap generated 192 leads in 8 days for Tifstay, Nagpur's tiffin and PG marketplace, by targeting students and working professionals.",
    keywords: [
      "lead generation for startups Nagpur",
      "PG and tiffin marketing",
      "student targeting Meta ads",
    ],
    h1: "192 Leads in 8 Days for a Tiffin & PG Marketplace",
    headline: "192 Leads in 8 Days for a Tiffin & PG Marketplace",
    summary:
      "How Bizleap generated 192 leads in 8 days for Tifstay, Nagpur's tiffin and PG marketplace, by targeting students and working professionals.",
    businessContext:
      "Tifstay is a local food-tech and accommodation discovery marketplace in Nagpur helping college students and young working professionals find verified tiffin subscriptions and PG housing.",
    campaignObjective:
      "Validate student versus working-professional demand rapidly and scale lead volume at low acquisition cost during an October 2026 sprint.",
    challenge:
      "Tifstay connects students and working professionals in Nagpur with tiffin services and PG accommodation. It needed a steady, affordable flow of enquiries.",
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "A 2-day test campaign to validate audiences before scaling.",
      "Separate ad sets for students and for working professionals.",
      "Targeting around colleges, hostels and tiffin-related interests.",
      "Budget shifted toward the best-performing audience.",
    ],
    resultsHeading: "Results (October 2026)",
    results: [
      "192 leads in 8 days",
      "₹21.53 cost per lead including GST",
      "Students ad set: ₹17.95 CPL, the top performer",
      "The test phase delivered 22 leads at ₹11.86 CPL",
    ],
    timeline: "8 Days (October 2026)",
    servicesUsed: [
      "Meta Ads",
      "Audience Validation",
      "Startup Lead Generation",
      "Budget Optimization",
    ],
    relatedServiceLinks: [
      { label: "Meta Ads Agency in Nagpur", href: "/meta-ads-agency-in-nagpur" },
      { label: "Startups & SMEs Marketing", href: "/digital-marketing-agency-for-startups-and-smes-maharashtra" },
      { label: "PPC Advertising Agency", href: "/ppc-advertising-agency" },
      { label: "Digital Marketing in Nagpur", href: "/digital-marketing-agency-in-nagpur" },
    ],
    metricDefinitions:
      "192 leads reflects Meta Ads Manager lead submissions across the 8-day October 2026 campaign at an average CPL of ₹21.53 including GST (2-day test sprint: 22 leads at ₹11.86 CPL; Students ad set: ₹17.95 CPL).",
    attributionLimitations:
      "Captures ad-attributed enquiries within the 8-day October 2026 test-and-scale sprint; downstream subscription duration or PG lease tenure is managed independently by Tifstay.",
    lessonsLearned: [
      "Running a 48-hour validation budget before scaling separates high-response student clusters from slower segments without burning launch capital.",
      "Segmenting college hostel zones separately from corporate hubs clarifies exactly where budget scales cleanly.",
    ],
    relatedGuideLinks: [
      { label: "Top Agencies for Startups & SMEs in Maharashtra", href: "/blogs/top-digital-marketing-agencies-maharashtra-startups-smes" },
      { label: "12-Point Nagpur Agency Checklist", href: "/blogs/how-to-choose-digital-marketing-agency-nagpur" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "miraya-fashion-hiring-ads",
    published: true,
    leadId: "praveer-tarudkar",
    client: "Miraya By Garima",
    industry: "Fashion Boutique & Retail",
    city: "Nagpur, Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "digital-marketing-agency-in-vidarbha",
      "meta-ads-agency-in-nagpur",
      "social-media-marketing-agency",
      "digital-marketing-for-small-businesses",
    ],
    metaTitle:
      "Miraya By Garima Case Study: 35 Job Applicants for ₹725 | Bizleap",
    metaDescription:
      "How Bizleap used Meta Ads to bring 35 job applicants to a Nagpur fashion boutique in one week, at ₹20.73 per applicant.",
    keywords: [
      "hiring ads Nagpur",
      "recruitment through Meta ads",
      "fashion boutique marketing",
    ],
    h1: "35 Job Applicants in One Week for a Fashion Boutique",
    headline: "35 Job Applicants in One Week for a Fashion Boutique",
    summary:
      "How Bizleap used Meta Ads to bring 35 job applicants to a Nagpur fashion boutique in one week, at ₹20.73 per applicant.",
    businessContext:
      "Miraya By Garima is a fashion boutique and apparel retail brand headquartered in Nagpur with seasonal shopper reach extending across Vidarbha.",
    campaignObjective:
      "Source Sales Manager job candidates within one week using a micro-budget hyperlocal WhatsApp campaign instead of traditional recruitment portals.",
    challenge:
      "Miraya By Garima, a fashion boutique in Nagpur, needed to hire Sales Managers quickly, without paying for a job portal or a recruiter.",
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "A 7-day hiring campaign in Nagpur with a ₹1,000 budget including GST.",
      "One clear static creative and a click-to-WhatsApp CTA, so applying took a single tap.",
      "Simple, direct copy built around the roles on offer.",
    ],
    resultsHeading: "Results",
    results: [
      "35 job applicants in 7 days",
      "₹725 total spend including GST",
      "₹20.73 per applicant, below the planned ₹25–55",
      "The result reached the top of the forecast range of 15–35",
    ],
    extraNote:
      "We also ran Miraya's Diwali sales campaign across Nagpur, Wardha, Amravati and Gondia.",
    timeline: "7 Days",
    servicesUsed: [
      "Meta Ads",
      "Click-to-WhatsApp Recruitment",
      "Static Ad Design",
      "Regional Diwali Campaigns",
    ],
    relatedServiceLinks: [
      { label: "Meta Ads Agency in Nagpur", href: "/meta-ads-agency-in-nagpur" },
      { label: "Digital Marketing in Vidarbha", href: "/digital-marketing-agency-in-vidarbha" },
      { label: "Social Media Marketing Services", href: "/socialmedia" },
      { label: "Small Business Marketing", href: "/digital-marketing-for-small-businesses" },
    ],
    metricDefinitions:
      "35 job applicants counts direct WhatsApp application conversations received during the 7-day Nagpur recruitment flight out of ₹725 total ad spend including GST (₹20.73 per applicant vs ₹25–55 benchmark forecast of 15–35 applicants).",
    attributionLimitations:
      "Measures initial candidate enquiries initiated on WhatsApp; candidate screening, store interviews, and final retention are outside ad platform metrics. Note on the regional Diwali sales campaign mentions geographic scope only without unverified revenue claims.",
    lessonsLearned: [
      "Removing multi-page resume forms in favor of a clear static role card + 1-tap Click-to-WhatsApp CTA drives fast local candidate response.",
      "Micro-budgets (under ₹1,000) work effectively when targeting radius and role copy match local retail talent.",
    ],
    relatedGuideLinks: [
      { label: "Top Agencies in Vidarbha (2026)", href: "/blogs/top-digital-marketing-agencies-in-vidarbha" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "suko-d2c-fashion-meta-ads",
    published: true,
    leadId: "praveer-tarudkar",
    client: "SUKO",
    industry: "D2C Women's Workwear",
    city: "Maharashtra & Pan-India D2C",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "ecommerce-digital-marketing-agency",
      "social-media-marketing-agency",
      "ppc-advertising-agency",
      "meta-ads-agency-in-nagpur",
      "digital-marketing-agency-in-mumbai",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
    ],
    metaTitle:
      "SUKO Case Study: 1.4 Lakh Reach for a Premium D2C Brand | Bizleap",
    metaDescription:
      "How Bizleap built awareness and high-intent leads for SUKO, a premium Indian women's workwear brand, with a full-funnel Meta Ads strategy.",
    keywords: [
      "D2C brand marketing",
      "premium fashion Meta ads",
      "full-funnel ads strategy",
    ],
    h1: "Launching a Premium Women's Workwear Brand with Full-Funnel Ads",
    headline: "Launching a Premium Women's Workwear Brand with Full-Funnel Ads",
    summary:
      "How Bizleap built awareness and high-intent leads for SUKO, a premium Indian women's workwear brand, with a full-funnel Meta Ads strategy.",
    businessContext:
      "SUKO (ICW by Suko) is an Indian D2C women's executive workwear brand positioning tailored garments above ₹10,000 for professional women.",
    campaignObjective:
      "Build initial brand reach among working women across key metro/Maharashtra audiences and convert interest into direct buyer conversations for high-ticket apparel.",
    challenge:
      "SUKO sells premium executive workwear for Indian women, with products priced above ₹10,000. As a new brand, it needed awareness first and then serious buyers.",
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "Top of funnel: an awareness campaign to reach working women in the target market.",
      "Middle of funnel: a website sales campaign to test direct conversion.",
      "Bottom of funnel: a Diwali messaging campaign for one-to-one conversations with interested buyers.",
    ],
    resultsHeading: "Results",
    results: [
      "1.42 lakh people reached and 1.67 lakh impressions",
      "39 high-intent buyer conversations from the Diwali campaign",
      "2.09% CTR on messaging ads",
      "A warm audience built for retargeting",
    ],
    keyInsight:
      "For high-ticket products, a direct conversation converts better than sending people straight to checkout.",
    timeline: "Launch & Festive Funnel",
    servicesUsed: [
      "Full-Funnel Meta Ads",
      "D2C Awareness & Retargeting",
      "Website Conversion Testing",
      "WhatsApp / Messaging Ads",
    ],
    relatedServiceLinks: [
      { label: "E-Commerce Digital Marketing", href: "/ecommerce-digital-marketing-agency" },
      { label: "Social Media Marketing Services", href: "/socialmedia" },
      { label: "Brand Identity Design", href: "/brandidentity" },
      { label: "Maharashtra Digital Marketing Hub", href: "/best-digital-marketing-agency-in-maharashtra" },
    ],
    metricDefinitions:
      "1.42 lakh reach and 1.67 lakh impressions reflect top-of-funnel Meta campaign delivery; 39 buyer conversations and 2.09% CTR reflect the Diwali messaging funnel performance.",
    attributionLimitations:
      "Tracks reach, impressions, messaging CTR, and buyer conversations generated via Meta Ads Manager; private concierge invoice closing and repeat order LTV stay inside brand store records.",
    lessonsLearned: [
      "New apparel labels above ₹10,000 AOV frequently see stronger buyer confidence through one-to-one sizing and styling conversations than immediate cold cart checkouts.",
      "Warm video/engagement pools built at top-of-funnel lower messaging resistance during seasonal festive peaks.",
    ],
    relatedGuideLinks: [
      { label: "Psychology of Conversions in UI/UX", href: "/blogs/psychology-of-conversions-ui-ux" },
      { label: "Omnichannel Brand Scaling Guide", href: "/blogs/data-driven-brand-scaling" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "publycare-b2b-pharmacy-ads",
    published: true,
    leadId: "praveer-tarudkar",
    client: "PublyCare",
    industry: "Healthcare & B2B App Platform",
    city: "Sitabuldi, Nagpur",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "meta-ads-agency-in-nagpur",
      "ppc-advertising-agency",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
      "digital-marketing-for-small-businesses",
      "digital-strategy-company",
    ],
    metaTitle: "PublyCare Case Study: B2B Leads from Pharmacy Owners | Bizleap",
    metaDescription:
      "How Bizleap used hyperlocal Meta Ads to reach pharmacy owners near Sitabuldi, Nagpur, and onboard them onto the PublyCare app.",
    keywords: [
      "B2B lead generation Nagpur",
      "healthcare marketing",
      "hyperlocal Meta ads",
    ],
    h1: "Hyperlocal B2B Ads to Onboard Pharmacies onto a Healthcare App",
    headline: "Hyperlocal B2B Ads to Onboard Pharmacies onto a Healthcare App",
    summary:
      "How Bizleap used hyperlocal Meta Ads to reach pharmacy owners near Sitabuldi, Nagpur, and onboard them onto the PublyCare app.",
    businessContext:
      "PublyCare is a Nagpur-based local healthcare discovery platform connecting patients with neighborhood pharmacies, doctors, and ambulance services.",
    campaignObjective:
      "Reach pharmacy store owners concentrated around Sitabuldi market via low-budget hyperlocal ads and start direct B2B app-listing onboarding conversations.",
    challenge:
      "PublyCare, a pharmacy, doctor and ambulance platform in Nagpur, needed pharmacy owners to list on its app. That is a niche B2B audience that's hard to reach.",
    strategyHeading: "Our Strategy",
    whatWeDid: [
      "Hyperlocal targeting around the Sitabuldi market area.",
      "Click-to-WhatsApp ads for direct conversations with owners.",
      "Placement analysis to cut spend on low-performing placements.",
      "UGC reels featuring real pharmacy owners to build trust.",
    ],
    resultsHeading: "Results",
    results: [
      "18 conversations with pharmacy owners",
      "₹2,000 total budget including GST",
      "About ₹111 per B2B decision-maker conversation",
    ],
    timeline: "Hyperlocal B2B Campaign",
    servicesUsed: [
      "B2B Meta Ads",
      "Sitabuldi Hyperlocal Targeting",
      "Placement Analysis",
      "UGC Reels & Click-to-WhatsApp",
    ],
    relatedServiceLinks: [
      { label: "Meta Ads Agency in Nagpur", href: "/meta-ads-agency-in-nagpur" },
      { label: "PPC Advertising Agency", href: "/ppc-advertising-agency" },
      { label: "Digital Strategy Company", href: "/digital-strategy-company" },
      { label: "Digital Marketing in Nagpur", href: "/digital-marketing-agency-in-nagpur" },
    ],
    metricDefinitions:
      "18 pharmacy owner conversations measures Click-to-WhatsApp chats initiated on ₹2,000 total budget including GST (~₹111 average spend per B2B owner conversation).",
    attributionLimitations:
      "Reports ad-driven WhatsApp conversations near Sitabuldi; final pharmacy KYC verification and live app catalog activation are completed by PublyCare's onboarding team.",
    lessonsLearned: [
      "Peer UGC reels featuring real local pharmacy owners establish immediate B2B trust faster than polished product mockups.",
      "Tight commercial-cluster radius targeting around wholesale/retail zones (such as Sitabuldi) prevents small B2B budgets from leaking across residential suburbs.",
    ],
    relatedGuideLinks: [
      { label: "B2B Marketing Automation Playbook", href: "/blogs/marketing-automation-b2b" },
      { label: "Top Agencies for Startups & SMEs in Maharashtra", href: "/blogs/top-digital-marketing-agencies-maharashtra-startups-smes" },
    ],
    datePublished: "2026-12-06",
    dateModified: "2026-12-18",
  },
  {
    slug: "britannia",
    published: false,
    client: "Britannia",
    industry: "FMCG & Packaged Foods",
    city: "Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-mumbai",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-in-nagpur",
    ],
    headline: "Digital Brand & Campaign Execution Supporting Britannia",
    summary:
      "TODO: Add verified one-line campaign summary for Britannia across digital creative or regional marketing initiatives.",
    challenge:
      "TODO: Describe the verified business or campaign objective Britannia partnered with Bizleap to solve.",
    whatWeDid: [
      "TODO: Detail verified strategy, creative production, digital activation, or web deliverable 1.",
      "TODO: Detail verified channel execution or asset rollout 2.",
      "TODO: Detail verified coordination, optimization, or tracking deliverable 3.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., reach, engagement lift, or conversions)",
      "TODO: Verified numeric metric 2",
      "TODO: Verified qualitative outcome backed by data",
    ],
    timeline: "TODO: Verify campaign timeline (e.g., 3 months / Q2–Q3)",
    servicesUsed: ["Brand Communication", "Digital Creative", "Campaign Execution"],
    datePublished: "2026-12-04",
  },
  {
    slug: "honda",
    published: false,
    client: "Honda",
    industry: "Automotive & Mobility",
    city: "Nagpur & Maharashtra",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-in-nagpur",
      "digital-marketing-agency-in-vidarbha",
      "digital-marketing-agency-in-pune",
    ],
    headline: "Regional & Digital Growth Campaigns Supporting Honda",
    summary:
      "TODO: Add verified one-line summary covering Honda digital lead generation, local visibility, or creative execution.",
    challenge:
      "TODO: Describe the verified market challenge or dealership/model promotion challenge addressed.",
    whatWeDid: [
      "TODO: Detail verified creative, social video, or landing page execution 1.",
      "TODO: Detail verified paid search / Meta Ads or local SEO work 2.",
      "TODO: Detail verified lead-capture or showroom enquiry routing workflow 3.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., qualified test-ride / dealership leads or CPL change)",
      "TODO: Verified numeric metric 2",
      "TODO: Verified campaign outcome",
    ],
    timeline: "TODO: Verify campaign duration",
    servicesUsed: ["Social Media Marketing", "Performance Ads", "Local Lead Generation"],
    datePublished: "2026-12-04",
  },
  {
    slug: "maharashtra-sme-growth",
    published: false,
    client: "TODO: Maharashtra SME Client Name",
    industry: "TODO: Industry (e.g., Manufacturing / Healthcare / D2C / Real Estate)",
    city: "TODO: City in Maharashtra (Pune / Mumbai / Nagpur / Nashik)",
    relevantCitySlugs: [
      "best-digital-marketing-agency-in-maharashtra",
      "digital-marketing-agency-for-startups-and-smes-maharashtra",
      "digital-marketing-agency-in-pune",
      "digital-marketing-agency-in-mumbai",
    ],
    headline: "TODO: Integrated Digital Transformation Headline for Maharashtra SME",
    summary:
      "TODO: Add a verified one-line summary of the Maharashtra SME engagement and outcome.",
    challenge:
      "TODO: Explain the SME's starting bottlenecks (website speed, low lead volume, disconnected vendors, etc.).",
    whatWeDid: [
      "TODO: Verified branding / website redesign / Next.js performance build steps.",
      "TODO: Verified technical SEO / Google Business Profile / content architecture work.",
      "TODO: Verified Meta Ads / Google Ads / AI lead workflow implementation.",
    ],
    results: [
      "TODO: Verified numeric metric 1 (e.g., % increase in qualified enquiries or ROAS)",
      "TODO: Verified numeric metric 2 (e.g., CPL reduction or organic clicks growth)",
      "TODO: Verified business impact summary",
    ],
    timeline: "TODO: Verify timeline (e.g., 6 months)",
    servicesUsed: ["Web Design", "Technical SEO", "Meta & Google Ads"],
    datePublished: "2026-12-04",
  },
];

export function isCaseStudyPublished(entry) {
  if (!entry || entry.published === false) return false;
  if (typeof entry.client === "string" && /TODO/i.test(entry.client)) {
    return false;
  }
  const resultsList = Array.isArray(entry.results)
    ? entry.results
    : entry.results
      ? [entry.results]
      : [];
  if (resultsList.length === 0) return false;
  return !resultsList.some((line) => /TODO/i.test(String(line)));
}

export function getPublishedCaseStudies() {
  return CASE_STUDIES_DATA.filter(isCaseStudyPublished);
}

export function getPublishedCaseStudyBySlug(slug) {
  return getPublishedCaseStudies().find((item) => item.slug === slug) || null;
}
