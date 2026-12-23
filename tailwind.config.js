/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040712',
          900: '#070B1A',
          850: '#0B1124',
          800: '#101830',
          700: '#172242',
        },
        electric: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#3B82F6',
          600: '#2563EB',
        },
        violetglow: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
      },
      fontFamily: {
        display: ['"Sora"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(96, 165, 250, 0.22), 0 18px 50px -15px rgba(59, 130, 246, 0.35)',
        'glow-violet': '0 0 0 1px rgba(167, 139, 250, 0.25), 0 18px 50px -15px rgba(139, 92, 246, 0.35)',
        card: '0 10px 40px -20px rgba(2, 6, 23, 0.85)',
      },
      backgroundImage: {
        'grid-subtle':
          'linear-gradient(to right, rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.045) 1px, transparent 1px)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-delayed': 'floatSlow 11s ease-in-out 2s infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 8s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.65', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        shimmerLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
};
