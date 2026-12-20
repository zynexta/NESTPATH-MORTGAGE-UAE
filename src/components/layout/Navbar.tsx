"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { MAIN_NAV, SITE_CONFIG } from "@/data/site";
import { NestpathLogo } from "@/components/common/NestpathLogo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

export function Navbar() {
  const pathname = usePathname();
  const { isArabic, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const tNav = (label: string) =>
    isArabic
      ? AR_TRANSLATIONS.nav[label as keyof typeof AR_TRANSLATIONS.nav] ?? label
      : label;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#1a1a1a]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
          : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 lg:h-24 flex items-center justify-between gap-3 sm:gap-4">
          {/* Left: White Logo + Subtle Vertical Divider */}
          <div className="flex items-center gap-5 shrink-0">
            <Link href="/" className="shrink-0" aria-label="NESTPATH Home">
              <span className="hidden sm:inline-flex">
                <NestpathLogo variant="horizontal" tone="light" />
              </span>
              <span className="inline-flex sm:hidden items-center gap-2">
                <NestpathLogo variant="monogram" tone="light" className="h-7 w-auto" />
                <span className="font-heading font-extrabold text-sm tracking-wide text-white">
                  NESTPATH
                </span>
              </span>
            </Link>
            <span
              className="hidden xl:block h-7 w-px bg-white/25"
              aria-hidden="true"
            />
          </div>

          {/* Center: White Rectangular Navigation Bar with Subtle Radius */}
          <nav
            className="hidden lg:flex items-center bg-white rounded-xl p-2 shadow-[0_8px_28px_rgba(0,0,0,0.18)] gap-0.5"
            aria-label="Main Navigation"
          >
            {MAIN_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-black text-white"
                        : "text-[#303030] hover:text-black hover:bg-black/5"
                    }`}
                  >
                    {tNav(item.label)}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-black text-white"
                        : "text-[#303030] hover:text-black hover:bg-black/5"
                    }`}
                  >
                    <span>{tNav(item.label)}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && item.children && (
                    <div className="absolute start-0 top-full pt-3 w-[340px] z-50">
                      <div className="bg-white rounded-2xl border border-black/10 shadow-[0_18px_44px_rgba(0,0,0,0.16)] p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-[#f7f7f7] transition-colors group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-black">
                                {tNav(child.label)}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                            </div>
                            {!isArabic && (
                              <p className="text-xs text-[#303030]/70 mt-0.5 line-clamp-1">
                                {child.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Compact EN/AR Sliding Toggle + WhatsApp + Check My Eligibility (Uniform h-10 Alignment) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              dir="ltr"
              aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
              className="relative h-10 inline-flex items-center p-1 rounded-lg bg-white/12 border border-white/25 backdrop-blur-sm cursor-pointer select-none"
            >
              <span
                className={`absolute top-1 bottom-1 left-1 w-8 rounded-[6px] bg-white shadow-sm transition-transform duration-200 ease-out ${
                  isArabic ? "translate-x-8" : "translate-x-0"
                }`}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 w-8 h-full flex items-center justify-center text-[11px] font-heading font-bold transition-colors duration-200 ${
                  !isArabic ? "text-black" : "text-white/80"
                }`}
              >
                EN
              </span>
              <span
                className={`relative z-10 w-8 h-full flex items-center justify-center text-[11px] font-heading font-bold transition-colors duration-200 ${
                  isArabic ? "text-black" : "text-white/80"
                }`}
              >
                AR
              </span>
            </button>

            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 inline-flex items-center gap-2 px-3.5 rounded-lg border border-white/40 bg-white/[0.08] backdrop-blur-sm text-white text-[13px] font-medium hover:bg-white hover:text-black hover:border-white transition-all duration-200 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" color="#25D366" />
              <span>{isArabic ? tNav("whatsapp") : "WhatsApp"}</span>
            </a>

            <Link
              href="/eligibility"
              className="group h-10 inline-flex items-center gap-2 px-4 rounded-lg bg-black border border-white/20 text-white text-[13px] font-medium hover:bg-[#1e1e1e] transition-all duration-200 whitespace-nowrap"
            >
              <span>{isArabic ? tNav("eligibility") : "Check My Eligibility"}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              dir="ltr"
              aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
              className="relative h-9 inline-flex items-center p-0.5 rounded-lg bg-white/15 border border-white/30 backdrop-blur-sm cursor-pointer select-none"
            >
              <span
                className={`absolute top-0.5 bottom-0.5 left-0.5 w-7 rounded-[6px] bg-white shadow-sm transition-transform duration-200 ease-out ${
                  isArabic ? "translate-x-7" : "translate-x-0"
                }`}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 w-7 h-full flex items-center justify-center text-[10px] font-heading font-bold transition-colors duration-200 ${
                  !isArabic ? "text-black" : "text-white/85"
                }`}
              >
                EN
              </span>
              <span
                className={`relative z-10 w-7 h-full flex items-center justify-center text-[10px] font-heading font-bold transition-colors duration-200 ${
                  isArabic ? "text-black" : "text-white/85"
                }`}
              >
                AR
              </span>
            </button>
            <Link
              href="/eligibility"
              className="h-9 inline-flex items-center px-3 rounded-lg border border-white/40 bg-white/10 text-xs font-medium text-white"
            >
              {isArabic ? tNav("eligibilityShort") : "Eligibility"}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-white/30 bg-black/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-black/10 max-h-[calc(100vh-5rem)] overflow-y-auto shadow-2xl">
          <div className="px-4 py-4 space-y-1">
            {MAIN_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 px-2 text-sm font-medium text-black border-b border-black/10"
                  >
                    {tNav(item.label)}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="border-b border-black/10">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(isExpanded ? null : item.label)
                    }
                    className="w-full flex items-center justify-between py-3 px-2 text-sm font-medium text-black cursor-pointer"
                  >
                    <span>{tNav(item.label)}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isExpanded && item.children && (
                    <div className="pb-3 ps-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 px-2 text-sm text-[#303030] hover:text-black"
                        >
                          {tNav(child.label)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-black text-sm font-medium text-black"
              >
                <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                <span>{tNav("whatsappAdvisor")}</span>
              </a>
              <Link
                href="/eligibility"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-black text-white text-sm font-medium"
              >
                <span>{tNav("eligibility")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
