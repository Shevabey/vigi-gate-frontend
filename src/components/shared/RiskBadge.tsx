// =============================================================
// components/shared/RiskBadge.tsx
// =============================================================
// Responsibility:
//   Displays a visitor's risk status (GREEN / YELLOW / RED)
//   with an inline explainability tooltip showing BOTH reasons:
//   - Time reason  (e.g. "Business Hour Visit")
//   - Frequency reason (e.g. "Low Frequency")
//
//   Risk status must never appear alone — always with reasons.
// =============================================================

import { useState } from 'react';
import { Info } from 'lucide-react';
import type { RiskStatus } from '../../types';
import { getRiskColors, getRiskReasons } from '../../utils/riskUtils';

interface RiskBadgeProps {
  status: RiskStatus;
  checkIn: string;
  visitCount: number;
  compact?: boolean;
}

export default function RiskBadge({ status, checkIn, visitCount, compact = false }: RiskBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const colors  = getRiskColors(status);
  const reasons = getRiskReasons(checkIn, visitCount);

  return (
    <div className="relative inline-flex items-center gap-1.5">
      {/* Badge */}
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-display font-medium tracking-wide
          ${colors.bg} ${colors.text} ${colors.border}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} animate-pulse-slow`} />
        {status}
      </span>

      {/* Info trigger */}
      {!compact && (
        <button
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onFocus={() => setShowTooltip(true)}
          onBlur={() => setShowTooltip(false)}
          aria-label={`Risk reason for ${status}`}
          className="text-text-muted hover:text-text-secondary transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Tooltip */}
      {showTooltip && !compact && (
        <div
          role="tooltip"
          className={`absolute left-0 top-full mt-2 z-20 w-48 p-3 rounded-xl border bg-surface-card
            ${colors.border} shadow-card animate-fade-in`}
        >
          <p className={`text-xs font-display font-medium mb-2 ${colors.text}`}>
            Risk Reason
          </p>
          <ul className="space-y-1">
            <li className="flex items-center gap-1.5 text-xs text-text-secondary">
              <span className={`w-1 h-1 rounded-full ${colors.dot}`} />
              {reasons.timeReason}
            </li>
            <li className="flex items-center gap-1.5 text-xs text-text-secondary">
              <span className={`w-1 h-1 rounded-full ${colors.dot}`} />
              {reasons.freqReason}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
