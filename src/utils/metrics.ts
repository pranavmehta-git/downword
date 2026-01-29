// Inequality metrics calculations for crossword analysis

import type { AnswerFrequency, InequalityMetrics, LorenzPoint } from '../data/types';

/**
 * Calculate the Gini coefficient for a frequency distribution.
 * Gini = 0 means perfect equality (all answers appear equally often)
 * Gini = 1 means perfect inequality (one answer dominates completely)
 *
 * Formula: G = (2 * sum(i * y_i)) / (n * sum(y_i)) - (n + 1) / n
 * where y_i are the sorted values and i is the rank (1-indexed)
 */
export function calculateGini(frequencies: AnswerFrequency[]): number {
  if (frequencies.length === 0) return 0;

  // Sort by count ascending for Gini calculation
  const sorted = [...frequencies].sort((a, b) => a.count - b.count);
  const n = sorted.length;
  const total = sorted.reduce((sum, f) => sum + f.count, 0);

  if (total === 0) return 0;

  // Calculate using the formula: G = (2 * sum(i * y_i)) / (n * sum(y_i)) - (n + 1) / n
  let weightedSum = 0;
  sorted.forEach((f, index) => {
    weightedSum += (index + 1) * f.count;
  });

  const gini = (2 * weightedSum) / (n * total) - (n + 1) / n;
  return Math.max(0, Math.min(1, gini)); // Clamp to [0, 1]
}

/**
 * Calculate Lorenz curve points for visualization.
 * X-axis: cumulative share of unique answers (population)
 * Y-axis: cumulative share of total occurrences (wealth)
 */
export function calculateLorenzCurve(frequencies: AnswerFrequency[]): LorenzPoint[] {
  if (frequencies.length === 0) return [{ x: 0, y: 0 }, { x: 1, y: 1 }];

  // Sort by count ascending (poorest to richest)
  const sorted = [...frequencies].sort((a, b) => a.count - b.count);
  const n = sorted.length;
  const total = sorted.reduce((sum, f) => sum + f.count, 0);

  if (total === 0) return [{ x: 0, y: 0 }, { x: 1, y: 1 }];

  const points: LorenzPoint[] = [{ x: 0, y: 0 }];
  let cumulativeCount = 0;

  sorted.forEach((f, index) => {
    cumulativeCount += f.count;
    points.push({
      x: (index + 1) / n,
      y: cumulativeCount / total,
    });
  });

  return points;
}

/**
 * Calculate the Herfindahl-Hirschman Index (HHI).
 * HHI = sum of squared market shares
 * Range: 1/n (perfect equality) to 1 (perfect concentration)
 * Normalized HHI: (HHI - 1/n) / (1 - 1/n) to get [0, 1] range
 */
export function calculateHHI(frequencies: AnswerFrequency[]): number {
  if (frequencies.length === 0) return 0;

  const total = frequencies.reduce((sum, f) => sum + f.count, 0);
  if (total === 0) return 0;

  const hhi = frequencies.reduce((sum, f) => {
    const share = f.count / total;
    return sum + share * share;
  }, 0);

  // Normalize to [0, 1] range
  const n = frequencies.length;
  const minHHI = 1 / n;
  const normalizedHHI = (hhi - minHHI) / (1 - minHHI);

  return Math.max(0, Math.min(1, normalizedHHI));
}

/**
 * Calculate top-k concentration (what share of total do top k answers represent)
 */
export function calculateTopKShare(
  frequencies: AnswerFrequency[],
  kValues: number[] = [10, 50, 100, 500]
): { k: number; share: number }[] {
  if (frequencies.length === 0) return kValues.map(k => ({ k, share: 0 }));

  // Sort by count descending
  const sorted = [...frequencies].sort((a, b) => b.count - a.count);
  const total = sorted.reduce((sum, f) => sum + f.count, 0);

  if (total === 0) return kValues.map(k => ({ k, share: 0 }));

  return kValues.map(k => {
    const effectiveK = Math.min(k, sorted.length);
    const topKTotal = sorted.slice(0, effectiveK).reduce((sum, f) => sum + f.count, 0);
    return {
      k,
      share: topKTotal / total,
    };
  });
}

