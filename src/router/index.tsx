// =============================================================
// router/index.tsx — Application Router
// =============================================================
// Responsibility:
//   Defines all application routes using React Router DOM v6.
//   Uses lazy loading for each page to reduce initial bundle size.
//
// Routes:
//   /          → DashboardPage
//   /register  → RegistrationPage
//   /reports   → ReportsPage
//   *          → redirect to /
// =============================================================

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import Loading from '../components/shared/Loading';

const DashboardPage    = lazy(() => import('../pages/DashboardPage'));
const RegistrationPage = lazy(() => import('../pages/RegistrationPage'));
const ReportsPage      = lazy(() => import('../pages/ReportsPage'));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface font-body text-text-primary">
        <Navbar />
        <main className="pt-16">
          <Suspense fallback={<Loading fullPage />}>
            <Routes>
              <Route path="/"         element={<DashboardPage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/reports"  element={<ReportsPage />} />
              <Route path="*"         element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}
