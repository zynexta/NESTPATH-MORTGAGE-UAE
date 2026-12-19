import { FAQItem } from "@/types/mortgage";

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    category: "First-Time Buyers",
    question: "How much down payment do first-time buyers generally need in the UAE?",
    answer:
      "Down payment requirements depend on residency status, property value, and whether the purchase is a first home or an additional property. Under general UAE Central Bank guidelines, eligible UAE nationals and expatriate residents often have different minimum Loan-to-Value (LTV) thresholds than non-residents. In addition to the down payment, buyers should budget separately for government registration, valuation, and transaction fees.",
  },
  {
    category: "Eligibility",
    question: "How is mortgage eligibility assessed by UAE banks?",
    answer:
      "Lenders typically evaluate your monthly income, employment stability or business financials, existing financial commitments (including car loans, personal loans, and a percentage of credit card limits), and your Debt-Burden Ratio (DBR). Under UAE Central Bank rules, total monthly debt obligations generally cannot exceed 50% of gross monthly income, though individual bank policies vary.",
  },
  {
    category: "Non-Residents",
    question: "Can non-residents apply for a mortgage in Dubai or the wider UAE?",
    answer:
      "Yes. Selected UAE banks offer residential mortgages to non-resident buyers and international investors, subject to country eligibility, verifiable overseas income, and higher minimum down payment requirements compared to UAE residents. NESTPATH helps structure documentation and identify lenders whose criteria match your profile.",
  },
  {
    category: "Refinancing",
    question: "When does it make sense to refinance or transfer an existing mortgage?",
    answer:
      "Homeowners often review their mortgage when a fixed-rate introductory period is ending, when market rates shift, or when they wish to adjust their loan tenure or release equity from an appreciated property. A buyout involves comparing potential rate savings against early settlement, valuation, and transfer costs.",
  },
  {
    category: "Documentation",
    question: "What documents are typically required for mortgage pre-approval?",
    answer:
      "For salaried applicants, banks commonly request a passport and Emirates ID copy, residence visa, salary certificate, recent payslips, and 3 to 6 months of personal bank statements. Self-employed applicants are usually asked for trade licences, audited or management financials, and business bank statements. Exact requirements depend on the lender.",
  },
  {
    category: "Islamic Finance",
    question: "How does Islamic home finance differ from a conventional mortgage?",
    answer:
      "Islamic home finance avoids interest (riba) and instead uses Sharia-compliant structures such as Ijara (lease-to-own) or Murabaha (cost-plus sale). Rather than an interest rate, lenders apply a profit rate, and the underlying contract structure is reviewed by a Sharia supervisory board. Both UAE nationals and expatriates can apply for Islamic financing.",
  },
];

export const ALL_FAQS: FAQItem[] = [
  ...HOMEPAGE_FAQS,
  {
    category: "Off-Plan",
    question: "Can I get a mortgage for an off-plan property in the UAE?",
    answer:
      "Yes, though options are more specific than for ready properties. Some banks finance off-plan purchases from approved developers once a certain construction milestone or payment threshold is reached, while many buyers arrange mortgage pre-approval ahead of handover to settle the final developer balance.",
  },
  {
    category: "Process",
    question: "Why should I obtain a mortgage pre-approval before making an offer?",
    answer:
      "A pre-approval clarifies your realistic borrowing budget, strengthens your position when negotiating with sellers or developers, and helps avoid delays once a Memorandum of Understanding (MOU) is signed.",
  },
  {
    category: "Costs",
    question: "What additional upfront costs should I budget for besides the down payment?",
    answer:
      "Buyers in the UAE typically budget for emirate-specific land department or municipality registration fees, mortgage registration fees, bank processing and valuation fees, real estate agency commission, and life or property insurance where applicable.",
  },
  {
    category: "Tenure",
    question: "What is the maximum mortgage tenure available in the UAE?",
    answer:
      "Maximum mortgage tenure is typically up to 25 years, subject to the borrower's age at loan maturity (commonly capped at 65 for salaried borrowers and 70 for self-employed borrowers, depending on the bank).",
  },
];

