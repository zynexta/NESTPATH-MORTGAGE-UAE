import { Hero } from "@/components/home/Hero";
import { MortgageServices } from "@/components/home/MortgageServices";
import { TrustSection } from "@/components/home/TrustSection";
import { CalculatorPreview } from "@/components/home/CalculatorPreview";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";
import { FounderSection } from "@/components/home/FounderSection";
import { FAQSection } from "@/components/home/FAQSection";
import { SEOContentSection } from "@/components/home/SEOContentSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MortgageServices />
      <TrustSection />
      <CalculatorPreview />
      <HowItWorks />
      <WhatsAppCTA />
      <FounderSection />
      <FAQSection />
      <SEOContentSection />
      <FinalCTA />
    </>
  );
}
