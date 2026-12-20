"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  KeyRound,
  MessageSquare,
  SlidersHorizontal,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

const STEPS = [
  {
    number: "01",
    icon: MessageSquare,
    tag: "Initial Consultation",
    title: "Speak to an advisor",
    description:
      "Share your residency status, income profile, and property goals in a straightforward initial conversation.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    tag: "Rate & DBR Clarity",
    title: "Understand your options",
    description:
      "Review suitable conventional and Islamic structures, realistic borrowing limits, and full transaction costs.",
  },
  {
    number: "03",
    icon: Home,
    tag: "Pre-Approval Backed",
    title: "Find your property",
    description:
      "Shop with confidence backed by a clear pre-approval, then coordinate valuation and final offer terms.",
  },
  {
    number: "04",
    icon: KeyRound,
    tag: "Transfer & Handover",
    title: "Move towards your new home",
    description:
      "Complete mortgage registration and property transfer smoothly with dedicated support through to keys.",
  },
];

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.howItWorks;

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={isArabic ? ar.eyebrow : "How It Works"}
          title={isArabic ? ar.title : "Your journey home, made clearer."}
          description={
            isArabic
              ? ar.description
              : "A structured four-step advisory process designed to remove uncertainty before you commit."
          }
          className="mb-10 lg:mb-12"
        />

        {/* Subtle Desktop Connector Line */}
        <div className="hidden lg:block relative mb-5 px-6">
          <div className="h-px w-full bg-black/15" />
          <div className="grid grid-cols-4 gap-5 -mt-[5px]">
            {STEPS.map((step) => (
              <div key={step.number} className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-black" />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Clean Rounded Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const title = isArabic ? ar.steps[idx]?.title ?? step.title : step.title;
            const description = isArabic
              ? ar.steps[idx]?.description ?? step.description
              : step.description;
            const tag = isArabic ? ar.steps[idx]?.tag ?? step.tag : step.tag;

            return (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: "easeOut",
                }}
                className="bg-white rounded-2xl border border-black/10 p-5 sm:p-6 flex flex-col justify-between hover:border-black/30 hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black text-white font-heading font-bold text-xs">
                      {step.number}
                    </span>

                    <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-black/10 bg-[#f7f7f7] text-[#303030]">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-black leading-snug">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] text-[#303030]/80 leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-black/10">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#303030]/60">
                    {tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
