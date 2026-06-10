// =============================================================
// components/shared/Navbar.tsx
// =============================================================
// Responsibility:
//   Top navigation bar. Fixed position, shows app identity
//   and route links with active state. Responsive.
// =============================================================

import { NavLink } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, UserPlus, FileBarChart2 } from 'lucide-react';

const navItems = [
  { to: '/',         label: 'Dashboard',   icon: LayoutDashboard },
  { to: '/register', label: 'Register',    icon: UserPlus },
  { to: '/reports',  label: 'Reports',     icon: FileBarChart2 },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 h-16 bg-surface-card border-b border-surface-border">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-accent" />
          </div>
          <span className="font-display text-sm font-medium tracking-widest text-text-primary uppercase">
            Vigi<span className="text-accent">Gate</span>
          </span>
        </div>

        {/* Nav Links */}
        <ul className="flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-muted'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
