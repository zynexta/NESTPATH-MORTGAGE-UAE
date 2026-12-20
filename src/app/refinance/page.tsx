import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Mortgage Refinance & Equity Release UAE",
  description:
    "Review your existing UAE mortgage, transfer to a new lender, or unlock equity from your property with NESTPATH Mortgage Brokers.",
};

export default function RefinanceHubPage() {
  const refinanceServices = Object.values(SERVICES_DATA).filter(
    (s) => s.category === "refinance"
  );

  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Refinance" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Existing Mortgage Solutions
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            Mortgage Refinancing &amp; Equity Release
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Evaluate whether transferring an existing UAE mortgage or releasing built-up property equity aligns with your financial goals.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {refinanceServices.map((service) => (
            <Link
              key={service.slug}
              href={`/refinance/${service.slug}`}
              className="rounded-2xl border border-black/15 p-8 hover:border-black transition-colors group flex flex-col justify-between bg-white"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/60 mb-2">
                  {service.eyebrow}
                </p>
                <h2 className="font-heading font-bold text-2xl text-black">
                  {service.title}
                </h2>
                <p className="mt-3 text-base text-[#303030]/80 leading-relaxed">
                  {service.subtitle}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-sm font-medium text-black">
                <span>Explore {service.title}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

