import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";

export function CalculatorPreview() {
  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-28 border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Interactive Estimator"
            title="Plan your monthly repayments with clarity."
            description="Adjust property price, down payment, illustrative rate, and tenure to preview estimated monthly payments and total repayment."
          />
          <Link
            href="/calculators/eligibility-calculator"
            className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity shrink-0"
          >
            <span>Try Eligibility Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <MortgageCalculator />
      </div>
    </section>
  );
}

