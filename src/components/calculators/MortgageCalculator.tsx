"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { calculateMortgage, formatAED } from "@/lib/mortgage-math";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { AR_TRANSLATIONS } from "@/data/translations";

interface MortgageCalculatorProps {
  compact?: boolean;
}

const DOWN_PAYMENT_PRESETS = [15, 20, 25, 40];

export function MortgageCalculator({ compact = false }: MortgageCalculatorProps) {
  const { isArabic } = useLanguage();
  const ar = AR_TRANSLATIONS.calculator;

  const [propertyPrice, setPropertyPrice] = useState(2000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [annualInterestRate, setAnnualInterestRate] = useState(4.25);
  const [tenureYears, setTenureYears] = useState(25);

  const result = useMemo(
    () =>
      calculateMortgage({
        propertyPrice,
        downPaymentPercent,
        annualInterestRate,
        tenureYears,
      }),
    [propertyPrice, downPaymentPercent, annualInterestRate, tenureYears]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      {/* Left Card: Inputs */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-black/10 shadow-[0_10px_32px_rgba(0,0,0,0.05)] p-5 sm:p-6 lg:p-7 flex flex-col justify-between space-y-5">
        <div className="flex items-center justify-between border-b border-black/10 pb-3.5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/65 font-medium">
              {isArabic ? ar.estimatorEyebrow : "Repayment Estimator"}
            </p>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-black mt-0.5">
              {isArabic ? ar.estimatorTitle : "Configure Your Mortgage"}
            </h3>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#f7f7f7] border border-black/10 text-[#303030]">
            AED
          </span>
        </div>

        {/* Property Price */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label
              htmlFor="calc-price"
              className="text-sm font-medium text-[#303030]"
            >
              {isArabic ? ar.priceLabel : "Property Price (AED)"}
            </label>
            <div className="flex items-center rounded-lg border border-black/15 px-3 py-1 bg-[#f7f7f7]">
              <span className="text-xs text-[#303030]/60 me-1.5">AED</span>
              <input
                id="calc-price"
                type="number"
                min={250000}
                max={30000000}
                step={50000}
                value={propertyPrice}
                onChange={(e) =>
                  setPropertyPrice(Math.max(0, Number(e.target.value) || 0))
                }
                dir="ltr"
                className="w-24 text-right font-heading font-bold text-sm text-black bg-transparent focus:outline-none"
              />
            </div>
          </div>
          <input
            type="range"
            min={300000}
            max={15000000}
            step={50000}
            value={Math.min(15000000, Math.max(300000, propertyPrice))}
            onChange={(e) => setPropertyPrice(Number(e.target.value))}
            aria-label="Property Price Slider"
            className="np-slider"
          />
          <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1" dir="ltr">
            <span>AED 300,000</span>
            <span>AED 15,000,000+</span>
          </div>
        </div>

        {/* Down Payment Percentage + Quick Presets */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="calc-down"
                className="text-sm font-medium text-[#303030]"
              >
                {isArabic ? ar.downPaymentLabel : "Down Payment"} ({downPaymentPercent}%)
              </label>
              <div className="flex items-center gap-1">
                {DOWN_PAYMENT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDownPaymentPercent(preset)}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
                      downPaymentPercent === preset
                        ? "bg-black text-white border-black"
                        : "bg-[#f7f7f7] text-[#303030] border-black/10 hover:border-black/30"
                    }`}
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
            <span dir="ltr" className="font-heading font-bold text-sm text-black">
              {formatAED(result.downPaymentAmount)}
            </span>
          </div>
          <input
            id="calc-down"
            type="range"
            min={15}
            max={80}
            step={1}
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className="np-slider"
          />
          <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1">
            <span>15% ({isArabic ? "مواطن" : "UAE National"})</span>
            <span>20% ({isArabic ? "مقيم" : "Resident"})</span>
            <span>40%+ ({isArabic ? "غير مقيم" : "Non-Res."})</span>
          </div>
        </div>

        {/* Interest Rate & Tenure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="calc-rate"
                className="text-sm font-medium text-[#303030]"
              >
                {isArabic ? ar.rateLabel : "Illustrative Rate"}
              </label>
              <span dir="ltr" className="font-heading font-bold text-sm text-black">
                {annualInterestRate.toFixed(2)}%
              </span>
            </div>
            <input
              id="calc-rate"
              type="range"
              min={2.0}
              max={8.5}
              step={0.05}
              value={annualInterestRate}
              onChange={(e) => setAnnualInterestRate(Number(e.target.value))}
              className="np-slider"
            />
            <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1" dir="ltr">
              <span>2.00%</span>
              <span>8.50%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="calc-tenure"
                className="text-sm font-medium text-[#303030]"
              >
                {isArabic ? ar.tenureLabel : "Loan Tenure"}
              </label>
              <span className="font-heading font-bold text-sm text-black">
                {tenureYears}{" "}
                {isArabic
                  ? ar.years
                  : tenureYears === 1
                    ? "Year"
                    : "Years"}
              </span>
            </div>
            <input
              id="calc-tenure"
              type="range"
              min={5}
              max={25}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="np-slider"
            />
            <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1">
              <span>5 {isArabic ? ar.years : "Years"}</span>
              <span>25 {isArabic ? ar.years : "Years"}</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f7f7] border border-black/10 text-xs text-[#303030]/80 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-black" />
          <p>
            {isArabic
              ? ar.disclaimer
              : "Results are illustrative estimates based on standard reducing-balance amortisation. Actual terms depend on lender approval and individual circumstances."}
          </p>
        </div>
      </div>

      {/* Right Card: Dark Results Card */}
      <div className="lg:col-span-5 bg-[#303030] text-white rounded-2xl border border-white/10 shadow-[0_16px_42px_rgba(0,0,0,0.18)] p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium">
            {isArabic ? ar.monthlyHeading : "Estimated Monthly Payment"}
          </p>
          <div className="mt-1.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-white">
            <span dir="ltr">{formatAED(result.monthlyPayment)}</span>
            <span className="text-sm font-normal text-white/60 ms-2">
              {isArabic ? ar.perMonth : "/ mo"}
            </span>
          </div>

          {/* Principal vs Interest Bar */}
          <div className="mt-5">
            <div className="flex justify-between text-xs text-white/75 mb-1.5">
              <span>
                {isArabic ? ar.principal : "Principal"} ({result.principalPercent}%)
              </span>
              <span>
                {isArabic ? ar.interest : "Interest"} ({result.interestPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/15 flex overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-300"
                style={{ width: `${result.principalPercent}%` }}
              />
              <div
                className="bg-black h-full transition-all duration-300"
                style={{ width: `${result.interestPercent}%` }}
              />
            </div>
          </div>

          {/* Breakdown Grid */}
          <dl className="mt-5 space-y-3 border-t border-white/15 pt-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-white/70">
                {isArabic ? ar.loanAmount : "Loan Amount"}
              </dt>
              <dd dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.loanAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">
                {isArabic ? ar.downPaymentLabel : "Down Payment"} ({downPaymentPercent}%)
              </dt>
              <dd dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.downPaymentAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">
                {isArabic ? ar.totalInterest : "Total Interest Payable"}
              </dt>
              <dd dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.totalInterest)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/15">
              <dt className="text-white font-medium">
                {isArabic ? ar.totalRepayment : "Total Repayment"}
              </dt>
              <dd dir="ltr" className="font-heading font-bold text-base sm:text-lg text-white">
                {formatAED(result.totalRepayment)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 pt-4 border-t border-white/15 space-y-2.5">
          <Link
            href="/eligibility"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            <span>{isArabic ? ar.checkEligibility : "Check My Eligibility"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
          {!compact && (
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" color="#25D366" />
              <span>
                {isArabic ? ar.discussAdvisor : "Discuss With an Advisor"}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
