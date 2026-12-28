/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        ink: '#171a35',
        muted: '#74778c',
        canvas: '#f5f5fb',
        brand: '#7557e8',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(37, 32, 83, 0.08)',
      },
    },
  },
  plugins: [],
}
