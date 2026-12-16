import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { PageIntro } from "@/components/modules/PageIntro";
import { insightTopics } from "@/lib/content";

// Kept out of the index (and the sitemap) until there is writing to index: an empty journal is thin content.
export const metadata: Metadata = {
  ...pageMetadata("Insights | Imagyn Studios", "Writing from Imagyn Studios on design, commerce and product.", "/insights"),
  robots: { index: false, follow: true },
};

/** Whether a journal ships at all is still open — docs/02 WS-9, D-OPEN-10. No invented posts. */
export default function InsightsPage() {
  return (
    <>
      <PageIntro title="Nothing published yet.">
        This section is reserved for writing on design, commerce and product. It launches once
        there is real, regularly-published content behind it, an empty journal hurts credibility
        more than no journal at all.
      </PageIntro>

      <Section compact>
        <Container>
          <h2 className="text-[length:var(--font-size-small)] font-medium text-[color:var(--color-ink-faint)]">
            Planned topics
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {insightTopics.map((topic) => (
              <li key={topic.title}>
                <div className="relative aspect-square overflow-hidden bg-[var(--color-paper-raised)]">
                  <Image
                    src={topic.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-[var(--radius-sm)] bg-[var(--color-paper)] px-3 py-1 text-[length:var(--font-size-micro)] font-medium">
                    {topic.category}
                  </span>
                </div>
                <p className="mt-5 font-medium leading-tight">{topic.title}</p>
                <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{topic.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
