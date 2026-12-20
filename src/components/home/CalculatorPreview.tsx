"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function CalculatorPreview() {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.calculator;

  return (
    <section className="bg-[#f7f7f7] py-12 lg:py-16 border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <SectionHeading
            eyebrow={isArabic ? ar.eyebrow : "Interactive Estimator"}
            title={isArabic ? ar.title : "Plan your monthly repayments with clarity."}
            description={
              isArabic
                ? ar.description
                : "Adjust property price, down payment, illustrative rate, and tenure to preview estimated monthly payments and total repayment."
            }
          />
          <Link
            href="/calculators/eligibility-calculator"
            className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity shrink-0"
          >
            <span>{isArabic ? ar.ctaEligibility : "Try Eligibility Calculator"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        <MortgageCalculator />
      </div>
    </section>
  );
}
