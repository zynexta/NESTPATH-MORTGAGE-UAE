export function SEOContentSection() {
  return (
    <section className="bg-white py-16 lg:py-24 border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#303030]/60 mb-3">
              UAE Property Finance Guide
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-black leading-tight">
              Navigating mortgage options across Dubai and the UAE.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm text-[#303030]/85 leading-relaxed">
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-base text-black">
                Home Loans for UAE Residents &amp; Expats
              </h3>
              <p>
                Working with experienced mortgage brokers in the UAE helps buyers compare conventional and Sharia-compliant home loans without approaching multiple banks individually. Whether you are purchasing a ready villa or an apartment in Dubai, Sharjah, or Ajman, understanding Loan-to-Value thresholds and Debt-Burden Ratio rules early ensures a smoother pre-approval.
              </p>
              <h3 className="font-heading font-bold text-base text-black pt-2">
                Non-Resident &amp; International Buyers
              </h3>
              <p>
                International investors—including GCC and Saudi buyers in Dubai—can access dedicated non-resident mortgage options through selected UAE lenders. An advisor clarifies country eligibility, minimum equity requirements, and cross-border documentation before you commit to a purchase.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading font-bold text-base text-black">
                Mortgage Refinancing &amp; Equity Release
              </h3>
              <p>
                Existing homeowners regularly review their mortgage once an introductory fixed-rate period ends. Through a structured mortgage buyout or transfer, borrowers can evaluate updated rates, adjust loan tenure, or release built-up equity while accounting for settlement and registration costs.
              </p>
              <h3 className="font-heading font-bold text-base text-black pt-2">
                Sharia-Compliant Islamic Finance
              </h3>
              <p>
                Islamic home finance structures such as Ijara and Murabaha allow both UAE nationals and expatriate residents to finance property without interest, with profit rates and contract terms reviewed under Sharia governance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

