"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Info } from "lucide-react";
import { calculateMortgage, formatAED } from "@/lib/mortgage-math";
import { SITE_CONFIG } from "@/data/site";

interface MortgageCalculatorProps {
  compact?: boolean;
}

export function MortgageCalculator({ compact = false }: MortgageCalculatorProps) {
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
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/15 bg-white">
      {/* Left: Inputs */}
      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7">
        <div className="flex items-center justify-between border-b border-black/10 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/65 font-medium">
              Repayment Estimator
            </p>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-black mt-1">
              Configure Your Mortgage
            </h3>
          </div>
          <span className="text-xs px-2.5 py-1 bg-[#f7f7f7] border border-black/10 text-[#303030]">
            AED
          </span>
        </div>

        {/* Property Price */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label
              htmlFor="calc-price"
              className="text-sm font-medium text-[#303030]"
            >
              Property Price (AED)
            </label>
            <div className="flex items-center border border-black/20 px-3 py-1.5 bg-[#f7f7f7]">
              <span className="text-xs text-[#303030]/60 mr-1.5">AED</span>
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
                className="w-28 text-right font-heading font-bold text-sm text-black bg-transparent focus:outline-none"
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
          <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1.5">
            <span>AED 300,000</span>
            <span>AED 15,000,000+</span>
          </div>
        </div>

        {/* Down Payment Percentage */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label
              htmlFor="calc-down"
              className="text-sm font-medium text-[#303030]"
            >
              Down Payment ({downPaymentPercent}%)
            </label>
            <span className="font-heading font-bold text-sm text-black">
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
          <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1.5">
            <span>15% (UAE National min.)</span>
            <span>20% (Resident)</span>
            <span>40%+ (Non-Res.)</span>
          </div>
        </div>

        {/* Interest Rate & Tenure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label
                htmlFor="calc-rate"
                className="text-sm font-medium text-[#303030]"
              >
                Illustrative Rate
              </label>
              <span className="font-heading font-bold text-sm text-black">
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
            <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1.5">
              <span>2.00%</span>
              <span>8.50%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label
                htmlFor="calc-tenure"
                className="text-sm font-medium text-[#303030]"
              >
                Loan Tenure
              </label>
              <span className="font-heading font-bold text-sm text-black">
                {tenureYears} {tenureYears === 1 ? "Year" : "Years"}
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
            <div className="flex justify-between text-[11px] text-[#303030]/60 mt-1.5">
              <span>5 Years</span>
              <span>25 Years</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 bg-[#f7f7f7] border border-black/10 text-xs text-[#303030]/80 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-black" />
          <p>
            Results are illustrative estimates based on standard reducing-balance amortisation. Actual mortgage terms, rates, and eligibility depend on lender approval and individual circumstances.
          </p>
        </div>
      </div>

      {/* Right: Dark Results Panel */}
      <div className="lg:col-span-5 bg-[#303030] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium">
            Estimated Monthly Payment
          </p>
          <div className="mt-2 font-heading font-bold text-4xl sm:text-5xl tracking-tight text-white">
            {formatAED(result.monthlyPayment)}
            <span className="text-sm font-normal text-white/60 ml-2">/ mo</span>
          </div>

          {/* Principal vs Interest Bar */}
          <div className="mt-8">
            <div className="flex justify-between text-xs text-white/75 mb-2">
              <span>Principal ({result.principalPercent}%)</span>
              <span>Interest ({result.interestPercent}%)</span>
            </div>
            <div className="w-full h-2.5 bg-white/15 flex overflow-hidden">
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
          <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Loan Amount</dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(result.loanAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Down Payment ({downPaymentPercent}%)</dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(result.downPaymentAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Total Interest Payable</dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(result.totalInterest)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/15">
              <dt className="text-white font-medium">Total Repayment</dt>
              <dd className="font-heading font-bold text-lg text-white">
                {formatAED(result.totalRepayment)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
          <Link
            href="/eligibility"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            <span>Check My Eligibility</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {!compact && (
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss With an Advisor</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

