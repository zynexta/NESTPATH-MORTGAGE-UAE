import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "UAE Mortgage & Eligibility Calculators",
  description:
    "Estimate monthly UAE mortgage repayments and indicative borrowing capacity using NESTPATH's interactive calculators.",
};

export default function CalculatorsHubPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Calculators" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Financial Planning Tools
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            Mortgage Calculators
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Explore estimated monthly repayments or calculate your indicative UAE borrowing capacity before speaking with an advisor.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/calculators/mortgage-calculator"
            className="rounded-2xl border border-black/15 p-8 hover:border-black transition-colors group flex flex-col justify-between"
          >
            <div>
              <Calculator className="w-7 h-7 text-black mb-5" strokeWidth={1.75} />
              <h2 className="font-heading font-bold text-2xl text-black">
                Mortgage Repayment Calculator
              </h2>
              <p className="mt-3 text-base text-[#303030]/80 leading-relaxed">
                Calculate estimated monthly instalments, loan amount, total interest, and principal-to-interest breakdown based on property price, down payment, rate, and tenure.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-sm font-medium text-black">
              <span>Open Mortgage Calculator</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/calculators/eligibility-calculator"
            className="rounded-2xl border border-black/15 p-8 hover:border-black transition-colors group flex flex-col justify-between"
          >
            <div>
              <ShieldCheck className="w-7 h-7 text-black mb-5" strokeWidth={1.75} />
              <h2 className="font-heading font-bold text-2xl text-black">
                Mortgage Eligibility Calculator
              </h2>
              <p className="mt-3 text-base text-[#303030]/80 leading-relaxed">
                Estimate how much you may be able to borrow in the UAE based on your monthly income, existing debt commitments, credit card limits, and residency status.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-sm font-medium text-black">
              <span>Open Eligibility Calculator</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

