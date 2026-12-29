# Khejri Journeys — website

A premium, photography-led travel agency website for **Khejri Journeys** (Jaipur, Rajasthan, India), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Hook Form and Zod.

The goal of the site is to turn international visitors into **qualified enquiries** via WhatsApp and the enquiry forms. There is no cart, payment, login or booking engine.

## Updating your GitHub repo with a new version

New versions arrive as a zip **without** the hidden `.git` folder. Don't unzip it as a new folder, and don't replace your repo folder: GitHub Desktop will think it's a new repository. Also don't copy new files on top of old ones, because deleted files stay behind and can break the Vercel build.

Use the update script instead:

1. Make sure `update-site.bat` and `update-site.ps1` are in your repo folder. The first time, copy them in from the zip.
2. Download the new `khejri-journeys.zip` to your **Downloads** folder.
3. Double-click **`update-site.bat`** in your repo folder and type `y` to confirm. It syncs the new code into your repo and removes stale files. It keeps `.git`, `node_modules`, `.next`, `.vercel` and your `.env` files.
4. In GitHub Desktop: commit, then **Push origin**. Vercel deploys automatically.

From a terminal: `powershell -ExecutionPolicy Bypass -File update-site.ps1 -Repo "C:\path\to\repo" -Source "C:\path\to\khejri-journeys.zip"`.

## Current scope

### Navigation

`Home · Tours ▾ · Treks ▾ · Gallery · Our Story` — plus Contact and Plan Your Trip on the right.

- **Tours ▾** opens a panel with one column per tour category and its sub-categories.
- **Treks ▾** lists every trek, plus the trek team.
- Every menu link opens **one listing page, `/tours`**, already filtered.

### Structure (`src/data/collections.ts`)

The tour categories follow the client's reference site (joyfulindiaholidays.com). Treks, Jaipur Day Tours and the artisan tour are the client's own additions.

```
Tours ─┬─ Golden Triangle (18) ─────────── Golden Triangle Tours (2–7 days) 6 · with Extensions 7 · with Wildlife 3 · Luxury Golden Triangle 2
       ├─ Rajasthan & Special Interest (9) Rajasthan Tour Packages 6 · Special Interest & Women Special 3
       └─ Day Tours (13) ───────────────── Delhi Excursions 4 · Agra Taj Mahal Tours 5 · Jaipur Day Tours 4
Treks ──  Aravalli Treks (3) ───────────── Easy walks · Half-day treks · Full-day treks
```

**Homepage order (as on the reference site):**
1. Hero
2. Why choose us: an opening statement with inline photos, and four reasons with icons
3. Browse our tours: an editorial index of every category, where hovering shows a photo preview (`components/home/CategoryIndex.tsx`)
4. The Golden Triangle: an illustrated route map with drive times (`components/home/TriangleMap.tsx`), a 2–7 day picker and extension links
5. Popular tours: one feature plus a short list
6. Call to action

### The listing page — `/tours`

- **Left: "1 · Browse"** shows the structure above as a tree with counts.
- **Left: "2 · Refine"** filters by length and destination.
- **Right:** the results, grouped under category and sub-category headings, with removable filter chips.
- **Mobile:** All / Tours / Treks buttons, plus a "Categories and filters" drawer.
- Every view has its own URL, for example `/tours?type=treks` or `/tours?category=golden-triangle-tours&sub=extensions`.

### Pages

| Page | Route |
| --- | --- |
| Home (hero, why us, category index, Golden Triangle map, popular, call to action) | `/` |
| Tours & Treks listing | `/tours` |
| Tour or trek detail (43) — trek pages include the trek team | `/tours/[slug]` |
| Gallery (albums + lightbox + workshop film) | `/gallery` |
| Our Story (story, how we work, people, trek team, artisans) — **some copy is placeholder** | `/about` |
| Contact, Plan Your Trip | `/contact`, `/plan-your-trip` |
| Cancellation Policy, Terms, Privacy, Cookies, Image credits | `/cancellation-policy` etc. |
| Destinations (**hidden**: not linked, not in sitemap, `noindex`) | `/destinations`, `/destinations/[slug]` |

**Old URLs redirect permanently:**
- `/packages/*` → `/tours/*`
- `/golden-triangle-tours`, `/rajasthan-tours`, `/day-tours` → the matching filtered view of `/tours`
- `/treks` and `/aravalli-trek` → `/tours?type=treks`

### Adding content

- **A tour:** add a `journey({...})` entry in `src/data/packages.ts` with `collection` and `subcategory`. It appears in the menus, listing, footer, sitemap and structured data automatically.
- **A sub-category:** add it in `src/data/collections.ts`.
- **Gallery photos:** edit the albums in `galleryAlbums` in `src/data/photos.ts`.

