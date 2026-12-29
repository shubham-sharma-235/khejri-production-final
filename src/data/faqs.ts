import type { FaqItem } from "@/types/travel";
import { siteConfig } from "@/config/site";

const langs = siteConfig.guideLanguages;

/**
 * PROVISIONAL answers. Review each one against the services Khejri Journeys
 * actually provides before launch (see BUSINESS-INFO.md).
 */
export const faqs: FaqItem[] = [
  {
    question: "Can I customise my travel itinerary?",
    answer:
      "Yes. Every journey is private and planned around you. Our sample journeys are starting points — the route, length, hotels and experiences can all be changed.",
  },
  {
    question: "Do you arrange private transportation and hotels?",
    answer:
      "Yes. Journeys include a private air-conditioned car with an experienced driver, and we recommend and book hotels to suit your style — from boutique stays to heritage havelis and palace hotels.",
  },
  {
    question: "Which languages do your guides speak?",
    answer: `Our local guides speak ${langs.slice(0, -1).join(", ")} and ${langs.at(-1)}. Other languages can often be arranged on request — just mention it when you enquire.`,
  },
  {
    question: "What is the Golden Triangle?",
    answer:
      "The Golden Triangle is India's best-known travel circuit, linking Delhi, Agra (home of the Taj Mahal) and Jaipur. The three cities sit roughly 4–5 hours apart by road, so the route can be travelled in anything from 2 to 7 days — or extended to Udaipur, Ranthambore, Amritsar, Varanasi and beyond.",
  },
  {
    question: "How do I book, and can I get a quotation first?",
    answer:
      "Send an enquiry through Plan Your Trip, a journey page or WhatsApp. We reply with a suggested itinerary and personalised quotation — there is no obligation to book, and international phone numbers are welcome.",
  },
];
