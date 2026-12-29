import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

/*
 * Geographical Indication (GI) facts — checked against the GI Registry of India.
 * Jaipur gemstones do NOT hold a GI tag, so the copy only describes Jaipur
 * as a gem-cutting centre. Update this list if new registrations are granted.
 */
const crafts = [
  { name: "Blue Pottery of Jaipur", note: "GI-registered", where: "Jaipur" },
  { name: "Sanganeri hand block printing", note: "GI-registered", where: "Sanganer, Jaipur" },
  { name: "Bagru hand block printing", note: "GI-registered", where: "Bagru, near Jaipur" },
  { name: "Gem cutting and polishing", note: "A centuries-old Jaipur trade", where: "Jaipur's old city" },
  { name: "Marble inlay", note: "The craft of the Taj Mahal", where: "Agra" },
  { name: "Banarasi silk weaving", note: "GI-registered", where: "Varanasi" },
];

export function MakersSection({ headingId = "makers-heading" }: { headingId?: string }) {
  return (
    <section className="py-28 lg:py-40" aria-labelledby={headingId}>
      <div className="container-site grid items-center gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <AmbientVideo
            src="/video/block-printing-workshop.mp4"
            poster="/video/block-printing-workshop-poster.jpg"
            label="Khejri Journeys travellers trying hand block printing with an artisan in a courtyard workshop"
            className="mx-auto aspect-[9/16] max-h-[44rem] w-full max-w-sm lg:max-w-none"
          />
          <p className="meta mt-4 text-stone">Our travellers at a block-printing workshop</p>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">Meet the makers</p>
          <h2 id={headingId} className="display-md mt-6 text-forest">
            Time with the artisans, <span className="italic text-olive">wherever the road leads.</span>
          </h2>
          <div className="mt-8 space-y-4 text-[1rem] leading-relaxed text-stone">
            <p>
              Jaipur&rsquo;s crafts are protected by Geographical Indication (GI) tags — the Government of India&rsquo;s recognition that a craft belongs
              to its place — and the city remains one of the world&rsquo;s great centres for cutting coloured gemstones.
            </p>
            <p>
              Meeting the makers isn&rsquo;t limited to Jaipur. Across the Golden Triangle and on every route we plan, we arrange time with
              artisans in their own workshops — to watch, to try your hand and to buy directly from the people who make things.
            </p>
          </div>
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {crafts.map((c) => (
              <li key={c.name} className="border-t border-line py-4">
                <p className="font-display text-[1.35rem] leading-tight text-forest">{c.name}</p>
                <p className="mt-1 text-[0.8125rem] text-stone">
                  {c.where} <span className="mx-1 text-line">/</span> <span className="text-olive">{c.note}</span>
                </p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/tours/jaipur-heritage-walk-and-artisans" variant="text" className="mt-8" arrow>
            Jaipur heritage walk and artisans
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
