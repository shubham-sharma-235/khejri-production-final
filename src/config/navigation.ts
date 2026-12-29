import { collections, getSubcategory, listingHref } from "@/data/collections";
import { countIn, getPackagesIn } from "@/data/packages";

export type NavItem = {
  label: string;
  href: string;
  /** Small text shown under a group heading or link */
  note?: string;
  children?: NavItem[];
};

const tourCollections = collections.filter((c) => c.group === "tours");
const trekCollection = collections.find((c) => c.group === "treks")!;
const treks = getPackagesIn(trekCollection.slug);
const tourCount = tourCollections.reduce((n, c) => n + countIn(c.slug), 0);

/**
 * Header menu. "Tours" opens a panel with one column per tour category
 * (and its sub-categories); "Treks" lists every trek. Everything is
 * generated from src/data/collections.ts and packages.ts.
 * Server-only: pass to client components as props.
 */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Tours",
    href: listingHref.group("tours"),
    note: `View all ${tourCount} tours`,
    children: tourCollections.map((c) => ({
      label: c.name,
      href: listingHref.collection(c),
      note: `${countIn(c.slug)} tours`,
      children: c.subcategories
        .filter((s) => getPackagesIn(c.slug, s.slug).length > 0)
        .map((s) => ({ label: s.name, href: listingHref.sub(c, s.slug) })),
    })),
  },
  {
    label: "Treks",
    href: listingHref.group("treks"),
    note: `View all ${treks.length} treks`,
    children: [
      ...treks.map((t) => ({ label: t.name, href: `/tours/${t.slug}`, note: getSubcategory(t)?.name })),
      { label: "Meet our trek team", href: "/about#trek-team" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Story", href: "/about" },
];

export const footerNav = {
  tours: [
    ...tourCollections.flatMap((c) =>
      c.subcategories.filter((s) => getPackagesIn(c.slug, s.slug).length > 0).map((s) => ({ label: s.name, href: listingHref.sub(c, s.slug) })),
    ),
    { label: "All tours and treks", href: "/tours" },
  ],
  treks: [...treks.map((t) => ({ label: t.name, href: `/tours/${t.slug}` })), { label: "Our trek team", href: "/about#trek-team" }],
  company: [
    { label: "Our Story", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/reviews" },
    { label: "Plan Your Trip", href: "/plan-your-trip" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Cancellation Policy", href: "/cancellation-policy" },
    { label: "Terms", href: "/terms-and-conditions" },
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Cookies", href: "/cookie-policy" },
    { label: "Image credits", href: "/image-credits" },
  ],
};
