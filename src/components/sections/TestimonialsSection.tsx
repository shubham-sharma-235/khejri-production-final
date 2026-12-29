import Link from "next/link";
import { PenLine } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink, Arrow } from "@/components/ui/Button";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { googleReviewUrl, verifiedTestimonials } from "@/data/testimonials";

/**
 * Homepage reviews. Shows up to three VERIFIED reviews from
 * src/data/testimonials.ts. Until the first one is added, it invites
 * past travellers to share theirs — nothing here is ever invented.
 */
export function TestimonialsSection() {
  const reviews = verifiedTestimonials();
  const google = googleReviewUrl();

  return (
    <section className="bg-sage/60 py-24 lg:py-32" aria-labelledby="reviews-heading">
      <div className="container-site">
        <SectionHeading
          id="reviews-heading"
          eyebrow="Reviews"
          title={
            <>
              In our travellers&rsquo; <span className="italic">own words</span>
            </>
          }
          action={
            reviews.length > 0 ? (
              <Link href="/reviews" className="group inline-flex items-center gap-3 text-[0.9375rem] font-semibold text-forest">
                Read all {reviews.length} review{reviews.length === 1 ? "" : "s"} <Arrow />
              </Link>
            ) : undefined
          }
        />

        {reviews.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <li key={r.id}>
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-14 grid gap-px bg-forest/10 md:grid-cols-12">
            <div className="bg-ivory p-8 sm:p-12 md:col-span-7">
              <p className="font-display text-[1.9rem] leading-tight text-forest sm:text-[2.3rem]">
                Every review here will be real — written by the people who travelled with us.
              </p>
              <p className="mt-6 max-w-lg text-stone">
                We&rsquo;re a young company and would rather show you nothing than borrowed praise. As our travellers share their stories, they&rsquo;ll
                appear here, unedited and with their permission.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-8 bg-forest p-8 text-ivory sm:p-12 md:col-span-5">
              <div>
                <PenLine className="h-7 w-7 text-sage" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="mt-6 font-display text-[1.7rem] leading-tight">Travelled with us?</h3>
                <p className="mt-3 text-ivory/80">Tell other travellers how it went. It takes two minutes.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/reviews#write" variant="light">
                  Write a review
                </ButtonLink>
                {google && (
                  <a href={google} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-2 text-[0.9375rem] font-semibold text-sage underline-offset-4 hover:underline">
                    Review us on Google
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
