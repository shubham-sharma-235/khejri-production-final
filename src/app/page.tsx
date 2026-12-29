import Link from "next/link";
import { Languages, MapPin, Palette, Route } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { TriangleMap } from "@/components/home/TriangleMap";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { getCollection, getSubcategory, listingHref } from "@/data/collections";
import { img } from "@/data/photos";
import { browseCategories, countIn, durationLabel, getPackage, getPackagesIn, packages } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Khejri Journeys — Golden Triangle Tours, Rajasthan Tours & Aravalli Treks from Jaipur",
  absoluteTitle: true,
  description:
    "Private Golden Triangle tours (Delhi, Agra, Jaipur), extensions, wildlife and luxury tours, Rajasthan tour packages, day tours in Delhi, Agra and Jaipur, and Aravalli treks — with guides who speak English, Spanish, German and French.",
  path: "/",
});

const reasons = [
  { icon: MapPin, title: "Rooted in Jaipur", text: "Every route, hotel and experience comes from first-hand knowledge." },
  { icon: Languages, title: "Your language", text: `Guides who speak ${siteConfig.guideLanguages.join(", ")} — and more on request.` },
  { icon: Route, title: "100% private", text: "Your own car, driver and guide. Tailor-made, never a group tour." },
  { icon: Palette, title: "Meet the makers", text: "Time with artisans across the Golden Triangle and wherever we go." },
];

/** Hand-picked for the homepage — the first is shown large. Edit freely. */
const popular = ["golden-triangle-tour-5-days", "golden-triangle-with-udaipur-7-days", "taj-mahal-day-tour-from-delhi", "aravalli-hills-trek"];

const extensionChips = [
  { label: "Udaipur", slug: "golden-triangle-with-udaipur-7-days" },
  { label: "Amritsar", slug: "golden-triangle-with-amritsar-7-days" },
  { label: "Varanasi", slug: "golden-triangle-with-varanasi-6-days" },
  { label: "Pushkar", slug: "golden-triangle-with-pushkar-and-ajmer-6-days" },
  { label: "Mumbai", slug: "golden-triangle-with-mumbai-7-days" },
  { label: "Ranthambore", slug: "golden-triangle-with-ranthambore-6-days" },
  { label: "Bharatpur birds", slug: "golden-triangle-with-bird-watching-7-days" },
];

/** A small round photo set into a line of display text */
function InlinePhoto({ photo, className }: { photo: Parameters<typeof img>[0]; className?: string }) {
  return (
    <span className={`relative mx-2 inline-block h-[0.85em] w-[1.6em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline ${className ?? ""}`}>
      <Photo image={img(photo)} sizes="120px" className="object-cover" />
    </span>
  );
}

