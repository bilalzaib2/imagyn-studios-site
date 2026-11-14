import type { Metadata } from "next";
import { PageIntro } from "@/components/modules/PageIntro";

export const metadata: Metadata = { title: "Terms | Imagyn Studios" };

/** Legal entity name and terms content are not yet confirmed (docs/05 §8) — placeholder only. */
export default function TermsPage() {
  return (
    <PageIntro title="Terms: to be drafted.">
      This page is a placeholder. Terms of service are published once the legal entity name and
      engagement terms are confirmed.
    </PageIntro>
  );
}
