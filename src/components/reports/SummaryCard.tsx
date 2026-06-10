// =============================================================
// components/reports/SummaryCard.tsx
// =============================================================
// Responsibility:
//   Renders one section of the AI-generated summary report.
//   Each section (Executive Summary, Risk Observation,
//   Recommendation) is displayed in its own card.
// =============================================================

import { LucideIcon } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  content: string;
  icon: LucideIcon;
  accent?: 'blue' | 'red' | 'yellow';
}

const accentMap = {
  blue:   { border: 'border-accent/20',       icon: 'text-accent',       bg: 'bg-accent/5'   },
  red:    { border: 'border-risk-red/20',     icon: 'text-risk-red',     bg: 'bg-risk-redBg' },
  yellow: { border: 'border-risk-yellow/20',  icon: 'text-risk-yellow',  bg: 'bg-risk-yellowBg' },
};

export default function SummaryCard({ title, content, icon: Icon, accent = 'blue' }: SummaryCardProps) {
  const colors = accentMap[accent];

  return (
    <div className={`rounded-xl border ${colors.border} bg-surface-card p-5 shadow-card animate-slide-up`}>
      <div className="flex items-center gap-2.5 mb-3">
        <div className={`w-7 h-7 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-3.5 h-3.5 ${colors.icon}`} />
        </div>
        <h3 className="font-display text-xs font-medium tracking-widest text-text-secondary uppercase">
          {title}
        </h3>
      </div>
      <p className="text-sm text-text-primary leading-relaxed whitespace-pre-line">{content}</p>
    </div>
  );
}
