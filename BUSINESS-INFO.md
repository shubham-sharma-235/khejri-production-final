# Business information still required

Nothing on this list was invented for the website. Each item is either hidden until supplied or clearly marked as a sample. Work through this list before launch.

## 0. Done — confirmed by the client

- Contact email: **khejrijourneys2990@gmail.com** (default in `src/config/contact.ts`; can be overridden with `NEXT_PUBLIC_CONTACT_EMAIL`).
- Logo: vector traces of the supplied artwork in `public/brand/`, plus the favicon and app icons.
- Guide languages: English, Spanish, German and French (`siteConfig.guideLanguages` in `src/config/site.ts`, used site-wide).
- Aravalli trek team names (`src/data/team.ts`).
- Cancellation terms: adopted from the reference site at the client's request, rewritten in our own words (see section 8).

## 1. Contact and identity (environment variables; see `.env.example`)

| Item | Variable | Where it appears |
| --- | --- | --- |
| WhatsApp number (international format) | `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating button, header, every WhatsApp CTA |
| Phone number | `NEXT_PUBLIC_CONTACT_PHONE` | Contact page, footer, structured data |
| Street address and postal code | `NEXT_PUBLIC_STREET_ADDRESS`, `NEXT_PUBLIC_POSTAL_CODE` | Contact page, footer, structured data |
| Business hours | `NEXT_PUBLIC_BUSINESS_HOURS` | Contact page |
| Google Maps embed URL and link | `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_LINK` | Contact page |
| Instagram / Facebook URLs | `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL` | Footer, structured data `sameAs` |
| Domain | `NEXT_PUBLIC_SITE_URL` | Canonicals, sitemap, social cards |
| Registered business name (if different) | `NEXT_PUBLIC_LEGAL_ENTITY_NAME` | Privacy policy |

## 2. Enquiry delivery

- [ ] Create a Resend account, verify the sending domain, and set `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL`. Set `ENQUIRY_TO_EMAIL=khejrijourneys2990@gmail.com`.
- [ ] Optional: CRM or automation webhook (`CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRET`).

## 3. Aravalli treks (`src/data/team.ts`, shown on trek pages and Our Story)

- [ ] Roles for **Lokendra Singh Boya, Ravindra Singh and Om Singh** — trek leader, walking guide or support crew. Until then the site shows "Trek team".
- [ ] Team portraits (square, at least 800×800) → `public/images/team/`, then set `photo` for each person. Initials are shown until then.
- [ ] Trek details for all three treks in `src/data/packages.ts` (`aravalli-sunrise-village-walk`, `aravalli-hills-trek`, `jaipur-forts-ridge-trek`): route, distance, duration, start time, difficulty, what's included. The current copy is deliberately general.

## 4. Tours (`src/data/packages.ts`, categories in `src/data/collections.ts`)

43 sample tours and treks. The categories mirror the reference site: Golden Triangle Tours, with Extensions, with Wildlife, Luxury Golden Triangle, Rajasthan Tour Packages, Special Interest & Women Special, Delhi Excursions and Agra Taj Mahal Tours. Jaipur Day Tours and Aravalli Treks were added at your request. Tour names follow the reference site's lists (its tour pages contain no detailed itineraries, so all day plans and descriptions are written by us). Please check in particular:

- [ ] **Treks — two new treks with generic content, added at the client's request:** "Aravalli Sunrise and Village Walk" (easy) and "Jaipur Forts Ridge Trek" (full day). Confirm real routes, distances, timings, difficulty and meals, or replace them with your actual treks.
- [ ] **Golden Triangle with a Female Guide** — only offer this if female guides are genuinely available. The copy says "where available"; confirm or remove.
- [ ] **Luxury Golden Triangle (5 and 7 days)** — no hotel names are used; confirm the hotel level you can offer.
- [ ] **Golden Triangle Artisans and Crafts Tour** — confirm the workshops you work with (marble inlay in Agra; block printing in Sanganer and Bagru; blue pottery; gem cutting).
- [ ] **Taj Mahal by Gatimaan Express** — train tickets, timings and whether you book them.
- [ ] **Rural Rajasthan** — village visit and Mandawa stay arrangements.
- [ ] Day tours from the reference site's Delhi and Agra lists that are not yet included: photography tour, museum tour, temple tour, shopping tour, Taj with elephant rescue centre. Add if you run them.


All journeys are flagged `isSample: true`. Routes follow the client's handwritten list and the reference site; all copy is original.

- [ ] **Lengths that differ from the reference site:** the client's list has *7 days* for "Golden Triangle with bird watching" (reference: 5 days) and *7 days* for "with Ranthambore and Varanasi" (reference: 9 days). The site follows the client's list. The 7-day Ranthambore + Varanasi route is fast-paced and relies on a train and flights — confirm, or change `days` and the itinerary.
- [ ] Check every day plan, drive time and overnight stop.
- [ ] Confirm the shared inclusions/exclusions (`standardInclusions`, `dayTourInclusions`, etc.) and the extras (desert camp, safari permits, Keoladeo naturalist, domestic flights).
- [ ] Day tours: confirm timings, whether tuk-tuk tours run morning and evening, and the food tastings.
- [ ] Add any other tours from the client's list (e.g. a Delhi or Old Delhi walk, tuk-tuk tours in other cities).

## 5. Facts to keep accurate

- **GI tags.** Jaipur gemstones do **not** hold a Geographical Indication tag (checked against the GI Registry). The site therefore says Jaipur is a renowned gem-cutting centre and names the crafts that *are* GI-registered: Blue Pottery of Jaipur, Sanganeri hand block printing, Bagru hand block printing and Banarasi silk (Varanasi). If a gemstone GI is granted later, update `src/components/sections/MakersSection.tsx`.
- Taj Mahal Friday closure, Ranthambore and Keoladeo seasons, Amritsar and Mumbai travel times.

## 6. Photography

Current sources (all in `src/data/photos.ts`, credits on `/image-credits`):

- **Khejri Journeys' own photos** (Pushkar fair, City Palace, Jantar Mantar, block-printing video) in `public/images/khejri` and `public/video`.
  - [ ] Confirm that the travellers shown agreed to their photos being used on the website.
- **Wikimedia Commons** — all other photos (no watermarks), with photographer attribution on `/image-credits`.
  - [ ] Check each file page for its exact licence; keep the credits page live while they are used.
- [ ] Your screenshot shows old `public/images/experiences` and `public/images/services` folders in your local copy. They are no longer used — delete your old `public/images` folder before unzipping this version.

## 7. Our Story, Gallery and testimonials

- [ ] **Placeholder copy on Our Story** (`src/app/about/page.tsx`): the "How it began" story and the "Who you'll travel with" cards (founder, planners, guides, drivers) were written as dummy content. Replace them with the real story, names and photos.
- [ ] **Gallery** (`galleryAlbums` in `src/data/photos.ts`): only the "Our journeys" album holds your own photos. Send more trip photos (with travellers' consent) to replace the stock images in the other albums.

- [ ] Optional: founder story, founding year and registrations (e.g. Ministry of Tourism approval) — only verified facts.
- [ ] **Reviews**: send past travellers the link to `/reviews` (the form arrives on WhatsApp with their permission to publish). Add each genuine review to `src/data/testimonials.ts` with `verified: true` — it then shows on the homepage and `/reviews`. Never write or edit reviews yourself.
- [ ] Optional: set `NEXT_PUBLIC_GOOGLE_REVIEW_URL` to your Google Business Profile "Write a review" link.

## 8. Legal pages: owner and legal review required

Passages that need input are highlighted on the pages and marked `<Review>` in the code.

**Cancellation Policy** (`src/app/cancellation-policy/page.tsx`) — now contains the payment schedule, changes, refund table and non-refundable items supplied by the client. Still to confirm:
- [ ] Administration fee for changes
- [ ] Options and refunds if *you* must change a trip
- [ ] Refund processing time
- [ ] Jurisdiction (set to Jaipur; the reference site uses New Delhi)
- Note: the reference wording had overlapping bands ("49–30 days" and "30–20 days"). The site uses 49–30 and 29–20.

**Terms and Conditions** — payment methods, currency, taxes, liability, force majeure, governing law.

**Privacy Policy** — registered name and address, legal basis wording, service providers, retention, grievance contact.

**Cookie Policy** — the tools actually enabled.

When everything is complete, set `NEXT_PUBLIC_LEGAL_APPROVED=true` and `NEXT_PUBLIC_LEGAL_LAST_UPDATED`.

## 9. Analytics (optional)

- [ ] GA4 measurement ID, GTM container ID and/or Meta Pixel ID. The consent banner turns on automatically once any one is set.
