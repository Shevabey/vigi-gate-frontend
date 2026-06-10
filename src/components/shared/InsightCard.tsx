// =============================================================
// components/shared/InsightCard.tsx
// =============================================================
// Responsibility:
//   Displays the AI-generated operational insight on the Dashboard.
//   Shows peak hour, risk distribution summary, and recommendation.
//   Has a distinct visual treatment — the "signature" element of
//   the dashboard: a subtle scan-line border animation.
// =============================================================

import { Sparkles, Clock, ShieldAlert, Lightbulb } from 'lucide-react';
import type { DashboardInsight } from '../../types';
import Loading from './Loading';

interface InsightCardProps {
  insight: DashboardInsight | null;
  loading: boolean;
  error?: string | null;
}

export default function InsightCard({ insight, loading, error }: InsightCardProps) {
  return (
    <div className="rounded-xl border border-accent/20 bg-surface-card overflow-hidden shadow-glow">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-surface-border">
        <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
        </div>
        <div>
          <p className="text-xs font-display tracking-widest text-accent uppercase">AI Insight</p>
          <p className="text-[11px] text-text-muted">Today's operational analysis</p>
        </div>
        {/* Live indicator */}
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
          <span className="text-[10px] font-display text-text-muted tracking-wider">LIVE</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        {loading && <Loading label="Analysing…" />}

        {error && !loading && (
          <p className="text-xs text-text-muted text-center py-4">
            Insight unavailable — {error}
          </p>
        )}

        {insight && !loading && (
          <div className="space-y-4 animate-slide-up">
            {insight.peakHour && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-md bg-surface-muted border border-surface-border flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-text-secondary" />
                </div>
                <div>
                  <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-0.5">Peak Hour</p>
                  <p className="text-sm text-text-primary">{insight.peakHour}</p>
                </div>
              </div>
            )}

            {insight.riskSummary && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-md bg-risk-redBg border border-risk-red/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-risk-red" />
                </div>
                <div>
                  <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-0.5">Risk Summary</p>
                  <p className="text-sm text-text-primary">{insight.riskSummary}</p>
                </div>
              </div>
            )}

            {insight.recommendation && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-md bg-risk-yellowBg border border-risk-yellow/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Lightbulb className="w-3.5 h-3.5 text-risk-yellow" />
                </div>
                <div>
                  <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-0.5">Recommendation</p>
                  <p className="text-sm text-text-primary">{insight.recommendation}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
