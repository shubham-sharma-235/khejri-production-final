import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Read-only star rating. */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" strokeWidth={1.4} className={cn("h-4 w-4", n <= rating ? "fill-olive text-olive" : "text-olive/30")} />
      ))}
    </span>
  );
}
