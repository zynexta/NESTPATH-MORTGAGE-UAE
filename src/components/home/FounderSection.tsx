"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SITE_CONFIG } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export function FounderSection({
  showAboutLink = true,
}: {
  showAboutLink?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();

  return (
    <section className="relative bg-[#292929] text-white py-14 lg:py-20 overflow-hidden border-t border-white/10">
      {/* Subtle Architectural Skyline Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <Image
          src="/images/why-nestpath-bg.jpg"
          alt="Dubai skyline architectural silhouette"
          fill
          className="object-cover object-left-bottom opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#242424]/85 via-[#292929]/75 to-[#242424]/85" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] p-6 sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Founder Portrait */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 bg-[#1e1e1e] shadow-2xl">
                <Image
                  src="/images/adnan-khan.jpg"
                  alt="Adnan Khan — Founder & CEO of NESTPATH Mortgage Brokers"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 260px, 260px"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-[11px] text-white/90">
                  <span className="font-heading font-bold">Adnan Khan</span>
                  <span className="text-white/70">Dubai, UAE</span>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="md:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-px bg-white/60" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
                  {isArabic ? "رسالة المؤسس والرئيس التنفيذي" : "Message from the CEO"}
                </span>
              </div>

              <Quote className="w-7 h-7 text-white/25" />

              <blockquote className="font-heading font-bold text-xl sm:text-2xl lg:text-[1.7rem] leading-[1.35] text-white tracking-tight">
                {isArabic
                  ? "«في نست باث للتمويل العقاري، ينصب تركيزنا على جعل التمويل العقاري في الإمارات بسيطاً وشفافاً ومصمماً وفق أهدافك. نلتزم بتقديم إرشاد موثوق وخيارات تمويل مناسبة ورحلة سلسة من التخطيط حتى التملك.»"
                  : "\u201CAt Nestpath Mortgages, our focus is to make property financing in the UAE simple, transparent and tailored to your goals. We are committed to providing trusted guidance, the right financing options and a smooth journey from planning to ownership.\u201D"}
              </blockquote>

              <div className="pt-2 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-heading font-bold text-lg text-white">
                    {isArabic ? "عدنان خان" : "Adnan Khan"}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60 mt-0.5">
                    {isArabic ? "المؤسس والرئيس التنفيذي" : "FOUNDER & CEO"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {showAboutLink && (
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-xs sm:text-sm font-medium hover:bg-white/90 transition-colors"
                    >
                      <span>{isArabic ? "تعرف على نست باث" : "About NESTPATH"}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  )}
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/30 text-white text-xs sm:text-sm font-medium hover:bg-white hover:text-black transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                    <span>{isArabic ? "واتساب" : "WhatsApp"}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