export default function HomePage() {
  const picks = popular.map((s) => getPackage(s)).filter((p) => p !== undefined);
  const [feature, ...rest] = picks;
  const gt = getCollection("golden-triangle-tours");
  const classic = getPackagesIn("golden-triangle-tours", "classic").sort((a, b) => a.days - b.days);
  const index = browseCategories();

  return (
    <>
      {/* Hero */}
      <HeroBanner
        size="full"
        image={img("pushkarFair")}
        eyebrow="Private journeys from Jaipur"
        caption="Pushkar, Rajasthan — photographed on a Khejri journey"
        title={
          <>
            India, beyond
            <br />
            <span className="italic">the ordinary.</span>
          </>
        }
        intro="Discover the colours, cultures and timeless stories of India through thoughtfully curated journeys."
        actions={
          <>
            <ButtonLink href="/tours" variant="light" size="lg" arrow>
              Explore Tours &amp; Treks
            </ButtonLink>
            <ButtonLink href="/plan-your-trip" variant="outline-light" size="lg">
              Plan Your Trip
            </ButtonLink>
          </>
        }
        footer={
          <a href="#discover" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/75 sm:flex">
            <span className="relative block h-14 w-px overflow-hidden bg-ivory/25" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_ease-in-out_infinite] bg-ivory motion-reduce:animate-none" />
            </span>
            <span className="sr-only">Scroll to the next section</span>
          </a>
        }
      />

      {/* 1 — Statement + reasons */}
      <section id="discover" className="scroll-mt-20 pt-28 pb-20 lg:pt-40 lg:pb-28" aria-labelledby="statement-heading">
        <div className="container-site">
          <div className="text-center">
            <p className="eyebrow">Why Khejri Journeys</p>
          </div>
          <h2 id="statement-heading" className="mx-auto mt-8 max-w-5xl text-center font-display text-[2.1rem] leading-[1.2] text-forest sm:text-[2.9rem] lg:text-[3.6rem]">
            Private journeys through India
            <InlinePhoto photo="cityPalaceGroup" />
            planned in Jaipur by people who
            <span className="text-terracotta italic"> call it home</span>
            <InlinePhoto photo="pushkarFair" />
            and guided in your own language.
          </h2>
          <ul className="mx-auto mt-20 grid max-w-6xl gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {reasons.map((r) => (
              <li key={r.title} className="px-2 text-center lg:px-8">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sand/70 text-olive">
                  <r.icon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.55rem] leading-tight text-forest">{r.title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-[0.9rem] text-stone">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 — Browse our tours: editorial category index */}
      <section className="on-dark relative overflow-hidden bg-forest-deep py-24 text-ivory lg:py-36" aria-labelledby="browse-heading">
        <span className="pointer-events-none absolute -top-10 right-0 font-display text-[16rem] leading-none text-ivory/[0.03] select-none lg:text-[24rem]" aria-hidden="true">
          Tours
        </span>
        <div className="relative container-site">
          <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-sage">Tours &amp; Treks</p>
              <h2 id="browse-heading" className="display-lg mt-6">
                Browse our <span className="italic">tours</span>
              </h2>
            </div>
            <ButtonLink href="/tours" variant="outline-light" arrow>
              All {packages.length} with filters
            </ButtonLink>
          </div>
          <CategoryIndex items={index} />
        </div>
      </section>

      {/* 3 — Golden Triangle: route map */}
      <section className="py-24 lg:py-36" aria-labelledby="gt-heading">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <TriangleMap />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Our signature route</p>
            <h2 id="gt-heading" className="display-lg mt-6 text-forest">
              The Golden <span className="italic">Triangle</span>
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-stone">
              Three cities, a few hours apart — India&rsquo;s classic first journey. Choose how many days you have:
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Golden Triangle tours by length">
              {classic.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/tours/${p.slug}`}
                    className="group flex h-16 w-16 flex-col items-center justify-center rounded-full border border-forest/25 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
                    aria-label={p.name}
                  >
                    <span className="font-display text-[1.6rem] leading-none">{p.days}</span>
                    <span className="text-[0.625rem] font-semibold tracking-[0.12em] uppercase">days</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[0.9375rem] font-semibold text-forest">Or extend it to…</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {extensionChips.map((c) => (
                <li key={c.slug}>
                  <Link href={`/tours/${c.slug}`} className="inline-flex items-center gap-1.5 border border-line bg-white/60 px-3.5 py-2 text-[0.8125rem] text-charcoal transition-colors hover:border-terracotta hover:text-terracotta">
                    + {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href={listingHref.collection(gt)} className="mt-10" arrow>
              All {countIn("golden-triangle-tours")} Golden Triangle tours
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 4 — Popular: one feature + a list */}
      <section className="bg-sand/45 py-24 lg:py-32" aria-labelledby="popular-heading">
        <div className="container-site">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Most requested</p>
              <h2 id="popular-heading" className="display-md mt-6 text-forest">
                Popular with our <span className="italic">travellers</span>
              </h2>
            </div>
            <span className="hidden sm:block">
              <ButtonLink href="/tours" variant="text" arrow>
                All tours and treks
              </ButtonLink>
            </span>
          </div>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {feature && (
              <Link href={`/tours/${feature.slug}`} className="group relative block min-h-[26rem] overflow-hidden bg-forest lg:col-span-7">
                <Photo
                  image={feature.heroImage}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-(--ease-premium) group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" aria-hidden="true" />
                <span className="absolute top-5 left-5 bg-terracotta px-3 py-1.5 text-[0.6875rem] font-bold tracking-[0.16em] text-ivory uppercase">Most popular</span>
                <span className="absolute inset-x-0 bottom-0 p-7 text-ivory sm:p-9">
                  <span className="meta text-sand">
                    {durationLabel(feature)} · {feature.route.join(" · ")}
                  </span>
                  <span className="mt-3 block font-display text-[2.2rem] leading-[1.05] sm:text-[2.8rem]">{feature.name}</span>
                  <span className="mt-3 block max-w-lg text-[0.9375rem] text-ivory/80">{feature.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-2.5 text-[0.875rem] font-semibold">
                    Explore journey <Arrow />
                  </span>
                </span>
              </Link>
            )}
            <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-5">
              {rest.map((p) => (
                <li key={p.slug} className="flex-1">
                  <Link href={`/tours/${p.slug}`} className="group flex h-full items-center gap-5 py-5">
                    <span className="relative h-24 w-24 shrink-0 overflow-hidden bg-sand sm:h-28 sm:w-32">
                      <Photo image={p.heroImage} sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="meta block text-olive">{getSubcategory(p)?.name}</span>
                      <span className="mt-1.5 block font-display text-[1.5rem] leading-tight text-forest group-hover:text-olive">{p.name}</span>
                      <span className="mt-1 block text-[0.8125rem] text-stone">{durationLabel(p)}</span>
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reviews — verified reviews only; invites travellers to write one until the first arrives */}
      <TestimonialsSection />

      {/* Final conversion */}
      <CTABanner
        image={img("udaipurTraveller")}
        eyebrow="Your journey, your way"
        title={
          <>
            India is waiting
            <br />
            <span className="italic">to be explored.</span>
          </>
        }
        text="Tell us where you dream of going. We'll help you plan the journey."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg" arrow>
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" label="Connect on WhatsApp" />
          </>
        }
      />
    </>
  );
}
