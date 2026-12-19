import type {
  IncomeCategory,
  IncomeEntry,
  SavingsSuggestion,
  WeekClassification,
} from '../types/finsave';
import { roundToNearestTen } from './format';

/**
 * Tiered base savings formula anchored exactly to the FinSave illustrative examples:
 *   ₹2,000 -> ₹100  (5.0%)
 *   ₹5,000 -> ₹500  (10.0%)
 *   ₹7,000 -> ₹1,000 (14.3%)
 *
 * Uses smooth linear interpolation between anchor points so every entered amount
 * produces a realistic, predictable, gentle suggestion.
 */
export function calculateBaseSuggestion(income: number): number {
  if (!Number.isFinite(income) || income <= 0) return 0;

  if (income < 1000) {
    // Very low week: keep optional & minimal (~2.5%)
    return roundToNearestTen(income * 0.025);
  }
  if (income <= 2000) {
    // 1000..2000: scale smoothly from ₹25 -> ₹100
    const ratio = (income - 1000) / 1000;
    return roundToNearestTen(25 + ratio * (100 - 25));
  }
  if (income <= 5000) {
    // 2000..5000: exact anchors ₹2,000->₹100, ₹5,000->₹500
    const ratio = (income - 2000) / 3000;
    return roundToNearestTen(100 + ratio * (500 - 100));
  }
  if (income <= 7000) {
    // 5000..7000: exact anchors ₹5,000->₹500, ₹7,000->₹1,000
    const ratio = (income - 5000) / 2000;
    return roundToNearestTen(500 + ratio * (1000 - 500));
  }
  // Above ₹7,000: ₹1,000 + 18% of surplus above ₹7,000, gently capped at 25% of income
  const raw = 1000 + (income - 7000) * 0.18;
  return roundToNearestTen(Math.min(raw, income * 0.25));
}

export function suggestIncomeCategory(
  amount: number,
  history: IncomeEntry[] = []
): IncomeCategory {
  if (history.length >= 2) {
    const avg = history.reduce((sum, item) => sum + item.amount, 0) / history.length;
    if (amount < avg * 0.78) return 'low';
    if (amount > avg * 1.2) return 'high';
    return 'medium';
  }
  if (amount <= 2800) return 'low';
  if (amount >= 6200) return 'high';
  return 'medium';
}

export function classifyWeek(
  income: number,
  historicalAverage: number | null,
  priorWeeksCount: number
): { classification: WeekClassification; adjustmentPercent: number } {
  if (priorWeeksCount >= 2 && historicalAverage && historicalAverage > 0) {
    const ratio = income / historicalAverage;
    if (ratio < 0.78) {
      return { classification: 'lean', adjustmentPercent: -25 };
    }
    if (ratio > 1.2) {
      return { classification: 'strong', adjustmentPercent: 12 };
    }
    return { classification: 'steady', adjustmentPercent: 0 };
  }

  // Absolute fallback when little history exists
  if (income <= 2500) {
    return { classification: 'lean', adjustmentPercent: 0 };
  }
  if (income >= 6500) {
    return { classification: 'strong', adjustmentPercent: 0 };
  }
  return { classification: 'steady', adjustmentPercent: 0 };
}

export function generateAdaptiveSuggestion(params: {
  incomeEntryId: string;
  weekDate: string;
  incomeAmount: number;
  source: string;
  history: IncomeEntry[];
  excludeEntryId?: string;
}): SavingsSuggestion {
  const { incomeEntryId, weekDate, incomeAmount, source, history, excludeEntryId } = params;
  const prior = history.filter((entry) => entry.id !== (excludeEntryId ?? incomeEntryId));
  const priorWeeksCount = prior.length;
  const historicalAverage =
    priorWeeksCount > 0
      ? Math.round(prior.reduce((sum, item) => sum + item.amount, 0) / priorWeeksCount)
      : null;

  const baseAmount = calculateBaseSuggestion(incomeAmount);
  const { classification, adjustmentPercent } = classifyWeek(
    incomeAmount,
    historicalAverage,
    priorWeeksCount
  );

  let adjusted = baseAmount;
  if (adjustmentPercent !== 0) {
    adjusted = roundToNearestTen(baseAmount * (1 + adjustmentPercent / 100));
  }

  // Never suggest more than 25% of weekly income or less than ₹0
  const maxSafe = Math.max(0, roundToNearestTen(incomeAmount * 0.25));
  const suggestedAmount = Math.max(0, Math.min(adjusted, maxSafe));
  const suggestedRatePercent =
    incomeAmount > 0 ? Math.round((suggestedAmount / incomeAmount) * 1000) / 10 : 0;

  const minFlexible = Math.max(0, roundToNearestTen(suggestedAmount * 0.5));
  const maxFlexible = Math.max(suggestedAmount, roundToNearestTen(Math.min(incomeAmount * 0.25, suggestedAmount * 1.5)));

  return {
    incomeEntryId,
    weekDate,
    incomeAmount,
    source,
    suggestedAmount,
    baseAmount,
    suggestedRatePercent,
    classification,
    historicalAverage,
    priorWeeksCount,
    adjustmentPercent,
    minFlexible,
    maxFlexible,
    isVeryLean: incomeAmount < 1800 || classification === 'lean',
  };
}

export const ILLUSTRATIVE_EXAMPLES = [
  { income: 2000, suggested: 100, rate: '5%', labelKey: 'tier_lean' as const },
  { income: 5000, suggested: 500, rate: '10%', labelKey: 'tier_steady' as const },
  { income: 7000, suggested: 1000, rate: '14.3%', labelKey: 'tier_strong' as const },
];
