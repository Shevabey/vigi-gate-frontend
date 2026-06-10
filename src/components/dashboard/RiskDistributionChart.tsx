// =============================================================
// components/dashboard/RiskDistributionChart.tsx
// =============================================================
// Responsibility:
//   Donut chart visualising the GREEN/YELLOW/RED distribution
//   of all visitors. Built with Recharts PieChart.
// =============================================================

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { DashboardStatistics } from '../../types';

interface Props {
  stats: DashboardStatistics;
}

const RCOLORS = {
  GREEN:  '#22c55e',
  YELLOW: '#eab308',
  RED:    '#ef4444',
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { name: string; value: number } }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0].payload;
    return (
      <div className="px-3 py-2 rounded-lg bg-surface-card border border-surface-border text-xs shadow-card">
        <p className="font-display text-text-secondary">{name}</p>
        <p className="font-medium text-text-primary">{value} visitors</p>
      </div>
    );
  }
  return null;
};

export default function RiskDistributionChart({ stats }: Props) {
  const data = [
    { name: 'Green (Low)',    value: stats.greenVisitors,  color: RCOLORS.GREEN  },
    { name: 'Yellow (Medium)',value: stats.yellowVisitors, color: RCOLORS.YELLOW },
    { name: 'Red (High)',     value: stats.redVisitors,    color: RCOLORS.RED    },
  ].filter((d) => d.value > 0);

  const total = stats.totalVisitors || 1;

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-xs text-text-muted">
        No data yet
      </div>
    );
  }

  return (
    <div className="flex items-center gap-6">
      {/* Donut */}
      <div className="w-36 h-36 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={42}
              outerRadius={58}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-2.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
            <div>
              <p className="text-xs text-text-secondary">{d.name}</p>
              <p className="text-xs font-display text-text-muted tabular-nums">
                {d.value} · {Math.round((d.value / total) * 100)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
