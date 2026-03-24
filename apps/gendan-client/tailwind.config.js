/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surface layers
        surface: {
          bg:      '#070B14',
          panel:   '#0D1321',
          elevated:'#111827',
          border:  'rgba(255,255,255,0.06)',
        },
        // Brand / Accent
        cyan: {
          DEFAULT: '#22D3EE',
          dim:     '#0E7490',
          glow:    'rgba(34,211,238,0.15)',
        },
        violet: {
          DEFAULT: '#A855F7',
          dim:     '#7C3AED',
          glow:    'rgba(168,85,247,0.15)',
        },
        // Semantic
        profit: {
          DEFAULT: '#10B981',
          dim:     '#065F46',
          bg:      'rgba(16,185,129,0.08)',
        },
        loss: {
          DEFAULT: '#F43F5E',
          dim:     '#9F1239',
          bg:      'rgba(244,63,94,0.08)',
        },
        warn: {
          DEFAULT: '#F59E0B',
          bg:      'rgba(245,158,11,0.08)',
        },
        // Text
        text: {
          primary:   '#E2E8F0',
          secondary: '#94A3B8',
          muted:     '#475569',
          code:      '#67E8F9',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        'cyan-glow': 'radial-gradient(ellipse at top left, rgba(34,211,238,0.12) 0%, transparent 50%)',
        'violet-glow': 'radial-gradient(ellipse at bottom right, rgba(168,85,247,0.10) 0%, transparent 50%)',
      },
      backgroundSize: {
        'grid': '24px 24px',
      },
      boxShadow: {
        'glow-cyan':   '0 0 20px rgba(34,211,238,0.15), 0 0 40px rgba(34,211,238,0.05)',
        'glow-violet': '0 0 20px rgba(168,85,247,0.15), 0 0 40px rgba(168,85,247,0.05)',
        'glow-profit': '0 0 16px rgba(16,185,129,0.20)',
        'glow-loss':   '0 0 16px rgba(244,63,94,0.20)',
        'panel':       '0 1px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
      },
      keyframes: {
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-right': {
          from: { opacity: '0', transform: 'translateX(-8px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.4', transform: 'scale(0.85)' },
        },
        'scan-line': {
          from: { transform: 'translateY(-100%)' },
          to:   { transform: 'translateY(400%)' },
        },
      },
      animation: {
        'slide-down':  'slide-down 0.2s ease-out',
        'slide-right': 'slide-right 0.2s ease-out',
        'fade-in':     'fade-in 0.3s ease-out',
        'pulse-dot':   'pulse-dot 2s ease-in-out infinite',
        'pulse-slow':  'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'scan-line':   'scan-line 3s linear infinite',
      },
    },
  },
  plugins: [],
}
