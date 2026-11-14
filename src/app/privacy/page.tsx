import type { Metadata } from "next";
import { PageIntro } from "@/components/modules/PageIntro";

export const metadata: Metadata = { title: "Privacy | Imagyn Studios" };

/** Legal entity name and policy content are not yet confirmed (docs/05 §8) — placeholder only. */
export default function PrivacyPage() {
  return (
    <PageIntro title="Privacy policy: to be drafted.">
      This page is a placeholder. A real privacy policy is published once the legal entity name
      and data-handling details are confirmed.
    </PageIntro>
  );
}
