"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const initialFade = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };
  const initialCard = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 24 };

  const { heroRatesCard } = SITE_CONFIG;

  return (
    <section className="relative bg-[#303030] text-white overflow-hidden">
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
        {/* Balanced charcoal editorial gradient: preserves villa & skyline detail while ensuring crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-[#1e1e1e]/55 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 lg:hidden" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 xl:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Main Editorial Content */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-4"
            >
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/90 pb-2 border-b border-white/30">
                UAE MORTGAGE ADVISORY
              </span>
              <span className="hidden sm:block w-12 h-px bg-white/35 mb-2" />
            </motion.div>

            <motion.h1
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="font-heading font-bold text-[2.5rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] leading-[1.04] tracking-[-0.025em] text-white max-w-[15ch]"
            >
              A clearer path to your new home.
            </motion.h1>

            <motion.p
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="text-base sm:text-[17px] text-white/85 leading-[1.65] max-w-xl"
            >
              Navigating property finance shouldn&apos;t feel complicated. We help residents, non-residents and investors explore mortgage options with clarity and confidence, from your first conversation to your new keys.
            </motion.p>

            <motion.div
              initial={initialFade}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <Link
                href="/home-loans"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white text-black text-sm font-medium rounded-[2px] hover:bg-white/90 transition-all duration-200"
              >
                <span>Explore Your Mortgage Options</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-black/35 backdrop-blur-sm border border-white/45 text-white text-sm font-medium rounded-[2px] hover:bg-white hover:text-black hover:border-white transition-all duration-200"
              >
                <User className="w-4 h-4" strokeWidth={1.75} />
                <span>Speak to an Advisor</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Side: Frosted Glassmorphism White Mortgage Rates Card */}
          <motion.div
            initial={initialCard}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="w-full max-w-md bg-white/75 backdrop-blur-xl text-[#0F172A] rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.28)] border border-white/65 ring-1 ring-inset ring-white/50 p-7 sm:p-8">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-900/10">
                <span className="text-sm font-medium text-[#1E293B]">
                  {heroRatesCard.headerLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D] bg-white/60 px-2.5 py-1 rounded-full border border-emerald-600/15">
                  <span
                    className="w-2 h-2 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{heroRatesCard.statusLabel}</span>
                </span>
              </div>

              {/* Rate Rows */}
              <div className="divide-y divide-slate-900/10">
                {heroRatesCard.rates.map((item) => (
                  <div
                    key={item.label}
                    className="py-5 flex items-baseline justify-between gap-4"
                  >
                    <span className="font-heading font-bold text-3xl sm:text-[2.125rem] tracking-tight text-[#0F172A]">
                      {item.rate}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#334155]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="pt-5 border-t border-slate-900/10 space-y-3">
                <p className="text-xs text-[#475569] leading-relaxed">
                  {heroRatesCard.footnote}
                </p>
                <Link
                  href={heroRatesCard.ctaHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#334155] underline underline-offset-4 decoration-slate-900/25 hover:decoration-[#0F172A] transition-colors"
                >
                  <span>{heroRatesCard.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
