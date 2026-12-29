import { PageIntro } from "@/components/sections/PageIntro";
import { photoCredits } from "@/data/photos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Image Credits",
  description: "Credits and licences for the photographs used on the Khejri Journeys website.",
  path: "/image-credits",
});

export default function ImageCreditsPage() {
  const credits = photoCredits();
  const commons = credits.filter((c) => c.credit?.includes("Wikimedia"));
  const stock = credits.filter((c) => !c.credit?.includes("Wikimedia"));

  return (
    <>
      <PageIntro
        crumbs={[{ name: "Image credits", href: "/image-credits" }]}
        title="Image credits"
        intro="Photographs marked Khejri Journeys are our own. Others are used under the licences below — thank you to the photographers."
      />
      <div className="container-site pb-24 lg:pb-32">
        <article className="prose-kj">
          <h2>Wikimedia Commons</h2>
          <p>Used under Creative Commons licences. Follow each link for the photographer, the exact licence and the original file.</p>
          <ul>
            {commons.map((c) => (
              <li key={c.src}>
                {c.alt} —{" "}
                <a href={c.creditUrl} target="_blank" rel="noopener noreferrer">
                  {c.credit}
                </a>
              </li>
            ))}
          </ul>
          {stock.length > 0 && (
            <>
              <h2>Other sources</h2>
              <ul>
                {stock.map((c) => (
                  <li key={c.src}>
                    {c.alt} — {c.creditUrl ? (
                      <a href={c.creditUrl} target="_blank" rel="noopener noreferrer">
                        {c.credit}
                      </a>
                    ) : (
                      c.credit
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </div>
    </>
  );
}
