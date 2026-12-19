import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TESTIMONIAL_PLACEHOLDERS } from "@/data/site";

export function Testimonials() {
  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-28 border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Experiences"
          title="Trusted by buyers across the UAE."
          description="Authentic client reviews will be published in this section once supplied and verified by NESTPATH."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-black/15 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-black/25 mb-4" />
                <p className="text-sm sm:text-base text-[#303030] leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/10">
                <p className="font-heading font-bold text-sm text-black">
                  {item.clientLabel}
                </p>
                <p className="text-xs text-[#303030]/65 mt-0.5">{item.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

