import { z } from "zod";

/*
 * Validation for the site's forms. Every form ends in a WhatsApp chat
 * (see src/lib/whatsapp-messages.ts), so the forms only ask for what helps
 * us reply well: WhatsApp already gives us the traveller's phone number.
 */

const name = z.string().trim().min(2, "Please enter your name").max(100, "Please shorten your name");
const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`).optional();
const optionalEmail = z
  .string()
  .trim()
  .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email address, or leave it empty")
  .optional();
const optionalDate = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, "Please choose a date").optional();
const count = (min: number, max: number, msg: string) => z.number({ error: "Please enter a number" }).int("Whole numbers only").min(min, msg).max(max, `Up to ${max} — for bigger groups, just tell us in the message`);

/** Tour pages: "Ask about this tour" */
export const tourEnquirySchema = z.object({
  fullName: name,
  travelDate: optionalDate,
  travellers: count(1, 50, "At least one traveller"),
  message: optionalText(1000),
});

/** Contact page */
export const contactSchema = z.object({
  fullName: name,
  email: optionalEmail,
  message: z.string().trim().min(5, "Please write a short message").max(2000, "Please keep this under 2,000 characters"),
});

/** Plan Your Trip — three short steps */
export const plannerSchema = z
  .object({
    destinations: z.array(z.string().max(60)).min(1, "Choose at least one place, or “Not sure yet”"),
    interests: z.array(z.string().max(40)),
    travelStyle: z.string().max(40).optional(),
    guideLanguage: z.string().max(40).optional(),
    arrivalDate: optionalDate,
    departureDate: optionalDate,
    adults: count(1, 50, "At least one adult"),
    children: count(0, 20, "Can't be negative"),
    budget: z.string().max(40).optional(),
    fullName: name,
    country: optionalText(80),
    email: optionalEmail,
    notes: optionalText(1500),
  })
  .refine((v) => !v.arrivalDate || !v.departureDate || v.departureDate >= v.arrivalDate, {
    message: "Departure should be on or after your arrival date",
    path: ["departureDate"],
  });

/** Reviews page: "Share your review" */
export const reviewSchema = z.object({
  fullName: name,
  country: optionalText(80),
  tour: optionalText(160),
  travelled: optionalText(40),
  rating: z.enum(["1", "2", "3", "4", "5"], { error: "Please choose a rating" }),
  review: z.string().trim().min(20, "Please write a few sentences (at least 20 characters)").max(2000, "Please keep this under 2,000 characters"),
  consent: z.boolean().refine((v) => v, "Please tick this so we can publish your review"),
});

export type TourEnquiry = z.infer<typeof tourEnquirySchema>;
export type ContactMessage = z.infer<typeof contactSchema>;
export type PlannerRequest = z.infer<typeof plannerSchema>;
export type ReviewSubmission = z.infer<typeof reviewSchema>;
