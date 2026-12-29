import { MessageCircleHeart, ShieldCheck, Sparkles } from "lucide-react";
import { PageIntro } from "@/components/sections/PageIntro";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { googleReviewUrl, verifiedTestimonials } from "@/data/testimonials";
import { packages } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";
import { img } from "@/data/photos";

export const metadata = buildMetadata({
  title: "Reviews — What Our Travellers Say",
  description: "Genuine reviews from Khejri Journeys travellers, published with their permission. Travelled with us? Share your review.",
  path: "/reviews",
  image: img("pushkarFair"),
});

const promises = [
  { icon: ShieldCheck, title: "Only real travellers", text: "Every review comes from someone who travelled with us." },
  { icon: MessageCircleHeart, title: "Their words, unedited", text: "We fix nothing but typos — and never the meaning." },
  { icon: Sparkles, title: "With permission", text: "Names and countries appear only as the traveller agreed." },
];

export default function ReviewsPage() {
  const reviews = verifiedTestimonials();
  const google = googleReviewUrl();
  const tours = [...new Set(packages.map((p) => p.name))].sort((a, b) => a.localeCompare(b));

  return (
    <>
      <PageIntro
        crumbs={[{ name: "Reviews", href: "/reviews" }]}
        eyebrow="Reviews"
        title={
          <>
            What our travellers <span className="italic">say</span>
          </>
        }
        intro="Honest words from the people who have travelled with us, published with their permission."
      />

      <section className="border-t border-line py-14 lg:py-20" aria-label="How we publish reviews">
        <ul className="container-site grid gap-8 sm:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-olive" strokeWidth={1.3} aria-hidden="true" />
              <div>
                <p className="font-semibold text-charcoal">{title}</p>
                <p className="mt-1 text-[0.9375rem] text-stone">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sage/60 py-16 lg:py-24" aria-labelledby="reviews-list-heading">
        <div className="container-site">
          <h2 id="reviews-list-heading" className="sr-only">
            Traveller reviews
          </h2>
          {reviews.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.id}>
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-2xl bg-ivory p-10 text-center sm:p-14">
              <p className="font-display text-[1.9rem] leading-tight text-forest sm:text-[2.2rem]">Our first reviews are on their way.</p>
              <p className="mx-auto mt-5 max-w-md text-stone">
                Khejri Journeys is new, and we won&rsquo;t fill this page with borrowed praise. As travellers share their stories, you&rsquo;ll read them here.
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="write" className="scroll-mt-28 py-20 pb-24 lg:py-28 lg:pb-32" aria-labelledby="write-heading">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Travelled with us?</p>
            <h2 id="write-heading" className="display-md mt-6 text-forest">
              Share your <span className="italic">review</span>
            </h2>
            <p className="mt-5 max-w-sm text-stone">
              Your words help the next traveller decide. The form opens WhatsApp with your review written out; we&rsquo;ll add it to this page once we&rsquo;ve
              read it.
            </p>
            {google && (
              <p className="mt-6 text-[0.9375rem] text-stone">
                Prefer Google?{" "}
                <a href={google} target="_blank" rel="noopener noreferrer" className="font-semibold text-olive underline underline-offset-4">
                  Leave a Google review
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </p>
            )}
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ReviewForm tours={tours} />
          </div>
        </div>
      </section>
    </>
  );
}
