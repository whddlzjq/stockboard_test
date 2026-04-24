/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stock-red': '#f23645',
        'stock-blue': '#2962ff',
        'dark-bg': '#131722',
        'dark-card': '#1e222d',
        'dark-border': '#363c4e',
      }
    },
  },
  plugins: [],
}
