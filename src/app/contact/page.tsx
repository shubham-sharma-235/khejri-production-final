import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";
import { PageIntro } from "@/components/sections/PageIntro";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappUrl } from "@/lib/whatsapp";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { DevNote } from "@/components/ui/DevNote";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contactConfig, telHref } from "@/config/contact";
import { faqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Message Khejri Journeys in Jaipur on WhatsApp at +91 95214 29427, by email, or with our quick enquiry form. International travellers welcome.",
  path: "/contact",
});

export default function ContactPage() {
  const c = contactConfig;
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s start a <span className="italic">conversation.</span>
          </>
        }
        intro="Whether you have a detailed plan or just a feeling, we'd love to hear from you. WhatsApp is usually the quickest way to reach us."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton variant="primary" size="lg" label="Chat on WhatsApp" />
        </div>
      </PageIntro>

      <section className="pb-24 lg:pb-32" aria-label="Contact details and form">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <h2 className="text-[0.8125rem] font-semibold text-olive">Office</h2>
                  <address className="mt-1 not-italic text-charcoal">
                    {c.streetAddress && (
                      <>
                        {c.streetAddress}
                        <br />
                      </>
                    )}
                    Jaipur, Rajasthan{c.postalCode ? ` ${c.postalCode}` : ""}, India
                  </address>
                  {!c.streetAddress && <DevNote className="mt-2">Street address not configured (NEXT_PUBLIC_STREET_ADDRESS).</DevNote>}
                </div>
              </li>
              <li className="flex gap-4">
                <WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-olive" />
                <div>
                  <h2 className="text-[0.8125rem] font-semibold text-olive">WhatsApp</h2>
                  <a href={whatsappUrl() ?? "#"} target="_blank" rel="noopener noreferrer" className="mt-1 block text-charcoal hover:text-olive">
                    {c.whatsappDisplay}
                    <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                  </a>
                  <p className="mt-1 text-[0.8125rem] text-stone">All our enquiries are answered here.</p>
                  {c.phone && (
                    <TrackedContactLink kind="phone" href={telHref(c.phone)} className="mt-3 block text-charcoal hover:text-olive">
                      Phone: {c.phone}
                    </TrackedContactLink>
                  )}
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <h2 className="text-[0.8125rem] font-semibold text-olive">Email</h2>
                  {c.email ? (
                    <TrackedContactLink kind="email" href={`mailto:${c.email}`} className="mt-1 block break-all text-charcoal hover:text-olive">
                      {c.email}
                    </TrackedContactLink>
                  ) : (
                    <>
                      <p className="mt-1 text-stone">Use the enquiry form and we&rsquo;ll reply by email.</p>
                      <DevNote className="mt-2">Email not configured (NEXT_PUBLIC_CONTACT_EMAIL).</DevNote>
                    </>
                  )}
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <h2 className="text-[0.8125rem] font-semibold text-olive">Business hours</h2>
                  {c.businessHours ? (
                    <p className="mt-1 text-charcoal">{c.businessHours}</p>
                  ) : (
                    <>
                      <p className="mt-1 text-stone">Message us any time — we reply as soon as we can.</p>
                      <DevNote className="mt-2">Exact hours not configured (NEXT_PUBLIC_BUSINESS_HOURS).</DevNote>
                    </>
                  )}
                </div>
              </li>
            </ul>
            <MapEmbed />
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border border-line bg-white p-7 sm:p-12">
              <h2 className="display-md text-forest">Send us a message</h2>
              <p className="mt-2 text-stone">
                Planning a full trip? The <Link href="/plan-your-trip" className="text-olive underline underline-offset-2">Plan Your Trip</Link> form helps us
                prepare a more detailed proposal.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} className="bg-sand/40" title="Before you write" structuredData />
    </>
  );
}
