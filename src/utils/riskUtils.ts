// =============================================================
// utils/riskUtils.ts — Risk Explainability Utilities
// =============================================================
// Responsibility:
//   Derives human-readable risk reason labels from raw visitor
//   data (riskScore, visitCount, checkIn time). Mirrors the
//   backend scoring logic so the UI can explain WHY a visitor
//   received their risk level without extra API calls.
//
// Risk Scoring Reference (from source-of-truth):
//   Time:  08-17 → 10,  17-22 → 30,  22-06 → 60
//   Freq:  1-3   → 10,  4-6   → 30,  7+    → 50
//   Total: 0-39 GREEN,  40-69 YELLOW,  70+ RED
// =============================================================

import type { RiskReason, RiskStatus } from '../types';

/**
 * Derives the time-based reason label from check-in hour.
 */
export function getTimeReason(checkIn: string): string {
  const hour = new Date(checkIn).getHours();
  if (hour >= 8 && hour < 17) return 'Business Hour Visit';
  if (hour >= 17 && hour < 22) return 'Evening Visit';
  return 'Late Night Visit';
}

/**
 * Derives the frequency-based reason label from visit count.
 */
export function getFreqReason(visitCount: number): string {
  if (visitCount <= 3) return 'Low Frequency';
  if (visitCount <= 6) return 'Repeated Visitor';
  return 'High Frequency Visitor';
}

/**
 * Returns both reasons for a visitor.
 * Used by RiskBadge and the visitor table tooltip.
 */
export function getRiskReasons(checkIn: string, visitCount: number): RiskReason {
  return {
    timeReason: getTimeReason(checkIn),
    freqReason: getFreqReason(visitCount),
  };
}

/**
 * Returns Tailwind color class tokens for each risk level.
 */
export function getRiskColors(status: RiskStatus) {
  switch (status) {
    case 'GREEN':
      return {
        text:   'text-risk-green',
        bg:     'bg-risk-greenBg',
        border: 'border-risk-green/30',
        dot:    'bg-risk-green',
        shadow: 'shadow-glow-green',
      };
    case 'YELLOW':
      return {
        text:   'text-risk-yellow',
        bg:     'bg-risk-yellowBg',
        border: 'border-risk-yellow/30',
        dot:    'bg-risk-yellow',
        shadow: 'shadow-glow-yellow',
      };
    case 'RED':
      return {
        text:   'text-risk-red',
        bg:     'bg-risk-redBg',
        border: 'border-risk-red/30',
        dot:    'bg-risk-red',
        shadow: 'shadow-glow-red',
      };
  }
}

/**
 * Formats a datetime string to a readable local time.
 * e.g. "2024-01-15T14:30:00" → "14:30 · 15 Jan"
 */
export function formatCheckIn(dateStr: string): string {
  const d = new Date(dateStr);
  const time = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const date = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  return `${time} · ${date}`;
}

/**
 * Formats elapsed time since check-in for the active table.
 * e.g. "2h 15m" or "45m"
 */
export function getElapsedTime(checkIn: string): string {
  const diffMs = Date.now() - new Date(checkIn).getTime();
  const mins   = Math.floor(diffMs / 60000);
  const hours  = Math.floor(mins / 60);
  const rem    = mins % 60;
  if (hours > 0) return `${hours}h ${rem}m`;
  return `${mins}m`;
}
