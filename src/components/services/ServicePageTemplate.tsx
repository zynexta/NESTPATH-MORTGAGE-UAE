import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileText, MessageCircle } from "lucide-react";
import { ServicePageData } from "@/types/mortgage";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SITE_CONFIG } from "@/data/site";

export function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const categoryLabel =
    data.category === "home-loans"
      ? "Home Loans"
      : data.category === "refinance"
        ? "Refinance"
        : "Islamic Finance";

  const categoryHref =
    data.category === "home-loans"
      ? "/home-loans"
      : data.category === "refinance"
        ? "/refinance"
        : "/islamic-finance";

  const breadcrumbItems =
    data.category === "islamic-finance"
      ? [{ label: "Islamic Finance" }]
      : [{ label: categoryLabel, href: categoryHref }, { label: data.title }];

  return (
    <>
      {/* 1 & 2. Breadcrumb + Page-Specific Hero */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={data.heroImage}
            alt={data.title}
            fill
            priority
            className="object-cover grayscale opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          <Breadcrumb items={breadcrumbItems} tone="dark" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/65 mb-3">
            {data.eyebrow}
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight text-white max-w-3xl">
            {data.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            {data.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
            <Link
              href="/eligibility"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
            >
              <span>Check My Eligibility</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/40 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp an Advisor</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3 & 4. Service Overview + Who This Service Is For */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60">
                Service Overview
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black leading-tight">
                {data.overviewHeading}
              </h2>
              {data.overviewParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#303030]/85 leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 bg-[#f7f7f7] rounded-2xl border border-black/15 p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#303030]/65 mb-4">
                Who This Service Is For
              </p>
              <ul className="space-y-3.5">
                {data.whoItIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-black">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-black" />
                    <span className="leading-relaxed text-[#303030]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Benefits & Available Options */}
      <section className="bg-[#303030] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-2">
              Key Advantages
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Structured support tailored to your goals.
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              data.benefits.length === 2 || data.benefits.length === 4
                ? "lg:grid-cols-2"
                : "lg:grid-cols-3"
            } gap-5`}
          >
            {data.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] backdrop-blur-md p-5 sm:p-6 hover:border-white/35 hover:bg-white/[0.08] transition-all duration-200"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <div className="flex items-center justify-between mb-3.5">
                  <span className="w-8 h-8 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center text-white">
                    <Check className="w-4 h-4" />
                  </span>
                  <span className="font-heading font-medium text-xs tracking-[0.14em] text-white/50">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. Eligibility Considerations + Process */}
      <section className="bg-white py-16 lg:py-24 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60">
              Eligibility Considerations
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
              What UAE lenders typically review.
            </h2>
            <ul className="space-y-3.5 pt-2">
              {data.eligibilityConsiderations.map((point) => (
                <li
                  key={point}
                  className="p-4 rounded-xl border border-black/10 bg-[#f7f7f7] text-sm text-[#303030] leading-relaxed"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60">
              Process
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
              How it works with NESTPATH.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {data.processSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className={`rounded-2xl border border-black/15 p-6 bg-white ${
                    data.processSteps.length === 3 && idx === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="inline-block px-2.5 py-1 rounded-md bg-black text-white font-heading font-bold text-xs mb-3">
                    {step.step}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-black">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#303030]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Required Documentation & Enquiry Form */}
      <section className="bg-[#f7f7f7] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
                Preparation Checklist
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
                Typical Required Documentation
              </h2>
              <p className="text-sm text-[#303030]/80 mt-2">
                Exact document requirements depend on your employment type and selected UAE bank.
              </p>
            </div>

            {data.requiredDocuments.map((group) => (
              <div
                key={group.category}
                className="bg-white rounded-2xl border border-black/15 p-6 space-y-3"
              >
                <div className="flex items-center gap-2 font-heading font-bold text-base text-black">
                  <FileText className="w-4 h-4" />
                  <span>{group.category}</span>
                </div>
                <ul className="space-y-2 text-sm text-[#303030]/85">
                  {group.items.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-black mt-2 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultTopic={data.title}
              heading={`Enquire About ${data.title}`}
            />
          </div>
        </div>
      </section>

      {/* 9. Relevant FAQs */}
      {data.faqs.length > 0 && (
        <section className="bg-white py-16 lg:py-20 border-t border-black/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
              Service FAQs
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black mb-8">
              Common questions about {data.title}.
            </h2>
            <FAQAccordion items={data.faqs} />
          </div>
        </section>
      )}

      {/* 10. Related Services */}
      <section className="bg-[#f7f7f7] py-16 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-black mb-6">
            Related Pathways &amp; Tools
          </h2>
          <div
            className={`grid grid-cols-1 ${
              data.relatedSlugs.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            } gap-5`}
          >
            {data.relatedSlugs.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="bg-white rounded-2xl border border-black/15 p-6 hover:border-black transition-colors group flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-heading font-bold text-lg text-black">
                    {rel.label}
                  </h3>
                  <p className="text-sm text-[#303030]/80 mt-2">{rel.summary}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-black">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <FinalCTA />
    </>
  );
}

