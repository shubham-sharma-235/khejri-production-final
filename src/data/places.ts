/** Places our journeys visit — used for the journey filters and the trip planner. */
export const places: { slug: string; name: string }[] = [
  { slug: "delhi", name: "Delhi" },
  { slug: "agra", name: "Agra" },
  { slug: "jaipur", name: "Jaipur" },
  { slug: "udaipur", name: "Udaipur" },
  { slug: "jodhpur", name: "Jodhpur" },
  { slug: "jaisalmer", name: "Jaisalmer" },
  { slug: "pushkar", name: "Pushkar" },
  { slug: "ranthambore", name: "Ranthambore" },
  { slug: "bharatpur", name: "Bharatpur" },
  { slug: "varanasi", name: "Varanasi" },
  { slug: "amritsar", name: "Amritsar" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "aravalli", name: "Aravalli hills" },
];

export const placeName = (slug: string) => places.find((p) => p.slug === slug)?.name ?? slug;
