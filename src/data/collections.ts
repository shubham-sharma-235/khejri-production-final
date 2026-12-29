import type { CollectionSlug, TravelPackage } from "@/types/travel";
import type { PhotoKey } from "./photos";

/**
 * SITE STRUCTURE — the single source for how tours and treks are organised.
 *
 *   Tours ─┬─ Golden Triangle ─────────────── Golden Triangle Tours · with Extensions · with Wildlife · Luxury
 *          ├─ Rajasthan & Special Interest ── Rajasthan Tour Packages · Special Interest & Women Special
 *          └─ Day Tours ───────────────────── Delhi Excursions · Agra Taj Mahal Tours · Jaipur Day Tours
 *   Treks ─── Aravalli Treks ──────────────── Easy walks · Half-day treks · Full-day treks
 *
 * Tour categories follow the client's reference site (joyfulindiaholidays.com);
 * treks, Jaipur day tours and the artisan tours are the client's own additions.
 *
 * Every tour/trek in packages.ts has a `collection` and `subcategory` from this list.
 * The header menus, footer, homepage tiles, /tours filters and breadcrumbs are all
 * generated from here. Holds no tour data, so it is safe to import in client components.
 */

export type Group = "tours" | "treks";

export const groups: { slug: Group; name: string; singular: string; description: string }[] = [
  { slug: "tours", name: "Tours", singular: "tour", description: "Multi-day journeys and day tours, with a private car, driver and guide." },
  { slug: "treks", name: "Treks", singular: "trek", description: "Guided walks and treks in the Aravalli hills around Jaipur." },
];

export type Subcategory = {
  slug: string;
  name: string;
  /** One line for the "Browse our tours" cards */
  blurb?: string;
  /** Card photo on the homepage */
  tile?: PhotoKey;
};

export type Collection = {
  slug: CollectionSlug;
  group: Group;
  name: string;
  /** One line, shown on tiles and above filtered results */
  tagline: string;
  tile: PhotoKey;
  subcategories: Subcategory[];
};

export const collections: Collection[] = [
  {
    slug: "golden-triangle-tours",
    group: "tours",
    name: "Golden Triangle",
    tagline: "Delhi, Agra and Jaipur — India's classic route, from 2 to 9 days.",
    tile: "tajBlueSky",
    subcategories: [
      { slug: "classic", name: "Golden Triangle Tours", blurb: "Delhi, Agra and Jaipur in 2 to 7 days", tile: "tajBlueSky" },
      { slug: "extensions", name: "Golden Triangle with Extensions", blurb: "Add Udaipur, Amritsar, Varanasi, Mumbai and more", tile: "udaipurWindow" },
      { slug: "wildlife", name: "Golden Triangle with Wildlife", blurb: "Tigers in Ranthambore, birds at Bharatpur", tile: "tigerWalking" },
      { slug: "luxury", name: "Luxury Golden Triangle", blurb: "Palace hotels and private experiences", tile: "lakePalace" },
    ],
  },
  {
    slug: "rajasthan-tours",
    group: "tours",
    name: "Rajasthan & Special Interest",
    tagline: "Rajasthan tour packages, plus tours for women travellers, artisans and villages.",
    tile: "mehrangarh",
    subcategories: [
      { slug: "packages", name: "Rajasthan Tour Packages", blurb: "Forts, palaces, lakes and the Thar desert", tile: "mehrangarh" },
      { slug: "special-interest", name: "Special Interest & Women Special", blurb: "Artisans, villages and women-friendly tours", tile: "textileShop" },
    ],
  },
  {
    slug: "day-tours",
    group: "tours",
    name: "Day Tours",
    tagline: "Private half-day and full-day tours in Delhi, Agra and Jaipur.",
    tile: "jaipurRickshaws",
    subcategories: [
      { slug: "delhi", name: "Delhi Excursions", blurb: "Old and New Delhi, food walks and evenings", tile: "isaKhanTomb" },
      { slug: "agra", name: "Agra Taj Mahal Tours", blurb: "The Taj by car or train, at sunrise or overnight", tile: "tajFirstLight" },
      { slug: "jaipur", name: "Jaipur Day Tours", blurb: "Tuk-tuk rides, heritage walks and cooking", tile: "jaipurRickshaws" },
    ],
  },
  {
    slug: "treks",
    group: "treks",
    name: "Aravalli Treks",
    tagline: "From easy sunrise walks to full-day ridge treks in the hills around Jaipur.",
    tile: "amberFromJaigarh",
    subcategories: [
      { slug: "easy", name: "Easy walks" },
      { slug: "half-day", name: "Half-day treks" },
      { slug: "full-day", name: "Full-day treks" },
    ],
  },
];

export function getCollection(slug: CollectionSlug): Collection {
  return collections.find((c) => c.slug === slug)!;
}

export function getSubcategory(pkg: Pick<TravelPackage, "collection" | "subcategory">): Subcategory | undefined {
  return getCollection(pkg.collection).subcategories.find((s) => s.slug === pkg.subcategory);
}

export function groupOf(pkg: Pick<TravelPackage, "collection">): Group {
  return getCollection(pkg.collection).group;
}

/** Listing URLs — one page, /tours, with the structure expressed as filters */
export const listingHref = {
  group: (g: Group) => `/tours?type=${g}`,
  collection: (c: Collection) => (c.group === "treks" ? `/tours?type=treks` : `/tours?category=${c.slug}`),
  sub: (c: Collection, sub: string) => (c.group === "treks" ? `/tours?type=treks&sub=${sub}` : `/tours?category=${c.slug}&sub=${sub}`),
};
