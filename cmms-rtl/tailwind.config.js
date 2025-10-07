/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0ea5e9", dark: "#0284c7" },
        muted: "#f5f7fb",
        ink: "#0f172a"
      },
      container: { center: true, padding: "1rem" },
      fontFamily: {
        vazirmatn: ['Vazirmatn','ui-sans-serif','system-ui','sans-serif']
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ]
}