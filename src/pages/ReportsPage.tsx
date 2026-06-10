// =============================================================
// pages/ReportsPage.tsx
// =============================================================
// Responsibility:
//   AI-powered report generation page.
//   1. Fetches current dashboard statistics on load.
//   2. On "Generate Summary" click, sends stats to AI endpoint.
//   3. Displays executiveSummary, riskObservation, recommendation
//      in SummaryCard components.
// =============================================================

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  Sparkles,
  FileBarChart2,
  ClipboardList,
  ShieldAlert,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import { dashboardApi } from "../api/dashboardApi";
import { reportApi } from "../api/reportApi";
import type { DashboardStatistics, SummaryResponse } from "../types";
import SummaryCard from "../components/reports/SummaryCard";
import Loading from "../components/shared/Loading";

export default function ReportsPage() {
  const [stats, setStats] = useState<DashboardStatistics | null>(null);
  const [summary, setSummary] = useState<SummaryResponse | null>(null);
  const [loadStats, setLoadStats] = useState(true);
  const [generating, setGenerating] = useState(false);

  // Fetch stats on mount (used as payload for AI)
  useEffect(() => {
    dashboardApi
      .getStatistics()
      .then(setStats)
      .catch(() => toast.error("Could not load statistics"))
      .finally(() => setLoadStats(false));
  }, []);

  const handleGenerate = async () => {
    if (!stats) return;
    setGenerating(true);
    setSummary(null);
    try {
      const result = await reportApi.generateSummary({
        totalVisitors: stats.totalVisitors,
        greenVisitors: stats.greenVisitors,
        yellowVisitors: stats.yellowVisitors,
        redVisitors: stats.redVisitors,
        activeVisitors: stats.activeVisitors,
      });
      setSummary(result);
      toast.success("Report generated");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-display text-xl font-medium text-text-primary tracking-wide">
          AI Security Report
        </h1>
        <p className="text-xs text-text-muted mt-0.5">
          Powered by OpenRouter — DeepSeek Chat
        </p>
      </div>

      {/* Stats Preview Panel */}
      <div className="rounded-xl border border-surface-border bg-surface-card p-5 mb-6">
        <h2 className="font-display text-xs tracking-widest text-text-muted uppercase mb-4 flex items-center gap-1.5">
          <BarChart3 className="w-3.5 h-3.5" />
          Current Statistics
        </h2>
        {loadStats ? (
          <Loading label="Loading stats…" />
        ) : stats ? (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            {[
              {
                label: "Total",
                value: stats.totalVisitors,
                color: "text-text-primary",
              },
              {
                label: "Active",
                value: stats.activeVisitors,
                color: "text-accent",
              },
              {
                label: "Green",
                value: stats.greenVisitors,
                color: "text-risk-green",
              },
              {
                label: "Yellow",
                value: stats.yellowVisitors,
                color: "text-risk-yellow",
              },
              {
                label: "Red",
                value: stats.redVisitors,
                color: "text-risk-red",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="rounded-lg bg-surface-muted border border-surface-border p-3">
                <p
                  className={`text-2xl font-display font-medium tabular-nums ${color}`}>
                  {value}
                </p>
                <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-text-muted text-center py-4">
            Statistics unavailable
          </p>
        )}
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={generating || loadStats || !stats}
        className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl
          bg-accent hover:bg-accent-dim text-white font-medium
          transition-all disabled:opacity-50 disabled:cursor-not-allowed
          shadow-glow hover:shadow-none mb-8">
        {generating ? (
          <>
            <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Generating report…
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Generate AI Summary
          </>
        )}
      </button>

      {/* AI Summary Result */}
      {summary && (
        <div className="space-y-4 animate-slide-up">
          <h2 className="font-display text-xs tracking-widest text-text-muted uppercase flex items-center gap-1.5">
            <FileBarChart2 className="w-3.5 h-3.5" />
            Report Results
          </h2>
          <SummaryCard
            title="Executive Summary"
            content={summary.executiveSummary}
            icon={ClipboardList}
            accent="blue"
          />
          <SummaryCard
            title="Risk Observation"
            content={summary.riskObservation}
            icon={ShieldAlert}
            accent="red"
          />
          <SummaryCard
            title="Recommendation"
            content={summary.recommendation}
            icon={Lightbulb}
            accent="yellow"
          />
        </div>
      )}
    </div>
  );
}
