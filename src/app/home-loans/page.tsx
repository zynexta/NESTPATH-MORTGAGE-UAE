import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "All Mortgage Options in the UAE",
  description:
    "Explore NESTPATH home loan pathways across Dubai, Sharjah, Ajman, off-plan handovers, non-resident mortgages, and commercial property finance.",
};

export default function HomeLoansHubPage() {
  const homeLoanServices = Object.values(SERVICES_DATA).filter(
    (s) => s.category === "home-loans"
  );

  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home Loans" }]} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            UAE Property Financing
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            All Mortgage Options
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Compare residential, off-plan, non-resident, emirate-specific, and commercial mortgage pathways structured around UAE lending guidelines.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeLoanServices.map((service) => (
              <Link
                key={service.slug}
                href={`/home-loans/${service.slug}`}
                className="rounded-2xl border border-black/15 p-7 hover:border-black transition-colors group flex flex-col justify-between bg-white"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/60 mb-2">
                    {service.eyebrow}
                  </p>
                  <h2 className="font-heading font-bold text-xl text-black">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#303030]/80 leading-relaxed">
                    {service.subtitle}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-medium text-black">
                  <span>View Mortgage Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

