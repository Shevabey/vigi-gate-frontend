# Vigi-Gate Frontend Project Flow

This document explains the frontend structure and how data moves through the app. It is written for junior developers who want to understand pages, API services, components, and utility flow.

---

## 1. Project Entry Point

- `src/main.tsx`
  - The app starts here.
  - It imports CSS and renders `<App />` inside `#root`.
  - Uses `StrictMode` for React.

- `src/App.tsx`
  - Root component.
  - Mounts `AppRouter` and global `react-hot-toast` `<Toaster />`.

- `src/router/index.tsx`
  - Defines routes with React Router v6.
  - Uses lazy-loaded pages for `/`, `/register`, and `/reports`.
  - Renders `Navbar` on every page.

Routes:
- `/` → `DashboardPage`
- `/register` → `RegistrationPage`
- `/reports` → `ReportsPage`
- `*` → redirects to `/`

---

## 2. Pages

### `src/pages/DashboardPage.tsx`

Responsibility:
- Shows main security dashboard.
- Loads visitor statistics, active visitors, and AI insight.
- Provides visitor checkout and refresh actions.

Flow:
1. `useEffect` calls `fetchAll()` on mount.
2. `fetchAll()` loads:
   - `dashboardApi.getStatistics()` → count cards.
   - `visitorApi.getActiveVisitors()` → active visitor table.
   - `dashboardApi.getInsights()` → dashboard insight card.
3. Renders:
   - `StatsCard` list for totals and risk counts.
   - `VisitorTable` for active visitors with checkout.
   - `RiskDistributionChart` for risk split.
   - `InsightCard` for AI insight.

Important files used:
- `src/api/dashboardApi.ts`
- `src/api/visitorApi.ts`
- `src/components/dashboard/VisitorTable.tsx`
- `src/components/dashboard/RiskDistributionChart.tsx`
- `src/components/shared/InsightCard.tsx`
- `src/components/shared/StatsCard.tsx`

### `src/pages/RegistrationPage.tsx`

Responsibility:
- Shows visitor registration form.
- Provides risk scoring reference.

Flow:
1. Renders `VisitorForm` inside a card.
2. On successful registration, `VisitorForm` calls `onSuccess()` to navigate back to `/`.
3. Shows static risk scoring guidelines in a sidebar.

Important files used:
- `src/components/registration/VisitorForm.tsx`

### `src/pages/ReportsPage.tsx`

Responsibility:
- Shows daily AI summary page.
- Loads dashboard statistics for summary context.
- Generates a local AI-style summary without backend AI calls.

Flow:
1. `useEffect` loads statistics via `dashboardApi.getStatistics()`.
2. The `Generate AI Summary` button calls `buildLocalSummary(stats)`.
3. The page displays 3 summary cards:
   - Executive Summary
   - Risk Observation
   - Recommendation

Important files used:
- `src/api/dashboardApi.ts`
- `src/utils/summaryUtils.ts`
- `src/components/reports/SummaryCard.tsx`

---

## 3. API Services

API modules live in `src/api/` and wrap HTTP requests.

### `src/api/axiosInstance.ts`
- Shared Axios instance used by all API modules.
- Base URL is `/api/v1`.
- Sets JSON headers and a 30-second timeout.
- Normalizes backend error messages.

### `src/api/dashboardApi.ts`
- `getStatistics()` → `GET /dashboard/statistics`
- `getInsights()` → `GET /dashboard/insights`

### `src/api/visitorApi.ts`
- `getActiveVisitors()` → `GET /visitors/active`
- `registerVisitor()` → `POST /visitors`
- `checkoutVisitor()` → `PUT /visitors/{id}/checkout`

### `src/api/reportApi.ts`
- Contains the old backend call for `/reports/summary/daily`.
- Not used by `ReportsPage` after local-generation changes.

---

## 4. Components

### Shared components (`src/components/shared/`)

- `Navbar.tsx`
  - Site navigation links.
- `Loading.tsx`
  - Reusable loading state.
- `EmptyState.tsx`
  - Shown when a list is empty.
- `StatsCard.tsx`
  - Single statistic tile.
- `InsightCard.tsx`
  - Dashboard AI insight card.
- `RiskBadge.tsx`
  - Colored badge for visitor risk.

### Dashboard components (`src/components/dashboard/`)

- `VisitorTable.tsx`
  - Shows active visitors with columns for name, destination, score, risk, visits, check-in, and action.
  - Supports checkout button.
- `RiskDistributionChart.tsx`
  - Displays a donut chart of GREEN/YELLOW/RED counts.

### Registration components (`src/components/registration/`)

- `VisitorForm.tsx`
  - The registration form for new visitors.
  - Fields: name, NIK, destination, optional photo URL.
  - Submits to `visitorApi.registerVisitor()`.

### Report components (`src/components/reports/`)

- `SummaryCard.tsx`
  - Displays one AI summary section.
  - Used by `ReportsPage`.

---

## 5. Utilities

### `src/utils/riskUtils.ts`
- Provides formatting helpers for check-in and elapsed time.
- Used by `VisitorTable` and risk display components.

### `src/utils/summaryUtils.ts`
- Creates a local summary from frontend statistics.
- Returns `executiveSummary`, `riskObservation`, and `recommendation`.
- Used by `ReportsPage` instead of a backend AI call.

---

## 6. Data Types

TypeScript types live in `src/types/index.ts`.
- `Visitor`
- `RegisterVisitorForm`
- `DashboardStatistics`
- `DashboardInsight`
- `SummaryResponse`
- `ApiResponse<T>`

This file is the single source of truth for frontend data shapes.

---

## 7. Page Flow Summary

### Dashboard flow
1. Load visitor counts and active visitor list.
2. Render dashboard metrics and active visitor table.
3. Allow checkout and refresh actions.
4. Display AI insight from backend if available.

### Registration flow
1. Fill visitor details.
2. Submit to backend.
3. Backend returns visitor with computed risk.
4. Redirect back to dashboard.

### Reports flow
1. Load current visitor counts.
2. User clicks `Generate AI Summary`.
3. Frontend builds a local summary using loaded statistics.
4. Display the generated summary cards.

---

## 8. Development Notes

- The app uses Tailwind-like utility classes for styling.
- The frontend is decoupled from backend AI on reports page.
- `src/docs/API_CONTRACT.md` documents backend endpoints and expected payloads.
- Use `react-hot-toast` for notifications.
- Routes are lazy-loaded in `src/router/index.tsx`.

---

## 9. Where to look first

If you are a new developer, start here:
1. `src/main.tsx`
2. `src/App.tsx`
3. `src/router/index.tsx`
4. `src/pages/DashboardPage.tsx`
5. `src/pages/RegistrationPage.tsx`
6. `src/pages/ReportsPage.tsx`
7. `src/api/` for backend interaction
8. `src/components/` for reusable UI pieces
9. `src/utils/` for small helper logic
10. `src/types/index.ts` for data shapes
