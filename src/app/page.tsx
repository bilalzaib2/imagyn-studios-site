import { Hero } from "@/components/home/Hero";
import { PortfolioShowcase } from "@/components/home/PortfolioShowcase";
import { CommerceShowcase } from "@/components/home/CommerceShowcase";
import { CapabilityIndex } from "@/components/home/CapabilityIndex";
import { Process } from "@/components/home/Process";
import { StudioTeaser } from "@/components/home/StudioTeaser";
import { CtaPanel } from "@/components/modules/CtaPanel";
import { homeCta } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PortfolioShowcase />
      <CommerceShowcase />
      <CapabilityIndex />
      <Process />
      <StudioTeaser />
      <CtaPanel heading={homeCta.heading} body={homeCta.body} />
    </>
  );
}
