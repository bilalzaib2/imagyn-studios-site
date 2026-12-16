import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { ContactForm } from "@/components/modules/ContactForm";
import { Faq } from "@/components/contact/Faq";
import { Studios } from "@/components/contact/Studios";
import { getSiteContent } from "@/lib/cms";
import { siteUrl } from "@/lib/site-config";
import { contactEmail, contactPhone, faqs } from "@/lib/studio-info";

export async function generateMetadata(): Promise<Metadata> {
  const { contact } = await getSiteContent();
  return pageMetadata(contact.seo.title, contact.seo.description, "/contact");
}

/**
 * Only the Faisalabad studio is a physical place a client can visit, so only
 * it is described as a LocalBusiness. San Diego is listed as a virtual
 * office address of the organisation. No hours, ratings or geo coordinates
 * are given: none have been supplied.
 */
const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/contact#faisalabad-studio`,
      name: "Imagyn Studios",
      description: "Physical studio of Imagyn Studios in Faisalabad, Pakistan.",
      url: `${siteUrl}/contact`,
      email: contactEmail,
      telephone: contactPhone.display,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Five Star Building, Ground Floor, Near Chase Up",
        addressLocality: "Faisalabad",
        postalCode: "38000",
        addressCountry: "PK",
      },
      parentOrganization: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Place",
      "@id": `${siteUrl}/contact#san-diego-virtual-office`,
      name: "Imagyn Studios virtual office, San Diego",
      description: "Virtual office address. Not a staffed studio.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "7920 Avenida Navidad",
        addressLocality: "San Diego",
        addressRegion: "CA",
        postalCode: "92122",
        addressCountry: "US",
      },
    },
  ],
};

const detailLink =
  "tap text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)] text-white underline decoration-transparent underline-offset-[6px] transition-[text-decoration-color] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:decoration-[var(--color-text-faint)]";

export default async function ContactPage() {
  const { contact, studio } = await getSiteContent();
  return (
    <div className="bg-[var(--color-bg)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />

      <section aria-labelledby="contact-heading" className="pb-[var(--space-section)] pt-32 sm:pt-40">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
            <div className="flex flex-col">
              <h1
                id="contact-heading"
                className="animate-rise text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]"
              >
                {contact.heading}
              </h1>
              <p
                className="animate-rise mt-6 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]"
                style={{ "--delay": "var(--stagger)" } as CSSProperties}
              >
                {contact.intro}
              </p>

              <dl className="mt-12 grid gap-8 border-t border-[var(--color-line)] pt-10 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <dt className="label mb-2">Have questions?</dt>
                  <dd>
                    <a href={contactPhone.href} className={detailLink}>
                      {contactPhone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label mb-2">Let&rsquo;s talk</dt>
                  <dd>
                    <a href={`mailto:${contactEmail}`} className={detailLink}>
                      {contactEmail}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-12 border-t border-[var(--color-line)] pt-10">
                <p className="label mb-5">{contact.nextLabel}</p>
                <ol className="flex flex-col gap-5">
                  {studio.processSteps.slice(0, 2).map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="text-[length:var(--font-size-small)] text-[color:var(--color-numeral)]">0{index + 1}</span>
                      <div>
                        <p className="text-[length:var(--font-size-body)] font-medium">{step.title}</p>
                        <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:pt-4">
              <h2 className="sr-only">Project enquiry form</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <Studios />

      <section aria-labelledby="faq-heading" className="pb-[var(--space-section)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
            <h2
              id="faq-heading"
              className="text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)] lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start"
            >
              Frequently asked questions
            </h2>
            <Faq items={faqs} />
          </div>
        </Container>
      </section>
    </div>
  );
}
