/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vigi-Gate Design Tokens
        // Slate-blue dark tones for security/authority feel
        surface: {
          DEFAULT: '#0f1623',   // deepest background
          card:    '#161f2e',   // card surfaces
          muted:   '#1e2a3a',   // subtle dividers / hover
          border:  '#243044',   // borders
        },
        // Accent: cold electric blue — unique to this brief
        accent: {
          DEFAULT: '#3b82f6',
          dim:     '#1d4ed8',
          glow:    '#60a5fa',
        },
        risk: {
          green:  '#22c55e',
          yellow: '#eab308',
          red:    '#ef4444',
          greenBg:  'rgba(34,197,94,0.10)',
          yellowBg: 'rgba(234,179,8,0.10)',
          redBg:    'rgba(239,68,68,0.10)',
        },
        text: {
          primary:   '#f0f4ff',
          secondary: '#8fa3bf',
          muted:     '#4d6480',
        },
      },
      fontFamily: {
        // Display: sharp, technical, authoritative
        display: ['"DM Mono"', 'ui-monospace', 'monospace'],
        // Body: clean, readable
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:  '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        glow:  '0 0 20px rgba(59,130,246,0.15)',
        'glow-red':    '0 0 12px rgba(239,68,68,0.20)',
        'glow-yellow': '0 0 12px rgba(234,179,8,0.20)',
        'glow-green':  '0 0 12px rgba(34,197,94,0.20)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
