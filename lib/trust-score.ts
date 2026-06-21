/**
 * Computes a single trust score from weighted sub-metrics.
 * Keeping this centralized means the headline score and the
 * breakdown shown underneath it can never drift out of sync.
 */

export type TrustMetric = {
  label: string;
  value: number;
  weight: number;
};

export function computeTrustScore(metrics: TrustMetric[]): number {
  const totalWeight = metrics.reduce((sum, m) => sum + m.weight, 0);
  const weightedSum = metrics.reduce((sum, m) => sum + m.value * m.weight, 0);
  return Math.round(weightedSum / totalWeight);
}

export function trustTier(score: number): "excellent" | "good" | "caution" {
  if (score >= 85) return "excellent";
  if (score >= 60) return "good";
  return "caution";
}

// The metrics behind the Palm View Residence demo report.
// Weights reflect how much each factor matters to a buyer's
// actual risk, not just how good each number happens to look.
export const palmViewMetrics: TrustMetric[] = [
  { label: "Title clarity", value: 96, weight: 0.3 },
  { label: "Developer track record", value: 88, weight: 0.3 },
  { label: "Market price fit", value: 81, weight: 0.15 },
  { label: "Legal compliance", value: 94, weight: 0.25 },
];

export const palmViewScore = computeTrustScore(palmViewMetrics);
