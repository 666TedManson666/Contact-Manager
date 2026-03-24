/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Rodelag brand — blue spectrum
        brand: {
          50:  '#e8f4fd',
          100: '#c5e2f8',
          200: '#8ec4f0',
          400: '#2a9ade',
          500: '#1B8FD5',
          600: '#1272b0',
          700: '#0E5FAD',
          800: '#0a4a87',
          900: '#073560',
        },
        // Rodelag brand — lime/green spectrum
        lime: {
          300: '#d4ed6b',
          400: '#c2e040',
          500: '#B4D42A',
          600: '#8fb820',
          700: '#76BC21',
          800: '#5a9118',
        },
      },
      animation: {
        'fade-in':   'fadeIn 0.25s ease',
        'slide-up':  'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in':  'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 },                           to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn: { from: { opacity: 0, transform: 'translateX(100%)' }, to: { opacity: 1, transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
};
