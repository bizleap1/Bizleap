/**
 * AUTHOR REGISTRY
 * Approved authors: Kaushal B, Akshat Soni, Indrajit Kshirsagar, Praveer Sunil Tarudkar
 * Aditya Sule is NOT an approved author and must NOT be added here.
 * Any blog records attributed to Aditya Sule require MANUAL reassignment.
 */
export const AUTHORS_DATA = [
  {
    id: "kaushal-b",
    name: "Kaushal B",
    role: "Co-Founder & CTO",
    bio: "Kaushal B is Co-Founder & CTO at Bizleap, a growth marketer and AI specialist with a deep understanding of enterprise-scale automation. He helps brands transform their operations through advanced technology.",
    image: "/kaushal banginwar.JPEG",
    sameAs: [
      "https://kaushalbanginwar.in",
      "https://www.linkedin.com/in/kaushalbanginwar"
    ],
    socials: {
      website: "https://kaushalbanginwar.in",
      linkedin: "https://www.linkedin.com/in/kaushalbanginwar",
      twitter: "https://twitter.com/"
    }
  },
  {
    id: "akshat-soni",
    name: "Akshat Soni",
    role: "Co-Founder & CEO",
    bio: "Akshat Soni is Co-Founder & CEO at Bizleap, merging premium visual design with psychological conversion strategies to craft B2B experiences that drive measurable impact.",
    image: "/team/akshat soni.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/in/theakshatsoni/",
      twitter: "https://twitter.com/"
    }
  },
  {
    id: "indrajit-kshirsagar",
    name: "Indrajit Kshirsagar",
    role: "AI Specialist & General Manager Technology and Operations",
    bio: "Indrajit specializes in AI, site architecture, and performance optimization, ensuring that high-converting websites deliver exceptional experiences.",
    image: "/team/indrajit kshirsagar.jpeg",
    socials: {
      linkedin: "https://linkedin.com/in/",
      twitter: "https://twitter.com/"
    }
  },
  {
    id: "praveer-tarudkar",
    name: "Praveer Sunil Tarudkar",
    alternateName: "Praveer Tarudkar",
    role: "Meta Ads Specialist & Web Developer, Bizleap",
    bio: "Praveer Sunil Tarudkar is a Nagpur-based performance marketer and Meta Ads Specialist & Web Developer at Bizleap. He manages ₹1 lakh+ in monthly ad spend across Meta Ads and Google Ads, with 24.05x as the highest ROAS achieved on a campaign. Holding a B.Tech in Computer Science from GH Raisoni University, his work spans Meta Ads, Google Ads, GA4, conversion rate optimisation, lead generation, and A/B testing across brands including ICW by Suko, MYSA, Rajwadi Rajputi Poshak, Tifstay, TONI&GUY, Universal Education Consultants, Wealth Acumen, ASMA (Advait Share Market Academy), and MilesAlong Smiles.",
    image: "/team/praveer.png",
    education: "B.Tech Computer Science, GH Raisoni University",
    alumniOf: "GH Raisoni University",
    skills: [
      "Meta Ads",
      "Google Ads",
      "GA4",
      "Conversion Rate Optimisation",
      "Lead Generation",
      "A/B Testing"
    ],
    brands: [
      "ICW by Suko",
      "MYSA",
      "Rajwadi Rajputi Poshak",
      "Tifstay",
      "TONI&GUY",
      "Universal Education Consultants",
      "Wealth Acumen",
      "ASMA (Advait Share Market Academy)",
      "MilesAlong Smiles"
    ],
    knowsAbout: [
      "Meta Ads",
      "Facebook Ads",
      "Instagram Ads",
      "Google Ads",
      "Performance Marketing",
      "Lead Generation",
      "GA4",
      "Conversion Rate Optimisation",
      "A/B Testing"
    ],
    areaServed: ["Nagpur", "Vidarbha", "Maharashtra"],
    sameAs: [
      "https://praveertarudkar.in",
      "https://www.linkedin.com/in/praveer-tarudkar-5806a936b",
      "https://www.instagram.com/praveer_tarudkar"
    ],
    socials: {
      website: "https://praveertarudkar.in",
      linkedin: "https://www.linkedin.com/in/praveer-tarudkar-5806a936b",
      instagram: "https://www.instagram.com/praveer_tarudkar"
    }
  }
];

/**
 * Helper: get author slug from name
 * Returns null if the author is not in the approved registry.
 */
export function getAuthorSlug(authorName) {
  const author = AUTHORS_DATA.find(
    (a) => a.name === authorName || a.alternateName === authorName
  );
  return author ? author.id : null;
}
