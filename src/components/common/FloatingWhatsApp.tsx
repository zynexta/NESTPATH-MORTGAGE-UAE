import React from "react";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NESTPATH on WhatsApp"
      className="fixed bottom-[90px] right-4 lg:bottom-6 lg:right-6 z-30 w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.2)] flex items-center justify-center hover:scale-105 hover:shadow-[0_16px_40px_rgba(0,0,0,0.28)] transition-all duration-200"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" color="#25D366" />
    </a>
  );
}

