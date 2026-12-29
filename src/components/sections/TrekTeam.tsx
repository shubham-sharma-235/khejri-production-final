import { Photo } from "@/components/ui/Photo";
import { DevNote } from "@/components/ui/DevNote";
import { trekRoles, trekTeam } from "@/data/team";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

/** The Aravalli trek team and what each role does. Used on trek pages and Our Story. */
export function TrekTeam({ id = "trek-team", className, title = "Your trek team" }: { id?: string; className?: string; title?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-24 lg:py-32", className)} aria-labelledby={`${id}-heading`}>
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">On every trek</p>
            <h2 id={`${id}-heading`} className="display-md mt-6 text-forest">
              {title}
            </h2>
            <p className="mt-5 text-stone">Each trek has a full team with different jobs — so you can simply enjoy the walk.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {trekRoles.map((r) => (
              <div key={r.title} className="border-t border-line pt-5">
                <dt className="font-display text-[1.5rem] leading-tight text-forest">{r.title}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-stone">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <DevNote className="mt-12">Team photos and the roles of Lokendra, Ravindra and Om are still to come — see src/data/team.ts.</DevNote>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {trekTeam.map((m) => (
            <li key={m.name}>
              <div className="relative aspect-square overflow-hidden bg-sand">
                {m.photo ? (
                  <Photo image={{ src: m.photo, alt: `Portrait of ${m.name}`, width: 800, height: 800 }} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-display text-[3rem] text-olive/70" aria-hidden="true">
                    {initials(m.name)}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-[1.4rem] leading-tight text-forest">{m.name}</h3>
              <p className="meta mt-1.5 text-olive">{m.role || "Trek team"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
