import { SectionHeading } from "@/components/common/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Speak to an advisor",
    description:
      "Share your residency status, income profile, and property goals in a straightforward initial conversation.",
  },
  {
    number: "02",
    title: "Understand your options",
    description:
      "Review suitable conventional and Islamic structures, realistic borrowing limits, and full transaction costs.",
  },
  {
    number: "03",
    title: "Find your property",
    description:
      "Shop with confidence backed by a clear pre-approval, then coordinate valuation and final offer terms.",
  },
  {
    number: "04",
    title: "Move towards your new home",
    description:
      "Complete mortgage registration and property transfer smoothly with dedicated support through to keys.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Your journey home, made clearer."
          description="A structured four-step advisory process designed to remove uncertainty before you commit."
          className="mb-14"
        />

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative">
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-black/15" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="relative pl-10 lg:pl-0 border-l lg:border-l-0 border-black/15 pb-6 lg:pb-0 last:pb-0"
              >
                <div className="absolute -left-[13px] lg:static top-0 w-6 h-6 lg:w-12 lg:h-12 bg-black text-white flex items-center justify-center font-heading font-bold text-xs lg:text-sm mb-5">
                  {step.number}
                </div>
                <h3 className="font-heading font-bold text-xl text-black">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#303030]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

