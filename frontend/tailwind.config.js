/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6B8E7A",
        secondary: "#F4EFE6",
        accent: "#C17C5D",
        background: "#FCFBF9",
        textPrimary: "#2F3E46",
        softBorder: "#E5E5E5",
        success: "#4CAF50",
        urgent: "#E76F51",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body: ["Inter", "'Open Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
