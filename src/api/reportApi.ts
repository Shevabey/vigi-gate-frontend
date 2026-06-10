// =============================================================
// api/reportApi.ts — Report API Layer
// =============================================================
// Responsibility:
//   HTTP calls for AI-powered report generation.
//
// Endpoints:
//   POST /reports/summary → triggers OpenRouter DeepSeek Chat
// =============================================================

import axiosInstance from './axiosInstance';
import type { ApiResponse, SummaryResponse } from '../types';

export const reportApi = {
  /**
   * Requests the daily AI summary from the backend.
   * The backend loads today's visitor records and returns
   * both narrative and structured report data.
   */
  generateSummary: async (): Promise<SummaryResponse> => {
    const response = await axiosInstance.post<ApiResponse<SummaryResponse>>(
      '/reports/summary/daily'
    );
    return response.data.data;
  },
};
