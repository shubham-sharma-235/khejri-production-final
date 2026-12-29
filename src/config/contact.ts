/**
 * Contact and social configuration.
 *
 * Nothing here is invented: values come from environment variables, except
 * the contact email, which the client confirmed.
 * Anything that is not configured is hidden in production and shown as a
 * clearly labelled placeholder in development. See README → "Business
 * information still required".
 */

function clean(value: string | undefined): string | null {
  const v = value?.trim();
  return v ? v : null;
}

function validUrl(value: string | undefined): string | null {
  const v = clean(value);
  if (!v) return null;
  try {
    const url = new URL(v);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Digits only, international format without "+" — e.g. 9198XXXXXXXX */
function whatsappDigits(value: string | undefined): string | null {
  const digits = clean(value)?.replace(/\D/g, "") ?? "";
  // E.164 numbers are 8–15 digits including country code.
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export const contactConfig = {
  /**
   * WhatsApp number in international format, digits only. Every form on the
   * site ends in a WhatsApp chat with this number. Confirmed by the client;
   * can be overridden with NEXT_PUBLIC_WHATSAPP_NUMBER.
   */
  whatsappNumber: whatsappDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "919521429427",
  /** The same number, formatted for display */
  whatsappDisplay: "+91 95214 29427",
  /** Phone number as it should be dialled, e.g. +91 98XXX XXXXX */
  phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  /** Confirmed by the client. Can be overridden with NEXT_PUBLIC_CONTACT_EMAIL. */
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "khejrijourneys2990@gmail.com",
  /** Street address — leave empty until confirmed. City/region are always shown. */
  streetAddress: clean(process.env.NEXT_PUBLIC_STREET_ADDRESS),
  postalCode: clean(process.env.NEXT_PUBLIC_POSTAL_CODE),
  locality: "Jaipur",
  region: "Rajasthan",
  country: "India",
  /** Human-readable hours, e.g. "Monday to Saturday, 10:00–18:00 IST" */
  businessHours: clean(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  /** Google Maps "Embed a map" src URL */
  mapsEmbedUrl: validUrl(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
  /** Public Google Maps link to the business listing */
  mapsLink: validUrl(process.env.NEXT_PUBLIC_GOOGLE_MAPS_LINK),
  social: {
    instagram: validUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: validUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  },
} as const;

export const isDev = process.env.NODE_ENV !== "production";

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
