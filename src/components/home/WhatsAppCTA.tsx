"use client";

import Link from "next/link";
import { ArrowRight, Check, CheckCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { NestpathMonogram } from "@/components/common/NestpathLogo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function WhatsAppCTA() {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.whatsappCta;

  return (
    <section className="bg-black text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              {isArabic ? ar.eyebrow : "Direct Advisory Channel"}
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-white">
              {isArabic
                ? ar.title
                : "Have a property in mind? Message an advisor directly on WhatsApp."}
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              {isArabic
                ? ar.description
                : "Skip lengthy call queues. Share your residency status, target property price, or refinancing question on WhatsApp and receive clear, practical guidance on your next step."}
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-white shrink-0" />
                <span>
                  {isArabic
                    ? ar.bullets[0]
                    : "Quick sanity-check on down payment and DBR requirements"}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-white shrink-0" />
                <span>
                  {isArabic
                    ? ar.bullets[1]
                    : "Checklist of documents tailored to salaried, self-employed, or non-resident buyers"}
                </span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" color="#25D366" />
                <span>{isArabic ? ar.primaryBtn : "Start WhatsApp Chat"}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg border border-white/35 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                <span>{isArabic ? ar.secondaryBtn : "Schedule a Call"}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Right WhatsApp Advisory Preview Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-[#242424] rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
              {/* WhatsApp-style Header */}
              <div className="bg-[#303030] px-5 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <NestpathMonogram tone="dark" className="h-5 w-auto" />
                    <span
                      className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-[#303030]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-sm text-white">
                      {isArabic ? ar.deskTitle : "NESTPATH Advisory"}
                    </p>
                    <p className="text-[11px] text-[#25D366] font-medium flex items-center gap-1">
                      <span>{isArabic ? ar.deskSub : "WhatsApp Business"}</span>
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center">
                  <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                </div>
              </div>

              {/* Chat Thread */}
              <div className="p-5 space-y-3.5 text-xs bg-gradient-to-b from-[#1e1e1e] to-[#242424]">
                <div className="bg-[#303030] border border-white/10 rounded-xl rounded-tl-sm p-3.5 text-white/90 leading-relaxed max-w-[90%]">
                  <p>
                    {isArabic
                      ? ar.sampleUser
                      : "\u201CHi NESTPATH, I'm a UAE resident looking at a 2.2M AED apartment in Dubai. What down payment should I budget?\u201D"}
                  </p>
                  <span className="block text-[10px] text-white/45 text-end mt-1.5" dir="ltr">
                    10:14 AM
                  </span>
                </div>

                <div className="bg-white text-black rounded-xl rounded-tr-sm p-3.5 leading-relaxed ms-5 shadow-md">
                  <p className="font-heading font-bold text-[11px] text-[#303030] mb-1">
                    {isArabic ? ar.sampleAdvisorLabel : "NESTPATH Advisor"}
                  </p>
                  <p className="text-[#303030]">
                    {isArabic
                      ? ar.sampleAdvisorText
                      : "For a first residential purchase under AED 5M as an expat resident, typical minimum down payment is 20% (AED 440,000), plus ~6–7% for DLD & transaction fees. Let's review your DBR to confirm borrowing capacity."}
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1.5 text-[10px] text-[#303030]/60" dir="ltr">
                    <span>10:15 AM</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  </div>
                </div>
              </div>

              {/* Bottom Quick Action Bar */}
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 bg-[#303030] border-t border-white/10 flex items-center justify-between text-xs hover:bg-[#383838] transition-colors group"
              >
                <span className="text-white/75 truncate">
                  {SITE_CONFIG.officeHours} · {SITE_CONFIG.phoneDisplay}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#25D366] shrink-0 ms-2">
                  <span>{isArabic ? ar.chatNow : "Chat"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
