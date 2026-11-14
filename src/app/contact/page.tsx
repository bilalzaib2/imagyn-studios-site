import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/primitives/Container";
import { ContactForm } from "@/components/modules/ContactForm";
import { engagementSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact | Imagyn Studios",
  description: "Start a project with Imagyn Studios.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <div className="pt-32 pb-16 sm:pt-40">
        <Container>
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
            Start a project
          </h1>
          <p className="mt-4 max-w-xl text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
            Tell us about your brand, store or product. We&apos;ll follow up with next steps.
          </p>
        </Container>
      </div>

      {/* Form + sidebar */}
      <div className="pb-[var(--space-section)]">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_20rem]">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>

            <aside className="flex flex-col gap-10">
              <div>
                <p className="label mb-4">What happens next</p>
                <ol className="flex flex-col gap-4">
                  {engagementSteps.slice(0, 2).map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="text-[length:var(--font-size-body)] font-medium">{step.title}</p>
                        <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="label mb-3">Based in</p>
                <p className="text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                  Pakistan, working with clients internationally, including across the USA and
                  other English-speaking markets.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </div>
  );
}
