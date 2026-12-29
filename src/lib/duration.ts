import type { DurationBand, TravelPackage } from "@/types/travel";

/** Duration helpers — kept separate from the tour data so client components stay light. */

export const durationBands: Record<DurationBand, { label: string; min: number; max: number }> = {
  day: { label: "1 day", min: 0, max: 1 },
  short: { label: "2–5 days", min: 2, max: 5 },
  medium: { label: "6–8 days", min: 6, max: 8 },
  long: { label: "9+ days", min: 9, max: 99 },
};

export function durationLabel(pkg: Pick<TravelPackage, "days" | "nights" | "durationText">): string {
  if (pkg.durationText) return pkg.durationText.split(/[(—]/)[0].trim();
  return `${pkg.days} Days / ${pkg.nights} Nights`;
}

export function durationBandOf(days: number): DurationBand {
  if (days <= durationBands.day.max) return "day";
  if (days <= durationBands.short.max) return "short";
  if (days <= durationBands.medium.max) return "medium";
  return "long";
}
