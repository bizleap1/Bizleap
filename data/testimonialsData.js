/**
 * Client Testimonials Registry (Google Reviews)
 *
 * Replace "TODO" placeholders with verified client quotes and direct Google review URLs.
 * Entries containing "TODO" in name, text, or sourceUrl are automatically hidden
 * from both /testimonials and the landing page "What clients say" sections.
 *
 * NOTE: Do NOT emit Review or AggregateRating JSON-LD schema for self-hosted
 * testimonial blocks on landing pages or /testimonials.
 */

export const TESTIMONIALS_DATA = [
  {
    id: "testimonial-1",
    name: "Chaitanya Tarekar",
    business: "Verified Google Review",
    city: "",
    text: "I came for social media marketing and stayed for the mysterious increase in engagement. I still don't know exactly what they did, but apparently the algorithm approves. Great team, smooth communication, and results that made my analytics look unusually optimistic.",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/116937540630249564951/reviews?hl=en-GB",
  },
  {
    id: "testimonial-2",
    name: "Prerna Deotale",
    business: "Verified Google Review",
    city: "",
    text: "BizLeap provides efficient, client-focused business solutions with a professional and responsive team",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/102386110444613246500/reviews?hl=en-GB",
  },
  {
    id: "testimonial-3",
    name: "Khushi Agrawal",
    business: "Verified Google Review",
    city: "",
    text: "I had a great experience with BizLeap. The team was outstanding, and the management was professional and supportive.",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/114363535022124644133/reviews?hl=en-GB",
  },
  {
    id: "testimonial-4",
    name: "Sumedh Patil",
    business: "Verified Google Review",
    city: "",
    text: "Amazing experience with Bizleap! Professional team, creative strategies, and great results. Highly satisfied with their digital marketing services. Definitely recommend!",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/100335461574565345779/reviews?hl=en-GB",
  },
  {
    id: "testimonial-5",
    name: "Devyanshu Dharod",
    business: "Google Local Guide",
    city: "",
    text: "Best for new Startup marketing ✨",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/104897318166299248603/reviews?hl=en-GB",
  },
  {
    id: "testimonial-6",
    name: "Aman Syed",
    business: "Verified Google Review",
    city: "",
    text: "Very nice and budget friendy marketing agency , got too much boost to my Instagram business, very helful and nice staff and service , nice owner very handsom",
    rating: 5,
    sourceUrl: "https://www.google.com/maps/contrib/105265501886722322431/reviews?hl=en-GB",
  },
  {
    id: "testimonial-7",
    name: "TODO: Client Full Name 7",
    business: "TODO: Business Name 7",
    city: "Vidarbha",
    text: "TODO: Paste verified Google review quote from client 7.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-8",
    name: "TODO: Client Full Name 8",
    business: "TODO: Business Name 8",
    city: "Nagpur",
    text: "TODO: Paste verified Google review quote from client 8.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-9",
    name: "TODO: Client Full Name 9",
    business: "TODO: Business Name 9",
    city: "Maharashtra",
    text: "TODO: Paste verified Google review quote from client 9.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-10",
    name: "TODO: Client Full Name 10",
    business: "TODO: Business Name 10",
    city: "Nagpur",
    text: "TODO: Paste verified Google review quote from client 10.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
];

export function isTestimonialPublished(entry) {
  if (!entry) return false;
  const required = [entry.name, entry.text, entry.sourceUrl];
  if (required.some((v) => typeof v !== "string" || !v.trim() || /TODO/i.test(v))) {
    return false;
  }
  if (/TODO/i.test(entry.business || "") || /TODO/i.test(entry.city || "")) {
    return false;
  }
  return /^https?:\/\//i.test(entry.sourceUrl.trim());
}

export function getPublishedTestimonials() {
  return TESTIMONIALS_DATA.filter(isTestimonialPublished);
}
