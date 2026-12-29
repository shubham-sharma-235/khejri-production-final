/**
 * Shared content types. These mirror the shape a headless CMS (Sanity,
 * Strapi, Contentful…) would return, so the `data/` files can later be
 * swapped for CMS queries without touching UI components.
 */

export type ImageAsset = {
  /** Path under /public (e.g. /images/khejri/x.jpg) or a full https URL */
  src: string;
  /** Descriptive alt text for screen readers and SEO */
  alt: string;
  /** Intrinsic dimensions — used to prevent layout shift */
  width: number;
  height: number;
  /**
   * True for temporary stock photography that should ideally be replaced
   * with Khejri Journeys' own photos before or after launch.
   */
  placeholder?: boolean;
  /** Art-direction brief for the photographer / stock search */
  brief?: string;
  credit?: string;
  /** Hosted photo, loaded directly from a third-party CDN (stock / Wikimedia) */
  remote?: boolean;
  /** Link to the photo's source page, for attribution */
  creditUrl?: string;
  license?: string;
};

/** Top-level tour categories — see src/data/collections.ts */
export type CollectionSlug = "golden-triangle-tours" | "rajasthan-tours" | "day-tours" | "treks";

export type PackageKind = "tour" | "day-tour" | "trek";

export type TravelStyle = "private" | "luxury" | "cultural" | "family" | "slow-travel" | "adventure";

export type DurationBand = "day" | "short" | "medium" | "long";

export type ItineraryDay = {
  day: number;
  /** Overrides the "Day N" label, e.g. "Morning" for day tours */
  label?: string;
  title: string;
  location: string;
  description: string;
  highlights?: string[];
  overnight?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type TravelPackage = {
  slug: string;
  name: string;
  tagline: string;
  kind: PackageKind;
  /** Number of days, used for filtering */
  days: number;
  nights: number;
  /** Human duration for day tours and treks, e.g. "Half day (about 4 hours)" */
  durationText?: string;
  /** Place slugs (see data/places.ts) — used for filters and photo galleries */
  destinationSlugs: string[];
  /** Display names in travel order (may include places without their own page) */
  route: string[];
  /** Top-level category (one per tour) */
  collection: CollectionSlug;
  /** Sub-category slug within the collection, e.g. "extensions" */
  subcategory: string;
  styles: TravelStyle[];
  summary: string;
  overview: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  travelInfo: { label: string; value: string }[];
  customisation: string[];
  faqs: FaqItem[];
  heroImage: ImageAsset;
  gallery: ImageAsset[];
  featured?: boolean;
  /** Sample packages are editable examples, not confirmed offers */
  isSample: boolean;
};

export type Destination = {
  slug: string;
  name: string;
  region: string;
  state: string;
  tagline: string;
  intro: string;
  description: string[];
  keyExperiences: { title: string; description: string }[];
  attractions: string[];
  suggestedDuration: string;
  bestTime: string;
  travelInfo: { label: string; value: string }[];
  image: ImageAsset;
  /** Optional secondary image for editorial layouts */
  detailImage?: ImageAsset;
};

export type Experience = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  moments: string[];
  whereToFind: string[];
  image: ImageAsset;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  points: string[];
  icon: ServiceIcon;
  image: ImageAsset;
};

export type ServiceIcon =
  | "map"
  | "landmark"
  | "car"
  | "plane"
  | "bed"
  | "compass"
  | "users"
  | "crown"
  | "palette"
  | "sparkles"
  | "trees";

export type Testimonial = {
  id: string;
  /** The traveller's own words, unedited apart from typos */
  quote: string;
  /** As the traveller agreed to be named, e.g. "Sarah M." */
  name: string;
  country?: string;
  /** Tour name as shown to readers */
  journey?: string;
  /** Slug of the tour, to link the review to its page */
  tourSlug?: string;
  /** 1–5, only if the traveller gave one */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** When they travelled, e.g. "March 2026" */
  travelled?: string;
  /** Where the review came from, e.g. "Google review", "WhatsApp", "Email" */
  source?: string;
  /** Must be true before a review is ever rendered: genuine, and permission given to publish */
  verified: boolean;
};

export type EnquiryContext =
  | { kind: "general" }
  | { kind: "package"; name: string; slug: string }
  | { kind: "destination"; name: string; slug: string }
  | { kind: "experience"; name: string }
  | { kind: "service"; name: string };
