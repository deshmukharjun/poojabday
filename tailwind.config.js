/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pastel-bg': '#f0e6f2',
        'pastel-card': '#f7f0f8',
        'pastel-border': '#ffc0cb',
        'pastel-pink': '#ff69b4',
        'pastel-text': '#800080',
        'soft-gray': '#d3c1d6',
        'soft-red': '#f87171',
      },
    },
  },
  plugins: [],
}