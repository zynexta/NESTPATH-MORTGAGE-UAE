"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function FAQSection() {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.faq;

  return (
    <section className="bg-[#f7f7f7] py-16 lg:py-24 border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              eyebrow={isArabic ? ar.eyebrow : "Frequently Asked Questions"}
              title={
                isArabic
                  ? ar.title
                  : "Clear answers to common UAE mortgage questions."
              }
              description={
                isArabic
                  ? ar.description
                  : "General guidance on down payments, eligibility, non-resident rules, refinancing, and Islamic finance."
              }
            />
            <div>
              <Link
                href="/about/faqs"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-black text-white text-xs sm:text-sm font-medium hover:bg-[#303030] transition-colors"
              >
                <span>{isArabic ? ar.cta : "View All FAQs"}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion items={isArabic ? ar.items : HOMEPAGE_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
