import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | NESTPATH Mortgage Brokers",
  description:
    "Speak with a NESTPATH mortgage advisor in the UAE by phone, WhatsApp, or consultation request.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-black text-white pt-28 pb-14 sm:pt-32 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact Us" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Speak With Our Team
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Contact NESTPATH
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Whether you are exploring your first pre-approval, comparing Islamic and conventional structures, or reviewing a refinance, our advisory desk is ready to assist.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-black/15 p-7 space-y-6">
              <h2 className="font-heading font-bold text-2xl text-black">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm text-[#303030]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-1 text-black shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#303030]/60">
                      Phone
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-medium text-black hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-1 text-black shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#303030]/60">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium text-black hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 mt-1 text-black shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#303030]/60">
                      Office Hours
                    </p>
                    <p className="font-medium text-black">{SITE_CONFIG.officeHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-black shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#303030]/60">
                      Office Address
                    </p>
                    <p className="font-medium text-black">
                      {SITE_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10">
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#303030] text-white text-sm font-medium hover:bg-black transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

