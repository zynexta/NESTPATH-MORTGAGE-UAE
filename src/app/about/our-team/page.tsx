import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TEAM_PLACEHOLDERS } from "@/data/site";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Our Team | NESTPATH Mortgage Brokers",
  description:
    "Meet the mortgage advisory specialists at NESTPATH supporting residential, non-resident, and commercial buyers in the UAE.",
};

export default function OurTeamPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "About Us", href: "/about/our-history" }, { label: "Our Team" }]}
            tone="dark"
          />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Advisory Specialists
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-[1.08]">
            Our Team
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Official team member names, portraits, and credentials will be added here. Every client is paired with a dedicated advisor throughout their transaction.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_PLACEHOLDERS.map((member, index) => (
            <div
              key={index}
              className="border border-black/15 p-7 flex flex-col justify-between bg-white"
            >
              <div>
                <div className="aspect-[4/3] bg-[#f7f7f7] border border-black/10 flex flex-col items-center justify-center mb-6">
                  <span className="font-heading font-bold text-3xl text-[#303030]/40">
                    {member.initials}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/50 mt-2">
                    Portrait Placeholder
                  </span>
                </div>
                <h2 className="font-heading font-bold text-xl text-black">
                  {member.name}
                </h2>
                <p className="text-sm font-medium text-[#303030] mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-[#303030]/80 mt-3 leading-relaxed">
                  {member.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

