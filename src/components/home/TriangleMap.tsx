import { Photo } from "@/components/ui/Photo";
import { img, type PhotoKey } from "@/data/photos";

/*
 * Illustrated route map of the Golden Triangle. City positions follow real
 * geography (Delhi north, Agra south-east, Jaipur south-west). Distances and
 * drive times are typical road figures — traffic and season vary.
 */
const cities: { name: string; note: string; x: number; y: number; photo: PhotoKey; label: "right" | "below" }[] = [
  { name: "Delhi", note: "The Mughal capital", x: 212, y: 70, photo: "isaKhanTomb", label: "right" },
  { name: "Agra", note: "The Taj Mahal", x: 345, y: 255, photo: "tajBlueSky", label: "below" },
  { name: "Jaipur", note: "Our Pink City", x: 95, y: 270, photo: "hawaMahal", label: "below" },
];

const legs = [
  { route: "Delhi → Agra", label: "≈ 230 km · 3½–4 h", lx: 345, ly: 150 },
  { route: "Agra → Jaipur", label: "≈ 240 km · 4½–5 h", lx: 220, ly: 238 },
  { route: "Jaipur → Delhi", label: "≈ 280 km · 5–6 h", lx: 98, ly: 160 },
];

const W = 460;
const H = 420;

export function TriangleMap() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-labelledby="gt-map-title">
          <title id="gt-map-title">Map of the Golden Triangle: Delhi, Agra and Jaipur, with typical drive times between them</title>
          {/* soft land shape */}
          <path d="M30 130 C 110 20, 330 0, 425 120 S 455 380, 330 400 S 20 410, 18 270 Z" className="fill-sand/55" />
          {/* route */}
          <polygon
            points={cities.map((c) => `${c.x},${c.y}`).join(" ")}
            className="fill-olive/8 stroke-olive"
            strokeWidth="1.6"
            strokeDasharray="6 7"
            strokeLinejoin="round"
          />
          {legs.map((l) => (
            <g key={l.label} className="hidden sm:inline">
              <rect x={l.lx - 62} y={l.ly - 13} width="124" height="26" rx="13" className="fill-ivory stroke-line" />
              <text x={l.lx} y={l.ly + 4.5} textAnchor="middle" className="fill-charcoal text-[11px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>
                {l.label}
              </text>
            </g>
          ))}
          {cities.map((c) => (
            <g key={c.name}>
              <circle cx={c.x} cy={c.y} r="16" className="fill-terracotta/15" />
              <circle cx={c.x} cy={c.y} r="6.5" className="fill-terracotta stroke-ivory" strokeWidth="2.5" />
            </g>
          ))}
        </svg>

        {/* City photos + labels (HTML, positioned on the map) */}
        {cities.map((c) => (
          <div
            key={c.name}
            className={c.label === "right" ? "absolute flex items-center gap-3" : "absolute flex flex-col items-center gap-2 text-center"}
            style={
              c.label === "right"
                ? { top: `${(c.y / H) * 100}%`, left: `${((c.x + 22) / W) * 100}%`, transform: "translateY(-50%)" }
                : { top: `${((c.y + 22) / H) * 100}%`, left: `${(c.x / W) * 100}%`, transform: "translateX(-50%)" }
            }
          >
            <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-ivory shadow-soft sm:h-16 sm:w-16">
              <Photo image={img(c.photo)} sizes="64px" className="object-cover" />
            </span>
            <span>
              <span className="block font-display text-[1.5rem] leading-none text-forest">{c.name}</span>
              <span className="mt-1 block text-[0.75rem] whitespace-nowrap text-stone">{c.note}</span>
            </span>
          </div>
        ))}
      </div>
      {/* On small screens the drive times are listed instead of drawn on the map */}
      <ul className="mt-6 divide-y divide-line border-y border-line text-[0.875rem] sm:hidden">
        {legs.map((l) => (
          <li key={l.route} className="flex justify-between py-2.5">
            <span className="font-semibold text-forest">{l.route}</span>
            <span className="text-stone">{l.label}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-center text-[0.75rem] text-stone">Typical road distances and drive times — trains and flights can shorten longer legs.</figcaption>
    </figure>
  );
}
