import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Relyr Brand Colors - 90-5-5 Rule
        relyr: {
          black: '#0A0A0A',
          charcoal: '#2D2D2D',
          gray: '#6B7280',
          blue: {
            DEFAULT: '#2563EB',
            dark: '#1E40AF',
            light: '#3B82F6',
          },
          green: {
            DEFAULT: '#059669',
            dark: '#047857',
            light: '#10B981',
          },
          amber: {
            DEFAULT: '#D97706',
            dark: '#B45309',
            light: '#F59E0B',
          },
          red: {
            DEFAULT: '#DC2626',
            dark: '#B91C1C',
            light: '#EF4444',
          },
          purple: {
            DEFAULT: '#7C3AED',
            dark: '#6D28D9',
            light: '#8B5CF6',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['72px', { lineHeight: '80px', fontWeight: '700' }],
        'section': ['56px', { lineHeight: '64px', fontWeight: '700' }],
        'card': ['40px', { lineHeight: '48px', fontWeight: '700' }],
        'feature': ['32px', { lineHeight: '40px', fontWeight: '700' }],
        'subheading': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-lg': ['20px', { lineHeight: '32px', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '28px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '24px', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '20px', fontWeight: '400' }],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      maxWidth: {
        'content': '1280px',
        'narrow': '720px',
        'wide': '1440px',
      },
      animation: {
        'gradient': 'gradient 3s ease infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
