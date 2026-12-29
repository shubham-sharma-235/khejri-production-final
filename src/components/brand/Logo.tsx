import Link from "next/link";
import { cn } from "@/lib/utils";

/*
 * Brand artwork lives in /public/brand (vector traces of the supplied logo):
 *   khejri-logo(-light).svg    full logo — tree, KHEJRI, "Journeys Through India"
 *   khejri-lockup(-light).svg  tree + KHEJRI (used where the tagline would be too small)
 *   khejri-mark.svg            tree only
 * Plain <img> is used on purpose: SVGs need no optimisation and stay crisp at any size.
 */

/* eslint-disable @next/next/no-img-element */

/** The khejri tree on its own — decorative accents. */
export function KhejriMark({ className }: { className?: string }) {
  return <img src="/brand/khejri-mark.svg" alt="" aria-hidden="true" width={830} height={425} className={cn("h-auto object-contain", className)} />;
}

/** Full logo artwork, e.g. for the footer. */
export function FullLogo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={tone === "light" ? "/brand/khejri-logo-light.svg" : "/brand/khejri-logo.svg"}
      alt="Khejri — Journeys Through India"
      width={1260}
      height={765}
      className={cn("h-auto", className)}
    />
  );
}

/** Header / menu logo: tree + KHEJRI, linking home. */
export function Logo({ tone = "dark", className, onClick }: { tone?: "dark" | "light"; className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className={cn("group inline-flex items-center", className)} aria-label="Khejri Journeys — home">
      <img
        src={tone === "light" ? "/brand/khejri-lockup-light.svg" : "/brand/khejri-lockup.svg"}
        alt=""
        width={970}
        height={665}
        className="h-12 w-auto transition-transform duration-700 ease-(--ease-premium) group-hover:-translate-y-0.5 lg:h-14"
      />
    </Link>
  );
}
