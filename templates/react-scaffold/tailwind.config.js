/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#7c3aed', hover: '#6d28d9', light: '#f5f3ff' },
        surface: { DEFAULT: '#ffffff', raised: '#f1f5f9' },
        background: '#f8fafc',
        'text-primary': '#0f172a',
        'text-secondary': '#64748b',
        'text-tertiary': '#94a3b8',
        border: { DEFAULT: '#e2e8f0', light: '#f1f5f9' },
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
      fontFamily: {
        sans: ["'Inter'", "'PingFang SC'", "'Microsoft YaHei'", 'sans-serif'],
        mono: ["'JetBrains Mono'", 'monospace'],
      },
      fontSize: {
        xs: ['11px', '1.4'],
        sm: ['12px', '1.5'],
        base: ['13px', '1.5'],
        lg: ['16px', '1.4'],
        xl: ['20px', '1.3'],
        '2xl': ['24px', '1.2'],
      },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', '2xl': '48px' },
      borderRadius: { sm: '4px', md: '6px', lg: '10px', xl: '14px' },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 12px rgba(0,0,0,0.06)',
        lg: '0 10px 15px -3px rgba(0,0,0,0.08)',
      },
      transitionTimingFunction: { interactive: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      transitionDuration: { interactive: '150ms', appear: '200ms' },
    },
  },
  plugins: [],
}
