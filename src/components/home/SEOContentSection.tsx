"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

const GUIDE_TOPICS = [
  {
    tag: "Residents & Expats",
    title: "Home Loans for UAE Residents & Expats",
    body: "Working with experienced mortgage brokers in the UAE helps buyers compare conventional and Sharia-compliant home loans without approaching multiple banks individually. Understanding Loan-to-Value thresholds and Debt-Burden Ratio rules early ensures a smoother pre-approval.",
    href: "/home-loans/first-home",
    linkLabel: "Explore resident home loans",
  },
  {
    tag: "Refinance",
    title: "Mortgage Refinancing & Equity Release",
    body: "Existing homeowners regularly review their mortgage once an introductory fixed-rate period ends. Through a structured mortgage buyout or transfer, borrowers can evaluate updated rates, adjust loan tenure, or release built-up equity while accounting for settlement and registration costs.",
    href: "/refinance/buyout-mortgage-transfer",
    linkLabel: "Explore refinancing options",
  },
  {
    tag: "International Buyers",
    title: "Non-Resident & International Buyers",
    body: "International investors—including GCC and Saudi buyers in Dubai—can access dedicated non-resident mortgage options through selected UAE banks. An advisor clarifies country eligibility, minimum equity requirements, and cross-border documentation before you commit.",
    href: "/home-loans/non-resident",
    linkLabel: "Explore non-resident mortgages",
  },
  {
    tag: "Sharia-Compliant",
    title: "Sharia-Compliant Islamic Finance",
    body: "Islamic home finance structures such as Ijara and Murabaha allow both UAE nationals and expatriate residents to finance property without interest, with profit rates and contract terms reviewed under Sharia governance.",
    href: "/islamic-finance",
    linkLabel: "Explore Islamic finance",
  },
];

export function SEOContentSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.guide;

  const scrollByCard = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-12 lg:py-16 border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Horizontal Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#303030]/65">
              {isArabic ? ar.eyebrow : "UAE Property Finance Guide"}
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black leading-[1.15] tracking-tight">
              {isArabic
                ? ar.title
                : "Navigating mortgage options across Dubai and the UAE."}
            </h2>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-lg border border-black/15 bg-white text-black flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-lg border border-black/15 bg-white text-black flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Side-Scrollable Cards / Desktop Fixed 4-Column Grid */}
        <div
          ref={scrollRef}
          className="flex lg:grid lg:grid-cols-4 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GUIDE_TOPICS.map((topic, idx) => {
            const arTopic = ar.topics[idx];
            return (
              <Link
                key={topic.title}
                href={topic.href}
                className="group snap-start shrink-0 lg:shrink w-[76vw] sm:w-[290px] lg:w-auto bg-[#f7f7f7] rounded-2xl border border-black/10 p-5 flex flex-col justify-between hover:bg-white hover:border-black/30 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] transition-all duration-200"
              >
                <div>
                  <span className="inline-block text-[10px] font-medium uppercase tracking-[0.16em] text-[#303030]/65 px-2.5 py-0.5 rounded-md bg-white border border-black/10 mb-3">
                    {isArabic ? arTopic?.tag ?? topic.tag : topic.tag}
                  </span>
                  <h3 className="font-heading font-bold text-base text-black leading-snug">
                    {isArabic ? arTopic?.title ?? topic.title : topic.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-[#303030]/80 leading-relaxed line-clamp-3">
                    {isArabic ? arTopic?.body ?? topic.body : topic.body}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-xs font-medium text-black">
                  <span>
                    {isArabic
                      ? arTopic?.linkLabel ?? topic.linkLabel
                      : topic.linkLabel}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
