import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EligibilityCalculator } from "@/components/calculators/EligibilityCalculator";
import { EnquiryForm } from "@/components/common/EnquiryForm";

export const metadata: Metadata = {
  title: "Check My Eligibility | NESTPATH Mortgage Brokers",
  description:
    "Estimate your UAE mortgage eligibility and prepare a tailored consultation request with NESTPATH.",
};

export default function CheckEligibilityPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Check My Eligibility" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Pre-Approval Readiness
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Check My Mortgage Eligibility
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Start by estimating your indicative borrowing capacity below, then prepare a consultation request for a detailed lender-by-lender review.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-14 lg:py-20 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EligibilityCalculator />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm heading="Request a Personalised Eligibility Review" />
        </div>
      </section>
    </>
  );
}

