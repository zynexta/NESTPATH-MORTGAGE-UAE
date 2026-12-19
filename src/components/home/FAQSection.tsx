import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { HOMEPAGE_FAQS } from "@/data/faqs";

export function FAQSection() {
  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-28 border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear answers to common UAE mortgage questions."
              description="General guidance on down payments, eligibility, non-resident rules, refinancing, and Islamic finance."
            />
            <Link
              href="/about/faqs"
              className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion items={HOMEPAGE_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}

