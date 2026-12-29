import Link from "next/link";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/types/travel";
import { Stars } from "./Stars";

/** One genuine traveller review. */
export function ReviewCard({ review }: { review: Testimonial }) {
  const meta = [review.travelled, review.source].filter(Boolean).join(" · ");
  return (
    <figure className="flex h-full flex-col bg-ivory p-8 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <Quote className="h-6 w-6 text-olive" strokeWidth={1.4} aria-hidden="true" />
        {review.rating && <Stars rating={review.rating} />}
      </div>
      <blockquote className="mt-6 flex-1 font-display text-[1.4rem] leading-snug text-forest">&ldquo;{review.quote}&rdquo;</blockquote>
      <figcaption className="mt-8 border-t border-line pt-5">
        <p className="text-[0.9375rem] font-semibold text-charcoal">
          {review.name}
          {review.country && <span className="font-normal text-stone"> · {review.country}</span>}
        </p>
        {review.journey &&
          (review.tourSlug ? (
            <Link href={`/tours/${review.tourSlug}`} className="mt-1 inline-block text-[0.8125rem] text-olive underline-offset-4 hover:underline">
              {review.journey}
            </Link>
          ) : (
            <p className="mt-1 text-[0.8125rem] text-stone">{review.journey}</p>
          ))}
        {meta && <p className="mt-1 text-[0.75rem] uppercase tracking-[0.14em] text-stone/80">{meta}</p>}
      </figcaption>
    </figure>
  );
}
