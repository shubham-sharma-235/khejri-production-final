"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { CountrySelect, Field, Input, Select, Textarea, describedBy } from "./fields";
import { WhatsAppHandoff } from "./WhatsAppHandoff";
import { useWhatsAppHandoff } from "./useWhatsAppHandoff";
import { BUDGET_OPTIONS, GUIDE_LANGUAGES, INTERESTS, TRAVEL_STYLES } from "@/lib/validation/enquiry";
import { plannerSchema, type PlannerRequest } from "@/lib/validation/forms";
import { plannerMessage } from "@/lib/whatsapp-messages";
import { trackPlanTripStarted } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

const STEPS: { title: string; short: string; fields: FieldPath<PlannerRequest>[] }[] = [
  { title: "Your trip", short: "Trip", fields: ["destinations", "interests", "travelStyle", "guideLanguage"] },
  { title: "Dates and group", short: "Dates", fields: ["arrivalDate", "departureDate", "adults", "children", "budget"] },
  { title: "About you", short: "You", fields: ["fullName", "country", "email", "notes"] },
];

function ChipGroup({ name, legend, options, value, onChange, error, hint }: { name: string; legend: string; options: Option[]; value: string[]; onChange: (v: string[]) => void; error?: string; hint?: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-[0.875rem] font-semibold text-charcoal">{legend}</legend>
      {hint && <p className="mt-1 text-[0.8125rem] text-stone">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value.includes(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                "relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[0.875rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive",
                checked ? "border-olive bg-olive text-white" : "border-line bg-white hover:border-olive",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                name={name}
                value={o.value}
                checked={checked}
                onChange={(e) => onChange(e.target.checked ? [...value, o.value] : value.filter((v) => v !== o.value))}
              />
              {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              {o.label}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-[0.8125rem] font-medium text-alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Plan Your Trip: three short steps, then WhatsApp opens with the whole brief written out. */
export function TripPlanner({ destinationOptions }: { destinationOptions: Option[] }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [minDate, setMinDate] = useState<string>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { handoff, send, reset, markStarted } = useWhatsAppHandoff("plan_your_trip");
  const startedTracked = useRef(false);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    formState: { errors },
  } = useForm<PlannerRequest>({
    resolver: zodResolver(plannerSchema),
    mode: "onTouched",
    defaultValues: {
      destinations: [],
      interests: [],
      travelStyle: "",
      guideLanguage: "english",
      arrivalDate: "",
      departureDate: "",
      adults: 2,
      children: 0,
      budget: "",
      fullName: "",
      country: "",
      email: "",
      notes: "",
    },
  });

  // Prefill from links such as /plan-your-trip?destination=jaipur&interest=trekking&package=…
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the current date is only known on the client
    setMinDate(new Date().toISOString().slice(0, 10));
    const dest = params.get("destination");
    if (destinationOptions.some((d) => d.value === dest)) setValue("destinations", [dest!]);
    const interest = params.get("interest");
    if (interest && INTERESTS.some((i) => i.value === interest)) setValue("interests", [interest]);
    const pkg = params.get("package");
    if (pkg) setValue("notes", `I'm interested in the ${pkg.replace(/-/g, " ")} tour.`);
  }, [params, destinationOptions, setValue]);

  const values = useWatch({ control });

  const onFirstInteraction = () => {
    markStarted();
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackPlanTripStarted();
    }
  };

  const goTo = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = async () => {
    const ok = await trigger(STEPS[step].fields, { shouldFocus: true });
    if (ok) goTo(Math.min(step + 1, STEPS.length - 1));
  };

  if (handoff) return <WhatsAppHandoff handoff={handoff} onEdit={reset} />;

  const label = (list: readonly Option[], v?: string) => (v ? list.find((o) => o.value === v)?.label : undefined);
  const onSend = (v: PlannerRequest) =>
    send(
      plannerMessage(v, {
        places: v.destinations.map((d) => (d === "not-sure" ? "Not sure yet" : (destinationOptions.find((o) => o.value === d)?.label ?? d))),
        interests: v.interests.map((i) => label(INTERESTS, i) ?? i),
        style: label(TRAVEL_STYLES, v.travelStyle),
        language: label(GUIDE_LANGUAGES, v.guideLanguage),
        budget: label(BUDGET_OPTIONS, v.budget),
      }),
      v.destinations.join(","),
    );

  return (
    <form
      noValidate
      onFocus={onFirstInteraction}
      onSubmit={(e) => {
        // Enter key on an earlier step advances instead of submitting
        if (step < STEPS.length - 1) {
          e.preventDefault();
          void next();
          return;
        }
        return handleSubmit(onSend)(e);
      }}
      aria-label="Plan your trip"
    >
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-3 gap-2" aria-label="Form progress">
        {STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === step ? "step" : undefined}>
            <div className={cn("h-1 rounded-full transition-colors duration-500", i <= step ? "bg-olive" : "bg-line")} />
            <p className={cn("mt-2 text-[0.75rem] font-semibold sm:text-[0.8125rem]", i === step ? "text-forest" : "text-stone")}>
              <span className="sr-only">Step {i + 1} of {STEPS.length}: </span>
              <span aria-hidden="true">{i + 1}. </span>
              {s.short}
              {i < step && <span className="sr-only"> (completed)</span>}
            </p>
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className="font-display text-[2.1rem] text-forest focus:outline-none sm:text-4xl">
        {STEPS[step].title}
      </h2>

      <AnimatePresence mode="wait" initial={false}>
        <m.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="mt-8 space-y-8">
          {step === 0 && (
            <>
              <ChipGroup
                name="destinations"
                legend="Where would you like to go?"
                hint="Choose as many as you like."
                options={[...destinationOptions, { value: "not-sure", label: "Not sure yet" }]}
                value={values.destinations ?? []}
                onChange={(v) => setValue("destinations", v, { shouldValidate: true })}
                error={errors.destinations?.message}
              />
              <ChipGroup name="interests" legend="What interests you?" hint="Optional." options={[...INTERESTS]} value={values.interests ?? []} onChange={(v) => setValue("interests", v)} />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="tp-style" label="Travel style" optional>
                  <Select id="tp-style" {...register("travelStyle")}>
                    <option value="">No preference</option>
                    {TRAVEL_STYLES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field id="tp-lang" label="Guide language">
                  <Select id="tp-lang" {...register("guideLanguage")}>
                    {GUIDE_LANGUAGES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
            </>
          )}

          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="tp-arrival" label="Arrival date" optional hint="Leave empty if flexible" error={errors.arrivalDate?.message}>
                <Input id="tp-arrival" type="date" min={minDate} invalid={!!errors.arrivalDate} aria-describedby="tp-arrival-hint" {...register("arrivalDate")} />
              </Field>
              <Field id="tp-departure" label="Departure date" optional error={errors.departureDate?.message}>
                <Input
                  id="tp-departure"
                  type="date"
                  min={values.arrivalDate || minDate}
                  invalid={!!errors.departureDate}
                  aria-describedby={describedBy("tp-departure", errors.departureDate?.message)}
                  {...register("departureDate")}
                />
              </Field>
              <Field id="tp-adults" label="Adults" error={errors.adults?.message}>
                <Input id="tp-adults" type="number" min={1} max={50} inputMode="numeric" invalid={!!errors.adults} {...register("adults", { valueAsNumber: true })} />
              </Field>
              <Field id="tp-children" label="Children" hint="Under 12" error={errors.children?.message}>
                <Input id="tp-children" type="number" min={0} max={20} inputMode="numeric" invalid={!!errors.children} aria-describedby="tp-children-hint" {...register("children", { valueAsNumber: true })} />
              </Field>
              <Field id="tp-budget" label="Hotel style" optional className="sm:col-span-2">
                <Select id="tp-budget" {...register("budget")}>
                  <option value="">Choose an option</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="tp-name" label="Your name" error={errors.fullName?.message}>
                <Input id="tp-name" autoComplete="name" invalid={!!errors.fullName} aria-describedby={describedBy("tp-name", errors.fullName?.message)} {...register("fullName")} />
              </Field>
              <Field id="tp-country" label="Country" optional>
                <CountrySelect id="tp-country" {...register("country")} />
              </Field>
              <Field id="tp-email" label="Email" optional className="sm:col-span-2" error={errors.email?.message}>
                <Input id="tp-email" type="email" autoComplete="email" inputMode="email" invalid={!!errors.email} aria-describedby={describedBy("tp-email", errors.email?.message)} {...register("email")} />
              </Field>
              <Field id="tp-notes" label="Anything else?" optional className="sm:col-span-2" error={errors.notes?.message}>
                <Textarea id="tp-notes" rows={4} placeholder="Celebrations, dietary needs, mobility, a tour you liked on our site…" {...register("notes")} />
              </Field>
              <p className="text-[0.875rem] text-stone sm:col-span-2">Next, WhatsApp opens with all of this written out. You can check it, then press send.</p>
            </div>
          )}
        </m.div>
      </AnimatePresence>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? (
          <Button key="prev" variant="secondary" onClick={() => goTo(step - 1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
          </Button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          // Distinct keys: React must not reuse this element as the submit button,
          // or the click that advances to the last step would also submit the form.
          <Button key="next" onClick={next}>
            Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button key="submit" type="submit" size="lg">
            <WhatsAppIcon className="h-5 w-5" />
            Continue on WhatsApp
          </Button>
        )}
      </div>
    </form>
  );
}
