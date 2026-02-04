/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stellar: {
          purple: '#7B3FF2',
          blue: '#00BFFF',
          dark: '#0F0F1A',
        }
      }
    },
  },
  plugins: [],
}
