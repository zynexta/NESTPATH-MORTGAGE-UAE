import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EligibilityWizard } from "@/components/calculators/EligibilityWizard";

export const metadata: Metadata = {
  title: "Check My Eligibility | NESTPATH Mortgage Brokers",
  description:
    "Complete NESTPATH's 8-step UAE mortgage eligibility check and connect directly with an advisor on WhatsApp.",
};

export default function CheckEligibilityPage() {
  return (
    <>
      <section className="bg-black text-white pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Check My Eligibility" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Pre-Approval Readiness
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Check Your Mortgage Eligibility
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Answer a few quick questions in about 2 minutes and send your profile directly to a NESTPATH advisor on WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EligibilityWizard />
        </div>
      </section>
    </>
  );
}
