// =============================================================
// pages/RegistrationPage.tsx
// =============================================================
// Responsibility:
//   Visitor registration page. Wraps VisitorForm with page
//   layout, risk scoring reference panel, and post-success
//   navigation prompt.
// =============================================================

import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Clock, Users } from 'lucide-react';
import VisitorForm from '../components/registration/VisitorForm';

export default function RegistrationPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-display text-xl font-medium text-text-primary tracking-wide">
          Register Visitor
        </h1>
        <p className="text-xs text-text-muted mt-0.5">
          Risk level is automatically calculated on submission
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Form — 2 columns */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-surface-border bg-surface-card p-6">
            <VisitorForm onSuccess={() => navigate('/')} />
          </div>
        </div>

        {/* Reference Sidebar */}
        <div className="space-y-5">

          {/* Risk Scoring Reference */}
          <div className="rounded-xl border border-surface-border bg-surface-card p-5">
            <h3 className="font-display text-xs tracking-widest text-text-muted uppercase mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Risk Scoring
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-2 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Time Score
                </p>
                <ul className="space-y-1.5 text-xs text-text-secondary">
                  <li className="flex justify-between"><span>08:00 – 17:00</span><span className="font-display text-risk-green">+10</span></li>
                  <li className="flex justify-between"><span>17:00 – 22:00</span><span className="font-display text-risk-yellow">+30</span></li>
                  <li className="flex justify-between"><span>22:00 – 06:00</span><span className="font-display text-risk-red">+60</span></li>
                </ul>
              </div>
              <div className="border-t border-surface-border pt-3">
                <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-2 flex items-center gap-1">
                  <Users className="w-3 h-3" /> Frequency Score
                </p>
                <ul className="space-y-1.5 text-xs text-text-secondary">
                  <li className="flex justify-between"><span>1 – 3 visits</span><span className="font-display text-risk-green">+10</span></li>
                  <li className="flex justify-between"><span>4 – 6 visits</span><span className="font-display text-risk-yellow">+30</span></li>
                  <li className="flex justify-between"><span>7+ visits</span><span className="font-display text-risk-red">+50</span></li>
                </ul>
              </div>
              <div className="border-t border-surface-border pt-3 space-y-1.5">
                <p className="text-[10px] font-display tracking-widest text-text-muted uppercase mb-2">Classification</p>
                <div className="flex justify-between text-xs"><span className="text-risk-green">🟢 GREEN</span><span className="font-display text-text-muted">0 – 39</span></div>
                <div className="flex justify-between text-xs"><span className="text-risk-yellow">🟡 YELLOW</span><span className="font-display text-text-muted">40 – 69</span></div>
                <div className="flex justify-between text-xs"><span className="text-risk-red">🔴 RED</span><span className="font-display text-text-muted">70+</span></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
