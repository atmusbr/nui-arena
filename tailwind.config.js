/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      fontFamily: {
        jura: ['"Jura"', "sans-serif"],
        roboto: ['"Roboto"', "sans-serif"],
      },
      colors: {
        alpha: "#e74c3c",
        bravo: "#3498db",
        weapon: "#f39c12",
        matchend: "#f1c40f",
      },
    },
  },
  plugins: [],
};
