// =============================================================
// api/axiosInstance.ts — Axios Configuration
// =============================================================
// Responsibility:
//   Creates and configures the shared Axios instance used by
//   ALL API calls in the application. Sets base URL, default
//   headers, and response/error interceptors.
//
// All API modules import this instance — never create a new
// axios instance elsewhere.
// =============================================================

import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: '/api/v1',
  timeout: 30000, // 30s — generous for AI endpoint latency
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request Interceptor ───────────────────────────────────────
// Attach auth token here if/when authentication is added
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// ── Response Interceptor ──────────────────────────────────────
// Unwraps the ApiResponse envelope and surfaces errors cleanly
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error message from backend ApiResponse envelope
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;
