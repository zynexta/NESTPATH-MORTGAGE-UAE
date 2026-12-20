import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PARTNER_PLACEHOLDERS } from "@/data/site";
import { EnquiryForm } from "@/components/common/EnquiryForm";

export const metadata: Metadata = {
  title: "Partners | UAE Banking & Real Estate Network",
  description:
    "Explore NESTPATH's UAE banking, Islamic finance, valuation, and real estate partner ecosystem.",
};

export default function PartnersPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Partners" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Lender &amp; Industry Ecosystem
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            Trusted Partners
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            NESTPATH collaborates across conventional banks, Islamic financial institutions, property developers, and RICS-accredited valuers. Official partner logos will be displayed upon formal approval.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_PLACEHOLDERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-2xl border border-black/15 bg-[#f7f7f7] p-8 flex flex-col justify-between min-h-[160px]"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/60">
                  {partner.category}
                </span>
                <h2 className="font-heading font-bold text-xl text-black mt-3">
                  {partner.name}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultTopic="Partnership / Referral Enquiry"
            heading="Partner With NESTPATH"
          />
        </div>
      </section>
    </>
  );
}

