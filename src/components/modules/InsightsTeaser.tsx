import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { insightTopics } from "@/lib/content";

/**
 * Heading + link row, then a 3-up grid — matches REF-007's journal section
 * composition. No articles exist yet (CLAUDE.md §6), so each card is a
 * clearly labelled planned topic, not an invented post.
 */
export function InsightsTeaser() {
  return (
    <Section aria-labelledby="insights-heading" className="border-t border-[var(--color-border)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="insights-heading" className="max-w-xl text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight">
            Thoughts on design, commerce and product.
          </h2>
          <Button href="/insights" variant="text">
            See planned topics →
          </Button>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-3">
          {insightTopics.map((topic, i) => (
            <li key={topic.title}>
              <Reveal delay={i * 100}>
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
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
