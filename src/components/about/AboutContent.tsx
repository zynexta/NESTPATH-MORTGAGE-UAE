"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  FileCheck2,
  Home,
  Landmark,
  MapPin,
  MoonStar,
  RefreshCw,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Briefcase,
  HardHat,
} from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FounderSection } from "@/components/home/FounderSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { useLanguage } from "@/context/LanguageContext";

const WORK_STEPS = [
  {
    icon: Target,
    title: "Understanding Your Financial Goals",
    arTitle: "فهم أهدافك المالية",
    description:
      "We begin by understanding your property requirements, income, savings, existing financial commitments and preferred monthly payment.",
    arDescription:
      "نبدأ بفهم متطلباتك العقارية ودخلك ومدخراتك والتزاماتك المالية القائمة والقسط الشهري المفضل لديك.",
  },
  {
    icon: Compass,
    title: "Exploring Financing Options",
    arTitle: "استكشاف خيارات التمويل",
    description:
      "We help identify suitable mortgage and financing possibilities based on your financial profile, property type and individual requirements.",
    arDescription:
      "نساعدك في تحديد خيارات الرهن والتمويل المناسبة بناءً على ملفك المالي ونوع العقار ومتطلباتك الخاصة.",
  },
  {
    icon: SlidersHorizontal,
    title: "Comparing & Evaluating Offers",
    arTitle: "مقارنة وتقييم العروض",
    description:
      "We help you understand interest or profit rates, upfront costs, monthly instalments, repayment terms and other important conditions before you commit.",
    arDescription:
      "نساعدك على فهم معدلات الفائدة أو الربح والتكاليف المبدئية والأقساط الشهرية وشروط السداد قبل الالتزام.",
  },
  {
    icon: FileCheck2,
    title: "Application & Documentation Support",
    arTitle: "دعم التقديم والمستندات",
    description:
      "We guide you through the application process, helping prepare the required documents and coordinate with the relevant lender.",
    arDescription:
      "نرشدك خلال عملية التقديم ونساعدك في تجهيز المستندات المطلوبة والتنسيق مع الجهة الممولة.",
  },
];

const AUDIENCES = [
  {
    title: "First-Time Home Buyers",
    arTitle: "المشترون لأول مرة",
    description:
      "Helping individuals and families take their first step towards property ownership.",
    arDescription: "مساعدة الأفراد والعائلات على اتخاذ خطوتهم الأولى نحو تملك العقار.",
  },
  {
    title: "Property Investors",
    arTitle: "المستثمرون العقاريون",
    description:
      "Exploring financing opportunities for residential and commercial investments.",
    arDescription: "استكشاف فرص التمويل للاستثمارات السكنية والتجارية.",
  },
  {
    title: "UAE Residents & Expats",
    arTitle: "المقيمون والوافدون في الإمارات",
    description:
      "Identifying mortgage possibilities based on residency, income and financial circumstances.",
    arDescription: "تحديد إمكانيات التمويل وفق الإقامة والدخل والظروف المالية.",
  },
  {
    title: "Non-Resident Buyers",
    arTitle: "المشترون غير المقيمين",
    description:
      "Exploring available UAE property financing options for overseas purchasers.",
    arDescription: "استكشاف خيارات التمويل العقاري المتاحة في الإمارات للمشترين من الخارج.",
  },
  {
    title: "Existing Property Owners",
    arTitle: "ملاك العقارات الحاليون",
    description:
      "Supporting refinancing, equity release and mortgage restructuring enquiries.",
    arDescription: "دعم طلبات إعادة التمويل وتحرير السيولة وإعادة هيكلة الرهن.",
  },
];

