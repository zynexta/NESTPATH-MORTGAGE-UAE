"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calculator,
  ChevronRight,
  HelpCircle,
  Home,
  Layers,
  LayoutGrid,
  MoonStar,
  Phone,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import { MAIN_NAV, SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

type SheetTab = "loans" | "calculators" | "refinance" | "more" | null;

const LOAN_IMAGES: Record<string, string> = {
  "/home-loans/first-home": "/images/residential-interior.jpg",
  "/home-loans/off-plan-handover": "/images/offplan-construction.jpg",
  "/home-loans/non-resident": "/images/dubai-waterfront-skyline.jpg",
  "/home-loans/mortgage-in-dubai": "/images/hero-villa-dubai.jpg",
  "/home-loans/saudi-buyers-in-dubai": "/images/hero-architecture.jpg",
  "/home-loans/buying-in-sharjah": "/images/residential-interior.jpg",
  "/home-loans/buying-in-ajman": "/images/commercial-architecture.jpg",
  "/home-loans/commercial-mortgages": "/images/commercial-architecture.jpg",
  "/home-loans": "/images/hero-villa-dubai.jpg",
};

export function MobileBottomNav() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const [activeSheet, setActiveSheet] = useState<SheetTab>(null);

  const tNav = (label: string) =>
    isArabic
      ? AR_TRANSLATIONS.nav[label as keyof typeof AR_TRANSLATIONS.nav] ?? label
      : label;

  const homeLoans =
    MAIN_NAV.find((i) => i.label === "Home Loans")?.children ?? [];
  const calculators =
    MAIN_NAV.find((i) => i.label === "Calculators")?.children ?? [];
  const refinance =
    MAIN_NAV.find((i) => i.label === "Refinance")?.children ?? [];

  const isHomeActive = pathname === "/" && !activeSheet;
  const isLoansActive =
    activeSheet === "loans" ||
    (!activeSheet && pathname.startsWith("/home-loans"));
  const isCalcActive =
    activeSheet === "calculators" ||
    (!activeSheet &&
      (pathname.startsWith("/calculators") ||
        pathname.startsWith("/eligibility")));
  const isRefiActive =
    activeSheet === "refinance" ||
    (!activeSheet && pathname.startsWith("/refinance"));
  const isMoreActive =
    activeSheet === "more" ||
    (!activeSheet &&
      (pathname.startsWith("/islamic-finance") ||
        pathname.startsWith("/about") ||
        pathname.startsWith("/contact")));

  const toggleSheet = (tab: Exclude<SheetTab, null>) => {
    setActiveSheet((prev) => (prev === tab ? null : tab));
  };

  return (
    <>
      {/* Backdrop & Slide-Up Bottom Sheet */}
      <AnimatePresence>
        {activeSheet && (
          <>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveSheet(null)}
              className="lg:hidden fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"
            />

            <motion.div
              initial={prefersReducedMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={prefersReducedMotion ? undefined : { y: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="lg:hidden fixed inset-x-3 bottom-[88px] mx-auto max-w-md z-40 bg-white rounded-[24px] border border-black/10 shadow-[0_20px_60px_rgba(0,0,0,0.28)] max-h-[70vh] flex flex-col"
            >
              {/* Drag Handle */}
              <div className="pt-3 pb-1 flex justify-center shrink-0">
                <span className="w-10 h-1 rounded-full bg-black/15" />
              </div>

              {/* Sheet Header */}
              <div className="px-5 py-3 flex items-center justify-between gap-3 border-b border-black/10 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0">
                    {activeSheet === "loans" && <Layers className="w-5 h-5" />}
                    {activeSheet === "calculators" && (
                      <Calculator className="w-5 h-5" />
                    )}
                    {activeSheet === "refinance" && (
                      <RefreshCw className="w-5 h-5" />
                    )}
                    {activeSheet === "more" && (
                      <LayoutGrid className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-heading font-bold text-lg text-black leading-tight">
                      {activeSheet === "loans" && tNav("Home Loans")}
                      {activeSheet === "calculators" && tNav("Calculators")}
                      {activeSheet === "refinance" && tNav("Refinance")}
                      {activeSheet === "more" &&
                        (isArabic ? "المزيد" : "More")}
                    </h2>
                    <p className="text-xs text-[#303030]/70 truncate mt-0.5">
                      {activeSheet === "loans" &&
                        (isArabic
                          ? "استكشف خيارات التمويل العقاري في الإمارات"
                          : "Explore mortgage options tailored to your goals in the UAE.")}
                      {activeSheet === "calculators" &&
                        (isArabic
                          ? "قدّر الأقساط الشهرية وقدرتك التمويلية"
                          : "Estimate monthly payments and borrowing capacity.")}
                      {activeSheet === "refinance" &&
                        (isArabic
                          ? "مراجعة أو نقل رهنك العقاري الحالي"
                          : "Review, transfer, or release equity from your property.")}
                      {activeSheet === "more" &&
                        (isArabic
                          ? "خدمات ومعلومات إضافية من نست باث"
                          : "Explore more services and resources from NESTPATH.")}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSheet(null)}
                  aria-label="Close panel"
                  className="w-8 h-8 rounded-lg bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sheet Scrollable List */}
              <div className="p-4 overflow-y-auto space-y-2.5">
                {activeSheet === "loans" &&
                  homeLoans.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActiveSheet(null)}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#f7f7f7] border border-black/5 hover:border-black/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0">
                          <Image
                            src={
                              LOAN_IMAGES[item.href] ||
                              "/images/hero-villa-dubai.jpg"
                            }
                            alt={item.label}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-sm text-black truncate">
                            {tNav(item.label)}
                          </p>
                          {!isArabic && (
                            <p className="text-xs text-[#303030]/75 line-clamp-1 mt-0.5">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#303030]/50 shrink-0 rtl:rotate-180" />
                    </Link>
                  ))}

                {activeSheet === "calculators" && (
                  <>
                    {calculators.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setActiveSheet(null)}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f7f7f7] border border-black/5 hover:border-black/20 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-xl bg-white border border-black/10 flex items-center justify-center text-black shrink-0">
                            <Calculator className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-heading font-bold text-sm text-black">
                              {tNav(item.label)}
                            </p>
                            {!isArabic && (
                              <p className="text-xs text-[#303030]/75 line-clamp-1 mt-0.5">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#303030]/50 shrink-0 rtl:rotate-180" />
                      </Link>
                    ))}
                    <Link
                      href="/eligibility"
                      onClick={() => setActiveSheet(null)}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-black text-white"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-sm text-white">
                            {isArabic
                              ? AR_TRANSLATIONS.nav.eligibility
                              : "Check My Eligibility"}
                          </p>
                          <p className="text-xs text-white/70 mt-0.5">
                            {isArabic
                              ? "استبيان سريع في دقيقتين"
                              : "2-minute guided mortgage check"}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-white/70 shrink-0 rtl:rotate-180" />
                    </Link>
                  </>
                )}

                {activeSheet === "refinance" &&
                  refinance.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActiveSheet(null)}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f7f7f7] border border-black/5 hover:border-black/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-white border border-black/10 flex items-center justify-center text-black shrink-0">
                          <RefreshCw className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-sm text-black">
                            {tNav(item.label)}
                          </p>
                          {!isArabic && (
                            <p className="text-xs text-[#303030]/75 line-clamp-1 mt-0.5">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#303030]/50 shrink-0 rtl:rotate-180" />
                    </Link>
                  ))}

                {activeSheet === "more" && (
                  <>
                    <MoreSheetRow
                      href="/about"
                      icon={<Layers className="w-4 h-4" />}
                      title={tNav("About NESTPATH")}
                      subtitle={
                        isArabic
                          ? "رسالتنا ورؤيتنا وقيادتنا"
                          : "Our mission, vision & leadership"
                      }
                      onClose={() => setActiveSheet(null)}
                    />
                    <MoreSheetRow
                      href="/islamic-finance"
                      icon={<MoonStar className="w-4 h-4" />}
                      title={tNav("Islamic Finance")}
                      subtitle={
                        isArabic
                          ? "تمويل عقاري متوافق مع الشريعة"
                          : "Sharia-compliant home financing"
                      }
                      onClose={() => setActiveSheet(null)}
                    />
                    <MoreSheetRow
                      href="/about/faqs"
                      icon={<HelpCircle className="w-4 h-4" />}
                      title={tNav("FAQs")}
                      subtitle={
                        isArabic
                          ? "إجابات على الأسئلة الشائعة"
                          : "Answers to common mortgage questions"
                      }
                      onClose={() => setActiveSheet(null)}
                    />
                    <MoreSheetRow
                      href="/about/careers"
                      icon={<Briefcase className="w-4 h-4" />}
                      title={tNav("Careers")}
                      subtitle={
                        isArabic
                          ? "فرص العمل في نست باث"
                          : "Explore opportunities with NESTPATH"
                      }
                      onClose={() => setActiveSheet(null)}
                    />
                    <MoreSheetRow
                      href="/contact"
                      icon={<Phone className="w-4 h-4" />}
                      title={tNav("Contact Us")}
                      subtitle={
                        isArabic
                          ? "تواصل مباشرة مع فريقنا"
                          : "Get in touch with our team"
                      }
                      onClose={() => setActiveSheet(null)}
                    />
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActiveSheet(null)}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f7f7f7] border border-black/5 hover:border-black/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-white border border-black/10 flex items-center justify-center shrink-0">
                          <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-sm text-black">
                            {isArabic
                              ? AR_TRANSLATIONS.nav.whatsappAdvisor
                              : "WhatsApp Advisor"}
                          </p>
                          <p className="text-xs text-[#303030]/75 mt-0.5">
                            {SITE_CONFIG.phoneDisplay}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#303030]/50 shrink-0 rtl:rotate-180" />
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating iOS-Style Pill Bottom Navigation Bar (Mobile & Tablet only) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-3 inset-x-3 mx-auto max-w-md z-50 bg-white/95 backdrop-blur-xl rounded-2xl border border-black/10 shadow-[0_14px_40px_rgba(0,0,0,0.22)]"
      >
        <div className="grid grid-cols-5 gap-1 p-1.5 h-[62px]">
          <Link
            href="/"
            onClick={() => setActiveSheet(null)}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
              isHomeActive
                ? "bg-black text-white"
                : "text-[#303030]/80 hover:text-black"
            }`}
          >
            <Home className="w-4 h-4" strokeWidth={1.9} />
            <span className="text-[10px] font-medium leading-none">
              {isArabic ? "الرئيسية" : "Home"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => toggleSheet("loans")}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
              isLoansActive
                ? "bg-black text-white"
                : "text-[#303030]/80 hover:text-black"
            }`}
          >
            <Layers className="w-4 h-4" strokeWidth={1.9} />
            <span className="text-[10px] font-medium leading-none">
              {isArabic ? "التمويل" : "Loans"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleSheet("calculators")}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
              isCalcActive
                ? "bg-black text-white"
                : "text-[#303030]/80 hover:text-black"
            }`}
          >
            <Calculator className="w-4 h-4" strokeWidth={1.9} />
            <span className="text-[10px] font-medium leading-none">
              {isArabic ? "الحاسبات" : "Calculators"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleSheet("refinance")}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
              isRefiActive
                ? "bg-black text-white"
                : "text-[#303030]/80 hover:text-black"
            }`}
          >
            <RefreshCw className="w-4 h-4" strokeWidth={1.9} />
            <span className="text-[10px] font-medium leading-none">
              {isArabic ? "إعادة التمويل" : "Refinance"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleSheet("more")}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
              isMoreActive
                ? "bg-black text-white"
                : "text-[#303030]/80 hover:text-black"
            }`}
          >
            <LayoutGrid className="w-4 h-4" strokeWidth={1.9} />
            <span className="text-[10px] font-medium leading-none">
              {isArabic ? "المزيد" : "More"}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}

function MoreSheetRow({
  href,
  icon,
  title,
  subtitle,
  onClose,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClose: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f7f7f7] border border-black/5 hover:border-black/20 transition-colors"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-10 h-10 rounded-xl bg-white border border-black/10 flex items-center justify-center text-black shrink-0">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="font-heading font-bold text-sm text-black">{title}</p>
          <p className="text-xs text-[#303030]/75 line-clamp-1 mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-[#303030]/50 shrink-0 rtl:rotate-180" />
    </Link>
  );
}

