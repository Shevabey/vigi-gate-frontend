// =============================================================
// App.tsx — Root Application Component
// =============================================================
// Responsibility:
//   Mounts the router and global providers.
//   react-hot-toast Toaster is placed here so toasts are
//   accessible from any component in the tree.
// =============================================================

import { Toaster } from 'react-hot-toast';
import AppRouter from './router';

export default function App() {
  return (
    <>
      <AppRouter />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#161f2e',
            color: '#f0f4ff',
            border: '1px solid #243044',
            borderRadius: '12px',
            fontSize: '13px',
            fontFamily: '"Inter", system-ui, sans-serif',
          },
          success: {
            iconTheme: { primary: '#22c55e', secondary: '#161f2e' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#161f2e' },
          },
        }}
      />
    </>
  );
}
