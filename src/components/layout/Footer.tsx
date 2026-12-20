"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, User } from "lucide-react";
import { NestpathLogo, NestpathMonogram } from "@/components/common/NestpathLogo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SITE_CONFIG } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function Footer() {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.footer;
  const arNav = AR_TRANSLATIONS.nav;

  const tNav = (label: string) =>
    isArabic
      ? arNav[label as keyof typeof arNav] ?? label
      : label;

  return (
    <footer className="relative">
      {/* Slim White Architectural Logo & Wordmark Shadow Strip */}
      <div className="relative bg-white py-7 sm:py-9 border-t border-black/10 overflow-hidden select-none">
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.055]"
          aria-hidden="true"
        >
          <div className="flex items-center gap-5 scale-125 sm:scale-150" dir="ltr">
            <NestpathMonogram tone="dark" className="h-16 sm:h-20 w-auto" />
            <span className="font-heading font-extrabold text-5xl sm:text-7xl tracking-[0.08em] text-black">
              NESTPATH
            </span>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="drop-shadow-[0_6px_18px_rgba(0,0,0,0.12)]" dir="ltr">
            <NestpathLogo variant="horizontal" tone="dark" />
          </div>
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#303030]/65">
            {isArabic ? ar.tagline : "A clear path home."}
          </p>
        </div>
      </div>

      {/* Main Charcoal Footer */}
      <div className="bg-[#303030] text-white border-t border-white/10 pb-24 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:bg-transparent md:border-0 md:p-0 md:rounded-none">
              <div dir="ltr" className="inline-block">
                <NestpathLogo variant="horizontal" tone="light" />
              </div>
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                {isArabic
                  ? ar.description
                  : "NESTPATH Mortgage Brokers provides clear, structured mortgage guidance across Dubai and the UAE—supporting residents, non-residents, and investors from initial pre-approval to key handover."}
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-white text-black text-xs sm:text-sm font-medium hover:bg-white/90 transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                  <span>{isArabic ? ar.whatsappBtn : "Chat on WhatsApp"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Home Loans */}
            <div className="lg:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:bg-transparent md:border-0 md:p-0 md:rounded-none">
              <h3 className="font-heading font-bold text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">
                {isArabic ? ar.colHomeLoans : "Home Loans"}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/home-loans/first-home" className="hover:text-white transition-colors">
                    {tNav("First Home")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans/off-plan-handover" className="hover:text-white transition-colors">
                    {tNav("Off-plan & Handover")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans/non-resident" className="hover:text-white transition-colors">
                    {tNav("Non-resident Mortgages")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans/mortgage-in-dubai" className="hover:text-white transition-colors">
                    {tNav("Mortgage in Dubai")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans/saudi-buyers-in-dubai" className="hover:text-white transition-colors">
                    {tNav("Saudi Buyers in Dubai")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans/commercial-mortgages" className="hover:text-white transition-colors">
                    {tNav("Commercial Mortgages")}
                  </Link>
                </li>
                <li>
                  <Link href="/home-loans" className="hover:text-white transition-colors">
                    {tNav("All Mortgage Options")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Refinance & Tools */}
            <div className="lg:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:bg-transparent md:border-0 md:p-0 md:rounded-none">
              <h3 className="font-heading font-bold text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">
                {isArabic ? ar.colRefinance : "Refinance & Tools"}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/refinance/buyout-mortgage-transfer" className="hover:text-white transition-colors">
                    {tNav("Buyout & Mortgage Transfer")}
                  </Link>
                </li>
                <li>
                  <Link href="/refinance/equity-release" className="hover:text-white transition-colors">
                    {tNav("Equity Release")}
                  </Link>
                </li>
                <li>
                  <Link href="/islamic-finance" className="hover:text-white transition-colors">
                    {tNav("Islamic Finance")}
                  </Link>
                </li>
                <li>
                  <Link href="/calculators/mortgage-calculator" className="hover:text-white transition-colors">
                    {tNav("Mortgage Calculator")}
                  </Link>
                </li>
                <li>
                  <Link href="/calculators/eligibility-calculator" className="hover:text-white transition-colors">
                    {tNav("Eligibility Calculator")}
                  </Link>
                </li>
                <li>
                  <Link href="/eligibility" className="hover:text-white transition-colors">
                    {isArabic ? tNav("eligibility") : "Check My Eligibility"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="lg:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:bg-transparent md:border-0 md:p-0 md:rounded-none">
              <h3 className="font-heading font-bold text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">
                {isArabic ? ar.colCompany : "Company"}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    {tNav("About NESTPATH")}
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="hover:text-white transition-colors">
                    {isArabic ? "الشركاء" : "Partners"}
                  </Link>
                </li>
                <li>
                  <Link href="/about/faqs" className="hover:text-white transition-colors">
                    {tNav("FAQs")}
                  </Link>
                </li>
                <li>
                  <Link href="/about/careers" className="hover:text-white transition-colors">
                    {tNav("Careers")}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    {tNav("Contact Us")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:bg-transparent md:border-0 md:p-0 md:rounded-none">
              <h3 className="font-heading font-bold text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">
                {isArabic ? ar.colContact : "Contact"}
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 text-white/75" />
                  </span>
                  <span className="font-medium text-white">
                    {SITE_CONFIG.contactName}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 text-white/75" />
                  </span>
                  <a dir="ltr" href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 text-white/75" />
                  </span>
                  <a dir="ltr" href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors break-all text-xs">
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-white/75" />
                  </span>
                  <span className="text-xs leading-relaxed text-white/70">
                    {SITE_CONFIG.officeAddress}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-12 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <div className="space-y-1">
              <p>
                {isArabic
                  ? ar.rights
                  : "© 2026 NESTPATH Mortgage Brokers. All rights reserved."}
              </p>
              <p className="text-[11px] text-white/45">
                {SITE_CONFIG.tradeLicensePlaceholder} · Mortgage calculators provide illustrative estimates only and do not constitute a formal financing offer.
              </p>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                {isArabic ? ar.privacy : "Privacy Policy"}
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                {isArabic ? ar.terms : "Terms & Conditions"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
