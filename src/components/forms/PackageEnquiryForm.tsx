"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Field, Input, Textarea, describedBy } from "./fields";
import { WhatsAppHandoff } from "./WhatsAppHandoff";
import { useWhatsAppHandoff } from "./useWhatsAppHandoff";
import { tourEnquirySchema, type TourEnquiry } from "@/lib/validation/forms";
import { tourEnquiryMessage } from "@/lib/whatsapp-messages";

type Props = { packageName: string; packageSlug: string; idPrefix?: string };

/**
 * Tour page enquiry. On submit it opens WhatsApp with a message that names
 * this tour and links to it, plus the traveller's details.
 */
export function PackageEnquiryForm({ packageName, packageSlug, idPrefix = "pkg" }: Props) {
  const { handoff, send, reset, markStarted } = useWhatsAppHandoff("package_enquiry");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TourEnquiry>({
    resolver: zodResolver(tourEnquirySchema),
    defaultValues: { fullName: "", travelDate: "", travellers: 2, message: "" },
    mode: "onTouched",
  });

  const id = (n: string) => `${idPrefix}-${n}`;

  if (handoff) return <WhatsAppHandoff handoff={handoff} onEdit={reset} />;

  return (
    <form
      noValidate
      onFocus={markStarted}
      onSubmit={handleSubmit((v) => send(tourEnquiryMessage(v, { name: packageName, url: `${window.location.origin}/tours/${packageSlug}` }), packageSlug))}
      className="space-y-4"
      aria-label={`Ask about ${packageName}`}
    >
      <p className="bg-sand/60 px-3 py-2 text-[0.8125rem] text-charcoal">
        About: <strong className="font-semibold">{packageName}</strong>
      </p>

      <Field id={id("name")} label="Your name" error={errors.fullName?.message}>
        <Input id={id("name")} autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy(id("name"), errors.fullName?.message)} {...register("fullName")} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field id={id("date")} label="Travel date" optional error={errors.travelDate?.message}>
          <Input id={id("date")} type="date" invalid={!!errors.travelDate} {...register("travelDate")} />
        </Field>
        <Field id={id("travellers")} label="Travellers" error={errors.travellers?.message}>
          <Input
            id={id("travellers")}
            type="number"
            min={1}
            max={50}
            inputMode="numeric"
            invalid={!!errors.travellers}
            aria-describedby={describedBy(id("travellers"), errors.travellers?.message)}
            {...register("travellers", { valueAsNumber: true })}
          />
        </Field>
      </div>
      <Field id={id("msg")} label="Anything else?" optional error={errors.message?.message}>
        <Textarea id={id("msg")} rows={3} placeholder="Hotel style, special occasions, questions…" invalid={!!errors.message} {...register("message")} />
      </Field>

      <Button type="submit" size="lg" className="w-full">
        <WhatsAppIcon className="h-5 w-5" />
        Send enquiry on WhatsApp
      </Button>
      <p className="text-center text-[0.75rem] text-stone">Opens WhatsApp with your message ready to send. No payment or account needed.</p>
    </form>
  );
}
