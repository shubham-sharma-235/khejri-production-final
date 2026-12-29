import type { Testimonial } from "@/types/travel";

/**
 * TRAVELLER REVIEWS — shown on the homepage and on /reviews.
 *
 * Add ONLY genuine reviews from real Khejri Journeys travellers, with their
 * permission to publish their words, first name and country. Never write,
 * edit the meaning of, or "improve" a review. Set `verified: true` once you
 * have the traveller's permission.
 *
 * Reviews arrive on WhatsApp from the form on /reviews (it asks for that
 * permission), or you can copy one from your Google Business Profile.
 *
 * Example:
 * {
 *   id: "2026-03-sarah-m",
 *   quote: "Their words, exactly as written.",
 *   name: "Sarah M.",
 *   country: "United Kingdom",
 *   journey: "Golden Triangle Tour, 4 Days",
 *   tourSlug: "golden-triangle-tour-4-days",
 *   rating: 5,
 *   travelled: "March 2026",
 *   source: "WhatsApp",
 *   verified: true,
 * },
 */
export const testimonials: Testimonial[] = [];

export function verifiedTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.verified);
}

/** Link to "Write a review" on your Google Business Profile — set NEXT_PUBLIC_GOOGLE_REVIEW_URL */
export function googleReviewUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim();
  return url && /^https:\/\/(g\.page|www\.google\.[a-z.]+|maps\.app\.goo\.gl|search\.google\.com)\//.test(url) ? url : null;
}
