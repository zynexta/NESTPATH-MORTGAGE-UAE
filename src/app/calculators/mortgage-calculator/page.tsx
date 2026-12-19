import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "UAE Mortgage Calculator | Monthly Repayment Estimator",
  description:
    "Calculate estimated monthly UAE mortgage payments, loan amount, total interest, and total repayment in AED.",
};

export default function MortgageCalculatorPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Calculators", href: "/calculators" },
              { label: "Mortgage Calculator" },
            ]}
            tone="dark"
          />
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            UAE Mortgage Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Estimate monthly repayments and total financing costs in AED across different down payment and tenure scenarios.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MortgageCalculator />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

