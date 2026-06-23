/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── Ancient Stays brand palette (from logo) ────────────────
        forest: {
          DEFAULT: '#6D9E2E', // forest green
          50: '#F4F8EC',
          100: '#E6F0D5',
          200: '#CFE3AE',
          300: '#B2D27F',
          400: '#9AC559',
          500: '#89B73D', // leaf green
          600: '#6D9E2E', // forest green
          700: '#567C24',
          800: '#445F20',
          900: '#39501F',
          950: '#1C2B0E',
        },
        sage: {
          DEFAULT: '#A8C686', // sage green
          light: '#C4DBA8',
        },
        ivory: '#FAF8F3', // soft ivory
        beige: '#F1EBDD', // warm beige
        charcoal: {
          DEFAULT: '#2B2B2B', // dark charcoal
          soft: '#3D3D3D',
          muted: '#6B6B6B',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -14px rgba(43, 43, 43, 0.18)',
        card: '0 18px 50px -22px rgba(57, 80, 31, 0.28)',
        glass: '0 8px 32px rgba(43, 43, 43, 0.12)',
        'glass-lg': '0 28px 70px -22px rgba(43, 43, 43, 0.28)',
        lift: '0 32px 80px -28px rgba(28, 43, 14, 0.4)',
        leaf: '0 12px 34px -10px rgba(109, 158, 46, 0.5)',
      },
      backgroundImage: {
        'leaf-sheen':
          'linear-gradient(135deg, #A8C686 0%, #89B73D 48%, #6D9E2E 100%)',
        'forest-deep':
          'linear-gradient(140deg, #567C24 0%, #445F20 55%, #1C2B0E 100%)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(2deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-24px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        'leaf-drift': {
          '0%, 100%': { transform: 'translate(0,0) rotate(0deg)' },
          '50%': { transform: 'translate(18px,-18px) rotate(6deg)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
        shimmer: 'shimmer 3.2s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        'leaf-drift': 'leaf-drift 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
