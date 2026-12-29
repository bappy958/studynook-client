/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#16302B',
          dark: '#0d1f19',
        },
        brass: {
          DEFAULT: '#B87D3B',
          dark: '#D49A52',
        },
        bg: {
          DEFAULT: '#F7F5F0',
          dark: '#111917',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#192421',
        },
        border: {
          DEFAULT: '#E2DDD3',
          dark: '#2d3a35',
        },
        text: {
          DEFAULT: '#16302B',
          dark: '#F0EDE6',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
