import { Suspense } from "react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { PackageCard } from "@/components/cards/PackageCard";
import { TourBrowser } from "@/components/packages/TourBrowser";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";
import { img } from "@/data/photos";
import { packages } from "@/data/packages";
import { places } from "@/data/places";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tours & Treks — Golden Triangle, Rajasthan, Day Tours and Aravalli Treks",
  description:
    "Every private tour and trek we offer, in one place: Golden Triangle tours (2–9 days), Rajasthan tour packages, special interest tours, day tours in Delhi, Agra and Jaipur, and guided Aravalli treks from Jaipur.",
  path: "/tours",
  image: img("cityPalaceGroup"),
});

const destinationOptions = places.map((d) => ({ value: d.slug, label: d.name }));

/** Server-rendered grid shown before the browser loads (and to search engines). */
function StaticList() {
  return (
    <div className="container-site space-y-16 py-14 lg:py-20">
      {collections.map((c) => (
        <section key={c.slug} aria-label={c.name}>
          <h2 className="font-display text-[1.9rem] text-forest">{c.name}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {packages
              .filter((p) => p.collection === c.slug)
              .map((p) => (
                <li key={p.slug} className="flex">
                  <PackageCard pkg={p} showCategory={false} aspect="aspect-[3/2]" />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function ToursPage() {
  const tours = packages.filter((p) => p.kind !== "trek").length;
  const treks = packages.length - tours;
  const longest = Math.max(...packages.map((p) => p.days));
  const facts = [
    { label: "Tours", value: `${tours} private tours` },
    { label: "Treks", value: `${treks} Aravalli treks` },
    { label: "Length", value: `Half a day to ${longest} days` },
    { label: "Guides", value: siteConfig.guideLanguages.join(" · ") },
  ];

  return (
    <>
      <JsonLd data={itemListJsonLd("Tours and treks", packages)} />
      <HeroBanner
        size="medium"
        image={img("tajFirstLight")}
        top={<Breadcrumbs tone="light" items={[{ name: "Tours & Treks", href: "/tours" }]} />}
        eyebrow="Tours & Treks"
        title={
          <>
            Find your <span className="italic">journey</span>
          </>
        }
        intro="Golden Triangle tours, Rajasthan journeys, day tours and Aravalli treks — every one private and shaped around you."
        footer={
          <dl className="mt-14 grid max-w-5xl grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/20 pt-7 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="meta text-sand">{f.label}</dt>
                <dd className="mt-2 text-[0.9375rem] text-ivory">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <Suspense fallback={<StaticList />}>
        <TourBrowser packages={packages} destinationOptions={destinationOptions} />
      </Suspense>
    </>
  );
}
