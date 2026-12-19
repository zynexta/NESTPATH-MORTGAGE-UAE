import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy | NESTPATH Mortgage Brokers",
  description: "Privacy Policy for NESTPATH Mortgage Brokers UAE.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-black text-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} tone="dark" />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#303030]/85 leading-relaxed">
          <p>
            NESTPATH Mortgage Brokers respects your privacy and is committed to protecting personal information shared with us in accordance with applicable UAE data protection standards.
          </p>
          <h2 className="font-heading font-bold text-xl text-black pt-2">
            1. Information on This Website
          </h2>
          <p>
            Interactive calculators and consultation preparation forms on this website operate in your browser to help you estimate mortgage figures or format an enquiry for WhatsApp or email. No financial or personal form data is stored in a backend database by this static frontend website.
          </p>
          <h2 className="font-heading font-bold text-xl text-black pt-2">
            2. Direct Advisory Communications
          </h2>
          <p>
            When you choose to contact NESTPATH directly via phone, email, or WhatsApp, any information you provide is used solely to assess your mortgage enquiry and coordinate with relevant financial institutions at your request.
          </p>
        </div>
      </section>
    </>
  );
}