const FINANCING_CAPABILITIES = [
  {
    icon: Home,
    title: "Residential Mortgage",
    arTitle: "الرهن السكني",
    description:
      "Financing guidance for apartments, villas and residential property purchases.",
    arDescription: "إرشاد تمويلي لشراء الشقق والفلل والعقارات السكنية.",
    href: "/home-loans/first-home",
  },
  {
    icon: MoonStar,
    title: "Islamic Home Finance",
    arTitle: "التمويل السكني الإسلامي",
    description: "Guidance on Sharia-compliant home financing options.",
    arDescription: "إرشاد حول خيارات التمويل السكني المتوافق مع الشريعة.",
    href: "/islamic-finance",
  },
  {
    icon: RefreshCw,
    title: "Mortgage Refinancing",
    arTitle: "إعادة التمويل العقاري",
    description:
      "Explore opportunities to restructure existing mortgages and compare alternative financing terms.",
    arDescription: "استكشف فرص إعادة هيكلة الرهن الحالي ومقارنة الشروط البديلة.",
    href: "/refinance/buyout-mortgage-transfer",
  },
  {
    icon: TrendingUp,
    title: "Equity Release",
    arTitle: "تحرير السيولة العقارية",
    description:
      "Understand the possibilities of accessing property equity through available financing options.",
    arDescription: "افهم إمكانيات الوصول إلى السيولة العقارية عبر خيارات التمويل المتاحة.",
    href: "/refinance/equity-release",
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    arTitle: "تمويل الأعمال",
    description:
      "Explore options for managing multiple property finance commitments.",
    arDescription: "استكشف خيارات إدارة التزامات التمويل العقاري المتعددة.",
    href: "/home-loans/commercial-mortgages",
  },
  {
    icon: Building2,
    title: "Commercial Property Finance",
    arTitle: "تمويل العقارات التجارية",
    description:
      "Mortgage solutions for commercial properties based on business requirements and bank criteria.",
    arDescription: "حلول تمويل للعقارات التجارية وفق متطلبات العمل ومعايير البنوك.",
    href: "/home-loans/commercial-mortgages",
  },
  {
    icon: MapPin,
    title: "Land & Plot Financing",
    arTitle: "تمويل الأراضي",
    description:
      "Guidance on financing land and plots, subject to property eligibility and lender requirements.",
    arDescription: "إرشاد حول تمويل الأراضي وفق أهلية العقار ومتطلبات الممول.",
    href: "/contact",
  },
  {
    icon: HardHat,
    title: "Under-Construction Property Finance",
    arTitle: "تمويل العقارات قيد الإنشاء",
    description:
      "Support in understanding financing possibilities for properties under construction.",
    arDescription: "دعم في فهم إمكانيات التمويل للعقارات قيد الإنشاء.",
    href: "/home-loans/off-plan-handover",
  },
];

