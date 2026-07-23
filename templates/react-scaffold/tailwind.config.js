/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      /* 
       * ============================================
       * AGENT: Replace all values below with tokens
       * from plan/DESIGN.md after Phase 3 completes.
       * ============================================
       */
      colors: {
        primary:    '#0f172a',   // ← REPLACE: DESIGN.md colors.primary
        'primary-light': '#2d5a7b',
        accent:     '#3b82f6',   // ← REPLACE: DESIGN.md colors.accent
        'accent-hover': '#2563eb',
        success:    '#10b981',   // ← REPLACE: DESIGN.md colors.success
        warning:    '#f59e0b',   // ← REPLACE: DESIGN.md colors.warning
        error:      '#ef4444',   // ← REPLACE: DESIGN.md colors.error
        background: '#ffffff',   // ← REPLACE: DESIGN.md colors.background
        surface:    '#f8fafc',   // ← REPLACE: DESIGN.md colors.surface
        'text-primary': '#0f172a',
        'text-secondary': '#475569',
        border:     '#e2e8f0',   // ← REPLACE: DESIGN.md colors.border
      },
      fontFamily: {
        sans: ["'Inter'", '-apple-system', 'BlinkMacSystemFont', "'Segoe UI'", 'sans-serif'],
        mono: ["'JetBrains Mono'", "'Fira Code'", 'monospace'],
      },
      fontSize: {
        'xs':  '12px',
        'sm':  '13px',
        'base':'14px',
        'lg':  '16px',
        'xl':  '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl':'48px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '6px',
        'lg': '8px',
        'xl': '12px',
        'full':'9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.05)',
        'md': '0 4px 6px -1px rgba(0,0,0,0.07)',
        'lg': '0 10px 15px -3px rgba(0,0,0,0.08)',
        'xl': '0 20px 25px -5px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
