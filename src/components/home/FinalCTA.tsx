"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function FinalCTA() {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.finalCta;

  return (
    <section className="bg-black text-white py-20 lg:py-28 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
          {isArabic ? ar.eyebrow : "Start With Clarity"}
        </p>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-white">
          {isArabic ? ar.title : "Your next chapter starts with a clear path."}
        </h2>
        <p className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          {isArabic
            ? ar.description
            : "Estimate your borrowing power in minutes or speak directly with a NESTPATH mortgage advisor about your upcoming purchase or refinance."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <Link
            href="/eligibility"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            <span>{isArabic ? ar.primaryBtn : "Check Your Eligibility"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/35 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{isArabic ? ar.secondaryBtn : "Speak to Our Team"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
