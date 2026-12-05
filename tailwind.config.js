/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: { navy: { 950: '#050816', 900: '#0a1128', 800: '#0f1b3d' } },
    },
  },
  plugins: [],
}
