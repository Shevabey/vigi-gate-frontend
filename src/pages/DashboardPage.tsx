// =============================================================
// pages/DashboardPage.tsx
// =============================================================
// Responsibility:
//   Main dashboard. Fetches stats, active visitors, and AI
//   insight in parallel. Renders StatsCards, VisitorTable,
//   RiskDistributionChart, and InsightCard.
//   Handles checkout action with optimistic removal from table.
// =============================================================

import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Users,
  UserCheck,
  ShieldCheck,
  ShieldAlert,
  Shield,
  RefreshCw,
} from "lucide-react";

import { dashboardApi } from "../api/dashboardApi";
import { visitorApi } from "../api/visitorApi";
import type { DashboardStatistics, DashboardInsight, Visitor } from "../types";

import StatsCard from "../components/shared/StatsCard";
import InsightCard from "../components/shared/InsightCard";
import Loading from "../components/shared/Loading";
import EmptyState from "../components/shared/EmptyState";
import VisitorTable from "../components/dashboard/VisitorTable";
import RiskDistributionChart from "../components/dashboard/RiskDistributionChart";

export default function DashboardPage() {
  const navigate = useNavigate();

  // ── State ─────────────────────────────────────────────────
  const [stats, setStats] = useState<DashboardStatistics | null>(null);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [insight, setInsight] = useState<DashboardInsight | null>(null);

  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingVisitors, setLoadingVisitors] = useState(true);
  const [loadingInsight, setLoadingInsight] = useState(true);
  const [insightError, setInsightError] = useState<string | null>(null);
  const [checkingOutId, setCheckingOutId] = useState<number | null>(null);

  const buildFallbackInsight = useCallback(
    (
      stats?: DashboardStatistics | null,
      visitors: Visitor[] = [],
    ): DashboardInsight | null => {
      if (!stats) return null;

      const activeCount = stats.activeVisitors;
      const redCount = stats.redVisitors;
      const yellowCount = stats.yellowVisitors;
      const greenCount = stats.greenVisitors;

      const peakHour = visitors.length
        ? Object.entries(
            visitors.reduce<Record<number, number>>((acc, visitor) => {
              const hour = new Date(visitor.checkIn).getHours();
              acc[hour] = (acc[hour] ?? 0) + 1;
              return acc;
            }, {}),
          ).sort((a, b) => b[1] - a[1])[0]
        : null;

      const peakLabel = peakHour
        ? `${peakHour[0].padStart(2, "0")}:00 - ${String(Number(peakHour[0]) + 1).padStart(2, "0")}:00`
        : "Current active period";

      return {
        peakHour: visitors.length
          ? `Most active arrivals are around ${peakLabel}.`
          : "No active visitor check-ins available yet.",
        riskSummary:
          redCount > 0
            ? `${redCount} RED visitor${redCount > 1 ? "s" : ""} remain inside with ${yellowCount} YELLOW and ${greenCount} GREEN visitors.`
            : `${greenCount} GREEN and ${yellowCount} YELLOW visitors are inside with no active RED alerts.`,
        recommendation:
          activeCount > 0
            ? `Verify checkout for ${activeCount} active visitor${activeCount > 1 ? "s" : ""} and monitor the lobby.`
            : "No active visitors at the moment. Keep monitoring arrivals.",
      };
    },
    [],
  );

  // ── Data Fetching ─────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    setLoadingStats(true);
    setLoadingVisitors(true);
    setLoadingInsight(true);
    setInsightError(null);

    // Parallel fetches — stats and visitors are independent
    const [statsResult, visitorsResult] = await Promise.allSettled([
      dashboardApi.getStatistics(),
      visitorApi.getActiveVisitors(),
    ]);

    if (statsResult.status === "fulfilled") setStats(statsResult.value);
    if (visitorsResult.status === "fulfilled")
      setVisitors(visitorsResult.value);
    setLoadingStats(false);
    setLoadingVisitors(false);

    // Insight is non-critical — use fallback if backend insight fails.
    try {
      const ins = await dashboardApi.getInsights();
      setInsight(ins);
      setInsightError(null);
    } catch (e) {
      const fallback = buildFallbackInsight(
        statsResult.status === "fulfilled" ? statsResult.value : null,
        visitorsResult.status === "fulfilled" ? visitorsResult.value : [],
      );

      if (fallback) {
        setInsight(fallback);
        setInsightError(null);
      } else {
        setInsight(null);
        setInsightError(
          e instanceof Error ? e.message : "Failed to load insight",
        );
      }
    } finally {
      setLoadingInsight(false);
    }
  }, [buildFallbackInsight]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // ── Checkout ──────────────────────────────────────────────
  const handleCheckout = async (id: number) => {
    setCheckingOutId(id);
    try {
      await visitorApi.checkoutVisitor(id);
      // Remove from active table immediately
      setVisitors((prev) => prev.filter((v) => v.id !== id));
      // Update active count in stats
      setStats((prev) =>
        prev ? { ...prev, activeVisitors: prev.activeVisitors - 1 } : prev,
      );
      toast.success("Visitor checked out");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Checkout failed");
    } finally {
      setCheckingOutId(null);
    }
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-medium text-text-primary tracking-wide">
            Security Dashboard
          </h1>
          <p className="text-xs text-text-muted mt-0.5">
            Real-time visitor monitoring
          </p>
        </div>
        <button
          onClick={fetchAll}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border
            text-xs text-text-secondary hover:text-text-primary hover:bg-surface-muted transition-all">
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatsCard
          label="Total Visitors"
          value={stats?.totalVisitors ?? 0}
          icon={Users}
          loading={loadingStats}
        />
        <StatsCard
          label="Active Now"
          value={stats?.activeVisitors ?? 0}
          icon={UserCheck}
          loading={loadingStats}
          accent="blue"
        />
        <StatsCard
          label="Low Risk"
          value={stats?.greenVisitors ?? 0}
          icon={ShieldCheck}
          loading={loadingStats}
          accent="green"
        />
        <StatsCard
          label="Medium Risk"
          value={stats?.yellowVisitors ?? 0}
          icon={Shield}
          loading={loadingStats}
          accent="yellow"
        />
        <StatsCard
          label="High Risk"
          value={stats?.redVisitors ?? 0}
          icon={ShieldAlert}
          loading={loadingStats}
          accent="red"
        />
      </div>

      {/* Bottom Grid: Table + Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Active Visitor Table — spans 2 columns */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-medium text-text-primary tracking-wide">
              Active Visitors
              {!loadingVisitors && (
                <span className="ml-2 font-display text-xs text-text-muted">
                  ({visitors.length})
                </span>
              )}
            </h2>
            <button
              onClick={() => navigate("/register")}
              className="px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20 text-accent text-xs font-medium hover:bg-accent/20 transition-colors">
              + Register Visitor
            </button>
          </div>

          {loadingVisitors ? (
            <div className="rounded-xl border border-surface-border bg-surface-card">
              <Loading label="Loading visitors…" />
            </div>
          ) : visitors.length === 0 ? (
            <div className="rounded-xl border border-surface-border bg-surface-card">
              <EmptyState
                icon={UserCheck}
                title="No active visitors"
                description="All visitors have checked out or none have arrived yet."
                action={{
                  label: "Register a visitor",
                  onClick: () => navigate("/register"),
                }}
              />
            </div>
          ) : (
            <div className="bg-surface-card rounded-xl">
              <VisitorTable
                visitors={visitors}
                onCheckout={handleCheckout}
                checkingOutId={checkingOutId}
              />
            </div>
          )}
        </div>

        {/* Sidebar: Risk Chart + AI Insight */}
        <div className="space-y-6">
          {/* Risk Distribution Chart */}
          <div className="rounded-xl border border-surface-border bg-surface-card p-5">
            <h2 className="font-display text-xs font-medium tracking-widest text-text-muted uppercase mb-4">
              Risk Distribution
            </h2>
            {loadingStats ? (
              <Loading label="Calculating…" />
            ) : stats ? (
              <RiskDistributionChart stats={stats} />
            ) : null}
          </div>

          {/* AI Insight */}
          <InsightCard
            insight={insight}
            loading={loadingInsight}
            error={insightError}
          />
        </div>
      </div>
    </div>
  );
}
