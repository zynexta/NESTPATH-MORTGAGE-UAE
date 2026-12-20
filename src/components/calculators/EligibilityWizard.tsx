"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Home,
  Lock,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

interface WizardData {
  financeType: string;
  firstHome: string;
  propertyValue: string;
  foundProperty: string;
  employment: string;
  monthlyIncome: string;
  residency: string;
  fullName: string;
  whatsapp: string;
  email: string;
  agreed: boolean;
}

const STEP_LABELS = [
  { id: 1, label: "What to finance" },
  { id: 2, label: "First home" },
  { id: 3, label: "Property value" },
  { id: 4, label: "Found the property" },
  { id: 5, label: "Employment" },
  { id: 6, label: "Monthly income" },
  { id: 7, label: "Residency" },
  { id: 8, label: "Your details" },
];

const FINANCE_OPTIONS = [
  { label: "Ready property purchase", icon: Home },
  { label: "Off-plan property", icon: Building2 },
  { label: "Refinance / Buyout", icon: RefreshCw },
  { label: "Equity release", icon: Wallet },
];

const FIRST_HOME_OPTIONS = [
  "Yes, first home",
  "No, I own property already",
  "It's an investment property",
];

const PROPERTY_VALUE_OPTIONS = [
  "Below AED 1M",
  "AED 1M – 2M",
  "AED 2M – 5M",
  "AED 5M+",
];

const FOUND_PROPERTY_OPTIONS = [
  "Yes, property selected",
  "Still searching",
  "Just exploring options",
];

const EMPLOYMENT_OPTIONS = ["Salaried", "Self-employed / Business owner"];

const INCOME_OPTIONS = [
  "Below AED 10,000",
  "AED 10,000 – 25,000",
  "AED 25,000 – 50,000",
  "AED 50,000+",
];

const RESIDENCY_OPTIONS = ["Yes, UAE resident", "No, non-resident"];

