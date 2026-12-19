import { NavItem } from "@/types/mortgage";

/**
 * Editable NESTPATH site configuration.
 * Replace placeholder values below with verified client details before launch.
 */
export const SITE_CONFIG = {
  name: "NESTPATH",
  fullName: "NESTPATH Mortgage Brokers",
  tagline: "A clear path home.",
  url: "https://nestpath.ae",
  // Editable placeholders — replace with verified client details
  phoneDisplay: "+971 [XX] [XXX XXXX]",
  phoneHref: "tel:+971000000000",
  whatsappNumber: "971000000000",
  whatsappHref:
    "https://wa.me/971000000000?text=Hello%20NESTPATH%2C%20I%20would%20like%20to%20discuss%20my%20mortgage%20options%20in%20the%20UAE.",
  email: "advisory@nestpath.ae",
  officeHours: "Monday – Friday, 9:00 AM – 6:00 PM GST",
  officeAddress: "[Office Suite, Business District, UAE — Placeholder Address]",
  tradeLicensePlaceholder: "[DED / Regulatory License Details — Placeholder]",
  illustrativeRates: [
    {
      label: "Fixed Rate (Illustrative)",
      rate: "3.99% – 4.75%",
      note: "Indicative range — subject to lender & profile",
    },
    {
      label: "Variable Rate (Illustrative)",
      rate: "EIBOR + Margin",
      note: "Benchmarked to UAE Central Bank EIBOR",
    },
    {
      label: "Islamic Profit Rate (Illustrative)",
      rate: "Sharia-Compliant",
      note: "Ijara & Murabaha structures available",
    },
  ],
  /**
   * Editable Hero Rates Card placeholders.
   * Update these figures once NESTPATH confirms its current indicative UAE mortgage rates.
   */
  heroRatesCard: {
    headerLabel: "Home loan rates from",
    statusLabel: "Updated",
    rates: [
      { rate: "3.99%", label: "3-year fixed" },
      { rate: "4.19%", label: "5-year fixed" },
      { rate: "7%", label: "Variable" },
    ],
    footnote:
      "Indicative rates. Your rate depends on your profile and the property.",
    ctaText: "See UAE mortgage rates today",
    ctaHref: "/calculators/mortgage-calculator",
  },
};

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Home Loans",
    href: "/home-loans",
    children: [
      {
        label: "First Home",
        href: "/home-loans/first-home",
        description: "Guidance for first-time residents & UAE nationals.",
      },
      {
        label: "Off-plan & Handover",
        href: "/home-loans/off-plan-handover",
        description: "Financing for under-construction & handover properties.",
      },
      {
        label: "Non-resident Mortgages",
        href: "/home-loans/non-resident",
        description: "UAE property finance for overseas buyers.",
      },
      {
        label: "Mortgage in Dubai",
        href: "/home-loans/mortgage-in-dubai",
        description: "Tailored home loans across Dubai communities.",
      },
      {
        label: "Saudi Buyers in Dubai",
        href: "/home-loans/saudi-buyers-in-dubai",
        description: "Cross-border mortgage support for KSA residents.",
      },
      {
        label: "Buying in Sharjah",
        href: "/home-loans/buying-in-sharjah",
        description: "Mortgage options for Sharjah freehold & usufruct.",
      },
      {
        label: "Buying in Ajman",
        href: "/home-loans/buying-in-ajman",
        description: "Accessible home financing solutions in Ajman.",
      },
      {
        label: "Commercial Mortgages",
        href: "/home-loans/commercial-mortgages",
        description: "Financing for offices, retail, and business premises.",
      },
      {
        label: "All Mortgage Options",
        href: "/home-loans",
        description: "Compare every home loan pathway in one place.",
      },
    ],
  },
  {
    label: "Refinance",
    href: "/refinance",
    children: [
      {
        label: "Buyout & Mortgage Transfer",
        href: "/refinance/buyout-mortgage-transfer",
        description: "Move an existing mortgage to review rates and terms.",
      },
      {
        label: "Equity Release",
        href: "/refinance/equity-release",
        description: "Unlock capital tied up in an existing UAE property.",
      },
    ],
  },
  {
    label: "Calculators",
    href: "/calculators",
    children: [
      {
        label: "Mortgage Calculator",
        href: "/calculators/mortgage-calculator",
        description: "Estimate monthly repayments, total interest, and principal.",
      },
      {
        label: "Eligibility Calculator",
        href: "/calculators/eligibility-calculator",
        description: "Estimate borrowing capacity based on income & DBR.",
      },
    ],
  },
  { label: "Islamic Finance", href: "/islamic-finance" },
  {
    label: "About Us",
    href: "/about/our-history",
    children: [
      {
        label: "Our History",
        href: "/about/our-history",
        description: "Our philosophy and approach to UAE mortgage advisory.",
      },
      {
        label: "Our Team",
        href: "/about/our-team",
        description: "Meet the advisors guiding your financing journey.",
      },
      {
        label: "FAQs",
        href: "/about/faqs",
        description: "Clear answers to common UAE mortgage questions.",
      },
      {
        label: "Blog",
        href: "/about/blog",
        description: "Insights on UAE property financing and regulations.",
      },
      {
        label: "Careers",
        href: "/about/careers",
        description: "Explore opportunities with NESTPATH.",
      },
      {
        label: "Contact Us",
        href: "/contact",
        description: "Speak directly with a NESTPATH mortgage advisor.",
      },
    ],
  },
  { label: "Partners", href: "/partners" },
];

export const TEAM_PLACEHOLDERS = [
  {
    name: "[Advisor Name — Placeholder]",
    role: "Managing Director & Principal Advisor",
    focus: "Complex residential structuring & high-value UAE portfolios",
    initials: "NP",
  },
  {
    name: "[Advisor Name — Placeholder]",
    role: "Senior Mortgage Advisor",
    focus: "First-time buyers, resident home loans & pre-approvals",
    initials: "NP",
  },
  {
    name: "[Advisor Name — Placeholder]",
    role: "Non-Resident & Islamic Finance Specialist",
    focus: "Cross-border GCC buyers & Sharia-compliant structures",
    initials: "NP",
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    quote:
      "[Verified Client Testimonial Placeholder — Authentic client feedback regarding NESTPATH's clear communication and mortgage guidance will be published here once supplied.]",
    clientLabel: "[Client Name — Placeholder]",
    context: "First-Time Buyer · Dubai",
  },
  {
    quote:
      "[Verified Client Testimonial Placeholder — Authentic client feedback regarding refinancing support and lender coordination will be published here once supplied.]",
    clientLabel: "[Client Name — Placeholder]",
    context: "Mortgage Refinance · UAE",
  },
  {
    quote:
      "[Verified Client Testimonial Placeholder — Authentic client feedback regarding non-resident financing guidance will be published here once supplied.]",
    clientLabel: "[Client Name — Placeholder]",
    context: "Non-Resident Purchase · Dubai",
  },
];

export const PARTNER_PLACEHOLDERS = [
  {
    name: "[UAE Banking Partner 01]",
    category: "Conventional & Islamic Retail Bank",
  },
  {
    name: "[UAE Banking Partner 02]",
    category: "National Islamic Financial Institution",
  },
  {
    name: "[UAE Banking Partner 03]",
    category: "Regional Commercial & Mortgage Lender",
  },
  {
    name: "[UAE Banking Partner 04]",
    category: "International Wealth & Property Lender",
  },
  {
    name: "[Real Estate & Legal Partner 05]",
    category: "Developer & Conveyancing Network",
  },
  {
    name: "[Valuation Partner 06]",
    category: "RICS-Accredited Property Valuation",
  },
];

