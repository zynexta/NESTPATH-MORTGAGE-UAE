"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Coins,
  Home,
  Info,
  Layers,
  Minus,
  Percent,
  Plus,
  ReceiptText,
  Calculator,
} from "lucide-react";
import { calculateMortgage, formatAED, formatNumber } from "@/lib/mortgage-math";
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

  const stepPrice = (delta: number) =>
    setPropertyPrice((prev) => Math.min(30000000, Math.max(250000, prev + delta)));

  const stepDownPct = (delta: number) =>
    setDownPaymentPercent((prev) => Math.min(80, Math.max(15, prev + delta)));

  const stepRate = (delta: number) =>
    setAnnualInterestRate((prev) =>
      Math.min(10, Math.max(1, Number((prev + delta).toFixed(2))))
    );

  const stepTenure = (delta: number) =>
    setTenureYears((prev) => Math.min(25, Math.max(1, prev + delta)));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      {/* Left White Card: Stepper Inputs */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-black/10 shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-5 sm:p-6 lg:p-7 flex flex-col justify-between space-y-5">
        {/* Card Header */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-white border border-black/10 shadow-xs flex items-center justify-center text-black shrink-0">
              <Home className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#303030]/60 font-medium">
                {isArabic ? ar.estimatorEyebrow : "MORTGAGE CALCULATOR"}
              </p>
              <h3 className="font-heading font-bold text-base sm:text-xl text-black leading-tight truncate">
                {isArabic ? ar.estimatorTitle : "Configure Your Mortgage"}
              </h3>
            </div>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-lg bg-[#f4f4f4] border border-black/10 text-[#303030] shrink-0">
            AED
          </span>
        </div>

        {/* Input Rows */}
        <div className="space-y-4">
          {/* 1. Property Price */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0">
                <Home className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <label
                  htmlFor="calc-price"
                  className="block font-heading font-bold text-sm text-black"
                >
                  {isArabic ? ar.priceLabel : "Property Price"}
                </label>
                <span className="block text-xs text-[#303030]/65">
                  {isArabic ? "إجمالي قيمة العقار" : "Total value of the property"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 rounded-xl border border-black/10 bg-[#fafafa] px-3 py-2 sm:w-64 shrink-0">
              <div className="flex items-center gap-1.5 min-w-0" dir="ltr">
                <span className="text-xs text-[#303030]/55 font-medium">AED</span>
                <input
                  id="calc-price"
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(propertyPrice)}
                  onChange={(e) => {
                    const raw = Number(e.target.value.replace(/[^0-9]/g, ""));
                    if (!Number.isNaN(raw)) {
                      setPropertyPrice(Math.min(50000000, raw));
                    }
                  }}
                  className="w-24 font-heading font-bold text-sm text-black bg-transparent focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => stepPrice(-50000)}
                  aria-label="Decrease property price"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPrice(50000)}
                  aria-label="Increase property price"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 2. Down Payment + Presets */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 sm:pt-1">
              <span className="w-10 h-10 rounded-xl bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0">
                <Layers className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <span className="block font-heading font-bold text-sm text-black">
                  {isArabic ? ar.downPaymentLabel : "Down Payment"}
                </span>
                <span className="block text-xs text-[#303030]/65">
                  {isArabic
                    ? `دفعتك الأولى (${downPaymentPercent}%)`
                    : `Your initial payment (${downPaymentPercent}%)`}
                </span>
              </div>
            </div>

            <div className="space-y-2 sm:w-64 shrink-0">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-black/10 bg-[#fafafa] px-3 py-2">
                <div className="flex items-center gap-1.5 min-w-0" dir="ltr">
                  <span className="text-xs text-[#303030]/55 font-medium">AED</span>
                  <span className="font-heading font-bold text-sm text-black">
                    {formatNumber(result.downPaymentAmount)}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepDownPct(-1)}
                    aria-label="Decrease down payment"
                    className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDownPct(1)}
                    aria-label="Increase down payment"
                    className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {DOWN_PAYMENT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDownPaymentPercent(preset)}
                    className={`py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      downPaymentPercent === preset
                        ? "bg-black text-white border-black"
                        : "bg-[#f4f4f4] text-[#303030] border-black/10 hover:border-black/30"
                    }`}
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Illustrative Rate */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0">
                <Percent className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <span className="block font-heading font-bold text-sm text-black">
                  {isArabic ? ar.rateLabel : "Illustrative Rate"}
                </span>
                <span className="block text-xs text-[#303030]/65">
                  {isArabic ? "معدل الفائدة الاسترشادي" : "Indicative interest rate"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-black/10 bg-[#fafafa] px-3 py-2 sm:w-64 shrink-0">
              <span dir="ltr" className="font-heading font-bold text-sm text-black">
                {annualInterestRate.toFixed(2)}%
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => stepRate(-0.1)}
                  aria-label="Decrease rate"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepRate(0.1)}
                  aria-label="Increase rate"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 4. Loan Tenure */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#f7f7f7] border border-black/10 flex items-center justify-center text-black shrink-0">
                <Calendar className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <span className="block font-heading font-bold text-sm text-black">
                  {isArabic ? ar.tenureLabel : "Loan Tenure"}
                </span>
                <span className="block text-xs text-[#303030]/65">
                  {isArabic ? "فترة السداد" : "Repayment period"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-black/10 bg-[#fafafa] px-3 py-2 sm:w-64 shrink-0">
              <span className="font-heading font-bold text-sm text-black">
                {tenureYears}{" "}
                {isArabic
                  ? ar.years
                  : tenureYears === 1
                    ? "Year"
                    : "Years"}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => stepTenure(-1)}
                  aria-label="Decrease tenure"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTenure(1)}
                  aria-label="Increase tenure"
                  className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f4f4f4] border border-black/5 text-xs text-[#303030]/75 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#303030]" />
          <p>
            {isArabic
              ? ar.disclaimer
              : "Results are illustrative estimates based on standard reducing-balance amortisation. Actual terms depend on bank approval and individual circumstances."}
          </p>
        </div>
      </div>

      {/* Right Dark Results Card */}
      <div className="lg:col-span-5 relative overflow-hidden bg-[#171717] text-white rounded-2xl border border-white/10 shadow-[0_18px_46px_rgba(0,0,0,0.22)] p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
        {/* Subtle Architectural Image Accent in Top-Right */}
        <div className="pointer-events-none absolute top-0 right-0 w-56 h-36 opacity-35">
          <Image
            src="/images/hero-architecture.jpg"
            alt="Modern architecture"
            fill
            className="object-cover grayscale"
            sizes="224px"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-[#171717]/75 to-[#171717]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent" />
        </div>

        <div className="relative z-10">
          <p className="text-xs font-medium text-white/70">
            {isArabic ? ar.monthlyHeading : "Estimated Monthly Payment"}
          </p>
          <div className="mt-2 font-heading font-bold text-3xl sm:text-[2.5rem] tracking-tight text-white">
            <span dir="ltr">{formatAED(result.monthlyPayment)}</span>
            <span className="text-sm font-normal text-white/60 ms-2">
              {isArabic ? ar.perMonth : "/ mo"}
            </span>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 space-y-3.5 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-white/75">
                <Calculator className="w-4 h-4 text-white/50 shrink-0" />
                <span>{isArabic ? ar.loanAmount : "Loan Amount"}</span>
              </div>
              <span dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.loanAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-white/75">
                <Coins className="w-4 h-4 text-white/50 shrink-0" />
                <span>
                  {isArabic ? ar.downPaymentLabel : "Down Payment"} ({downPaymentPercent}%)
                </span>
              </div>
              <span dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.downPaymentAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-white/75">
                <Percent className="w-4 h-4 text-white/50 shrink-0" />
                <span>{isArabic ? ar.totalInterest : "Total Interest Payable"}</span>
              </div>
              <span dir="ltr" className="font-heading font-bold text-white">
                {formatAED(result.totalInterest)}
              </span>
            </div>
          </div>

          {/* Highlighted Total Repayment Bar */}
          <div className="mt-5 rounded-xl bg-white/[0.08] border border-white/10 px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-medium text-white">
              <ReceiptText className="w-4 h-4 text-white/70 shrink-0" />
              <span>{isArabic ? ar.totalRepayment : "Total Repayment"}</span>
            </div>
            <span dir="ltr" className="font-heading font-bold text-base sm:text-lg text-white">
              {formatAED(result.totalRepayment)}
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-6 space-y-2.5">
          <Link
            href="/eligibility"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            <span>{isArabic ? ar.checkEligibility : "Check My Eligibility"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
          {!compact && (
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/25 bg-white/[0.04] text-white text-sm font-medium hover:bg-white/10 transition-colors"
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
