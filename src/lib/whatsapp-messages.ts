import type { ContactMessage, PlannerRequest, ReviewSubmission, TourEnquiry } from "@/lib/validation/forms";

/*
 * Pre-written WhatsApp messages for each form. WhatsApp formatting:
 * *bold*, and line breaks are kept. Empty answers are left out so the
 * message stays short.
 */

const GREETING = "Hello Khejri Journeys!";

function prettyDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function lines(rows: [string, string | number | undefined | null][]): string {
  return rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `• ${k}: ${String(v).trim()}`)
    .join("\n");
}

function join(...parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join("\n\n");
}

/** Tour page enquiry — names the tour and links to it */
export function tourEnquiryMessage(v: TourEnquiry, tour: { name: string; url: string }): string {
  return join(
    `${GREETING} I'd like a quote for this tour:\n*${tour.name}*\n${tour.url}`,
    lines([
      ["Name", v.fullName],
      ["Travel date", prettyDate(v.travelDate) ?? "Flexible"],
      ["Travellers", v.travellers],
    ]),
    v.message?.trim() && `*Notes*\n${v.message.trim()}`,
  );
}

/** Contact page */
export function contactMessage(v: ContactMessage): string {
  return join(GREETING, v.message.trim(), `— ${v.fullName}${v.email ? ` (${v.email})` : ""}`);
}

/** Plan Your Trip */
export function plannerMessage(v: PlannerRequest, labels: { places: string[]; interests: string[]; style?: string; language?: string; budget?: string }): string {
  const dates =
    v.arrivalDate && v.departureDate
      ? `${prettyDate(v.arrivalDate)} – ${prettyDate(v.departureDate)}`
      : v.arrivalDate
        ? `From ${prettyDate(v.arrivalDate)}`
        : "Flexible";
  const travellers = `${v.adults} adult${v.adults === 1 ? "" : "s"}${v.children ? `, ${v.children} child${v.children === 1 ? "" : "ren"}` : ""}`;
  return join(
    `${GREETING} I'd like help planning a trip to India.`,
    `*My trip*\n${lines([
      ["Places", labels.places.join(", ")],
      ["Interests", labels.interests.join(", ")],
      ["Travel style", labels.style],
      ["Guide language", labels.language],
    ])}`,
    `*Dates and group*\n${lines([
      ["Dates", dates],
      ["Travellers", travellers],
      ["Budget", labels.budget],
    ])}`,
    `*About me*\n${lines([
      ["Name", v.fullName],
      ["Country", v.country],
      ["Email", v.email],
    ])}`,
    v.notes?.trim() && `*Notes*\n${v.notes.trim()}`,
  );
}

/** Reviews page — the traveller's review, with their permission to publish */
export function reviewMessage(v: ReviewSubmission): string {
  const stars = Number(v.rating);
  return join(
    `${GREETING} Here is my review of my trip with you.`,
    lines([
      ["Rating", `${"★".repeat(stars)}${"☆".repeat(5 - stars)} (${stars}/5)`],
      ["Tour", v.tour],
      ["Travelled", v.travelled],
    ]),
    `*My review*\n${v.review.trim()}`,
    `— ${v.fullName.trim()}${v.country?.trim() ? `, ${v.country.trim()}` : ""}`,
    "✅ You may publish this review on your website with my name and country.",
  );
}
