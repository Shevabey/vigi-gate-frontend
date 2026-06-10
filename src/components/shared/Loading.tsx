// =============================================================
// components/shared/Loading.tsx
// =============================================================
// Responsibility:
//   Displays a loading state. Two modes:
//   - fullPage: centered in viewport (used by Suspense fallback)
//   - inline:   fills its container (used inside page sections)
// =============================================================

interface LoadingProps {
  fullPage?: boolean;
  label?: string;
}

export default function Loading({ fullPage = false, label = 'Loading…' }: LoadingProps) {
  const content = (
    <div className="flex flex-col items-center gap-3">
      {/* Radar-ring spinner — fitting for a security product */}
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-accent/20" />
        <div className="absolute inset-0 rounded-full border-2 border-t-accent animate-spin" />
        <div className="absolute inset-2 rounded-full border border-accent/10 animate-pulse-slow" />
      </div>
      <span className="font-display text-xs tracking-widest text-text-muted uppercase">{label}</span>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-surface">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">
      {content}
    </div>
  );
}
