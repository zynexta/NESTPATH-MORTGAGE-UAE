"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Info, MessageCircle } from "lucide-react";
import {
  calculateEligibility,
  formatAED,
  ResidencyStatus,
} from "@/lib/mortgage-math";
import { SITE_CONFIG } from "@/data/site";

export function EligibilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState(35000);
  const [monthlyCommitments, setMonthlyCommitments] = useState(2500);
  const [creditCardLimits, setCreditCardLimits] = useState(30000);
  const [residencyStatus, setResidencyStatus] =
    useState<ResidencyStatus>("resident");
  const [tenureYears, setTenureYears] = useState(25);
  const [indicativeRate, setIndicativeRate] = useState(4.25);

  const result = useMemo(
    () =>
      calculateEligibility({
        monthlyIncome,
        monthlyCommitments,
        creditCardLimits,
        residencyStatus,
        tenureYears,
        indicativeRate,
      }),
    [
      monthlyIncome,
      monthlyCommitments,
      creditCardLimits,
      residencyStatus,
      tenureYears,
      indicativeRate,
    ]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      {/* Left: Inputs */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-black/10 shadow-[0_10px_32px_rgba(0,0,0,0.05)] p-6 sm:p-8 space-y-6">
        <div className="border-b border-black/10 pb-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/65 font-medium">
            Indicative Borrowing Capacity
          </p>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-black mt-1">
            Your Financial Profile
          </h3>
        </div>

        {/* Residency Status */}
        <div>
          <label className="block text-sm font-medium text-[#303030] mb-2.5">
            Residency Status
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "resident", label: "UAE Resident" },
              { id: "national", label: "UAE National" },
              { id: "non-resident", label: "Non-Resident" },
            ].map((item) => {
              const active = residencyStatus === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setResidencyStatus(item.id as ResidencyStatus)}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#303030] border-black/20 hover:border-black"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monthly Income */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="elig-income"
              className="text-sm font-medium text-[#303030]"
            >
              Gross Monthly Income (AED)
            </label>
            <input
              id="elig-income"
              type="number"
              min={0}
              step={1000}
              value={monthlyIncome}
              onChange={(e) =>
                setMonthlyIncome(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-32 text-right font-heading font-bold text-sm text-black rounded-lg border border-black/20 px-3 py-1.5 bg-[#f7f7f7] focus:outline-none focus:border-black"
            />
          </div>
          <input
            type="range"
            min={10000}
            max={200000}
            step={1000}
            value={Math.min(200000, Math.max(10000, monthlyIncome))}
            onChange={(e) => setMonthlyIncome(Number(e.target.value))}
            aria-label="Monthly Income Slider"
            className="np-slider"
          />
        </div>

        {/* Existing Monthly Loan Commitments & Credit Card Limits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="elig-commitments"
              className="block text-sm font-medium text-[#303030] mb-2"
            >
              Monthly Loan Repayments (AED)
            </label>
            <input
              id="elig-commitments"
              type="number"
              min={0}
              step={250}
              value={monthlyCommitments}
              onChange={(e) =>
                setMonthlyCommitments(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-full font-heading font-bold text-sm text-black rounded-lg border border-black/20 px-3.5 py-2.5 bg-[#f7f7f7] focus:outline-none focus:border-black"
            />
            <p className="text-[11px] text-[#303030]/60 mt-1">
              Car loans, personal loans, or existing mortgages.
            </p>
          </div>

          <div>
            <label
              htmlFor="elig-cards"
              className="block text-sm font-medium text-[#303030] mb-2"
            >
              Total Credit Card Limits (AED)
            </label>
            <input
              id="elig-cards"
              type="number"
              min={0}
              step={5000}
              value={creditCardLimits}
              onChange={(e) =>
                setCreditCardLimits(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-full font-heading font-bold text-sm text-black rounded-lg border border-black/20 px-3.5 py-2.5 bg-[#f7f7f7] focus:outline-none focus:border-black"
            />
            <p className="text-[11px] text-[#303030]/60 mt-1">
              Typically factored at 5% of total limit per month.
            </p>
          </div>
        </div>

        {/* Tenure & Indicative Rate */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="elig-tenure"
                className="text-sm font-medium text-[#303030]"
              >
                Preferred Tenure
              </label>
              <span className="font-heading font-bold text-sm text-black">
                {tenureYears} Years
              </span>
            </div>
            <input
              id="elig-tenure"
              type="range"
              min={5}
              max={25}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="np-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="elig-rate"
                className="text-sm font-medium text-[#303030]"
              >
                Illustrative Rate
              </label>
              <span className="font-heading font-bold text-sm text-black">
                {indicativeRate.toFixed(2)}%
              </span>
            </div>
            <input
              id="elig-rate"
              type="range"
              min={2.5}
              max={8.0}
              step={0.05}
              value={indicativeRate}
              onChange={(e) => setIndicativeRate(Number(e.target.value))}
              className="np-slider"
            />
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f7f7f7] border border-black/10 text-xs text-[#303030]/80 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-black" />
          <p>
            <strong>Estimation Assumptions:</strong> Uses a 50% Debt-Burden Ratio (DBR) ceiling, 5% monthly allowance on credit card limits, and indicative minimum down payments (15% UAE National, 20% Resident, 40% Non-Resident). Actual lender underwriting, stress-test rates, and age caps vary by bank.
          </p>
        </div>
      </div>

      {/* Right: Dark Results */}
      <div className="lg:col-span-5 bg-[#303030] text-white rounded-2xl border border-white/10 shadow-[0_16px_42px_rgba(0,0,0,0.18)] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium">
            Estimated Borrowing Power
          </p>
          <div className="mt-2 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-white">
            {formatAED(result.estimatedMaxLoan)}
          </div>
          <p className="text-xs text-white/65 mt-1">
            Indicative maximum mortgage amount
          </p>

          <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Indicative Property Budget</dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(result.estimatedMaxPropertyPrice)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">
                Typical Min. Down Payment ({result.minDownPaymentPercent}%)
              </dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(
                  result.estimatedMaxPropertyPrice *
                    (result.minDownPaymentPercent / 100)
                )}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Available Monthly Capacity</dt>
              <dd className="font-heading font-bold text-white">
                {formatAED(result.availableMonthlyCapacity)} / mo
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-white/70">Est. Upfront Fees (6%–8%)</dt>
              <dd className="font-heading font-bold text-white text-right">
                {formatAED(result.estimatedUpfrontCostsLow)} –{" "}
                {formatAED(result.estimatedUpfrontCostsHigh)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
          <Link
            href="/contact"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            <span>Request Advisor Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp These Figures</span>
          </a>
        </div>
      </div>
    </div>
  );
}

