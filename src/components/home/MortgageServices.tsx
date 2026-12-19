import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const SOLUTIONS = [
  {
    title: "First-Time Buyers",
    description:
      "Structured pre-approval, down payment planning, and step-by-step guidance for your first UAE home.",
    href: "/home-loans/first-home",
    image: "/images/residential-interior.jpg",
    tag: "Resident & National",
  },
  {
    title: "Ready Property Mortgages",
    description:
      "Financing for completed villas, townhouses, and apartments across Dubai, Sharjah, Ajman, and the UAE.",
    href: "/home-loans/mortgage-in-dubai",
    image: "/images/hero-architecture.jpg",
    tag: "Ready Properties",
  },
  {
    title: "Off-Plan & Handover",
    description:
      "Navigate developer-approved banks and arrange timely completion financing ahead of property handover.",
    href: "/home-loans/off-plan-handover",
    image: "/images/dubai-skyline.jpg",
    tag: "Under Construction",
  },
  {
    title: "Non-Resident Mortgages",
    description:
      "Cross-border mortgage structuring for overseas buyers and GCC investors purchasing UAE real estate.",
    href: "/home-loans/non-resident",
    image: "/images/hero-architecture.jpg",
    tag: "International",
  },
  {
    title: "Refinancing & Equity Release",
    description:
      "Review existing mortgage rates, transfer your loan, or unlock capital tied up in your property.",
    href: "/refinance/buyout-mortgage-transfer",
    image: "/images/residential-interior.jpg",
    tag: "Buyout & Equity",
  },
  {
    title: "Commercial Mortgages",
    description:
      "Tailored financing structures for offices, retail spaces, warehouses, and business premises.",
    href: "/home-loans/commercial-mortgages",
    image: "/images/commercial-architecture.jpg",
    tag: "Business Assets",
  },
];

export function MortgageServices() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Mortgage Solutions"
            title="A mortgage for every situation."
            description="Whether you are purchasing your first apartment, transferring an existing facility, or investing from abroad, explore dedicated pathways built around UAE lending rules."
          />
          <Link
            href="/home-loans"
            className="inline-flex items-center gap-2 text-sm font-medium text-black border-b border-black pb-1 hover:opacity-70 transition-opacity shrink-0"
          >
            <span>Explore All Mortgage Options</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group border border-black/15 bg-white hover:border-black transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#f7f7f7]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-white text-black text-[11px] font-medium uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-xl text-black">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#303030]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-medium text-black">
                  <span>Explore more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

