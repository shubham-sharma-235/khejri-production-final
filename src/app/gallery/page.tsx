import Link from "next/link";
import { PageIntro } from "@/components/sections/PageIntro";
import { GalleryGrid, type GalleryItem } from "@/components/gallery/GalleryGrid";
import { galleryAlbums, img } from "@/data/photos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery — Photos from Our Tours in India",
  description: "Photos from Khejri Journeys tours and the places we travel: the Golden Triangle, Rajasthan, the Aravalli hills, food and crafts.",
  path: "/gallery",
  image: img("pushkarFair"),
});

export default function GalleryPage() {
  const albums = galleryAlbums.map((a) => ({
    slug: a.slug,
    name: a.name,
    items: a.items.map((it): GalleryItem => (typeof it === "string" ? { kind: "photo", image: img(it) } : { kind: "video", src: it.video, label: it.label })),
  }));
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Gallery", href: "/gallery" }]}
        eyebrow="Gallery"
        title={
          <>
            Moments from <span className="italic">the road</span>
          </>
        }
        intro="Photos from our travellers' journeys, and the places we love to show them."
      />
      <section className="border-t border-line py-14 pb-24 lg:py-20 lg:pb-32" aria-label="Photos and videos">
        <div className="container-site">
          <GalleryGrid albums={albums} />
          <p className="mt-12 text-[0.8125rem] text-stone">
            Photos in &ldquo;Our journeys&rdquo; were taken on Khejri Journeys tours. The other images are Creative Commons photography —
            see <Link href="/image-credits" className="underline underline-offset-4">image credits</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
