import Link from "next/link";
import { MessageCircle, ArrowRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { NestpathMonogram } from "@/components/common/NestpathLogo";

export function WhatsAppCTA() {
  return (
    <section className="bg-black text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              Direct Advisory Channel
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-white">
              Have a property in mind? Message an advisor directly on WhatsApp.
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Skip lengthy call queues. Share your residency status, target property price, or refinancing question on WhatsApp and receive clear, practical guidance on your next step.
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-white shrink-0" />
                <span>Quick sanity-check on down payment and DBR requirements</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-white shrink-0" />
                <span>Checklist of documents tailored to salaried, self-employed, or non-resident buyers</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Chat</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/35 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                <span>Schedule a Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Minimal Mobile Communication Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-[#303030] border border-white/15 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-white flex items-center justify-center">
                    <NestpathMonogram tone="dark" className="h-5 w-auto" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-sm text-white">
                      NESTPATH Advisory
                    </p>
                    <p className="text-[11px] text-white/60">
                      UAE Mortgage Desk
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-widest px-2 py-1 border border-white/25 text-white/75">
                  Direct
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-black/40 border border-white/10 p-3.5 text-white/85 leading-relaxed">
                  &ldquo;Hi NESTPATH, I&apos;m a UAE resident looking at a 2.2M AED apartment in Dubai. What down payment should I budget?&rdquo;
                </div>
                <div className="bg-white text-black p-3.5 leading-relaxed ml-4">
                  <p className="font-medium mb-1">NESTPATH Advisor</p>
                  <p className="text-[#303030]">
                    For a first residential purchase under AED 5M as an expat resident, typical minimum down payment is 20% (AED 440,000), plus ~6–7% for DLD &amp; transaction fees. Let&apos;s review your DBR to confirm borrowing capacity.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] text-white/55">
                <span>{SITE_CONFIG.officeHours}</span>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

