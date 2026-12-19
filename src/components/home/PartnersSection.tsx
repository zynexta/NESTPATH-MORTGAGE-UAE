import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PARTNER_PLACEHOLDERS } from "@/data/site";

export function PartnersSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Lender & Industry Network"
            title="Connecting you with relevant UAE financial institutions."
            description="Official partner bank and real estate institution logos will appear here upon formal approval."
          />
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity shrink-0"
          >
            <span>View Partner Network</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {PARTNER_PLACEHOLDERS.map((partner) => (
            <div
              key={partner.name}
              className="border border-black/15 bg-[#f7f7f7] p-5 flex flex-col items-center justify-center text-center min-h-[116px]"
            >
              <span className="font-heading font-bold text-xs text-black">
                {partner.name}
              </span>
              <span className="text-[11px] text-[#303030]/65 mt-1.5">
                {partner.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