/**
 * Calculate all inequality metrics at once
 */
export function calculateAllMetrics(frequencies: AnswerFrequency[]): InequalityMetrics {
  return {
    gini: calculateGini(frequencies),
    hhi: calculateHHI(frequencies),
    topKShare: calculateTopKShare(frequencies),
    totalEntries: frequencies.reduce((sum, f) => sum + f.count, 0),
    uniqueAnswers: frequencies.length,
  };
}

/**
 * Get top N most frequent answers
 */
export function getTopAnswers(
  frequencies: AnswerFrequency[],
  n: number = 20
): AnswerFrequency[] {
  return [...frequencies]
    .sort((a, b) => b.count - a.count)
    .slice(0, n);
}

/**
 * Get the "bottom" answers (least frequent)
 */
export function getBottomAnswers(
  frequencies: AnswerFrequency[],
  n: number = 20
): AnswerFrequency[] {
  return [...frequencies]
    .sort((a, b) => a.count - b.count)
    .slice(0, n);
}

/**
 * Format Gini coefficient for display with crossword context
 */
export function formatGiniWithContext(gini: number): {
  value: string;
  interpretation: string;
  comparison: string;
} {
  const value = (gini * 100).toFixed(1);

  let interpretation: string;
  let comparison: string;

  if (gini < 0.3) {
    interpretation = 'Low inequality - answers are distributed relatively evenly';
    comparison = 'Similar to Scandinavian income distributions';
  } else if (gini < 0.5) {
    interpretation = 'Moderate inequality - some answers dominate, but diversity exists';
    comparison = 'Similar to European Union income inequality';
  } else if (gini < 0.7) {
    interpretation = 'High inequality - a core set of answers appears very frequently';
    comparison = 'Similar to U.S. income inequality';
  } else {
    interpretation = 'Very high inequality - extreme concentration in common fill';
    comparison = 'Similar to South African income inequality';
  }

  return { value, interpretation, comparison };
}

/**
 * Calculate percentile rank for an answer
 */
export function getAnswerPercentile(
  answer: string,
  frequencies: AnswerFrequency[]
): number | null {
  const sorted = [...frequencies].sort((a, b) => a.count - b.count);
  const index = sorted.findIndex(f => f.answer === answer);

  if (index === -1) return null;

  return ((index + 1) / sorted.length) * 100;
}

/**
 * Compare two distributions and highlight differences
 */
export function compareDifferences(
  freq1: AnswerFrequency[],
  freq2: AnswerFrequency[]
): {
  onlyIn1: string[];
  onlyIn2: string[];
  biggestGainers: { answer: string; change: number }[];
  biggestLosers: { answer: string; change: number }[];
} {
  const map1 = new Map(freq1.map(f => [f.answer, f.count]));
  const map2 = new Map(freq2.map(f => [f.answer, f.count]));

  const total1 = freq1.reduce((sum, f) => sum + f.count, 0);
  const total2 = freq2.reduce((sum, f) => sum + f.count, 0);

  const onlyIn1 = freq1.filter(f => !map2.has(f.answer)).map(f => f.answer);
  const onlyIn2 = freq2.filter(f => !map1.has(f.answer)).map(f => f.answer);

  // Calculate share changes
  const allAnswers = new Set([...map1.keys(), ...map2.keys()]);
  const changes: { answer: string; change: number }[] = [];

  allAnswers.forEach(answer => {
    const share1 = (map1.get(answer) || 0) / total1;
    const share2 = (map2.get(answer) || 0) / total2;
    changes.push({ answer, change: share2 - share1 });
  });

  changes.sort((a, b) => b.change - a.change);

  return {
    onlyIn1: onlyIn1.slice(0, 10),
    onlyIn2: onlyIn2.slice(0, 10),
    biggestGainers: changes.slice(0, 10),
    biggestLosers: changes.slice(-10).reverse(),
  };
}