Journey content follows the structure of the client's reference site (joyfulindiaholidays.com) and their handwritten tour list, but **all copy is original** — copying another company's text would be a copyright problem and would hurt search rankings as duplicate content.

**To bring the destination pages back**, add links in `src/config/site.ts` (`mainNav` / `footerNav`), point the homepage "Places" cards at `/destinations/<slug>` instead of `/packages?destination=<slug>`, add them back to `src/app/sitemap.ts`, and remove `noIndex: true` from both destination page files.

> **Before launch, read [`BUSINESS-INFO.md`](./BUSINESS-INFO.md).** It lists every piece of business information that still has to be supplied or confirmed, including photography, contact details, legal terms and services.

---

## Quick start

```bash
# Node 20.9+ (Node 22 LTS recommended)
npm install
cp .env.example .env.local   # fill in what you have; empty values are safe
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run check` | Lint + typecheck + build |

### Development vs production behaviour

Missing configuration never produces broken links or false confirmations:

| Item | Development | Production |
| --- | --- | --- |
| WhatsApp number missing | Buttons shown with a dashed outline and "(not configured)" | Floating/header buttons hidden; inline buttons fall back to "Contact us" |
| Phone / email / address / hours missing | Amber "Dev:" notes explain what to set | Hidden |
| Email/CRM not configured | Enquiry validated and **logged to the server console**; the UI says clearly it was **not delivered** | API returns 503; the UI asks visitors to use WhatsApp/email instead |
| Reviews | Same as production | Homepage section and `/reviews` show only `verified: true` entries from `src/data/testimonials.ts`; until the first exists they invite travellers to write one |
| Legal pages | "Starter template" note; sections needing review highlighted | Same until `NEXT_PUBLIC_LEGAL_APPROVED=true` |

---

