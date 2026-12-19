import {
  Compass,
  Layers,
  FileCheck2,
  KeyRound,
  Building2,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const TRUST_PILLARS = [
  {
    icon: Compass,
    title: "Personalised Mortgage Guidance",
    description:
      "Every buyer's residency, income structure, and timeline is different. We tailor our guidance to your exact financial profile.",
  },
  {
    icon: Layers,
    title: "Understanding Available Options",
    description:
      "Compare fixed, variable, and Sharia-compliant Islamic financing structures with clear explanations of fees and terms.",
  },
  {
    icon: FileCheck2,
    title: "Support Through Documentation",
    description:
      "From salary certificates and bank statements to corporate financials, we help organise clean, lender-ready files.",
  },
  {
    icon: Building2,
    title: "Access to Relevant Solutions",
    description:
      "Navigate resident, non-resident, off-plan handover, commercial, and refinancing pathways across the UAE.",
  },
  {
    icon: KeyRound,
    title: "Guidance to Key Handover",
    description:
      "Structured coordination through pre-approval, independent valuation, Final Offer Letter, and property transfer.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-[#303030] text-white py-20 lg:py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why NESTPATH"
              title="Expert mortgage guidance, from first conversation to keys."
              description="Property financing in the UAE involves strict Central Bank ratios, lender-specific policies, and tight transfer timelines. We bring clarity to every stage."
              tone="dark"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {TRUST_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white text-black p-6 sm:p-7 rounded-xl border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.24)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 bg-[#f7f7f7] border border-black/10 rounded-lg flex items-center justify-center text-black">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-heading font-bold text-xs tracking-[0.18em] text-[#303030]/40">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-black leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#303030]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* 6th Card: Black Philosophy Card */}
            <div className="bg-black text-white p-6 sm:p-7 rounded-xl border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.28)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
                    Our Philosophy
                  </span>
                  <span className="font-heading font-bold text-xs tracking-[0.18em] text-white/40">
                    06
                  </span>
                </div>
                <p className="font-heading font-bold text-2xl text-white leading-tight">
                  &ldquo;A clear path home.&rdquo;
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-white/15 text-xs text-white/65 leading-relaxed">
                Transparent communication without jargon or guesswork.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
