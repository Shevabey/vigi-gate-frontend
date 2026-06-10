// =============================================================
// api/dashboardApi.ts — Dashboard API Layer
// =============================================================
// Responsibility:
//   HTTP calls for dashboard statistics and AI insights.
//
// Endpoints:
//   GET /dashboard/statistics  → visitor count aggregates
//   GET /dashboard/insights    → AI-generated insight card
// =============================================================

import axiosInstance from './axiosInstance';
import type { ApiResponse, DashboardInsight, DashboardStatistics } from '../types';

export const dashboardApi = {
  /**
   * Aggregated visitor counts: total, active, green, yellow, red.
   * Powers the StatsCards row on the Dashboard page.
   */
  getStatistics: async (): Promise<DashboardStatistics> => {
    const response = await axiosInstance.get<ApiResponse<DashboardStatistics>>(
      '/dashboard/statistics'
    );
    return response.data.data;
  },

  /**
   * AI-generated operational insight for the dashboard widget.
   * Provides peakHour, riskSummary, recommendation.
   */
  getInsights: async (): Promise<DashboardInsight> => {
    const response = await axiosInstance.get<ApiResponse<DashboardInsight>>(
      '/dashboard/insights'
    );
    return response.data.data;
  },
};
