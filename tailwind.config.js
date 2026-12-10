/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E',
          dark: '#115E59',
          light: '#14B8A6',
        },
        accent: {
          DEFAULT: '#D97706',
          light: '#F59E0B',
        },
        surface: {
          light: '#ECE8DF',
          dark: '#0F172A',
          cardDark: '#1E293B',
        },
        ink: {
          light: '#1E293B',
          dark: '#F8FAFC',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', '"Scheherazade New"', 'serif'],
      },
    },
  },
  plugins: [],
};
