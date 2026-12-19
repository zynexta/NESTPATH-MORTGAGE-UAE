"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { MAIN_NAV, SITE_CONFIG } from "@/data/site";
import { NestpathLogo } from "@/components/common/NestpathLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
          : "bg-white border-b border-black/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo: Full horizontal on desktop, monogram + compact on small mobile */}
          <Link href="/" className="shrink-0" aria-label="NESTPATH Home">
            <span className="hidden sm:inline-flex">
              <NestpathLogo variant="horizontal" tone="dark" />
            </span>
            <span className="inline-flex sm:hidden items-center gap-2">
              <NestpathLogo variant="monogram" tone="dark" className="h-7 w-auto" />
              <span className="font-heading font-extrabold text-sm tracking-wide text-black">
                NESTPATH
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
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
                    className={`px-3 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-black underline underline-offset-8 decoration-2"
                        : "text-[#303030] hover:text-black"
                    }`}
                  >
                    {item.label}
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
                    className={`inline-flex items-center gap-1 px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-black underline underline-offset-8 decoration-2"
                        : "text-[#303030] hover:text-black"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && item.children && (
                    <div className="absolute left-0 top-full pt-2 w-[340px] z-50">
                      <div className="bg-white border border-black/15 shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 hover:bg-[#f7f7f7] transition-colors group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-black">
                                {child.label}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <p className="text-xs text-[#303030]/70 mt-0.5 line-clamp-1">
                              {child.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-black/25 text-black hover:bg-[#f7f7f7] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/eligibility"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-black text-white hover:bg-[#303030] transition-colors"
            >
              <span>Check My Eligibility</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/eligibility"
              className="px-3 py-1.5 text-xs font-medium bg-black text-white"
            >
              Eligibility
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-2 border border-black/20 text-black hover:bg-[#f7f7f7] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-black/10 max-h-[calc(100vh-7rem)] overflow-y-auto">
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
                    {item.label}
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
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isExpanded && item.children && (
                    <div className="pb-3 pl-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 px-2 text-sm text-[#303030] hover:text-black"
                        >
                          {child.label}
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
                className="flex items-center justify-center gap-2 py-3 px-4 border border-black text-sm font-medium text-black"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Advisor</span>
              </a>
              <Link
                href="/eligibility"
                className="flex items-center justify-center gap-2 py-3 px-4 bg-black text-white text-sm font-medium"
              >
                <span>Check My Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
