// =============================================================
// components/shared/StatsCard.tsx
// =============================================================
// Responsibility:
//   Renders a single metric card on the Dashboard.
//   Supports an optional accent color for risk-coded cards.
// =============================================================

import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accent?: 'default' | 'green' | 'yellow' | 'red' | 'blue';
  loading?: boolean;
}

const accentMap = {
  default: { icon: 'text-accent',        border: 'border-accent/20',       bg: 'bg-accent/5'   },
  blue:    { icon: 'text-accent',        border: 'border-accent/20',       bg: 'bg-accent/5'   },
  green:   { icon: 'text-risk-green',    border: 'border-risk-green/20',   bg: 'bg-risk-greenBg'  },
  yellow:  { icon: 'text-risk-yellow',   border: 'border-risk-yellow/20',  bg: 'bg-risk-yellowBg' },
  red:     { icon: 'text-risk-red',      border: 'border-risk-red/20',     bg: 'bg-risk-redBg'    },
};

export default function StatsCard({ label, value, icon: Icon, accent = 'default', loading = false }: StatsCardProps) {
  const colors = accentMap[accent];

  return (
    <div className={`relative overflow-hidden rounded-xl border ${colors.border} bg-surface-card p-5 shadow-card transition-shadow hover:shadow-glow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-display tracking-widest text-text-muted uppercase mb-2">{label}</p>
          {loading ? (
            <div className="h-8 w-16 rounded-md bg-surface-muted animate-pulse" />
          ) : (
            <p className="text-3xl font-display font-medium text-text-primary tabular-nums">{value}</p>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
      </div>
    </div>
  );
}