export function AboutContent() {
  const prefersReducedMotion = useReducedMotion();
  const { isArabic } = useLanguage();

  return (
    <>
      {/* 1. Architectural Hero */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/dubai-future-architecture.jpg"
            alt="Dubai Sheikh Zayed Road skyline and Museum of the Future at dusk"
            fill
            priority
            className="object-cover object-center opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          <Breadcrumb items={[{ label: isArabic ? "عن نست باث" : "About Us" }]} tone="dark" />
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/65">
              {isArabic ? "عن نست باث لوساطة التمويل العقاري" : "About NESTPATH Mortgage Brokers"}
            </p>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.08] tracking-tight">
              {isArabic
                ? "طريق أوضح نحو تملك العقار."
                : "A clearer path to property ownership."}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isArabic
                ? "نست باث لوساطة التمويل العقاري هي شركة استشارات ووساطة تمويل عقاري مقرها الإمارات، متخصصة في تبسيط التمويل العقاري للأفراد والمستثمرين وملاك العقارات."
                : "Nestpath Mortgage Brokers is a UAE-based mortgage advisory and brokerage company dedicated to simplifying property financing for individuals, investors and property owners."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. About Us + Mission, Vision & Commitment */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-5 space-y-5"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60">
                {isArabic ? "من نحن" : "About Us"}
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black leading-tight">
                {isArabic
                  ? "إرشاد تمويلي مصمم وفق أهدافك وميزانيتك."
                  : "Guidance built around your budget and goals."}
              </h2>
              <p className="text-sm sm:text-base text-[#303030]/85 leading-relaxed">
                {isArabic
                  ? "نساعد العملاء على استكشاف خيارات الرهن العقاري ومقارنة حلول التمويل ومتابعة إجراءات التقديم بوضوح وثقة أكبر. من العقارات السكنية والتجارية إلى إعادة التمويل وتحرير السيولة، نقدم إرشاداً مخصصاً لظروف كل عميل وأهدافه."
                  : "We help clients explore mortgage options, compare financing solutions and navigate the application process with greater clarity and confidence. From residential and commercial properties to refinancing and equity release, we provide guidance tailored to each client\u2019s financial circumstances and property goals."}
              </p>
              <p className="text-sm sm:text-base text-[#303030]/85 leading-relaxed">
                {isArabic
                  ? "يرتكز نهجنا على فهم ميزانيتك وشرح خياراتك ومساعدتك في اتخاذ قرارات مالية مدروسة."
                  : "Our approach is built around understanding your budget, explaining your options and helping you make informed financial decisions."}
              </p>
            </motion.div>

            {/* Right: Mission, Vision & Commitment Cards */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="bg-[#f7f7f7] rounded-2xl border border-black/10 p-6 sm:p-7 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-black">
                    {isArabic ? "رسالتنا" : "Our Mission"}
                  </h3>
                  <p className="text-sm text-[#303030]/80 leading-relaxed">
                    {isArabic
                      ? "تبسيط رحلة التمويل العقاري من خلال تقديم إرشاد شفاف وحلول تمويل مخصصة ودعم مهني لمساعدة كل عميل على اتخاذ قرارات واثقة."
                      : "To simplify the mortgage journey by providing transparent guidance, tailored financing solutions and professional support, helping every client make confident and informed property financing decisions."}
                  </p>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
                  className="bg-[#f7f7f7] rounded-2xl border border-black/10 p-6 sm:p-7 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-black">
                    {isArabic ? "رؤيتنا" : "Our Vision"}
                  </h3>
                  <p className="text-sm text-[#303030]/80 leading-relaxed">
                    {isArabic
                      ? "أن نكون شريك وساطة تمويل عقاري موثوقاً في الإمارات، معروفاً بجعل التمويل العقاري أكثر سهولة ووضوحاً للأفراد والعائلات والمستثمرين."
                      : "To become a trusted mortgage brokerage partner in the UAE, recognised for making property financing more accessible, understandable and straightforward for individuals, families and investors."}
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
                className="bg-[#303030] text-white rounded-2xl p-6 sm:p-7"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 mb-2">
                  {isArabic ? "التزامنا" : "Our Commitment"}
                </p>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {isArabic
                    ? "نؤمن بأن كل رحلة عقارية تستحق الوضوح والإرشاد الصادق والتوجيه المالي الصحيح. نسعى لجعل كل تواصل ذا قيمة وكل قرار تمويلي أكثر وعياً."
                    : "We believe every property journey deserves clarity, honest guidance and the right financial direction. We strive to make every interaction meaningful and every financing decision better informed."}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder & CEO Message */}
      <FounderSection showAboutLink={false} />

      {/* 4. A Smarter Approach & How We Work With You */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
                  {isArabic ? "نهجنا" : "A Smarter Approach"}
                </p>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black leading-tight">
                  {isArabic
                    ? "نهج أذكى لتمويل العقارات."
                    : "A smarter approach to property financing."}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#303030]/80 leading-relaxed">
                  {isArabic
                    ? "في نست باث، ندرك أن لكل عملية شراء عقاري اعتباراتها المالية الخاصة. يجمع نهجنا بين الإرشاد المخصص والمعرفة التمويلية والدعم المنظم."
                    : "At Nestpath, we understand that every property purchase comes with different financial considerations. Our approach combines personalised guidance, financing knowledge and structured support to help clients navigate the mortgage journey with confidence."}
                </p>
              </div>

              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-black/10">
                <Image
                  src="/images/hero-villa-dubai.jpg"
                  alt="Modern UAE residential architecture"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
                {isArabic ? "كيف نعمل معك" : "How We Work With You"}
              </p>
              {WORK_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: "easeOut",
                    }}
                    className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-5 sm:p-6 flex items-start gap-4 hover:bg-white hover:border-black/25 transition-all duration-200"
                  >
                    <span className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-black">
                        {isArabic ? step.arTitle : step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#303030]/80 leading-relaxed">
                        {isArabic ? step.arDescription : step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Who We Support */}
      <section className="bg-[#f7f7f7] py-14 lg:py-20 border-y border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
              {isArabic ? "من ندعم" : "Who We Support"}
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
              {isArabic
                ? "حلول مصممة لكل فئة من المشترين."
                : "Tailored guidance across every buyer profile."}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AUDIENCES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: "easeOut",
                }}
                className="bg-white rounded-2xl border border-black/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-heading font-bold text-base text-black leading-snug">
                    {isArabic ? item.arTitle : item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-[#303030]/80 leading-relaxed">
                    {isArabic ? item.arDescription : item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Property Financing, Made Clearer (8-Card Grid) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-2">
              {isArabic ? "نطاق خدماتنا" : "Property Financing, Made Clearer"}
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black">
              {isArabic
                ? "إرشاد تمويلي عبر مختلف متطلبات التمويل العقاري في الإمارات."
                : "Support across residential, Islamic, commercial, and refinancing needs."}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {FINANCING_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: "easeOut",
                  }}
                  style={{
                    top: `${92 + idx * 8}px`,
                    zIndex: idx + 1,
                  }}
                  className="sticky sm:static"
                >
                  <Link
                    href={cap.href}
                    className="group h-full rounded-2xl border border-black/15 sm:border-black/10 bg-white sm:bg-[#f7f7f7] shadow-[0_-10px_28px_rgba(0,0,0,0.08)] sm:shadow-none p-5 flex flex-col justify-between hover:bg-white hover:border-black/30 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] transition-all duration-200"
                  >
                    <div>
                      <span className="w-9 h-9 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black mb-4">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-heading font-bold text-base text-black">
                        {isArabic ? cap.arTitle : cap.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13px] text-[#303030]/80 leading-relaxed">
                        {isArabic ? cap.arDescription : cap.description}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-black">
                      <span>{isArabic ? "اكتشف المزيد" : "Explore"}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

