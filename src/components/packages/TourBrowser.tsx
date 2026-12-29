"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { X } from "lucide-react";
import { PackageCard } from "@/components/cards/PackageCard";
import { Select } from "@/components/forms/fields";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/States";
import { collections, type Collection } from "@/data/collections";
import { durationBandOf, durationBands } from "@/lib/duration";
import type { DurationBand, TravelPackage } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  packages: TravelPackage[];
  destinationOptions: { value: string; label: string }[];
};

/** How many tours each category previews in the "All" view */
const PREVIEW = 3;

/**
 * Tours & Treks browser, laid out like a tour page:
 *   sticky category tabs → category heading + sub-category buttons + two filters → even card grid.
 * State lives in the URL (?category=…&sub=…&duration=…&destination=…; ?type=treks also works),
 * so the header menus can link straight to any view.
 */
export function TourBrowser({ packages, destinationOptions }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const category: Collection | undefined =
    collections.find((c) => c.slug === params.get("category")) ?? (params.get("type") === "treks" ? collections.find((c) => c.group === "treks") : undefined);
  const sub = category?.subcategories.find((s) => s.slug === params.get("sub"));
  const duration = (params.get("duration") ?? "") as DurationBand | "";
  const destination = params.get("destination") ?? "";
  const refining = Boolean(duration || destination);

  const go = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    startTransition(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };
  const pickCategory = (c?: Collection) => go({ category: c?.slug ?? "", type: "", sub: "" });

  const refine = (p: TravelPackage) =>
    (!duration || durationBandOf(p.days) === duration) && (!destination || p.destinationSlugs.includes(destination));
  const results = packages.filter((p) => (!category || p.collection === category.slug) && (!sub || p.subcategory === sub.slug) && refine(p));

  const countFor = (c: Collection, subSlug?: string) => packages.filter((p) => p.collection === c.slug && (!subSlug || p.subcategory === subSlug) && refine(p)).length;
  const subOptions = category ? category.subcategories.filter((s) => packages.some((p) => p.collection === category.slug && p.subcategory === s.slug)) : [];

  // What to show: previews per category ("All"), grouped by sub-category, or a single grid.
  type Block = { key: string; title?: string; text?: string; tours: TravelPackage[]; more?: { label: string; onClick: () => void } };
  let blocks: Block[];
  if (!category) {
    blocks = collections
      .map((c) => {
        const tours = results.filter((p) => p.collection === c.slug);
        return {
          key: c.slug,
          title: c.name,
          text: c.tagline,
          tours: refining ? tours : tours.slice(0, PREVIEW),
          more: tours.length > (refining ? tours.length : PREVIEW) ? { label: `See all ${tours.length}`, onClick: () => pickCategory(c) } : undefined,
        };
      })
      .filter((b) => b.tours.length);
  } else if (!sub && subOptions.length > 1) {
    blocks = subOptions.map((s) => ({ key: s.slug, title: s.name, tours: results.filter((p) => p.subcategory === s.slug) })).filter((b) => b.tours.length);
  } else {
    blocks = [{ key: "all", tours: results }];
  }

  const noun = category?.group === "treks" ? "trek" : category ? "tour" : "option";
  const chips = [
    duration && { label: durationBands[duration].label, clear: () => go({ duration: "" }) },
    destination && { label: destinationOptions.find((o) => o.value === destination)?.label ?? destination, clear: () => go({ destination: "" }) },
  ].filter(Boolean) as { label: string; clear: () => void }[];

  const tab = (active: boolean) =>
    cn(
      "relative shrink-0 py-5 text-[0.875rem] font-semibold tracking-[0.02em] transition-colors",
      active ? "text-forest after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-terracotta" : "text-stone hover:text-forest",
    );

  return (
    <>
      {/* Category tabs — sticky under the header, like a tour page's section bar */}
      <div className="sticky top-[4.5rem] z-30 border-b border-line bg-ivory/95 backdrop-blur-md lg:top-[5.75rem]">
        <nav aria-label="Tour categories" className="container-site">
          <ul className="scrollbar-none -mx-1 flex gap-7 overflow-x-auto px-1 lg:gap-10">
            <li>
              <button type="button" aria-pressed={!category} onClick={() => pickCategory()} className={tab(!category)}>
                All <span className="ml-1 text-[0.75rem] font-normal text-stone">{packages.length}</span>
              </button>
            </li>
            {collections.map((c) => (
              <li key={c.slug}>
                <button type="button" aria-pressed={category?.slug === c.slug} onClick={() => pickCategory(c)} className={tab(category?.slug === c.slug)}>
                  {c.name} <span className="ml-1 text-[0.75rem] font-normal text-stone">{packages.filter((p) => p.collection === c.slug).length}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-site py-14 lg:py-20">
        {/* Heading + sub-categories + filters */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{category ? (category.group === "treks" ? "Treks" : "Tours") : "Tours & Treks"}</p>
            <h2 className="display-md mt-5 text-forest">{sub ? sub.name : category ? category.name : "Every tour and trek"}</h2>
            <p className="mt-3 max-w-xl text-stone">{category ? category.tagline : "Private journeys, day tours and treks — all guided in your language and priced on request."}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div>
              <label htmlFor="duration" className="meta text-olive">
                Length
              </label>
              <Select id="duration" className="mt-2" value={duration} onChange={(e) => go({ duration: e.target.value })}>
                <option value="">Any length</option>
                {(Object.keys(durationBands) as DurationBand[]).map((b) => (
                  <option key={b} value={b}>
                    {durationBands[b].label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="destination" className="meta text-olive">
                Destination
              </label>
              <Select id="destination" className="mt-2" value={destination} onChange={(e) => go({ destination: e.target.value })}>
                <option value="">Anywhere</option>
                {destinationOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {category && subOptions.length > 1 && (
            <div className="lg:col-span-12">
              <ul className="flex flex-wrap gap-2" aria-label={`${category.name}: type`}>
                {[{ slug: "", name: "All" }, ...subOptions].map((s) => {
                  const active = (sub?.slug ?? "") === s.slug;
                  return (
                    <li key={s.slug || "all"}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => go({ sub: s.slug })}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8125rem] font-semibold transition-colors",
                          active ? "border-forest bg-forest text-ivory" : "border-line bg-white/60 text-charcoal hover:border-forest",
                        )}
                      >
                        {s.name}
                        <span className={cn("text-[0.75rem] font-normal", active ? "text-ivory/70" : "text-stone")}>{countFor(category, s.slug || undefined)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Result line + active filters */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p className="meta text-stone" role="status" aria-live="polite">
            {results.length} {results.length === 1 ? noun : `${noun}s`}
          </p>
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={c.clear} className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3 py-1 text-[0.8125rem] text-forest hover:bg-sand">
              {c.label}
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(remove filter)</span>
            </button>
          ))}
          {chips.length > 0 && (
            <button type="button" onClick={() => go({ duration: "", destination: "" })} className="text-[0.8125rem] font-semibold text-olive underline underline-offset-4">
              Clear filters
            </button>
          )}
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <EmptyState
            className="mt-10"
            title="Nothing matches yet"
            description="Try another length or destination — or tell us what you have in mind and we'll design it."
            action={
              <ButtonLink href="/plan-your-trip" arrow>
                Plan a custom trip
              </ButtonLink>
            }
          />
        ) : (
          blocks.map((b) => (
            <section key={b.key} className="mt-14 first-of-type:mt-10" aria-label={b.title ?? "Results"}>
              {b.title && (
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[1.9rem] leading-none text-forest">{b.title}</h3>
                    {b.text && <p className="mt-2 text-[0.9375rem] text-stone">{b.text}</p>}
                  </div>
                  {b.more && (
                    <button type="button" onClick={b.more.onClick} className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-forest">
                      <span className="link-line">{b.more.label}</span> <Arrow />
                    </button>
                  )}
                </div>
              )}
              <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {b.tours.map((p) => (
                  <li key={p.slug} className="flex">
                    <PackageCard pkg={p} headingLevel="h4" showCategory={false} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}

        <p className="mt-20 max-w-2xl text-[0.8125rem] text-stone">
          Sample itineraries to inspire your planning — not fixed departures. Every tour is private and can be changed.{" "}
          <Link href="/plan-your-trip" className="link-line font-semibold text-forest">
            Plan a custom trip
          </Link>
        </p>
      </div>
    </>
  );
}
