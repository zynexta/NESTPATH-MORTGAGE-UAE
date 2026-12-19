import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CompanyHighlights } from "@/components/home/CompanyHighlights";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Our History & Philosophy | NESTPATH Mortgage Brokers",
  description:
    "Learn about NESTPATH's mission to bring clarity, structure, and transparency to UAE mortgage brokerage.",
};

export default function OurHistoryPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "About Us" }, { label: "Our History" }]}
            tone="dark"
          />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            About NESTPATH
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            A clear path home.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            NESTPATH Mortgage Brokers was established to replace fragmented bank conversations with structured, transparent property finance guidance across the UAE.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-[#303030]/85 leading-relaxed">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
            Why We Built NESTPATH
          </h2>
          <p>
            Buying property in the United Arab Emirates—whether as a first-time resident, a UAE national, or an overseas investor—involves navigating shifting bank policies, Central Bank Debt-Burden Ratio rules, valuation requirements, and strict transfer deadlines.
          </p>
          <p>
            Too often, buyers approach a single bank without knowing how other lenders treat their income structure, residency status, or property type. NESTPATH bridges that gap by organising your financial profile upfront, clarifying total upfront and ongoing costs, and guiding every step through to handover.
          </p>
          <div className="p-6 bg-[#f7f7f7] border border-black/10 text-sm text-[#303030]">
            <strong className="text-black block mb-1">
              Company Registration &amp; History Milestone Placeholder
            </strong>
            Official founding year, licensing registration numbers, and verified company milestones will be published here once finalised by NESTPATH.
          </div>
        </div>
      </section>

      <CompanyHighlights />
      <FinalCTA />
    </>
  );
}

