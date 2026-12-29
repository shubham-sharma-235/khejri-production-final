"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Field, Input, Textarea, describedBy } from "./fields";
import { WhatsAppHandoff } from "./WhatsAppHandoff";
import { useWhatsAppHandoff } from "./useWhatsAppHandoff";
import { contactSchema, type ContactMessage } from "@/lib/validation/forms";
import { contactMessage } from "@/lib/whatsapp-messages";

/** Contact page form — opens WhatsApp with the message written. */
export function ContactForm() {
  const { handoff, send, reset, markStarted } = useWhatsAppHandoff("contact");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", message: "" },
    mode: "onTouched",
  });

  if (handoff) return <WhatsAppHandoff handoff={handoff} onEdit={reset} />;

  return (
    <form noValidate onFocus={markStarted} onSubmit={handleSubmit((v) => send(contactMessage(v)))} className="grid gap-5 sm:grid-cols-2" aria-label="Contact Khejri Journeys">
      <Field id="c-name" label="Your name" error={errors.fullName?.message}>
        <Input id="c-name" autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy("c-name", errors.fullName?.message)} {...register("fullName")} />
      </Field>
      <Field id="c-email" label="Email" optional error={errors.email?.message}>
        <Input id="c-email" type="email" autoComplete="email" invalid={!!errors.email} aria-describedby={describedBy("c-email", errors.email?.message)} {...register("email")} />
      </Field>
      <Field id="c-message" label="Your message" className="sm:col-span-2" error={errors.message?.message}>
        <Textarea
          id="c-message"
          rows={6}
          placeholder="Where would you like to go, when, and with whom?"
          invalid={!!errors.message}
          aria-describedby={describedBy("c-message", errors.message?.message)}
          {...register("message")}
        />
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg">
          <WhatsAppIcon className="h-5 w-5" />
          Send on WhatsApp
        </Button>
        <p className="mt-3 text-[0.8125rem] text-stone">Opens WhatsApp with your message ready — just press send.</p>
      </div>
    </form>
  );
}
