# Vigi-Gate Frontend
## Smart Visitor & Risk Profiler — React SPA

---

## Tech Stack
| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Styling | TailwindCSS (custom design tokens) |
| HTTP | Axios (with interceptors) |
| Routing | React Router DOM v6 |
| Forms | React Hook Form |
| Table | TanStack Table v8 |
| Charts | Recharts |
| Icons | Lucide React |
| Toasts | React Hot Toast |

---

## Folder Structure
```
src/
├── api/
│   ├── axiosInstance.ts       ← Shared Axios instance + interceptors
│   ├── visitorApi.ts          ← GET active, POST register, PUT checkout
│   ├── dashboardApi.ts        ← GET statistics, GET insights
│   └── reportApi.ts           ← POST summary (AI)
│
├── types/
│   └── index.ts               ← All TypeScript interfaces & types
│
├── utils/
│   └── riskUtils.ts           ← Risk reason labels, color tokens, time formatting
│
├── router/
│   └── index.tsx              ← React Router DOM routes
│
├── components/
│   ├── shared/
│   │   ├── Navbar.tsx         ← Fixed nav with active route highlighting
│   │   ├── Loading.tsx        ← Spinner (fullPage + inline variants)
│   │   ├── EmptyState.tsx     ← Empty list placeholder with CTA
│   │   ├── RiskBadge.tsx      ← Risk pill + explainability tooltip
│   │   ├── StatsCard.tsx      ← Metric card for dashboard stats row
│   │   └── InsightCard.tsx    ← AI insight widget
│   ├── dashboard/
│   │   ├── VisitorTable.tsx   ← TanStack Table with sortable columns + checkout
│   │   └── RiskDistributionChart.tsx ← Recharts donut chart
│   ├── registration/
│   │   └── VisitorForm.tsx    ← React Hook Form with validation
│   └── reports/
│       └── SummaryCard.tsx    ← AI summary section card
│
├── pages/
│   ├── DashboardPage.tsx      ← / route
│   ├── RegistrationPage.tsx   ← /register route
│   └── ReportsPage.tsx        ← /reports route
│
├── App.tsx                    ← Root + Toaster
├── main.tsx                   ← React DOM entry
└── index.css                  ← Tailwind base + global resets
```

---

## Setup & Run

### 1. Install dependencies
```bash
cd vigi-gate-frontend
npm install
```

### 2. Ensure backend is running
Spring Boot must be running at `http://localhost:8080`.
The Vite dev server proxies `/api` → `http://localhost:8080`.

### 3. Start development server
```bash
npm run dev
```

App available at **http://localhost:5173**

### 4. Build for production
```bash
npm run build
```
Output: `dist/` folder ready to serve.

---

## Pages

| Route | Page | Features |
|-------|------|----------|
| `/` | Dashboard | Stats cards, active visitor table, risk chart, AI insight |
| `/register` | Registration | Visitor form with RHF validation, risk scoring reference |
| `/reports` | Reports | Generate AI summary via DeepSeek Chat |

---

## Risk Explainability

Every `RiskBadge` includes a hover tooltip explaining WHY the visitor received that risk level:

- **GREEN** → Business Hour Visit + Low Frequency  
- **YELLOW** → Evening Visit + Repeated Visitor  
- **RED** → Late Night Visit + High Frequency Visitor  

Reason labels are computed on the frontend in `riskUtils.ts` using the same algorithm as the backend.

---

## Design Tokens (tailwind.config.js)

| Token | Value | Use |
|-------|-------|-----|
| `surface` | `#0f1623` | Page background |
| `surface-card` | `#161f2e` | Card surfaces |
| `accent` | `#3b82f6` | Primary action color |
| `risk-green` | `#22c55e` | Low risk |
| `risk-yellow` | `#eab308` | Medium risk |
| `risk-red` | `#ef4444` | High risk |
| Font: `display` | DM Mono | Data, labels, codes |
| Font: `body` | Inter | Body text |
