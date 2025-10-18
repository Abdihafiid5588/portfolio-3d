import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        foreground: '#E6EDF3',
        muted: {
          DEFAULT: '#1E2635',
          foreground: '#94A3B8',
        },
        accent: '#38BDF8',
        accentSecondary: '#6366F1',
        border: '#1F2937',
        card: {
          DEFAULT: '#0B1120',
          foreground: '#F8FAFC',
        },
      },
      fontFamily: {
        sans: ['"Sora"', ...defaultTheme.fontFamily.sans],
        mono: ['"IBM Plex Mono"', ...defaultTheme.fontFamily.mono],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          lg: '2rem',
          '2xl': '3rem',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.35)',
        card: '0 20px 45px rgba(8, 15, 34, 0.7)',
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.15), transparent 45%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.15), transparent 50%)',
      },
    },
  },
  plugins: [],
}
