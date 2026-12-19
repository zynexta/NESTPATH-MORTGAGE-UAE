import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EligibilityCalculator } from "@/components/calculators/EligibilityCalculator";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "UAE Mortgage Eligibility Calculator",
  description:
    "Estimate your indicative UAE mortgage borrowing capacity based on monthly income, DBR rules, and residency status.",
};

export default function EligibilityCalculatorPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Calculators", href: "/calculators" },
              { label: "Eligibility Calculator" },
            ]}
            tone="dark"
          />
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Mortgage Eligibility Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Estimate indicative borrowing power and target property budget using general UAE Debt-Burden Ratio (DBR) assumptions.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EligibilityCalculator />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

