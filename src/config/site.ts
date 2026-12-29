/**
 * Central site configuration.
 * Business details that are not yet confirmed live in `config/contact.ts`
 * and are read from environment variables.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Khejri Journeys",
  shortName: "Khejri",
  tagline: "Thoughtfully Curated. Authentically Indian.",
  description:
    "Khejri Journeys is a Jaipur-based travel company creating private Golden Triangle tours, Rajasthan journeys and day tours, with local guides who speak English, Spanish, German and French.",
  url: resolveSiteUrl(),
  locale: "en_GB",
  /** Languages the site is published in. Add codes here when translations are introduced. */
  languages: ["en"] as const,
  defaultOgImage: "/images/og/og-default.jpg",
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  countryCode: "IN",
  /** Languages our guides speak. Shown across the site — edit here. */
  guideLanguages: ["English", "Spanish", "German", "French"],
  keywords: [
    "Golden Triangle tour",
    "Golden Triangle tour packages India",
    "Delhi Agra Jaipur tour",
    "Taj Mahal tour from Delhi",
    "Jaipur day tours",
    "Spanish speaking guide India",
    "German speaking guide Jaipur",
    "French speaking guide Rajasthan",
    "Aravalli trek Jaipur",
    "Rajasthan tour packages",
    "India tours for international travellers",
    "private Rajasthan tours",
    "Golden Triangle India tours",
    "Jaipur travel agency",
    "customised India tours",
    "private India travel experiences",
  ],
} as const;



/*
 * Destination pages (/destinations, /destinations/[slug]) still exist but are
 * intentionally NOT linked anywhere, excluded from the sitemap and set to
 * noindex. To bring them back, add them to mainNav/footerNav and sitemap.ts.
 */


/**
 * Routes whose first section is a full-bleed photograph. The header sits
 * transparently over these until the visitor scrolls.
 */
export const overlayHeaderRoutes = [/^\/$/, /^\/tours(\/[^/]+)?$/, /^\/destinations(\/[^/]+)?$/, /^\/about$/];
