import { Hero } from "@/components/home/Hero";
import { TrustSection } from "@/components/home/TrustSection";
import { MortgageServices } from "@/components/home/MortgageServices";
import { CalculatorPreview } from "@/components/home/CalculatorPreview";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CompanyHighlights } from "@/components/home/CompanyHighlights";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";
import { TeamSection } from "@/components/home/TeamSection";
import { Testimonials } from "@/components/home/Testimonials";
import { PartnersSection } from "@/components/home/PartnersSection";
import { FAQSection } from "@/components/home/FAQSection";
import { SEOContentSection } from "@/components/home/SEOContentSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <MortgageServices />
      <CalculatorPreview />
      <HowItWorks />
      <CompanyHighlights />
      <WhatsAppCTA />
      <TeamSection />
      <Testimonials />
      <PartnersSection />
      <FAQSection />
      <SEOContentSection />
      <FinalCTA />
    </>
  );
}
