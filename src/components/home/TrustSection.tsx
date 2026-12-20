"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  FileCheck2,
  KeyRound,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: "UAE Compliant Guidance" },
  { icon: Layers, label: "Lender Network Access" },
  { icon: Zap, label: "End-to-End Support" },
];

const TRUST_CARDS = [
  {
    number: "01",
    icon: Compass,
    title: "Personalised Mortgage Guidance",
    description:
      "Every buyer's residency, income structure, and timeline is different. We tailor our guidance to your exact financial profile.",
    href: "/home-loans/first-home",
  },
  {
    number: "02",
    icon: Layers,
    title: "Understanding Available Options",
    description:
      "Compare fixed, variable, and Sharia-compliant Islamic financing structures with clear explanations of fees and terms.",
    href: "/islamic-finance",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Support Through Documentation",
    description:
      "From salary certificates and bank statements to corporate financials, we help organise clean, lender-ready files.",
    href: "/eligibility",
  },
  {
    number: "04",
    icon: Building2,
    title: "Access to Relevant Solutions",
    description:
      "Navigate resident, non-resident, off-plan handover, commercial, and refinancing pathways across the UAE.",
    href: "/home-loans",
  },
  {
    number: "05",
    icon: KeyRound,
    title: "Guidance to Key Handover",
    description:
      "Structured coordination through pre-approval, independent valuation, Final Offer Letter, and property transfer.",
    href: "/contact",
  },
];

export function TrustSection() {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.trust;

  return (
    <section className="relative bg-[#292929] text-white py-10 lg:py-14 overflow-hidden border-t border-white/10">
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <Image
          src="/images/why-nestpath-bg.jpg"
          alt="Monochrome Dubai skyline architectural silhouette"
          fill
          className="object-cover object-left-bottom opacity-85"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#242424]/70 via-[#292929]/55 to-[#242424]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/25" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5 space-y-4 lg:pt-2 lg:pe-4"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-white/80" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/80">
                {isArabic ? ar.eyebrow : "WHY NESTPATH"}
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.35rem] leading-[1.1] tracking-tight text-white">
              {isArabic ? ar.titleLead : "Expert mortgage guidance, from first conversation"}{" "}
              <span className="italic font-medium text-white/95">
                {isArabic ? ar.titleHighlight : "to keys."}
              </span>
            </h2>

            <p className="text-sm text-[#BDBDBD] leading-relaxed max-w-md">
              {isArabic
                ? ar.description
                : "Property financing in the UAE involves strict Central Bank ratios, lender-specific policies, and tight transfer timelines. We bring clarity to every stage."}
            </p>

            {/* Three Compact Trust Indicators */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/15 border-t border-white/10 max-w-md">
              {TRUST_INDICATORS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-2.5 sm:py-0 sm:pt-2 sm:px-3 sm:first:ps-0 sm:last:pe-0 flex sm:flex-col items-center sm:text-center gap-2.5 sm:gap-1.5"
                  >
                    <Icon className="w-4 h-4 text-white/85" strokeWidth={1.6} />
                    <span className="text-[11px] font-medium text-[#BDBDBD] leading-snug">
                      {isArabic ? ar.indicators[idx] : item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: 2x3 Compact Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TRUST_CARDS.map((card, index) => {
              const Icon = card.icon;
              const title = isArabic
                ? ar.cards[index]?.title ?? card.title
                : card.title;
              const description = isArabic
                ? ar.cards[index]?.description ?? card.description
                : card.description;

              return (
                <motion.div
                  key={card.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={card.href}
                    className="group relative h-full bg-[#2e2e2e]/70 backdrop-blur-xl rounded-[14px] border border-[#555555]/80 shadow-[0_10px_26px_rgba(0,0,0,0.28)] hover:border-white/50 hover:bg-[#353535]/80 hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden"
                  >
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                    <div>
                      <div className="flex items-center justify-between">
                        <div className="w-7 h-7 rounded-[7px] bg-white/[0.08] border border-white/20 flex items-center justify-center text-white group-hover:border-white/40 transition-colors">
                          <Icon className="w-3.5 h-3.5" strokeWidth={1.6} />
                        </div>
                        <span className="font-heading font-medium text-[11px] tracking-[0.14em] text-white/55">
                          {card.number}
                        </span>
                      </div>

                      <h3 className="font-heading font-semibold text-[14px] text-white leading-snug mt-2.5">
                        {title}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#BDBDBD] leading-snug pe-2 sm:pe-8">
                        {description}
                      </p>
                    </div>

                    <div className="flex justify-end mt-2">
                      <span className="w-6 h-6 rounded-[6px] bg-white/[0.07] border border-white/20 flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-200">
                        <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            {/* Card 06: Distinctive Light Philosophy Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : 0.3,
                ease: "easeOut",
              }}
            >
              <Link
                href="/eligibility"
                className="group relative h-full bg-[#ECEEEF] text-black rounded-[14px] border border-white/80 shadow-[0_10px_26px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-0">
                  <Image
                    src="/images/hero-villa-dubai.jpg"
                    alt="Contemporary UAE residential architecture"
                    fill
                    className="object-cover object-right-bottom opacity-70"
                    sizes="360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ECEEEF] via-[#ECEEEF]/70 to-transparent rtl:bg-gradient-to-l" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#303030]/75">
                      {isArabic ? ar.philosophyEyebrow : "OUR PHILOSOPHY"}
                    </span>
                    <span className="font-heading font-medium text-[11px] tracking-[0.14em] text-[#303030]/55">
                      06
                    </span>
                  </div>

                  <p className="font-heading font-bold text-lg sm:text-xl text-black tracking-tight leading-snug mt-2.5">
                    {isArabic ? ar.philosophyQuote : "\u201CA clear path home.\u201D"}
                  </p>
                </div>

                <p className="relative z-10 mt-3 text-[12px] text-[#303030]/85 leading-snug max-w-[26ch]">
                  {isArabic
                    ? ar.philosophySub
                    : "Transparent communication without jargon or guesswork."}
                </p>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
