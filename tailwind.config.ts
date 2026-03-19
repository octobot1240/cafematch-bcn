import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mediterranean coffee palette
        cream: {
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f5f1ea',
          300: '#ebe4d8',
          400: '#ddd2c1',
          500: '#c9baa5',
        },
        terracotta: {
          50: '#fef5f2',
          100: '#fde8e0',
          200: '#fbcfbe',
          300: '#f7a889',
          400: '#f27d59',
          500: '#e85d38',
          600: '#d44321',
        },
        espresso: {
          50: '#f5f3f1',
          100: '#e6e1db',
          200: '#cdc1b3',
          300: '#a88f78',
          400: '#7a5f48',
          500: '#5c4538',
          600: '#4a362c',
          700: '#3d2d24',
          800: '#32251d',
          900: '#2a1f18',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e9ede3',
          200: '#d4dbc8',
          300: '#b4c1a3',
          400: '#91a17c',
          500: '#748660',
          600: '#5a6a4a',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'mosaic-pattern': "url('/mosaic-bg.svg')",
      },
      animation: {
        'coffee-steam': 'steam 3s ease-in-out infinite',
        'fill-cup': 'fillCup 1s ease-out forwards',
      },
      keyframes: {
        steam: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translateY(-10px) scale(1.1)', opacity: '0.3' },
        },
        fillCup: {
          '0%': { height: '0%' },
          '100%': { height: '100%' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
