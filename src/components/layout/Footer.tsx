import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { NestpathLogo } from "@/components/common/NestpathLogo";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#303030] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <NestpathLogo variant="horizontal" tone="light" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              NESTPATH Mortgage Brokers provides clear, structured mortgage guidance across the UAE—supporting residents, non-residents, and investors from initial pre-approval to key handover.
            </p>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-white/50">
              A clear path home.
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black text-xs font-medium hover:bg-white/90 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Home Loans */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-white/55 mb-4">
              Home Loans
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/home-loans/first-home" className="hover:text-white transition-colors">
                  First Home
                </Link>
              </li>
              <li>
                <Link href="/home-loans/off-plan-handover" className="hover:text-white transition-colors">
                  Off-Plan & Handover
                </Link>
              </li>
              <li>
                <Link href="/home-loans/non-resident" className="hover:text-white transition-colors">
                  Non-Resident Mortgages
                </Link>
              </li>
              <li>
                <Link href="/home-loans/mortgage-in-dubai" className="hover:text-white transition-colors">
                  Mortgage in Dubai
                </Link>
              </li>
              <li>
                <Link href="/home-loans/saudi-buyers-in-dubai" className="hover:text-white transition-colors">
                  Saudi Buyers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/home-loans/commercial-mortgages" className="hover:text-white transition-colors">
                  Commercial Mortgages
                </Link>
              </li>
              <li>
                <Link href="/home-loans" className="hover:text-white transition-colors">
                  All Mortgage Options
                </Link>
              </li>
            </ul>
          </div>

          {/* Refinance & Tools */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-white/55 mb-4">
              Refinance & Tools
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/refinance/buyout-mortgage-transfer" className="hover:text-white transition-colors">
                  Buyout & Transfer
                </Link>
              </li>
              <li>
                <Link href="/refinance/equity-release" className="hover:text-white transition-colors">
                  Equity Release
                </Link>
              </li>
              <li>
                <Link href="/islamic-finance" className="hover:text-white transition-colors">
                  Islamic Finance
                </Link>
              </li>
              <li>
                <Link href="/calculators/mortgage-calculator" className="hover:text-white transition-colors">
                  Mortgage Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/eligibility-calculator" className="hover:text-white transition-colors">
                  Eligibility Calculator
                </Link>
              </li>
              <li>
                <Link href="/eligibility" className="hover:text-white transition-colors">
                  Check My Eligibility
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-white/55 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about/our-history" className="hover:text-white transition-colors">
                  Our History
                </Link>
              </li>
              <li>
                <Link href="/about/our-team" className="hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/about/faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about/blog" className="hover:text-white transition-colors">
                  Blog & Insights
                </Link>
              </li>
              <li>
                <Link href="/about/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-white/55 mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
                <span className="text-xs leading-relaxed text-white/70">
                  {SITE_CONFIG.officeAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <div className="space-y-1">
            <p>
              © 2026 NESTPATH Mortgage Brokers. All rights reserved.
            </p>
            <p className="text-[11px] text-white/45">
              {SITE_CONFIG.tradeLicensePlaceholder} · Mortgage calculators provide illustrative estimates only and do not constitute a formal financing offer.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
