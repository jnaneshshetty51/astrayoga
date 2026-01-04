import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // AstraYoga — Sage Flow Design System
      colors: {
        // Brand & Action Colors
        sage: {
          DEFAULT: '#7FAF9B',
          deep: '#6B9C87',
          tint: '#EDF4F0',
          soft: '#D6E3DB',
        },
        // Background & Surface Colors
        sand: '#F4F1EC',
        surface: {
          DEFAULT: '#FFFFFF',
          highlight: '#EDF4F0',
        },
        // Text Colors
        text: {
          primary: '#3E3A34',
          secondary: '#7A746E',
          disabled: '#B5B0A9',
        },
        // Border Colors
        border: {
          DEFAULT: '#D6E3DB',
        },
        // Status Colors (Pastel)
        status: {
          success: '#9BC4B1',
          warning: '#E8C07D',
          error: '#E6A5A5',
          info: '#A7C7E7',
        },
        // Accent (Limited Use)
        terracotta: '#C97A5A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Font Scale
        'h1': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '500' }], // 30px
        'h2': ['1.375rem', { lineHeight: '1.75rem', fontWeight: '500' }], // 22px
        'h3': ['1.125rem', { lineHeight: '1.5rem', fontWeight: '500' }],  // 18px
        'body': ['0.9375rem', { lineHeight: '1.5rem', fontWeight: '400' }], // 15px
        'body-sm': ['0.8125rem', { lineHeight: '1.25rem', fontWeight: '400' }], // 13px
        'financial': ['1.0625rem', { lineHeight: '1.5rem', fontWeight: '600' }], // 17px
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'input': '8px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(62, 58, 52, 0.04), 0 1px 2px rgba(62, 58, 52, 0.06)',
        'card-hover': '0 4px 6px rgba(62, 58, 52, 0.05), 0 2px 4px rgba(62, 58, 52, 0.06)',
        'dropdown': '0 4px 12px rgba(62, 58, 52, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config

