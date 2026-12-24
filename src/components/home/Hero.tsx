"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Home, Info } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();

  const initialFade = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };
  const initialCard = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 24 };

  const { heroRatesCard } = SITE_CONFIG;
  const ar = AR_TRANSLATIONS.hero;

  const ratesList = isArabic ? ar.cardRates : heroRatesCard.rates;

  return (
    <section className="relative min-h-[100dvh] flex items-center bg-[#303030] text-white overflow-hidden">
      {/* Architectural Background Image */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-villa-dubai.jpg"
          alt="Contemporary luxury residential villa in Dubai at dusk with city skyline"
          fill
          priority
          quality={90}
          className="object-cover object-[65%_center] sm:object-center"
          sizes="100vw"
        />
        {/* Light charcoal gradient preserving crisp villa & skyline clarity on desktop, with balanced mobile legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/60 lg:hidden" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Main Editorial Content */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <motion.div
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-4"
            >
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/90">
                {isArabic ? ar.eyebrow : "UAE MORTGAGE ADVISORY"}
              </span>
              <span className="hidden sm:block w-12 h-px bg-white/40" />
            </motion.div>

            <motion.h1
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="font-heading font-bold text-[2.15rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] leading-[1.08] tracking-[-0.025em] text-white max-w-[16ch]"
            >
              {isArabic ? ar.headline : "A clearer path to your new home."}
            </motion.h1>

            <motion.p
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="text-[15px] sm:text-[17px] text-white/90 sm:text-white/85 leading-[1.65] max-w-xl"
            >
              {isArabic
                ? ar.description
                : "Navigating property finance shouldn't feel complicated. We help residents, non-residents and investors explore mortgage options with clarity and confidence, from your first conversation to your new keys."}
            </motion.p>

            <motion.div
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1"
            >
              <Link
                href="/eligibility"
                className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 bg-white text-black text-sm font-medium rounded-lg hover:bg-white/90 transition-all duration-200"
              >
                <span>{isArabic ? ar.primaryCta : "Check Your Eligibility"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180" />
              </Link>

              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 bg-black/45 backdrop-blur-sm border border-white/45 text-white text-sm font-medium rounded-lg hover:bg-white hover:text-black hover:border-white transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                <span>{isArabic ? ar.secondaryCta : "Speak to an Advisor"}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Side: Two-Column White Mortgage Rates Card */}
          <motion.div
            initial={initialCard}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="relative overflow-hidden w-full max-w-md bg-white/92 backdrop-blur-2xl backdrop-saturate-150 text-black rounded-[22px] shadow-[0_24px_64px_rgba(0,0,0,0.34),inset_0_1px_1px_rgba(255,255,255,0.95)] border border-white/80 p-5 sm:p-6">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-white border border-black/10 shadow-xs flex items-center justify-center text-black shrink-0">
                    <Home className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-heading font-bold text-sm sm:text-base text-black truncate">
                    {isArabic ? ar.cardHeader : heroRatesCard.headerLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#15803D] bg-emerald-500/15 px-2.5 sm:px-3 py-1 rounded-full shrink-0">
                  <span
                    className="w-2 h-2 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{isArabic ? ar.cardStatus : heroRatesCard.statusLabel}</span>
                </span>
              </div>

              {/* Two Side-by-Side Rate Boxes */}
              <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mt-4 sm:mt-5">
                {ratesList.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#f2f2f2]/90 rounded-2xl border border-black/5 p-4 sm:p-5 flex flex-col justify-between"
                  >
                    <span
                      dir="ltr"
                      className="font-heading font-bold text-[1.75rem] sm:text-[2.15rem] tracking-tight text-black leading-none"
                    >
                      {item.rate}
                    </span>
                    <div className="mt-3 sm:mt-3.5">
                      <p className="font-heading font-bold text-sm sm:text-[15px] text-black leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#303030]/75 mt-1 leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="pt-4 mt-4 sm:mt-5 border-t border-black/10 space-y-3.5">
                <div className="flex items-start gap-2 text-[11px] sm:text-xs text-[#303030]/75 leading-relaxed">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#303030]/60" />
                  <p>{isArabic ? ar.cardFootnote : heroRatesCard.footnote}</p>
                </div>
                <Link
                  href={heroRatesCard.ctaHref}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#181818] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors"
                >
                  <span>{isArabic ? ar.cardCta : heroRatesCard.ctaText}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
