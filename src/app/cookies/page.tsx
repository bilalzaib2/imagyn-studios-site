import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { legalMetadata } from "@/components/legal/legal-metadata";
import { getLegalPage } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => legalMetadata("cookies");

export default async function Page() {
  return <LegalPageView page={await getLegalPage("cookies")} />;
}
