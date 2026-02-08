/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This scans all files in src
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: "#0A192F",
        brandGold: "#D4AF37",
        brandSlate: "#F8F9FA",
      },
    },
  },
  plugins: [],
}