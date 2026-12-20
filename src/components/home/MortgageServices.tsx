"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

const SOLUTIONS = [
  {
    title: "First-Time Buyers",
    description:
      "Structured pre-approval, down payment planning, and step-by-step guidance for your first UAE home.",
    href: "/home-loans/first-home",
    image: "/images/residential-interior.jpg",
  },
  {
    title: "Ready Property Mortgages",
    description:
      "Financing for completed villas, townhouses, and apartments across Dubai, Sharjah, Ajman, and the UAE.",
    href: "/home-loans/mortgage-in-dubai",
    image: "/images/hero-villa-dubai.jpg",
  },
  {
    title: "Off-Plan & Handover",
    description:
      "Navigate developer-approved banks and arrange timely completion financing ahead of property handover.",
    href: "/home-loans/off-plan-handover",
    image: "/images/offplan-construction.jpg",
  },
  {
    title: "Non-Resident Mortgages",
    description:
      "Cross-border mortgage structuring for overseas buyers and GCC investors purchasing UAE real estate.",
    href: "/home-loans/non-resident",
    image: "/images/dubai-waterfront-skyline.jpg",
  },
  {
    title: "Refinancing & Equity Release",
    description:
      "Review existing mortgage rates, transfer your loan, or unlock capital tied up in your property.",
    href: "/refinance/buyout-mortgage-transfer",
    image: "/images/hero-architecture.jpg",
  },
  {
    title: "Commercial Mortgages",
    description:
      "Tailored financing structures for offices, retail spaces, warehouses, and business premises.",
    href: "/home-loans/commercial-mortgages",
    image: "/images/commercial-architecture.jpg",
  },
];

export function MortgageServices() {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.services;

  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/70 mb-3">
              {isArabic ? ar.eyebrow : "MORTGAGE SOLUTIONS"}
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-black">
              {isArabic ? ar.title : "A mortgage for every situation."}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#303030]/80 leading-relaxed">
              {isArabic
                ? ar.description
                : "Whether you are purchasing your first apartment, transferring an existing facility, or investing from abroad, explore dedicated pathways built around UAE lending rules."}
            </p>
          </div>

          <Link
            href="/home-loans"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-[#303030] transition-colors shrink-0"
          >
            <span>{isArabic ? ar.ctaAll : "Explore All Mortgage Options"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </motion.div>

        {/* 6 Compact Rounded White Cards with Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SOLUTIONS.map((item, idx) => {
            const title = isArabic ? ar.items[idx]?.title ?? item.title : item.title;
            const description = isArabic
              ? ar.items[idx]?.description ?? item.description
              : item.description;

            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={item.href}
                  className="group h-full bg-white rounded-2xl border border-black/10 shadow-[0_6px_22px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:border-black/20 hover:-translate-y-0.5 transition-all duration-300 p-3 pb-4 flex flex-col"
                >
                  <div className="relative h-32 sm:h-36 w-full overflow-hidden rounded-xl bg-[#f0f0f0]">
                    <Image
                      src={item.image}
                      alt={title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  <div className="px-2 pt-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-black tracking-tight">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#303030]/75 leading-relaxed line-clamp-2">
                        {description}
                      </p>
                    </div>

                    <div className="mt-3.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-black">
                      <span>{isArabic ? ar.exploreMore : "Explore more"}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 rtl:rotate-180" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
