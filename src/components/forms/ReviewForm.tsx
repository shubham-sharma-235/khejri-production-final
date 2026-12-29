"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { CountrySelect, Field, Input, Select, Textarea, describedBy } from "./fields";
import { WhatsAppHandoff } from "./WhatsAppHandoff";
import { useWhatsAppHandoff } from "./useWhatsAppHandoff";
import { reviewSchema, type ReviewSubmission } from "@/lib/validation/forms";
import { reviewMessage } from "@/lib/whatsapp-messages";
import { cn } from "@/lib/utils";

const ratingLabels = ["Poor", "Fair", "Good", "Very good", "Excellent"];

/**
 * "Share your review" — sends the traveller's review to our WhatsApp,
 * with their permission to publish it. Nothing appears on the site until
 * we add it to src/data/testimonials.ts by hand.
 */
export function ReviewForm({ tours }: { tours: string[] }) {
  const { handoff, send, reset, markStarted } = useWhatsAppHandoff("review");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ReviewSubmission>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { fullName: "", country: "", tour: "", travelled: "", review: "", consent: false },
    mode: "onTouched",
  });

  const rating = Number(useWatch({ control, name: "rating" }) ?? 0);
  const consent = useWatch({ control, name: "consent" });

  if (handoff) return <WhatsAppHandoff handoff={handoff} onEdit={reset} />;

  return (
    <form noValidate onFocus={markStarted} onSubmit={handleSubmit((v) => send(reviewMessage(v), v.rating))} className="grid gap-6 sm:grid-cols-2" aria-label="Share your review">
      <fieldset className="sm:col-span-2" aria-describedby={errors.rating ? "r-rating-error" : undefined}>
        <legend className="text-[0.875rem] font-semibold text-charcoal">How was your trip?</legend>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className="cursor-pointer rounded-sm p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive"
                title={ratingLabels[n - 1]}
              >
                <input type="radio" value={String(n)} className="sr-only" {...register("rating")} />
                <span className="sr-only">
                  {n} star{n === 1 ? "" : "s"} — {ratingLabels[n - 1]}
                </span>
                <Star aria-hidden="true" strokeWidth={1.3} className={cn("h-8 w-8 transition-colors", n <= rating ? "fill-olive text-olive" : "text-olive/35 hover:text-olive")} />
              </label>
            ))}
          </div>
          {rating > 0 && <span className="text-[0.9375rem] text-stone">{ratingLabels[rating - 1]}</span>}
        </div>
        {errors.rating && (
          <p id="r-rating-error" role="alert" className="mt-2 text-[0.8125rem] font-medium text-alert">
            {errors.rating.message}
          </p>
        )}
      </fieldset>

      <Field id="r-name" label="Your name, as you'd like it shown" hint="First name and initial is perfect, e.g. Sarah M." error={errors.fullName?.message}>
        <Input id="r-name" autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy("r-name", errors.fullName?.message, true)} {...register("fullName")} />
      </Field>
      <Field id="r-country" label="Country" optional error={errors.country?.message}>
        <CountrySelect id="r-country" invalid={!!errors.country} aria-describedby={describedBy("r-country", errors.country?.message)} {...register("country")} />
      </Field>
      <Field id="r-tour" label="Which tour?" optional error={errors.tour?.message}>
        <Select id="r-tour" invalid={!!errors.tour} aria-describedby={describedBy("r-tour", errors.tour?.message)} {...register("tour")}>
          <option value="">Choose your tour</option>
          <option value="A tailor-made trip">A tailor-made trip</option>
          {tours.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </Field>
      <Field id="r-when" label="When did you travel?" optional error={errors.travelled?.message}>
        <Input id="r-when" placeholder="e.g. March 2026" invalid={!!errors.travelled} aria-describedby={describedBy("r-when", errors.travelled?.message)} {...register("travelled")} />
      </Field>
      <Field id="r-review" label="Your review" className="sm:col-span-2" error={errors.review?.message}>
        <Textarea
          id="r-review"
          rows={7}
          placeholder="What stood out? Your guide, a place, a meal, a moment…"
          invalid={!!errors.review}
          aria-describedby={describedBy("r-review", errors.review?.message)}
          {...register("review")}
        />
      </Field>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] text-charcoal">
          <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-forest/40 bg-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive">
            <input
              type="checkbox"
              className="peer absolute inset-0 cursor-pointer opacity-0"
              aria-invalid={!!errors.consent || undefined}
              aria-describedby={errors.consent ? "r-consent-error" : undefined}
              {...register("consent")}
            />
            {consent && <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" />}
          </span>
          <span>Khejri Journeys may publish my review on its website, with my name as written above and my country.</span>
        </label>
        {errors.consent && (
          <p id="r-consent-error" role="alert" className="mt-2 pl-8 text-[0.8125rem] font-medium text-alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" size="lg">
          <WhatsAppIcon className="h-5 w-5" />
          Send my review on WhatsApp
        </Button>
        <p className="mt-3 text-[0.8125rem] text-stone">Opens WhatsApp with your review written out — just press send. We read every one before it goes on the site.</p>
      </div>
    </form>
  );
}
