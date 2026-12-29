"use client";

import { useState } from "react";
import { Check, Copy, Pencil } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { contactConfig } from "@/config/contact";
import type { Handoff } from "./useWhatsAppHandoff";

/**
 * Shown after a form is submitted: WhatsApp has been opened with the
 * message written. Offers the link again (in case the tab was blocked),
 * a copy of the message, and a way back to edit.
 */
export function WhatsAppHandoff({ handoff, onEdit }: { handoff: NonNullable<Handoff>; onEdit: () => void }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(handoff.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable — the message is visible to copy by hand */
    }
  };

  return (
    <div role="status" aria-live="polite" className="border border-forest/15 bg-sage/40 p-6 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white">
        <WhatsAppIcon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-display text-[1.9rem] leading-tight text-forest">Almost done — just press send in WhatsApp</h3>
      <p className="mt-3 text-[0.9375rem] text-charcoal">
        We&rsquo;ve opened WhatsApp with your message already written. Send it and we&rsquo;ll reply to you there.
      </p>

      <a
        href={handoff.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2.5 bg-[#1f7a4a] px-6 py-4 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#186139] sm:w-auto"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Open WhatsApp
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <p className="mt-3 text-[0.8125rem] text-stone">Didn&rsquo;t open? Tap the button above, or message {contactConfig.whatsappDisplay} from any phone.</p>

      <details className="mt-6 border-t border-forest/10 pt-5">
        <summary className="cursor-pointer text-[0.875rem] font-semibold text-forest">See your message</summary>
        <pre className="mt-3 max-h-72 overflow-auto bg-white/70 p-4 font-sans text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-charcoal">{handoff.text}</pre>
      </details>

      <div className="mt-5 flex flex-wrap gap-5">
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-olive">
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy message"}
        </button>
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-olive">
          <Pencil className="h-4 w-4" aria-hidden="true" /> Edit details
        </button>
      </div>
    </div>
  );
}
