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
import type { ApiResponse, SummaryRequest, SummaryResponse } from '../types';

export const reportApi = {
  /**
   * Sends visitor statistics to the backend which forwards
   * them to OpenRouter (DeepSeek Chat) for AI summarization.
   *
   * Returns three structured sections:
   *   executiveSummary, riskObservation, recommendation
   */
  generateSummary: async (request: SummaryRequest): Promise<SummaryResponse> => {
    const response = await axiosInstance.post<ApiResponse<SummaryResponse>>(
      '/reports/summary',
      request
    );
    return response.data.data;
  },
};
