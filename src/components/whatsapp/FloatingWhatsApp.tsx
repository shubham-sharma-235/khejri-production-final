"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { useWhatsAppContext } from "./WhatsAppContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";
import { contactConfig } from "@/config/contact";
import { cn } from "@/lib/utils";

/**
 * Fixed bottom-right WhatsApp button. A tap opens a small "Khamma Ghani"
 * greeting card with a Start chat button — it never opens by itself.
 */
export function FloatingWhatsApp() {
  const { context, hasStickyBar } = useWhatsAppContext();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const cardId = useId();
  const href = whatsappUrl(context);

  useEffect(() => {
    if (!open) return;
    cardRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // No number configured: in production show nothing rather than a broken link
  if (!href && process.env.NODE_ENV === "production") return null;

  return (
    <div ref={rootRef} className={cn("fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6 print:hidden", hasStickyBar && "max-lg:hidden")}>
      <div
        ref={cardRef}
        id={cardId}
        role="dialog"
        aria-labelledby={titleId}
        tabIndex={-1}
        inert={!open}
        className={cn(
          "absolute right-0 bottom-[4.75rem] w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden bg-ivory shadow-[0_24px_60px_-20px_rgba(41,45,40,0.45)] ring-1 ring-forest/10 outline-none",
          "transition-[opacity,transform,visibility] duration-300 ease-(--ease-premium)",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0",
        )}
      >
        <div className="relative bg-forest px-6 pt-6 pb-6 text-ivory">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
            className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center text-ivory/70 transition-colors hover:text-ivory"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/khejri-mark.svg" alt="" className="h-10 w-10 rounded-full bg-ivory p-1.5" />
          <p id={titleId} className="mt-5 font-display text-[2.1rem] leading-none">
            Khamma Ghani
          </p>
          <p className="mt-2 text-[0.8125rem] text-ivory/60 italic">A warm welcome from Rajasthan</p>
        </div>

        <div className="px-6 pt-5 pb-6">
          <p className="text-[0.9375rem] leading-relaxed text-charcoal/80">We&rsquo;re here to help. Chat with us on WhatsApp about a tour, a trek or a trip of your own.</p>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick(context.kind === "general" ? "general" : `${context.kind}:${"name" in context ? context.name : ""}`);
                setOpen(false);
              }}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2.5 bg-[#1f7a4d] text-[0.8125rem] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#19673f]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Start chat
              <span className="sr-only">(opens WhatsApp in a new tab)</span>
            </a>
          ) : (
            <p className="mt-5 border border-dashed border-notice/70 p-3 text-[0.8125rem] text-stone">WhatsApp is not configured. Set NEXT_PUBLIC_WHATSAPP_NUMBER.</p>
          )}
          <p className="mt-3 text-center text-[0.75rem] tracking-wide text-stone">{contactConfig.whatsappDisplay}</p>
        </div>
      </div>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={cardId}
        aria-label={open ? "Close WhatsApp chat" : "Chat with Khejri Journeys on WhatsApp"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-soft ring-4 ring-ivory/70 transition-transform duration-300 ease-(--ease-premium) hover:-translate-y-0.5 hover:bg-[#19673f] focus-visible:outline-offset-4"
      >
        <WhatsAppIcon className={cn("h-6 w-6 transition-all duration-300", open ? "scale-50 rotate-45 opacity-0" : "scale-100 opacity-100")} />
        <X className={cn("absolute h-6 w-6 transition-all duration-300", open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0")} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
