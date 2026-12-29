"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

export type IndexItem = {
  key: string;
  name: string;
  blurb: string;
  image: ImageAsset;
  href: string;
  count: number;
  noun: string;
  section: string;
};

/**
 * "Browse our tours" as an editorial index: a numbered list of every category,
 * grouped by section. Hovering or focusing a row reveals its photograph in the
 * large frame alongside (desktop). On small screens each row carries a thumbnail.
 */
export function CategoryIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState(0);
  const sections = items.reduce<{ name: string; rows: { item: IndexItem; i: number }[] }[]>((acc, item, i) => {
    const last = acc.at(-1);
    if (last && last.name === item.section) last.rows.push({ item, i });
    else acc.push({ name: item.section, rows: [{ item, i }] });
    return acc;
  }, []);
  const current = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        {sections.map((sec) => (
          <div key={sec.name} className="mb-10 last:mb-0">
            <p className="meta mb-2 text-sand/70">{sec.name}</p>
            <ul className="border-t border-ivory/15">
              {sec.rows.map(({ item, i }) => (
                <li key={item.key} className="border-b border-ivory/15">
                  <Link
                    href={item.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-center gap-4 py-4 sm:gap-6"
                  >
                    <span className="meta hidden w-7 shrink-0 text-ivory/45 sm:block">{String(i + 1).padStart(2, "0")}</span>
                    {/* thumbnail on small screens */}
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden bg-forest lg:hidden">
                      <Photo image={item.image} sizes="56px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block font-display text-[1.45rem] leading-tight transition-colors duration-300 sm:text-[2rem]",
                          active === i ? "text-ivory lg:italic" : "text-ivory/75 group-hover:text-ivory",
                        )}
                      >
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] text-ivory/55 lg:hidden">
                        <span className="text-sand/90 sm:hidden">
                          {item.count} {item.count === 1 ? item.noun.slice(0, -1) : item.noun} ·{" "}
                        </span>
                        {item.blurb}
                      </span>
                    </span>
                    <span className="meta hidden shrink-0 text-sand/80 sm:block">
                      {item.count} {item.count === 1 ? item.noun.slice(0, -1) : item.noun}
                    </span>
                    <ArrowUpRight
                      className={cn("h-5 w-5 shrink-0 transition-all duration-300", active === i ? "translate-x-0 text-terracotta opacity-100" : "-translate-x-1 opacity-40")}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Preview frame (desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <div className="relative aspect-[4/5] overflow-hidden bg-forest">
            {items.map((item, i) => (
              <div key={item.key} className={cn("absolute inset-0 transition-opacity duration-700 ease-(--ease-premium)", active === i ? "opacity-100" : "opacity-0")} aria-hidden={active !== i}>
                <Photo image={item.image} sizes="40vw" className={cn("object-cover transition-transform duration-[2s] ease-(--ease-premium)", active === i ? "scale-100" : "scale-[1.06]")} />
              </div>
            ))}
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-ivory" aria-live="polite">
              <p className="meta text-sand">{current.section}</p>
              <p className="mt-2 font-display text-[2rem] leading-tight">{current.name}</p>
              <p className="mt-2 text-[0.9375rem] text-ivory/80">{current.blurb}</p>
            </div>
            {/* corner frame detail */}
            <span className="pointer-events-none absolute top-4 left-4 h-10 w-10 border-t border-l border-ivory/60" aria-hidden="true" />
            <span className="pointer-events-none absolute right-4 bottom-4 h-10 w-10 border-r border-b border-ivory/60" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
