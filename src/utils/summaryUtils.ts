// =============================================================
// utils/summaryUtils.ts — Local AI Summary Generator
// =============================================================
// Responsibility:
//   Builds a simulated daily visitor report from frontend statistics.
//   This avoids backend AI calls during development.
// =============================================================

import type { DashboardStatistics, SummaryResponse } from '../types';

const plural = (count: number, singular: string, pluralForm?: string) =>
  `${count} ${count === 1 ? singular : pluralForm ?? `${singular}s`}`;

const riskLabel = (green: number, yellow: number, red: number) => {
  if (red >= yellow && red >= green) return 'red';
  if (yellow >= green) return 'yellow';
  return 'green';
};

export function buildLocalSummary(stats: DashboardStatistics | null): SummaryResponse {
  const total = stats?.totalVisitors ?? 0;
  const active = stats?.activeVisitors ?? 0;
  const green = stats?.greenVisitors ?? 0;
  const yellow = stats?.yellowVisitors ?? 0;
  const red = stats?.redVisitors ?? 0;

  if (!stats) {
    return {
      executiveSummary:
        "Visitor statistics are unavailable right now. Please refresh the dashboard to load today's data and try again.",
      riskObservation:
        'The report could not derive risk details without local visitor counts.',
      recommendation:
        'Reload the dashboard or verify your connection before generating the summary again.',
    };
  }

  const trend = riskLabel(green, yellow, red);

  const executiveSummary = `Today's visitor activity recorded ${plural(total, 'visitor')}, with ${plural(active, 'active visitor')} still inside. Most visitors were ${trend.toUpperCase()} risk, and the building continued to operate normally.`;

  let riskObservation = '';
  if (red > 0) {
    riskObservation = `There ${red === 1 ? 'is' : 'are'} ${plural(red, 'high-risk visitor')} currently inside. ${plural(yellow, 'medium-risk visitor')} and ${plural(green, 'low-risk visitor')} remain in the facility.`;
  } else if (yellow > 0) {
    riskObservation = `No RED visitors were detected, but ${plural(yellow, 'visitor')} were classified as YELLOW risk. ${plural(green, 'visitor')} stayed at GREEN risk.`;
  } else {
    riskObservation = `All visitors are currently classified as GREEN risk. ${plural(active, 'visitor')} remain inside and are being monitored.`;
  }

  const recommendation = active > 0
    ? `Verify checkout for ${plural(active, 'active visitor')} and ensure that ${red > 0 ? 'high-risk entries receive additional review' : 'the current visitors complete their visits safely'}.`
    : 'No active visitors are inside. Continue monitoring arrivals and maintain normal security checks.';

  return {
    executiveSummary,
    riskObservation,
    recommendation,
  };
}
