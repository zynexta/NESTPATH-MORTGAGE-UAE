import { SectionHeading } from "@/components/common/SectionHeading";

const HIGHLIGHTS = [
  {
    code: "01",
    title: "Clarity Before Commitment",
    description:
      "We map out down payments, land department fees, valuation charges, and monthly obligations before you sign an MOU.",
  },
  {
    code: "02",
    title: "Resident & Non-Resident Reach",
    description:
      "Structured guidance across Dubai, Sharjah, Ajman, and wider UAE communities—for local residents and overseas investors alike.",
  },
  {
    code: "03",
    title: "Conventional & Islamic Parity",
    description:
      "Side-by-side comparison of fixed-rate, EIBOR-linked variable, and Sharia-compliant Ijara or Murabaha options.",
  },
  {
    code: "04",
    title: "Disciplined File Preparation",
    description:
      "Clean, complete documentation packages reduce back-and-forth with bank underwriting and keep transfer timelines on track.",
  },
];

export function CompanyHighlights() {
  return (
    <section className="bg-[#f7f7f7] py-20 lg:py-24 border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The NESTPATH Standard"
          title="Built around transparency, precision, and pace."
          description="Instead of headline promises, we focus on the fundamentals that move a UAE mortgage from application to transfer."
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.code}
              className="bg-white border border-black/15 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-heading font-bold text-xs tracking-[0.2em] text-[#303030]/50">
                  {item.code}
                </span>
                <h3 className="font-heading font-bold text-lg text-black mt-3">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#303030]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-px w-10 bg-black" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

