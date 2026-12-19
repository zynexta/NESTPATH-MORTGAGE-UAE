import Link from "next/link";
import { Phone, Clock, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="bg-[#303030] text-white text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-medium tracking-wide uppercase text-[11px] text-white/90 truncate">
            Mortgage Brokers in the UAE · A Clear Path Home
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-white/70">
            <Clock className="w-3 h-3" />
            {SITE_CONFIG.officeHours}
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-medium text-white hover:underline underline-offset-4"
          >
            <span>Speak to an Advisor</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

