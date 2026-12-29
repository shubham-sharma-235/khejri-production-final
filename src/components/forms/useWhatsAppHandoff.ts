"use client";

import { useCallback, useRef, useState } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
import { trackEnquiryStarted, trackEnquirySubmitted } from "@/lib/analytics";

export type Handoff = { url: string; text: string } | null;

/**
 * Every form ends in WhatsApp: on submit we build the pre-written message,
 * open a chat with our number, and keep the link on screen in case the
 * browser blocked the new tab. Nothing is "sent" until the traveller
 * presses send in WhatsApp — the UI never claims otherwise.
 */
export function useWhatsAppHandoff(formName: string) {
  const [handoff, setHandoff] = useState<Handoff>(null);
  const started = useRef(false);

  const markStarted = useCallback(() => {
    if (started.current) return;
    started.current = true;
    trackEnquiryStarted(formName);
  }, [formName]);

  const send = useCallback(
    (text: string, detail?: string) => {
      const url = whatsappUrl(text);
      if (!url) return;
      trackEnquirySubmitted(formName, detail);
      window.open(url, "_blank", "noopener,noreferrer");
      setHandoff({ url, text });
    },
    [formName],
  );

  const reset = useCallback(() => setHandoff(null), []);

  return { handoff, send, reset, markStarted };
}
