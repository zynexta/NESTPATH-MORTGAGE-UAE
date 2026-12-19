import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { ALL_FAQS } from "@/data/faqs";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "UAE Mortgage FAQs | NESTPATH Mortgage Brokers",
  description:
    "Frequently asked questions about UAE home loans, down payments, DBR eligibility, non-resident mortgages, refinancing, and Islamic finance.",
};

export default function FAQsPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "About Us", href: "/about/our-history" }, { label: "FAQs" }]}
            tone="dark"
          />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Knowledge Base
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            General guidance on UAE mortgage rules, documentation, refinancing, and Sharia-compliant financing.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={ALL_FAQS} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

