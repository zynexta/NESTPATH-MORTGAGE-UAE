import { ServicePageData } from "@/types/mortgage";

export const SERVICES_DATA: Record<string, ServicePageData> = {
  "first-home": {
    slug: "first-home",
    category: "home-loans",
    title: "First Home Mortgages in the UAE",
    eyebrow: "Home Loans · First-Time Buyers",
    subtitle:
      "Clear, step-by-step guidance for UAE nationals and expatriate residents purchasing their first property.",
    heroImage: "/images/residential-interior.jpg",
    overviewHeading: "Stepping into homeownership with clarity.",
    overviewParagraphs: [
      "Buying your first home in the UAE involves more than comparing headline rates. From understanding Loan-to-Value (LTV) limits and Debt-Burden Ratio (DBR) rules to budgeting for land department and valuation fees, every detail affects what you can comfortably afford.",
      "NESTPATH helps first-time buyers structure their pre-approval early, compare conventional and Islamic options side by side, and coordinate with lenders, agents, and conveyancers through to key handover.",
    ],
    whoItIsFor: [
      "Salaried UAE residents transitioning from renting to owning their primary residence",
      "UAE Nationals utilising first-time buyer LTV thresholds across ready villas or apartments",
      "Self-employed professionals and business owners establishing their first UAE property asset",
      "Co-borrowers (spouses or family members) combining eligible household income",
    ],
    benefits: [
      {
        title: "Structured Pre-Approval",
        description:
          "Know your realistic borrowing capacity before making an offer or signing a Memorandum of Understanding.",
      },
      {
        title: "Full Cost Transparency",
        description:
          "Map out down payment, registration, valuation, and bank processing costs upfront with no surprises.",
      },
      {
        title: "Conventional & Islamic Options",
        description:
          "Compare fixed, variable, and Sharia-compliant profit-rate structures across suitable UAE lenders.",
      },
      {
        title: "End-to-End Coordination",
        description:
          "Guidance from initial document review through bank valuation, final offer letter, and property transfer.",
      },
    ],
    eligibilityConsiderations: [
      "Minimum down payment thresholds vary by residency status and property value under UAE Central Bank guidelines.",
      "Total monthly debt obligations (including existing loans and credit card limits) are assessed against the 50% DBR ceiling.",
      "Minimum employment tenure or business operating history is typically required by lending banks.",
      "Upfront transaction costs (typically 6%–8% of property price) must be funded separately from the mortgage.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Initial Consultation",
        description:
          "Review your income profile, deposit readiness, and target communities with an advisor.",
      },
      {
        step: "02",
        title: "Pre-Approval Submission",
        description:
          "Prepare and submit a clean application package to lenders aligned with your profile.",
      },
      {
        step: "03",
        title: "Property Valuation & Offer",
        description:
          "Once you select a property, coordinate independent valuation and review the Final Offer Letter.",
      },
      {
        step: "04",
        title: "Transfer & Handover",
        description:
          "Complete mortgage registration and trustee transfer smoothly to receive your keys.",
      },
    ],
    requiredDocuments: [
      {
        category: "Identity & Residency",
        items: [
          "Valid Passport copy",
          "UAE Residence Visa copy (for expatriates)",
          "Emirates ID (front and back)",
        ],
      },
      {
        category: "Income & Banking (Salaried)",
        items: [
          "Salary certificate addressed to the bank",
          "Last 3 to 6 months' payslips",
          "Last 6 months' personal bank statements",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I get pre-approved before viewing properties?",
        answer:
          "Yes. Pre-approval clarifies your exact budget, prevents overcommitting on a deposit, and shows sellers that you are a serious, finance-ready buyer.",
      },
      {
        question: "Can I include transaction fees in my UAE mortgage?",
        answer:
          "No, under standard UAE Central Bank regulations, down payments and government registration or agency fees cannot be rolled into the primary mortgage beyond permitted LTV limits.",
      },
    ],
    relatedSlugs: [
      {
        label: "Mortgage Calculator",
        href: "/calculators/mortgage-calculator",
        summary: "Estimate monthly repayments and total interest.",
      },
      {
        label: "Eligibility Calculator",
        href: "/calculators/eligibility-calculator",
        summary: "Estimate your borrowing capacity based on income.",
      },
      {
        label: "Islamic Finance",
        href: "/islamic-finance",
        summary: "Explore Sharia-compliant Ijara and Murabaha options.",
      },
    ],
    seoTitle: "First Home Mortgages UAE | NESTPATH Mortgage Brokers",
    seoDescription:
      "Tailored mortgage guidance for first-time home buyers in the UAE. Understand down payments, pre-approval, and lender options with NESTPATH.",
  },

  "off-plan-handover": {
    slug: "off-plan-handover",
    category: "home-loans",
    title: "Off-Plan & Handover Mortgages",
    eyebrow: "Home Loans · Off-Plan & Completion",
    subtitle:
      "Structured financing solutions for properties under construction and upcoming developer handovers.",
    heroImage: "/images/dubai-skyline.jpg",
    overviewHeading: "Financing from construction milestones to handover.",
    overviewParagraphs: [
      "Purchasing an off-plan property in the UAE follows a different timeline from buying a ready home. Depending on the developer, project completion percentage, and your payment plan, mortgage financing may be arranged either during construction or as a handover mortgage to settle the final developer balance.",
      "NESTPATH helps buyers navigate bank-approved developer lists, construction milestone requirements, and timely pre-approvals ahead of completion notices.",
    ],
    whoItIsFor: [
      "Buyers purchasing off-plan apartments or villas from UAE master and private developers",
      "Existing off-plan owners approaching handover who need to finance their final completion payment",
      "Investors transitioning from post-handover developer plans to bank financing",
    ],
    benefits: [
      {
        title: "Developer-Approved Lender Matching",
        description:
          "Identify banks that actively finance your specific project and construction stage.",
      },
      {
        title: "Handover Timeline Planning",
        description:
          "Initiate pre-approval 60–90 days before expected completion to avoid late-payment penalties.",
      },
      {
        title: "Valuation & Snagging Readiness",
        description:
          "Coordinate bank valuation alongside developer completion notices and Oqood/Title Deed conversion.",
      },
    ],
    eligibilityConsiderations: [
      "Banks typically require a minimum percentage of the purchase price to be paid directly to the developer first.",
      "Project approval status and construction progress are verified by the lending bank.",
      "Standard income, DBR, and residency criteria apply at the time of underwriting.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Payment Plan Review",
        description:
          "Assess your SPA, Oqood, and remaining milestone or handover balances.",
      },
      {
        step: "02",
        title: "Lender Selection",
        description:
          "Match your project with banks that accept the developer and completion stage.",
      },
      {
        step: "03",
        title: "Pre-Approval & Valuation",
        description:
          "Secure financial approval and schedule property valuation upon completion notice.",
      },
      {
        step: "04",
        title: "Disbursement to Developer",
        description:
          "Settle the final handover balance and register the mortgage upon Title Deed issuance.",
      },
    ],
    requiredDocuments: [
      {
        category: "Property & Developer Docs",
        items: [
          "Sales & Purchase Agreement (SPA)",
          "Oqood certificate / initial registration",
          "Statement of account & payment receipts from developer",
        ],
      },
      {
        category: "Applicant Docs",
        items: [
          "Passport, Emirates ID & Visa (or overseas ID for non-residents)",
          "Income verification & 6 months' bank statements",
        ],
      },
    ],
    faqs: [
      {
        question: "When should I apply for a handover mortgage?",
        answer:
          "Ideally 2 to 3 months before your expected developer handover date, giving enough time for underwriting, valuation, and final disbursement.",
      },
      {
        question: "Can non-residents finance an off-plan handover?",
        answer:
          "Selected UAE lenders offer handover financing for non-residents on completed or near-completion properties, subject to higher down payment requirements.",
      },
    ],
    relatedSlugs: [
      {
        label: "Mortgage in Dubai",
        href: "/home-loans/mortgage-in-dubai",
        summary: "Explore financing across Dubai's master communities.",
      },
      {
        label: "Non-Resident Mortgages",
        href: "/home-loans/non-resident",
        summary: "UAE property finance for international investors.",
      },
    ],
    seoTitle: "Off-Plan & Handover Mortgages UAE | NESTPATH",
    seoDescription:
      "Navigate off-plan property financing and developer handover mortgages in the UAE with clear guidance from NESTPATH.",
  },

  "non-resident": {
    slug: "non-resident",
    category: "home-loans",
    title: "Non-Resident Mortgages in the UAE",
    eyebrow: "Home Loans · International Buyers",
    subtitle:
      "Cross-border mortgage advisory for international buyers and overseas investors acquiring UAE property.",
    heroImage: "/images/hero-architecture.jpg",
    overviewHeading: "Investing in UAE real estate from abroad.",
    overviewParagraphs: [
      "You do not need to hold a UAE residency visa to finance a property in designated freehold areas. Several UAE banks provide residential mortgages to non-resident buyers, allowing international investors to leverage their purchase rather than committing 100% cash.",
      "Because non-resident underwriting criteria—such as accepted nationalities, minimum income thresholds, and document attestation—differ significantly from resident loans, working with a dedicated advisor saves weeks of trial and error.",
    ],
    whoItIsFor: [
      "International investors acquiring ready residential properties in Dubai or Abu Dhabi",
      "Overseas salaried executives and business owners diversifying into UAE real estate",
      "GCC nationals and expats living abroad seeking a second home or rental asset",
    ],
    benefits: [
      {
        title: "Targeted Lender Access",
        description:
          "We identify UAE banks whose non-resident policy explicitly covers your country of residence and income currency.",
      },
      {
        title: "Remote Application Support",
        description:
          "Structured guidance on document preparation, translations, and power-of-attorney or remote signing workflows where permitted.",
      },
      {
        title: "Clear Equity & Cost Planning",
        description:
          "Upfront clarity on non-resident LTV limits, currency considerations, and transaction fees.",
      },
    ],
    eligibilityConsiderations: [
      "Non-resident mortgages typically require a higher minimum down payment (commonly starting around 40%–50%, depending on the bank).",
      "Verifiable regular income or business financials in an accepted jurisdiction are required.",
      "Lenders generally restrict non-resident financing to ready, completed properties in approved freehold zones.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Jurisdiction & Profile Check",
        description:
          "Confirm eligible UAE banks based on your country of residence and income source.",
      },
      {
        step: "02",
        title: "Document Structuring",
        description:
          "Compile overseas bank statements, employment or company records, and credit reports.",
      },
      {
        step: "03",
        title: "Pre-Approval & Valuation",
        description:
          "Obtain conditional approval and complete independent property valuation.",
      },
      {
        step: "04",
        title: "Account Opening & Transfer",
        description:
          "Coordinate UAE bank account setup if required and complete Title Deed transfer.",
      },
    ],
    requiredDocuments: [
      {
        category: "Personal & Overseas Income",
        items: [
          "Valid Passport copy",
          "Proof of overseas residential address",
          "6 months' personal bank statements showing salary or business drawings",
          "Employment letter or company ownership/audited financials",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to travel to the UAE to complete a non-resident mortgage?",
        answer:
          "Many stages can be handled remotely, though some banks require an in-person visit for account opening or final signing—or accept a notarised Power of Attorney depending on bank policy.",
      },
      {
        question: "What is the typical down payment for non-residents?",
        answer:
          "Non-resident buyers are generally required to contribute a higher down payment than UAE residents, typically starting from 40% depending on the lender and property.",
      },
    ],
    relatedSlugs: [
      {
        label: "Saudi Buyers in Dubai",
        href: "/home-loans/saudi-buyers-in-dubai",
        summary: "Dedicated support for KSA residents investing in Dubai.",
      },
      {
        label: "Eligibility Calculator",
        href: "/calculators/eligibility-calculator",
        summary: "Estimate non-resident borrowing capacity.",
      },
    ],
    seoTitle: "Non-Resident Mortgages UAE | NESTPATH Mortgage Brokers",
    seoDescription:
      "Secure a UAE mortgage as a non-resident buyer. Clear guidance on down payments, eligible banks, and overseas documentation.",
  },

  "mortgage-in-dubai": {
    slug: "mortgage-in-dubai",
    category: "home-loans",
    title: "Mortgages in Dubai",
    eyebrow: "Home Loans · Dubai",
    subtitle:
      "Tailored residential financing across Dubai's freehold villa communities, apartments, and prime waterfront developments.",
    heroImage: "/images/dubai-skyline.jpg",
    overviewHeading: "Navigating Dubai's dynamic property financing landscape.",
    overviewParagraphs: [
      "Dubai offers one of the region's most active and transparent real estate markets, governed by the Dubai Land Department (DLD) and RERA. Whether you are purchasing an apartment in Downtown Dubai or Dubai Marina, or a family villa in Arabian Ranches or Dubai Hills Estate, structuring the right mortgage makes a measurable difference.",
      "NESTPATH works with residents, UAE nationals, and international buyers to align property selection with suitable conventional or Islamic financing.",
    ],
    whoItIsFor: [
      "Residents purchasing primary homes across Dubai's freehold communities",
      "Buyers upgrading from apartments to townhouses or villas",
      "Investors acquiring ready income-producing residential units in Dubai",
    ],
    benefits: [
      {
        title: "Dubai-Specific Fee Clarity",
        description:
          "Accurate budgeting for DLD 4% transfer fees, mortgage registration (0.25%), and trustee office charges.",
      },
      {
        title: "Broad Lender Coverage",
        description:
          "Compare fixed, variable, and Islamic structures across UAE banks active in Dubai.",
      },
      {
        title: "Fast MOU-to-Transfer Execution",
        description:
          "Keep pace with Dubai's Form F (MOU) timelines with proactive valuation and bank follow-up.",
      },
    ],
    eligibilityConsiderations: [
      "Form F (MOU) timelines in Dubai are typically 30 to 45 days, making early pre-approval essential.",
      "Service charges and building status can influence bank valuation and LTV.",
      "Standard UAE Central Bank DBR and LTV rules apply.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Pre-Approval",
        description: "Establish your borrowing limit before signing Form F.",
      },
      {
        step: "02",
        title: "Form F & Valuation",
        description: "Submit signed MOU and arrange DLD-compliant bank valuation.",
      },
      {
        step: "03",
        title: "Final Offer & NOC",
        description: "Review Final Offer Letter and obtain developer No Objection Certificate.",
      },
      {
        step: "04",
        title: "DLD Trustee Transfer",
        description: "Complete mortgage registration and receive your Dubai Title Deed.",
      },
    ],
    requiredDocuments: [
      {
        category: "Standard Dubai Mortgage File",
        items: [
          "Passport, Emirates ID & Visa copy",
          "Income proof & 6 months' bank statements",
          "Signed Form F (MOU) & seller Title Deed copy once property is selected",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does a Dubai mortgage transfer typically take?",
        answer:
          "Once you have a pre-approval and a signed Form F, the valuation, final offer letter, developer NOC, and DLD trustee transfer typically take 3 to 5 weeks, depending on bank and developer turnaround times.",
      },
    ],
    relatedSlugs: [
      {
        label: "First Home",
        href: "/home-loans/first-home",
        summary: "Step-by-step support for first-time buyers.",
      },
      {
        label: "Off-Plan & Handover",
        href: "/home-loans/off-plan-handover",
        summary: "Financing for Dubai off-plan handovers.",
      },
    ],
    seoTitle: "Mortgage in Dubai | Home Loans | NESTPATH",
    seoDescription:
      "Expert mortgage guidance for buying residential property in Dubai. Understand DLD fees, Form F timelines, and UAE bank options.",
  },

  "saudi-buyers-in-dubai": {
    slug: "saudi-buyers-in-dubai",
    category: "home-loans",
    title: "Saudi Buyers in Dubai",
    eyebrow: "Home Loans · KSA Cross-Border",
    subtitle:
      "Dedicated mortgage guidance for Saudi nationals and KSA residents investing in Dubai real estate.",
    heroImage: "/images/hero-architecture.jpg",
    overviewHeading: "Seamless cross-border property finance for KSA buyers.",
    overviewParagraphs: [
      "Dubai remains a preferred destination for Saudi nationals and KSA-based executives seeking second homes and long-term real estate investments. While Saudi buyers can purchase freehold property in Dubai straightforwardly, arranging UAE bank financing from Saudi Arabia requires navigating specific lender policies.",
      "NESTPATH helps KSA-based salaried professionals, business owners, and investors secure both conventional and Sharia-compliant mortgages in Dubai with clear documentation guidance.",
    ],
    whoItIsFor: [
      "Saudi nationals purchasing residential villas or apartments in Dubai",
      "Expatriate executives residing and earning in Saudi Arabia",
      "KSA investors seeking Sharia-compliant (Islamic) property finance in the UAE",
    ],
    benefits: [
      {
        title: "Sharia-Compliant Priority",
        description:
          "Access Ijara and Murabaha financing options from leading UAE Islamic banks.",
      },
      {
        title: "KSA Income Recognition",
        description:
          "Match with UAE lenders experienced in assessing SAR salaries, SIMAH credit reports, and Saudi business financials.",
      },
      {
        title: "Structured Remote Coordination",
        description:
          "Minimise unnecessary travel with clear checklists and coordinated valuation and transfer scheduling.",
      },
    ],
    eligibilityConsiderations: [
      "Saudi nationals may qualify for specific GCC-national or non-resident lending policies depending on the bank.",
      "SAR bank statements, salary letters, and credit bureau reports (SIMAH) are commonly requested.",
      "Higher down payment thresholds generally apply compared to UAE residents.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Profile Assessment",
        description: "Review SAR income, residency status, and Islamic or conventional preference.",
      },
      {
        step: "02",
        title: "KSA Document Prep",
        description: "Organise passport, national ID/Iqama, bank statements, and SIMAH report.",
      },
      {
        step: "03",
        title: "UAE Bank Pre-Approval",
        description: "Secure conditional financing terms prior to committing to a Dubai unit.",
      },
      {
        step: "04",
        title: "Dubai Property Transfer",
        description: "Coordinate valuation, NOC, and DLD trustee completion.",
      },
    ],
    requiredDocuments: [
      {
        category: "KSA Applicant Documents",
        items: [
          "Passport & Saudi National ID (or Iqama for KSA residents)",
          "Salary certificate / Chamber of Commerce attested letter or company CR",
          "6 months' KSA bank statements",
          "SIMAH credit report",
        ],
      },
    ],
    faqs: [
      {
        question: "Can Saudi buyers choose Islamic finance in Dubai?",
        answer:
          "Yes. Several UAE Islamic banks and Islamic banking windows offer Sharia-compliant Ijara or Murabaha financing to eligible Saudi nationals and KSA residents.",
      },
    ],
    relatedSlugs: [
      {
        label: "Non-Resident Mortgages",
        href: "/home-loans/non-resident",
        summary: "General non-resident UAE lending guidelines.",
      },
      {
        label: "Islamic Finance",
        href: "/islamic-finance",
        summary: "Learn how Sharia-compliant home finance works.",
      },
    ],
    seoTitle: "Mortgages for Saudi Buyers in Dubai | NESTPATH",
    seoDescription:
      "Cross-border Dubai mortgage guidance for Saudi nationals and KSA residents, including Islamic finance options.",
  },

  "buying-in-sharjah": {
    slug: "buying-in-sharjah",
    category: "home-loans",
    title: "Buying in Sharjah",
    eyebrow: "Home Loans · Sharjah",
    subtitle:
      "Mortgage guidance for freehold and usufruct residential properties across Sharjah's growing communities.",
    heroImage: "/images/residential-interior.jpg",
    overviewHeading: "Financing your home in Sharjah.",
    overviewParagraphs: [
      "Sharjah has expanded its modern residential master developments, attracting families and long-term residents looking for spacious communities and strong value. However, property ownership structures in Sharjah—including freehold and 100-year usufruct arrangements—require lenders familiar with Sharjah Real Estate Registration Department (SRERD) procedures.",
      "NESTPATH connects buyers with UAE banks actively financing approved Sharjah developments.",
    ],
    whoItIsFor: [
      "Families and UAE residents buying in Sharjah master-planned communities",
      "Buyers navigating freehold vs. usufruct financing eligibility",
      "UAE nationals and eligible expatriates seeking competitive long-term home loans",
    ],
    benefits: [
      {
        title: "Sharjah Lender Mapping",
        description:
          "Focus only on banks that actively finance your specific Sharjah project and ownership type.",
      },
      {
        title: "SRERD Process Guidance",
        description:
          "Clear coordination through Sharjah Real Estate Registration Department transfer steps.",
      },
    ],
    eligibilityConsiderations: [
      "Not all UAE banks finance every Sharjah development; developer and project approval is key.",
      "Standard UAE Central Bank LTV and DBR rules apply.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Project & Eligibility Check",
        description: "Confirm bank coverage for your chosen Sharjah community.",
      },
      {
        step: "02",
        title: "Pre-Approval",
        description: "Secure conditional bank approval based on your income profile.",
      },
      {
        step: "03",
        title: "Valuation & SRERD Transfer",
        description: "Complete property valuation and register the mortgage in Sharjah.",
      },
    ],
    requiredDocuments: [
      {
        category: "Required Documents",
        items: [
          "Passport, Emirates ID & UAE Residence Visa",
          "Income verification & 6 months' bank statements",
          "Property contract / ownership documentation",
        ],
      },
    ],
    faqs: [
      {
        question: "Can expatriates get a mortgage in Sharjah?",
        answer:
          "Yes. Expatriates can obtain mortgages for eligible properties in approved Sharjah projects, subject to bank policy and UAE residency/ownership rules.",
      },
    ],
    relatedSlugs: [
      {
        label: "Buying in Ajman",
        href: "/home-loans/buying-in-ajman",
        summary: "Explore residential mortgage options in Ajman.",
      },
      {
        label: "First Home",
        href: "/home-loans/first-home",
        summary: "First-time buyer guidance across the UAE.",
      },
    ],
    seoTitle: "Buying Property in Sharjah with a Mortgage | NESTPATH",
    seoDescription:
      "Mortgage advisory for residential buyers in Sharjah. Navigate SRERD transfers and approved lenders with NESTPATH.",
  },

  "buying-in-ajman": {
    slug: "buying-in-ajman",
    category: "home-loans",
    title: "Buying in Ajman",
    eyebrow: "Home Loans · Ajman",
    subtitle:
      "Accessible home financing solutions for villas and apartments in Ajman's freehold areas.",
    heroImage: "/images/commercial-architecture.jpg",
    overviewHeading: "Practical mortgage solutions for Ajman property buyers.",
    overviewParagraphs: [
      "Ajman offers appealing entry price points for both end-users and yield-focused residential buyers. Because minimum loan amounts and property valuation criteria vary by lender, selecting the right bank from the start is essential.",
      "NESTPATH helps you identify UAE lenders that support Ajman freehold properties and guides you through Ajman Department of Land and Real Estate Regulation procedures.",
    ],
    whoItIsFor: [
      "First-time buyers seeking lower entry-price residential options in the UAE",
      "Residents purchasing villas or apartments in Ajman freehold zones",
    ],
    benefits: [
      {
        title: "Minimum Loan Threshold Matching",
        description:
          "Match with banks whose minimum mortgage size fits Ajman property price points.",
      },
      {
        title: "Clear Registration Guidance",
        description:
          "Step-by-step coordination from pre-approval to Ajman land department transfer.",
      },
    ],
    eligibilityConsiderations: [
      "Some UAE banks enforce minimum property values or minimum loan amounts.",
      "Property age, developer status, and freehold title are reviewed during valuation.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Eligibility & Lender Fit",
        description: "Confirm banks that finance your target property type and loan size in Ajman.",
      },
      {
        step: "02",
        title: "Pre-Approval & Valuation",
        description: "Obtain conditional approval and complete independent valuation.",
      },
      {
        step: "03",
        title: "Transfer & Handover",
        description: "Complete mortgage registration and collect your Title Deed.",
      },
    ],
    requiredDocuments: [
      {
        category: "Required Documents",
        items: [
          "Passport, Emirates ID & UAE Visa",
          "Salary certificate / trade licence & 6 months' bank statements",
        ],
      },
    ],
    faqs: [
      {
        question: "Do all UAE banks offer mortgages in Ajman?",
        answer:
          "Only selected UAE banks actively finance properties in Ajman, often with specific minimum property value or loan amount criteria. An advisor helps you approach the right lenders first.",
      },
    ],
    relatedSlugs: [
      {
        label: "Buying in Sharjah",
        href: "/home-loans/buying-in-sharjah",
        summary: "Explore Sharjah mortgage options.",
      },
      {
        label: "Mortgage Calculator",
        href: "/calculators/mortgage-calculator",
        summary: "Calculate estimated monthly repayments.",
      },
    ],
    seoTitle: "Buying in Ajman Mortgages | NESTPATH Mortgage Brokers",
    seoDescription:
      "Find suitable UAE bank financing for freehold villas and apartments in Ajman with NESTPATH.",
  },

  "commercial-mortgages": {
    slug: "commercial-mortgages",
    category: "home-loans",
    title: "Commercial Mortgages",
    eyebrow: "Home Loans · Business & Commercial",
    subtitle:
      "Structured property finance for offices, retail units, warehouses, and commercial premises across the UAE.",
    heroImage: "/images/commercial-architecture.jpg",
    overviewHeading: "Securing business premises and commercial assets.",
    overviewParagraphs: [
      "Acquiring your own office, clinic, retail unit, or warehouse can stabilise long-term occupancy costs and build balance-sheet equity. Commercial mortgages in the UAE are underwritten differently from residential loans, placing emphasis on company cash flow, audited financials, and asset yield.",
      "NESTPATH works with business owners and corporate investors to prepare bank-ready commercial finance proposals.",
    ],
    whoItIsFor: [
      "UAE SMEs and established companies acquiring owner-occupied offices or warehouses",
      "Commercial real estate investors purchasing leased retail or office floors",
    ],
    benefits: [
      {
        title: "Financial Package Structuring",
        description:
          "Present audited statements, cash flows, and business plans in the format commercial credit committees expect.",
      },
      {
        title: "Tailored Tenures & LTVs",
        description:
          "Navigate commercial LTV caps and shorter amortisation profiles transparently.",
      },
    ],
    eligibilityConsiderations: [
      "Commercial mortgages typically carry lower maximum LTVs and shorter tenures (often 10–15 years) than residential loans.",
      "2–3 years of audited company financial statements and corporate bank statements are commonly required.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Corporate Financial Review",
        description: "Assess company profitability, existing facilities, and property purpose.",
      },
      {
        step: "02",
        title: "Credit Proposal Submission",
        description: "Approach commercial banking desks aligned with your sector and asset.",
      },
      {
        step: "03",
        title: "Valuation & Facility Execution",
        description: "Complete commercial valuation, legal review, and mortgage registration.",
      },
    ],
    requiredDocuments: [
      {
        category: "Corporate Documents",
        items: [
          "Valid Trade Licence & Memorandum of Association (MOA)",
          "2–3 years of audited financial statements",
          "12 months' corporate bank statements",
          "Shareholder passports & Emirates IDs",
        ],
      },
    ],
    faqs: [
      {
        question: "How much down payment is required for a commercial mortgage?",
        answer:
          "Commercial mortgages generally require a higher equity contribution than residential loans, commonly 35% to 50% depending on the asset type, whether it is owner-occupied, and the bank's credit policy.",
      },
    ],
    relatedSlugs: [
      {
        label: "Equity Release",
        href: "/refinance/equity-release",
        summary: "Unlock capital from existing UAE property.",
      },
      {
        label: "Contact Us",
        href: "/contact",
        summary: "Discuss a commercial financing requirement.",
      },
    ],
    seoTitle: "Commercial Mortgages UAE | NESTPATH Mortgage Brokers",
    seoDescription:
      "Commercial property financing in the UAE for offices, retail spaces, and warehouses. Structured guidance from NESTPATH.",
  },

  "buyout-mortgage-transfer": {
    slug: "buyout-mortgage-transfer",
    category: "refinance",
    title: "Buyout & Mortgage Transfer",
    eyebrow: "Refinance · Mortgage Buyout",
    subtitle:
      "Transfer your existing UAE mortgage to another bank to review your rate, monthly payment, or loan tenure.",
    heroImage: "/images/dubai-skyline.jpg",
    overviewHeading: "Reassessing your existing mortgage terms.",
    overviewParagraphs: [
      "Once an introductory fixed-rate period ends, many UAE homeowners revert to higher variable rates. A mortgage buyout (refinance) allows a new bank to settle your existing loan and establish a fresh facility on updated terms.",
      "NESTPATH conducts a clear net-benefit comparison—weighing potential monthly savings against early settlement, valuation, and land department transfer costs—before you commit.",
    ],
    whoItIsFor: [
      "Homeowners whose fixed-rate period has expired or is approaching renewal",
      "Borrowers looking to reduce monthly instalments or shorten remaining tenure",
      "Clients wishing to switch from a conventional mortgage to an Islamic structure (or vice versa)",
    ],
    benefits: [
      {
        title: "Net-Benefit Analysis",
        description:
          "Compare projected interest savings directly against early settlement and transfer fees.",
      },
      {
        title: "Seamless Bank-to-Bank Settlement",
        description:
          "Coordinate liability letters, valuations, and mortgage release without disruption.",
      },
    ],
    eligibilityConsiderations: [
      "UAE Central Bank rules cap early settlement fees on residential mortgages (typically 1% of remaining balance up to AED 10,000, subject to current regulations).",
      "Current property valuation and updated income/DBR checks apply.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Current Loan Audit",
        description: "Review your existing balance, reversion rate, and remaining tenure.",
      },
      {
        step: "02",
        title: "Buyout Comparison",
        description: "Compare alternative bank offers net of all switching costs.",
      },
      {
        step: "03",
        title: "Liability Letter & Transfer",
        description: "Coordinate settlement with your existing lender and register the new mortgage.",
      },
    ],
    requiredDocuments: [
      {
        category: "Refinance Documents",
        items: [
          "Existing mortgage offer letter & latest statement",
          "Title Deed copy",
          "Passport, Emirates ID, Visa & updated income documents",
        ],
      },
    ],
    faqs: [
      {
        question: "Is refinancing always worth it?",
        answer:
          "Not always. If your remaining balance is small or you plan to sell soon, transfer and valuation fees may outweigh rate savings. We help you calculate the break-even point first.",
      },
    ],
    relatedSlugs: [
      {
        label: "Equity Release",
        href: "/refinance/equity-release",
        summary: "Access capital from appreciated property equity.",
      },
      {
        label: "Mortgage Calculator",
        href: "/calculators/mortgage-calculator",
        summary: "Compare monthly payment scenarios.",
      },
    ],
    seoTitle: "Mortgage Buyout & Transfer UAE | NESTPATH",
    seoDescription:
      "Refinance and transfer your UAE home loan with a clear net-benefit review from NESTPATH Mortgage Brokers.",
  },

  "equity-release": {
    slug: "equity-release",
    category: "refinance",
    title: "Equity Release",
    eyebrow: "Refinance · Capital Access",
    subtitle:
      "Unlock capital tied up in an existing or mortgage-free UAE property without selling the asset.",
    heroImage: "/images/hero-architecture.jpg",
    overviewHeading: "Putting your property equity to work.",
    overviewParagraphs: [
      "If your UAE property has appreciated in value or you own a home outright, equity release allows you to borrow against that built-up value. Funds are commonly used for property renovations, acquiring an additional investment property, or consolidating higher-cost commitments.",
      "NESTPATH helps you assess how much equity can be released within UAE Central Bank LTV limits and structures the application cleanly.",
    ],
    whoItIsFor: [
      "Owners of mortgage-free UAE properties seeking liquidity without selling",
      "Existing mortgage holders whose property value has grown significantly since purchase",
    ],
    benefits: [
      {
        title: "Retain Long-Term Ownership",
        description:
          "Access capital while keeping your underlying UAE real estate asset and rental potential.",
      },
      {
        title: "Structured Purpose Alignment",
        description:
          "Match with banks whose equity-release policies support investment, renovation, or personal liquidity.",
      },
    ],
    eligibilityConsiderations: [
      "Maximum releasable equity depends on an updated independent valuation and applicable LTV caps.",
      "Full income and DBR verification applies to the total resulting mortgage.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Equity & DBR Assessment",
        description: "Estimate releasable equity based on current property value and income.",
      },
      {
        step: "02",
        title: "Bank Application & Valuation",
        description: "Submit updated financial documents and complete RICS-compliant valuation.",
      },
      {
        step: "03",
        title: "Disbursement",
        description: "Complete mortgage registration and receive released funds.",
      },
    ],
    requiredDocuments: [
      {
        category: "Equity Release File",
        items: [
          "Title Deed & existing mortgage statement (if any)",
          "Passport, Emirates ID, Visa",
          "Updated income proof & 6 months' bank statements",
        ],
      },
    ],
    faqs: [
      {
        question: "Can non-residents apply for equity release on a Dubai property?",
        answer:
          "Selected banks offer equity release to non-residents on mortgage-free or low-LTV ready properties, subject to stricter LTV caps and overseas income verification.",
      },
    ],
    relatedSlugs: [
      {
        label: "Buyout & Transfer",
        href: "/refinance/buyout-mortgage-transfer",
        summary: "Transfer an existing loan to review terms.",
      },
      {
        label: "Contact Us",
        href: "/contact",
        summary: "Speak with an advisor about equity release.",
      },
    ],
    seoTitle: "Equity Release UAE | Refinance | NESTPATH",
    seoDescription:
      "Unlock capital from your UAE property through structured equity release with NESTPATH Mortgage Brokers.",
  },

  "islamic-finance": {
    slug: "islamic-finance",
    category: "islamic-finance",
    title: "Islamic Home Finance in the UAE",
    eyebrow: "Sharia-Compliant Property Finance",
    subtitle:
      "Transparent guidance on Ijara and Murabaha home financing structures offered by UAE Islamic banks.",
    heroImage: "/images/commercial-architecture.jpg",
    overviewHeading: "Sharia-compliant homeownership, explained clearly.",
    overviewParagraphs: [
      "Islamic home finance enables both UAE nationals and expatriate residents to finance residential or commercial property in accordance with Sharia principles—free from interest (riba) and excessive uncertainty.",
      "Rather than lending money at interest, Islamic banks use asset-backed contracts such as Ijara (lease-to-own) and Murabaha (cost-plus sale) reviewed by dedicated Sharia supervisory boards. NESTPATH helps you compare Islamic profit rates and terms alongside conventional options so you can make an informed decision.",
    ],
    whoItIsFor: [
      "UAE nationals and expatriate residents seeking Sharia-compliant home ownership",
      "Buyers wishing to refinance an existing conventional loan into an Islamic facility",
      "GCC and international buyers seeking Islamic property finance structures",
    ],
    benefits: [
      {
        title: "Ijara & Murabaha Clarity",
        description:
          "Understand the exact legal mechanics, ownership transfer, and profit-rate structure of each contract.",
      },
      {
        title: "Side-by-Side Comparison",
        description:
          "Evaluate Islamic profit rates, fees, and flexibility alongside conventional alternatives.",
      },
    ],
    eligibilityConsiderations: [
      "Islamic banks follow the same UAE Central Bank LTV and 50% DBR regulations as conventional lenders.",
      "Available for ready properties, selected off-plan handovers, and refinancing buyouts.",
    ],
    processSteps: [
      {
        step: "01",
        title: "Structure Selection",
        description: "Review Ijara vs. Murabaha options based on your property and goals.",
      },
      {
        step: "02",
        title: "Pre-Approval",
        description: "Submit income and identity documents for Islamic bank underwriting.",
      },
      {
        step: "03",
        title: "Valuation & Contract Execution",
        description: "Complete property valuation and sign Sharia-compliant financing contracts.",
      },
    ],
    requiredDocuments: [
      {
        category: "Standard Application Docs",
        items: [
          "Passport, Emirates ID & Residence Visa",
          "Salary certificate / company financials & 6 months' bank statements",
          "Property MOU / Title Deed copy",
        ],
      },
    ],
    faqs: [
      {
        question: "Are Islamic finance rates higher than conventional mortgages?",
        answer:
          "Islamic profit rates in the UAE are generally competitive with conventional interest rates. Depending on market conditions and bank promotions, total monthly payments are often very comparable.",
      },
      {
        question: "Can non-Muslims apply for Islamic home finance?",
        answer:
          "Yes. Islamic home finance in the UAE is open to all eligible residents and nationals regardless of faith.",
      },
    ],
    relatedSlugs: [
      {
        label: "First Home",
        href: "/home-loans/first-home",
        summary: "Guidance for first-time UAE buyers.",
      },
      {
        label: "Buyout & Transfer",
        href: "/refinance/buyout-mortgage-transfer",
        summary: "Switch an existing mortgage to Islamic finance.",
      },
    ],
    seoTitle: "Islamic Home Finance UAE | Sharia-Compliant Mortgages | NESTPATH",
    seoDescription:
      "Explore Sharia-compliant Ijara and Murabaha property financing in the UAE with NESTPATH Mortgage Brokers.",
  },
};

