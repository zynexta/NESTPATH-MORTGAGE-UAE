export interface MortgageInput {
  propertyPrice: number;
  downPaymentPercent: number;
  annualInterestRate: number;
  tenureYears: number;
}

export interface MortgageResult {
  loanAmount: number;
  downPaymentAmount: number;
  monthlyPayment: number;
  totalRepayment: number;
  totalInterest: number;
  principalPercent: number;
  interestPercent: number;
}

export function calculateMortgage({
  propertyPrice,
  downPaymentPercent,
  annualInterestRate,
  tenureYears,
}: MortgageInput): MortgageResult {
  const safePrice = Math.max(0, propertyPrice);
  const safeDownPct = Math.min(90, Math.max(5, downPaymentPercent));
  const safeRate = Math.max(0, annualInterestRate);
  const safeYears = Math.min(25, Math.max(1, tenureYears));

  const downPaymentAmount = safePrice * (safeDownPct / 100);
  const loanAmount = Math.max(0, safePrice - downPaymentAmount);
  const totalMonths = safeYears * 12;
  const monthlyRate = safeRate / 100 / 12;

  let monthlyPayment = 0;
  if (loanAmount > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyPayment = (loanAmount * (monthlyRate * factor)) / (factor - 1);
    }
  }

  const totalRepayment = monthlyPayment * totalMonths;
  const totalInterest = Math.max(0, totalRepayment - loanAmount);
  const principalPercent =
    totalRepayment > 0 ? Math.round((loanAmount / totalRepayment) * 100) : 100;
  const interestPercent = 100 - principalPercent;

  return {
    loanAmount,
    downPaymentAmount,
    monthlyPayment,
    totalRepayment,
    totalInterest,
    principalPercent,
    interestPercent,
  };
}

export type ResidencyStatus = "national" | "resident" | "non-resident";

export interface EligibilityInput {
  monthlyIncome: number;
  monthlyCommitments: number;
  creditCardLimits: number;
  residencyStatus: ResidencyStatus;
  tenureYears: number;
  indicativeRate: number;
}

export interface EligibilityResult {
  maxDbrPercent: number;
  maxMonthlyInstallment: number;
  committedMonthlyDebt: number;
  availableMonthlyCapacity: number;
  estimatedMaxLoan: number;
  minDownPaymentPercent: number;
  estimatedMaxPropertyPrice: number;
  estimatedUpfrontCostsLow: number;
  estimatedUpfrontCostsHigh: number;
}

/**
 * Frontend-only indicative eligibility estimator.
 * Uses a 50% Debt-Burden Ratio (DBR) ceiling and standard 5% credit card limit factor
 * as a general UAE regulatory illustration. Actual bank underwriting varies by lender.
 */
export function calculateEligibility({
  monthlyIncome,
  monthlyCommitments,
  creditCardLimits,
  residencyStatus,
  tenureYears,
  indicativeRate,
}: EligibilityInput): EligibilityResult {
  const safeIncome = Math.max(0, monthlyIncome);
  const safeCommitments = Math.max(0, monthlyCommitments);
  const safeCards = Math.max(0, creditCardLimits);
  const safeYears = Math.min(25, Math.max(1, tenureYears));
  const safeRate = Math.max(0.1, indicativeRate);

  const maxDbrPercent = 50;
  const maxMonthlyInstallment = safeIncome * (maxDbrPercent / 100);
  // Credit card limits are typically factored at 5% of total limit per month
  const cardObligation = safeCards * 0.05;
  const committedMonthlyDebt = safeCommitments + cardObligation;
  const availableMonthlyCapacity = Math.max(
    0,
    maxMonthlyInstallment - committedMonthlyDebt
  );

  const monthlyRate = safeRate / 100 / 12;
  const totalMonths = safeYears * 12;
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  const estimatedMaxLoan =
    availableMonthlyCapacity > 0
      ? (availableMonthlyCapacity * (factor - 1)) / (monthlyRate * factor)
      : 0;

  const minDownPaymentPercent =
    residencyStatus === "national"
      ? 15
      : residencyStatus === "resident"
        ? 20
        : 40;

  const ltvRatio = (100 - minDownPaymentPercent) / 100;
  const estimatedMaxPropertyPrice =
    ltvRatio > 0 ? estimatedMaxLoan / ltvRatio : 0;

  const estimatedUpfrontCostsLow = estimatedMaxPropertyPrice * 0.06;
  const estimatedUpfrontCostsHigh = estimatedMaxPropertyPrice * 0.08;

  return {
    maxDbrPercent,
    maxMonthlyInstallment,
    committedMonthlyDebt,
    availableMonthlyCapacity,
    estimatedMaxLoan,
    minDownPaymentPercent,
    estimatedMaxPropertyPrice,
    estimatedUpfrontCostsLow,
    estimatedUpfrontCostsHigh,
  };
}

export function formatAED(amount: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat("en-AE", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

