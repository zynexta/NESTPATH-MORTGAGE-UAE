import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TEAM_PLACEHOLDERS } from "@/data/site";

export function TeamSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Advisory Team"
            title="Dedicated specialists guiding your transaction."
            description="Official NESTPATH advisor profiles and photography will be updated here. Every client works with a dedicated point of contact from initial call to transfer."
          />
          <Link
            href="/about/our-team"
            className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity shrink-0"
          >
            <span>Meet Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_PLACEHOLDERS.map((member, index) => (
            <div
              key={index}
              className="border border-black/15 bg-white p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#f7f7f7] border border-black/10 flex flex-col items-center justify-center mb-6">
                  <span className="font-heading font-bold text-3xl text-[#303030]/40">
                    {member.initials}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/50 mt-2">
                    Advisor Portrait Placeholder
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-black">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-[#303030] mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-[#303030]/75 mt-3 leading-relaxed">
                  {member.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

