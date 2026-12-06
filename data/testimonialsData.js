/**
 * Client Testimonials Registry (Google Reviews)
 *
 * Replace "TODO" placeholders with verified client quotes and direct Google review URLs.
 * Entries containing "TODO" in any field are automatically hidden from both
 * /testimonials and the landing page "What clients say" sections.
 *
 * NOTE: Do NOT emit Review or AggregateRating JSON-LD schema for self-hosted
 * testimonial blocks on landing pages or /testimonials.
 */

export const TESTIMONIALS_DATA = [
  {
    id: "testimonial-1",
    name: "TODO: Client Full Name 1",
    business: "TODO: Business Name 1",
    city: "Nagpur",
    text: "TODO: Paste verified Google review quote from client 1.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-2",
    name: "TODO: Client Full Name 2",
    business: "TODO: Business Name 2",
    city: "Nagpur",
    text: "TODO: Paste verified Google review quote from client 2.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-3",
    name: "TODO: Client Full Name 3",
    business: "TODO: Business Name 3",
    city: "Nagpur",
    text: "TODO: Paste verified Google review quote from client 3.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-4",
    name: "TODO: Client Full Name 4",
    business: "TODO: Business Name 4",
    city: "Maharashtra",
    text: "TODO: Paste verified Google review quote from client 4.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-5",
    name: "TODO: Client Full Name 5",
    business: "TODO: Business Name 5",
    city: "Pune",
    text: "TODO: Paste verified Google review quote from client 5.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
  },
  {
    id: "testimonial-6",
    name: "TODO: Client Full Name 6",
    business: "TODO: Business Name 6",
    city: "Mumbai",
    text: "TODO: Paste verified Google review quote from client 6.",
    rating: 5,
    sourceUrl: "TODO: https://g.page/r/.../review",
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
  const required = [entry.name, entry.business, entry.city, entry.text, entry.sourceUrl];
  if (required.some((v) => typeof v !== "string" || !v.trim() || /TODO/i.test(v))) {
    return false;
  }
  return /^https?:\/\//i.test(entry.sourceUrl.trim());
}

export function getPublishedTestimonials() {
  return TESTIMONIALS_DATA.filter(isTestimonialPublished);
}
