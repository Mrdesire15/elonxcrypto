/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0e17',
          darker: '#060a12',
          card: '#111827',
          accent: '#f7931a',
          solana: '#9945ff',
          green: '#10b981',
        }
      }
    },
  },
  plugins: [],
}
