/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand:   { DEFAULT: "#7c6af7", light: "#a78bfa", dark: "#5b4fd4" },
        gold:    "#f7c948",
        xpgreen: "#3dd68c",
      },
      fontFamily: {
        head: ["'Rajdhani'", "sans-serif"],
        body: ["'Nunito'",   "sans-serif"],
      },
    },
  },
  plugins: [],
};

