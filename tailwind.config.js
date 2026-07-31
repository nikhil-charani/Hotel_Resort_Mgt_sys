/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#fbf7ed',
          200: '#f4e9cf',
          300: '#ecdbb1',
          400: '#dcbe76',
          500: '#cc9e3a', // Primary Gold
          600: '#b8862f',
          700: '#996924',
          800: '#7a501c',
          900: '#643f18',
        },
        navy: {
          50: '#f2f5f8',
          100: '#e3eaf1',
          200: '#ccd9e5',
          300: '#a8bed4',
          400: '#7c9cbe',
          500: '#5a7fa8',
          600: '#46668d',
          700: '#395272',
          800: '#2f435b',
          900: '#0f172a', // Dark Navy / Slate-900
          950: '#0b0f19', // Extra Deep Luxury Navy/Black
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
