import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Arrow } from "@/components/ui/Button";
import { durationLabel } from "@/lib/duration";
import { getCollection } from "@/data/collections";
import type { TravelPackage } from "@/types/travel";
import { cn, sizes as sizesFor } from "@/lib/utils";

type Props = {
  pkg: TravelPackage;
  className?: string;
  /** Tailwind aspect class for the photo */
  aspect?: string;
  sizes?: string;
  headingLevel?: "h2" | "h3" | "h4";
  /** Show the short summary under the title */
  summary?: boolean;
  /** Prefix the route with the tour's category (off inside category pages) */
  showCategory?: boolean;
};

/** Editorial journey card: photo, a single line of meta, serif title. */
export function PackageCard({ pkg, className, aspect = "aspect-[4/5]", sizes, headingLevel: H = "h3", summary = true, showCategory = true }: Props) {
  return (
    <article className={cn("group relative flex w-full flex-col", className)}>
      <div className={cn("relative overflow-hidden bg-sand", aspect)}>
        <Photo
          image={pkg.heroImage}
          sizes={sizes ?? sizesFor({ base: "100vw", md: "50vw", lg: "33vw" })}
          className="object-cover transition-transform duration-[1.6s] ease-(--ease-premium) group-hover:scale-[1.035] motion-reduce:transition-none"
        />
        <span className="meta absolute top-4 left-4 bg-ivory/92 px-2.5 py-1.5 text-forest">{pkg.kind === "tour" ? `${pkg.days} days` : durationLabel(pkg)}</span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <p className="meta line-clamp-1 text-olive">
          {showCategory && (
            <>
              {getCollection(pkg.collection).name} <span className="mx-1.5 text-line">/</span>{" "}
            </>
          )}
          {pkg.route.join(" · ")}
        </p>
        <H className="mt-3 line-clamp-2 font-display text-[1.75rem] leading-[1.08] text-forest">
          <Link
            href={`/tours/${pkg.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-olive"
          >
            {pkg.name}
          </Link>
        </H>
        {summary && <p className="mt-3 line-clamp-2 max-w-md text-[0.9375rem] text-stone">{pkg.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-2.5 pt-5 text-[0.8125rem] font-semibold text-forest" aria-hidden="true">
          {pkg.kind === "tour" ? "Explore journey" : pkg.kind === "trek" ? "Explore trek" : "Explore tour"} <Arrow />
        </span>
      </div>
    </article>
  );
}
