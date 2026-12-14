/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef5fc', 100: '#d6e7f7', 200: '#acd0ef', 400: '#3f8fd4',
          500: '#2a72b8', 600: '#1f5a98', 700: '#1a4a7e', 800: '#163d68', 900: '#0f2a49',
        },
        sky: { 400: '#38b3e6', 500: '#1ea0d8' },
        leaf: { 400: '#8cc63f', 500: '#76b030', 600: '#5e8f22' },
      },
      boxShadow: { soft: '0 10px 30px -12px rgba(15, 42, 73, 0.25)' },
    },
  },
  plugins: [],
};
