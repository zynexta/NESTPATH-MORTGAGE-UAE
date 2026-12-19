import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EnquiryForm } from "@/components/common/EnquiryForm";

export const metadata: Metadata = {
  title: "Careers | NESTPATH Mortgage Brokers",
  description:
    "Explore career opportunities in UAE mortgage advisory and operations at NESTPATH.",
};

const OPEN_ROLES = [
  {
    title: "Mortgage Advisor (UAE)",
    type: "Full-Time · Advisory",
    summary:
      "Guide residential and investor clients through pre-approval, lender comparison, and property transfer.",
  },
  {
    title: "Mortgage Operations & Case Coordinator",
    type: "Full-Time · Operations",
    summary:
      "Manage bank submissions, valuation scheduling, and documentation quality control.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "About Us", href: "/about/our-history" }, { label: "Careers" }]}
            tone="dark"
          />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Join NESTPATH
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            Careers at NESTPATH
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            We value precision, client clarity, and ethical financial guidance. Explore indicative roles or express your interest below.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-heading font-bold text-2xl text-black">
              Areas of Interest
            </h2>
            <p className="text-sm text-[#303030]/80 leading-relaxed">
              Current active openings will be listed here by NESTPATH HR. We welcome introductions from experienced UAE mortgage professionals.
            </p>
            <div className="space-y-4 pt-2">
              {OPEN_ROLES.map((role) => (
                <div key={role.title} className="border border-black/15 p-6 bg-[#f7f7f7]">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#303030]/60">
                    {role.type}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-black mt-1">
                    {role.title}
                  </h3>
                  <p className="text-sm text-[#303030]/80 mt-2">{role.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultTopic="Careers / Talent Introduction"
              heading="Introduce Yourself"
            />
          </div>
        </div>
      </section>
    </>
  );
}

