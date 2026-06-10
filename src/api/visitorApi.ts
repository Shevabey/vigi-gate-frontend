// =============================================================
// api/visitorApi.ts — Visitor API Layer
// =============================================================
// Responsibility:
//   All HTTP calls related to visitor operations.
//   Returns unwrapped data from the ApiResponse envelope.
//
// Endpoints:
//   GET  /visitors/active         → active visitor list
//   POST /visitors                → register new visitor
//   PUT  /visitors/{id}/checkout  → process checkout
// =============================================================

import axiosInstance from './axiosInstance';
import type { ApiResponse, RegisterVisitorForm, Visitor } from '../types';

export const visitorApi = {
  /**
   * Fetches all visitors currently INSIDE the building.
   * Used by the Dashboard active visitor table.
   */
  getActiveVisitors: async (): Promise<Visitor[]> => {
    const response = await axiosInstance.get<ApiResponse<Visitor[]>>(
      '/visitors/active'
    );
    return response.data.data;
  },

  /**
   * Registers a new visitor arrival.
   * Backend computes riskScore, riskStatus, visitCount, checkIn.
   */
  registerVisitor: async (form: RegisterVisitorForm): Promise<Visitor> => {
    const response = await axiosInstance.post<ApiResponse<Visitor>>(
      '/visitors',
      form
    );
    return response.data.data;
  },

  /**
   * Processes visitor checkout by ID.
   * Sets checkOut timestamp and visitorStatus = OUTSIDE.
   */
  checkoutVisitor: async (id: number): Promise<Visitor> => {
    const response = await axiosInstance.put<ApiResponse<Visitor>>(
      `/visitors/${id}/checkout`
    );
    return response.data.data;
  },
};