## Deploying to Vercel

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js; no build settings need changing).
2. Add environment variables from `.env.example` under **Project → Settings → Environment Variables**. At minimum, for a useful launch:
   - `NEXT_PUBLIC_SITE_URL` (for example `https://www.khejrijourneys.com`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (after verifying the sending domain in Resend)
3. Deploy. Preview deployments are automatically blocked in `robots.txt`.
4. After the first deploy, submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

`NEXT_PUBLIC_*` variables are inlined at build time, so redeploy after changing them.

---

## Project structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Home
    tours/                  /tours listing and /tours/[slug]
    gallery/ image-credits/
    packages/               /packages and /packages/[slug]
    destinations/           /destinations and /destinations/[slug] (hidden, noindex)
    about/ contact/ plan-your-trip/
    privacy-policy/ terms-and-conditions/ cancellation-policy/ cookie-policy/
    api/enquiry/route.ts    Enquiry endpoint (validation, spam checks, rate limit, delivery)
    not-found.tsx           Custom 404
    sitemap.ts robots.ts manifest.ts icon.png favicon.ico
  components/
    layout/                 Header, MobileNav, Footer
    brand/                  Logo, FullLogo, KhejriMark (use the SVGs in public/brand)
    sections/               HeroBanner, CTABanner, FaqSection, PageIntro, TestimonialsSection,
                            BrowseTours, TrekTeam, MakersSection (artisans + video)
    packages/               TourBrowser (listing + filters), ImageGallery, ItineraryAccordion…
    gallery/                GalleryGrid (albums + lightbox)
    cards/                  PackageCard, DestinationCard, ExperienceCard
    packages/               PackageFilters, ImageGallery, ItineraryAccordion, StickyEnquiryBar
    forms/                  PackageEnquiryForm, ContactForm, TripPlanner (multi-step), fields
    whatsapp/               WhatsAppButton, FloatingWhatsApp, page context
    analytics/              ConsentProvider, ConsentBanner, AnalyticsScripts, TrackView
    ui/                     Button, SectionHeading, Photo, Rail, Accordion, Breadcrumbs, States (loading/empty), DevNote
  config/
    site.ts                 Name, URL, guide languages, SEO keywords
    navigation.ts           Header and footer menus (generated from the categories)
    contact.ts              Contact + social details (from environment variables)
    legal.ts                Legal-page approval status
  data/                     ALL editable content
    collections.ts          Categories and sub-categories (the site structure)
    packages.ts             All 40 tours
    photos.ts               Every photo: source, alt text, credit, and per-place photo pools
    places.ts team.ts destinations.ts experiences.ts faqs.ts testimonials.ts countries.ts
  lib/
    validation/enquiry.ts   Zod schemas shared by client forms and the API
    server/                 sanitize, rate-limit, delivery (Resend + CRM webhook), email formatting
    whatsapp.ts analytics.ts seo.ts utils.ts
  types/travel.ts           Content types (CMS-ready shapes)
  fonts/                    Self-hosted Cormorant Garamond + Manrope (OFL)
public/brand/               Logo SVGs, icons, logo.png for structured data
public/images/khejri/       Khejri Journeys' own photos
public/video/               Block-printing workshop clip + poster
```

---

## Editing content

All content lives in `src/data/`. UI components never hold copy.

- **Packages**: edit `src/data/packages.ts`. Each package has its itinerary, inclusions, exclusions, FAQs, images and categories. Adding an object creates a new page at `/packages/<slug>` automatically, and it appears in filters, the sitemap and structured data. No prices are shown anywhere, by design.
- **Destinations**: `src/data/destinations.ts` (adding one creates `/destinations/<slug>`).
- **Guide languages**: `siteConfig.guideLanguages` in `src/config/site.ts` — used in inclusions, FAQs, journey facts and the trip planner text.
- **Trek team**: `src/data/team.ts`.
- **FAQs**: `faqs.ts` (Contact page); Golden Triangle and trek FAQs live in their page files.
- **Categories and menus**: `src/data/collections.ts` (menus are generated in `src/config/navigation.ts`).
- **Colours and typography**: the `@theme` block in `src/app/globals.css`.

### Photography

Every photo is listed in `src/data/photos.ts`, with alt text and a credit. Two sources, both watermark-free:

- **Khejri Journeys' own photos** in `public/images/khejri/` (Pushkar, City Palace, Jantar Mantar) and the workshop video in `public/video/`. These go through Next's image optimiser.
- **Wikimedia Commons** (Creative Commons licences: Taj Mahal, Rajasthan forts and palaces, Varanasi, Ranthambore, food, bazaars, Aravalli hills…), hotlinked from `upload.wikimedia.org` and credited by photographer on `/image-credits`. Keep that page live while these photos are used. To swap one, find a file on commons.wikimedia.org and change its `commons(...)` entry; the thumbnail URL pattern is explained in `photos.ts`.

Journey galleries are built automatically from `placePhotos` — the photos grouped by place — so adding a Jaipur photo there enriches every journey that visits Jaipur. To add your own photo: save it in `public/images/khejri/`, add a `khejri(...)` entry with its real width and height, and use its key. Social-share cards only use local photos (the default is `public/images/og/og-default.jpg`, made from the Pushkar photo and the logo).

**Team photos** for the Aravalli trek go in `public/images/team/` — see `src/data/team.ts`.

`next/image` handles responsive sizes, AVIF/WebP and lazy-loading for local files. Hero images are preloaded, and every image sits in a fixed-ratio box, so there is no layout shift.

### Moving to a headless CMS later

The `types/travel.ts` shapes match what Sanity, Strapi or Contentful would return. To migrate, replace the arrays and getter functions in `src/data/*.ts` (`getPackage`, `getPackagesForDestination` and so on) with async CMS queries wrapped in `"use cache"`. Page components already call these helpers and need no other changes. For remote images, add the CMS host to `images.remotePatterns` in `next.config.ts`.

### Multilingual readiness

All copy is centralised in `src/data` and `src/config`, and routes have no hard-coded language assumptions. `siteConfig.languages` is the single place to declare languages. When translations are needed, add an `app/[lang]/` segment with `generateStaticParams` over those languages and localise the data files. Nothing is translated yet.

---

## Enquiries (backend)

`POST /api/enquiry` accepts three enquiry types (`package`, `trip-planner`, `contact`) validated by the same Zod schemas the forms use.

- **Validation**: server-side Zod; international phone numbers in `+<country code>` format; India-only numbers are not required.
- **Sanitisation**: Unicode normalisation; control, zero-width and bidirectional characters removed; HTML-escaped in emails.
- **Spam prevention**: hidden honeypot field plus minimum completion time (2.5 s). No CAPTCHA friction for real travellers.
- **Rate limiting**: 5 enquiries per IP per 10 minutes, held in memory per server instance. For a global limit on Vercel, swap `checkRateLimit` in `src/lib/server/rate-limit.ts` for Upstash Redis (`@upstash/ratelimit`); the call site stays the same.
- **Delivery**: email through Resend's REST API and/or a CRM webhook. A success message is shown **only** when at least one channel confirms delivery. Each enquiry gets a reference such as `KJ-1A2B3C4D`.
- **CRM integration point**: `CRM_WEBHOOK_URL` receives `{ source, reference, receivedAt, enquiry }`, which works with HubSpot, Zoho, Make, Zapier, n8n and similar. To add a native integration, extend `deliverEnquiry()` in `src/lib/server/delivery.ts`.
- **Secrets** (`RESEND_API_KEY`, `CRM_WEBHOOK_SECRET`) are server-only and never sent to the browser.

## WhatsApp

- The number is set in one place, `NEXT_PUBLIC_WHATSAPP_NUMBER`, and read through `src/config/contact.ts`.
- Links use the official `https://wa.me/<number>?text=<encoded message>` format and open in a new tab.
- Messages depend on context (`src/lib/whatsapp.ts`): package, destination, experience, service or general. The floating button picks up the current page's context; on package pages it sends, for example, *"Hello Khejri Journeys, I am interested in the Royal Rajasthan Journey package…"*.
- There are no automatic pop-ups.

## Analytics and consent

- GA4, GTM and Meta Pixel are optional. Set the IDs in the environment; malformed or placeholder IDs are ignored.
- **Nothing loads before consent.** The consent banner only appears once at least one tracking ID is configured. Visitors can choose accept all, essential only, or customise, and can reopen their choice from "Cookie settings" in the footer.
- Google Consent Mode v2 signals are sent alongside GA4.
- Tracked events (in `src/lib/analytics.ts`): `whatsapp_click`, `package_view`, `request_quote_click`, `enquiry_form_started`, `enquiry_form_submitted`, `plan_trip_started`, `phone_click`, `email_click`. Meta receives the standard `Lead`, `Contact` and `ViewContent` events where they apply.
- The Google Map on the contact page is click-to-load.

## SEO

- Every page has a unique title, description, canonical URL, Open Graph and Twitter card. Package and destination pages generate theirs from data.
- `sitemap.xml` (including images) and `robots.txt` are generated; preview deployments are noindexed.
- Titles and descriptions target the searches that matter for this business: "Golden Triangle tour", "Delhi Agra Jaipur tour", "Taj Mahal day tour from Delhi", "Jaipur tuk-tuk tour", "Aravalli trek Jaipur", and multilingual guides.
- Structured data: `TravelAgency` + `Organization` (with the confirmed email, logo and `knowsLanguage`; phone, address and social profiles appear only once configured), `WebSite`, `BreadcrumbList`, `TouristTrip` for every journey, `ItemList` on the Golden Triangle and day-tour pages, and `FAQPage`.
- After launch: add the site to Google Search Console, submit `/sitemap.xml`, and create a Google Business Profile for the Jaipur office.
- Semantic landmarks, one `h1` per page, ordered headings, and breadcrumbs.

## Accessibility and performance

- Skip link; keyboard-operable navigation, dropdowns, mobile menu (with focus trap and Escape), accordions (WAI-ARIA pattern), gallery lightbox (native `<dialog>`) and multi-step form (focus moves to each step heading).
- Visible focus rings, labelled form controls, `aria-invalid` and `aria-describedby` on errors, and live regions for status.
- `prefers-reduced-motion` is respected by Framer Motion and all CSS animations.
- Fonts are self-hosted with `next/font/local` (no third-party request, swap display). Only the Framer Motion `domAnimation` feature set is loaded.

### Measured results (previous version, local production build, Lighthouse 13, simulated throttling)

These were measured on an earlier version. The current version hotlinks stock photos, which the test machine can't reach, so re-test with PageSpeed Insights after deployment.

| Page | Mobile perf. | Desktop perf. | Accessibility | Best practices | SEO | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 95 | 100 | 100 | 100 | 100 | 0 |
| `/packages/royal-rajasthan-journey` | 90 | 100 | 100 | 100 | 100 | 0 |
| `/destinations/jaipur` | 96 | — | 100 | 100 | 100 | 0 |
| `/contact` | 97 | — | 100 | 100 | 100 | 0 |
| `/plan-your-trip` | 97 | 100 | 100 | 100 | 100 | 0 |

These were measured on `localhost` with placeholder images. Real photography and a CDN will change the numbers, so re-test after launch with PageSpeed Insights. The package page's mobile score is mostly limited by form JavaScript (React Hook Form + Zod); lazy-loading the enquiry card would be the next optimisation if needed.

## Testing performed

- `npm run lint`, `npm run typecheck` and `npm run build` pass with no warnings.
- Link crawl of every internal link: no broken links, no links to the hidden destination pages.
- Link crawl reaches all 51 pages; no internal link points at a redirect; every in-page anchor used by the menus exists.
- Screenshots at 390 px, 834 px and 1440 px across the key pages (stock photos replaced by a stand-in image, as the test machine can't reach the CDNs): no horizontal overflow and no console errors.
- End-to-end browser tests with Playwright: multi-step planner (validation, date order, international phone format, prefill, guide language, review, delivered confirmation), package enquiry, URL-driven filters, empty state, and mobile navigation.
- API tests: valid enquiry delivered to a mock CRM webhook, invalid fields (422), honeypot and too-fast submissions (400), rate limit (429), and development mode (logged, not delivered).
#   k h e j r i - p r o d u c t i o n - f i n a l  
 