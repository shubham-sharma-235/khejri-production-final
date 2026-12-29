import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { KhejriMark } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/photos";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DevNote } from "@/components/ui/DevNote";
import { MakersSection } from "@/components/sections/MakersSection";
import { TrekTeam } from "@/components/sections/TrekTeam";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Our Story — A Jaipur-Based Travel Agency",
  description:
    "Khejri Journeys is a Jaipur-based travel agency planning private, personalised journeys through Rajasthan and India with a local perspective.",
  path: "/about",
  image: img("pushkarFair"),
});

/*
 * PLACEHOLDER CONTENT: the "How it began" and "The people" sections are
 * temporary copy written without any specific facts. Replace them with the
 * real story, names and photos. Do not add founding years, customer numbers
 * or awards unless they are verified.
 */

const people = [
  { role: "Founder", text: "Started Khejri Journeys to share the Rajasthan they grew up in — the forts, the food and the people behind the crafts." },
  { role: "Travel planners", text: "Shape every itinerary around you, from the first WhatsApp message to the day you fly home." },
  { role: "Guides", text: `Local, licensed guides who speak ${siteConfig.guideLanguages.join(", ")} — storytellers as much as experts.` },
  { role: "Drivers", text: "Experienced, careful and patient on India's roads, and often the travellers' favourite part of the trip." },
];

const steps = [
  ["Listen", "Tell us your dates, interests, travel style — and anything you'd rather avoid."],
  ["Design", "We suggest a route, hotels and experiences, with a clear personalised quotation."],
  ["Refine", "We adjust it together until it feels right. No obligation until you confirm."],
  ["Travel", "Your driver and guides take care of the details. We stay close throughout."],
];

export default function AboutPage() {
  const story = img("cityPalaceTravellers");
  const approach = img("jantarMantarGuide");
  return (
    <>
      <HeroBanner
        image={img("pushkarFair")}
        top={<Breadcrumbs items={[{ name: "Our Story", href: "/about" }]} tone="light" />}
        eyebrow="Our story"
        title={
          <>
            Rooted in Rajasthan.
            <br />
            <span className="italic">Inspired by India.</span>
          </>
        }
      />

      <section className="py-28 lg:py-40" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KhejriMark className="w-28" />
            <h2 id="story-heading" className="display-md mt-8 text-forest">
              Named after a tree that <span className="italic">holds the desert together.</span>
            </h2>
            <div className="mt-8 space-y-4 text-[1rem] leading-relaxed text-stone">
              <p>
                The khejri is Rajasthan&rsquo;s state tree. It grows where little else will — its deep roots hold the soil, and its canopy
                gives shade to travellers, animals and villages alike.
              </p>
              <p>
                That is how we want to work: deeply rooted in Rajasthan, generous with what we know, and quietly dependable for everyone who
                travels with us. From our home in Jaipur, we plan private journeys across Rajasthan and India.
              </p>
            </div>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-6 lg:col-start-7">
            <Photo image={story} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-24 lg:py-32" aria-labelledby="began-heading">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">How it began</p>
            <h2 id="began-heading" className="display-md mt-6 text-forest">
              A love of home, <span className="italic">shared with guests.</span>
            </h2>
          </div>
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-stone lg:col-span-7 lg:col-start-6">
            <DevNote>Placeholder copy — replace with the real story of how Khejri Journeys started.</DevNote>
            <p>
              Khejri Journeys began with a simple idea: that the best way to see India is with people who call it home. Growing up in Jaipur, we
              watched travellers rush between monuments and miss the things we love most — a conversation over chai, an artisan at work, a quiet
              morning on the hills.
            </p>
            <p>
              So we set out to plan journeys differently. Private, unhurried and personal, with guides who speak our guests&rsquo; languages and
              a team that stays close from the first message to the last goodbye.
            </p>
            <p>
              Today we plan Golden Triangle tours, journeys across Rajasthan, day tours and treks in the Aravalli hills — each one shaped
              around the people travelling.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand/40 py-28 lg:py-36" aria-labelledby="approach-heading">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">How we work</p>
            <h2 id="approach-heading" className="display-md mt-6 text-forest">
              Four steps to a journey that is yours
            </h2>
            <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden bg-sand lg:block">
              <Photo image={approach} sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-line py-9 last:border-b">
                <span className="font-display text-[2.5rem] leading-none text-olive italic">{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.9rem] leading-none text-forest">{t}</h3>
                  <p className="mt-3 max-w-md text-stone">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-28 lg:py-36" aria-labelledby="people-heading">
        <div className="container-site">
          <SectionHeading id="people-heading" eyebrow="The people" title="Who you'll travel with" intro="A small Jaipur team, with guides and drivers we know and trust." />
          <DevNote className="mt-6">Placeholder — add names and photos for the office team.</DevNote>
          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((p) => (
              <li key={p.role} className="border-t border-line pt-6">
                <h3 className="font-display text-[1.6rem] leading-tight text-forest">{p.role}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-stone">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TrekTeam title="Our trek team" className="border-t border-line bg-sand/40" />

      <MakersSection />

      <CTABanner
        eyebrow="Begin"
        title={
          <>
            Let&rsquo;s plan something <span className="italic">meaningful.</span>
          </>
        }
        text="Tell us a little about the journey you're imagining."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg" arrow>
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" fallback="hide" />
          </>
        }
      />
    </>
  );
}
