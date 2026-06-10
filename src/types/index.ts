// =============================================================
// types/index.ts — Global TypeScript Type Definitions
// =============================================================
// Single source of truth for all data shapes used across
// the frontend. Mirrors the backend DTO contracts.
// =============================================================

// ── Enums (mirror backend enums) ─────────────────────────────

export type RiskStatus = 'GREEN' | 'YELLOW' | 'RED';

export type VisitorStatus = 'INSIDE' | 'OUTSIDE';

// ── Visitor ───────────────────────────────────────────────────

export interface Visitor {
  id: number;
  name: string;
  nik: string;
  destination: string;
  photoUrl?: string;
  riskScore: number;
  riskStatus: RiskStatus;
  visitCount: number;
  checkIn: string;       // ISO-8601 datetime string
  checkOut?: string;     // nullable until checkout
  visitorStatus: VisitorStatus;
  createdAt: string;
  updatedAt: string;
}

// ── Registration Form ─────────────────────────────────────────

export interface RegisterVisitorForm {
  name: string;
  nik: string;
  destination: string;
  photoUrl?: string;
}

// ── Dashboard Statistics ──────────────────────────────────────

export interface DashboardStatistics {
  totalVisitors: number;
  activeVisitors: number;
  greenVisitors: number;
  yellowVisitors: number;
  redVisitors: number;
}

// ── AI Insight (GET /api/v1/dashboard/insights) ───────────────

export interface DashboardInsight {
  peakHour?: string;
  riskSummary?: string;
  recommendation?: string;
  generatedAt?: string;
}

// ── AI Report Summary ─────────────────────────────────────────

export interface SummaryRequest {
  totalVisitors: number;
  greenVisitors: number;
  yellowVisitors: number;
  redVisitors: number;
  activeVisitors: number;
}

export interface SummaryResponse {
  executiveSummary: string;
  riskObservation: string;
  recommendation: string;
}

// ── API Response Envelope ─────────────────────────────────────
// Matches backend ApiResponse<T> shape

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

// ── Risk Explainability ───────────────────────────────────────
// Computed on frontend from riskScore and visitCount

export interface RiskReason {
  timeReason: string;   // e.g. "Business Hour Visit" | "Evening Visit" | "Late Night Visit"
  freqReason: string;   // e.g. "Low Frequency" | "Repeated Visitor" | "High Frequency Visitor"
}