export function EligibilityWizard() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [data, setData] = useState<WizardData>({
    financeType: "",
    firstHome: "",
    propertyValue: "",
    foundProperty: "",
    employment: "",
    monthlyIncome: "",
    residency: "",
    fullName: "",
    whatsapp: "",
    email: "",
    agreed: true,
  });

  const isRefinance = data.financeType === "Refinance / Buyout";

  const canContinue = () => {
    switch (step) {
      case 1:
        return Boolean(data.financeType);
      case 2:
        return Boolean(data.firstHome);
      case 3:
        return Boolean(data.propertyValue);
      case 4:
        return Boolean(data.foundProperty);
      case 5:
        return Boolean(data.employment);
      case 6:
        return Boolean(data.monthlyIncome);
      case 7:
        return Boolean(data.residency);
      case 8:
        return (
          data.fullName.trim().length >= 2 &&
          data.whatsapp.trim().length >= 7 &&
          data.email.includes("@") &&
          data.agreed
        );
      default:
        return false;
    }
  };

  const handleNext = () => {
    setError(null);
    if (!canContinue()) {
      setError("Please complete the required selection or details to continue.");
      return;
    }
    if (step === 3 && isRefinance) {
      setStep(5);
      return;
    }
    if (step < 8) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setError(null);
    if (step === 5 && isRefinance) {
      setStep(3);
      return;
    }
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      "Hello NESTPATH, I completed the Mortgage Eligibility Check:",
      `• Financing Goal: ${data.financeType}`,
      `• First Home Status: ${data.firstHome}`,
      `• Approximate Property Value: ${data.propertyValue}`,
      `• Property Status: ${isRefinance ? "Skipped (Refinance / Buyout)" : data.foundProperty}`,
      `• Employment: ${data.employment}`,
      `• Monthly Income: ${data.monthlyIncome}`,
      `• Residency: ${data.residency}`,
      `• Name: ${data.fullName}`,
      `• WhatsApp: ${data.whatsapp}`,
      `• Email: ${data.email}`,
    ];
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmitToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!canContinue()) {
      setError("Please enter your name, WhatsApp number, valid email, and accept consent.");
      return;
    }
    setCompleted(true);
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  const documentChecklist =
    data.employment === "Self-employed / Business owner"
      ? [
          "Passport, Emirates ID & Residence Visa (if UAE resident)",
          "Valid Trade Licence & Memorandum of Association (MOA)",
          "2 years of audited or management financials",
          "6–12 months of business and personal bank statements",
        ]
      : [
          "Passport, Emirates ID & Residence Visa (if UAE resident)",
          "Salary certificate addressed to the bank",
          "Last 3 to 6 months' payslips",
          "Last 6 months' personal bank statements",
        ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar Stepper */}
      <aside className="lg:col-span-4 bg-white rounded-2xl border border-black/10 shadow-[0_10px_32px_rgba(0,0,0,0.05)] p-6">
        <div className="pb-4 border-b border-black/10">
          <h2 className="font-heading font-bold text-lg text-black">
            Mortgage eligibility check
          </h2>
          <p className="text-xs text-[#303030]/65 mt-1">
            Step {step} of 8 · about 2 minutes
          </p>
        </div>

        <ol className="mt-4 space-y-1.5">
          {STEP_LABELS.map((item) => {
            const isCurrent = step === item.id;
            const isSkipped = item.id === 4 && isRefinance && step > 4;
            const isDone = step > item.id && !isSkipped;

            return (
              <li
                key={item.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isCurrent
                    ? "bg-[#f7f7f7] font-semibold text-black border border-black/10"
                    : isDone
                      ? "text-black/80"
                      : "text-[#303030]/50"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-heading font-bold shrink-0 ${
                    isCurrent
                      ? "bg-black text-white"
                      : isDone
                        ? "bg-black/10 text-black"
                        : "bg-[#f2f2f2] text-[#303030]/60"
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : item.id}
                </span>
                <span className="truncate">
                  {item.label}
                  {isSkipped && " (Skipped)"}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 pt-4 border-t border-black/10 flex items-center gap-2 text-xs text-[#303030]/75 bg-[#f7f7f7] px-3.5 py-2.5 rounded-xl">
          <Lock className="w-3.5 h-3.5 shrink-0 text-black" />
          <span>Private. No credit check.</span>
        </div>
      </aside>

      {/* Right Step Card */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-black/10 shadow-[0_10px_32px_rgba(0,0,0,0.05)] p-6 sm:p-8 lg:p-10">
        {/* 8-Segment Progress Bar */}
        <div className="grid grid-cols-8 gap-2 mb-8">
          {STEP_LABELS.map((item) => (
            <div
              key={item.id}
              className={`h-1.5 rounded-full transition-colors duration-300 ${
                item.id <= step ? "bg-black" : "bg-black/10"
              }`}
            />
          ))}
        </div>

        {completed ? (
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#f7f7f7] border border-black/10 text-xs font-medium text-black mb-3">
                <Check className="w-3.5 h-3.5" />
                <span>Eligibility Summary Ready</span>
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-black">
                Thank you, {data.fullName}.
              </h3>
              <p className="text-sm sm:text-base text-[#303030]/80 mt-2">
                Your responses have been formatted for our advisory desk. If WhatsApp did not open automatically, click the button below to send your details directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#f7f7f7] border border-black/10 text-sm">
              <div>
                <p className="text-xs text-[#303030]/60">Financing Goal</p>
                <p className="font-heading font-bold text-black mt-0.5">{data.financeType}</p>
              </div>
              <div>
                <p className="text-xs text-[#303030]/60">Property Value</p>
                <p className="font-heading font-bold text-black mt-0.5">{data.propertyValue}</p>
              </div>
              <div>
                <p className="text-xs text-[#303030]/60">Monthly Income</p>
                <p className="font-heading font-bold text-black mt-0.5">{data.monthlyIncome}</p>
              </div>
              <div>
                <p className="text-xs text-[#303030]/60">Residency Status</p>
                <p className="font-heading font-bold text-black mt-0.5">{data.residency}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-black/10 space-y-2.5">
              <p className="font-heading font-bold text-sm text-black">
                Typical Documents Checklist ({data.employment})
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#303030]/85">
                {documentChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-black" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#303030] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" color="#25D366" />
                <span>Send Details on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setCompleted(false);
                  setStep(1);
                }}
                className="px-6 py-3.5 rounded-lg border border-black/20 text-sm font-medium text-black hover:border-black transition-colors cursor-pointer"
              >
                Start Over
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitToWhatsApp} className="space-y-6">
            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-black">
                    What are you looking to finance?
                  </h3>
                  <p className="text-sm text-[#303030]/75 mt-2">
                    Pick the one that fits best. Refinance / Buyout skips the property question.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {FINANCE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const selected = data.financeType === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setData({ ...data, financeType: opt.label })}
                        className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          selected
                            ? "border-black bg-[#f7f7f7] shadow-sm"
                            : "border-black/15 bg-white hover:border-black/40"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                              selected
                                ? "bg-black text-white"
                                : "bg-[#f7f7f7] text-black border border-black/10"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-sm font-medium text-black">
                            {opt.label}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            selected
                              ? "bg-black border-black text-white"
                              : "border-black/25"
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <OptionStep
                title="Is this your first home in the UAE?"
                subtitle="Banks can lend more on a first home."
                options={FIRST_HOME_OPTIONS}
                value={data.firstHome}
                onChange={(val) => setData({ ...data, firstHome: val })}
              />
            )}

            {/* Step 3 */}
            {step === 3 && (
              <OptionStep
                title="What is the approximate property value?"
                subtitle="A rough range is fine."
                options={PROPERTY_VALUE_OPTIONS}
                value={data.propertyValue}
                onChange={(val) => setData({ ...data, propertyValue: val })}
                twoColumns
              />
            )}

            {/* Step 4 */}
            {step === 4 && (
              <OptionStep
                title="Have you found the property yet?"
                subtitle="Skipped for Refinance / Buyout."
                options={FOUND_PROPERTY_OPTIONS}
                value={data.foundProperty}
                onChange={(val) => setData({ ...data, foundProperty: val })}
              />
            )}

            {/* Step 5 */}
            {step === 5 && (
              <OptionStep
                title="What is your employment status?"
                subtitle="This decides which documents the banks will ask you for."
                options={EMPLOYMENT_OPTIONS}
                value={data.employment}
                onChange={(val) => setData({ ...data, employment: val })}
                twoColumns
              />
            )}

            {/* Step 6 */}
            {step === 6 && (
              <OptionStep
                title="What is your monthly income?"
                subtitle="Before deductions."
                options={INCOME_OPTIONS}
                value={data.monthlyIncome}
                onChange={(val) => setData({ ...data, monthlyIncome: val })}
                twoColumns
              />
            )}

            {/* Step 7 */}
            {step === 7 && (
              <OptionStep
                title="Are you a UAE resident?"
                subtitle="Residency status affects minimum down payment thresholds."
                options={RESIDENCY_OPTIONS}
                value={data.residency}
                onChange={(val) => setData({ ...data, residency: val })}
                twoColumns
              />
            )}

            {/* Step 8 */}
            {step === 8 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-black">
                    Where should we send your result?
                  </h3>
                  <p className="text-sm text-[#303030]/75 mt-2">
                    Enter your details below to connect directly with a NESTPATH advisor on WhatsApp with all your answers pre-filled.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="wiz-name"
                      className="block text-xs font-medium text-[#303030] mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="wiz-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={data.fullName}
                      onChange={(e) =>
                        setData({ ...data, fullName: e.target.value })
                      }
                      className="w-full rounded-lg border border-black/20 px-4 py-3 text-sm text-black bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wiz-wa"
                      className="block text-xs font-medium text-[#303030] mb-1.5"
                    >
                      WhatsApp number *
                    </label>
                    <input
                      id="wiz-wa"
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={data.whatsapp}
                      onChange={(e) =>
                        setData({ ...data, whatsapp: e.target.value })
                      }
                      className="w-full rounded-lg border border-black/20 px-4 py-3 text-sm text-black bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wiz-email"
                      className="block text-xs font-medium text-[#303030] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="wiz-email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={data.email}
                      onChange={(e) =>
                        setData({ ...data, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-black/20 px-4 py-3 text-sm text-black bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#303030]/80 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={data.agreed}
                      onChange={(e) =>
                        setData({ ...data, agreed: e.target.checked })
                      }
                      className="mt-0.5 accent-black"
                    />
                    <span>
                      I agree NESTPATH may contact me regarding my mortgage eligibility enquiry.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs font-medium text-black bg-[#f7f7f7] border border-black/20 px-3.5 py-2.5 rounded-lg">
                {error}
              </p>
            )}

            {/* Navigation Footer */}
            <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#303030] hover:text-black cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <span />
              )}

              {step < 8 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canContinue()}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#303030] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#303030] transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                  <span>Send via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function OptionStep({
  title,
  subtitle,
  options,
  value,
  onChange,
  twoColumns = false,
}: {
  title: string;
  subtitle: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  twoColumns?: boolean;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-heading font-bold text-2xl sm:text-3xl text-black">
          {title}
        </h3>
        <p className="text-sm text-[#303030]/75 mt-2">{subtitle}</p>
      </div>

      <div
        className={`grid grid-cols-1 ${
          twoColumns ? "sm:grid-cols-2" : ""
        } gap-3.5`}
      >
        {options.map((opt) => {
          const selected = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                selected
                  ? "border-black bg-[#f7f7f7] shadow-sm"
                  : "border-black/15 bg-white hover:border-black/40"
              }`}
            >
              <span className="text-sm font-medium text-black">{opt}</span>
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected
                    ? "bg-black border-black text-white"
                    : "border-black/25"
                }`}
              >
                {selected && <Check className="w-3 h-3" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

