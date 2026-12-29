/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#ECFBF0',
          100: '#DFF7E6',
          200: '#C4EFCF',
          300: '#98DF9F',
          400: '#78D083',
        },
        forest: {
          700: '#136529',
          800: '#0D5521',
          900: '#0A4A1C',
          950: '#053112',
        },
        tangerine: {
          400: '#FF8542',
          500: '#FF6B1A',
          600: '#E8570A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        68: '0.68',
        72: '0.72',
        78: '0.78',
        82: '0.82',
        92: '0.92',
        96: '0.96',
      },
      scale: {
        106: '1.06',
        107: '1.07',
        108: '1.08',
      },
      transitionDuration: {
        250: '250ms',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(10, 74, 28, 0.12)',
        elevated: '0 22px 50px -16px rgba(10, 74, 28, 0.18)',
        orange: '0 12px 28px -8px rgba(255, 107, 26, 0.45)',
      },
    },
  },
  plugins: [],
};
