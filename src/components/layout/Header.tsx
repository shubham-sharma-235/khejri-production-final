"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { overlayHeaderRoutes } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

function isActive(pathname: string, href: string) {
  // Tours and Treks share the /tours listing; only "Tours" carries the active underline there
  if (href.includes("type=treks")) return false;
  const path = href.split("?")[0];
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

function Underline({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-(--ease-premium) group-hover:scale-x-100",
        active ? "scale-x-100" : "scale-x-0",
      )}
      aria-hidden="true"
    />
  );
}

const panel =
  "invisible absolute top-full pt-3 opacity-0 translate-y-1 transition-all duration-300 ease-(--ease-premium) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100";

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(pathname, item.href);
  const hasGroups = item.children?.some((c) => c.children?.length);
  return (
    <li className="group relative">
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className="relative inline-flex items-center gap-1 py-3 text-[0.8125rem] font-semibold tracking-[0.04em]"
      >
        {item.label}
        {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" aria-hidden="true" />}
        <Underline active={active} />
      </Link>

      {/* Tours: one column per category, with its sub-categories */}
      {item.children && hasGroups && (
        <div className={cn(panel, "left-1/2 w-[46rem] -translate-x-1/2 group-hover:-translate-x-1/2 group-focus-within:-translate-x-1/2")}>
          <div className="border border-line bg-ivory text-charcoal shadow-soft">
            <div className="grid grid-cols-3 gap-8 p-7">
              {item.children.map((col) => (
                <div key={col.href}>
                  <Link href={col.href} className="block border-b border-line pb-3 hover:text-olive">
                    <span className="block font-display text-[1.35rem] leading-none text-forest">{col.label}</span>
                    {col.note && <span className="meta mt-1.5 block text-stone">{col.note}</span>}
                  </Link>
                  <ul className="mt-3 space-y-0.5">
                    {col.children?.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block py-1.5 text-[0.875rem] transition-colors hover:text-olive">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {item.note && (
              <Link href={item.href} className="flex items-center justify-between border-t border-line bg-sand/40 px-7 py-3.5 text-[0.8125rem] font-semibold text-forest hover:bg-sand/70">
                {item.note} <Arrow />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Treks: a simple list */}
      {item.children && !hasGroups && (
        <div className={cn(panel, "left-0 w-80")}>
          <div className="border border-line bg-ivory text-charcoal shadow-soft">
            <ul className="py-2">
              {item.children.map((child) => (
                <li key={child.href}>
                  <Link href={child.href} className="block px-5 py-2.5 transition-colors hover:bg-sand/50">
                    <span className="block text-[0.875rem] text-charcoal">{child.label}</span>
                    {child.note && <span className="meta mt-0.5 block text-stone">{child.note}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            {item.note && (
              <Link href={item.href} className="flex items-center justify-between border-t border-line bg-sand/40 px-5 py-3.5 text-[0.8125rem] font-semibold text-forest hover:bg-sand/70">
                {item.note} <Arrow />
              </Link>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

export function Header({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const overlay = overlayHeaderRoutes.some((r) => r.test(pathname));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overlay && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-700 ease-(--ease-premium) print:hidden",
        transparent
          ? "on-dark border-b border-ivory/15 bg-gradient-to-b from-charcoal/40 to-transparent text-ivory"
          : "border-b border-line/80 bg-ivory/95 text-charcoal backdrop-blur-md",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:grid lg:h-[5.75rem] lg:grid-cols-[1fr_auto_1fr]">
        <Logo tone={transparent ? "light" : "dark"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {nav.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-3 lg:gap-6">
          <Link href="/contact" className="group relative hidden py-3 text-[0.8125rem] font-semibold tracking-[0.04em] xl:inline-flex">
            Contact
            <Underline active={pathname === "/contact"} />
          </Link>
          <WhatsAppButton
            iconOnly
            fallback="hide"
            ariaLabel="Chat on WhatsApp (opens in a new tab)"
            className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
          />
          <span className="hidden sm:block">
            <ButtonLink href="/plan-your-trip" size="sm" variant={transparent ? "outline-light" : "primary"}>
              Plan Your Trip
            </ButtonLink>
          </span>
          <MobileNav nav={[...nav, { label: "Contact", href: "/contact" }]} transparent={transparent} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
