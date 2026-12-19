import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions | NESTPATH Mortgage Brokers",
  description: "Terms and Conditions for using the NESTPATH Mortgage Brokers website.",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-black text-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Terms & Conditions" }]} tone="dark" />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#303030]/85 leading-relaxed">
          <h2 className="font-heading font-bold text-xl text-black">
            1. Informational Purpose Only
          </h2>
          <p>
            All content, rate ranges, calculators, and eligibility estimators on the NESTPATH website are provided for general informational and illustrative purposes only. They do not constitute financial advice, a formal mortgage offer, or a commitment to lend.
          </p>
          <h2 className="font-heading font-bold text-xl text-black pt-2">
            2. Subject to Lender Underwriting
          </h2>
          <p>
            Final mortgage approval, Loan-to-Value (LTV) limits, interest or profit rates, and fees are determined solely by the relevant UAE lending institution following formal underwriting and independent property valuation.
          </p>
        </div>
      </section>
    </>
  );
}

